import * as T from 'three';

// Fronts in street metres. Canvas and joinery share the opening axes.
// Set the archive opening explicitly so the interactive leaf swings freely.
const shops=[
  {x:-15,w:10,door:5.35,label:'Hospital Veterinario   24 H',base:'#edece5',ink:'#298560',trim:0xcacbc6},
  {x:-5,w:10,door:5,label:'MEGAFRUTA',base:'#50372a',ink:'#ffeed3',trim:0x432d24,
    shade:0x51382b,legend:'FRUTERÍA Y ALIMENTACIÓN     ·     SERVICIO A DOMICILIO'},
  {x:6,w:6,door:2.43,label:'Ferrokey',base:'#404149',ink:'#f3f5e8',trim:0x96948c,
    shade:0x44484a,legend:'F E R R E T E R Í A'},
  {x:12,w:5,door:2.93,label:'Loterías y Apuestas',base:'#ecece8',ink:'#19366a',trim:0x133978,
    shade:0x194484,legend:'Loterías y Apuestas   ·   El Cañaveral'},
  {x:17,w:7,door:2.48,label:'FARMACIA',base:'#b7c1bd',ink:'#f8fff8',trim:0xb6b8af}
];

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
  return {x,z,yaw:Math.PI-row.rotation.y};
}

function atlas(ctx,rect){
  ctx.textAlign='center';
  let seed=25;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  rect('#363636',0,0,4096,450);
  // Exposed dark brick pier on the left of the hardware shop.
  for(let i=0;i<64;i++){
    rect('#bcb7a9',2000,i*7,100,1);
    for(let j=0;j<4;j++)rect('#bcb7a9',2000+25*j+i%2*12,i*7,1,7);
  }
  rect('#cbd824',2011,155,78,130);
  rect('#494636',2020,172,60,8);
  for(let i=0;i<8;i++)rect('#626323',2020,197+i*8,54-i%3*6,2);
  for(const shop of shops){
    const {x,w,door,base,ink,label,shade,legend}=shop;
    const vet=x===-15,fruit=x===-5,hardware=x===6,lottery=x===12,pharmacy=x===17;
    const width=w*100,mid=width/2;
    ctx.save();
    ctx.translate((x+15)*100,0);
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
      rect('#a9d1cce8',0,top,width,405-top);
      for(let j=18;j<404;j+=21)for(let k=top;k<405;k+=21){
        rect('#425557',j,k,20,20);
        rect('#96a7a5',j+3,k+3,16,15);
        rect('#dce2e0',j+3,k+3,10,2);
      }
      ctx.fillStyle=ink;ctx.font='bold 33px system-ui';ctx.fillText('Mosco Mutua',800,250,265);
    }
    if(lottery){
      rect('#162348',37,194,138,199);
      ctx.fillStyle='white';ctx.font='bold 25px system-ui';ctx.fillText('LOTERÍAS',106,264,120);
      ctx.font='bold 58px system-ui';ctx.fillText('25',106,339);
    }
    ctx.restore();
    // Only the archive has a playable door. No false handle behind it.
    const d=door*100;
    rect('#172121',d-83,172,166,278);
    if(!fruit){
      rect('#324144',d-78,183,156,255);
      rect('#728787',d-78,217,156,65);
      rect('#222c2d',d-78,371,156,67);
      rect('#cfdcd94d',d-78,290,156,7);
    }
    if(pharmacy)rect('#547268bc',0,38,width,104);
    ctx.fillStyle=ink;
    ctx.font=pharmacy?'800 72px system-ui':'bold 42px system-ui';
    ctx.fillText(label,hardware?mid-66:mid,pharmacy?115:95,hardware?250:width-46);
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
  rect('#fbfafa',3620,456,270,54);
  rect('#1f3864',3623,459,264,48);
  ctx.fillStyle='#fff';
  ctx.font='bold 21px system-ui';
  ctx.fillText('AVENIDA DE',3755,479);
  ctx.fillText('MIGUEL DELIBES',3755,501);
}

export function storefronts(group,parts,paint){
  group.userData.shops=shops.map(({x,door,label})=>({
    name:x===-15?'Veterinario':x===12?'Loterías':label,point:new T.Vector3(x+door,0,.03)
  }));
  group.userData.shops.unshift({name:'Galerna',point:new T.Vector3(-24,0,.05)});
  const material=paint(4096,512,atlas);
  function face(x,y,z,w,h,u,v,pw,ph){
    const g=new T.PlaneGeometry(w,h),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++)uv.setXY(i,(u+uv.getX(i)*pw)/4096,1-(v+(1-uv.getY(i))*ph)/512);
    const mesh=new T.Mesh(g,material);
    mesh.position.set(x,y,z);
    group.add(mesh);
    return mesh;
  }
  face(4.5,2.25,.025,39,4.5,0,0,3900,450);
  const add=(...p)=>parts.push(p);
  for(let i=0;i<8;i++)add(4.5,4.13+i*.05,.088,39,.027,.145,0xa6a7a4);
  for(let i=0;i<9;i++)add(5.5,.44+i*.068,.065,.84,.042,.087,0xa7aaa8);
  for(const {x,w,trim,door,shade} of shops){
    const center=x+w/2,d=x+door;
    const top=x===17?3.04:3.02;
    if(x===6)for(let i=0;i<6;i++)add(d,2.794+i*.037,.075,1.58,.021,.075,0xa9aba9);
    for(const [a,b] of [[x+.18,d-.83],[d+.83,x+w-.18]]){
      const n=x===-15||x===12?1:Math.max(1,Math.ceil((b-a)/1.65));
      for(let i=0;i<=n;i++)add(a+(b-a)*i/n,(top+.45)/2,.094,.058,top-.45,.125,trim);
      add((a+b)/2,.435,.115,b-a,.075,.19,trim);
    }
    add(center,top,.09,w-.28,.069,.12,trim);
    if(x!==-5){
      for(const s of [-1,1]){
        add(d+s*.817,1.43,.107,.079,2.68,.16,trim);
        add(d+s*.085,1.15,.149,.025,.5,.049,0xb6b7b0);
      }
      add(d,1.43,.093,.045,2.65,.115,trim);
      add(d,2.745,.102,1.72,.1,.15,trim);
    }
    if(shade){
      add(center,3.185,.53,w-.03,.077,1.05,shade,.18);
      add(center,2.966,1.04,w-.03,.255,.059,shade);
      face(center,2.966,1.073,w-.04,.25,(x+15)*100,461,w*100,50);
      for(const s of [-1,1])add(center+s*(w/2-.17),3.12,.46,.042,.045,.93,0x939597,.22);
    }
  }
  add(14.93,.132,.43,1.86,.015,.76,0xb62426);
  add(23.44,2.06,.165,1.12,3.97,.11,0x393a3b);
  face(23.44,2.06,.225,1.12,3.97,3789,1,110,397);
  add(23.29,4.78,.115,1.31,.28,.2,0xd1cdc3);
  face(23.29,4.78,.22,1.3,.26,3620,456,270,54);
  add(23.43,1.47,.23,.7,1.19,.08,0x474a4a);
  for(let i=0;i<18;i++)add(23.43,.93+i*.064,.29,.69,.038,.07,0xa7aaa8);
  for(const [x,y,z,w,h,color,v,pixels] of [
    [5.51,3.52,.62,.68,.62,0x303137,342,170],
    [16.87,3.6,.68,.78,.62,0x19366a,192,150],
    [23.55,3.31,.91,1,1,0x273b34,0,192]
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
