import { joinery } from './m31.js';

export const sand=0xe0c8aa;
const ink=0x23252a,metal=0x383a40,blind=0x35373b,glass=0x687379;
const end=(box,s,z)=>(x,y,t,w,h,d,c,role)=>box(x,y,z+s*t,w,h,d,c,role,s>0?Math.PI:0);

// Un único vidrio por hueco, detrás de perfiles y persianas.
function opening(face,a,y,w,h,seed,t=0){
  face(a,y,t+.025,w+.16,h+.16,.12,ink);
  face(a,y,t+.107,w,h,.04,glass,'room');
  if(w>1.3)face(a,y,t+.15,.065,h,.075,metal);
  const drop=h*[.08,.56,.14,1,.26,.93,.04,.32,.71][seed%9];
  face(a,y+(h-drop)/2,t+.163,w,drop,.055,blind);
  face(a,y-h/2-.068,t+.117,w+.19,.074,.29,metal);
}
function railing(face,a,y,w,t){
  face(a,y+.92,t,w,.065,.077,metal);
  for(let i=0;i<=4;i++)face(a+w*(i/4-.5),y+.45,t,.055,.94,.06,metal);
}
function pergola(box,x,y,z,w,d){
  for(const s of [-1,1]){
    box(x+s*w/2,y,z,.105,.15,d,metal);
    box(x,y,z+s*d/2,w,.15,.105,metal);
    for(const k of [-1,1])box(x+s*w/2,y-1.35,z+k*d/2,.116,2.7,.116,metal);
  }
  for(let j=1;j<5;j++)box(x+w*(j/5-.5),y,z,.065,.081,d,metal);
}

// IMG_4444, 4445, 4447 y 4449. En ambos extremos la terraza queda
// a un lado del mirador. El sótano y el patio interior no están medidos.
export function sandBlock(box){
  const {side,bay}=joinery(box),front=side(1,27.47),back=side(-1,12.2);
  box(19.835,10.31,125,15.27,12.62,40.5,sand);
  box(18.35,1.8,125,12.3,4.4,40.5,sand);
  box(19.84,4.01,125,15.37,.23,40.61,sand);
  // Soportal, celosías retranqueadas y acceso central.
  for(const s of [-1,1]){
    for(let i=0;i<4;i++){
      const v=125+s*(4.56+4.48*i);
      front(v,2,-2.91,4.27,3.98,.17,ink);
      front(v,2,-2.789,3.15,2.48,.08,0x41464a);
      front(v,2,-2.71,.095,2.55,.09,ink);
      front(v,.42,-.15,4.54,1.34,.33,sand);
      front(v,1.08,-.15,4.54,.07,.39,metal);
      for(let j=0;j<16;j++)front(v-2.1+j*.28,2.49,-.22,.038,2.77,.066,ink);
      front(v+s*2.08,1.91,-.28,.53,4.27,.64,sand);
    }
    const a=125+s*14.64;
    railing(front,a,16.62,8.05,-.03);
    box(22.84,17.92,a,6.17,2.8,5.87,sand);
    box(26.65,16.97,a-s*1.41,1.35,.75,3.12,0x505c39);
    for(const v of [125+s*15.87,125+s*13.47])
      for(let i=0;i<4;i++)opening(front,v,5.57+i*3.03,1.88,1.28,i*2+Math.round(v));
  }
  front(125,1.87,-.13,4.84,4.36,.63,sand);
  front(124.02,1.91,.236,2.12,3.95,.12,ink);
  for(const v of [123.51,124.53])front(v,1.87,.31,.94,3.67,.054,0x34383b);
  front(124.37,1.46,.395,.06,.87,.09,0x999890);
  for(let i=0;i<6;i++)front(126.12,1.98-i*.155,.24,1.47,.07,.077,metal);
  for(const axis of [106.06,114.45,135.45,143.85]){
    bay(side(1,28.22),axis,4.07,4,axis>142?0:-1);
    for(const s of [-1,1])front(axis+s*1.417,10.13,.862,.091,12.15,.095,metal);
    for(let j=1;j<4;j++)front(axis,4.07+j*3.03,.51,3.04,.15,1.08,ink);
  }
  for(let i=0;i<4;i++){
    const y=5.56+i*3.03;
    for(let j=0;j<6;j++)opening(front,117.92+j*2.81,y,1.06,2.1,i*5+j*7);
    for(let j=0;j<10;j++)opening(back,107+j*4,y,1.94,1.32,i*5+j*2);
  }

  for(const s of [-1,1]){
    const face=end(box,s,125+s*20.25);
    // IMG_4445 y 4454. La primera planta se cierra hacia el patio.
    // Dos balcones bajo la terraza del ático, con el machón junto al mirador.
    face(15.7,6.45,1.1,7,13.66,2.2,sand);
    face(26.65,10.31,.69,1.64,12.62,1.38,sand);
    face(22.52,3.3,1.15,6.66,7.36,2.3,sand);
    face(26.65,1.89,1.15,1.64,4.29,2.3,sand);
    face(23.61,1.98,2.36,6.37,2.39,.14,ink);
    for(let j=0;j<4;j++)face(21.3+1.54*j,1.98,2.46,1.43,2.19,.07,metal);
    front(125+s*21.35,1.87,.038,1.79,3.87,.11,metal);
    for(let i=0;i<4;i++){
      const y=4.07+3.03*i;
      const t=i===3?0:2.2;
      opening(face,15.48,y+1.53,1.13,2.07,i+1,t);
      opening(face,18.05,y+1.53,1.08,2.07,i+3,t);
      opening(face,20.87,y+1.35,2.46,2.24,i*3,i===0?2.3:0);
      opening(face,24.31,y+1.35,1.84,2.24,i+6,i===0?2.3:0);
      if(i===0){
        if(s>0){
          face(24.77,6.76,2.91,3.34,.097,1.19,metal);
          for(const x of [23.17,26.36])face(x,5.46,3.46,.092,2.61,.086,metal);
          face(24.77,4.41,3.46,3.34,.67,.14,sand);
        }
        continue;
      }
      const left=i===3?12.2:19.1,right=26.49,mid=(left+right)/2,w=right-left;
      face(mid,y,1.69,w,.23,3.38,sand);
      face(mid,y+.41,3.27,w,.76,.22,sand);
      face(mid,y+1.04,3.27,w,.49,.068,0x899da1);
      face(mid,y+1.29,3.27,w,.064,.091,metal);
      const n=Math.ceil(w/1.94);
      for(let j=0;j<=n;j++)face(left+.04+j*(w-.08)/n,y+1.04,3.27,.065,.51,.08,metal);
      face(26.38,y+.41,2.27,.22,.76,1.84,sand);
      face(26.38,y+1.04,2.27,.063,.49,1.84,0x899da1);
      face(26.38,y+1.29,2.27,.086,.064,1.84,metal);
      if(i<3)face(22.47,y+1.52,2.69,.32,3.04,.36,sand);
    }
    pergola(box,16.18,15.98,125+s*21.98,6.27,3.05);
    face(21.06,17.89,-1.69,8.85,2.69,3.38,sand);
    face(23.66,16.55,.69,4.72,.24,1.56,sand);
    face(23.66,16.78,.59,4.43,.27,1.11,metal);
    for(let k=-2;k<=2;k++)face(23.66+k*.86,17.1,.59,.87,.49+(k%2)*.12,1,0x45513b);
    railing(face,23.66,16.62,4.5,1.27);
  }
  box(18.67,17.67,125,9.33,2.25,28.8,sand);
  for(const z of [115,135])box(19.63,19.04,z,3.75,1.17,4.09,sand);
}

// IMG_4446, 4448 y 4450. Tres alturas en el testero, cuatro en
// las alas y cinco en el cuerpo central retranqueado.
export function twoTone(box){
  const {side}=joinery(box);
  const white=0xe9e6de,taupe=0x9d9387,strip=0x414044;
  const front=side(-1,57.36),middle=side(-1,58.13),back=side(1,72.77);
  box(65.45,9.35,125,14.64,19.36,18.64,taupe);
  for(let i=0;i<5;i++){
    const y=5.1+3*i;
    for(const s of [-1,1]){
      const a=125+s*5.61;
      middle(a,y,.035,5.42,1.59,.094,strip);
      for(const j of [-1,1])opening(middle,a+j*1.51,y,1.96,1.31,i*2+(s+1)*2+j+1,.085);
      opening(middle,125+s*1.27,y,1.35,2.1,i*3+s+2);
    }
    for(let j=0;j<5;j++)opening(back,117.86+j*3.57,y,2,1.48,i+j);
  }
  railing(middle,125,19.03,18.54,-.04);
  pergola(box,60.89,20.52,125,4.2,14.3);
  for(const s of [-1,1]){
    const z=125+s*14.96;
    box(65.065,7.85,z,15.41,16.3,11.3,white);
    box(65.33,17.21,z-s*1.32,10.1,2.64,7.13,taupe);
    box(65.55,19.39,z-s*1.58,4.43,1.89,4.1,taupe);
    box(66,17.04,z+s*4.1,1.38,4.12,1.34,taupe);
    box(66,19.17,z+s*4.1,1.57,.14,1.51,ink);
    railing(front,z,16,11.2,-.073);
    front(z-s*3.68,9.6,.037,2.04,12.81,.12,strip);
    front(z-s*.63,15.03,.041,7.99,.84,.127,strip);
    for(let i=0;i<4;i++){
      const y=5.07+3*i;
      front(z+s*1.44,y,.03,6.28,1.58,.1,strip);
      for(const j of [-1,1])opening(front,z+s*(1.44+1.91*j),y,2.22,1.28,i*3+j+4,.082);
      opening(front,z-s*3.68,y,1.66,1.31,i+5,.1);
      for(let j=-1;j<=1;j++)opening(back,z+j*3.47,y,2.17,1.37,i+j+2);
    }
    const face=end(box,s,125+s*20.61);
    face(67.04,6.38,.95,11.46,13.4,1.9,white);
    face(62.14,14.34,.65,1.66,3.32,1.3,white);
    face(66.98,13.11,.96,11.62,.12,2.05,metal);
    for(const x of [65.82,68.04])face(x,7.93,1.966,1.91,8.97,.146,strip);
    for(let j=0;j<3;j++){
      const y=5.07+j*3;
      for(const x of [63.02,70.78])opening(face,x,y,1.21,1.55,j+Math.round(x),1.9);
      opening(face,59.45,y-.12,3.07,2.31,j*2);
      face(59.36,y-1.58,.99,4.04,.22,2.03,white);
      face(59.36,y-.98,1.89,4,.93,.08,0x899496);
      face(59.36,y-.46,1.89,4.06,.072,.089,metal);
      face(57.48,y-.98,1,.08,.93,1.83,0x899496);
      face(57.48,y-.46,1,.08,.07,1.83,metal);
    }
    face(57.48,8.04,1.85,.24,9.35,.24,white);
    face(59.39,12.62,.98,4.06,.31,2,white);
    face(59.4,1.58,.96,4.08,3.75,1.92,metal);
    face(67.03,1.53,1.965,11.49,3.71,.14,metal);
    opening(face,59.56,14.11,2.87,1.41,2);
  }
  for(let j=0;j<10;j++){
    const v=106.46+4.12*j;
    front(v,1.59,.04,4.12,3.82,.18,ink);
    for(let k=-6;k<=6;k++)front(v+k*.31,1.84,.17,.069,3.11,.126,metal);
    front(v,.32,.16,4.12,1.13,.27,0x978c7f);
  }
  // Los cerramientos avanzan hasta la calle, cerrados por los costados.
  for(const s of [-1,1])front(125+s*9.15,1.58,-.39,.29,3.86,1.18,white);
  front(125,1.88,-.17,5.71,3.82,1.34,taupe);
  front(125,1.72,.55,4.76,3.49,.19,metal);
  for(let i=-1;i<=1;i++)front(125+1.53*i,1.79,.673,.069,3.44,.09,ink);
}
