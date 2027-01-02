import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Las dos extrusiones simplificadas del frente engloban partes de distinta altura.
// Recortar cada una en planta conserva la base enterrada y el borde exterior.
const c=Math.cos(.601),s=Math.sin(.601);
const depth=p=>c*(p.y+53.374)-s*(p.x+92.79);
const along=p=>c*(p.x+92.79)+s*(p.y+53.374);

// Solo la pared vertical detrás del revestimiento. El peto, la cubierta y el
// contorno de colisión conservan el borde original. Las caras de ExtrudeGeometry
// tienen vértices independientes para la tapa y para cada tramo vertical.
function backing(g){
  const p=g.attributes.position;
  for(const {start,count,materialIndex} of g.groups){
    if(materialIndex!==1)continue;
    for(let i=start;i<start+count;i+=6){
      const local=j=>c*(p.getZ(j)+53.374)-s*(p.getX(j)+92.79);
      const east=j=>c*(p.getX(j)+92.79)+s*(p.getZ(j)+53.374);
      const edge=east(i)>0?26.7:-30.65;
      const inset=edge>0?.37:-.34;
      if(Math.abs(east(i)-edge)<.08&&Math.abs(east(i+1)-edge)<.08){
        for(let j=i;j<i+6;j++){
          p.setX(j,p.getX(j)-c*inset);
          p.setZ(j,p.getZ(j)-s*inset);
        }
        continue;
      }
      if(Math.abs(local(i)+1.66)>.08||Math.abs(local(i+1)+1.66)>.08)continue;
      for(let j=i;j<i+6;j++){
        p.setX(j,p.getX(j)+s*1.04);
        p.setZ(j,p.getZ(j)-c*1.04);
      }
    }
  }
  return g;
}

function split(ring,plane,sign,axis=depth){
  const result=[];
  let a=ring.at(-1), da=axis(a)-plane;
  for(const b of ring){
    const db=axis(b)-plane;
    if(da*db<0)result.push(a.clone().lerp(b,da/(da-db)));
    if(sign*db>=0)result.push(b);
    a=b; da=db;
  }
  return result;
}

export function setback25(outline,source,height){
  const ring=[];
  for(let i=0;i<outline.length;i+=2)ring.push(new T.Vector2(outline[i],outline[i+1]));
  const front=Math.max(...ring.map(depth));
  const left=Math.abs(height-26.25)<.05;
  if(Math.abs(front+1.66)<.08 && Math.abs(height-20.35)<.05 && !source.index)
    return backing(source.clone());
  if(Math.abs(front+1.66)>.08||(!left&&Math.abs(height-23.3)>.05))return source;
  const level=left?23.34:20.81,cut=left?-4.67:-3.01;
  const inner=split(ring,cut,-1),outer=split(ring,cut,1);
  const area=p=>Math.abs(T.ShapeUtils.area(p));
  if(Math.min(area(inner),area(outer))<1||
      Math.abs(area(inner)+area(outer)-area(ring))>.01)return source;
  source.computeBoundingBox();
  const base=source.boundingBox.min.y;
  // El vacío tras la viga central llega hasta el núcleo. El límite está en
  // u = -2,12. Separar unos centímetros de los vértices casi coincidentes.
  const sections=left?[inner,outer]:
    [split(inner,-2.02,1,along),outer,split(inner,-2.02,-1,along)];
  if(sections.some(p=>area(p)<1)||
      Math.abs(sections.reduce((sum,p)=>sum+area(p),0)-area(ring))>.01)return source;
  const parts=sections.map((points,i)=>{
    const shape=new T.Shape(points.map(p=>new T.Vector2(p.x,-p.y)));
    const top=i?level:height;
    const g=new T.ExtrudeGeometry(shape,{depth:top-base,bevelEnabled:false});
    g.rotateX(-Math.PI/2).translate(0,base,0);
    const {position:p,uv}=g.attributes;
    const roof=(128+112*Math.max(0,Math.round((top-5.6)/2.95)))/1024;
    for(const group of g.groups){
      if(group.materialIndex!==1)continue;
      for(let k=group.start;k<group.start+group.count;k+=6){
        const x=p.getX(k),z=p.getZ(k);
        const distance=j=>Math.hypot(p.getX(j)-x,p.getZ(j)-z);
        const v=j=>c*(p.getZ(j)+53.374)-s*(p.getX(j)+92.79);
        const w=distance(k+1);
        const u=j=>c*(p.getX(j)+92.79)+s*(p.getZ(j)+53.374);
        const westAttic=left&&Math.abs(u(k)+25.94)<.08&&Math.abs(u(k+1)+25.94)<.08;
        const n=w<2.5||westAttic||Math.min(v(k),v(k+1))>-12?0:Math.round(w/3.6);
        for(let j=k;j<k+6;j++)uv.setXY(j,distance(j)>w/2?n:0,(p.getY(j)-base)/(top-base)*roof);
      }
    }
    return backing(g);
  });
  const merged=mergeGeometries(parts);
  const batches=[[],[]];
  let offset=0;
  for(const part of parts){
    for(const g of part.groups){
      for(let i=0;i<g.count;i++)batches[g.materialIndex].push(offset+g.start+i);
    }
    offset+=part.attributes.position.count;
    part.dispose();
  }
  merged.setIndex(batches.flat());
  merged.addGroup(0,batches[0].length,0);
  merged.addGroup(batches[0].length,batches[1].length,1);
  return merged;
}
