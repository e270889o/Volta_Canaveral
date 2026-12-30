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
  // From the opposite pavement, positive local X is on the left.
  const charcoal=0x505054, shutter=0x35373f;
  box(0,2,55.25,59.2,4,.2,0x444549);
  box(0,4.03,55.14,59.3,1.22,.55,white);
  box(-14,1.6,55.09,2.1,3.15,.22,0x6a6964);
  box(-14,1.45,54.95,1.45,2.9,.12,0x22272a);
  if(market!==undefined) {
    const x=market*3.06;
    box(x,1.72,55,9.3,3.4,.28,0x424343);
    for(let i=0;i<3;i++) {
      box(x+1.6+i*.96,1.48,54.81,.91,2.75,.12,0x233434);
      box(x+1.6+i*.96,1.72,54.73,.91,1.09,.06,0x637570);
    }
    box(x-1.6,1.52,54.8,4.75,2.86,.13,0x36393a);
  }

  function windowAt(x,y,z,seed) {
    box(x,y,z,1.67,1.3,.14,0x24262b);
    box(x,y,z-.09,1.48,1.13,.06,glass);
    box(x,y,z-.14,.07,1.14,.06,frame);
    const h=[.28,1.14,.53,1.14,.18,.85,.39][seed%7];
    box(x,y+.58-h/2,z-.18,1.5,h,.05,shutter);
  }

  box(0,12.14,57.4,56.9,15.2,4.1,white);
  for(const s of [-1,1]) {
    const center=s*10.65;
    // White end piers and four openings in each horizontal brick band.
    box(s*24.4,12.15,56.58,8.35,15.2,3.1,white);
    for(let i=0;i<5;i++) {
      const y=5.96+i*2.95;
      box(center,y,55.25,12.5,1.31,.17,0x686566);
      for(let j=0;j<4;j++) windowAt(center+(j-1.5)*3.58,y,55.11,i*4+j+s+1);
      for(let j=0;j<2;j++) windowAt(s*(22.7+j*3.24),y,54.95,i*5+j+s+2);
    }
    // Projecting metal frames, transoms and lower opaque spandrels.
    for(const x of [2.28,18.55]) {
      box(s*x,12.46,55.05,2.96,14.18,1.32,frame);
      for(let i=0;i<5;i++) {
        const y=6.38+i*2.95;
        box(s*x,y,54.36,2.56,2.05,.11,i===3&&s>0?shutter:0x788589);
        for(const u of [-.61,.12]) box(s*x+u,y,54.27,.1,2.1,.1,frame);
        box(s*x,y-.27,54.25,2.6,.09,.08,frame);
        box(s*x,y-1.21,54.3,3.05,.16,.51,0x272b31);
      }
    }
    // Two raised white penthouses separated from the recessed upper storey.
    box(center,21.03,57.25,7.3,2.92,3.5,white);
    box(center,21,55.38,5.32,1.3,.2,charcoal);
    for(const dx of [-1.83,1.83]) windowAt(center+dx,21,55.21,4+s);
    box(center,21.89,55.11,5.93,.19,.93,0xd1c9bd);
    box(s*18.6,22.03,58.4,8.4,5.32,6.6,charcoal);
    for(const dx of [-1.76,1.76]) windowAt(s*18.6+dx,22.84,55.02,2+s);
    box(s*24.9,21.32,57.6,7.2,3.35,5.3,white);
    box(s*23.4,21.24,54.89,4.32,2.95,.24,charcoal);
    box(s*23.4,20.85,54.72,2.68,.78,.21,frame);
    box(s*23.4,21.35,54.57,2.94,.16,.52,0xcac1b2);
    box(s*9.3,24.94,60,.75,2.1,.81,0x777677);
    box(s*9.3,26,60,.93,.27,.95,frame);
    for(const x of [5.4,15.9]) {
      box(s*x,20.13,55.29,3.08,.72,.07,0x899496);
      box(s*x,20.52,55.29,3.14,.065,.09,frame);
    }
  }
  box(0,22.15,59.5,15,5.72,6,charcoal);
  for(const x of [-5.7,-1.7,1.7,5.7]) windowAt(x,23.12,56.4,Math.round(x+6));
  box(0,4.94,54.92,40,.56,.07,0x899496);
  box(0,5.25,54.92,40,.07,.08,frame);
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  const matrix=new T.Matrix4();
  parts.forEach(({x,y,z,w,h,d,color},i)=>{
    mesh.setMatrixAt(i,matrix.makeScale(w,h,d).setPosition(x-2.2,y,z));
    mesh.setColorAt(i,new T.Color(color));
  });
  if(market!==undefined) {
    const material=paint(1024,128,(ctx,rect)=>{
      rect('#383939',0,0,1024,128);
      ctx.textAlign='center';
      ctx.font='bold 76px system-ui';
      ctx.fillStyle='#2ed78a';
      ctx.fillText('CASA ELÍAS   EL BUEN MERCADO',512,92,990);
    });
    const sign=new T.Mesh(new T.PlaneGeometry(9.1,.67),material);
    sign.position.set(market*3.06-2.2,3.03,54.62);
    sign.rotation.y=Math.PI;
    mesh.add(sign);
  }
  mesh.position.copy(origin);
  mesh.rotation.y=angle;
  return mesh;
}
