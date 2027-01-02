"""Private, read-only photo survey against the raw Catastro and OSM pilot."""
import argparse
import hashlib
import json
import math
from collections import Counter, defaultdict
from pathlib import Path

from PIL import Image, ImageOps
from shapely import LineString, Point, Polygon, make_valid, union_all
from shapely.ops import nearest_points

from geo import E, N, project

try:
    from pillow_heif import register_heif_opener
    register_heif_opener()
except ImportError:
    pass

ROOT = Path(__file__).resolve().parents[2]
BASE = ROOT / "work/references"
PILOT = ROOT / "work/canaveral/pilot.json"


def text(value):
    return (value.decode("ascii", "replace") if isinstance(value, bytes) else str(value)).strip("\0 ")


def degrees(dms, ref, choices):
    d, m, s = map(float, dms)
    sign = text(ref)
    if sign not in choices or not (0 <= d and 0 <= m < 60 and 0 <= s < 60):
        raise ValueError("GPS")
    return (d + m/60 + s/3600) * (1 if sign == choices[0] else -1)


def metadata(path):
    with Image.open(path) as image:
        exif = image.getexif()
        gps = exif.get_ifd(34853)
        date = exif.get_ifd(34665).get(36867) or exif.get(306)
    row = {"date": text(date) if date else None, "status": "sin GPS"}
    if not all(i in gps for i in (1, 2, 3, 4)):
        return row
    lat = degrees(gps[2], gps[1], ("N", "S"))
    lon = degrees(gps[4], gps[3], ("E", "W"))
    if abs(lat) > 90 or abs(lon) > 180:
        raise ValueError("GPS")
    row.update(lat=lat, lon=lon)
    if 17 in gps:
        heading = float(gps[17])
        if 0 <= heading < 360:
            row.update(heading=heading, north=text(gps.get(16, "?")))
    return row


def plot_ref(part):
    return part.get("ref") or part["id"].split(".")[3].split("_")[0]


def add_escobar(data):
    """Huella estimada en la ortofoto municipal. No alterar la instantánea bruta."""
    spec = json.loads(Path(__file__).with_name("escobar-corner.json").read_text(encoding="utf-8-sig"))
    ref = spec["id"].split("-")[0]
    if any(plot_ref(p) == ref for p in data["buildings"]):
        return
    c, s = math.cos(.601), math.sin(.601)

    def ring(a, b, x, z):
        return [[-92.79+c*u-s*v, -53.374+s*u+c*v] for u, v in
                [(a, b), (a, z), (x, z), (x, b), (a, b)]]

    data["buildings"].append(dict(ref=ref, rings=[ring(*spec["outer"]), ring(*spec["court"])]))


class Survey:
    def __init__(self, data):
        if data["origin"] != [E, N] or data["crs"] != "EPSG:25830":
            raise ValueError("Marco métrico incompatible")
        self.half = data["side"]/2
        groups = defaultdict(list)
        for part in data["buildings"]:
            rings = part["rings"]
            ref = plot_ref(part)
            groups[ref].append(make_valid(Polygon(rings[0], rings[1:])))
        self.plots = {ref: union_all(parts) for ref, parts in groups.items()}
        self.roads = [(r["name"], LineString(r["points"])) for r in data["roads"]
                      if r["name"] and len(r["points"]) >= 2]

    def locate(self, row):
        if "lat" not in row:
            return
        x, z = project(row["lat"], row["lon"])
        if not max(abs(x), abs(z)) <= self.half:
            row["status"] = "fuera del piloto"
            return
        row.update(x=round(x, 2), z=round(z, 2), status="revisar")
        camera = Point(x, z)
        roads = sorted((line.distance(camera), name) for name, line in self.roads)
        if roads and roads[0][0] <= 40:
            row["nearestRoad"] = roads[0][1]
        ray = None
        if row.get("north") == "T":
            a = math.radians(row["heading"])
            ray = LineString([(x, z), (x+120*math.sin(a), z-120*math.cos(a))])
        candidates = []
        for ref, shape in self.plots.items():
            distance = camera.distance(shape)
            if distance > 120:
                continue
            hit = ray.intersection(shape) if ray is not None else None
            directed = hit is not None and not hit.is_empty and distance > 0
            target = nearest_points(camera, hit if directed else shape.boundary)[1]
            candidates.append(dict(ref=ref, metres=round(target.distance(camera), 1),
                                   onRay=directed, inside=distance == 0,
                                   point=[round(target.x, 2), round(target.y, 2)]))
        row["candidates"] = sorted(candidates, key=lambda c: (not c["onRay"], c["metres"]))[:6]


def scan(source, survey):
    seen = {}
    for path in sorted(source.rglob("*")):
        if path.suffix.lower() not in {".jpg", ".jpeg", ".heic", ".heif", ".png", ".webp", ".tif", ".tiff"}:
            continue
        if not path.is_file() or path.is_symlink() or not path.resolve().is_relative_to(source):
            continue
        name = path.relative_to(source).as_posix()
        try:
            with path.open("rb") as f:
                key = hashlib.file_digest(f, "sha256").hexdigest()
            if key in seen:
                seen[key]["files"].append(name)
                continue
            row = metadata(path)
        except (OSError, ValueError, TypeError, SyntaxError, OverflowError, ZeroDivisionError,
                Image.DecompressionBombError) as error:
            yield dict(files=[name], status="error", reason=type(error).__name__)
            continue
        row.update(id=key, files=[name], url=path.as_uri())
        survey.locate(row)
        seen[key] = row
        yield row


def sweeps(root, survey):
    """Read MappeoBarrio v2 without copying images or assuming embedded EXIF."""
    def local(parent, name, suffix):
        path = (parent/name).resolve(strict=True)
        if not path.is_relative_to(parent) or path.suffix.lower() != suffix:
            raise ValueError("Ruta de captura no válida")
        return path

    def load(path):
        return json.loads(path.read_text(encoding="utf-8-sig"))

    index = load(local(root, "index.json", ".json"))
    if index["version"] != 2:
        raise ValueError("Se necesita el índice de capturas v2")
    cache = {}
    for sweep in index["sweeps"]:
        manifest = local(root, sweep["paths"]["manifest"], ".json")
        shots = load(manifest)["shots"]
        if len(shots) != sweep["total_shots"]:
            raise ValueError(f"Barrido incompleto en {manifest.name}")
        for shot in shots:
            path = local(manifest.parent, shot["file"], ".png")
            if path.stat().st_size != shot["bytes"]:
                raise ValueError(f"Tamaño inesperado en {path.name}")
            lat, lon, heading, pitch = (float(shot[k]) for k in ("gps_lat","gps_lng","heading","pitch"))
            if not (-90 <= lat <= 90 and -180 <= lon <= 180 and 0 <= heading < 360 and -90 <= pitch <= 90):
                raise ValueError(f"Posición o ángulo inválido en {path.name}")
            key = lat, lon, heading
            if key not in cache:
                camera = dict(lat=lat, lon=lon, heading=heading, north="T")
                survey.locate(camera)
                cache[key] = camera
            name = path.relative_to(root).as_posix()
            yield dict(cache[key], id=name, files=[name], url=path.as_uri(), pitch=pitch,
                       sweep=sweep["sweep_id"], position=shot.get("pos", 0), node=shot["node_id"])


def main():
    parser = argparse.ArgumentParser()
    sources = parser.add_mutually_exclusive_group()
    sources.add_argument("--source", type=Path, default=BASE/"originals")
    sources.add_argument("--captures", type=Path)
    args = parser.parse_args()
    source = (args.captures or args.source).resolve()
    output = BASE/"mappeo" if args.captures else BASE
    if source == BASE/"originals":
        source.mkdir(parents=True, exist_ok=True)
    if not source.is_dir():
        parser.error("No se encuentra el directorio de originales")
    data = json.loads(PILOT.read_text(encoding="utf8"))
    add_escobar(data)
    survey = Survey(data)
    photos = list(sweeps(source, survey) if args.captures else scan(source, survey))
    # Las asociaciones revisadas sobreviven a renombrados y nuevas importaciones.
    index = source.parent/"index.json"
    if source == BASE/"originals" and index.exists():
        links = json.loads(index.read_text(encoding="utf8"))["photos"]
        for photo in photos:
            if photo.get("id") in links:
                photo["review"] = links[photo["id"]]
                photo["status"] = "cotejada"
                original = source/photo["files"][0]
                if original.suffix.lower() in {".heic", ".heif"}:
                    preview = output/"previews"/(photo["id"]+".jpg")
                    if not preview.exists():
                        preview.parent.mkdir(exist_ok=True)
                        with Image.open(original) as image:
                            thumb = ImageOps.exif_transpose(image)
                            thumb.thumbnail((1280, 1280))
                            thumb.convert("RGB").save(preview, quality=87)
                    photo["preview"] = preview.relative_to(output).as_posix()
    output.mkdir(parents=True, exist_ok=True)
    if not photos and (output/"inventory.json").exists() and json.loads((output/"inventory.json").read_text(encoding="utf8")):
        parser.error("Fuente vacía. Se conserva el inventario existente")
    inventory = json.dumps(photos, ensure_ascii=False, indent=2)
    shapes = [[plot_ref(b), b["rings"]] for b in data["buildings"]]
    roads = [r["points"] for r in data["roads"]]
    payload = json.dumps([photos, shapes, roads, survey.half], ensure_ascii=False).replace("<", "\\u003c")
    html = Path(__file__).with_name("references.html").read_text(encoding="utf8").replace("/*DATA*/", payload)
    for name, content in [("inventory.json", inventory), ("review.html", html)]:
        path = output/name
        tmp = path.with_suffix(".tmp")
        tmp.write_text(content, encoding="utf8")
        tmp.replace(path)
    print(len(photos), "registros", dict(Counter(r["status"] for r in photos)))
    if args.captures:
        print(len({p["node"] for p in photos}), "nodos distintos")
    else:
        print(sum(len(r["files"])-1 for r in photos), "duplicados")


if __name__ == "__main__":
    main()
