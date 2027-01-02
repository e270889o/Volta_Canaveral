import {splitGrid} from './split-grid.js';
import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {heightOf} from '../../src/land-grid.js';
import {decodeBase64} from '../../src/base64.js';
import data from './terrain.json' with {type:'json'};

function decodeGrid({nx,nz,x0,z0,step,first,delta}){
  const bytes=decodeBase64(delta);
  const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  if(first.length!==nz||view.byteLength!==2*(nx-1)*nz)throw Error('MDT incompleto');
  const h=new Float64Array(nx*nz);
  let k=0;
  for(let j=0;j<nz;j++){
    let mm=first[j];
    for(let i=0;i<nx;i++){
      if(i){mm+=view.getInt16(k,true);k+=2;}
      h[j*nx+i]=mm/1000;
    }
  }
  return {nx,nz,x0,z0,step,h};
}
const grid=decodeGrid(data);
export const bounds=data.bounds;
export const datum=data.datum;

export const grade=(x,z)=>heightOf(grid,x,z);

// Solo para superficies viarias planas en coordenadas mundiales. Conservar
// los originales permite seguir por drape si el navegador impide el Worker.
export function roadQueue(createWorker){
  const pending=new Map(),ready=new WeakSet();
  let worker,id=0,resolve,sealed=false;
  const done=new Promise(finish=>{resolve=finish;});
  function close(){
    worker?.terminate();
    worker=null;
    pending.clear();
    resolve();
  }
  try{
    worker=createWorker();
    worker.onerror=event=>{event.preventDefault();close();};
    worker.onmessageerror=close;
    worker.onmessage=({data:{id,xyz,ix,mapped}})=>{
      const mesh=pending.get(id);
      if(!mesh)return;
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(xyz,3));
      g.setAttribute('uv',new T.BufferAttribute(mapped,2));
      g.setIndex(new T.BufferAttribute(ix,1));
      g.computeVertexNormals();
      mesh.geometry=g;
      ready.add(mesh);
      pending.delete(id);
      if(!pending.size&&sealed)close();
    };
    worker.postMessage({grid});
  }catch{close();}
  return {
    add(mesh){
      if(!worker)return;
      const {position,uv}=mesh.geometry.attributes;
      pending.set(++id,mesh);
      try{worker.postMessage({id,position:position.array,uv:uv.array});}
      catch{close();}
    },
    async finish(){
      sealed=true;
      if(!pending.size)close();
      await done;
      return ready;
    }
  };
}

// Cut in world coordinates, including the rotated passage and its kerbs.
// The original Y is the local offset (ramps, tactile paving, paint).
export function drape(mesh){
  mesh.updateWorldMatrix(true,false);
  const g=mesh.geometry.clone().applyMatrix4(mesh.matrixWorld);
  g.deleteAttribute('normal');
  const {position,...attrs}=g.attributes;
  const {P,I}=splitGrid(grid,position,g.index?.array,attrs);
  for(let i=0;i<P.length;i+=3)P[i+1]+=grade(P[i],P[i+2]);
  g.setAttribute('position',new T.Float32BufferAttribute(P,3));
  g.setIndex(I);
  g.clearGroups();
  g.computeVertexNormals();
  g.boundingBox=g.boundingSphere=null;
  mesh.geometry=g.applyMatrix4(mesh.matrixWorld.clone().invert());
}

// Long walls, drains and lips must follow the grade between their ends.
export function gradeBoxes(parent){
  const pieces=[];
  return {
    add(x,y,z,w,h,d,color,angle=0){
      const g=new T.BoxGeometry(w,h,d).rotateY(angle).translate(x,y,z);
      const c=new T.Color(color),colors=[];
      for(let i=0;i<g.attributes.position.count;i++)colors.push(c.r,c.g,c.b);
      g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
      pieces.push(g);
    },
    finish(){
      if(!pieces.length)return;
      const mesh=new T.Mesh(mergeGeometries(pieces),new T.MeshLambertMaterial({vertexColors:true}));
      mesh.castShadow=mesh.receiveShadow=true;
      parent.add(mesh);
    }
  };
}

// Shared, horizontal storeys for each frontage in Delibes coordinates.
// Keep street furniture and the passage fences independent of the buildings.
const c=Math.cos(.601),s=Math.sin(.601);
const wings=[
  [19.85,125,10,24],[65,125,9,24], // Escobar, IMG_4444–4451.
  [87.35,181.5,31,14], // Esquina de Escobar e Imperio, una sola cota de forjado.
  ...[-80,-2,86,166,244,322].flatMap(u=>[[u,-14,36,19],[u,68,36,18]]),
  ...[-103,-59,-24].map(u=>[u,124.5,10,26]),
  ...[-81,-2].flatMap(u=>[[u,181,32,16],[u,224.5,32,15]])
].map(([u,v,w,d])=>({u,v,w,d,y:grade(-92.79+c*u-s*v,-53.374+s*u+c*v)}));
function floorAt(x,z){
  const u=c*(x+92.79)+s*(z+53.374),v=c*(z+53.374)-s*(x+92.79);
  return wings.find(a=>Math.abs(a.u-u)<=a.w&&Math.abs(a.v-v)<=a.d)?.y ?? grade(x,z);
}

// Extrusions retain level roofs. Extend only their buried foundation,
// including at sloping sites where the lowest point is between corners.
export function settleBlock(mesh){
  const g=mesh.geometry;
  g.computeBoundingBox();
  const {x,z}=g.boundingBox.getCenter(new T.Vector3());
  const y=floorAt(x,z);
  if(mesh.position.y<.3){
    const p=g.attributes.position;
    let low=y;
    for(let i=0;i<p.count;i++){
      const j=i-i%3+(i+1)%3;
      const dx=p.getX(j)-p.getX(i),dz=p.getZ(j)-p.getZ(i);
      const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/4));
      for(let k=0;k<steps;k++)low=Math.min(low,grade(p.getX(i)+dx*k/steps,p.getZ(i)+dz*k/steps));
    }
    for(let i=0;i<p.count;i++)if(p.getY(i)<.001)p.setY(i,low-y-.3);
    g.computeBoundingBox();
  }
  mesh.position.y+=y;
}

export function settleObjects(root){
  root.updateMatrixWorld(true);
  const m=new T.Matrix4(),point=new T.Vector3(),size=new T.Vector3();
  root.traverse(obj=>{
    if(!obj.isMesh||obj.userData.background||obj.userData.height!=null)return;
    if(!obj.isInstancedMesh){
      point.setFromMatrixPosition(obj.matrixWorld);
      obj.position.y+=point.y>2.8?floorAt(point.x,point.z):grade(point.x,point.z);
      return;
    }
    const facade=!!obj.geometry.attributes.pane;
    for(let i=0;i<obj.count;i++){
      obj.getMatrixAt(i,m);
      point.setFromMatrixPosition(m).applyMatrix4(obj.matrixWorld);
      size.setFromMatrixScale(m);
      const {x,y,z}=point;
      const base=facade&&y+size.y/2>2.8?floorAt(x,z):grade(x,z);
      m.elements[13]+=base;
      if(facade&&size.y>1&&y-size.y/2<.25){
        let drop=0;
        const corner=new T.Vector3();
        for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
          corner.set(u,0,v).applyMatrix4(m).applyMatrix4(obj.matrixWorld);
          drop=Math.max(drop,base-grade(corner.x,corner.z));
        }
        m.elements[5]+=drop;
        m.elements[13]-=drop/2;
      }
      obj.setMatrixAt(i,m);
    }
    obj.boundingBox=obj.boundingSphere=null;
    obj.instanceMatrix.needsUpdate=true;
  });
}
