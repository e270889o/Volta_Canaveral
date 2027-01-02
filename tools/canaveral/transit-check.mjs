// Auditoría opcional con los mismos pasos de cebra y servicios del visor.
// Generar work/canaveral/transit.json antes de ejecutarla.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {avenueFlow} from './flow.js';
import {services} from './transit.js';

import pilot from './data/pilot.json' with {type:'json'};
import district from './data/district.json' with {type:'json'};

globalThis.self??=globalThis;
const {crossOf}=await import('../../src/road/kerb.js');
const {unpack}=await import('../../src/data.js');
const data=JSON.parse(readFileSync('work/canaveral/transit.json'));
const {cells}=JSON.parse(gunzipSync(Buffer.from(district,'base64')));
const crossings=new Map();
for(const raw of cells){
  const cell=await unpack([Buffer.from(raw)],'transporte');
  for(const {x,z,a,w} of crossOf(cell)){
    if(Math.max(Math.abs(x),Math.abs(z))<pilot.side/2)crossings.set(x+','+z,[x,z,a,w]);
  }
}
const player={u:0,v:0};
function audit(day){
  const arrivals=new Map();
  let departures=0,gap=Infinity,walk=Infinity,peak=0;
  for(let hour=0;hour<24;hour+=2){
    const from=day+'T'+String(hour).padStart(2,'0')+':00';
    const runs=services(data,from);
    assert.ok(runs,'Fuera de cobertura · '+day);
    departures+=runs.filter(r=>r.from>=0&&r.from<7200).length;
    const flow=avenueFlow(crossings.values());
    assert.equal(flow.walkers.length,2);
    flow.schedule(runs);
    // Dos horas y margen para terminar los servicios ya iniciados.
    for(let i=1;i<=148000;i++){
      flow.step(i*50,.05,player);
      peak=Math.max(peak,flow.buses.length);
      for(const bus of flow.buses){
        const {lane,u,run}=bus;
        assert.ok(bus.velocity>=0&&bus.velocity<=9);
        if(bus.phase===2&&run.from>=0&&run.from<7200&&!arrivals.has(run))
          arrivals.set(run,i/20-run.until);
        for(const other of flow.buses)if(other!==bus&&other.lane===lane)
          gap=Math.min(gap,Math.abs(u-other.u));
        for(const p of flow.walkers)if(p.moving&&p.lane===lane)
          walk=Math.min(walk,Math.abs(u-p.u));
      }
    }
    assert.equal(flow.buses.length,0);
  }
  assert.equal(arrivals.size,departures);
  assert.ok(gap>=14.99&&walk>=7.99);
  const values=[...arrivals.values()].sort((a,b)=>a-b);
  const middle=Math.floor(values.length/2);
  const median=(values[middle]+values[values.length-1-middle])/2;
  return {day,departures,peak,gap,walk:+walk.toFixed(2),median:+median.toFixed(2),max:+values.at(-1).toFixed(2)};
}
console.log('GTFS',data.edition);
const dates=process.argv.slice(2);
console.table((dates.length?dates:['2027-01-02','2027-01-03','2027-01-04','2027-01-08']).map(audit));
