import {test} from 'node:test';
import assert from 'node:assert/strict';
import {avenueFlow} from './flow.js';
import {signalPhase} from './signals.js';
import {vehicleMix} from './ambience.js';

function setup(){
  const c=Math.cos(.601),s=Math.sin(.601);
  const local=[[-168,41,1],[20.59,41.56,1],[-131.75,11.99,-1],[63.89,12.1,-1]];
  return avenueFlow(local.map(([u,v,dir])=>[
    -92.79+c*u-s*v,-53.374+s*u+c*v,.601+(dir===1?0:Math.PI),15
  ]));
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
      const d=Math.abs(a.u-b.u);
      assert.ok(Math.min(d,480-d)>6.5);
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
  assert.ok(Math.abs(p.v-33.2)<.01);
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
