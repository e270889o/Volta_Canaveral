import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { unpack } from '../../src/data.js';
import { Streets } from '../../src/streets.js';
import { archive, doorway } from './room.js';
import { fronts, shops25 } from './fronts.js';
import { quality } from './quality.js';
import { daylight, paving } from './daylight.js';
import { signals } from './signals.js';
import { boulevard } from './boulevard.js';
import { avenue } from './avenue.js';
import { delibesFront } from './delibes.js';

async function show() {
const data = JSON.parse(document.querySelector('#map').textContent);
const renderer = new T.WebGLRenderer({ antialias: true });
document.body.prepend(renderer.domElement);

renderer.setClearColor(0xe4ebe8);
const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI * .46;
controls.minZoom = .65;
controls.maxZoom = 8;
const sun = new T.DirectionalLight(0xfff5dd, 2.2);
sun.position.set(-450, 700, 300);
scene.add(sun, new T.HemisphereLight(0xffffff, 0xb9c6cb, 1.8));

const half = data.side / 2;
// Clip the display only. Preserve complete cadastral polygons in the source.
renderer.clippingPlanes = [[1,0],[-1,0],[0,1],[0,-1]].map(([x,z]) =>
  new T.Plane(new T.Vector3(x,0,z),half));
const plane = new T.Mesh(new T.PlaneGeometry(data.side, data.side), new T.MeshBasicMaterial({color:0xf9f7ee}));
plane.rotation.x = -Math.PI / 2;
scene.add(plane);
const roads = new T.Group(), blocks = new T.Group();
scene.add(roads, blocks);
const decode = raw => unpack([new TextEncoder().encode(raw)],'canaveral');
const streetPack = await decode(data.streets);
const streets = new Streets(streetPack, streetPack.head);
const materials = [0x93c8c0,0x4c9f99,0x246e77].map(color => new T.MeshLambertMaterial({color}));
const surfaces = [[2,0x596568],[6,0xe2ddd2],[10,0xaac7a0],[14,0xd1bb93]];
const groundMaterials=new Map(surfaces.map(([layer,color])=>[layer,layer===2||layer===6?paving(layer):new T.MeshLambertMaterial({color,side:T.DoubleSide})]));
const crossings = new Map();
const dress = fronts(), switchFronts = [], shopSigns = new T.Group();
const shops = [];
scene.add(shopSigns);
const trees = [], lamps = [];
const stripe = new T.BoxGeometry(3,.01,.45);
const white = new T.MeshBasicMaterial({color:0xf8f4e3});
for (const raw of data.cells) {
  const {head, get, lines} = await decode(raw);

  shops.push(head.shops);
  const plot = get('plot');
  const pts = get('pts');
  for (let i=0; i<pts.length; i+=6) {
    const kind = streetPack.head.kinds[pts[i]];
    if (kind !== 'tree' && kind !== 'lamp') continue;
    const x = pts[i+1], z = pts[i+2];
    if (Math.abs(x)>half || Math.abs(z)>half) continue;
    (kind==='tree' ? trees : lamps).push({x,z,angle:pts[i+3],size:pts[i+5]%10});
  }
  const v = get('v'), ix = get('i');
  for (const [layer] of surfaces) {
    const xyz = [];
    for (const tile of head.tiles) {
      const [offset,,first,count] = tile.slice(layer,layer+4);
      for (let i=first; i<first+count; i++) {
        const k = 2*(offset + ix[i]);
        xyz.push(tile[0]*head.tile + (v[k]-2000)/100, .02,
                 tile[1]*head.tile + (v[k+1]-2000)/100);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    const uv=[];
    for(let j=0;j<xyz.length;j+=3){
      const x=xyz[j], z=xyz[j+2];
      uv.push((x*.825+z*.565)/4.8,(z*.825-x*.565)/4.8);
    }
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    const surface=new T.Mesh(g,groundMaterials.get(layer));
    surface.receiveShadow=true;
    roads.add(surface);
  }
  const cross = get('cross');
  for (let i=0; i<cross.length; i+=5) {
    const [x,z,a,w] = cross.subarray(i,i+4);
    const key = x+','+z;
    if (crossings.has(key)) continue;
    crossings.set(key,[x,z,a,w]);
    for (let o=.55-w/2; o<w/2-.2; o+=.95) {
      const mesh = new T.Mesh(stripe,white);
      mesh.position.set(x-Math.sin(a)*o,.05,z+Math.cos(a)*o);
      mesh.rotation.y = -a;
      roads.add(mesh);
    }
  }
  const ring = lines('ring'), offsets = get('rings'), h = get('h'), mh = get('mh');
  for (let i=0; i<head.own; i++) {
    const shape = new T.Shape();
    for (let j=offsets[i]; j<offsets[i+1]; j++) {
      const path = j===offsets[i] ? shape : new T.Path();
      const p = ring.of(j);
      path.moveTo(p[0],-p[1]);
      for (let k=2; k<p.length; k+=2) path.lineTo(p[k],-p[k+1]);
      if (path !== shape) shape.holes.push(path);
      if (mh[i] < 2) for (let k=0, prev=p.length-2; k<p.length; prev=k,k+=2)
        streets.wall(p[prev],p[prev+1],p[k],p[k+1]);
    }
    const g = new T.ExtrudeGeometry(shape, {depth:h[i]-mh[i], bevelEnabled:false});
    g.rotateX(-Math.PI/2);
    const mesh = new T.Mesh(g,materials[h[i]<=10 ? 0 : h[i]<=20 ? 1 : 2]);
    mesh.position.y = mh[i];
    mesh.userData.height = h[i];
    switchFronts.push(dress(mesh,plot[i],ring.of(offsets[i])));
    blocks.add(mesh);
  }
}

const traffic=signals(crossings.values(),streets);
shopSigns.add(traffic.group,delibesFront(shops),shops25(),avenue(),boulevard(streets,data.hatch));

// Each repeated element uses one draw call across all four cells.
function instances(items, geometry, color, place) {
  const batch = new T.InstancedMesh(geometry,new T.MeshLambertMaterial({color}),items.length);
  items.forEach((item,i)=>{
    const obj = new T.Object3D();
    obj.position.set(item.x,0,item.z);
    place(obj,item);
    obj.updateMatrix();
    batch.setMatrixAt(i,obj.matrix);
  });
  scene.add(batch);
}
instances(trees,new T.CylinderGeometry(.09,.16,3,7),0x6a4833,obj=>obj.position.y=1.5);
instances(trees,new T.IcosahedronGeometry(1,1),0x689542,(obj,{size,x})=>{
  const radius = 1+size*.45;
  obj.position.y = 2.4+radius;
  obj.scale.set(radius,radius*1.25,radius);
  obj.rotation.y=x;
});
instances(lamps,new T.CylinderGeometry(.055,.105,6,7),0x34434a,obj=>obj.position.y=3);
instances(lamps,new T.BoxGeometry(.32,.14,1.3),0x37484e,(obj,{angle})=>{
  obj.position.y = 6;
  obj.rotation.y = -angle;
  obj.translateZ(-.55);
});
const setDaylight=daylight(renderer,scene,sun,roads);
const graphics=quality(shopSigns,renderer,setDaylight);
const canvas = renderer.domElement;
const start = new T.Vector3(data.start.x, 0, data.start.z);
const pin = document.querySelector('#pin');
const eye = new T.PerspectiveCamera(68,innerWidth/innerHeight,.08,1200);
const keys = new Set();
const street = document.querySelector('#street');
let walking = false, yaw, pitch, drag, last;
const {frame:door, hinge} = doorway(scene,-91.91,-54.65,-.601);
let opening = 0;
const prompt = document.querySelector('#action');
const touch = matchMedia('(any-pointer: coarse)');
const sources = document.querySelector('#sources');
sources.onclick = () => sources.setAttribute('aria-expanded',document.querySelector('footer').classList.toggle('open'));
function stick(id) {
  const pad = document.getElementById(id);
  const knob = pad.firstElementChild;
  const axis = new T.Vector2();
  let pointer = null;
  function update(e) {
    if (pointer !== e.pointerId) return;
    const rect = pad.getBoundingClientRect(), radius = rect.width*.28;
    axis.set(e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2);
    axis.divideScalar(radius).clampLength(0,1);
    if (axis.lengthSq()<.01) axis.set(0,0);
    knob.style.transform = `translate(${axis.x*radius}px,${axis.y*radius}px)`;
  }
  function release(e) {
    if (e && pointer !== e.pointerId) return;
    pointer = null;
    axis.set(0,0);
    knob.style.transform = '';
  }
  pad.onpointerdown = e => {
    if (pointer !== null) return;
    pointer = e.pointerId;
    pad.setPointerCapture(pointer);
    update(e);
  };
  pad.onpointermove = update;
  pad.onpointerup = pad.onpointercancel = pad.onlostpointercapture = release;
  return {axis,release};
}
const move = stick('move'), look = stick('look');
function stopInput() {
  move.release();
  look.release();
  keys.clear();
  drag = null;
}
let room, inside = false, found = false;
function action() {
  const p = eye.position;
  if (!inside) return Math.hypot(p.x-door.position.x,p.z-door.position.z) < 2.4 ? 'Entrar' : '';
  if (Math.hypot(p.x,p.z-4.84)<2) return 'Volver a la avenida';
  return !found && Math.hypot(p.x,p.z+4.3)<1.9 ? 'Examinar el destello' : '';
}
function interact() {
  if (!walking || opening || !action()) return;
  stopInput();
  if (!inside) {
    room ??= archive();
    opening = performance.now();
  } else if (eye.position.z > 0) {
    inside = false;
    eye.position.copy(start);
    eye.position.y = 1.65;
    yaw = Math.PI+.601;
    pitch = 0;
  } else {
    found = true;
    room.star.visible = false;
  }
}
prompt.onclick = interact;
let frame, started = false;
function walkMode(on) {
  cancelAnimationFrame(frame);
  walking = on;
  renderer.setClearColor(on ? 0xb9dbef : 0xe4ebe8);
  graphics.mode(on);
  document.body.classList.toggle('walking',on);
  if (sources.getAttribute('aria-expanded') === 'true') sources.click();
  prompt.hidden = true;
  opening = hinge.rotation.y = 0;
  door.visible = on;
  shopSigns.visible = on;
  for (const change of switchFronts) change(on);
  controls.enabled = !on;
  pin.hidden = document.querySelector('#legend').hidden = on;
  document.querySelector('#help').hidden = !on;
  document.querySelector('#walk').textContent = on ? 'Mapa' : started ? 'Continuar' : 'A pie';
  stopInput();
  if (!on) return;
  if (!started) {
    eye.position.copy(start);
    eye.position.y = 1.65;
    yaw = .601;
    pitch = .05;
    started = true;
  }
  last = performance.now();
  frame = requestAnimationFrame(step);
}
function step(now) {
  if (!walking) return;
  if (!inside) traffic.update(now);
  if (opening) {
    const t = T.MathUtils.clamp((now-opening)/450,0,1);
    hinge.rotation.y = -1.35*t*t*(3-2*t);
    prompt.hidden = true;
    renderer.render(scene,eye);
    if (t === 1) {
      opening = hinge.rotation.y = 0;
      inside = true;
      eye.position.set(0,1.65,3.55);
      yaw = pitch = 0;
      last = now;
    }
    frame = requestAnimationFrame(step);
    return;
  }
  const dt = Math.min(.05,(now-last)/1000);
  last = now;
  const down = (...codes) => Number(codes.some(c => keys.has(c)));
  yaw += (down('ArrowRight')-down('ArrowLeft'))*dt*1.7;
  yaw += look.axis.x*dt*2.2;
  pitch = T.MathUtils.clamp(pitch-look.axis.y*dt*1.6,-1.2,1.2);
  const forward = down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-move.axis.y;
  const side = down('KeyD')-down('KeyA')+move.axis.x;
  const speed = 3.5*dt/Math.max(1,Math.hypot(forward,side));
  const s = Math.sin(yaw), c = Math.cos(yaw), p = eye.position;
  p.x += (s*forward+c*side)*speed;
  p.z += (-c*forward+s*side)*speed;
  if (inside) {
    p.x = T.MathUtils.clamp(p.x,-3.15,3.15);
    p.z = T.MathUtils.clamp(p.z,-3.95,4.25);
    room.star.rotation.y = now*.002;
  } else {
    streets.resolve(p,.35);
    p.clampScalar(-half+1,half-1);
  }
  eye.rotation.set(pitch,-yaw,0,'YXZ');
  const address = streets.where(p.x,p.z,s,-c);
  street.textContent = (address.street || 'El Cañaveral')+' · '+Math.round(Math.hypot(p.x-start.x,p.z-start.z))+' m del inicio';
  if (inside) street.textContent = 'Archivo ficticio · '+(found?'Secreto descubierto: la estrella del barrio':'Busca una luz entre los libros');
  const label = action();
  prompt.hidden = !label;
  prompt.textContent = (touch.matches ? '' : 'E · ')+label;
  if(inside) graphics.reset();
  else graphics.update(now,eye.position);
  renderer.render(inside ? room.scene : scene,eye);
  frame = requestAnimationFrame(step);
}
window.addEventListener('keydown', e => {
  if (!walking) return;
  if (e.code === 'KeyE' && !e.repeat) interact();
  if (e.code === 'Escape') reset(false,true);
  else keys.add(e.code);
});
window.addEventListener('keyup', e => keys.delete(e.code));
window.addEventListener('blur', stopInput);
document.addEventListener('visibilitychange', stopInput);
canvas.addEventListener('pointerdown', e => {
  if (!walking) return;
  canvas.setPointerCapture(e.pointerId);
  drag = {x:e.clientX,y:e.clientY,yaw,pitch};
});
canvas.addEventListener('pointermove', e => {
  if (!drag) return;
  yaw = drag.yaw+(e.clientX-drag.x)*.005;
  pitch = T.MathUtils.clamp(drag.pitch-(e.clientY-drag.y)*.005,-1.2,1.2);
});
canvas.addEventListener('lostpointercapture', () => drag = null);
document.querySelector('#walk').onclick = () => walking ? reset(false,true) : walkMode(true);
function draw() {
  if (walking) return;
  renderer.render(scene,camera);
  const p = start.clone().project(camera);
  pin.style.left = (p.x + 1) * 50 + '%';
  pin.style.top = (1 - p.y) * 50 + '%';
}
function resize() {
  const w = innerWidth, h = innerHeight, scale = half * 1.52 / Math.min(w,h);
  eye.aspect = w/h;
  eye.updateProjectionMatrix();
  Object.assign(camera, {left:-w*scale, right:w*scale, top:h*scale, bottom:-h*scale});
  camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
  draw();
}
function reset(plan, focus = false) {
  walkMode(false);
  controls.target.set(0,0,0);
  if (focus) controls.target.copy(start);
  camera.position.set(plan ? 0 : -165, 680, plan ? .01 : 825).add(controls.target);
  camera.zoom = focus ? 3.8 : plan ? 1.12 : innerWidth > 900 ? 1.32 : 1.08;
  camera.updateProjectionMatrix();
  controls.update();
  draw();
}
controls.addEventListener('change',draw);
document.querySelector('#start').onclick = () => {
  started = inside = false;
  reset(false,true);
  if (touch.matches) walkMode(true);
};
window.addEventListener('resize',() => { stopInput(); resize(); });
document.querySelector('#iso').onclick = () => reset(false);
document.querySelector('#plan').onclick = () => reset(true);
document.querySelector('#quality').addEventListener('change',draw);
document.querySelector('#roads').onchange = e => {roads.visible=e.target.checked; draw();};
const ray = new T.Raycaster();
canvas.addEventListener('click', e => {
  if (walking) return;
  ray.setFromCamera(new T.Vector2(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight),camera);
  const hit = ray.intersectObjects(blocks.children,false).find(({point}) =>
    Math.abs(point.x) <= half && Math.abs(point.z) <= half);
  const info = document.querySelector('#info');
  if (!hit) {info.textContent = 'Selecciona un volumen'; return;}
  info.textContent = 'Altura estimada · '+hit.object.userData.height.toFixed(1)+' m';
});
resize();
reset(false,true);
if (matchMedia('(pointer: coarse)').matches) walkMode(true);
}
show().catch(error => {
  document.querySelector('#info').textContent = 'No se pudo cargar el mapa';
  throw error;
});
