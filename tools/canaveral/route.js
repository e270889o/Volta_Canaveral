import survey from './survey.json' with {type:'json'};

// Ejes del levantamiento del pasaje. Ángulos en radianes.
export function streetCamera([u,v,turn,pitch]){
  const c=Math.cos(.601),s=Math.sin(.601);
  return {x:-92.79+c*u-s*v,z:-53.374+s*u+c*v,yaw:Math.PI+.601+turn,pitch};
}

export function route(start,steps){
  const stops={
    ferrokey:{...start,pitch:.145},
    frente:streetCamera([2,15,Math.PI,.29]),
    oblicua:streetCamera([-19,9,Math.PI+.97,.21]),
    cruce:streetCamera([-41.5,12,0,.1]),
    pasaje:streetCamera([-41.5,60,0,.14]),
    ...Object.fromEntries(Object.entries(survey.faces).filter(([,f])=>f.camera)
      .map(([name,f])=>[name,streetCamera(f.camera)])),
    vuelta:streetCamera([-41.5,60,Math.PI,.11]),
    salida:streetCamera([-41.5,12,Math.PI+.98,.15]),
    regreso:{...start,pitch:.145}
  };
  const frames=[];
  let previous;
  for(const [name,target] of Object.entries(stops)){
    if(previous){
      const angle=target.yaw-previous.yaw;
      for(let i=1;i<steps;i++){
        const f=i/steps;
        const mix=k=>previous[k]+(target[k]-previous[k])*f;
        frames.push({name,x:mix('x'),z:mix('z'),pitch:mix('pitch'),
          yaw:previous.yaw+Math.atan2(Math.sin(angle),Math.cos(angle))*f});
      }
    }
    frames.push({name,...target,stop:true});
    previous=target;
  }
  return frames;
}

// Las mismas estaciones en tiempo real. El reloj comienza tras el primer
// dibujo para que la compilación no reste tiempo a la primera transición.
export function timedRoute(start,laps=1){
  const stops=route(start,1),lap=120000,duration=lap*laps;
  let origin,initial=true;
  return {
    stops,duration,
    next(now){
      if(initial){initial=false;return stops[0];}
      origin??=now;
      const elapsed=Math.max(0,now-origin);
      if(elapsed>=duration)return {...stops.at(-1),elapsed,done:true};
      const cursor=(elapsed%lap)/lap*(stops.length-1);
      const index=Math.floor(cursor),a=stops[index],b=stops[index+1];
      const t=cursor-index,f=t*t*(3-2*t);
      const angle=b.yaw-a.yaw;
      const mix=k=>a[k]+(b[k]-a[k])*f;
      return {x:mix('x'),z:mix('z'),pitch:mix('pitch'),elapsed,
        yaw:a.yaw+Math.atan2(Math.sin(angle),Math.cos(angle))*f};
    }
  };
}

// Saltos sobre el viario para forzar cancelaciones y vueltas a sectores
// distantes. No mezclar sus tiempos con el recorrido del número 25.
export function jumps(start){
  const frames=[];
  for(let turn=0;turn<4;turn++){
    for(const [name,x,z,length] of [
      ['este',1192.96,32.71,1],['oeste',-1348.57,-132.16,18],
      ['sur',36.94,931.75,18],['inicio',start.x,start.z,24]
    ]){
      for(let i=0;i<length;i++)frames.push({name:name+turn,x,z,
        yaw:start.yaw+Math.PI*2*(i+1)/length,pitch:.145,stop:i===length-1});
    }
  }
  return frames;
}

export function crossing(){
  return [1,15,18,21,24,27,30,32,38].map(second=>({
    name:'paso'+second,...streetCamera([17,50.5,Math.PI+.39,-.12]),
    height:1.65,trafficTime:second*1000,stop:true
  }));
}

// Puntos interiores próximos al contorno municipal, primero hacia el
// exterior y después en sentido inverso. Sirven también para revisar el MDT.
export function limits(){
  const frames=[];
  for(const [name,x,z,yaw] of [
    ['este',3613.323,438.8,Math.PI/2],['oeste',-2089.297,-168.911,-Math.PI/2],
    ['norte',2592.051,-1488.188,0],['sur',2679.326,1839.023,Math.PI]
  ]){
    for(let i=0;i<2;i++)frames.push({name:name+i,x,z,yaw:yaw+i*Math.PI,pitch:-.12,stop:true});
  }
  return frames;
}

// Cámaras de diagnóstico, sin movimiento del peatón. La cota es relativa
// a la rasante y permite comprobar las vistas altas sin cambiar colisiones.
export function sight(){
  return [
    ['avenida',[2,15,Math.PI,.29],1.65],
    ['lateral',[-19,9,Math.PI+.97,.21],1.65],
    ['ferreteria',[8.43,4,Math.PI,.08],1.65],
    ['portal',[-7,209,0,.12],1.65],
    ['pasaje',[-41.5,124,-1.571,.25],1.65],
    ['patio',[-10,123,-1.2,.12],3],
    ['cubierta',[2,-12,0,-.3],39],
    ['azotea',[-25,122,Math.PI,-.48],33]
  ].map(([name,pose,height])=>({name,...streetCamera(pose),height,stop:true}));
}

export function floor(){
  return [
    ['ferreteria',[8.43,4,Math.PI,-.88]],
    ['pasaje',[-41.5,124,0,-.86]],
    ['vial',[-41.5,12,Math.PI/2,-.95]],
    ['patio',[-10,123,-1.2,-.83]]
  ].map(([name,pose])=>({name,...streetCamera(pose),height:1.65,stop:true}));
}

export function bus(){
  return [
    [1,-119,46,1.9],[9,-6,46,1.9],[16,44,46,1.9],[24,-9,46,1.95],
    [38,199,46,1.91],[44,75,46,1.96],[56,118,8.5,-1.31],
    [61,89,8.4,-1.29],[72,61,6,-1.12],[94,-69,9,-1.27],[110,-129,7,-1.14]
  ].map(([t,u,v,yaw])=>({name:'bus'+t,...streetCamera([u,v,yaw,.02]),
    height:1.65,trafficTime:t*1000,stop:true}));
}

// Serie N00. Saltos entre vistas exteriores y cruce del umbral a pasos
// fijos. Conservar 12 dibujos por encuadre antes de guardar cada imagen.
export function delibes(doors,elevation=false,storefront=false){
  const frames=[];
  const door=name=>{
    const d=doors.find(d=>d.name===name);
    if(!d)throw Error('Falta el destino de prueba '+name);
    return d;
  };
  const shop=door('Ferrokey');
  const pose=(d,u,v,turn,pitch)=>({
    x:d.origin.x+d.c*u-d.s*v,z:d.origin.z+d.s*u+d.c*v,yaw:d.turn+turn,pitch
  });
  const still=(name,view)=>{
    for(let i=0;i<12;i++)frames.push({...view,name,stop:i===11});
  };
  // Series independientes para no cambiar las doce paradas de N00.
  const fixed=()=>frames.map(f=>({...f,height:1.65,trafficTime:1000}));
  if(storefront){
    const shops=[shop,...doors.filter(d=>d!==shop)];
    for(const [index,d] of shops.entries()){
      const frame={...pose(d,0,1.35,Math.PI,-.04),axis:d.turn,expect:d.name};
      function travel(advance,side,steps){
        for(let i=0;i<steps;i++)frames.push({...frame,name:'paso',advance,side});
      }
      // A 0,48 m por unidad de entrada, dos distancias al cristal y un paso
      // lateral. Detectar una cámara que vuelva a anclarse en la puerta.
      const capture=(label,u,v,turn=0)=>still(index+'-'+label,{
        ...frame,advance:0,yaw:frame.yaw+turn,streetEye:pose(d,u,v,Math.PI+turn,-.04)
      });
      travel(.25,0,16);
      capture('cerca',0,-.57);
      travel(.25,0,9);
      capture('fondo',0,-1.65);
      travel(0,.15,6);
      capture('lado',.432,-1.65);
      capture('giro',.432,-1.65,.67);
      travel(0,-.15,6);
      travel(-.25,0,29);
      frames.push({...frame,name:'fuera',expect:null,advance:0});
    }
    return fixed();
  }
  if(elevation){
    still('alzado',pose(shop,0,16.5,0,.605));
    still('huecos',pose(shop,-3.45,7,0,.735));
    still('terrazas',pose(shop,5,7.5,.38,.72));
    still('lateral',pose(shop,9,6.6,-1.03,.62));
    return fixed();
  }
  still('delibes',streetCamera([2,15,Math.PI,.29]));
  still('pasaje',streetCamera([-41.5,60,0,.14]));
  still('casa-elias',pose(door('Casa Elías'),-2,6,.32,.12));
  still('loterias',pose(door('Loterías'),0,4,0,.08));
  still('oblicua',pose(shop,-3.6,3,.83,.03));
  still('sombra',pose(shop,-3,3.5,1.15,-.48));
  still('expositor',pose(shop,2.14,1.18,0,-.5));
  still('frente',pose(shop,0,3.8,0,.06));

  // El movimiento conserva el eje de entrada al girar hacia el expositor.
  const gate={...pose(shop,0,1.35,0,-.08),axis:shop.turn};
  const walk=(name,advance,steps)=>{
    for(let i=0;i<steps;i++)frames.push({...gate,name,advance});
  };
  walk('entrada',.1,65);
  const aisle={...gate,advance:0,expect:shop.name};
  still('pasillo',aisle);
  still('izquierda',{...aisle,yaw:shop.turn-1.08,pitch:-.25});
  still('derecha',{...aisle,yaw:shop.turn+1.08,pitch:-.25});
  walk('salida',-.1,72);
  still('regreso',pose(shop,0,3.8,0,.06));
  return fixed();
}
