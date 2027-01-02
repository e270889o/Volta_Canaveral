// Standalone inspection tool. Keep the generated data outside Volta's public assets.
import { gunzipSync } from 'node:zlib';
import { createHash } from 'node:crypto';
import { build } from 'vite';
import { site } from './solar.js';
import { ferrokeyStart } from './shops.js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const field=process.argv.includes('--field');
const bench = field||process.argv.includes('--bench');
const ktx=process.argv.includes('--ktx');
const small=process.argv.includes('--small-webp');
const release=process.argv.includes('--release');
const portable=release||process.argv.includes('--portable');
const assets=portable||ktx||small||['--assets','--rim','--leaf-strip','--leaf-light'].some(key=>process.argv.includes(key));
const pages = bench || assets || process.argv.includes('--pages');
const base = new URL(pages ? './' : '../../work/canaveral/', import.meta.url);
const folder=field?(portable?'field-portable':'field'):bench?'bench':release?'pages':portable?'portable':assets?'split':'pages';
const output=pages?new URL('../../work/'+folder+'/',import.meta.url):base;
mkdirSync(output, {recursive:true});
globalThis.self ??= globalThis;
const { unpack } = await import('../../src/data.js');
const read = name => readFileSync(new URL('data/'+name+'.json',base),'utf8');
const meta = JSON.parse(read('pilot'));
if(meta.crs!=='EPSG:25830' || String(meta.origin)!==String(site.origin))
  throw new Error('Recalibrar el norte y el reloj con check-solar.py');
const district=JSON.parse(readFileSync('tools/canaveral/data/district.json','utf8'));
const {streets,cells,blocks,ids}=JSON.parse(gunzipSync(Buffer.from(district,'base64')));
const {head} = await unpack([Buffer.from(streets)],'streets');
if (head.city !== 'canaveral' || String(head.origin) !== String(meta.origin))
  throw new Error('Unexpected map origin');

const owned=new Set();
for(const [i,raw] of cells.entries()){
  const cell=await unpack([Buffer.from(raw)],'district-'+i);
  for(const gid of cell.get('gid').subarray(0,cell.head.own)){
    if(owned.has(gid)||!blocks[ids[gid]])throw Error('Volumen sin bloque único · '+gid);
    owned.add(gid);
  }
}
const buildings=owned.size;
if(cells.length*2!==head.cells.length||buildings!==ids.length)throw Error('Distrito incompleto');
const {timestamp} = meta;
function carPack(suffix){
  const pack=JSON.parse(readFileSync('public/data/m/car_hatch'+suffix+'.car.json','utf8'));
  return gunzipSync(Buffer.from(pack.z,'base64')).toString('base64');
}
// Compile the original models once, excluding Barcelona-specific inscriptions.
const kit=await import('../../src/kit.js');
const {build:seat}=await import('../../src/models/banc_fusta.js');
const {mergeVertices}=await import('three/addons/utils/BufferGeometryUtils.js');
const {build:bin}=await import('../../src/models/paperera.js');
const {build:post}=await import('../../src/models/pilona.js');
const {build:shelter}=await import('../../src/models/parada_bus.js');
const shelterPart=glass=>(k,detail)=>{
  const {clear,...frame}=shelter(k,detail).parts;
  return {parts:glass?{clear}:frame};
};
const furniture=[seat,bin,post,shelterPart(false),shelterPart(true)].map(model=>[0,1].map(detail=>{
  const {parts}=model({...kit,decal:()=>null},detail);
  const g=mergeVertices(kit.merge(Object.values(parts).flat()));
  if(g.attributes.position.count>=65536)throw Error('Furniture index overflow');
  const encode=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
  return {
    position:encode(Int16Array.from(g.attributes.position.array,n=>Math.round(n*10000))),
    normal:encode(Int8Array.from(g.attributes.normal.array,n=>Math.round(n*127))),
    color:encode(Uint8Array.from(g.attributes.color.array,n=>Math.round(Math.min(1,Math.max(0,n))*255))),
    index:encode(Uint16Array.from(g.index.array))
  };
}));
const leafAtlas=readFileSync('public/data/green-leaf.webp','base64');
const paving=JSON.parse(readFileSync('tools/canaveral/data/paving.json','utf8'));
// El shader solo consulta el color de la máscara de desgaste.
const payload={...meta,paving:paving.slice(0,11),archiveExit:meta.start,start:ferrokeyStart(),
  district,furniture,leafAtlas,hatch:[carPack(''),carPack('_far')]};
const transit=process.argv.includes('--transit');
if(transit)payload.transit=JSON.parse(readFileSync(release?'tools/canaveral/data/runtime/transit.json':'work/canaveral/transit.json','utf8'));
if(small||process.argv.includes('--compact'))payload.pavingSize=512;
let data=payload;
if(assets){
  const {buildAssets}=await import('./assets.mjs');
  data=await buildAssets(output,payload,portable,release?'tools/canaveral/data/runtime/':'work/canaveral/');
}
const traffic=transit||process.argv.includes('--traffic');
if(traffic){
  const {walkers}=await import('./pedestrian-assets.mjs');
  data.walkers=await walkers();
}
const json=JSON.stringify(data);
const license = ['LICENSE','node_modules/three/LICENSE','node_modules/meshoptimizer/LICENSE.md'].map(path=>readFileSync(path,'utf8')).join('\n');
const walls=process.argv.includes('--walls');
const wetReflections=process.argv.includes('--wet-reflections');
const weather=process.argv.includes('--weather')||wetReflections;
const define={__BENCH__:String(bench),__STREAM__:String(process.argv.includes('--stream')),
  __ROOM_LIGHT__:JSON.stringify('data:image/webp;base64,'+readFileSync('tools/canaveral/data/runtime/room-light.webp','base64')),
  __PREWARM__:String(process.argv.includes('--prewarm')),
  __MAP_WARM__:String(process.argv.includes('--map-warm')),
  __FIELD__:String(field),
  __KTX__:String(ktx),
  __WEATHER__:String(weather),
  __WET_REFLECTIONS__:String(wetReflections),
  __TRAFFIC__:String(traffic),
  __TRANSIT__:String(transit),
  __PROBES__:String(process.argv.includes('--probes')),
  __ROAD_GROUPS__:String(process.argv.includes('--road-groups')),
  __VOLUME__:String(walls||process.argv.includes('--volume')||process.argv.includes('--road-groups')),__WALLS__:String(walls),
  __HORIZON__:String(process.argv.includes('--horizon')),__DITHER__:String(process.argv.includes('--dither'))};
const result = await build({ configFile:false, publicDir:false, define, build:{
  write:false, lib:{entry:'tools/canaveral/viewer.js', name:'Pilot', formats:['iife']}
}});
const script = [result].flat()[0].output.find(item => item.type === 'chunk').code;
const html=`<!doctype html>
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1,viewport-fit=cover">
<title>El Cañaveral · Estudio de volúmenes</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#153e41;font:14px/1.5 system-ui;overflow:hidden}
header,footer,nav,aside{position:fixed;background:#fffffff5;padding:14px 18px;border-radius:12px;box-shadow:0 2px 10px #102e3414}
header{left:18px;top:18px}h1{font-size:26px;margin:2px 0}small{letter-spacing:1.6px;font-weight:700}
nav{top:18px;right:18px;display:flex;align-items:center;gap:8px;padding:8px}
button{color:white;background:#154c50;border:0;border-radius:6px;padding:9px 14px;cursor:pointer}
aside{left:18px;bottom:18px}footer{right:18px;bottom:18px;font-size:12px}
i{display:inline-block;width:11px;height:11px;background:var(--c);margin:0 4px 0 8px}i:first-child{margin-left:0}
a{color:inherit}#info{font-weight:bold;margin-top:5px}
@media(max-width:760px){header,aside,footer,nav{padding:7px 10px;font-size:11px;left:8px;right:auto}header{top:8px}h1{font-size:18px}nav{top:94px}aside{bottom:68px}footer{bottom:6px}}
#pin{position:fixed;transform:translate(-50%,-100%);pointer-events:none;color:white;background:#9c3025;padding:4px 10px;border-radius:6px;margin-top:-10px;font-weight:bold;white-space:nowrap}
#pin:after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:10px solid transparent;border-bottom:0;border-top-color:#9c3025}
#start{background:#9c3025}nav{flex-wrap:wrap}#help{max-width:90%}body>canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none}
body{overscroll-behavior:none;user-select:none;-webkit-user-select:none}
footer{display:none}#sources{position:fixed;right:10px;bottom:10px;border-radius:50%;font:bold 17px Georgia;width:36px;height:36px;padding:0}
footer.open{display:block;bottom:54px}
.walking header,.walking nav>:not(#walk),.walking footer,.walking #sources,.stick{display:none}
.walking nav{left:auto;top:12px;right:12px;padding:0;background:none}
#walk,#action{min-height:44px;border-radius:22px;font-weight:650;touch-action:manipulation}
#action{position:fixed;left:50%;transform:translateX(-50%);bottom:24px;padding:10px 24px;background:#ffca66;color:#36230d;box-shadow:0 3px 14px #0004}
#help{top:12px;left:12px;bottom:auto;max-width:calc(100% - 110px);padding:10px 15px;background:#102e34db;color:white;pointer-events:none}
#hint{display:block;font-size:12px}
@media(any-pointer:coarse){
  #hint{display:none}
  .walking .stick{display:grid;place-items:center;position:fixed;touch-action:none;width:clamp(98px,27vmin,138px);aspect-ratio:1;border:2px solid #ffffffac;border-radius:50%;background:#102e345c;box-shadow:0 2px 14px #0003;bottom:calc(36px + env(safe-area-inset-bottom))}
  .stick span{position:absolute;top:104%;color:white;font:bold 11px system-ui;letter-spacing:1px;text-shadow:0 1px 4px #000,0 0 6px #000}
  .stick div{width:44%;aspect-ratio:1;background:#ffffffe6;border-radius:50%;box-shadow:0 2px 8px #0004;pointer-events:none}
  #move{left:max(16px,env(safe-area-inset-left))}#look{right:max(16px,env(safe-area-inset-right))}
  #action{bottom:calc(52px + clamp(98px,27vmin,138px) + env(safe-area-inset-bottom));right:16px;left:auto;transform:none}
  #legend{bottom:10px;max-width:calc(100% - 60px)}
  nav{gap:4px}nav button{padding:9px}
}
@media(any-pointer:coarse){
  body{--left:max(16px,env(safe-area-inset-left));--right:max(16px,env(safe-area-inset-right));--top:max(12px,env(safe-area-inset-top));--bottom:env(safe-area-inset-bottom,0px)}
  button,nav label{min-height:44px;min-width:44px;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
  nav label{display:flex;align-items:center}
  .walking nav{top:var(--top);right:var(--right)}
  #help{left:var(--left);top:var(--top);max-width:calc(100% - var(--left) - var(--right) - 90px)}
  #action{right:var(--right);min-width:106px;min-height:50px;font-size:16px}
  #sources{bottom:calc(10px + var(--bottom));right:var(--right)}
  #legend{bottom:calc(10px + var(--bottom));left:var(--left);max-width:calc(100% - var(--left) - var(--right) - 52px)}
  footer.open{bottom:calc(60px + var(--bottom));left:var(--left);right:var(--right)}
  body:has(footer.open) #legend{display:none}
  body:not(.walking) header{display:none}
  body:not(.walking) nav{left:var(--left);right:var(--right);top:var(--top);justify-content:center;padding:4px;gap:3px}
  body:not(.walking) nav button{padding:8px;font-size:13px}
  #walk{background:#154c50}
  @media(max-width:420px){body:not(.walking) nav button{padding:5px;font-size:12px}nav label{font-size:11px}}
}
#graphics{position:fixed;right:var(--right,16px);bottom:calc(68px + var(--bottom,0px));background:#11373aeb;color:white;border-radius:12px;padding:8px 12px;display:grid;gap:4px;font-size:13px}
#quality{font:inherit;min-height:44px;background:white;color:#123637;border:0;border-radius:7px;padding:6px}
.walking #graphics,body:has(footer.open) #graphics{display:none}
@media(max-width:600px){#graphics{bottom:calc(128px + var(--bottom,0px))}}
body>canvas{height:100dvh}
.walking #location,.walking .landmark{display:none}
#location,.landmark{position:fixed;transform:translate(-50%,-50%);pointer-events:none}
#location{width:16px;height:16px;background:#126ada;border:3px solid white;border-radius:50%;box-shadow:0 0 0 6px #126ada40,0 1px 5px #0006}
.landmark{font:bold 11px system-ui;color:#fff;background:#153e41eb;padding:4px 7px;border-radius:6px;white-space:nowrap}
@media(any-pointer:coarse) and (orientation:landscape){
  .walking .stick{width:clamp(78px,27dvh,124px);bottom:calc(25px + var(--bottom))}
  #action{bottom:calc(38px + clamp(78px,27dvh,124px) + var(--bottom));min-height:44px}
  #legend{font-size:11px;padding:6px 9px;max-width:calc(100% - var(--left) - var(--right) - 208px)}
  #graphics{bottom:calc(10px + var(--bottom));right:calc(52px + var(--right));font-size:11px;padding:5px 8px}
  #sources{right:var(--right)}
  footer.open{max-height:calc(100dvh - 135px - var(--bottom));overflow:auto}
  @media(max-height:310px){
    #action{right:calc(94px + var(--right));bottom:calc(32px + var(--bottom))}
    #legend{font-size:10px}
  }
}
#tools{position:fixed;right:var(--right,18px);top:calc(var(--top,18px) + 60px);display:flex;gap:6px;z-index:3}
#tools summary,#go,#clock{background:#11373af5;color:white;border:0;border-radius:12px;padding:10px;font:600 13px system-ui}
#tools summary{cursor:pointer;list-style:none;text-align:center}
#tools summary::-webkit-details-marker{display:none}
#clock{position:absolute;right:0;top:44px;width:min(280px,86vw);max-height:calc(100dvh - 146px);overflow:auto;box-shadow:0 6px 26px #0003}
#clock input{box-sizing:border-box;max-width:100%;margin:5px 0;font:16px system-ui;accent-color:#ffc471}
#clock input:not([type=checkbox]){width:100%;border-radius:7px;border:0;padding:5px}
#clock small,#angles{display:block;font:12px system-ui;letter-spacing:0;margin:6px 0}
#now{background:#ffe5ac;color:#163b3e;font-weight:bold}
#go{max-width:43vw}
.walking #go{display:none}
button.landmark,button#pin{pointer-events:auto;min-height:32px;box-shadow:0 2px 6px #0003}
button.landmark.dot{font-size:0;min-width:32px;width:32px;height:32px;border-radius:50%;border:6px solid transparent;padding:0;background:#126364;background-clip:padding-box;box-shadow:none}
button.landmark.dot:after{content:'';display:block;margin:auto;width:8px;height:8px;border-radius:50%;background:white}
button.landmark:hover{background:#0b7176}
@media(max-width:760px){body:not(.walking) header{display:none}body:not(.walking) nav{top:var(--top,8px)}}
@media(max-width:375px){body:not(.walking) #tools{top:112px}}
.landmark,#pin{touch-action:none}
body:has(#solar[open]) :is(.landmark,#pin,#legend,#graphics,#sources,#location,footer){display:none}
#clock input#minutes{touch-action:none;cursor:ew-resize;height:44px;padding:0;margin:0}
#clock input#minutes::-webkit-slider-thumb{transform:scale(1.45)}
#clock label:first-child{display:block}
#clock .conditions{display:flex;align-items:center;gap:8px;margin:6px 0}
#bus-stop{display:block;width:100%;margin:6px 0;padding:5px;border-radius:6px}
#traffic-rate,#bus-times{display:block;white-space:pre-line;font:600 13px/1.6 system-ui;font-variant-numeric:tabular-nums}
#clock a{color:#ffdc99}
#weather{flex:1;min-width:0;padding:6px;border:0;border-radius:6px;font:16px system-ui}
.touchHint,#clock small.compactNote{display:none}
@media(any-pointer:coarse){
  .touchHint{display:inline}
  .mouseHint{display:none}
}
@media(any-pointer:coarse),(max-width:760px),(max-height:540px){
  #clock{position:fixed;left:var(--left,8px);right:var(--right,8px);bottom:calc(var(--bottom,0px) + 8px);
    top:auto;width:auto;max-width:560px;margin:auto;padding:6px 12px;display:grid;align-items:center;
    grid-template-columns:minmax(0,1.35fr) minmax(0,1fr) auto;gap:0 6px}
  #solar:not([open]) #clock{display:none}
  #clock input:not([type=checkbox]){min-width:0;margin:0;padding:2px;height:36px;color:#143939;background-color:white}
  #clock input#minutes{grid-column:1/-1;background:transparent}
  #clock #now{grid-column:3;grid-row:1;min-height:36px;padding:4px 8px}
  #clock label:not(:first-child),#clock #angles,#clock small{grid-column:1/-1}
  #clock #angles,#clock small{font-size:11px;margin:0;text-align:center}
  #clock .fullNote{display:none}
  #clock small.compactNote{display:block;color:#ffdc99}
  body:has(#solar[open]) :is(.stick,#action,#help,#go){display:none}
  body:has(#solar[open]) #tools{top:var(--top,8px)}
  body:has(#solar[open]) nav{display:none}
  #tools summary{min-height:44px;line-height:24px;touch-action:manipulation}
  #solar[open] summary::after{content:'  ×';padding-left:6px}
}
@media(max-height:540px) and (min-width:640px){
  #clock{max-width:820px;grid-template-columns:145px 98px auto 1fr}
  #clock input#minutes{grid-column:4;grid-row:1;margin-left:4px}
  #clock #angles{grid-column:1/4}
  #clock small.compactNote{grid-column:4}
}
body>canvas,.landmark,#pin{-webkit-touch-callout:none}
#help .touchHint:before{content:"";display:block}
#help .touchHint{letter-spacing:normal;font-size:12px}
#inspect{width:min(470px,94vw);max-height:92dvh;border:0;border-radius:16px;padding:16px;color:#153e41;overflow:auto;overscroll-behavior:contain}
#inspect::backdrop{background:#041e29a8}
#inspect section{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#inspect strong{font-size:18px;flex:1}
#inspect canvas{display:block;width:100%;height:auto;max-height:35dvh;object-fit:contain;background:#102e34;border-radius:8px;margin:10px 0}
#inspect textarea{width:100%;resize:vertical;font:13px/1.45 system-ui;color:inherit;background:#f0f6f5;padding:8px;border:0;border-radius:8px;user-select:text;-webkit-user-select:text}
#inspect button{min-height:44px;flex:auto;font-weight:600}
#inspect #dismiss{flex:none;color:inherit;background:#e6efee}
#inspect #capture{background:#983825}
#inspect output{display:block;min-height:22px}
#relief{border-radius:12px;background:#154c50;font-weight:600;min-height:44px}
#relief[aria-pressed=true]{background:#ffda94;color:#143939}
#spot{position:fixed;transform:translate(-50%,-50%);pointer-events:none;border:2px solid white;
  background:#9c3025;border-radius:50%;box-shadow:0 0 0 2px #4c2824;width:12px;height:12px}
.walking #relief,body:has(#solar[open]) #relief,.relief :is(header,#graphics,#pin,#location,.landmark,#solar,nav label),#elevation{display:none}
.relief #elevation{display:block;font-weight:600}
#scale{display:inline-block;width:100px;height:9px;margin:0 6px;border-radius:4px;background:linear-gradient(90deg,#3b827e,#abcfa1,#f5d992)}
@media(max-width:600px){
  #go{max-width:calc(100vw - var(--left,16px) - var(--right,16px) - 205px)}
  #relief{padding:7px}
}
@media(max-height:540px) and (orientation:landscape){
  .relief #go{display:none}
  body.relief #tools{top:calc(var(--top,18px) + 4px);right:calc(var(--right,18px) + 4px)}
  body.relief nav{left:var(--left,12px);right:auto;padding:4px}
  .relief #legend .touchHint,.relief #legend .mouseHint{display:none}
}
#badges{position:fixed;inset:0;width:100%;height:100dvh;pointer-events:none}
#district,#place{position:fixed;z-index:4;border-radius:14px;background:#fff;color:#123e40;box-shadow:0 3px 14px #0003}
#district{left:var(--left,18px);top:calc(var(--top,18px) + 145px);max-width:calc(100vw - 32px)}
#district summary{background:#154c50;color:white;cursor:pointer;font-weight:650;padding:10px 13px;border-radius:12px}
#district[open]{width:320px;max-height:65dvh;overflow:auto;top:18%;padding-bottom:10px}
#district label,#total{display:block;padding:6px 12px;font-weight:600}
#whole,#query,#matches button{width:calc(100% - 24px);margin:2px 12px;padding:10px;text-align:left}
#query{font-size:16px;border:1px solid #acc3c1;border-radius:8px}
#matches{max-height:25dvh;overflow:auto}
#place{bottom:calc(var(--bottom,10px) + 14px);left:50%;transform:translateX(-50%);width:min(380px,92vw);padding:14px}
#placeName{display:block;margin:4px 35px 10px 0;overflow-wrap:anywhere}
#closePlace{float:right;padding:8px 12px}
#unsafe{color:#883812}
.relief #district,body:has(#solar[open]) :is(#district,#place),.walking #crossSearch,body:has(#place:not([hidden])) #legend{display:none}
.walking #district{top:calc(var(--top,12px) + 96px)}
@media(max-height:500px){#district:not([open]){top:calc(var(--top,8px) + 106px)}#district[open]{top:6%;max-height:88dvh}}
.padHint{display:none}
.gamepad .padHint{display:block;font:12px/1.4 system-ui;margin-top:3px}
.gamepad :is(#help,#legend) :is(.mouseHint,.touchHint,#hint){display:none}
</style>
<body class="loading">
<dialog id="inspect" aria-labelledby="selected">
<section><strong id="selected"></strong><button id="dismiss" autofocus>Cerrar</button></section>
<canvas aria-label="Punto señalado"></canvas>
<textarea readonly rows="6" aria-label="Referencia del inspector"></textarea>
<output aria-live="polite"></output>
<section><button id="copyRef">Copiar referencia</button><button id="capture">Guardar captura</button></section>
</dialog>
${readFileSync(new URL('./loading.html',import.meta.url),'utf8')}
<div><canvas id="badges" aria-hidden="true"></canvas></div>
<details id="district"><summary>Bloques y cruces</summary>
<label><input id="marks" type="checkbox" checked> Marcas fotográficas</label>
<div id="states"></div>
<div id="crossSearch"><button id="whole">Ver todo el barrio</button><input type="search" id="query" placeholder="Buscar calle o cruce" aria-label="Buscar calle o cruce"><span id="total"></span><div id="matches"></div></div>
</details>
<section id="place" hidden><button id="closePlace" aria-label="Cerrar">×</button><b id="placeName"></b><span id="unsafe">Sin acera segura cercana</span><button id="travel">Ir a pie</button></section>
<header><small>MADRID · 10,57 km²</small><h1>El Cañaveral</h1>
<span id="blockCount">${blocks.length}</span> bloques · <span id="volumeCount">${buildings}</span> volúmenes<br>
<span style="color:#a8491e">Barrio completo · Alturas estimadas</span></header>
<label id="graphics">Gráficos
<select id="quality" aria-label="Perfil gráfico">
<option value="auto">Automático</option><option value="3" selected>Ultra</option><option value="2">Alto</option><option value="1">Medio</option><option value="0">Bajo</option>
</select><span id="performance"></span></label>
<span id="spot" hidden></span>
<button id="pin">Inicio · Ferrokey</button>
<section id="tools">
<button id="relief" aria-pressed="false" title="Relieve de todo El Cañaveral">Relieve</button>
<select id="go" aria-label="Ir a un punto del mapa"><option value="">Ir a…</option></select>
<details id="solar"><summary id="stamp" aria-label="Fecha y hora solar"></summary>
<div id="clock">
<label><input id="date" type="date" min="1970-01-01" max="2099-12-31" aria-label="Fecha de Madrid"></label>
<input id="time" type="time" aria-label="Hora de Madrid">
<label hidden><input id="late" type="checkbox"> Segunda hora de otoño</label>
<input type="range" min="0" max="1439" id="minutes" aria-label="Minuto del día">
<output id="angles"></output><button id="now">Ahora</button>
${traffic?`<hr><label><input id="local-traffic" type="checkbox" checked> Usar aforo en «Ahora»</label>
<output id="traffic-rate"></output>
<small>Tráfico simulado · Miguel Delibes · <a href="https://datos.madrid.es/dataset/202087-0-trafico-intensidad" target="_blank" rel="noopener">Ayuntamiento de Madrid, punto 11391</a></small>`:''}
${transit?`<hr><label>Autobuses de Miguel Delibes<select id="bus-stop"></select></label>
<output id="bus-times"></output>
<small>Simulación de pasos aproximados. Datos procesados de EMT Madrid del <span id="bus-edition"></span> · <a href="https://www.crtm.es/" target="_blank" rel="noopener">Powered by CRTM</a></small>`:''}
${weather?'<label class="conditions">Paseo <select id="weather"><option value="clear">Despejado</option><option value="cloudy">Nublado</option><option value="fog">Niebla</option><option value="rain">Lluvia</option></select></label>':''}
${weather?'<label class="conditions"><input type="checkbox" id="ambience"> Sonido ambiente</label>':''}
<small class="fullNote">Hora de Madrid. Ángulos desde el norte geográfico, en sentido horario. Sombras orientativas. Alturas y terreno aproximados. El perfil Bajo omite sombras.</small>
<small class="compactNote">Madrid · Sombras orientativas · Sin sombras en Bajo</small>
</div></details></section>
<div id="location" role="img" aria-label="Tu posición" hidden></div>
<nav><button id="walk">A pie</button><button id="start">Inicio</button><button id="iso">Vista 3D</button><button id="plan">Plano ↑ N</button><label><input id="roads" type="checkbox" checked> Marcas</label></nav>
<aside id="legend"><div id="elevation">El Cañaveral · MDT05 IGN<br>569 m<span id="scale"></span>665 m</div><div id="heights"><b>Altura estimada</b><br><i style="--c:#93c8c0"></i>≤ 10 m<i style="--c:#4c9f99"></i>10–20 m<i style="--c:#246e77"></i>más de 20 m</div>
<span class="padHint">Mando · Izq. mover · Der. girar e inclinar<br>LT / RT zoom · A ir a pie</span><div id="info">Selecciona un volumen</div><span class="mouseHint">Arrastra para girar · Rueda para acercar · Botón derecho para mover<br>Mayús + clic para inspeccionar</span><span class="touchHint">Un dedo mueve · Dos dedos para ampliar, girar o inclinar<br>Mantén pulsado para inspeccionar</span></aside>
<aside id="help" hidden><b id="street"></b><span class="padHint">Mando · Izq. andar · Der. mirar<br>A interactuar · B mapa</span><span id="hint">WASD o flechas · Mayús + clic para inspeccionar · Esc para salir</span><small class="touchHint">Mantén pulsado para inspeccionar</small></aside>
<div class="stick" id="move"><div></div><span>ANDAR</span></div>
<div class="stick" id="look"><div></div><span>MIRAR</span></div>
<button id="action" hidden></button>
<button id="sources" aria-label="Fuentes del mapa" aria-expanded="false">i</button>
<footer>Relieve MDT05 suavizado · Alturas y anchos de vía estimados<br>
<a href="https://www.catastro.hacienda.gob.es/webinspire/index.html">D. G. del Catastro · INSPIRE</a> · MDT05 © IGN ·
<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors · ODbL</a><br>
<a href="https://download.geofabrik.de/europe/spain/madrid/">Geofabrik · ${timestamp.slice(0,10)}</a> · El Cañaveral<br><a href="https://sketchfab.com/3d-models/20f9af9b8a404d5cb022ac6fe87f21f5">Generic passenger car pack · Comrade1280</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Adaptado por Volta y El Cañaveral</footer>
<script id="map" type="application/json">${json.replaceAll('<','\\u003c')}</script>
<script>/* ${license} */\n${script.replaceAll('</script','<\\/script')}</script></body></html>`;
// Identificar la compilación completa, incluidos datos y rutas de los
// paquetes externos. El visor normal no necesita esta información.
const version=bench?createHash('sha256').update(html).digest('hex').slice(0,16):'';
const flags=process.argv.slice(2).filter(arg=>/^--[a-z0-9-]+$/.test(arg)).sort().join(' ');
writeFileSync(new URL('index.html',output),bench?
  html.replace('<title>',`<meta name="bench" content="${version}" data-flags="${flags}"><title>`):html);
