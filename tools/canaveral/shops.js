import { hardwareDisplay } from './hardware-display.js';
import {barRoom} from './shop-layout.js';
import * as T from 'three';

// Fronts in street metres. Canvas and joinery share the opening axes.
// Set the archive opening explicitly so the interactive leaf swings freely.
// Ejes de elevation25.py. Solo la partición de 2026 con Loterías es provisional.
const atlasStart=-12;
export const shops=[
  {kind:'vet',x:-11.36,w:9.24,door:5.61,half:.57,label:'Mascotiti   Hospital Veterinario   24 H',base:'#edece5',ink:'#298560',trim:0xcacbc6},
  // El archivo jugable tiene la bisagra en el hueco centrado en u=0.
  {kind:'fruit',x:-2.12,w:9.26,door:2.12,label:'MEGAFRUTA',base:'#50372a',ink:'#ffeed3',trim:0x432d24,
    shade:0x51382b,legend:'FRUTERÍA Y ALIMENTACIÓN     ·     SERVICIO A DOMICILIO'},
  {kind:'hardware',x:9,w:6,door:2.43,label:'Ferrokey',base:'#404149',ink:'#f3f5e8',trim:0x96948c,
    shade:0x44484a,legend:'F E R R E T E R Í A'},
  {kind:'lottery',x:15,w:3.71,door:2.21,label:'Loterías y Apuestas',base:'#ecece8',ink:'#19366a',trim:0x133978,
    shade:0x194484,legend:'Loterías y Apuestas   ·   El Cañaveral'},
  {kind:'pharmacy',x:18.71,w:6.05,door:2.46,half:1.095,label:'FARMACIA',base:'#b7c1bd',ink:'#f8fff8',trim:0xb6b8af}
].map(s=>({half:.83,...s,u:s.x-atlasStart}));

export function shopRow(){
  const group=new T.Group();
  group.position.set(-91.91,0,-54.65);
  group.rotation.y=-.601;
  return group;
}

export function ferrokeyStart(){
  const shop=shops.find(s=>s.label==='Ferrokey');
  const row=shopRow();
  const {x,z}=row.localToWorld(new T.Vector3(shop.x+shop.door,0,1.8));
  return {x,z,yaw:-row.rotation.y};
}

function atlas(ctx,rect){
  ctx.textAlign='center';
  let seed=25;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  rect('#363636',0,0,4096,450);
  // Exposed dark brick pier on the left of the hardware shop.
  rect('#797874',1914,0,186,450);
  const bricks=['#393738','#424041','#393a3b','#414142','#483f3f'];
  for(let i=0;i<65;i++)for(let j=0;j<9;j++){
    const start=1914+25*j-i%2*12;
    const a=Math.max(start,1914),b=Math.min(start+24.3,2100);
    if(b<=a)continue;
    rect(bricks[(i*3+j*j+7*i*j)%5],a,i*7,b-a,6.3);
    rect('#18161490',a,i*7,b-a,.94);
  }
  rect('#10101088',1959,151,95,142);
  rect('#2f312f',1964,150,86,138);
  rect('#c3cd34',1967,153,80,132);
  rect('#333632',1975,169,64,16);
  rect('#c3cd34',1978,173,58,8);
  for(let i=0;i<9;i++)rect('#52532b',1977,197+i*8,59-i%3*6,1.6);
  for(const shop of shops){
    const {kind,u,w,door,half,base,ink,label,shade,legend}=shop;
    const vet=kind==='vet',fruit=kind==='fruit',hardware=kind==='hardware',lottery=kind==='lottery',pharmacy=kind==='pharmacy';
    const width=w*100,mid=width/2;
    ctx.save();
    ctx.translate(u*100,0);
    rect(base,0,0,width,450);
    if(fruit)for(let y=0;y<450;y+=13){
      rect('#10090199',0,y,width,2);
      rect('#fff1d816',0,y+2,width,1);
    }
    const top=pharmacy?48:147;
    ctx.save();
    ctx.beginPath();
    ctx.rect(18,top,width-36,405-top);
    ctx.clip();
    rect(pharmacy?'#aab0a6':'#262523',0,top,width,420);
    // Warm ceiling strips, shelving, shallow shop displays and reflected street.
    for(let i=45;i<width;i+=120)rect('#fff4cd',i,top+23,66,4);
    const stock=pharmacy?['#deded1','#66a9b5','#daeac7','#b8c5d0']:
      fruit?['#b95228','#cb932b','#9d3431','#7c9f49']:['#cb9d36','#827b69','#b45237','#d5d7cb'];
    for(let y=240;y<405;y+=38){
      rect('#171b19',16,y,width-32,6);
      rect('#b4b1a2',16,y,width-32,2);
      if(fruit){
        for(let j=20;j<width;j+=80){
          for(let k=0;k<17;k++){
            ctx.fillStyle=stock[(Math.floor(j/80)+Math.floor(y/38)+k%2)%4];
            ctx.beginPath();
            ctx.arc(j+5+k%6*12+rand()*3,y-5-Math.floor(k/6)*8+rand()*4,5+rand()*2,0,Math.PI*2);
            ctx.fill();
          }
          rect('#9e7043',j,y-8,76,8);
          rect('#fff5ca',j+24,y-12,18,10);
        }
        continue;
      }
      for(let j=18;j<width;j+=10){
        const h=12+rand()*19;
        rect(stock[Math.floor(rand()*4)],j,y-h,9,h);
        rect('#ffffff6b',j,y-h+3,9,3);
      }
    }
    const glaze=ctx.createLinearGradient(0,top,0,405);
    glaze.addColorStop(0,'#1c292cd9');
    glaze.addColorStop(.52,'#30444875');
    glaze.addColorStop(1,'#111819be');
    rect(glaze,0,top,width,425);
    for(let j=0;j<width;j+=92){
      const y=top+46+rand()*18;
      rect('#c9dfed2e',j,y,88,102);
      for(let k=0;k<4;k++)rect('#17202647',j+6,y+8+23*k,74,10);
    }
    if(vet){
      rect(base,0,top,width,405-top);
      for(let j=18;j<396;j+=21)for(let k=top;k<405;k+=21){
        rect('#425557',j,k,20,20);
        rect('#96a7a5',j+3,k+3,16,15);
        rect('#dce2e0',j+3,k+3,10,2);
      }
      rect('#728785',719,top,187,258);
      rect('#a5b8bc',726,top+7,173,244);
      ctx.fillStyle='#426851';ctx.font='bold 20px system-ui';ctx.fillText('Mosco Mutua',813,201,146);
      rect('#485754',419,218,58,87);
      rect('#eeeae0',421,220,54,83);
      rect('#33765a',432,231,32,5);
      for(let j=0;j<6;j++)rect('#5a6762',428,244+j*8,34+j%3*3,2);
      rect('#171b19',636,251,19,32);
      rect('#687e75',640,256,11,6);
    }
    if(pharmacy){
      // Estantes claros y mostrador detrás del paño derecho.
      for(let y=222;y<400;y+=38)rect('#edf3ebad',364,y+17,230,4);
      rect('#e8e7db',382,323,193,52);
      rect('#80a899',382,327,193,5);
      rect('#354341',494,298,42,25);
      rect('#e6f4f591',383,195,192,180);
    }
    if(lottery){
      rect('#162348',24,194,108,199);
      ctx.fillStyle='white';ctx.font='bold 25px system-ui';ctx.fillText('LOTERÍAS',78,264,100);
      // No se ha verificado el número en el escaparate.
      for(let i=0;i<5;i++)rect(['#3985bb','#e96145','#eacd55','#72a657','#3985bb'][i],42+15*i,296,11,38);
      rect('#e6e9e1',308,193,44,170);
      for(let i=0;i<4;i++)rect('#25568e',311,204+i*38,38,10);
    }
    ctx.restore();
    // Only the archive has a playable door. No false handle behind it.
    const d=door*100,r=half*100;
    rect('#172121',d-r,172,2*r,278);
    if(!fruit){
      rect('#324144',d-r+5,183,2*r-10,255);
      rect('#728787',d-r+5,217,2*r-10,65);
      rect('#222c2d',d-r+5,371,2*r-10,67);
      rect('#cfdcd94d',d-r+5,290,2*r-10,7);
    }
    if(lottery){
      rect('#add1dc',d-72,191,144,177);
      rect('#284666',d-66,207,132,94);
      for(let j=0;j<2;j++)rect('#a9c2c8',d-61+j*64,214,58,81);
      rect('#f1ece2',d-72,299,144,11);
      rect('#194484',d-72,310,144,57);
      rect('#dae9eb77',d-72,195,59,228);
    }
    if(pharmacy){
      // 1-001 y 1-002. Vidrio superior sobre el acceso, vinilos en el
      // escaparate estrecho y rótulo solo sobre el escaparate derecho.
      rect('#38453f',137,46,218,62);
      rect('#a4b3b0',146,52,198,50);
      rect('#b7c1bd',137,108,218,65);
      rect('#27332f',365,48,222,84);
      rect('#315585',30,170,89,52);
      rect('#f1ece2',33,225,83,153);
      for(let j=0;j<7;j++)rect('#86a5a1',39,237+j*14,69-j%3*8,5);
      for(let i=0;i<5;i++)for(let j=0;j<4;j++){
        ctx.fillStyle=(i+j)%3?'#af282b':'#f1e8de';
        ctx.beginPath();ctx.arc(462+i*14,145+j*14,8,0,Math.PI*2);ctx.fill();
      }
    }
    ctx.fillStyle=ink;
    if(vet){
      ctx.font='800 52px system-ui';ctx.fillText('Mascotiti',229,86,328);
      ctx.font='bold 33px system-ui';ctx.fillText('Hospital Veterinario',594,78,349);
      ctx.fillText('24 H',594,117);
    }else if(pharmacy){
      ctx.font='800 64px system-ui';ctx.fillText(label,476,110,211);
    }else{
      ctx.font='bold 42px system-ui';
      ctx.fillText(label,hardware?mid-66:mid,95,hardware?250:width-46);
    }
    if(hardware){
      ctx.font='600 25px system-ui';
      ctx.fillText('El Cañaveral',431,94,153);
      ctx.font='bold 14px system-ui';
      ctx.fillText('FERRETERÍA    HERRAMIENTAS    MENAJE    JARDÍN',mid,128,425);
      rect('#d3dd27',0,103,width,6);
    }
    if(legend){
      rect('#'+shade.toString(16).padStart(6,'0'),0,460,width,52);
      ctx.fillStyle='#fffcf2';
      ctx.font='bold 36px system-ui';
      ctx.fillText(legend,mid,500,width-40);
    }
    ctx.restore();
  }
  // The spare strip on the right holds the three projecting signs.
  rect('#173c32',3900,0,192,192);
  for(let i=0;i<32;i++)for(let j=0;j<32;j++){
    if((i<10||i>=22)&&(j<10||j>=22))continue;
    rect('#47ff89',3901+i*6,1+j*6,5,5);
  }
  rect('#f6f5eb',3900,192,192,150);
  for(let i=0;i<5;i++)rect(['#24568a','#e96145','#eacd55','#72a657','#24568a'][i],3964+13*i,213,11,45);
  ctx.fillStyle='#153777';
  ctx.font='bold 34px system-ui';
  ctx.fillText('Loterías',3996,308,174);
  rect('#303137',3900,342,192,170);
  rect('#d3dd27',3938,385,116,95);
  rect('#d3dd27',3967,366,58,25);
  rect('#303137',3950,397,92,71);
  rect('#343238',3788,0,112,414);
  for(let i=0;i<59;i++){
    rect('#aaa89d',3788,i*7,112,1);
    for(let j=0;j<4;j++)rect('#aaa89d',3788+25*j+i%2*12,i*7,1,7);
  }
}

// El frente actual se detiene en el tabique de Loterías. La panorámica
// anterior solo orienta el tipo de toldo. Las secciones son aproximadas.
function hardwareSign(group,paint,center,width){
  // Dos planos del mismo rótulo en una sola llamada, en lugar del faldón
  // anterior. Margen para que el filtrado no arrastre letras entre bandas.
  const mat=paint(1536,288,(ctx,rect)=>{
    const face=ctx.createLinearGradient(0,0,0,218);
    face.addColorStop(0,'#1c1e23');
    face.addColorStop(.26,'#383940');
    face.addColorStop(1,'#202229');
    rect(face,0,0,1536,224);
    rect('#c7d52d',160,77,117,86);
    rect('#c7d52d',193,61,51,17);
    rect('#31333b',172,89,93,62);
    ctx.textAlign='left';
    ctx.fillStyle='#f9faf3';
    ctx.shadowColor='#080a10';
    ctx.shadowOffsetY=5;
    ctx.shadowBlur=4;
    ctx.font='800 125px system-ui';
    ctx.fillText('Ferrokey',306,153,627);
    ctx.font='500 65px system-ui';
    ctx.fillText('El Cañaveral',956,149,435);
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    rect('#303336',0,224,1536,64);
    for(let i=0;i<1536;i+=6)rect('#ffffff0b',i,224,2,64);
    ctx.font='bold 47px system-ui';
    ctx.fillStyle='#fffef6';
    ctx.textAlign='center';
    ctx.fillText('F E R R E T E R Í A',768,274);
  });
  const g=new T.PlaneGeometry(width-.04,1,1,3);
  const {position,uv}=g.attributes;
  const rows=[[4.088,.269,3],[3.307,.269,219],[3.084,1.076,227],[2.857,1.076,285]];
  for(let i=0;i<position.count;i++){
    const [y,z,v]=rows[i>>1];
    position.setY(i,y);
    position.setZ(i,z);
    uv.setY(i,1-v/288);
  }
  g.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]);
  const sign=new T.Mesh(g,mat);
  sign.position.x=center;
  group.add(sign);
}

// Tapajuntas, gomas y recercados en el lote existente de carpinterías.
// No cerrar el vano central ni marcar estas piezas como vidrio de vivienda.
function shopTrim(add,{x,w,door,half,kind,trim},top){
  const axis=x+door,mid=x+w/2;
  for(const [a,b] of [[x+.18,axis-half],[axis+half,x+w-.18]]){
    const c=(a+b)/2;
    add(c,.234,.071,b-a,.335,.085,kind==='hardware'?0x34363a:trim);
    add(c,.392,.123,b-a,.026,.153,0x353639);
    add(c,.468,.182,b-a,.018,.105,0xc0c1ba);
    add(c,.072,.118,b-a,.076,.044,0x26292a);
    for(const s of [-1,1]){
      const u=c+s*((b-a)/2-.046);
      add(u,(top+.47)/2,.094,.035,top-.47,.04,0x202426);
      add(u+s*.029,(top+.47)/2,.16,.012,top-.47,.014,0xb5b6b1);
    }
    add(c,top-.054,.097,b-a,.062,.054,0x25282c);
  }
  add(axis,2.669,.144,2*half,.045,.093,0x292c2c);
  add(axis,2.746,.191,2*half,.023,.023,0xc5c4ba);
  for(const side of [-1,1]){
    const u=axis+side*(half-.048);
    add(u,1.398,.153,.022,2.54,.063,0x292a2c);
    add(u+side*.066,1.398,.189,.013,2.54,.013,0xb3b6b4);
  }
  if(kind==='pharmacy')return;
  const edge=kind==='hardware'?0xc5d922:0xced8e2;
  add(mid,2.844,1.055,w-.028,.026,.053,edge);
  add(mid,3.094,1.045,w-.02,.018,.075,0x22252c);
  for(const s of [-1,1]){
    const u=mid+s*(w/2-.17);
    add(u,3.071,.535,.05,.046,1.037,0x8e9293,.115);
    add(u,3.11,.141,.09,.227,.157,0x42484a);
    add(u,3.044,.96,.092,.084,.085,0x686b6a);
    add(u+s*.15,2.967,1.04,.022,.26,.073,0x292e31);
  }
  if(kind==='hardware'){
    add(mid,3.7,.214,w-.03,.81,.101,0x1d2123);
    add(mid,3.311,.273,w-.03,.027,.039,edge);
    add(mid,4.099,.245,w-.016,.028,.097,0x494a48);
  }
}

export function storefronts(group,parts,paint,entrance=null){
  group.userData.shops=shops.map(({kind,x,door,label,w,trim})=>({kind,door,w,trim,
    name:kind==='vet'?'Veterinario':kind==='lottery'?'Loterías':label,point:new T.Vector3(x+door,0,.03)
  }));
  group.userData.shops.unshift({...barRoom,point:new T.Vector3(-20.52,0,.05)});
  const material=paint(4096,512,atlas);
  const hardware=shops.find(s=>s.label==='Ferrokey');
  if(!entrance)hardwareDisplay(material,hardware);
  function face(x,y,z,w,h,u,v,pw,ph,segments=1){
    const g=new T.PlaneGeometry(w,h,segments,segments>1?3:1),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,(u+uv.getX(i)*pw)/4096,1-(v+(1-uv.getY(i))*ph)/512);
    const mesh=new T.Mesh(g,material);
    // Anclar rótulo y soporte a la misma rasante, incluso por encima de 2,8 m.
    g.translate(0,y,0);
    mesh.position.set(x,0,z);
    group.add(mesh);
    return mesh;
  }
  if(entrance){
    // Escena de prueba R11. Cortar solo el hueco de la ferretería en el atlas.
    const {x,w,door}=hardware, d=x+door;
    const piece=(a,b,bottom,top)=>face((a+b)/2,(bottom+top)/2,.025,b-a,top-bottom,
      (a-atlasStart)*100,(4.5-top)*100,(b-a)*100,(top-bottom)*100);
    piece(atlasStart,x+.18,0,4.5);
    piece(x+w-.18,24.76,0,4.5);
    piece(x+.18,x+w-.18,3.02,4.5);
    piece(x+.18,d-.83,0,.435);
    piece(d+.83,x+w-.18,0,.435);
    entrance(hardware);
  }else{
    const panel=face(6.38,2.25,.025,36.76,4.5,0,0,3676,450,40);
    panel.userData.storefront=true;
  }
  const add=(...p)=>parts.push(p);
  if(entrance)for(let i=0;i<8;i++)add(6.38,4.13+i*.05,.088,36.76,.027,.145,0xa6a7a4);
  add(8.07,.712,.066,.927,.69,.066,0x3e4143);
  for(let i=0;i<9;i++)add(8.07,.44+i*.068,.065,.84,.042,.087,0xa7aaa8);
  for(const {kind,x,u,w,trim,door,half,shade} of shops){
    const center=x+w/2,d=x+door;
    const top=kind==='pharmacy'?3.94:3.02;
    if(['hardware','lottery','pharmacy'].includes(kind))shopTrim(add,{kind,x,w,door,half,trim},top);
    if(kind==='vet'){
      add(d,2.95,.104,1.22,.35,.15,0x646563);
      for(const u of [x+3.99,x+7.13])add(u,1.68,.105,.065,2.6,.118,trim);
    }
    if(kind==='hardware')for(let i=0;i<6;i++)add(d,2.794+i*.037,.075,1.58,.021,.075,0xa9aba9);
    for(const [a,b] of [[x+.18,d-half],[d+half,x+w-.18]]){
      const n=kind==='vet'||kind==='lottery'||kind==='pharmacy'?1:Math.max(1,Math.ceil((b-a)/1.65));
      for(let i=0;i<=n;i++)add(a+(b-a)*i/n,(top+.45)/2,.094,.058,top-.45,.125,trim);
      add((a+b)/2,.435,.115,b-a,.075,.19,trim);
    }
    if(kind==='pharmacy'){
      add(d,3.075,.193,2*half,.51,.156,trim);
      for(const s of [-1,1])add(d+s*half,3.35,.203,.087,1.24,.15,trim);
    }else add(center,top,.09,w-.28,.069,.12,trim);
    if(kind!=='fruit'){
      for(const s of [-1,1]){
        add(d+s*(half-.013),1.43,.107,.079,2.68,.16,trim);
        if(kind!=='vet'&&(!entrance||x!==hardware.x))add(d+s*.085,1.15,.149,.025,.5,.049,0xb6b7b0);
      }
      if(kind==='vet')add(d+.44,1.15,.149,.025,.5,.049,0xb6b7b0);
      else if(!entrance||x!==hardware.x)add(d,1.43,.093,.045,2.65,.115,trim);
      add(d,2.745,.102,2*half+.06,.1,.15,trim);
    }
    if(shade){
      add(center,3.185,.53,w-.03,.077,1.05,shade,.18);
      add(center,2.966,1.04,w-.03,.255,.059,shade);
      if(kind==='hardware')hardwareSign(group,paint,center,w);
      else face(center,2.966,1.073,w-.04,.25,u*100,461,w*100,50);
      for(const s of [-1,1])add(center+s*(w/2-.17),3.12,.46,.042,.045,.93,0x939597,.22);
    }
  }
  add(17.21,.132,.43,1.86,.015,.76,0xb62426);
  face(25.85,2.06,.285,2.18,3.97,3789,1,110,397);
  for(const [x,y,z,w,h,color,v,pixels] of [
    [8.07,3.52,.62,.68,.62,0x303137,342,170],
    [18.58,3.6,.68,.78,.62,0x19366a,192,150],
    [26.48,3.8,1.47,1,1,0x273b34,0,192]
  ]){
    add(x,y,z/2,.085,.095,z,0x494848);
    function blade(a,b,left,top,pw,ph){
      add(x,y,z,.135,b+.04,a+.04,color);
      for(const side of [-1,1]){
        const mesh=face(x+side*(b===1?.073:.07),y,z,a,b,3900+left,v+top,pw,ph);
        mesh.rotation.y=side*Math.PI/2;
      }
    }
    if(v)blade(w,h,0,0,192,pixels);
    else{
      blade(1,.375,0,60,192,72);
      blade(.375,1,60,0,72,192);
    }
  }
}
