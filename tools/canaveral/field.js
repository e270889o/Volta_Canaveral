import {summary,cacheEvidence} from './metrics.js';

// Se abre directamente en el recorrido. Todos los datos permanecen
// en memoria hasta que la persona elija guardar la medición.
export function fieldSession(){
  const halfHour=['#day-30','#night-30'].includes(location.hash);
  const long=halfHour||['#day-long','#night-long'].includes(location.hash);
  const night=['#night','#night-long','#night-30'].includes(location.hash);
  const light=night?'night':'day';
  const viewport={width:innerWidth,height:innerHeight};
  const ratio=devicePixelRatio;
  let interrupted=document.hidden;
  let changed=false;
  function resize(){
    if(viewport.width!==innerWidth||viewport.height!==innerHeight||devicePixelRatio!==ratio)changed=true;
  }
  window.addEventListener('resize',resize);
  // Mantener «Reintentar» disponible mientras siga la pantalla de carga.
  function lock(){
    if(!document.querySelector('#loader'))document.body.inert=true;
  }
  function hidden(){if(document.hidden)interrupted=true;}
  document.addEventListener('visibilitychange',hidden);
  let lastSecond,stop;
  function progress(elapsed,duration){
    const seconds=Math.ceil((duration-elapsed)/1000);
    if(lastSecond===seconds||document.querySelector('#loader'))return;
    lastSecond=seconds;
    if(!stop){
      stop=document.createElement('dialog');
      stop.id='duration';
      stop.innerHTML=`<style>
        #duration{inset:auto 0 max(18px,env(safe-area-inset-bottom));margin:auto;
          background:#11373aeb;color:white;border:0;border-radius:12px;padding:6px 6px 6px 14px;
          font:600 14px system-ui;font-variant-numeric:tabular-nums}
        #duration::backdrop{background:transparent}
        #duration button{margin-left:10px;padding:12px 16px;background:#ffcf79;color:#12383a}
        .walking .stick,#help .touchHint,#hint{display:none}
      </style><span></span><button>Detener</button>`;
      const cancel=()=>{
        location.hash=light;
        location.reload();
      };
      document.body.append(stop);
      stop.querySelector('button').onclick=cancel;
      stop.oncancel=cancel;
      stop.showModal();
      // El diálogo ya bloquea la escena. El botón debe admitir toques.
      document.body.inert=false;
    }
    stop.querySelector('span').textContent='Prueba · '+Math.max(seconds,0)+' s restantes';
  }
  function finish(data){
    stop?.close();
    stop?.remove();
    document.body.inert=false;
    document.removeEventListener('visibilitychange',hidden);
    window.removeEventListener('resize',resize);
    resize();
    const valid=!data.glError&&!interrupted&&!changed;
    const metrics=summary(data);
    const local=location.protocol==='file:';
    const observed=local?'unknown':cacheEvidence(data);
    const transfer={cached:'Caché',network:'Red',partial:'Parcial',unknown:'Sin dato'}[observed];
    if(local||!Number.isFinite(metrics.bytes))metrics.bytes=null;
    const stats=data.sustain?.stats;
    const heap=[stats?.peak,...data.samples.map(s=>s.heap)].filter(Number.isFinite);
    const ms=n=>n===null?'≥ 1000 ms':Math.round(n*10)/10+' ms';
    const panel=document.createElement('dialog');
    panel.id='field';
    panel.innerHTML=`<style>
      #field{background:#11373a;color:white;border:0;border-radius:16px;padding:20px;
        max-width:min(360px,calc(100vw - 56px));max-height:calc(100dvh - 80px);overflow:auto;
        font:15px/1.35 system-ui;letter-spacing:normal;touch-action:pan-y}
      #field::backdrop{background:#0b1d2099}
      #field h2{margin:0;font-size:20px}#field p{margin:8px 0}
      #field dl{display:grid;grid-template-columns:1fr auto;gap:6px;margin:12px 0}
      #field dd{margin:0;font-weight:650;font-variant-numeric:tabular-nums;text-align:right}
      #field select,#field button{box-sizing:border-box;font:600 16px system-ui;
        width:100%;margin:4px 0;padding:10px;border:0;border-radius:8px;background:#eff7f4;color:#12383a}
      #field button:first-of-type{background:#ffcf79}#field small{display:block;margin:7px 0}
    </style>
    <h2>Delibes 25 · ${night?'Noche':'Día'}</h2>
    <p>Ferrokey · Pasaje · Regreso al mapa</p>
    <small>Medio · ${data.buffer.join(' × ')} px · ${stats?.intervals??data.samples.length-(long?3:2)} intervalos</small>
    <dl><dt>Primer dibujo</dt><dd>${ms(metrics.first)}</dd>
      <dt>Fin de carga</dt><dd>${ms(data.stages.ready)}</dd>
      <dt>Fotogramas por segundo</dt><dd>${metrics.fps.toFixed(1)}</dd>
      ${long?`<dt>Mínimo en 5 s</dt><dd>${metrics.min5.toFixed(1)} FPS</dd>
        <dt>Tramos bajo 30 FPS</dt><dd>${metrics.below30} de ${metrics.fps5.length}</dd>`:''}
      <dt>Percentil 99</dt><dd>${ms(metrics.p99)}</dd>
      <dt>Mayor pausa</dt><dd>${ms(metrics.worst)}</dd>
      <dt>Transferencia</dt><dd>${metrics.bytes===null?'Sin dato':metrics.bytes.toLocaleString('es-ES')+' B'}</dd>
      ${local?'':'<dt>Origen observado</dt><dd>'+transfer+'</dd>'}
      <dt>Memoria JS máxima</dt><dd>${heap.length?Math.round(Math.max(...heap)/1e6)+' MB':'Sin dato'}</dd></dl>
    <p id="field-state"></p>
    <select aria-label="Tipo de equipo"><option value="unknown">Equipo sin indicar</option>
      <option value="phone">Teléfono físico</option><option value="desktop">Ordenador</option>
      <option value="emulated">Emulación táctil</option></select>
    <select aria-label="Estado de la caché"><option value="field">Caché sin verificar</option>
      <option value="cold">Primera visita en frío</option><option value="warm">Repetición en caliente</option></select>
    <button>Guardar JSON</button><button>Repetir</button>
    <button>${long?'Recorrido corto':'Prueba de 2 minutos'}</button>
    <button>${halfHour?'Prueba de 2 minutos':'Prueba de 30 minutos'}</button>
    <button>Medir de ${night?'día':'noche'}</button>
    <small>El archivo incluye navegador, GPU y tiempos. No se envía al servidor.</small>`;
    document.body.append(panel);
    panel.querySelector('#field-state').textContent=valid?'Medición terminada.':
      'Repite la prueba. '+(data.glError?'Error WebGL.':changed?'Cambió el tamaño de pantalla.':'La pestaña perdió visibilidad.');
    const [device,cache]=panel.querySelectorAll('select');
    if(local)cache.disabled=true;
    const [save,retry,switchLength,switchLong,switchTime]=panel.querySelectorAll('button');
    save.disabled=!valid;
    const finished=Date.now();
    save.onclick=()=>{
      const label=light+'-'+(long?'sustain':cache.value)+'-'+finished;
      const entry={...data,label,summary:metrics,viewport,ratio,device:device.value,cache:cache.value,local,
        browser:navigator.userAgent,quality:'1',firstInterval:data.samples[1].interval,
        navigation:{transferSize:data.navigation.transferSize,encodedBodySize:data.navigation.encodedBodySize,
          decodedBodySize:data.navigation.decodedBodySize},
        resources:data.resources.map(([path,...values])=>[path.split('/').pop(),...values])};
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([JSON.stringify(entry)],{type:'application/json'}));
      link.download=label+'.json';
      panel.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
    retry.onclick=()=>location.reload();
    switchLength.onclick=()=>{
      location.hash=light+(long?'':'-long');
      location.reload();
    };
    switchLong.onclick=()=>{
      location.hash=light+(halfHour?'-long':'-30');
      location.reload();
    };
    switchTime.onclick=()=>{
      location.hash=(night?'day':'night')+(halfHour?'-30':long?'-long':'');
      location.reload();
    };
    panel.showModal();
    panel.oncancel=e=>e.preventDefault();
  }
  return {instant:Date.UTC(2026,1,1,night?21:12,30),lock,finish,progress,long,halfHour};
}
