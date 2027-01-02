import {print} from './shop-print.js';
import {alloy,enamel,timber} from './room-surfaces.js';

// Surtido ilustrativo. Las alturas se miden desde el tablero que soporta
// el producto, independientemente de la cara de la estantería.
const cocoa=0x663121,icing=0xffebc3,strawberry=0xcf2e3c;
const steel=alloy(0x454541),brass=alloy(0xb9864c),cream=enamel(0xedece3);

export function pastryCase(kit,x){
  const p=kit.local(x,1.1,-3);
  p('soft',0,.015,0,1.084,.032,3.33,cream);
  p('box',-.528,-.135,0,.022,.035,3.29,brass);
  p('box',-.528,-1.03,0,.024,.094,3.29,steel);
  // Campana de vidrio con perfiles de latón y tira de luz bajo el travesaño.
  p('pane',-.489,.322,0,.012,.577,3.216);
  p('pane',-.087,.613,0,.812,.012,3.214);
  p('rod',-.481,.615,0,.031,3.246,.031,brass,0,Math.PI/2);
  p('box',-.468,.598,0,.019,.012,3.18,0xffedb5);
  p('box',.312,.61,0,.032,.031,3.237,brass);
  for(const s of [-1,1]){
    p('pane',-.086,.324,s*1.599,.793,.57,.012);
    for(const a of [-.483,.312])p('rod',a,.325,s*1.609,.024,.575,.024,brass);
  }
  for(let i=0;i<32;i++)p('box',-.527,-.583,(i-15.5)*.101,.027,.819,.088,
    timber(i%3===0?0xa57a52:0xb88b60));
  p('soft',-.546,-.464,0,.026,.356,1.58,steel);
  p('box',-.562,-.465,0,.009,.292,1.46,print('sign',0));
  for(let i=0;i<4;i++){
    const z=-1.145+i*.758;
    const cake=kit.local(x-.106,1.132,z-3);
    cake('shadow',0,.002,0,.99,1,.99);
    cake('rod',0,.018,0,.235,.034,.235,brass);
    cake('taper',0,.056,0,.088,.064,.088,brass);
    cake('dish',0,.083,0,.548,.036,.548,cream);
    for(let k=0;k<5;k++)cake('rod',0,.108+k*.031,0,.415,.031,.415,k%2?icing:i%2?0xd89a51:cocoa);
    cake('rod',0,.259,0,.423,.026,.423,[cocoa,icing,strawberry,0xf2c35a][i]);
    for(let j=0;j<12;j++){
      const u=.159*Math.sin(j*Math.PI/6),v=.159*Math.cos(j*Math.PI/6);
      cake('ball',u,.281,v,.068,.049,.068,icing);
      if(j%2===0)cake('ball',u,.311,v,.038,.042,.038,i%2?0x453747:strawberry);
    }
    cake('box',-.311,.058,0,.012,.09,.16,print('pastry',i));
    for(let j=0;j<3;j++){
      const u=.312,v=z+(j-1)*.172;
      p('taper',u,.082,v,.115,.098,.115,cocoa);
      p('ball',u,.147,v,.122,.089,.122,i%2?icing:0xf4af94);
      p('ball',u,.196,v,.037,.036,.037,strawberry);
    }
  }
  // Batidora de pie sobre el fondo del mostrador.
  p('soft',.285,.053,-1.408,.352,.04,.327,steel);
  p('soft',.385,.24,-1.41,.136,.368,.231,strawberry);
  p('soft',.285,.432,-1.41,.393,.173,.197,strawberry);
  p('rod',.181,.312,-1.41,.042,.149,.042,steel);
  p('dish',.209,.077,-1.41,.245,.178,.245,0xcacccd);
}

export function loaf(p,x,y,z,i){
  const wide=i%3===0;
  if(i%3===1){
    p('taper',x,y+.047,z,.134,.093,.134,i%2?cocoa:0xc57932);
    p('ball',x,y+.107,z,.144,.103,.144,i%2?icing:cocoa);
    p('ball',x,y+.163,z,.043,.039,.043,strawberry);
  }else{
    p('ball',x,y+.065,z,wide?.307:.174,.137,.151,wide?0xb5652a:0xdf963e,0,0,.029*(i%4));
    for(const s of [-1,0,1])p('box',x+s*.047,y+.129-Math.abs(s)*.006,z,.012,.008,.072,0xf2ca83,0,0,.29);
  }
}

export function pharmacyItem(put,x,y,z,side,index,color){
  const h=.163+.021*(index%5);
  if(index%5<2){
    put('box',x,y+h/2,z,.135,h,.128,color);
    put('box',x-side*.069,y+h*.61,z,.005,.086,.129,print('care',index));
  }else if(index%5===2){
    put('taper',x,y+.122,z,.102,.197,.102,cream);
    put('rod',x,y+.018,z,.079,.036,.079,color);
    put('rod',x,y+.137,z,.097,.057,.097,print('care',index,true));
  }else{
    put('flask',x,y,z,.111,h,.111,color);
    put('rod',x,y+h*.333,z,.113,h*.368,.113,print('care',index,true));
    put('rod',x,y+h*.956,z,.052,.035,.052,0xe3e5e2);
    if(index%5===4)put('box',x-side*.024,y+h+.021,z,.092,.017,.024,0x3c656a);
  }
}

const fruitColors=[[0x88aa33,0xa0ad37,0x8ca322],[0xea8521,0xe27516,0xe28d24],
  [0xc43228,0xcd4928,0xb42b22],[0x5c8831,0x7d9828,0x8b9b42]];
export function produce(p,x,y,z,i,seed){
  const tall=i===3,w=.095+.009*Math.sin(seed*31);
  const color=fruitColors[i][(seed*7+Math.floor(seed/4))%3];
  p('ball',x,y+(tall?.07:.05),z,w,tall?.158:.103,w,color,Math.sin(seed)*.29);
  if(tall)p('ball',x+.014*Math.sin(seed),y+.123,z,.067,.083,.067,color);
  if(i!==1){
    p('box',x,y+(tall?.166:.103),z,.009,.038,.009,0x654120,.28);
    if(seed%3===0)p('ball',x+.019,y+(tall?.165:.105),z,.064,.017,.03,0x41602a,.4);
  }
}

// Mostrador local con el origen en la encimera. Dejar libre la zona de cobro.
export function marketScale(p){
  p('shadow',0,.002,0,.92,1,.71);
  p('soft',0,.058,0,.53,.112,.418,steel);
  p('soft',0,.123,-.026,.498,.043,.363,alloy(0xa6a7a4));
  p('dish',0,.138,-.028,.544,.082,.362,alloy(0xc9cbc5));
  p('rod',.19,.334,-.172,.037,.542,.037,steel);
  p('soft',.19,.559,-.174,.352,.198,.064,steel);
  p('box',.19,.559,-.139,.311,.155,.009,print('scale'));
  for(let i=0;i<6;i++)for(let j=0;j<2;j++)
    p('box',.035*i-.21,.044+j*.032,.211,.028,.021,.012,i===5?0x76ad85:0xe9e9df);
  p('box',.113,.058,.211,.171,.062,.007,print('scale'));
}

export function counterDisplay(p,vet){
  // Soporte escalonado de sobremesa, con dos alturas y portafolletos.
  for(let k=0;k<2;k++){
    const z=.098-.217*k,h=.036+k*.141;
    p('soft',0,h/2,z,.86,h,.219,cream);
    p('box',0,h-.021,z+.11,.853,.026,.008,0x38786c);
    for(let i=0;i<5;i++){
      const u=(i-2)*.154;
      if(vet){
        p('taper',u,h+.108,z,.138,.214,.119,i%2===0?0xc6a472:0x527578);
        p('box',u,h+.221,z,.142,.017,.127,cream);
        p('box',u,h+.113,z+.053,.1,.074,.012,print('sign',3));
      }else pharmacyItem(p,u,h,z,1,i+2*k,i%2?0x62aba5:0xf6efea);
    }
  }
  p('shadow',0,.002,0,1.52,1,.8);
  p('soft',.656,.02,.012,.234,.041,.217,steel);
  for(let i=0;i<5;i++)p('box',.656,.147,.05-.014*i,.211,.236,.014,i?cream:
    print(vet?'sign':'care',3),0,-.17);
  p('pane',.656,.117,.088,.227,.157,.007);
}

export function oven(p){
  // Boca de horno, dovelas de barro y leña. El eje local da a la clientela.
  p('soft',0,1.284,.324,2.42,1.496,.578,0x643925);
  p('box',0,1.36,.623,1.79,.084,.014,0xe87627);
  p('box',0,1.595,.626,1.341,.42,.015,0x302423);
  p('ball',0,1.76,.644,1.355,.538,.075,0x302423);
  for(let i=0;i<13;i++){
    const a=i*Math.PI/12;
    p('box',.738*Math.cos(a),1.713+.368*Math.sin(a),.68,
      .166,.168,.146,i%2?0xcc7741:0xdd9952,Math.atan2(.738*Math.sin(a),.368*Math.cos(a)));
  }
  for(const s of [-1,1]){
    for(let j=0;j<2;j++)p('box',.738*s,1.427+j*.179,.681,.166,.167,.148,0xc57a49);
    for(let j=0;j<4;j++)p('ball',s*(.55-.069*j),1.435+.021*Math.sin(j),.681,
      .083,.167+j*.043,.042,j%2?0xff8024:0xffcb53,s*.184);
  }
  p('soft',0,1.302,.722,2.02,.087,.367,steel);
  p('rod',-.838,1.198,1.55,.492,.05,.492,0xaf773a);
  p('rod',-.838,1.239,1.55,.443,.041,.443,0xe7a455);
  p('rod',-.838,1.263,1.55,.392,.014,.392,0xf7d37c);
  for(let i=0;i<10;i++){
    const a=2.4*i,r=.048*Math.sqrt(i);
    p('rod',-.838+r*Math.cos(a),1.274,1.55+r*Math.sin(a),.066,.01,.066,0xab381d);
  }
  // Pala de horno, mango de madera y colgador.
  p('rod',-1.383,1.741,.245,.031,1.17,.031,timber(0xbe9060));
  p('rod',-1.383,2.25,.148,.037,.252,.037,steel,0,Math.PI/2);
  p('ring',-1.383,2.246,.245,.066,.102,.134,steel);
  p('soft',-1.383,1.409,.254,.49,.458,.026,alloy(0xa19788));
  p('box',-1.383,1.199,.263,.363,.041,.018,steel);
  for(let i=0;i<3;i++){
    const u=.343+i*.107;
    p('shadow',u,1.172,1.61,.17,1,.17);
    p('flask',u,1.171,1.61,.091,.225,.091,[0x48522a,0x8c3424,0x827742][i]);
    p('rod',u,1.244,1.61,.094,.084,.094,cream);
    p('taper',u,1.414,1.61,.039,.083,.039,steel,Math.PI);
  }
  p('rod',-.382,1.299,1.532,.155,.254,.155,cream);
  for(let i=-2;i<=2;i++)p('rod',-.382+.021*i,1.435,1.532+.018*Math.sin(i),.023,.302,.023,
    timber(0xb17946),-.137*i);
}
