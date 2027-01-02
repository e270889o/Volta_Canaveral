import {views25 as views} from './control25.js';
import {chromium} from 'playwright-core';
import {createServer} from 'vite';
import {mkdirSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';

const out='work/delibes25/webgl';
mkdirSync(out,{recursive:true});
const server=await createServer({configFile:false,publicDir:false,
  server:{host:'127.0.0.1',port:5288,strictPort:true,hmr:false}});
await server.listen();
let browser;
try{
  browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
  const page=await browser.newPage({viewport:{width:840,height:690}});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.route('http://127.0.0.1:5288/ensayo',r=>r.fulfill({
    contentType:'text/html',body:'<!doctype html><body style="margin:0"></body>'}));
  await page.goto('http://127.0.0.1:5288/ensayo');
  const result=await page.evaluate(async()=>{
    window.bench=await import('/tools/canaveral/bench25.js');
    return bench.setup();
  });
  result.chrome=browser.version();
  result.silhouette={};
  const names=Object.keys(result.variants);
  for(const [angle,view] of Object.entries(views)){
    for(const name of names){
      const variant=result.variants[name];
      const error=variant.bounds.map((n,i)=>Math.abs(n-result.variants.lote.bounds[i]));
      assert.ok(Math.max(...error)<.02,'Escala u orientación de '+name);
      variant.views[angle]=await page.evaluate(([n,v])=>bench.render(n,v,12),[name,view]);
      assert.ok(variant.views[angle].triangles<=variant.triangles);
      await page.screenshot({path:out+'/'+name+'-'+angle+'.png'});
    }
    result.silhouette[angle]=await page.evaluate(()=>bench.comparison());
    names.push(names.shift());
  }
  // El frustum puede descartar grupos completos del GLB en cámaras cercanas.
  const {lote,cajas}=result.variants;
  assert.equal(lote.triangles,cajas.triangles);
  for(const name of names){
    const full=await page.evaluate(([n,v])=>bench.render(n,v,1,false),[name,views.avenida]);
    result.variants[name].full=full;
    assert.equal(full.triangles,result.variants[name].triangles);
  }
  for(const sample of Object.values(result.silhouette))assert.ok(sample.cajas.iou>.999);
  assert.deepEqual(errors,[]);
  result.ms=await page.evaluate(()=>bench.summary());
  writeFileSync(out+'/control.json',JSON.stringify(result,null,2));
  console.log(result.renderer,result.ms);
  for(const [key,v] of Object.entries(result.variants))console.log(key,v.bytes,v.triangles,v.views.avenida);
}finally{
  await browser?.close();
  await server.close();
}
