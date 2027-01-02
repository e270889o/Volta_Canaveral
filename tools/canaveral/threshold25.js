import * as T from 'three';
import {controller} from './gamepad.js';
import {storefronts} from './shops.js';
import {hardwareDisplay} from './hardware-display.js';
import {delibesFront} from './delibes.js';
import {thresholdGrade} from './threshold-grade.js';
import {instants,solar} from './solar.js';

const renderer=new T.WebGLRenderer({antialias:true});
document.body.prepend(renderer.domElement);
const scene=new T.Scene(), eye=new T.PerspectiveCamera(68,1,.05,110);
function resize(){
  eye.aspect=innerWidth/innerHeight;
  eye.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
}
resize();
window.addEventListener('resize',resize);
scene.background=new T.Color(0xbad7ee);
const sky=new T.HemisphereLight(0xfff8ea,0x928983,1.65);
scene.add(sky);
const sun=new T.DirectionalLight(0xfff4df,1.45);
sun.position.set(6,10,5);
scene.add(sun);
const parts=[];
function paint(w,h,draw){
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  draw(ctx,(color,...args)=>{ctx.fillStyle=color;ctx.fillRect(...args);});
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  return new T.MeshLambertMaterial({map});
}
let shop;
storefronts(scene,parts,paint,s=>{shop=s;});
const axis=shop.x+shop.door;
const pavement=thresholdGrade(axis);
// Mantener el frente del atlas hasta que la sala esté completa, también si falla.
const display=scene.children.find(o=>o.material?.map).material.clone();
hardwareDisplay(display,shop);
display.transparent=true;
display.depthWrite=false;
const placeholder=new T.Mesh(new T.PlaneGeometry(shop.w,3.04),display);
const uv=placeholder.geometry.attributes.uv;
for(let i=0;i<uv.count;i++){
  uv.setXY(i,(shop.u+shop.w*uv.getX(i))/40.96,(.62+3.04*uv.getY(i))/5.12);
}
placeholder.position.set(shop.x+shop.w/2,1.52,.04);
scene.add(placeholder);
eye.position.set(axis,1.65,5.4);
const opposite=delibesFront([],{wall(){}},new T.Group());
opposite.rotation.y=0;
opposite.position.set(0,0,1.55);
opposite.material=new T.MeshLambertMaterial();
scene.add(opposite);
// Exteriores de escala para ensayar el giro. Misma rasante a ambos lados.
parts.push([6.38,5.2,-.12,36.76,1.4,.24,0xefdebb],
  [0,-.14,32,100,.14,48,0x525355],[0,-.08,28,100,.16,15,0xbdb7a8]);
for(let i=-6;i<=6;i++){
  parts.push([i*5,.36,20,4.8,.72,.92,0x6a7645],[i*5,.45,6.6,1.55,.09,.43,0x976440]);
  for(const s of [-1,1])parts.push([i*5+s*.58,.22,6.6,.09,.44,.36,0x47474a]);
}
const slabs=paint(256,256,(_,rect)=>{
  rect('#b6b1a6',0,0,256,256);
  rect('#969187',0,0,256,4);
  rect('#969187',0,0,4,256);
});
slabs.map.wrapS=slabs.map.wrapT=T.RepeatWrapping;
slabs.map.repeat.set(100,16);
// Solo se subdivide la franja con relieve. Los extremos conservan el mismo UV.
const floor=new T.PlaneGeometry(100,8,58,32).rotateX(-Math.PI/2).translate(0,0,4);
const points=floor.attributes.position;
for(let i=0;i<points.count;i++){
  const j=i%59;
  const x=j===0?-50:j===58?50:axis+(j-29)*.25,z=points.getZ(i);
  points.setX(i,x);
  floor.attributes.uv.setX(i,(x+50)/100);
  const margin=T.MathUtils.smoothstep(z,6,8);
  const mask=1-T.MathUtils.smoothstep(Math.abs(x-axis),4,7);
  points.setY(i,pavement(x,z)*mask*(1-margin));
}
floor.computeVertexNormals();
scene.add(new T.Mesh(floor,slabs));
const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
parts.forEach(([x,y,z,w,h,d,c,rx=0],i)=>{
  batch.setMatrixAt(i,new T.Matrix4().makeRotationX(rx).scale(new T.Vector3(w,h,d)).setPosition(x,y,z));
  batch.setColorAt(i,new T.Color(c));
});
scene.add(batch);
const keys=new Set(),poll=controller();
let yaw=0,pitch=0,drag,room,loading=false,error=false;
let daylight=1;
const time=document.querySelector('input');
function refresh(){
  const [stamp]=instants('2025-10-15T'+time.value);
  if(!Number.isFinite(stamp))return;
  const {vector,elevation}=solar(stamp);
  daylight=T.MathUtils.smoothstep(elevation,-7,14);
  scene.background.setHex(0x121f32).lerp(new T.Color(0xbad7ee),daylight);
  sky.intensity=.26+1.39*daylight;
  sun.intensity=1.45*T.MathUtils.smoothstep(elevation,0,12);
  sun.position.fromArray(vector).applyAxisAngle(new T.Vector3(0,1,0),.601);
  room?.light(daylight);
}
time.oninput=refresh;
refresh();
const status=document.querySelector('output');
window.onkeydown=e=>{if(e.target!==time)keys.add(e.code);};
window.onkeyup=e=>keys.delete(e.code);
window.onblur=()=>{keys.clear();drag=null;};
for(const button of document.querySelectorAll('button')){
  button.onpointerdown=e=>{
    button.setPointerCapture(e.pointerId);
    keys.add(button.value);
  };
  button.onlostpointercapture=()=>keys.delete(button.value);
}
const canvas=renderer.domElement;
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId);
  drag={x:e.clientX,y:e.clientY,yaw,pitch};
};
canvas.onpointermove=e=>{
  if(!drag)return;
  yaw=drag.yaw+(e.clientX-drag.x)*.006;
  pitch=drag.pitch-(e.clientY-drag.y)*.006;
};
canvas.onlostpointercapture=()=>drag=null;
let last=performance.now();
function frame(now){
  const dt=Math.min(.05,(now-last)/1000);
  last=now;
  const p=eye.position;
  if(!loading && p.z<5){
    loading=true;
    import('./hardware-room.js').then(({hardwareRoom})=>{
      const space=new T.Group();
      room=hardwareRoom(space,shop);
      room.light(daylight);
      scene.add(space);
    }).catch(()=>{error=true;});
  }
  const pad=poll(document.hidden||!document.hasFocus());
  const axisKey=(a,b)=>Number(keys.has(a))-Number(keys.has(b));
  yaw+=(axisKey('ArrowRight','ArrowLeft')+pad.turn)*dt*2;
  pitch=T.MathUtils.clamp(pitch-pad.tilt*dt*1.6,-1.15,1.15);
  eye.rotation.set(pitch,-yaw,0,'YXZ');
  const f=axisKey('KeyW','KeyS')-pad.y,s=axisKey('KeyD','KeyA')+pad.x;
  const speed=dt*2.7/Math.max(1,Math.hypot(f,s));
  const x=p.x+(Math.sin(yaw)*f+Math.cos(yaw)*s)*speed;
  const z=p.z+(-Math.cos(yaw)*f+Math.sin(yaw)*s)*speed;
  const open=room?.update(p,dt)??0;
  if(room&&placeholder.visible){
    display.opacity=Math.max(0,display.opacity-dt*4);
    placeholder.visible=display.opacity>0;
  }
  const blocked=(u,v)=>room&&!placeholder.visible?room.blocked(u,v):v<.55||v>6||Math.abs(u-axis)>3;
  if(!blocked(x,p.z))p.x=x;
  if(!blocked(p.x,z))p.z=z;
  p.y=1.65+pavement(p.x,p.z);
  const zone=Math.abs(p.z)<.25?'Umbral':p.z>0?'Acera':'Interior provisional';
  status.dataset.eye=p.y.toFixed(4);
  status.dataset.x=(p.x-axis).toFixed(3);
  status.dataset.z=p.z.toFixed(3);
  status.dataset.display=placeholder.visible?'virtual':'sala';
  status.textContent=error?'No se pudo preparar la sala':zone+' · '+p.z.toFixed(2)+' m · '+(open>.79?'abierta':'automática');
  renderer.render(scene,eye);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
