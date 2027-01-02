// El contenedor guarda cabecera y longitudes antes de los paquetes LDN2.
export async function districtParts(compressed){
  const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
  let at=4+new DataView(bytes.buffer).getUint32(0,true);
  const {meta,lengths}=JSON.parse(new TextDecoder().decode(bytes.subarray(4,at)));
  const [streets,...cells]=lengths.map(length=>{
    if(!Number.isSafeInteger(length)||length<8||at+length>bytes.length)throw Error('Paquete de distrito inválido');
    const part=bytes.subarray(at,at+length);
    at+=length;
    return part;
  });
  if(!streets||at!==bytes.length)throw Error('Distrito incompleto');
  return {...meta,streets,cells};
}

export async function loadBinary(url,createWorker){
  const response=await fetch(url);
  if(!response.ok)throw Error('Distrito HTTP '+response.status);
  const bytes=await response.arrayBuffer();
  if(!createWorker)return districtParts(bytes);
  let worker;
  try{
    worker=createWorker();
    return await new Promise((resolve,reject)=>{
      worker.onmessage=e=>resolve(e.data);
      worker.onerror=e=>{e.preventDefault();reject(Error(e.message));};
      worker.onmessageerror=reject;
      // Conservar la copia comprimida para la vía síncrona si falla el Worker.
      worker.postMessage(bytes);
    });
  }catch{
    return districtParts(bytes);
  }finally{
    worker?.terminate();
  }
}
