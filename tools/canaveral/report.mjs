import {readFileSync,readdirSync} from 'node:fs';
import {configuration,cacheEvidence,walkIntervals} from './metrics.js';
function median(values){
  values.sort((a,b)=>a-b);
  const middle=Math.floor(values.length/2);
  return values.length%2?values[middle]:(values[middle-1]+values[middle])/2;
}
const mean=values=>values.reduce((a,b)=>a+b,0)/values.length;
function origin(key){
  const [pass,source]=key.split('/');
  if(pass!=='view')return pass;
  if(['lamp','tree','hedge','leaves','planting.js'].includes(source))
    return source==='lamp'?'farolas':'vegetación';
  if(['Edificio','facade','avenue.js','fronts.js','imperio.js','delibes.js'].includes(source))return 'piloto';
  if(['terrain.py','Terreno','rim.py'].includes(source))return 'suelo';
  if(['Vía','Marcas viales','street','bordillo'].includes(source))return 'viario';
  if(['car','contact','mobility.js'].includes(source))return 'vehículos y peatones';
  return source;
}
function sources(walk){
  const totals={};
  for(const sample of walk){
    for(const [key,{calls,triangles}] of Object.entries(sample.draws)){
      const name=origin(key);
      totals[name]=(totals[name]??0)+calls/walk.length;
      totals[name+' kTri']=(totals[name+' kTri']??0)+triangles/(1000*walk.length);
    }
  }
  return totals;
}
function laps(windows){
  const rows=[];
  for(let i=0;i<windows.length;i+=24){
    const entries=windows.slice(i,i+24);
    const fps=entries.map(w=>w.frames/5);
    const memory=entries.map(w=>w.peak).filter(Number.isFinite);
    rows.push({vuelta:rows.length+1,fps:+mean(fps).toFixed(2),min5:Math.min(...fps),
      bajo30:fps.filter(n=>n<30).length,
      picoMB:memory.length?+(Math.max(...memory)/1e6).toFixed(2):'Sin dato'});
  }
  return rows;
}
const detail=process.argv.includes('--sources');
const audit=process.argv.includes('--r01');
const folders=process.argv.slice(2).filter(arg=>!['--sources','--r01'].includes(arg));
if(!folders.length)throw Error('Indicar una carpeta de mediciones por equipo');
for(const folder of folders){
  const files=readdirSync(folder).filter(n=>/-(cold|warm|field|sustain)-\d+\.json$/.test(n));
  if(!files.length)throw Error('Sin mediciones en '+folder);
  const groups={},versions=new Map(),seen=new Set(),measured=new Set(),evidence={};
  for(const name of files){
    const r=JSON.parse(readFileSync(folder+'/'+name));
    const label=/^(day|night|dusk)-(cold|warm|field|sustain)-\d+$/.exec(r.label);
    if(!label||r.glError||r.samples.at(-1)?.name!=='map')throw Error('Serie incompleta o inválida · '+name);
    const config=configuration(r),id=JSON.stringify(config);
    const observed=cacheEvidence(r);
    const visit=label[2]==='sustain'?r.cache??'sustain':label[2];
    const counts=evidence[visit]??={network:0,cached:0,partial:0,unknown:0};
    counts[observed]++;
    if(audit){
      const stops=r.samples.filter(s=>s.stop).map(s=>s.name);
      if(!r.build?.id||config.device==='unknown'||r.local||config.fromMap||
        stops.length!==11||stops[0]!=='ferrokey'||!stops.includes('pasaje')||stops.at(-1)!=='regreso'||
        !Number.isFinite(r.summary.bytes)||r.samples.slice(1).some(s=>!Number.isFinite(s.interval))||
        (r.timing&&r.timing!=='ok'))throw Error('No apta para R01 · '+name);
      const signature=JSON.stringify(r.samples.map(s=>[s.at,s.interval,s.cpu]));
      if(seen.has(r.label)||measured.has(signature))throw Error('Medición repetida · '+name);
      measured.add(signature);
      seen.add(r.label);
    }
    if(!versions.has(id))versions.set(id,{...config,id:'v'+(versions.size+1)});
    const key=versions.get(id).id+'-'+label[1]+'-'+label[2]+(r.sustain&&r.cache?'-'+r.cache:'');
    const walk=r.samples.slice(1,-1),times=walkIntervals(r);
    if(r.sustain&&detail)throw Error('El recorrido continuo no almacena fuentes por dibujo');
    const draws=prefix=>r.sustain?null:mean(walk.map(s=>Object.entries(s.draws)
      .reduce((n,[k,v])=>n+(k.startsWith(prefix)?v.calls:0),0)));
    const row={bytes:r.summary.bytes,first:r.summary.first,geometry:r.stages.lighting-r.stages.geometry,
      prepare:r.stages.compiled-r.stages.prepared,ready:r.stages.ready,firstGap:r.samples[1].interval,
      fps:1000/mean(times),p99:times[Math.ceil(.99*times.length)-1],max:times.at(-1),
      over33:100*times.filter(t=>t>1000/30).length/times.length,
      calls:mean(walk.map(s=>s.calls)),shadow:draws('shadow/'),effects:draws('effects/'),
      kTri:mean(walk.map(s=>s.triangles))/1000,peak:Math.max(...r.samples.map(s=>s.heap))/1e6,
      map:r.samples.at(-1).heap/1e6,mapCalls:r.samples.at(-1).calls};
    if(r.sustain){
      const stats=r.sustain.stats;
      if(!r.samples.at(-2).done||r.summary.fps5?.length!==r.sustain.duration/5000||
        r.samples.at(-2).at-r.samples[1].at<r.sustain.duration||
        (stats&&stats.windows.length!==r.summary.fps5.length))throw Error('Recorrido interrumpido · '+name);
      if(stats)Object.assign(row,{fps:stats.fps,p99:stats.p99,max:stats.worst,over33:stats.over33,
        calls:stats.calls,kTri:stats.triangles/1000,peak:Math.max(stats.peak??0,...r.samples.map(s=>s.heap))/1e6});
      row.min5=r.summary.min5;
      row.below30=r.summary.below30;
      if(stats){
        console.log(folder,name,'· tramos de dos minutos');
        console.table(laps(stats.windows));
      }
    }
    if(r.observation){
      const start=r.samples[1].at,end=r.samples.at(-2).at;
      const overlaps=([at,duration])=>at<end&&at+duration>start;
      row.longTasks=r.observation.tasks.filter(overlaps).length;
      row.longFrames=r.observation.frames.filter(overlaps).length;
      row.hidden=r.observation.visibility.filter(([at,state])=>at<end&&state==='hidden').length;
    }
    if(r.timing){
      row.gpuMs=mean(walk.map(s=>s.gpuMs));
      row.cpuMs=mean(walk.map(s=>s.cpu));
      row.gpuMap=r.samples.at(-1).gpuMs;
    }
    if(walk[0]?.uploads){
      row.writes=mean(walk.map(s=>s.uploads.calls));
      row.vertexKB=mean(walk.map(s=>s.uploads.vertex))/1000;
      row.indexKB=mean(walk.map(s=>s.uploads.index))/1000;
    }
    if(r.stages.walkRequested){
      row.firstMap=r.stages.initialMap;
      row.enter=row.first-r.stages.walkRequested;
    }
    (groups[key]??=[]).push(detail?sources(walk):row);
  }
  console.log(folder);
  console.table(evidence);
  for(const v of versions.values()){
    console.log(v.id,v.device,v.buffer.join('×'),'DPR',v.dpr,'calidad',v.quality,v.weather,
      v.build?.id??'sin identificador',v.build?.flags??'',v.build?.options??'',
      v.duration?v.duration/1000+' s':(v.path.length-1)+' vistas',v.fresh?'proceso por pasada o pareja':'',v.workers?'':'sin Workers',
      v.compressed?'HTML comprimido':'',v.observed?'con observación':'',v.timing??'',v.browser,v.gpu);
  }
  if(audit){
    if(versions.size!==1)throw Error('Separar configuraciones antes de evaluar R01');
    for(const light of ['day','night'])for(const cache of ['cold','warm']){
      const key='v1-'+light+'-'+cache;
      if(!(groups[key]?.length>=3))throw Error('Faltan pasadas para R01 · '+key);
    }
    console.log('Cobertura de R01 para este equipo ·',versions.values().next().value.device);
  }
  const rows={};
  for(const [key,runs] of Object.entries(groups)){
    if(detail){
      const columns=new Set(runs.flatMap(r=>Object.keys(r)));
      const report={};
      for(const column of columns){
        if(column.endsWith(' kTri'))continue;
        const value=k=>+median(runs.map(r=>r[k]??0)).toFixed(2);
        report[column]={calls:value(column),kTri:value(column+' kTri')};
      }
      console.log(key,runs.length);
      console.table(report);
      continue;
    }
    const row=rows[key]={n:runs.length};
    for(const k of Object.keys(runs[0])){
      const values=runs.map(r=>r[k]);
      row[k]=values.every(Number.isFinite)?+median(values).toFixed(2):'Sin dato';
    }
  }
  if(!detail)console.table(rows);
}
