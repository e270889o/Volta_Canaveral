import {salesArea} from './hardware-layout.js';

// Mismas medidas de fachada para el paseo y para el cálculo de luz en Node.
export const avenueShops=[
  [52.2,58,55.1,'redpiso'],[58,68,64,'CAPRICHOS'],
  [68,89.8,76.4,"ARTURO’S"],[89.8,98,94,'Seven'],
  [98,106,102,'Sapporo Ramen'],[106,110,108,'Forno Gamberro']
];
export const gymRoom={name:'Nine Fitness',door:31.33,w:32.64};
export const barRoom={name:'Galerna',w:14.85,door:8.04};
export const marketRoom={name:'Casa Elías',door:1.68,w:9.1};
export function shopDepth({kind,name,w}){
  if(kind==='hardware')return salesArea/w;
  if(name==='Nine Fitness')return 14;
  return name==='redpiso'||kind==='vet'||kind==='lottery'?6:9;
}

// Casillas del atlas en data/runtime/room-light.webp. El orden es estable.
export const roomIds=['Ferrokey','Galerna','CAPRICHOS','FARMACIA',
  'MEGAFRUTA','Nine Fitness','ARTURO’S','Sapporo Ramen',
  'Seven','Forno Gamberro','Veterinario','redpiso','Loterías','Casa Elías'];
