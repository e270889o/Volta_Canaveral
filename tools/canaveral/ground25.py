"""Candidatos de suelo en el piloto de 512 m. No modifica datos del paseo."""
import argparse
from collections import Counter
import csv
import json
from pathlib import Path

import numpy as np
from PIL import Image
import shapely as sh

from geo import E, N, GPS, UTM


def map_page(atlas, out, layers):
    labels = ['duda', 'edificio', 'asfalto', 'pavimento', 'tierra', 'vegetacion']
    payload = {
        'codes': [''.join(str(labels.index(c)) for c in layer.flat) for layer in layers],
        'origin': [E-255, N+255],
        'images': [(atlas/file).resolve().as_uri() for file in ('piloto.jpg','mad-piloto.jpg')],
    }
    source = Path(__file__).with_name('ground25.html').read_text('utf8')
    (out/'index.html').write_text(source.replace('/*DATA*/null', json.dumps(payload)), encoding='utf8')


def masks(atlas, x, y):
    # Centro de celda de 2 m. Descartar en vivienda un margen mayor que su semidiagonal.
    bounds = sh.box(*GPS.transform_bounds(E-265, N-265, E+265, N+265))

    def layer(name, select):
        data = json.loads((atlas/f'{name}.geojson').read_text('utf8'))
        for item in data['features']:
            if select(item['properties']):
                geom = sh.geometry.shape(item['geometry'])
                if bounds.intersects(geom):
                    yield sh.transform(geom, UTM.transform, interleaved=False)

    def mask(items, margin):
        polygon = sh.union_all(list(items)).buffer(margin)
        sh.prepare(polygon)
        return sh.contains_xy(polygon, E-256+x/4, N+256-y/4)

    built = mask(layer('partes', lambda p: p['plantas'] > 0), 2)
    cars = {'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street'}
    roads = mask(layer('vias', lambda p: p['via'] in cars and not p['obra']), 5)
    walk = mask(layer('vias', lambda p: p['via'] in cars | {'pedestrian', 'footway', 'cycleway'}
                      and not p['obra']), 18)
    return built, roads, walk


def classify(image, year, built, road, walk):
    # RGB mediano y dispersión del brillo de 64 píxeles por celda.
    patches = image.reshape(256, 8, 256, 8, 3)
    rgb = np.median(patches, axis=(1, 3))
    spread = patches.mean(axis=4).std(axis=(1, 3))
    red, green, blue = rgb.transpose(2, 0, 1)
    light = rgb.mean(axis=2)
    value = np.full(light.shape, 'duda', dtype='<U12')
    even = spread < 9
    recent = year == 2025
    neutral = (red-green <= (5 if recent else 2)) & (red-blue < 16) & (red >= blue)
    paving = (light >= (164 if recent else 181)) & (light <= 215)
    asphalt = (light >= (126 if recent else 146)) & (light < (155 if recent else 174))
    value[even & neutral & road & asphalt] = 'asfalto'
    value[even & neutral & ~road & walk & paving] = 'pavimento'
    value[even & ~road & (red-green >= 6) & (red-blue >= 18) &
          (light > 120) & (light < 202)] = 'tierra'
    value[(spread < 18) & (green-red >= 4) & (green-blue >= 14) &
          (light > 55) & (light < 160)] = 'vegetacion'
    value[built] = 'edificio'
    return value, rgb.astype(int)


def compare(atlas, out):
    y, x = np.mgrid[4:2048:8, 4:2048:8]
    masks25 = masks(atlas, x, y)
    layers = []
    for year, file in [(2023, 'piloto.jpg'), (2025, 'mad-piloto.jpg')]:
        with Image.open(atlas/file) as im:
            if im.size != (2048, 2048):
                raise ValueError(f'Comprobar la resolución de {file}')
            layers.append(classify(np.asarray(im.convert('RGB')), year, *masks25))
    (before, rgb1), (after, rgb2) = layers
    stable = np.where(before == after, after, 'duda')
    out.mkdir(exist_ok=True, parents=True)
    map_page(atlas, out, [before, after, stable])
    with (out/'suelo.csv').open('w', encoding='utf8', newline='') as f:
        writer = csv.writer(f, delimiter=';')
        writer.writerow(['este', 'norte', '2023', '2025', 'coincidencia', 'rgb23', 'rgb25'])
        for i, j in np.ndindex(stable.shape):
            writer.writerow([E-255+2*j, N+255-2*i, before[i,j], after[i,j], stable[i,j],
                             *[' '.join(map(str, a[i,j])) for a in (rgb1, rgb2)]])
    # Controles de lectura visual. Las piscinas y las sombras no son pavimento.
    checks = {
        'asfalto': [(329,647), (609,839), (1437,429), (1061,450)],
        'pavimento': [(332,712), (481,814), (995,437), (1125,555)],
        'vegetacion': [(144,906), (446,1138), (1106,1834), (55,1055)],
        'tierra': [(917,62), (1021,213), (1631,113), (1708,88)],
        'duda': [(650,650), (1690,1084), (1551,970)],
        'edificio': [(664,767), (415,568), (1432,680)]
    }
    results = []
    for expected, points in checks.items():
        for px, py in points:
            i, j = py//8, px//8
            results.append([px, py, expected, before[i,j], after[i,j], stable[i,j]])
    report = {'celdas': [dict(Counter(a.ravel().tolist())) for a in (before, after, stable)],
              'controles': results}
    (out/'control.json').write_text(json.dumps(report, indent=2), encoding='utf8')
    return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('atlas', type=Path, nargs='?', default=Path('work/atlas'))
    report = compare(parser.parse_args().atlas, Path('work/delibes25/suelos'))
    for row in report['celdas'] + report['controles']:
        print(json.dumps(row))
