// Cierre de la terraza según delibes-dir2 002 y 003. Dimensiones aproximadas.
export function galerna(box,panel,paint,brick,doubleSide){
  const metal=0x9b9d9c, lintel=0x57473e,base=0xa7a6a2,coal=0x494647;
  // El machón oscuro cierra el paso entre la puerta de malla y el restaurante.
  const pier=brick.clone();
  pier.map=brick.map.clone();
  pier.map.repeat.set(.88,3.35);
  panel(-30.35,2.1,-1.23,1.66,4.2,0,pier);
  panel(-31.47,2.1,-3,3.58,4.2,-Math.PI/2,pier);
  box(-30.63,.93,-1.2,1.11,1.33,.08,0x414244);
  for(let i=0;i<15;i++)box(-30.63,.34+i*.085,-1.14,1.06,.046,.054,metal);
  for(let i=0;i<8;i++)box(-30.35,4.08+i*.054,-1.15,1.66,.034,.064,metal);
  const grid=paint(256,256,(_,rect)=>{
    for(let i=0;i<32;i++)rect('#a1a1a0',i*8,0,1.8,256);
    for(let i=0;i<12;i++)rect('#9b9b9b',0,i*256/12,256,1.8);
  });
  grid.alphaTest=.2;
  grid.side=doubleSide;
  // La acera sube hacia el pasaje. Los paños se apoyan a nivel de suelo.
  function masonry(x,z,w,h,side=false){
    box(x,h/2,z,side?.22:w,h,side?w:.22,coal);
    const material=brick.clone();
    material.map=brick.map.clone();
    material.map.repeat.set(w/2,h/1.26);
    panel(x-(side?.12:0),h/2,z+(side?0:.12),w,h,side?-Math.PI/2:0,material);
  }
  function screen(x,z,w,bottom,side=false){
    const height=2.39-bottom;
    const part=(offset,y,width,h,color)=>side
      ?box(x,y,z+offset,.092,h,width,color)
      :box(x+offset,y,z,width,h,.092,color);
    for(const dir of [-1,1]){
      part(dir*(w-.065)/2,bottom+height/2,.065,height,metal);
      part(0,bottom+height/2+dir*(height-.066)/2,w,.066,metal);
    }
    part(0,bottom/2,w,bottom,base);
    panel(x,bottom+height/2,z,w,height,side?-Math.PI/2:0,grid);
  }
  masonry(-35.76,-1.47,.72,2.52);
  screen(-34.21,-1.47,2.38,.29);
  masonry(-32.8,-1.47,.44,2.5);
  for(const x of [-32.16,-31.32]){
    screen(x,-1.47,.84,.29);
    box(x+(x<-32?.35:-.35),1.19,-1.39,.039,.41,.057,metal);
  }
  masonry(-36,-2.86,3,2.52,true);
  for(let i=0;i<12;i++)box(-36.15,.42+i*.067,-2.82,.065,.044,2.74,metal);
  for(let i=0;i<4;i++)screen(-36,-5.56-i*2.4,2.4,.74,true);
  masonry(-33.5,-13.95,5.21,2.35);
  for(const z of [-1.57,-7.72,-13.83]){
    box(-33.47,2.616,z,5.14,.18,.17,lintel);
    for(const x of [-35.83,-31.24])box(x,1.34,z,.15,2.68,.15,lintel);
  }
  for(const x of [-35.83,-31.24])box(x,2.65,-7.7,.17,.17,12.41,lintel);
  for(let i=0;i<22;i++){
    const z=-1.96-i*.54;
    box(-33.54,2.585,z,4.49,.044,.52,0xc0ad8e);
    box(-33.54,2.538,z,4.49,.067,.048,0x89796a);
  }
}
