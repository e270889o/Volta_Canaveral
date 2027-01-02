import * as T from 'three';
import { Front } from '../../src/facade/layout.js';
import survey from './survey.json' with {type:'json'};

// Volta measures from the left as seen from outside. Our detail offsets
// increase to the left from the centre, with positive depth outwards.
function wall(spec,box){
  const front=new Front(survey,spec.line,spec.height);
  return (u,y,depth,w,h,d,c,role)=>{
    const p=front.at(front.W/2-u);
    box(p.x+p.nx*depth,y,p.z+p.nz*depth,w,h,d,c,Math.atan2(p.tz,-p.tx),role);
  };
}

// 2331204VK5723A. The end wings are only four storeys including the
// base. Build around the terraces so the corner is open from both streets.
export function stripedWing({box,root,ink,coal,steel,chalk,opening}){
  const graphite=0x535358, limestone=0xe6e1d6;
  const railing=new T.MeshStandardMaterial({color:0x859eab,transparent:true,opacity:.43,depthWrite:false,roughness:.2});
  const {vial,delibes,imperio}=survey.faces;
  const side=wall(vial,box);
  // Keep frames and sills close to the brickwork on this flush elevation.
  const flush=(f,base)=>(u,y,o,w,h,d,c,role)=>f(u,y,base+o*.37,w,h,d*.37,c,role);
  // El paño central retrocede 36 cm respecto de los blancos (Catastro).
  // Ejes y paso interior según la foto 011, calculados con rectify11.py.
  const half=8.15, outer=16.65, centerZ=(vial.line[1]+vial.line[3])/2;
  const central=(u,y,o,...rest)=>side(u,y,o-.36,...rest);
  const passage=4.2, clear=1.96;
  const fill=(a,b,y,h,c)=>box(-23.775,y,centerZ+(a+b)/2,14.81,h,b-a,c);
  for(const [a,b] of [[-22.5,passage-clear/2],[passage+clear/2,22.5]])
    fill(a,b,1.8,3.6,coal);
  fill(passage-clear/2,passage+clear/2,3.32,.56,coal);
  fill(passage-clear/2,passage+clear/2,.085,.17,0x928779);
  for(const s of [-1,1])fill(passage+s*.93-.05,passage+s*.93+.05,1.51,3.02,0x847970);
  fill(-outer,outer,(3.6+vial.height)/2,vial.height-3.6,chalk);
  const first=5.45, step=3.07;
  for(const [j,group] of vial.groups.entries()){
    const center=j===1||j===2;
    const left=[-outer,-half,0,half][j],right=[-half,0,half,outer][j];
    const add=center?central:side;
    const body=center?graphite:chalk, band=center?chalk:graphite;
    const depth=center?.24:.6;
    const brick=(a,b,y,h,c)=>add(-(a+b)/2,y,-depth/2,b-a,h,depth,c);
    let base=3.6;
    for(const [i,drops] of vial.shutters.entries()){
      const y=first+step*i;
      brick(left,right,(base+y-.7)/2,y-.7-base,body);
      base=y+.7;
      let last=left;
      for(const [k,axis] of group.entries()){
        // En 010, 011 y 013 la banda alta termina antes del último eje.
        if(i===4 && !center && Math.abs(axis)>14)continue;
        const u=-axis;
        brick(last,axis-.82,y,1.4,last===left?body:band);
        last=axis+.82;
        const drop=1.28*(center?drops[(j-1)*3+k]:[.8,.24,.63,1,.38][(i+j+k)%5]);
        add(u,y,-.183,1.64,1.4,.12,ink);
        add(u,y,-.11,1.52,1.28,.025,0x687379,'room');
        add(u,y,-.08,.055,1.28,.04,ink);
        if(drop)add(u,y+.64-drop/2,-.05,1.54,drop,.034,0x35373b);
        add(u,y-.68,-.06,1.66,.047,.21,0x646469);
      }
      brick(last,right,y,1.4,center?body:band);
    }
    brick(left,right,(base+vial.height)/2,vial.height-base,body);
  }
  // El hueco izquierdo queda en sombra. Solo se ve el patio por el derecho.
  for(const [a,b] of [[-half,-5.62],[5.18,half]])
    central(-(a+b)/2,1.8,-.12,b-a,3.6,.24,graphite);
  central(4.68,1.54,-.22,1.88,3.08,.04,0x191b21);
  central(4.68,3.34,-.12,1.88,.52,.24,graphite);
  central(-passage,3.34,-.12,clear,.52,.24,graphite);
  for(let i=0;i<4;i++){
    const u=3.74-(i+.5)*1.74;
    central(u,1.8,-.19,1.74,3.6,.1,ink);
    central(u,1.65,-.12,1.66,2.85,.045,0x536573);
    central(u,2.76,-.08,1.68,.06,.065,ink);
  }
  for(const s of [-1,1])side(s*(half+outer)/2,1.8,-.3,outer-half,3.6,.6,coal);
  central(0,11.3,.005,.038,15.38,.014,coal);
  central(0,19.04,0,16.3,.08,.23,steel);
  for(let j=-5;j<=5;j++)central(j*1.6,19.51,-.14,.046,.95,.055,ink);
  central(0,19.99,-.14,16.3,.057,.063,ink);
  for(const s of [-1,1]){
    side(s*12.4,19.38,-.3,8.5,.76,.6,chalk);
    side(s*12.4,19.79,-.3,8.55,.065,.66,steel);
  }
  // IMG_4444–4445 y 4454. Desde Escobar se ve el alzado hacia el
  // jardín por ambos lados del bloque arena. Ejes intermedios estimados.
  const garden=(z,y,t,w,h,d,c,role)=>box(-16.37+t,y,z,w,h,d,c,-Math.PI/2,role);
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const y=first+i*step;
      const count=i<3?4:2;
      const z=centerZ+s*(i<3?15.05:12.21);
      garden(z,y,.035,count*2.85,1.56,.092,graphite);
      for(let j=0;j<count;j++)opening(garden,z+s*2.85*(j-(count-1)/2),y,3*i+j+1,false,.091);
    }
    const z=centerZ+s*7.65;
    garden(z,12.64,.11,4.91,17.92,.26,graphite);
    for(let i=0;i<6;i++)opening(garden,z,first+i*step,i+2,false,.24);
    garden(z,21.64,.1,5.08,.14,.53,steel);
    garden(z,20.23,-3.22,4.91,2.77,6.51,graphite);
  }
  for(let i=0;i<5;i++){
    garden(centerZ,first+i*step,.033,10.38,1.58,.086,graphite);
    for(let j=-1;j<=1;j++)opening(garden,centerZ+j*3.35,first+i*step,i+j+2,false,.09);
  }
  // The penthouse steps back again behind the upper terrace.
  box(-24.4,20.36,centerZ,7.2,2.72,28,chalk);
  box(-24.4,21.79,centerZ,7.38,.14,28.15,steel);
  for(const dir of [-1,1]){
    const spec=dir<0?delibes:imperio, z=spec.line[1], inward=-dir;
    const at=t=>z+inward*t;
    const face=wall(spec,box);
    const front=(x,...parts)=>face(inward*(x+24.075),...parts);
    const edge=(t,...parts)=>side(centerZ-at(t),...parts);
    // Recesses for two stacks of louvres and the open end loggia.
    box(-22.385,8.35,at(3.135),12.03,9.5,5.43,chalk);
    box(-30.09,8.35,at(4.325),3.38,9.5,3.05,chalk);
    for(const [x,w] of [[-26.27,4.26],[-21.7,.42],[-17.875,3.01]]){
      front(x,8.35,-.2,w,9.5,.44,chalk);
    }
    front(-22.385,12.61,-.18,12.03,.98,.46,chalk);
    front(-22.385,3.81,-.18,12.03,.42,.46,chalk);
    front(-22.385,13.13,-.15,12.12,.065,.63,steel);
    for(const x of [-22.95,-20.45]){
      front(x,8.08,-.32,2.12,8,.24,graphite);
      for(let i=0;i<3;i++){
        const y=5.1+i*3;
        front(x,y,-.17,2.04,2.03,.07,ink);
        front(x,y,-.12,1.88,1.92,.05,0x687379,'window');
        for(let k=0;k<8;k++)front(x,y+.13*k,-.05,2,.057,.095,coal);
        for(let k=-8;k<=8;k++)front(x+k*.113,y-.52,-.04,.037,1,.05,ink);
        front(x,y-.04,-.03,2.08,.06,.09,ink);
      }
    }
    for(let i=0;i<3;i++){
      const y=5.1+i*3,deck=y-1.42;
      for(const x of [-26.75,-17.9])opening(flush(face,.024),inward*(x+24.075),y,i+(x<-25?1:4));
      edge(4.4,y,.04,3.2,1.44,.11,graphite);
      opening(flush(side,.11),centerZ-at(4.45),y,i+4);
      // Sliding doors behind the slab, recessed into the shaded corner.
      front(-30.2,y-.12,-2.74,3.58,2.62,.15,ink);
      // Una sola decisión nocturna para las dos hojas de la corredera.
      front(-30.2,y-.14,-2.64,3.09,2.35,.07,0x536573,'window');
      front(-30.2,y-.14,-2.59,.11,2.35,.05,ink);
      box(-30.2,deck,at(1.39),3.62,.22,2.86,limestone);
      box(-31.74,deck+1.5,at(.25),.21,3,.21,limestone);
      if(i<2 || !spec.enclosedTop){
        if(dir>0){
          for(const [x,t,w,d] of [[-30.2,.045,3.57,.035],[-31.96,1.42,.035,2.76]]){
            const pane=new T.Mesh(new T.BoxGeometry(w,.86,d),railing);
            pane.position.set(x,deck+.54,at(t));root.add(pane);
          }
          front(-30.2,deck+.13,-.025,3.61,.07,.08,ink);
          edge(1.4,deck+.13,-.018,2.81,.07,.08,ink);
        }else{
          front(-30.2,deck+.48,-.09,3.57,.87,.09,0xa6bcb9);
          edge(1.42,deck+.48,-.07,2.76,.87,.09,0xa6bcb9);
        }
        for(const x of [-31.95,-30.18,-28.43])front(x,deck+.54,-.025,.055,1,.07,ink);
        for(const t of [1.36,2.71])edge(t,deck+.54,-.018,.06,1,.06,ink);
        front(-30.2,deck+.98,-.025,3.61,.065,.08,ink);
        edge(1.4,deck+.98,-.018,2.81,.065,.08,ink);
      }else{
        // The upper enclosure facing Delibes still reveals the column
        // and the back wall. The opposite terrace is open (photo 019).
        const glass=new T.MeshStandardMaterial({color:0xb8cfdd,transparent:true,opacity:.27,depthWrite:false});
        for(const [x,t,w,d] of [[-30.2,.09,3.52,.025],[-31.93,1.43,.025,2.68]]){
          const pane=new T.Mesh(new T.BoxGeometry(w,2.65,d),glass);
          pane.position.set(x,y,at(t));root.add(pane);
        }
        front(-30.2,y,-.07,.035,2.65,.045,steel);
      }
    }
    box(-30.2,12.6,at(1.42),3.66,.25,2.94,limestone);
    // White wraparound fascia between the first and second terrace.
    front(-30.2,6.45,-.04,3.62,1.12,.15,chalk);
    edge(1.4,6.45,-.04,2.81,1.12,.15,chalk);
    box(-30,14.4,at(5),4,2.6,2,chalk);
    front(-30,14.12,-3.96,3.94,1.01,.1,graphite);
    box(-30.2,16.23,at(4.22),3.53,.91,.08,0x536573);
    box(-31.92,16.23,at(5.1),.08,.91,1.81,0x536573);
    for(const x of [-31.92,-30.2,-28.48])box(x,16.23,at(4.2),.06,1,.07,ink);
    box(-30.2,16.72,at(4.2),3.55,.07,.07,ink);
    if(dir>0){
      // Photo 019: a second roof frame and a trellis above the corner.
      for(const x of [-21.55,-17.65]){
        box(x,14.05,at(1.25),.12,1.9,.12,steel);
        box(x,15,at(3.6),.12,.12,4.82,steel);
      }
      box(-19.6,15,at(1.25),4.02,.12,.12,steel);
      for(const x of [-31.74,-28.55]){
        box(x,13.2,at(.25),.09,1,.09,coal);
        box(x,13.7,at(2.1),.09,.1,3.8,coal);
      }
      for(const t of [.25,1.7,3.15])box(-30.15,13.7,at(t),3.28,.1,.1,coal);
    }
    // Roof frame, service shaft and stepped white cap.
    for(const x of [-26.4,-22.3]){
      box(x,14.05,at(1.25),.12,1.9,.12,coal);
      box(x,15,at(3.6),.12,.12,4.82,coal);
    }
    box(-24.35,15,at(1.25),4.22,.12,.12,coal);
    box(-27.7,17,at(7.56),5.35,7.72,3.4,graphite);
    box(-27.7,21.62,at(8.35),4.7,1.52,2.65,chalk);
    box(-21.3,14.67,at(4.3),1.08,3.15,1.15,chalk);
    box(-21.3,16.35,at(4.3),1.23,.25,1.28,coal);
  }
}
