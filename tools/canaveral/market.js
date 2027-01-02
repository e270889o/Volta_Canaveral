import * as T from 'three';
import { paint } from './fronts.js';

// The sign faces -Z. Work left to right in image space, right to left in
// street metres. Keep frames, sill and sign aligned with the same openings.
const width=9.1, height=3.24, bottom=.12;
const iron=0x252b2a, trim=0x777e78;

function storefront(){
  return paint(1820,648,(ctx,rect)=>{
    rect('#303432',0,0,1820,648);
    rect('#191d1b',0,103,1820,545);
    // Warm shelves seen behind the dark shop glazing. No faces or adverts.
    const goods=['#b99552','#7b8e4f','#98462d','#bdae85','#882f28','#eee1bb'];
    for(let i=0;i<5;i++){
      const y=275+i*68;
      for(let j=0;j<52;j++){
        const h=21+(j*13+i*19)%28,x=14+j*19;
        rect(goods[(Math.floor(j/4)+3*i)%goods.length],x,y-h,16,h);
        rect('#fdf4d680',x,y-h+5,16,5);
      }
      rect('#12160f',0,y,1010,12);
      rect('#98825b',0,y,1010,3);
    }
    for(const x of [70,390,720]){
      rect('#ffedc5',x,153,206,7);
      rect('#f7d99a33',x-4,148,214,18);
    }
    // Cajas inclinadas de producto en la zona baja del vidrio.
    for(let i=0;i<8;i++){
      const x=16+i*124;
      rect('#684229',x,399,117,78);
      for(let j=0;j<40;j++){
        ctx.fillStyle=goods[(i+j%2)%5];
        ctx.beginPath();
        ctx.arc(x+8+j%10*11,410+Math.floor(j/10)*14,7,0,Math.PI*2);
        ctx.fill();
      }
      rect('#bc8c5a',x,455,117,22);
      rect('#efe8cd',x+38,451,40,18);
    }
    rect('#11262891',0,115,1010,533);
    // Broad reflection of the opposite block, interrupted by mullions.
    for(let i=0;i<8;i++){
      const x=i*132,y=180+(i%3)*13;
      rect('#c4d2d331',x,y,130,165);
      for(let j=0;j<4;j++)rect('#20353a44',x+5,y+11+j*37,117,18);
    }
    rect('#304641d9',0,479,1010,169);
    rect('#d3ded7a8',0,360,1010,5);
    rect('#26312e',1010,112,810,536);
    // A green produce motif on the closed half, inspired by the supplied photo.
    ctx.save();
    ctx.translate(1410,370);
    ctx.strokeStyle='#13895a';
    ctx.lineWidth=28;
    ctx.beginPath();
    ctx.moveTo(-44,133);
    ctx.bezierCurveTo(-270,-74,-102,-184,0,-103);
    ctx.bezierCurveTo(102,-184,270,-74,44,133);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(31,-179,48,18,-.56,0,Math.PI*2);
    ctx.fillStyle=ctx.strokeStyle;
    ctx.fill();
    ctx.restore();
    for(let y=116;y<648;y+=12){
      rect('#ffffff0e',1010,y,810,2);
      rect('#0003',1010,y+10,810,2);
    }
    ctx.textAlign='center';
    ctx.font='800 79px system-ui';
    for(const [color,y] of [['#101a16',89],['#32c684',84]]){
      ctx.fillStyle=color;
      ctx.fillText('CASA ELÍAS   EL BUEN MERCADO',910,y,1730);
    }
  });
}

export function groundFloor(box,market){
  // Continuous plinth with a projecting white fascia and a drip under it.
  box(0,2,55.25,59.2,4,.2,0x444549);
  box(0,4.03,55.14,59.3,1.22,.55,0xf4f3ef);
  box(0,3.407,55.02,59.28,.042,.35,0x8c8981);
  box(0,.205,55.108,59.2,.19,.09,0x595b5c);
  // Shallow first-floor shades above the terrace, not the shop sign.
  for(const x of [6.9,10.48]){
    box(x,6.74,54.69,3.54,.12,.64,0xd3cfc6);
    box(x,6.66,54.39,3.54,.11,.07,0x948f88);
    for(const side of [-1,1])box(x+side*1.63,6.61,54.73,.062,.15,.41,iron);
  }
  for(let i=-12;i<=12;i++)box(i*1.65,4.96,54.696,.032,.67,.055,iron);
  // Recessed visual entry, not a second interactive door.
  const entry=-14;
  box(entry,1.72,55.025,2.38,3.2,.22,iron);
  for(const s of [-1,1]){
    box(entry+s*1.25,1.75,54.95,.32,3.26,.5,0x87847a);
    box(entry+s*.53,1.31,54.873,1.01,2.24,.05,0x536573);
    box(entry+s*.058,1.31,54.812,.055,2.27,.09,iron);
    box(entry+s*.155,1.31,54.72,.035,.68,.045,0xbdbaaa);
  }
  box(entry,2.89,54.86,2.09,.65,.055,0x536573);
  box(entry,2.495,54.815,2.14,.095,.16,iron);
  box(entry,3.29,54.86,2.85,.13,.69,0xbeb9ac);
  box(entry+1.25,1.36,54.681,.17,.4,.055,iron);
  box(entry+1.25,1.43,54.647,.11,.08,.02,trim);
  // The service wall ends in a dark brick pier. A continuous louvre
  // sits immediately under the white fascia towards the side passage.
  box(-28.25,1.74,55.08,2.7,3.35,.2,0x353639);
  for(let i=0;i<45;i++)box(-28.25,.17+i*.072,54.974,2.69,.009,.012,0x9a9790);
  box(-20.45,3.15,55.09,12.9,.46,.14,0x16181a);
  for(let i=0;i<7;i++)box(-20.45,2.96+i*.061,55,12.9,.023,.08,0x323539);
  for(let i=0;i<5;i++)box(-25.77+i*2.35,1.61,55.14,.017,2.63,.045,0x292a2c);
  for(let i=0;i<3;i++)box(-21.15,.93+i*.66,55.14,11.5,.018,.045,0x292a2c);
  for(const x of [1.8,12.7]){
    box(x,.8,55.085,1.16,.65,.09,iron);
    for(let j=0;j<8;j++)box(x,.51+j*.08,55.026,1.12,.032,.07,0x656969);
  }
  if(market===undefined)return;
  const x=market*3.06;
  box(x,1.74,55,9.3,height,.28,iron);
  const local=u=>x+width/2-u;
  // Metal shutter guides, projecting fascia and the two glass door pulls.
  for(const u of [5.12,9.03])box(local(u),1.48,54.705,.074,2.54,.12,0x444946);
  for(const u of [1.59,1.77]){
    box(local(u),1.21,54.636,.03,.62,.032,0xb7b8ac);
    for(const y of [.93,1.49])box(local(u),y,54.733,.03,.04,.2,trim);
  }
  box(x,3.319,54.598,width,.047,.18,0x242925);
  for(const u of [.38,4.55,8.7]){
    box(local(u),3.265,54.604,.29,.07,.155,iron);
    box(local(u),3.224,54.604,.24,.018,.12,0xffe6bf);
  }
  for(const u of [0,1.68,3.37,5.05,9.1]){
    box(local(u),1.46,54.76,.085,2.68,.17,iron);
    box(local(u)+.03,1.46,54.666,.014,2.68,.02,trim);
  }
  box(local(2.525),2.235,54.762,5.05,.062,.14,iron);
  box(x,.18,54.77,width,.12,.19,iron);
  box(x,2.81,54.748,width+.08,.075,.23,iron);
  box(x,3.37,54.71,width+.24,.08,.49,0x666a69);
  const sign=new T.Mesh(new T.PlaneGeometry(width,height),storefront());
  sign.position.set(x-2.2,bottom+height/2,54.83);
  sign.rotation.y=Math.PI;
  sign.userData.entrance=new T.Vector3(local(1.68)-2.2,0,54.83);
  return sign;
}
