import {createServer} from 'vite';
import {chromium} from 'playwright-core';
import {mkdirSync,writeFileSync} from 'node:fs';

const mobile=process.argv.includes('--movil');
const out='work/delibes25/'+(mobile?'umbral-movil':'umbral');
mkdirSync(out,{recursive:true});
const server=await createServer({configFile:false,publicDir:false,
  server:{host:'127.0.0.1',port:5287,strictPort:true,hmr:false}});
await server.listen();
let browser;
try{
  browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  const viewport=mobile?{width:390,height:844}:{width:920,height:600};
  const page=await browser.newPage({viewport,hasTouch:true,isMobile:mobile,deviceScaleFactor:mobile?2:1});
  async function look(dx,dy=0){
    // Dos gestos de 90 grados caben en la anchura del teléfono.
    const n=mobile?Math.ceil(Math.abs(dx)/270):1;
    const x=(viewport.width-dx/n)/2,y=viewport.height/2;
    if(!mobile){
      await page.mouse.move(x,y);
      await page.mouse.down();
      await page.mouse.move(x+dx,y+dy);
      await page.mouse.up();
      return;
    }
    const session=await page.context().newCDPSession(page);
    const gesture=(type,touchPoints)=>session.send('Input.dispatchTouchEvent',{type,touchPoints});
    try{
      for(let i=0;i<n;i++){
        await gesture('touchStart',[{x,y}]);
        await gesture('touchMove',[{x:x+dx/n,y:y+dy/n}]);
        await gesture('touchEnd',[]);
      }
    }finally{await session.detach();}
  }
  const errors=[];
  const readings=[];
  let aborted=0;
  page.on('requestfailed',request=>{
    if(aborted && new URL(request.url()).pathname.endsWith('/hardware-room.js'))return;
    errors.push('Carga inesperada fallida '+new URL(request.url()).pathname);
  });
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message);});
  page.on('console',m=>{
    if(m.type()!=='error')return;
    if(aborted&&m.text().includes('ERR_FAILED')&&m.location().url.includes('/hardware-room.js'))return;
    errors.push(m.text().slice(0,500));
    console.error(m.text().slice(0,200));
  });
  await page.addInitScript(()=>{
    window.pad={connected:true,mapping:'standard',index:0,buttons:[],axes:[0,0,0,0]};
    Object.defineProperty(navigator,'getGamepads',{value:()=>[window.pad]});
  });
  await page.goto('http://127.0.0.1:5287/tools/canaveral/threshold25.html');
  const capture=async name=>{
    const reading=await page.locator('output').evaluate(o=>({
      eye:Number(o.dataset.eye),x:Number(o.dataset.x),time:document.querySelector('input').value,
      zone:o.textContent.split(' · ')[0],z:Number(o.dataset.z),display:o.dataset.display
    }));
    readings.push({name,...reading});
    console.log(name,reading.zone,reading.z,reading.display);
    const virtual=['inicio','sin-sala','pendiente'].includes(name);
    if(reading.display!==(virtual?'virtual':'sala'))errors.push('Representación incorrecta en '+name);
    if(Math.abs(reading.z)<.25&&Math.abs(reading.eye-1.65)>.002)
      errors.push('Desnivel en el umbral');
    if(reading.z<0&&reading.eye!==1.65)errors.push('Desnivel interior');
    if(/-(umbral|reentrada)$/.test(name)&&Math.abs(reading.z)>.15)
      errors.push('Revisar parada ante la puerta '+name);
    if(/-(salida|fuera)$/.test(name)&&Math.abs(reading.z-3.3)>.2)
      errors.push('Revisar parada en la acera '+name);
    await page.screenshot({path:out+'/'+name+'.png'});
  };
  const walk=async(key,zone,method)=>{
    const dir=key==='w'?-1:1;
    const cdp=await page.context().newCDPSession(page);
    const input=async down=>{
      if(method==='mando')return page.evaluate(v=>window.pad.axes[1]=v,down?dir:0);
      if(method==='tacto'){
        const b=await page.locator('button[value="Key'+key.toUpperCase()+'"]').boundingBox();
        return cdp.send('Input.dispatchTouchEvent',{type:down?'touchStart':'touchEnd',
          touchPoints:down?[{x:b.x+b.width/2,y:b.y+b.height/2}]:[]});
      }
      return down?page.keyboard.down(key):page.keyboard.up(key);
    };
    await input(true);
    try{
      await page.waitForFunction(([target,sign,gamepad])=>{
        const z=Number(document.querySelector('output').dataset.z);
        if(!(sign*z>=sign*target))return false;
        // Soltar el eje simulado al observar el cruce en el navegador.
        // El viaje de vuelta al proceso de prueba puede tardar varios cuadros.
        if(gamepad)window.pad.axes[1]=0;
        return true;
      },[zone,dir,method==='mando'],{timeout:8000});
    }finally{
      await input(false);
      await cdp.detach();
    }
  };
  await page.waitForFunction(()=>document.querySelector('output').textContent.includes('Acera'),null,{timeout:10000});
  await capture('inicio');
  if(readings[0].eye<1.7)throw Error('Revisar el desnivel exterior');
  for(const method of ['teclado','tacto','mando']){
    const setTime=async time=>{
      await page.locator('input').fill(time);
      await page.locator('input').blur();
    };
    await setTime('13:00');
    await walk('w',.06,method);
    await capture(method+'-umbral');
    if(method==='teclado'){
      for(const [x,y,name] of [[120,644,'calle'],[644,120,'sala']]){
        await look(y-x);
        await capture(name);
      }
    }
    await walk('w',-2.24,method);
    await capture(method+'-dentro');
    await walk('s',3.3,method);
    await capture(method+'-fuera');
    await setTime('23:00');
    await walk('w',.06,method);
    await capture(method+'-reentrada');
    await walk('w',-2.24,method);
    await capture(method+'-noche');
    await walk('s',3.3,method);
    await capture(method+'-salida');
  }
  for(const [z,name] of [[-4.6,'herramientas'],[-8.1,'pintura']]){
    await walk('w',z,'teclado');
    await look(-262,44);
    await capture(name);
    await look(262,-44);
    if(name==='herramientas'){
      await walk('w',-6,'teclado');
      await capture('pasillo');
    }
  }
  // Atravesar el hueco entre góndolas y recorrer la cara de menaje.
  // El eje X se mide desde el centro de la puerta, positivo a la derecha.
  async function side(key,target){
    await page.keyboard.down(key);
    try{
      await page.waitForFunction(([target,sign])=>{
        const x=Number(document.querySelector('output').dataset.x);
        return x*sign>=target*sign;
      },[target,key==='d'?1:-1],{timeout:3500});
    }finally{await page.keyboard.up(key);}
  }
  await side('d',2.41);
  await capture('entre-gondolas');
  await walk('w',-11.56,'teclado');
  await look(262,44);
  await capture('menaje');
  await look(-262,-44);
  await walk('s',-8.1,'teclado');
  await side('a',.02);
  await capture('eje-central');
  if(Math.abs(readings.at(-1).x)>.12)throw Error('Revisar el regreso al pasillo central');
  await walk('w',-13.55,'teclado');
  await page.keyboard.down('w');
  await page.waitForTimeout(330);
  await page.keyboard.up('w');
  await capture('mostrador');
  const stop=readings.at(-1).z;
  if(!(stop>=-13.72&&stop<=-13.49))throw Error('Mostrador a '+stop);
  for(const [a,b,name] of [[120,644,'desde-caja'],[644,120,'hacia-caja']]){
    await look(b-a);
    await capture(name);
  }
  await walk('s',3.3,'teclado');
  await capture('vuelta-completa');
  await page.keyboard.down('d');
  await page.waitForTimeout(620);
  await page.keyboard.up('d');
  await page.keyboard.down('w');
  await page.waitForTimeout(1700);
  await page.keyboard.up('w');
  await capture('vidrio');
  const z=Number((await page.locator('output').innerText()).split(' · ')[1].split(' ')[0]);
  if(!(z>=.4 && z<.7))throw Error('Colisión lateral a '+z);
  // El peatón ya está ante la puerta cuando termina la descarga.
  // Se retiene solo la petición de la sala hasta que alcance el tope.
  const roomURL='**/hardware-room.js*';
  let held;
  await page.route(roomURL,route=>{held=route;},{times:1});
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('output').textContent.includes('Acera'));
  await page.keyboard.down('w');
  try{
    await page.waitForFunction(()=>{
      const out=document.querySelector('output');
      const z=Number(out.dataset.z);
      window.still=window.lastZ===z?(window.still||0)+1:0;
      window.lastZ=z;
      return out.dataset.display==='virtual'&&z<.69&&window.still>=5;
    },null,{timeout:6000});
    await capture('pendiente');
    if(!held || readings.at(-1).z<.55)throw Error('Paso antes de recibir la sala');
    await page.evaluate(()=>{
      const out=document.querySelector('output');
      window.crossing=[];
      function observe(){
        const {z,display,eye}=out.dataset;
        window.crossing.push({z:Number(z),eye:Number(eye),display});
        if(Number(z)>-1.6)requestAnimationFrame(observe);
      }
      observe();
    });
    await held.continue();
    await page.waitForFunction(()=>Number(document.querySelector('output').dataset.z)<-1.6,null,{timeout:6000});
  }finally{
    await page.keyboard.up('w');
  }
  await capture('entrada-tardia');
  const crossing=await page.evaluate(()=>window.crossing);
  writeFileSync(out+'/cruce.json',JSON.stringify(crossing,null,2));
  let swaps=0;
  for(let i=1;i<crossing.length;i++){
    const a=crossing[i-1],b=crossing[i];
    if(a.display!==b.display)swaps++;
    if(b.display==='virtual'&&b.z<.55)throw Error('Entrada sin cargar');
    // La simulación limita el paso a 2,7 m/s por 50 ms, más redondeo.
    if(a.z-b.z>.136||a.z<b.z||Math.abs(a.eye-b.eye)>.003)
      throw Error('Salto en el umbral en la muestra '+i);
  }
  if(swaps!==1||crossing.at(-1).z>-1.6)throw Error('Revisar intercambio de sala');
  await walk('s',3.3,'teclado');
  await capture('retorno-tardio');
  await page.route(roomURL,route=>{aborted++;return route.abort();});
  await page.reload();
  await page.waitForFunction(()=>document.querySelector('output').textContent.includes('Acera'));
  await page.keyboard.down('w');
  await page.waitForTimeout(2500);
  await page.keyboard.up('w');
  await capture('sin-sala');
  const closed=readings.at(-1).z;
  if(aborted!==1)throw Error('Revisar el fallo controlado de la sala');
  if(!(closed>=.55 && closed<.7))throw Error('Cierre sin sala a '+closed);
  writeFileSync(out+'/control.json',JSON.stringify(readings,null,2));
  if(!(await page.locator('output').innerText()).includes('No se pudo'))throw Error('Falta simular el fallo');
  if(errors.length)throw Error(errors.join(' '));
  const title='Ferrokey · Ensayo de acceso · '+(mobile?'Móvil emulado':'Escritorio');
  writeFileSync(out+'/index.html',`<!doctype html><html lang="es"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title>
  <style>body{margin:2vw;background:#142028;color:#fff;font:16px/1.5 system-ui}
  main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,${mobile?300:510}px),1fr));gap:16px}
  img{width:100%;display:block}a{color:#e7ce90;text-decoration:none}a:hover{text-decoration:underline}
  h1{font-size:clamp(22px,3vw,34px)}</style>
  <h1>${title}</h1><p>Interior provisional. Distancia a la puerta en metros, negativa dentro del local.
  La sala se carga al aproximarse. Las últimas cuatro vistas comprueban la demora y el fallo de carga.</p>
  <main>${readings.map(({name,time,z,display})=>`<a href="${name}.png">
  ${name} · ${time} · ${z} m · ${display}<img loading="lazy" src="${name}.png" alt="${name}"></a>`).join('')}</main></html>`);
}finally{
  await browser?.close();
  await server.close();
}
