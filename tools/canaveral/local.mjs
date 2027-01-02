import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFileSync} from 'node:fs';
import {gzipSync} from 'node:zlib';

// Visor local de solo lectura. Precargar una instantánea coherente antes
// de medir y limitar las rutas a los recursos que enlaza esta compilación.
export async function localViewer(folder,{gzip=false,port=0}={}){
  if(!['bench','field','pages','split'].includes(folder))throw Error('Visor desconocido');
  const root='work/'+folder;
  const html=readFileSync(root+'/index.html');
  const packed=gzip?gzipSync(html,{level:9}):null;
  const types={bin:'application/octet-stream',webp:'image/webp',ktx2:'image/ktx2'};
  const assets=new Map();
  for(const [path,ext] of html.toString().matchAll(/assets\/[a-f0-9]{20}\.(bin|webp|ktx2)/g)){
    assets.set('/'+path,{type:types[ext],bytes:readFileSync(root+'/'+path)});
  }
  const server=createServer((req,res)=>{
    const host=req.headers.host;
    if(host!=='127.0.0.1:'+server.address().port&&host!=='localhost:'+server.address().port)
      return res.writeHead(403).end();
    if(!['GET','HEAD'].includes(req.method))return res.writeHead(405).end();
    const path=req.url.split('?')[0];
    if(path==='/favicon.ico')return res.writeHead(204).end();
    const page=path==='/'||path==='/index.html';
    const asset=assets.get(path);
    if(!page&&!asset)return res.writeHead(404).end();
    const encoded=page&&packed&&req.headers['accept-encoding']?.split(',').some(v=>v.trim()==='gzip');
    const bytes=page?(encoded?packed:html):asset.bytes;
    res.writeHead(200,{
      'Content-Type':page?'text/html; charset=utf-8':asset.type,'Content-Length':bytes.length,
      'Cache-Control':page?'private,max-age=3600':'private,max-age=31536000,immutable',
      ...(page?{Vary:'Accept-Encoding'}:{}),...(encoded?{'Content-Encoding':'gzip'}:{})
    });
    res.end(req.method==='HEAD'?undefined:bytes);
  });
  server.listen(port,'127.0.0.1');
  await once(server,'listening');
  return server;
}

if(import.meta.main){
  const folder=process.argv.includes('--assets')?'split':process.argv.includes('--pages')?'pages':'field';
  const port=Number(process.env.PORT??0);
  if(!Number.isInteger(port)||port<0||port>65535)throw Error('Revisar PORT');
  const server=await localViewer(folder,{port,gzip:process.argv.includes('--gzip')});
  console.log('Visor local',folder,'http://127.0.0.1:'+server.address().port+'/');
}
