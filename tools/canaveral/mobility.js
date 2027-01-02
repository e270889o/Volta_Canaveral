import * as T from 'three';
import {avenueFlow} from './flow.js';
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

function figures(group,walkers,height){
  const mesh=new T.InstancedMesh(new T.CapsuleGeometry(.5,.25,3,8),
    new T.MeshLambertMaterial(),walkers.length*20);
  group.add(mesh);
  const matrix=new T.Matrix4(),axis=new T.Vector3(0,1,0),q=new T.Quaternion();
  const color=new T.Color(),scale=new T.Vector3(),along=new T.Vector3(),center=new T.Vector3();
  return ()=>{
    let count=0;
    for(const [index,p] of walkers.entries()){
      const {x,z}=world(p.u,p.v),y=height(x,z);
      const shirt=index?0x47677e:0xaf5635,pants=index?0x393d50:0x273644;
      const skin=index?0xa36951:0xc4916c;
      const phase=p.distance*Math.PI/.68,walk=p.striding?1:0;
      const hip=.88+walk*.024*Math.cos(phase*2);
      const point=(side,h,forward=0)=>new T.Vector3(p.u+side,y+h,p.v+p.dir*forward);
      function part(a,b,width,depth,paint){
        along.subVectors(b,a);
        scale.set(width,along.length()/1.25,depth);
        q.setFromUnitVectors(axis,along.normalize());
        center.lerpVectors(a,b,.5);
        mesh.setMatrixAt(count,matrix.compose(center,q,scale));
        mesh.setColorAt(count++,color.setHex(paint));
      }
      part(point(0,hip-.06),point(0,hip+.56,.035),.395,.235,shirt);
      part(point(0,hip+.45,.025),point(0,hip+.63,.04),.125,.125,skin);
      part(point(0,hip+.57,.05),point(0,hip+.83,.055),.185,.21,skin);
      part(point(0,hip+.74,.035),point(0,hip+.85,.035),.195,.22,0x382a23);
      for(const sign of [-1,1]){
        const a=phase+(sign<0?Math.PI:0);
        const foot=walk*.34*(1-2*Math.acos(Math.cos(a))/Math.PI);
        const lift=.12*walk*Math.max(0,-Math.sin(a));
        const pelvis=point(sign*.1,hip),ankle=point(sign*.115,.095+lift,foot);
        const knee=pelvis.clone().lerp(ankle,.5);
        const bend=Math.sqrt(Math.max(0,.429**2-.25*pelvis.distanceToSquared(ankle)));
        knee.z+=p.dir*bend*(hip-.095-lift)/pelvis.distanceTo(ankle);
        knee.y+=bend*foot/pelvis.distanceTo(ankle);
        part(pelvis,knee,.17,.17,pants);
        part(knee,ankle,.119,.13,pants);
        part(point(sign*.115,.056+lift,foot-.075),point(sign*.115,.056+lift,foot+.185),.12,.105,0x343032);
        const swing=walk*sign*Math.cos(phase);
        const shoulder=point(sign*.2,hip+.465,.03);
        const elbow=point(sign*.235,hip+.17,-.05-.115*swing);
        const wrist=point(sign*.225,hip-.075,.06-.22*swing);
        part(shoulder,elbow,.127,.13,shirt);
        part(elbow,wrist,.105,.1,shirt);
        part(wrist,point(sign*.225,hip-.19,.092-.22*swing),.085,.075,skin);
      }
    }
    mesh.count=count;
    mesh.instanceMatrix.needsUpdate=true;
    if(mesh.instanceColor)mesh.instanceColor.needsUpdate=true;
    mesh.computeBoundingSphere();
  };
}

export function mobility(scene,sources,signs,crossings,height){
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  const flow=avenueFlow(crossings),batches=[],models=new Map();
  let contacts;
  signs.traverse(mesh=>{
    const lod=mesh.userData.lod;
    if(lod?.kind==='contact'&&mesh.geometry.parameters?.width===5.8){
      contacts=new T.InstancedMesh(mesh.geometry,mesh.material,flow.cars.length+flow.walkers.length+64);
      group.add(contacts);
    }
    if(lod?.kind!=='car'||lod.level!==2)return;
    const batch=new T.InstancedMesh(mesh.geometry,mesh.material,flow.cars.length);
    batch.receiveShadow=true;
    if(mesh.instanceColor)batch.setColorAt(0,new T.Color());
    batch.userData.sourceIndices=new Uint32Array(flow.cars.length);
    if(!models.has(lod.model))models.set(lod.model,[]);
    models.get(lod.model).push(batch);
    batches.push(batch);
    group.add(batch);
  });
  // Cada matrícula virtual usa una sola carrocería y sus propios cristales.
  const variants=[...models.values()];
  if(!variants.length)throw Error('Faltan modelos de tráfico');
  const pose=figures(group,flow.walkers,height);
  const vehicles=__TRANSIT__?fleet(group):null;
  scene.add(group);
  sources.set(group,'mobility.js');
  const matrix=new T.Matrix4();
  const tilt=new T.Matrix4();
  let shadows=0;
  function shadow(u,v,y,length,width,angle){
    if(!contacts||shadows>=contacts.instanceMatrix.count)return;
    matrix.makeScale(length/5.8,1,width/2.8).premultiply(tilt.makeRotationZ(angle));
    contacts.setMatrixAt(shadows++,matrix.setPosition(u,y+.041,v));
  }
  const colors=[0x4c6986,0xc0c0bc,0x864432,0x383e42].map(hex=>new T.Color(hex));
  let time=0,liveStart,liveOrigin=0;
  return {
    group,
    listener:{cars:flow.cars,buses:flow.buses},
    schedule(runs,ms,live){
      if(live&&liveStart!==undefined&&Math.abs(ms-time-liveStart)<3000&&time-liveOrigin<3600000)return;
      liveStart=live?ms-time:undefined;
      liveOrigin=time;
      flow.schedule(runs,(ms%60000)/1000);
    },
    move(p,oldX,oldZ,dt,target){
      const player=local(p),old=local({x:oldX,z:oldZ});
      for(const bus of flow.buses){
        if(Math.abs(player.u-bus.u)<6.4&&Math.abs(player.v-bus.v)<1.65&&
           (Math.abs(old.u-bus.u)>=6.4||Math.abs(old.v-bus.v)>=1.65)){
          p.x=oldX;p.z=oldZ;
          break;
        }
      }
      for(const car of flow.cars){
        if(Math.abs(player.u-car.u)<2.6&&Math.abs(player.v-car.lane.v)<1.32&&
          (Math.abs(old.u-car.u)>=2.6||Math.abs(old.v-car.lane.v)>=1.32)){
          p.x=oldX;p.z=oldZ;
          break;
        }
      }
      for(const walker of flow.walkers){
        if(Math.hypot(player.u-walker.u,player.v-walker.v)<.65&&
           Math.hypot(old.u-walker.u,old.v-walker.v)>=.65){
          p.x=oldX;p.z=oldZ;
          break;
        }
      }
      const observer=local(p),until=target??time+dt*1000;
      while(time<until){
        const next=Math.min(until,time+50);
        flow.step(next,(next-time)/1000,observer);
        time=next;
      }
      for(const mesh of batches)mesh.count=0;
      shadows=0;
      for(const [i,car] of flow.cars.entries()){
        const {u,lane:{dir,v}}=car;
        if(Math.hypot(u-player.u,v-player.v)>155)continue;
        const y=road(u,v),angle=slope(u,v,1.4);
        shadow(u,v,y,5.8,2.8,angle);
        matrix.makeRotationY(-dir*Math.PI/2).premultiply(tilt.makeRotationZ(angle)).setPosition(u,y+.033,v);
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
      pose();
      vehicles?.(flow.buses,road,slope);
      for(const {u,v} of flow.buses){
        for(const offset of [-4,0,4])shadow(u+offset,v,road(u+offset,v),7,3.8,slope(u+offset,v,2));
      }
      for(const {u,v} of flow.walkers){
        const {x,z}=world(u,v);
        shadow(u,v,height(x,z)-.028,.77,.94,0);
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
