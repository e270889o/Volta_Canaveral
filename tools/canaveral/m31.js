// Carpinterías comunes documentadas en PELABRAVO.md y BOSQUE.md.
export function joinery(box){
  const white=0xf4f3ef, frame=0x32353a, dark=0x4e5056, glass=0x788589;
  const black=0x21242a, shutter=0x35373f, metal=0x87898c;
  // El cristal que simula una estancia mira por su cara -Z hacia el exterior.
  function side(s,u){
    return (v,y,t,w,h,d,c,role)=>box(u+s*t,y,v,w,h,d,c,role,-s*Math.PI/2);
  }
  function windowAt(face,axis,y,width,drop=0){
    face(axis,y,.035,width+.16,1.42,.09,black);
    face(axis,y,.09,width,1.26,.04,glass,'room');
    face(axis,y,.13,.06,1.27,.055,frame);
    if(drop)face(axis,y+.63-drop/2,.154,width,drop,.044,shutter);
    face(axis,y-.7,.115,width+.22,.062,.27,metal);
  }
  function bay(face,axis,base,n,closed=-1){
    const step=3.03,span=n*step;
    face(axis,base+span/2,.008,2.85,span,.13,frame);
    for(let i=0;i<n;i++){
      const y=base+(i+.5)*step;
      // Frente residencial único. Los retornos laterales reflejan el cielo.
      face(axis,y,.095,2.6,2.07,.058,glass,'room');
      if(i===closed)face(axis,y,.141,2.62,2.08,.036,shutter);
      else {
        for(const offset of [-.65,.37])face(axis+offset,y,.14,.07,2.08,.047,frame);
        face(axis,y-.29,.15,2.62,.083,.045,frame);
      }
      for(const sign of [-1,1]){
        face(axis+sign*1.436,y,-.28,.046,2.06,.68,i===closed?shutter:glass);
        face(axis+sign*1.46,y-.29,-.28,.034,.08,.68,frame);
      }
    }
    for(const level of [base,base+span])face(axis,level,-.27,3.01,.135,1.02,black);
  }

  function screens(wall,center,level){
    for(const v of [center-1.11,center+1.11]){
      for(let i=0;i<4;i++){
        const y=level(i);
        wall(v,y,.046,1.96,2.25,.1,black);
        wall(v,y,.115,1.8,2.13,.052,glass,'window');
        wall(v,y,.164,.065,2.16,.045,frame);
        for(let j=0;j<6;j++)wall(v,y+.26+j*.141,.23,1.84,.048,.067,frame);
        for(let j=-4;j<=4;j++)wall(v+j*.19,y-.58,.24,.033,1.03,.047,frame);
        wall(v,y-.05,.24,1.88,.059,.069,frame);
      }
    }
  }
  return {screens,white,frame,dark,glass,black,metal,side,windowAt,bay};
}
