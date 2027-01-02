import {print} from './shop-print.js';
import {alloy,timber} from './room-surfaces.js';

// Origen en el gancho, +Z hacia el pasillo. Ambos paneles comparten perfiles.
const rubber=0x262b30,steel=alloy(0xbcbdaf),gold=0xe7ab29,teal=0x187470;

export function handTool(p,row,column){
  const color=[0xf27626,teal,gold,0xf27626,teal][column];
  p('rod',0,-.076,.007,.012,.066,.012,steel,0,Math.PI/2);
  if(row===2){
    const length=.108+column*.017;
    p('taper',0,-.165,0,.053,.155,.053,color);
    p('ball',0,-.101,0,.056,.067,.056,rubber);
    p('rod',0,-.229,0,.052,.025,.052,rubber);
    p('rod',0,-.244-length/2,0,.012,length,.012,steel);
    p('box',0,-.252-length,0,.017,.024,.006,steel);
    for(let i=-1;i<=1;i++)p('rod',i*.012,-.166,.021-Math.abs(i)*.004,.006,.081,.006,rubber);
  }else if(row===1){
    // Tenazas con dos brazos cruzados alrededor de un remache.
    for(const s of [-1,1]){
      p('rod',s*.025,-.169,0,.017,.162,.017,steel,-s*.328);
      p('taper',s*.047,-.113,.002,.013,.081,.021,rubber,s*.21);
      p('rod',s*.028,-.232,0,.017,.124,.017,steel,s*.42);
      p('soft',s*.056,-.346,0,.039,.173,.046,color,s*.109);
      p('rod',s*.065,-.43,0,.041,.018,.041,rubber,s*.109);
    }
    p('rod',0,-.205,0,.058,.042,.058,steel,0,Math.PI/2);
    p('rod',0,-.205,.024,.023,.009,.023,rubber,0,Math.PI/2);
  }else{
    const mallet=column%2===0;
    p('rod',0,-.264,0,.039,.326,.032,mallet?timber(0xc38e52):steel);
    p('soft',0,-.363,0,.052,.161,.043,color,-.054);
    for(let i=0;i<4;i++)p('rod',i*.001,-.327-i*.027,0,.052,.009,.046,rubber);
    p('soft',0,-.128,0,.111,.068,.058,mallet?rubber:steel);
    for(const s of [-1,1]){
      if(s>0&&!mallet){
        p('taper',.057,-.128,0,.055,.062,.032,steel,Math.PI/2);
        p('box',.079,-.149,0,.053,.011,.029,steel,-.76);
      }else p('rod',s*.064,-.128,0,.077,.046,.077,mallet?rubber:steel,Math.PI/2);
    }
  }
}

export function toolCase(p,h,w,color){
  p('soft',0,h*.38,0,w,h*.76,.31,rubber);
  p('soft',0,h*.664,0,w+.006,.047,.318,color);
  p('box',0,h*.32,.154,w*.46,h*.213,.009,print('tool',3));
  for(const s of [-1,1]){
    p('box',s*w*.31,h*.565,.16,.03,.067,.021,steel);
    p('box',s*w*.31,h*.54,.172,.022,.024,.008,0x63686b);
    p('rod',s*w*.207,h*.829,0,.023,h*.16,.023,rubber,-s*.14);
    p('box',s*w*.4,h*.3,.154,.009,h*.38,.012,0x515354);
  }
  p('rod',0,h*.914,0,.027,w*.484,.027,rubber,Math.PI/2);
}

export function toolPack(p,h,w,index){
  const tint=index%2?teal:0xdb5b1d;
  p('soft',0,h*.5,.087,w,h,.076,tint);
  p('box',0,h*.466,.126,w*.91,h*.727,.009,rubber);
  p('box',0,h*.897,.126,w*.83,h*.149,.009,print('tool',index%3===0?0:1));
  p('rod',0,h*.835,.131,.018,.012,.018,rubber,0,Math.PI/2);
  if(index%3===0){
    p('soft',0,h*.4,.147,.147,.138,.059,gold);
    p('rod',0,h*.44,.153,.151,.072,.151,rubber,0,Math.PI/2);
    p('rod',0,h*.44,.191,.105,.007,.105,gold,0,Math.PI/2);
    p('box',0,h*.44,.196,.074,.034,.006,print('tool',0));
    p('box',-.078,h*.31,.148,.029,.017,.024,steel);
    p('box',-.092,h*.31,.148,.006,.029,.039,steel);
    p('soft',0,h*.44+.074,.155,.041,.016,.028,0xa53421);
  }else{
    for(let l=0;l<4;l++){
      const length=h*(.28+.079*l),u=w*(l-1.5)*.212;
      p('rod',u,h*.19+length/2,.143,.016,length,.016,steel);
      p('ring',u,h*.18+length,.143,.031+l*.004,.031+l*.004,.076,steel);
    }
    p('box',0,h*.29,.149,w*.846,.023,.016,tint);
  }
}
