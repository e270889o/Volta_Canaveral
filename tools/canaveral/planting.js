import { green as hedge } from '../../src/models/hedge.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tree } from '../../src/green/grow.js';
import { leafSheet, ROWS } from '../../src/green/mat.js';
import { climate } from './weather.js';

// Local shapes, not a species inventory. Keep the low limbs above pedestrians.
const recipe={
  seed:43,tiles:['holm','holmB','laurel'],bark:'ridged',h:5.5,girth:.115,
  stem:[1.85,2.25],crown:{y:3.88,r:1.55,up:1.65,down:1.31},
  boughs:12,clumps:5,spread:1.08,cards:9,size:.51,droop:.17,up:.8,
  gap:.28,clear:2.2,low:1.25,lean:.05,moss:.03,lush:.36,thick:.12,limbs:4
};

// Siluetas de octubre en Delibes e Igualdad. El atlas aporta hojas aproximadas.
// El volumen se ajusta al ancho y alto observados una vez crecidas las ramas.
const shapes={
  albizia:{tiles:['lime','laurel'],seed:36,girth:.072,stem:[2.15,2.54],
    crown:{y:3.58,r:2.55,up:.87,down:.96},spread:1.55,up:.46,droop:.36,
    clear:1.78,boughs:12,clumps:6,cards:9,size:.48},
  celtis:{tiles:['lime','holmB'],seed:89,girth:.086,stem:[1.6,2.1],
    crown:{y:3.74,r:1.9,up:2.12,down:2.15},spread:1.34,gap:.13,
    clear:1.47,boughs:14,clumps:7,cards:11,size:.62},
  fraxinus:{tiles:['cherry','lime'],seed:71,girth:.064,stem:[1.97,2.21],
    crown:{y:3.85,r:1.19,up:1.9,down:1.62},spread:.87,gap:.25,
    clear:1.87,boughs:10,clumps:4,cards:10,size:.45},
  ligustrum:{tiles:['laurel','holm'],seed:65,stem:[2.15,2.42],girth:.079,
    crown:{y:3.32,r:1.02,up:1.11,down:1.23},spread:.8,gap:.09,size:.53,lean:.015,
    clear:1.59,clumps:7,cards:12},
  pyrus:{tiles:['cherry','laurel'],seed:28,pole:true,girth:.09,
    crown:{y:3.87,r:1.36,up:2.1,down:1.87},spread:1.02,gap:.16,up:.94,lean:.02,
    clear:1.64,boughs:15,clumps:7,cards:12,size:.6},
  morus:{tiles:['lime','planeB'],seed:32,girth:.103,
    crown:{y:3.76,r:2.44,up:1.6,down:1.66},spread:1.46,up:.49,droop:.33,size:.7,
    clear:1.61,clumps:6,cards:11}
};

// El interior del seto queda a la vista entre las hojas del borde.
// Coordenadas solo para el núcleo opaco, sin tocar las tarjetas de Volta.
function clippedLeaves(g){
  const canvas=document.createElement('canvas');
  canvas.width=384;canvas.height=192;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#28311f';
  ctx.fillRect(0,0,384,192);
  let seed=8735;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const shades=['#1b2816','#293621','#38462d','#4c573b','#69704c','#354124'];
  for(let i=0;i<6400;i++){
    ctx.fillStyle=shades[Math.floor(random()*shades.length)];
    ctx.beginPath();
    ctx.ellipse(random()*384,random()*192,1+random()*1.7,2.4+random()*3,random()*Math.PI,0,2*Math.PI);
    ctx.fill();
  }
  const map=new T.CanvasTexture(canvas);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.colorSpace=T.SRGBColorSpace;
  const {position:p,normal:n,uv}=g.attributes;
  const {start,count}=g.groups[0];
  for(let i=start;i<start+count;i++){
    const j=g.index.getX(i);
    // Las UV son enteros sin signo normalizados. Mantener ambos extremos en [0,1].
    const u=Math.abs(n.getX(j))>.5?p.getZ(j):p.getX(j);
    const v=Math.abs(n.getY(j))>.5?p.getZ(j)+.5:p.getY(j);
    uv.setXY(j,u*.48+.5,v*.91);
  }
  return new T.MeshLambertMaterial({map});
}

export function planting(image,tiles){
  const map=typeof OffscreenCanvas==='function'?leafSheet(image):new T.Texture(image);
  map.flipY=false;
  map.colorSpace=T.SRGBColorSpace;
  map.needsUpdate=true;
  const leaf=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.4,vertexColors:true});
  // Backlit leaf cards transmit part of the warm key light. Preserve
  // the existing per-clump occlusion baked by Volta's tree generator.
  leaf.onBeforeCompile=shader=>{
    if(__WEATHER__){
      shader.uniforms.windTime=climate.windTime;
      shader.uniforms.windStrength=climate.windStrength;
      // Fase anclada al pie de cada ejemplar, común a sus dos LOD. La
      // proyección sobre los ejes locales evita que la rotación aleatoria
      // de las instancias invierta el viento de una copa a otra.
      shader.vertexShader='uniform float windTime,windStrength;\n'+shader.vertexShader
        .replace('#include <begin_vertex>',`
          #include <begin_vertex>
          #ifdef USE_INSTANCING
            vec2 root=instanceMatrix[3].xz;
            float t=windTime*1.7-dot(root,vec2(.21,.06));
            float bend=.005*max(0.,position.y)*windStrength;
            float gust=1.+.65*sin(t)+.35*sin(t*2.7+position.y*3.);
            transformed.xz+=bend*gust*vec2(instanceMatrix[0].x,instanceMatrix[2].x);
          #endif
        `);
    }
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      #if NUM_DIR_LIGHTS > 0
        float through=max(0.,dot(-normal,directionalLights[0].direction));
        outgoingLight+=diffuseColor.rgb*vec3(.21,.17,.055)*through;
      #endif
      #include <opaque_fragment>
    `);
  };
  const bark=new T.MeshStandardMaterial({color:0x735744,roughness:.91});
  function detailLevels(g){
    const tint=g.attributes.aT;
    const colors=new T.BufferAttribute(new Float32Array(tint.count*3),3);
    for(let i=0;i<tint.count;i++){
      const light=2*(.55+.65*tint.getW(i));
      colors.setXYZ(i,tint.getX(i)**2*light,tint.getY(i)**2*light,tint.getZ(i)**2*light);
    }
    const [fine,count]=g.userData.a;
    const end=g.userData.b[1];
    // Cards are sorted by importance. Keep every limb and split off the
    // short twigs only for the close mesh, using Volta's index ranges.
    const kinds=g.attributes.aG;
    if(tiles){
      // Reubicar únicamente las tarjetas vegetales, una vez para ambos LOD.
      // La corteza y el corazón de los setos llevan material sin textura.
      const uv=g.attributes.uv;
      for(let i=0;i<uv.count;i++){
        if(kinds.getX(i)>=.5)continue;
        const x=uv.getX(i)*4,y=uv.getY(i)*ROWS;
        const col=Math.floor(x),row=Math.floor(y);
        const slot=tiles.indexOf(row*4+col);
        if(slot<0)throw Error('Falta una celda en el atlas de hojas · '+(row*4+col));
        uv.setXY(i,(slot+x-col)/tiles.length,y-row);
      }
    }
    let last=fine;
    while(last<fine+count && kinds.getX(g.index.getX(last))<.5)last+=6;
    return [0,1].map(level=>{
      const shape=new T.BufferGeometry();
      for(const key of ['position','normal','uv'])shape.setAttribute(key,g.attributes[key]);
      shape.setAttribute('color',colors);
      shape.setIndex(g.index);
      if(!level)shape.addGroup(last,fine+count-last,0);
      else shape.addGroup(0,fine,0);
      shape.addGroup(fine,(level?end:last)-fine,1);
      return shape;
    });
  }
  const variants=[0,1].map(v=>detailLevels(tree(recipe,v)));
  const local=new Map();
  const shrub=detailLevels(hedge.make(1));
  const heart=clippedLeaves(shrub[0]);
  return (parent,items,hedges=[])=>{
    if(hedges.length){
      const mesh=new T.InstancedMesh(shrub[0],[heart,leaf],hedges.length*3);
      mesh.userData.lod={kind:'hedge'};
      hedges.forEach(({x,y,z,turn,spread=1,size=1,height=size,depth=size},i)=>{
        for(let j=0;j<3;j++){
          const flip=(i+j)%2?-1:1;
          const park=x<-117&&z>80;
          const variation=park?Math.sin(7*x+z+3.4*j):0;
          const m=new T.Matrix4().makeScale(flip*.88*size,.7*height*(1+.036*variation),flip*1.25*depth);
          const shade=park?new T.Color(1,.74+.06*variation,.92):new T.Color(1,1,1);
          mesh.setColorAt(3*i+j,shade);
          const offset=(j-1)*1.8*spread;
          if(turn)m.premultiply(new T.Matrix4().makeRotationY(Math.PI/2));
          mesh.setMatrixAt(3*i+j,m.setPosition(turn?x:x+offset,y,turn?z-offset:z));
        }
      });
      parent.add(mesh);
    }
    function place(levels,subset){
      if(!subset.length)return;
      levels.forEach((geometry,level)=>{
        const mesh=new T.InstancedMesh(geometry,[bark,leaf],subset.length);
        subset.forEach(({x,z,y,scale,height,width},i)=>{
          const matrix=new T.Matrix4().makeRotationY(x*13+z);
          const factor=new T.Vector3(scale,scale,scale);
          if(height){
            if(!geometry.boundingBox)geometry.computeBoundingBox();
            const size=geometry.boundingBox.getSize(new T.Vector3());
            const lateral=width/Math.max(size.x,size.z);
            factor.set(lateral,height/geometry.boundingBox.max.y,lateral);
          }
          matrix.scale(factor).setPosition(x,y,z);
          mesh.setMatrixAt(i,matrix);
        });
        mesh.userData.lod={kind:'tree',level};
        parent.add(mesh);
      });
    }
    variants.forEach((levels,v)=>place(levels,items.filter((p,i)=>!p.species && i%2===v)));
    for(const [name,shape] of Object.entries(shapes)){
      const subset=items.filter(p=>p.species===name);
      if(!subset.length)continue;
      if(!local.has(name))local.set(name,detailLevels(tree({...recipe,...shape})));
      place(local.get(name),subset);
    }
  };
}

// Matas bajas entre los alcorques de la mediana. Un solo grupo de hojas
// curvadas con base oscura, repetido en los rodales de 2-002-210.
export function tufts25(parent,y){
  const vertices=[],colors=[];
  const point=(x,h,z,color)=>{vertices.push(x,h,z);colors.push(...color);};
  const base=[.06,.041,.018],mid=[.34,.31,.13],tip=[.73,.67,.35];
  for(let i=0;i<48;i++){
    const a=2.4*i,s=Math.sin(a),c=Math.cos(a),r=.07+.019*(i%13),h=.44-r*.7;
    const root=dir=>point(.26*r*c+dir*s*.019,0,.26*r*s-dir*c*.019,base);
    const bend=dir=>point(.55*r*c+dir*s*.012,h*.78,.55*r*s-dir*c*.012,mid);
    root(-1);bend(-1);root(1);
    root(1);bend(-1);bend(1);
    bend(-1);point(r*c,h,r*s,tip);bend(1);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  g.computeVertexNormals();
  const xs=[-25.83,-23.42,-23.03,-22.46,-21.96,-21.45,-20.3,-19.92,-19.36,-18.95,-18.37,-17.91];
  const mesh=new T.InstancedMesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),xs.length);
  xs.forEach((x,i)=>{
    const m=new T.Matrix4().makeRotationY(x).scale(new T.Vector3(1,.72+i%4*.11,1));
    mesh.setMatrixAt(i,m.setPosition(x,y,20.31+.1*Math.sin(x*5)));
    mesh.setColorAt(i,new T.Color(i%4===0?0xb7d26c:0xedc794));
  });
  mesh.userData.lod={kind:'contact'};
  parent.add(mesh);
}

// Árbol sin hojas de 2-017-090. Conservar las ramas de Volta, sin
// tarjetas de follaje ni un segundo árbol del inventario sobre la isleta.
export function winterTree(parent,x,z,y){
  const treeData=tree({...recipe,girth:.072,boughs:9,limbs:3,seed:273,clumps:3});
  const [offset,count]=treeData.userData.a;
  const indices=treeData.index.array;
  let start=offset;
  while(start<offset+count&&treeData.attributes.aG.getX(indices[start])<.5)start+=6;
  const shape=new T.BufferGeometry();
  for(const key of ['position','normal'])shape.setAttribute(key,treeData.attributes[key]);
  shape.setIndex(new T.BufferAttribute(indices.slice(start,offset+count),1));
  const mesh=new T.Mesh(shape,new T.MeshStandardMaterial({color:0xb8ac9b,roughness:.91}));
  mesh.scale.set(.84,.84,.84);
  mesh.position.set(x,y,z);
  mesh.castShadow=mesh.receiveShadow=true;
  parent.add(mesh);
}

// Delibes 25. Posiciones en el mismo marco que los alcorques y las colisiones.
export const lampRow25=[[-13.03,.58],[15.43,.49],[30.78,-14.88,Math.PI/2],
  // Alto queda fuera del recorte automático de farolas de 512 m.
  [-142.69,194.12,-Math.PI/2],[-118.46,196.11],[-78.41,196.11]];

export const medianLights25=[[-20.12,26.92],[1.9,26.92]];

export const gardenLights=[
  [-125.65,217.68,4.2,1],[-130.21,218.59,4.2,-1],[-129.05,233.81,4.2,-1],
  [-142.89,230.45,10,-1],
  [-128.88,182.61,4.2,-1],[-143,110,10,-1],[-120,129.8,4.2,-1],[-115.68,103.3,4.2,1],[-115.68,90.68,4.2,1]];
export const passageLights=[-1,1].flatMap(side=>{
  const positions=side<0?[62,81,106,122,132.98,149,180]:[62,81,106,125,149,180];
  return positions.map(v=>[-41.5+side*4.92,v,v===125?4.6:4.2,-side]);
});

export function lights(parent,lamps,ground){
  // Sustituciones de calzada y mediana confirmadas en octubre de 2025.
  const posts=lamps.filter(p=>Math.hypot(p.x+91.67,p.z+47.91)>.1 &&
    Math.hypot(p.x+107.91,p.z+23.37)>.1 && Math.hypot(p.x+120.8,p.z+47.9)>.1 &&
    // El eje del pasaje de Imperio queda libre en la foto propia 024.
    Math.hypot(p.x+240.22,p.z-84.81)>.1 &&
    // La primera farola del sendero se sustituye por la de la foto 028.
    Math.hypot(p.x+236.56,p.z+47.47)>.1);
  const c=Math.cos(.601),s=Math.sin(.601);
  for(const [u,v,turn=Math.PI] of lampRow25)posts.push({
    x:-92.79+c*u-s*v,z:-53.374+s*u+c*v,angle:.601+turn,height:10
  });
  for(const [u,v,height,sign] of [...gardenLights,...passageLights])posts.push({
    x:-92.79+c*u-s*v,z:-53.374+s*u+c*v,angle:.601+sign*Math.PI/2,height,width:height<5?.64:1
  });
  for(const [u,v] of medianLights25)for(const turn of [0,Math.PI])posts.push({
    x:-92.79+c*u-s*v,z:-53.374+s*u+c*v,angle:.601+turn,height:5.8
  });
  const metal=new T.MeshStandardMaterial({color:0x878d8e,metalness:.25,roughness:.49});
  const lens=new T.MeshStandardMaterial({color:0xe1e2d9,roughness:.35});
  lens.userData.lens=true;
  const head=(r,h,y)=>new T.SphereGeometry(1,16,8).scale(r,h,.57).translate(0,y,-.6);
  const parts=[
    new T.CylinderGeometry(.062,.105,6,12).translate(0,3,0),
    new T.CylinderGeometry(.14,.16,.23,12).translate(0,.115,0),
    new T.CylinderGeometry(.042,.05,.69,10).rotateX(Math.PI/2).translate(0,5.86,-.34),
    head(.235,.095,5.86)
  ];
  for(const [g,m] of [[mergeGeometries(parts),metal],[head(.204,.057,5.799),lens]]){
    const mesh=new T.InstancedMesh(g,m,posts.length);
    mesh.userData.lod={kind:'lamp'};
    posts.forEach(({x,z,angle,height=6,width=1},i)=>{
      const matrix=new T.Matrix4().makeRotationY(-angle);
      matrix.scale(new T.Vector3(width,height/6,width));
      mesh.setMatrixAt(i,matrix.setPosition(x,ground.height(x,z),z));
    });
    parent.add(mesh);
  }
}
