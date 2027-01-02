import { gate } from './excavation.js';
import { escobar } from './escobar.js';
import { sandBlock, twoTone, sand } from './escobar-housing.js';
import { escobarCorner } from './escobar-corner.js';
import { fuentes } from './fuentes.js';
import { pelabravoImperio } from './pelabravo.js';
import { jardinesAlto, jardinesEscobar } from './jardines.js';
import { creamWing } from './cross-streets.js';
import { stripedWing } from './striped-wing.js';
import { grade, gradeBoxes } from './terrain.js';
import { passageLights } from './planting.js';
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
  const steel=0x939799, yellow=0xf6af28, edgeGrey=0x32353a;
  const parts=[];
  const retaining=gradeBoxes(path);
  function box(x,y,z,w,h,d,c,turn=0,role=false){
    if(!role && y+h/2<2.8 && Math.max(w,d)>2)
      return retaining.add(x,y,z,w,h,d,c,turn);
    parts.push({x,y,z,w,h,d,c,turn,role});
  }
  const firedBrick=new Set([sand,0xb88d68,0xbe906a,0xa47655,0xac774f]);
  function finish(parent){
    const batch=facadeBatch(parts.map(r=>r.c),i=>parts[i].role,
      c=>firedBrick.has(c)?-3:c===0x414044?-2:c===0x35373b||c===0x43464a||c===0x847e76||c===0xaaa79f?-1:0);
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
    // Las caras superiores transitables reciben la sombra del entorno.
    // Evitar que su propio mapa de profundidad raye la arena y el adoquín.
    material.shadowSide=T.BackSide;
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
  // Los registros y la ventilación son opacos, incluso en el lote nocturno.
  function louvres(f,u,y,w,h,t){
    f(u,y,t,w,h,.043,ink);
    const n=Math.round(h/.055);
    for(let i=1;i<n;i++)f(u-w*.01,y-h/2+h*i/n,t+.031,w-.062,.017,.041,0x44484b);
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
  stripedWing({box,root,ink,coal,steel,chalk,opening});
  finish(root);
  // Los dos frentes de 2331206 ya forman parte del piloto.
  for(const side of [-1,1])creamWing({side,box,elevation,opening,cream,coal,ink});
  // Dos promociones distintas a ambos lados del pasaje. Comparativas en
  // PELABRAVO.md y BOSQUE.md. Los antepechos de vidrio no emiten luz.
  const residential=(x,y,z,w,h,d,c,role,turn)=>box(x,y,z,w,h,d,c,turn,role);
  escobarCorner(residential);
  wall(56.73,170.5,56.73,179.5);
  wall(108.02,166.98,117.1,166.98);
  wall(82.4,218.2,119,218.2);
  finish(root);
  sandBlock(residential);
  twoTone(residential);
  escobar(residential);
  sign(27.665,2.7,126.1,1.64,.42,Math.PI/2,'JOSÉ ESCOBAR Y SALIENTE','#e2cdb2','#252423');
  wall(27.45,81.7,27.45,104.7);
  wall(57.4,81.9,57.4,104.4);
  wall(57.4,147.5,57.4,168.5);
  finish(root);
  pelabravoImperio(residential);
  fuentes(residential);
  const glazing=new T.MeshStandardMaterial({
    color:0x9cadb8,transparent:true,opacity:.37,roughness:.27,depthWrite:false
  });
  for(const [x,y,z,w] of [[-2.185,5.08,194.72,43],[-81.01,5.09,194.5,43.32],[-91.84,5.09,168.04,21.66]]){
    const guard=new T.Mesh(new T.BoxGeometry(w,.82,.03),glazing);
    guard.position.set(x,y,z);
    root.add(guard);
  }
  wall(28.39,154.4,28.39,194);
  wall(28.39,145,28.39,148.2);
  wall(28.39,148.2,17.61,148.2);
  wall(28.39,154.4,17.61,154.4);
  wall(17.61,148.2,17.61,154.4);
  wall(-36.15,195.04,28.39,195.04);
  wall(-111.15,168.73,-111.15,194.67);
  wall(-111.15,194.86,-46.86,194.86);
  sign(-84.05,2.1,194.71,5.83,.56,0,'IMPERIO ARGENTINA  3 · 5 · 7','#f4f3ef','#252930');
  sign(-108.55,4.95,194.1,1.14,.28,0,'IMPERIO ARGENTINA','#294678','white');

  // Los Jardines del Cañaveral y el ala de Escobar, fotos de JARDINES.md.
  jardinesAlto(residential);
  jardinesEscobar(residential);
  for(const [a,b] of [[-110.6,-51.39],[-31.83,27.38]]){
    wall(a,211.76,b,211.76);
    wall(a,211.76,a,236.52);
    wall(b,211.76,b,235.85);
  }
  sign(-109.82,5.08,213.09,1.19,.33,Math.PI,'IMPERIO ARGENTINA','#24346a','white');
  sign(26.52,3.54,211.923,1.19,.33,Math.PI,'IMPERIO ARGENTINA','#24346a','white');
  const lettering=paint(768,220,ctx=>{
    ctx.fillStyle='#212631';
    ctx.font='bold 49px Arial';
    ['RESIDENCIAL','LOS JARDINES DEL CAÑAVERAL','C/ ALTO DEL ESPARRAGAL','210–228'].forEach((line,i)=>{
      ctx.fillText(line,5,45+i*54,756);
    });
  });
  lettering.alphaTest=.42;
  const nameplate=new T.Mesh(new T.PlaneGeometry(2.48,.71),lettering);
  nameplate.rotation.y=Math.PI;
  nameplate.position.set(-84.27,3.37,211.94);
  root.add(nameplate);
  // Gates, privacy screens and low walls. Keep the route clear end to end.
  const braceMaterial=new T.MeshStandardMaterial({color:ink});
  const braceGeometry=new T.BoxGeometry(.07,.08,Math.hypot(3.8,1.73));
  for(const s of [-1,1]){
    const x=-41.5+s*5.35;
    const start=s>0?76.28:57;
    if(s>0){
      wall(x,start,x,gate.v-gate.width/2);
      wall(x,gate.v+gate.width/2,x,194);
    }else wall(x,start,x,194);
    wall(x,194,x+s*6,194);
    const f=elevation(x,0,s*Math.PI/2);
    const fence=(a,b,open=false)=>{
      const n=open?9:Math.ceil((b-a)/2.3);
      const w=(b-a)/n;
      const stone=s<0 && a>150?coal:cream;
      // Piezas cortas de ladrillo para seguir la rasante sin perder las juntas.
      const count=Math.ceil((b-a)/1.95), span=(b-a)/count;
      for(let i=0;i<count;i++)f(-s*(a+(i+.5)*span),.59,0,span,1.4,.25,stone);
      f(-s*(a+b)/2,1.29,0,b-a,.055,.31,0xb7b0a7);
      f(-s*(a+b)/2,.16,.03,b-a,.16,.29,ink);
      for(let j=0;j<n;j++){
        const u=-s*(a+(j+.5)*w);

        if(!open)f(u,1.85,0,w-.06,1.24,.1,ink);
        if(!open)f(u,1.85,.06,w-.17,1.1,.04,0x414044);
        else {
          // Nueve paños de malla sobre ladrillo y una pila en el extremo (011).
          f(u,1.405,0,w,.23,.26,stone);
          for(const y of [1.52,3.12])f(u,y,0,w,.06,.085,ink);
          for(let k=1;k<15;k++)f(u-w/2+k*w/15,2.32,0,.014,1.6,.02,ink);
          for(let k=1;k<8;k++)f(u,1.52+k*.2,0,w,.015,.022,ink);
        }
        f(u+w/2,open?2.32:1.85,0,.065,open?1.69:1.32,.16,ink);
      }
    };
    let from=start;
    for(const [z,w] of [[gate.v,gate.width],[s>0?118.35:124,1.9],[156,7.6]]){
      if(s>0 && z===156){
        fence(from,134,true);
        f(-134.14,1.58,0,.28,3.16,.33,cream);
        from=134.28;
      }
      fence(from,z-w/2);
      from=z+w/2;
      const u=-s*z;
      if(w<2){
        f(u,s>0?1.61:1.32,0,w,s>0?3.02:2.35,.105,ink);
        f(u,1.38,.08,.046,2.16,.06,steel);
        f(u+1.23,s>0?1.56:1.3,0,.57,s>0?3.12:2.58,.34,cream);
        f(u+1.23,1.4,.18,.38,.65,.065,steel);
        for(let i=0;i<6;i++)f(u+1.23,1.15+.09*i,.22,.29,.035,.02,coal);
      }
      // La puerta de la foto se repliega hacia la excavación. Se mantienen
      // los machones y el bolardo, sin barrotes ni colisión transversal.
      const dig=s>0&&z===gate.v;
      if(!dig){
        f(u,.38,0,w,.54,.12,ink);
        for(const y of [.65,2.38])f(u,y,0,w,.09,.13,ink);
        for(let j=0;j<=w/.13;j++)f(u-w/2+j*.13,1.5,0,.029,1.8,.046,ink);
      }
      for(const dir of [-1,1]){
        const v=z+dir*(w/2+.24);
        if(w>=2 || dir!==-s)f(-s*v,1.3,0,.45,2.6,.41,coal);
        if(w<2 || dir===1){
          box(x-s*.56,.6,v,.097,1,.097,yellow);
          box(x-s*.56,.95,v,.1,.07,.1,chalk);
          wall(x-s*.6,v,x-s*.52,v);
        }
      }
      if(dig)continue;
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
    if(s<0){
      // 009 y 012, dos huecos distintos a cada lado de la puerta.
      louvres(f,120.8,.8,1.98,.44,.155);
      louvres(f,134.25,.87,1.72,.46,.155);
    }
    for(const [pole,z,,direction] of passageLights){
      if(direction!==-s)continue;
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
  // 011. Chapa perforada con puerta peatonal y paño galvanizado. El
  // intervalo entre las hojas queda cerrado en el recorrido del piloto.
  const gateZ=212.29;
  const panel=paint(1536,384,(ctx,rect)=>{
    rect('#383c41',0,0,1536,384);
    rect('#2b3036',0,336,1536,48);
    for(let i=8;i<1536;i+=7)for(let j=12;j<332;j+=7)ctx.clearRect(i,j,4,4);
    for(let i=0;i<1536;i+=96)rect('#33383e',i,0,6,355);
    for(const x of [712,799]){
      ctx.fillStyle='#be2927';ctx.beginPath();ctx.arc(x,106,39,0,7);ctx.fill();
    }
    rect('#f1ece3',684,99,56,14);
    ctx.fillStyle='#f4f2eb';ctx.beginPath();ctx.arc(799,106,33.5,0,7);ctx.fill();
    ctx.fillStyle=ctx.strokeStyle='#191c20';
    ctx.beginPath();ctx.arc(800,86,5,0,7);ctx.fill();
    ctx.lineWidth=6;
    for(const p of [[788,101],[799,93],[810,105],[799,94],[796,109],[786,125],
      [796,109],[807,125]]){
      if(p[0]===788){ctx.beginPath();ctx.moveTo(...p);}
      else ctx.lineTo(...p);
    }
    ctx.stroke();
    ctx.strokeStyle='#be2927';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(820,81);ctx.lineTo(779,130);ctx.stroke();
    rect('#fff4de',1367,62,69,87);
    rect('#eab834',1370,114,63,31);
    ctx.fillStyle='#232b33';ctx.font='bold 20px Arial';ctx.fillText('VADO',1372,138,58);
    ctx.fillStyle='#284379';ctx.beginPath();ctx.arc(1401,88,21,0,7);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.moveTo(1388,73);ctx.lineTo(1414,103);ctx.stroke();
  });
  panel.alphaTest=.39;
  panel.side=T.DoubleSide;
  const doors=new T.Mesh(new T.PlaneGeometry(10.98,2.52),panel);
  doors.rotation.y=Math.PI;
  doors.position.set(-41.13,1.43,gateZ);
  root.add(doors);
  for(const x of [-46.62,-45.05,-44.04,-41.73,-38.1,-35.64]){
    box(x,1.39,gateZ,.13,2.77,.17,edgeGrey);
  }
  for(const y of [.27,2.67])box(-41.13,y,gateZ,11.06,.105,.17,edgeGrey);
  for(const [x,w,c] of [[-49.02,4.76,steel],[-33.74,3.8,ink]]){
    const n=Math.ceil(w/.164);
    for(let i=0;i<n;i++)box(x+(i+.5-n/2)*w/n,1.39,gateZ,.045,2.76,.054,c);
    for(const y of [.18,1.95,2.69])box(x,y,gateZ,w,.059,.069,c);
    if(c===steel){
      for(let j=0;j<20;j++)box(x,.26+j*.122,gateZ,w,.016,.018,steel);
      for(const u of [-48.78,-47.54])box(u,1.21,gateZ,.071,2.17,.085,steel);
    }else{
      box(x-.8,.57,gateZ,2.13,1.23,.29,0xb67e54);
      for(const u of [-35.61,-34.22])box(u,1.46,gateZ,.121,2.85,.126,ink);
    }
  }
  // Visualizar el adoquín del acceso a ambos lados del bordillo existente.
  surface(-41.54,210.09,15.77,4.17,kerbHeight+.01,pavement('passage'));
  surface(-41.54,206.93,15.77,2.05,.011,pavement('passage'));
  wall(-51.5,211.76,-46.62,gateZ);
  wall(-46.62,gateZ,-35.64,gateZ);
  wall(-35.64,gateZ,-31.6,211.76);

  // 28–34. Esparragal promenade, projecting service cupboards and bus stop.
  surface(-113,134,4,112,ground,pavement(6));
  surface(-128.25,124.5,26.5,89,ground,pavement('path'));
  wall(-111.2,80,-111.2,169);
  // 028. Hacia Imperio se suceden malla, caseta, registros y ocultación.
  const west=elevation(-111.2,0,Math.PI/2);
  // Un único nivel por pareja de hojas. settleObjects añade después la
  // rasante de cada centro, mientras el zócalo sigue la pendiente completa.
  function cabinet(center){
    const base=(u,t)=>{
      const p=root.localToWorld(new T.Vector3(-111.2-t,0,-u));
      return grade(p.x,p.z);
    };
    const y0=base(center,.2);
    return (u,y,t,...rest)=>west(u,y+y0-base(u,t),t,...rest);
  }
  for(let i=0;i<50;i++)west(-80-(i+.5)*1.78,.65,0,1.78,1.58,.28,cream);
  west(-124.5,.17,.025,89,.19,.3,0xbeb9b1);
  west(-124.5,1.46,0,89,.054,.33,0xc0beba);
  function screenRow(a,b,closed){
    const n=Math.ceil((b-a)/2.3),w=(b-a)/n;
    for(let i=0;i<n;i++){
      const u=-a-(i+.5)*w;
      west(u+w/2,2,0,.063,1.13,.1,ink);
      west(u,2.54,0,w,.054,.08,ink);
      if(closed)west(u,2,0,w-.08,1.01,.066,0x414044);
      else {
        for(let j=1;j<16;j++)west(u+w*(j/16-.5),2,0,.014,1,.014,ink);
        for(const y of [1.73,2,2.28])west(u,y,0,w,.014,.02,ink);
      }
    }
  }
  screenRow(80,92,false);
  screenRow(94.5,101,false);
  screenRow(101,169,true);
  const door=cabinet(-93.25);
  west(-93.25,1.37,-.55,2.5,2.74,1.55,cream);
  west(-93.25,2.76,-.55,2.58,.06,1.62,coal);
  door(-93.25,1.28,.235,2.1,1.97,.052,ink);
  for(const u of [-93.76,-92.74]){
    door(u,1.26,.27,.995,1.04,.04,0x353942);
    for(const y of [.53,2])louvres(door,u,y,.995,.42,.27);
    door(u+.37,1.15,.297,.036,.13,.04,steel);
  }
  for(let j=0;j<4;j++){
    const u=-95.31-1.54*j,pair=cabinet(u);
    pair(u,.82,.16,1.47,.96,.05,ink);
    for(const side of [-1,1]){
      pair(u+side*.36,.82,.2,.696,.89,.036,0x363a42);
      pair(u+side*.065,.82,.23,.034,.08,.019,steel);
    }
  }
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
