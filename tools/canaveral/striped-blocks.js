// Delibes beyond José Escobar. Coordinates follow the two surveyed wings.
// Side elevations are clearer than the residential openings along the avenue.
export function stripedBlocks(box,ribbon){
  const white=0xf3f2eb, trim=0xc6c7c3, shadow=0x323539, metal=0x515557;
  const wall=0x424649, glass=0x69787b;
  steppedBlocks(box,ribbon);
  // Ground floor and the set-back penthouses, without commercial signage.
  function base(center,z,sign){
    box(center,2.25,z,59.26,4.5,.25,shadow);
    box(center,4.44,z+sign*.09,59.28,.19,.41,trim);
    for(let i=0;i<14;i++){
      const x=center+(i-6.5)*4.16;
      box(x,1.98,z+sign*.14,3.98,3.52,.07,i%5===1?wall:0x354146);
      box(x-2.04,2,z+sign*.2,.12,3.98,.17,metal);
      box(x,3.18,z+sign*.2,4.02,.08,.08,metal);
      if(i%5!==1)box(x,1.72,z+sign*.21,.074,2.92,.1,metal);
    }
    box(center,23.33,z,59.28,.12,.43,trim);
    for(const dir of [-1,1]){
      const x=center+dir*14.9;
      box(x,24.7,z-sign*2.88,22.94,2.84,.22,white);
      box(x,24.76,z-sign*2.71,21.98,1.94,.16,wall);
      for(let j=0;j<7;j++){
        box(x+(j-3)*3.15,24.76,z-sign*2.59,2.85,1.76,.11,glass,'window');
        box(x+(j-3)*3.15,24.85,z-sign*1.36,.1,2.94,.11,metal);
      }
      box(x,26.26,z-sign*2.16,23.6,.15,3.37,trim);
      box(x,24.23,z-sign*.25,23.58,.075,.08,metal);
    }
  }
  base(165.9,-1.47,1);
  box(165.9,13.87,-1.54,59.25,18.86,.24,white);
  box(136.23,11.66,-14.86,.34,23.32,26.5,white);
  box(136.02,2.17,-14.86,.14,4.34,26.5,wall);
  box(136.15,2.17,-1.52,.42,4.34,.4,shadow);
  for(let i=0;i<6;i++){
    const y=6.01+i*3.06;
    ribbon(135.98,y,-15.08,20.72,6,-1);
    for(const x of [150.13,181.67]){
      ribbon(x,y,-1.34,27.28,8);
      for(const offset of [-9.9,8.2]){
        const u=x+offset;
        box(u,y,-1.02,5.6,1.55,.18,shadow);
        box(u,y-.31,-.85,5.45,.78,.11,glass);
        box(u,y+.1,-.79,5.57,.055,.075,metal);
        box(u,y-.8,-1.03,5.76,.14,.8,white);
        box(u,y-.34,-.77,.062,.85,.063,metal);
      }
    }
  }
  // Opposite block. Keep all three 1.7 m deep recesses above the plinth.
  base(165.83,55.22,-1);
  box(136.12,11.66,68.43,.28,23.32,26.16,white);
  box(135.95,2.19,68.43,.12,4.38,26.16,shadow);
  box(136.08,2.19,55.25,.4,4.38,.43,shadow);
  const wings=[[136.23,144.8],[149.79,160.68],[170.98,181.88],[186.86,195.44]];
  for(const [a,b] of wings){
    const x=(a+b)/2,w=b-a;
    box(x,13.88,55.28,w,18.84,.23,white);
    for(let i=0;i<6;i++)ribbon(x,6.03+i*3.06,55.08,w-.42,3);
  }
  for(let i=0;i<6;i++)ribbon(135.9,6.03+i*3.06,68.5,21.44,6,-1);
  for(const [a,b] of [[144.8,149.79],[160.68,170.98],[181.88,186.86]]){
    const x=(a+b)/2,w=b-a;
    box(x,13.87,56.94,w,18.8,.14,wall);
    for(const end of [a,b])box(end,13.87,56.1,.12,18.8,1.75,white);
    for(let i=0;i<6;i++){
      const y=4.56+i*3.06;
      box(x,y,56.06,w,.18,1.73,white);
      box(x,y+1.05,55.34,w,.071,.07,metal);
      const n=w>6?4:2;
      for(let j=0;j<n;j++){
        const u=a+(j+.5)*w/n;
        box(u,y+1.29,56.8,w/n-.22,2.33,.1,0x536573,'window');
        box(u,y+.57,55.4,w/n-.035,.86,.08,0x788589);
        // Cover the joint between panels so light from the recessed doors
        // cannot appear as a vertical line across the balustrade.
        if(j)box(a+j*w/n,y+.57,55.4,.048,.9,.095,metal);
      }
    }
  }
}

// Beyond the next crossing the camera coverage is distant. Follow the
// actual changes of depth and height, keeping openings parametric.
function steppedBlocks(box,ribbon){
  const sand=0xcfb898, ivory=0xf4f3ef, frame=0x45454a, sill=0xdedbd2;
  function plinth(a,b,z,sign){
    const n=Math.round((b-a)/4),w=(b-a)/n;
    box((a+b)/2,2.25,z,b-a,4.5,.18,frame);
    box((a+b)/2,4.45,z+.11*sign,b-a,.16,.45,sill);
    for(let i=0;i<n;i++){
      const x=a+(i+.5)*w;
      if(i%4===0){
        for(let j=0;j<7;j++)box(x,2.35+j*.115,z+sign*.12,w*.7,.056,.075,0x292b2e);
      }else{
        box(x,1.81,z+.12*sign,w-.23,3.37,.084,0x343b40);
        box(x,2.96,z+.19*sign,w-.24,.08,.08,0x828381);
        for(const d of [-1,1])box(x+d*w*.21,1.56,z+.19*sign,.072,2.76,.08,0x777977);
      }
    }
  }
  // Four projections of 75 cm. Return the cladding at each jamb.
  const bays=[[214.14,216.64],[230.17,236.25],[249.74,255.82],[269.36,271.86]];
  for(const [a,b] of bays){
    const x=(a+b)/2,w=b-a;
    box(x,13.89,-.77,w,18.86,.24,ivory);
    for(const j of [a,b])box(j,13.89,-1.21,.1,18.86,.95,ivory);
    for(let i=0;i<6;i++){
      const y=6.04+i*3.06;
      box(x,y,-.6,w-.27,2.28,.13,frame);
      const panes=w>4?4:2;
      for(let j=0;j<panes;j++){
        const u=x+(j-(panes-1)/2)*(w-.31)/panes;
        box(u,y,-.51,(w-.31)/panes-.09,2.09,.07,(i*3+j)%7?0x788589:0x45464b,(i*3+j)%7?'window':false);
      }
      box(x,y-.44,-.45,w-.24,.087,.11,frame);
      box(x,y-1.17,-.59,w,.11,.44,sill);
    }
    plinth(a,b,-.76,1);
  }
  for(const [a,b] of [[216.64,230.17],[236.25,249.74],[255.82,269.36]]){
    const x=(a+b)/2;
    box(x,13.9,-1.52,b-a,18.84,.23,sand);
    for(let i=0;i<6;i++){
      for(const d of [-1,1])ribbon(x+d*3.13,6.04+i*3.06,-1.34,4.92,2);
    }
    plinth(a,b,-1.48,1);
  }
  box(243,23.36,-1.29,58.4,.15,.65,sill);
  box(243,24.8,-4.46,13.24,2.98,.32,ivory);
  ribbon(243,24.74,-4.23,11.86,5);

  // The opposite roof steps from 20.35 to 26.25 and then to 29.2 m.
  plinth(213.43,273.24,55.22,-1);
  box(243.34,15.37,55.3,50.02,21.76,.21,ivory);
  for(const x of [215.88,270.79]){
    box(x,12.41,55.3,4.9,15.87,.21,0xcac1b2);
    for(let i=0;i<5;i++)ribbon(x,6.09+i*3.1,55.12,2.25,1);
  }
  for(let i=0;i<7;i++){
    const y=6.09+i*3.1;
    for(const d of [-1,1]){
      ribbon(243.34+d*15.3,y,55.12,16.9,5);
      const x=243.34+d*3.24;
      box(x,y,55.07,6.2,2.48,.21,frame);
      box(x,y+.04,54.92,5.9,2.22,.08,0x536573,'window');
      box(x,y-1.24,54.59,6.34,.16,1.16,ivory);
      box(x,y-.72,54.09,6.16,.83,.08,0x899da1);
      box(x,y-.26,54.06,6.26,.066,.085,frame);
      for(const dx of [-1.52,0,1.52])box(x+dx,y,54.84,.077,2.25,.09,frame);
    }
  }
  box(243.34,26.29,55.28,50.14,.11,.42,sill);
  box(242.5,27.75,58.3,51.72,2.96,.21,0xcac1b2);
  ribbon(242.5,27.74,58.13,49,15);

  // Eastern pair. Keep the low bridge visible between the two north wings
  // and stop the opposite terraces at the cadastral two-storey base.
  plinth(292.84,352.65,-1.47,1);
  plinth(292.84,352.64,55.23,-1);
  function wing(a,b,sign,n){
    const z=sign>0?-1.49:55.26;
    const span=b-a,step=span/n;
    box((a+b)/2,13.89,z,span,18.86,.19,sign>0?ivory:sand);
    box((a+b)/2,23.33,z,span,.13,.46,frame);
    for(let i=0;i<6;i++){
      const y=6.08+3.06*i;
      for(let j=0;j<n;j++){
        const x=a+(j+.5)*step,wide=step*.76;
        const balcony=sign>0?j===1||j===n-2:j%3===0;
        const h=balcony?2.36:1.55;
        box(x,y,z+sign*.14,wide,h,.12,frame);
        box(x,y,z+sign*.22,wide-.18,h-.19,.06,0x69787b,'window');
        const drop=[0,.38,.82,.16,.58,0,.24][(i*5+j*3)%7]*h;
        if(drop)box(x,y+(h-drop)/2,z+sign*.27,wide-.14,drop,.055,0x8c8a83);
        box(x,y,z+sign*.32,.065,h,.075,frame);
        if(balcony){
          box(x,y-1.22,z+sign*.57,wide+.36,.15,1.22,ivory);
          box(x,y-.68,z+sign*1.1,wide+.3,.93,.08,0x899da1);
          box(x,y-.19,z+sign*1.1,wide+.36,.068,.09,frame);
          for(const d of [-1,1])box(x+d*(wide+.25)/2,y-.68,z+sign*.64,.09,.94,.98,0x788589);
        }else box(x,y-.81,z+sign*.22,wide+.14,.068,.37,ivory);
      }
    }
  }
  wing(292.84,324.1,1,7);
  wing(327.53,352.65,1,6);
  box(325.815,12.41,-1.49,3.43,15.87,.21,frame);
  for(let i=0;i<5;i++){
    box(325.815,6.17+i*3.06,-1.33,2.24,2.12,.14,0x536573,'window');
    box(325.815,6.17+i*3.06,-1.23,.1,2.12,.1,ivory);
  }
  wing(292.84,323.91,-1,7);
  wing(333.96,352.64,-1,4);
  box(322.74,24.79,59.77,53.8,2.99,.23,ivory);
  ribbon(322.74,24.77,59.55,51,14);
  box(328.94,6.52,55.25,10.05,4.05,.23,frame);
  ribbon(328.94,6.49,55.08,8.7,3);
  box(328.94,15.94,56.74,10.05,14.75,.22,frame);
  for(let i=0;i<5;i++){
    const y=8.61+2.94*i;
    box(328.94,y,55.96,10.05,.13,1.64,ivory);
    for(let j=0;j<4;j++){
      const x=325.19+j*2.5;
      box(x,y+1.32,56.55,2.31,2.41,.11,0x536573,'window');
      box(x,y+.58,55.23,2.43,.93,.08,0x899da1);
    }
    box(328.94,y+1.08,55.22,10.05,.08,.105,frame);
  }
}
