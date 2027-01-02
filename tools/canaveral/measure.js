import {route,timedRoute,jumps,limits,sight,crossing,floor,bus,delibes} from './route.js';
import * as T from 'three';
import {endurance} from './metrics.js';

// Las consultas son optativas. Leerlas fuera del recorrido evita forzar
// sincronizaciones por fotograma. Descartar toda la serie si cambia el reloj.
function gpuTimer(gl){
  const timer=gl.getExtension('EXT_disjoint_timer_query_webgl2');
  if(!timer)return;
  const queries=[];
  gl.getParameter(timer.GPU_DISJOINT_EXT);
  return {
    begin(){
      const query=gl.createQuery();
      gl.beginQuery(timer.TIME_ELAPSED_EXT,query);
      queries.push(query);
    },
    end(){gl.endQuery(timer.TIME_ELAPSED_EXT);},
    async collect(samples){
      try{
        for(let i=0;i<120;i++){
          if(gl.isContextLost()||gl.getParameter(timer.GPU_DISJOINT_EXT))return 'disjoint';
          if(queries.every(q=>gl.getQueryParameter(q,gl.QUERY_RESULT_AVAILABLE))){
            queries.forEach((q,j)=>{samples[j].gpuMs=gl.getQueryParameter(q,gl.QUERY_RESULT)/1e6;});
            return 'ok';
          }
          await new Promise(requestAnimationFrame);
        }
        return 'timeout';
      }finally{for(const query of queries)gl.deleteQuery(query);}
    }
  };
}

export function multiDraw({parts,vertices,material}){
  const batch=new T.BatchedMesh(parts.length,vertices,0,material);
  for(const {mesh,start,count} of parts){
    const geom=new T.BufferGeometry();
    for(const [name,attr] of Object.entries(mesh.geometry.attributes)){
      const n=attr.itemSize;
      geom.setAttribute(name,new T.BufferAttribute(attr.array.subarray(n*start,n*(start+count)),n));
    }
    batch.setMatrixAt(batch.addInstance(batch.addGeometry(geom)),mesh.matrix);
  }
  batch.userData.originalHit=hit=>{
    const {mesh,start,offset}=parts[hit.batchId];
    return {...hit,object:mesh,faceIndex:hit.faceIndex+(start-offset)/3};
  };
  return batch;
}

// Solo en el visor local compilado con --bench.
export function measure(renderer,start,scene,sources,field){
  const params=new URLSearchParams(field?'':location.search);
  const meta=document.querySelector('meta[name=bench]');
  const build={id:meta.content,flags:meta.dataset.flags,options:params.toString()};
  const sector=params.get('sector'),objects=new Set();
  const diagnostic=Object.entries({bus,floor,crossing,sight,limits}).find(([key])=>params.has(key))?.[1];
  const halfHour=field?.halfHour||params.has('half-hour');
  const timed=halfHour||field?.long||params.has('sustain')?timedRoute(start,halfHour?15:1):null;
  const aggregate=halfHour?endurance(timed.duration):null;
  const storefront=params.has('escaparate');
  const pilot=!timed&&(params.has('delibes')||params.has('alzado')||storefront);
  let frames=timed||pilot?null:diagnostic?diagnostic():params.has('jumps')?jumps(start):route(start,Number(params.get('steps'))||12);
  const samples=[], stages={}, gl=renderer.getContext();
  const timer=params.has('gpu')?gpuTimer(gl):null;
  const ext=gl.getExtension('WEBGL_debug_renderer_info');
  const gpu=ext && gl.getParameter(ext.UNMASKED_RENDERER_WEBGL);
  const formats=gl.getSupportedExtensions().filter(name=>name.includes('compressed_texture'));
  const info=renderer.info, direct=renderer.renderBufferDirect;
  const shaders={},trace=params.has('jumps');
  const tracked=['compileShader','linkProgram','getProgramParameter'];
  if(trace)tracked.push('texImage2D','texSubImage2D','generateMipmap','bufferData','getUniformLocation');
  for(const key of tracked){
    const call=gl[key].bind(gl);
    const stat=shaders[key]={calls:0,ms:0};
    gl[key]=(...args)=>{
      const t=performance.now(), result=call(...args);
      stat.calls++;
      const duration=performance.now()-t;
      stat.ms+=duration;
      if(trace&&current)current.gl[key]=(current.gl[key]??0)+duration;
      return result;
    };
  }
  const labels=new WeakMap();
  function label(object){
    if(labels.has(object))return labels.get(object);
    let node=object;
    while(node.parent&&!sources.has(node))node=node.parent;
    const source=sources.get(node);
    const name=object.userData.lod?.kind||(object.userData.kerb?'bordillo':typeof source==='string'?source:object.type);
    labels.set(object,name);
    return name;
  }
  let current,previous;
  const uploads=params.has('uploads');
  if(uploads){
    // Three usa la sobrecarga WebGL2 con desplazamiento y longitud en
    // elementos del array. Separar actualizaciones de asignación inicial.
    const write=gl.bufferSubData.bind(gl);
    gl.bufferSubData=(...args)=>{
      if(current){
        const [target,,data,start=0,length=0]=args;
        const stride=data.BYTES_PER_ELEMENT??1;
        const bytes=length?length*stride:data.byteLength-start*stride;
        if(target===gl.ARRAY_BUFFER)current.uploads.vertex+=bytes;
        else if(target===gl.ELEMENT_ARRAY_BUFFER)current.uploads.index+=bytes;
        current.uploads.calls++;
      }
      return write(...args);
    };
  }
  info.autoReset=false;
  if(!timed)renderer.renderBufferDirect=function(camera,world,geometry,material,object,group){
    const {calls,triangles}=info.render;
    const t=trace?performance.now():0;
    direct.call(this,camera,world,geometry,material,object,group);
    if(!current||calls===info.render.calls)return;
    const pass=material.isMeshDepthMaterial||material.isMeshDistanceMaterial?'shadow':
      world===scene?'view':'effects';
    if(pass==='view'&&current.name===sector&&current.stop&&object.isMesh){
      objects.add(object);
      window.sector={camera,objects};
    }
    const kind=label(object)+(object.userData.sector?'/'+object.userData.sector:'');
    const row=current.draws[pass+'/'+kind]??={calls:0,triangles:0};
    if(trace)row.cpu=(row.cpu??0)+performance.now()-t;
    row.calls+=info.render.calls-calls;
    row.triangles+=info.render.triangles-triangles;
  };
  function begin(pose,now=performance.now()){
    info.reset();
    current={at:now,interval:previous?now-previous:null};
    if(!timed)Object.assign(current,pose,{draws:{}});
    else if(pose.name)current.name=pose.name;
    if(uploads)current.uploads={calls:0,vertex:0,index:0};
    if(trace)current.gl={};
    timer?.begin();
    previous=now;
  }
  function end(){
    timer?.end();
    current.cpu=performance.now()-current.at;
    current.heap=performance.memory?.usedJSHeapSize;
    if(pilot)current.buffer=[gl.drawingBufferWidth,gl.drawingBufferHeight];
    current.calls=info.render.calls;
    current.triangles=info.render.triangles;
    if(!timed)Object.assign(current,info.memory,{programs:info.programs.length});
    if(aggregate&&samples.length&&current.name!=='map'){
      aggregate.frame(current);
      if(samples.length===3)samples.pop();
    }
    samples.push(current);
    current=null;
  }
  return {
    mark:name=>{stages[name]=performance.now();},
    get height(){return current?.height;},
    still:params.has('still'),
    separateTiles:params.has('separate-tiles'),
    fromMap:params.has('from-map'),
    get trafficTime(){return current?.trafficTime;},
    hidden:count=>{current.hidden=count;},
    next(visits){
      if(pilot)frames??=delibes(visits.doors,params.has('alzado'),storefront);
      const now=performance.now();
      const pose=timed?timed.next(now):frames.shift();
      begin(pose,now);
      if(pilot){
        if(pose.advance!==undefined){
          // Mismo paso de la visita a pie, con distancia y tiempo fijados.
          const c=Math.cos(pose.axis),s=Math.sin(pose.axis),side=pose.side??0;
          const x=pose.x-s*pose.advance-c*side;
          const z=pose.z+c*pose.advance-s*side;
          visits.move(pose,x,z,1/60);
        }
        current.shop=visits.active?.name??null;
        if((pose.stop||pose.name==='fuera')&&current.shop!==(pose.expect??null))throw Error('Umbral incorrecto en '+pose.name);
      }
      if(timed){
        if(pose.done)current.done=true;
        field?.progress(pose.elapsed??0,timed.duration);
      }
      return pose;
    },
    finish(eye,map,resume,details){
      if(current.stop&&current.streetEye){
        const {x,z}=current.streetEye;
        if(Math.hypot(eye.x-x,eye.z-z)>.002)throw Error('Perspectiva exterior incorrecta en '+current.shop+' · '+current.name);
      }
      if(!timed)Object.assign(current,{actualX:eye.x,actualZ:eye.z,y:eye.y,details:details&&{...details}});
      end();
      const last=samples.at(-1);
      if(last.stop&&last.name===sector)return;
      const advance=()=>{
        if(timed?!last.done:frames.length)return resume();
        requestAnimationFrame(()=>{
          begin({name:'map'});
          map();
          end();
          requestAnimationFrame(async()=>{
            if(gl.isContextLost())throw Error('WebGL perdido');
            if(window.captureStop)await window.captureStop('map');
            const timing=timer?await timer.collect(samples):params.has('gpu')?'unsupported':undefined;
            window.result={build,gpu,timing,formats,glError:gl.getError(),stages,shaders,samples,details,buffer:[gl.drawingBufferWidth,gl.drawingBufferHeight],
              navigation:performance.getEntriesByType('navigation')[0]?.toJSON?.()??{},
              resources:performance.getEntriesByType('resource').filter(r=>r.name.startsWith(location.origin))
                .map(r=>[new URL(r.name).pathname,r.transferSize,r.decodedBodySize])};
            if(timed)window.result.sustain={duration:timed.duration,stops:timed.stops,stats:aggregate?.finish()};
            field?.finish(window.result);
          });
        });
      };
      if(last.stop&&window.captureStop)window.captureStop(last.name).then(advance);
      else advance();
    }
  };
}
