import test from 'node:test';
import assert from 'node:assert/strict';
import { sandBlock, twoTone } from './escobar-housing.js';
import { escobarCorner } from './escobar-corner.js';
import { delibes25 } from './delibes25.js';
import { jardinesAlto, jardinesEscobar } from './jardines.js';
import { fuentes } from './fuentes.js';
import { pelabravo46, pelabravoImperio } from './pelabravo.js';
import { stripedBlocks } from './striped-blocks.js';
import { quality } from './quality.js';
import * as T from 'three';

// Volta's shared browser modules reference self on import.
globalThis.self ??= globalThis;
const {facadeBatch}=await import('./daylight.js');

test('only residential panes can light up, even with identical glass colours',()=>{
  const roles=[undefined,false,'window','room'];
  const mesh=facadeBatch(roles.map(()=>0x788589),i=>roles[i]);
  const pane=mesh.geometry.getAttribute('pane');
  assert.ok(pane.getX(0)<=1 && pane.getX(1)<=1);
  assert.ok(pane.getX(2)>1 && pane.getX(3)>1);
  assert.throws(()=>facadeBatch([0x788589],()=>true),/Rol de fachada/);
});

test('Delibes terraces keep the glazing below the handrail dark',()=>{
  const parts=[];
  stripedBlocks((...part)=>parts.push(part),()=>{});
  const mesh=facadeBatch(parts.map(p=>p[6]),i=>parts[i][7]);
  const pane=mesh.geometry.getAttribute('pane');
  let rails=0,windows=0;
  parts.forEach(([, , , ,height],i)=>{
    if(height<1 && pane.getX(i)>0){
      rails++;
      assert.ok(pane.getX(i)<=1,'emissive balustrade');
    }
    if(height>1 && pane.getX(i)>1)windows++;
  });
  assert.ok(rails && windows);
});

test('los testeros de Pelabravo propagan el rol y comparten la luz de cada corredera',async()=>{
  const {stripedWing}=await import('./striped-wing.js');
  const parts=[];
  // Aislar el vidrio propio de la pieza, sin las ventanas comunes de imperio.
  stripedWing({box:(...p)=>parts.push(p),root:new T.Group(),opening(){}});
  const mesh=facadeBatch(parts.map(p=>p[6]),i=>parts[i][8]);
  const pane=mesh.geometry.getAttribute('pane');
  const sliding=new Set(),screened=new Set();
  parts.forEach(([x,y,z,w,h,d,c,turn],i)=>{
    const role=pane.getX(i);
    if(h<1 || y<3.6)assert.ok(role<=1,'emisión en peto, lama o bajo');
    if(y<3.6 || h<1.5 || ![0x536573,0x687379].includes(c))return;
    assert.ok(role>1,'se perdió el rol del cristal tras las lamas o la terraza');
    const side=Math.sign(-Math.cos(turn));
    if(c===0x536573){
      const key=[side,y].join('/');
      assert.ok(!sliding.has(key),'decisión distinta por hoja de la misma puerta');
      sliding.add(key);
    }else screened.add(side);
  });
  assert.equal(screened.size,2);
  assert.ok(sliding.size>0);
});

function checkOutward(generate,cx,cz){
  const parts=[];
  generate((...part)=>parts.push(part));
  const mesh=facadeBatch(parts.map(p=>p[6]),i=>parts[i][7]);
  const pane=mesh.geometry.getAttribute('pane');
  const centers=new Set(),faces=new Set();
  parts.forEach(([x,y,z,w,h,d,,role,angle],i)=>{
    if(h<1 || y<4.5)assert.ok(pane.getX(i)<=1,'emisión en peto, lama o zócalo');
    if(!role)return;
    const center=[x,y,z].join('/');
    assert.ok(!centers.has(center),'doble decisión de luz');
    centers.add(center);
    if(role!=='room')return;
    const nx=-Math.sin(angle),nz=-Math.cos(angle);
    assert.ok(nx*(x-cx)+nz*(z-cz)>0,'la cara -Z debe apuntar al exterior');
    if(generate===delibes25)assert.equal(Math.abs(nx)>.5,w<d);
    else assert.ok(w>d,'la anchura se expresa en el eje local antes del giro');
    faces.add(angle);
  });
  return faces.size;
}

test('Delibes 25, Pelabravo, Fuentes, Jardines y Escobar conservan un cristal por hueco orientado al exterior',()=>{
  assert.equal(checkOutward(sandBlock,19.85,125),4);
  assert.equal(checkOutward(twoTone,65,125),4);
  assert.equal(checkOutward(escobarCorner,87.35,181.5),4);
  assert.equal(checkOutward(delibes25,-2,-14),4);
  // El alzado de avenida del 46 se genera aparte en delibes.js.
  assert.equal(checkOutward(pelabravo46,-2.17,68),3);
  assert.equal(checkOutward(jardinesAlto,-81,224.5),4);
  assert.equal(checkOutward(jardinesEscobar,-2,224.5),4);
  assert.equal(checkOutward(fuentes,-81.01,181.27),4);
  assert.equal(checkOutward(pelabravoImperio,-2.18,181.31),4);
});

test('el LOD de Delibes 25 y Escobar conserva el rol y el centro que decide la luz al compactar',t=>{
  const select={value:'3',blur(){}};
  for(const [key,value] of Object.entries({
    document:{querySelector:id=>id==='#quality'?select:{},addEventListener(){}},
    devicePixelRatio:1,
    localStorage:{getItem(){},setItem(){}}
  })){
    const saved=Object.getOwnPropertyDescriptor(globalThis,key);
    Object.defineProperty(globalThis,key,{configurable:true,value});
    t.after(()=>saved?Object.defineProperty(globalThis,key,saved):delete globalThis[key]);
  }
  const parts=[];
  for(const generate of [delibes25,sandBlock,twoTone,escobarCorner])generate((...p)=>parts.push(p));
  const mesh=facadeBatch(parts.map(p=>p[6]),i=>parts[i][7]);
  const m=new T.Matrix4();
  parts.forEach(([x,y,z,w,h,d,,,turn=0],i)=>mesh.setMatrixAt(i,
    m.makeRotationY(turn).scale(new T.Vector3(w,h,d)).setPosition(x,y,z)));
  const pane=mesh.geometry.getAttribute('pane');
  const roles=pane.array.slice();
  const graphics=quality(mesh,{getPixelRatio:()=>1},()=>{});
  graphics.mode(true);
  let shifted=false,now=0;
  for(const profile of ['3','0','1','2','3']){
    select.value=profile;
    select.onchange();
    for(const [x,z] of [[6,4],[6,65],[6,90],[36,109],[50,132],[41,174],[6,225],[6,4]]){
      graphics.update(now+=16,new T.Vector3(x,1.65,z));
      const active=new Set();
      for(let i=0;i<mesh.count;i++){
        const source=mesh.userData.sourceIndices[i];
        assert.equal(pane.getX(i),roles[source]);
        if(!parts[source][7])continue;
        if(source!==i)shifted=true;
        mesh.getMatrixAt(i,m);
        assert.deepEqual(m.elements.slice(12,15),parts[source].slice(0,3).map(Math.fround));
        active.add(source);
      }
      assert.equal(active.size,parts.filter(p=>p[7]).length);
    }
  }
  assert.ok(shifted,'la prueba debe cambiar de índice al menos un cristal');
});
