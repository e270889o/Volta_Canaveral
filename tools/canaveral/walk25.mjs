// Control visual de la acera en Chrome local, sin instrumentar viewer.js.
import {sweepReview} from './overlay25.mjs';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright-core';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const north=.601,southYaw=north+Math.PI,eastYaw=north+Math.PI/2;
const start25=[11.43,2.4,north];
// Una ruta por ejecución. Mantener la salida al lado del origen y del rumbo
// para poder repetir un recorrido sin depender de las demás opciones.
const routes={
  recorrido:['recorrido',...start25],
  barrido:['barrido',...start25],
  acera:['acera',...start25],
  salida:['salida',...start25],
  destinos:['destinos',...start25],
  vado:['vado',-41.7,194.64,southYaw],
  esquina:['esquina',-132.35,190.54,southYaw],
  rebaje:['rebaje',-154.48,186.4,eastYaw],
  contenedores:['contenedores',-142.59,159.55,southYaw],
  aparatos:['aparatos',-132.35,209.88,southYaw],
  parque:['parque-sur',-142.59,186.95,eastYaw],
  jardines:['jardines-oeste',-82.12,209.71,southYaw],
  ladrillo:['jardines-este',-2.94,209.71,southYaw],
  bosque:['bosque-acceso',-78.88,195.82,north],
  imperio:['imperio-acceso',-4.7,195.82,north],
  alto:['alto-acceso',-142.85,139.76,eastYaw],
  mercado:['mercado-acceso',-41.7,51,southYaw],
  pasaje:['pasaje',-41.7,82,southYaw],
  paseo:['alto-paseo',-113.4,86,southYaw],
  mediana:['mediana',17.5,24.2,north-Math.PI/2],
  semaforo:['semaforo',20.7,1.52,southYaw],
  cruce:['cruce',28.8,-9.53,eastYaw],
  galerna:['galerna',-39.1,-7.7,eastYaw],
  igualdad:['igualdad',30,-37.4,north-Math.PI/2],
  plano:['plano',-25.44,44.09,Math.PI/3]
};
const route=(process.argv[2]??'recorrido').replace(/^--/,'');
if(process.argv.length>3||!Object.hasOwn(routes,route))
  throw Error('Elegir una ruta entre '+Object.keys(routes).map(k=>'--'+k).join(', '));
const [folder,u,v,yaw]=routes[route];
const out='work/delibes25/'+folder;
const sweep=route==='barrido';
const gap=route==='vado';
const along=route==='esquina';
const across=route==='rebaje';
const bins=route==='contenedores';
const exercise=route==='aparatos';
const garden=exercise||bins||route==='parque';
const patio=route==='jardines';
const east=route==='ladrillo';
const south=patio||east;
const bosque=route==='bosque';
const avenue=south||bosque||route==='imperio';
const park=route==='alto';
const market=route==='mercado';
const lane=market||route==='pasaje';
const path=lane||route==='paseo';
const median=route==='mediana';
const lights=route==='semaforo';
const crossing=route==='cruce';
const terrace=route==='galerna';
const sidewalk=route==='acera';
const start=route==='salida';
const shops=route==='destinos';
const plan=route==='plano';
const gate=terrace||route==='igualdad';
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const errors=[];
const template=readFileSync('work/pages/index.html','utf8');
const build=createHash('sha256').update(template).digest('hex');
const report={chrome:browser.version(),viewport:[800,540],route,build,checks:[],errors};
try{
  const page=await browser.newPage({viewport:{width:800,height:540},hasTouch:true});
  if(sweep)await page.addInitScript(()=>{
    window.pad={connected:true,mapping:'standard',index:0,buttons:[],axes:[0,0,0,0]};
    Object.defineProperty(navigator,'getGamepads',{value:()=>[window.pad]});
  });
  page.on('pageerror',err=>errors.push(err.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
  const html=template.replace(/(<script id="map" type="application\/json">)(.*?)(<\/script>)/s,(_,a,s,b)=>{
    if(start||shops)return a+s+b;
    const data=JSON.parse(s);
    Object.assign(data.start,{x:-92.79+Math.cos(.601)*u-Math.sin(.601)*v,
      z:-53.374+Math.sin(.601)*u+Math.cos(.601)*v,yaw});
    return a+JSON.stringify(data)+b;
  });
  const frames=n=>page.evaluate(count=>new Promise(resolve=>{
    function tick(){if(--count<=0)resolve(true);else requestAnimationFrame(tick);}
    requestAnimationFrame(tick);
  }),n);
  async function check(name){
    await frames(3);
    const state=await page.evaluate(()=>({
      pos:document.querySelector('#street').textContent,
      quality:document.querySelector('#performance').textContent,
      stamp:document.querySelector('#stamp').textContent
    }));
    report.checks.push({name,...state});
    console.log(name,state.pos,state.quality);
    await page.screenshot({path:out+'/'+name+'.png'});
  }
  async function move(key,ms){
    await page.keyboard.down(key);
    await page.evaluate(duration=>new Promise(resolve=>{
      const start=performance.now();
      function tick(){if(performance.now()-start>=duration)resolve(true);else requestAnimationFrame(tick);}
      requestAnimationFrame(tick);
    }),ms);
    await page.keyboard.up(key);
  }
  const profile=value=>page.evaluate(v=>{
    const select=document.querySelector('#quality');
    select.value=v;
    select.dispatchEvent(new Event('change'));
  },value);
  const rotate=async(dx,dy)=>{
    await page.mouse.move(dx>0?60:740,260);
    await page.mouse.down();
    await page.mouse.move((dx>0?60:740)+dx,260+dy);
    await page.mouse.up();
  };
  writeFileSync(out+'/visor.html',html);
  await page.goto(pathToFileURL(out+'/visor.html').href);
  await page.waitForFunction(()=>document.body.classList.contains('walking')).catch(err=>{
      throw errors.length?new Error(errors.join(' ').slice(0,500)):err;
    });
  await page.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});
  for(const h of gate?[13,20,23]:[13,23]){
    await page.evaluate(hour=>{
      document.querySelector('#date').value='2025-10-15';
      const time=document.querySelector('#time');
      time.value=hour+':00';
      time.dispatchEvent(new Event('input'));
    },h);
    await profile('3');
    await check(h+'-inicio');
    if(sweep){
      // Mando simulado a velocidad peatonal. El visor sigue dibujando y
      // andando durante cada captura. Las distancias del rótulo se redondean.
      const slide=async(direction,label)=>{
        await page.evaluate(d=>{window.pad.axes[0]=d*.48;},direction);
        try{
          for(let i=1;i<=7;i++){
            const target=direction<0?i:7-i;
            await page.waitForFunction(m=>{
              const text=document.querySelector('#street').textContent;
              return Number(text.match(/(\d+) m del inicio/)?.[1])===m;
            },target,{timeout:4000});
            if(i===7)await page.evaluate(()=>{window.pad.axes[0]=0;});
            await check(h+'-'+label+'-'+target);
            if(Number(report.checks.at(-1).pos.match(/(\d+) m del inicio/)?.[1])!==target)
              errors.push('Revisar el barrido '+h+' '+label+' '+target);
          }
        }finally{
          await page.evaluate(()=>{window.pad.axes[0]=0;});
        }
      };
      await slide(-1,'local');
      await rotate(0,-135);
      await check(h+'-vivienda-7');
      await slide(1,'vivienda');
      await rotate(0,135);
      continue;
    }
    if(lights){
      const phase=async(lo,hi,label)=>{
        const ms=await page.evaluate(([lo,hi])=>new Promise(resolve=>{
          const first=performance.now();
          function frame(now){
            const t=now%36000;
            if(t>=lo&&t<hi)resolve(t);
            else if(now-first>37000)resolve(-1);
            else requestAnimationFrame(frame);
          }
          requestAnimationFrame(frame);
        }),[lo,hi]);
        if(ms<0)throw Error('Ciclo ausente en '+label);
        await check(h+'-'+label);
        report.checks.at(-1).ms=ms;
      };
      await phase(1000,13000,'espera');
      await phase(14500,16500,'ambar');
      await phase(18400,23000,'paso');
      await move('w',2830);
      await check(h+'-mediana');
      await rotate(628,0);
      await check(h+'-opuesto');
      await move('w',2830);
      await check(h+'-vuelta');
      await rotate(-628,0);
      const [far,view,back]=report.checks.slice(-3).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(far>=19&&view>=19&&back<=1))errors.push('Revisar el paso de Ferrokey '+[far,view,back]);
      continue;
    }
    if(gap||along||across){
      const ms=along?2890:2300;
      await move('w',ms);
      await check(h+'-acera');
      await rotate(628,0);
      await check(h+'-opuesto');
      await move('w',ms);
      await check(h+'-regreso');
      await rotate(-628,0);
      const [far,,back]=report.checks.slice(-3).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(far>=(along?19:15)&&back<=1))errors.push('Revisar el rebaje '+[far,back]);
      continue;
    }
    if(garden){
      const end=bins?1970:2240;
      await move('w',1830);
      await check(h+'-centro');
      const turn=exercise?-314:314;
      await rotate(turn,0);
      await check(h+'-lado');
      await rotate(-turn,0);
      await move('w',end);
      await check(h+'-salida');
      await move('s',end+1830);
      await check(h+'-vuelta');
      const [mid,,far,back]=report.checks.slice(-4).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(mid>=12&&far>=(bins?25:27)&&back<=1))errors.push('Revisar '+out+' '+[mid,far,back]);
      continue;
    }
    if(avenue){
      for(const [key,ms,spot] of [['a',5220,east?'escobar':bosque?'alto':'pasaje'],['d',5220,'portal'],
          ['d',4080,patio?'alto':east||bosque?'pasaje':'escobar'],['a',4080,'vuelta'],['w',890,'cierre'],['s',south?236:bosque?88:66,'regreso']]){
        await move(key,ms);
        await check(h+'-'+spot);
      }
      const d=report.checks.slice(-6).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(d[0]>=35&&d[1]<=1&&d[2]>=27&&d[3]<=1&&d[4]<=2&&d[5]<=1))
        errors.push('Revisar el paso por Imperio '+d);
      continue;
    }
    if(park){
      await move('w',1480);
      await check(h+'-entrada');
      await rotate(314,0);
      await move('w',2710);
      await check(h+'-sendero');
      await move('s',2710);
      await check(h+'-giro');
      await rotate(-314,0);
      await move('s',1480);
      await check(h+'-regreso');
      const [inward,far,turn,back]=report.checks.slice(-4).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(inward>=10&&far>=21&&turn>=10&&back<=1))errors.push('Revisar el acceso al parque');
      continue;
    }
    if(path){
      for(const [key,ms,spot] of [['w',5500,'centro'],['w',lane?6800:5450,'imperio'],['s',lane?12300:10950,'regreso']]){
        await move(key,ms);
        await check(h+'-'+spot);
      }
      const [mid,far,back]=report.checks.slice(-3).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(mid>=37&&far>=(lane?84:75)&&back<=1))errors.push('Revisar '+out);
      continue;
    }
    if(median){
      for(const [key,ms,spot] of [['w',2600,'banco'],['w',3100,'matas'],['w',1600,'final'],['s',7300,'regreso']]){
        await move(key,ms);
        await check(h+'-'+spot);
      }
      const d=report.checks.slice(-4).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(d[0]>=17&&d[1]>=39&&d[2]>=50&&d[3]<=1))errors.push('Revisar el paseo de la mediana '+d);
      continue;
    }
    if(crossing){
      for(const [key,ms,spot] of [['w',660,'bolardos'],['w',1080,'mediana'],['s',1740,'regreso']]){
        await move(key,ms);
        await check(h+'-'+spot);
      }
      const [edge,end,back]=report.checks.slice(-3).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(edge>=4&&end>=11&&back<=1))errors.push('Revisar el cruce de Igualdad '+[edge,end,back]);
      continue;
    }
    if(shops){
      report.destinations=await page.locator('#go option').allTextContents();
      for(const name of ['Galerna','Veterinario','MEGAFRUTA','Loterías','FARMACIA','Inicio · Ferrokey']){
        if(!report.destinations.includes(name))throw Error('Falta el destino '+name);
        await page.evaluate(label=>{
          const menu=document.querySelector('#go');
          menu.selectedIndex=[...menu.options].findIndex(o=>o.textContent===label);
          menu.dispatchEvent(new Event('change'));
        },name);
        await check(h+'-destino-'+name.split(' ')[0]);
        if(name==='MEGAFRUTA'){
          await move('w',100);
          await page.keyboard.press('e');
          await page.waitForFunction(()=>document.querySelector('#street').textContent.includes('Archivo ficticio'),null,{timeout:4000});
          await check(h+'-archivo');
          await page.keyboard.press('e');
          await page.waitForFunction(()=>!document.querySelector('#street').textContent.includes('Archivo ficticio'),null,{timeout:4000});
          await check(h+'-retorno');
        }
      }
      continue;
    }
    if(start){
      await move('w',560);
      await check(h+'-bordillo');
      await rotate(628,0);
      await check(h+'-vista');
      await rotate(-628,0);
      await move('s',560);
      await check(h+'-retorno');
      const [edge,view,back]=report.checks.slice(-3).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      if(!(edge===4&&view===4&&back<=1))errors.push('Revisar salida de Ferrokey '+[edge,view,back]);
      continue;
    }
    if(sidewalk){
      for(const [key,ms,spot] of [['a',6530,'galerna'],['d',6530,'retorno'],['d',950,'farmacia'],['a',950,'inicio2']]){
        await move(key,ms);
        await check(h+'-'+spot);
      }
      const distances=report.checks.slice(-4).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
      const [west,back,east,end]=distances;
      if(!(west>=44&&back<=1&&east>=6&&end<=1))errors.push('Revisar acera junto a los árboles '+distances);
      continue;
    }
    if(plan){
      for(const id of ['walk','plan','iso','walk']){
        await page.evaluate(id=>document.getElementById(id).click(),id);
        await check(h+'-'+report.checks.length+'-'+id);
      }
      if(!await page.evaluate(()=>document.body.classList.contains('walking')))
        errors.push('No se reanudó el paseo desde el plano');
      continue;
    }
    if(gate){
      await move('w',850);
      await check(h+'-porton');
      const distance=Number(report.checks.at(-1).pos.match(/(\d+) m del inicio/)?.[1]);
      if(distance!==3)errors.push('Colisión de cierre fuera de tolerancia: '+distance);
      await move('s',360);
      await check(h+'-retorno');
      continue;
    }
    await move('a',330);
    await check(h+'-oeste');
    await move('d',660);
    await check(h+'-este');
    await move('a',330);
    await rotate(628,0);
    await check(h+'-giro');
    await rotate(-628,-135);
    await check(h+'-alto');
    await profile('0');
    await check(h+'-bajo');
    await profile('3');
    await check(h+'-vuelta');
    await rotate(0,135);
  }
  if(terrace){
    await rotate(-314,25);
    await move('w',2600);
    await check('pasaje-fondo');
    await move('s',2600);
    await check('pasaje-regreso');
    await rotate(628,0);
    await move('w',1400);
    await check('pasaje-avenida');
    const [far,start,end]=report.checks.slice(-3).map(c=>Number(c.pos.match(/(\d+) m del inicio/)?.[1]));
    if(!(far>=16&&start<=1&&end>=9))errors.push('Revisar el paso junto a Galerna');
  }else if(gate){
    await rotate(314,25);
    await move('w',2200);
    await check('igualdad-norte');
    await move('s',2200);
    await check('igualdad-regreso');
    await rotate(-628,0);
    await move('w',3800);
    await check('igualdad-farmacia');
    if(!report.checks.at(-1).pos.match(/(2[4-9]|3[0-1]) m del inicio/))
      errors.push('Revisar el paso hacia la farmacia');
  }else if(route==='recorrido'){
    await profile('auto');
    report.stop=await page.evaluate(()=>new Promise(resolve=>{
      const start=performance.now(), deltas=[], changes=[], pauses=[];
      let previous=start;
      function frame(){
        const now=performance.now();
        const dt=now-previous;
        deltas.push(dt);
        previous=now;
        const label=document.querySelector('#performance').textContent;
        if(dt>1000/30)pauses.push({t:Math.round(now-start),ms:Number(dt.toFixed(2)),label});
        if(label!==changes.at(-1)?.label)changes.push({label,t:Math.round(now-start)});
        if(now-start<30000)return requestAnimationFrame(frame);
        deltas.sort((a,b)=>a-b);
        resolve({duration:now-start,frames:deltas.length,p99:deltas[Math.ceil(.99*deltas.length)-1],
          worst:deltas.at(-1),changes,pauses});
      }
      requestAnimationFrame(frame);
    }));
    await check('parada');
    await move('w',870);
    await check('umbral');
    await move('s',480);
    await check('retirada');
  }
  if(errors.length)throw Error(errors.join(' ').slice(0,500));
  if(sweep)writeFileSync(out+'/index.html',sweepReview);
}finally{
  writeFileSync(out+'/control.json',JSON.stringify(report,null,2));
  await browser.close();
}
