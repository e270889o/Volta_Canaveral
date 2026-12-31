// Keep the cadastral meshes for the height plan. In both 3D views imperio.js
// replaces only these wings, leaving the neighbouring parcels untouched.
function residentialPlot(w,e,n,s) {
  return (n>99 && s<150 && ((w>-70 && e<-14) || (w>-113 && e<-93))) ||
    (n>165 && s<197 && w>-114 && e<30) ||
    (n>209 && s<239 && w>-114 && e<30);
}
import { wallMaterial } from './daylight.js';
import { shopRow, storefronts } from './shops.js';
import * as T from 'three';

export function paint(w,h,draw) {
  const canvas = document.createElement('canvas');
  canvas.width=w; canvas.height=h;
  const ctx=canvas.getContext('2d');
  draw(ctx,(color,x,y,width,height)=>{
    ctx.fillStyle=color;
    ctx.fillRect(x,y,width,height);
  });
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=T.RepeatWrapping;
  map.anisotropy=4;
  return wallMaterial({map});
}

// One repeated bay per 3–4 m. The lower 128 pixels are the street frontage.
function facade(base,brick) {
  return paint(128,1024,(ctx,rect)=>{
    rect(base,0,0,128,1024);
    if (brick) {
      for (let y=0;y<896;y+=4) {
        rect('#ffffff33',0,y,128,.6);
        for(let x=(y%8?6:0);x<128;x+=12) rect('#ffffff30',x,y,.6,4);
      }
    }
    for(let i=0;i<8;i++){
      const y=112*i;
      rect('#0002',0,y,128,5);
      rect('#fff8',0,y,128,2);
      rect('#0003',26,y+25,81,68);
      rect('#353e41',24,y+22,80,68);
      const glass=ctx.createLinearGradient(0,y+25,0,y+88);
      glass.addColorStop(0,'#1d3341'); glass.addColorStop(.58,'#688290'); glass.addColorStop(1,'#b1c9ca');
      rect(glass,28,y+26,72,60);
      rect('#35464b',62,y+25,4,62);
      const blind=[12,25,5,39][i%4];
      rect('#d4cbbd',27,y+23,74,blind);
      for(let j=2;j<blind;j+=3) rect('#0002',27,y+23+j,74,.7);
      rect('#eee6db',20,y+89,88,4);
      rect('#0003',20,y+93,88,3);
    }
    rect('#c2b9a9',0,896,128,128);
    rect('#343f43',7,925,114,94);
    rect('#1f3036',11,929,106,84);
    rect('#59737b',11,932,106,32);
    rect('#425960',11,964,106,41);
    rect('#293436',62,928,4,86);
    rect('#16282e',0,898,128,24);
    rect('#0004',0,922,128,6);
    rect('#696968',0,1019,128,5);
  });
}

export function fronts() {
  const side=color=>paint(128,1024,(_,rect)=>{
    rect(color,0,0,128,1024);
    for(let i=0;i<8;i++){
      const y=112*i+34;
      rect('#25262a',30,y,68,48);
      rect('#737f82',34,y+10,60,34);
      rect('#272a2e',62,y+10,4,34);
      rect('#36353a',33,y+2,62,i%3===0?36:8);
    }
    rect('#353639',0,896,128,128);
  });
  const graphite=side('#484348'), white=side('#f4f3ef');
  const sand=side('#cfb898');
  const plinth=wallMaterial({color:0x353639});
  const base=wallMaterial({color:0x484348});
  const roofs=wallMaterial({color:0xbcb8af});
  const styles=[facade('#e8e1d3',false),facade('#b87958',true),facade('#99604f',true)];
  const plain=wallMaterial({color:0xd3cabb});
  // [west, east, north, south, side finish, plain street face, roof, base]
  const parcels=[
    [-112,-45,53,86,graphite,true,base,base],[-34,30,53,86,white,true,base],
    [-111,-51,-28,-1.5,white],[57,117,55,82,styles[0],true],
    [136,196,-29,-1,white],[136,196,55,82,white],
    [213,279,-28,0,sand],[213,274,55,83,white],
    [292,353,-29,-1,white],[292,353,55,76,sand]
  ];
  return (mesh,plot,outline)=>{
    // The local plot index can change when cells are regenerated. Match the
    // entire footprint to the blocks in the same frame as avenue.js.
    let west=Infinity,east=-Infinity,north=Infinity,south=-Infinity;
    for(let i=0;i<outline.length;i+=2){
      const x=outline[i]+92.79,z=outline[i+1]+53.374;
      const u=.825*x+.565*z,v=.825*z-.565*x;
      west=Math.min(west,u);east=Math.max(east,u);
      north=Math.min(north,v);south=Math.max(south,v);
    }
    if(residentialPlot(west,east,north,south)){
      return active=>{mesh.visible=!active;};
    }
    const parcel=parcels.find(([w,e,n,s])=>west>=w && east<=e && north>=n && south<=s);
    const g=mesh.geometry, {position,uv}=g.attributes;
    const height=mesh.userData.height-mesh.position.y;
    const top=(128+112*Math.max(0,Math.round((height-5.6)/2.95)))/1024;
    const groups=g.groups.filter(group=>group.materialIndex===1);
    for(const {start,count} of groups) {
      for(let k=start;k<start+count;k+=6){
        const x=position.getX(k), z=position.getZ(k);
        const distance=j=>Math.hypot(position.getX(j)-x,position.getZ(j)-z);
        const width=distance(k+1);
        // Keep narrow returns and the street face behind the custom bays solid.
        const behindBays=parcel?.[5] && (z+53.374)*.825-(x+92.79)*.565<57 &&
          (position.getZ(k+1)+53.374)*.825-(position.getX(k+1)+92.79)*.565<57;
        if((parcel && width<2.5) || behindBays) {
          for(let j=k;j<k+6;j++) uv.setXY(j,0,position.getY(j)/height*top);
          continue;
        }
        const bays=Math.max(1,Math.round(width/3.6));
        for(let j=k;j<k+6;j++) uv.setXY(j,distance(j)>.5*width?bays:0,position.getY(j)/height*top);
      }
    }
    const overview=mesh.material;
    const [,,,,finish,,roof=roofs,ground=plinth]=parcel??[];
    const street=parcel
      ? [roof,height<5?ground:finish]
      : [roofs,height<3?plain:styles[plot%styles.length]];
    return active=>{mesh.material=active?street:overview;};
  };
}

// One shared shopfront texture along the wall at No. 25. Leave the archive clear.
export function shops25() {
  const group=shopRow();
  const parts=[];
  storefronts(group,parts,paint);
  const galerna=paint(1024,320,(ctx,rect)=>{
    rect('#e4d8c6',0,0,1024,320);
    ctx.textAlign='center';
    ctx.fillStyle='#fffbec';
    ctx.font='bold 30px Georgia';
    for(const [i,name] of ['RESTAURANTE','GALERNA','CERVECERÍA'].entries()) {
      const x=12+i*339;
      rect('#543e34',x,5,316,310);
      const glass=ctx.createLinearGradient(0,75,0,310);
      glass.addColorStop(0,'#a9b5b1');
      glass.addColorStop(.4,'#374041');
      glass.addColorStop(1,'#68605a');
      rect(glass,x+6,72,304,237);
      for(let j=0;j<3;j++){
        const u=x+18+j*98;
        rect('#c2d7dd55',u,122,88,56);
        for(let k=0;k<3;k++)rect('#242e3380',u+5,128+k*16,79,6);
        rect('#322818',u+33,227,6,71);
        rect('#b79869',u,221,74,7);
        rect('#32261b',u+58,211,4,91);
        rect('#765238',u+52,212,33,23);
        rect('#23241e',u+7,80,2,27);
        rect('#ffdeb1',u,106,16,5);
      }
      if(i===1) {
        for(let j=1;j<5;j++)rect('#3d312d',x+4+j*62,72,4,237);
        for(let k=1;k<4;k++)rect('#3d312d',x+6,70+k*60,304,4);
        rect('#34241f',x+8,78,178,242);
        rect('#72513c',x+15,84,163,236);
        for(let j=0;j<13;j++)rect('#aa806052',x+15+j*12,84,2,236);
        rect('#90b0bb45',x+16,85,155,234);
        rect('#b1a395',x+16,296,156,24);
        rect('#b89465',x+160,188,4,43);
      }
      ctx.fillStyle='#f0e2d3';
      ctx.fillText(name,x+158,47,290);
    }
  });
  const restaurant=new T.Mesh(new T.PlaneGeometry(13.45,4.05),galerna);
  restaurant.position.set(-23.1,2.15,.05);
  group.add(restaurant);
  const legends=paint(1536,64,(ctx,rect)=>{
    rect('#6e5346',0,0,1536,64);
    ctx.fillStyle='#ffefd7';ctx.font='bold 41px Georgia';ctx.textAlign='center';
    ['CERVECERÍA','GALERNA','RESTAURANTE'].forEach((name,i)=>ctx.fillText(name,i*512+256,48,470));
  });
  for(const [i,x] of [-27.55,-23.1,-18.65].entries()) {
    parts.push([x,3.45,.38,4.08,.085,.75,0x684d40,.18],[x,3.27,.73,4.08,.23,.08,0x785a4c]);
    const g=new T.PlaneGeometry(4.05,.23),uv=g.attributes.uv;
    for(let n=0;n<uv.count;n++)uv.setX(n,(i+uv.getX(n))/3);
    const banner=new T.Mesh(g,legends);
    banner.position.set(x,3.27,.78);
    group.add(banner);
    for(const y of [.24,1,1.76,2.52,3.21]){
      if(i!==1)parts.push([x,y,.11,4.04,.048,.095,0x49312b]);
    }
    if(i!==1)for(let k=0;k<=5;k++)parts.push([x+(k-2.5)*.81,1.74,.11,.053,3,.105,0x49312b]);
    parts.push([x-2.22,2.4,.15,.19,.62,.22,0xe3ccaa]);
    for(const y of [2.08,2.72])parts.push([x-2.22,y,.15,.24,.055,.26,0x49312b]);
  }
  parts.push([-15.7,2.1,.03,1.38,4.2,.11,0x424044]);
  for(let i=0;i<8;i++)parts.push([-22.46,4.13+i*.05,.088,14.9,.027,.145,0xa6a7a4]);
  for(let i=0;i<12;i++)parts.push([-15.7,.3+i*.068,.12,1.22,.04,.08,0x919999]);
  const trim=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  parts.forEach(([x,y,z,w,h,d,color,rx=0],i)=>{
    trim.setMatrixAt(i,new T.Matrix4().makeRotationX(rx).scale(new T.Vector3(w,h,d)).setPosition(x,y,z));
    trim.setColorAt(i,new T.Color(color));
  });
  group.add(trim);
  return group;
}
