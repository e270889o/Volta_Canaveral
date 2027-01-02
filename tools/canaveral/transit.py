"""Extraer solo el tramo del piloto del GTFS de EMT publicado por el CRTM."""
import csv
import hashlib
import io
import json
from collections import defaultdict
from datetime import date
from math import cos, sin
from pathlib import Path
from zipfile import ZipFile

from pyproj import Transformer

root = Path("work/canaveral")
source = root / "crtm.zip"
archive = ZipFile(source)
transform = Transformer.from_crs(4326, 25830, always_xy=True)
pairs = [["4801", "51003"], ["4722", "4803"]]
ids = set(sum(pairs, []))


def rows(name):
    with archive.open(name+".txt") as file:
        yield from csv.DictReader(io.TextIOWrapper(file, encoding="utf-8-sig"))


def position(row):
    x, y = transform.transform(row["stop_lon"], row["stop_lat"])
    x, z = x-452410+92.79, 4472960-y+53.374
    return [round(x*cos(.601)+z*sin(.601), 2), round(z*cos(.601)-x*sin(.601), 2)]


def seconds(text):
    h, m, s = map(int, text.split(":"))
    return 3600*h+60*m+s


stops = {r["stop_id"]: dict(name=r["stop_name"], uv=position(r))
         for r in rows("stops") if r["stop_id"] in ids}
assert set(stops) == ids
lines = {r["route_id"]: r["route_short_name"] for r in rows("routes")
         if r["route_short_name"] in {"159", "E5", "N6"}}
trips = {r["trip_id"]: r for r in rows("trips") if r["route_id"] in lines}
times = defaultdict(dict)
for row in rows("stop_times"):
    if row["trip_id"] in trips and row["stop_id"] in ids:
        times[row["trip_id"]][row["stop_id"]] = seconds(row["arrival_time"])

runs = defaultdict(list)
for key, times_by_stop in times.items():
    trip = trips[key]
    direction = next(i for i, pair in enumerate(pairs) if set(pair) == set(times_by_stop))
    a, b = [times_by_stop[stop] for stop in pairs[direction]]
    assert 0 < b-a < 600
    runs[trip["service_id"]].append([a, b, direction, lines[trip["route_id"]], trip["trip_headsign"]])
for group in runs.values():
    group.sort()
assert {"LA", "SA", "FE"} <= runs.keys()
week = "monday tuesday wednesday thursday friday saturday sunday".split()
services = {r["service_id"]: [r["start_date"], r["end_date"], "".join(r[d] for d in week)]
            for r in rows("calendar") if r["service_id"] in runs}
exceptions = defaultdict(dict)
for row in rows("calendar_dates"):
    if row["service_id"] in services:
        exceptions[row["date"]][row["service_id"]] = row["exception_type"] == "1"
data = dict(stops=stops, pairs=pairs, services=services, exceptions=exceptions, runs=runs,
            edition=date(*archive.getinfo("stop_times.txt").date_time[:3]).isoformat(),
            sha256=hashlib.sha256(source.read_bytes()).hexdigest(),
            source="https://crtm.maps.arcgis.com/home/item.html?id=868df0e58fca47e79b942902dffd7da0",
            terms=["https://www.crtm.es/licencia-de-uso/", "https://mobilitylabs.emtmadrid.es/sip/terms-of-use"])
(root/"transit.json").write_text(json.dumps(data, separators=(",", ":")), encoding="utf-8")
print(data["edition"], {k: len(v) for k,v in runs.items()})
