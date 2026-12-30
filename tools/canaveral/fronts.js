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
  return new T.MeshLambertMaterial({map});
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
  const plinth=new T.MeshLambertMaterial({color:0x353639});
  const base=new T.MeshLambertMaterial({color:0x484348});
  const roofs=new T.MeshLambertMaterial({color:0xbcb8af});
  const styles=[facade('#e8e1d3',false),facade('#b87958',true),facade('#99604f',true)];
  const plain=new T.MeshLambertMaterial({color:0xd3cabb});
  return (mesh,plot,outline)=>{
    // The local plot index can change when cells are regenerated. Match the
    // entire footprint to the two blocks in the same frame as avenue.js.
    let redpiso=true,elias=true;
    for(let i=0;i<outline.length;i+=2){
      const x=outline[i]+92.79,z=outline[i+1]+53.374;
      const u=.825*x+.565*z,v=.825*z-.565*x;
      if(u < -112 || u > -45 || v < 53 || v > 86) redpiso=false;
      if(u < -34 || u > 30 || v < 53 || v > 86) elias=false;
      if(!redpiso && !elias) break;
    }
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
        if((redpiso || elias) && (width<2.5 || (z+53.374)*.825-(x+92.79)*.565<57 &&
          (position.getZ(k+1)+53.374)*.825-(position.getX(k+1)+92.79)*.565<57)) {
          for(let j=k;j<k+6;j++) uv.setXY(j,0,position.getY(j)/height*top);
          continue;
        }
        const bays=Math.max(1,Math.round(width/3.6));
        for(let j=k;j<k+6;j++) uv.setXY(j,distance(j)>.5*width?bays:0,position.getY(j)/height*top);
      }
    }
    const overview=mesh.material;
    const street=redpiso ? [base,height<5?base:graphite] :
      elias ? [base,height<5?plinth:white] :
      [roofs,height<3?plain:styles[plot%styles.length]];
    return active=>{mesh.material=active?street:overview;};
  };
}

// One shared shopfront texture along the wall at No. 25. Leave the archive clear.
export function shops25() {
  const group=new T.Group();
  group.position.set(-91.91,0,-54.65);
  group.rotation.y=-.601;
  const shops=[
    [-15,-5,'Hospital Veterinario 24 H','#e6eeed','#207955'],
    [-5,5,'MEGAFRUTA','#493328','#fff8dd'],
    [6,12,'Ferrokey   El Cañaveral','#383942','#ebeb54'],
    [12,17,'Loterías y Apuestas','#163d83','#ffffff'],
    [17,24,'FARMACIA','#e7e9e3','#278e5c']
  ];
  const material=paint(2048,256,(ctx,rect)=>{
    rect('#38383a',0,0,2048,256);
    for(let i=0;i<8;i++) rect('#afb1b0',0,i*3,2048,1.3);
    ctx.textAlign='center';
    for(const [a,b,name,base,ink] of shops) {
      const x=(a+15)*52,w=(b-a)*52;
      rect(base,x,25,w,231);
      if(a===-5) for(let j=25;j<256;j+=8) rect('#211814',x,j,w,1);
      const glass=ctx.createLinearGradient(0,83,0,240);
      glass.addColorStop(0,'#192324');
      glass.addColorStop(.55,a===-15?'#a1c3c4':'#536367');
      glass.addColorStop(1,'#243436');
      rect(glass,x+10,81,w-20,157);
      for(let j=12;j<w-15;j+=62) rect('#202c32',x+j,81,4,157);
      const door=x+w*.34;
      rect('#212628',door-4,83,86,173);
      rect(glass,door,89,78,167);
      rect('#a3a6a4',door+37,89,3,167);
      rect('#c2c2bf',door+42,166,3,30);
      if(a===6) rect('#c4cb25',x,70,w,6);
      ctx.font='bold 30px system-ui';
      ctx.fillStyle=ink;
      ctx.fillText(name,x+w/2,59,w-20);
    }
  });
  const wall=new T.Mesh(new T.PlaneGeometry(2048/52,4.5),material);
  wall.position.set(1024/52-15,2.25,.025);
  group.add(wall);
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
      for(let j=0;j<5;j++) for(let k=0;k<4;k++)
        rect(glass,x+6+j*62,72+k*60,57,55);
      if(i===1) {
        rect('#34241f',x+8,78,178,242);
        rect(glass,x+15,84,163,236);
        rect('#b89465',x+160,188,4,43);
      }
      ctx.fillStyle='#f0e2d3';
      ctx.fillText(name,x+158,47,290);
    }
  });
  const restaurant=new T.Mesh(new T.PlaneGeometry(14.8,4.45),galerna);
  restaurant.position.set(-22.45,2.24,.05);
  group.add(restaurant);
  const parts=[];
  for(const x of [-27.35,-22.45,-17.55]) {
    parts.push([x,3.54,.35,4.53,.1,.76,0x684d40],[x,3.43,.73,4.53,.2,.08,0x785a4c]);
    parts.push([x-2.37,2.4,.15,.19,.62,.22,0xe3ccaa]);
  }
  for(const [x,w,color] of [[0,9,0x443028],[9,6,0x424649],[14.5,5,0x183a7d]]) {
    parts.push([x,3.06,.43,w,.16,.88,color],[x,2.92,.84,w,.25,.08,color]);
  }
  parts.push([23.55,3.2,.62,.18,1,.34,0x13ba60],[23.55,3.2,.62,.18,.34,1,0x13ba60]);
  const trim=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  parts.forEach(([x,y,z,w,h,d,color],i)=>{
    trim.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
    trim.setColorAt(i,new T.Color(color));
  });
  group.add(trim);
  return group;
}
