import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {control25} from './control25.js';

const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setSize(840,690);
document.body.appendChild(renderer.domElement);
const scene=new T.Scene(),eye=new T.PerspectiveCamera(68,840/690,.1,240);
scene.background=new T.Color(0xc9dbe7);
const sun=new T.DirectionalLight(0xfff6df,2.4);
sun.position.set(-5,12,10);
scene.add(sun,new T.HemisphereLight(0xffffff,0xabb9c5,1.9));
const gl=renderer.getContext(),pixel=new Uint8Array(4);
const gpu=gl.getExtension('WEBGL_debug_renderer_info');
const loader=new GLTFLoader();
const variants={};
const timings={};
const samples={};

function instanced(){
  const parts=control25();
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  const m=new T.Matrix4(),color=new T.Color();
  parts.forEach(([x,y,z,w,h,d,c],i)=>{
    mesh.setMatrixAt(i,m.makeScale(w,h,d).setPosition(x,y,z));
    mesh.setColorAt(i,color.setHex(c));
  });
  return mesh;
}

function buffers(model){
  const memory=new Set();
  model.traverse(o=>{
    if(!o.isMesh)return;
    for(const attr of [o.instanceMatrix,o.instanceColor,o.geometry.index,...Object.values(o.geometry.attributes)]){
      if(attr)memory.add(attr.array.buffer);
    }
  });
  return [...memory].reduce((n,b)=>n+b.byteLength,0);
}

export async function setup(){
  const stats={renderer:gpu?gl.getParameter(gpu.UNMASKED_RENDERER_WEBGL):'sin identificar',variants:{}};
  for(const name of ['lote','cajas','bisel']){
    const bytes=name==='lote'?null:await (await fetch('/work/delibes25/blender/'+name+'.glb')).arrayBuffer();
    const start=performance.now();
    const model=name==='lote'?instanced():(await loader.parseAsync(bytes,'')).scene;
    const prepare=performance.now()-start;
    // Misma iluminación Lambert en todas las variantes, sin shaders de vivienda.
    if(bytes)model.traverse(o=>{
      if(o.isMesh)o.material=new T.MeshLambertMaterial({color:o.material.color});
    });
    const bounds=new T.Box3().setFromObject(model);
    let triangles=0;
    model.traverse(o=>{
      if(!o.isMesh)return;
      const count=o.geometry.index?.count??o.geometry.attributes.position.count;
      triangles+=count/3*(o.isInstancedMesh?o.count:1);
    });
    stats.variants[name]={prepare,bytes:buffers(model),bounds:[...bounds.min,...bounds.max],triangles,views:{}};
    variants[name]=model;
    timings[name]=[];
    scene.add(model);
  }
  return stats;
}

export function render(name,view,frames,cull=true){
  for(const [key,obj] of Object.entries(variants))obj.visible=key===name;
  const [u,v,heading,pitch,height=1.65]=view;
  variants[name].traverse(obj=>{if(obj.isMesh)obj.frustumCulled=cull;});
  eye.position.set(u,height,v);
  eye.rotation.set(pitch*Math.PI/180,.601-heading*Math.PI/180,0,'YXZ');
  for(let i=0;i<frames;i++){
    const start=performance.now();
    renderer.render(scene,eye);
    // Lectura síncrona para incluir el trabajo del dispositivo. No equivale al FPS del paseo.
    gl.readPixels(420,345,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
    if(i>1)timings[name].push(performance.now()-start);
  }
  if(gl.getError()!==gl.NO_ERROR)throw Error('Error WebGL en '+name);
  const rgba=new Uint8Array(840*690*4);
  gl.readPixels(0,0,840,690,gl.RGBA,gl.UNSIGNED_BYTE,rgba);
  samples[name]=rgba;
  const {calls,triangles}=renderer.info.render;
  return {calls,triangles};
}

export function comparison(){
  const ref=samples.lote,result={};
  // readPixels arranca en la esquina inferior, ocupada por el zócalo en el lateral.
  const bg=scene.background.getHex();
  const filled=(a,i)=>((a[i]<<16)|(a[i+1]<<8)|a[i+2])!==bg;
  for(const name of ['cajas','bisel']){
    const data=samples[name];
    let union=0,intersection=0,absolute=0;
    for(let i=0;i<ref.length;i+=4){
      const a=filled(ref,i),b=filled(data,i);
      if(a||b)union++;
      if(a&&b)intersection++;
      for(let j=0;j<3;j++)absolute+=Math.abs(ref[i+j]-data[i+j]);
    }
    if(!union)throw Error('Vista vacía');
    result[name]={iou:intersection/union,mean:absolute/(ref.length*.75)};
  }
  return result;
}

export function summary(){
  return Object.fromEntries(Object.entries(timings).map(([name,values])=>{
    values.sort((a,b)=>a-b);
    const q=n=>Number(values[Math.ceil(n*values.length)-1].toFixed(2));
    return [name,{n:values.length,p50:q(.5),p90:q(.9),max:q(1)}];
  }));
}
