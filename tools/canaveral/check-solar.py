# Validación independiente opcional. Requiere pyproj y ephem.
from datetime import datetime, timedelta, timezone
import json
import math
from pathlib import Path
import subprocess

import ephem
from pyproj import Proj
from geo import E, N, GPS

root = Path(__file__).resolve().parents[2]
lon, lat = GPS.transform(E, N)
gamma = Proj('EPSG:25830').get_factors(lon, lat).meridian_convergence
print('Origen, latitud, longitud y convergencia', E, N, lat, lon, gamma)
observer = ephem.Observer()
observer.lon, observer.lat = math.radians(lon), math.radians(lat)
observer.elevation, observer.temp = 642, 15
start = datetime(2026, 1, 1, tzinfo=timezone.utc)
dates = [start + timedelta(minutes=15*i) for i in range(365*96)]
js = '''
import {site, solar, trueNorth} from './tools/canaveral/solar.js';
import fs from 'node:fs';
const samples=JSON.parse(fs.readFileSync(0,'utf8')).map(ms=>solar(ms));
console.log(JSON.stringify({site,trueNorth,samples}));
'''
actual = json.loads(subprocess.check_output(
    ['node', '--input-type=module', '-e', js], cwd=root,
    input=json.dumps([int(t.timestamp()*1000) for t in dates]).encode()))
assert actual['site']['origin'] == [E, N]
assert abs(actual['site']['lat']-lat)<1e-7 and abs(actual['site']['lon']-lon)<1e-7
assert abs(actual['site']['convergence']-gamma)<1e-7
x, _, z = actual['trueNorth']
assert abs(math.degrees(math.atan2(x, -z))+gamma)<1e-7
errors = {'azimuth': [], 'geometric': [], 'apparent': [], 'shadow': [], 'low': []}
def delta(a, b):
    return abs((a-b+180)%360-180)

for date, state in zip(dates, actual['samples'], strict=True):
    observer.date = date
    observer.pressure = 0
    sun = ephem.Sun(observer)
    az, alt = math.degrees(sun.az), math.degrees(sun.alt)
    errors['geometric'].append(abs(state['geometric']-alt))
    if alt < -1:
        continue
    observer.pressure = 939
    apparent = math.degrees(ephem.Sun(observer).alt)
    x, y, z = state['vector']
    assert abs(math.degrees(math.asin(y))-state['elevation']) < 1e-7
    errors['azimuth'].append(delta(az, state['azimuth']))
    errors['low' if alt < 5 else 'apparent'].append(abs(apparent-state['elevation']))
    if alt > 0:
        errors['shadow'].append(delta(math.degrees(math.atan2(-x,z))+gamma, az+180))
for key, values in errors.items():
    print(key, len(values), 'max (deg)', round(max(values), 5))
    assert max(values) < (.25 if key == 'low' else .08)
