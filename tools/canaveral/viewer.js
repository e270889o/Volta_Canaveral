import { restoreStock } from './stock-shaders.js';
import { clock, trueNorth } from './solar.js';
import { optics } from './optics.js';
import { horizon } from './horizon.js';
import { FlatPaint } from '../../src/road/flat-paint.js';
import { crossingBars, roadMaterials } from './markings.js';
import { planting, lights } from './planting.js';
import { footway, tactile, KERB as kerbHeight } from './pavement.js';
import { crossOf, rampTiles, cutRamps, Kerbs } from '../../src/road/kerb.js';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { unpack } from '../../src/data.js';
import { Streets } from '../../src/streets.js';
import { archive, doorway } from './room.js';
import { fronts, shops25 } from './fronts.js';
import { quality } from './quality.js';
import { daylight, paving, townHeights } from './daylight.js';
import { signals } from './signals.js';
import { boulevard } from './boulevard.js';
import { avenue } from './avenue.js';
import { imperio } from './imperio.js';
import { delibesFront } from './delibes.js';

async function show() {
const loading=window.pilotLoading;
await loading.stage(2,'Preparando el visor 3D…');
restoreStock();
const data = JSON.parse(document.querySelector('#map').textContent);
// Volta stores indirect light in the alpha channel of its offscreen
// targets. Never let the browser composite that value as page transparency.
const display=document.createElement('canvas');
const context=display.getContext('webgl2',{alpha:false,antialias:true});
if(!context)throw new Error('WebGL 2 no disponible');
const renderer = new T.WebGLRenderer({canvas:display,context,antialias:true});
document.body.prepend(renderer.domElement);

renderer.setClearColor(0xe4ebe8);
const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 4000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI * .46;
controls.minZoom = .65;
controls.maxZoom = 8;
const sun = new T.DirectionalLight(0xfff5dd, 2.2);
sun.position.set(-450, 700, 300);
const film=optics(renderer,sun);
scene.add(sun, new T.HemisphereLight(0xd8ebff, 0xe7cdb5, 1.65));

const half = data.side / 2;
// Clip the display only. Preserve complete cadastral polygons in the source.
renderer.clippingPlanes = [[1,0],[-1,0],[0,1],[0,-1]].map(([x,z]) =>
  new T.Plane(new T.Vector3(x,0,z),half));
const plane = new T.Mesh(new T.PlaneGeometry(data.side, data.side), new T.MeshLambertMaterial({color:0xf9f7ee}));
// Separate the base from the street even with a 16-bit depth buffer
// and the long orthographic clipping range used by the map.
plane.position.y = -.15;
plane.rotation.x = -Math.PI / 2;
scene.add(plane);
const roads = new T.Group(), blocks = new T.Group();
scene.add(roads, blocks);
const decode = raw => unpack([new TextEncoder().encode(raw)],'canaveral');
const streetPack = await decode(data.streets);
const streets = new Streets(streetPack, streetPack.head);
const materials = [0x93c8c0,0x4c9f99,0x246e77].map(color => new T.MeshLambertMaterial({color}));
const surfaces = [[2,0x596568],[6,0xc0bbb3],[10,0xaac7a0],[14,0xd1bb93]];
await loading.stage(3,'Cargando texturas y pavimentos…');
const pavement=await paving(renderer,data.paving);
delete data.paving;
const {curbMaterial,paintMaterial}=roadMaterials();
const pathHeight=footway(), tactileSides=[];
const levels={2:0,6:kerbHeight,10:kerbHeight+.015,14:kerbHeight+.005};
const heights=townHeights(data.side);
const groundMaterials=new Map(surfaces.map(([layer,color])=>[layer,layer!==10?pavement(layer):new T.MeshLambertMaterial({color,side:T.DoubleSide})]));
const mapSurfaces=new Map(surfaces.map(([layer,color])=>[layer,
  new T.MeshLambertMaterial({color,side:T.DoubleSide})]));
const crossings = new Map();
const dress = fronts(), switchFronts = [], shopSigns = new T.Group();
const shops = [];
scene.add(shopSigns);
const trees = [], lamps = [];
const paint=new FlatPaint();
await loading.stage(4,'Construyendo calles y edificios…');
let lastYield=performance.now();
for (const [index,raw] of data.cells.entries()) {
  if(performance.now()-lastYield>70){
    await loading.stage(4,'Construyendo el barrio · zona '+(index+1)+' de '+data.cells.length);
    lastYield=performance.now();
  }
  const cell=await decode(raw);
  const {head, get, lines}=cell;
  const junctions=crossOf(cell);
  const ramps=rampTiles(junctions,head);
  for(const crossing of junctions)if(!crossing.far){
    for(const side of crossing.side)if(side && side.room>=1.15)tactileSides.push(side);
  }
  const drops=tile=>ramps.get(tile[0]+','+tile[1]);
  const kerbs=new Kerbs(), edges=lines('kerb');
  for(const tile of head.tiles){
    const cuts=drops(tile)||[];
    for(let i=tile[18];i<tile[18]+tile[19];i++)kerbs.add(edges.of(i),cuts);
  }
  if(kerbs.n)roads.add(kerbs.mesh(curbMaterial,kerbHeight));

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
      const [offset,n,first,count] = tile.slice(layer,layer+4);
      if(!count)continue;
      const x=tile[0]*head.tile,z=tile[1]*head.tile;
      const cuts=layer===6 && drops(tile);
      if(cuts){
        const points=Float32Array.from(v.subarray(2*offset,2*(offset+n)),value=>(value-2000)/100);
        const {pos,idx}=cutRamps(points,ix.subarray(first,first+count),cuts,x,z,kerbHeight);
        for(const i of idx)xyz.push(x+pos[3*i],pos[3*i+1],z+pos[3*i+2]);
      }else for(let i=first;i<first+count;i++){
        const k=2*(offset+ix[i]);
        xyz.push(x+(v[k]-2000)/100,levels[layer],z+(v[k+1]-2000)/100);
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    if(layer===6)pathHeight.add(g.attributes.position.array);
    const uv=[];
    for(let j=0;j<xyz.length;j+=3){
      const x=xyz[j], z=xyz[j+2];
      uv.push((x*.825+z*.565)/4.8,(z*.825-x*.565)/4.8);
    }
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();
    const surface=new T.Mesh(g,groundMaterials.get(layer));
    surface.userData.layer=layer;
    surface.receiveShadow=true;
    roads.add(surface);
  }
  for(const crossing of junctions){
    const {x,z,a,w}=crossing;
    crossings.set(x+','+z,[x,z,a,w]);
    if(!crossing.far)crossingBars(paint,crossing);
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
    heights.add(shape,h[i],mh[i]);
    const g = new T.ExtrudeGeometry(shape, {depth:h[i]-mh[i], bevelEnabled:false});
    g.rotateX(-Math.PI/2);
    const mesh = new T.Mesh(g,materials[h[i]<=10 ? 0 : h[i]<=20 ? 1 : 2]);
    mesh.position.y = mh[i];
    mesh.userData.height = h[i];
    switchFronts.push(dress(mesh,plot[i],ring.of(offsets[i])));
    blocks.add(mesh);
  }
}

roads.add(tactile(tactileSides));
const traffic=signals(crossings.values(),streets);
const plant=await planting(data.leafAtlas);
const avenueFront=avenue(),commercialFront=shops25();
shopSigns.add(imperio(streets,roads,pathHeight,kerbHeight,blocks,heights,pavement));
shopSigns.add(horizon(),traffic.group,delibesFront(shops,streets),commercialFront,avenueFront,
  boulevard(streets,data.hatch,data.furniture,kerbHeight,plant,tactileSides,paint,roads,pathHeight));
await loading.stage(5,'Calculando la luz y las sombras…');
heights.finish(shopSigns);
// Drain the incremental builder once for the static pilot.
const markings=new T.Group();
const showMarkings=document.querySelector('#roads');
roads.add(markings);
for(const _ of paint.build(paintMaterial,mesh=>markings.add(mesh))){}
plant(shopSigns,trees.map(({x,z,size})=>({x,z,y:pathHeight.height(x,z),scale:.86+size*.12})));
lights(scene,lamps,pathHeight);
// Keep the master transforms and palette, omit tiny trim, animated props
// and street shaders. The site crane already lives in the cadastral layer.
const overview=new T.Group();
shopSigns.updateMatrixWorld(true);
shopSigns.traverse(obj=>{
  if(!obj.isInstancedMesh || obj.geometry.type!=='BoxGeometry' || !obj.instanceColor)return;
  const matrix=new T.Matrix4(),scale=new T.Vector3(),color=new T.Color(),indices=[];
  for(let i=0;i<obj.count;i++){
    obj.getMatrixAt(i,matrix);
    scale.setFromMatrixScale(matrix);
    if(Math.max(scale.x,scale.z)>=.68 && (scale.y>=.48 || Math.min(scale.x,scale.z)>=.7))indices.push(i);
  }
  if(!indices.length)return;
  const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),indices.length);
  indices.forEach((i,j)=>{
    obj.getMatrixAt(i,matrix);
    batch.setMatrixAt(j,matrix.premultiply(obj.matrixWorld));
    obj.getColorAt(i,color);
    batch.setColorAt(j,color);
  });
  overview.add(batch);
});
scene.add(overview);
const setDaylight=daylight(renderer,scene,sun,roads);
const graphics=quality(scene,renderer,setDaylight);
const canvas = renderer.domElement;
const start = new T.Vector3(data.start.x, 0, data.start.z);
const archiveExit = new T.Vector3(data.archiveExit.x,0,data.archiveExit.z);
const pin = document.querySelector('#pin');
const locationDot=document.querySelector('#location');
const go=document.querySelector('#go');
function jump(point,angle){
  inside=false;
  started=true;
  eye.position.copy(point);
  eye.position.y=1.65+pathHeight.height(point.x,point.z);
  yaw=angle;
  pitch=.145;
  document.querySelector('#solar').open=false;
  walkMode(true);
}
const landmarks=[];
function destination(name,point,angle,label=document.createElement('button')){
  if(label!==pin){
    label.className='landmark';
    label.textContent=name;
    pin.before(label);
    landmarks.push({point,label});
  }
  label.onclick=()=>jump(point,angle);
  label.title=name;
  const option=new Option(name,String(go.options.length));
  go.add(option);
  option.jump=label.onclick;
}
go.onchange=()=>{
  const selected=go.selectedOptions[0];
  go.selectedIndex=0;
  go.blur();
  selected.jump?.();
};
destination('Inicio · Ferrokey',start,data.start.yaw,pin);
// Search only within the sidewalk strip alongside each surveyed frontage.
function sidewalk(name,front,u,v,side,angle){
  for(const d of [2.4,1.9,2.9,1.4,3.4,1,4])for(const offset of [0,.8,-.8,1.6,-1.6]){
    const p=front.localToWorld(new T.Vector3(u+offset,0,v+side*d));
    if(![[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4]].every(([x,z])=>pathHeight.height(p.x+x,p.z+z)>.07))continue;
    const test=p.clone();
    streets.resolve(test,.5);
    if(test.distanceTo(p)>.01)continue;
    destination(name,p,angle);
    return;
  }
}
sidewalk('Pasaje · Delibes',avenueFront,-41.5,54,-1,Math.PI+.601);
sidewalk('Edificio en obras',avenueFront,91,0,1,.601);
sidewalk('Alto del Esparragal',avenueFront,-112,54,-1,Math.PI+.601);
sidewalk('Pasaje · Imperio Argentina',avenueFront,-41.5,194,1,.601);
for(const front of [avenueFront,commercialFront])for(const {name,point} of front.userData.shops){
  if(name==='Ferrokey')continue;
  const south=point.z>30;
  sidewalk(name,front,point.x,point.z,south?-1:1,south?Math.PI+.601:.601);
}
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
    eye.position.copy(archiveExit);
    eye.position.y = 1.65+pathHeight.height(archiveExit.x,archiveExit.z);
    yaw = Math.PI+.601;
    pitch = 0;
  } else {
    found = true;
    room.star.visible = false;
  }
}
prompt.onclick = interact;
let frame, started = false;
function walkMode(on,plan=false) {
  cancelAnimationFrame(frame);
  walking = on;
  // Finish the west-facing vista across Imperio Argentina outside the walkable square.
  renderer.clippingPlanes[0].constant=half+(on?75:0);
  renderer.setClearColor(on ? 0xb9dbef : 0xe4ebe8);
  film.reset();
  graphics.mode(on);
  document.body.classList.toggle('walking',on);
  if (sources.getAttribute('aria-expanded') === 'true') sources.click();
  prompt.hidden = true;
  opening = hinge.rotation.y = 0;
  door.visible = on;
  for(const surface of roads.children){
    const layer=surface.userData.layer;
    if(layer)surface.material=(on?groundMaterials:mapSurfaces).get(layer);
  }
  markings.visible=on || showMarkings.checked;
  overview.visible=!on && !plan;
  document.querySelector('#heights').hidden=!plan;
  document.querySelector('#info').textContent=plan?'Selecciona un volumen':'Pulsa un destino para ir a pie';
  shopSigns.visible = on;
  for (const change of switchFronts) change(!plan);
  controls.enabled = !on;
  pin.hidden = document.querySelector('#legend').hidden = on;
  document.querySelector('#help').hidden = !on;
  document.querySelector('#walk').textContent = on ? 'Mapa' : started ? 'Continuar' : 'A pie';
  stopInput();
  if (!on) return;
  if (!started) {
    eye.position.copy(start);
    eye.position.y = 1.65+pathHeight.height(start.x,start.z);
    yaw = data.start.yaw;
    pitch = .145;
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
    film.draw(scene,eye,graphics.index);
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
  // Keep the inner half of the stick precise, then ramp up to 7 m/s.
  const strength = Math.hypot(forward,side);
  const boost = T.MathUtils.smoothstep(strength,.5,1);
  const speed = (3.5+3.5*boost)*dt/Math.max(1,strength);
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
    p.y=T.MathUtils.damp(p.y,1.65+pathHeight.height(p.x,p.z),22,dt);
  }
  eye.rotation.set(pitch,-yaw,0,'YXZ');
  const address = streets.where(p.x,p.z,s,-c);
  const u=(p.x+92.79)*.825+(p.z+53.374)*.565,v=(p.z+53.374)*.825-(p.x+92.79)*.565;
  const passage=Math.abs(u+41.5)<5.5 && v>55 && v<194;
  street.textContent = (passage?'Pasaje Delibes – Imperio Argentina':address.street || 'El Cañaveral')+' · '+Math.round(Math.hypot(p.x-start.x,p.z-start.z))+' m del inicio';
  if (inside) street.textContent = 'Archivo ficticio · '+(found?'Secreto descubierto: la estrella del barrio':'Busca una luz entre los libros');
  const label = action();
  prompt.hidden = !label;
  prompt.textContent = (touch.matches ? '' : 'E · ')+label;
  if(inside) graphics.reset();
  else graphics.update(now,eye.position,eye);
  if(inside){film.reset();renderer.render(room.scene,eye);}
  else film.draw(scene,eye,graphics.index);
  frame = requestAnimationFrame(step);
}
window.addEventListener('keydown', e => {
  if (!walking || e.target.matches?.("input,select")) return;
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
function mapPosition(){
  if(inside)return archiveExit;
  return started ? eye.position.clone().setY(0) : start;
}
let preparing=true;
function draw() {
  if (walking || preparing) return;
  renderer.render(scene,camera);
  const w=canvas.clientWidth,h=canvas.clientHeight;
  function project(point,el){
    const p=point.clone().project(camera);
    const x=(p.x+1)*w/2,y=(1-p.y)*h/2;
    el.style.left=x+'px';
    el.style.top=y+'px';
    return {x,y};
  }
  const origin=project(start,pin);
  const here=project(mapPosition(),locationDot);
  locationDot.hidden=!started;
  pin.hidden=started && Math.abs(origin.x-here.x)<103 && here.y<origin.y-2 && here.y>origin.y-49;
  const panels=['#legend','#graphics','#tools','nav','header'].map(selector=>
    document.querySelector(selector).getBoundingClientRect()).filter(r=>r.width);
  const occupied=started?[{...here,width:22}]:[];
  for(const {point,label} of landmarks){
    const {x,y}=project(point,label);
    const width=18+6.6*label.textContent.length;
    const crowded=x<width/2 || x>w-width/2 ||
      occupied.some(p=>Math.abs(p.x-x)<(p.width+width)/2+4 && Math.abs(p.y-y)<40);
    label.classList.toggle('dot',crowded);
    const size=crowded?32:width;
    label.hidden=camera.zoom<1 || x<size/2 || x>w-size/2 || y<126 || y>h-95 ||
      panels.some(r=>x+size/2>r.left && x-size/2<r.right && y+17>r.top && y-17<r.bottom) ||
      (!pin.hidden && Math.abs(origin.x-x)<64+size/2 && y>origin.y-59 && y<origin.y+8) ||
      occupied.some(p=>Math.abs(p.x-x)<(p.width+size)/2+2 && Math.abs(p.y-y)<35);
    if(!label.hidden)occupied.push({x,y,width:size});
  }
}
function resize() {
  const w=canvas.clientWidth,h=canvas.clientHeight;
  if(!w||!h)return;
  const scale = half * 1.52 / Math.min(w,h);
  eye.aspect = w/h;
  eye.updateProjectionMatrix();
  Object.assign(camera, {left:-w*scale, right:w*scale, top:h*scale, bottom:-h*scale});
  camera.updateProjectionMatrix();
  renderer.setSize(w,h,false);
  draw();
}
function reset(plan, focus = false) {
  walkMode(false,plan);
  controls.target.set(0,0,0);
  if (focus) controls.target.copy(mapPosition());
  camera.position.set(plan ? -trueNorth[0]*.01 : -165, 680, plan ? -trueNorth[2]*.01 : 825).add(controls.target);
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
// Mobile browsers can settle on the new viewport several frames after a turn.
let pendingResize;
function scheduleResize(){
  stopInput();
  cancelAnimationFrame(pendingResize);
  pendingResize=requestAnimationFrame(resize);
}
window.addEventListener('resize',scheduleResize);
window.visualViewport?.addEventListener('resize',scheduleResize);
window.screen.orientation?.addEventListener('change',scheduleResize);
new ResizeObserver(scheduleResize).observe(canvas);
document.querySelector('#iso').onclick = () => reset(false);
document.querySelector('#plan').onclick = () => reset(true);
document.querySelector('#quality').addEventListener('change',draw);
showMarkings.onchange = () => {markings.visible=walking || showMarkings.checked; draw();};
const ray = new T.Raycaster();
canvas.addEventListener('click', e => {
  if (walking) return;
  const rect=canvas.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),camera);
  const hit = ray.intersectObjects(blocks.children,false).find(({point}) =>
    Math.abs(point.x) <= half && Math.abs(point.z) <= half);
  const info = document.querySelector('#info');
  if (!hit) {info.textContent = 'Selecciona un volumen'; return;}
  info.textContent = 'Altura estimada · '+hit.object.userData.height.toFixed(1)+' m';
});
await loading.stage(6,'Dibujando la primera vista…');
resize();
clock(state=>{
  setDaylight.time(state);
  film.reset();
  draw();
});
const firstWalk=matchMedia('(pointer: coarse)').matches;
if(firstWalk)walkMode(true);
else reset(false,true);
preparing=false;
if(!firstWalk)draw();
// The walking loop submitted its first frame before the second callback.
requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(renderer.getContext().isContextLost())loading.fail();
  else loading.ready();
}));
}
show().catch(error => {
  window.pilotLoading?.fail();
  throw error;
});
