import {salesArea,counterLength} from './hardware-layout.js';

// Los dos paños y la puerta comparten un sistema en metros desde la jamba izquierda.
// Se reutiliza el material del atlas. No hay geometría ni luz residencial en el local.
export function hardwareDisplay(material,shop){
  const compile=material.onBeforeCompile;
  material.onBeforeCompile=shader=>{
    compile(shader);
    shader.uniforms.hardware={value:[shop.u,shop.w,shop.door]};
    const vary='varying vec3 shopRay;\n';
    shader.vertexShader=vary+shader.vertexShader.replace('#include <project_vertex>',`
      #include <project_vertex>
      vec3 towardStore=(modelMatrix*vec4(transformed,1.)).xyz-cameraPosition;
      shopRay=vec3(dot(towardStore,modelMatrix[0].xyz),towardStore.y,
                   -dot(towardStore,modelMatrix[2].xyz));
    `);
    shader.fragmentShader=vary+interior+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec2 metres=vMapUv*vec2(40.96,5.12)-vec2(hardware.x,.62);
      float sill=abs(metres.x-hardware.z)<.78?.12:.47;
      float head=abs(metres.x-hardware.z)<.83?2.68:3.;
      if(metres.x>.2 && metres.x<hardware.y-.2 && metres.y>sill && metres.y<head && shopRay.z>.01){
        float blend=1.-smoothstep(24.,38.,length(shopRay));
        if(blend>0.){
          vec3 stock=hardwareRoom(metres,shopRay.xy/shopRay.z)*.31;
          float angle=1.-normalize(shopRay).z;
          vec3 reflected=mix(vec3(.045,.073,.08),vec3(.21,.26,.31),smoothstep(-.1,.35,normalize(shopRay).y));
          diffuseColor.rgb=mix(diffuseColor.rgb,mix(stock,reflected,.17+.56*angle*angle),blend);
        }
      }
    `);
  };
}

const interior=`
uniform vec3 hardware;
float boxLabel(vec2 uv,vec2 size){
  vec2 edge=abs(uv)-size;
  return 1.-smoothstep(-.004,.004,max(edge.x,edge.y));
}
vec3 hardwareShelf(vec2 p,float width,float height){
  vec2 cell=p/vec2(width,height);
  vec2 uv=fract(cell)-.5;
  float n=fract(sin(dot(floor(cell),vec2(4.13,11.27)))*392.5);
  vec3 carton=n<.27?vec3(.55,.082,.026):n<.59?vec3(.68,.46,.068):
              n<.81?vec3(.43,.47,.45):vec3(.043,.115,.14);
  vec3 shelf=mix(vec3(.028,.028,.022),carton,boxLabel(uv+vec2(0.,.04),vec2(.46,.29+n*.12)));
  shelf=mix(shelf,vec3(.68,.68,.59),boxLabel(uv-vec2(0.,.11),vec2(.34,.08)));
  shelf=mix(shelf,carton*.27,boxLabel(uv-vec2(0.,.1),vec2(.23,.021)));
  if(n<.24){
    // Lata con tapas metálicas y etiqueta.
    shelf=vec3(.022);
    if(abs(uv.x)<.38 && uv.y<.34){
      float shade=.68+.29*cos(uv.x*6.);
      shelf=shade*(abs(uv.y+.04)>.326?vec3(.68):abs(uv.y)<.13?vec3(.76,.71,.64):carton);
    }
  }else if(n>.7){
    // Maletín bajo con asa y dos cierres.
    shelf=mix(vec3(.021),carton,boxLabel(uv+vec2(0.,.17),vec2(.45,.26)));
    if(abs(uv.x)<.2 && uv.y>.09 && uv.y<.25 && (abs(uv.x)>.146 || uv.y>.2))shelf=vec3(.14);
    if(abs(abs(uv.x)-.27)<.048 && abs(uv.y)<.061)shelf=vec3(.81,.51,.08);
  }
  if(uv.y<-.42)shelf=vec3(.23,.25,.24);
  if(uv.y<-.47)shelf=vec3(.065,.067,.06);
  return shelf;
}
vec3 hardwareRoom(vec2 entry,vec2 slope){
  vec2 span=vec2(hardware.y,3.15);
  vec2 walls=mix(entry,span-entry,step(vec2(0.),slope))/max(abs(slope),vec2(.0001));
  float rear=${salesArea.toFixed(1)}/hardware.y;
  float d=min(rear,min(walls.x,walls.y));
  vec2 hit=entry+slope*d;
  vec3 color;
  if(d==walls.y){
    if(slope.y>0.){
      color=vec3(.37,.35,.3);
      if(abs(fract(d*.65)-.5)<.055 && abs(fract(hit.x*.55)-.5)<.34)color=vec3(.97,.93,.8);
    }else{
      vec2 tile=fract(vec2(hit.x,d)*2.);
      color=vec3(.29,.30,.31)*(.79+.21*step(.024,min(tile.x,tile.y)));
    }
  }else{
    float along=d==walls.x?d:hit.x;
    color=hit.y<2.21?hardwareShelf(vec2(along,hit.y),.31,.42):vec3(.72,.72,.68);
    if(hit.y<.13)color=vec3(.57,.67,.025);
    if(hit.y>2.26 && hit.y<2.58 && along>3.1 && along<13.2){
      color=hit.y<2.31?vec3(.56,.64,.04):vec3(.023,.026,.034);
    }
  }
  // El mostrador queda delante del almacén. Su ubicación es provisional.
  float desk=rear-3.48;
  vec2 q=entry+slope*desk;
  if(d>desk && abs(q.x-hardware.z)<${(counterLength/2).toFixed(2)}){
    if(q.y<1.09)color=abs(q.y-.8)<.03?vec3(.59,.62,.04):q.y>1.03?vec3(.46,.43,.32):vec3(.04,.05,.06);
    if(abs(q.y-2.57)<.16)color=vec3(.04,.05,.06);
  }
  color*=.68;
  // Expositores a dos profundidades. Mantener el paso central libre.
  for(int i=0;i<2;i++){
    float depth=i==0?1.48:.39;
    vec2 p=entry+slope*depth;
    float height=i==0?1.52:1.24;
    if(depth<d && p.y<height && p.y>.14 && abs(p.x-hardware.z)>.94 && p.x>.12 && p.x<hardware.y-.12){
      color=hardwareShelf(p-vec2(0.,.14),i==0?.23:.33,(height-.14)/4.);
      if(i==0)color*=.65;
      if(p.y<.24)color=vec3(.56,.65,.025);
    }
  }
  return color;
}
`;
