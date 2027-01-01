import { facadeBatch } from './daylight.js';
import * as T from 'three';
import { groundFloor } from './market.js';
import { gradeBoxes } from './terrain.js';

// Local axes along the cadastral frontage and towards the courtyard.
// The shell behind the frontage still provides the roofs and collision walls.
export function delibesFront(cells,streets,roads) {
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
  function box(x,y,z,w,h,d,color,role=false,turn=0) {
    parts.push({x,y,z,w,h,d,color,role,turn});
  }
  // From the opposite pavement, positive local X is on the left.
  const charcoal=0x505054, shutter=0x35373f;
  const store=groundFloor(box,market);

  function windowAt(x,y,z,seed) {
    box(x,y,z,1.67,1.3,.14,0x24262b);
    box(x,y,z-.09,1.48,1.13,.06,glass,'window');
    box(x,y,z-.14,.07,1.14,.06,frame);
    // Reveal, projecting sill and roller box share the window axis.
    box(x,y-.68,z-.17,1.83,.085,.38,0xcac7be);
    box(x,y+.66,z-.14,1.78,.115,.32,0x646467);
    for(const side of [-1,1]) box(x+side*.82,y,z-.13,.075,1.29,.29,frame);
    const h=[.28,1.14,.53,1.14,.18,.85,.39][seed%7];
    box(x,y+.58-h/2,z-.18,1.5,h,.05,shutter);
  }

  // The roof openings sit flush with the darker masonry. The deep reveals
  // used between the brick piers below would project beyond this wall.
  function atticWindow(x,y,face,drop){
    box(x,y,face-.02,1.62,1.28,.05,0x24262b);
    box(x,y,face-.055,1.48,1.14,.026,glass,'window');
    box(x,y,face-.077,.06,1.15,.025,frame);
    box(x,y+.58-drop/2,face-.094,1.5,drop,.026,shutter);
    box(x,y-.635,face-.08,1.67,.045,.18,0x666569);
  }

  box(0,12.14,57.4,56.9,15.2,4.1,white);
  for(const s of [-1,1]) {
    const center=s*10.65;
    // Openings and masonry use the same axes. Close the gaps between
    // windows while keeping the glazing recessed behind the outer face.
    function row(x,y,z,w,n,spacing,color,seed,last) {
      let left=x-w/2;
      for(let j=0;j<n;j++){
        const axis=x+(j-(n-1)/2)*spacing;
        const right=axis-.87;
        box((left+right)/2,y,z,right-left,1.4,.48,color);
        windowAt(axis,y,z+.055,seed+j);
        left=axis+.87;
      }
      const end=x+w/2;
      box((left+end)/2,y,z,end-left,1.4,.48,color);
      const top=last?19.75:y+2.25;
      box(x,(top+y+.7)/2,z+.32,w,top-y-.7,1.12,white);
      if(y<6)box(x,4.9,z+.32,w,.72,1.12,white);
    }
    const pier=s*24.4;
    box(pier,12.15,56.9,8.35,15.2,3.42,white);
    for(let i=0;i<5;i++){
      const y=5.96+i*2.95;
      row(center,y,55.1,12.62,4,3.58,0x575659,i*4+s+1,i===4);
      row(pier,y,54.95,8.35,2,3.24,white,i*5+s+2,i===4);
    }
    // Projecting metal frames, transoms and lower opaque spandrels.
    for(const x of [2.28,18.55]) {
      for(const side of [-1,1]) box(s*x+side*1.41,13.7,54.32,.11,11.72,.24,0x282c30);
      box(s*x,19.58,54.9,3.18,.15,1.71,0x292c30);
      box(s*x,13.7,55.05,2.96,11.72,1.32,frame);
      // The first storey opens onto a continuous terrace below the bays.
      box(s*x,6.12,55.22,2.32,2.38,.22,frame);
      for(const dx of [-.54,.54])box(s*x+dx,6.12,55.08,1.02,2.15,.08,glass,'window');
      for(let i=1;i<5;i++) {
        const y=6.38+i*2.95;
        const closed=i===3&&s>0 || i===2&&x<3&&s<0;
        box(s*x,y,54.36,2.56,2.05,.11,closed?shutter:0x788589,closed?false:'room');
        if(!closed){
          for(const u of [-.52,.23]) box(s*x+s*u,y,54.27,.1,2.1,.1,frame);
          box(s*x,y-.27,54.25,2.6,.09,.08,frame);
        }else box(s*x,y-.99,54.27,2.56,.07,.08,0x23252a);
        for(const side of [-1,1]){
          box(s*x+side*1.49,y,54.65,.05,2.06,.49,closed?shutter:glass);
          box(s*x+side*1.51,y-.27,54.65,.04,.09,.51,frame);
        }
        box(s*x,y-1.21,54.3,3.05,.16,.51,0x272b31);
      }
    }
    // Two raised white penthouses separated from the recessed upper storey.
    box(center,21.03,57.25,7.3,2.92,3.5,white);
    box(center,21,55.38,5.32,1.3,.2,charcoal);
    for(const dx of [-1.83,1.83]) atticWindow(center+dx,21,55.28,dx*s>0?1.14:.36);
    box(center,21.89,55.11,5.93,.19,.93,0xd1c9bd);
    const height=s>0?24.72:24.06;
    // Keep both openings in front of the cadastral end cap.
    box(s*18.6,(height+19.36)/2,58.4,8.4,height-19.36,6.6,charcoal);
    box(s*18.6,height,58.4,8.48,.085,6.68,frame);
    for(const dx of [-1.76,1.76])atticWindow(s*18.6+dx,height-1.96,55.1,s>0?1.14:.68);
    box(s*24.9,21.32,57.6,7.2,3.35,5.3,white);
    box(s*23.4,21.24,54.89,4.32,2.95,.24,charcoal);
    box(s*23.4,20.85,54.72,2.68,.78,.21,frame);
    box(s*23.4,21.35,54.57,2.94,.16,.52,0xcac1b2);
    box(s*9.3,24.94,60,.75,2.1,.81,0x777677);
    box(s*9.3,26,60,.93,.27,.95,frame);
    for(const [a,b] of [[3.83,7],[14.3,17.04]]) {
      const axis=s*(a+b)/2;
      box(axis,20.17,54.95,b-a,.83,.07,0x899496);
      box(axis,20.61,54.95,b-a,.055,.09,frame);
      for(const post of [s*a,axis,s*b])box(post,20.18,54.9,.05,.87,.06,frame);
    }
  }
  box(0,22.15,59.5,15,5.72,6,charcoal);
  box(0,25.03,59.5,15.1,.09,6.1,frame);
  for(const x of [-5.7,-1.7,1.7,5.7])atticWindow(x,23.12,56.5,x===-1.7?1.14:.43);
  for(const x of [-3.6,4.75]){
    box(x,25.29,58.21,.48,.56,.63,charcoal);
    box(x,25.59,58.21,.58,.082,.73,frame);
  }
  box(.51,26.06,58,.049,2.08,.049,frame);
  for(let i=0;i<4;i++)box(.51,26.53+.15*i,58,.85-.13*i,.032,.037,frame);
  box(0,4.96,54.74,40,.64,.055,0x899da1);
  box(0,5.3,54.74,40,.05,.08,frame);
  for(const x of [-11.6,0,11.6]){
    box(x,5.45,55.27,.08,1.65,1.05,0xb2c3c4);
    box(x,6.3,55.27,.09,.055,1.1,frame);
    box(x,5.45,54.71,.065,1.7,.065,frame);
  }
  // Return facing the pedestrian passage. Two projecting stacks align
  // with the short cadastral projections in the side elevation.
  box(-29.58,4.03,59.15,.44,1.22,8.52,white);
  box(-29.61,1.75,59.3,.28,3.4,8.34,0x454549);
  box(-29.62,1.73,55.63,.4,3.38,1.24,shutter);
  box(-29.63,12.08,68.55,.18,15.2,15.1,white);
  for(const z of [64.8,72.4]){
    box(-30.02,11.83,z,.86,14.55,2.82,frame);
    for(let i=0;i<5;i++){
      const y=5.96+i*2.95;
      box(-30.48,y,z,2.6,2.04,.09,0x788589,'room',Math.PI/2);
      for(const offset of [-.56,.19])box(-30.56,y,z+offset,.09,2.1,.08,frame);
      box(-30.55,y-.26,z,.08,.08,2.65,frame);
      box(-30.06,y-1.25,z,1.12,.12,2.98,0x292b31);
      for(const side of [-1,1])box(-30.03,y,z+side*1.42,.66,2,.06,glass);
    }
  }
  for(let i=0;i<5;i++){
    const y=5.96+i*2.95;
    for(const z of [67.28,69.86]){
      box(-29.76,y,z,.12,2.03,1.95,frame);
      box(-29.85,y,z,.08,1.82,1.73,glass,'window');
      box(-29.93,y,z,.09,1.9,.07,frame);
      for(let k=0;k<6;k++)box(-30,y-.91+k*.135,z,.055,.036,2,frame);
    }
  }
  // Low masonry and open railing, kept clear of the pedestrian corridor.
  const railGroup=new T.Group();
  railGroup.position.copy(origin);
  railGroup.rotation.y=angle;
  roads.add(railGroup);
  const rails=gradeBoxes(railGroup);
  const rail=(x,z,length,alongZ)=>{
    const bar=(offset,y,w,h,d,color)=>rails.add(x-2.2+(alongZ?0:offset),y,z+(alongZ?offset:0),
      alongZ?d:w,h,alongZ?w:d,color);
    bar(0,.52,length,.81,.24,white);
    for(const y of [.94,2.12])bar(0,y,length,.065,.18,frame);
    const n=Math.ceil(length/1.94);
    for(let i=0;i<=n;i++)bar(length*(i/n-.5),1.53,.075,1.2,.085,frame);
    for(let i=1;i<9;i++)bar(0,.94+i*.13,length,.017,.024,frame);
    const edge=t=>new T.Vector3(x-2.2+(alongZ?0:t),0,z+(alongZ?t:0))
      .applyAxisAngle(new T.Vector3(0,1,0),angle).add(origin);
    const a=edge(-length/2),b=edge(length/2);
    streets.wall(a.x,a.z,b.x,b.z);
  };
  rail(-31.8,55.28,4.4,false);
  rail(-34,65.78,21,true);
  rail(-31.8,76.28,4.4,false);
  rails.finish();
  const mesh=facadeBatch(parts.map(p=>p.color),i=>parts[i].role);
  const matrix=new T.Matrix4();
  parts.forEach(({x,y,z,w,h,d,color,turn},i)=>{
    mesh.setMatrixAt(i,matrix.makeRotationY(turn).scale(new T.Vector3(w,h,d)).setPosition(x-2.2,y,z));
    mesh.setColorAt(i,new T.Color(color));
  });
  if(store)mesh.add(store);
  mesh.position.copy(origin);
  mesh.rotation.y=angle;
  return mesh;
}
