// En media hora no se retienen cientos de miles de objetos del visor.
// Percentil redondeado a décimas de ms y máximo sin redondear.
export function endurance(duration){
  const windows=Array.from({length:duration/5000},()=>({frames:0,peak:null}));
  const histogram=new Uint32Array(10001);
  let start,count=0,slow=0,worst=0,total=0,calls=0,triangles=0,peak=null;
  return {
    frame(sample){
      start??=sample.at;
      const bin=windows[Math.floor((sample.at-start)/5000)];
      if(bin){
        bin.frames++;
        if(Number.isFinite(sample.heap))bin.peak=Math.max(bin.peak??0,sample.heap);
      }
      if(Number.isFinite(sample.heap))peak=Math.max(peak??0,sample.heap);
      calls+=sample.calls;
      triangles+=sample.triangles;
      if(count++===0)return;
      const ms=sample.interval;
      total+=ms;
      if(ms>1000/30)slow++;
      worst=Math.max(worst,ms);
      histogram[Math.min(10000,Math.round(ms*10))]++;
    },
    finish(){
      const intervals=count-1;
      let n=Math.ceil(intervals*.99),i=0;
      while(i<10000&&n>histogram[i])n-=histogram[i++];
      return {windows,intervals,worst,peak,fps:1000*intervals/total,
        p99:i===10000?null:i/10,over33:100*slow/intervals,
        calls:calls/count,triangles:triangles/count};
    }
  };
}

// Separar el primer intervalo del paseo estable. El último intervalo
// del ensayo corto termina al iniciar el mapa. En recorridos por reloj
// el final lo marca la llegada a la última cámara, antes de abrir el mapa.
export function walkIntervals(result){
  return result.samples.slice(2,result.sustain?-1:undefined).map(s=>s.interval).sort((a,b)=>a-b);
}

export function summary(result){
  const intervals=walkIntervals(result);
  const fps=1000*intervals.length/intervals.reduce((a,b)=>a+b,0);
  const first=result.samples[0];
  const metrics={fps:+fps.toFixed(2),p99:intervals[Math.ceil(intervals.length*.99)-1],
    worst:intervals.at(-1),first:first.at+first.cpu,
    bytes:result.navigation.transferSize+result.resources.reduce((n,r)=>n+r[1],0)};
  if(result.sustain){
    const stats=result.sustain.stats;
    if(stats)Object.assign(metrics,{fps:+stats.fps.toFixed(2),p99:stats.p99,worst:stats.worst});
    const bins=stats?stats.windows.map(w=>w.frames):Array(result.sustain.duration/5000).fill(0);
    const start=result.samples[1].at;
    if(!stats)for(const sample of result.samples.slice(1,-1)){
      const k=Math.floor((sample.at-start)/5000);
      if(k<bins.length)bins[k]++;
    }
    metrics.fps5=bins.map(n=>n/5);
    metrics.min5=Math.min(...metrics.fps5);
    metrics.below30=metrics.fps5.filter(n=>n<30).length;
  }
  return metrics;
}

// El icono del navegador y los recursos internos no acreditan el estado
// de la caché del visor. La página puede volver a la red al pulsar recargar.
export function cacheEvidence({navigation,resources,local}){
  if(local)return 'unknown';
  const entries=[[navigation.transferSize,navigation.encodedBodySize],
    ...resources.filter(([path])=>/\.(webp|bin|ktx2)$/.test(path)).map(([,bytes,size])=>[bytes,size])];
  if(entries.some(([bytes,size])=>!Number.isFinite(bytes)||!(size>0)))return 'unknown';
  if(entries.every(([bytes])=>bytes===0))return 'cached';
  if(entries.every(([bytes])=>bytes>300))return 'network';
  return 'partial';
}

// Las descargas de varios teléfonos o compilaciones pueden terminar juntas.
// Usar la trayectoria pedida, sin tiempos ni altura resultante del terreno.
export function configuration(r){
  const {encodedBodySize,decodedBodySize}=r.navigation;
  return {
    compressed:r.gzip??(encodedBodySize>0&&encodedBodySize<decodedBodySize),
    build:r.build??null,device:r.device??(r.mobile?'emulated':'desktop'),
    browser:r.browser,cpu:r.cpu,gpu:r.gpu,platform:r.platform,
    viewport:[r.viewport.width,r.viewport.height],buffer:r.buffer,dpr:r.dpr??r.ratio??1,
    quality:r.quality,weather:r.weather??'clear',timing:r.timing,local:r.local,fresh:r.fresh??false,
    formats:r.formats?.slice().sort(),fromMap:r.stages.walkRequested!==undefined,workers:r.workers??true,
    duration:r.sustain?.duration,
    observed:!!r.observation,
    assets:r.resources.filter(([path])=>/\.(webp|bin|ktx2)$/.test(path)).map(([path,,size])=>[path,size]).sort(),
    path:(r.sustain?.stops??r.samples).map(s=>[s.name,s.x,s.z,s.yaw,s.pitch,s.height,s.trafficTime])
  };
}
