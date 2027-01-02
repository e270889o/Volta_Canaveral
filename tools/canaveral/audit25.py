"""Contraste local del piloto. Lee la instantánea de atlas.py sin modificarla."""
import argparse
import json
import math
from pathlib import Path

import numpy as np
from PIL import Image
import shapely as sh

from geo import E, N, UTM


def raster(path, epsg):
    with Image.open(path) as im:
        dx, dy, _ = im.tag_v2[33550]
        i, j, _, west, north, _ = im.tag_v2[33922]
        if epsg not in im.tag_v2[34735] or (i, j, west, north) != (0, 0, 450000, 4475096):
            raise ValueError(f"Revisar ejes y anclaje de {path.name}")
        return np.asarray(im), west, north, dx, dy


def samples(grid, geom):
    data, west, north, dx, dy = grid
    a, b, c, d = geom.bounds
    x = west + (np.arange(data.shape[1]) + .5) * dx
    y = north - (np.arange(data.shape[0]) + .5) * dy
    i, j = np.searchsorted(x, [a, c])
    k, l = np.searchsorted(-y, [-d, -b])
    return data[k:l, i:j][sh.contains_xy(geom, x[None, i:j], y[k:l, None])]


def roof_colour(grid, geom):
    pixels = samples(grid, geom)
    if len(pixels) < 40:
        return None
    # Recorte conservador de sombras y blancos. No identifica paneles ni maquinaria.
    light = pixels @ [.2126, .7152, .0722]
    lo, hi = np.percentile(light, [40, 85])
    clear = pixels[(light >= max(lo, 90)) & (light <= min(hi, 240))]
    if len(clear) < 20:
        return None
    return dict(rgb=np.median(clear, axis=0).round().astype(int).tolist(),
                retenidos=len(clear), total=len(pixels))


def inner_parts(block, parts, orthos):
    # Una parte de una sola planta puede ser un porche exterior. Comprobar
    # cuánto ocupa realmente un vacío rodeado por plantas superiores.
    voids = sh.geometry.Polygon(block.exterior).difference(block)
    c, s = math.cos(.601), math.sin(.601)
    for geom, floors in parts:
        if floors == 1 and voids.intersection(geom).area > .98*geom.area:
            role = 'patio sobre planta baja'
        elif floors == 9 and block.intersection(geom).area > .98*geom.area:
            role = 'remate de nueve plantas'
        else:
            continue
        x, z = geom.centroid.x-E+92.79, N-geom.centroid.y+53.374
        sample = geom.buffer(-1)
        measurements = {}
        for year, grid in orthos.items():
            rgb = samples(grid, sample)
            if not len(rgb):
                continue
            light = rgb @ [.2126, .7152, .0722]
            measurements[year] = dict(pixels=len(rgb),
                                      p10_50_90=np.percentile(light, [10, 50, 90]).round().astype(int).tolist(),
                                      color=roof_colour(grid, sample))
        yield dict(tipo=role, centro_uv=[round(c*x+s*z, 2), round(c*z-s*x, 2)],
                   area=round(geom.area, 2), ortofotos=measurements)


def audit(folder):
    terrain = raster(folder/'mdt.tif', 25830)
    surface = raster(folder/'mds.tif', 3042)
    orthos = {}
    for year, prefix in [(2023, ''), (2025, 'mad-')]:
        with Image.open(folder/(prefix+'piloto.jpg')) as im:
            if im.size != (2048, 2048):
                raise ValueError('Se requiere la ortofoto de 512 m a 25 cm')
            orthos[year] = np.asarray(im.convert('RGB')), E-256, N+256, .25, .25
    targets = [('2433404VK5723C', (452324, 4473027)), ('2433405VK5723C', (452258, 4473071)),
               ('2331204VK5723A', (452213, 4472865)), ('2331206VK5723A', (452212, 4473004)),
               ('2331204VK5723A', (452277, 4472958)), ('2331205VK5723A', (452263, 4472899)),
               ('2331204VK5723A', (452227, 4472924)), ('2331206VK5723A', (452161, 4472969)),
               ('2331206VK5723A', (452198, 4472944)), ('2331203VK5723A', (452148, 4472910)),
               ('2230108VK5723A', (452124, 4472874)), ('2230109VK5723A', (452188, 4472829))]
    coverage = {year: sh.box(E-256, N-256, E+256, N+256) for year in orthos}
    # Alto e Imperio atraviesan el borde occidental. La tesela de Madrid
    # tiene la misma escala. No mezclar con las de 1 m del atlas general.
    if (folder/'mad--1_0.jpg').exists():
        with Image.open(folder/'mad--1_0.jpg') as west:
            if west.size != (2048, 2048):
                raise ValueError('Comprobar tesela municipal occidental')
            data = np.concatenate((np.asarray(west.convert('RGB')), orthos[2025][0]), axis=1)
            orthos[2025] = data, E-768, N+256, .25, .25
            coverage[2025] = sh.box(E-768, N-256, E+256, N+256)
    parts = {ref: [] for ref, _ in targets}
    for feature in json.loads((folder/'partes.geojson').read_text(encoding='utf8'))['features']:
        ref = feature['properties']['ref']
        if ref in parts:
            geom = sh.transform(sh.geometry.shape(feature['geometry']), UTM.transform, interleaved=False)
            parts[ref].append((geom, feature['properties']['plantas']))
    for ref, point in targets:
        union = sh.union_all([g for g, floors in parts[ref] if floors > 1])
        block = min(sh.get_parts(union), key=sh.Point(point).distance)
        if block.distance(sh.Point(point)) > 2 or block.area < 100:
            raise ValueError(f'Comprobar el bloque de {ref}')
        interior = block.buffer(-2)
        ground = samples(terrain, block.buffer(6).difference(block))
        heights = samples(surface, interior)
        # Excluir bordes de cada nivel y patios incluso cuando el bloque sea continuo.
        roofs = sh.union_all([g.buffer(-1.5) for g, floors in parts[ref]
                              if floors > 1 and g.intersects(block)]).intersection(interior)
        details = list(inner_parts(block, parts[ref], orthos)) if ref=='2433404VK5723C' else []
        yield dict(ref=ref, centro=point, superficie=round(block.area), mdt=[int(ground.min()), int(ground.max())],
                   interiores=details,
                   cobertura_muestra_pct={year: round(100*roofs.intersection(zone).area/roofs.area, 1)
                                          if roofs.area else 0 for year, zone in coverage.items()},
                   muestras=len(heights), positivas=int((heights > 0).sum()),
                   cubiertas={year: roof_colour(grid, roofs) for year, grid in orthos.items()})


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('atlas', nargs='?', type=Path, default=Path('work/atlas'))
    print(json.dumps(list(audit(parser.parse_args().atlas)), indent=2))
