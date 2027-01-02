import {chromium} from 'playwright-core';
import {pathToFileURL} from 'node:url';
import {mkdirSync} from 'node:fs';
const out='work/visitas';
mkdirSync(out,{recursive:true});
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const names=['Inicio · Ferrokey','Loterías','FARMACIA','MEGAFRUTA','Veterinario','Galerna','Nine Fitness','redpiso','CAPRICHOS','ARTURO’S','Seven','Sapporo Ramen','Forno Gamberro','Casa Elías'];
const errors=[];
try{
  const mobile=process.argv.includes('--touch');
  const page=await browser.newPage({viewport:mobile?{width:390,height:844}:{width:1280,height:720},hasTouch:mobile,deviceScaleFactor:mobile?2:1});
  page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,250));});
  page.on('console',m=>{if(m.type()==='error'){errors.push(m.text());console.error(m.text().slice(0,300));}});
  page.setDefaultTimeout(12000);
  await page.goto(pathToFileURL('work/pages/index.html').href);
  await page.locator('#go option').nth(3).waitFor({state:'attached',timeout:45000});
  await page.locator('#loader').waitFor({state:'hidden',timeout:45000});
  const read=()=>page.evaluate(()=>['street','action','performance','bus-times'].map(k=>document.getElementById(k)?.textContent?.slice(0,70)));
  const capture=name=>page.screenshot({path:out+'/'+(mobile?'touch-':'')+name+'.png'});
  const pick=async label=>{
    if(await page.isHidden('#go'))await page.click('#walk');
    await page.selectOption('#go',{label});
    await page.waitForFunction(()=>document.body.classList.contains('walking'));
    await page.waitForTimeout(330);
  };

  const sample=async label=>{
    const fps=await page.evaluate(async()=>{
      const frame=()=>new Promise(r=>requestAnimationFrame(r));
      const start=await frame();let t=start,n=0;
      while(t-start<3000){t=await frame();n++;}
      return Math.round(10000*n/(t-start))/10;
    });
    console.log(label,fps,'FPS',await read());
  };
  await page.evaluate(()=>{
    document.querySelector('#date').value='2027-01-02';
    const time=document.querySelector('#time');
    time.value='09:39';
    time.dispatchEvent(new Event('input'));
  });
  await pick('Peatones · Casa Elías');
  await capture('peatones');
  await pick('Tráfico · Miguel Delibes');
  await capture('paso');
  await sample('primer paso');
  await capture('paso2');
  await pick('Inicio · Ferrokey');
  await capture('puerta');
  await sample('calle');
  await page.keyboard.down('w');
  await page.waitForTimeout(1350);
  await page.keyboard.up('w');
  await capture('andando');
  if(!(await read())[0].startsWith('Ferrokey · Interior'))errors.push('Entrada andando');
  await sample('interior');
  await page.keyboard.down('s');
  await page.waitForTimeout(1800);
  await page.keyboard.up('s');
  if((await read())[0].includes('Interior'))errors.push('Regreso andando');
  for(const [i,name] of names.entries()){
    if(mobile&&i>1)continue;
    await pick(name);
    const [street,label]=await read();
    console.log(name,street,label);
    if(await page.isVisible('#action'))errors.push(name+' botón innecesario');
    await capture('frente-'+i);
    await page.keyboard.down('w');
    await page.waitForTimeout(1250);
    await page.keyboard.up('w');
    const state=await read();
    if(!state[0].startsWith(name.replace('Inicio · ','')+' · Interior'))errors.push(name+' entrada');
    await capture('local-'+i);
    await page.keyboard.down('s');
    await page.waitForTimeout(1600);
    await page.keyboard.up('s');
    if((await read())[0].includes('Interior'))errors.push(name+' salida');
  }
  await pick('Tráfico · Miguel Delibes');
  await capture('trafico');
  await sample('avenida');
  await capture('trafico2');
  await page.evaluate(()=>{
    for(const [id,value,event] of [['date','2027-01-02','change'],['time','23:00','input'],['weather','rain','change']]){
      const el=document.getElementById(id);el.value=value;el.dispatchEvent(new Event(event));
    }
  });
  await sample('lluvia noche');
  await capture('lluvia');
  console.log('Errores',errors);
  if(errors.length)process.exitCode=1;
}finally{await browser.close();}
