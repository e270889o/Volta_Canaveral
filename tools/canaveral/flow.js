import {signalPhase} from './signals.js';

// Ejes locales de boulevard.js. Los pasos se extraen del mismo paquete que
// alimenta las marcas y los semáforos. El ciclo es el del piloto.
const length=480,first=-190;
const wrap=x=>((x%length)+length)%length;

// Velocidad de crucero para la siguiente parada. Reservar la distancia
// perdida al acelerar (1,65 m/s²) y al frenar (2,5 m/s²). Si el retraso
// resulta irrecuperable se conserva el límite de 9 m/s.
function pace(distance,seconds,velocity){
  if(seconds<=0)return 9;
  let speed=Math.min(9,distance/seconds);
  for(let i=0;i<3&&speed<9;i++){
    const lost=Math.max(0,speed-velocity)**2/3.3+speed*speed/5;
    speed=Math.min(9,(distance+lost)/seconds);
  }
  return speed;
}

export function avenueFlow(crossings){
  const lanes=[{dir:1,v:40.1,stops:[]},{dir:-1,v:13.6,stops:[]}];
  for(const [x,z,a,w] of crossings){
    const c=Math.cos(.601),s=Math.sin(.601);
    const u=c*(x+92.79)+s*(z+53.374),v=c*(z+53.374)-s*(x+92.79);
    if(Math.abs(w-15)>.1)continue;
    const lane=lanes.find(l=>Math.abs(v-l.v)<2&&l.dir*Math.cos(a)>0);
    if(!lane)continue;
    if((lane.dir>0?[-168,21]:[-132,64]).some(k=>Math.abs(k-u)<1))lane.stops.push(u);
  }
  const cars=lanes.flatMap((lane,index)=>[-175,-96,-19,76,154,233].map((u,i)=>
    ({lane,u:u+index*14,speed:6,cruise:7.5+i%3*.55})));
  const walkers=lanes.map((lane,index)=>({
    lane,u:lane.stops.find(u=>u>0),v:index?4.3:50,dir:index?1:-1,
    start:index?4.3:50,end:index?21:33.2,distance:0,moving:false,cycle:-1
  })).filter(p=>p.u!==undefined);
  const buses=[];
  let queue=[],elapsed=0;
  function schedule(runs,offset=0){
    elapsed=offset;
    buses.length=0;
    queue=runs.filter(r=>r.until+18>=offset).sort((a,b)=>a.from-b.from);
  }
  function publicTransport(now,dt,player){
    elapsed+=dt;
    // Los puntos de parada del GTFS caen a veces en el paso de cebra.
    // Aproximar el centro del autobús a la zona de embarque del modelo.
    while(queue.length&&queue[0].from<=elapsed+10){
      const run=queue.shift(),lane=lanes[run.direction],dir=lane.dir;
      const [start,end]=dir===1?[-130,195]:[211,-112];
      const speed=Math.min(9,Math.abs(end-start)/Math.max(1,run.until-run.from-6));
      const t=elapsed-run.from,v=dir===1?43.35:10.45;
      let u=t<0?start+dir*5*t:start+dir*Math.min(Math.abs(end-start),Math.max(0,t-6)*speed);
      const leaving=elapsed>run.until+6;
      if(leaving)u=end+dir*(elapsed-run.until-6)*5;
      // Al saltar de hora se pueden incorporar varios servicios juntos.
      // Recorrer los intervalos prohibidos en el sentido de la cola para
      // que retrasar un vehículo no lo sitúe sobre otro o sobre el jugador.
      const blocked=[];
      if(Math.abs(player.v-v)<2)blocked.push([player.u*dir+7,player.u*dir-7]);
      for(const p of walkers)if(p.lane===lane&&p.moving)blocked.push([p.u*dir+9,p.u*dir-9]);
      for(const other of buses)if(other.lane===lane)blocked.push([other.u*dir+15,other.u*dir-15]);
      for(const [front,back] of blocked.sort((a,b)=>b[0]-a[0])){
        if(u*dir<front&&u*dir>back)u=back*dir;
      }
      const phase=(u-start)*dir<0?0:leaving&&(u-end)*dir>=0?3:1;
      buses.push({lane,u,v,start,end,run,velocity:phase===0||phase===3?5:t<6?0:speed,wait:0,phase});
    }
    for(let i=buses.length-1;i>=0;i--){
      const bus=buses[i],{lane,u,v,phase}=bus,dir=lane.dir;
      if(phase===3&&dir*(u-bus.end)>64){buses.splice(i,1);continue;}
      let gap=Infinity;
      function stop(x,margin){
        const distance=(x-u)*dir;
        if(distance>=0)gap=Math.min(gap,Math.max(0,distance-margin));
      }
      if(signalPhase(now)!==2)for(const x of lane.stops)if((x-u)*dir>=8)stop(x,8.5);
      for(const p of walkers)if(p.lane===lane&&p.moving)stop(p.u,9);
      for(const other of buses)if(other!==bus&&other.lane===lane)stop(other.u,15);
      if(Math.abs(player.v-v)<2)stop(player.u,7);
      if(phase===0)stop(bus.start,0);
      if(phase===1)stop(bus.end,0);
      if(phase===0&&(bus.start-u)*dir<=.01){
        bus.phase=1;
        bus.wait=Math.max(6,bus.run.from+6-elapsed);
      }else if(phase===1&&(bus.end-u)*dir<=.01){
        bus.phase=2;
        bus.wait=Math.max(6,bus.run.until+6-elapsed);
      }
      if(bus.wait>0){bus.wait-=dt;bus.velocity=0;continue;}
      if(bus.phase===2)bus.phase=3;
      if(elapsed<bus.run.from+6&&bus.phase===1)continue;
      const cruise=bus.phase===1?pace((bus.end-u)*dir,bus.run.until-elapsed,bus.velocity):5;
      const target=Math.min(cruise,Math.sqrt(5*gap));
      bus.velocity=Math.min(target,bus.velocity+1.65*dt);
      bus.u+=dir*Math.min(gap,dt*bus.velocity);
    }
  }
  function step(now,dt,player){
    const red=signalPhase(now)===0,t=now%36000,cycle=Math.floor(now/36000);
    for(const p of walkers){
      if(!p.moving&&red&&p.cycle!==cycle&&t>=19000&&t<21000&&
          !cars.some(car=>car.lane===p.lane&&Math.abs(car.u-p.u)<3.7)&&
          !buses.some(bus=>bus.lane===p.lane&&Math.abs(bus.u-p.u)<8)){
        p.moving=true;
        p.cycle=cycle;
      }
      p.striding=false;
      if(!p.moving)continue;
      const d=Math.min(1.42*dt,Math.abs(p.end-p.v));
      if(Math.hypot(p.u-player.u,p.v+p.dir*d-player.v)<.85)continue;
      p.v+=p.dir*d;
      p.striding=true;
      p.distance+=d;
      if(Math.abs(p.end-p.v)<.001){
        p.moving=false;
        p.striding=false;
        p.dir*=-1;
        [p.start,p.end]=[p.end,p.start];
      }
    }
    for(const car of cars){
      const {lane,u}=car,{dir,v}=lane;
      let gap=Infinity;
      function obstacle(x,margin){
        const ahead=wrap((x-u)*dir);
        if(ahead<60)gap=Math.min(gap,ahead-margin);
      }
      for(const other of cars)if(other!==car&&other.lane===lane)obstacle(other.u,6.6);
      if(Math.abs(player.v-v)<2.2&&player.u>=first&&player.u<first+length)obstacle(player.u,3.8);
      for(const p of walkers)if(p.lane===lane&&p.moving)obstacle(p.u,4.9);
      if(signalPhase(now)!==2){
        for(const x of lane.stops){
          const distance=wrap((x-u)*dir);
          // Un coche que ya pasó la línea termina de salir del cruce.
          if(distance>=4.8)obstacle(x,5);
        }
      }
      const target=Math.min(car.cruise,Math.sqrt(6*Math.max(0,gap)));
      car.speed=Math.min(target,car.speed+2.2*dt);
      car.next=first+wrap(u+dir*Math.min(car.speed*dt,Math.max(0,gap))-first);
    }
    for(const car of cars)car.u=car.next;
    if(buses.length||queue.length)publicTransport(now,dt,player);
  }
  return {lanes,cars,walkers,step,schedule,buses};
}
