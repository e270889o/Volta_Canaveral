import test from 'node:test';
import assert from 'node:assert/strict';
import {controller} from './gamepad.js';

function device(index=0){
  return {connected:true,index,mapping:'standard',axes:[0,0,0,0],
    buttons:Array.from({length:17},()=>({pressed:false,value:0}))};
}

test('ignora deriva, normaliza diagonales y no repite acciones al cambiar de vista',()=>{
  const pad=device(),read=controller(()=>[null,pad]);
  pad.axes=[.1,-.1,.08,.08];
  const rest=read();
  assert.deepEqual([rest.x,rest.y,rest.turn,rest.tilt],[0,0,0,0]);
  pad.axes=[1,1,0,0];
  pad.buttons[0].pressed=true;
  const input=read();
  assert.ok(Math.abs(Math.hypot(input.x,input.y)-1)<1e-6);
  assert.ok(input.action);
  assert.equal(read().action,false);
  read(true);
  assert.equal(read().x,0);
  pad.axes.fill(0);pad.buttons[0].pressed=false;read();
  pad.buttons[0].pressed=true;
  assert.ok(read().action);
});

test('acepta otro mando, suelta los controles al desconectar y tolera API bloqueada',()=>{
  const a=device(),b=device(1);
  const read=controller(()=>[a,b]);
  a.buttons[12].pressed=true;
  assert.equal(read().y,-1);
  a.buttons[12].pressed=false;
  b.axes[2]=1;
  assert.equal(read().turn,1);
  b.connected=false;
  assert.equal(read().turn,0);
  a.connected=false;
  assert.equal(read().connected,false);
  assert.equal(controller(()=>{throw Error('denied');})().connected,false);
});

test('un mando sin asignación no confunde gatillos con cámara',()=>{
  const pad=device(),read=controller(()=>[pad]);
  pad.mapping='';
  pad.axes=[-1,0,-1,-1,0,0];
  const input=read();
  assert.deepEqual([input.x,input.turn,input.tilt],[-1,0,0]);
});

test('Thor con seis ejes sin mapa usa Z y RZ simultáneamente con el izquierdo',()=>{
  const pad=device(),read=controller(()=>[pad]);
  pad.mapping='';
  pad.axes=[0,0,0,0,0,0];
  read();
  pad.axes=[0,-1,1,0,0,0];
  assert.equal(read().turn,1);
  assert.equal(read().y,-1);
  pad.axes=[0,0,0,-1,0,0];
  assert.equal(read().tilt,-1);
  pad.axes=[0,0,0,0,1,-1];
  assert.equal(read().turn,0);
  assert.equal(read().tilt,0);
});
