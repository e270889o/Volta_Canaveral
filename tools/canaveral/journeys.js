import {signalPhase} from './signals.js';

// Ejes de la avenida. La calzada está dividida por un paseo central.
// Cada tramo de calzada reserva un paso independiente hasta despejarlo.
export function journeys(lanes,doors){
  const south=lanes[0],north=lanes[1];
  const a=south.stops.find(x=>Math.abs(x-21)<1);
  const b=north.stops.find(x=>Math.abs(x-21)<1);
  if(a===undefined||b===undefined)return [];
  const home={u:-16.2,v:54.62,name:'Portal'};
  const {hardware,pharmacy,market,lottery}=doors;
  if(!hardware||!pharmacy||!market||!lottery)return [];
  const plans=[[pharmacy,hardware,market,home,market,lottery,home],
               [market,hardware,lottery,home,pharmacy,home]];
  return plans.map((plan,i)=>{
    const start=i?home:{u:a+.43,v:50};
    return {u:start.u,v:start.v,distance:0,heading:0,a,b,lanes,plan,index:0,
      moving:false,striding:false,route:[],wait:0,hidden:false,side:i?-.43:.43};
  });
}

function itinerary(p){
  const to=p.plan[p.index];
  const fromSouth=p.v>27,toSouth=to.v>27;
  const laneV=south=>south?52+p.side:2.05+p.side;
  const add=(u,v,lane)=>p.route.push({u,v,lane});
  if(fromSouth===toSouth)add(p.u,laneV(fromSouth));
  else{
    const [south,north]=p.lanes;
    const a=p.a+p.side;
    const b=p.b+p.side;
    if(p.distance>0)add(p.u,laneV(fromSouth));
    if(fromSouth){
      if(p.distance>0)add(a,laneV(true));
      add(a,50);add(a,33.2,south);
      add(b,21);add(b,4.3,north);
      add(b,laneV(false));
    }else{
      add(b,laneV(false));add(b,4.3);add(b,21,north);
      add(a,33.2);add(a,50,south);
      add(a,laneV(true));
    }
  }
  add(to.u,laneV(toSouth));
  // Terminar delante del plano de fachada sin atravesar el muro de colisión.
  add(to.u,to.v+(toSouth?-.3:.3));
}

export function walk(p,now,dt,player,cars,buses){
  p.striding=false;
  if(p.wait>0){
    p.wait-=dt;
    return;
  }
  if(!p.route.length)itinerary(p);
  const target=p.route[0],lane=target.lane;
  if(lane&&!p.moving){
    const t=now%36000;
    if(signalPhase(now)!==0||t<19000||t>=21000||
      cars.some(car=>car.lane===lane&&Math.abs(car.u-p.u)<3.7)||
      buses.some(bus=>bus.lane===lane&&Math.abs(bus.u-p.u)<8))return;
    p.moving=true;
    p.lane=lane;
  }
  const du=target.u-p.u,dv=target.v-p.v,length=Math.hypot(du,dv);
  const step=Math.min(1.42*dt,length),k=length?step/length:0;
  if(Math.hypot(p.u+du*k-player.u,p.v+dv*k-player.v)<.85)return;
  p.hidden=false;
  if(step){
    p.striding=true;
    p.heading=Math.atan2(-du,-dv);
    p.u+=du*k;
    p.v+=dv*k;
    p.distance+=step;
  }
  if(step<length)return;
  p.route.shift();
  p.moving=false;
  if(!p.route.length){
    const stop=p.plan[p.index];
    p.lastStop=stop.name;
    p.hidden=true;
    p.wait=stop.name==='Portal'?48:18+7*p.index;
    p.index=(p.index+1)%p.plan.length;
  }
}
