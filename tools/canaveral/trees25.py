"""Inventario del Ayuntamiento de Madrid y señal verde en torno a cada pie."""
import argparse
import csv
import math
from pathlib import Path

import numpy as np
from PIL import Image

from geo import E, N, HALF
from elevation25 import focal, plane, triangulate, ROTATIONS
from statistics import median


def crowns():
    # Puntas de copas en octubre de 2025. El camión oculta casi todo el peral
    # menor en 001. La altura de cámara se aproxima por la base de la farola.
    f = median(focal(*pair) for pair in ROTATIONS)
    left, right = (7.13, 11.52, 60), (17.69, 10.46, 0)
    _, base = triangulate(left, right, (744, 860), f)
    camera = (714-593.5)*plane(*right, 860, f, base)[1]
    print('Altura estimada de cámara', round(camera, 2))
    for a, b, y, z in [(665, 763, 354, 309), (270, 485, 420, 483)]:
        u, v = triangulate(left, right, (a, b), f)
        h1 = (593.5-y)*plane(*left, a, f, v)[1]
        h2 = (593.5-z)*plane(*right, b, f, v)[1]
        print('Peral u/v, elevaciones sobre cámara y altura orientativa',
              *(round(n, 2) for n in (u, v, h1, h2, camera+(h1+h2)/2)))


def median_strip():
    f = median(focal(*pair) for pair in ROTATIONS)
    first, second = (7.13, 11.52, 210), (-3.45, 10.68, 210)
    # La fila delantera está cerca de v=20 en el inventario municipal.
    for view, x, top, root in [(first, 499, 292, 721), (first, 1054, 314, 740),
                               (second, 825, 305, 708)]:
        u, scale = plane(*view, x, f, 20)
        print('Almez u y altura visual', round(u, 2), round((root-top)*scale, 2))
    for label, marks in [('Tronco', (1054, 282)), ('Banco', (1150, 424)), ('Farola', (891, 468))]:
        print(label, 'u/v', *(round(n, 2) for n in triangulate(first, second, marks, f)))


def furniture_alto():
    f = median(focal(*pair) for pair in ROTATIONS)
    a = (-147.53,172.12)
    b = (-147.59,182.55,90)
    # Desde Delibes 1-078 y 2-014 hacia los tres de recogida selectiva.
    for left,right in [(472,567),(759,615),(943,716),(1095,912)]:
        u,v = triangulate((-147.49,162.15,150),(*a,60),(left,right),f)
        print('Contenedor norte',left,right,round(u,2),round(v,2))
    for h,left,right in [(120,663,207),(180,401,264),(180,594,401),(180,723,691)]:
        u,v = triangulate((*a,h),b,(left,right),f)
        print('Contenedor sur',left,right,round(u,2),round(v,2))
    for label,first,second,cols in [
        ('Peral',(*a,120),(-147.59,182.55,120),(1101,490)),
        ('Banco',(-147.59,182.55,150),(-143.75,199.36,90),(460,427)),
        ('Farola',(-147.59,182.55,150),(-143.75,199.36,90),(343,477)),
        ('Tronco seco',(-147.59,182.55,150),(-143.75,199.36,90),(779,404)),
        ('Señal',(-147.07,192.51,120),(-143.75,199.36,90),(1032,373)),
        ('Peral 007',(-82.8,204.5,30),(-72.94,204.37,0),(620,449)),
        ('Farola 007',(-82.8,204.5,30),(-72.94,204.37,0),(996,634))]:
        print(label,*(round(n,2) for n in triangulate(first,second,cols,f)))


def green(atlas, filename):
    with Image.open(atlas/filename) as photo:
        if photo.size != (2048, 2048):
            raise ValueError(f'Revisar resolución de {filename}')
        red, g, blue = np.asarray(photo.convert('RGB'), dtype=int).transpose(2, 0, 1)
        return (g-red >= 4) & (g-blue >= 14) & (g > 55) & (g < 180)


def nearby(mask, x, z):
    # Fracción de píxeles de vegetación en un radio de 1,5 m, recortado al piloto.
    i, j = (z+HALF)*4, (x+HALF)*4
    r, c = np.ogrid[max(0, int(i)-6):min(2048, int(i)+7),
                    max(0, int(j)-6):min(2048, int(j)+7)]
    return round(100*mask[r, c][(r+.5-i)**2+(c+.5-j)**2 <= 36].mean(), 1)


def inventory(src, atlas, west=False, imperio=False, jardines=False):
    expanded = west or imperio or jardines
    before, after = [green(atlas, file) for file in ('piloto.jpg', 'mad-piloto.jpg')]
    western = green(atlas, 'mad--1_0.jpg') if expanded else None
    co, si = math.cos(.601), math.sin(.601)
    with src.open(encoding='utf-8-sig') as file:
        for row in csv.DictReader(file, delimiter=';'):
            if row['NUM_DISTRITO'] != '19' or not row['X'] or not row['Y']:
                continue
            x, z = float(row['X'])-E, N-float(row['Y'])
            if abs(x) > (3*HALF if expanded and x < 0 else HALF) or abs(z) > HALF:
                continue
            u = round(co*(x+92.79)+si*(z+53.374), 2)
            v = round(co*(z+53.374)-si*(x+92.79), 2)
            if west and not (-155 < u < -108 and 80 < v < 180):
                continue
            if imperio and not ((-155 < u < -108 and 180 <= v < 198) or
                                (-112 <= u < 31 and 194 < v < 214)):
                continue
            if jardines and not ((-155 < u < -108 and 208 < v < 252) or
                                 (27.5 < u < 35 and 211 < v < 244)):
                continue
            old = nearby(before, x, z) if x >= -HALF else ''
            recent = nearby(after, x, z) if x >= -HALF else nearby(western, x+2*HALF, z)
            yield (u, v, row['ASSETNUM'], row['ESPECIE'], row['ALTURA_TOTAL'].replace(',', '.'),
                   row['PERIMETRO'], old, recent)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('atlas', type=Path)
    parser.add_argument('--csv', type=Path, default=Path('work/delibes25/arbolado2026.csv'))
    sector = parser.add_mutually_exclusive_group()
    sector.add_argument('--jardines', action='store_true', help='Parque de Jardines y Escobar')
    sector.add_argument('--imperio', action='store_true', help='Parque sur y calle de Imperio Argentina')
    sector.add_argument('--oeste', action='store_true', help='Paseo de Alto del Esparragal')
    parser.add_argument('--out', type=Path)
    args = parser.parse_args()
    if args.out is None:
        args.out = Path('work/delibes25/arbolado')/('jardines.csv' if args.jardines else
                                                    'imperio.csv' if args.imperio else
                                                    'alto.csv' if args.oeste else 'piloto.csv')
    trees = sorted(inventory(args.csv, args.atlas, args.oeste, args.imperio, args.jardines))
    args.out.parent.mkdir(parents=True, exist_ok=True)
    with args.out.open('w', encoding='utf8', newline='') as file:
        writer = csv.writer(file, delimiter=';')
        writer.writerow(['u', 'v', 'id', 'especie', 'altura_m', 'perimetro_cm', 'verde23_%', 'verde25_%'])
        writer.writerows(trees)
    if args.oeste or args.imperio or args.jardines:
        print(len(trees), 'pies en Jardines' if args.jardines else 'pies en Imperio' if args.imperio else 'pies en el paseo de Alto')
        for tree in sorted(trees, key=lambda a:a[1]):
            print(*tree)
        if args.jardines:
            f = median(focal(*pair) for pair in ROTATIONS)
            for label, marks in [('Cartel', (1133,1177)), ('Farola', (1176,1235)),
                                 ('Poste oeste', (971,1012)), ('Poste este', (878,927))]:
                pos = triangulate((-123.41,202.61,180), (-113.18,203.52,210), marks, f)
                print(label, *(round(n,2) for n in pos))
            for marks in [(541,213), (1064,713)]:
                pos = triangulate((-147.32,222.36,120), (-147.32,232.52,120), marks, f)
                print('Farola desde Alto', *(round(n,2) for n in pos))
        if args.imperio:
            furniture_alto()
        raise SystemExit(0)
    print(len(trees), 'pies en el piloto')
    crowns()
    median_strip()
    for tree in trees:
        u, v = tree[:2]
        if (-36 < u < 19 and -1 < v < 5) or (28 < u < 33 and -54 < v < -10):
            print(*tree)
