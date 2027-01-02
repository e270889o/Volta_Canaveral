import { joinery } from './m31.js';

// Coordenadas de la avenida. La huella y las colisiones siguen en Catastro.
// Los intervalos entre ejes y los tonos se estiman desde la acera opuesta.
export function escobar(box){
  const {side,frame,black,white,metal}=joinery(box);
  const pier=0x9b958c,sand=0xe0c8aa;
  const end=side(-1,57.52);
  // Cruce con Delibes. Seis filas con parteluces blancos sobre el portón.
  end(68.65,11.38,.29,26.5,23.12,.42,0xcac2ac);
  end(68.65,2.1,.54,26.5,4.5,.14,pier);
  end(64.42,2,.65,3.98,4.36,.14,0x382e2a);
  end(64.42,1.98,.74,.05,4,.06,black);
  // Despiece del zócalo de piedra y dintel del portón frente a Casa Elías.
  for(const [v,w] of [[58.89,6.98],[74.17,15.46]]){
    for(let i=1;i<5;i++)end(v,.82*i,.619,w,.016,.024,0x78746d);
    for(let j=1;j<w/1.53;j++)end(v-w/2+j*1.53,2.1,.619,.016,4.23,.024,0x78746d);
  }
  end(64.42,3.35,.76,4.07,.08,.23,black);
  end(64.42,4.15,.74,4.17,.085,.23,black);
  for(const v of [62.43,66.41])end(v,2.04,.74,.093,4.11,.22,black);
  end(65.81,1.38,.8,.046,.53,.065,0x8c867c);
  end(76.5,3.17,.65,10.2,1.32,.08,frame);
  for(let i=0;i<32;i++)end(71.6+i*.316,3.17,.71,.043,1.33,.06,pier);
  // IMG_4436–4440. Cuatro parejas centrales y dos remates de una hoja.
  for(let i=0;i<6;i++)for(const [j,v] of [56.86,61.36,65.94,70.53,75.12,80.32].entries()){
    const y=5.96+i*2.99,pair=j>0&&j<5,w=pair?3.5:2.19;
    end(v,y,.55,w+.14,1.74,.12,frame);
    end(v,y,.64,w,1.61,.06,0x69787b,'room');
    const leaf=pair?1.46:w;
    for(const k of pair?[-1,1]:[0]){
      const a=v+k*1.02;
      end(a,y,.698,.064,1.6,.049,white);
      const drop=[.16,.54,1.62,.04,.89,1.62,.31,.11,1.62][(i*5+j*3+k+1)%9];
      end(a,y+.81-drop/2,.735,leaf,drop,.055,0xaaa79f);
      end(a,y+.8-drop,.768,leaf,.044,.045,0x79776e);
      end(a,y-.36,.82,leaf,.047,.061,white);
      for(let n=-2;n<=2;n++)end(a+leaf*n/5,y-.59,.82,.024,.44,.03,white);
    }
    if(pair)end(v,y,.705,.57,1.74,.26,white);
    else end(v+(j===0?-1:1)*1.02,y,.72,.26,1.73,.26,white);
    end(v,y-.85,.71,w+.2,.08,.28,white);
    if(j===5)end(v,y+.91,.87,w+.39,.105,.87,0x8c877f);
  }

  // IMG_4443–4446. El cierre de los patios separa la acera de las
  // terrazas. Los registros grises están a la derecha del seto.
  const west=side(1,27.47),east=side(-1,57.4);
  for(const [face,a,b,color] of [[west,81.7,98.8,white],[east,81.9,102.5,0xa07a56]]){
    const n=Math.ceil((b-a)/2.5),w=(b-a)/n;
    for(let j=0;j<n;j++){
      const v=a+(j+.5)*w;
      face(v,.54,0,w,1.41,.32,color);
      face(v-w/2,1.86,0,.088,1.59,.094,black);
      for(let k=0;k<=7;k++)face(v,1.2+.2*k,0,w,k===0||k===7?.057:.019,.05,frame);
      for(let k=-5;k<=5;k++)face(v+k*w/11,1.91,0,.025,1.4,.032,black);
      face(v,1.48,-.64,w+.04,.93+.12*(j%3),.82,[0x485033,0x535b39,0x424e33][j%3]);
    }
    face(b,1.21,0,.36,2.89,.37,color);
  }
  west(100.6,1.55,0,3.62,3.52,.46,sand);
  for(const v of [99.85,101.31]){
    west(v,1.47,.26,1.42,2.84,.12,0x797b7c);
    west(v,1.46,.34,.078,.28,.051,frame);
    for(let j=0;j<4;j++)west(v,2.31+j*.09,.34,1.02,.043,.05,frame);
  }
  east(103.47,1.47,0,1.98,3.39,.37,frame);
  box(27.47,1.51,82.48,.65,3.48,1.69,white);
  west(82.48,1.55,.37,1.36,2.91,.094,metal);
  // El volumen bajo de Catastro corresponde a los registros, sin escaparate.
  box(25.86,1.15,159.16,3.04,2.52,7.05,white);
  box(25.86,2.48,159.16,3.27,.15,7.22,0xcac7be);
  for(const z of [157.38,160.91]){
    west(z,1.19,.22,3.32,2.62,.61,white);
    for(const v of [z-.75,z+.75]){
      west(v,1.27,.55,1.46,2.13,.06,0xcac7be);
      west(v,1.27,.604,1.38,2.05,.06,white);
      west(v,1.92,.65,.31,.16,.03,frame);
      for(let i=0;i<5;i++)west(v,.45+.074*i,.65,.89,.036,.03,frame);
    }
  }

  // Boca del garaje entre las terrazas y los registros. La rasante del
  // paseo continúa por delante del portón, sin un nivel subterráneo.
  for(const [z,color] of [[148.2,sand],[154.4,white]]){
    box(22.7,.84,z,10.36,1.94,.26,color);
    box(22.7,1.81,z,10.41,.077,.32,frame);
    box(22.7,2.48,z,10.41,.073,.09,frame);
    for(let i=0;i<36;i++)box(17.65+i*.29,2.15,z,.043,.66,.054,frame);
  }
  box(17.61,1.23,151.3,.24,2.8,6.21,black);
  box(17.61,2.68,151.3,.57,.17,6.38,white);
  for(const v of [148.41,154.16]){
    west(v,1.48,.21,.24,3.05,.34,frame);
    for(let j=0;j<7;j++)west(v,1.61+j*.086,.4,.19,.04,.05,metal);
  }
  west(165.04,1.02,.16,6.7,2.33,.32,white);
  west(165.04,2.36,.18,6.7,.41,.13,frame);

  // IMG_4450 y 4452. Zócalo de la entrada de vehículos frente a
  // la obra. El portón conserva el nivel del paseo.
  east(157.97,1.21,-.19,21.09,2.82,.43,0x968679);
  east(157.97,2.63,-.18,21.11,.11,.5,metal);
  east(153.6,1.24,.073,7.41,2.92,.17,black);
  for(let i=0;i<10;i++)east(153.6,.27+i*.224,.174,7.16,.061,.079,frame);
  for(let i=0;i<6;i++)east(158.21+1.86*i,1.31,.063,.055,2.55,.069,metal);

  // Equipamiento bajo en Imperio Argentina. Solo el perímetro visible.
  const front=(u,y,t,w,h,d,c)=>box(u,y,221.24-t,w,h,d,c);
  for(const [face,start,len] of [[front,82.3,71.35],[side(-1,82.3),221.24,26.1]]){
    const mid=start+len/2;
    face(mid,1.78,.13,len,3.9,.26,0xd4c4a4);
    face(mid,2.64,.29,len,.94,.13,0x615c52);
    face(mid,3.61,.45,len+.72,1.27,1.01,white);
    face(mid,3.02,.77,len+.76,.073,.51,frame);
    face(mid,4.27,.45,len+.79,.089,1.09,0x985446);
    for(let j=0;j<len-1;j+=1.75)face(start+j+.76,2.62,.39,.052,.85,.11,frame);
    for(let j=0;j<len-2;j+=3.5)face(start+j+1,1.49,.44,.17,3.12,.18,[0xb3503d,0xcfa63a,0x688775][Math.round(j/3.5)%3]);
  }
  for(const [a,b] of [[82.4,94],[98,119]]){
    const mid=(a+b)/2;
    box(mid,.55,218.2,b-a,1.28,.22,0xc6b297);
    for(const y of [1.16,2.2])box(mid,y,218.2,b-a,.055,.067,frame);
    for(let x=a;x<=b;x+=.32)box(x,1.67,218.2,.04,1.06,.04,frame);
  }
  for(const x of [94,96,98]){
    box(x,1.11,218.2,.19,2.54,.22,0x706554);
    if(x===98)continue;
    box(x+1,1.1,218.2,1.92,2.31,.11,0xac9976);
    for(let j=0;j<7;j++)box(x+.25+.25*j,1.16,218.1,.035,2.18,.045,0x827359);
  }
  front(96,3.72,1.01,4.35,.76,.14,0xcac9be);
  for(const [x,c] of [[94.26,0x8e355b],[94.91,0x26767d]])front(x,3.72,1.11,.55,.57,.091,c);
  for(let j=0;j<3;j++)front(96.59,3.91-.17*j,1.1,2.42-j*.41,.068,.07,0x76746c);
  for(const u of [87,88.4,89.8]){
    box(u,3.5,219,.07,7,.07,0xa5a39a);
    box(u+.52,6.62,219,1,.61,.04,u===87?0x355684:0xa82e27);
    if(u===88.4)box(u+.52,6.62,218.97,1,.3,.04,0xf6c84c);
  }
}
