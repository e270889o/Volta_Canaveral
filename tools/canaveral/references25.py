"""Cruza la posición de cada encuadre con el manifiesto original de MappeoBarrio."""
import argparse
import csv
import json
import math
from pathlib import Path
import subprocess
from collections import Counter

from PIL import Image
from geo import project


def audit(captures, out):
    catalog = json.loads(subprocess.check_output([
        'node', '--input-type=module', '-e',
        "import {blocks,sweeps} from './tools/canaveral/cameras25.mjs';"
        "console.log(JSON.stringify({blocks,sweeps}))"
    ]))
    manifests = {}
    for key, folder in catalog['sweeps'].items():
        doc = json.loads((captures/folder/'manifest.json').read_text('utf-8-sig'))
        manifests[key] = {shot['file']: shot for shot in doc['shots']}
    co, si = math.cos(.601), math.sin(.601)
    records, positions, errors = [], set(), []
    for group, views in catalog['blocks'].items():
        for name, u, v, heading, pitch, ref, date in views:
            row = [group, name, ref, date, u, v, heading, pitch]
            if not ref:
                records.append(row + ['control', '', '', ''])
                continue
            if ref.startswith('propia-'):
                path = captures/'fotos-propias'/'delibes-001'/('foto-'+ref[7:]+'.jpg')
                if not path.is_file():
                    errors.append(ref)
                records.append(row + ['propia', '', '', ''])
                continue
            key, pos, h, p = ref.split('-')
            file = f'pos{pos}_h{h}_p{p}.png'
            path = captures/catalog['sweeps'][key]/file
            shot = manifests[key][file]
            positions.add((key, pos))
            with Image.open(path) as image:
                if image.size != (1249, 1187):
                    errors.append((ref, image.size))
            if [shot['pos'], shot['heading'], shot['pitch']] != list(map(int, (pos, h, p))):
                errors.append((ref, 'ángulos o posición en el manifiesto'))
            x, z = project(shot['gps_lat'], shot['gps_lng'])
            a = co*(x+92.79)+si*(z+53.374)
            b = co*(z+53.374)-si*(x+92.79)
            delta = math.hypot(u-a, v-b)
            offset = delta > .2 or heading != shot['heading']
            if offset != (group == 'delibes' and name in ('derecha', 'carga')):
                errors.append((ref, name, 'revisar posición y rumbo'))
            records.append(row + ['desplazada' if offset else 'alineada', round(a, 3),
                                  round(b, 3), round(delta, 3)])
    out.parent.mkdir(parents=True, exist_ok=True)
    with out.open('w', encoding='utf8', newline='') as file:
        writer = csv.writer(file, delimiter=';')
        writer.writerow(['serie','camara','referencia','fecha','u','v','rumbo','inclinacion',
                         'tipo','u_original','v_original','desplazamiento_m'])
        writer.writerows(records)
    print(len(positions), 'posiciones de barrido', dict(Counter(r[8] for r in records)))
    if errors:
        raise ValueError(errors)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('captures', type=Path)
    parser.add_argument('--out', type=Path, default=Path('work/delibes25/referencias.csv'))
    args = parser.parse_args()
    audit(args.captures, args.out)
