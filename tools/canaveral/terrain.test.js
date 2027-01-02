import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {drape,grade,settleBlock,roadQueue} from './terrain.js';
import {districtGeometry,terrainSectors} from './district-terrain.js';
import grid from './terrain.json' with {type:'json'};
import {visibility,roadGroups,terrainRuns} from './visibility.js';
import {bounceGrid,bounceHeights} from './bounce.js';

test('el rebote distingue la altura de la sonda y no prolonga los obstáculos por el borde',()=>{
  const pixels=new Uint8ClampedArray(5*5*4);
  // Muro de ocho metros en la fila central y terreno plano.
  for(const x of [2,3])pixels[4*(10+x)]=32;
  const probes=new Uint8Array(pixels.length);
  bounceGrid(5,5,5,bounceHeights(pixels),probes).sky([[1,0]],[0,4,10,20]);
  const k=4*11;
  assert.ok(probes[k]<probes[k+1]&&probes[k+1]<255);
  assert.deepEqual([...probes.slice(k+2,k+4)],[255,255]);
  const data=new Uint8Array(pixels.length),grid=bounceGrid(5,5,5,bounceHeights(pixels),data);
  grid.sky([[1,0]]);
  grid.sun(1,{x:1,y:.1,z:0});
  assert.equal(data[k],probes[k]);
  assert.equal(data[k+1],0);
  assert.equal(data[4*9+1],255);
  grid.sun(1,{x:-1,y:.1,z:0});
  assert.equal(data[k+1],255);
  grid.sun(0,{x:0,y:-1,z:0});
  assert.equal(data[k+1],0);
  assert.equal(data[k],probes[k]);
});

test('si falla el Worker de rasante a mitad de cola solo se repiten las piezas pendientes',async()=>{
  const jobs=[];
  let closed=0;
  const worker={postMessage(job){if(job.id)jobs.push(job);},terminate(){closed++;}};
  const queue=roadQueue(()=>worker);
  const first=new T.Mesh(new T.PlaneGeometry(1,1));
  const second=first.clone(),original=second.geometry;
  queue.add(first);
  queue.add(second);
  const done=queue.finish();
  const {id,position:xyz,uv:mapped}=jobs[0];
  worker.onmessage({data:{id,xyz,mapped,ix:new Uint16Array([0,2,1,1,2,3])}});
  worker.onerror({preventDefault(){}});
  const ready=await done;
  assert.equal(ready.has(first),true);
  assert.equal(ready.has(second),false);
  assert.notEqual(first.geometry,original);
  assert.equal(second.geometry,original);
  assert.equal(closed,1);
});

test('el viario conserva caras al compactar, girar y restaurar el mapa',()=>{
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([
    -2,0,0,-1,0,0,-2,1,0, 0,0,0,1,0,0,0,1,0, 2,0,0,3,0,0,2,1,0
  ],3));
  const all=[...Array(128).fill([0,1,2]),...Array(128).fill([3,4,5]),[6,7,8]].flat();
  g.setIndex(all);
  const mesh=new T.Mesh(g);
  mesh.position.x=10;
  mesh.castShadow=true;
  assert.equal(roadGroups(mesh),undefined);
  mesh.castShadow=false;
  const update=roadGroups(mesh);
  const face=faceIndex=>mesh.userData.originalHit({faceIndex}).faceIndex;
  update({intersectsBox:box=>box.min.x>=10});
  assert.equal(g.drawRange.count,129*3);
  assert.equal(face(0),128);
  assert.equal(face(128),256);
  assert.deepEqual([...g.index.array.slice(0,129*3)],all.slice(128*3));
  update({intersectsBox:()=>false});
  assert.equal(g.drawRange.count,0);
  update({intersectsBox:box=>box.min.x!==10});
  assert.equal(face(0),0);
  assert.equal(face(128),256);
  assert.deepEqual([...g.index.array.slice(0,129*3)],all.slice(0,128*3).concat([6,7,8]));
  update(null);
  assert.deepEqual([...g.index.array],all);
  assert.equal(g.drawRange.count,Infinity);
  assert.equal(face(129),129);

  // El margen permite reutilizar la lista aun al girar y estrechar la
  // proyección. Verificar que conserva como mínimo cada grupo en pantalla.
  delete mesh.userData.originalHit;
  const cached=roadGroups(mesh,1);
  const camera=new T.PerspectiveCamera(25,1,.08,1200);
  const projection=new T.Matrix4(),frustum=new T.Frustum();
  const boxes=[8,10,12].map(x=>new T.Box3(new T.Vector3(x,0,0),new T.Vector3(x+1,1,0)));
  let trimmed=false;
  for(let i=0;i<80;i++){
    camera.position.set(6+.12*i,.5,4);
    camera.rotation.y=.4*Math.sin(i/8);
    camera.aspect=i<40?1:.5;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    cached(frustum);
    const active=new Set();
    for(let f=0;f<Math.min(g.index.count,g.drawRange.count)/3;f+=128)active.add(face(f)/128);
    if(active.size<3)trimmed=true;
    boxes.forEach((box,k)=>{if(frustum.intersectsBox(box))assert.ok(active.has(k));});
  }
  assert.ok(trimmed);
  cached(null);
  assert.deepEqual([...g.index.array],all);
});

test('solo descarta receptores detrás de una pared que cubre todo el sector',()=>{
  const camera=new T.PerspectiveCamera(70,1,.08,1200);
  const wall=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial());
  wall.geometry.setAttribute('position',new T.Float32BufferAttribute([-10,-8,-4,10,-8,-4,0,10,-4],3));
  wall.geometry.computeVertexNormals();
  wall.userData.sector='0,0';
  const blocks=new T.Group().add(wall),terrain=new T.Group();
  for(const [x,z] of [[0,-24],[0,-2],[0,20],[25,-24]]){
    const tile=new T.Mesh(new T.BoxGeometry(1,1,1));
    tile.geometry.computeBoundingBox();
    tile.position.set(x,0,z);
    terrain.add(tile);
  }
  const caster=new T.Mesh();
  caster.castShadow=true;
  const roads=[[caster,new T.Box3().setFromObject(terrain.children[0])]];
  const canvas={width:512,height:512};
  const filter=visibility(terrain,null,roads,blocks,true);
  assert.equal(filter(camera,canvas),1);
  assert.deepEqual(terrain.children.map(m=>m.visible),[false,true,false,false]);
  assert.ok(caster.visible);
  camera.rotation.y=Math.PI;
  assert.equal(filter(camera,canvas),0);
  assert.ok(terrain.children[2].visible);
});

test('el MDT cubre los 65 sectores municipales sin duplicar la superficie del piloto',()=>{
  const g=districtGeometry(256);
  const p=g.attributes.position,ix=g.index.array;
  const sectors=new Set();
  let total=0,pilot=0;
  for(let i=0;i<ix.length;i+=3){
    const a=ix[i],b=ix[i+1],c=ix[i+2];
    const x=p.getX(a),z=p.getZ(a);
    const area=((p.getX(c)-x)*(p.getZ(b)-z)-(p.getX(b)-x)*(p.getZ(c)-z))/2;
    const cx=(x+p.getX(b)+p.getX(c))/3,cz=(z+p.getZ(b)+p.getZ(c))/3;
    assert.ok(area>=0);
    assert.ok(Math.abs((p.getY(a)+p.getY(b)+p.getY(c))/3-grade(cx,cz))<.002);
    sectors.add(Math.round(cx/512)+','+Math.round(-cz/512));
    total+=area;
    if(i>=g.userData.exterior)pilot+=area;
  }
  assert.equal(sectors.size,65);
  assert.ok(Math.abs(total-10567690.64)<1);
  assert.equal(pilot,512**2);
  const sorted=ix.slice(0,g.userData.exterior).sort(),inner=ix.slice(g.userData.exterior);
  const tiles=terrainSectors(g,new T.MeshLambertMaterial());
  let at=0;
  for(const tile of tiles.children){
    const part=tile.geometry;
    assert.equal(part.index,g.index);
    assert.equal(part.attributes.normal,g.attributes.normal);
    assert.equal(part.drawRange.start,at);
    at+=part.drawRange.count;
  }
  assert.equal(at,g.userData.exterior);
  const join=terrainRuns(tiles),[first,second,third]=tiles.children;
  const counts=tiles.children.map(tile=>tile.geometry.drawRange.count);
  const boxes=tiles.children.map(tile=>tile.geometry.boundingBox.clone());
  join();
  assert.equal(first.geometry.drawRange.count,at);
  assert.equal(tiles.children.filter(tile=>tile.visible).length,1);
  assert.ok(first.geometry.boundingBox.containsBox(boxes.at(-1)));
  const hit=first.userData.originalHit({object:first,faceIndex:third.geometry.drawRange.start/3});
  assert.equal(hit.object,third);
  for(const tile of tiles.children)tile.visible=tile!==second;
  join();
  assert.equal(first.geometry.drawRange.count,counts[0]);
  assert.ok(first.geometry.boundingBox.equals(boxes[0]));
  assert.equal(third.geometry.drawRange.count,at-counts[0]-counts[1]);
  join(true);
  assert.ok(tiles.children.every((tile,i)=>tile.visible&&tile.geometry.boundingBox.equals(boxes[i])&&
    tile.geometry.drawRange.count===counts[i]));
  assert.deepEqual(ix.slice(0,at).sort(),sorted);
  assert.deepEqual(ix.slice(at),inner);
  assert.ok(Math.abs(grid.datum+grade(3536,-240)-568.594)<.01);
  assert.ok(Math.abs(grid.datum+grade(2328,-560)-665.298)<.01);
});

test('el pavimento inclinado y el peatón comparten rasante en el pasaje',()=>{
  const root=new T.Group();
  root.position.set(-92.79,0,-53.374);
  root.rotation.y=-.601;
  const mesh=new T.Mesh(new T.PlaneGeometry(11,138).rotateX(-Math.PI/2));
  mesh.position.set(-41.5,.12,124);
  root.add(mesh);
  drape(mesh);
  const g=mesh.geometry,idx=g.index.array;
  const {position,uv}=g.attributes;
  assert.equal(uv.count,position.count);
  let area=0;
  for(let i=0;i<idx.length;i+=3){
    const points=[0,1,2].map(j=>new T.Vector3().fromBufferAttribute(position,idx[i+j]).applyMatrix4(mesh.matrixWorld));
    const p=new T.Triangle(...points).getMidpoint(new T.Vector3());
    assert.ok(Math.abs(p.y-grade(p.x,p.z)-.12)<.0001);
    for(const a of points)a.y=0;
    area+=new T.Triangle(...points).getArea();
  }
  assert.ok(Math.abs(area-11*138)<.01);
  assert.equal(grid.first.length,grid.nz);
  assert.ok(Math.abs(grid.datum+grade(0,0)-648)<1);
  const start=root.localToWorld(new T.Vector3(-41.5,0,55));
  const end=root.localToWorld(new T.Vector3(-41.5,0,193));
  assert.ok(grade(start.x,start.z)>grade(end.x,end.z)+2);
});

test('cubierta horizontal y base enterrada al atravesar una pendiente',()=>{
  const shape=new T.Shape();
  shape.moveTo(-200,-20).lineTo(-140,-20).lineTo(-140,-44).lineTo(-200,-44).closePath();
  const mesh=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:20,bevelEnabled:false}).rotateX(-Math.PI/2));
  settleBlock(mesh);
  const p=mesh.geometry.attributes.position;
  for(let i=0;i<p.count;i++){
    if(p.getY(i)>10)assert.ok(Math.abs(p.getY(i)-20)<.001);
    else assert.ok(p.getY(i)+mesh.position.y<grade(p.getX(i),p.getZ(i)));
  }
});
