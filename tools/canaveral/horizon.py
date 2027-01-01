"""Genera solo relieve y siluetas de contexto desde el atlas local."""
import json
from pathlib import Path
from statistics import median
import shapely as sh
from geo import E, N

a = json.loads(Path("work/atlas/datos.js").read_text(encoding="utf8")[12:-1])
e, n, dx, dy, grid = a["mdt"]
step = 32
radius = 768


def sample(x, z):
    i, j = int((E+x-e)/dx), int((n-N+z)/dy)
    return median(v for row in grid[j-2:j+3] for v in row[i-2:i+3] if 400 < v < 900)


level = sample(0, 0)
terrain = []
for z in range(-radius, radius+1, step):
    row = []
    for x in range(-radius, radius+1, step):
        fade = min(1, max(0, (max(abs(x), abs(z))-256)/144))
        row.append(round((sample(x, z)-level)*fade, 1))
    terrain.append(row)

inner = sh.box(E-331, N-256, E+256, N+256)
outer = sh.box(E-radius, N-radius, E+radius, N+radius)
shells = []
for rings, attrs in a["partes"]:
    floors = attrs.get("plantas")
    if not floors or floors < 2:
        continue
    part = sh.Polygon(rings[0], rings[1:])
    if part.area < 24 or inner.intersects(part) or not outer.contains(part):
        continue
    outline = [[round(x-E, 1), round(N-y, 1)] for x, y in part.simplify(.8).exterior.coords]
    shells.append([floors, outline])
Path(__file__).with_suffix(".json").write_text(json.dumps(
    dict(step=step, terrain=terrain, shells=shells), separators=(",", ":")), encoding="utf8")
print(len(shells), "siluetas exteriores")
