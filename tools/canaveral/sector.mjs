import {build} from 'vite';
import {chromium} from 'playwright-core';
import {writeFileSync,mkdirSync} from 'node:fs';
import {localViewer} from './local.mjs';


const output='work/results/sector';
mkdirSync(output,{recursive:true});
const result=await build({configFile:false,publicDir:false,build:{write:false,
  lib:{entry:'tools/canaveral/sector.js',name:'Sector',formats:['iife']}}});
const content=[result].flat()[0].output.find(item=>item.type==='chunk').code;
const server=await localViewer('bench',{gzip:process.argv.includes('--gzip')});
let browser;
try{
  browser=await chromium.launch({channel:'chrome'});
  for(const name of ['ferrokey','pasaje']){
    const page=await browser.newPage({viewport:{width:960,height:540}});
    await page.addInitScript(()=>{Date.now=()=>Date.UTC(2026,1,1,12,30);localStorage.setItem('canaveral.graphics','1');});
    page.on('pageerror',err=>console.error(err.message.slice(0,200)));
    page.on('console',msg=>{if(msg.type()==='error')console.error(msg.text().slice(0,250));});
    await page.goto('http://127.0.0.1:'+server.address().port+'/?steps=1&sector='+name);
    await page.waitForFunction(()=>window.sector!==undefined);
    await page.addScriptTag({content});
    for(const mode of ['webgl2','webgl2-batch','webgl2-clusters','compat','webgpu','webgpu-batch','webgpu-clusters','tsl']){
      const data=await page.evaluate(mode=>window.profileSector(mode,60),mode);
      const path=output+'/'+name+'-'+mode;
      if(data.samples){
        const sorted=data.samples.map(row=>row[1]).sort((a,b)=>a-b);
        data.median=sorted[30];data.p95=sorted[56];
        await page.screenshot({path:path+'.png'});
        await page.evaluate(()=>window.releaseSector());
      }
      writeFileSync(path+'.json',JSON.stringify({...data,browser:browser.version()},null,2));
      console.log(name,{...data,samples:undefined});
    }
    await page.close();
  }
}finally{await browser?.close();server.close();}
