import * as T from 'three';
import data from './terrain.json' with {type:'json'};
import {grade,datum} from './terrain.js';

// Reuse vertices between neighbouring sectors, including the clipped rim.
// The pilot goes last so the street view can use its own detailed surfaces.
export function districtGeometry(half){
  const {x0,z0,nx,nz,step,runs,edge}=data;
  const ids=new Int32Array(nx*nz).fill(-1),rim=new Map();
  const positions=[],outer=[],pilot=[];
  function vertex(x,z){
    const id=positions.length/3;
    positions.push(x,grade(x,z),z);
    return id;
  }
  function node(i,j){
    const k=j*nx+i;
    if(ids[k]<0)ids[k]=vertex(x0+i*step,z0+j*step);
    return ids[k];
  }
  function boundary(k){
    const x=edge[k],z=edge[k+1];
    if(x%step===0&&z%step===0)return node((x-x0)/step,(z-z0)/step);
    const key=x+','+z;
    if(!rim.has(key))rim.set(key,vertex(x,z));
    return rim.get(key);
  }
  for(const [j,start,end] of runs)for(let i=start;i<end;i++){
    const a=node(i,j),b=node(i+1,j),c=node(i+1,j+1),d=node(i,j+1);
    const inner=Math.max(Math.abs(x0+i*step+step/2),Math.abs(z0+j*step+step/2))<half;
    (inner?pilot:outer).push(a,d,c,a,c,b);
  }
  for(let k=0;k<edge.length;k+=6){
    const a=boundary(k),b=boundary(k+2),c=boundary(k+4);
    const cross=(edge[k+2]-edge[k])*(edge[k+5]-edge[k+1])-(edge[k+3]-edge[k+1])*(edge[k+4]-edge[k]);
    if(cross<0)outer.push(a,b,c);
    else if(cross>0)outer.push(a,c,b);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  g.setIndex(outer.concat(pilot));
  g.userData.exterior=outer.length;
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return g;
}

export function districtTerrain(half){
  const geometry=districtGeometry(half);
  // Independent of the pilot clipping planes. Shaded relief uses a fixed
  // NW light to keep elevations legible even when the solar clock is at night.
  const material=new T.ShaderMaterial({
    uniforms:{study:{value:false},datum:{value:datum}},
    vertexShader:`
      varying vec3 slope;
      varying float level;
      uniform float datum;
      void main(){
        slope=normal;
        level=position.y+datum;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 slope;
      varying float level;
      uniform bool study;
      void main(){
        float shade=clamp(dot(normalize(slope),normalize(vec3(-.8,.65,-.6))),0.,1.);
        vec3 low=vec3(.048,.22,.21),mid=vec3(.43,.62,.36),high=vec3(.91,.70,.38);
        vec3 color=mix(low,mid,smoothstep(569.,623.,level));
        color=mix(color,high,smoothstep(620.,665.,level));
        color=mix(vec3(.58,.66,.49),color,study?1.:.22);
        float dz=max(fwidth(level),.001);
        float interval=dz>1.?10.:5.;
        float line=abs(fract(level/interval+.5)-.5)*interval;
        float ink=(1.-smoothstep(.2*dz,1.15*dz,line))*(1.-smoothstep(2.,5.,dz));
        color*=clamp(.24+1.32*shade,.32,1.4)*(1.-(study?.32:.08)*ink);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`
  });
  const mesh=new T.Mesh(geometry,material);
  mesh.name='Terreno · MDT05 IGN';
  mesh.userData.background=true;
  mesh.userData.datum=datum;
  return mesh;
}

// Los sectores usan exactamente los mismos vértices, normales e índices
// que el mapa. Reordenar solo las caras exteriores, sin alterar el piloto.
export function terrainSectors(g,material){
  const index=g.index.array,p=g.attributes.position,point=new T.Vector3();
  const groups=new Map(),end=g.userData.exterior;
  for(let i=0;i<end;i+=3){
    const first=index[i];
    const key=Math.floor(p.getX(first)/512)+','+Math.floor(p.getZ(first)/512);
    if(!groups.has(key))groups.set(key,{indices:[],box:new T.Box3()});
    const {indices,box}=groups.get(key);
    for(let k=i;k<i+3;k++){
      const j=index[k];
      indices.push(j);
      box.expandByPoint(point.fromBufferAttribute(p,j));
    }
  }
  const group=new T.Group();
  let offset=0;
  for(const [key,{indices,box}] of groups){
    index.set(indices,offset);
    const part=new T.BufferGeometry();
    part.setIndex(g.index);
    part.setAttribute('position',p);
    part.setAttribute('normal',g.attributes.normal);
    part.setDrawRange(offset,indices.length);
    part.boundingBox=box;
    part.boundingSphere=box.getBoundingSphere(new T.Sphere());
    const tile=new T.Mesh(part,material);
    tile.userData={sector:key,background:true,datum:datum+.15};
    tile.receiveShadow=true;
    group.add(tile);
    offset+=indices.length;
  }
  g.index.needsUpdate=true;
  group.position.y=-.15;
  return group;
}

// Franja del MDT05 sin colisión ni destinos. Solo en el paseo.
export async function outerTerrain(url,material){
  const response=await fetch(url);
  if(!response.ok)throw Error('Franja exterior HTTP '+response.status);
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
  const [points,indices]=await new Response(stream).json();
  const positions=new Float32Array(points.length*3);
  for(const [i,[x,h,z]] of points.entries()){
    positions.set([x,h===null?grade(x,z):h-datum,z],3*i);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(positions,3));
  g.setIndex(indices);
  g.userData.exterior=indices.length;
  g.computeVertexNormals();
  const group=terrainSectors(g,material);
  group.name='Franja exterior · MDT05 IGN';
  return group;
}
