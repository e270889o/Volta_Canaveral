"""Inventario local del barrio. Ejecutar desde la raíz con el entorno del piloto."""
import csv
import argparse
import hashlib
import json
import os
import sys
import subprocess
import time
import zipfile
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path

import numpy as np
import osmium
import shapely as sh
from PIL import Image

from geo import E, N, HALF, UTM, GPS

os.environ["VOLTA_CITY"] = "canaveral"
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import cadastre as cad

OUT = Path("work/atlas")
PBF = Path("work/canaveral/madrid.osm.pbf")
BU = Path("work/canaveral/madrid.zip")
CP = OUT / "parcelas.zip"

# Approximate work perimeter in ETRS89 / UTM 30N. Include the undeveloped
# streets between the two bypasses, independently of cadastral coverage.
CORE = sh.Polygon([
    (451690, 4472640), (451860, 4473030), (452155, 4473240),
    (452420, 4473350), (452830, 4473425), (453780, 4473410),
    (453810, 4472940), (453810, 4471685), (453510, 4471595),
    (453170, 4471588), (452865, 4471665), (452610, 4471803),
    (452290, 4472000), (451870, 4472290), (451690, 4472480)
])


def grid_cells(area):
    a, b, c, d = area.bounds
    for j in range(round((d-N)/512), round((b-N)/512)-1, -1):
        for i in range(round((a-E)/512), round((c-E)/512)+1):
            x, y = E+i*512-HALF, N+j*512-HALF
            if area.intersection(sh.box(x, y, x+512, y+512)).area:
                yield i, j


def sources():
    yield "limite.kml", ("https://servpub.madrid.es/fsdescargas/IDEAM_WBGEOPORTAL/"
                         "LIMITES_ADMINISTRATIVOS/Barrios/Limite_Barrios.kml")
    yield CP.name, ("https://www.catastro.hacienda.gob.es/INSPIRE/CadastralParcels/"
                    "28/28900-MADRID/A.ES.SDGC.CP.28900.zip")
    for name, base, coverage in [
        ("mdt", "https://servicios.idee.es/wcs-inspire/mdt", "Elevacion25830_5"),
        ("mds", "https://wcs-mds.idee.es/mds", "mdsn_e025")
    ]:
        yield name+".tif", (base+"?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID="
                           +coverage+"&SUBSET=x(450000,456144)&SUBSET=y(4471000,4475096)&FORMAT=image/tiff")
    for prefix, base, name in [
        ("mad-", "https://servpub.madrid.es/georaster/ORTOFOTOS/ORTOFOTO_MADRID/ows", "ORTOFOTO_MADRID"),
        ("", "https://www.ign.es/wms-inspire/pnoa-ma", "OI.OrthoimageCoverage")
    ]:
        url = base+"?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS="+name+"&STYLES=&CRS=EPSG:25830&BBOX="
        suffix = "&WIDTH=2048&HEIGHT=2048&FORMAT=image/jpeg"
        for x in range(450000, 456144, 2048):
            for y in range(4471000, 4475096, 2048):
                yield f"{prefix}{x}-{y}.jpg", url+f"{x},{y},{x+2048},{y+2048}"+suffix
        yield prefix+"piloto.jpg", url+"452154,4472704,452666,4473216"+suffix
        if prefix:
            for i, j in grid_cells(CORE):
                if (i, j) == (0, 0):
                    continue
                x, y = E-HALF+i*512, N-HALF+j*512
                yield f"mad-{i}_{j}.jpg", url+f"{x},{y},{x+512},{y+512}"+suffix


def fetch():
    for filename, url in sources():
        target = OUT / filename
        if target.exists():
            continue
        tmp = target.with_suffix(".partial")
        subprocess.run(["curl", "-fsSL", "--max-time", "120", url, "-o", str(tmp)], check=True)
        if target.suffix == ".kml":
            ET.parse(tmp)
        elif target.suffix == ".zip":
            with zipfile.ZipFile(tmp) as z:
                if not any(n.endswith(".cadastralparcel.gml") for n in z.namelist()):
                    raise ValueError(filename)
        else:
            with Image.open(tmp) as im:
                im.verify()
        tmp.replace(target)


def municipal():
    places = ET.parse(OUT / "limite.kml").findall(".//{*}Placemark")
    [place] = [p for p in places if "El Cañaveral" in "".join(p.itertext()) and
               "<td>194</td>" in "".join(p.itertext())]
    [line] = place.findall(".//{*}coordinates")
    ring = [UTM.transform(*map(float, s.split(",")[:2])) for s in line.text.split()]
    area = sh.Polygon(ring)
    if ring[0] != ring[-1] or not area.is_valid or not area.contains(sh.Point(E, N)):
        raise ValueError("Revisar el límite municipal")
    return area


def boundary():
    for r in osmium.FileProcessor(str(PBF), osmium.osm.RELATION):
        if r.id == 9237502 and r.tags.get("name") == "El Cañaveral":
            ids = {m.ref for m in r.members if m.type == "w"}
            break
    else:
        raise ValueError("No se encontró el límite de El Cañaveral")
    ways = osmium.FileProcessor(str(PBF)).with_locations().with_filter(
        osmium.filter.EntityFilter(osmium.osm.WAY)).with_filter(osmium.filter.IdFilter(ids))
    lines = [sh.LineString([UTM.transform(n.lon, n.lat) for n in w.nodes]) for w in ways]
    area = sh.build_area(sh.MultiLineString(lines))
    if len(lines) != len(ids) or not area.is_valid or not area.contains(sh.Point(E, N)):
        raise ValueError("Límite incompleto")
    return area


def extract(area):
    # Volta lee BU en coordenadas del juego. Ampliar el recorte solo en este proceso.
    cad.E0, cad.N0, cad.E1, cad.N1 = area.bounds
    buildings, outlines = {}, {}
    cad.read(BU, buildings, outlines, time.time())
    with (OUT / "bu.ndjson").open("w", encoding="utf8") as dst:
        for ref, b in buildings.items():
            parts = b.pop("parts")
            for kind, rows in [("BU", [(None, r) for r in outlines[ref]]), ("part", parts)]:
                for floors, rings in rows:
                    p = cad.polygon([r * [1, -1] + [E, N] for r in rings])
                    if area.intersects(p) and p.area:
                        print(json.dumps([kind, ref, floors, b, p.wkt]), file=dst)
    with zipfile.ZipFile(CP) as z, (OUT / "cp.ndjson").open("w", encoding="utf8") as dst:
        name = next(n for n in z.namelist() if n.endswith(".cadastralparcel.gml"))
        for el in cad.features(z, name, "{http://inspire.ec.europa.eu/schemas/cp/4.0}CadastralParcel"):
            ref = el.get(cad.GML + "id").split(".")[-1]
            for surface in el.iter(cad.GML + "Surface"):
                if not surface.get("srsName", "").endswith("/25830"):
                    raise ValueError("CRS de parcelas inesperado")
                for patch in surface.iter(cad.GML + "PolygonPatch"):
                    rings = [np.fromstring(t.text, sep=" ").reshape(-1, 2)
                             for t in patch.iter(cad.GML + "posList")]
                    x, y = rings[0].T
                    if x.max() < cad.E0 or x.min() > cad.E1 or y.max() < cad.N0 or y.min() > cad.N1:
                        continue
                    p = cad.polygon(rings)
                    if p.area and area.intersects(p):
                        print(json.dumps([ref, p.wkt]), file=dst)


def osm_features(area):
    x0, y0, x1, y1 = GPS.transform_bounds(*area.bounds)
    ways = osmium.FileProcessor(str(PBF)).with_locations().with_filter(
        osmium.filter.EntityFilter(osmium.osm.WAY)).with_filter(osmium.filter.KeyFilter("highway", "building"))
    for w in ways:
        coords = [(n.lon, n.lat) for n in w.nodes if n.location.valid()]
        if len(coords) < 2:
            continue
        x, y = zip(*coords)
        if max(x) < x0 or min(x) > x1 or max(y) < y0 or min(y) > y1:
            continue
        xy = list(zip(*UTM.transform(x, y)))
        if w.tags.get("building", "no") != "no" and len(xy) >= 4 and xy[0] == xy[-1]:
            poly = sh.make_valid(sh.Polygon(xy)).intersection(area)
            if poly.area >= 100:
                yield poly, dict(id=w.id, tipo=w.tags["building"])
        if "highway" not in w.tags:
            continue
        line = sh.LineString(xy).intersection(area)
        for segment in sh.get_parts(line):
            if segment.length > 0:
                yield segment, dict(id=w.id, via=w.tags["highway"], nombre=w.tags.get("name", ""),
                                    acceso=w.tags.get("access", ""), obra=w.tags.get("construction", ""))


def report(area):
    data = defaultdict(list)
    def layer(key, geom, **attrs):
        data[key].append([json.loads(sh.to_geojson(sh.set_precision(geom, .01)))["coordinates"], attrs])

    def table(name, rows):
        with (OUT / name).open("w", newline="", encoding="utf-8-sig") as f:
            writer = csv.DictWriter(f, fieldnames=rows[0], delimiter=";")
            writer.writeheader()
            writer.writerows(rows)

    layer("limite", area)
    assert CORE.is_valid and area.covers(CORE)
    layer("nucleo", CORE)
    osm_area = boundary()
    layer("osm", osm_area)
    layer("piloto", sh.box(E-HALF, N-HALF, E+HALF, N+HALF))
    parcels, buildings, parts = defaultdict(list), defaultdict(list), defaultdict(list)
    info = {}
    for raw in (OUT / "cp.ndjson").read_text().splitlines():
        ref, wkt = json.loads(raw)
        parcels[ref].append(sh.from_wkt(wkt))
    for raw in (OUT / "bu.ndjson").read_text().splitlines():
        kind, ref, floors, attrs, wkt = json.loads(raw)
        info[ref] = attrs
        if kind == "BU":
            buildings[ref].append(sh.from_wkt(wkt))
        elif floors > 0:
            parts[ref].append((floors, sh.from_wkt(wkt)))

    def polygons(geom):
        if geom.geom_type == "Polygon":
            if geom.area >= .01:
                yield geom
        else:
            for sub in getattr(geom, "geoms", []):
                yield from polygons(sub)

    # MDSnE is already relative to the ground. The GeoTIFF is tagged 3042
    # (north/east axes), but its tiepoint is explicitly stored east/north.
    roof = Image.open(OUT / "mds.tif")
    rx, ry, _ = roof.tag_v2[33550]
    _, _, _, west, north, _ = roof.tag_v2[33922]
    assert 3042 in roof.tag_v2[34735] and west == 450000 and north == 4475096
    roof_z = np.asarray(roof)
    roof_x = west + (np.arange(roof.width)+.5)*rx
    roof_y = north - (np.arange(roof.height)+.5)*ry
    def lidar(geom):
        if not geom.area:
            return {}
        a, b, c, d = geom.bounds
        i, j = np.searchsorted(roof_x, [a, c])
        k, l = np.searchsorted(-roof_y, [-d, -b])
        samples = roof_z[k:l, i:j][sh.contains_xy(geom, roof_x[None, i:j], roof_y[k:l, None])]
        hits = samples[samples > 0]
        return dict(muestras=len(samples), positivas=len(hits),
                    p90_m=round(float(np.percentile(hits, 90)), 1) if len(hits) >= 5 else None)

    # One row per reference. Keep underground-only records separate from built roofs.
    rows, built = [], []
    for ref in sorted(parcels.keys() | buildings.keys()):
        parcel = sh.union_all(parcels[ref]).intersection(area)
        footprint = sh.union_all(buildings[ref]).intersection(area)
        if max(parcel.area, footprint.area) < .01:
            continue
        point = (footprint if footprint.area else parcel).representative_point()
        floors = [f for f, p in parts[ref] if p.intersection(area).area >= .01]
        a = info.get(ref, {})
        row = dict(ref=ref, parcela_m2=round(parcel.area, 2), huella_m2=round(footprint.area, 2),
                   partes=len(floors), plantas_max=max(floors, default=None), uso=a.get("use"),
                   anio=a.get("year") or None, este=round(point.x, 2), norte=round(point.y, 2))
        row.update(dict(muestras=0, positivas=0, p90_m=None))
        row.update(lidar(footprint))
        rows.append(row)
        for p in polygons(parcel):
            layer("parcelas", p, ref=ref)
        for p in polygons(footprint):
            layer("edificios", p, ref=ref)
            built.append(p)
        for f, p in parts[ref]:
            for piece in polygons(p.intersection(area)):
                layer("partes", piece, ref=ref, plantas=f)
    data["fichas"] = rows
    lengths = Counter()
    lines, names = [], []
    spatial = sh.STRtree(built)
    review = []
    for line, attrs in osm_features(area):
        if "tipo" in attrs:
            nearby = spatial.query(line, predicate="intersects")
            overlap = sh.union_all([built[i] for i in nearby]).intersection(line).area / line.area
            if overlap < .2:
                point = line.representative_point()
                record = dict(**attrs, area_m2=round(line.area), cubierto_pct=round(overlap*100, 1),
                              este=round(point.x), norte=round(point.y))
                review.append(record)
                for piece in polygons(line):
                    layer("revisar", piece, **record)
            continue
        layer("vias", line, **attrs)
        lengths[attrs["nombre"], attrs["via"]] += line.length
        if attrs["nombre"] and not attrs["obra"]:
            lines.append(line)
            names.append(attrs["nombre"])
    table("vias.csv", [dict(nombre=n, tipo=t, metros=round(v, 1))
                       for (n, t), v in sorted(lengths.items())])
    if review:
        table("revisar.csv", sorted(review, key=lambda a: -a["area_m2"]))
    data.setdefault("revisar", [])
    inventory = Path("work/references/mappeo/inventory.json")
    positions = Counter()
    if inventory.exists():
        for shot in json.loads(inventory.read_text(encoding="utf8")):
            p = sh.Point(UTM.transform(shot["lon"], shot["lat"]))
            if area.covers(p):
                positions[p] += 1
    for p, count in positions.items():
        layer("vistas", p, tomas=count)
    # Local-only observations. Do not mix estimates with panorama coverage.
    own = Path("../MappeoBarrio/captures/fotos-propias/delibes-001/manifest.json")
    data["fotos"] = []
    if own.exists():
        for shot in json.loads(own.read_text(encoding="utf8"))["shots"]:
            p = sh.Point(UTM.transform(shot["gps_lng"], shot["gps_lat"]))
            if area.covers(p):
                layer("fotos", p, **{k: shot[k] for k in (
                    "file", "heading", "descripcion", "radio_orientativo_m")})
    tree = sh.STRtree(lines)
    nodes = sh.MultiPoint(list(positions))
    for r in rows:
        p = sh.Point(r["este"], r["norte"])
        idx = tree.nearest(p)
        r["via_proxima"] = names[idx]
        r["dist_via_m"] = round(p.distance(lines[idx]))
        r["dist_vista_m"] = round(p.distance(nodes)) if positions else None
    table("catastro.csv", rows)

    im = Image.open(OUT / "mdt.tif")
    assert 25830 in im.tag_v2[34735]
    dx, dy, _ = im.tag_v2[33550]
    _, _, _, x0, y0, _ = im.tag_v2[33922]
    heights = np.asarray(im)
    x = x0 + (np.arange(im.width)+.5)*dx
    y = y0 - (np.arange(im.height)+.5)*dy
    sh.prepare(area)
    mask = sh.contains_xy(area, x[None, :], y[:, None])
    assert np.all((heights[mask] > 400) & (heights[mask] < 900))
    # 512 m cells aligned with the pilot, indexed east and north.
    grid = []
    for j in range(4, -5, -1):
        for i in range(-5, 9):
            e, n = E+i*512, N+j*512
            square = sh.box(e-HALF, n-HALF, e+HALF, n+HALF)
            clipped = square.intersection(area)
            if not clipped.area:
                continue
            local = mask & (abs(x[None, :]-e) < HALF) & (abs(y[:, None]-n) < HALF)
            h = heights[local]
            count = lambda pts: sum(e-HALF <= px < e+HALF and n-HALF <= py < n+HALF for px, py in pts)
            cell = dict(id=f"E{i:+}N{j:+}", este=e, norte=n, m2=round(clipped.area, 2),
                        edificios=count((r["este"], r["norte"]) for r in rows if r["huella_m2"]),
                        desde_2024=count((r["este"], r["norte"]) for r in rows if (r["anio"] or 0)>=2024),
                        vistas=count((p.x, p.y) for p in positions),
                        minimo=int(h.min()) if h.size else None, maximo=int(h.max()) if h.size else None)
            grid.append(cell)
            layer("cuadricula", square, **cell)
    assert abs(sum(r["m2"] for r in grid)-area.area) < 1
    assert sum(r["edificios"] for r in grid) == sum(bool(r["huella_m2"]) for r in rows)
    table("sectores.csv", grid)
    # Assign references to one working sector, including multipart buildings.
    core_rows = [r for r in rows if CORE.covers(sh.Point(r["este"], r["norte"]))]
    core_points = [p for p in positions if CORE.covers(p)]
    core_grid = []
    for i, j in grid_cells(CORE):
        e, n = E+i*512, N+j*512
        square = sh.box(e-HALF, n-HALF, e+HALF, n+HALF)
        within = [r for r in core_rows if e-HALF <= r["este"] < e+HALF and n-HALF <= r["norte"] < n+HALF]
        core_grid.append(dict(id=f"E{i:+}N{j:+}", este=e, norte=n, i=i, j=j,
                              m2=round(square.intersection(CORE).area, 2),
                              edificios=sum(bool(r["huella_m2"]) for r in within),
                              desde_2024=sum((r["anio"] or 0)>=2024 for r in within),
                              vistas=sum(e-HALF <= p.x < e+HALF and n-HALF <= p.y < n+HALF for p in core_points)))
    assert abs(sum(c["m2"] for c in core_grid)-CORE.area) < 1
    table("sectores-nucleo.csv", core_grid)
    table("catastro-nucleo.csv", core_rows)
    core_heights = heights[sh.contains_xy(CORE, x[None, :], y[:, None])]
    core_stats = dict(km2=CORE.area/1e6, parcelas=sum(bool(r["parcela_m2"]) for r in core_rows),
                      edificios=sum(bool(r["huella_m2"]) for r in core_rows),
                      desde_2024=sum(c["desde_2024"] for c in core_grid), sectores=len(core_grid),
                      nodos=len(core_points), cota=[int(core_heights.min()), int(core_heights.max())])
    assert sum(c["edificios"] for c in core_grid) == core_stats["edificios"]
    data["sectoresNucleo"] = core_grid
    data["mdt"] = [x0, y0, dx, dy, heights.tolist()]
    summary = dict(km2=area.area/1e6, nucleo=core_stats, osm_km2=osm_area.area/1e6, revisar=len(review),
                   diferencia_m2=area.symmetric_difference(osm_area).area,
                   desde_2024=sum(c["desde_2024"] for c in grid),
                   parcelas=sum(bool(r["parcela_m2"]) for r in rows),
                   edificios=sum(bool(r["huella_m2"]) for r in rows),
                   con_plantas=sum(bool(r["partes"]) for r in rows),
                   con_p90=sum(r["p90_m"] is not None for r in rows),
                   sectores_con_vistas=sum(bool(c["vistas"]) for c in grid),
                   sin_BU=sum(not r["huella_m2"] for r in rows),
                   vias_km=sum(lengths.values())/1000, nombres=len({n for n, t in lengths if n}),
                   nodos=len(positions), tomas=sum(positions.values()), sectores=len(grid),
                   cota=[int(heights[mask].min()), int(heights[mask].max())])
    print(summary)
    # GeoJSON RFC 7946 for QGIS. Use longitude and latitude only in exports.
    by_ref = {r["ref"]: r for r in rows}
    for key in ["limite", "nucleo", "parcelas", "edificios", "partes", "vias", "cuadricula", "revisar"]:
        features = []
        for coords, attrs in data[key]:
            if not coords:
                continue
            geom = sh.LineString(coords) if key == "vias" else sh.Polygon(coords[0], coords[1:])
            if key != "vias":
                geom = sh.geometry.polygon.orient(geom)
            gps = sh.transform(geom, GPS.transform, interleaved=False)
            props = by_ref[attrs["ref"]] if key in ("parcelas", "edificios") else attrs
            features.append(dict(type="Feature", properties=props, geometry=sh.geometry.mapping(gps)))
        (OUT / (key+".geojson")).write_text(json.dumps(dict(type="FeatureCollection",
            features=features), ensure_ascii=False, separators=(",", ":")), encoding="utf8")
    survey = json.loads(Path(__file__).with_name("survey.json").read_text(encoding="utf8"))
    data["caras"] = []
    for name, face in survey["faces"].items():
        line = face["line"]
        coords = [[E-92.79+np.cos(.601)*u-np.sin(.601)*v,
                   N+53.374-np.sin(.601)*u-np.cos(.601)*v]
                  for u, v in zip(line[::2], line[1::2])]
        data["caras"].append([coords, dict(ref=survey["ref"], id=survey["id"],
                                          nombre=name, fotos=face["photos"])])
    data["resumen"] = summary
    (OUT / "datos.js").write_text("const atlas="+json.dumps(data, ensure_ascii=False,
        separators=(",", ":"))+";", encoding="utf8")
    files = [PBF, BU, CP, OUT / "limite.kml", OUT / "mdt.tif", OUT / "mds.tif",
             *sorted(OUT.glob("45*.jpg")), *sorted(OUT.glob("mad-*.jpg")), OUT / "piloto.jpg"]
    if inventory.exists():
        files.append(inventory)
    if own.exists():
        files.append(own)
    hashes = {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in files}
    (OUT / "resumen.json").write_text(json.dumps(dict(summary, sha256=hashes, urls=dict(sources())), indent=2))
    (OUT / "index.html").write_bytes(Path(__file__).with_suffix(".html").read_bytes())


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fetch", action="store_true", help="Descargar fuentes públicas ausentes")
    parser.add_argument("--reuse", action="store_true", help="Reusar recortes locales de la misma edición")
    args = parser.parse_args()
    OUT.mkdir(exist_ok=True, parents=True)
    if args.fetch:
        fetch()
    district = municipal()
    if args.reuse and (OUT / "boundary.json").read_text() != sh.to_geojson(district):
        raise ValueError("Regenerar recorte al cambiar de límite")
    if not args.reuse:
        extract(district)
        (OUT / "boundary.json").write_text(sh.to_geojson(district))
    report(district)
