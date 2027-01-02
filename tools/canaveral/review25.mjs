// R06. Índice local de las comparativas. No lee ni distribuye las fotos.
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {existsSync,readFileSync,writeFileSync} from 'node:fs';
import {blocks,titles} from './cameras25.mjs';

const root='work/delibes25';
const build=createHash('sha256').update(readFileSync('work/pages/index.html')).digest('hex');
const keys=['delibes','nine','redpiso','mercado','escobar','alto','vial','bandas',
  'jardin','bosque','parque','plazas','jardines'];
assert.deepEqual(keys.slice().sort(),Object.keys(blocks).sort());
const [flag,captures]=process.argv.slice(2);
if(flag && !(flag==='--generar' && captures))
  throw Error('Uso: node tools/canaveral/review25.mjs [--generar ruta-de-capturas]');
const summary=[],cards=[],missing=[];
for(const key of keys){
  const folder=key==='delibes'?'actual':key+'-actual';
  if(flag){
    const run=spawnSync(process.execPath,['tools/canaveral/compare25.mjs',captures,folder],{stdio:'inherit'});
    if(run.error)throw run.error;
    assert.equal(run.status,0,folder);
  }
  const path=root+'/'+folder+'/';
  const records=JSON.parse(readFileSync(path+'camaras.json','utf8'));
  const index=readFileSync(path+'index.html','utf8');
  assert.equal(records.length,2*blocks[key].length,folder);
  const names=new Set();
  for(const [name,u,v,heading,pitch,id,date] of blocks[key]){
    const label=folder+'/'+name;
    assert.ok(!names.has(name),label);
    names.add(name);
    assert.ok(index.includes('<h2 id="'+name+'">'),label);
    const pair=records.filter(r=>r.name===name);
    assert.deepEqual(pair.map(r=>r.hour),[13,23],label);
    const images=pair.map(r=>{
      const file=name+'-'+r.hour+'.png';
      assert.deepEqual([r.file,r.build,r.u,r.v,r.heading,r.pitch,r.id,r.date,r.day],
        [file,build,u,v,heading,pitch,id,date,'2025-10-15'],label);
      assert.ok(r.stamp.includes(r.hour+':00') && r.stamp.includes('15/10'),label);
      assert.equal(r.available,pair[0].available,label);
      assert.ok(index.includes('href="'+file+'"')&&existsSync(path+file),file);
      const png=readFileSync(path+file);
      assert.equal(png.readUInt32BE(),0x89504e47,file);
      assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[840,690],file);
      return png;
    });
    assert.ok(!images[0].equals(images[1]),label+' sin cambio horario');
    const {available,overlay}=pair[0];
    if(id&&!available)missing.push(label+' '+id);
    const source=!id?'Control':!available?'Falta':id.startsWith('propia-')?'Propia':overlay?'Street View':'Desplazada';
    cards.push({key,folder,name,id,date,source,overlay});
  }
  const views=cards.filter(c=>c.key===key);
  summary.push({key,folder,cameras:views.length,photos:views.filter(c=>c.id).length,
    overlays:views.filter(c=>c.overlay).length});
}
console.table(summary);
const total=field=>summary.reduce((sum,row)=>sum+row[field],0);
const file=root+'/revision';
const movement=root+'/barrido/control.json';
const sweep=existsSync(movement)&&existsSync(root+'/barrido/index.html')&&
  JSON.parse(readFileSync(movement,'utf8')).build===build;
writeFileSync(file+'.json',JSON.stringify({build,summary,missing},null,2));
const options=keys.map(k=>'<option value="'+k+'">'+titles[k]+'</option>').join('');
const list=cards.map(({key,folder,name,id,date,source,overlay})=>{
  const link=folder+'/index.html#'+name;
  return `<article data-group="${key}" data-source="${source}" data-overlay="${overlay}">
  <a href="${link}"><small>${titles[key]}</small><strong>${name}</strong>
  <div>${[13,23].map(h=>`<img loading="lazy" width="420" height="345" src="${folder}/${name}-${h}.png" alt="${name} a las ${h} h">`).join('')}</div>
  ${source} ${id??''} · ${date}${overlay?' · Superponer':''}</a></article>`;
}).join('');
writeFileSync(file+'.html',`<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>El Cañaveral · Revisión de fachadas</title>
<style>
*{box-sizing:border-box}body{margin:0 auto;max-width:1550px;padding:2vw;background:#f4f1e9;color:#222f35;font:16px/1.5 system-ui}
h1{font-size:clamp(22px,3vw,40px);margin:0}form{position:sticky;top:0;background:#f4f1e9;padding:.6rem 0;border-bottom:1px solid #ccc}
select,input,button{font:inherit;max-width:100%;padding:.28rem;background:white;border:1px solid #889395;border-radius:4px}
button{cursor:pointer}form{display:flex;align-items:center;flex-wrap:wrap;gap:.4rem}label,output{margin-right:.5rem}label{display:inline-flex;align-items:center;gap:.2rem}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(520px,100%),1fr));gap:1rem}
a{display:block;color:#175461;text-decoration:none;padding:.75rem;background:white;height:100%}a:hover,a:focus{outline:2px solid #148477}
small{display:block;color:#576066}article div{display:flex;gap:2px;margin:.45rem 0}img{width:calc(50% - 1px);height:auto}
</style><h1>El Cañaveral · Revisión de fachadas</h1>
<p>15 de octubre de 2025 en el visor · 13 h a la izquierda y 23 h a la derecha.
Abre una pareja para revisar su referencia. En las vistas desplazadas, la foto de Street View es orientativa.
Las posiciones de las fotos propias son estimaciones. Los controles no tienen foto.</p>
<p>${cards.length} cámaras · ${cards.length*2} vistas · ${total('photos')-missing.length} con foto · ${total('overlays')} superposiciones · ${missing.length} referencias ausentes</p>
${sweep?'<p><a href="barrido/index.html">Paseo lateral · Ferrokey y viviendas, metro a metro →</a></p>':''}
<form onsubmit="return false"><select aria-label="Zona"><option value="">Todas las zonas</option>${options}</select>
<select aria-label="Fuente"><option value="">Todas las fuentes</option><option value="Street View">Street View alineada</option><option value="Desplazada">Desplazada</option><option>Propia</option><option>Control</option><option>Falta</option></select>
<input type="search" aria-label="Cámara o fecha" placeholder="Cámara o fecha">
<label><input type="checkbox"> Superposición</label><button type="reset">Restablecer</button> <output></output></form>
<main>${list}</main>
<script>
const form=document.querySelector('form'),[zone,source,query,overlay]=form.elements;
const cards=[...document.querySelectorAll('article')];
function update(){
  let count=0;
  for(const c of cards){
    c.hidden=!!((zone.value&&c.dataset.group!==zone.value)||(source.value&&source.value!==c.dataset.source)||
      (overlay.checked&&c.dataset.overlay!=='true')||!c.textContent.toLowerCase().includes(query.value.trim().toLowerCase()));
    if(!c.hidden)count++;
  }
  document.querySelector('output').value=count+' de '+cards.length;
}
form.oninput=update;form.onreset=()=>requestAnimationFrame(update);update();
</script></html>`);
console.log(cards.length,'cámaras',total('photos'),'con referencia prevista',total('overlays'),'superposiciones');
if(missing.length){console.warn('Referencias ausentes',missing);process.exitCode=1;}
