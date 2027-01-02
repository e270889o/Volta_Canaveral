import * as T from 'three';
import {avenueFlow,capacity} from './flow.js';
import {touchesCar} from './escobar-turn.js';
import {grade} from './terrain.js';
import {fleet} from './fleet.js';

const c=Math.cos(.601),s=Math.sin(.601);
function local(p){
  const x=p.x+92.79,z=p.z+53.374;
  return {u:c*x+s*z,v:c*z-s*x};
}
function world(u,v){
  return {x:-92.79+c*u-s*v,z:-53.374+s*u+c*v};
}
function road(u,v){
  const {x,z}=world(u,v);
  return grade(x,z);
}
function slope(u,v,half){
  return Math.atan2(road(u+half,v)-road(u-half,v),2*half);
}

export function mobility(scene,sources,signs,crossings,height,people,doors){
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  const access={};
  for(const door of doors){
    const {origin,name,kind}=door;
    const key=name==='Casa Elías'?'market':kind;
    if(key)access[key]={...local(origin),name,door};
  }
  const flow=avenueFlow(crossings,access),batches=[],models=new Map();
  let contacts;
  signs.traverse(mesh=>{
    const lod=mesh.userData.lod;
    if(lod?.kind==='contact'&&mesh.geometry.parameters?.width===5.8){
      contacts=new T.InstancedMesh(mesh.geometry,mesh.material,capacity+flow.walkers.length+64);
      group.add(contacts);
    }
    if(lod?.kind!=='car'||lod.level!==2)return;
    const batch=new T.InstancedMesh(mesh.geometry,mesh.material,capacity);
    batch.receiveShadow=true;
    if(mesh.instanceColor)batch.setColorAt(0,new T.Color());
    batch.userData.sourceIndices=new Uint32Array(capacity);
    if(!models.has(lod.model))models.set(lod.model,[]);
    models.get(lod.model).push(batch);
    batches.push(batch);
    group.add(batch);
  });
  // Cada matrícula virtual usa una sola carrocería y sus propios cristales.
  const variants=[...models.values()];
  if(!variants.length)throw Error('Faltan modelos de tráfico');
  for(const {mesh} of people){mesh.visible=false;group.add(mesh);}
  const vehicles=__TRANSIT__?fleet(group):null;
  scene.add(group);
  sources.set(group,'mobility.js');
  const matrix=new T.Matrix4();
  const tilt=new T.Matrix4();
  let shadows=0;
  function shadow(u,v,y,length,width,angle,heading=0){
    if(!contacts||shadows>=contacts.instanceMatrix.count)return;
    matrix.makeScale(length/5.8,1,width/2.8).premultiply(tilt.makeRotationZ(angle));
    if(heading)matrix.premultiply(tilt.makeRotationY(-heading));
    contacts.setMatrixAt(shadows++,matrix.setPosition(u,y+.041,v));
  }
  const colors=[0x4c6986,0xc0c0bc,0x864432,0x383e42].map(hex=>new T.Color(hex));
  let time=0,liveStart,liveOrigin=0;
  return {
    group,setRate:flow.setRate,walkers:flow.walkers,
    listener:{cars:flow.cars,buses:flow.buses},
    schedule(runs,ms,live){
      if(live&&liveStart!==undefined&&Math.abs(ms-time-liveStart)<3000&&time-liveOrigin<3600000)return;
      liveStart=live?ms-time:undefined;
      liveOrigin=time;
      flow.schedule(runs,(ms%60000)/1000);
    },
    move(p,oldX,oldZ,dt,target,insideShop){
      const player=local(p),old=local({x:oldX,z:oldZ});
      for(const bus of flow.buses){
        if(Math.abs(player.u-bus.u)<6.4&&Math.abs(player.v-bus.v)<1.65&&
           (Math.abs(old.u-bus.u)>=6.4||Math.abs(old.v-bus.v)>=1.65)){
          p.x=oldX;p.z=oldZ;
          break;
        }
      }
      for(const car of flow.cars){
        if(touchesCar(car,player)&&!touchesCar(car,old)){
          p.x=oldX;p.z=oldZ;
          break;
        }
      }
      if(!insideShop)for(const walker of flow.walkers){
        if(walker.hidden)continue;
        if(Math.hypot(player.u-walker.u,player.v-walker.v)<.65&&
           Math.hypot(old.u-walker.u,old.v-walker.v)>=.65){
          p.x=oldX;p.z=oldZ;
          break;
        }
      }
      const observer=local(p),until=target??time+dt*1000;
      observer.insideShop=insideShop;
      while(time<until){
        const next=Math.min(until,time+50);
        flow.step(next,(next-time)/1000,observer);
        time=next;
      }
      for(const mesh of batches)mesh.count=0;
      shadows=0;
      for(const car of flow.cars){
        const i=car.id;
        const {u,v,angle:heading}=car;
        if(Math.hypot(u-player.u,v-player.v)>155)continue;
        const y=road(u,v),du=1.4*Math.cos(heading),dv=1.4*Math.sin(heading);
        const angle=Math.atan2(road(u+du,v+dv)-road(u-du,v-dv),2.8);
        shadow(u,v,y,5.8,2.8,angle,heading);
        matrix.makeRotationY(-Math.PI/2).premultiply(tilt.makeRotationZ(angle))
          .premultiply(tilt.makeRotationY(-heading)).setPosition(u,y+.033,v);
        for(const mesh of variants[i%variants.length]){
          const count=mesh.count++;
          mesh.setMatrixAt(count,matrix);
          if(mesh.instanceColor)mesh.setColorAt(count,colors[i%4]);
          mesh.userData.sourceIndices[count]=i;
        }
      }
      for(const mesh of batches){
        mesh.instanceMatrix.needsUpdate=true;
        if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
        mesh.computeBoundingSphere();
      }
      vehicles?.(flow.buses,road,slope);
      for(const {u,v} of flow.buses){
        for(const offset of [-4,0,4])shadow(u+offset,v,road(u+offset,v),7,3.8,slope(u+offset,v,2));
      }
      for(const [i,walker] of flow.walkers.entries()){
        const {mesh}=people[i];
        if(walker.visit){
          const {x,z,stop}=walker.visit;
          mesh.position.set(x,0,z);
          if(stop.door.room)people[i].update(walker,time,Math.hypot(stop.u-player.u,stop.v-player.v));
          else mesh.visible=false;
          continue;
        }
        if(mesh.parent!==group)group.add(mesh);
        if(walker.hidden){mesh.visible=false;continue;}
        const {u,v}=walker,{x,z}=world(u,v),y=height(x,z);
        people[i].mesh.position.set(u,y,v);
        people[i].update(walker,time,Math.hypot(u-player.u,v-player.v));
        shadow(u,v,y-.028,.77,.94,0);
      }
      if(contacts){
        contacts.count=shadows;
        contacts.instanceMatrix.needsUpdate=true;
        contacts.computeBoundingSphere();
      }
      return time;
    }
  };
}
