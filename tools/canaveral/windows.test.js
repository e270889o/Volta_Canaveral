import test from 'node:test';
import assert from 'node:assert/strict';
import { stripedBlocks } from './striped-blocks.js';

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
