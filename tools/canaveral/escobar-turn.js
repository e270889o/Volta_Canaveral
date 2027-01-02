// Sistema de coordenadas local de Delibes. El giro sale del carril exterior
// y enlaza con la calzada oeste de Escobar, vía OSM 196598087.
export const outer=43.35;
const radius=9,entry=28.2,centerV=outer+radius,exitU=entry+radius;
const arcEnd=entry+radius*Math.PI/2;
// Parada previa a Imperio Argentina y salida en el siguiente cruce.
export const imperio=arcEnd+186.8-centerV;
export const turnEnd=arcEnd+344.2-centerV;

export function placeCar(car){
  const s=car.progress;
  car.u=s;
  car.v=car.turn?outer:car.lane.v;
  car.angle=car.lane.dir>0?0:Math.PI;
  if(!car.turn||s<entry)return;
  car.angle=Math.min(Math.PI/2,(s-entry)/radius);
  car.u=entry+radius*Math.sin(car.angle);
  car.v=centerV-radius*Math.cos(car.angle)+Math.max(0,s-arcEnd);
}

// Proyectar al jugador sobre el carril en lugar de frenar ante su
// coordenada longitudinal cuando se encuentra al otro lado de la curva.
export function alongTurn({u,v}){
  if(v>centerV&&Math.abs(u-exitU)<2.2)return arcEnd+v-centerV;
  if(u<entry&&Math.abs(v-outer)<2.2)return u;
  const x=u-entry,z=centerV-v;
  if(x>=0&&z>=0&&Math.abs(Math.hypot(x,z)-radius)<2.2)return entry+radius*Math.atan2(x,z);
  return Infinity;
}

export function touchesCar(car,point){
  const dx=point.u-car.u,dz=point.v-car.v;
  const c=Math.cos(car.angle),s=Math.sin(car.angle);
  return Math.abs(dx*c+dz*s)<2.6&&Math.abs(dz*c-dx*s)<1.32;
}
