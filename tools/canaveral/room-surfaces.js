import * as T from 'three';
import {roomIds,shopDepth} from './shop-layout.js';
import {printAtlas,printRows} from './shop-print.js';

// El mapa es escalar y lineal. La primera fila del WebP corresponde al umbral.
// Se decodifica una sola vez, en paralelo con la construcción de la calle.
let atlas,grain;
export const surfaceReady=typeof document==='undefined'?null:new T.TextureLoader()
  .loadAsync(typeof __ROOM_LIGHT__==='undefined'?'./data/runtime/room-light.webp':__ROOM_LIGHT__)
  .then(texture=>{
    texture.flipY=false;
    texture.format=T.RedFormat;
    texture.generateMipmaps=false;
    texture.minFilter=T.LinearFilter;
    atlas=texture;
  });

// Una textura periódica de ruido con mipmaps. Los canales guardan veta,
// grano fino y árido a varias escalas, todos en el mismo espacio lineal.
function grainTexture(){
  const size=256,pixels=new Uint8Array(size*size*4);
  let seed=139;
  const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>24);
  const grid=Uint8Array.from({length:size*size},next);
  function noise(x,y,n){
    const u=x*n/size,v=y*n/size,a=u|0,b=v|0;
    const at=(i,j)=>grid[(i%n)+(j%n)*size];
    return ((at(a,b)*(1-u+a)+at(a+1,b)*(u-a))*(1-v+b)+
      (at(a,b+1)*(1-u+a)+at(a+1,b+1)*(u-a))*(v-b))/255;
  }
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=4*(x+y*size),large=noise(x,y,8),mid=noise(x,y,32),fine=noise(x,y,128);
    const wave=2*Math.PI*y/size;
    const lines=wave*22+4.2*large+.91*mid+.32*fine+1.5*Math.sin(wave*4);
    pixels[i]=112+40*Math.sin(lines)+18*Math.sin(lines*3+.3*mid)+55*fine;
    pixels[i+1]=next();
    pixels[i+2]=255*(.35*large+.31*mid+.34*fine);
    pixels[i+3]=255;
  }
  const map=new T.DataTexture(pixels,size,size);
  map.magFilter=T.LinearFilter;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.generateMipmaps=true;
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.needsUpdate=true;
  return map;
}

export const timber=color=>({color,finish:1});
export const alloy=color=>({color,finish:2});
export const fabric=color=>({color,finish:3});
export const enamel=color=>({color,finish:4});
export const bottleGlass=color=>({color,finish:5});
export const pegboard=color=>({color,finish:6});

// Los perfiles de un lote comparten los vértices. Solo se añade un byte por
// instancia para distinguir los acabados sin abrir una llamada por material.
export function withFinishes(shape,items,id=item=>item[2]){
  if(!items.some(id))return shape;
  const g=new T.BufferGeometry();
  g.setIndex(shape.index);
  for(const [key,attribute] of Object.entries(shape.attributes))g.setAttribute(key,attribute);
  g.setAttribute('shopFinish',new T.InstancedBufferAttribute(Uint8Array.from(items,id),1));
  return g;
}

export function surfaces(material,shop){
  if(typeof document==='undefined')return;
  grain??=grainTexture();
  const {name,x,w}=shop;
  const cell=roomIds.indexOf(name);
  if(cell<0)throw Error('Falta el mapa de luz de '+name);
  const layout=new T.Vector4(x,w,shopDepth(shop),cell);
  const original=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.defaultAttributeValues={shopFinish:[0]};
  material.customProgramCacheKey=()=>key+'-room-surfaces';
  material.onBeforeCompile=(shader,renderer)=>{
    original.call(material,shader,renderer);
    shader.uniforms.roomAtlas={value:atlas};
    shader.uniforms.roomLayout={value:layout};
    shader.uniforms.roomNoise={value:grain};
    shader.uniforms.roomPrint={value:printAtlas()};
    shader.vertexShader='attribute float shopFinish; flat varying float vFinish; varying vec2 printUv;\n'+
      shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vFinish=shopFinish;printUv=uv;');
    shader.fragmentShader=surfaceShader+shader.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      if(vFinish>=16.){
        float design=vFinish-(vFinish>=64.?64.:16.);
        const float rows=${printRows}.;
        vec2 cell=vec2(mod(design,4.),rows-1.-floor(design*.25));
        vec2 paperUv=printUv;
        if(vFinish>=64.)paperUv.x=fract(2.*paperUv.x+(design<4.?.5:0.));
        diffuseColor.rgb*=texture2D(roomPrint,(cell+.028+.944*paperUv)/vec2(4.,rows)).rgb;
      }
    `).replace('#include <opaque_fragment>',`
      vec3 toViewer=transpose(mat3(viewMatrix))*vViewPosition;
      outgoingLight=roomSurface(cameraPosition-toViewer,inverseTransformDirection(normal,viewMatrix),
        normalize(toViewer),outgoingLight,diffuseColor.rgb);
      #include <opaque_fragment>
    `);
  };
}

const surfaceShader=`
uniform sampler2D roomNoise;
uniform sampler2D roomAtlas;
uniform vec4 roomLayout;
uniform sampler2D roomPrint;
flat varying float vFinish;
varying vec2 printUv;
float grainHash(vec2 q){
  vec3 p=fract(vec3(q.xyx)*vec3(.1031,.103,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float jointLine(vec2 q,vec2 size,vec2 pixel){
  vec2 b=abs(fract(q+.5)-.5)*size;
  vec2 a=1.-smoothstep(vec2(.0002),vec2(.002)+pixel,b);
  return max(a.x*min(1.,.003/pixel.x),a.y*min(1.,.003/pixel.y));
}
vec3 roomSurface(vec3 p,vec3 n,vec3 eyeDir,vec3 base,vec3 albedo){
  vec3 axis=abs(n);
  vec2 uv=axis.y>max(axis.x,axis.z)?p.xz:(axis.x>axis.z?p.zy:p.xy);
  vec2 pixel=max(fwidth(uv),vec2(.0001));
  vec3 grit=texture2D(roomNoise,uv*1.72).rgb-.5;
  vec2 plan=vec2((p.x-roomLayout.x)/roomLayout.y,-p.z/roomLayout.z);
  vec2 tile=vec2(mod(roomLayout.w,4.),floor(roomLayout.w*.25))*vec2(512.,416.);
  bool floorFace=p.y<.006 && n.y>.95;
  bool rear=-p.z>roomLayout.z-.116 && n.z>.95;
  bool side=min(p.x-roomLayout.x,roomLayout.x+roomLayout.y-p.x)<.128 && axis.x>.95;
  float occlusion=1.;
  if(floorFace||rear||side){
    vec2 samplePx=clamp(plan*vec2(512.,256.),vec2(1.),vec2(511.,255.));
    float row=clamp(80.*p.y/3.15,1.,79.);
    if(rear)samplePx=vec2(samplePx.x,256.+row);
    if(side)samplePx=vec2((plan.x<.5?0.:256.)+samplePx.y,336.+row);
    occlusion=texture2D(roomAtlas,(tile+samplePx)/vec2(2048.,1664.)).r;
    occlusion=min(1.,occlusion*1.12);
  }
  bool boards=roomLayout.w==1. || roomLayout.w==6. || roomLayout.w==7. || roomLayout.w==8.;
  float rough=.05;
  if(floorFace){
    vec2 size=boards?vec2(1.48,.167):vec2(.60);
    vec2 q=uv/size;
    if(boards)q.x+=grainHash(vec2(floor(q.y),1.));
    float choice=grainHash(floor(q));
    float joint=jointLine(q,size,pixel);
    if(boards){
      vec3 grain=texture2D(roomNoise,uv*vec2(.41,2.1)+choice).rgb-.5;
      base*=vec3(.87,.75,.66)*(.81+.32*choice+.37*grain.r+.32*grain.b+.13*grit.g);
    }else{
      base*=.91+.106*choice+.26*grit.b+.154*grit.g;
    }
    base*=1.-.56*joint;
    rough=.085;
  }else if(vFinish==1.){
    vec2 coord=uv*vec2(.47,3.8);
    vec3 grain=texture2D(roomNoise,coord).rgb-.5;
    base*=.97+.54*grain.r+.32*grain.b+.113*grit.g;
    rough=.14;
  }else if(vFinish==2.){
    base*=.87+.09*grit.g;
    rough=.49;
  }else if(vFinish==3.){
    base*=.95+.51*grit.g+.26*grit.b;
    base+=vec3(.048)*pow(1.-abs(dot(eyeDir,n)),3.);
    rough=.015;
  }else if(vFinish==6.){
    float r=length(fract(uv*40.)-.5);
    float aa=clamp(max(pixel.x,pixel.y)*40.,.02,.37);
    base*=1.-.81*(1.-smoothstep(.128-aa,.128+aa,r))*(1.-smoothstep(.17,.37,aa));
    rough=.075;
  }else if(vFinish==4. || vFinish==5.){
    rough=vFinish>4.5?.71:.37;
  }else if(rear||side||p.y>3.055){
    base*=.97+.19*grit.g+.13*grit.b;
    rough=.0;
  }else{
    base*=1.+.069*grit.g;
  }
  // Reflejo de franjas luminosas y ventanas. Se calcula en metros de la
  // sala, también desde la cámara asimétrica que mira por el escaparate.
  vec3 r=reflect(-eyeDir,n);
  float rim=pow(1.-clamp(dot(eyeDir,n),0.,1.),4.);
  float h=(3.11-p.y)/max(r.y,.04);
  vec2 hit=p.xz+r.xz*h;
  vec2 stepSize=roomLayout.w==0.?vec2(2.,1.54):vec2(1.5,2.);
  vec2 delta=abs(fract((hit-vec2(roomLayout.x,0.))/stepSize)-.5);
  vec2 spread=roomLayout.w==0.?vec2(.061,.48):vec2(.29,.084);
  vec2 dist=max(delta-spread,0.);
  float stripe=exp2(-62.*dot(dist,dist))*smoothstep(.07,.46,r.y);
  float shopfront=smoothstep(.5,.99,r.z)*smoothstep(-.3,.05,r.y);
  float glint=rough*(.36*stripe+.11*shopfront+.35*rim);
  if(floorFace)glint*=.23+.6*rim;
  if(p.y<3.05)base+=glint*mix(vec3(.85,.89,.98),vec3(1.,.82,.57),float(boards));
  if(roomLayout.w>0. && plan.y>.91 && p.y<2.8){
    float x=p.x-roomLayout.x-.5*roomLayout.y;
    float span=floor((roomLayout.y-.9)/4.32);
    x-=2.16*clamp(floor(x/2.16+.5),-span,span);
    vec3 beam=vec3(x,p.y-1.86,p.z+roomLayout.z-.1);
    float wash=exp2(-dot(beam*vec3(3.9,1.85,3.6),beam));
    base+=wash*(base*.57+.063)*vec3(1.,.84,.61);
  }
  return base*occlusion;
}
`;
