import * as T from 'three';
import { paint } from './fronts.js';

// Street coordinates relative to the starting pavement, X towards Ferrokey.
export function avenue() {
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  const parts=[];
  const iron=0x343338, dark=0x484348, cream=0xf2e5c7, glass=0x899da1;
  function box(x,y,z,w,h,d,color) {
    parts.push([x,y,z,w,h,d,color]);
  }
  function panel(x,y,z,w,h,angle,material) {
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),material);
    plane.position.set(x,y,z);
    plane.rotation.y=angle;
    group.add(plane);
  }
  // Shared running bond for the cream brickwork on both sides of the corner.
  const brick=paint(256,256,(_,rect)=>{
    rect('#efdebb',0,0,256,256);
    for(let i=0;i<32;i++) {
      rect('#bda987',0,i*8,256,1);
      for(let j=0;j<8;j++) rect('#c4b391',j*32+i%2*16,i*8,1,8);
    }
  });
  brick.map.wrapT=T.RepeatWrapping;
  brick.map.repeat.set(22,6);
  panel(-2,12.4,-1.41,57,15.8,0,brick);
  const sideBrick=brick.clone();
  sideBrick.map=brick.map.clone();
  sideBrick.map.repeat.set(10,6);
  panel(-30.8,12.4,-14.5,26,15.8,-Math.PI/2,sideBrick);

  function ribbon(x,y,z,w,n,side=0) {
    const strip=(u,d,width,h,c)=>side
      ? box(x+d*side,y,z+u,.09,h,width,c)
      : box(x+u,y,z+(z<0?d:-d),width,h,.09,c);
    strip(0,0,w,1.36,dark);
    for(let j=0;j<n;j++) {
      const u=((j+.5)/n-.5)*w;
      strip(u,.07,1.85,1.26,iron);
      strip(u,.13,1.69,1.05,(j+Math.floor(y))%3?0x687379:0x39383a);
      strip(u,.19,.075,1.12,iron);
    }
  }
  for(let i=0;i<5;i++) {
    const y=6.18+i*2.95;
    ribbon(0,y,-1.32,13,5);
    ribbon(-22,y,-1.32,11,4);
    ribbon(20,y,-1.32,9,3);
    ribbon(-30.9,y,-15,15,5,-1);
    for(const x of [-11.5,11]) {
      box(x,y+.22,-1.29,8.35,2.44,.14,0x514c46);
      for(const dx of [-2,2]) {
        box(x+dx,y+.16,-1.18,3.54,2.17,.09,0x69787b);
        box(x+dx,y+.16,-1.1,.08,2.17,.1,iron);
      }
      box(x,y-.96,-.95,8.5,.18,1,cream);
      box(x,y-.42,-.49,8.23,.94,.06,0xa6bcb9);
      box(x,y+.06,-.49,8.3,.06,.09,iron);
      box(x,y+.25,-.96,.28,2.4,1,cream);
    }
  }
  box(-30.86,2.25,-14.5,.2,4.5,26,iron);
  for(let j=0;j<5;j++) box(-31,2.42,-11-j*3,.1,1.5,2.84,0x686967);

  // The gym corner across the pedestrian passage.
  box(-81.55,10.15,-1.57,57.9,20.3,.27,0xf5f2e7);
  box(-52.05,11.65,-16,1.96,23.3,21,0xf5f2e7);
  box(-52.05,2.4,-14.2,2.18,4.8,25,dark);
  for(let i=0;i<6;i++) {
    const y=6.04+i*2.96;
    ribbon(-50.97,y,-16,18,6,1);
    if(i<5) ribbon(-81.55,y,-1.32,53,17);
  }
  box(-52.54,10,-3.56,.34,20.3,4.45,0xf5f2e7);
  box(-81.55,2.44,-1.28,57.9,4.88,.27,iron);
  for(let i=0;i<10;i++) box(-56-i*5.45,1.66,-1.08,5.15,3.2,.18,i%3===1?0xe7ab3c:0x293237);
  const coal=paint(256,128,(_,rect)=>{
    rect('#454449',0,0,256,128);
    for(let i=0;i<16;i++){
      rect('#d5cdbb',0,i*8,256,.85);
      for(let j=0;j<8;j++) rect('#c7c0af',32*j+16*(i%2),8*i,.8,8);
    }
  });
  coal.map.repeat.x=29;
  panel(-81.55,4.27,-1.03,57.9,1.4,0,coal);
  box(-54.35,1.8,-.98,2.1,3.55,.18,0xf6efda);
  box(-54.35,2.15,-.83,1.48,1.48,.15,iron);
  panel(-54.35,2.15,-.74,1.42,1.42,0,paint(256,256,(ctx,rect)=>{
    rect('#18191b',0,0,256,256);
    ctx.fillStyle='#deded9';
    ctx.textAlign='center';
    ctx.font='italic bold 118px system-ui';
    ctx.fillText('9F',128,122);
    ctx.font='bold 45px Georgia';
    ctx.fillText('N I N E',128,177);
    ctx.font='bold 33px Georgia';
    ctx.fillText('FITNESS',128,222);
  }));
  box(-56.72,1.65,-.95,2.62,3.26,.14,0x151a1e);
  for(const x of [-57.36,-56.08]) {
    box(x,1.51,-.85,1.17,2.88,.09,0x364249);
    box(x,2.43,-.78,1.16,.045,.04,0x7f9193);
  }
  for(let i=0;i<8;i++) box(-61.46,3.4+i*.06,-.93,1.46,.032,.12,0x747376);
  panel(-60.22,1.57,-.93,4.16,2.99,0,paint(512,384,(ctx,rect)=>{
    rect('#efad32',0,0,512,384);
    rect('#bf4c34',0,66,512,7);
    rect('#bf4c34',0,77,512,3);
    ctx.fillStyle='#282831';
    ctx.font='900 italic 53px system-ui';
    ctx.fillText('NINE FITNESS',60,195,392);
    ctx.font='bold 27px system-ui';
    ctx.fillText('ENTRENA EN EL BARRIO',64,241,390);
  }));
  // Pedestrian passage between the two cadastral walls.
  const paving=paint(256,256,(_,rect)=>{
    rect('#968e83',0,0,256,256);
    for(let i=0;i<16;i++) for(let j=-1;j<8;j++)
      rect(['#c6bdb0','#bdb7aa','#c3bcaf'][(i*5+j+3)%3],j*32+i%2*16,i*16,31,15);
  });
  paving.map.wrapT=T.RepeatWrapping;
  paving.map.repeat.set(8,10);
  const passage=new T.Mesh(new T.PlaneGeometry(19.8,24.5),paving);
  passage.rotation.x=-Math.PI/2;
  passage.position.set(-41,.036,-14.2);
  group.add(passage);
  box(-50.87,.48,-15,.23,.96,21,cream);
  box(-50.84,1.96,-15,.16,.12,21,iron);
  for(let i=0;i<=7;i++) box(-50.84,1.39,-4.5-3*i,.16,1.19,.13,iron);
  for(let i=0;i<12;i++) box(-50.84,1+i*.08,-15,.04,.019,21,iron);
  for(let i=0;i<5;i++) {
    for(let j=0;j<10;j++) box(-31.08,1.74+j*.15,-11-i*3,.06,.025,2.84,iron);
  }

  // Six glazed stacks and the recessed roof terrace opposite the gym.
  box(-51.27,11.8,59.32,.68,23.6,8.52,dark);
  box(-81,11.8,55.25,59.15,23.6,.37,dark);
  box(-81,23.12,54.53,59.15,.85,1.08,dark);
  box(-81,11.9,54.99,46.6,15.5,.2,cream);
  box(-81,2.05,54.34,59.1,4.1,.26,iron);
  for(let i=0;i<6;i++) {
    const y=5.94+i*2.96;
    for(const s of [-1,1]) {
      ribbon(-81+s*18.6,y,54.77,7.53,3);
      ribbon(-81+s*9.5,y,54.77,6.42,2);
      ribbon(-81+s*24.45,y,54.77,1.97,1);
    }
    ribbon(-81,y,54.77,6.28,2);
    for(const dx of [-27.65,-15.05,-4.58,4.58,15.05,27.55]) {
      const x=-81+(i===5&&Math.abs(dx)<5?dx*1.58:dx);
      box(x,y,54.53,3.14,3,.99,iron);
      box(x,y,53.99,2.48,2.1,.09,(i+Math.round(dx))%5?glass:dark);
      for(const u of [-.42,.42]) box(x+u,y,53.9,.09,2.12,.08,iron);
      box(x,y,53.89,2.53,.1,.09,iron);
      box(x,y-1.42,54,3.06,.12,.43,0x24242a);
    }
  }
  box(-81,21,54.27,12.32,2.7,.32,0x242326);
  box(-81,20.15,53.96,11.62,.94,.37,dark);
  box(-81,24.5,58.4,27.4,2.2,1.35,dark);
  for(const x of [-87,-81,-75]) box(x,24.64,55,.15,2.16,.16,iron);
  for(let i=0;i<6;i++) box(-81,25.68,55+i*.54,12.2,.12,.14,iron);
  for(let i=0;i<19;i++) box(-54-i*3,1.48,54.11,2.85,2.85,.1,0x253035);
  panel(-81,3.48,53.99,58,.93,Math.PI,paint(2048,48,(ctx,rect)=>{
    rect('#252528',0,0,2048,48);
    ctx.font='bold 27px system-ui';
    ctx.textAlign='center';
    for(const [u,label] of [[100,'Redpiso'],[350,'CAPRICHOS'],[1010,"ARTURO’S"],[1340,'CAFÉ'],[1570,'SAPPORO'],[1850,'CERVECERÍA']]) {
      ctx.fillStyle=u===100?'#eb5959':'#f0e2cf';
      ctx.fillText(label,u,34);
    }
  }));
  const trim=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  parts.forEach(([x,y,z,w,h,d,color],i)=>{
    trim.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
    trim.setColorAt(i,new T.Color(color));
  });
  group.add(trim);
  return group;
}
