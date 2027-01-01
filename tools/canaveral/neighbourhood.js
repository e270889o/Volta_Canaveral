import * as T from 'three';
import {H} from '../../src/facade/layout.js';
import {grade} from './terrain.js';
import {daylightFactor} from './daylight.js';
import {decodeBase64} from '../../src/base64.js';
import survey from './survey.json' with {type:'json'};

export function reviewState(faces){
  const done=Object.keys(faces).filter(k=>faces[k]);
  const pending=Object.keys(faces).filter(k=>!faces[k]);
  return {faces,done,pending,state:done.length?(pending.length?1:2):0};
}

export async function district(encoded){
  const stream=new Blob([decodeBase64(encoded)]).stream().pipeThrough(new DecompressionStream('gzip'));
  const data=await new Response(stream).json();
  for(const b of data.blocks){
    const seed=b.seed=[...b.id].reduce((n,c)=>(n*31+c.charCodeAt(0))&65535,0);
    b.style=b.use==='industrial'?7:b.use==='3_publicServices'?6:
      b.floors<=3?(b.area<125?4:5):H.pick({seed},'finish',[0,1,2,3]);
    b.y=grade(b.x,b.z);
    const u=.825*(b.x+92.79)+.565*(b.z+53.374),v=.825*(b.z+53.374)-.565*(b.x+92.79);
    b.pilot=u>-114&&u<356&&((v>-30&&v<0)||(v>52&&v<86))||
      u>-114&&u<30&&v>99&&v<240;
    Object.assign(b,reviewState(reviews[b.id]??{principal:null,laterales:null,posterior:null}));
  }
  for(const id of Object.keys(reviews)){
    if(!data.blocks.some(b=>b.id===id))throw Error('Revisar correspondencia de fachada · '+id);
  }
  return data;
}

// Una cara solo se acredita con una recreación y una referencia explícita.
const partial=(face,source)=>({[face]:source,laterales:null,posterior:null});
const reviews={
  '2433404VK5723C-452324-4473027':partial('Delibes 25','P3-03 · fronts.js y shops.js'),
  '2433405VK5723C-452258-4473071':partial('Delibes · gimnasio','avenue.js · esquina del pasaje'),
  '2331206VK5723A-452161-4472969':partial('Alto del Esparragal','delibes-001 · 28–34'),
  '2331206VK5723A-452198-4472944':partial('Pasaje','delibes-001 · 01–14'),
  '2331203VK5723A-452148-4472910':partial('Imperio Argentina','delibes-001 · 15–27'),
  '2331204VK5723A-452213-4472865':partial('Imperio Argentina','delibes-001 · 15–27'),
  '2230108VK5723A-452124-4472874':partial('Imperio Argentina','delibes-001 · 15–27'),
  '2230109VK5723A-452188-4472829':partial('Imperio Argentina','delibes-001 · 15–27'),
  '2331204VK5723A-452227-4472924':Object.fromEntries(Object.entries(survey.faces)
    .map(([k,f])=>[k,k==='patio'?null:[survey.collection,...f.photos]]))
};
export const labels=['Genérico','Parcial','Fotográfico'];
export const families=['Blanco','Oscuro','Ladrillo','Mixto','Adosado','Unifamiliar','Equipamiento','Industrial'];
export function describe(b){
  return [labels[b.state],b.id,b.street,b.height.toFixed(1)+' m aprox.',
    b.done.length?'Recreadas · '+b.done.join(', '):families[b.style],
    b.state===2?'': 'Pendientes · '+(b.done.length?b.pending.join(', '):'todas las fachadas')].filter(Boolean).join(' · ');
}

export function contains(ring,x,z){
  let inside=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [a,b]=ring[i],[c,d]=ring[j];
    if((b>z)!==(d>z)&&x<a+(z-b)*(c-a)/(d-b))inside=!inside;
  }
  return inside;
}

const palette=[0xece9df,0x646469,0xb26c51,0xded5bf,0xc7997b,0xf2e5cf,0xb7c7c9,0x919ba4];
function facade(){
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  m.onBeforeCompile=s=>{
    s.uniforms.solarLevel=daylightFactor;
    const varying='varying vec2 bay; varying vec2 identity;\n';
    s.vertexShader=varying+'attribute vec2 detail;\n'+s.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\n bay=uv; identity=detail;');
    s.fragmentShader=varying+'uniform float solarLevel;\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 lamp=vec3(0.);
      if(identity.x>=0.){
        float style=identity.x;
        vec2 cell=floor(bay), p=abs(fract(bay)-.5);
        bool lobby=cell.y==0. && cell.x==0.;
        bool hall=style>6.5;
        bool home=style<5.5;
        if(style>2.5&&style<3.5&&mod(cell.x,3.)<1.) diffuseColor.rgb*=.39;
        if(hall) diffuseColor.rgb*=.92+.08*cos(bay.x*100.);
        if(bay.y<.14||p.y>.475) diffuseColor.rgb*=.68;
        if(bay.y>=0.){
          vec2 opening=vec2(hall?.43:style>5.5?.38:.255,lobby?.49:hall?.12:.282);
          if(all(lessThan(p,opening+.032))) diffuseColor.rgb=vec3(.11);
          if(all(lessThan(p,opening))&&p.x>.009){
            diffuseColor.rgb=mix(vec3(.045,.083,.11),vec3(.25,.36,.43),fract(bay.y));
            float choice=fract(sin(dot(cell,vec2(23.1,17.42))+floor(identity.y+.5))*1937.13);
            if(home&&!lobby&&choice<.29)lamp=vec3(.95,.60,.27)*(1.-solarLevel);
          }
        }
      }`).replace('#include <opaque_fragment>','outgoingLight+=lamp;\n#include <opaque_fragment>');
  };
  return m;
}

// Un lote por celda. La misma cuadrícula de huecos gobierna el vidrio y los salientes.
export function housing(scene,sources){
  const material=facade(), chunks=[], trim=new T.MeshLambertMaterial({color:0xbcb9b2});
  const plain=new T.MeshLambertMaterial({side:T.DoubleSide});
  plain.onBeforeCompile=s=>{
    s.vertexShader='attribute vec3 planColor; varying vec3 tint;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n tint=planColor;');
    s.fragmentShader='varying vec3 tint;\n'+s.fragmentShader.replace('#include <color_fragment>','diffuseColor.rgb=tint;');
  };
  function cell(){
    const pos=[],uv=[],detail=[],colors=[],planColors=[],owners=[],bays=[];
    function add(b,paths,h,mh,seed,ridge){
      const shape=paths.map(p=>Array.from({length:p.length/2},(_,i)=>new T.Vector2(p[2*i],p[2*i+1])));
      const triangles=T.ShapeUtils.triangulateShape(shape[0],shape.slice(1)),vertices=shape.flat();
      const top=b.y+h, wall=new T.Color(H.tone(palette[b.style],.88+.12*H.rnd(b,'tone')));
      const roof=new T.Color(0x918e88),tint=new T.Color(h<=10?0x93c8c0:h<=20?0x4c9f99:0x246e77);
      function vertex(p,y,u,v,kind,color,key){
        pos.push(p.x,y,p.y);uv.push(u,v);detail.push(kind,key);
        planColors.push(tint.r,tint.g,tint.b);
        colors.push(color.r,color.g,color.b);
        if(pos.length%9===0)owners.push(b);
      }
      // Solo cerrar a cuatro aguas rectángulos convexos sin patios.
      if(ridge>0&&vertices.length===4&&triangles.length===2&&shape.length===1&&
        vertices.every((a,i)=>{
          const u=vertices[(i+1)%4].clone().sub(a).normalize();
          const v=vertices[(i+3)%4].clone().sub(a).normalize();
          return Math.abs(u.dot(v))<.12;
        })){
        const center=vertices.reduce((v,p)=>v.addScaledVector(p,.25),new T.Vector2());
        roof.setHex(0x916858);
        for(let i=0;i<4;i++){
          vertex(vertices[(i+1)%4],top,0,0,-1,roof,0);
          vertex(vertices[i],top,0,0,-1,roof,0);
          vertex(center,top+ridge,0,0,-1,roof,0);
        }
      }else for(const tri of triangles)for(const j of tri.reverse())vertex(vertices[j],top,0,0,-1,roof,0);
      const n=H.storeys(h-mh,{max:24,ground:b.style===7?5:3.6}).length;
      const rise=(h-mh)/n;
      for(const ring of shape)for(let i=0;i<ring.length;i++){
        const a=ring[i],c=ring[(i+1)%ring.length],w=a.distanceTo(c);
        if(w<.01)continue;
        const cols=Math.max(1,Math.round(w/(b.style===7?6:3.5)));
        const style=w<2||rise<2?-1:b.style;
        const key=(seed+i*37+Math.round(a.x*3+a.y*5))&1023;
        for(const [p,u,high] of [[a,0,0],[a,0,1],[c,cols,1],[a,0,0],[c,cols,1],[c,cols,0]]){
          const bottom=mh<.3?Math.min(b.y,grade(p.x,p.y))-.45:b.y+mh;
          const y=high?top:bottom;
          vertex(p,y,u,(y-b.y-mh)/rise,style,wall,key);
        }
        if(style>=0&&style<=5&&w>3)bays.push({a,c,cols,rise,n,y:b.y+mh,b});
      }
    }
    function finish(){
      if(!pos.length)return;
      const g=new T.BufferGeometry();
      for(const [k,a,size] of [['position',pos,3],['uv',uv,2],['detail',detail,2],['color',colors,3],['planColor',planColors,3]])
        g.setAttribute(k,new T.Float32BufferAttribute(a,size));
      g.computeVertexNormals();g.computeBoundingSphere();
      const mesh=new T.Mesh(g,material);
      mesh.userData.blockAt=hit=>owners[hit.faceIndex];
      mesh.castShadow=mesh.receiveShadow=true;
      scene.add(mesh);sources.set(mesh,'neighbourhood.js');
      chunks.push({mesh,bays,sphere:g.boundingSphere});
    }
    return {add,finish};
  }
  function decorate(chunk){
    const matrices=[],owners=[];
    for(const {a,c,cols,rise,n,y,b} of chunk.bays){
      const angle=Math.atan2(a.y-c.y,c.x-a.x),width=a.distanceTo(c)/cols;
      for(let j=0;j<cols;j++)for(let f=1;f<n;f++){
        const p=a.clone().lerp(c,(j+.5)/cols);
        const m=new T.Matrix4().makeRotationY(angle);
        m.scale(new T.Vector3(width*.65,.12,b.style===3?.85:.34));
        m.setPosition(p.x,y+rise*(f+.18),p.y);
        matrices.push(m);owners.push(b);
      }
    }
    const mesh=new T.InstancedMesh(new T.BoxGeometry(),trim,matrices.length);
    matrices.forEach((m,i)=>mesh.setMatrixAt(i,m));
    mesh.userData.blockAt=hit=>owners[hit.instanceId];
    scene.add(mesh);sources.set(mesh,'neighbourhood.js');
    return mesh;
  }
  return {cell,update(point,walk,plan){
    for(const chunk of chunks){
      const d=chunk.sphere.distanceToPoint(point);
      chunk.mesh.visible=!walk||d<420;
      chunk.mesh.material=plan?plain:material;
      if(walk&&d<80&&!chunk.trim)chunk.trim=decorate(chunk);
      if(chunk.trim&&(!walk||d>125)){
        const mesh=chunk.trim;
        scene.remove(mesh);sources.delete(mesh);mesh.geometry.dispose();mesh.dispose();chunk.trim=null;
      }
    }
  },meshes:()=>chunks.map(c=>c.mesh)};
}
