import * as T from 'three';

// Volumen local de ocupación de los expositores. El primer nivel describe
// piezas sólidas y las mipmaps promedian el espacio ocupado a varias escalas.
// Se crea al amueblar, sin renderizar la sala desde cámaras auxiliares.
function occupancy(x,width,depth,boxes,rounds){
  const nx=96,ny=48,nz=256;
  const cells=new Uint8Array(nx*ny*nz);
  const sx=nx/width,sy=ny/3.2,sz=nz/depth;
  for(const parts of [boxes,rounds]){
    for(const [u,y,v,w,h,d,,turn] of parts){
      // Las luminarias y las líneas de junta no deben proyectar una franja
      // negra en el techo o en el suelo. El perímetro se trata aparte.
      if(y>=3.06||y<=.01||u<=x||u>=x+width||v<=-depth)continue;
      const rx=(turn?h:w)*.5,ry=(turn?w:h)*.5;
      const left=Math.max(0,Math.floor((u-x-rx)*sx)),right=Math.min(nx,Math.ceil((u-x+rx)*sx));
      const low=Math.max(0,Math.floor((y-ry)*sy)),high=Math.min(ny,Math.ceil((y+ry)*sy));
      const back=Math.max(0,Math.floor((-v-d*.5)*sz)),front=Math.min(nz,Math.ceil((-v+d*.5)*sz));
      for(let k=back;k<front;k++)for(let j=low;j<high;j++){
        const offset=(k*ny+j)*nx;
        cells.fill(255,offset+left,offset+right);
      }
    }
  }
  const map=new T.Data3DTexture(cells,nx,ny,nz);
  map.format=T.RedFormat;
  map.generateMipmaps=true;
  // Cada sonda ya elige su propia escala fija. Evitar leer dos mipmaps
  // por sonda y por fragmento en la GPU móvil.
  map.minFilter=T.LinearMipmapNearestFilter;
  map.magFilter=T.LinearFilter;
  map.needsUpdate=true;
  return map;
}

export function aisleLighting(material,x,width,depth,boxes,rounds){
  const rackMap={value:occupancy(x,width,depth,boxes,rounds)};
  const lamp={value:0};
  const bounds={value:new T.Vector3(x,width,depth)};
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{rackMap,roomBounds:bounds,roomLamp:lamp});
    shader.fragmentShader=lighting+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 roomNormal=inverseTransformDirection(normal,viewMatrix);
      vec3 toEye=transpose(mat3(viewMatrix))*vViewPosition;
      vec3 local=cameraPosition-toEye;
      local.x-=roomBounds.x;
      local.z=-local.z;
      roomNormal.z=-roomNormal.z;
      toEye.z=-toEye.z;
      outgoingLight=aisleLight(local,roomNormal,normalize(toEye),outgoingLight,diffuseColor.rgb);
      #include <opaque_fragment>
    `);
  };
  return day=>{lamp.value=.18+.51*(1-day);};
}

// Posiciones en metros, +Z hacia el fondo, también en la proyección de calle.
const lighting=`
uniform highp sampler3D rackMap;
uniform vec3 roomBounds;
uniform float roomLamp;
float stripDistance(float x){
  return abs(x-clamp(1.+2.*floor(x*.5),1.,5.));
}
vec3 aisleLight(vec3 p,vec3 n,vec3 eye,vec3 light,vec3 albedo){
  float dist=stripDistance(p.x);
  float wash=exp2(-dist*dist*2.);
  float row=1.-.1*min(p.z*.12,1.);
  vec3 lit=light*vec3(.72,.76,.82)+albedo*roomLamp*vec3(.87,.86,.82);
  lit*=row*(.72+.38*wash+.13*n.y+.09*n.z);
  // No hay expositores por encima de las luminarias.
  if(p.y>3.055 && n.y<-.9){
    if(p.y<3.09 && albedo.r>.95)return vec3(1.,.992,.9);
    vec2 grid=abs(fract(p.xz/vec2(.6,1.2))-.5);
    vec2 aa=max(fwidth(p.xz),vec2(.001));
    float seam=max(smoothstep(.494-aa.x,.5,grid.x),smoothstep(.497-aa.y,.5,grid.y));
    return (lit*.8+vec3(.29,.295,.3)*exp2(-dist*dist*12.))*(1.-.11*seam);
  }
  vec3 invSize=1./vec3(roomBounds.y,3.2,roomBounds.z);
  float nearBlock=textureLod(rackMap,(p+n*.139)*invSize,1.).r;
  float midBlock=textureLod(rackMap,(p+n*.32)*invSize,3.).r;
  float ao=exp2(-2.25*nearBlock-1.6*midBlock);
  float wall=min(min(p.x,roomBounds.y-p.x),roomBounds.z-p.z);
  // Oclusión del encuentro con suelo y paredes, sin oscurecer el propio plano.
  float corner=abs(n.y)>.9?wall:min(p.y,3.2-p.y);
  lit*=ao*(.42+.58*smoothstep(0.,.39,corner));
  // Rebote de la entrada y brillo satinado de las luminarias sobre la baldosa.
  float daylight=exp2(-max(p.z,0.)*.6);
  lit+=albedo*vec3(.22,.25,.3)*daylight*ao;
  if(p.y<.012 && n.y>.95){
    float hit=p.x-3.1*eye.x/max(.05,eye.y);
    float stripe=stripDistance(hit);
    float gloss=exp2(-stripe*stripe*9.);
    float tile=fract(dot(floor(p.xz*2.),vec2(.371,.679)));
    lit*=.92+.11*tile;
    lit+=ao*vec3(.98,.97,.89)*(.048+.11*pow(1.-eye.y,3.))*gloss;
  }
  return lit;
}
`;
