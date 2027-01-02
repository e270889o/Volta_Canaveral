import {cornerBlock} from './escobar-corner.js';
import {loadBinary} from './district-pack.js';
import * as T from 'three';
import {H} from '../../src/facade/layout.js';
import {grade} from './terrain.js';
import {daylightFactor} from './daylight.js';
import {decodeBase64} from '../../src/base64.js';
import {describeBays,instances,detailQueue} from './detail.js';
import survey from './survey.json' with {type:'json'};

export function reviewState(faces){
  const done=Object.keys(faces).filter(k=>faces[k]);
  const pending=Object.keys(faces).filter(k=>!faces[k]);
  return {faces,done,pending,state:done.length?(pending.length?1:2):0};
}

export async function district(encoded,external=false,createWorker){
  const data=external?await loadBinary(encoded,createWorker):await new Response(
    new Blob([decodeBase64(encoded)]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
  // Los índices de las piezas de Catastro se conservan al añadir la huella al final.
  const corner=cornerBlock();
  if(data.blocks.some(b=>b.id.split('-')[0]===corner.id.split('-')[0]))
    throw Error('Revisar el bloque de Escobar antes de superponerlo a Catastro');
  // Una pieza adicional, con GID posterior a los de las celdas empaquetadas.
  data.surveyGids=[data.ids.length];
  data.ids.push(data.blocks.length);
  data.blocks.push(corner);
  for(const b of data.blocks){
    const seed=b.seed=[...b.id].reduce((n,c)=>(n*31+c.charCodeAt(0))&65535,0);
    b.style=b.use==='industrial'?7:b.use==='3_publicServices'?6:
      b.floors<=3?(b.area<125?4:5):H.pick({seed},'finish',[0,1,2,3]);
    b.y=grade(b.x,b.z);
    const u=.825*(b.x+92.79)+.565*(b.z+53.374),v=.825*(b.z+53.374)-.565*(b.x+92.79);
    b.escobarHousing=b.id==='2331205VK5723A-452263-4472899'||b.id==='2430406VK5723A-452300-4472874';
    b.pilot=b.escobarHousing||b===corner||u>-114&&u<356&&((v>-30&&v<0)||(v>52&&v<86))||
      u>-114&&u<30&&v>99&&v<240;
    Object.assign(b,reviewState(b.surveyFaces??reviews[b.id]??{principal:null,laterales:null,posterior:null}));
  }
  for(const id of Object.keys(reviews)){
    if(!data.blocks.some(b=>b.id===id))throw Error('Revisar correspondencia de fachada · '+id);
  }
  return data;
}

// Una cara solo se acredita con una recreación y una referencia explícita.
const partial=(face,source)=>({[face]:source,laterales:null,posterior:null});
const reviews={
  '2331204VK5723A-452249-4472867':partial('Registros de Escobar','escobar.js · teléfono, armarios junto a la rampa'),
  '2430401VK5723A-452350-4472908':partial('Testero de Escobar','escobar.js · teléfono, testero beige'),
  '2331205VK5723A-452263-4472899':partial('Escobar','escobar-housing.js · teléfono, miradores y terrazas'),
  '2430406VK5723A-452300-4472874':partial('Escobar','escobar-housing.js · teléfono, bandas y testero'),
  '2329501VK5722G-452275-4472747':partial('Esquina hacia Imperio Argentina','escobar.js · teléfono, cornisa y cierre'),
  '2433404VK5723C-452324-4473027':{
    'Delibes 25':'delibes25.js y shops.js · dir1 000, dir2 054',
    'Pasaje de Galerna':'delibes25.js y galerna.js · dir2 002–005, 058 y 060',
    Igualdad:'delibes25.js y avenue.js · dir1 005–007',
    'Fondo desde Igualdad':'delibes25.js · dir1 007–009',
    'Patios y extremos ocultos':null
  },
  '2433405VK5723C-452258-4473071':partial('Delibes · gimnasio','avenue.js · dir2 005, 007 y 062'),
  '2331206VK5723A-452212-4473004':{
    'Delibes 30':'avenue.js · dir2 007, 059 y 062',
    'Alto del Esparragal':'avenue.js · dir1 069 y 071',
    'Pasaje hacia Casa Elías':null,
    'Fondo al patio':null
  },
  '2331206VK5723A-452161-4472969':{
    'Alto del Esparragal':'cross-streets.js · dir1 074, 075 y 077',
    'Hacia Delibes':'cross-streets.js · delibes-001 028',
    'Hacia Imperio':null,
    Patio:null
  },
  '2331206VK5723A-452198-4472944':{
    Pasaje:'cross-streets.js · delibes-001 005, 009 y 012',
    'Hacia Delibes':'cross-streets.js · delibes-001 005',
    'Hacia Imperio':'cross-streets.js · delibes-001 020',
    Patio:null
  },
  '2331203VK5723A-452148-4472910':{
    'Imperio Argentina 3, 5 y 7':'fuentes.js · Imperio dir1 004 y 007–009',
    Pasaje:'fuentes.js · delibes-001 015, 021 y 027',
    'Alto del Esparragal':'fuentes.js · Delibes dir2 015 y 016',
    Piscina:'fuentes.js · delibes-001 015 y Prygesa p. 6',
    'Bajos del patio y cubierta':null
  },
  '2331204VK5723A-452213-4472865':{
    'Imperio Argentina':'pelabravo.js · Imperio dir1 012, 013 y 014',
    Pasaje:'pelabravo.js · delibes-001 017, 021 y 026',
    Piscina:'pelabravo.js · delibes-001 017 y Prygesa p. 6',
    'José Escobar y Saliente':'pelabravo.js · teléfono, miradores y paso sobre pilares',
    'Fondo del paso bajo las viviendas':null
  },
  '2331204VK5723A-452277-4472958':{
    'Delibes 46':'delibes.js y market.js · dir2 000, 057 y dir1 003',
    'Pasaje hacia Redpiso':'pelabravo.js · delibes-001 002, 003 y 007',
    'José Escobar y Saliente':'pelabravo.js y market.js · teléfono, esquina y portal terminados',
    'Fondo al patio':'pelabravo.js · delibes-001 004 y dir2 044 en obra',
    'Bajos del patio y fondo del paso':null
  },
  '2230108VK5723A-452124-4472874':{
    'Imperio Argentina':'jardines.js · Imperio 004, 006–009',
    'Alto del Esparragal':'jardines.js · Alto 017 y 019',
    Pasaje:'jardines.js · Imperio 011 y 013',
    'Patio y cubierta':null
  },
  '2230109VK5723A-452188-4472829':{
    'Imperio Argentina':'jardines.js · Imperio 012–015',
    Pasaje:'jardines.js · Imperio 010 y 011',
    'José Escobar':'jardines.js · teléfono, esquina con Imperio y Escobar dir1 017 y dir2 048',
    'Patio y cubierta':null
  },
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
export function housing(scene,sources,createWorker,release,{horizon=false,dither=false}={}){
  const material=facade(), chunks=[], trim=new T.MeshLambertMaterial({color:0xbcb9b2});
  const silhouette=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true});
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
        // Evitar que el lote genérico añada balcones y luces sobre los alzados de Escobar.
        const exposed=(point,sign,edge)=>sign*(.825*(point.x+92.79)+.565*(point.y+53.374)-edge)>0;
        const covered=b.id==='2329501VK5722G-452275-4472747'&&[a,c].every(p=>exposed(p,-1,82.6)||
            .825*(p.y+53.374)-.565*(p.x+92.79)<221.6);
        const style=covered||w<2||rise<2?-1:b.style;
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
  function decorate(chunk,{matrices,owners}){
    const surface=dither?trim.clone():trim;
    surface.alphaHash=dither;
    const mesh=new T.InstancedMesh(new T.BoxGeometry(),surface,0);
    mesh.instanceMatrix=new T.InstancedBufferAttribute(matrices,16);
    mesh.count=owners.length;
    mesh.userData.blockAt=hit=>chunk.bays[owners[hit.instanceId]].b;
    scene.add(mesh);sources.set(mesh,'neighbourhood.js');
    chunk.trim=mesh;
  }
  const queue=createWorker&&detailQueue(createWorker,decorate);
  return {cell,stats:queue?.stats,update(point,walk,plan,direction,reach=80){
    const candidates=[];
    for(const chunk of chunks){
      const d=chunk.sphere.distanceToPoint(point);
      // La niebla ya cubre la fachada a 350 m. Reutilizar su silueta y
      // propietario sin superponer otro volumen ni cambiar la selección.
      chunk.mesh.visible=horizon||!walk||d<420;
      const far=horizon&&walk&&d>(chunk.mesh.material===silhouette?370:420);
      chunk.mesh.material=plan?plain:far?silhouette:material;
      if(walk&&d<reach&&!chunk.trim&&chunk.bays.length){
        if(queue){
          const center=chunk.sphere.center;
          const ahead=direction&&(center.x-point.x)*direction.x+(center.z-point.z)*direction.z>0;
          chunk.priority=d-(ahead?30:0);
          candidates.push(chunk);
        }else decorate(chunk,instances(describeBays(chunk.bays)));
      }
      if(chunk.trim&&dither)chunk.trim.material.opacity=1-T.MathUtils.smoothstep(d,reach-24,reach);
      if(chunk.trim&&(!walk||d>reach+45)){
        const mesh=chunk.trim;
        scene.remove(mesh);
        sources.delete(mesh);
        release?.(mesh);
        mesh.geometry.dispose();
        if(dither)mesh.material.dispose();
        mesh.dispose();
        chunk.trim=null;
        if(queue)queue.stats.released++;
      }
    }
    if(queue){
      queue.update(candidates.sort((a,b)=>a.priority-b.priority));
      if(!walk)queue.stop();
    }
  },meshes:()=>chunks.map(c=>c.mesh)};
}
