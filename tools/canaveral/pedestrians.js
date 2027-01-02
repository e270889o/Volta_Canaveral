import * as T from 'three';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {NB,solve,stride} from '../../src/people/pose.js';

const bytes=s=>Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0));

// Formato de src/people/crowd.js, sin cargar los trabajadores ni el mundo de Volta.
function geometry(body){
  const {n,lo,span,idx,pal}=body;
  const vertices=new Uint8Array(n*24),view=new DataView(vertices.buffer);
  const indices=new Uint32Array(idx[0]+idx[1]+idx[2]);
  MeshoptDecoder.decodeGltfBuffer(vertices,n,24,bytes(body.v),'ATTRIBUTES');
  MeshoptDecoder.decodeGltfBuffer(new Uint8Array(indices.buffer),indices.length,4,bytes(body.i),'TRIANGLES');
  const g=new T.BufferGeometry();
  const positions=new Float32Array(3*n),normals=new Int8Array(3*n),uv=new Uint16Array(2*n);
  const colors=new Float32Array(3*n),weights=new Uint8Array(4*n),bones=new Uint8Array(4*n);
  for(let i=0;i<n;i++){
    const offset=i*24,slot=vertices[offset+6];
    for(let k=0;k<3;k++){
      positions[3*i+k]=lo[k]+span*view.getUint16(offset+2*k,true)/65535;
      normals[3*i+k]=view.getInt8(offset+12+k);
      colors[3*i+k]=pal[slot*4+k]??1;
    }
    uv[2*i]=view.getUint16(offset+8,true);
    uv[2*i+1]=view.getUint16(offset+10,true);
    for(let k=0;k<4;k++){
      weights[4*i+k]=vertices[offset+16+k];
      bones[4*i+k]=vertices[offset+20+k];
    }
  }
  g.setAttribute('position',new T.BufferAttribute(positions,3));
  g.setAttribute('normal',new T.BufferAttribute(normals,3,true));
  g.setAttribute('uv',new T.BufferAttribute(uv,2,true));
  g.setAttribute('color',new T.BufferAttribute(colors,3));
  g.setAttribute('skinWeight',new T.BufferAttribute(weights,4,true));
  g.setAttribute('skinIndex',new T.BufferAttribute(bones,4));
  g.setIndex(new T.BufferAttribute(new Uint16Array(indices),1));
  return g;
}

async function person(body){
  const map=await new T.TextureLoader().loadAsync('data:image/webp;base64,'+body.tex);
  map.flipY=false;
  map.colorSpace=T.SRGBColorSpace;
  const mesh=new T.SkinnedMesh(geometry(body),new T.MeshStandardMaterial({
    map,vertexColors:true,roughness:.82,alphaTest:.5,side:T.DoubleSide
  }));
  mesh.name=body.id;
  mesh.receiveShadow=true;
  const bones=Array.from({length:NB},()=>new T.Bone());
  mesh.add(...bones);
  mesh.bind(new T.Skeleton(bones));
  // Envolvente conservadora del paso completo. Evita deformar la malla en CPU para calcularla.
  mesh.boundingSphere=new T.Sphere(new T.Vector3(0,body.H/2,0),body.H*.78);
  const {J,H,fing,eyes,idx}=body;
  const rig={J,H,fing,eyes};
  const pose=new Float32Array(NB*12);
  for(const bone of bones)bone.matrixAutoUpdate=false;
  const state={go:0,v:1.42,scale:1,gait:1,seed:body.H*7};
  const cycle=stride(state.v,body.H);
  let last=-Infinity;
  function update(p,time,distance){
    mesh.visible=distance<100;
    if(!mesh.visible)return;
    const level=distance<9?0:distance<33?1:2;
    mesh.geometry.setDrawRange(level===0?0:level===1?idx[0]:idx[0]+idx[1],idx[level]);
    mesh.rotation.y=p.heading;
    if(time>=last&&time-last<(distance>33?100:p.striding?0:40))return;
    state.go=T.MathUtils.damp(state.go,p.striding?1:0,16,Math.min(.25,Math.abs(time-last)/1000));
    last=time;
    state.ph=p.distance/cycle%1;
    state.t=time/1000;
    state.look=(1-state.go)*.42*Math.sin(state.t*.85+state.seed);
    solve(rig,state,pose);
    for(let i=0;i<NB;i++){
      const m=bones[i].matrix.elements;
      for(let j=0;j<12;j++)m[(j%4)*4+(j>>2)]=pose[i*12+j];
      bones[i].matrixWorldNeedsUpdate=true;
    }
  }
  return {mesh,update};
}

export async function pedestrians(bodies){
  await MeshoptDecoder.ready;
  return Promise.all(bodies.map(person));
}
