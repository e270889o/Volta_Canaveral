import * as T from 'three';
import { Front } from '../../src/facade/layout.js';
import survey from './survey.json';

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
  // The substrate stops behind the reveals. Fill the space between openings
  // with brick, so the reveal casts a real shadow even at an oblique angle.
  // Photo 011: daylight is visible through a passage just right of centre.
  for(const z of [112.5,136.5])box(-23.88,1.8,z,15.76,3.6,21,coal);
  box(-23.88,3.32,124.5,15.76,.56,3,coal);
  box(-23.88,.085,124.5,15.76,.17,3,0x928779);
  for(const z of [123.1,125.9])box(-23.88,1.51,z,15.76,3.02,.12,0x847970);
  box(-23.88,11.3,124.5,15.76,vial.height-3.6,33,chalk);
  const graphiteWidth=16.5;
  for(const [u,w,c] of [[0,graphiteWidth,graphite],[-12.375,8.25,chalk],[12.375,8.25,chalk]]){
    for(let i=0;i<=5;i++){
      const bottom=i?5.8+(i-1)*3:3.6,top=i===5?vial.height:4.4+i*3;
      side(u,(top+bottom)/2,-.12,w,top-bottom,.24,c);
    }
  }
  for(const [i,drops] of vial.shutters.entries()){
    const y=5.1+3*i;
    for(const [j,group] of vial.groups.entries()){
      const center=j===1||j===2;
      const left=[-16.5,-8.25,0,8.25][j];
      let last=left;
      for(const [k,axis] of group.entries()){
        const u=-axis, gap=axis-.82-last;
        const fill=center?chalk:graphite;
        if(gap>0)side(-last-gap/2,y,-.12,gap,1.4,.24,k?fill:center?graphite:chalk);
        last=axis+.82;
        const drop=1.28*(center?drops[(j-1)*3+k]:[.8,.24,.63,1,.38][(i+j+k)%5]);
        side(u,y,-.183,1.64,1.4,.12,ink);
        side(u,y,-.11,1.52,1.28,.025,0x687379,'room');
        side(u,y,-.08,.055,1.28,.04,ink);
        if(drop)side(u,y+.64-drop/2,-.05,1.54,drop,.034,0x35373b);
        side(u,y-.68,-.06,1.66,.047,.21,0x646469);
      }
      side(-(last+left+8.25)/2,y,-.12,left+8.25-last,1.4,.24,center?graphite:chalk);
    }
  }
  // Ground floor passage and glazed bays, photo 011.
  for(let i=-5;i<=5;i++){
    if(!i)continue;
    side(i*2.9,1.78,-.19,2.88,3.53,.1,ink);
    side(i*2.9,1.72,-.12,2.64,3.2,.045,0x536573);
    side(i*2.9,1.72,-.08,.065,3.2,.065,ink);
    side(i*2.9,2.76,-.08,2.68,.06,.065,ink);
  }
  for(const u of [-15.95,15.95])side(u,1.8,-.12,.8,3.6,.24,coal);
  // Slightly recessed joint between paired stacks. Keep the centre line
  // continuous at every level and retain it when small fittings drop out.
  side(0,11.3,.005,.038,15.38,.014,coal);
  side(0,19.04,0,33.1,.08,.23,steel);
  for(let j=-9;j<=9;j++)side(j*1.78,19.51,-.14,.046,.95,.055,ink);
  side(0,19.99,-.14,32.1,.057,.063,ink);
  // The penthouse steps back again behind the upper terrace.
  box(-24.4,20.36,124.5,7.2,2.72,28,chalk);
  box(-24.4,21.79,124.5,7.38,.14,28.15,steel);
  for(const dir of [-1,1]){
    const spec=dir<0?delibes:imperio, z=spec.line[1], inward=-dir;
    const at=t=>z+inward*t;
    const face=wall(spec,box);
    const front=(x,y,o,w,h,d,c)=>face(inward*(x+24),y,o,w,h,d,c);
    const edge=(t,y,o,w,h,d,c)=>side(124.5-at(t),y,o,w,h,d,c);
    // Recesses for two stacks of louvres and the open end loggia.
    box(-22.2,8.35,at(3.21),12.4,9.5,5.58,chalk);
    box(-30.2,8.35,at(4.4),3.6,9.5,3.2,chalk);
    for(const [x,w] of [[-26.27,4.26],[-21.7,.42],[-17.69,3.38]]){
      front(x,8.35,-.2,w,9.5,.44,chalk);
    }
    front(-22.2,12.61,-.18,12.4,.98,.46,chalk);
    front(-22.2,3.81,-.18,12.4,.42,.46,chalk);
    front(-22.2,13.13,-.15,12.49,.065,.63,steel);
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
      for(const x of [-26.75,-17.9])opening(flush(face,.024),inward*(x+24),y,i+(x<-25?1:4));
      edge(4.4,y,.04,3.2,1.44,.11,graphite);
      opening(flush(side,.11),124.5-at(4.45),y,i+4);
      // Sliding doors behind the slab, recessed into the shaded corner.
      front(-30.2,y-.12,-2.74,3.58,2.62,.15,ink);
      for(const dx of [-.8,.8])front(-30.2+dx,y-.14,-2.64,1.49,2.35,.07,0x536573,'window');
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
