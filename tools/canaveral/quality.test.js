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
  assert.equal(res,profiles.at(-2).shadow);
  run(16,650);
  assert.equal(res,ultra.shadow);
  select.value='1';
  select.onchange();
  run(50,150);
  assert.equal(res,profiles[1].shadow);
  assert.equal(ratio,profiles[1].ratio);
});
