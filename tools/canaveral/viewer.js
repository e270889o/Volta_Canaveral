import { restoreStock } from './stock-shaders.js';
import { measure, multiDraw } from './measure.js';
import { groupBlocks } from './sectors.js';
import {pavingArrays} from './paving-array.js';
import {timetable} from './transit.js';
import {fieldSession} from './field.js';
import { visibility } from './visibility.js';
import { weather } from './weather.js';
import { mobility } from './mobility.js';
import AmbienceWorker from './ambience-worker.js?worker&inline';
import DetailWorker from './detail-worker.js?worker&inline';
import DistrictWorker from './district-worker.js?worker&inline';
import RoadWorker from './road-worker.js?worker&inline';
import {trafficClock} from './traffic-clock.js';
import { clock, trueNorth } from './solar.js';
import {controller,steerMap} from './gamepad.js';
import { mapTouch } from './map-touch.js';
import { grade, drape, roadQueue, settleBlock, settleObjects, bounds, datum } from './terrain.js';
import {places} from './places.js';
import { districtTerrain,terrainSectors,outerTerrain } from './district-terrain.js';
import {pedestrians} from './pedestrians.js';
import { optics } from './optics.js';
import { district, contains, housing } from './neighbourhood.js';
import { FlatPaint } from '../../src/road/flat-paint.js';
import { crossingBars, roadMaterials } from './markings.js';
import { planting, lights } from './planting.js';
import { footway, tactile, KERB as kerbHeight } from './pavement.js';
import { crossOf, rampTiles, cutRamps, Kerbs } from '../../src/road/kerb.js';
import * as T from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { unpack,packOf } from '../../src/data.js';
import { Streets } from '../../src/streets.js';
import {excavation,gate} from './excavation.js';
import {shopVisits} from './shop-visit.js';
import { archive, doorway } from './room.js';
import { fronts, shops25 } from './fronts.js';
import { quality, profiles } from './quality.js';
import { inspector } from './inspector.js';
import { daylight, paving, townHeights } from './daylight.js';
import { signals } from './signals.js';
import { boulevard } from './boulevard.js';
import { avenue } from './avenue.js';
import { imperio } from './imperio.js';
import { delibesFront } from './delibes.js';
import {surfaceReady} from './room-surfaces.js';

async function show() {
const loading=window.pilotLoading;
await loading.stage(2,'Preparando el visor 3D…');
restoreStock();
const data = JSON.parse(document.querySelector('#map').textContent);
document.querySelector('#map').remove();
const imageURL=raw=>data.external?raw:'data:image/webp;base64,'+raw;
// Volta stores indirect light in the alpha channel of its offscreen
// targets. Never let the browser composite that value as page transparency.
const display=document.createElement('canvas');
const context=display.getContext('webgl2',{alpha:false,antialias:true});
if(!context)throw new Error('WebGL 2 no disponible');
const renderer = new T.WebGLRenderer({canvas:display,context,antialias:true});
document.body.prepend(renderer.domElement);

renderer.setClearColor(0xe4ebe8);
const scene = new T.Scene(), camera = new T.OrthographicCamera(-1, 1, 1, -1, 1, 16000);
const sources3D=new Map();
const field=__FIELD__?fieldSession():null;
const bench=__BENCH__?measure(renderer,data.start,scene,sources3D,field):null;
bench?.mark('context');
const controls = new OrbitControls(camera, renderer.domElement);
controls.maxPolarAngle = Math.PI * .46;
controls.minZoom = .065;
controls.maxZoom = 24;
controls.screenSpacePanning=false;
controls.zoomToCursor=true;
const sun = new T.DirectionalLight(0xfff5dd, 2.2);
sun.position.set(-450, 700, 300);
const film=optics(renderer,sun);
scene.add(sun, new T.HemisphereLight(0xd8ebff, 0xe7cdb5, 1.65));

const half = data.side / 2;
const houses=housing(scene,sources3D,__STREAM__?()=>new DetailWorker():null,film.release,
  {horizon:__HORIZON__,dither:__DITHER__});
const plane = new T.Mesh(new T.PlaneGeometry(data.side, data.side,data.side/8,data.side/8), new T.MeshLambertMaterial({color:0xf9f7ee}));
// Separate the base from the street even with a 16-bit depth buffer
// and the long orthographic clipping range used by the map.
plane.position.y = -.15;
plane.rotation.x = -Math.PI / 2;
scene.add(plane);
plane.receiveShadow=true;
drape(plane);
const roads = new T.Group(), blocks = new T.Group();
scene.add(roads, blocks);
const decode=raw=>raw.head?packOf(raw.buffer,raw.head,raw.base):
  unpack([typeof raw==='string'?new TextEncoder().encode(raw):raw],'canaveral');
await loading.stage(3,'Cargando texturas y pavimentos…');
const land=new T.MeshLambertMaterial({color:0xb6c4a0,side:T.DoubleSide});
async function loadModels(){
  if(!data.models)return;
  const response=await fetch(data.models);
  if(!response.ok)throw Error('Mobiliario HTTP '+response.status);
  const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
  const {hatch,furniture}=await new Response(stream).json();
  data.hatch=hatch;
  data.furniture=furniture;
  bench?.mark('models');
}
const [area,pavement,rim,leafImage,people]=await Promise.all([
  district(data.district,data.external,__STREAM__?()=>new DistrictWorker():null).then(area=>{
    bench?.mark(area.streets.head?'worker':'district');
    return area;
  }),
  paving(renderer,data.paving.map(imageURL),data.pavingSize,
    __KTX__?pavingArrays(renderer,data.arrays,data.pavingSize):null).then(material=>{
    bench?.mark('paving');
    return material;
  }),
  data.rim?outerTerrain(data.rim,land):null,
  new T.ImageLoader().loadAsync(imageURL(data.leafAtlas)).then(image=>{
    bench?.mark('leafImage');
    return image;
  }),
  __TRAFFIC__?pedestrians(data.walkers):null,
  loadModels()
]);
delete data.walkers;
delete data.district;
delete data.paving;
delete data.arrays;
delete data.rim;
delete data.models;
delete data.leafAtlas;
const streetPack = await decode(area.streets);
delete area.streets;
const streets = new Streets(streetPack, streetPack.head);
const materials = [0x93c8c0,0x4c9f99,0x246e77].map(color => new T.MeshLambertMaterial({color}));
const surfaces = [[2,0x596568],[6,0xc0bbb3],[10,0xaac7a0],[14,0xd1bb93]];
const {curbMaterial,paintMaterial}=roadMaterials();
const pathHeight=footway(), tactileSides=[];
const levels={2:0,6:kerbHeight,10:kerbHeight+.015,14:kerbHeight+.005};
const heights=townHeights(data.side);
const groundMaterials=new Map(surfaces.map(([layer,color])=>[layer,layer!==10?pavement(layer):new T.MeshLambertMaterial({color,side:T.DoubleSide})]));
const mapSurfaces=new Map(surfaces.map(([layer,color])=>[layer,
  new T.MeshLambertMaterial({color,side:T.DoubleSide})]));
const crossings = new Map(),allCrossings=[],kerbTiles=[];
function nearbyKerbs(p){
  for(const entry of kerbTiles){
    const d=p?Math.hypot(Math.max(0,Math.abs(p.x-entry.x)-128),Math.max(0,Math.abs(p.z-entry.z)-128)):Infinity;
    if(d<80&&!entry.mesh){
      // Kerbs.mesh consumes L. Retain the source polylines for a return trip.
      const k=Object.assign(new Kerbs(),entry.kerbs);
      entry.mesh=k.mesh(curbMaterial,kerbHeight);
      if(__BENCH__)entry.mesh.userData.kerb=true;
      drape(entry.mesh);
      roads.add(entry.mesh);
    }else if(d>110&&entry.mesh){
      roads.remove(entry.mesh);
      entry.mesh.geometry.dispose();
      entry.mesh=null;
    }
  }
}
const dress = fronts(), switchFronts = [], shopSigns = new T.Group();
const shops = [];
scene.add(shopSigns);
const trees = [], lamps = [];
const paint=new FlatPaint();
await loading.stage(4,'Construyendo calles y edificios…');
bench?.mark('geometry');
const roadJobs=__STREAM__?roadQueue(()=>new RoadWorker()):null;
let lastYield=performance.now();
for (const [index,raw] of area.cells.entries()) {
  if(performance.now()-lastYield>70){
    await loading.stage(4,'Construyendo el barrio · zona '+(index+1)+' de '+area.cells.length);
    lastYield=performance.now();
  }
  const cell=await decode(raw);
  area.cells[index]=null;
  const batch=houses.cell();
  const {head, get, lines}=cell;
  const junctions=crossOf(cell);
  const ramps=rampTiles(junctions,head);
  for(const crossing of junctions)if(!crossing.far&&Math.max(Math.abs(crossing.x),Math.abs(crossing.z))<half){
    for(const side of crossing.side)if(side && side.room>=1.15)tactileSides.push(side);
  }
  const drops=tile=>ramps.get(tile[0]+','+tile[1]);
  const edges=lines('kerb');
  for(const tile of head.tiles){
    const kerbs=new Kerbs(),cuts=drops(tile)||[];
    for(let i=tile[18];i<tile[18]+tile[19];i++)kerbs.add(edges.of(i),cuts);
    if(kerbs.n)kerbTiles.push({x:(tile[0]+.5)*head.tile,z:(tile[1]+.5)*head.tile,kerbs});
  }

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
    if(!xyz.length)continue;
    const g = new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    if(layer===6)pathHeight.add(g.attributes.position.array);
    const uv=new Float32Array(xyz.length/3*2);
    for(let j=0,k=0;j<xyz.length;j+=3){
      const x=xyz[j], z=xyz[j+2];
      uv[k++]=(x*.825+z*.565)/4.8;
      uv[k++]=(z*.825-x*.565)/4.8;
    }
    g.setAttribute('uv',new T.BufferAttribute(uv,2));
    const surface=new T.Mesh(g,groundMaterials.get(layer));
    roadJobs?.add(surface);
    surface.userData.layer=layer;
    surface.receiveShadow=true;
    roads.add(surface);
  }
  for(const crossing of junctions){
    const {x,z,a,w}=crossing;
    if(Math.max(Math.abs(x),Math.abs(z))<half)crossings.set(x+','+z,[x,z,a,w]);
    if(!crossing.far){crossingBars(paint,crossing);allCrossings.push({x,z,radius:w/2+3});}
  }
  const ring = lines('ring'), offsets = get('rings'), h = get('h'), mh = get('mh');
  for (let i=0; i<head.own; i++) {
    const b=area.blocks[area.ids[get('gid')[i]]];
    const paths=[];
    const shape = new T.Shape();
    for (let j=offsets[i]; j<offsets[i+1]; j++) {
      const path = j===offsets[i] ? shape : new T.Path();
      const p = ring.of(j);
      paths.push(p);
      path.moveTo(p[0],-p[1]);
      for (let k=2; k<p.length; k+=2) path.lineTo(p[k],-p[k+1]);
      if (path !== shape) shape.holes.push(path);
      if (mh[i] < 2) for (let k=0, prev=p.length-2; k<p.length; prev=k,k+=2)
        streets.wall(p[prev],p[prev+1],p[k],p[k+1]);
    }
    if(!b.pilot){batch.add(b,paths,h[i],mh[i],get('seed')[i],get('rh')[i]);continue;}
    heights.add(shape,h[i],mh[i]);
    const g = new T.ExtrudeGeometry(shape, {depth:h[i]-mh[i], bevelEnabled:false});
    g.rotateX(-Math.PI/2);
    const mesh = new T.Mesh(g,materials[h[i]<=10 ? 0 : h[i]<=20 ? 1 : 2]);
    mesh.position.y = mh[i];
    mesh.userData.height = h[i];
    mesh.userData.plot = plot[i];
    mesh.userData.blockAt=()=>b;
    switchFronts.push(b.escobarHousing?street=>{mesh.visible=!street;}:dress(mesh,plot[i],ring.of(offsets[i])));
    settleBlock(mesh);
    blocks.add(mesh);
  }
  batch.finish();
}

// El bloque fotografiado aún no tiene piezas en las celdas de Catastro.
// En el plano se extruye con patio. En la calle se utiliza el lote de imperio.js.
document.querySelector('#blockCount').textContent=area.blocks.length;
document.querySelector('#volumeCount').textContent=area.ids.length;
for(const gid of area.surveyGids){
  const b=area.blocks[area.ids[gid]];
  const points=ring=>ring.map(([x,z])=>new T.Vector2(x,-z));
  const shape=new T.Shape(points(b.outline));
  shape.holes.push(new T.Path(points(b.court).reverse()));
  heights.add(shape,b.height,0);
  b.outline.forEach(([x,z],i)=>streets.wall(x,z,...b.outline[(i+1)%b.outline.length]));
  const geometry=new T.ExtrudeGeometry(shape,{depth:b.height,bevelEnabled:false}).rotateX(-Math.PI/2);
  const mesh=new T.Mesh(geometry,materials[2]);
  mesh.userData.height=b.height;
  mesh.userData.blockAt=()=>b;
  settleBlock(mesh);
  blocks.add(mesh);
  switchFronts.push(street=>{mesh.visible=!street;});
}
roads.add(tactile(tactileSides));
const traffic=signals(crossings.values(),streets);
bench?.mark('leafStart');
const plant=planting(leafImage,data.leafTiles);
bench?.mark('leafEnd');
const avenueFront=avenue(),commercialFront=shops25();
const marketFront=delibesFront(shops,streets,roads);
const marketDoor=marketFront.userData.marketDoor;
const visits=shopVisits(avenueFront,commercialFront,marketDoor,scene);
for(const [obj,label] of [
  [plane,'Terreno'],[roads,'Vía'],[blocks,'Edificio'],
  [shopSigns,'Entorno']
])sources3D.set(obj,label);
for(const [group,source] of [
  [imperio(streets,roads,pathHeight,kerbHeight,blocks,heights,pavement),'imperio.js'],
  [traffic.group,'signals.js'],[marketFront,'delibes.js'],
  [commercialFront,'fronts.js'],[avenueFront,'avenue.js'],
  [boulevard(streets,data.hatch,data.furniture,kerbHeight,plant,tactileSides,paint,roads,pathHeight),'boulevard.js']
]){
  sources3D.set(group,source);
  shopSigns.add(group);
}
delete data.hatch;
delete data.furniture;
await loading.stage(5,'Calculando la luz y las sombras…');
bench?.mark('lighting');
heights.finish(shopSigns);
bench?.mark('bounce');
// Drain the incremental builder once for the static pilot.
const markings=new T.Group();
sources3D.set(markings,'Marcas viales');
const showMarkings=document.querySelector('#roads');
roads.add(markings);
for(const _ of paint.build(paintMaterial,mesh=>markings.add(mesh))){}
bench?.mark('markings');
plant(shopSigns,trees.map(({x,z,size})=>({x,z,y:pathHeight.height(x,z),scale:.86+size*.12})));
const lightPosts=new T.Group();
scene.add(lightPosts);
lights(lightPosts,lamps,pathHeight);
sources3D.set(lightPosts,'planting.js');
for(const group of [lightPosts,shopSigns,blocks])settleObjects(group);
bench?.mark('settled');
const adjusted=await roadJobs?.finish();
bench?.mark('roadWorker');
roads.traverse(obj=>{if(obj.isMesh&&!obj.isInstancedMesh&&!adjusted?.has(obj))drape(obj);});
bench?.mark('roads');
roads.updateMatrixWorld(true);
roads.traverse(obj=>{if(obj.isInstancedMesh)settleObjects(obj);});
const walkHeight=(x,z)=>grade(x,z)+pathHeight.height(x,z);
const dig=excavation(scene,marketFront,walkHeight);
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
  batch.userData.sourceIndices=indices;
  sources3D.set(batch,obj);
  indices.forEach((i,j)=>{
    obj.getMatrixAt(i,matrix);
    batch.setMatrixAt(j,matrix.premultiply(obj.matrixWorld));
    obj.getColorAt(i,color);
    batch.setColorAt(j,color);
  });
  overview.add(batch);
});
scene.add(overview);
bench?.mark('overview');
const switchBlocks=groupBlocks(blocks,switchFronts,
  __BENCH__ && new URLSearchParams(location.search).has('multi')?multiDraw:undefined);
visits.clipFronts(renderer,avenueFront,commercialFront,marketFront,blocks);
if(__BENCH__&&window.benchWeather&&window.benchWeather!=='clear'){
  if(!__WEATHER__)throw Error('Compila con --weather para cambiar la meteorología');
  document.querySelector('#weather').value=window.benchWeather;
}
const conditions=__WEATHER__?weather(scene,lamps,data.side,()=>new AmbienceWorker(),bench?.still):null;
bench?.mark('groups');
const setDaylight=daylight(renderer,scene,sun,roads,conditions);
bench?.mark('sky');
const graphics=quality(scene,renderer,setDaylight,field?'1':undefined);
const movement=__TRAFFIC__?mobility(scene,sources3D,shopSigns,crossings.values(),walkHeight,people,visits.doors):null;
const setTraffic=__TRAFFIC__?trafficClock(movement.setRate,!!bench):null;
const roadBounds=roads.children.filter(m=>m.userData.layer).map(m=>{
  m.geometry.computeBoundingBox();
  return [m,m.geometry.boundingBox];
});
const canvas = renderer.domElement;
const inspect=inspector(canvas,sources3D,()=>{
  stopInput();
  if(!walking)draw();
});
sources3D.blockAt=({point})=>area.blocks.find(b=>b.pilot&&contains(b.outline,point.x,point.z));
const clearTouches=mapTouch(canvas,camera,controls,bounds);
const reliefScene=new T.Scene();
const reliefButton=document.querySelector('#relief');
const [west,north,east,south]=bounds;
const spot=document.querySelector('#spot');
let terrain,terrainTiles,filterSectors,study=false,selectedGround,reliefMaterial;
if(rim){
  sources3D.set(rim,'rim.py');
  scene.add(rim);
}
function mapTerrain(active){
  study=active;
  selectedGround=null;
  spot.hidden=true;
  document.body.classList.toggle('relief',study);
  reliefButton.setAttribute('aria-pressed',String(study));

  if(!terrain){
    terrain=districtTerrain(half);
    reliefMaterial=terrain.material;
    terrain.receiveShadow=true;
    sources3D.set(terrain,'terrain.py');
  }
  (study?reliefScene:scene).add(terrain);
  if(walking&&!terrainTiles){
    terrainTiles=terrainSectors(terrain.geometry,land);
    sources3D.set(terrainTiles,'terrain.py');
    scene.add(terrainTiles);
    if(__VOLUME__)filterSectors=visibility(terrainTiles,rim,roadBounds,blocks,__WALLS__,
      __ROAD_GROUPS__?kerbTiles:null,bench?.separateTiles);
  }
  terrain.visible=!walking;
  if(rim)rim.visible=walking;
  if(terrainTiles)terrainTiles.visible=walking;
  terrain.material=study?reliefMaterial:land;
  reliefMaterial.uniforms.study.value=study;
  terrain.geometry.setDrawRange(0,study?terrain.geometry.index.count:terrain.geometry.userData.exterior);
  terrain.position.y=study?0:-.15;
  terrain.userData.datum=datum-terrain.position.y;
}
const start = new T.Vector3(data.start.x, grade(data.start.x,data.start.z), data.start.z);
const archiveExit = new T.Vector3(data.archiveExit.x,grade(data.archiveExit.x,data.archiveExit.z),data.archiveExit.z);
const pin = document.querySelector('#pin');
const locationDot=document.querySelector('#location');
const go=document.querySelector('#go');
function jump(point,angle){
  dig.reset();
  visits.reset();
  inside=false;
  started=true;
  eye.position.copy(point);
  eye.position.y=1.65+walkHeight(point.x,point.z);
  yaw=angle;
  pitch=point===dig.entry ? .035 : .145;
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
  for(const offset of [0,.8,-.8,1.6,-1.6])for(const d of [2.4,1.9,2.9,1.4,3.4,1,4]){
    const p=front.localToWorld(new T.Vector3(u+offset,0,v+side*d));
    if(![[0,0],[.4,0],[-.4,0],[0,.4],[0,-.4]].every(([x,z])=>pathHeight.height(p.x+x,p.z+z)>.07))continue;
    const test=p.clone();
    streets.resolve(test,.5);
    if(test.distanceTo(p)>.01)continue;
    p.y=walkHeight(p.x,p.z);
    destination(name,p,angle-Math.atan2(offset*side,d));
    return;
  }
}
if(marketDoor)sidewalk('Casa Elías',avenueFront,marketDoor.x,marketDoor.z,-1,Math.PI+.601);
destination('Tráfico · Miguel Delibes',avenueFront.localToWorld(new T.Vector3(17.2,0,24.5)),.601+1.02);
if(__TRAFFIC__)destination('Giro · José Escobar',avenueFront.localToWorld(new T.Vector3(29,0,53)),.601+.72);
if(__TRAFFIC__)destination('Portal · Ruta de compras',avenueFront.localToWorld(new T.Vector3(-12.2,0,51.25)),.601-2.21);
if(__TRAFFIC__)destination('Peatones · Casa Elías',avenueFront.localToWorld(new T.Vector3(19.2,0,48.2)),Math.PI+.601-.87);
destination('Restos arqueológicos · Mamut',dig.entry,gate.turn);
sidewalk('Pasaje · Delibes',avenueFront,-41.5,54,-1,Math.PI+.601);
sidewalk('Edificio en obras',avenueFront,91,0,1,.601);
sidewalk('Alto del Esparragal',avenueFront,-112,54,-1,Math.PI+.601);
sidewalk('Imperio Argentina · Portal',avenueFront,-7,212,-1,.601);
sidewalk('José Escobar y Saliente',avenueFront,55,174,1,.39-Math.PI/2);
sidewalk('Paseo del Esparragal',avenueFront,-113,111,1,.601);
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
door.position.y=grade(door.position.x,door.position.z);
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
const pollPad=controller(bench?()=>[]:undefined);
const solarPanel=document.querySelector('#solar'),districtPanel=document.querySelector('#district');
const placePanel=document.querySelector('#place');
function readPad(){
  const blocked=document.hidden||!document.hasFocus()||inspect.open||opening||
    solarPanel.open||districtPanel.open;
  const pad=pollPad(!!blocked);
  document.body.classList.toggle('gamepad',pad.connected);
  if(pad.back&&!placePanel.hidden){
    placePanel.hidden=true;
    return {...pad,back:false};
  }
  return pad;
}
function stopInput() {
  pollPad(true);
  clearTouches();
  move.release();
  look.release();
  keys.clear();
  drag = null;
}
document.querySelector('#solar').addEventListener('toggle',()=>{
  stopInput();
  draw();
});
let room, inside = false, found = false;
function action() {
  const p = eye.position;
  if(visits.archive)return 'Visitar archivo ficticio';
  if(!inside)return '';
  if (Math.hypot(p.x,p.z-4.84)<2) return 'Volver a la avenida';
  return !found && Math.hypot(p.x,p.z+4.3)<1.9 ? 'Examinar el destello' : '';
}
function interact() {
  if (!walking || opening || !action()) return;
  stopInput();
  if (!inside) {
    visits.reset();
    room ??= archive();
    opening = performance.now();
  } else if (eye.position.z > 0) {
    inside = false;
    eye.position.copy(archiveExit);
    eye.position.y = 1.65+walkHeight(archiveExit.x,archiveExit.z);
    yaw = Math.PI+.601;
    pitch = 0;
  } else {
    found = true;
    room.star.visible = false;
  }
}
prompt.onclick = interact;
function locationLabel(p,s,c,passage){
  if(dig.active)return dig.label;
  if(visits.active)return visits.active.name+' · Interior recreado';
  if(inside)return 'Archivo ficticio · '+(found?'Secreto descubierto: la estrella del barrio':'Busca una luz entre los libros');
  const name=passage?'Pasaje Delibes – Imperio Argentina':streets.where(p.x,p.z,s,-c).street||'El Cañaveral';
  return name+' · '+Math.round(Math.hypot(p.x-start.x,p.z-start.z))+' m del inicio';
}
function focusMap(x,z,zoom){
  const next=new T.Vector3(x,grade(x,z),z);
  camera.position.sub(controls.target).add(next);
  controls.target.copy(next);
  camera.zoom=T.MathUtils.clamp(zoom,controls.minZoom,controls.maxZoom);
  updateMapCamera();
}
document.querySelector('#whole').onclick=()=>{
  reset(true);
  focusMap((west+east)/2,(north+south)/2,Math.min(1.76*camera.right/(east-west),1.45*camera.top/(south-north)));
};
const destinations=places({area,streets,path:pathHeight,crossings:allCrossings,scene,sources:sources3D,jump,draw,focusMap});
let frame, started = false;
function walkMode(on,plan=false,relief=false) {
  cancelAnimationFrame(frame);
  walking = on;
  if(movement)movement.group.visible=on;
  mapTerrain(relief);
  destinations.mode(on,study);
  if(!on){
    nearbyKerbs(null);
    filterSectors?.restore();
    for(const [surface] of roadBounds)surface.visible=true;
  }
  if(!on)houses.update(eye.position,false,plan);
  renderer.setClearColor(on ? 0xb9dbef : 0xe4ebe8);
  film.reset();
  graphics.mode(on);
  document.body.classList.toggle('walking',on);
  if (sources.getAttribute('aria-expanded') === 'true') sources.click();
  prompt.hidden = true;
  opening = hinge.rotation.y = 0;
  door.visible=false;
  visits.project(renderer,null);
  if(!on)dig.project(renderer,null);
  for(const surface of roads.children){
    const layer=surface.userData.layer;
    if(layer)surface.material=(on?groundMaterials:mapSurfaces).get(layer);
  }
  markings.visible=on || showMarkings.checked;
  overview.visible=!on && !plan;
  document.querySelector('#heights').hidden=!plan;
  document.querySelector('#info').textContent=study?'Pulsa el terreno para ver su cota':
    plan?'Selecciona un volumen':'Pulsa un destino para ir a pie';
  shopSigns.visible = on;
  switchBlocks(!plan);
  controls.enabled = !on;
  pin.hidden = document.querySelector('#legend').hidden = on;
  document.querySelector('#help').hidden = !on;
  document.querySelector('#walk').textContent = on ? 'Mapa' : started ? 'Continuar' : 'A pie';
  stopInput();
  if (!on){
    last=performance.now();
    frame=requestAnimationFrame(mapPad);
    return;
  }
  if (!started) {
    eye.position.copy(start);
    eye.position.y = 1.65+walkHeight(start.x,start.z);
    yaw = data.start.yaw;
    pitch = .145;
    started = true;
  }
  last = performance.now();
  frame = requestAnimationFrame(step);
}
// El mapa permanece en reposo cuando no hay ningún mando conectado.
function wakeMap(){
  if(!walking&&!preparing&&frame==null){
    last=performance.now();
    frame=requestAnimationFrame(mapPad);
  }
}
window.addEventListener('gamepadconnected',wakeMap);
window.addEventListener('focus',wakeMap);
function mapPad(now){
  if(walking)return;
  const pad=readPad();
  if(!pad.connected){frame=null;return;}
  if(pad.action||pad.menu){
    const travel=document.querySelector('#travel');
    if(pad.action&&!placePanel.hidden&&!travel.hidden)travel.click();
    else walkMode(true);
    return;
  }
  steerMap(pad,frameDelta(now),camera,controls,bounds);
  last=now;
  frame=requestAnimationFrame(mapPad);
}
// El sello del primer RAF puede preceder a performance.now() al terminar
// una compilación larga. Un paso negativo amplifica el error de la rasante.
function frameDelta(now){
  return T.MathUtils.clamp((now-last)/1000,0,.05);
}
function step(now) {
  if (!walking) return;
  if(bench){
    const pose=bench.next(visits);
    eye.position.set(pose.x,(pose.height??1.65)+walkHeight(pose.x,pose.z),pose.z);
    yaw=pose.yaw;
    pitch=pose.pitch;
  }
  const pad=readPad();
  if(pad.back||pad.menu){reset(false,true);return;}
  if(pad.action)interact();
  if(inspect.open){last=now;frame=requestAnimationFrame(step);return;}
  if (!inside&&!movement) traffic.update(bench?.height?1000:now);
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
  const dt=frameDelta(now);
  last = now;
  const down = (...codes) => Number(codes.some(c => keys.has(c)));
  yaw += (down('ArrowRight')-down('ArrowLeft'))*dt*1.7;
  yaw += (look.axis.x+pad.turn)*dt*2.2;
  pitch = T.MathUtils.clamp(pitch-(look.axis.y+pad.tilt)*dt*1.6,-1.2,1.2);
  const forward = down('KeyW','ArrowUp')-down('KeyS','ArrowDown')-move.axis.y-pad.y;
  const side = down('KeyD')-down('KeyA')+move.axis.x+pad.x;
  // Keep the inner half of the stick precise, then ramp up to 7 m/s.
  const strength = Math.hypot(forward,side);
  const boost = T.MathUtils.smoothstep(strength,.5,1);
  const speed = (3.5+3.5*boost)*dt/Math.max(1,strength);
  const s = Math.sin(yaw), c = Math.cos(yaw), p = eye.position;
  const oldX=p.x,oldZ=p.z;
  p.x += (s*forward+c*side)*speed;
  p.z += (-c*forward+s*side)*speed;
  if (inside) {
    p.x = T.MathUtils.clamp(p.x,-3.15,3.15);
    p.z = T.MathUtils.clamp(p.z,-3.95,4.25);
    room.star.rotation.y = now*.002;
  } else {
    const visiting=!bench&&((!visits.active&&dig.move(p,oldX,oldZ))||visits.move(p,oldX,oldZ,dt));
    if(!bench?.height&&!visiting)streets.resolve(p,.35);
    if(!contains(area.edge,p.x,p.z)){p.x=oldX;p.z=oldZ;}
    if(movement)traffic.update(movement.move(p,oldX,oldZ,dt,bench?.trafficTime,dig.active||!!visits.active));
    // Umbral aproximado de 1,7 píxeles para un saliente de 34 cm.
    const focal=canvas.height/(2*Math.tan(eye.fov*Math.PI/360));
    const reach=__HORIZON__?T.MathUtils.clamp(focal*.2,50,profiles[graphics.index].far):80;
    houses.update(p,true,false,{x:s,z:-c},reach);
    for(const [surface,box] of roadBounds)surface.visible=box.distanceToPoint(p)<385;
    nearbyKerbs(p);
    destinations.walk(p);
    // El suelo del local es plano. No trasladar el desnivel de la parcela
    // a la imagen exterior al caminar dentro.
    if(visits.active){
      const {x,z}=visits.active.origin;
      p.y=1.65+walkHeight(x,z);
    }else if(!bench?.height)p.y=T.MathUtils.damp(p.y,1.65+walkHeight(p.x,p.z),22,dt);
  }
  eye.rotation.set(pitch,-yaw,0,'YXZ');
  if(!inside&&filterSectors){
    const rejected=filterSectors(eye,canvas);
    bench?.hidden(rejected);
  }
  const u=(p.x+92.79)*.825+(p.z+53.374)*.565,v=(p.z+53.374)*.825-(p.x+92.79)*.565;
  const passage=Math.abs(u+41.5)<5.5 && v>55 && v<194;
  conditions?.sound(!inside&&!dig.active&&!visits.active,passage,movement,u,v,yaw);
  const location=locationLabel(p,s,c,passage);
  if(street.textContent!==location)street.textContent=location;
  const label=action(),hidden=!label;
  if(prompt.hidden!==hidden)prompt.hidden=hidden;
  if(label){
    const text=(pad.connected?'A · ':touch.matches ? '' : 'E · ')+label;
    if(prompt.textContent!==text)prompt.textContent=text;
  }
  if(inside) graphics.reset();
  else graphics.update(now,eye.position,eye);
  if(inside){film.reset();renderer.render(room.scene,eye);}
  else {
    conditions?.frame(now,dt,eye,canvas,graphics.index);
    if(movement)visits.customers(movement.walkers,people,now,dt);
    visits.project(renderer,visits.active||dig.active?null:eye,graphics.index);
    // Mantener la simulación. Omitir el fondo solo si la sala opaca cubre
    // la vista, con el portal y todos los escaparates fuera del encuadre.
    const covered=dig.active?dig.covered(yaw,pitch,eye):visits.covered(yaw,pitch,eye);
    dig.project(renderer,covered?null:eye,now);
    if(covered){
      film.reset();
      renderer.clear();
    }else{
      if(bench?.still)film.reset();
      visits.streetCut();
      film.draw(scene,eye,graphics.index);
    }
    if(dig.active)dig.draw(renderer,eye,yaw,pitch,now);
    else if(visits.active)visits.draw(renderer,eye,yaw,pitch);
  }
  inspect.frame(inside?room.scene:scene,eye,renderer.clippingPlanes,inside?'Archivo':'Paseo',profiles[graphics.index].name);
  if(bench)return bench.finish(eye.position,()=>reset(false,true),()=>{frame=requestAnimationFrame(step);},houses.stats);
  frame = requestAnimationFrame(step);
}
window.addEventListener('keydown', e => {
  if(bench||inspect.open)return;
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
  return started ? eye.position.clone().setY(walkHeight(eye.position.x,eye.position.z)) : start;
}
let preparing=true;
function draw() {
  if (walking || preparing) return;
  const active=study?reliefScene:scene;
  if(!study){
    const radius=Math.min(4500,Math.hypot(camera.right,camera.top)/camera.zoom);
    setDaylight.follow(controls.target,radius+64);
  }
  renderer.render(active,camera);
  inspect.frame(active,camera,renderer.clippingPlanes,study?'Relieve':'Mapa',profiles[graphics.index].name);
  const w=canvas.clientWidth,h=canvas.clientHeight;
  function project(point,el){
    const p=point.clone().project(camera);
    const x=(p.x+1)*w/2,y=(1-p.y)*h/2;
    el.style.left=x+'px';
    el.style.top=y+'px';
    return {x,y};
  }
  if(study){
    if(selectedGround)project(selectedGround,spot);
    return;
  }
  const origin=project(start,pin);
  const here=project(mapPosition(),locationDot);
  locationDot.hidden=!started;
  destinations.map(camera);
  pin.hidden=camera.zoom<.6 || (started && Math.abs(origin.x-here.x)<103 && here.y<origin.y-2 && here.y>origin.y-49);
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
function reset(plan, focus = false,relief=false) {
  walkMode(false,plan,relief);
  controls.target.set(0,0,0);
  if (focus) controls.target.copy(mapPosition());
  if(study)controls.target.set((west+east)/2,-28,(north+south)/2);
  camera.position.set(plan ? -trueNorth[0]*.01 : -165, 680, plan ? -trueNorth[2]*.01 : 825)
    .setLength(8000).add(controls.target);
  camera.zoom = focus ? 3.8 : plan ? 1.12 : innerWidth > 900 ? 1.32 : 1.08;
  if(study){
    camera.position.copy(controls.target).add(new T.Vector3(0,7400,3000));
    camera.zoom=Math.max(controls.minZoom,Math.min(
      1.82*camera.right/(east-west),1.25*camera.top/(south-north)));
  }
  updateMapCamera();
}
function updateMapCamera(){
  camera.updateProjectionMatrix();
  // OrbitControls puede emitir change durante update. Dibujar una sola vez,
  // incluso cuando solo haya cambiado la capa del mapa.
  controls.removeEventListener('change',draw);
  controls.update();
  controls.addEventListener('change',draw);
  draw();
}
controls.addEventListener('change',draw);
reliefButton.onclick=()=>reset(false,study,!study);
document.querySelector('#start').onclick = () => {
  dig.reset();
  visits.reset();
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
let pressed;
window.addEventListener('pointerdown',e=>{if(e.target===canvas)pressed=[e.clientX,e.clientY];},true);
canvas.addEventListener('click', e => {
  if(inside||inspect.open||(!study&&document.querySelector('#solar').open)||e.shiftKey||!pressed||Math.hypot(e.clientX-pressed[0],e.clientY-pressed[1])>6)return;
  const rect=canvas.getBoundingClientRect();
  ray.setFromCamera(new T.Vector2(2*(e.clientX-rect.left)/rect.width-1,1-2*(e.clientY-rect.top)/rect.height),walking?eye:camera);
  const info = document.querySelector('#info');
  if(study){
    const hit=ray.intersectObject(terrain,false)[0];
    selectedGround=hit?.point;
    spot.hidden=!hit;
    info.textContent=hit?'Cota aproximada · '+(datum+hit.point.y).toFixed(1).replace('.',',')+' m':'Fuera del barrio';
    draw();
    return;
  }
  destinations.select(ray,e,[...blocks.children.filter(m=>m.visible),...houses.meshes(),plane,terrain]);
});
await loading.stage(6,'Dibujando la primera vista…');
await surfaceReady;
resize();
let clockFrame;
const schedule=__TRANSIT__?timetable(data.transit):null;
if(conditions)document.querySelector('#weather').onchange=()=>{
  graphics.mode(walking);
  film.reset();
  draw();
};
// El reloj en vivo reiniciaría los autobuses cada minuto de la prueba
// al volver a leer la fecha fija del GTFS.
const serviceDay=__BENCH__&&new URLSearchParams(location.search).has('service-day');
clock((state,{ms,live})=>{
  setTraffic?.(ms,live);
  if(schedule){
    const runs=schedule(document.querySelector('#date').value+'T'+document.querySelector('#time').value);
    movement.schedule(runs,ms,live);
  }
  const renderTime=()=>{
    setDaylight.time(state);
    if(preparing)bench?.mark('solar');
    film.reset();
    draw();
  };
  cancelAnimationFrame(clockFrame);
  if(preparing)renderTime();
  else clockFrame=requestAnimationFrame(renderTime);
},field?.instant??(serviceDay?Date.now():undefined));
bench?.mark('prepared');
const firstWalk=bench?!bench.fromMap:matchMedia('(pointer: coarse)').matches;
if(firstWalk||__PREWARM__){
  if(__MAP_WARM__){
    reset(false,true);
    // Preparar solo el material visible en el mapa. Mantener los objetos
    // en sus grupos originales para conservar jerarquía e inspección.
    const pass=new T.Group();
    pass.traverse=cb=>scene.traverseVisible(cb);
    renderer.compile(pass,camera,scene);
    bench?.mark('mapPrograms');
  }
  walkMode(true);
  if(__PREWARM__){
    cancelAnimationFrame(frame);
    if(firstWalk){
      street.textContent=locationLabel(eye.position,Math.sin(yaw),Math.cos(yaw),false);
      loading.paint();
    }
    // Aprovechar la compilación asíncrona de la calle para preparar solo
    // los escaparates visibles en el punto de partida. La proyección se
    // reutiliza hasta que se mueva el observador o aparezca un cliente.
    const ready=film.prepare?.(scene,eye,graphics.index);
    if(firstWalk){
      eye.rotation.set(pitch,-yaw,0,'YXZ');
      visits.project(renderer,eye,graphics.index);
      bench?.mark('shopfronts');
    }
    await ready;
    bench?.mark('compiled');
    last=performance.now();
    if(firstWalk)frame=requestAnimationFrame(step);
    else started=false;
  }
}
if(!firstWalk)reset(false,true);
preparing=false;
if(!bench&&location.hash==='#mamut')jump(dig.entry,gate.turn);
else if(!firstWalk){
  draw();
  bench?.mark('initialMap');
  if(bench?.fromMap)requestAnimationFrame(()=>{
    bench.mark('walkRequested');
    walkMode(true);
  });
}
// The walking loop submitted its first frame before the second callback.
requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(renderer.getContext().isContextLost())loading.fail();
  else {
    loading.ready();
    field?.lock();
    bench?.mark('ready');
  }
}));
}
show().catch(error => {
  window.pilotLoading?.fail();
  throw error;
});
