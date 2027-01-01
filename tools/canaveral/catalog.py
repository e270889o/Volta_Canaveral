"""Une piezas contiguas de una misma referencia sin unir edificios aislados."""
import base64
import csv
import gzip
import json
from pathlib import Path
import numpy as np
import shapely as sh
from geo import E, N

root = Path('work/district/world')
raw = base64.b64decode(''.join(json.loads((root/'buildings.json').read_text())))
size = int.from_bytes(raw[4:8], 'little')
sections = json.loads(raw[8:8+size])['sections']


def column(name):
    kind, offset, n = sections[name]
    return np.frombuffer(raw, kind, n, offset+8+size)


refs = json.loads((root/'plots.json').read_text())
with open('work/atlas/catastro.csv', encoding='utf-8-sig') as file:
    rows = {r['ref']: r for r in csv.DictReader(file, delimiter=';')}
points = column('ring.xy').reshape(-1, 2)
at, rings = column('ring.at'), column('rings')
pieces = {}
for i, plot in enumerate(column('plot')):
    outlines = [points[at[j]:at[j+1]] for j in range(rings[i], rings[i+1])]
    pieces.setdefault(refs[plot], {})[i] = sh.Polygon(outlines[0], outlines[1:]).buffer(0)

blocks = []
ids = [None]*len(column('plot'))
for ref, parts in pieces.items():
    row = rows[ref]
    union = sh.union_all(list(parts.values()), grid_size=.01)
    for poly in sh.get_parts(union):
        members = [i for i, part in parts.items() if poly.covers(part.representative_point())]
        if not members:
            continue
        x, z = np.round(poly.centroid.coords[0], 2).tolist()
        key = f'{ref}-{round(E+x)}-{round(N-z)}'
        height = round(float(max(column('h')[members])), 2)
        for i in members:
            assert ids[i] is None
            ids[i] = len(blocks)

        blocks.append(dict(id=key, x=x, z=z, height=height, use=row['uso'], floors=int(row['plantas_max']),
                           street=row['via_proxima'], area=round(poly.area),
                           outline=np.round(poly.exterior.coords[:-1], 2).tolist()))

assert None not in ids and len(set(b['id'] for b in blocks)) == len(blocks)
boundary = sh.from_geojson(Path('work/atlas/boundary.json').read_text())
edge = np.round((np.array(boundary.exterior.coords)-[E, N])*[1, -1], 3).tolist()
print(len(blocks), 'bloques', len(ids), 'volúmenes')
Path('work/district/data/catalog.json').write_text(json.dumps(dict(blocks=blocks, ids=ids, edge=edge), separators=(',', ':')), encoding='utf8')

data = root.parent/'data'
payload = dict(blocks=blocks, ids=ids, edge=edge, streets=(data/'streets.json').read_text(),
               cells=[p.read_text() for p in sorted((data/'cells').glob('*.json'))])
packed = gzip.compress(json.dumps(payload, separators=(',', ':')).encode(), mtime=0)
Path('tools/canaveral/data/district.json').write_text(json.dumps(base64.b64encode(packed).decode()))
