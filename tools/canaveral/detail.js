// Coordenadas y medidas en metros. Se conservan en doble precisión hasta
// escribir las matrices de instancia, igual que en el generador síncrono.
export function describeBays(bays){
  const values=new Float64Array(9*bays.length);
  for(const [i,{a,c,cols,rise,n,y,b}] of bays.entries()){
    values.set([a.x,a.y,c.x,c.y,cols,rise,n,y,b.style===3?.85:.34],9*i);
  }
  return values;
}

export function instances(values){
  let count=0;
  for(let i=0;i<values.length;i+=9)count+=values[i+4]*(values[i+6]-1);
  const matrices=new Float32Array(count*16),owners=new Uint32Array(count);
  let k=0;
  for(let i=0;i<values.length;i+=9){
    const [x,z,x1,z1,cols,rise,n,y,depth]=values.subarray(i,i+9);
    const dx=x1-x,dz=z1-z,angle=Math.atan2(-dz,dx);
    const w=Math.sqrt(dx*dx+dz*dz)/cols*.65,c=Math.cos(angle),s=Math.sin(angle);
    for(let j=0;j<cols;j++){
      const t=(j+.5)/cols;
      for(let f=1;f<n;f++){
        matrices.set([c*w,0,-s*w,0,0,.12,0,0,s*depth,0,c*depth,0,
          x+dx*t,y+rise*(f+.18),z+dz*t,1],16*k);
        owners[k++]=i/9;
      }
    }
  }
  return {matrices,owners};
}

// Una tarea en vuelo y como máximo una incorporación a la escena por
// actualización. La cola se vuelve a calcular al caminar o saltar de zona.
export function detailQueue(createWorker,install){
  let worker,pending,ready,failed=false;
  const stats={sent:0,discarded:0,installed:0,released:0};
  function stop(){
    worker?.terminate();
    worker=pending=ready=null;
  }
  function update(candidates){
    if(pending&&!candidates.includes(pending)){
      stats.discarded++;
      stop();
    }
    if(ready){
      install(pending,ready);
      stats.installed++;
      pending=ready=null;
      return;
    }
    if(pending||!candidates.length)return;
    const chunk=candidates[0];
    const input=describeBays(chunk.bays);
    if(!failed){
      try{
        if(!worker){
          const current=worker=createWorker();
          worker.onmessage=e=>{if(worker===current)ready=e.data;};
          worker.onerror=e=>{
            if(worker!==current)return;
            e.preventDefault();
            failed=true;
            stop();
          };
        }
        pending=chunk;
        worker.postMessage(input,[input.buffer]);
        stats.sent++;
        return;
      }catch{
        failed=true;
        stop();
      }
    }
    install(chunk,instances(input));
    stats.installed++;
  }
  return {update,stop,stats};
}
