"""Fondo de paseo fuera del límite municipal. No modifica la zona jugable."""
from pathlib import Path
import gzip
import json

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates, median_filter
import shapely as sh
from shapely import affinity

from geo import E, N

root = Path("work/atlas")
area = affinity.affine_transform(
    sh.from_geojson((root/"boundary.json").read_text(encoding="utf8")),
    [1, 0, 0, -1, -E, N])
with Image.open(root/"mdt.tif") as im:
    assert 25830 in im.tag_v2[34735]
    dx, dy, _ = im.tag_v2[33550]
    i, j, _, east, north, _ = im.tag_v2[33922]
    assert i == j == 0 and max(abs(dx-5), abs(dy-5)) < .01
    raw = np.asarray(im, dtype=float)

# Mismo corte NO-SE y redondeo que terrain.py en cada lado del contorno.
step = 8
band = area.buffer(88).difference(area)
west, top, right, bottom = band.bounds
x, z = np.meshgrid(np.arange(np.floor(west/step)*step, right, step),
                   np.arange(np.floor(top/step)*step, bottom, step))
sh.prepare(band)
mask = sh.intersects(band, sh.box(x, z, x+step, z+step))
origins = np.stack((x[mask], z[mask]), axis=-1)
pair = step*np.array([[[0, 0], [1, 0], [1, 1]], [[0, 0], [1, 1], [0, 1]]])
faces = sh.polygons((origins[:, None, None, :]+pair).reshape(-1, 3, 2))
parts = sh.get_parts(sh.constrained_delaunay_triangles(sh.intersection(faces, band)))
assert abs(sh.area(parts).sum()-band.area) < .01
triangles = sh.get_coordinates(parts).reshape(-1, 4, 2)[:, :3].round(3)
a, b, c = triangles.transpose(1, 0, 2)
cross = (b[:, 0]-a[:, 0])*(c[:, 1]-a[:, 1])-(b[:, 1]-a[:, 1])*(c[:, 0]-a[:, 0])
triangles[cross > 0] = triangles[cross > 0, ::-1]
points, indices = np.unique(triangles[cross != 0].reshape(-1, 2), axis=0, return_inverse=True)
x, z = points.T
coords = [(north-N+z)/dy-.5, (E+x-east)/dx-.5]
for samples, size in zip(coords, raw.shape):
    assert samples.min() >= 0 and samples.max() < size-1
smooth = gaussian_filter(median_filter(raw, 3), sigma=(10/dy, 10/dx))
height = map_coordinates(smooth, coords, order=1)
assert np.all((height > 400) & (height < 900))
# Los vértices compartidos se evalúan con grade en el visor para que coincidan.
seam = sh.distance(sh.points(points), area.boundary) < .002
edge = json.loads(Path(__file__).with_name("terrain.json").read_text(encoding="utf8"))["edge"]
shared_nodes = set(zip(edge[::2], edge[1::2]))
assert all(tuple(p) in shared_nodes for p in points[seam])
rows = [[u, None if shared else round(h, 3), v]
        for (u, v), h, shared in zip(points.tolist(), height.tolist(), seam)]
payload = json.dumps([rows, indices.ravel().tolist()], separators=(",", ":")).encode()
out = Path("work/canaveral/rim.gz")
out.parent.mkdir(parents=True, exist_ok=True)
out.write_bytes(gzip.compress(payload, mtime=0))
print("Franja exterior", len(rows), "vértices,", seam.sum(), "compartidos,", out.stat().st_size, "bytes")
