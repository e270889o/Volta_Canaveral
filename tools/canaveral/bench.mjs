import {chromium} from 'playwright-core';
import {localViewer} from './local.mjs';
import {mkdirSync,writeFileSync} from 'node:fs';
import {cpus,platform} from 'node:os';

import {summary as summarize} from './metrics.js';

const capture=process.argv.includes('--capture'), mobile=process.argv.includes('--touch');
const collect=process.argv.includes('--gc');
const fresh=process.argv.includes('--fresh');
const halfHour=process.argv.includes('--half-hour');
const sustain=halfHour||process.argv.includes('--sustain');
const observe=process.argv.includes('--observe');
const nightOnly=process.argv.includes('--night-only');
const serviceDay=process.argv.includes('--service-day');
if(serviceDay&&process.argv.includes('--dusk'))throw Error('La referencia de transporte solo usa día y noche');
if(nightOnly&&process.argv.includes('--dusk'))throw Error('Elegir --night-only o --dusk');
const workers=!process.argv.includes('--no-workers');
const routes=['--jumps','--limits','--sight','--crossing','--floor','--bus','--delibes','--alzado','--escaparate'].filter(k=>process.argv.includes(k));
if(routes.length>1)throw Error('Elegir un solo recorrido por serie');
if(sustain&&(capture||collect||routes.length||process.argv.includes('--gpu')||process.argv.includes('--uploads')))
  throw Error('Las pruebas de duración solo miden el recorrido normal y sin trazas por dibujo');
if(routes[0]==='--bus'&&process.argv.includes('--dusk'))throw Error('El recorrido de autobús solo tiene horas de día y noche');
if(process.argv.includes('--still')&&!capture)throw Error('--still requiere --capture');
if(capture&&collect)throw Error('Separar capturas y memoria');
const steps=Number(process.env.STEPS||12), runs=Number(process.env.RUNS||(sustain?1:3));
const quality=process.env.QUALITY||'1';
const dpr=Number(process.env.DPR||1);
if(!Number.isFinite(dpr)||dpr<1||dpr>4)throw Error('Revisar DPR');
const weather=process.env.WEATHER||'clear';
if(!['clear','cloudy','fog','rain'].includes(weather))throw Error('Revisar WEATHER');
if(!Number.isSafeInteger(steps)||steps<1||!Number.isSafeInteger(runs)||runs<1||
  !/^[0-3]$/.test(quality)||!/^[a-zA-Z0-9_-]+$/.test(process.env.SERIES||'base'))
  throw Error('Revisar STEPS, RUNS, QUALITY y SERIES');
const viewport=mobile?{width:390,height:844}:{width:960,height:540};
const output='work/results/'+(process.env.SERIES||'base')+'/'+(mobile?'touch':'desktop')+'-'+quality+
  (dpr===1?'':'-dpr'+dpr)+(halfHour?'-30min':'');
mkdirSync(output,{recursive:true});
const gzip=process.argv.includes('--gzip');
const server=await localViewer('bench',{gzip});
let browser;
try{
  const lights=nightOnly?['night']:process.argv.includes('--dusk')?['day','dusk','night']:['day','night'];
  for(const light of lights)for(let i=1;i<=(capture?1:runs);i++){
    browser??=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--enable-precise-memory-info']});
    const context=await browser.newContext({viewport,hasTouch:mobile,isMobile:mobile,deviceScaleFactor:dpr});
    if(observe)await context.addInitScript(()=>{
      // Solo tiempos y estado de la pestaña, sin URL ni pilas de ejecución.
      const log=window.benchLog={visibility:[],tasks:[],frames:[]};
      function record(){log.visibility.push([performance.now(),document.visibilityState]);}
      record();
      document.addEventListener('visibilitychange',record);
      for(const type of ['longtask','long-animation-frame']){
        if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
        const rows=type==='longtask'?log.tasks:log.frames;
        new PerformanceObserver(list=>{
          for(const e of list.getEntries())if(rows.length<2048)rows.push([e.startTime,e.duration]);
        }).observe({type});
      }
    });
    if(!workers)await context.addInitScript(()=>{
      window.Worker=class{constructor(){throw new DOMException('Worker bloqueado para la prueba','SecurityError');}};
    });
    if(process.argv.includes('--no-s3tc'))await context.addInitScript(()=>{
      const prototype=WebGL2RenderingContext.prototype,get=prototype.getExtension;
      prototype.getExtension=function(name){
        return /compressed_texture_s3tc/i.test(name)?null:get.call(this,name);
      };
    });
    await context.addInitScript(({light,quality,weather,bus})=>{
      window.benchWeather=weather;
      Date.now=()=>bus?Date.UTC(2027,0,2,light==='day'?12:1,light==='day'?32:2):
        Date.UTC(2026,1,1,light==='day'?12:light==='dusk'?17:21,30);
      localStorage.setItem('canaveral.graphics',quality);
    },{light,quality,weather,bus:serviceDay||process.argv.includes('--bus')});
    const errors=[];
    for(const cache of capture?['capture']:collect?['memory']:sustain?['sustain']:['cold','warm']){
      const page=await context.newPage();
      const retained=[];
      if(collect){
        const cdp=await context.newCDPSession(page);
        await page.exposeFunction('captureStop',async name=>{
          if(!name.startsWith('inicio'))return;
          await cdp.send('HeapProfiler.collectGarbage');
          retained.push({name,...await cdp.send('Runtime.getHeapUsage')});
        });
      }
      let fail;
      const crashed=new Promise((_,reject)=>{fail=reject;});
      page.on('pageerror',e=>fail(Error(e.message.slice(0,250))));
      page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300));});
      if(capture)await page.exposeFunction('captureStop',async name=>{
        await page.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});
        await page.screenshot({path:output+'/'+light+'-'+name+'.png'});
      });
      const variant=['multi','jumps','limits','sight','crossing','floor','bus','delibes','alzado','escaparate','na1','still','gpu','from-map','separate-tiles','uploads','sustain','half-hour','service-day']
        .filter(k=>process.argv.includes('--'+k)).map(k=>'&'+k).join('');
      await Promise.race([crashed,(async()=>{
        await page.goto('http://127.0.0.1:'+server.address().port+'/?steps='+(capture?1:steps)+variant,{timeout:120000});
        await page.waitForFunction(()=>window.result!==undefined,null,{timeout:halfHour?2100000:300000});
      })()]);
      if(errors.length)throw Error(errors.join('\n'));
      const result=await page.evaluate(()=>window.result);
      if(observe)result.observation=await page.evaluate(()=>window.benchLog);
      if(result.glError)throw Error('WebGL '+result.glError);
      const label=light+'-'+cache+'-'+i;
      const summary=summarize(result);
      console.log(label,result.gpu,summary);
      writeFileSync(output+'/'+label+'.json',JSON.stringify({label,summary,viewport,dpr,mobile,quality,weather,fresh,workers,gzip,retained,
        browser:browser.version(),platform:platform(),cpu:cpus()[0].model,...result},null,2));
      await page.close();
    }
    await context.close();
    if(fresh){await browser.close();browser=null;}
  }
}finally{
  await browser?.close();
  server.close();
}
