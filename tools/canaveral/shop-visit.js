import {shopGlass} from './shop-glass.js';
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
  const parts=[],solids=[],rounds=[];
  const round=(...args)=>rounds.push(args);
  const ramen=name==='Sapporo Ramen',pizza=name==='Forno Gamberro';
  const bar=name==='Galerna'||name==='Seven';
  const dark=gym||bar||ramen;

  function box(u,y,v,a,b,c,color,solid=false){
    parts.push([u,y,v,a,b,c,color]);
    if(solid)solids.push([u-a/2,u+a/2,v-c/2,v+c/2]);
  }
  const mid=x+w/2;
  box(mid,-.06,-depth/2,w,.12,depth,gym?0x41444a:pharmacy||bar||bakery?0xa57b54:0xb8aca0);
  box(mid,3.21,-depth/2,w,.12,depth,dark?0x303235:white);
  box(mid,1.58,-depth,w,3.16,.12,dark?0x523c30:white,true);
  box(mid,2.52,-depth+.075,w,.58,.04,accent);
  for(const u of [x,x+w]){
    box(u,1.58,-depth/2,.12,3.16,depth,dark?0x605349:white,true);
    box(u,1.1,-depth/2,.14,.12,depth,accent);
  }
  for(let u=x+.75;u<x+w;u+=1.5){
    box(u,.001,-depth/2,.008,.003,depth,0x897f74);
    for(let v=-1;v>-depth;v-=2)box(u,3.11,v,.82,.055,.21,0xfffbdc);
  }
  for(let v=-1;v>-depth;v--)box(mid,.001,v,w,.003,.008,0x897f74);
  const counter=Math.min(w-1,bar?7:4),rear=1.5-depth;
  if(gym||bar||bakery)for(let u=x+.3;u<x+w;u+=2.5)box(u,3.04,-depth/2,.13,.16,depth,steel);
  if(food||pharmacy){
    const labels=food?['Fruta de temporada','Verduras']:['Dermocosmética','Ortopedia'];
    signs(group,[[labels[0],x+.45,2.38,-3.3,2.3,Math.PI/2],
      [labels[1],x+w-.45,2.38,-3.3,2.3,-Math.PI/2]]);
  }
  if(kind==='vet'){
    for(const d of [-1,1]){
      const u=mid+d*2.85;
      box(u,1.05,.1-depth,1.17,2.1,.09,0x596265);
      box(u+.37,.96,.175-depth,.18,.04,.06,steel);
    }
    signs(group,[['Consulta',mid-2.85,2.23,.17-depth,1.45,0],
      ['Zona felina',mid+2.85,2.23,.17-depth,1.45,0]]);
  }
  if(agency){
    for(const u of [-1.52,1.52]){
      box(u,.76,-2.4,1.31,.08,.77,wood);
      solids.push([u-.67,u+.67,-3.25,-2]);
      for(const d of [-.54,.54])box(u+d,.36,-2.4,.07,.72,.69,steel);
      box(u,.99,-2.55,.09,.43,.09,steel);
      box(u,1.19,-2.55,.59,.35,.07,steel);
      box(u,.47,-3,.58,.12,.48,accent);
      box(u,.71,-3.23,.54,.73,.11,accent);
      box(u+.39,.81,-2.25,.25,.02,.28,white);
    }
  }
  if(pizza){
    box(mid,1.29,.34-depth,2.46,1.43,.57,steel);
    box(mid,1.52,.65-depth,1.88,.49,.06,0x251919);
    box(mid,1.36,.69-depth,1.58,.1,.02,0xff9d42);
    for(let i=0;i<8;i++){
      box(mid+.83,1.19+i*.076,rear,.48,.071,.48,0xb78045);
      box(mid+.83,1.214+i*.076,rear,.49,.02,.49,0xefd2a5);
    }
  }
  if(bar){
    box(mid,1.02,rear+.36,counter,.044,.035,0xffdf8f);
    for(let u=mid-counter/2;u<mid+counter/2;u+=.085)
      box(u,.51,rear+.35,.034,.98,.025,0xb88052);
    for(const offset of [-2.4,-1.25,1.25,2.4]){
      const u=mid+offset;
      round(u,.72,rear+.92,.48,.12,.48,wood);
      round(u,.35,rear+.92,.08,.7,.08,steel);
      round(u,.04,rear+.92,.4,.06,.4,steel);
      solids.push([u-.23,u+.23,rear+.69,rear+1.15]);
    }
  }
  if(name==='ARTURO’S'){
    box(mid+4,2.14,.11-depth,1.81,1.07,.07,steel);
    box(mid+4,2.14,.16-depth,1.72,.99,.04,0x425b72);
  }
  if(ramen){
    // Paneles gráficos originales junto a los faroles.
    for(const u of [x+.08,x+w-.08])for(let i=0;i<7;i++){
      const v=-1-i*1.13;
      box(u,1.72,v,.04,1.49,1.06,i%2?0xa1281e:0xf2dfa8);
      for(let j=0;j<7;j++)box(u,1.23+j*.15,v,.05,.055,.18+.57*Math.abs(Math.sin(j+i)),steel);
    }
  }
  box(mid,.55,rear,counter,1.1,.68,accent,true);
  box(mid,1.13,rear,counter+.07,.08,.77,wood);
  box(mid,1.35,rear,.45,.34,.11,steel);
  signs(group,[[name,mid,2.53,.11-depth,Math.min(w-.45,3.6),0]]);
  if(kind==='lottery'){
    // Dos ventanillas separadas, independientes de la ferretería.
    signs(group,[['N.º 477',mid,2.08,rear+.33,.78,0]]);
    for(let i=0;i<4;i++)for(let j=0;j<10;j++){
      box(mid+(j-4.5)*.242,1.17+i*.22,.12-depth,.217,.194,.04,0xdedbc3);
      box(mid+(j-4.5)*.242,1.22+i*.22,.15-depth,.167,.029,.03,accent);
    }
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
      if(food&&Math.abs(edge)>2.7){
        const a=side*1.84;
        for(let i=0;i<3;i++){
          const v=-1.55-i*1.21;
          box(a,.43,v,1.04,.85,1.16,wood,true);
          for(let j=0;j<3;j++){
            box(a,.87+j*.085,v-.31+j*.31,1,.115,.3,0x785034);
            for(let k=0;k<8;k++)round(a-.414+k*.117,.98+j*.085,v-.31+j*.31,.123,.123,.123,palette[(i+j)%4]);
          }
          box(a,1.01,v+.53,.31,.16,.03,white);
        }
      }
      if(bakery&&side===1){
        box(u-.82,.55,-3,1.05,1.1,3.3,wood,true);
        for(let i=0;i<4;i++)round(u-.82,1.19,-4.1+i*.7,.5,.18,.5,i%2?0xe2c393:0x714337);
        box(u-.87,1.4,-4.9,.63,.61,.41,steel);
        box(u-.87,1.48,-4.68,.56,.14,.05,0xbdb6a2);
      }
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
      if(!bakery||side===1)continue;
    }
    if(pizza)continue;
    for(let u=side*1.78;Math.abs(u)<Math.abs(edge)-.6;u+=side*2.15){
      for(let v=-2;v>rear+1.6;v-=2.55){
        if(gym&&u< -12&&u> -20){
          round(u,1.61,v,.49,1.57,.49,steel);
          round(u,2.05,v,.5,.19,.5,accent);
          round(u,2.77,v,.035,.75,.035,steel);
          solids.push([u-.28,u+.28,v-.28,v+.28]);
        }else if(gym){
          box(u,.19,v,.96,.24,1.85,steel,true);
          for(const d of [-.42,.42])box(u+d,.81,v-.75,.065,1.2,.08,0x777e84);
          box(u,1.37,v-.75,.93,.3,.14,steel);
          box(u,1.39,v-.67,.52,.13,.025,accent);
        }else{
          box(u,.75,v,1.15,.075,.82,wood);
          for(const d of [-1,1]){
            round(u+.18,.8,v+d*.21,.245,.023,.245,white);
            round(u-.21,.85,v+d*.21,.085,.12,.085,0xc0d7d4);
          }
          round(u,.9,v,.082,.22,.082,0x536444);
          box(u,.37,v,.12,.74,.12,steel);
          solids.push([u-.58,u+.58,v-.9,v+.9]);
          for(const d of [-1,1]){
            box(u,.43,v+d*.62,.53,.095,.46,accent);
            box(u,.82,v+d*.82,.53,.42,.085,wood);
            for(const a of [-.2,.2])for(const b of [.43,.82]){
              const h=b>.5?.77:.43;
              box(u+a,h/2,v+d*b,.046,h,.046,steel);
            }
          }
          box(u,2.66,v,.025,.92,.025,steel);
          round(u,2.21,v,.38,ramen?.55:.25,.38,ramen?0xe13d23:0xffdc91);
        }
      }
    }
  }
  function batchOf(items,shape){
    const batch=new T.InstancedMesh(shape,new T.MeshLambertMaterial(),items.length);
    items.forEach(([u,y,v,a,b,c,color],i)=>{
    batch.setMatrixAt(i,new T.Matrix4().makeScale(a,b,c).setPosition(u,y,v));
    batch.setColorAt(i,new T.Color(color));
  });
    group.add(batch);
  }
  batchOf(parts,new T.BoxGeometry());
  if(rounds.length)batchOf(rounds,food?new T.SphereGeometry(.5,8,6):new T.CylinderGeometry(.5,.5,1,14));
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

export function shopVisits(avenue,row,market,scene){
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
  let active=null;
  const project=shopGlass(scene,doors,furnish);
  const q=new T.Vector3(),cam=new T.PerspectiveCamera();
  const trimPlane=new T.Plane(new T.Vector3(0,1,0),10000);
  const view=new T.Frustum(),vp=new T.Matrix4(),opening=new T.Box3();
  function roomCamera(eye,yaw,pitch){
    cam.projectionMatrix.copy(eye.projectionMatrix);
    cam.projectionMatrixInverse.copy(eye.projectionMatrixInverse);
    cam.position.copy(q);
    cam.rotation.set(pitch,active.turn-yaw,0,'YXZ');
  }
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
  function move(p,oldX,oldZ,dt){
    const d=active??near(p);
    if(!d)return false;
    const du=(p.x-oldX)*d.c+(p.z-oldZ)*d.s;
    const dv=(p.z-oldZ)*d.c-(p.x-oldX)*d.s;
    if(!active){
      const dx=p.x-d.origin.x,dz=p.z-d.origin.z;
      if(dv>=0||Math.abs(dx*d.c+dz*d.s)>.39||dz*d.c-dx*d.s>1.45)return false;
      active=d;
      d.room??=furnish(d);
      q.set(dx*d.c+dz*d.s,1.65,Math.max(.55,dz*d.c-dx*d.s));
      d.room.update(q,.5);
    }
    const {room}=d;
    room.update(d.customerNear?{x:0,z:0}:q,dt);
    const x=q.x+du*.48,z=q.z+dv*.48;
    if(q.z>.52&&Math.abs(x)>.42){
      active=null;
      return false;
    }
    if(!room.blocked(x,q.z)&&(q.z<0||Math.abs(x)<.42))q.x=x;
    if(!room.blocked(q.x,z))q.z=z;

    // Las dos cámaras comparten el mismo ojo. Proyectar también el avance
    // tras el umbral y el desplazamiento lateral sobre los ejes de la tienda.
    p.x=d.origin.x+d.c*q.x-d.s*q.z;
    p.z=d.origin.z+d.s*q.x+d.c*q.z;
    if(q.z>1.5)active=null;
    return true;
  }
  return {
    move,project,doors,
    customers(walkers,people,now,dt){
      for(const d of doors){
        if(!d.room)continue;
        let present=false,near=false;
        for(let i=0;i<walkers.length;i++){
          const visit=walkers[i].visit;
          if(visit?.stop.door!==d)continue;
          const {mesh}=people[i];
          if(mesh.parent!==d.room.scene)d.room.scene.add(mesh);
          present=true;
          near||=visit.z>-1.84;
        }
        // El visor actualiza su puerta en move. Cuando se aproxima un
        // cliente, la señal de apertura se comparte con la cámara.
        if(d!==active&&(near||now<d.closeAt)){
          d.room.update({x:0,z:near?0:-3},dt);
        }
        d.customerNear=near;
        if(near)d.closeAt=now+500;
        d.customerFrame=present||now<d.closeAt?Math.floor(now/100):null;
      }
    },
    get active(){return active;},
    reset(){active=null;trimPlane.setComponents(0,1,0,10000);},
    get archive(){return active?.kind==='fruit'&&q.z<-5;},

    // Recortar solo la pasada de la calle. Desde atrás se verían el muro
    // del edificio y las hojas exteriores fijas sobre la puerta corredera.
    clipFronts(renderer,...fronts){
      // Mantener el número de planos desde el precalentamiento. Alternar
      // el recorte global recompilaría decenas de programas al entrar.
      renderer.localClippingEnabled=true;
      const planes=[trimPlane];
      for(const front of fronts)front.traverse(obj=>{
        if(!obj.isMesh)return;
        const materials=Array.isArray(obj.material)?obj.material:[obj.material];
        for(const material of materials)material.clippingPlanes=planes;
      });
    },
    streetCut(){
      if(!active){
        trimPlane.setComponents(0,1,0,10000);
        return;
      }
      const {origin,c,s}=active;
      trimPlane.normal.set(-s,0,c);
      trimPlane.constant=-trimPlane.normal.dot(origin)-.23;
    },
    // Las salas actuales tienen cinco caras opacas. Solo se puede ver la
    // calle por el frente. Conservarlo entero con margen, incluso en los
    // extremos del escaparate y al pasar por el plano de la puerta.
    covered(yaw,pitch,eye){
      if(!active||q.z>-.35)return false;
      roomCamera(eye,yaw,pitch);
      cam.updateMatrixWorld();
      view.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
      opening.min.set(active.x-.12,-.12,-.16);
      opening.max.set(active.x+active.w+.12,3.32,.24);
      return !view.intersectsBox(opening);
    },
    draw(renderer,eye,yaw,pitch){
      roomCamera(eye,yaw,pitch);
      const clear=renderer.autoClear;
      renderer.autoClear=false;
      renderer.clearDepth();
      renderer.render(active.room.scene,cam);
      renderer.autoClear=clear;
    }
  };
}
