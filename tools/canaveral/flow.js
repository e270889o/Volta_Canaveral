import {alongTurn,imperio,outer,placeCar,turnEnd} from './escobar-turn.js';
import {journeys,walk} from './journeys.js';
import {signalPhase} from './signals.js';

// Ejes locales de boulevard.js. Los pasos se extraen del mismo paquete que
// alimenta las marcas y los semáforos. El ciclo es el del piloto.
const first=-190,last=290;
export const capacity=64;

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

export function avenueFlow(crossings,doors){
  const lanes=[{dir:1,v:40.1,stops:[]},{dir:-1,v:13.6,stops:[]}];
  for(const [x,z,a,w] of crossings){
    const c=Math.cos(.601),s=Math.sin(.601);
    const u=c*(x+92.79)+s*(z+53.374),v=c*(z+53.374)-s*(x+92.79);
    if(Math.abs(w-15)>.1)continue;
    const lane=lanes.find(l=>Math.abs(v-l.v)<2&&l.dir*Math.cos(a)>0);
    if(!lane)continue;
    if([-168,-132,21,64].some(k=>Math.abs(k-u)<1))lane.stops.push(u);
  }
  const cars=[],walkers=journeys(lanes,doors);
  let serial=0,east=0,rate=720,started=false;
  function insert(lane,u){
    const id=serial++;
    // Hipótesis inicial de reparto, pendiente de aforo de giros.
    const turn=lane.dir>0&&u<0&&++east%5===0;
    const car={id,lane,turn,progress:u,speed:6,cruise:7.5+id%3*.55};
    placeCar(car);
    cars.push(car);
  }
  function setRate(value){
    if(!Number.isFinite(value)||value<0)return;
    rate=value;
    if(started){
      if(!rate)for(const lane of lanes)lane.credit=0;
      return;
    }
    cars.length=0;
    east=0;
    // Aproximar el inventario inicial a un minuto de demanda. Se conserva
    // el orden de cabeza a cola para calcular distancias en tiempo lineal.
    const count=Math.min(capacity/2,Math.round(rate/120));
    for(const lane of lanes){
      lane.credit=lane.dir>0?.25:.75;
      for(let i=0;i<count;i++){
        const d=(i+.5)*(last-first)/count;
        insert(lane,lane.dir>0?last-d:first+d);
      }
    }
  }
  setRate(rate);
  function arrivals(dt,player){
    for(const lane of lanes){
      // El aforo se usa una sola vez. Reparto provisional al 50 %.
      // Acumular la cola exterior durante el rojo sin crear ráfagas al volver.
      lane.credit=Math.min(8,lane.credit+rate*dt/7200);
      if(lane.credit<1||cars.length>=capacity)continue;
      const u=lane.dir>0?first:last;
      if(Math.abs(player.u-u)<8&&Math.abs(player.v-lane.v)<3)continue;
      if(cars.some(c=>c.lane===lane&&Math.abs(c.u-u)<9))continue;
      if(lane.dir>0&&(east+1)%5===0&&
        (buses.some(bus=>bus.lane===lane&&Math.abs(bus.u-u)<12)||
         Math.abs(player.u-u)<8&&Math.abs(player.v-outer)<3))continue;
      insert(lane,u);
      lane.credit--;
    }
  }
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
      for(const car of cars)if(car.turn&&Math.abs(car.v-v)<3)blocked.push([car.u+11,car.u-11]);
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
      for(const car of cars)if(car.turn&&Math.abs(car.v-v)<3)stop(car.u,10);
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
    started=true;
    arrivals(dt,player);
    for(const p of walkers)walk(p,now,dt,player,cars,buses);
    for(const lane of lanes)lane.ahead=null;
    let turning=null;
    for(const car of cars){
      const {lane,progress:u,turn,v}=car,{dir}=lane;
      let gap=Infinity;
      function obstacle(x,margin){
        const ahead=(x-u)*dir;
        if(ahead>=0&&ahead<60)gap=Math.min(gap,ahead-margin);
      }
      if(turn){
        if(turning)obstacle(turning.progress,7);
        turning=car;
        obstacle(alongTurn(player),3.8);
        if(signalPhase(now+18000)!==2&&u<=imperio-4.8)obstacle(imperio,5);
        for(const bus of buses)if(bus.lane===lane&&Math.abs(bus.v-v)<3)obstacle(bus.u,10);
      }else{
        if(lane.ahead)obstacle(lane.ahead.progress,6.6);
        lane.ahead=car;
        if(Math.abs(player.v-v)<2.2&&player.u>=first&&player.u<last)obstacle(player.u,3.8);
      }
      for(const p of walkers)if(p.lane===lane&&p.moving)obstacle(p.u,4.9);
      if(signalPhase(now)!==2){
        for(const x of lane.stops){
          if(turn&&x>28)continue;
          const distance=(x-u)*dir;
          // Un coche que ya pasó la línea termina de salir del cruce.
          if(distance>=4.8)obstacle(x,5);
        }
      }
      const limit=turn&&u<44?Math.min(car.cruise,Math.sqrt(5.2**2+5*Math.max(0,28.2-u))):car.cruise;
      const target=gap<1e-6?0:Math.min(limit,Math.sqrt(6*gap));
      car.speed=Math.min(target,car.speed+2.2*dt);
      car.next=u+dir*Math.min(car.speed*dt,Math.max(0,gap));
    }
    let kept=0;
    for(const car of cars){
      car.progress=car.next;
      if(car.progress<first||car.progress>(car.turn?turnEnd:last))continue;
      placeCar(car);
      cars[kept++]=car;
    }
    cars.length=kept;
    if(buses.length||queue.length)publicTransport(now,dt,player);
  }
  return {lanes,cars,walkers,step,schedule,buses,setRate};
}
