import test from 'node:test';
import assert from 'node:assert/strict';
import { moveInDig } from './excavation.js';

test('la rampa desemboca en el área de visita y permite salir por la misma puerta',()=>{
  const q={x:0,y:6,z:0};
  const walk=(x,z,n)=>{
    for(let i=0;i<n;i++)if(!moveInDig(q,x,z))return false;
    return true;
  };
  assert.ok(walk(0,-.25,28));
  assert.ok(q.y<6&&q.y>1.65);
  assert.ok(walk(.25,0,45));
  assert.ok(q.x>1&&q.x<3,'la pared contiene al jugador');
  q.x=0;
  assert.ok(walk(0,-.25,130));
  assert.equal(q.y,1.65);
  assert.ok(q.z< -17&&q.z> -20,'la barrera protege la excavación');
  assert.ok(walk(.25,0,60));
  assert.ok(q.x<3.75,'no atravesar las cajas de la sala');
  q.x=0;
  assert.equal(walk(0,.25,160),false);
  assert.equal(q.y,6);
});
