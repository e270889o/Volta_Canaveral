"""Build the El Cañaveral pilot using Volta's map and cell tools."""
import hashlib
import json
import os
import pickle
import shutil
import subprocess
import sys
from pathlib import Path

import osmium
from shapely import LineString, Point
from geo import E, N, HALF, GPS, UTM

ROOT = Path(__file__).resolve().parents[2]
BASE = Path("work/canaveral")
PBF, ZIP = BASE / "madrid.osm.pbf", BASE / "madrid.zip"
WORLD, DATA = BASE / "world", BASE / "data"


def start_point(osm):
    # Central commercial address on the frontage, not a surveyed doorway.
    lon, lat, tags = next((lon, lat, tags) for key, lon, lat, tags in osm["nodes"]
                          if key == 10011137794)
    if tags.get("addr:housenumber") != "25" or tags.get("addr:postcode") != "28052":
        raise ValueError("Check the address at Miguel Delibes 25")
    walk = next(LineString([UTM.transform(*p) for p in line])
                for key, tags, line, _ in osm["ways"]
                if key == 1284509692 and tags.get("highway") == "footway")
    anchor = Point(UTM.transform(lon, lat))
    point = walk.interpolate(walk.project(anchor))
    if point.distance(anchor) > 15:
        raise ValueError("Check sidewalk at Miguel Delibes 25")
    return dict(address="Avenida Miguel Delibes 25, 28052 Madrid",
                x=round(point.x-E, 3), z=round(N-point.y, 3),
                lonLat=GPS.transform(point.x, point.y))


def main():
    os.chdir(ROOT)
    node = shutil.which("node")
    if not node:
        raise RuntimeError("Activate the Node 22 environment first")
    env = dict(os.environ, VOLTA_CITY="canaveral", PYTHONUTF8="1")
    env.pop("CACHE", None)

    def run(*args):
        subprocess.run(args, check=True, env=env)

    WORLD.mkdir(parents=True, exist_ok=True)
    osm, cad = BASE / "osm.pkl", BASE / "cadastre.pkl"
    run(sys.executable, "tools/extract.py", PBF, osm)
    run(sys.executable, "tools/cadastre.py", ZIP, cad)
    run(sys.executable, "tools/build_map.py", osm, cad, "-", "-", WORLD)
    run(node, "tools/kerb-ease.mjs", WORLD)
    run(node, "tools/map-check.mjs", WORLD)
    run(node, "tools/cells.mjs", WORLD, DATA)
    run(node, "tools/cells-check.mjs", WORLD, DATA)

    with osm.open("rb") as f:
        start = start_point(pickle.load(f))
    meta = dict(origin=[E, N], side=HALF*2, crs="EPSG:25830", start=start,
                timestamp=osmium.io.Reader(str(PBF)).header().get("osmosis_replication_timestamp"))
    for path in (PBF, ZIP):
        with path.open("rb") as f:
            meta[path.name] = hashlib.file_digest(f, "sha256").hexdigest()
    (DATA / "pilot.json").write_text(json.dumps(meta, ensure_ascii=False), encoding="utf8")
    run(node, "tools/canaveral/preview.mjs")


if __name__ == "__main__":
    main()
