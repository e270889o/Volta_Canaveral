import { escobarEnd, imperioBase, altoFront } from './cross-streets.js';
import { stripedWing } from './striped-wing.js';
import { gradeBoxes } from './terrain.js';
import * as T from 'three';
import { facadeBatch } from './daylight.js';
import { paint } from './fronts.js';

// Local Delibes axes. References are shot numbers from delibes-001.
export function imperio(streets,roads,pathHeight,kerbHeight,blocks,heights,pavement){
  const root=new T.Group();
  root.position.set(-92.79,0,-53.374);
  root.rotation.y=-.601;
  root.updateMatrixWorld();
  const layer=()=>{
    const g=new T.Group();
    g.position.copy(root.position);
    g.rotation.copy(root.rotation);
    return g;
  };
  const path=layer(), site=layer();
  roads.add(path);
  blocks.add(site);
  const chalk=0xf6f4ee, coal=0x47474c, ink=0x252930, cream=0xf3e7cc;
  const steel=0x939799, yellow=0xf6af28, clay=0xc18a60;
  const parts=[];
  const retaining=gradeBoxes(path);
  function box(x,y,z,w,h,d,c,turn=0,role=false){
    if(!role && y+h/2<2.8 && Math.max(w,d)>2)
      return retaining.add(x,y,z,w,h,d,c,turn);
    parts.push({x,y,z,w,h,d,c,turn,role});
  }
  function finish(parent){
    const batch=facadeBatch(parts.map(r=>r.c),i=>parts[i].role,
      c=>c===0x414044?-2:c===0x35373b||c===0x43464a?-1:0);
    parts.forEach(({x,y,z,w,h,d,c,turn},i)=>{
      batch.setMatrixAt(i,new T.Matrix4().makeRotationY(turn).scale(new T.Vector3(w,h,d)).setPosition(x,y,z));
      batch.setColorAt(i,new T.Color(c));
    });
    parent.add(batch);
    parts.length=0;
  }
  function wall(x,z,u,v){
    const a=root.localToWorld(new T.Vector3(x,0,z)), b=root.localToWorld(new T.Vector3(u,0,v));
    streets.wall(a.x,a.z,b.x,b.z);
  }
  function sign(x,y,z,w,h,angle,text,bg,fg){
    const material=paint(512,128,(ctx,rect)=>{
      rect(bg,0,0,512,128);
      ctx.fillStyle=fg;ctx.font='bold 62px Arial';ctx.textAlign='center';
      ctx.fillText(text,256,86,482);
    });
    const panel=new T.Mesh(new T.PlaneGeometry(w,h),material);
    panel.position.set(x,y,z); panel.rotation.y=angle;
    root.add(panel);
  }
  function surface(x,z,w,d,y,material){
    const geo=new T.PlaneGeometry(w,d).rotateX(-Math.PI/2).translate(x,y,z);
    const mesh=new T.Mesh(geo,material);
    mesh.receiveShadow=true;
    path.add(mesh);
    pathHeight.add(geo.toNonIndexed().applyMatrix4(root.matrixWorld).attributes.position.array);
  }
  // 01–27. Continuous running bond with a central drainage strip.
  const ground=kerbHeight+.027;
  surface(-41.5,124.6,11.1,139.8,ground,pavement('passage'));
  for(const x of [-41.62,-41.38])box(x,ground+.006,124.6,.035,.01,139.8,0x746e69);
  for(const side of [-1,1]){
    const x=-41.5+side*5;
    for(const z of [63,83,111,135,166,190]){
      box(x,ground+.012,z,.35,.02,.53,ink);
      for(let j=-3;j<=3;j++)box(x,ground+.026,z+j*.067,.34,.012,.023,steel);
    }
  }

  // Facade coordinates run along a wall, positive offset towards the street.
  function elevation(x,z,turn){
    return (u,y,offset,w,h,d,color,role=false)=>box(
      x+u*Math.cos(turn)-offset*Math.sin(turn),y,z-u*Math.sin(turn)-offset*Math.cos(turn),
      w,h,d,color,turn,role);
  }
  function opening(f,u,y,i,bay=false,depth=0){
    const w=bay?2.82:1.88,h=bay?2.32:1.3, t=depth+(bay?.88:0);
    if(bay) {
      f(u,y,depth+.42,3,3,.88,ink);
      f(u,y-1.37,depth+.52,3.14,.13,1.08,0x494b51);
      for(const s of [-1,1])f(u+s*1.51,y,depth+.48,.05,h,.62,0x788589);
    }
    f(u,y,t+.05,w+.16,h+.15,.14,ink);
    f(u,y,t+.13,w,h,.055,[0x899da1,0x687379,0x788589][i%3],'room');
    f(u,y,t+.17,.075,h,.05,ink);
    if(bay)f(u,y-.43,t+.17,w,.07,.07,ink);
    const drop=[0,.13,.48,.96,0,.26,.68][i%7]*h;
    if(drop)f(u,y+(h-drop)/2,t+.2,w,drop,.055,0x43464a);
    f(u,y-h/2-.06,t+.13,w+.15,.07,.31,0x636468);
  }
  function mass(x,z,w,d,color,height=19.5){
    box(x,height/2,z,w,height,d,color);
    box(x,height+.05,z,w+.14,.12,d+.14,steel);
    box(x,height+1.23,z,w*.73,2.38,d*.68,color);
    box(x,height+2.49,z,w*.74,.15,d*.7,coal);
    for(const s of [-1,1])box(x+s*w*.25,height+2.96,z,1.25,1.15,1.25,coal);
  }
  stripedWing({box,root,ink,coal,steel,chalk,opening});
  finish(root);
  // Cream wings with projecting bays.
  for(const [x,side] of [[-59,1],[-103,-1]]){
    mass(x,124.5,16,45,cream);
    const f=elevation(x+8*side,124.5,-side*Math.PI/2);
    if(side<0)altoFront(f,opening,cream,coal,ink);
    else {
      f(0,2.05,.08,44.9,4.1,.18,coal);
      for(let i=0;i<5;i++){
        const y=5.8+i*2.99;
        for(let j=0;j<14;j++){
          const u=(j-6.5)*3.08;
          opening(f,u,y,3*i+5*j,[1,5,8,12].includes(j));
        }
      }
    }
    for(const s of [-1,1]){
      const end=elevation(x,124.5+22.5*s,s>0?Math.PI:0);
      end(1,9.78,.07,7,19.5,.18,coal);
      for(let i=0;i<5;i++){
        const y=5.8+2.99*i;
        for(const u of [-5,-1,2,5])opening(end,u,y,i+u+7,false,.18);
        end(0,y-1.26,.95,6,.22,1.94,coal);
        end(0,y-.68,1.88,6,1,.08,ink);
        for(const u of [-2.94,2.94])end(u,y,1.8,.16,3,.16,steel);
      }
    }
  }
  // 15–27. Mirrored corners at Imperio Argentina and the ochre pair beyond.
  for(const side of [-1,1]){
    const x=side<0?-81:-2;
    for(const ochre of [false,true]){
      const z=ochre?224.5:181;
      const color=ochre?clay:chalk;
      mass(x,z,59,ochre?23:26,color,ochre?22.5:19.5);
      if(!ochre && side>0){
        escobarEnd(elevation(27.5,z,-Math.PI/2),opening,ink,coal,chalk);
        wall(28.39,168,28.39,194);
      }
      const end=elevation(x-side*29.5,z,side*Math.PI/2);
      const front=elevation(x,z+(ochre?-11.5:13),ochre?0:Math.PI);
      const back=elevation(x,z+(ochre?11.5:-13),ochre?Math.PI:0);
      for(let i=0;i<(ochre?6:5);i++){
        const y=5.75+i*3;
        for(const face of [front,back]){
          const whiteFront=!ochre && face===front;
          face(0,y,.045,54,1.45,.1,whiteFront?0x88898b:coal);
          for(let j=0;j<17;j++){
            const bay=whiteFront?[1,7,8,14].includes(j) && i>0:!ochre && j%5===2;
            opening(face,(j-8)*3.18,y,i*3+j,bay,.1);
          }
        }
        if(ochre)end(0,y,.035,20,1.45,.08,coal);
        for(const u of [-9,-5,-1.45,1.45,5,9])opening(end,u,y,Math.round(i+u+10),!ochre && Math.abs(u)===5,.11);
        if(!ochre)for(let k=0;k<8;k++)end(0,y-1+k*.16,.4,5,.048,.12,ink);
      }
      imperioBase(front,ochre,side*6,ink,coal,chalk,clay);
      const boundary=ochre?212.6:195.04;
      wall(x-29.5,boundary,x+29.5,boundary);
      // The former blank return at the far end of the ochre wing.
      if(ochre){
        const outer=elevation(x+side*29.5,z,-side*Math.PI/2);
        for(let i=0;i<5;i++){
          outer(0,5.75+i*3,.04,19,1.45,.1,coal);
          for(let j=-2;j<=2;j++)opening(outer,j*3.65,5.75+i*3,j+3+i,false,.12);
        }
      }
    }
  }
  // Gates, privacy screens and low walls. Keep the route clear end to end.
  const braceMaterial=new T.MeshStandardMaterial({color:ink});
  const braceGeometry=new T.BoxGeometry(.07,.08,Math.hypot(3.8,1.73));
  for(const s of [-1,1]){
    const x=-41.5+s*5.35;
    const start=s>0?76.28:57;
    wall(x,start,x,194);
    wall(x,194,x+s*6,194);
    const f=elevation(x,0,s*Math.PI/2);
    const fence=(a,b)=>{
      const n=Math.ceil((b-a)/2.3);
      const w=(b-a)/n;
      const stone=s<0 && a>150?coal:cream;
      f(-s*(a+b)/2,.63,0,b-a,1.25,.25,stone);
      f(-s*(a+b)/2,.16,.03,b-a,.16,.29,ink);
      for(let j=0;j<n;j++){
        const u=-s*(a+(j+.5)*w);
        const open=s>0 && a>115 && a<130 && j<6;
        if(!open)f(u,1.85,0,w-.06,1.24,.1,ink);
        if(!open)f(u,1.85,.06,w-.17,1.1,.04,0x414044);
        else {
          for(const y of [1.29,2.4])f(u,y,0,w,.06,.085,ink);
          for(let k=1;k<17;k++)f(u-w/2+k*w/17,1.85,0,.017,1.1,.02,ink);
          for(let k=1;k<6;k++)f(u,1.29+k*.185,0,w,.015,.022,ink);
        }
        f(u+w/2,1.85,0,.065,1.32,.16,ink);
      }
    };
    let from=start;
    for(const [z,w] of [[92,7.6],[s>0?116:124,1.9],[156,7.6]]){
      fence(from,z-w/2);from=z+w/2;
      const u=-s*z;
      if(w<2){
        f(u,1.32,0,w,2.35,.105,ink);
        f(u,1.38,.08,.046,2.16,.06,steel);
        f(u+1.23,1.3,0,.57,2.58,.34,cream);
        f(u+1.23,1.4,.18,.38,.65,.065,steel);
        for(let i=0;i<6;i++)f(u+1.23,1.15+.09*i,.22,.29,.035,.02,coal);
      }
      f(u,.38,0,w,.54,.12,ink);
      for(const y of [.65,2.38])f(u,y,0,w,.09,.13,ink);
      for(let j=0;j<=w/.13;j++)f(u-w/2+j*.13,1.5,0,.029,1.8,.046,ink);
      for(const dir of [-1,1]){
        const v=z+dir*(w/2+.24);
        f(-s*v,1.3,0,.45,2.6,.41,coal);
        if(w<2 || dir===1){
          box(x-s*.56,.6,v,.097,1,.097,yellow);
          box(x-s*.56,.95,v,.1,.07,.1,chalk);
          wall(x-s*.6,v,x-s*.52,v);
        }
      }
      if(w>2){
        if(s>0 && z===156){
          for(const d of [1.1,3.7,6.3]){
            f(u,3.48,-d,8.2,.14,.13,ink);
            for(const v of [-4,4])f(u+v,1.78,-d,.13,3.44,.13,ink);
          }
          for(let j=0;j<=5;j++)f(u-4+j*1.6,3.56,-3.7,.1,.1,5.4,ink);
        }
        f(u,1.5,0,.1,1.82,.14,ink);
        for(const d of [1,3,5])f(u,2.5,-d,w,.11,.14,coal);
        for(const direction of [-1,1]){
          const brace=new T.Mesh(braceGeometry,braceMaterial);
          brace.rotation.x=-direction*Math.atan2(1.73,3.8);
          brace.position.set(x-s*.06,1.51,z+direction*1.9);
          root.add(brace);
          const mirror=new T.Mesh(new T.SphereGeometry(.31,16,10),new T.MeshStandardMaterial({color:0x849eae,metalness:.35,roughness:.27}));
          mirror.scale.x=.22;
          const rim=new T.Mesh(new T.TorusGeometry(.31,.035,6,24),new T.MeshStandardMaterial({color:0xc4392d}));
          rim.rotation.y=Math.PI/2;
          rim.position.set(x-s*.19,2.54,z+direction*3.8);
          root.add(rim);
          mirror.position.set(x-s*.19,2.54,z+direction*3.8);
          root.add(mirror);
          box(x,2.41,z+direction*3.8,.14,.67,.12,ink);
        }
        for(const v of [-3.6,3.6])f(u+v,1.36,-4,.19,2.65,.21,ink);
        f(u,1,-7,w,2,.19,0x171b22);
      }
    }
    fence(from,194);
    for(const z of [62,81,106,122,149,180]){
      const pole=x-s*.43;
      box(pole,2.1,z,.092,4.07,.092,steel);
      box(pole-s*.33,4.09,z,.74,.075,.075,steel);
      const lamp=new T.Mesh(new T.SphereGeometry(.35,12,8),new T.MeshStandardMaterial({color:steel}));
      lamp.scale.set(1,.38,.84);lamp.position.set(pole-s*.7,4.08,z);root.add(lamp);
      wall(pole-.06,z,pole+.06,z);
      if(z===62||z===149){
        const face=new T.Mesh(new T.CircleGeometry(.33,32),paint(256,256,(ctx,rect)=>{
          rect('#bc3128',0,0,256,256);
          ctx.fillStyle='#fffdf2';ctx.beginPath();ctx.arc(128,128,100,0,7);ctx.fill();
          ctx.fillStyle='#252930';ctx.font='bold 114px Arial';ctx.fillText('20',63,169);
        }));
        face.position.set(pole,2.61,z+s*.08);face.rotation.y=s<0?Math.PI:0;root.add(face);
      }
    }
  }
  box(-47,1.56,81,1.1,3,6.6,cream);
  sign(-46.43,2.1,81,5.6,.68,Math.PI/2,'AVENIDA MIGUEL DELIBES 30 a 44','#eadab7','#65594c');
  for(let i=0;i<80;i++)box(-47+i*.138,1.33,212.6,.06,2.55,.09,ink);
  for(const y of [.25,2.55])box(-41.5,y,212.6,11.1,.12,.12,ink);
  for(const x of [-49.25,-33.75]){
    box(x,.52,212.6,4.52,1.04,.36,clay);
    for(let i=-11;i<=11;i++)box(x+i*.19,1.91,212.6,.083,1.82,.14,ink);
    box(x,2.8,212.6,4.52,.1,.16,ink);
  }
  for(const x of [-47,-44,-41,-38,-36])box(x,1.42,212.6,.14,2.84,.18,ink);
  const noEntry=new T.Mesh(new T.CircleGeometry(.33,32),paint(128,128,(ctx,rect)=>{
    rect('#b1241f',0,0,128,128);
    rect('#fff',15,51,98,26);
  }));
  noEntry.rotation.y=Math.PI;
  noEntry.position.set(-40,2.08,212.45);
  root.add(noEntry);
  wall(-51.5,212.6,-31.5,212.6);

  // 28–34. Esparragal promenade, projecting service cupboards and bus stop.
  surface(-113,134,4,112,ground,pavement('path'));
  wall(-111.2,80,-111.2,169);
  box(-111.2,.72,124.5,.28,1.42,89,cream);
  for(let i=0;i<39;i++)box(-111.2,1.95,81.1+2.28*i,.1,1.12,2.22,coal);
  for(let i=0;i<6;i++)box(-111.4,1.05,85+i*.92,.28,1.74,.87,ink);
  const cypress=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshStandardMaterial({flatShading:true}),144);
  for(let i=0;i<144;i++){
    const t=(i%72)/72, a=i*2.4, r=.14+.31*Math.sin(t*3.14);
    const x=i<72?-116:-118.4;
    cypress.setMatrixAt(i,new T.Matrix4().makeScale(r*.78,.64+r,r*.76)
      .setPosition(x+r*Math.sin(a),.8+t*(i<72?4.7:5.5),55.7+r*Math.cos(a)));
    cypress.setColorAt(i,new T.Color([0x263e2b,0x29432f,0x355333,0x213a2e,0x304b31][i%5]));
  }
  cypress.castShadow=cypress.receiveShadow=true;
  root.add(cypress);
  box(-110.96,2.17,58,.38,4.16,6.6,0x292a30);
  box(-111.18,1.66,56,.1,2.52,2.1,0x687379);
  sign(-111.27,3.54,56.2,3.1,.63,-Math.PI/2,'FORNO GAMBERRO','#fff6eb','#9a372e');
  sign(-111.27,4.52,56,2,.49,-Math.PI/2,'ALTO DEL ESPARRAGAL','#294678','white');
  const stop=-114.6;
  for(const dx of [-1.88,1.88])box(stop+dx,1.42,49.94,.09,2.74,.09,steel);
  box(stop,2.84,49.39,4.23,.16,1.71,coal);
  box(stop,kerbHeight+.01,48.84,6,.02,.28,0xd3a34a);
  sign(stop,2.71,48.51,4,.27,Math.PI,'159    E3    N6                 Miguel Delibes','#245588','#ffffff');
  box(stop,.65,49.54,2.5,.12,.52,0x3479a1);
  box(stop+1.86,1.45,49.35,.13,2.57,1.22,coal);
  const screen=new T.Mesh(new T.BoxGeometry(3.76,2.38,.05),new T.MeshStandardMaterial({color:0xb5deef,transparent:true,opacity:.32,depthWrite:false}));
  screen.position.set(stop,1.55,49.94);root.add(screen);
  for(const y of [1,1.75])box(stop,y,49.94,3.78,.044,.08,0x2869a4);
  wall(stop-1.9,49.94,stop+1.9,49.94);
  wall(stop+1.86,49.94,stop+1.86,48.72);
  wall(stop-1.25,49.54,stop+1.25,49.54);
  finish(root);

  // 35. Temporary structure inside parcel 2532705. Keep it on the overview.
  const corners=[[57,-2],[125,-2],[125,-38],[57,-38]];
  const shape=new T.Shape();
  corners.forEach(([x,z],i)=>{
    wall(x,z,...corners[(i+1)%4]);
    const p=root.localToWorld(new T.Vector3(x,0,z));
    if(i)shape.lineTo(p.x,-p.z);else shape.moveTo(p.x,-p.z);
  });
  heights.add(shape,22,0);
  box(91,.1,-20,68,.2,36,0xa69882);
  box(91,1.15,-2,68,2,.14,0x737e85);
  box(57,1.15,-20,.14,2,36,0x737e85);
  box(125,1.15,-20,.14,2,36,0x737e85);
  for(const x of [27,33,52,58,64]){
    box(x,.34,34,4.15,.42,.76,0xa6a198);
    box(x,.71,34,4.15,.39,.45,0xbfb8aa);
    box(x,.75,34.24,1.15,.1,.036,yellow);
    wall(x-2.1,34,x+2.1,34);
  }
  for(let j=0;j<=34;j++)box(57+j*2,1.24,-2,.09,2.41,.2,steel);
  for(let i=0;i<7;i++){
    const y=4+i*3;
    box(91,y,-20,62,.32,26,0xcdc6ba);
    for(let j=0;j<=12;j++){
      const x=61+j*5;
      box(x,y-1.54,-7.3,.48,3,.48,0xbcb7af);
      if(j<12 && i>0){
        box(x+2.45,y-1.52,-10,4.95,2.8,.46,0xb56246);
        box(x+2.45,y-1.48,-9.7,3.7,2.46,.17,0x433d39);
      }
    }
    for(const x of [65,78,94,109,117]){
      const w=x===117?6:9;
      box(x,y,-6.2,w,.28,4.9,chalk);
      box(x,y+.51,-3.86,w,1.07,.24,chalk);
      for(const d of [-1,1])box(x+d*(w/2-.1),y+.51,-5.1,.21,1.07,2.5,chalk);
    }
    for(const z of [-11,-19,-27]){
      box(61,y-1.55,z,1.5,2.86,7.8,coal);
      for(const dz of [-3.6,3.6])box(59.3,y-1.5,z+dz,2.4,3,.36,steel);
      box(60,y,z,4.6,.28,6.7,chalk);
      box(57.8,y+.5,z,.19,1,6.7,chalk);
    }
  }
  box(90,23.2,-19,52,2.5,17,0xb7694b);
  for(const x of [63,64.5])for(const z of [-15,-16.5])box(x,17,z,.18,34,.18,0x345365);
  for(let j=0;j<21;j++)box(63.75,1+j*1.55,-15,1.6,.13,1.6,0x375369);
  for(const y of [33.3,34.4])box(81,y,-16,57,.16,.83,0x435f70);
  for(let j=0;j<43;j++)box(53+j*1.31,33.85,-16,.11,1.2,.11,steel);
  box(54,33,-16,3,1.5,1.7,steel);
  box(65,32.4,-15.6,2,2,2,0x42657a);
  box(101,30,-16,.056,6.6,.056,ink);
  box(101,26.6,-16,.49,.5,.5,yellow);
  finish(site);
  retaining.finish();
  return root;
}
