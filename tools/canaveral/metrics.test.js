import test from 'node:test';
import assert from 'node:assert/strict';
import {route,timedRoute} from './route.js';
import {summary,endurance} from './metrics.js';

test('la trayectoria por reloj conserva estaciones aunque cambie la cadencia',()=>{
  const start={x:1,z:2,yaw:3};
  const fixed=route(start,1),slow=timedRoute(start),fast=timedRoute(start);
  assert.deepEqual(slow.next(0),fixed[0]);
  fast.next(0);
  // El intervalo de compilación del primer dibujo no adelanta el recorrido.
  for(let i=0;i<fixed.length;i++){
    const elapsed=i*slow.duration/(fixed.length-1);
    const a=slow.next(800+elapsed);
    if(i>0)fast.next(100+elapsed-1000);
    const b=fast.next(100+elapsed);
    for(const key of ['x','z','yaw','pitch']){
      assert.ok(Math.abs(a[key]-fixed[i][key])<1e-8);
      assert.equal(a[key],b[key]);
    }
    assert.equal(!!a.done,i===fixed.length-1);
  }
});

test('una pausa de cinco segundos no desaparece de la serie continua',()=>{
  const samples=[{at:0,cpu:1}];
  function add(at){samples.push({at,interval:at-samples.at(-1).at});}
  for(let i=0;i<150;i++)add(1000+i*1000/30);
  for(let i=0;i<300;i++)add(11000+i*1000/60);
  add(16000);
  add(26000); // El regreso al mapa ya está fuera de los quince segundos.
  const metrics=summary({samples,sustain:{duration:15000},navigation:{transferSize:0},resources:[]});
  assert.deepEqual(metrics.fps5,[30,0,60]);
  assert.equal(metrics.below30,1);
  assert.equal(metrics.min5,0);
  assert.ok(metrics.worst>5000);
  const agg=endurance(15000);
  for(const sample of samples.slice(1,-1))agg.frame({...sample,calls:9,triangles:42});
  const stats=agg.finish();
  assert.equal(stats.intervals,450);
  assert.equal(stats.calls,9);
  assert.equal(stats.peak,null);
  assert.deepEqual(stats.windows.map(w=>w.frames),[150,0,300]);
  assert.equal(stats.worst,metrics.worst);
  assert.equal(+stats.fps.toFixed(2),metrics.fps);
  assert.equal(stats.p99,+metrics.p99.toFixed(1));
});

test('las vueltas de media hora coinciden en la cámara de salida',()=>{
  const path=timedRoute({x:4,z:1,yaw:0},15);
  path.next(0);
  for(let i=0;i<=15;i++){
    const pose=path.next(500+120000*i);
    assert.equal(pose.x,4);
    assert.equal(pose.z,1);
    assert.equal(!!pose.done,i===15);
  }
});
