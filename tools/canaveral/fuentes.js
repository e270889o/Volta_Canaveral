import { joinery } from './m31.js';

// Fuentes del Bosque, 2331203. Ejes locales de imperio.js y BOSQUE.md.
export function fuentes(box){
  const {white,frame,dark,glass,black,metal,side,windowAt,bay,screens}=joinery(box);
  const mid=-81.01, step=3.03, foot=4.31,level=i=>foot+step*(i+.5);
  const face=(s,v)=>(u,y,t,w,h,d,c,role)=>box(u,y,v+s*t,w,h,d,c,role,s>0?Math.PI:0);
  const brick=0x757478,blind=0x43464a;
  box(mid,10.43,181.27,59.16,12.36,23.3,white);
  box(mid,18.12,181.27,53.16,3.04,23.3,white);
  box(mid,19.7,181.27,53.26,.14,23.43,metal);
  // Tras los pilares del soportal se distinguen paños oscuros y accesos.
  box(mid,2.1,181.27,55.12,4.36,18.4,0x38373b);
  for(const u of [-108.1,-103,-98.6,-92.3,-86.4,-81.4,-76.3,-69.4,-64.7,-58,-53.6]){
    box(u,2.09,192.65,.61,4.38,.68,0x464447);
    box(u,2.09,169.91,.54,4.38,.61,brick);
  }
  for(const s of [-1,1]){
    const street=s>0, plane=street?192.92:169.62;
    const wall=face(s,plane),fly=face(s,plane+s*.75),corner=face(s,plane+s*1.11);
    for(const x of [-100.21,-83.45,-78.58,-61.81]){
      const terrace=street||x<mid;
      bay(fly,x,foot+(terrace?step:0),terrace?4:5);
      if(terrace){
        wall(x,5.64,.046,2.31,2.52,.1,black);
        wall(x,5.64,.119,2.18,2.36,.055,glass,'room');
        wall(x,5.64,.163,.072,2.37,.05,frame);
      }
    }
    for(const sign of [-1,1]){
      const edge=mid+sign*24.99;
      const east=sign>0;
      const full=east&&street;
      const low=full?-.32:4.24,high=19.74;
      corner(edge,(low+high)/2,-.567,6.6,high-low,1.14,white);
      corner(edge,high,-.55,6.68,.083,1.25,metal);
      corner(edge-sign*1.49,11.86,.025,1.58,14.05,.076,brick);
      if(full)for(const d of [-1,1]){
        corner(edge+d*1.49,1.78,.07,1.6,1.51,.1,black);
        for(let j=0;j<9;j++)corner(edge+d*1.49,1.18+j*.15,.15,1.55,.043,.067,frame);
      }
      const axis=mid+sign*5.96,center=mid+sign*11.87;
      wall(axis,11.87,.032,1.54,13.54,.088,brick);
      for(let i=0;i<5;i++){
        const y=level(i);
        const shade=k=>[.07,.32,.61,1.26,.22,.85,.98][(k+i*3+(east?1:0)+(street?0:3))%7];
        windowAt(corner,edge+sign*1.49,y,1.42,shade(1));
        windowAt(face(s,plane+s*1.18),edge-sign*1.49,y,1.4,shade(4));
        // La quinta fila une la terna con el hueco de la franja vertical.
        wall(center-(i===4?sign*1.45:0),y,.026,i===4?10.43:7.53,1.39,.06,brick);
        const band=face(s,plane+s*.089);
        windowAt(band,axis,y,1.39,shade(2));
        for(let j=-1;j<=1;j++)windowAt(band,center+j*3.03,y,1.46,shade(4+j));
      }
      wall(center,21.04,-1.48,6.91,2.96,3,white);
      for(const d of [-1,1])windowAt(wall,center+1.68*d,level(5),1.42,.84);
      for(const x of [center-3.39,center+3.39])wall(x,22.94,-1.17,.094,1.03,.094,black);
      wall(center,23.44,-1.17,6.87,.081,.093,black);
      wall(center,22.52,-1.42,7.01,.087,3.15,metal);
    }
  }
  // 2-015 y 016. Las dos columnas del paseo de Alto faltan en las partes
  // catastrales. La 015 propia mira al testero opuesto desde la rampa.
  for(const s of [-1,1]){
    const park=s<0,plane=park?-110.59:-51.43;
    const wall=side(s,plane),fly=side(s,plane+s*.75);
    const bays=park?[176.8,184.04]:[177.69,184.87];
    const center=(bays[0]+bays[1])/2;
    for(const axis of bays){
      bay(fly,axis,foot,4,park&&axis<center?1:-1);
      for(const i of [1,3])fly(axis,foot+step*i,-.24,3.04,.14,1.27,black);
    }
    screens(wall,center,level);
    for(const v of (park?[172.02,188.52]:[172.99,189.52])){
      wall(v,13.66,-1.62,3.54,18.88,3.24,white);
      wall(v,13.24,.037,1.49,17.81,.076,brick);
      wall(v,23.14,-1.56,3.66,.08,3.32,metal);
      for(let i=0;i<6;i++)windowAt(wall,v,level(i),1.37,[.55,1.26,.68,.94,.13,.25][i]);
      wall(v,2.1,-.28,.6,4.36,.63,brick);
    }
    wall(center,17.01,-.02,13.02,.92,.07,0x899496);
    for(let i=-3;i<=3;i++)wall(center+i*2,17.02,.013,.046,1,.063,frame);
    wall(center,17.52,-.02,13.16,.06,.073,frame);
    wall(center,2.09,-.26,.61,4.35,.67,brick);
    if(park){
      wall(center,21.01,-4.57,13.19,2.77,3.14,dark);
      for(const d of [-1,1]){
        const v=center+d*3.76;
        windowAt(side(s,plane+3),v,20.87,1.83,.07);
        for(const z of [-2,2]){
          wall(v+z,17.83,-.25,.092,2.54,.092,frame);
          wall(v+z,19.1,-1.68,.097,.083,2.96,frame);
        }
        wall(v,19.1,-.25,4.14,.083,.09,frame);
      }
    }
  }
  for(const [x,w] of [[-100.5,9.16],[-81.01,16.3],[-61.38,9.13]]){
    box(x,22.65,181.27,w,5.91,17.31,dark);
    box(x,25.64,181.27,w+.16,.12,17.46,metal);
    for(const s of [-1,1]){
      const f=face(s,181.27+s*8.655);
      for(const a of [-1,1])for(const i of [5,6])windowAt(f,x+a*w*.31,level(i),1.46,.38);
      if(w>12)for(const i of [5,6])windowAt(f,x,level(i),3.49,.18);
    }
    for(const a of [-1,1])box(x+a*2.85,26.24,183.2,.69,1.27,.91,dark);
  }
  box(-80.81,26.35,180.84,10.39,1.53,4.97,dark);
  box(-80.81,27.15,180.84,10.53,.1,5.1,metal);
  // Terraza completa a calle, media terraza hacia la piscina (lámina 6).
  const street=face(1,192.92),pool=face(-1,169.62);
  for(const [f,x,w,n] of [[street,mid,43.32,24],[pool,-91.84,21.66,12]]){
    f(x,4.23,.57,w,.76,2.12,brick);
    f(x,4.64,1.58,w,.07,.092,black);
    f(x,5.54,1.58,w,.056,.064,frame);
    for(let i=0;i<=n;i++)f(x+(i/n-.5)*w,5.09,1.58,.05,.92,.071,frame);
    for(let i=1;i<4;i+=2){
      f(x+(i-2)*w/4,5.56,.81,.083,1.91,1.49,0xacb9bc);
      f(x+(i-2)*w/4,6.53,.81,.092,.063,1.54,frame);
    }
  }
  street(mid,5.56,.81,.083,1.91,1.49,0xacb9bc);
  for(const x of [-70.11,-65.16,-59.94]){
    street(x,5.88,1.52,.066,2.5,.061,frame);
    street(x,7.14,.78,.062,.073,1.52,frame);
  }
  street(-65.02,7.14,1.52,10.27,.084,.09,frame);
  // 007 y 008. Cierre de ladrillo gris, entrada retranqueada y tres
  // armarios juntos a la derecha del cuarto de instalaciones.
  function fence(f,a,b,t,color){
    const n=Math.ceil((b-a)/1.82),w=(b-a)/n;
    for(let i=0;i<n;i++){
      const u=a+w*(i+.5);
      f(u,.49,t,w,1.14,.28,color);
      f(u,1.8,t,w-.059,1.49,.077,black);
      f(u,1.81,t+.05,w-.18,1.27,.043,0x414044);
      f(u-w/2,1.8,t,.057,1.58,.15,frame);
    }
  }
  fence(street,-106.06,-88.82,1.59,white);
  fence(street,-69.18,-59.32,1.59,brick);
  fence(street,-52.7,-46.86,1.43,brick);
  fence(side(-1,-111.15),168.73,194.48,0,brick);
  street(-84.83,1.31,1.59,7.98,2.77,.35,white);
  street(-84.83,.21,1.8,7.98,.2,.11,metal);
  street(-87.76,1.53,1.79,1.33,1.74,.061,frame);
  street(-87.76,1.53,1.83,.037,1.74,.039,black);
  street(-81.12,1.41,1.86,.19,.32,.11,black);
  // El terreno de la acera está a 0,62 m sobre la base del bloque.
  street(-78.93,3.52,1.08,5.79,.179,2.59,white);
  street(-78.91,1.46,.21,3.98,3.42,.51,0x3e393b);
  street(-79.82,1.32,.52,1.74,2.71,.19,black);
  street(-79.82,1.32,.64,.057,2.71,.051,frame);
  street(-79.67,1.32,.69,.052,.63,.079,metal);
  street(-78.1,1.48,.53,1.37,1.08,.16,black);
  street(-78.1,1.48,.65,1.18,.92,.11,0x536573);
  street(-75.08,2.03,1.14,3.86,4.16,1.05,brick);
  street(-74.74,1.42,1.73,2.23,2.41,.14,black);
  for(const s of [-1,1])street(-74.74+s*.553,1.42,1.816,1.07,2.31,.068,frame);
  for(const y of [.34,.46,.58,.7,2.23,2.35,2.47])street(-74.74,y,1.88,2.17,.064,.07,black);
  street(-71.16,1.16,1.58,4.08,2.53,.39,brick);
  for(const [x,y,w] of [[-71.16,1.23,1.05],[-107.43,1.11,.63]]){
    for(let i=-1;i<=1;i++){
      const u=x+i*w;
      street(u,y,1.803,w-.014,1.52,.092,frame);
      street(u,y+.61,1.865,.19,.096,.033,black);
      street(u,y-.19,1.865,w-.021,.036,.038,black);
    }
  }
  for(let i=-1;i<=1;i++)street(-108.63+i*1.71,1.26,1.59,1.71,2.67,.35,brick);
  street(-46.91,1.23,1.23,.29,2.62,.49,brick);
  street(-110.42,1.31,1.813,1.08,2.52,.095,frame);
  // Pérgola de la 027 dentro de la valla del pasaje.
  for(const x of [-50.6,-47.47]){
    for(const z of [178,185.64,191.3])box(x,1.87,z,.127,3.91,.127,frame);
    box(x,3.86,184.65,.165,.17,13.43,frame);
  }
  for(let i=0;i<=7;i++)box(-49.03,3.91,178+i*1.9,3.26,.092,.1,frame);
}
