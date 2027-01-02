import {brickPanels25,delibes25,sidePanels25,frontage} from './delibes25.js';

// u, v, rumbo, inclinación, altura opcional. Mismas vistas para GLB y lote.
export const views25={avenida:[-3.89,42.19,30,10],esquina:[-46,44,60,10],lateral:[-42,-14,124,30],
    retranqueo:[-23.93,7.52,90,20],vuelo:[-39.49,2.27,90,20],ferrokey:[7,12,30,20],
    pasaje:[-55.25,6.97,90,20],igualdad:[36.86,-26.22,270,20],
    cubierta:[-19,14,62,-43,55]};

// Envolvente neutra común al ensayo WebGL y la exportación de Blender.
export function control25(){
  const parts=[];
  delibes25((...p)=>parts.push(p));
  brickPanels25((a,b,base,top)=>parts.push([(a+b)/2,(base+top)/2,frontage-.04,b-a,top-base,.08,0xefdebb]));
  for(const s of [-1,1])sidePanels25(s,(a,b,base,top,dark)=>parts.push([s<0?-30.76:26.78,(base+top)/2,-(a+b)/2,.08,top-base,b-a,
    dark?0x494647:0xefdebb]));
  // Aproximación ortogonal del distrito, sin rellenar los patios ni dejar
  // los remates occidentales suspendidos sobre el bloque de seis plantas.
  function volume(a,b,back,front,base,top,color=0xefdebb){
    parts.push([(a+b)/2,(base+top)/2,(back+front)/2,b-a,top-base,front-back,color]);
  }
  volume(-30.75,26.75,-27.42,-1.64,0,4.5,0x494647);
  for(const [back,front] of [[-27.4,-17.31],[-11.66,-2.7]])
    volume(-30.31,26.33,back,front,4.5,21.12);
  for(const [left,right] of [[-30.31,-19.05],[-5.59,1.62],[15.05,26.33]])
    volume(left,right,-17.31,-11.66,4.5,21.12);
  for(const [a,b,z,v] of [
    [-25.94,-19.05,-21.4,-7.76],[-23,-19.05,-7.76,-5.32],
    [-19.05,-12.44,-11.66,-4.67],[-23,-12.44,-24.62,-21.4],
    [-19.05,-12.44,-21.4,-17.31],[-5.59,1.62,-17.31,-11.66],
    [-2.12,16.25,-11.66,-4.66],[-2.12,16.25,-24.62,-17.31],
    [15.05,18.06,-17.31,-11.66]
  ])volume(a,b,z,v,21.12,26.25);
  return parts;
}
