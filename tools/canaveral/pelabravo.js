// Jardín de Pelabravo. Ejes locales de imperio.js. Los bloques 1 y 3
// comparten carpinterías, pero cambian las cotas y la distribución.
import { joinery } from './m31.js';

// Bloque 3. Las partes de Catastro y las fotos se recogen en DELIBES46.md.
export function pelabravo46(box){
  const {white,frame,dark,glass,black,metal,side,windowAt,bay}=joinery(box);
  // Los dos pares de miradores no tienen el mismo intereje. Solo el del
  // pasaje tiene carpintería terminada en las fotos 002, 003 y 007.
  for(const s of [-1,1]){
    const west=s<0;
    const wall=side(s,west?-31.77:27.44);
    const projecting=side(s,west?-32.52:28.18);
    const bays=west?[64.78,72.38]:[64.99,72.19];
    const center=(bays[0]+bays[1])/2;
    const sill=4.88;
    wall(center,10.94,.014,13.61,12.95,.075,white);
    for(const axis of bays)bay(projecting,axis,sill,4,west&&axis===bays[0]?1:-1);
    for(const v of [center-1.11,center+1.11]){
      for(let i=0;i<4;i++){
        const y=sill+3.03*(i+.5);
        wall(v,y,.08,1.91,2.1,.105,black);
        wall(v,y,.15,1.76,1.94,.05,glass,'window');
        wall(v+.18,y,.19,.075,1.95,.055,frame);
        for(let j=0;j<5;j++)wall(v,y+.41+j*.126,.234,1.78,.057,.085,frame);
        for(let j=-4;j<=4;j++)wall(v+j*.192,y-.49,.25,.033,.92,.05,frame);
        wall(v,y-.03,.255,1.8,.064,.08,black);
      }
    }
    // Los extremos altos cierran el testero y la terraza se retira al centro.
    for(const [v,rows] of [[59.97,6],[76.92,west?6:5]]){
      const high=rows===6?23.26:20.3;
      wall(v,(4.5+high)/2,.032,1.59,high-4.5,.075,dark);
      for(let i=0;i<rows;i++){
        const y=5.96+i*3.03;
        windowAt(wall,v,y,1.35,[.38,.73,.23,1.26,1.26,.9][i]);
        if(west&&i===2)wall(v,y+.83,.38,1.71,.075,.73,frame);
      }
    }
    // La coronación acristalada se ve en 002. Escobar conserva solo la
    // losa de la obra, sin atribuir el mismo cerramiento al otro extremo.
    if(west){
      wall(center,17.92,.025,11.02,.92,.07,0x899496);
      wall(center,18.42,.037,11.12,.068,.084,frame);
      for(let i=-3;i<=3;i++)wall(center+i*1.82,17.93,.043,.05,1,.09,frame);
    }
    wall(center,2.07,.085,13.52,4.78,.24,0x3c3b3d);
    for(const axis of bays)projecting(axis,2.04,.037,2.86,4.85,.13,0x32343a);
  }

  // Hacia la piscina. En 004 el antepecho y las divisiones de terraza
  // quedan por debajo de los cuatro miradores de cuatro alturas.
  const back=v=>(u,y,t,w,h,d,c,role)=>box(u,y,v+t,w,h,d,c,role,Math.PI);
  const rear=back(80.49),corner=back(81.54),projecting=back(81.24);
  const bays=[-20.72,-5.17,.84,16.36];
  for(const u of bays){
    bay(projecting,u,7.99,4);
    projecting(u,6.18,.03,2.93,3.55,.12,white);
    projecting(u,6.18,.11,2.37,2.43,.09,black);
    projecting(u,6.18,.185,2.19,2.24,.07,glass,'room');
    projecting(u,6.18,.25,.07,2.32,.08,frame);
  }
  for(const [u,drop] of [[-27.1,[.19,.28,.05,.23,.7]],[22.75,[.47,.62,.34,.18,.94]]]){
    corner(u,12.12,.025,6.74,15.88,.085,white);
    for(let i=0;i<5;i++){
      const y=5.96+i*3.03;
      for(const sign of [-1,1])windowAt(corner,u+1.53*sign,y,1.43,sign<0?drop[i]:drop[4-i]);
      if(u<0&&i===3)for(const sign of [-1,1])
        corner(u+sign*1.53,y+.8,.37,1.84,.104,.75,frame);
    }
    corner(u,20.23,.04,6.8,.12,.17,metal);
  }
  // Cuatro huecos por banda. El inferior queda tras la terraza, con la
  // carpintería dividida por montantes, y no detrás de una segunda textura.
  for(const [i,u] of [-12.94,8.6].entries()){
    rear(u,12.35,.007,12.72,15.98,.058,white);
    for(let j=0;j<5;j++){
      const y=5.96+j*3.03;
      rear(u,y,.055,12.69,1.41,.054,dark);
      for(let k=0;k<4;k++){
        const axis=u+(k-1.5)*3.49;
        windowAt(back(80.57),axis,y,1.43,[.19,.68,1.26,.05,.35][(j+3*k+i)%5]);
      }
    }
    rear(u,21.1,-.38,6.93,2.65,.91,white);
    rear(u,21.04,.132,5.02,1.32,.13,dark);
    for(const s of [-1,1])windowAt(back(80.69),u+s*1.65,21.04,1.42,.72);
    rear(u,21.92,.35,5.45,.14,.82,metal);
  }
  rear(-2.17,12.24,.044,3.18,16.07,.15,white);
  // Zócalo entrevisto tras el portón. El perímetro de colisión se conserva.
  rear(-2.17,4.4,.74,43.04,.31,1.52,white);
  rear(-2.17,3.79,1.32,43.04,.93,.35,white);
  rear(-2.17,5.47,1.46,43.04,.056,.055,frame);
  for(let i=0;i<=12;i++)rear(-23.69+i*3.586,5.03,1.46,.052,.96,.063,frame);
  for(const u of [-15.5,-2.17,11.16]){
    rear(u,5.5,.75,.095,1.87,1.43,0xacb9bc);
    rear(u,6.48,.75,.11,.08,1.48,frame);
  }
  for(let i=0;i<7;i++){
    const u=-20.71+i*6.18;
    projecting(u,1.9,.05,.42,4.7,.74,white);
    if(i<6)projecting(u+3.09,1.77,.028,5.67,4.3,.09,0x272b30);
  }
}

// Bloque 1. Partes de 2331204VK5723A, fotos y cotejo en PELABRAVO.md.
export function pelabravoImperio(box){
  const {screens,white,frame,dark,glass,black,metal,side,windowAt,bay}=joinery(box);
  const mid=-2.185, step=3.03, first=5.81, foot=4.29;
  const level=i=>first+i*step;
  const horizontal=(s,v)=>(u,y,t,w,h,d,c,role)=>box(u,y,v+s*t,w,h,d,c,role,s>0?Math.PI:0);
  // El paso bajo el edificio queda libre visualmente tras el cierre.
  box(mid,10.43,181.31,59.21,12.36,23.74,white);
  box(mid,18.12,181.31,53.21,3.04,23.74,white);
  box(mid,19.7,181.31,53.27,.14,23.8,metal);
  for(const x of [-27.21,22.83])box(x,2.1,181.31,6.69,4.35,23.8,white);
  for(const x of [-21.2,-16.3,-4.75,.39,12.41,16.81])
    box(x,2.1,181.31,.53,4.34,23.8,0x423e40);
  // Cinco alturas frente al patio y cuatro sobre la terraza de la calle.
  for(const s of [-1,1]){
    const street=s>0, plane=street?193.18:169.44;
    const face=horizontal(s,plane),projecting=horizontal(s,plane+s*.75);
    const outer=horizontal(s,plane+s*(street?1.05:1.11));
    const bays=street?[-20.74,-5.19,.81,16.34]:[-21.18,-4.74,.37,16.84];
    for(const u of bays){
      bay(projecting,u,foot+(street?step:0),street?4:5,street&&u===.81?3:-1);
      if(street){
        face(u,5.63,.045,2.32,2.48,.11,black);
        face(u,5.63,.12,2.16,2.36,.055,glass,'room');
        face(u,5.63,.17,.061,2.37,.063,frame);
        face(u,6.58,.18,2.2,.46,.046,0x43464a);
      }
    }
    for(const [index,u] of [-27.12,22.74].entries()){
      const n=5,top=foot+n*step+.28;
      outer(u,top/2,-.54,6.74,top,1.08,white);
      for(let i=0;i<n;i++)for(const offset of [-1.52,1.52]){
        windowAt(outer,u+offset,level(i),1.44,[.14,.47,1.26,.75,.19,.04][(i+index+(offset>0?3:0))%6]);
      }
      outer(u,top,-.45,6.81,.1,1.15,metal);
      if(street)for(const x of [-1.52,1.52]){
        outer(u+x,1.77,.05,1.55,1.57,.1,black);
        outer(u+x,1.77,.116,1.4,1.45,.052,0x43464a);
      }
    }
    // El paño 013/014 lleva cuatro ejes de 1,45 m. En el patio la primera
    // fila son huecos sueltos. La pérgola del paso oculta los dos interiores.
    for(const [j,u] of [-12.94,8.58].entries()){
      for(let i=0;i<5;i++){
        if(street||i)face(u,level(i),.015,10.72,1.4,.046,0x616268);
        for(let k=0;k<4;k++){
          if(!street&&!i&&j&&k<2)continue;
          const x=u+(k-1.5)*3.08;
          const drop=street&&!j?[
            [.64,.32,.5,.18],[.14,1.26,.93,.28],[.36,.46,1.26,1.26],
            [.87,1.26,1.26,1.26],[.32,.42,.96,.79]
          ][i][k]:[.23,.74,1.26,.19,.07,.61][(i+2*k+j)%6];
          windowAt(horizontal(s,plane+s*.04),x,level(i),1.44,drop);
        }
      }
      face(u,21.03,-1.47,6.86,3.01,2.96,white);
      face(u,level(5),.03,4.96,1.39,.068,0x65666b);
      for(const a of [-1,1])windowAt(horizontal(s,plane+s*.07),u+1.67*a,level(5),1.43,.97);
      face(u,21.87,.37,5.32,.14,.91,white);
    }
    for(const [x,w] of [[-18.47,4.12],[mid,14.4],[14,4.02]]){
      face(x,20.13,-.13,w,.78,.062,0x899496);
      face(x,20.55,-.13,w,.07,.085,frame);
    }
  }
  // 017, 021, 026 y la obra de Escobar. Cada paño intermedio tiene
  // su propia reja y lamas. No iluminar la franja entre dos viviendas.
  for(const s of [-1,1]){
    const west=s<0,plane=west?-31.79:27.42;
    const wall=side(s,plane),projecting=side(s,plane+s*.75);
    const bays=west?[177.48,185.08]:[177.69,184.89];
    const center=(bays[0]+bays[1])/2;
    for(const axis of bays)bay(projecting,axis,foot,4,west&&axis>center?1:-1);
    screens(wall,center,level);
    for(const v of [172.02,190.51]){
      const n=west?6:5,top=foot+n*step+.32;
      wall(v,top/2,-1.62,4.76,top,3.24,white);
      wall(v,top/2,.037,1.54,top-.9,.078,0x53545b);
      for(let i=0;i<n;i++)windowAt(wall,v,level(i),1.36,[.25,1.26,.68,.36,1.26,.09][i]);
      wall(v,top,-1.62,4.88,.09,3.38,metal);
    }
    wall(center,17.04,-.085,12.38,.95,.092,0x899496);
    wall(center,17.56,-.085,12.46,.065,.09,frame);
    for(let i=-3;i<=3;i++)wall(center+i*1.94,17.05,-.028,.051,1,.054,frame);
    wall(center,2.13,-1.21,13.58,4.32,.17,0x38383c);
    for(const v of [176,181.28,186.5])wall(v,2.13,-.31,.51,4.32,.64,white);
  }
  // Tres cuerpos oscuros y el núcleo más alto retirados tras los áticos.
  for(const [x,w] of [[-21.7,9.68],[-2.2,15.74],[17.14,9.58]]){
    box(x,22.64,181.31,w,5.92,17.77,dark);
    box(x,25.64,181.31,w+.16,.12,17.94,metal);
    for(const s of [-1,1]){
      const f=horizontal(s,181.31+s*8.885);
      for(const sign of [-1,1])for(const i of [5,6])windowAt(f,x+sign*w*.31,level(i),1.53,.39);
      if(w>12)for(const i of [5,6])windowAt(f,x,level(i),3.16,.24);
    }
  }
  box(-2.2,26.86,181.43,10.9,2.51,2.61,dark);
  box(-2.2,28.17,181.43,11.08,.12,2.77,metal);
  for(const u of [-24.8,-15.5,10.7,20.14])box(u,25.49,182.84,.79,3.68,1.09,dark);

  // 012 a 014. El hueco en el zócalo queda detrás del acceso cerrado.
  const street=horizontal(1,193.18);
  street(mid,4.14,.47,43.04,.97,2.24,white);
  street(mid,4.66,1.54,43.08,.085,.12,black);
  street(mid,5.51,1.54,43.08,.056,.055,frame);
  for(let i=0;i<=24;i++)street(-23.69+i*1.792,5.08,1.54,.04,.86,.064,frame);
  for(const u of [-9.36,-2.16,5.02]){
    street(u,5.55,.72,.084,1.9,1.46,0xacb9bc);
    street(u,6.52,.72,.094,.07,1.54,frame);
  }
  for(const u of [-21.2,-16.3,-6.84,.39,12.41,16.81])
    street(u,2.04,.19,.68,4.1,.78,0x423e40);
  // Reja modular. Las piezas bajas se adaptan al terreno en imperio.js.
  for(const [a,b] of [[-23.7,-9],[-2.5,19.36]]){
    const count=Math.ceil((b-a)/1.93),w=(b-a)/count;
    for(let i=0;i<count;i++){
      const u=a+w*(i+.5);
      street(u,.57,1.62,w,1.28,.27,white);
      street(u,1.84,1.61,w,.052,.079,metal);
      for(const y of [1.23,2.47])street(u,y,1.61,w,.074,.09,frame);
      for(let j=0;j<9;j++)street(u+(j-4)*w/9,1.84,1.61,.019,1.2,.03,frame);
      for(let j=1;j<=7;j++)street(u,1.21+j*.157,1.61,w,.014,.025,frame);
      street(u-w/2,1.84,1.61,.068,1.28,.104,frame);
    }
  }
  street(-7.32,1.27,1.61,1.69,2.59,.31,white);
  street(-8.58,.565,1.61,.84,1.28,.31,white);
  for(let i=0;i<20;i++){
    const width=.84-i*.041;
    street(-8.16-width/2,1.24+.067*i,1.61,width,.069,.31,white);
  }
  street(-4.51,1.62,.24,4.23,3.54,.28,0x393834);
  street(-5.96,1.11,.41,1.17,2.43,.096,black);
  street(-4.1,1.52,.43,1.83,.9,.085,0x536573);
  for(const y of [1.035,2.005])street(-4.1,y,.48,1.97,.086,.14,black);
  for(const x of [-5.06,-3.14])street(x,1.52,.48,.089,1,.14,black);
  for(const y of [1.34,1.55,1.76])street(-4.73,y,.494,.32,.16,.029,0xb5b7b3);
  street(-4.1,1.52,.5,.062,.92,.07,frame);
  street(-5.52,1.1,.5,.053,.52,.06,metal);
  street(-2.51,1.27,.91,.26,2.59,1.72,white);
  street(-6.48,1.27,.91,.26,2.59,1.72,white);
  street(-5.57,2.68,.98,6.68,.14,2.21,white);
  // Armario y ventilación de la foto 026 en el encuentro con el pasaje.
  street(-33.34,1.28,1.26,5.66,2.66,.35,white);
  street(-36.1,1.28,1.02,.37,2.66,.55,white);
  street(-33.77,1.49,1.45,3.27,1.47,.085,black);
  for(let i=-1;i<=1;i++)street(-33.77+i*1.08,1.49,1.52,1.051,1.42,.07,frame);
  street(-31.53,1.5,1.47,.98,1.44,.079,black);
  for(let j=0;j<13;j++)street(-31.53,.85+j*.11,1.53,.93,.037,.059,0x505054);
  const escobar=side(1,28.22);
  for(let i=-6;i<=6;i++){
    escobar(181.3+i*1.97,.59,0,1.97,1.32,.24,white);
    escobar(181.3+i*1.97,1.85,0,1.9,1.27,.1,frame);
  }
}
