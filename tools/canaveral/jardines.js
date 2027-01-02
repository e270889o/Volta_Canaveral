import { grade } from './terrain.js';

// Las dos alas de Imperio Argentina. Medidas, fechas y límites en JARDINES.md.
// Ejes del bloque oeste. El este conserva la modulación de las bandas pero
// cambia de cota, portería, cierres, chimeneas y terrazas.
export const jardinesAlto=box=>jardines(box,false);
export const jardinesEscobar=box=>jardines(box,true);

function jardines(box,east){
  const shift=east?78.77:0;
  // Desde el cruce se distinguen el ladrillo tostado y el peto oscuro del ático.
  const brick=east?0xb88d68:0xbe906a, clay=east?0xa47655:0xac774f;
  const edge=0x32353a, dark=0x1e2025, trim=0x383b42, pale=0xe6dfcd;
  const grey=0x697077, shade=0x43464a;
  const y0=east?6.24:6.37, step=3.08;
  const y=i=>y0+i*step, roof=n=>y(n-1)+1.85;
  const slab=4.12;
  const put=(x,h,z,w,height,d,c,role=false,turn=0)=>
    box(x+shift,h,z,w,height,d,c,role,turn);
  const north=z=>(x,h,t,w,b,d,c,role)=>put(x,h,z-t,w,b,d,c,role);
  const south=z=>(x,h,t,w,b,d,c,role)=>put(x,h,z+t,w,b,d,c,role,Math.PI);
  const side=(s,x)=>(v,h,t,w,b,d,c,role)=>put(x+s*t,h,v,w,b,d,c,role,-s*Math.PI/2);
  function volume(a,b,from,to,bottom,top,color=brick){
    put((a+b)/2,(bottom+top)/2,(from+to)/2,b-a,top-bottom,to-from,color);
  }
  // Carpintería continua con paños ciegos entre huecos. Cada eje de vivienda
  // tiene un solo cristal, también tras persianas y protecciones perforadas.
  function band(face,i,a,b,spans,seed,screen=-1){
    const h=y(i),mid=(a+b)/2;
    face(mid,h,.018,b-a,1.42,.046,trim);
    face(mid,h+.69,.095,b-a,.055,.17,dark);
    face(mid,h-.694,.097,b-a,.045,.195,edge);
    for(const [j,[u,w]] of spans.entries()){
      const k=seed+7*i+3*j+(east?3:0);
      face(u,h,.054,w+.1,1.355,.058,dark);
      face(u,h,.094,w,1.245,.033,[0x788589,0x657277,0x778389][k%3],'room');
      const count=w>2.66?3:2;
      for(let n=1;n<count;n++)face(u+w*(n/count-.5),h,.126,.055,1.25,.04,edge);
      const drop=[0,.82,.26,1.26,.59,.19,.95,0,.4,.11,.73,1.26,.51][k%13];
      if(drop)face(u,h+.625-drop/2,.154,w+.025,drop,.032,shade);
      if(j===screen)for(const dy of [-.32,.19]){
        face(u,h+dy,.187,w,.27,.034,0x414044);
        face(u,h+dy+.138,.201,w,.034,.048,edge);
      }
    }
  }
  function even(face,i,a,b,count,seed){
    const pitch=(b-a)/count;
    band(face,i,a,b,Array.from({length:count},(_,j)=>[a+pitch*(j+.5),pitch*.76]),seed);
  }
  // En las fotos 004 y 012 el extremo de cuatro plantas termina antes
  // de las dos últimas bandas. El central adelanta la línea de fachada.
  const forward=211.91, recessed=213.18;
  const left=north(recessed),center=north(forward),right=north(212.53);
  const first=-90.7,last=-70.12;
  volume(-110.6,first,recessed,223.31,slab,roof(4));
  volume(-105.22,first,recessed,223.31,roof(4),roof(6));
  volume(first,last,forward,223.31,slab,roof(6)+.36);
  volume(last,-51.39,212.53,223.31,slab,roof(5));
  volume(last,-56.87,212.53,223.31,roof(5),roof(6));
  if(east){
    // IMG_4457–4458. Remate de ladrillo, albardilla y chimenea en el cruce.
    const top=roof(5);
    put(-55.14,top+1.81,214.16,.83,3.62,.86,clay);
    put(-55.14,top+3.66,214.16,.94,.13,.98,edge);
    for(let i=0;i<3;i++)put(-55.14,top+3.13+i*.16,214.16,.89,.059,.92,edge);
    put(-51.45,top+.95,217.94,.27,.078,10.75,edge);
    right(-54.13,roof(5)+.46,-.12,5.48,.92,.24,brick);
    right(-54.13,roof(5)+.95,-.12,5.54,.065,.31,edge);
    right(-54.13,roof(5)+1.29,-.16,5.42,.61,.07,shade);
    for(const x of [-56.8,-54.13,-51.46])right(x,roof(5)+1.3,-.08,.06,.7,.08,edge);
  }
  // Fondo del patio, con el escalón en el extremo opuesto.
  const rearFloors=east?5:4;
  volume(-110.6,-91.9,225.57,236.52,slab,roof(rearFloors));
  volume(-105.22,-91.9,225.57,236.52,roof(rearFloors),roof(6));
  volume(-91.9,-70.12,225.57,236.52,slab,roof(6)+.3);
  volume(-70.12,-51.39,225.57,235.85,slab,roof(4));
  volume(-70.12,-56.9,225.57,235.85,roof(4),roof(6));
  volume(-109.45,-52.54,223.31,225.57,slab,roof(5)+.72);
  for(let i=0;i<6;i++){
    const end=i<4?-108.23:-103.96;
    const west=[[-106.96,2.1],[-104.15,2.02],[-100.82,2.83],[-97.21,2.09],[-94.58,1.82],[-92.21,1.87]];
    if(i<4)band(left,i,end,first-.08,west,5,1);
    else even(left,i,end,first-.08,5,5);
    band(center,i,first+.12,last-.1,[[-89.25,1.9],[-86.71,1.88],[-83.53,2.78],
      [-79.98,2.83],[-76.93,1.8],[-74.5,1.78],[-71.94,1.92]],2);
    const near=[[-68.82,1.84],[-66.16,1.92],[-63.03,2.91],[-59.71,2.04],[-56.92,1.95],[-54.53,1.87]];
    if(i<5)band(right,i,last+.09,-53.27,near,3,4);
    else even(right,i,last+.09,-58.06,5,3);
    const rear=south(236.52);
    even(rear,i,i<rearFloors?-109.43:-104.23,-92.35,i<rearFloors?6:4,12);
    even(rear,i,-91.57,-70.63,7,9);
    even(south(235.85),i,-69.7,i<4?-52.71:-58.04,i<4?6:4,6);
  }
  // Testeros en dos planos con una calle vertical de huecos entre ambos.
  for(const s of [-1,1]){
    const x=s<0?-110.6:-51.39;
    const end=side(s,x),slot=side(s,x-1.15*s);
    const upper=side(s,s<0?-105.22:-56.87);
    const frontRows=s<0?4:5,rearRows=s<0?rearFloors:4;
    if(east&&s>0){
      // Testero más claro que la banda larga de Imperio. Junta de ladrillo entre alas.
      for(const [v,rows] of [[217.92,frontRows],[230.45,rearRows]]){
        const top=roof(rows);
        end(v,(slab+top)/2,-.057,10.36,top-slab,.16,0xd4b394);
      }
      end(224.22,10.24,-.1,.84,20.61,.39,clay);
      end(224.22,20.55,-.09,.92,.11,.45,edge);
    }
    for(let i=0;i<frontRows;i++)even(end,i,s<0?213.93:213.36,223.02,4,8);
    for(let i=0;i<rearRows;i++)even(end,i,225.91,s<0?235.67:235.02,4,4);
    for(let i=0;i<5;i++)even(slot,i,223.57,225.3,1,6);
    if(!east&&s<0){
      // Alto 016 permite ver el testero sin el peral. Quinta parcial al
      // patio, toldo en la esquina sur y dos huecos retranqueados arriba.
      const base=roof(4);
      for(const [a,b] of [[213.18,223.31],[230.53,236.52]]){
        end((a+b)/2,base+.46,-.114,b-a,.92,.23,brick);
        end((a+b)/2,base+.94,-.11,b-a,.052,.28,grey);
      }
      volume(x,-105.22,225.57,230.53,base,y(4)+.99);
      // El perfil elevado se adelanta en el centro y deja ver la sexta
      // fila por encima de la quinta. El casetón sobresale sobre él.
      volume(-106.38,-105.21,216.39,231.38,base,roof(6)+.14);
      for(const z of [216.5,231.32]){
        put(-105.89,roof(6)+.5,z,.68,1.31,.53,brick);
        put(-105.89,roof(6)+1.19,z,.73,.11,.62,edge);
      }
      even(end,4,226.18,229.45,2,7);
      even(south(230.53),4,x+.65,x+4.75,2,2);
      even(upper,4,213.69,216.14,1,8);
      even(upper,4,231.56,234.89,2,5);
      for(const v of [218.68,228.37])even(side(s,-106.38),5,v-.99,v+.99,1,7);
      end(219.63,y(4)-.19,-4.18,.43,.42,.13,edge);
      for(const z of [230.71,236.26]){
        end(z,base+1.66,-.32,.088,1.48,.088,pale);
        end(z,base+2.42,-2.81,.1,.11,5.51,pale);
      }
      end(233.49,base+2.42,-.26,5.74,.14,.15,pale);
      end(233.49,base+2.34,-2.71,5.72,.05,5.18,0xc79962);
      for(const face of [left,south(236.52)]){
        face(x+2.69,base+.46,-.125,5.38,.92,.25,brick);
        face(x+2.69,base+.94,-.125,5.38,.052,.27,grey);
      }
      continue;
    }
    for(const [n,v] of [[frontRows,217.92],[rearRows,230.45]]){
      const base=roof(n);
      // El antepecho, el toldo y la pérgola no son ventanas.
      end(v,base+.48,-.114,9.78,.96,.23,brick);
      end(v,base+.991,-.11,9.83,.067,.31,edge);
      if(n===4){
        const a=s<0?v-.44:225.57,b=s<0?223.31:v+.44;
        volume(Math.min(x,x-s*5.37),Math.max(x,x-s*5.37),a,b,base,y(4)+1.53);
        even(end,4,s<0?v-.04:v-4.42,s<0?v+4.42:v+.04,2,7);
        even(upper,4,s<0?v-4.41:v+1.04,s<0?v-1.04:v+4.41,1,8);
        const turn=s<0?north(a):south(b);
        even(turn,4,x-s*2.7-1.84,x-s*2.7+1.84,2,2);
      }
      even(upper,5,v-1.47,v+1.47,1,7);
      const from=n===4&&s>0?v+.55:v-4.68;
      const to=n===4&&s<0?v-.55:v+4.66,mid=(from+to)/2;
      const h=base+2.42;
      const beam=edge;
      for(const z of [from,mid,to]){
        end(z,base+1.68,-.22,.095,1.48,.095,beam);
        end(z,h,-2.81,.11,.11,5.51,beam);
      }
      end(mid,h,-.22,to-from+.13,.113,.112,beam);
      if(n===4||east)end(mid,h-.072,-2.39,to-from,.047,4.41,0xb99772);
    }
    // El saliente de quinta planta vuelve por el frente corto de la terraza.
    const short=s<0?left:south(235.85);
    const sx=x-s*2.7;
    short(sx,roof(4)+.48,-.125,5.4,.96,.25,brick);
    short(sx,roof(4)+.99,-.125,5.4,.06,.265,edge);
  }
  // Bastidor visible sobre la sexta banda en 009 y 015.
  for(const [a,b,z] of [[-90.67,-70.16,212.25],[-69.97,-59.19,212.96]]){
    const base=roof(6)+(a< -90?.36:0);
    for(const t of [z,z+2.42])put((a+b)/2,base+1.12,t,b-a,.103,.117,edge);
    const n=Math.ceil((b-a)/2.58);
    for(let i=0;i<=n;i++){
      const u=a+i*(b-a)/n;
      put(u,base+.56,z,.086,1.12,.088,edge);
      put(u,base+1.12,z+1.2,.09,.11,2.49,edge);
    }
  }
  // Cajas de escalera y respiraderos a partir de las piezas de Catastro.
  for(const [u,w] of (east?[[-101.2,6.1],[-81.8,7.2],[-61.9,5.9]]:[[-98.9,5.21],[-83.6,5.22],[-62.9,5.55]])){
    const top=roof(6)+(east?2.53:3.61);
    volume(u-w/2,u+w/2,220.38,226.52,roof(5),top-1.13);
    volume(u-w/2,u+w/2,222.6,226.52,top-1.13,top);
    put(u,top+.066,224.56,w+.12,.132,4.06,edge);
    if(u< -95){
      volume(u-w/2-2.37,u-w/2,222.6,226.52,roof(5),top+.14);
      put(u-w/2-1.19,top+.18,224.56,2.46,.12,4.07,edge);
      if(!east){
        volume(-106.39,u-w/2-2.36,221.48,225.62,roof(6),top+.14);
        put(-105.09,top+.18,223.55,2.67,.12,4.22,edge);
      }
    }
    for(const z of [217.68,231.13]){
      put(u+1.12,roof(6)+.62,z,.61,1.63,.65,brick);
      put(u+1.12,roof(6)+1.49,z,.7,.13,.74,edge);
    }
  }
  // Bajo porticado. Pilares claros detrás de las lamas, sin emisión en
  // cristales de control, armarios ni huecos de instalaciones.
  volume(-109.45,-52.55,215.16,234.62,-.13,slab,0x292a2b);
  for(let j=0;j<=12;j++){
    const u=-109.81+j*4.78;
    for(const z of [213.73,235.19])put(u,2,z,.36,4.27,.36,pale);
  }
  for(const s of [-1,1]){
    const x=s<0?-110.6:-51.39;
    const end=side(s,x);
    for(const v of [216.95,231.52]){
      end(v,2,-.18,7.77,4.31,.37,clay);
      end(v,2.24,.037,5.25,1.43,.091,dark);
      for(let j=-15;j<=15;j++)end(v+j*.164,2.24,.103,.071,1.42,.156,edge);
    }
    end(224.22,1.97,-.18,.79,4.03,.37,clay);
    for(const z of [221.56,227.47])end(z,1.47,-.26,3.54,3.19,.12,dark);
    if(s<0)end(222.24,2.14,-.02,1.54,1.29,.07,0x414044);
  }
  // Cuatro paños de celosía en lugar de un muro liso de ladrillo.
  const gate=north(212.02);
  // Las lamas altas comparten cota de forjado. La base sigue la
  // pendiente de la acera, que cambia más de un metro a lo largo del frente.
  const c=Math.cos(.601),s=Math.sin(.601);
  const ground=(u,v)=>grade(-92.79+c*u-s*v,-53.374+s*u+c*v);
  const level=ground(east?-2:-81,224.5);
  function bars(from,to,door=false){
    const w=to-from,mid=(from+to)/2,foot=door?0:1.04;
    if(foot){
      const m=Math.ceil(w/1.94);
      for(let j=0;j<m;j++)gate(from+(j+.5)*w/m,.48,-.17,w/m,1.12,.33,clay);
    }
    const top=3.33;
    gate(mid,1.61,-.23,w,3.87,.06,0x191c20);
    const n=Math.ceil(w/.166);
    for(let i=0;i<n;i++){
      const u=from+(i+.5)*w/n;
      const start=foot+ground(u+shift,212.06)-level;
      gate(u,(top+start)/2,-.035,.069,top-start,.18,0x3c4047);
    }
    for(const level of [top,foot+.06])gate(mid,level,-.04,w,.07,.17,edge);
    if(door){
      for(const u of [from,to])gate(u,1.66,.018,.116,3.39,.14,dark);
      gate(to-.14,1.38,.114,.055,.41,.054,grey);
    }
  }
  const pier=(a,b)=>gate((a+b)/2,1.97,-.43,b-a,4.31,.82,clay);
  const vent=(u,w,h=1.38)=>gate(u,1.36,.018,w,h,.084,0x414044);
  pier(-110.6,-105.23);
  vent(-109.16,1.21);
  vent(-107.58,1.13);
  bars(-105.23,-85.91);
  if(east){
    bars(-85.91,-82.56);
    bars(-82.56,-81.44,true);
    bars(-81.44,-80.78);
    pier(-80.78,-79.09);
    vent(-79.94,1.17,.73);
    // i1-016 y 017. Celosía continua hasta el machón junto al paso.
    bars(-79.09,-56.99);
  }else{
    pier(-85.91,-82.99);
    gate(-84.22,1.56,.024,2.37,1.43,.098,edge);
    gate(-84.22,1.56,.08,2.25,1.3,.046,0x536573);
    gate(-84.22,.84,.114,2.48,.06,.22,grey);
    bars(-82.99,-81.25,true);
    gate(-81.14,1.67,.092,.32,3.42,.18,edge);
    gate(-81.14,1.41,.2,.17,.58,.049,grey);
    gate(-81.14,1.57,.23,.124,.126,.024,dark);
    bars(-80.97,-63.28);
    bars(-63.28,-62.12,true);
  }
  if(east){
    pier(-56.99,-51.39);
    // El remate ciego del zócalo queda bajo el vuelo de la primera banda.
    gate(-54.19,3.83,.07,5.58,.22,.29,edge);
    for(const u of [-56.24,-52.04])gate(u,3.54,.18,.27,.15,.21,pale);
  }
  else pier(-62.12,-51.39);
  if(!east)for(const [u,w] of [[-61.11,1.16],[-59.74,1.04],[-58.33,1.16],[-56.75,1.31],[-53.29,.88]])vent(u,w,1.77);
  // Dintel sobre el cerramiento, con un hueco horizontal de ventilación.
  gate(-81,4.38,-.58,59.22,.54,1.19,brick);
  gate(-81,4.091,-1.47,59.22,.048,2.77,0x292a2b);
  for(const x of [-110.22,-86.05,-61.36]){
    gate(x,4.29,.142,.077,.14,.32,grey);
    gate(x,4.22,.323,.124,.104,.175,pale);
    gate(x,4.21,.416,.072,.062,.02,dark);
  }
}
