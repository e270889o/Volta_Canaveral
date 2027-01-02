import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {pack} from '../zip.mjs';
import {unpack} from '../../src/data.js';

// Comprobar todas las secciones después de deshacer LDN2 con el lector real.
// El cuarto campo de cada descriptor es el paso de compresión.
async function checkedPack(raw){
  const packed=await pack(JSON.parse(raw));
  assert.ok(packed,'Se esperaba LDN1');
  const before=await unpack([Buffer.from(raw)],'original');
  const after=await unpack([packed],'LDN2');
  const head=structuredClone(after.head);
  const bytes=view=>Buffer.from(view.buffer,view.byteOffset,view.byteLength);
  for(const [key,section] of Object.entries(head.sections)){
    section.length=3;
    assert.deepEqual(bytes(before.get(key)),bytes(after.get(key)),key);
  }
  assert.deepEqual(head,before.head);
  return packed;
}

export async function buildAssets(output,data,portable=false){
  const dir=new URL('assets/',output);
  if(!portable)mkdirSync(dir,{recursive:true});
  function save(bytes,ext){
    if(portable){
      const type=ext==='bin'?'application/octet-stream':'image/'+ext;
      return 'data:'+type+';base64,'+Buffer.from(bytes).toString('base64');
    }
    const id=createHash('sha256').update(bytes).digest('hex').slice(0,20);
    const path='assets/'+id+'.'+ext;
    writeFileSync(new URL(path,output),bytes);
    return path;
  }
  const image=s=>save(Buffer.from(s,'base64'),'webp');
  let leafAtlas,leafTiles;
  const light=process.argv.includes('--leaf-light');
  if(light||process.argv.includes('--leaf-strip')){
    const meta=JSON.parse(readFileSync('work/canaveral/leaf-strip.json','utf8'));
    const variant=light?'light':'strip';
    const strip=readFileSync('work/canaveral/leaf-'+variant+'.webp');
    const digest=bytes=>createHash('sha256').update(bytes).digest('hex');
    assert.equal(digest(Buffer.from(data.leafAtlas,'base64')),meta.source,'Regenerar con leaf-strip.py');
    assert.equal(digest(strip),meta[variant],'Regenerar con leaf-strip.py');
    leafAtlas=save(strip,'webp');
    leafTiles=meta.tiles;
  }else leafAtlas=image(data.leafAtlas);
  const original=Buffer.from(data.district,'base64');
  const {streets,cells,...meta}=JSON.parse(gunzipSync(original));
  const parts=[];
  for(const raw of [streets,...cells])parts.push(await checkedPack(raw));
  const header=Buffer.from(JSON.stringify({meta,lengths:parts.map(p=>p.length)}));
  const prefix=Buffer.alloc(4);
  prefix.writeUInt32LE(header.length);
  const bytes=Buffer.concat([prefix,header,...parts]);
  const compressed=gzipSync(bytes,{level:9});
  assert.deepEqual(gunzipSync(compressed),bytes);
  console.log('Distrito gzip anterior / LDN2, bytes',original.length,compressed.length,
    '· paquetes verificados',parts.length);
  const rim=process.argv.includes('--rim')?save(readFileSync('work/canaveral/rim.gz'),'bin'):undefined;
  const small=process.argv.includes('--small-webp');
  if(small||process.argv.includes('--ktx')){
    const size=data.pavingSize||1024;
    const source=readFileSync('tools/canaveral/data/paving.json');
    const digest=createHash('sha256').update(source).digest('hex');
    assert.equal(readFileSync('work/canaveral/paving-'+size+'.sha256','utf8'),digest,
      'Regenerar con python tools/canaveral/paving-bc1.py '+size);
  }
  const arrays=process.argv.includes('--ktx')?
    (await import('./paving-ktx.mjs')).compressPaving(data.pavingSize).map(bytes=>save(bytes,'ktx2')):undefined;
  const {hatch,furniture,...rest}=data;
  const models=Buffer.from(JSON.stringify({hatch,furniture}));
  const packed=gzipSync(models,{level:9});
  assert.deepEqual(gunzipSync(packed),models);
  console.log('Coches y mobiliario, bytes',models.length,packed.length);
  return {...rest,models:save(packed,'bin'),rim,arrays,external:true,district:save(compressed,'bin'),
    paving:data.paving.map((raw,i)=>small?save(readFileSync('work/canaveral/paving-'+i+'.webp'),'webp'):image(raw)),
    leafAtlas,leafTiles};
}
