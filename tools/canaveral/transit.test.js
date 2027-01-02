import {test} from 'node:test';
import assert from 'node:assert/strict';
import {serviceDay,services} from './transit.js';

test('la madrugada conserva el servicio nocturno anterior incluso al cambiar de calendario',()=>{
  const data={
    services:{laborable:['20261201','20271231','1111100'],festivo:['20261201','20271231','0000001']},
    exceptions:{20270101:{laborable:false,festivo:true}},
    runs:{laborable:[[25*3600,25*3600+60,1,'N','Centro']],festivo:[[3600,3660,0,'F','Barrio']]}
  };
  assert.deepEqual(serviceDay(data,'2027-01-01'),['festivo']);
  assert.deepEqual(services(data,'2027-01-01T00:55').map(r=>[r.line,r.from,r.until]),
    [['N',300,360],['F',300,360]]);
  assert.equal(services(data,'2028-01-01T00:55'),null);
});
