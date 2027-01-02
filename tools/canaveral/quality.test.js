import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { quality, profiles } from './quality.js';

test('one car tier in range, reversible automatic changes and manual lock', t=>{
  const select={value:'auto',blur(){}},status={};
  const old=Object.getOwnPropertyDescriptors(globalThis);
  t.after(()=>{
    for(const k of ['document','devicePixelRatio','localStorage']){
      if(old[k]) Object.defineProperty(globalThis,k,old[k]);
      else delete globalThis[k];
    }
  });
  globalThis.document={querySelector:s=>s==='#quality'?select:status,addEventListener(){}};
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem(){},setItem(){}}});
  globalThis.devicePixelRatio=3;
  const group=new T.Group();
  for(let level=0;level<3;level++){
    const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),1);
    m.userData.lod={kind:'car',level};
    group.add(m);
  }
  let ratio=1,res;
  const graphics=quality(group,{getPixelRatio:()=>ratio,setPixelRatio:r=>ratio=r},(_,r)=>res=r);
  graphics.mode(true);
  let now=1;
  const eye=new T.Vector3(),ultra=profiles.at(-1);
  for(const [x,expected] of [[1,0],[ultra.near+1,1],[ultra.mid+1,2],[ultra.far+1,-1],[1,0]]){
    eye.x=x;
    graphics.update(now+=16,eye);
    assert.deepEqual(group.children.map(m=>m.count),[0,1,2].map(i=>Number(expected===i)));
  }
  const run=(dt,n)=>{for(let i=0;i<n;i++)graphics.update(now+=dt,eye);};
  run(50,110);
  assert.equal(select.value,'3');
  assert.equal(res,ultra.shadow);
  select.value='auto';
  select.onchange();
  run(50,110);
  assert.equal(res,profiles.at(-2).shadow);
  run(16,650);
  assert.equal(res,ultra.shadow);
  select.value='1';
  select.onchange();
  run(50,150);
  assert.equal(res,profiles[1].shadow);
  assert.equal(ratio,profiles[1].ratio);

  // Offscreen lamps still cast shadows and must reappear on the map.
  const lamps=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),2);
  for(let i=0;i<2;i++)lamps.setMatrixAt(i,new T.Matrix4().makeTranslation(0,0,i?6:-6));
  const colors=[new T.Color(0x0000ff),new T.Color(0xff0000)];
  colors.forEach((c,i)=>lamps.setColorAt(i,c));
  lamps.userData.lod={kind:'lamp'};
  group.add(lamps);
  const shadowMap={enabled:true,needsUpdate:true};
  const view=quality(group,{shadowMap,getPixelRatio:()=>1,setPixelRatio(){}},()=>{});
  const camera=new T.PerspectiveCamera();
  const draw=()=>view.update(now+=16,camera.position,camera);
  const version=lamps.instanceMatrix.version;
  view.mode(true);
  draw();
  assert.equal(lamps.count,1);
  lamps.onBeforeShadow();
  assert.equal(lamps.count,2);
  lamps.onAfterShadow();
  assert.equal(lamps.count,1);
  shadowMap.needsUpdate=false;
  draw();
  assert.equal(lamps.count,1);
  assert.equal(lamps.userData.sourceIndices[0],0);
  // El prefijo original sigue intacto al reducir solo el contador.
  assert.equal(lamps.instanceMatrix.version,version);
  camera.rotation.y=Math.PI;
  draw();
  const tint=new T.Color();
  lamps.getColorAt(0,tint);
  assert.equal(lamps.count,1);
  assert.ok(tint.equals(colors[1]));
  assert.equal(lamps.userData.sourceIndices[0],1);
  assert.deepEqual(lamps.instanceMatrix.updateRanges,[{start:0,count:16}]);
  assert.deepEqual(lamps.instanceColor.updateRanges,[{start:0,count:3}]);
  lamps.instanceMatrix.addUpdateRange(16,16);
  view.mode(false);
  assert.equal(lamps.count,2);
  assert.deepEqual([...lamps.userData.sourceIndices],[0,1]);
  assert.deepEqual(lamps.instanceMatrix.updateRanges,[{start:0,count:32}]);
});

test('fachada al girar, renovar las dos sombras y volver al mapa',t=>{
  const saved=Object.getOwnPropertyDescriptors(globalThis);
  for(const [key,value] of Object.entries({
    document:{querySelector:()=>({}),addEventListener(){}},
    devicePixelRatio:1,localStorage:{getItem(){}}
  })){
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>saved[key]?Object.defineProperty(globalThis,key,saved[key]):delete globalThis[key]);
  }
  const poses=[
    new T.Matrix4().makeTranslation(32,0,10),
    new T.Matrix4().makeTranslation(32,0,-6),
    // El centro queda fuera, pero el saliente girado cruza el encuadre.
    new T.Matrix4().makeRotationY(Math.PI/2).scale(new T.Vector3(.1,1,32)).setPosition(47,0,-9),
    new T.Matrix4().makeScale(.1,.1,.1).setPosition(32,0,-105)
  ];
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),poses.length);
  mesh.position.x=-32;
  mesh.userData.lod={kind:'facade'};
  const roles=[3,2,0,1],pane=new T.InstancedBufferAttribute(Float32Array.from(roles),1);
  mesh.geometry.setAttribute('pane',pane);
  poses.forEach((pose,i)=>{
    mesh.setMatrixAt(i,pose);
    mesh.setColorAt(i,new T.Color(i/4,0,0));
  });
  const shadowMap={enabled:true,needsUpdate:false};
  const scene=new T.Scene().add(mesh);
  const graphics=quality(scene,{getPixelRatio:()=>1,shadowMap},()=>{},'3');
  const camera=new T.PerspectiveCamera();
  let now=0;
  const draw=()=>graphics.update(now+=16,camera.position,camera);
  function check(ids){
    assert.equal(mesh.count,ids.length);
    ids.forEach((id,slot)=>{
      assert.equal(mesh.userData.sourceIndices[slot],id);
      assert.equal(pane.getX(slot),roles[id]);
      assert.equal(mesh.instanceColor.getX(slot),id/4);
      const m=new T.Matrix4();
      mesh.getMatrixAt(slot,m);
      assert.deepEqual(m.elements,poses[id].elements.map(Math.fround));
    });
  }
  graphics.mode(true);
  draw();
  check([1,2]);
  const ray=new T.Raycaster();
  ray.setFromCamera(new T.Vector2(),camera);
  assert.equal(mesh.userData.sourceIndices[ray.intersectObject(mesh)[0].instanceId],1);
  const version=mesh.instanceMatrix.version;
  camera.rotation.y=.001;
  draw();
  assert.equal(mesh.instanceMatrix.version,version);
  shadowMap.needsUpdate=true;
  draw();
  for(let i=0;i<2;i++){
    mesh.onBeforeShadow();
    check([1,2,0]);
    mesh.onAfterShadow();
    check([1,2]);
  }
  shadowMap.needsUpdate=false;
  camera.rotation.y=Math.PI;
  draw();
  check([0]);
  // El reloj también puede cambiar entre dos dibujos sin update del paseo.
  shadowMap.needsUpdate=true;
  scene.onBeforeRender();
  mesh.onBeforeShadow();
  check([0,1,2]);
  mesh.onAfterShadow();
  shadowMap.needsUpdate=false;
  camera.rotation.x=-Math.PI/2;
  draw();
  check([]);
  shadowMap.needsUpdate=true;
  draw();
  mesh.onBeforeShadow();
  check([0,1,2]);
  mesh.onAfterShadow();
  check([]);
  graphics.mode(false);
  check([0,1,2]); // Se mantiene el LOD del paseo.
});
