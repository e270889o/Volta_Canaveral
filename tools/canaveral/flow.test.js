import {test} from 'node:test';
import assert from 'node:assert/strict';
import {avenueFlow,capacity} from './flow.js';
import {demand,readPoint} from './traffic-reading.js';
import profile from './data/runtime/delibes-flow.json' with {type:'json'};
import {signalPhase} from './signals.js';
import {vehicleMix} from './ambience.js';

function setup(){
  const c=Math.cos(.601),s=Math.sin(.601);
  const local=[[-168,41,1],[-132,41.57,1],[20.59,41.56,1],[63.89,41.87,1],[-167.5,12.71,-1],[-131.75,11.99,-1],[20.71,12.14,-1],[63.89,12.1,-1]];
  return avenueFlow(local.map(([u,v,dir])=>[
    -92.79+c*u-s*v,-53.374+s*u+c*v,.601+(dir===1?0:Math.PI),15
  ]),{
    market:{u:25.15,v:54.83,name:'Casa Elías'},pharmacy:{u:21.17,v:-1.52,name:'Farmacia'},
    hardware:{u:11.43,v:-1.52,name:'Ferrokey'},lottery:{u:17.21,v:-1.52,name:'Loterías'}
  });
}

test('el tráfico se atenúa con la distancia y cambia de oído al girarse',()=>{
  const vehicles=[{u:5,v:0,velocity:0,speed:8}];
  const near=vehicleMix(vehicles,0,0,.601);
  assert.ok(near.pan>0);
  assert.equal(near.speed,0);
  assert.ok(vehicleMix(vehicles,0,0,.601+Math.PI).pan<0);
  assert.ok(vehicleMix(vehicles,-15,0,.601).volume<near.volume);
  assert.equal(vehicleMix(vehicles,-90,0,.601).volume,0);
  vehicles.push({u:-5,lane:{v:0},speed:8});
  const pair=vehicleMix(vehicles,0,0,.601);
  assert.equal(pair.pan,0);
  assert.equal(pair.speed,.5);
  assert.ok(pair.volume<=1);
});

test('el ciclo coordina dos sentidos, cruces libres y distancia entre coches',()=>{
  const {step,cars,walkers}=setup();
  assert.equal(walkers.length,2);
  const player={u:0,v:0};
  for(let now=0;now<180000;now+=50){
    step(now,.05,player);
    for(const p of walkers){
      if(!p.moving)continue;
      assert.equal(signalPhase(now),0);
      for(const car of cars)if(car.lane===p.lane)assert.ok(Math.abs(car.u-p.u)>=3.6);
    }
    for(const a of cars)for(const b of cars){
      if(a===b||a.lane!==b.lane)continue;
      const d=Math.hypot(a.u-b.u,a.v-b.v);
      assert.ok(d>(a.turn===b.turn?6.5:3.1));
    }
  }
  for(const p of walkers)assert.ok(p.distance>80);
});

test('ceder ante el jugador y reanudar al despejar la calzada',()=>{
  const {step,cars}=setup(),car=cars[1];
  const player={u:car.u+10,v:car.lane.v};
  for(let now=0;now<5000;now+=20)step(now,.02,player);
  assert.ok(Math.abs(player.u-car.u-3.8)<.01);
  assert.equal(car.speed,0);
  player.v=0;
  step(5000,.02,player);
  assert.ok(car.speed>0);
});

test('el coche espera aunque vuelva el verde si el paso sigue ocupado',()=>{
  const {step,cars,walkers:[p]}=setup();
  const player={u:p.u,v:0};
  for(let now=0;now<43000;now+=50){
    if(now===22000)player.v=p.lane.v;
    step(now,.05,player);
    if(now<27000)continue;
    assert.equal(p.moving,true);
    assert.equal(p.striding,false);
    for(const car of cars)if(car.lane===p.lane)assert.ok(Math.abs(car.u-p.u)>=4.89);
  }
  player.u+=8;
  for(let now=43000;now<52000;now+=50)step(now,.05,player);
  assert.equal(p.moving,false);
  assert.ok(p.v<33.2&&p.v>=21);
});

test('autobuses en ambos sentidos ceden en el cruce y se detienen por el jugador',()=>{
  const {step,schedule,buses,walkers}=setup();
  schedule([0,1].map(direction=>({direction,from:0,until:58})));
  const player={u:-82,v:43.35};
  let west=false,east=false;
  for(let now=0;now<150000;now+=50){
    if(now===17000){
      const bus=buses.find(b=>b.lane.dir===1);
      assert.ok(Math.abs(bus.u+89)<.01);
      player.v=0;
    }
    step(now,.05,player);
    for(const bus of buses){
      for(const p of walkers)if(p.lane===bus.lane&&p.moving)assert.ok(Math.abs(bus.u-p.u)>=7.99);
      if(bus.phase===2){
        if(bus.lane.dir===1)east=true;
        else west=true;
      }
    }
  }
  assert.ok(east&&west);
  assert.equal(buses.length,0);
});

test('el salto de hora mantiene libre el lugar del jugador al coincidir dos líneas',()=>{
  for(const [direction,u,v] of [[0,-145,43.35],[1,226,10.45]]){
    const flow=setup();
    flow.schedule([{direction,from:-4,until:50},{direction,from:0,until:58}]);
    for(let now=50;now<=15000;now+=50){
      flow.step(now,.05,{u,v});
      const [a,b]=flow.buses;
      assert.ok(Math.abs(a.u-b.u)>=14.99);
      assert.ok(Math.abs(a.u-u)>=6.99&&Math.abs(b.u-u)>=6.99);
      assert.equal(b.phase,0);
    }
    for(let now=15050;now<=190000;now+=50)flow.step(now,.05,{u:0,v:0});
    assert.equal(flow.buses.length,0);
  }
});

test('el aforo distingue cero, error, caducidad y tiempo simulado',()=>{
  const xml='<pms><fecha_hora>02/01/2027 12:45:01</fecha_hora>'+
    '<pm><idelem>11423</idelem><intensidad>40</intensidad></pm>'+
    '<pm><idelem>11391</idelem><intensidad>0</intensidad><error>N</error></pm></pms>';
  const reading=readPoint(xml);
  assert.equal(reading.ms,Date.parse('2027-01-02T11:45:01Z'));
  assert.equal(readPoint(xml.replace('>N<','>S<')),null);
  assert.equal(readPoint(xml.replace('>0<','>-1<')),null);
  assert.equal(readPoint(xml.replace('02/01/2027 12','31/10/2027 02')),null);
  const local='2027-01-02T12:45';
  assert.equal(demand(local,true,reading.ms,reading,profile).rate,0);
  assert.equal(demand(local,true,reading.ms+901000,reading,profile).rate,profile.hours[1][12]);
  assert.equal(demand('2026-11-18T18:00',false,reading.ms,reading,profile).rate,profile.hours[0][18]);
  assert.ok(demand('2026-11-15T06:00',false,0,null,profile).rate>0);
});

test('la hora punta crea viajes independientes y conserva el flujo al cambiar de aforo',()=>{
  const {setRate,cars,step,walkers}=setup();
  const player={u:0,v:0},stops=walkers.map(()=>new Set());
  setRate(1402);
  const initial=new Set(cars);
  let passed=0;
  for(let t=50;t<=1800000;t+=50){
    step(t,.05,player);
    assert.ok(cars.length<=capacity);
    for(const car of cars){
      const u=car.lane.dir*car.u;
      if(t>300000&&u>=0&&u<car.speed*.05)passed++;
    }
    for(const [i,p] of walkers.entries())if(p.hidden)stops[i].add(p.lastStop);
  }
  assert.ok(Math.abs(passed*3600/1500-1402)<140);
  assert.ok(cars.every(car=>!initial.has(car)));
  for(const visited of stops){
    for(const name of ['Portal','Casa Elías','Ferrokey','Farmacia','Loterías'])assert.ok(visited.has(name));
  }
  const before=cars.slice();
  setRate(0);
  assert.deepEqual(cars,before);
  for(let t=1800050;t<=2100000;t+=50)step(t,.05,player);
  assert.equal(cars.length,0);
});

test('el coche gira a Escobar, cede al jugador y sale del tramo sin volver a Delibes',()=>{
  const flow=setup();
  flow.setRate(1402);
  flow.schedule([{direction:0,from:5,until:73},{direction:0,from:41,until:108}]);
  const player={u:37.2,v:88};
  let car,stopped=false,turned=false,previous;
  for(let t=50;t<=240000;t+=50){
    flow.step(t,.05,player);
    car??=flow.cars.find(c=>c.turn);
    if(!car||!flow.cars.includes(car))continue;
    if(previous)assert.ok(Math.hypot(previous.u-car.u,previous.v-car.v)<.5);
    previous={u:car.u,v:car.v};
    if(car.angle>0&&car.angle<Math.PI/2)turned=true;
    for(const bus of flow.buses){
      if(Math.abs(car.v-bus.v)<3)assert.ok(Math.abs(car.u-bus.u)>=9.9);
    }
    if(car.v>83&&car.speed===0&&!stopped){
      assert.ok(Math.abs(car.v-84.2)<.01);
      stopped=true;
      player.u+=8;
    }
  }
  assert.ok(turned&&stopped&&previous.v>340);
  assert.ok(!flow.cars.includes(car));
});

test('dos clientes cruzan la puerta, se detienen en el pasillo y vuelven a salir',()=>{
  const flow=setup();
  const player={u:17.2,v:24.5};
  const starts=new Set(),ends=new Set();
  for(let t=50;t<300000;t+=50){
    flow.step(t,.05,player);
    for(const p of flow.walkers){
      if(!p.visit)continue;
      const {x,z,depth,stop}=p.visit;
      assert.ok(Math.abs(x)<.5&&z>=-depth&&z<=0);
      if(z===-depth&&!p.striding)starts.add(stop.name);
      if(starts.has(stop.name)&&z>-.5&&p.wait<1)ends.add(stop.name);
    }
  }
  for(const name of ['Casa Elías','Ferrokey','Farmacia','Loterías'])assert.ok(ends.has(name));
});
