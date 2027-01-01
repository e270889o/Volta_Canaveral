"""Relieve del barrio 194 desde el MDT05 del IGN y el límite de atlas.py."""
import base64
import csv
import json
from pathlib import Path

import numpy as np
import shapely as sh
from shapely import affinity
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, median_filter
from scipy.interpolate import PchipInterpolator

from geo import E, N

with Image.open("work/atlas/mdt.tif") as im:
    assert 25830 in im.tag_v2[34735]
    dx, dy, _ = im.tag_v2[33550]
    i, j, _, east, north, _ = im.tag_v2[33922]
    assert i == j == 0 and max(abs(dx-5), abs(dy-5)) < .01
    raw = np.asarray(im, dtype=float)

# Alinear con la cuadrícula del piloto. Dos nodos de margen para interpolar
# hasta el último punto del perímetro sin repetir la altura del borde.
atlas = Path("work/atlas")
municipal = sh.from_geojson((atlas/"boundary.json").read_text(encoding="utf8"))
area = affinity.affine_transform(municipal, [1, 0, 0, -1, -E, N])
assert area.is_valid and area.contains(sh.box(-256, -256, 256, 256))
step = 8
west, top, right, bottom = area.bounds
x0, z0 = (int(np.floor(v/step)-2)*step for v in (west, top))
x1, z1 = (int(np.ceil(v/step)+2)*step for v in (right, bottom))
x, z = np.meshgrid(np.arange(x0, x1+1, step), np.arange(z0, z1+1, step))
coords = [(north-N+z)/dy-.5, (E+x-east)/dx-.5]
for samples, size in zip(coords, raw.shape):
    assert samples.min() > 12 and samples.max() < size-12
rows, cols = [slice(round(a.min())-12, round(a.max())+13) for a in coords]
crop = raw[rows, cols]
assert np.all((crop > 400) & (crop < 900))

# Suprimir picos aislados y escalones de cuantización del TIFF entero.
smooth = gaussian_filter(median_filter(raw, 3), sigma=(10/dy, 10/dx))
h = map_coordinates(smooth, coords, order=1)
# El MDT no resuelve los muros del pasaje. Al cruzar ambas parcelas introduce
# una pendiente transversal de hasta el 14 %. Ajustar una rasante longitudinal
# a cinco secciones del eje y enlazar con el relieve fuera del corredor.
c, s = np.cos(.601), np.sin(.601)
u = c*(x+92.79)+s*(z+53.374)
v = c*(z+53.374)-s*(x+92.79)
stations = np.array([54, 90, 124.5, 159, 194])
sx = -92.79-41.5*c-s*stations
sz = -53.374-41.5*s+c*stations
profile = map_coordinates(smooth, [(north-N+sz)/dy-.5, (E+sx-east)/dx-.5], order=1)
profile = np.maximum(np.minimum.accumulate(profile), profile[-1])
center = PchipInterpolator(stations, profile)(np.clip(v, stations[0], stations[-1]))
distance = np.maximum(abs(u+41.5)-12, abs(v-124)-70)
t = np.clip(1-distance/18, 0, 1)
h += t*t*(3-2*t)*(center-h)
datum = round(h[-z0//step, -x0//step])
assert datum == 648
sh.prepare(area)
inside = sh.contains_xy(area, x, z)
residual = abs(h-map_coordinates(raw, coords, order=1))[inside]
print("Origen", datum, "nodos interiores", inside.sum(), "rango", h[inside].min(), h[inside].max(),
      "residuo absoluto P50/P95", np.percentile(residual, [50, 95]))

# Las celdas completas se guardan por tramos de fila. Recortar las de borde
# por separado a ambos lados de la diagonal NO-SE compartida con heightOf.
xx, zz = x[:-1, :-1], z[:-1, :-1]
full = sh.contains_xy(area, xx+step/2, zz+step/2)
boundary = area.boundary
sh.prepare(boundary)
r, c = np.where(sh.intersects(boundary, sh.box(xx, zz, xx+step, zz+step)))
full[r, c] = False
starts = np.argwhere(np.diff(np.pad(full, [(0, 0), (1, 1)]), axis=1))
runs = [[int(j), int(i), int(end)] for (j, i), (_, end) in starts.reshape(-1, 2, 2)]
origins = np.stack((xx[r, c], zz[r, c]), axis=-1)
pair = step*np.array([[[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 1], [0, 1]]])
polygons = sh.polygons((origins[:, None, None, :]+pair).reshape(-1, 3, 2))
clipped = sh.intersection(polygons, area)
triangles = sh.get_parts(sh.constrained_delaunay_triangles(clipped))
edge = sh.get_coordinates(triangles).reshape(-1, 4, 2)[:, :3].round(3)

# Contrastar cada recorte, incluso los sectores sin nodos interiores.
centers = edge.mean(axis=1)
sizes = sh.area(sh.polygons(edge))
with (atlas/"sectores.csv").open(encoding="utf-8-sig") as f:
    sectors = list(csv.DictReader(f, delimiter=";"))
assert len(sectors) == 65
for row in sectors:
    cx, cz = int(row["este"])-E, N-int(row["norte"])
    cells = (abs(xx+step/2-cx)<256) & (abs(zz+step/2-cz)<256)
    rim = (abs(centers[:, 0]-cx)<256) & (abs(centers[:, 1]-cz)<256)
    covered = full[cells].sum()*step**2 + sizes[rim].sum()
    assert abs(float(row["m2"])-covered) < .1, row["id"]
total = full.sum()*step**2 + sizes.sum()
assert abs(area.area-total) < .2
print(len(sectors), "sectores,", total, "m²,", len(edge), "triángulos de borde")

# Primera cota de cada fila y diferencias en milímetros con signo.
mm = np.rint((h-datum)*1000).astype(np.int32)
delta = np.diff(mm, axis=1)
assert abs(delta).max() < 32768
grid = dict(x0=x0, z0=z0, step=step, nx=x.shape[1], nz=x.shape[0], datum=datum,
            first=mm[:, 0].tolist(), delta=base64.b64encode(delta.astype("<i2").tobytes()).decode(),
            runs=runs, edge=edge.ravel().tolist(), bounds=area.bounds)
Path(__file__).with_suffix(".json").write_text(json.dumps(grid, separators=(",", ":")), encoding="utf8")
