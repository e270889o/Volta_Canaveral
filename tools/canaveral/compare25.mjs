import {blocks,titles,sweeps} from './cameras25.mjs';
import {chromium} from 'playwright-core';
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {compareStyle,overlay,compareControls} from './overlay25.mjs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';

// Las fotos se enlazan solo desde work. La página de juego permanece intacta.
const captures=process.argv[2] || '../MappeoBarrio/captures';
const out='work/delibes25/'+(process.argv[3] || 'actual');
if(!/^work\/delibes25\/[\w-]+$/.test(out)) throw Error('Nombre de serie inválido');
mkdirSync(out,{recursive:true});
const series=(process.argv[3] || '').split('-')[0];
const seasons=process.argv.includes('--solsticios');
const profiles=process.argv.includes('--perfiles');
if(profiles&&seasons)throw Error('Separar los controles de perfil y de solsticio');
const selected=process.argv.slice(4).filter(arg=>!['--solsticios','--perfiles'].includes(arg));
const calendar=seasons?['2025-06-21','2025-12-21']:['2025-10-15'];
const observations=[];
const title=titles[series]??titles.delibes;
const views=blocks[series]??blocks.delibes;
for(const name of selected)if(!views.some(v=>v[0]===name))throw Error('Cámara desconocida '+name);
const template=readFileSync('work/pages/index.html','utf8');
const build=createHash('sha256').update(template).digest('hex');
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const errors=[];
let doc='<!doctype html><html lang="es"><meta charset="utf-8"><title>'+title+'</title><style>body{background:#15232b;color:white;font:16px system-ui}div{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}img{width:100%}a{color:#cef}'+compareStyle+'</style><h1>'+title+'</h1>Referencias locales · perspectiva aproximada · Madrid 15/10/2025 · 13 y 23 h';
if(seasons)doc=doc.replace('15/10/2025 · 13 y 23 h','21/06 y 21/12 de 2025 · 10, 14 y 17 h · Ultra');
try{
  const page=await browser.newPage({hasTouch:true,viewport:{width:840,height:690}});
  page.on('pageerror',e=>errors.push(e.message));
  for(const [name,u,v,heading,pitch,id,date] of views){
    if(selected.length && !selected.includes(name))continue;
    const html=template.replace(/(<script id="map" type="application\/json">)(.*?)(<\/script>)/s,(_,a,s,b)=>{
      const data=JSON.parse(s);
      Object.assign(data.start,{x:-92.79+Math.cos(.601)*u-Math.sin(.601)*v,
        z:-53.374+Math.sin(.601)*u+Math.cos(.601)*v,yaw:heading*Math.PI/180});
      return a+JSON.stringify(data)+b;
    });
    writeFileSync(out+'/visor.html',html);
    await page.goto(pathToFileURL(out+'/visor.html').href);
    await page.waitForFunction(()=>document.body.classList.contains('walking')).catch(err=>{
      throw errors.length?new Error(errors.join(' ').slice(0,500)):err;
    });
    await page.mouse.move(420,345);
    await page.mouse.down();
    await page.mouse.move(420,345-(pitch*Math.PI/180-.145)*200);
    await page.mouse.up();
    await page.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});
    doc+='<h2 id="'+name+'">'+name+' · '+[u,v,heading,pitch].join(' / ')+'</h2><div>';
    const link=(url,title)=>'<a href="'+url+'">'+title+'<img alt="'+title+'" src="'+url+'"></a>';
    let control='',available=false;
    if(id){
      const [dir,pos,h,p]=id.split('-');
      const sweep=sweeps[dir];
      const path=dir==='propia'?resolve(captures,'fotos-propias/delibes-001/foto-'+pos+'.jpg'):
        resolve(captures,sweep,'pos'+pos+'_h'+h+'_p'+p+'.png');
      available=existsSync(path);
      if(!seasons && dir!=='propia' && available && Number(h)===heading)
        control=overlay(name,pathToFileURL(path).href,id,date,pitch);
      if(!seasons && id==='propia-011' && name==='ajuste' && available)
        control=overlay(name,pathToFileURL(path).href,id,date,pitch,
          {f:540,cx:640,cy:480,pitch:19.347,origin:'delibes-001 · estimación de rectify11.py'});
      doc+=available?link(pathToFileURL(path).href,(dir==='propia'?'delibes-001 · ':'Street View · ')+id+' · '+date):'<span>Falta '+id+'</span>';
    }else doc+='<span>'+date+'</span>';
    if(seasons)doc+='<span>Junio</span><span>Diciembre</span>';
    const choose=index=>page.evaluate(index=>{
      const quality=document.querySelector('#quality');
      quality.value=String(index);
      quality.dispatchEvent(new Event('change'));
    },index);
    if(seasons||profiles)await choose(seasons?3:1);
    for(const hour of seasons?[10,14,17]:[13,23]){
      if(seasons)doc+='<span>'+hour+' h</span>';
      for(const day of calendar){
        await page.evaluate(([h,day])=>{
          document.querySelector('#date').value=day;
          const time=document.querySelector('#time');
          time.value=h+':00';
          time.dispatchEvent(new Event('input'));
          return new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));
        },[hour,day]);
        if(errors.length)throw Error(errors.join(' '));
        const file=name+'-'+(seasons?day+'-':'')+hour+'.png';
        const state=await page.evaluate(()=>({
          angles:document.querySelector('#angles').textContent,
          quality:document.querySelector('#performance').textContent,
          stamp:document.querySelector('#stamp').textContent
        }));
        observations.push({file,name,u,v,heading,pitch,day,hour,...state,
          id,date,available,overlay:!!control,build});
        await page.screenshot({path:out+'/'+file});
        doc+=link(file,seasons?day+' · '+state.angles:hour+' h');
      }
    }
    if(profiles){
      // La pareja anterior es Medio. Volver a Medio sin recargar la cámara
      // permite distinguir las diferencias de perfil de un cambio persistente.
      for(const index of [0,2,3,1]){
        await choose(index);
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r)))));
        const state=await page.evaluate(()=>({
          quality:document.querySelector('#performance').textContent,
          stamp:document.querySelector('#stamp').textContent
        }));
        const profile=['Bajo','Medio','Alto','Ultra'][index];
        if(!state.quality.startsWith(profile)||!state.stamp.includes('23:00')||errors.length)
          throw Error('Revisar perfil '+profile+' en '+name+' '+errors.join(' '));
        const file=name+'-23-'+index+'.png';
        observations.push({file,name,u,v,heading,pitch,day:calendar[0],hour:23,...state,
          id,date,available,overlay:!!control,build});
        await page.screenshot({path:out+'/'+file});
        doc+=link(file,'23 h · '+profile+(index===1?' de vuelta':''));
      }
    }
    doc+='</div>'+control;
    console.log(name);
  }
  if(series==='comercios'&&!profiles&&!seasons){
    const labels=['Ferrokey y Loterías','Farmacia · esquina de Igualdad','Mascotiti y Megafruta',
      'Galerna','Nine Fitness','Redpiso y Caprichos','Arturo’s','Seven, Sapporo Ramen y Forno Gamberro',
      'Casa Elías','Delibes 25 · frente','Delibes 25 · vista oblicua',
      'Separación entre locales','Ferrokey · vista desde la puerta','Forno Gamberro y Sapporo',
      'Redpiso · esquina','La avenida desde el paso'];
    doc=`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${title}</title><style>
      body{margin:4vw auto;padding:0 4vw;max-width:1320px;background:#102328;color:#f6f1e7;font:16px system-ui}
      h1{font-size:clamp(28px,4vw,60px);letter-spacing:-.04em;margin:.4em 0}
      h2{margin:2em 0 .6em;font-weight:500}a{color:#a7e4c9;text-decoration:none}
      section{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:16px}
      img{display:block;width:100%;margin-top:.5em;border-radius:6px}p{color:#bed0cf}
      </style>EL CAÑAVERAL · MADRID<h1>${title}</h1>
      <p>Simulación del 15 de octubre de 2025 · Pulsa cada vista para ampliarla. La división de Loterías y los interiores son aproximados.</p>
      <a href="../../pages/index.html">Abrir el paseo 3D ↗</a>`;
    for(const [i,[name]] of views.entries()){
      const pair=observations.filter(o=>o.name===name);
      if(!pair.length)continue;
      doc+='<h2>'+labels[i]+'</h2><section>';
      for(const {file,hour} of pair)doc+=`<a href="${file}">${hour}:00<img alt="${labels[i]}" src="${file}"></a>`;
      doc+='</section>';
    }
  }
  writeFileSync(out+'/index.html',doc+(series==='comercios'&&!profiles&&!seasons?'':compareControls)+'</html>');
  writeFileSync(out+'/camaras.json',JSON.stringify(observations,null,2));
}finally{await browser.close();}
