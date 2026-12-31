// Regenerate the shared road atlas offline with Volta's own GPU baker.
import { build } from 'vite';
import { chromium } from 'playwright-core';
import { writeFileSync } from 'node:fs';

const entry='tools/canaveral/bake-entry.js';
const bundle=await build({configFile:false,publicDir:false,build:{write:false,lib:{entry,name:'Paving',formats:['iife']}}});
const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
  const p=await b.newPage();
  p.on('console',m=>{if(m.type()==='error')console.error(m.text().slice(0,400));});
  await p.addScriptTag({content:[bundle].flat()[0].output.find(o=>o.type==='chunk').code});
  const images=await p.evaluate(()=>Paving.generate());
  console.log(images.map(i=>i.length));
  if(images.length!==12||images.some(i=>i.length<800))throw Error('Missing layer');
  writeFileSync('tools/canaveral/data/paving.json',JSON.stringify(images));
}finally{await b.close();}
