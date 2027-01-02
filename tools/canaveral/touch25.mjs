// R06. Chrome de escritorio, controles táctiles y densidad de pantalla emulados.
import {chromium} from 'playwright-core';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';

const wallTime=process.argv.includes('--reloj');
const profile=process.argv.includes('--perfil');
const baseline=process.argv.includes('--base');
const out='work/delibes25/'+(profile?'tacto-perfil':wallTime?'tacto-reloj':'tacto')+(baseline?'-base':'');
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const viewport={width:390,height:844},deviceScaleFactor=2;
const errors=[],checks=[];
const report={chrome:browser.version(),viewport,deviceScaleFactor,wallTime,baseline,checks,errors,gestures:[]};
try{
  const page=await browser.newPage({isMobile:true,hasTouch:true,viewport,deviceScaleFactor});
  const input=await page.context().newCDPSession(page);
  // Solo para atribución local. No usar los tiempos instrumentados como base.
  if(profile)await page.addInitScript(()=>{
    const calls=[],kinds=new WeakMap();
    window.turnCalls=calls;
    for(const name of ['shaderSource','attachShader','compileShader','linkProgram','getProgramParameter',
        'getShaderInfoLog','getShaderParameter','getProgramInfoLog','getActiveAttrib','useProgram',
        'getUniformLocation','getActiveUniform','getAttribLocation','texImage2D','texSubImage2D','texStorage2D',
        'generateMipmap','bufferData','drawElements','drawArrays','drawElementsInstanced']){
      const prototype=WebGL2RenderingContext.prototype;
      const method=prototype[name];
      prototype[name]=function(...args){
        if(name==='shaderSource'){
          const code=args[1];
          const type=code.match(/#define SHADER_TYPE (\w+)/)?.[1]??'otro';
          const feature=['hardwareRoom','bayCoord','windowCoord','outgoingLight+=diffuseColor.rgb',
            'streetPos','gl_PointSize'].find(id=>code.includes(id));
          kinds.set(args[0],feature??type);
        }
        if(name==='attachShader'){
          kinds.set(args[0],[kinds.get(args[0]),kinds.get(args[1])].filter(Boolean).join('/'));
        }
        if(!window.tracingTurn)return method.apply(this,args);
        const start=performance.now();
        const result=method.apply(this,args);
        const ms=performance.now()-start;
        if(ms>=2||name==='linkProgram'||name==='compileShader'||name.startsWith('tex')){
          calls.push({name,ms,start,kind:kinds.get(args[0]),width:args.at(-1)?.width,height:args.at(-1)?.height});
        }
        return result;
      };
    }
    if(PerformanceObserver.supportedEntryTypes.includes('long-animation-frame')){
      new PerformanceObserver(list=>{
        for(const entry of list.getEntries())if(window.tracingTurn){
          calls.push({name:'fotograma',start:entry.startTime,ms:entry.duration,
            scripts:entry.scripts.map(s=>[s.invoker,s.duration])});
        }
      }).observe({type:'long-animation-frame'});
    }
  });
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,200));});
  let file='work/pages/index.html';
  if(baseline){
    // Comparación opcional con el HTML conservado al iniciar B. Solo se
    // iguala la cámara, sin mezclar mallas ni materiales de las dos versiones.
    const tag=/(<script id="map" type="application\/json">)(.*?)(<\/script>)/s;
    const {start}=JSON.parse(readFileSync(file,'utf8').match(tag)[2]);
    const original=readFileSync('work/delibes25/base/visor.html','utf8');
    file=out+'/visor.html';
    writeFileSync(file,original.replace(tag,(_,a,data,b)=>a+JSON.stringify({...JSON.parse(data),start})+b));
  }
  await page.goto(pathToFileURL(file).href);
  const walking=()=>page.waitForFunction(()=>document.body.classList.contains('walking'));
  await walking();
  const frames=ms=>page.evaluate(duration=>new Promise(resolve=>{
    const start=performance.now();
    function tick(now){
      if(now-start>=duration)resolve(true);
      else requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }),ms);
  async function check(name){
    await frames(70);
    const state=await page.evaluate(()=>{
      const read=id=>document.querySelector(id).textContent;
      const pos=read('#street');
      const distance=pos.match(/(\d+) m del inicio/);
      return {pos,metres:distance?Number(distance[1]):null,stamp:read('#stamp'),
        quality:read('#performance'),walking:document.body.classList.contains('walking'),
        sticks:['#move','#look'].map(id=>document.querySelector(id).firstElementChild.style.transform)};
    });
    console.log(name,state.metres,state.quality);
    checks.push({name,...state});
    if(state.sticks.some(Boolean))errors.push(name+' mando sin soltar');
    await page.screenshot({path:out+'/'+name+'.png',scale:'css'});
    return state.metres;
  }
  async function stick(id,dx,dy,ms){
    const pad=page.locator('#'+id);
    await pad.waitFor({state:'visible',timeout:3000});
    const {x,y,width,height}=await pad.boundingBox();
    const point={x:x+width*(.5+.32*dx),y:y+height*(.5+.32*dy),id:1};
    // Medir sin intervenir en el bucle del visor. El desplazamiento y el giro
    // integran como máximo 50 ms por fotograma tras un atasco de renderizado.
    await page.evaluate(({ms,wallTime})=>{
      window.gesture=new Promise(resolve=>{
        let previous,elapsed=0,simulated=0,count=0,worst=0;
        const pauses=[];
        let active=false;
        document.addEventListener('pointerdown',()=>{active=true;},{once:true,capture:true});
        function tick(now){
          if(active&&previous!==undefined){
            const dt=now-previous;
            count++;
            elapsed+=dt;
            simulated+=Math.min(50,dt);
            worst=Math.max(worst,dt);
            if(dt>1000/30)pauses.push({elapsed,dt});
            if((wallTime?elapsed:simulated)>=ms){
              resolve({elapsed,simulated,count,worst,pauses});
              return;
            }
          }
          previous=now;
          requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    },{ms,wallTime});
    await frames(20);
    await input.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[point]});
    try{
      const result=await page.evaluate(()=>window.gesture);
      report.gestures.push({id,dx,dy,ms,...result});
    }
    finally{await input.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  }
  async function destination(label){
    await page.locator('#walk').tap();
    await page.locator('#go').selectOption({label},{timeout:5000});
    await walking();
  }
  for(const time of ['13:00','23:00']){
    const h=time.slice(0,2);
    await page.evaluate(value=>{
      document.querySelector('#date').value='2025-10-15';
      const clock=document.querySelector('#time');
      clock.value=value;
      clock.dispatchEvent(new Event('input'));
      const menu=document.querySelector('#quality');
      menu.value='auto';
      menu.dispatchEvent(new Event('change'));
    },time);
    await check(h+'-inicio');
    await stick('move',0,-1,550);
    const distance=await check(h+'-acera');
    if(!(distance>=3&&distance<=5))errors.push(h+' salida bloqueada');
    if(profile)await page.evaluate(()=>{window.tracingTurn=true;window.turnStart=performance.now();});
    await stick('look',1,0,1428);
    if(profile)report.gestures.at(-1).calls=await page.evaluate(()=>{
      window.tracingTurn=false;
      return window.turnCalls.splice(0).map(e=>({...e,start:e.start-window.turnStart}));
    });
    await check(h+'-giro');
    await stick('look',0,-1,370);
    await check(h+'-viviendas');
    await stick('look',0,1,370);
    await stick('move',0,-1,550);
    if(!(await check(h+'-vuelta')<=1))errors.push(h+' revisar regreso');
    await destination('MEGAFRUTA');
    await stick('move',0,-1,100);
    await check(h+'-puerta');
    await page.locator('#action').tap({timeout:3000});
    await page.waitForFunction(()=>document.querySelector('#street').textContent.includes('Archivo ficticio'));
    await check(h+'-archivo');
    await page.locator('#action').tap();
    await check(h+'-retorno');
    await destination('Inicio · Ferrokey');
    if(await check(h+'-mapa')!==0)errors.push(h+' destino de inicio incorrecto');
  }
  if(errors.length)throw Error(errors.join(' '));
}catch(error){
  if(errors.join(' ')!==error.message)errors.push(error.message.slice(0,420));
  throw error;
}finally{
  writeFileSync(out+'/control.json',JSON.stringify(report,null,2));
  await browser.close();
}
