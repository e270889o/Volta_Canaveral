// Standalone inspection tool. Keep the generated data outside Volta's public assets.
import { gunzipSync } from 'node:zlib';
import { build } from 'vite';
import { site } from './solar.js';
import { ferrokeyStart } from './shops.js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const pages = process.argv.includes('--pages');
const base = new URL(pages ? './' : '../../work/canaveral/', import.meta.url);
const output = pages ? new URL('../../work/pages/', import.meta.url) : base;
mkdirSync(output, {recursive:true});
globalThis.self ??= globalThis;
const { unpack } = await import('../../src/data.js');
const read = name => readFileSync(new URL('data/'+name+'.json',base),'utf8');
const meta = JSON.parse(read('pilot'));
if(meta.crs!=='EPSG:25830' || String(meta.origin)!==String(site.origin))
  throw new Error('Recalibrar el norte y el reloj con check-solar.py');
const streets = read('streets');
const {head, lines} = await unpack([Buffer.from(streets)],'streets');
if (head.city !== 'canaveral' || String(head.origin) !== String(meta.origin))
  throw new Error('Unexpected map origin');
const cells = [];
let buildings = 0;
for (let i=0; i<head.cells.length; i+=2) {
  const name = head.cells.slice(i,i+2).join('_');
  const raw = read('cells/'+name);
  const cell = await unpack([Buffer.from(raw)],name);
  buildings += cell.head.own;
  cells.push(raw);
}
const {side, timestamp} = meta;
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
const json = JSON.stringify({...meta, paving, archiveExit:meta.start, start:ferrokeyStart(), streets, cells, furniture, leafAtlas, hatch:[carPack(''),carPack('_far')]});
const license = ['LICENSE','node_modules/three/LICENSE'].map(path=>readFileSync(path,'utf8')).join('\n');
const result = await build({ configFile:false, publicDir:false, build:{
  write:false, lib:{entry:'tools/canaveral/viewer.js', name:'Pilot', formats:['iife']}
}});
const script = [result].flat()[0].output.find(item => item.type === 'chunk').code;
writeFileSync(new URL('index.html',output), `<!doctype html>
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
</style>
<body class="loading">
${readFileSync(new URL('./loading.html',import.meta.url),'utf8')}
<header><small>MADRID · PILOTO 01</small><h1>El Cañaveral</h1>
${side} × ${side} m · ${buildings} volúmenes · ${lines("edge").n} tramos<br>
<span style="color:#a8491e">Miguel Delibes 25 · ${cells.length} celdas</span></header>
<label id="graphics">Gráficos
<select id="quality" aria-label="Perfil gráfico">
<option value="auto">Automático</option><option value="3" selected>Ultra</option><option value="2">Alto</option><option value="1">Medio</option><option value="0">Bajo</option>
</select><span id="performance"></span></label>
<button id="pin">Inicio · Ferrokey</button>
<section id="tools">
<select id="go" aria-label="Ir a un punto del mapa"><option value="">Ir a…</option></select>
<details id="solar"><summary id="stamp" aria-label="Fecha y hora solar"></summary>
<div id="clock">
Hora de Madrid
<label><input id="date" type="date" min="1970-01-01" max="2099-12-31" aria-label="Fecha"></label>
<input id="time" type="time" aria-label="Hora">
<label hidden><input id="late" type="checkbox"> Segunda hora de otoño</label>
<input type="range" min="0" max="1439" id="minutes" aria-label="Minuto del día">
<output id="angles"></output><button id="now">Volver a ahora</button>
<small>Ángulos desde el norte geográfico, en sentido horario. Sombras orientativas. Alturas y terreno aproximados. El perfil Bajo omite sombras.</small>
</div></details></section>
<div id="location" role="img" aria-label="Tu posición" hidden></div>
<nav><button id="walk">A pie</button><button id="start">Inicio</button><button id="iso">Vista 3D</button><button id="plan">Plano ↑ N</button><label><input id="roads" type="checkbox" checked> Marcas</label></nav>
<aside id="legend"><div id="heights"><b>Altura estimada</b><br><i style="--c:#93c8c0"></i>≤ 10 m<i style="--c:#4c9f99"></i>10–20 m<i style="--c:#246e77"></i>más de 20 m</div>
<div id="info">Selecciona un volumen</div>Arrastra para girar · Rueda o pellizco para acercar</aside>
<aside id="help" hidden><b id="street"></b><span id="hint">WASD o flechas · Arrastra para mirar · Esc para salir</span></aside>
<div class="stick" id="move"><div></div><span>ANDAR</span></div>
<div class="stick" id="look"><div></div><span>MIRAR</span></div>
<button id="action" hidden></button>
<button id="sources" aria-label="Fuentes del mapa" aria-expanded="false">i</button>
<footer>Piloto plano · Relieve exterior aproximado · Alturas y anchos de vía estimados<br>
<a href="https://www.catastro.hacienda.gob.es/webinspire/index.html">D. G. del Catastro · INSPIRE</a> · MDT05 © IGN ·
<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors · ODbL</a><br>
<a href="https://download.geofabrik.de/europe/spain/madrid/">Geofabrik · ${timestamp.slice(0,10)}</a> · Piloto de El Cañaveral<br><a href="https://sketchfab.com/3d-models/20f9af9b8a404d5cb022ac6fe87f21f5">Generic passenger car pack · Comrade1280</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> · Adaptado por Volta y El Cañaveral</footer>
<script id="map" type="application/json">${json.replaceAll('<','\\u003c')}</script>
<script>/* ${license} */\n${script.replaceAll('</script','<\\/script')}</script></body></html>`);
