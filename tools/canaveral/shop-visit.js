import {shopGlass} from './shop-glass.js';
import * as T from 'three';
import {hardwareRoom,signs,slidingDoor} from './hardware-room.js';
import {props,plant,shopFinish} from './shop-props.js';
import {backBar,diningFinish,table,wallPanels} from './dining.js';
import {counterDisplay,loaf,marketScale,oven,pastryCase,pharmacyItem,produce} from './retail-props.js';
import {bike,desk,treadmill} from './equipment.js';
import {shopDepth,marketRoom} from './shop-layout.js';
import {surfaces,timber,alloy,withFinishes} from './room-surfaces.js';
import {print} from './shop-print.js';

// Distribuciones provisionales. El eje de paso de cada local es x=0, la acera +Z.
function fitOut(group,shop){
  const {name,kind,x,w}=shop;
  const gym=name==='Nine Fitness', agency=name==='redpiso', bakery=name==='CAPRICHOS';
  const food=kind==='fruit'||name==='Casa Elías', pharmacy=kind==='pharmacy';
  const office=agency||kind==='vet'||kind==='lottery';
  const retail=food||pharmacy||bakery;
  const depth=shopDepth(shop);
  const accents={lottery:0x17457e,pharmacy:0x238569,fruit:0x4f6734,vet:0x308568};
  const dining={'Sapporo Ramen':0x992d21,'Forno Gamberro':0xa8472c,Seven:0x424e47,
    'ARTURO’S':0x383336,Galerna:0x67412b};
  const accent=accents[kind]??dining[name]??(gym?0xf9aa18:agency?0xb92f32:food?0x397457:0x805038);
  const wood=0xb88b60, steel=0x32383d, white=0xeee9dd;
  const parts=[],solids=[];
  const ramen=name==='Sapporo Ramen',pizza=name==='Forno Gamberro';
  const bar=name==='Galerna'||name==='Seven';
  const counter=Math.min(w-1,bar?7:4),rear=1.5-depth;
  const diningRoom=!!dining[name]||bakery;
  const finish=diningRoom?diningFinish(x,w,counter,bakery):shopFinish(x,w,depth,retail);
  surfaces(finish,shop);
  const kit=props(group,finish);
  const signStyle=diningRoom?
    {line:'#bf955a',ink:'#ffedce',background:ramen||pizza?'#70231d':bakery?'#432927':'#312721',
      font:ramen?'bold 76px system-ui':'italic bold 96px Georgia'}:
    {line:gym?'#edad21':'#f6ead2',background:'#'+accent.toString(16).padStart(6,'0'),font:'bold 78px system-ui'};
  let tableIndex=0;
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
    box(u,.064,-depth/2,.175,.128,depth,steel);
  }
  for(let u=x+.75;u<x+w;u+=1.5){
    for(let v=-1;v>-depth;v-=2){
      if(diningRoom&&!bakery){
        kit.put('rod',u,3.118,v,.18,.052,.18,steel);
        kit.put('rod',u,3.089,v,.129,.013,.129,0xffedb5);
      }else{
        box(u,3.122,v,.906,.053,.292,0x939698);
        box(u,3.094,v,.82,.02,.21,0xfffbdc);
      }
    }
  }
  // Carriles y focos del fondo. La dirección del haz y su caída se evalúan
  // sobre la pared, sin sumar una luz dinámica por foco.
  const pitch=2.16;
  const count=Math.floor((w-.9)/(2*pitch));
  box(mid,3.013,1.01-depth,w-.55,.062,.069,steel);
  for(let i=-count;i<=count;i++){
    const u=mid+i*pitch;
    box(u,2.966,1.01-depth,.128,.081,.083,steel);
    kit.put('rod',u,2.904,1-depth,.041,.093,.041,alloy(steel));
    kit.put('rod',u,2.814,.948-depth,.137,.234,.137,steel,0,.732);
    kit.put('rod',u,2.725,.868-depth,.108,.014,.108,0xffedb5,0,.732);
  }
  if(gym||bar||bakery)for(let u=x+.3;u<x+w;u+=2.5)box(u,3.04,-depth/2,.13,.16,depth,steel);
  if(food||pharmacy){
    const labels=food?['Fruta de temporada','Verduras']:['Dermocosmética','Ortopedia'];
    signs(group,[[labels[0],x+.45,2.38,-3.3,2.3,Math.PI/2],
      [labels[1],x+w-.45,2.38,-3.3,2.3,-Math.PI/2]],signStyle);
  }
  if(kind==='vet'){
    for(const d of [-1,1]){
      const u=mid+d*2.85;
      box(u,1.05,.1-depth,1.17,2.1,.09,0x596265);
      box(u+.37,.96,.175-depth,.18,.04,.06,steel);
    }
    signs(group,[['Consulta',mid-2.85,2.23,.17-depth,1.45,0],
      ['Zona felina',mid+2.85,2.23,.17-depth,1.45,0]],signStyle);
  }
  if(agency){
    for(const u of [-1.52,1.52]){
      desk(kit,u);
      solids.push([u-.67,u+.67,-3.25,-2]);
    }
  }
  if(pizza){
    oven(kit.local(mid,0,-depth));
    for(let i=0;i<8;i++){
      const p=kit.local(mid+.88,1.171+i*.076,rear,.038*Math.sin(i*15));
      p('box',0,.035,0,.47,.069,.47,0xb78045);
      p('box',0,.061,0,.478,.02,.478,0xefd2a5);
      p('box',0,.024,.235,.21,.031,.009,0xe6c6a2);
      for(const s of [-1,1])p('rod',s*.162,.028,.236,.026,.008,.026,steel,0,1.57);
    }
  }
  if(bar||name==='ARTURO’S'||bakery||food){
    for(const s of [-1,1]){
      const u=mid+s*(w/2-.59),z=-depth+.665;
      if(Math.abs(u-mid)<counter/2+.63)continue;
      solids.push([u-.34,u+.34,z-.34,z+.34]);
      kit.put('shadow',u,.005,z,1.36,1,1.36);
      kit.put('rod',u,.195,z,.51,.39,.51,timber(wood));
      plant(kit.put,u,.39,z,.698);
    }
  }
  if(bar){
    box(mid,1.02,rear+.36,counter,.044,.035,0xffdf8f);
    for(let u=mid-counter/2;u<mid+counter/2;u+=.085)
      box(u,.51,rear+.35,.034,.98,.025,0xb88052);
    for(const offset of [-2.4,-1.25,1.25,2.4]){
      const u=mid+offset;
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
  solids.push([mid-counter/2,mid+counter/2,rear-.34,rear+.34]);
  kit.put('soft',mid,.55,rear,counter-.048,1.09,.645,accent);
  kit.put('shadow',mid,.004,rear,counter*1.72,1,2.1);
  box(mid,.074,rear+.342,counter,.144,.024,steel);
  if(!bar){
    box(mid,1.031,rear+.345,counter,.035,.034,0xe2be7e);
    const panels=Math.round(counter/.49);
    for(let i=0;i<panels;i++){
      const u=mid+((i+.5)/panels-.5)*counter;
      kit.put('soft',u,.575,rear+.315,counter/panels-.009,.859,.067,accent);
      if(office||pharmacy)kit.put('box',u,.572,rear+.351,counter/panels-.093,.764,.009,accent);
    }
    for(const s of [-1,1])kit.put('rod',mid+s*(counter*.5-.024),.586,rear+.325,
      .059,.883,.059,alloy(0x90815a));
  }
  kit.put('soft',mid,1.13,rear,counter+.07,.08,.77,timber(wood));
  kit.put('soft',mid,1.187,rear,.28,.034,.206,steel);
  kit.put('rod',mid,1.315,rear,.056,.25,.056,alloy(steel));
  kit.put('soft',mid,1.427,rear,.423,.271,.055,steel,0,.18);
  kit.put('box',mid,1.421,rear+.028,.374,.207,.008,print('panel',1),0,.18);
  kit.put('shadow',mid,1.172,rear,.67,1,.436);
  if(office||pharmacy)plant(kit.put,mid+counter*.37,1.171,rear,.223);
  if(food)marketScale(kit.local(mid-1.11,1.171,rear,.17));
  if(kind==='vet'||pharmacy)counterDisplay(kit.local(mid-1.25,1.171,rear,.085),kind==='vet');
  const panelWidth=Math.min(w-.45,2.66);
  kit.put('soft',mid,2.579,.11-depth,panelWidth+.078,.385,.048,alloy(steel));
  signs(group,[[name,mid,2.579,.137-depth,panelWidth,0]],signStyle);
  if(kind==='lottery'){
    // Dos ventanillas separadas, independientes de la ferretería.
    signs(group,[['N.º 477',mid,2.08,rear+.33,.87,0]],signStyle);
    kit.put('pane',mid,1.804,rear+.25,counter,1.109,.013);
    for(let i=0;i<4;i++)for(let j=0;j<10;j++){
      box(mid+(j-4.5)*.242,1.17+i*.22,.12-depth,.217,.194,.04,print('sign',2));
      box(mid+(j-4.5)*.242,1.08+i*.22,.15-depth,.235,.022,.03,accent);
    }
    for(const delta of [-.5,0,.5])box(mid+counter*delta,1.77,rear+.25,.055,1.24,.07,steel);
    box(mid,2.38,rear+.25,counter,.1,.07,accent);
    for(const d of [-1,1]){
      const u=mid+d*counter/4;
      const p=kit.local(u,1.17,rear+.326);
      p('soft',0,.044,0,.451,.064,.24,steel);
      p('box',0,.075,0,.389,.008,.197,0x808884);
      p('rod',0,.423,0,.191,.057,.191,0xb6b8bc,0,Math.PI/2);
      p('rod',0,.423,.031,.152,.013,.152,steel,0,Math.PI/2);
      for(let j=-2;j<=2;j++)p('box',0,.423+j*.023,.041,.09+.025*(2-Math.abs(j)),.008,.007,0xb6b8bc);
      for(let j=0;j<3;j++){
        p('box',-.073,.085+j*.005,.016,.121,.005,.14,print('sign',2),0,0,.075*j);
      }
    }
  }else if(pharmacy||kind==='vet'){
    for(const [a,b] of [[.71,.22],[.22,.71]])box(mid,1.86,.13-depth,a,b,.06,accent);
  }else if(dining[name]&&!pizza){
    backBar(kit,mid,w,bar,ramen);
  }
  for(const side of [-1,1]){
    const edge=side<0?x:x+w;
    if(bar||name==='ARTURO’S'||pizza)wallPanels(kit,edge,side,accent);
    if(office){
      for(let v=-1.42;v>rear+.76;v-=1.42){
        box(edge-side*.09,1.6,v,.08,1.14,1.26,accent);
        for(let i=0;i<3;i++)for(let j=0;j<2;j++){
          const z=v-.39+i*.39,y=1.36+j*.51;
          box(edge-side*.14,y,z,.025,.44,.34,white);
          box(edge-side*.16,y+.045,z,.02,.22,.29,agency?print('listing',i+j):print('sign',kind==='vet'?3:2));
          box(edge-side*.16,y-.14,z,.02,.025,.26,steel);
        }
        if(kind!=='lottery'){
          const c=edge-side*.42;
          solids.push([c-.34,c+.34,v-.63,v+.63]);
          kit.put('shadow',c,.004,v,1.38,1,2.18);
          kit.put('soft',c,.47,v,.61,.13,1.26,accent);
          for(const d of [-1,1]){
            kit.put('soft',edge-side*.16,.714,v+.306*d,.114,.407,.592,accent);
            for(const a of [-1,1])kit.put('rod',c+a*.212,.205,v+d*.496,.046,.404,.046,steel);
          }
        }
      }
      continue;
    }
    if(retail){
      const u=edge-side*.34;
      const palette=[0xe9efec,0x699ea1,0xcacdd7,accent];
      if(food&&Math.abs(edge)>2.7){
        const a=side*1.84;
        for(let i=0;i<3;i++){
          const v=-1.55-i*1.21;
          box(a,.43,v,1,.85,1.12,0x5b412f,true);
          for(let k=0;k<6;k++){
            const y=.115+.133*k;
            for(const s of [-1,1])box(a+s*.51,y,v,.027,.118,1.12,timber(k%2?wood:0xa27b58));
            box(a,y,v+.57,1.04,.118,.026,timber(wood));
          }
          for(const s of [-1,1])box(a+s*.457,.431,v+.583,.065,.824,.022,timber(0x98633f));
          kit.put('shadow',a,.005,v,1.91,1,2.17);
          for(let j=0;j<3;j++){
            const tray=v+.315-j*.315,y=.87+j*.085;
            box(a,y,tray,1,.115,.305,0x785034);
            box(a,y+.076,tray+.149,1,.066,.015,wood);
            for(let k=0;k<8;k++)for(let line=0;line<2;line++){
              const seed=17*j+k+line*8+i*41;
              produce(kit.put,a-.417+k*.118+.009*Math.sin(seed),y+.056,
                tray-.065+line*.127+.014*Math.cos(seed),(i+j)%4,seed);
            }
          }
          box(a,.932,v+.53,.03,.184,.023,steel);
          kit.put('soft',a,1.041,v+.53,.337,.183,.027,wood,0,-.19);
          kit.put('box',a,1.044,v+.544,.314,.161,.009,print('fruit',i),0,-.19);
        }
      }
      if(bakery&&side===1){
        box(u-.82,.55,-3,1.05,1.1,3.3,wood,true);
        pastryCase(kit,u-.82);
      }
      for(let v=-1.6;v>rear+1;v-=1.52){
        solids.push([u-.24,u+.24,v-.75,v+.75]);
        const casing=bakery||food?wood:steel;
        box(u+side*.207,.91,v,.066,1.82,1.5,casing);
        box(u,.152,v,.48,.304,1.5,casing);
        for(const d of [-1,1])box(u,.91,v+d*.732,.485,1.82,.034,casing);
        for(let i=0;i<5;i++){
          const y=.32+i*.34;
          box(u-side*.12,y,v,.51,.04,1.47,bakery?0xdfbb8e:white);
          box(u-side*.381,y,v,.016,.059,1.47,casing);
          for(let j=0;j<8;j++){
            const a=u-side*.19,b=v-.61+j*.175,seed=i+Math.floor(j/3)+Math.round(-v);
            if(food){
              produce(kit.put,a,y+.02,b,seed%4,i*8+j);
              produce(kit.put,a+side*.14,y+.02,b+.02,(seed+1)%4,i*11+j);
            }else if(bakery)loaf(kit.put,a,y+.02,b,seed);
            else pharmacyItem(kit.put,a,y+.02,b,side,seed,palette[seed%4]);
            if(j%3===1)box(u-side*.392,y,b,.008,.039,.096,print('shelf',bakery?0:pharmacy?1:2+seed%2));
          }
        }
      }
      if(!bakery||side===1)continue;
    }
    if(pizza)continue;
    for(let u=side*1.78;Math.abs(u)<Math.abs(edge)-.6;u+=side*2.15){
      for(let v=-2;v>rear+1.6;v-=2.55){
        if(gym&&u< -12&&u> -20){
          kit.put('rod',u,1.61,v,.49,1.57,.49,steel);
          kit.put('rod',u,2.05,v,.5,.19,.5,accent);
          kit.put('rod',u,2.77,v,.035,.75,.035,steel);
          for(const d of [-1,1])kit.put('rod',u+d*.104,2.533,v,.021,.371,.021,steel,d*.62);
          kit.put('shadow',u,.004,v,1.4,1,1.4);
          solids.push([u-.28,u+.28,v-.28,v+.28]);
        }else if(gym){
          const p=kit.local(u,0,v);
          if(u< -20 || (v< -6 && u< -3))bike(p,accent);
          else treadmill(p,accent);
          solids.push([u-.48,u+.48,v-.925,v+.925]);
        }else{
          table(kit,u,v,name,tableIndex++);
          solids.push([u-.58,u+.58,v-.9,v+.9]);
        }
      }
    }
  }
  const batch=new T.InstancedMesh(withFinishes(new T.BoxGeometry(),parts,i=>i[6].finish),finish,parts.length);
  parts.forEach(([u,y,v,a,b,c,color],i)=>{
    batch.setMatrixAt(i,new T.Matrix4().makeScale(a,b,c).setPosition(u,y,v));
    batch.setColorAt(i,new T.Color(color.color??color));
  });
  group.add(batch);
  kit.flush(mid,-depth/2,Math.max(9,w*.58));
  return slidingDoor(group,shop,solids);
}

export function furnish(shop){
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
  if(market)add(avenue,{...marketRoom,point:market});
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
