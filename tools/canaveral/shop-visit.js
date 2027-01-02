import * as T from 'three';
import {hardwareRoom,signs,slidingDoor} from './hardware-room.js';

// Distribuciones provisionales. El eje de paso de cada local es x=0, la acera +Z.
function fitOut(group,shop){
  const {name,kind,x,w}=shop;
  const gym=name==='Nine Fitness', agency=name==='redpiso', bakery=name==='CAPRICHOS';
  const food=kind==='fruit'||name==='Casa Elías', pharmacy=kind==='pharmacy';
  const office=agency||kind==='vet'||kind==='lottery';
  const retail=food||pharmacy||bakery;
  const depth=gym?14:office?6:9;
  const accents={lottery:0x17457e,pharmacy:0x238569,fruit:0x4f6734,vet:0x308568};
  const dining={'Sapporo Ramen':0x992d21,'Forno Gamberro':0xa8472c,Seven:0x424e47,
    'ARTURO’S':0x383336,Galerna:0x67412b};
  const accent=accents[kind]??dining[name]??(gym?0xf9aa18:agency?0xb92f32:food?0x397457:0x805038);
  const wood=0xb88b60, steel=0x32383d, white=0xeee9dd;
  const parts=[],solids=[];
  function box(u,y,v,a,b,c,color,solid=false){
    parts.push([u,y,v,a,b,c,color]);
    if(solid)solids.push([u-a/2,u+a/2,v-c/2,v+c/2]);
  }
  const mid=x+w/2;
  box(mid,-.06,-depth/2,w,.12,depth,gym?0x41444a:0xb8aca0);
  box(mid,3.21,-depth/2,w,.12,depth,white);
  box(mid,1.58,-depth,w,3.16,.12,white,true);
  box(mid,2.52,-depth+.075,w,.58,.04,accent);
  for(const u of [x,x+w]){
    box(u,1.58,-depth/2,.12,3.16,depth,white,true);
    box(u,1.1,-depth/2,.14,.12,depth,accent);
  }
  for(let u=x+.75;u<x+w;u+=1.5){
    box(u,.001,-depth/2,.008,.003,depth,0x897f74);
    for(let v=-1;v>-depth;v-=2)box(u,3.11,v,.82,.055,.21,0xfffbdc);
  }
  for(let v=-1;v>-depth;v--)box(mid,.001,v,w,.003,.008,0x897f74);
  const counter=Math.min(w-1,4),rear=1.5-depth;
  box(mid,.55,rear,counter,1.1,.68,accent,true);
  box(mid,1.13,rear,counter+.07,.08,.77,wood);
  box(mid,1.35,rear,.45,.34,.11,steel);
  signs(group,[[name,mid,2.53,.11-depth,Math.min(w-.45,3.6),0]]);
  if(kind==='lottery'){
    // Dos ventanillas separadas, independientes de la ferretería.
    for(const delta of [-.5,0,.5])box(mid+counter*delta,1.77,rear+.25,.055,1.24,.07,steel);
    box(mid,2.38,rear+.25,counter,.1,.07,accent);
    for(const d of [-1,1]){
      const u=mid+d*counter/4;
      box(u,1.24,rear+.25,.45,.06,.24,steel);
      box(u,1.57,rear+.25,.19,.19,.07,white);
      for(let j=0;j<4;j++)box(u-.15+j*.1,1.58,rear+.3,.04,.12,.02,accent);
    }
  }else if(pharmacy||kind==='vet'){
    for(const [a,b] of [[.71,.22],[.22,.71]])box(mid,1.86,.13-depth,a,b,.06,accent);
  }else if(dining[name]){
    for(let i=0;i<20;i++){
      const u=mid+(i-9.5)*.135;
      box(u,1.65,.21-depth,.095,.35,.1,i%3?0x536843:0x984c30);
      box(u,1.9,.21-depth,.045,.15,.06,steel);
      box(u,1.67,.27-depth,.085,.11,.015,white);
    }
    box(mid,1.46,.21-depth,3,.06,.28,wood);
  }
  for(const side of [-1,1]){
    const edge=side<0?x:x+w;
    if(office){
      for(let v=-1.42;v>rear+.76;v-=1.42){
        box(edge-side*.09,1.6,v,.08,1.14,1.26,accent);
        for(let i=0;i<3;i++)for(let j=0;j<2;j++){
          const z=v-.39+i*.39,y=1.36+j*.51;
          box(edge-side*.14,y,z,.025,.44,.34,white);
          box(edge-side*.16,y+.045,z,.02,.22,.29,agency?0x859eaf:accent);
          box(edge-side*.16,y-.14,z,.02,.025,.26,steel);
        }
        if(kind!=='lottery'){
          box(edge-side*.42,.47,v,.68,.13,1.26,accent,true);
          box(edge-side*.14,.55,v,.14,1.1,1.26,steel);
        }
      }
      continue;
    }
    if(retail){
      const u=edge-side*.34;
      const palette=food?[0x728a32,0xda9322,0xbc4622,0x697341]:
        bakery?[0xbf7735,0xe3b664,0x8e552b]:[0xe9efec,0x699ea1,0xcacdd7,accent];
      for(let v=-1.6;v>rear+1;v-=1.52){
        box(u,.91,v,.48,1.82,1.5,office?wood:steel,true);
        for(let i=0;i<5;i++){
          const y=.32+i*.34;
          box(u-side*.12,y,v,.51,.04,1.47,white);
          for(let j=0;j<8;j++){
            const h=(food||bakery) ? .12 : .17+.05*((j+i)%3);
            box(u-side*.28,y+h/2+.02,v-.61+j*.175,.15,h,.15,palette[(i+j)%palette.length]);
            if(pharmacy)box(u-side*.36,y+.085,v-.61+j*.175,.012,.042,.125,white);
          }
        }
      }
      continue;
    }
    for(let u=side*1.78;Math.abs(u)<Math.abs(edge)-.6;u+=side*2.15){
      for(let v=-2;v>rear+1.6;v-=2.55){
        if(gym){
          box(u,.19,v,.96,.24,1.85,steel,true);
          for(const d of [-.42,.42])box(u+d,.81,v-.75,.065,1.2,.08,0x777e84);
          box(u,1.37,v-.75,.93,.3,.14,steel);
          box(u,1.39,v-.67,.52,.13,.025,accent);
        }else{
          box(u,.75,v,1.15,.075,.82,wood);
          box(u,.37,v,.12,.74,.12,steel);
          solids.push([u-.58,u+.58,v-.9,v+.9]);
          for(const d of [-1,1]){
            box(u,.43,v+d*.62,.53,.095,.46,accent);
            box(u,.54,v+d*.82,.53,1.08,.085,wood);
          }
          box(u,2.66,v,.025,.92,.025,steel);
          box(u,2.21,v,.38,.16,.38,0xffdc91);
        }
      }
    }
  }
  const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  parts.forEach(([u,y,v,a,b,c,color],i)=>{
    batch.setMatrixAt(i,new T.Matrix4().makeScale(a,b,c).setPosition(u,y,v));
    batch.setColorAt(i,new T.Color(color));
  });
  group.add(batch);
  return slidingDoor(group,shop,solids);
}

function furnish(shop){
  const scene=new T.Scene();
  scene.add(new T.HemisphereLight(0xfff9ea,0xe0d4c8,2.05));
  const sun=new T.DirectionalLight(0xfffaf3,1.14);
  sun.position.set(1,3,2);
  scene.add(sun);
  const room=shop.kind==='hardware'?hardwareRoom(scene,shop):fitOut(scene,shop);
  room.light(1);
  // Dintel y antepechos. La calle se ve por el vidrio y por el hueco practicable.
  const frame=new T.MeshLambertMaterial({color:0x46494a});
  function trim(x,y,w,h){
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,.09),frame);
    mesh.position.set(x,y,0);
    scene.add(mesh);
  }
  trim(shop.x+shop.w/2,2.95,shop.w,.42);
  for(const [a,b] of [[shop.x,-.82],[.82,shop.x+shop.w]]){
    trim((a+b)/2,.23,b-a,.46);
    for(const edge of [a,b])trim(edge,1.58,.075,3.16);
  }
  return {scene,...room};
}

export function shopVisits(avenue,row,market){
  const doors=[];
  function add(front,info){
    const {point,name,kind}=info;
    const w=info.w??(name==='Nine Fitness'?9:9.1);
    const turn=-front.rotation.y+(point.z>30?Math.PI:0);
    const origin=front.localToWorld(point.clone());
    doors.push({name,kind,trim:info.trim,w,x:-(info.door??w/2),door:info.door??w/2,
      origin,turn,c:Math.cos(turn),s:Math.sin(turn)});
  }
  for(const front of [avenue,row])for(const shop of front.userData.shops)add(front,shop);
  if(market)add(avenue,{name:'Casa Elías',door:1.68,point:market});
  let active=null,assist=false;
  const q=new T.Vector3(),cam=new T.PerspectiveCamera();
  function near(p){
    let best=null,dist=3.55;
    for(const d of doors){
      const dx=p.x-d.origin.x,dz=p.z-d.origin.z;
      const v=dz*d.c-dx*d.s,u=dx*d.c+dz*d.s;
      const r=Math.hypot(u,v);
      if(v>-.35&&Math.abs(u)<1.65&&r<dist){best=d;dist=r;}
    }
    return best;
  }
  function enter(d,p,help){
    active=d;
    d.room??=furnish(d);
    assist=help;
    const dx=p.x-d.origin.x,dz=p.z-d.origin.z;
    q.set(help?0:dx*d.c+dz*d.s,1.65,help?1.15:Math.max(.55,dz*d.c-dx*d.s));
    d.room.update(q,.5);
  }
  function move(p,oldX,oldZ,dt){
    const d=active??near(p);
    if(!d)return false;
    const du=(p.x-oldX)*d.c+(p.z-oldZ)*d.s;
    const dv=(p.z-oldZ)*d.c-(p.x-oldX)*d.s;
    if(!active){
      const dx=p.x-d.origin.x,dz=p.z-d.origin.z;
      if(dv>=0||Math.abs(dx*d.c+dz*d.s)>.39||dz*d.c-dx*d.s>1.45)return false;
      enter(d,p,false);
    }
    const {room}=d;
    room.update(q,dt);
    const x=q.x+(assist?0:du*.48),z=q.z+(assist?-3.2*dt:dv*.48);
    if(!room.blocked(x,q.z)&&(q.z<0||Math.abs(x)<.42))q.x=x;
    if(!room.blocked(q.x,z))q.z=z;
    if(q.z<-.83)assist=false;
    // La cámara del exterior se mantiene en la acera. La interior cruza la puerta.
    const v=Math.max(.65,q.z);
    p.x=d.origin.x-d.s*v;
    p.z=d.origin.z+d.c*v;
    if(q.z>1.5)active=null;
    return true;
  }
  return {
    near,enter,move,
    get active(){return active;},
    reset(){active=null;assist=false;},
    exit(p){
      p.x=active.origin.x-1.85*active.s;
      p.z=active.origin.z+1.85*active.c;
      active=null;
    },
    get archive(){return active?.kind==='fruit'&&q.z<-5;},

    draw(renderer,eye,yaw,pitch){
      cam.projectionMatrix.copy(eye.projectionMatrix);
      cam.projectionMatrixInverse.copy(eye.projectionMatrixInverse);
      cam.position.copy(q);
      cam.rotation.set(pitch,active.turn-yaw,0,'YXZ');
      const clear=renderer.autoClear;
      renderer.autoClear=false;
      renderer.clearDepth();
      renderer.render(active.room.scene,cam);
      renderer.autoClear=clear;
    }
  };
}
