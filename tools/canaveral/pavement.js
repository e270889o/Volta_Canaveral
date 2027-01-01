import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { DROP } from '../../src/road/kerb.js';

export const KERB=.12;

// Index the actual triangles after cutRamps. Only query the few triangles
// under the player, with the same interpolation as the graphics card.
export function footway(){
  const grid=new Map();
  const cell=x=>Math.floor(x/8);
  const key=(x,z)=>x+z*65536;
  return {
    add(p){
      for(let i=0;i<p.length;i+=9){
        const x=p[i],z=p[i+2],x1=p[i+3],z1=p[i+5],x2=p[i+6],z2=p[i+8];
        const triangle={p,i};
        for(let u=cell(Math.min(x,x1,x2));u<=cell(Math.max(x,x1,x2));u++){
          for(let v=cell(Math.min(z,z1,z2));v<=cell(Math.max(z,z1,z2));v++){
            const id=key(u,v);
            if(!grid.has(id))grid.set(id,[]);
            grid.get(id).push(triangle);
          }
        }
      }
    },
    height(x,z){
      const triangles=grid.get(key(cell(x),cell(z)));
      if(!triangles)return 0;
      let highest=0;
      for(const {p,i} of triangles){
        const dx=x-p[i],dz=z-p[i+2];
        const a=p[i+3]-p[i],b=p[i+5]-p[i+2],c=p[i+6]-p[i],d=p[i+8]-p[i+2];
        const det=a*d-b*c;
        if(Math.abs(det)<1e-9)continue;
        const u=(dx*d-dz*c)/det,v=(dz*a-dx*b)/det;
        if(u>=-1e-6 && v>=-1e-6 && u+v<=1.000001)
          highest=Math.max(highest,(1-u-v)*p[i+1]+u*p[i+4]+v*p[i+7]);
      }
      return highest;
    }
  };
}

// Volta's crossing layout (road/index.js), with Madrid's reddish tactile tiles.
export function tactile(sides){
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#774b43';ctx.fillRect(0,0,128,128);
  ctx.fillStyle='#af7062';ctx.fillRect(1,1,126,126);
  for(let y=8;y<128;y+=16)for(let x=8;x<128;x+=16){
    for(const [dy,color] of [[2,'#754941'],[0,'#cd8978']]){
      ctx.fillStyle=color;
      ctx.beginPath();ctx.arc(x,y+dy,4.2,0,2*Math.PI);ctx.fill();
    }
  }
  const map=new T.CanvasTexture(canvas);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  const tiles=[];
  for(const r of sides){
    // Lengths from the kerb, in the same frame as the boulevard. Limit
    // directional strips to surveyed approaches and broad median landings.
    const u=(r.x+92.79)*.825+(r.z+53.374)*.565;
    const v=(r.z+53.374)*.825-(r.x+92.79)*.565;
    const median=(Math.abs(u-20.7)<.6 || (u>60 && u<350)) && v>18 && v<37;
    const end=median?3.4:Math.hypot(u+143.8,v-62.9)<.6?3.5:
      Math.hypot(u+132,v-49.05)<.6?6.7:
      Math.hypot(u-20.5,v-49.07)<.6?4.3:
      Math.hypot(u-20.71,v-4.6)<.6?4.2:0;
    function strip(width,from,to){
      const g=new T.PlaneGeometry(width,to-from);
      const {position,uv}=g.attributes;
      for(let j=0;j<position.count;j++){
        const x=position.getX(j),d=uv.getY(j)?to:from;
        const rise=r.ramp?T.MathUtils.clamp((d-DROP.from)/(DROP.to-DROP.from),0,1):1;
        const y=DROP.low+(KERB-DROP.low)*rise;
        position.setXYZ(j,r.x-r.nz*x+d*r.nx,y+.006,r.z+r.nx*x+d*r.nz);
        uv.setXY(j,x/.4,(d-.175)/.4);
      }
      g.computeVertexNormals();
      tiles.push(g);
    }
    strip(2.4,.175,.975);
    if(end){
      // Split at the top of the ramp so tiles don't float over the slope.
      strip(.8,.975,DROP.to);
      strip(.8,DROP.to,Math.min(end,r.room));
    }
  }
  if(!tiles.length)return new T.Group();
  const mesh=new T.Mesh(mergeGeometries(tiles),new T.MeshStandardMaterial({map}));
  mesh.receiveShadow=true;
  return mesh;
}
