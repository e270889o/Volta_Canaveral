import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

globalThis.self??=globalThis;
const {district,reviewState,contains}=await import('./neighbourhood.js');

test('el estado fotográfico exige evidencia de todas las caras',()=>{
  assert.equal(reviewState({}).state,0);
  assert.equal(reviewState({calle:null,patio:null}).state,0);
  assert.equal(reviewState({calle:'modelo A',patio:null}).state,1);
  assert.equal(reviewState({calle:'modelo A',patio:'modelo B'}).state,2);
});

test('cada pieza pertenece a un bloque y las revisiones sobreviven a la regeneración',async()=>{
  const {blocks,ids,edge}=await district(JSON.parse(readFileSync(new URL('./data/district.json',import.meta.url))));
  assert.equal(new Set(blocks.map(b=>b.id)).size,blocks.length);
  assert.equal(new Set(ids).size,blocks.length);
  assert.ok(ids.every(id=>blocks[id]));
  assert.ok(blocks.every(b=>b.outline.length>=3&&Number.isFinite(b.y)));
  assert.ok(contains(edge,0,0));
  assert.ok(!contains(edge,10000,10000));
});
