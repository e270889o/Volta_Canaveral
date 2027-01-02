import { YELLOW } from '../../src/road/flat-paint.js';
import { carFiles, parkedType, imperioCars, imperioKerb } from './parked-types.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { lacquer } from './daylight.js';
import { unpack } from '../../src/car-unpack.js';
import { decodeBase64 } from '../../src/base64.js';
import { kinds as roadSymbols } from '../../src/road/decals/words.js';
import { paint as texture } from './fronts.js';
import { DROP } from '../../src/road/kerb.js';
import { recycling } from './recycling.js';
import { westBank } from './west-bank.js';
import { gradeBoxes } from './terrain.js';
import { lampRow25, medianLights25, gardenLights, tufts25, winterTree } from './planting.js';
import * as T from 'three';

// Approximate dressing between the two crossings of Miguel Delibes.
export function boulevard(streets,hatch,furniture,kerbHeight,plant,tactileSides,paint,roads,pathHeight) {
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  group.updateMatrixWorld();
  const solids=[],hedges=[],cars=[];
  const seats=[],bins=[],posts=[],trees=[];
  const box=(...args)=>solids.push(args);
  // Reserve the entire kerb flare and a continuous path across the median.
  // Use Volta's measured endpoints, including those without a cut ramp.
  const crossings=tactileSides.map(side=>group.worldToLocal(new T.Vector3(side.x,0,side.z)))
    .filter(p=>p.z>3 && p.z<52);
  const clear=(x,halfWidth)=>crossings.every(p=>Math.abs(p.x-x)>DROP.half+DROP.flare+halfWidth);
  function wall(x,z,w,d) {
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>
      group.localToWorld(new T.Vector3(x+i*w/2,0,z+j*d/2)));
    corners.forEach((a,i)=>{
      const b=corners[(i+1)%4];
      streets.wall(a.x,a.z,b.x,b.z);
    });
  }
  function bench(x,z,sign) {
    if(!clear(x,1))return;
    seats.push({x,z,sign});
    wall(x,z,2,.55);
  }
  function medianTree(x,z,scale){
    if(!clear(x,.65))return;
    trees.push({x,y:kerbHeight,z,scale});
    wall(x,z,.16,.16);
  }
  function medianHedge(x,z){
    if(!clear(x,2.7))return;
    hedges.push({x,y:kerbHeight,z});
    wall(x,z,5.4,1.05);
  }
  function medianBin(x,z,sign){
    if(!clear(x,.29))return;
    bins.push({x,z,sign});
    wall(x,z,.58,.4);
  }
  for(const z of [20.4,33.6]) {
    const sign=z<27?1:-1;

    for(let i=0;i<4;i++) {
      const x=-114+i*20+(sign<0?5:0), row=z+sign*1.35;
      bench(x+4,row,sign);
      medianHedge(x-3,row);
      if(i===2)medianBin(x+1.8,row,sign);
      medianTree(x,row,1.05+.07*(i%3));
    }
  }
  // Three through lanes per carriageway, leaving the outer parking strips clear.
  const axis=new T.Vector3(1,0,0).transformDirection(group.matrixWorld);
  // Bahía frente a Megafruta y Ferrokey. Las marcas comparten desgaste y rasante
  // con el resto de la calzada. Mantener el zigzag antes del paso de la farmacia.
  const markLocal=(x,z,u,v,width,color,wear)=>{
    const a=group.localToWorld(new T.Vector3(x,0,z));
    const b=group.localToWorld(new T.Vector3(u,0,v));
    paint.bar(a.x,a.z,b.x,b.z,width,color,wear);
  };
  for(let i=0;i<8;i++){
    const x=-1.85+1.91*i, from=i%2?7.94:5.72, to=i%2?5.72:7.94;
    if(clear(x+.955,1))markLocal(x,from,x+1.91,to,.115,YELLOW,.31+i%3*.034);
  }
  // Salida de Igualdad. El bordillo del visor deja 6,71 m para dos carriles.
  // Los centros no se copian de la foto de octubre, con el arcén más ancho.
  for(const x of [35.29,38.64]){
    markLocal(x-.58,1.08,x+.58,1.08,.27,undefined,.31);
    for(const dir of [-1,1])markLocal(x,-2.14,x+dir*.52,1.04,.135,undefined,.35);
  }
  markLocal(36.97,-7.75,36.97,3.54,.12,undefined,.42);
  for(let n=0;n<11;n++){
    const x=31.64+n*.89;
    markLocal(x,3.81,x+.57,3.81,.33,undefined,.31+n%3*.026);
  }
  // 1-004 a 270° y 1-005 a 210°. Dos señales en los bordes de la salida.
  // El reverso circular se ve en oblicua, sin inferir su pictograma oculto.
  function signGeometry(prohibited){
    const plates=[],tints=[];
    function plate(shape,color){
      shape.deleteAttribute('uv');
      plates.push(shape);
      const tint=new T.Color(color);
      for(let i=0;i<shape.attributes.position.count;i++)tints.push(tint.r,tint.g,tint.b);
    }
    for(const [offset,w,color] of [[-.058,.86,0xb8251b],[-.062,.61,0xe9e9e9],[.058,.86,0x808486]]){
      const shape=new T.BufferGeometry();
      const p=[-w/2,w*.29,0,w/2,w*.29,0,0,-w*.58,0];
      if(offset>0)[p[0],p[3]]=[p[3],p[0]];
      shape.setAttribute('position',new T.Float32BufferAttribute(p,3));
      shape.computeVertexNormals();
      plate(shape.translate(0,0,offset),color);
    }
    if(prohibited){
      // En Alto 2-016 y 017 sí se reconoce el disco, adosado al dorso.
      for(const [angle,distance,color] of [[Math.PI,.083,0x858585],[0,.089,0xc41f19]]){
        plate(new T.CircleGeometry(.33,32).toNonIndexed().rotateY(angle)
          .translate(0,-.045,distance),color);
      }
      plate(new T.PlaneGeometry(.46,.104).toNonIndexed().translate(0,-.045,.094),0xf7f6ef);
    }else plate(new T.CircleGeometry(.33,24).toNonIndexed().translate(0,-.05,.07),0x797e80);
    const triangles=mergeGeometries(plates);
    triangles.setAttribute('color',new T.Float32BufferAttribute(tints,3));
    return triangles;
  }
  const giveWay=new T.InstancedMesh(signGeometry(false),new T.MeshLambertMaterial({vertexColors:true}),2);
  giveWay.userData.lod={kind:'street'};
  for(const [i,[x,z]] of [[31.78,-2.35],[41.18,-5.24]].entries()){
    box(x,kerbHeight+1.24,z,.074,2.48,.074,0x939392);
    wall(x,z,.09,.09);
    giveWay.setMatrixAt(i,new T.Matrix4().makeTranslation(x,kerbHeight+2.42,z));
  }
  group.add(giveWay);
  const sx=-141.45,sz=195.76;
  box(sx,kerbHeight+1.24,sz,.074,2.48,.074,0x939392);
  wall(sx,sz,.09,.09);
  const corner=new T.InstancedMesh(signGeometry(true),giveWay.material,1);
  corner.setMatrixAt(0,new T.Matrix4().makeRotationY(-1.35).setPosition(sx,kerbHeight+2.42,sz));
  corner.userData.lod={kind:'street'};
  group.add(corner);
  // Arqueta cuadrada de la esquina de Igualdad y fisura irregular del asfalto.
  for(const x of [19.42,21.98]){
    box(x,kerbHeight+.407,4.14,.093,.814,.093,0x262831);
    box(x,kerbHeight+.82,4.14,.073,.024,.073,0x31343b);
    box(x,kerbHeight+.68,4.19,.037,.122,.009,0xe6e5db);
    wall(x,4.14,.1,.1);
  }
  const crack=[[24.8,5.25],[24.65,5.66],[24.74,5.85],[24.48,6.17],
    [24.42,6.42],[24.22,6.55],[24.19,7.02],[23.87,7.55],[23.92,7.87]];
  for(let i=1;i<crack.length;i++)markLocal(...crack[i-1],...crack[i],.023,[8,7,6],.27);
  // Restart beyond each crossing, leaving the ramps open.
  for(const x of [69,77,85,93,101,110,143,152,161,170,179,192,217,229,238,247,256,265]){
    if(!clear(x,.65))continue;
    wall(x,50.48,.18,.18);
    trees.push({x,y:kerbHeight,z:50.48,scale:.76+.08*(x%4)});
  }
  wall(87,55.13,59.4,.51);
  wall(165.83,55.25,59.25,.56);
  wall(165.9,-1.43,59.26,.55);
  wall(243.33,55.25,59.81,.55);
  wall(243,-1.47,58.4,.51);
  wall(322.74,-1.44,59.81,.51);
  wall(322.74,55.25,59.8,.51);
  // The carriageways drift towards positive Z at the eastern crossings.
  for(const x of [299,309,319,329,338]){
    if(!clear(x,.65))continue;
    for(const z of [3.51,51.98]){
      wall(x,z,.18,.18);
      trees.push({x,y:kerbHeight,z,scale:.76+.04*(x%5)});
    }
  }
  for(const x of [299,315,331]){
    medianTree(x-3.8,33.6,.89);
    medianHedge(x,33.6);
    bench(x+5,33.6,-1);
    medianBin(x+7,33.6,-1);
    medianTree(x+2,23.1,.94);
    medianHedge(x+6,23.1);
  }
  for(const [x,w] of [[215.39,2.5],[233.21,6.08],[252.78,6.08],[270.61,2.5]])wall(x,-.78,w,.49);
  for(const x of [144,154,165,175,183,217,231,242,252,263]){
    if(!clear(x,.65))continue;
    wall(x,2.38,.18,.18);
    trees.push({x,y:kerbHeight,z:2.38,scale:.82+.04*(x%4)});
  }
  for(const x of [72,90,108,124,141,157,175,231,247,263]){
    medianHedge(x,32);
    medianTree(x-3.8,32,.89);
    bench(x+5,31.9,-1);
    if(x>=144){
      medianTree(x+2,21.85,.94);
      medianHedge(x+6,21.85);
      medianBin(x+7,32,-1);
    }
  }
  for(const z of [11.6,15.6,38.1,42.1]){
    for(const [first,last,drift] of [[-186,-172,0],[-121,18,0],[70,183,0],[229,268,.6],[296,340,1.5]]){
      for(let x=first;x<last;x+=9){
        if(!clear(x,1.5))continue;
        const p=group.localToWorld(new T.Vector3(x,0,z+drift));
        paint.mark(p.x,p.z,axis.x,axis.z,3,.12,undefined,.31);
      }
    }
  }
  // Street trees at the white block, set back from the kerb and entrance.
  for(const [x,scale] of [[-32.9,.86],[-25.2,.91],[-17.85,.83]]){
    wall(x,50.4,.17,.17);
    trees.push({x,y:kerbHeight,z:50.4,scale});
  }
  // The storefront projects beyond the collision footprint of the upper floors.
  wall(-81,54.55,59.1,1.3);
  // The trees and terrace share the kerb strip, keeping the shop side free.
  for(const x of [-54.8,-62.4,-70.2,-77.7,-85.3,-93,-100.6]){
    wall(x,50.35,.17,.17);
    trees.push({x,y:kerbHeight,z:50.35,scale:.72+.08*Math.cos(x)});
  }
  for(const x of [-75,-80.2,-82.8,-87.8,-95.1,-98.2]){
    const z=50.55,steel=0x343338;
    wall(x,z,1.76,.66);
    box(x,kerbHeight+1.04,z,.68,.055,.65,0xa07957);
    box(x,kerbHeight+.51,z,.065,1.02,.065,steel);
    box(x,kerbHeight+.025,z,.48,.05,.48,steel);
    for(const dir of [-1,1]){
      const u=x+dir*.68;
      box(u,kerbHeight+.72,z,.4,.055,.4,x<-90?0xd4d3ca:0x684736);
      for(const i of [-.16,.16])for(const j of [-.16,.16])
        box(u+i,kerbHeight+.35,z+j,.026,.7,.026,steel);
      box(u,kerbHeight+.28,z-.16,.35,.03,.03,steel);
    }
  }
  // Share the street surfaces with the plan and the 3D map.
  const surfaces=new T.Group();
  surfaces.position.copy(group.position);
  surfaces.rotation.copy(group.rotation);
  roads.add(surfaces);
  parkingStrip(surfaces,box,kerbHeight,pathHeight);
  passage(surfaces,kerbHeight,pathHeight);
  wall(-50.89,-14.16,.33,25.04);
  wall(-31,-14.5,.34,25.9);
  wall(-33.5,-7.71,5.23,12.69);
  for(const [x,z] of [[-36.94,-6.32],[-49.32,-22.6]]){
    wall(x,z,.13,.13);
    box(x,2.38,z,.098,4.52,.098,0x939596);
    box(x,.31,z,.17,.38,.17,0x73767a);
    const side=x<-40?1:-1;
    box(x+side*.36,4.6,z,.82,.076,.085,0x929498);
    box(x+side*.72,4.63,z,.53,.105,.45,0x767a80);
    box(x+side*.72,4.55,z,.43,.062,.36,0xe0ded2);
  }
  laneArrows(surfaces);
  // Cast iron inlets in the gutter, outside the flared ends of the crossing.
  for(const [x,z] of [[16.9,4.92],[24.4,19.36],[16.9,34.36],[24.4,48.76],
    // Desagües al final de las plazas en i1-004 y 008.
    [-112.86,200.52],[-72.66,200.44]]){
    box(x,.008,z,.78,.012,.43,0x303234);
    for(let i=-5;i<=5;i++)box(x+i*.067,.018,z,.029,.01,.4,0x676360);
  }
  for(const x of [-108.1,-117.8,-124.4]){
    wall(x,50.4,.17,.17);
    trees.push({x,y:kerbHeight,z:50.4,scale:x===-108.1?.71:.88});
  }
  for(const x of [-115,-120.4]){
    hedges.push({x,y:kerbHeight,z:55.3});
    wall(x,55.3,5.4,1.05);
  }
  // Pocket garden on the return to Alto del Esparragal.
  for(const [x,z,turn] of [[-128.35,56.7],[-127,70.5],[-121.6,70.5],[-116.2,70.5],[-131,77],
    [-137,58],[-137,67.95],[-124,61,true],[-124,66.4,true]]){
    hedges.push({x,y:kerbHeight+.015,z,turn});
    wall(x,z,turn?1.05:5.4,turn?5.4:1.05);
  }
  for(const [x,z,scale] of [[-127,55.8,1.16],[-121,56,1.04],[-125,71.3,1.23],[-119,72,1.14],[-132,76,1.25]]){
    wall(x,z,.2,.2);
    trees.push({x,y:kerbHeight+.015,z,scale});
  }
  seats.push({x:-125.3,z:62,angle:Math.PI/2},{x:-122,z:69.45,sign:-1});
  wall(-125.3,62,.55,2);
  wall(-122,69.45,2,.55);
  bins.push({x:-125.3,z:60.35,sign:-1});
  wall(-125.3,60.35,.58,.4);
  // Service cabinets beside the garden and lamp, clear of the tactile route.
  for(const [x,z,h] of [[-140.1,57.95,1.42],[-141.72,50.96,1.13]]){
    wall(x,z,.43,.75);
    box(x,kerbHeight+.1,z,.45,.2,.77,0x928e84);
    box(x,kerbHeight+.2+h/2,z,.4,h,.72,0xc3bfb0);
    box(x,kerbHeight+.21+h,z,.43,.04,.75,0xd3cfc2);
    for(const dy of [.33,.68]){
      box(x,kerbHeight+.2+h*dy,z,.407,.018,.727,0x77766e);
    }
    box(x-.21,kerbHeight+.74*h,z+.24,.03,.095,.044,0x353934);
  }
  bins.push({x:-142.58,z:50.32,sign:1});
  wall(-142.58,50.32,.58,.4);
  for(const [x,z] of [[-139.55,51.94],[-136.2,54.32],[-140.85,58.4],[-141.6,66.2]]){
    box(x,kerbHeight+.004,z,.7,.008,.47,0x45453f);
    for(let i=-5;i<=5;i++)box(x+i*.058,kerbHeight+.01,z,.038,.006,.42,0x696760);
  }
  // Short twin-headed light next to the garden bench.
  const poleX=-126.3,poleZ=60.3;
  wall(poleX,poleZ,.14,.14);
  box(poleX,2.1,poleZ,.095,3.94,.095,0x9a9d99);
  box(poleX,3.96,poleZ,.07,.07,1.03,0x989d99);
  for(const dir of [-1,1]){
    box(poleX,3.94,poleZ+dir*.46,.24,.1,.33,0x9a9d99);
    box(poleX,3.87,poleZ+dir*.46,.19,.05,.28,0xe2dfcc);
  }
  // Bollards flank the median approaches without narrowing the ramp.
  for(const side of tactileSides){
    const center=group.worldToLocal(new T.Vector3(side.x,0,side.z));
    if(Math.hypot(center.x-20.7,center.z-19.65)<1){
      for(const x of [center.x-.91,center.x+.91]){
        const z=center.z+1.18;
        box(x,kerbHeight+.39,z,.09,.78,.09,0x28282a);
        box(x,kerbHeight+.64,z,.093,.13,.093,0xccccbf);
        wall(x,z,.09,.09);
      }
      continue;
    }
    if(Math.hypot(center.x-20.65,center.z-34.06)>1 &&
       !(center.x>60 && center.x<350 && center.z>18 && center.z<37))continue;
    for(const dir of [-1,1]){
      const {x,z}=group.worldToLocal(new T.Vector3(
        side.x+dir*2.5*side.tx+.55*side.nx,0,side.z+dir*2.5*side.tz+.55*side.nz));
      posts.push({x,z,sign:1});
      wall(x,z,.14,.14);
    }
  }
  // Timber rails and wire mesh beside the pedestrian way behind the stop.
  const wire=texture(128,128,(_,rect)=>{
    for(let i=0;i<128;i+=8){
      rect('#434339',i,0,1,128);
      rect('#434339',0,i,128,1);
    }
  });
  wire.alphaTest=.45;
  wire.side=T.DoubleSide;
  wire.map.repeat.x=8;
  westBank(surfaces,group,wire,box,wall,pathHeight);
  medianTree(-174,22.3,.97);
  medianTree(-173.5,29.3,.91);
  medianHedge(-178,22.3);
  bench(-173,31.2,-1);
  medianBin(-174,3.8,1);
  for(const x of [-176,-185]){
    trees.push({x,y:kerbHeight,z:3.2,scale:.82});
    wall(x,3.2,.17,.17);
  }
  for(const [x,z,angle] of [[-122,-2,0],[-116,-8,Math.PI/2],[-128,-8,Math.PI/2]]){
    const side=angle!==0;
    wall(x,z,side?.1:12,side?12:.1);
    for(let j=-6;j<=6;j+=3){
      if(side && j===6)continue;
      box(x+(side?0:j),kerbHeight+.56,z+(side?j:0),.105,1.12,.105,0x755337);
    }
    for(const dy of [.13,1])box(x,kerbHeight+dy,z,side?.074:12,.082,side?12:.074,0xa37e56);
    const net=new T.Mesh(new T.PlaneGeometry(12,.87),wire);
    net.rotation.y=angle;
    net.position.set(x,kerbHeight+.565,z);
    group.add(net);
  }
  for(const [x,z,scale] of [[-118,-4,.79],[-126.2,-4.2,1.09],[-119,-11,1.16],[-125,-13,.86]]){
    trees.push({x,y:kerbHeight+.019,z,scale});
    wall(x,z,.22,.22);
  }
  // Paseo de Alto. Hueco del seto en 1-076-120 y camino hasta la esquina.
  function border(x,a,b,height,depth){
    const n=Math.ceil((b-a)/6),size=(b-a)/n/5.4;
    for(let i=0;i<n;i++)hedges.push({x,y:kerbHeight,z:a+(i+.5)*(b-a)/n,
      turn:true,spread:size,size,height,depth});
    wall(x,(a+b)/2,depth,b-a);
  }
  border(-140.66,82,137.35,1.77,1.62);
  border(-140.66,142.1,163,1.77,1.62);
  border(-119.91,82,106.5,.92,1.45);
  border(-119.91,112,125,.92,1.45);
  border(-118.32,129.3,147.45,.88,2.3);
  seats.push({x:-120.27,z:133.73,angle:-Math.PI/2});
  wall(-120.27,133.73,.55,2);
  bins.push({x:-120.08,z:130.24,sign:1});
  wall(-120.08,130.24,.4,.4);
  for(const [x,z] of gardenLights)wall(x,z,.17,.17);
  box(-143,1.05,110.28,.32,.72,.36,0x353738);
  box(-143,1.43,110.28,.36,.065,.37,0x212423);
  wall(-143,110.28,.32,.36);
  // Inventario municipal de 2026. El porte de cada grupo se ajusta a las
  // referencias de octubre de 2025. Tres especies comparten copa provisional.
  for(const [x,z] of [[-117.82,87.52],[-118.21,95.25],[-117.98,103.13],[-118.17,111.59],[-117.91,118.91]])
    streetTree('morus',x,z,5.75,5.2);
  for(const [x,z] of [[-126.65,94.49],[-128.11,100.78],[-126.33,106.74],[-133.88,132.02],[-129.76,139.42]])
    streetTree('albizia',x,z,4.25,5.12);
  for(const [x,z,h] of [[-139.35,90,4.9],[-136.85,100.06,5.3],[-139.67,110.3,6.9],[-137.06,120.31,6.5],
    [-139.51,129.92,5.97],[-139.44,150.06,6.4],[-137.01,160.23,5.2],[-139.38,170.07,5.2],
    [-126.88,170.55,4.1],[-126.86,176.56,4.4]])streetTree('pyrus',x,z,h,h*.49);
  // Tilos, liquidámbares y jaboneros.
  for(const [x,z] of [[-127.64,114.81],[-127.02,121.59],[-123.24,130.25],[-126.12,146.21],
    [-130.06,152.84],[-127.44,160.14]])streetTree('fraxinus',x,z,4.2,2.55);
  for(const [x,z] of [[-120.08,136.82],[-121.44,143.75]])streetTree('pyrus',x,z,4.95,2.91);
  for(const [x,z] of [[-117.85,150.9],[-117.45,157.53],[-117.78,164.3]])streetTree('morus',x,z,4.8,4.34);

  // Inventario municipal de 2026 y fotos 1-078 y 2-014 a 017. BOSQUE.md.
  border(-140.66,163,183.17,1.77,1.62);
  for(let i=-1;i<=1;i++)border(-137.72+1.54*i,189.84,194.07,1.14,1.59);
  for(let i=0;i<4;i++)border(-124.69+1.52*i,188.82,193.99,1.16,1.56);
  border(-117.96,168.61,181.09,1.14,1.7);
  for(const [x,z,height,width] of [[-137.1,180.15,7.63,3.8],[-126.68,183.07,5.62,2.77],
    [-124.2,191.12,3.82,2.03],[-120.35,191.37,3.79,1.94]])streetTree('pyrus',x,z,height,width);
  // Tronco sin copa de la esquina de 2-017.
  winterTree(group,-137.75,190.85,kerbHeight);
  seats.push({x:-132.98,z:185.15,angle:-Math.PI/2});
  wall(-132.98,185.15,.55,2);
  seats.push({x:-120.05,z:177.1,angle:-Math.PI/2});
  wall(-120.05,177.1,.55,2);
  bins.push({x:-119.65,z:180.63,sign:1});
  wall(-119.65,180.63,.43,.43);
  recycling(group,wall);

  // Parque de Jardines, inventario municipal y tomas de Alto 017 a 019.
  for(const [x,z,h] of [[-139.42,222.92,6.42],[-139.46,231.55,6.01],
    [-139.41,237.96,6.47],[-139.41,246.27,5.92]])streetTree('pyrus',x,z,h,h*.49);
  // Cercis de copa pequeña y extendida, tilos y jabonero con hojas aproximadas.
  for(const [x,z] of [[-127.28,222.4],[-127.18,227.88],[-127.44,232.04],[-127.02,237.79]])
    streetTree('albizia',x,z,4,3.98);
  for(const [x,z] of [[-131.43,244.34],[-128.28,249.26],[-119.12,248.58]])
    streetTree('fraxinus',x,z,4,2.52);
  for(const z of [229.04,236.54])streetTree('morus',30.55,z,5.82,5.03);
  border(-140.66,219.45,251.2,1.77,1.62);
  for(let i=0;i<3;i++){
    border(-139.56+1.62*i,213.19,218.74,1.16,1.63);
    border(-120.65+1.62*i,213.19,215.28,1.18,1.63);
  }
  border(-117.53,215.28,241.17,1.66,1.68);
  border(-126.43,219.72,240.07,.83,2.22);
  for(const [x,z] of [[-122.37,215.76],[-123.35,228.18]]){
    seats.push({x,z,angle:-Math.PI/2});
    wall(x,z,.55,2);
  }
  for(const [x,z] of [[-129.38,218.58],[-142.53,230.45]]){
    bins.push({x,z,sign:1});
    wall(x,z,.44,.44);
  }
  exerciseArea(group,wall,box,kerbHeight);
  // Reemplazar las filas provisionales sin invadir el paso del pasaje.
  for(const x of [-122.92,-102.92,-92.92,-82.92,-72.92,-62.92,-52.92,-32.92,-22.92,-12.92,-2.92,7.08]){
    const h=x===-82.92?5.68:x===-12.92?6.24:4.7+.51*Math.sin(x);
    streetTree('pyrus',x,197.16,h,h*.49);
    streetTree('pyrus',x,210.82,4.61+.41*Math.cos(x),2.29);
    if(x===-32.92||x===-12.92||x===-82.92){
      for(const dir of [-1,1])box(x+dir*.24,kerbHeight+.83,197.16,.061,1.66,.061,0xb68953);
      box(x,kerbHeight+1.52,197.16,.57,.091,.077,0x443832);
    }
  }
  // En i1-016 y 017 no hay árboles en el paso de la acera de ladrillo.
  // Los dos del lado de la obra siguen pendientes de inventario.
  for(const x of [14,22]){
    const z=196.55;
    trees.push({x,y:kerbHeight,z,scale:.74});
    wall(x,z,.2,.2);
  }
  for(const z of [110,120,130,140,151,161,171,181]){
    trees.push({x:54,y:kerbHeight,z,scale:.68});
    wall(54,z,.2,.2);
  }
  // Ayuntamiento de Madrid, Arbolado 2026, CC BY 4.0. Coordenadas rotadas
  // y alturas visuales de octubre de 2025. Ver DELIBES25.md y trees25.py.
  // https://datos.madrid.es/dataset/300761-0-arbolado-especies
  function streetTree(species,x,z,height,width){
    trees.push({species,x,y:kerbHeight,z,height,width});
    wall(x,z,.16,.16);
  }
  // Mediana entre Galerna y el paso de Ferrokey. Conservar las abscisas
  // municipales y ajustar solo el fondo al bordillo de la calzada del visor.
  for(const [a,b,h,d] of [[-35.85,-35.86,5,3.8],[-28.04,-28.03,5.9,3.8],
    [-20.78,-20.76,5.7,4.1],[-13.13,-13.13,5.9,4.6],[-5.85,-5.86,6.2,4.7],
    [1.87,1.87,5.8,3.8],[9.16,9.14,6.25,4.7],[15.86,15.86,5.2,3.9]]){
    streetTree('celtis',a,20.31,h,d);
    streetTree('celtis',b,33.4,4.5,3.4);
  }
  for(const x of [-31.88,-24.38,-16.87,-9.38,-1.87,5.63])
    streetTree('fraxinus',x,26.92,5.3,2.52);
  // Zelkova 9045333. Comparte por ahora la silueta abierta de los fresnos.
  streetTree('fraxinus',13.12,26.92,5,2.24);
  for(const [x,z] of [[15.86,20.31],[1.87,20.31],[-28.04,20.31],[13.12,26.92],[-1.87,26.92]]){
    for(const dir of [-1,1])box(x+dir*.27,kerbHeight+.78,z,.06,1.56,.06,0xb28750);
    box(x,kerbHeight+1.39,z,.61,.056,.076,0x423e32);
  }
  for(const [x,z] of medianLights25)wall(x,z,.17,.17);
  for(const x of [-29.52,.23,14.57])bench(x,21.58,1);
  for(const x of [-14.75,14.57])bench(x,32.14,-1);
  medianBin(-2.87,26.92,1);
  medianHedge(-5.84,20.31);
  for(const x of [-14.45,-11.18]){
    hedges.push({x,y:kerbHeight,z:20.31,spread:.59,size:.48});
    wall(x,20.31,3.15,.59);
  }
  tufts25(group,kerbHeight+.01);
  medianHedge(2.42,33.4);
  medianHedge(-27.9,33.4);
  for(const [x,h,d] of [[-32.13,4.2,2.9],[-24.63,4,2.5],[-17.13,4.2,2.7],[-9.63,3.7,2.2]])
    streetTree('ligustrum',x,1.01,h,d);
  // Tramo del gimnasio que encuadra la vista del pasaje. Alcorques del
  // inventario municipal. Falta un ejemplar entre -107 y -92.
  for(const x of [-107.13,-92.13,-84.63,-77.13,-69.63,-62.13,-54.63]){
    const young=x===-84.63;
    streetTree('ligustrum',x,x>-65?1.01:1,young?3:3.5,young?1.67:2.16);
  }
  streetTree('ligustrum',-2.13,1.02,3.8,2.3);
  streetTree('pyrus',5.37,1.02,4.8,3.1);
  streetTree('pyrus',12.87,1.02,7.2,3.8);
  for(const [x,z] of lampRow25)wall(x,z,.2,.2);
  bench(9.32,1.02,1);
  medianBin(15.85,.49,-1);
  // Igualdad 004 y 005. La papelera está suspendida del poste de luz.
  for(const [dy,w,h,d,c] of [[.85,.32,.66,.32,0x353738],[1.22,.34,.08,.37,0x434644],
                             [1.32,.30,.12,.17,0x202325],[1.41,.36,.06,.36,0x555753]]){
    box(30.78,kerbHeight+dy,-15.13,w,h,d,c);
  }
  wall(30.78,-15.13,.34,.36);
  // Trasladar la pareja al centro del rebaje del visor (33,61 / -9,53).
  for(const z of [-8.62,-10.44]){
    box(33.18,kerbHeight+.39,z,.09,.78,.09,0x28282a);
    box(33.18,kerbHeight+.64,z,.093,.13,.093,0xccccbf);
    wall(33.18,z,.09,.09);
  }
  const sign=texture(192,192,(ctx,rect)=>{
    rect('#efefeb',0,0,192,192);
    rect('#125092',4,4,184,184);
    ctx.beginPath();
    ctx.moveTo(96,15);ctx.lineTo(181,162);ctx.lineTo(11,162);ctx.closePath();
    ctx.fillStyle='#f4f4ec';ctx.fill();
    for(let i=0;i<6;i++)rect('#191c20',23+i*24,145,13,16);
    ctx.strokeStyle=ctx.fillStyle='#1b1e22';
    ctx.beginPath();ctx.arc(103,64,10,0,Math.PI*2);ctx.fill();
    ctx.lineWidth=11;ctx.lineJoin='round';
    for(const [[a,b],[c,d],[e,f]] of [[[67,102],[98,81],[110,105]],
      [[100,79],[89,111],[64,137]],[[90,110],[106,116],[117,141]]]){
      ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineTo(e,f);ctx.stroke();
    }
  });
  // Igualdad y los dos pasos del parque. La placa queda al lado de
  // la rampa y comparte su dibujo con las demás.
  const crossings25=[[33.06,-13.84,Math.PI],[-142.89,189.19,0],
    [-129.68,197.49,Math.PI/2],[-135.06,208.65,-Math.PI/2],
    [22.56,208.52,Math.PI/2]];
  const panels=new T.InstancedMesh(new T.PlaneGeometry(.66,.66),sign,crossings25.length);
  for(const [i,[x,z,turn]] of crossings25.entries()){
    const dx=Math.round(Math.sin(turn)),dz=Math.round(Math.cos(turn));
    panels.setMatrixAt(i,new T.Matrix4().makeRotationY(turn)
      .setPosition(x+dx*.09,kerbHeight+2.42,z+dz*.09));
    box(x+dx*.06,kerbHeight+2.42,z+dz*.06,dx?.05:.663,.663,dx?.663:.05,0x969da0);
    box(x,kerbHeight+1.31,z,.063,2.62,.064,0x777e81);
    wall(x,z,.08,.08);
  }
  panels.userData.lod={kind:'street'};
  group.add(panels);
  wall(25.7,-31.6,2.78,4.8);
  wall(25.7,-43.22,2.78,4.84);
  wall(27.05,-37.4,.12,6.8);
  wall(26.75,-28.7,.24,1.32);
  wall(-2,-27.9,57.4,.88);
  for(const [z,h,d] of [[-19.29,5.4,5.3],[-26.79,5.6,5.6],[-41.79,6.6,6],[-49.29,6,5.9]])
    streetTree('morus',z<-30?30.6:30.59,z,h,d);
  // Parterres corridos. No superponer los recercados de alcorques individuales.
  const beds=[[-31.1,-17.18],[-16.1,-2.61],[-.64,12.4],[13.8,17.56]];
  for(const [a,b] of beds){
    box((a+b)/2,kerbHeight+.006,20.31,b-a,.014,1.03,0x72583e);
    for(const dir of [-1,1])box((a+b)/2,kerbHeight+.009,20.31+dir*.55,b-a,.018,.07,0xa69b8a);
  }
  treeBeds(group,trees.filter(({x,z})=>{
    if(x<-115 && x>-142 && z>80 && z<195)return false;
    return z!==20.31 || !beds.some(([a,b])=>x>a && x<b);
  }),box);
  plant(group,trees,hedges);
  wall(-81.55,-1.23,57.9,.85);
  bench(-65.88,1.01,1);
  bench(-81.8,2,1);
  bench(-21.15,1.01,1);
  const stop={x:-111.65,z:3.05,sign:-1};
  wall(stop.x,stop.z-.62,3.88,.1);
  wall(stop.x-1.9,stop.z,.18,1.32);
  wall(stop.x+1.92,stop.z-.08,.09,.98);
  wall(stop.x-2.55,stop.z+.62,.1,.1);
  wall(stop.x+.33,stop.z-.18,1.98,.52);
  for(const y of [.91,1.65]){
    box(stop.x,y,stop.z-.6,3.79,.047,.03,0x235797);
    box(stop.x+1.92,y,stop.z-.08,.03,.047,.96,0x235797);
  }
  const board=new T.Mesh(new T.PlaneGeometry(3.88,.29),texture(1024,80,(ctx,rect)=>{
    rect('#224b76',0,0,1024,80);
    ctx.fillStyle='white';ctx.font='bold 46px system-ui';
    ctx.fillText('BUS    Miguel Delibes',30,56);
    rect('#efbb38',902,0,122,80);
    ctx.fillStyle='#192e43';ctx.fillText('N6',930,56);
  }));
  board.position.set(stop.x,2.7,stop.z+.8);
  group.add(board);
  const poster=texture(384,576,(ctx,rect)=>{
    rect('#164d51',0,0,384,576);
    ctx.fillStyle='#ffbf5b';
    ctx.beginPath();ctx.arc(193,308,135,0,Math.PI*2);ctx.fill();
    for(let i=0;i<8;i++){
      const top=292+(i*71)%130;
      rect(i%2?'#813e30':'#b96145',i*51,top,51,576-top);
      for(let j=0;j<3;j++)rect('#f6dcb1',i*51+10,top+14+j*26,30,9);
    }
    ctx.fillStyle='#fff3d4';ctx.font='bold 54px system-ui';ctx.fillText('EL CAÑAVERAL',18,74,346);
    ctx.font='30px system-ui';ctx.fillText('Paseos de barrio',20,121);
    rect('#153a40',0,485,384,91);
    ctx.fillStyle='#fff3d4';ctx.fillText('Miguel Delibes',20,541);
  });
  for(const sign of [-1,1]){
    const ad=new T.Mesh(new T.PlaneGeometry(1.15,1.73),poster);
    ad.position.set(stop.x-1.9+sign*.087,kerbHeight+1.28,stop.z+.05);
    ad.rotation.y=sign*Math.PI/2;
    group.add(ad);
  }
  // Keep the boarding edge and its tactile band free of parked cars.
  box(stop.x,kerbHeight+.005,4.12,6.6,.01,.34,0xd4ad56);
  for(let i=0;i<11;i++)box(-108.72+i*.052,kerbHeight+.005,2.1,.024,.01,3.72,0x616365);

  // Stationary cars, with no identifying plates.
  const files=carFiles(hatch);
  function park({x,z,type,color,angle}){
    const {L,W}=files[type][0].info;
    // Los cruces de Delibes no condicionan las plazas de Imperio.
    if(z>190){
      const margin=DROP.half+DROP.flare+L/2+.1;
      if(Math.abs(x+132.35)<margin||Math.abs(x-20.07)<margin)return;
    }else if(!clear(x,L/2+.1))return;
    if(z===7.2 && type!=='van' && x+L/2>-1.85 && x-L/2<13.43)return;
    if(cars.some(c=>Math.abs(c.z-z)<2.1 && Math.abs(c.x-x)<(L+c.length)/2+.52))return;
    cars.push({x,z,type,length:L,angle,color:type==='van'?0xf1f0eb:color});
    wall(x,z,L+.07,2*W+.04);
  }
  const colors=[0x398ac0,0x3e454c,0xa73732,0xd5d4cb,0x667783];
  for(const car of imperioCars(files))park(car);
  for(const z of [7.2,46.8]) {
    const end=z>27?[-122,-104.8]:[-120,-104.4];
    const east=z>27?[70,77,86,101,108,143,150,166,182,229,237,250,258,300,308,325,334]:
      [145,152,159,175,182,230,239,247,264,298,315,323,337,-185,-176];
    for(const [i,x] of [...end,-99,-88,-81,-73,-66,-59,-27,-20,-12,z<27?4:9,15,...east].entries()) {
      const color=colors[(i+(z<27?3:0))%colors.length];
      const row=z>27&&x<-51?47.63:z+(x>290?1.5:x>220?.6:0);
      park({x,z:row,type:parkedType(x,row,i),color});
    }
  }
  function batch(items,geometry) {
    const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),items.length);
    items.forEach(([x,y,z,w,h,d,color],i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
      mesh.setColorAt(i,new T.Color(color));
    });
    mesh.userData.lod={kind:'street'};
    group.add(mesh);
  }
  const finish=new T.MeshStandardMaterial({vertexColors:true,roughness:.72});
  const glass=new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.23,depthWrite:false});
  function place(pack,level,items,material){
    if(!items.length)return;
    const g=new T.BufferGeometry();
    const points=new Int16Array(decodeBase64(pack.position).buffer);
    g.setAttribute('position',new T.BufferAttribute(Float32Array.from(points,n=>n/10000),3));
    g.setAttribute('normal',new T.BufferAttribute(new Int8Array(decodeBase64(pack.normal).buffer),3,true));
    g.setAttribute('color',new T.BufferAttribute(decodeBase64(pack.color),3,true));
    g.setIndex(new T.BufferAttribute(new Uint16Array(decodeBase64(pack.index).buffer),1));
    const mesh=new T.InstancedMesh(g,material,items.length);
    items.forEach(({x,z,sign,angle},i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeRotationY(angle??(sign>0?0:Math.PI)).setPosition(x,kerbHeight,z));
    });
    mesh.userData.lod={kind:'furniture',level,persistent:items[0]===stop};
    group.add(mesh);
  }
  const placements=[seats,bins,posts,[stop],[stop]];
  furniture.forEach((packs,i)=>packs.forEach((pack,level)=>place(pack,level,placements[i],i===4?glass:finish)));
  const edging=gradeBoxes(surfaces);
  // Tapas de Delibes e Igualdad. Alinear los perfiles con cada acera.
  function cover(x,z,w,d,finish,rib){
    edging.add(x,kerbHeight+.004,z,w,.006,d,0x51483e);
    edging.add(x,kerbHeight+.008,z,w-.058,.004,d-.058,finish);
    // El relieve fino queda en el mismo lote que los bordes adaptados a la rasante.
    for(const dir of [-1,1]){
      const n=Math.floor(((dir>0?w:d)-.1)/.065);
      for(let j=0;j<n;j++){
        const at=(j-(n-1)/2)*.065;
        if(dir>0)edging.add(x+at,kerbHeight+.011,z,.012,.005,d-.1,rib);
        else edging.add(x,kerbHeight+.012,z+at,w-.1,.005,.012,rib);
      }
    }
  }
  cover(23.95,208.52,.62,.44,0x574438,0x6a5a50);
  cover(-140.99,195.04,1.14,.62,0x574438,0x6a5a50);
  cover(24.36,4.06,.62,.62,0x786355,0x957e72);
  cover(29.34,-1.31,1.08,.61,0x593e34,0x725244);
  cover(28.27,-2.08,.84,.83,0x514842,0x65594f);
  cover(26.73,2.79,.27,.25,0x453e39,0x57524e);
  cover(27.01,2.41,.27,.25,0x453e39,0x57524e);

  batch(solids.filter(part=>{
    const [,y,,w,h,d]=part;
    if(y+h/2>2.8 || Math.max(w,d)<2)return true;
    edging.add(...part);
    return false;
  }),new T.BoxGeometry());
  edging.finish();
  // White compact in photos 010, 011 and 018, clear of the pedestrian gate.
  cars.push({type:'hatch',x:-37.72,z:122.8,y:kerbHeight+.03,angle:0,color:0xe9e9e3});
  wall(-37.72,122.8,1.85,4.14);
  parked(group,cars,files);
  return group;
}

// Barras y escalera de Imperio 002 a 004. Posiciones en trees25.py.
function exerciseArea(group,wall,box,y){
  const orange=0xd85921,steel=0x5d6062;
  for(const z of [219.84,220.54]){
    for(const x of [-119.96,-122.13]){
      box(x,y+1.08,z,.102,2.16,.102,orange);
      box(x,y+2.17,z,.106,.034,.106,steel);
    }
    box(-121.045,y+2.064,z,2.16,.047,.047,steel);
  }
  wall(-121.045,220.19,2.28,.82);
  const parts=[];
  for(const dx of [-.47,.47]){
    const p=(a,b)=>new T.Vector3(dx,a,b);
    const path=new T.CurvePath();
    path.add(new T.LineCurve3(p(0,-1.2),p(2.23,-1.2)));
    path.add(new T.QuadraticBezierCurve3(p(2.23,-1.2),p(2.62,-1.2),p(2.62,-.81)));
    path.add(new T.LineCurve3(p(2.62,-.81),p(2.62,.81)));
    path.add(new T.QuadraticBezierCurve3(p(2.62,.81),p(2.62,1.2),p(2.23,1.2)));
    path.add(new T.LineCurve3(p(2.23,1.2),p(0,1.2)));
    parts.push(new T.TubeGeometry(path,34,.047,8,false));
  }
  const ladder=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({color:orange}));
  ladder.position.set(-121.88,y,224.17);
  group.add(ladder);
  for(let i=-3;i<=3;i++)box(-121.88,y+2.61,224.17+.28*i,.94,.045,.045,steel);
  for(let i=1;i<=6;i++)box(-121.88,y+.32*i,225.37,.94,.045,.045,steel);
  wall(-121.88,224.17,1.05,2.52);
  box(-125.12,y+1.13,218.53,.1,2.26,.1,0xc17a40);
  box(-125.12,y+1.89,218.53,.075,.65,.59,0xd7a36c);
  wall(-125.12,218.53,.1,.1);
}

// A shallow stone lip, with a single shared soil tile shaded under the trunk.
// Concrete parking apron with expansion joints and drains along the asphalt seam.
function passage(group,kerbHeight,pathHeight){
  const paving=texture(512,512,(_,rect)=>{
    rect('#90887d',0,0,512,512);
    const colors=['#c6bdb0','#bdb7aa','#c3bcaf','#b9b3a9','#c8c0b6'];
    for(let i=0;i<32;i++)for(let j=-1;j<16;j++){
      const shade=(i*17+j*j*7+i*j+19)%colors.length;
      rect(colors[shade],j*32+i%2*16,i*16,31,15);
    }
  });
  paving.map.wrapT=T.RepeatWrapping;
  paving.map.repeat.set(6,8);
  const top=new T.PlaneGeometry(19.8,25.6).rotateX(-Math.PI/2)
    .translate(-41,kerbHeight+.018,-14.5);
  const path=new T.Mesh(top,paving);
  path.receiveShadow=true;
  group.add(path);
  group.updateWorldMatrix(true,false);
  pathHeight.add(top.toNonIndexed().applyMatrix4(group.matrixWorld).attributes.position.array);
  const drains=[];
  for(const x of [-45,-37]){
    drains.push(new T.PlaneGeometry(.145,25.6).rotateX(-Math.PI/2)
      .translate(x,kerbHeight+.021,-14.5));
  }
  group.add(new T.Mesh(mergeGeometries(drains),new T.MeshLambertMaterial({color:0x716b64})));
}

function parkingStrip(group,box,kerbHeight,pathHeight){
  const c=document.createElement('canvas');
  c.width=512;c.height=256;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#ada69a';ctx.fillRect(0,0,512,256);
  let seed=30;
  for(let i=0;i<32000;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    ctx.fillStyle=seed&1?'#392c2312':'#fff8eb1a';
    ctx.fillRect(seed>>>23,(seed>>>8)&255,2,2);
  }
  const grain=document.createElement('canvas');
  grain.width=c.width;grain.height=c.height;
  grain.getContext('2d').drawImage(c,0,0);
  ctx.fillStyle='#756f64';ctx.fillRect(0,0,2,256);
  ctx.fillRect(0,246,512,3);
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=T.RepeatWrapping;map.repeat.x=14;map.anisotropy=4;
  const strips=[new T.PlaneGeometry(75,2.83).rotateX(-Math.PI/2).translate(-88.5,.009,47.655)];
  // Hormigón de aparcamiento. No tapar los dos pasos ni cruzar el
  // adoquín del pasaje. Subdividir para seguir la rasante de la calle.
  for(const north of [true,false]){
    for(const [a,b] of [[-129.32,-49.34],[-33.46,17.1]]){
      const g=new T.PlaneGeometry(b-a,2.14,Math.ceil((b-a)/1.5)).rotateX(-Math.PI/2);
      const {position,uv}=g.attributes;
      for(let i=0;i<position.count;i++){
        const x=position.getX(i)+(a+b)/2;
        const z=imperioKerb(x,north)+(north?1.09:-1.09)+position.getZ(i);
        position.setXYZ(i,x,.009,z);
        uv.setX(i,(x-a)/75);
        if(!north)uv.setY(i,1-uv.getY(i));
      }
      strips.push(g);
    }
  }
  const apron=new T.Mesh(mergeGeometries(strips),new T.MeshLambertMaterial({map}));
  apron.receiveShadow=true;
  group.add(apron);
  const gravel=new T.CanvasTexture(grain);
  gravel.colorSpace=T.SRGBColorSpace;
  gravel.wrapS=T.RepeatWrapping;
  gravel.wrapT=T.RepeatWrapping;
  gravel.repeat.set(5,3);
  const garden=new T.Mesh(mergeGeometries([
    new T.PlaneGeometry(12,12).rotateX(-Math.PI/2).translate(-122,0,-8),
    new T.PlaneGeometry(21,11.8).rotateX(-Math.PI/2).translate(-123.5,0,63.5),
    new T.PlaneGeometry(6.25,8.5).rotateX(-Math.PI/2).translate(-137.125,0,63.5),
    new T.PlaneGeometry(2.8,1.86).rotateX(-Math.PI/2).translate(-132.25,0,56.67)
  ]),new T.MeshLambertMaterial({map:gravel,color:0xffe6c6}));
  garden.position.y=kerbHeight+.019;
  garden.receiveShadow=true;
  group.add(garden);
  garden.updateWorldMatrix(true,false);
  pathHeight.add(garden.geometry.toNonIndexed().applyMatrix4(garden.matrixWorld).attributes.position.array);
  // Staggered paving between the kerb and the shops, below the tree beds.
  const tiles=document.createElement('canvas');
  tiles.width=tiles.height=512;
  const paving=tiles.getContext('2d');
  paving.fillStyle='#827f79';
  paving.fillRect(0,0,512,512);
  for(let row=0;row<12;row++)for(let col=-1;col<8;col++){
    paving.fillStyle=['#bfbab2','#c6c2ba','#bab8b5','#bcbab5'][(row*7+col*col+col*row)%4];
    paving.fillRect(col*64+(row%2)*32,row*512/12,63,512/12-1);
  }
  paving.globalAlpha=.22;
  paving.drawImage(c,0,0,512,512);
  const pavingMap=new T.CanvasTexture(tiles);
  pavingMap.colorSpace=T.SRGBColorSpace;
  pavingMap.wrapS=pavingMap.wrapT=T.RepeatWrapping;pavingMap.anisotropy=4;
  const tile=(width,depth,x,z)=>{
    const g=new T.PlaneGeometry(width,depth).rotateX(-Math.PI/2).translate(x,kerbHeight+.003,z);
    const {position,uv}=g.attributes;
    for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/4.55,-position.getZ(i)/4.55);
    return g;
  };
  // Keep the crossing flare clear. The build-out breaks the parking strip.
  const island=tile(6.6,3.04,-112.2,47.835);
  group.updateWorldMatrix(true,false);
  const top=island.toNonIndexed().applyMatrix4(group.matrixWorld);
  pathHeight.add(top.attributes.position.array);
  // Clear the underlying path and grass polygons at the edge of the park.
  const walk=tile(5.5,26,-113.25,-15).translate(0,.018,0);
  pathHeight.add(walk.toNonIndexed().applyMatrix4(group.matrixWorld).attributes.position.array);
  const bankWalk=tile(37,4.52,-176.5,1.26).translate(0,.018,0);
  pathHeight.add(bankWalk.toNonIndexed().applyMatrix4(group.matrixWorld).attributes.position.array);
  const path=new T.Mesh(mergeGeometries([
    tile(76,4.55,-89.5,51.63),island,walk,bankWalk,
    tile(58,3.8,165.85,52.85),tile(58,4,165.85,.9),
    tile(58,3.5,243.33,53.05),tile(58,4.45,243,1.14),
    tile(58,2.4,322.74,53.65),tile(58,5.3,322.74,1.62)
  ]),
    new T.MeshLambertMaterial({map:pavingMap}));
  path.receiveShadow=true;
  group.add(path);
  const edge=new T.Mesh(new T.BoxGeometry(6.75,kerbHeight,3.02),
    new T.MeshLambertMaterial({color:0xbcb4a7}));
  edge.position.set(-112.2,kerbHeight/2,47.75);
  group.add(edge);
  for(const x of [-58,-86.5,-106]){
    box(x,.008,46,.78,.015,.4,0x1c1c1d);
    for(let i=-5;i<=5;i++)box(x+i*.067,.018,46,.029,.01,.4,0x676360);
  }
}

function laneArrows(group){
  const arrow=roadSymbols.find(k=>k.id==='arrow');
  const [length,width]=arrow.size;
  const image=document.createElement('canvas');
  image.width=128;image.height=512;
  const ctx=image.getContext('2d');
  arrow.draw(ctx,image.width,image.height);
  ctx.globalCompositeOperation='destination-out';
  ctx.fillStyle='#0007';
  let seed=119;
  for(let i=0;i<4600;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    ctx.fillRect(seed>>>25,(seed>>>8)&511,2,3);
  }
  const map=new T.CanvasTexture(image);
  map.anisotropy=4;
  const g=new T.PlaneGeometry(width,length).rotateX(-Math.PI/2).rotateY(-Math.PI/2);
  const rows=[[-119,36.1,1],[78,36.1,1],[173,17.4,-1],[236,37,1],[328,37.6,1]];
  const arrows=new T.InstancedMesh(g,new T.MeshStandardMaterial({
    map,color:0xd0cdc6,transparent:true,opacity:.8,depthWrite:false,roughness:arrow.rough
  }),rows.length*3);
  rows.forEach(([x,z,sign],i)=>{
    for(let j=0;j<3;j++){
      arrows.setMatrixAt(3*i+j,new T.Matrix4().makeRotationY(sign>0?0:Math.PI)
        .setPosition(x,.011,z+sign*4*j));
    }
  });
  arrows.receiveShadow=true;
  group.add(arrows);
}

function treeBeds(group,trees,box){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#816246';
  ctx.fillRect(0,0,256,256);
  let seed=318;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<7200;i++){
    ctx.fillStyle=i%2?'#30190546':'#d7c6a337';
    ctx.fillRect(random()*256,random()*256,1+random()*5,1+random()*3);
  }
  const shade=ctx.createRadialGradient(128,128,19,128,128,113);
  shade.addColorStop(0,'#1a120aca');
  shade.addColorStop(1,'#291d1000');
  ctx.fillStyle=shade;
  ctx.fillRect(0,0,256,256);
  ctx.strokeStyle='#281e14aa';
  ctx.lineWidth=7;
  ctx.strokeRect(0,0,256,256);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const soil=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),
    new T.MeshLambertMaterial({map}),trees.length);
  trees.forEach(({x,y,z},i)=>{
    soil.setMatrixAt(i,new T.Matrix4().makeRotationY(i*Math.PI/2).setPosition(x,y+.006,z));
    for(const sign of [-1,1]){
      box(x,y+.009,z+sign*.54,1.16,.018,.08,0xa69b8a);
      box(x+sign*.54,y+.009,z,.08,.018,1,0x988e81);
    }
  });
  soil.receiveShadow=true;
  soil.userData.lod={kind:'contact'};
  group.add(soil);
}

// Share Volta's two body packs across three distances. The intermediate
// version keeps the detailed paintwork with the lightweight trim and wheels.
function parked(group,cars,files) {
  function decode(file) {
    const fixed=[];
    const glazing=file.parts.some(q=>q.tag==='root|clear')?'root|clear':'root|glass';
    let body,glass;
    for(const p of file.parts) {
      const g=unpack({THREE:T},file,p);
      g.deleteAttribute('aGap');
      const joint=p.tag.split('|')[0];
      if(joint==='front'||joint==='back')
        g.translate(0,file.info.r,file.info.axles[joint==='front'?0:1]);
      if(p.tag==='root|car')body=g;
      else if(p.tag===glazing)glass=g;
      else fixed.push(g);
    }
    return {body,glass,trim:mergeGeometries(fixed)};
  }
  const paint=new T.MeshPhongMaterial({vertexColors:true,shininess:65,specular:0x626262});
  paint.onBeforeCompile=lacquer;
  const trim=new T.MeshPhongMaterial({vertexColors:true,shininess:26,specular:0x333333});
  const glass=new T.MeshPhongMaterial({color:0x344656,shininess:85,specular:0x506775});
  glass.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 v=normalize(vViewPosition);
      vec3 r=inverseTransformDirection(reflect(-v,normal),viewMatrix);
      outgoingLight+=mix(vec3(.015,.021,.027),vec3(.085,.15,.23),smoothstep(.06,.68,r.y));
      #include <opaque_fragment>
    `);
  };
  const windows=glass.clone();
  windows.onBeforeCompile=glass.onBeforeCompile;
  windows.transparent=true;
  windows.opacity=.66;
  windows.depthWrite=false;
  const materials=[paint,trim,glass];
  for(const [name,packs] of Object.entries(files)){
    const row=cars.filter(car=>car.type===name);
    if(!row.length)continue;
    const [full,far]=packs.map(decode);
    for(let level=0;level<3;level++){
      const shell=level===2?far:full;
      const fittings=level===0?full:far;
      const parts=[shell.body,fittings.trim,fittings.glass];
      parts.forEach((g,slot)=>{
        const mesh=new T.InstancedMesh(g,level===0 && slot===2?windows:materials[slot],row.length);
        mesh.userData.lod={kind:'car',level,model:name};
        row.forEach(({x,z,color,y=.033,angle},i)=>{
          const m=new T.Matrix4().makeRotationY(angle??(z<27?Math.PI/2:-Math.PI/2));
          mesh.setMatrixAt(i,m.setPosition(x,y,z));
          if(!slot)mesh.setColorAt(i,new T.Color(color));
        });
        group.add(mesh);
      });
    }
  }
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(32,32,12,32,32,32);
  gradient.addColorStop(0,'#000b');
  gradient.addColorStop(1,'#0000');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  const contact=new T.InstancedMesh(new T.PlaneGeometry(5.8,2.8).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}),cars.length);
  contact.userData.lod={kind:'contact'};
  cars.forEach(({x,z,y=.033,angle,length=4.15},i)=>contact.setMatrixAt(i,new T.Matrix4()
    .makeRotationY(angle===undefined?0:angle-Math.PI/2).scale(new T.Vector3(length/4.15,1,1)).setPosition(x,y+.007,z)));
  group.add(contact);
}
