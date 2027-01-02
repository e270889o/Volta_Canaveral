// 2433404VK5723C. Metros de avenue.js. Ver docs/project/DELIBES25.md.
const first=7, step=2.95;
const terraces=[[-20.41,3.78],[-4.62,4.30],[-.02,4.24],[15.94,3.86]];
const ribbons=[[-12.66,9.68],[8.17,9.67]];
const singles=[[-24.16,1.16],[19.31,1.16]];
const openings=[...terraces,...ribbons,...singles].sort((a,b)=>a[0]-b[0]);
const pairs=[-3.96,-1.83,1.83,3.96];
export const frontage=-1.41, inset=1.08;

// Paños de ladrillo entre huecos, sin tapar las veinte terrazas empotradas.
// Los extremos mantienen sus vuelos de esquina por delante del ladrillo.
export function brickPanels25(put){
  let left=-30.7;
  for(const hole of openings){
    const [x,w]=hole,balcony=terraces.includes(hole);
    const half=singles.includes(hole)?.69:.67;
    const a=x-w/2,b=x+w/2;
    put(left,a,4.5,21.12);
    let bottom=4.5;
    for(let i=0;i<5;i++){
      const y=first+i*step;
      const sill=y-(balcony?.99:half);
      // Oclusión del encuentro con el vierteaguas, independiente del sol.
      put(a,b,bottom,sill-.12);
      put(a,b,sill-.12,sill,false,1,.58);
      bottom=y+(balcony?1.2:half);
    }
    // Las terrazas extremas de la quinta planta abren hacia la cubierta.
    if(!balcony||Math.abs(x)<10)put(a,b,bottom,21.12);
    left=b;
  }
  put(left,26.7,4.5,21.12);
}

// El mismo aparejo continúa por los cantos de los dos vuelos. Los paños
// se integran en la malla del frente y tienen el espesor de las cajas de abajo.
export function facadeSkin25(put){
  brickPanels25(put);
  for(let i=0;i<5;i++){
    const y=first+i*step;
    for(const s of [-1,1]){
      const base=i===0?(s<0?4.55:4.97):y-1.57;
      const left=s<0?-31.84:21.405, right=s<0?-25.405:27.86;
      put(left,right,base,y-.99,false,.78,1,1.116);
    }
    put(21.405,22.915,y-.99,y+1.38,false,.99,.89,1.116);
  }
}

// Las dos bandas tienen separadores de ladrillo oscuro. Las lamas metálicas
// corresponden a los extremos y al encuentro con los locales.
export function screens25(put){
  for(const [x] of ribbons){
    for(let i=0;i<5;i++){
      const y=first+i*step;
      for(let j=1;j<pairs.length;j++)put(x+pairs[j-1]+.81,x+pairs[j]-.81,y-.64,y+.64);
    }
  }
}

// Distancia -v desde la avenida. En las fotos del pasaje aumenta hacia la
// izquierda. Los huecos se midieron por separado en elevation25.py.
const eastPanes=[[10.52,11.69],[12.58,14.23],[14.87,16.5],[17.4,18.94],[20.75,22.3]];
const westPanes=[[9.38,11.02],[11.57,12.66],[14.48,16.07],[17.93,19.51],[19.89,21.59]];
export function sidePanels25(side,put){
  const sidePanes=side>0?eastPanes:westPanes;
  const start=sidePanes[0][0],end=sidePanes.at(-1)[1];
  put(1.5,start,4.5,21.12);
  put(end,27.5,4.5,21.12);
  let bottom=4.5;
  for(let i=0;i<5;i++){
    const y=first+i*step;
    put(start,end,bottom,y-.67);
    for(let j=1;j<sidePanes.length;j++)
      put(sidePanes[j-1][1],sidePanes[j][0],y-.67,y+.67,true);
    bottom=y+.67;
  }
  put(start,end,bottom,21.12);
}

// Extensión de persiana leída de abajo arriba en 000 y 001, octubre de 2025.
// Las fracciones son aproximadas. Un cierre completo previo sigue opaco.
const shutters=[
  [.84,.91,.53,.78,.86],
  [.05,.06,.12,.14,.62],
  [.47,.48,.76,.81,.62],
  [.10,.13,.61,.77,.82],
  [.68,.65,.38,.09,.49],
  [.56,.5,.08,.08]
];

export function delibes25(box,glaze){
  const brick=0xefdebb, grey=0x595755, frame=0x393a3b, glass=0x73828a;
  // Cota horizontal de la primera banda y paso según elevation25.py.
  const sixth=first+5*step;
  const residential=y=>y<first+1.5*step?'room':'window';
  // Coordenadas sobre cada alzado. En los laterales, u sigue el eje Z.
  function face(side,plane){
    return (u,y,depth,w,h,d,color,role)=>side
      ? box(plane+side*depth,y,u,d,h,w,color,role,-side*Math.PI/2)
      : box(u,y,plane+depth,w,h,d,color,role,Math.PI);
  }
  const front=face(0,frontage), inner=face(0,frontage-inset);
  const recessed=face(0,frontage-.32);
  const passage=face(-1,-30.8), east=face(1,26.82);
  function rear(u,y,depth,w,h,d,color,role){
    const projects=Math.abs(u+2)<4.8 || Math.abs(u-16.56)<2.05;
    box(u,y,-27.55-depth-(projects ? .74 : 0),w,h,d,color,role,0);
  }
  function opening(add,x,y,w,h,seed,shade){
    add(x,y,.083,w+.1,h+.1,.12,frame);
    const fraction=[.22,.92,.07,.45,1,.24,.68,.09][seed%8];
    const blind=(fraction===1?1:(shade??fraction))*h;
    if(blind<h){
      add(x,y,.155,w,h,.04,glass,residential(y));
      add(x,y,.194,.047,h,.044,frame);
    }
    if(shade!==undefined){
      // Guías por delante del vidrio. El travesaño sigue el borde de la persiana.
      for(const s of [-1,1])add(x+s*(w/2-.016),y,.223,.038,h,.067,frame);
      add(x,y+(h-blind)/2,.228,w-.045,blind,.018,seed%2?0x777878:0x858584);
      add(x,y+h/2-blind+.012,.239,w-.036,.027,.028,0x44484a);
    }else add(x,y+(h-blind)/2,.23,w,blind,.045,0x646563);
    add(x,y-h/2-.035,.13,w+.14,.07,.28,grey);
  }
  function band(add,x,y,width,offsets,seed,pane=1.72,floor){
    add(x,y,.035,width,1.34,.08,0x494647);
    offsets.forEach((offset,j)=>opening(add,x+offset,y,pane,1.18,seed+j,shutters[floor]?.[j]));
    if(floor===undefined)return;
    for(let j=1;j<offsets.length;j++){
      const mid=x+(offsets[j-1]+offsets[j])/2;
      const w=offsets[j]-offsets[j-1]-pane-.08;
      add(mid,y,.185,w,1.29,.17,0x484749);
      if(j===2)add(mid,y,.271,.022,1.29,.009,frame);
    }
    // Vierteaguas corrido con goterón y dintel oscuro en sombra.
    const edge=add===front ? .28 : .34;
    add(x,y-.653,edge,width+.08,.042,.087,0x44484a);
    add(x,y+.617,.19,width,.072,.15,0x302f2e);
    if(floor>=1&&floor<=3){
      for(const offset of floor===3?offsets.slice(0,2):offsets.slice(2)){
        add(x+offset,y+.641,.368,pane+.11,.088,.13,0x44484a);
        for(const s of [-1,1])add(x+offset+s*.791,y+.156,.362,.024,.91,.04,0x929290);
      }
    }
  }
  function balcony(add,x,y,w,seed,corner=false,street=false){
    add(x,y+.13,.055,w,2.38,.13,0x514c46);
    add(x,y+.11,.15,w-.36,2.12,.08,glass,residential(y));
    add(x,y+.11,.21,.068,2.12,.06,frame);
    add(x,y-1.11,.52,w+.1,.24,1.17,brick);
    add(x,y+1.29,.52,w+.1,.18,1.17,brick);
    if(street)return; // La barandilla se prolonga hasta el giro.
    add(x,y-.51,1.04,w,.96,.055,0xa6bcb9);
    add(x,y-.02,1.04,w,.04,.075,grey);
    if(seed%4===1){
      add(x,y+1.13,.97,w,.13,.21,frame);
      for(let j=1;j<4;j++)add(x+w*(j/4-.5),y+.54,1,.022,1.09,.03,grey);
    }
    if(!corner)for(const s of [-1,1]) add(x+s*w/2,y+.1,.5,.18,2.48,1.12,brick);
  }
  // Terrazas empotradas de la avenida. Antepecho y cierre
  // exterior filtran la vista de una sola carpintería de vivienda al fondo.
  function loggia(x,y,w,i){
    const clear=w-.15, top=i===4&&Math.abs(x)>10;
    const pane=(u,h,depth,width,height,enclosure=false)=>{
      if(glaze)glaze(u,h,frontage+depth,width,height,enclosure);
      else front(u,h,depth,width,height,.014,0xa6bcb9);
    };
    inner(x,y+.13,.055,w,2.38,.13,0x423e38);
    inner(x,y+.11,.15,w-.36,2.12,.08,glass,residential(y));
    for(const s of [-1,0,1])inner(x+s*.87,y+.11,.21,.048,2.12,.065,frame);
    // Sombra de contacto en los encuentros con el fondo. El sol del visor
    // resuelve el resto, incluidos el vuelo del toldo y las jambas.
    for(const s of [-1,1]){
      inner(x+s*(w/2-.037),y+(top ? .66 : .1),.501,.08,top?3.32:2.2,1.14,0xc0ad90);
      inner(x+s*(w/2-.103),y+.104,.231,.072,2.18,.12,0x62584c);
    }
    inner(x,y-1.024,.52,w,.068,1.09,0x978d7e);
    if(top){
      inner(x,y+1.52,.04,w,.85,.23,brick);
      inner(x,y+.74,.264,w-.35,.92,.035,0x696b6b);
      inner(x,y+.275,.281,w-.35,.033,.062,frame);
    }else{
      inner(x,y+1.244,.52,w,.097,1.1,0xb7aa96);
      inner(x,y+1.095,.256,clear,.181,.22,0x534d46);
    }
    // Cofres visibles en 035 y en las dos panorámicas de 001.
    const awning=x>0||i===3||(x< -1&&i===1)||(x> -1&&i===2)||(x< -10&&i===0);
    if(!top&&awning){
      front(x,y+1.13,.027,w+.028,.123,.19,frame);
      const projection=i===2&&x>0 ? .32 : .114;
      front(x,y+1.076,projection/2,clear,.043,projection,i===2?0xb7b9b8:0x696b6b);
      for(const s of [-1,1])
        front(x+s*(w/2+.03),y+.632,.075,.037,1.05,.044,0x44484a);
    }
    const rail=top ? .57 : .95;
    pane(x,y-.977+rail/2,-.057,clear,rail);
    front(x,y-.963,-.051,clear,.05,.083,0x44484a);
    front(x,y-.977+rail,-.055,clear,.032,.054,0x757675);
    for(const s of [-1,1])
      front(x+s*clear/6,y-.977+rail/2,-.049,.011,rail,.019,0x929290);
    // Hojas correderas sin montantes gruesos. En primera queda libre la izquierda.
    // Las dos crujías centrales tienen cierres y hojas recogidas distintos.
    const span=x>0?[.79,1][i]:x< -10?Number(i===2):x< -1?[0,1,0,1][i]:[0,0,.24][i];
    if(span){
      const n=Math.max(2,Math.round(6*span));
      const opening=clear*span,start=x>0?x+clear/2-opening:x-clear/2;
      pane(start+opening/2,y+.516,-.105,opening,1.078,true);
      for(let j=0;j<=n;j++)
        front(start+j*opening/n,y+.516,-.09,.014,1.08,.022,0x696b6b);
      front(x,y-.006,-.092,clear,.039,.096,0x989795);
    }
  }
  // Las dos caras del vuelo se encuentran en la arista, sin duplicar
  // cristales de vivienda. El cierre superior se documenta sobre la farmacia.
  function cornerRail(add,x,y,w,side,closed){
    const sheet=(height,h,cover)=>{
      if(!glaze)return add(x,h,1.04,w,height,.035,0xa6bcb9);
      const u=side?(side>0?27.86:-31.84):x;
      glaze(u,h,side?x:frontage+1.04,w,height,cover,side);
    };
    sheet(.96,y-.51,false);
    add(x,y-.98,1.04,w,.04,.064,frame);
    add(x,y-.02,1.04,w,.036,.069,grey);
    const n=Math.ceil(w/1.26);
    for(let j=1;j<n;j++)add(x+w*(j/n-.5),y-.51,1.04,.012,.96,.023,0x939899);
    if(closed){
      sheet(1.09,y+.545,true);
      add(x,y+1.13,.97,w,.13,.21,frame);
      for(let j=1;j<n;j++)add(x+w*(j/n-.5),y+.54,1.04,.014,1.09,.026,grey);
    }
  }
  const eastInner=face(1,26.50),westInner=face(-1,-30.48);
  const four=[-3.72,-1.55,1.55,3.72];
  for(let i=0;i<5;i++){
    const y=first+i*step;
    // Igualdad 7–9. Los huecos bajos detrás del arbolado se infieren de los superiores.
    band(rear,8.52,y,9.5,four,i*3+1);
    band(rear,-11.8,y,9.5,four,i*3+3);
    opening(rear,19.86,y,1.02,1.34,i+3);
    balcony(rear,24.78,y,5.08,i+3,true);
    balcony(rear,16.56,y,3.8,i+2);
    for(const x of [-4.25,.25])balcony(rear,x,y,4.36,i+1);
    rear(21.54,y+.11,1,1.38,2.38,.13,frame);
    for(let j=0;j<12;j++)rear(21.54,y-.95+.19*j,1.1,1.38,.054,.1,0x696b6b);
    box(27.47,y+.08,-28.08,.24,2.49,.24,0xd4cbb8);
    box(27.52,y-1.11,-28.24,.75,.24,.71,brick);
    box(27.52,y-.51,-28.59,.75,.96,.055,0xa6bcb9);
    box(27.86,y-.51,-28.24,.055,.96,.71,0xa6bcb9);
    for(const [j,[x,w]] of ribbons.entries())band(recessed,x,y,w,pairs,i*3+2*j,1.52,j?i:undefined);
    for(const [x,w] of [...singles,...ribbons]){
      const h=w<2?1.38:1.34;
      for(const sign of [-1,1]){
        recessed(x+sign*w/2,y,.15,.04,h,.32,brick);
        recessed(x,y+sign*h/2,.15,w,.04,.32,sign>0?brick:grey);
      }
    }
    for(const [x,w] of terraces)loggia(x,y,w,i);
    for(const s of [-1,1]){
      opening(recessed,singles[Number(s>0)][0],y,1.06,1.28,5*i+(s+1),s>0?shutters[i][4]:undefined);
      const side=s<0?passage:east;
      const sidePanes=s>0?eastPanes:westPanes;
      const back=s>0?eastInner:westInner;
      const start=sidePanes[0][0],end=sidePanes.at(-1)[1];
      const axis=-(start+end)/2,widthBand=end-start;
      back(axis,y,.015,widthBand+.12,1.34,.04,frame);
      for(const [j,[a,b]] of sidePanes.entries()){
        opening(back,-(a+b)/2,y,b-a-.1,1.22,i*3+j+s+2);
        for(const edge of [a,b])back(-edge,y,.16,.03,1.34,.32,grey);
      }
      for(const sign of [-1,1])
        back(axis,y+sign*.67,.16,widthBand+.14,.05,.38,frame);
      balcony(front,-2+s*26.53,y,4.14,i+2,true,true);
      balcony(side,-3.06,y,4.06,i+2,true,true);
      // Continuidad del peto y del forjado en el giro de las dos esquinas.
      const edge=s<0?-31.84:27.86;
      const cornerEnd=-2+s*28.6;
      const mid=(edge+cornerEnd)/2,width=Math.abs(edge-cornerEnd);
      const closed=s>0?i<2:i===0||i===2;
      const length=4.14+width;
      cornerRail(front,edge-s*length/2,y,length,0,closed);
      cornerRail(side,-2.73,y,4.72,s,closed);
      for(const [dy,h] of [[-1.11,.24],[1.29,.18]]){
        front(mid,y+dy,.52,width,h,1.17,brick);
      }
      if(closed)box(edge,y+.55,-.37,.028,1.1,.028,grey);
      const base=i===0?(s<0?4.55:4.97):y-1.57;
      const top=y-1.23;
      const inside=s<0?-25.405:21.405;
      front((inside+edge)/2,(base+top)/2,1.02,Math.abs(edge-inside),top-base,.17,brick);
      side(-3.52,(base+top)/2,1.02,6.27,top-base,.17,brick);
      balcony(side,-26.12,y,3.63,i+1,true);
      for(const [add,x,w] of [[front,-2+s*24.16,1.51],[side,-5.75,1.66]]){
        if((s===1&&add===front)||(s===-1&&add===passage)){
          add(x,y+.14,1,w,2.4,.17,brick);
          continue;
        }
        add(x,y+.09,1,w,2.35,.1,frame);
        for(let l=0;l<12;l++)add(x,y-.97+l*.19,1.09,w,.054,.1,0x696b6b);
      }
    }
  }
  rear(8.52,sixth+.15,0,10.36,3.08,.24,brick);
  band(rear,8.52,sixth,9.54,four,3);
  rear(-11.8,sixth+.15,0,10.32,3.08,.24,brick);
  band(rear,-11.8,sixth,9.51,four,4);
  rear(-2,sixth+1.65,-.54,10.1,.32,1.28,grey);
  box(-2,2.24,-27.77,57.4,4.49,1.05,0x494647);
  for(const [x,w] of [[-2,9.58],[16.56,4.02]]){
    box(x,12.82,-27.88,w,16.61,.79,brick);
  }
  for(const x of [1,5,9,13,17,21]){
    box(x,2.44,-28.34,3.54,1.64,.08,0x393a3b);
    for(let i=0;i<8;i++)box(x,1.74+.2*i,-28.42,3.56,.036,.055,0x929290);
  }
  // Sexta fila parcial y dos coronaciones a distintas profundidades.
  for(const [x,w,axes,span] of [[-15.64,6.17,[-.98,.98],3.72],[8.17,11.76,pairs,9.7]]){
    front(x,sixth+.15,0,w,3.08,.24,brick);
    band(front,x,sixth,span,axes,4,1.52,x>0?5:undefined);
  }
  const attic=face(0,-4.55);
  for(const [x,w] of [[-15.9,7],[7,18.35]]){
    attic(x,sixth+3.09,-1.58,w,3.03,3.38,brick);
    attic(x,sixth+4.43,.98,w+1,.31,2.27,brick);
    for(let i=0;i<Math.floor(w/3);i++)
      opening(attic,x-w/2+1.8+i*3,sixth+3.05,1.74,1.26,i+1);
  }
  // La viga recorre el hueco sin añadir una séptima hilera de ventanas.
  front(-5.11,sixth+1.12,-.22,15.27,.39,1.1,brick);
  front(-5.11,sixth+.91,-.22,15.27,.05,1.1,0x948975);
  const recess=face(0,-2.77);
  for(const [x,w] of [[-20.95,4.56],[-2.25,4.28],[16.19,3.95]]){
    recess(x,sixth+.22,0,w,2.7,.2,brick);
    front(x,sixth+1.41,-.57,w+.32,.31,2.05,brick);
    recess(x,sixth+.19,.12,w-.64,1.17,.08,grey);
    if(x>0)recess(x-1.19,sixth+.19,.229,.88,1.17,.14,0x484749);
    opening(recess,x,sixth+.18,1.44,1.09,2);
  }
  // Petos y remates observados desde la otra acera, con planta catastral.
  // El escalón hacia la avenida queda más bajo que el núcleo en la foto 054.
  function rooftop(left,right,back,frontEdge,top,base=26.23){
    const x=(left+right)/2,z=(frontEdge+back)/2;
    const w=right-left,d=frontEdge-back;
    box(x,(base+top-.12)/2,z,w,top-base-.12,d,brick);
    box(x,top-.06,z,w+.09,.12,d+.09,0x948f82);
  }
  // Ático visto desde el gimnasio. Dos pares de huecos entre paños ciegos.
  // El peto de la terraza tapa parcialmente la base desde la calle.
  const westAttic=face(-1,-26.02);
  westAttic(-14.58,23.87,-.05,13.64,7.23,.18,brick);
  rooftop(-26.9,-25.72,-17.73,-14.28,29,20.33);
  for(const [z,w] of [[-19.56,3.69],[-11.92,4.59]]){
    westAttic(z,26.29,.49,w,.17,1.12,brick);
    westAttic(z,26.19,.49,w,.04,1.12,grey);
  }
  for(const [z,w,top,h] of [[-20.88,.8,25.92,1.28],[-18.98,1.08,25.76,1.94],
                            [-12.25,1.56,26.07,2.01],[-10.06,.72,25.63,1.14]])
    opening(westAttic,z,top-h/2,w,h,2);
  westAttic(-15.06,20.72,4.64,18.86,1.39,.27,brick);
  westAttic(-15.06,21.46,4.64,18.93,.09,.31,grey);
  rooftop(-19.37,-12.44,-4.92,-4.63,27.64);
  rooftop(-2.12,16.25,-4.91,-4.62,27.46);
  rooftop(-21.66,-19.04,-17.72,-11.42,31.54);
  rooftop(-5.59,-2.97,-17.72,-11.26,31.45);
  rooftop(-2.97,1.62,-17.71,-10.31,31.34);
  rooftop(-2.12,1.62,-10.31,-9.16,30.19);
  rooftop(1.62,4.64,-11.66,-9.17,30.21);
  rooftop(3.21,4.3,-10.15,-9.21,31.4,30.21);
  for(const [x,z,top] of [[-25.11,-8.35,30.5],[-12.95,-5.33,29.03],[8.57,-5.89,29.18]])
    rooftop(x-.31,x+.31,z-.45,z+.45,top);
  box(.65,33.85,-11.53,.06,5.02,.06,grey);
  box(2.05,31.57,-9.56,.078,2.72,.078,grey);
  for(let i=0;i<4;i++)box(2.05,32.33+i*.17,-9.56,.84-i*.11,.041,.045,grey);

  // Retorno de farmacia. Ventana de servicio y puerta técnica sin emisión.
  east(-14.53,2.25,0,25.9,4.55,.24,0x433e3c);
  east(-8.87,2.06,.15,11.04,4.12,.13,0xe5e2d9);
  front(25.87,2.24,0,2.22,4.48,.24,0x423e3d);
  for(let i=0;i<8;i++)front(25.87,4.14+i*.054,.14,2.22,.026,.13,0x989795);
  for(const [add,x] of [[front,25.85],[east,-2.46]]){
    add(x,1.08,.22,1.08,1.32,.11,0x565559);
    for(let i=0;i<13;i++)add(x,.48+i*.101,.29,1.04,.067,.05,0xb7b9b8);
    add(x,1.08,.33,.041,1.32,.044,0xb7b9b8);
  }
  for(const z of [-3.88,-5.24,-6.43,-7.72])east(z,.36,.4,.06,.72,.066,0x929290);
  // Segunda cruz sobre el retorno. No activa el shader de vivienda.
  east(-2.39,3.8,.74,.084,.085,1.44,0x515557);
  for(const [w,h] of [[1.03,.36],[.36,1.03]]){
    box(28.24,3.8,-2.39,w,h,.14,0xb7b9b8);
    for(const s of [-1,1])box(28.24,3.8,-2.39+s*.079,w-.065,h-.065,.019,0x297456);
  }
  east(-11.63,2.09,.26,3.57,.79,.06,0x39393a);
  for(let j=0;j<6;j++)east(-11.63,1.77+j*.13,.32,3.6,.03,.04,0x989893);
  east(-15.9,1.42,.16,1.38,2.84,.12,0x757675);
  for(let j=0;j<18;j++)east(-21.28,.86+j*.128,.17,7.04,.057,.12,0x929290);
  for(let j=0;j<8;j++)east(-14.5,4.14+j*.054,.14,25.86,.026,.13,0x989795);
}
