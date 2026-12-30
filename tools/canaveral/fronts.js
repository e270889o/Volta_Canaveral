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
  const roofs=new T.MeshLambertMaterial({color:0xbcb8af});
  const styles=[facade('#e8e1d3',false),facade('#b87958',true),facade('#99604f',true)];
  const plain=new T.MeshLambertMaterial({color:0xd3cabb});
  return (mesh,plot)=>{
    const g=mesh.geometry, {position,uv}=g.attributes;
    const height=mesh.userData.height-mesh.position.y;
    const top=(128+112*Math.max(0,Math.round((height-5.6)/2.95)))/1024;
    const groups=g.groups.filter(group=>group.materialIndex===1);
    for(const {start,count} of groups) {
      for(let k=start;k<start+count;k+=6){
        const x=position.getX(k), z=position.getZ(k);
        const distance=j=>Math.hypot(position.getX(j)-x,position.getZ(j)-z);
        const width=distance(k+1);
        const bays=Math.max(1,Math.round(width/3.6));
        for(let j=k;j<k+6;j++) uv.setXY(j,distance(j)>.5*width?bays:0,position.getY(j)/height*top);
      }
    }
    const overview=mesh.material;
    const street=[roofs,height<3?plain:styles[plot%styles.length]];
    return active=>{mesh.material=active?street:overview;};
  };
}

// Approximate signs along the surveyed wall next to the fictional archive.
export function signs(group,shops) {
  const angle=-.601, c=Math.cos(angle), s=Math.sin(angle);
  for(const [i,name] of shops.name.entries()){
    const x=shops.x[i]/10+91.91, z=shops.z[i]/10+54.65;
    const along=c*x-s*z;
    if(Math.abs(along)>11 || Math.abs(along)<2.8 || Math.abs(s*x+c*z)>9) continue;
    const material=paint(512,96,(ctx,rect)=>{
      rect('#123637',0,0,512,96);
      rect('#eab965',0,90,512,6);
      ctx.fillStyle='#fffbec';
      ctx.font='bold 43px system-ui';
      ctx.textAlign='center';
      ctx.fillText(name,256,61,470);
    });
    const sign=new T.Mesh(new T.PlaneGeometry(4.5,.84),material);
    sign.position.set(-91.91+c*along+s*.12,3.55,-54.65-s*along+c*.12);
    sign.rotation.y=angle;
    group.add(sign);
  }
}
