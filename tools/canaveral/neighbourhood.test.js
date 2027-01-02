import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from 'three';
import {groupBlocks} from './sectors.js';
import {detailQueue,describeBays,instances} from './detail.js';

globalThis.self??=globalThis;
const {district,reviewState,contains}=await import('./neighbourhood.js');

test('el detalle conserva matrices y descarta resultados de una zona abandonada',()=>{
  const a=new T.Vector2(10,-5),c=new T.Vector2(14,3);
  const bays=[{a,c,cols:2,rise:3,n:3,y:7,b:{style:3}}];
  const result=instances(describeBays(bays));
  const expected=new T.Matrix4().makeRotationY(Math.atan2(-8,4))
    .scale(new T.Vector3(a.distanceTo(c)/2*.65,.12,.85))
    .setPosition(11,7+3*1.18,-3);
  assert.deepEqual(result.matrices.slice(0,16),Float32Array.from(expected.elements));
  assert.deepEqual([...result.owners],[0,0,0,0]);
  const first={bays},second={bays},workers=[],added=[];
  const queue=detailQueue(()=>{
    const worker={terminate(){this.stopped=true;},postMessage(input){this.data=instances(input);}};
    workers.push(worker);
    return worker;
  },chunk=>added.push(chunk));
  queue.update([first]);
  queue.update([second]);
  assert.equal(workers[0].stopped,true);
  workers[0].onmessage(workers[0]);
  queue.update([second]);
  assert.equal(added.length,0);
  workers[1].onmessage(workers[1]);
  queue.update([second]);
  assert.deepEqual(added,[second]);
  queue.stop();
  assert.equal(workers[1].stopped,true);
});

test('el lote conserva parcela y cara al alternar calle y plano',()=>{
  const blocks=new T.Group(),switches=[];
  const materials=[new T.MeshBasicMaterial(),new T.MeshBasicMaterial()];
  for(const x of [1,5]){
    const shape=new T.Shape().moveTo(x,1).lineTo(x+2,1).lineTo(x+2,3).lineTo(x,3);
    const g=new T.ExtrudeGeometry(shape,{depth:2,bevelEnabled:false});
    g.computeBoundingBox();
    const mesh=new T.Mesh(g,materials);
    mesh.position.y=x;
    mesh.userData.blockAt=()=>x;
    switches.push(street=>{mesh.material=street?materials:materials[0];});
    blocks.add(mesh);
  }
  const toggle=groupBlocks(blocks,switches);
  blocks.updateMatrixWorld(true);
  for(const street of [false,true,false,true]){
    toggle(street);
    for(const x of [1,5]){
      for(const [origin,dir] of [
        [[x+.5,x+1,8],[0,0,-1]],[[x+.5,x+6,1],[0,-1,0]]
      ]){
        const ray=new T.Raycaster(new T.Vector3(...origin),new T.Vector3(...dir));
        const hit=ray.intersectObjects(blocks.children.filter(m=>m.visible))[0];
        assert.equal(hit.object.userData.blockAt(hit),x);
        if(street){
          const original=hit.object.userData.originalHit(hit);
          const ref=ray.intersectObject(original.object)[0];
          assert.equal(ref.faceIndex,original.faceIndex);
          assert.ok(ref.point.distanceTo(hit.point)<1e-6);
        }
      }
    }
  }
});

test('el estado fotográfico exige evidencia de todas las caras',()=>{
  assert.equal(reviewState({}).state,0);
  assert.equal(reviewState({calle:null,patio:null}).state,0);
  assert.equal(reviewState({calle:'modelo A',patio:null}).state,1);
  assert.equal(reviewState({calle:'modelo A',patio:'modelo B'}).state,2);
});

test('cada pieza pertenece a un bloque y las revisiones sobreviven a la regeneración',async()=>{
  const {blocks,ids,edge,surveyGids}=await district(JSON.parse(readFileSync(new URL('./data/district.json',import.meta.url))));
  assert.equal(new Set(blocks.map(b=>b.id)).size,blocks.length);
  assert.equal(new Set(ids).size,blocks.length);
  assert.ok(ids.every(id=>blocks[id]));
  for(const gid of surveyGids){
    const block=blocks[ids[gid]];
    assert.ok(block.pilot&&block.surveyFaces);
    assert.ok(block.court.every(([x,z])=>contains(block.outline,x,z)));
    assert.ok(ids.indexOf(ids[gid])===gid,'una huella manual no debe duplicar una pieza de Catastro');
  }
  assert.ok(blocks.every(b=>b.outline.length>=3&&Number.isFinite(b.y)));
  assert.ok(contains(edge,0,0));
  assert.ok(!contains(edge,10000,10000));
});

test('los retranqueos del 25 conservan la huella y la malla de plano',async()=>{
  const {unpack}=await import('../../src/data.js');
  const T=await import('three');
  const {setback25}=await import('./setback25.js');
  const {cells,blocks,ids}=await district(JSON.parse(readFileSync(new URL('./data/district.json',import.meta.url))));
  let changed=0,recessed=false,holes=0;
  const meshes=[];
  for(const [index,raw] of cells.entries()){
    const {head,get,lines}=await unpack([Buffer.from(raw)],'district-'+index);
    for(let i=0;i<head.own;i++){
      if(blocks[ids[get('gid')[i]]].id!=='2433404VK5723C-452324-4473027')continue;
      const offsets=get('rings'),rings=lines('ring');
      const outline=rings.of(offsets[i]);
      const shape=new T.Shape();
      let area=0;
      for(let j=offsets[i];j<offsets[i+1];j++){
        const path=rings.of(j),points=[];
        for(let k=0;k<path.length;k+=2)points.push(new T.Vector2(path[k],-path[k+1]));
        if(j===offsets[i])shape.setFromPoints(points);
        else{
          shape.holes.push(new T.Path(points));
          holes++;
        }
        area+=(j===offsets[i]?1:-1)*Math.abs(T.ShapeUtils.area(points));
      }
      const height=get('h')[i];
      const source=new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false}).rotateX(-Math.PI/2);
      const before=source.attributes.position.array.slice();
      const geometry=setback25(outline,source,height);
      assert.deepEqual(source.attributes.position.array,before,'el plano conserva el original');
      meshes.push(new T.Mesh(geometry));
      if(geometry!==source)changed++;
      let roof=0;
      const p=geometry.attributes.position;
      const indices=geometry.index?.array??Array.from({length:p.count},(_,i)=>i);
      if(geometry!==source&&!geometry.index){
        const walls=geometry.groups.filter(g=>g.materialIndex===1);
        for(const {start,count} of walls){
          for(let j=start;j<start+count;j++){
            if(Math.abs(p.getX(j)-before[j*3])<.001)continue;
            const v=Math.cos(.601)*(p.getZ(j)+53.374)-Math.sin(.601)*(p.getX(j)+92.79);
            const u=Math.cos(.601)*(p.getX(j)+92.79)+Math.sin(.601)*(p.getZ(j)+53.374);
            const east=p.getX(j)<before[j*3],west=p.getZ(j)>before[j*3+2]&&u< -30&&v< -4;
            if(west)assert.ok(u> -30.4,'fondo del pasaje');
            assert.ok(east?u<26.45:v< -2.5,'el fondo no tapa el vidrio empotrado');
            recessed=true;
          }
        }
      }
      for(let k=0;k<indices.length;k+=3){
        const [a,b,c]=[0,1,2].map(n=>new T.Vector3().fromBufferAttribute(p,indices[k+n]));
        const normal=b.sub(a).cross(c.sub(a));
        assert.ok(normal.length()>1e-8,'triángulo degenerado');
        roof+=Math.max(0,normal.y)/2;
      }
      assert.ok(Math.abs(roof-area)<.01,'superficie de cubierta descontando los patios');
      assert.equal(geometry.groups.reduce((n,g)=>n+g.count,0),indices.length);
    }
  }
  assert.ok(changed>0,'comprobar la correspondencia con las partes recibidas');
  assert.ok(recessed,'comprobar la pared detrás de las terrazas');
  assert.ok(holes>0,'incluir el anillo interior del cuerpo oriental');
  // El patio oeste resulta del contorno de varias piezas. El este es un
  // agujero en una sola pieza. Debe verse la cubierta baja de los dos.
  const c=Math.cos(.601),s=Math.sin(.601);
  const {control25}=await import('./control25.js');
  const boxes=control25();
  const column=(u,v)=>boxes.filter(([x,,z,w,,d])=>Math.abs(x-u)<w/2&&Math.abs(z-v)<d/2)
    .map(([,y,,,h])=>[y-h/2,y+h/2]).sort(([a],[b])=>a-b);
  for(const u of [-12.31,8.34])for(const offset of [-4,0,4]){
    const x=u+offset,v=-14.48;
    const start=new T.Vector3(-92.79+c*x-s*v,60,-53.374+s*x+c*v);
    const ray=new T.Raycaster(start,new T.Vector3(0,-1,0));
    const hit=ray.intersectObjects(meshes,false)[0];
    assert.ok(hit&&Math.abs(hit.point.y-4.5)<.01,'cubierta de planta baja libre en '+x);
    const top=Math.max(...column(x,v).map(([,h])=>h));
    assert.ok(Math.abs(top-hit.point.y)<.01,'el control de Blender no rellena el patio');
  }
  for(const u of [-20.34,-1.17]){
    let top=0;
    for(const [base,end] of column(u,-14.48)){
      assert.ok(base<=top+.01,'remate sin apoyo en el control');
      top=Math.max(top,end);
    }
    assert.ok(top>26.25,'el remate debe superar la cubierta del distrito');
  }
});
