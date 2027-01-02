import {plant} from './shop-props.js';
import {print} from './shop-print.js';
import {alloy,timber,fabric} from './room-surfaces.js';

const metal=alloy(0x9a9c99),graphite=0x343b40,rubber=0x1d2123;

export function treadmill(p,accent){
  p('shadow',0,.005,0,1.79,1,3.3);
  p('soft',0,.181,0,.92,.19,1.797,graphite);
  p('box',0,.263,.077,.69,.038,1.533,rubber);
  p('soft',0,.313,-.741,.92,.179,.325,graphite);
  p('rod',0,.196,.846,.157,.793,.157,rubber,Math.PI/2);
  for(const s of [-1,1]){
    p('box',s*.414,.272,.059,.074,.051,1.532,metal);
    p('rod',s*.41,.792,-.669,.082,1.101,.082,metal,0,.218);
    p('rod',s*.41,1.027,-.415,.057,.552,.057,rubber,0,1.57);
    p('rod',s*.41,1.027,-.164,.061,.036,.061,accent,0,1.57);
    for(const z of [-.7,.7])p('rod',s*.385,.065,z,.128,.116,.128,rubber);
  }
  p('soft',0,1.28,-.536,.953,.419,.146,graphite,0,-.46);
  p('box',0,1.323,-.478,.575,.221,.023,rubber,0,-.46);
  p('box',0,1.332,-.467,.466,.156,.008,print('panel',0),0,-.46);
  for(let i=0;i<6;i++)p('box',-.21+i*.084,1.163,-.391,.051,.035,.02,i===2?0xc43919:accent,0,-.46);
}

export function bike(p,accent){
  p('shadow',0,.004,0,1.61,1,2.81);
  for(const s of [-1,1]){
    p('rod',0,.067,s*.5,.091,.689,.091,graphite,Math.PI/2);
    p('rod',0,.341,s*.272,.097,.711,.097,graphite,0,-s*.691);
    p('rod',0,.758,s*.193,.072,.647,.072,metal,0,s*.532);
    p('rod',s*.091,.37,.09,.036,.21,.036,metal,0,s*.6);
    p('box',s*.153,.37+s*.087,.147,.152,.036,.099,rubber);
  }
  p('rod',0,.383,-.338,.542,.114,.542,graphite,Math.PI/2);
  p('rod',0,.383,-.338,.369,.126,.369,accent,Math.PI/2);
  p('rod',0,.383,-.338,.316,.138,.316,rubber,Math.PI/2);
  p('soft',0,1.044,.303,.238,.084,.307,rubber);
  p('rod',0,1.059,-.373,.056,.581,.056,rubber,Math.PI/2);
  p('soft',0,1.169,-.377,.288,.159,.059,graphite,0,-.65);
}

export function desk(kit,x){
  const p=kit.local(x,0,-2.4);
  p('shadow',0,.004,-.18,2.48,1,2.57);
  p('soft',0,.76,0,1.31,.08,.77,timber(0xc99565));
  for(const u of [-.55,.55]){
    p('rod',u,.376,0,.067,.71,.067,metal);
    p('soft',u,.042,0,.074,.062,.703,graphite);
  }
  p('rod',0,.825,-.115,.273,.041,.273,graphite);
  p('rod',0,.943,-.115,.045,.244,.045,metal);
  p('soft',0,1.165,-.122,.561,.34,.044,graphite,0,.093);
  p('box',0,1.163,-.099,.524,.296,.009,print('panel',1),0,.093);
  p('soft',0,.818,.173,.398,.028,.141,rubber);
  for(let j=0;j<4;j++)p('box',0,.833,.14+j*.023,.364,.004,.014,0x5d6164);
  p('ball',.27,.825,.18,.067,.05,.106,graphite);
  plant(p,-.47,.8,-.091,.139);
  p('soft',0,.485,-.621,.512,.11,.44,fabric(0xa33731));
  p('soft',0,.767,-.82,.474,.496,.102,graphite,0,-.102);
  p('rod',0,.267,-.621,.066,.36,.066,metal);
  for(let j=0;j<5;j++){
    const a=2*Math.PI*j/5;
    p('rod',.125*Math.sin(a),.114,-.621+.125*Math.cos(a),.032,.254,.032,graphite,0,1.57,a);
    p('ball',.25*Math.sin(a),.06,-.621+.25*Math.cos(a),.098,.114,.092,rubber);
  }
}
