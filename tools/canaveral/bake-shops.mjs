// node tools/canaveral/bake-shops.mjs
// Sombras estáticas de los interiores. Se ejecuta al cambiar el mobiliario,
// nunca al arrancar el visor. No requiere GPU ni imágenes de terceros.
import {Worker,isMainThread,workerData,parentPort} from 'node:worker_threads';
import {availableParallelism} from 'node:os';
import {writeFileSync} from 'node:fs';
import * as T from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import sharp from 'sharp';
import {avenueShops,barRoom,gymRoom,marketRoom,roomIds,shopDepth} from './shop-layout.js';
import {shops} from './shops.js';

const width=512,height=416;
const rooms=[
  ...shops.map(({kind,label,w,door})=>({kind,w,door,
    name:kind==='vet'?'Veterinario':kind==='lottery'?'Loterías':label})),
  ...avenueShops.map(([l,r,d,name])=>({name,w:r-l,door:d-l})),
  gymRoom,barRoom,marketRoom
];

// Recoger solo las mallas opacas del nivel más próximo. Los cristales y
// las sombras de apoyo del visor no deben oscurecer dos veces la escena.
function geometry(scene){
  scene.updateMatrixWorld(true);
  const positions=[],indices=[],lamps=[];
  const m=new T.Matrix4(),v=new T.Vector3();
  function collect(o){
    if(o.isLOD)return collect(o.levels[0].object);
    if(o.isMesh&&!o.material.transparent){
      const {attributes:{position},index}=o.geometry;
      for(let j=0;j<(o.isInstancedMesh?o.count:1);j++){
        if(o.isInstancedMesh){
          o.getMatrixAt(j,m);
          m.premultiply(o.matrixWorld);
        }else m.copy(o.matrixWorld);
        const [x,y,z]=m.elements.slice(12,15);
        if(Math.abs(y-2.082)<.001)lamps.push([x,z]);
        const offset=positions.length/3;
        for(let i=0;i<position.count;i++){
          v.fromBufferAttribute(position,i).applyMatrix4(m);
          positions.push(v.x,v.y,v.z);
        }
        for(let i=0;i<(index?.count??position.count);i++)indices.push(offset+(index?index.getX(i):i));
      }
    }
    for(const child of o.children)collect(child);
  }
  collect(scene);
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setIndex(indices);
  return {tree:new MeshBVH(g),lamps};
}

function bake(shop,scene){
  const {tree,lamps}=geometry(scene);
  const {x,w,kind}=shop,depth=shopDepth(shop);
  const ray=new T.Ray(),p=ray.origin,d=ray.direction;
  const values=Buffer.alloc(width*height);
  const clamp=T.MathUtils.clamp;
  const samples=16;
  const directions=Array.from({length:samples},(_,i)=>{
    const r=Math.sqrt((i+.5)/samples);
    return [r*Math.cos(i*2.399963),r*Math.sin(i*2.399963),Math.sqrt(1-r*r)];
  });
  function irradiance(face){
    // Semiesfera con distribución cosenoidal y caída con la distancia.
    let ambient=0;
    for(const [a,b,c] of directions){
      if(face===0)d.set(a,c,b);
      else if(face===1)d.set(a,b,c);
      else d.set(face===2?c:-c,b,a);
      const hit=tree.raycastFirst(ray,T.DoubleSide,.003,1.67);
      ambient+=hit?hit.distance/(hit.distance+.42):1;
    }
    ambient/=samples;
    const spacing=kind==='hardware'?2:1.5;
    let lx=x+spacing*(.5+clamp(Math.floor((p.x-x)/spacing),0,Math.floor(w/spacing-.5)));
    let ly=2.93,lz=-1-2*clamp(Math.floor(-p.z/2),0,Math.floor((depth-1)/2));
    let nearest=1.38;
    for(const [u,v] of lamps){
      const sq=(p.x-u)**2+(p.z-v)**2;
      if(sq<nearest){nearest=sq;lx=u;ly=2.042;lz=v;}
    }
    let sum=0;
    for(const [a,b] of directions){
      const radius=ly<2.1?.18:.38;
      d.set(lx+a*radius,ly,lz+b*radius).sub(p);
      const distance=d.length();
      d.multiplyScalar(1/distance);
      if(!tree.raycastFirst(ray,T.DoubleSide,.003,distance))sum++;
    }
    const direct=sum/samples;
    // La luz ambiente también llega a las zonas tapadas por la encimera.
    return Math.round(255*clamp(.06+ambient*(.5+direct*.47),.09,1));
  }
  for(let j=0;j<height;j++)for(let i=0;i<width;i++){
    const u=(i+.5)/width;
    const face=j<256?0:j<336?1:i<256?2:3;
    if(face===0)p.set(x+w*u,.008,-depth*(j+.5)/256);
    else if(face===1)p.set(x+w*u,3.15*(j-255.5)/80,-depth+.106);
    else p.set(face===2?x+.125:x+w-.125,3.15*(j-335.5)/80,-depth*((i%256)+.5)/256);
    values[j*width+i]=irradiance(face);
  }
  return values;
}

if(isMainThread){
  if(rooms.length!==roomIds.length||!roomIds.every(id=>rooms.filter(s=>s.name===id).length===1))
    throw Error('Revisar el catálogo y las casillas de luz');
  const atlas=Buffer.alloc(width*height*16,255);
  const count=Math.min(6,availableParallelism());
  await Promise.all(Array.from({length:count},(_,i)=>new Promise((resolve,reject)=>{
    const worker=new Worker(new URL(import.meta.url),{workerData:roomIds.filter((_,k)=>k%count===i)});
    worker.on('error',reject);
    worker.on('exit',code=>code===0?resolve():reject(Error('Cálculo incompleto')));
    worker.on('message',({name,data})=>{
      const k=roomIds.indexOf(name);
      const offset=Math.floor(k/4)*height*4*width+k%4*width;
      const buf=Buffer.from(data);
      for(let y=0;y<height;y++)buf.copy(atlas,offset+y*4*width,y*width,(y+1)*width);
      console.log(name);
    });
  })));
  const bytes=await sharp(atlas,{raw:{width:width*4,height:height*4,channels:1}})
    .blur(.86).webp({quality:86,effort:5}).toBuffer();
  writeFileSync(new URL('data/runtime/room-light.webp',import.meta.url),bytes);
  console.log('Atlas de luz',bytes.length,'bytes');
}else{
  globalThis.self=globalThis;
  const {furnish}=await import('./shop-visit.js');
  for(const name of workerData){
    const shop=rooms.find(s=>s.name===name);
    shop.x=-shop.door;
    const data=bake(shop,furnish(shop).scene);
    parentPort.postMessage({name,data},[data.buffer]);
  }
}
