import * as T from 'three';
import { paint } from './fronts.js';

// Local axes along the cadastral frontage and towards the courtyard.
// The shell behind the frontage still provides the roofs and collision walls.
export function delibesFront(cells) {
  const origin = new T.Vector3(-92.79,0,-53.374);
  const angle = -.601;
  // Project the mapped shop onto the nearest storefront bay.
  let market;
  for (const shops of cells) {
    const i=shops.name.findIndex(name=>/^Casa El[ií]as$/i.test(name));
    if(i<0) continue;
    const point=new T.Vector3(shops.x[i]/10,0,shops.z[i]/10)
      .sub(origin).applyAxisAngle(new T.Vector3(0,1,0),-angle);
    if(Math.abs(point.z-55)<12 && Math.abs(point.x)<28)
      market=Math.round((point.x+2.2)/3.06);
  }
  const parts = [];
  const white = 0xf4f3ef, frame = 0x383940, glass = 0x536573;
  function box(x,y,z,w,h,d,color) {
    parts.push({x,y,z,w,h,d,color});
  }
  box(0,2.28,55.25,59.2,4.55,.18,0x928d85);
  for (let i=-9;i<=9;i++) {
    const x=i*3.06;
    box(x,2,55.1,2.94,3.8,.18,frame);
    const entrance=i===market;
    const shop=Math.abs(i-market)<=1;
    box(x,1.98,54.99,2.76,3.42,.08,shop?0x324644:glass);
    box(x,2.91,54.93,2.76,.46,.05,shop?0xaac6bc:0x8297a2);
    box(x,2.64,54.89,2.81,.09,.08,frame);
    if(entrance) {
      for(const s of [-1,1]) {
        box(x+s*.71,1.32,54.85,1.3,2.54,.08,0x597471);
        box(x+s*.12,1.2,54.76,.05,.68,.07,white);
      }
    } else {
      box(x,.42,54.9,2.82,.64,.12,shop?0x31564b:0x42474a);
      if(shop) box(x,1.03,54.88,2.76,.13,.06,0xf5c378);
    }
    box(x,1.98,54.92,.09,3.42,.08,frame);
  }
  // Five residential levels. Recesses have their own returns and shadows.
  function bay(x,w,z,n,band) {
    box(x,12.37,z+1.6,w,15.75,3.2,white);
    for(let i=0;i<5;i++) {
      const y=6.15+i*2.95;
      if(band) box(x,y,z-.06,w,1.62,.15,frame);
      for(let j=0;j<n;j++) {
        const u=x+w*((j+.5)/n-.5);
        box(u,y,z-.14,1.46,1.65,.16,frame);
        box(u,y,z-.24,1.26,1.41,.06,glass);
        box(u,y,z-.29,.06,1.41,.06,frame);
        box(u,y-.85,z-.19,1.57,.1,.38,white);
        const blind=[.13,.34,.08,.72,.24][(i*3+j+(x>0?2:0))%5];
        box(u,y+.72-blind/2,z-.32,1.29,blind,.05,0xc0c0ba);
      }
    }
  }
  bay(0,14.4,55.38,4,true);
  for(const s of [-1,1]) {
    bay(s*21.35,14.3,55.43,4,false);
    bay(s*10.7,7,57.25,2,true);
    for(const x of [7.2,14.2]) {
      box(s*x,12.1,56.1,2.58,15.2,1.7,frame);
      for(let i=0;i<5;i++) {
        const y=6.2+i*2.95;
        box(s*x,y,55.2,2.19,2.49,.18,glass);
        box(s*x,y,55.08,.1,2.5,.1,frame);
        box(s*x,y-.9,55.05,2.24,.12,.15,frame);
      }
    }
  }
  box(0,21.56,57.4,54,2.7,3.8,frame);
  for(let i=-8;i<=8;i++) {
    box(i*3.1,21.6,55.42,1.52,1.6,.18,glass);
    box(i*3.1,21.6,55.3,.09,1.6,.1,frame);
  }
  box(0,20.18,55.41,57.1,.42,.6,white);
  box(0,4.45,55.13,59.3,.46,.74,white);
  if(market!==undefined) {
    box(market*3.06,3.73,54.74,9.17,1.02,.37,0x203c36);
    box(market*3.06,3.19,54.46,9.22,.1,.95,0xe2dbca);
  }
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  const matrix=new T.Matrix4();
  parts.forEach(({x,y,z,w,h,d,color},i)=>{
    mesh.setMatrixAt(i,matrix.makeScale(w,h,d).setPosition(x-2.2,y,z));
    mesh.setColorAt(i,new T.Color(color));
  });
  if(market!==undefined) {
    const material=paint(1024,128,(ctx,rect)=>{
      rect('#203c36',0,0,1024,128);
      ctx.textAlign='center';
      ctx.font='bold 92px Georgia, serif';
      ctx.fillStyle='#fff5da';
      ctx.fillText('CASA ELÍAS',512,98);
      for(const x of [44,824]) rect('#efbd72',x,65,156,4);
    });
    const sign=new T.Mesh(new T.PlaneGeometry(8.9,1),material);
    sign.position.set(market*3.06-2.2,3.73,54.53);
    sign.rotation.y=Math.PI;
    mesh.add(sign);
  }
  mesh.position.copy(origin);
  mesh.rotation.y=angle;
  return mesh;
}
