import {test} from 'node:test';
import assert from 'node:assert/strict';
import {solar,instants,localMinute} from './solar.js';

test('Madrid summer and winter transits, night and UTM orientation',()=>{
  for(const [date,expected] of [['2026-06-21T14:16',73],['2026-12-21T13:12',26.2]]){
    const s=solar(instants(date)[0]);
    assert.ok(Math.abs(s.elevation-expected)<.2);
    assert.ok(Math.abs(s.azimuth-180)<1);
    assert.ok(s.vector[2]>0 && Math.abs(Math.hypot(...s.vector)-1)<1e-8);
  }
  assert.ok(solar(instants('2026-06-21T00:00')[0]).elevation<0);
  assert.ok(solar(instants('2026-06-21T08:00')[0]).vector[0]>0);
  assert.ok(solar(instants('2026-06-21T20:00')[0]).vector[0]<0);
});

test('Madrid clock skips spring gap and disambiguates repeated hour',()=>{
  assert.deepEqual(instants('2026-03-29T02:30'),[]);
  const repeated='2026-10-25T02:30';
  const times=instants(repeated);
  assert.equal(times[1]-times[0],3600000);
  assert.deepEqual(times.map(localMinute),[repeated,repeated]);
});

test('apparent sun and shadow bearings relative to true north (PyEphem 4.2.1, PROJ)',()=>{
  for(const [local,az,alt] of [
    ['2026-06-21T06:48',58.28762,.24895],
    ['2026-06-21T08:15',71.58371,14.81157],
    ['2026-06-21T19:15',279.37796,26.25313],
    ['2026-12-21T13:12',179.92006,26.18489]
  ]){
    const state=solar(instants(local)[0]);
    const [x,,z]=state.vector;
    const bearing=(Math.atan2(-x,z)*180/Math.PI-.363553+360)%360;
    assert.ok(Math.abs(bearing-(az+180)%360)<.04);
    assert.ok(Math.abs(state.elevation-alt)<.04);
  }
});
