import * as T from 'three';
import {Rain} from '../../src/light/rain.js';
import {U} from '../../src/data.js';
import {ambience} from './ambience.js';

export const climate={
  wetRoad:{value:0},cloudCover:{value:0},windTime:{value:0},
  windStrength:{value:0},lampPower:{value:0},lampField:{value:null}
};

const presets={
  clear:{clouds:0,wet:0,wind:.32,near:72,far:350},
  cloudy:{clouds:.73,wet:0,wind:.65,near:65,far:310},
  fog:{clouds:.88,wet:.16,wind:.1,near:8,far:103},
  rain:{clouds:1,wet:1,wind:1,near:36,far:205}
};

// Campo estático sobre las farolas del piloto. Un único muestreo de
// pavimento evita añadir una luz y un mapa de sombras por luminaria.
function lampMap(lamps,side){
  const n=256,step=side/n;
  const data=new Uint8Array(n*n);
  for(const {x,z,angle} of lamps){
    const u=(x+.6*Math.sin(angle))/step+n/2,v=(z-.6*Math.cos(angle))/step+n/2;
    const reach=11/step;
    for(let j=Math.max(0,Math.floor(v-reach));j<Math.min(n,v+reach);j++){
      for(let i=Math.max(0,Math.floor(u-reach));i<Math.min(n,u+reach);i++){
        const d=Math.hypot(i+.5-u,j+.5-v)/reach;
        const k=j*n+i;
        data[k]=Math.min(255,data[k]+Math.round(235*Math.max(0,1-d*d)**3));
      }
    }
  }
  const field=new T.DataTexture(data,n,n,T.RedFormat);
  field.minFilter=field.magFilter=T.LinearFilter;
  field.needsUpdate=true;
  return field;
}

function shower(side,still){
  const rain=new Rain();
  // Mantener las cuatro esquinas de cada gota en el mismo origen. Las
  // capturas fijas no deben depender del azar ni del tiempo de compilación.
  if(still){
    const position=rain.geometry.attributes.position;
    let seed=25;
    const unit=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<position.count;i+=4){
      const x=unit(),y=unit(),z=unit();
      for(let j=0;j<4;j++)position.setXYZ(i+j,x,y,z);
    }
  }
  const mat=rain.material;
  // El visor usa el atlas local en lugar del volumen de Volta.
  mat.vertexShader=mat.vertexShader.replace('sampler2DArray lTown','sampler2D lTown')
    .replace('texture(lTown, vec3((w.xz - lMap.xy) * lMap.zw, 3.)).rgb',
      'vec3(1.,.82,.57)*texture(lTown,(w.xz-lMap.xy)*lMap.zw).r');
  Object.assign(mat.uniforms,{lTown:climate.lampField,lMap:{value:new T.Vector4(-side/2,-side/2,1/side,1/side)},
    lAir:{value:new T.Vector4(0,.35,0,0)},t:climate.windTime,wet:climate.wetRoad,
    night:climate.lampPower,tall:{value:1}});
  rain.castShadow=false;
  mat.forceSinglePass=true;
  return rain;
}

export function weather(scene,lamps,side,createWorker,still=false){
  const select=document.querySelector('#weather');
  const sound=ambience(createWorker,__TRAFFIC__,__TRANSIT__);
  let rain;
  climate.lampField.value=lampMap(lamps,side);
  function apply(walk,twilight,fog,sun,hemi){
    const preset=presets[walk?select.value:'clear'];
    climate.windStrength.value=walk?preset.wind:0;
    climate.cloudCover.value=preset.clouds;
    climate.wetRoad.value=preset.wet;
    if(__WET_REFLECTIONS__)U.uWet.value=preset.wet;
    climate.lampPower.value=walk?1-twilight:0;
    fog.near=preset.near;
    fog.far=preset.far;
    if(preset.clouds){
      sun.intensity*=1-.88*preset.clouds;
      hemi.intensity*=1-.21*preset.clouds;
      fog.color.lerp(new T.Color(.37,.43,.48),preset.clouds*.48*twilight);
    }
    if(preset.wet===1&&!rain){
      rain=shower(side,still);
      scene.add(rain);
    }
    if(rain)rain.visible=preset.wet===1;
    if(!walk)sound(false,false,false);
  }
  function frame(now,dt,eye,canvas,level){
    climate.windTime.value=still?10:now*.001;
    if(!rain?.visible)return;
    rain.material.uniforms.tall.value=canvas.height;
    rain.geometry.setDrawRange(0,[1100,2300,3700,5200][level]*6);
    if(!still)rain.follow(eye.position,dt);
  }
  return {apply,frame,sound(outside,passage,movement,u,v,yaw){
    if(movement){movement.listener.u=u;movement.listener.v=v;movement.listener.yaw=yaw;}
    sound(outside,passage,select.value==='rain',movement?.listener);
  }};
}
