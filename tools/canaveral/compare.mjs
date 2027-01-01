// Local-only proof sheets. Nothing from MappeoBarrio is copied into Pages.
import {chromium} from 'playwright-core';
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import survey from './survey.json' with {type:'json'};

const out='work/atlas', input='work/pages/index.html';
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const errors=[];
let doc=`<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>Control de fachadas</title>
<style>body{background:#102329;color:#e8f1ed;font:16px system-ui;margin:3vw}a{color:#86eacd}
section{padding:1em 0;min-height:75vh}div{display:grid;grid-template-columns:1fr 1fr;gap:12px}
img{width:100%;display:block;margin:10px 0} @media(max-width:720px){div{grid-template-columns:1fr}}</style>
<a href="index.html">← Atlas</a><h1>Pasaje Delibes · Bloque de bandas</h1>
${survey.id} · Posición y óptica aproximadas. Vistas del modelo en Ultra.`;
try{
  const page=await browser.newPage({hasTouch:true,viewport:{width:1024,height:768}});
  await page.addInitScript(()=>{Date.now=()=>Date.UTC(2026,1,1,12,30);});
  page.on('pageerror',e=>console.error(e.message)||errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
  for(const [name,face] of Object.entries(survey.faces)){
    doc+=`<section id="${name}"><h2>${name.toUpperCase()}</h2><p>${face.notes}</p>`;
    if(!face.photos.length){doc+='</section>';continue;}
    const [u,v,yaw,pitch]=face.camera;
    const html=readFileSync(input,'utf8').replace(/(<script id="map" type="application\/json">)(.*?)(<\/script>)/s,(_,a,s,b)=>{
      const data=JSON.parse(s);
      Object.assign(data.start,{x:-92.79+Math.cos(.601)*u-Math.sin(.601)*v,
        z:-53.374+Math.sin(.601)*u+Math.cos(.601)*v,yaw:Math.PI+.601+yaw});
      return a+JSON.stringify(data)+b;
    });
    writeFileSync('work/check-face.html',html);
    await page.goto(pathToFileURL('work/check-face.html').href);
    await page.waitForFunction(()=>document.body.classList.contains('walking'));
    await page.mouse.move(512,384);await page.mouse.down();
    await page.mouse.move(512,384-(pitch-.145)*200);await page.mouse.up();
    await page.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))));
    if(errors.length)throw Error(errors.join(' ').slice(0,500));
    await page.screenshot({path:out+'/'+name+'.png'});
    const photos=face.photos.map(i=>'../../../MappeoBarrio/captures/fotos-propias/'+survey.collection+'/foto-'+String(i).padStart(3,'0')+'.jpg');
    for(const src of photos)if(!existsSync(out+'/'+src))throw Error(src);
    doc+=`<div><a href="${photos[0]}">Fotografía ${face.photos[0]}<img src="${photos[0]}" alt="Referencia"></a>
      <a href="${name}.png">Modelo 3D<img src="${name}.png" alt="Vista del juego"></a></div>
      Otras vistas · ${photos.slice(1).map((src,i)=>'<a href="'+src+'">'+face.photos[i+1]+'</a>').join(' · ')}</section>`;
    console.log(name,face.photos);
  }
  writeFileSync(out+'/comparar.html',doc+'</html>');
}finally{await browser.close();}
