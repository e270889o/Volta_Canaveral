import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import {drape,grade,settleBlock} from './terrain.js';
import {districtGeometry} from './district-terrain.js';
import grid from './terrain.json' with {type:'json'};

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
