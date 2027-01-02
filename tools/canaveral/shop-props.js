import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {withFinishes} from './room-surfaces.js';

// Modelos en metros. Se reutilizan las mismas mallas entre salas y un solo
// lote por perfil y material dentro de cada una, también en el escaparate.
const shapes=new Map();
const simpleShape={box:'box',soft:'box',rod:'lowRod',taper:'lowRod',
  ball:'lowBall',flask:'lowBase',dish:'lowBase',shade:'lowBase'};
// Igual número de lados y orientación en envases, tapones y etiquetas.
const profile=points=>new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),10);
const make={
  box:()=>new T.BoxGeometry(),
  soft:()=>new RoundedBoxGeometry(1,1,1,1,.12),
  rod:()=>new T.CylinderGeometry(.5,.5,1,10),
  taper:()=>new T.CylinderGeometry(.5,.36,1,10),
  ball:()=>new T.SphereGeometry(.5,8,5),
  ring:()=>new T.TorusGeometry(.45,.05,4,12),
  handle:()=>new T.TorusGeometry(.5,.009,4,12,Math.PI),
  lowRod:()=>new T.CylinderGeometry(.5,.5,1,6),
  lowBall:()=>new T.SphereGeometry(.5,5,3),
  lowBase:()=>new T.CylinderGeometry(.44,.5,1,6).translate(0,.5,0),
  // Perfiles apoyados en la base. Tanto el labio como el fondo de la vajilla
  // forman parte de la malla, para que se vean desde la altura de los ojos.
  flask:()=>profile([[0,0],[.45,0],[.5,.025],[.5,.57],[.47,.62],[.2,.73],[.18,.79],[.18,1],[0,1]]),
  dish:()=>profile([[0,0],[.29,0],[.45,.42],[.5,.89],[.49,1],[.43,.83],[.31,.24],[0,.24]]),
  shade:()=>profile([[.52,0],[.51,.24],[.43,.55],[.29,.8],[.08,1],[0,1]]),
  tumbler:()=>profile([[0,.01],[.39,.01],[.415,.06],[.5,1],[.47,1],[.38,.115],[0,.115]]),
  goblet:()=>profile([[0,0],[.38,0],[.38,.016],[.036,.051],[.032,.4],[.32,.455],
    [.476,.57],[.5,.715],[.39,1],[.373,1],[.472,.713],[.446,.58],[.305,.48],[0,.44]]),
  pane:()=>new T.BoxGeometry(),
  shadow:()=>new T.PlaneGeometry().rotateX(-Math.PI/2)
};

// Una sola pasada para el vidrio fino. Los brillos se desplazan con el ojo
// y quedan atenuados de frente, sin copiar el fotograma ni trazar rayos.
let glass;
function glassMaterial(){
  if(glass)return glass;
  glass=new T.MeshBasicMaterial({transparent:true,opacity:.09,depthWrite:false,color:0xbbd8d7});
  glass.onBeforeCompile=shader=>{
    const varying='varying vec3 glassNormal,glassEye;\n';
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      mat4 world=modelMatrix*instanceMatrix;
      glassNormal=normalize(transpose(inverse(mat3(world)))*normal);
      glassEye=cameraPosition-(world*vec4(position,1.)).xyz;
    `);
    shader.fragmentShader=varying+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 n=normalize(glassNormal),e=normalize(glassEye),r=reflect(-e,n);
      float edge=pow(1.-abs(dot(n,e)),2.);
      float glint=pow(max(0.,cos(15.*r.x+2.6*r.z)),58.)*.47;
      float shine=edge*.6+glint;
      outgoingLight=mix(vec3(.4,.6,.62),vec3(1.,.98,.86),min(1.,shine*2.));
      diffuseColor.a=min(.86,.064+shine);
      #include <opaque_fragment>
    `);
  };
  return glass;
}

let contact;
function contactMaterial(){
  if(contact)return contact;
  const size=64,pixels=new Uint8Array(size*size*4);
  for(let i=0;i<size*size;i++){
    const r2=((i%size+.5)/32-1)**2+((Math.floor(i/size)+.5)/32-1)**2;
    pixels[i*4+3]=Math.round(198*Math.max(0,1-r2)**3);
  }
  const map=new T.DataTexture(pixels,size,size);
  map.magFilter=map.minFilter=T.LinearFilter;
  map.needsUpdate=true;
  contact=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});
  return contact;
}

export function props(group,finish){
  const batches=new Map(),simple=new Map();
  const scale=new T.Vector3(),turn=new T.Euler(),tint=new T.Color(),matrix=new T.Matrix4();
  const colors=new Map();
  // Guardar las matrices ya resueltas y compartir la referencia entre
  // niveles. No descomponer cada matriz ni convertir dos veces el color.
  function local(x=0,y=0,z=0,yaw=0){
    const pose=new T.Matrix4().makeRotationY(yaw).setPosition(x,y,z);
    return (kind,u,h,v,a,b,c,color,rz=0,rx=0,ry=0)=>{
      if(!batches.has(kind))batches.set(kind,[]);
      if(rx||ry||rz)matrix.makeRotationFromEuler(turn.set(rx,ry,rz,'YXZ')).scale(scale.set(a,b,c));
      else matrix.makeScale(a,b,c);
      matrix.setPosition(u,h,v).premultiply(pose);
      const rgb=color?.color??color;
      if(rgb!==undefined&&!colors.has(rgb))colors.set(rgb,tint.setHex(rgb).clone());
      const item=[matrix.toArray(),colors.get(rgb),color?.finish??0];
      batches.get(kind).push(item);
      const target=simpleShape[kind];
      if(target&&Math.max(a*b,a*c,b*c)>.002){
        if(!simple.has(target))simple.set(target,[]);
        simple.get(target).push(item);
      }
    };
  }
  function build(parent,parts){
    for(const [kind,items] of parts){
      if(!shapes.has(kind))shapes.set(kind,make[kind]());
      const shadow=kind==='shadow',clear=kind==='pane'||kind==='goblet'||kind==='tumbler';
      const shape=withFinishes(shapes.get(kind),items);
      const batch=new T.InstancedMesh(shape,shadow?contactMaterial():clear?glassMaterial():finish,items.length);
      if(clear)batch.renderOrder=1;
      items.forEach(([m,color],i)=>{
        batch.instanceMatrix.array.set(m,16*i);
        if(!shadow&&!clear)batch.setColorAt(i,color);
      });
      parent.add(batch);
    }
  }
  // La sala y el escaparate usan el mismo eje y nivel de detalle. Agrupar
  // perfiles lejanos evita dibujar decenas de miles de caras de pocos píxeles.
  function flush(x,z,radius){
    if(!batches.size)return;
    const lod=new T.LOD(),near=new T.Group(),far=new T.Group();
    lod.position.set(x,1.3,z);
    for(const level of [near,far])level.position.copy(lod.position).negate();
    build(near,batches);
    build(far,simple);
    lod.addLevel(near,0);
    lod.addLevel(far,radius,.1);
    group.add(lod);
    batches.clear();
    simple.clear();
  }
  return {local,put:local(),flush};
}

export function plant(put,x,y,z,size){
  const h=size*.73;
  put('taper',x,y+h/2,z,size,h,size,0xdfd5c1);
  put('rod',x,y+h,z,size*.88,.008,size*.88,0x423325);
  for(let i=0;i<7;i++){
    const angle=i*2.4,r=size*(i%3)*.125;
    put('ball',x+Math.sin(angle)*r,y+h+size*.22,z+Math.cos(angle)*r,
      size*.25,size*(.85+.22*(i%3)),size*.14,i%2?0x355d37:0x758647,0,.2+i*.19,angle);
  }
}

// Las baldas de venta comparten paso de 34 cm. Atenuar el hueco del fondo
// y la unión de cada artículo con su balda sin proyectar sombras dinámicas.
export function shopFinish(x,w,depth,shelves){
  const finish=new T.MeshLambertMaterial();
  const bounds=new T.Vector4(x,x+w,depth,shelves?1:0);
  finish.onBeforeCompile=shader=>{
    shader.uniforms.shopBounds={value:bounds};
    shader.fragmentShader='uniform vec4 shopBounds;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eye=transpose(mat3(viewMatrix))*vViewPosition;
      vec3 p=cameraPosition-eye;
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      float side=min(p.x-shopBounds.x,shopBounds.y-p.x);
      float wall=min(side,shopBounds.z+p.z);
      float joint=abs(n.y)>.9?wall:min(p.y,3.16-p.y);
      float ao=.46+.54*smoothstep(0.,.42,joint);
      if(shopBounds.w>.5 && side<.74 && p.y<1.84 && p.z<-.83 && p.z> -6.94){
        float rise=mod(p.y,.34);
        float gap=smoothstep(.02,.66,side);
        ao*=.53+.47*gap;
        if(n.y<.85)ao*=.65+.35*smoothstep(.0,.072,rise);
      }
      float beam=cos(4.18879*(p.x-shopBounds.x-.75)) * cos(3.14159*(p.z+1.));
      outgoingLight*=ao*(.81+.09*beam+.078*n.y);
      vec3 h=normalize(normalize(eye)+normalize(vec3(.44,1.,.23)));
      outgoingLight+=vec3(.143,.133,.119)*pow(max(0.,dot(n,h)),32.);
      if(p.y>3.055 && n.y<-.9 && diffuseColor.r>.93)outgoingLight=diffuseColor.rgb;
      #include <opaque_fragment>
    `);
  };
  return finish;
}
