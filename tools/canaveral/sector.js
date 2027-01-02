// Banco R13. Se inyecta desde sector.mjs después de detener el paseo.
import * as T from 'three/webgpu';
import {WebGLRenderer} from 'three';
import {normalWorld,vec3} from 'three/tsl';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const tick=()=>new Promise(requestAnimationFrame);
const now=()=>performance.now();

// Solo unir geometrías completas y compatibles. Conservar instancias, rangos
// parciales y reflexiones para no cambiar el sentido de las caras.
function batch(scene){
  const groups=new Map();
  for(const mesh of scene.children){
    const g=mesh.geometry,{start,count}=g.drawRange;
    if(mesh.isInstancedMesh||start!==0||count<(g.index??g.attributes.position).count||
      mesh.matrix.determinant()<0)continue;
    const layout=Object.entries(g.attributes).map(([name,a])=>
      [name,a.itemSize,a.normalized,a.array.constructor.name].join(':')).join(',');
    const key=[mesh.material.uuid,!!g.index,layout].join('/');
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(mesh);
  }
  for(const list of groups.values()){
    if(list.length<2)continue;
    const geometry=mergeGeometries(list.map(mesh=>mesh.geometry.applyMatrix4(mesh.matrix)));
    if(!geometry)throw Error('Lote incompatible');
    scene.remove(...list);
    scene.add(new T.Mesh(geometry,list[0].material));
    scene.children.at(-1).frustumCulled=false;
  }
}

// Cota de ahorro para una cámara fija. No se reutiliza el índice al girar.
function clusters(scene,camera){
  camera.updateMatrixWorld();
  const frustum=new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  const box=new T.Box3(),point=new T.Vector3();
  let groups=0,removed=0,bytes=0;
  for(const mesh of scene.children){
    if(mesh.isInstancedMesh)continue;
    const g=mesh.geometry,positions=g.attributes.position;
    const {start,count}=g.drawRange,end=Math.min((g.index??positions).count,start+count);
    if(end-start<384)continue;
    const indices=new Uint32Array(end-start);
    let size=0;
    for(let i=start;i<end;i+=384){
      box.makeEmpty();
      const last=Math.min(i+384,end);
      for(let j=i;j<last;j++){
        const k=g.index?g.index.getX(j):j;
        indices[size+j-i]=k;
        box.expandByPoint(point.fromBufferAttribute(positions,k));
      }
      groups++;
      if(frustum.intersectsBox(box.applyMatrix4(mesh.matrix)))size+=last-i;
      else removed++;
    }
    if(size===end-start)continue;
    g.setIndex(new T.BufferAttribute(indices.slice(0,size),1));
    g.setDrawRange(0,size);
    bytes+=size*4;
  }
  return {groups,removed,bytes};
}

function copySector(mode){
  const {objects,camera:eye}=window.sector;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(eye.fov,eye.aspect,eye.near,eye.far);
  camera.position.copy(eye.position);
  camera.quaternion.copy(eye.quaternion);
  scene.background=new T.Color(0xafcce2);
  let skipped=0,instances=0;
  const materials=new Map();
  for(const source of objects){
    const g=source.geometry,m=source.material;
    if(!g.attributes.position||!g.attributes.normal||Array.isArray(m)||m.transparent||
      source.isBatchedMesh||source.isSkinnedMesh||source.isSprite){skipped++;continue;}
    const tint=m.color?.getHex()??0xc4c2b9;
    const vertexColors=!!(g.attributes.color&&m.vertexColors);
    const key=[tint,vertexColors,m.side].join('/');
    if(!materials.has(key)){
      const props={color:tint,vertexColors,side:m.side};
      const material=mode==='tsl'?new T.MeshBasicNodeMaterial(props):new T.MeshBasicMaterial(props);
      if(mode==='tsl')material.colorNode=normalWorld.dot(vec3(.4,.8,-.4)).max(0).mul(.7).add(.3).mul(vec3(...material.color.toArray()));
      materials.set(key,material);
    }
    const geometry=new T.BufferGeometry();
    for(const name of ['position','normal','color'])if(g.attributes[name])geometry.setAttribute(name,g.attributes[name].clone());
    if(g.index)geometry.setIndex(g.index.clone());
    geometry.setDrawRange(g.drawRange.start,g.drawRange.count);
    const material=materials.get(key);
    const mesh=source.isInstancedMesh?new T.InstancedMesh(geometry,material,source.count):new T.Mesh(geometry,material);
    if(source.isInstancedMesh){
      mesh.instanceMatrix=source.instanceMatrix.clone();
      mesh.instanceColor=source.instanceColor?.clone()??null;
      instances+=source.count;
    }
    mesh.matrixAutoUpdate=false;
    mesh.matrix.copy(source.matrixWorld);
    mesh.frustumCulled=false;
    scene.add(mesh);
  }
  if(mode.endsWith('-batch'))batch(scene);
  const stats=mode.endsWith('-clusters')?clusters(scene,camera):null;
  return {scene,camera,meta:{instances,skipped,meshes:scene.children.length,materials:materials.size,stats}};
}

window.profileSector=async(mode,frames)=>{
  const t0=now();
  const {scene,camera,meta}=copySector(mode);
  const t1=now(),legacy=mode.startsWith('webgl2');
  const options={antialias:false};
  const renderer=legacy?new WebGLRenderer(options):new T.WebGPURenderer({...options,forceWebGL:mode==='compat'});
  if(!legacy)await renderer.init();
  const gpu=!!renderer.backend?.isWebGPUBackend;
  if((mode.startsWith('webgpu')||mode==='tsl')&&!gpu)return {mode,unsupported:true};
  const device=renderer.backend?.device;
  let adapter;
  if(gpu){
    const a=device.adapterInfo;
    adapter={vendor:a.vendor,architecture:a.architecture,device:a.device,description:a.description};
  }else{
    const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info');
    adapter=ext&&gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
  }
  renderer.setSize(innerWidth,innerHeight);
  document.body.replaceChildren(renderer.domElement);
  const t2=now();
  await renderer.compileAsync(scene,camera);
  const t3=now();
  const pixel=new Uint8Array(4);
  const sync=()=>{
    if(gpu)return device.queue.onSubmittedWorkDone();
    const gl=renderer.getContext();
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel);
  };
  renderer.render(scene,camera);
  await sync();
  const t4=now(),samples=[];
  for(let i=0;i<frames+12;i++){
    await tick();
    const start=now();
    renderer.render(scene,camera);
    const submit=now();
    await sync();
    if(i>=12)samples.push([submit-start,now()-start]);
  }
  const {calls,drawCalls,triangles}=renderer.info.render;
  const result={mode,adapter,...meta,width:innerWidth,height:innerHeight,copy:t1-t0,init:t2-t1,
    compile:t3-t2,first:t4-t3,calls:legacy?calls:drawCalls,triangles,samples};
  window.releaseSector=()=>{
    for(const mesh of scene.children){
      mesh.geometry.dispose();
      mesh.material.dispose();
      mesh.dispose?.();
    }
    renderer.dispose();
  };
  return result;
};
