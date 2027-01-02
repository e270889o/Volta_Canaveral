// Inventario geométrico del piloto previo al filtrado por distancia.
// El visor y el HTML del paseo en disco se mantienen intactos.
import {build} from 'vite';
import {chromium} from 'playwright-core';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';

function inventory(roots,sources){
  const rows={},unique=new Set();
  let bytes=0;
  for(const root of roots)root.traverse(mesh=>{
    if(!mesh.isMesh)return;
    let node=mesh;
    while(node!==root&&!sources.has(node))node=node.parent;
    const layer=mesh.userData.layer;
    const source=mesh.userData.costSource??mesh.parent.userData.costSource??sources.get(node);
    const {kind,level}=mesh.userData.lod??{};
    const name=[source,layer,kind,level].filter(v=>v!=null).join('/');
    const row=rows[name]??={meshes:0,parts:0,groups:0,triangles:0,bytes:0,buffers:new Set()};
    const g=mesh.geometry,n=mesh.isInstancedMesh?mesh.count:1;
    row.meshes++;
    row.parts+=n;
    const groups=Array.isArray(mesh.material)?g.groups:[{count:g.index?.count??g.attributes.position.count}];
    for(const group of groups){
      if(!group.count)continue;
      row.groups++;
      row.triangles+=n*group.count/3;
    }
    for(const attr of [...Object.values(g.attributes),g.index,mesh.instanceMatrix,mesh.instanceColor]){
      if(!attr)continue;
      const buffer=attr.array.buffer;
      if(!row.buffers.has(buffer)){
        row.buffers.add(buffer);
        row.bytes+=buffer.byteLength;
      }
      if(!unique.has(buffer)){
        unique.add(buffer);
        bytes+=buffer.byteLength;
      }
    }
  });
  for(const row of Object.values(rows))delete row.buffers;
  return {bytes,rows};
}

const entry='tools/canaveral/viewer.js';
const result=await build({configFile:false,publicDir:false,logLevel:'error',plugins:[{
  name:'inventario-local',
  transform(source,id){
    const match=id.match(/\/tools\/canaveral\/(imperio|boulevard|delibes)\.js$/);
    if(match)return source.replace(/roads\.add\((\w+)\);/,(_,group)=>
      `${group}.userData.costSource='Vía/${match[1]}';roads.add(${group});`);
    if(!id.endsWith('/'+entry))return;
    const point='const overview=new T.Group();';
    if(!source.includes(point))throw Error('Revisar el punto de medida anterior al plano');
    return source.replace(point,()=>`globalThis.pilotCost=(${inventory})([shopSigns,lightPosts,roads],sources3D);\n${point}`);
  }
}],build:{write:false,lib:{entry,name:'Pilot',formats:['iife']}}});
const code=[result].flat()[0].output.find(item=>item.type==='chunk').code;
const pageSource=readFileSync('work/pages/index.html','utf8');
const pos=pageSource.lastIndexOf('<script>');
if(pos<0)throw Error('Ejecutar npm run build:canaveral');
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
try{
  const page=await browser.newPage({viewport:{width:800,height:540},hasTouch:true});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.setContent(pageSource.slice(0,pos)+'</body></html>');
  await page.addScriptTag({content:code});
  await page.waitForFunction(()=>document.body.classList.contains('walking'));
  if(errors.length)throw Error(errors.join('\n'));
  const report=await page.evaluate(()=>globalThis.pilotCost);
  if(!report?.bytes)throw Error('Sin inventario del paseo');
  console.table(report.rows);
  console.log('Bytes de matrices y geometría sin duplicados',report.bytes);
  mkdirSync('work/delibes25',{recursive:true});
  writeFileSync('work/delibes25/coste.json',JSON.stringify(report,null,2)+'\n');
}finally{
  await browser.close();
}
