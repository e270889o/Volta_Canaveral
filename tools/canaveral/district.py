"""Reconstruir el distrito sin sobrescribir las cuatro celdas históricas."""
import json
import os
import pickle
import subprocess
import sys
from pathlib import Path

import numpy as np
import shapely as sh
from geo import E, N

os.chdir(Path(__file__).resolve().parents[2])
base = Path('work/district')
world, data = base/'world', base/'data'
world.mkdir(exist_ok=True, parents=True)
env = dict(os.environ, VOLTA_CITY='canaveral', VOLTA_CANAVERAL_DISTRICT='1', PYTHONUTF8='1')
env.pop('CACHE', None)


def run(*cmd):
    subprocess.run(cmd, check=True, env=env)


if '--reuse' not in sys.argv:
    run(sys.executable, 'tools/extract.py', 'work/canaveral/madrid.osm.pbf', base/'osm.pkl')
    records = {}
    with open('work/atlas/bu.ndjson', encoding='utf8') as src:
        for line in src:
            kind, ref, floors, attrs, wkt = json.loads(line)
            if kind != 'part' or not floors or floors <= 0:
                continue
            p = sh.from_wkt(wkt)
            rings = [(np.array(r.coords)-[E, N])*[1, -1] for r in [p.exterior, *p.interiors]]
            records.setdefault(ref, dict(**attrs, parts=[]))['parts'].append((floors, rings))
    with (base/'cad.pkl').open('wb') as dst:
        pickle.dump(records, dst)
run(sys.executable, 'tools/build_map.py', base/'osm.pkl', base/'cad.pkl', '-', '-', world)
run('node', 'tools/kerb-ease.mjs', world)
run('node', 'tools/map-check.mjs', world)
run('node', 'tools/cells.mjs', world, data)
run('node', 'tools/cells-check.mjs', world, data)
run(sys.executable, 'tools/canaveral/catalog.py')
