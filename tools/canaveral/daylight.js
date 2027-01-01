import * as T from 'three';
import { Around } from '../../src/light/around.js';
import { RES } from '../../src/light/town.js';
import { TIMES } from '../../src/light/hours.js';
import { grade } from './terrain.js';

import { LAYER, TILE } from '../../src/road/stone.js';

// Volta's dirt layer is a wear mask, not a soil albedo.
export async function paving(renderer,images) {
  const maps={tStone:{value:null},tStoneN:{value:null}};
  const layers=[LAYER.smooth,LAYER.slab,LAYER.sett,LAYER.granite,LAYER.mastic,LAYER.dirt];
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  for(const [part,map] of Object.values(maps).entries()){
    const pixels=new Uint8Array(1024*1024*4*layers.length);
    for(let i=0;i<layers.length;i++){
      const img=new Image();
      img.src='data:image/webp;base64,'+images[part*layers.length+i];
      await img.decode();
      ctx.drawImage(img,0,0);
      pixels.set(ctx.getImageData(0,0,1024,1024).data,i*1024*1024*4);
    }
    const texture=new T.DataArrayTexture(pixels,1024,1024,layers.length);
    texture.wrapS=texture.wrapT=T.RepeatWrapping;
    texture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
    texture.magFilter=T.LinearFilter;
    texture.minFilter=T.LinearMipmapLinearFilter;
    texture.generateMipmaps=true;
    if(!part)texture.colorSpace=T.SRGBColorSpace;
    texture.needsUpdate=true;
    map.value=texture;
  }
  return layer=>{
    const index=layer===6?1:layer==='passage'?2:layer===14||layer==='path'?3:0;
    const material=new T.MeshStandardMaterial({side:T.DoubleSide});
    material.defines={PILOT_LAYER:index};
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,maps,{town:district,bounceMap:bounce,scaleMetres:{value:TILE[layers[index]]}});
      shader.vertexShader='varying vec2 worldXZ;\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\nworldXZ=(modelMatrix*vec4(position,1.)).xz;');
      shader.fragmentShader=`
        varying vec2 worldXZ;
        uniform highp sampler2DArray tStone,tStoneN;
        uniform sampler2D town,bounceMap;
        uniform float scaleMetres;
      `+shader.fragmentShader
        .replace('#include <map_fragment>',`
          vec2 metres=mat2(.825,-.565,.565,.825)*worldXZ;
          vec3 coord=vec3(metres/scaleMetres,float(PILOT_LAYER));
          vec4 grain=texture(tStoneN,coord);
          diffuseColor.rgb=texture(tStone,coord).rgb;
          vec4 wear=texture(tStone,vec3(metres/4.,5.));
          float bed=texture(tStone,vec3(metres/14.,1.)).r;
          #if PILOT_LAYER == 1
            vec3 granite=texture(tStone,vec3(metres/1.6,3.)).rgb;
            diffuseColor.rgb=mix(diffuseColor.rgb,granite,.24);
            vec2 tile=metres/vec2(.6,.4);
            tile.x+=.5*mod(floor(tile.y),2.);
            vec2 edge=(.5-abs(fract(tile)-.5))*vec2(.6,.4);
            float joint=1.-smoothstep(.001,.005+length(fwidth(metres))*.35,min(edge.x,edge.y));
            joint*=1.-smoothstep(.008,.045,length(fwidth(metres)));
            diffuseColor.rgb*=1.21+.24*fract(sin(dot(floor(tile),vec2(23.7,53.1)))*147.3)-.56*joint;
          #elif PILOT_LAYER == 2
            diffuseColor.rgb=diffuseColor.rgb*.61+vec3(.113,.105,.094);
            grain.rg=mix(vec2(.5),grain.rg,.38);
            grain.b=mix(.76,grain.b,.55);
          #elif PILOT_LAYER == 3
            diffuseColor.rgb*=vec3(1.15,.88,.59)*(.67+.85*bed);
            grain.b=.94;
          #else
            vec3 patchUV=vec3(metres/1.6,4.);
            float blend=.64*smoothstep(.30,.46,bed);
            diffuseColor.rgb=mix(diffuseColor.rgb,texture(tStone,patchUV).rgb,blend);
            grain=mix(grain,texture(tStoneN,patchUV),blend);
          #endif
          diffuseColor.rgb*=1.-dot(wear,vec4(.18,.19,.26,.12));
          grain.b=clamp(grain.b+.1*wear.b,.4,1.);
          vec2 mapUV=worldXZ/uTownSize+.5;
          float foot=texture(town,mapUV).g;
          float closeWall=0.,skyLoss=0.;
          for(int i=0;i<6;i++){
            float a=float(i)*1.047198;
            vec2 axis=vec2(cos(a),sin(a))/uTownSize;
            closeWall+=textureLod(town,mapUV+axis*.74,1.).g;
            float roof=textureLod(town,mapUV+axis*7.,3.).r*64.;
            skyLoss+=roof/(roof+7.);
          }
          float contact=min(.64,foot*.68+closeWall*.092);
          diffuseColor.rgb*=1.-contact;
        `)
        .replace('#include <aomap_fragment>',`
          #include <aomap_fragment>
          reflectedLight.indirectDiffuse*=1.-vec3(.118,.107,.088)*skyLoss;
          vec2 lightAtFoot=texture(bounceMap,mapUV).rg;
          reflectedLight.indirectDiffuse*=.62+.38*lightAtFoot.r;
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.066,.055,.041)*lightAtFoot.g;
          reflectedLight.indirectSpecular*=1.-contact;
        `)
        .replace('#include <roughnessmap_fragment>','float roughnessFactor=grain.b;')
        .replace('#include <normal_fragment_maps>',`
          vec2 slope=mat2(.825,.565,-.565,.825)*(grain.rg*2.-1.);
          normal=normalize(normal+mat3(viewMatrix)*vec3(slope.x,0.,slope.y));
        `);
      shader.uniforms.uTownSize=span;
      shader.fragmentShader='uniform float uTownSize,daylightFactor;\n'+shader.fragmentShader;
    };
    return material;
  };
}

const sunlight=new T.Vector3().setFromSphericalCoords(1,
  T.MathUtils.degToRad(59),T.MathUtils.degToRad(22));

// Static counterpart to Volta's rolling town cells. Bake the sky hemisphere
// once and recompute ground-level sunlight with the clock, at Volta's spacing in metres.
const bounce={value:null};
export const daylightFactor={value:1};
let refreshBounce;
function bakeBounce(ctx,side){
  const size=ctx.canvas.width, pixels=ctx.getImageData(0,0,size,size).data;
  const n=Math.ceil(side/RES), step=side/n, data=new Uint8Array(n*n*4);
  // Blue stores local grade in [-16,16] metres. Red remains height above grade.
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const y=grade(((i+.5)/size-.5)*side,((j+.5)/size-.5)*side);
    pixels[4*(j*size+i)+2]=Math.round((y+16)*255/32);
  }
  ctx.putImageData(new ImageData(pixels,size,size),0,0);
  const index=(x,z)=>4*(Math.floor(z*size/side)*size+Math.floor(x*size/side));
  const ground=k=>pixels[k+2]*32/255-16;
  const height=(x,z,y)=>{
    if(x<0||x>=side||z<0||z>=side)return 0;
    const k=index(x,z);
    return pixels[k]*64/255+ground(k)-y;
  };
  const rays=Array.from({length:12},(_,i)=>[Math.cos(i*Math.PI/6),Math.sin(i*Math.PI/6)]);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=(i+.5)*step,z=(j+.5)*step;
    const y=ground(index(x,z));
    let open=0;
    for(const [a,b] of rays){
      let slope=0;
      for(let d=1.5;d<64;d*=1.53)slope=Math.max(slope,height(x+d*a,z+d*b,y)/d);
      open+=1/(1+slope*slope);
    }
    data.set([Math.round(open*255/rays.length),0,0,255],4*(j*n+i));
  }
  refreshBounce=power=>{
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const x=(i+.5)*step,z=(j+.5)*step;
      const y=ground(index(x,z));
      let lit=power;
      for(let d=1;lit && d<110;d+=2){
        if(height(x+sunlight.x*d,z+sunlight.z*d,y)>sunlight.y*d)lit=0;
      }
      data[4*(j*n+i)+1]=Math.round(255*lit);
    }
    map.needsUpdate=true;
  };
  const map=new T.DataTexture(data,n,n);
  map.magFilter=map.minFilter=T.LinearFilter;
  map.needsUpdate=true;
  bounce.value=map;
}

// Static pilot version of Volta's town map. Paint roofs in height order,
// preserving holes and overlapping cadastral parts. Red stores metres / 64,
// green the actual ground footprint, excluding overhanging upper floors.
export const district={value:null},span={value:0};
export function townHeights(side){
  span.value=side;
  const roofs=[];
  return {
    add(shape,h,base){roofs.push({shape,h,base});},
    finish(fronts){
      const canvas=document.createElement('canvas');
      canvas.width=canvas.height=1024;
      const ctx=canvas.getContext('2d');
      // Opaque backing keeps antialiased boundary pixels proportional to
      // coverage when the canvas is uploaded without premultiplied alpha.
      ctx.fillStyle='#000';
      ctx.fillRect(0,0,canvas.width,canvas.height);
      const mask=document.createElement('canvas');
      mask.width=mask.height=1024;
      const floor=mask.getContext('2d');
      floor.fillStyle='#00ff00';
      for(const c of [ctx,floor]){
        c.translate(512,512);
        c.scale(1024/side,-1024/side);
      }
      for(const {shape,h,base} of roofs.sort((a,b)=>a.h-b.h)){
        const path=new Path2D();
        for(const ring of [shape,...shape.holes]){
          for(const [i,p] of ring.getPoints().entries()){
            if(i)path.lineTo(p.x,p.y);
            else path.moveTo(p.x,p.y);
          }
          path.closePath();
        }
        ctx.fillStyle='rgb('+Math.min(255,Math.round(h*255/64))+',0,0)';
        ctx.fill(path,'evenodd');
        if(base<.3)floor.fill(path,'evenodd');
      }
      // Include projecting shop bases before LOD compaction. These boxes
      // are not in the cadastral footprint. Ignore small trim.
      fronts.updateMatrixWorld(true);
      const m=new T.Matrix4(),point=new T.Vector3();
      fronts.traverse(mesh=>{
        if(mesh.userData.lod?.kind!=='facade')return;
        for(let i=0;i<mesh.count;i++){
          mesh.getMatrixAt(i,m);
          m.premultiply(mesh.matrixWorld);
          const e=m.elements;
          if(e[13]-.5*e[5]>.3 || e[5]<.7 || mesh.geometry.attributes.pane.getX(i)>.5)continue;
          floor.beginPath();
          for(const [x,z] of [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){
            point.set(x,0,z).applyMatrix4(m);
            floor.lineTo(point.x,-point.z);
          }
          floor.fill();
        }
      });
      ctx.resetTransform();
      ctx.globalCompositeOperation='lighter';
      ctx.drawImage(mask,0,0);
      const map=new T.CanvasTexture(canvas);
      map.flipY=false;
      bakeBounce(ctx,side);
      district.value=map;
      roofs.length=0;
    }
  };
}

// Estimate the visible sky in the outward hemisphere of a wall. The low
// warm return is diffuse light from paving. Preserve direct sunlight.
const wallLight=`
  #include <aomap_fragment>
  vec3 faceDir=inverseTransformDirection(normal,viewMatrix);
  if(faceDir.y<-.8)reflectedLight.indirectDiffuse*=vec3(.62,.67,.74);
  if(abs(faceDir.y)<.5){
    vec2 origin=streetPos.xz/uTownSize+.5;
    vec2 aim=faceDir.xz/uTownSize;
    vec2 across=vec2(-aim.y,aim.x);
    float blocked=0.;
    for(int i=-1;i<=1;i++){
      vec2 dir=aim+float(i)*across;
      vec2 nearSample=textureLod(town,origin+dir*6.,2.).rb;
      vec2 farSample=textureLod(town,origin+dir*21.,3.).rb;
      float nearH=dot(nearSample,vec2(64.,32.))-16.;
      float farH=dot(farSample,vec2(64.,32.))-16.;
      float slope=max(0.,max((nearH-streetPos.y)/6.,(farH-streetPos.y)/21.));
      blocked+=slope/(1.+slope);
    }
    float above=streetPos.y-(texture2D(town,origin).b*32.-16.);
    float low=1.-smoothstep(.0,10.,above);
    float foot=1.-smoothstep(.12,1.3,above);
    reflectedLight.indirectDiffuse*=vec3(1.02,1.055,1.11)-blocked*vec3(.18,.17,.15);
    vec2 groundLight=texture2D(bounceMap,origin+aim*4.).rg;
    float returnLight=.23+.37*groundLight.r+.95*groundLight.g;
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.114,.092,.069)*low*returnLight;
    reflectedLight.indirectDiffuse*=1.-.52*foot;
    reflectedLight.directDiffuse*=1.-.24*foot;
  }
`;

export function wallMaterial(options){
  const material=new T.MeshLambertMaterial(options);
  material.onBeforeCompile=shader=>{
    shader.uniforms.town=district;
    shader.uniforms.daylightFactor=daylightFactor;
    shader.uniforms.bounceMap=bounce;
    shader.uniforms.uTownSize=span;
    const vary='varying vec3 streetPos;\n';
    shader.vertexShader=vary+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nstreetPos=(modelMatrix*vec4(position,1.)).xyz;');
    shader.fragmentShader=vary+'uniform sampler2D town,bounceMap; uniform float uTownSize,daylightFactor;\n'+
      shader.fragmentShader.replace('#include <aomap_fragment>',wallLight);
  };
  return material;
}

export function daylight(renderer,scene,sun,roads) {
  // Mid-morning sidelight across the avenue, using Volta's day palette.
  const light=TIMES.noon;
  const direction=sunlight;
  sun.color.setHex(light.sun);
  sun.intensity=5.8;
  sun.target.position.set(-146,0,-59);
  scene.add(sun.target);
  sun.position.copy(sun.target.position).addScaledVector(direction,240);
  // One cached depth pass for the stationary pilot, not a shadow pass per frame.
  renderer.shadowMap.type=T.PCFShadowMap;
  renderer.shadowMap.autoUpdate=false;
  const resolution=Math.min(renderer.capabilities.maxTextureSize,2048);
  sun.shadow.mapSize.set(resolution,resolution);
  Object.assign(sun.shadow.camera,{left:-130,right:130,top:130,bottom:-130,near:1,far:480});
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias=.035;
  sun.shadow.bias=-.00015;
  sun.shadow.radius=1.6;
  scene.traverse(obj=>{
    if(!obj.isMesh || obj.userData.background || obj.material?.transparent || obj.parent===roads || (obj.geometry.type==='PlaneGeometry' && obj.parent===scene)) return;
    obj.castShadow=obj.userData.lod?.kind!=='contact';
    obj.receiveShadow=true;
  });
  const sky=new T.Mesh(new T.SphereGeometry(880,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{energy:{value:1.72},zenith:{value:new T.Color(light.zen)},horizon:{value:new T.Color(light.hor)},
      glow:{value:new T.Color(light.glow)},sunDir:{value:direction}},
    vertexShader:`varying vec3 ray;
    void main(){ray=position; gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,
    fragmentShader:`uniform float energy; uniform vec3 zenith,horizon,glow,sunDir;
    varying vec3 ray;
    float haze(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      vec4 n=fract(sin(dot(i,vec2(17.,83.))+vec4(0.,17.,83.,100.))*15832.);
      return mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
    }
    void main(){
      vec3 d=normalize(ray);
      float s=max(0.,dot(d,sunDir));
      vec3 col=mix(horizon,zenith,pow(max(d.y,0.),.65));
      vec2 p=d.xz/max(.09,d.y);
      p=vec2(p.x+.6*p.y,p.y-.6*p.x)*vec2(2.8,6.);
      float cirrus=haze(p)*.54+haze(p*2.7)*.29+haze(p*7.)*.17;
      col=mix(col*vec3(.75,.87,1.05),vec3(.91,.94,1.),.21*smoothstep(.5,.91,cirrus)*smoothstep(.06,.32,d.y));
      gl_FragColor=vec4(col*energy+glow*(.32*pow(s,9.)+1.3*pow(s,220.)+14.*pow(s,4200.)),1.);
      #include <colorspace_fragment>
    }`
  }));
  sky.frustumCulled=false;
  // Sample the procedural sky once. Preserve the independent map lighting.
  if(renderer.extensions.has('EXT_color_buffer_float')){
    const dome=new T.Scene();
    dome.add(sky);
    new Around(renderer,scene).take(dome);
  }
  scene.add(sky);
  const hemi=scene.children.find(o=>o.isHemisphereLight);

  const fog=new T.Fog(light.hor,72,350);
  fog.density=.00024;
  let walking=false,hdr=false,current,reach=530;
  const lamps=new Set(),horizons=[];
  scene.traverse(o=>{
    if(o.material?.userData?.lens)lamps.add(o.material);
    if(o.material?.uniforms?.skyLevel)horizons.push(o.material.uniforms.skyLevel);
  });
  function illuminate(){
    if(!current)return;
    const h=current.elevation;
    const smooth=(a,b)=>T.MathUtils.smoothstep(h,a,b);
    const twilight=smooth(-8,5),day=smooth(2,26),power=smooth(0,12)*(.62+.38*day);
    const palette=key=>new T.Color(TIMES.night[key])
      .lerp(new T.Color(TIMES.golden[key]),twilight).lerp(new T.Color(light[key]),day);
    const u=sky.material.uniforms;
    u.zenith.value.copy(palette('zen'));
    u.horizon.value.copy(palette('hor'));
    u.glow.value.copy(palette('glow')).multiplyScalar(smooth(0,3));
    u.energy.value=(hdr?1.72:1)*(.055+.945*twilight);
    fog.color.copy(u.horizon.value).multiplyScalar(.14+.86*twilight);
    scene.environmentIntensity=walking ? .24*(.03+.97*twilight) : 0;
    sun.color.copy(palette('sun'));
    sun.intensity=(hdr?5.8:2.65)*power;
    hemi.color.setHex(0x91acdc).lerp(new T.Color(0xd8ebff),twilight);
    hemi.groundColor.setHex(0x5c6686).lerp(new T.Color(0xe7cdb5),twilight);
    hemi.intensity=walking?(hdr?1.05:1.65)*(.14+.86*twilight):1.65;
    // Keep the plan readable at night while retaining the real solar direction.
    if(!walking){
      hemi.color.setHex(0xd8ebff);
      hemi.groundColor.setHex(0xe7cdb5);
      // Shift diffuse fill into direct light without changing night readability.
      hemi.intensity=2.75-1.62*power;
      sun.intensity+=.52*power;
    }
    daylightFactor.value=.035+.965*twilight;
    for(const level of horizons)level.value=daylightFactor.value;
    for(const lamp of lamps)lamp.emissive.setHex(0xffda92).multiplyScalar(3*(1.-twilight));
    sun.position.copy(sun.target.position).addScaledVector(direction,reach);
    renderer.shadowMap.needsUpdate=true;
  }
  const apply=(on,size=2048)=>{
    const target=Math.min(renderer.capabilities.maxTextureSize,size);
    if(!target || sun.shadow.mapSize.x!==target){
      sun.shadow.map?.dispose();
      sun.shadow.map=null;
      if(target)sun.shadow.mapSize.set(target,target);
    }
    walking=sky.visible=on;
    hdr=on && target && scene.environment;
    scene.fog=on?fog:null;
    const extent=on?130:380;
    reach=on?240:530;
    if(!on)sun.target.position.set(0,0,0);
    Object.assign(sun.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,far:on?480:1060});
    sun.shadow.camera.updateProjectionMatrix();
    sun.castShadow=target>0;
    illuminate();
    renderer.shadowMap.enabled=sun.castShadow;
    renderer.shadowMap.needsUpdate=sun.castShadow;
  };
  apply.time=state=>{
    current=state;
    direction.fromArray(state.vector);
    refreshBounce(T.MathUtils.smoothstep(state.elevation,0,12));
    illuminate();
  };
  // Only rebuild the stationary depth map after a substantial walk.
  apply.follow=(eye,radius=0)=>{
    if(!sun.castShadow)return;
    const extent=walking?130:Math.max(180,Math.ceil(radius/100)*100);
    const changed=sun.shadow.camera.right!==extent;
    if(!changed&&Math.hypot(eye.x-sun.target.position.x,eye.z-sun.target.position.z)<54)return;
    if(changed){
      reach=extent+150;
      Object.assign(sun.shadow.camera,{left:-extent,right:extent,top:extent,bottom:-extent,far:2*reach});
      sun.shadow.camera.updateProjectionMatrix();
    }
    sun.target.position.set(Math.round(eye.x/24)*24,eye.y,Math.round(eye.z/24)*24);
    sun.position.copy(sun.target.position).addScaledVector(direction,reach);
    renderer.shadowMap.needsUpdate=true;
  };
  return apply;
}

// Approximate reflected skyline without rendering the town again for each window.
export function facadeBatch(colors,opening,finish=()=>0) {
  const glass=new Set([0x536573,0x788589,0x899496,0x899da1,0x687379,0xa6bcb9,0x69787b]);
  const geometry=new T.BoxGeometry();
  geometry.setAttribute('pane',new T.InstancedBufferAttribute(
    Float32Array.from(colors,(c,i)=>{
      // Reflective glass alone never implies an occupied room. Keep the
      // role in the existing attribute so it follows the LOD instance.
      const role=opening(i);
      if(role==='room')return 2; // parallax interior
      if(role==='window')return 3;
      if(role)throw new Error('Rol de fachada desconocido '+role);
      return glass.has(c)?1:Math.min(0,finish(c));
    }),1));
  const material=new T.MeshStandardMaterial({roughness:.82});
  material.onBeforeCompile=shader=>{
    shader.uniforms.town=district;
    shader.uniforms.daylightFactor=daylightFactor;
    shader.uniforms.bounceMap=bounce;
    shader.uniforms.uTownSize=span;
    const vary='varying float isGlass; varying vec3 windowCoord; varying vec3 streetPos; varying vec3 bayCoord; varying vec2 baySize; varying vec3 bayView;\n';
    shader.vertexShader=vary+'attribute float pane;\n'+shader.vertexShader
      .replace('#include <begin_vertex>',`
        #include <begin_vertex>
        mat4 pose=modelMatrix*instanceMatrix;
        streetPos=(pose*vec4(position,1.)).xyz;
        isGlass=pane;
        bayCoord=vec3(0.);
        bayView=vec3(0.);
        baySize=vec2(0.);
        windowCoord=vec3(0.,0.,-1.);
        if(pane>1.5){
          bool side=length(pose[0].xyz)<length(pose[2].xyz);
          if(abs(side?normal.x:normal.z)>.9){
            // One stable decision per opening, independent of world-space
            // fragment position, camera, face winding and draw order.
            vec3 p=fract(pose[3].xyz*vec3(.1031,.1030,.0973));
            p+=dot(p,p.yzx+33.33);
            windowCoord=vec3(side?position.zy:position.xy,fract((p.x+p.y)*p.z));
          }
        }
        if(pane==2. && normal.z<-.9){
          // The pane always faces local -Z. Use metres, not the thin glass
          // scale, for rays into the recess. The seed survives LOD compaction.
          baySize=vec2(length(pose[0].xyz),length(pose[1].xyz));
          vec3 fromEye=streetPos-cameraPosition;
          bayView=vec3(dot(fromEye,normalize(pose[0].xyz)),fromEye.y,
                       dot(fromEye,normalize(pose[2].xyz)));
          bayCoord=vec3(position.xy,fract(dot(pose[3].xyz,vec3(.317,.583,.163))));
        }
      `);
    shader.fragmentShader=vary+bayRoom+'uniform sampler2D town,bounceMap; uniform float uTownSize,daylightFactor;\n'+shader.fragmentShader
      .replace('#include <roughnessmap_fragment>','float roughnessFactor=isGlass>.5?.17:(diffuseColor.r>.5?.57:.8)+.12*max(abs(rim.x),abs(rim.y));')
      .replace('#include <normal_fragment_maps>',`
        #include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(-wn.z*rim.x,rim.y,wn.x*rim.x)*.21);
      `)
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix);
        vec2 rim=vec2(0.);
        if(isGlass<.5 && abs(wn.y)<.2){
          vec2 wall=vec2(dot(streetPos.xz,vec2(-wn.z,wn.x)),streetPos.y);
          vec2 brick=wall/vec2(.24,.065);
          brick.x+=.5*mod(floor(brick.y),2.);
          vec2 seam=abs(fract(brick)-.5);
          vec2 pix=fwidth(wall);
          float detail=1.-smoothstep(.023,.126,pix.y);
          float joints=1.-smoothstep(.03,.16,pix.x);
          float mortar=max(joints*smoothstep(.455,.495,seam.x),smoothstep(.38,.49,seam.y));
          float tone=fract(sin(dot(mod(floor(brick),128.),vec2(4.7,1.3)))*1234.);
          if(isGlass<-.5){
            float pitch=isGlass< -1.5? .09:.042;
            float slat=smoothstep(.73,.97,fract(wall.y/pitch));
            diffuseColor.rgb*=1.-.44*slat*(1.-smoothstep(.01,pitch,pix.y));
            if(isGlass< -1.5)diffuseColor.rgb*=.91+.15*fract(sin(floor(wall.x*132.))*231.);
          }else if(diffuseColor.r>.055){
            rim=sign(fract(brick)-.5)*smoothstep(vec2(.39),vec2(.485),seam)
              *(1.-smoothstep(.007,.05,length(pix)));
            float contrast=diffuseColor.r>.4?-.29:.55;
            diffuseColor.rgb*=1.+detail*(.16*(tone-.5)*joints+contrast*mortar);
          }
          else diffuseColor.rgb*=1.-.17*detail*smoothstep(.7,.95,fract(wall.y*25.));
        }
      `)
      .replace('#include <aomap_fragment>',wallLight)
      .replace('#include <opaque_fragment>',`
        if(isGlass>.5){
          vec3 view=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-view,normal),viewMatrix);
          float skyline=1.;
          for(int i=0;i<18;i++){
            float d=3.+float(i)*5.;
            vec3 q=streetPos+ray*d;
            float roof=dot(textureLod(town,q.xz/uTownSize+.5,1.).rb,vec2(64.,32.))-16.;
            skyline=min(skyline,smoothstep(roof-.55,roof+.55,q.y));
          }
          vec3 sky=mix(vec3(.58,.69,.76),vec3(.11,.25,.46),max(0.,ray.y));
          vec3 street=vec3(.052,.069,.083)+.035*max(ray.y,0.);
          float fresnel=pow(1.-abs(dot(view,normal)),3.);
          vec3 reflection=mix(street,sky,skyline)*daylightFactor;
          if(isGlass>1.5 && bayView.z>0. && distance(cameraPosition,streetPos)<90.){
            vec3 room=lookInside(bayCoord,bayView)*daylightFactor;
            outgoingLight=mix(room,reflection,.245+.58*fresnel);
          }else{
            outgoingLight=mix(outgoingLight,reflection,.43+.4*fresnel);
          }
        }
        if(windowCoord.z>.68){
          vec2 uv=windowCoord.xy;
          float warmth=fract(windowCoord.z*17.);
          vec3 lamp=mix(vec3(.48,.255,.112),vec3(.38,.315,.238),warmth);
          float reveal=1.-.35*smoothstep(.35,.50,max(abs(uv.x),abs(uv.y)));
          outgoingLight+=(1.-daylightFactor)*lamp*reveal*(.85+.36*uv.y);
        }
        #include <opaque_fragment>
      `);
  };
  const mesh=new T.InstancedMesh(geometry,material,colors.length);
  mesh.userData.lod={kind:'facade'};
  return mesh;
}

// Adapted from roomLook (src/facade/shader.js). A single room spans the
// mullions of a bay. Only the opaque front pane runs this intersection.
const bayRoom=`
vec3 lookInside(vec3 panePos,vec3 sight){
  float seed=panePos.z;
  vec3 start=vec3(panePos.xy*baySize,0.);
  vec3 ray=sight/max(.05,sight.z);
  vec3 bounds=vec3(.5*baySize+vec2(.2,.27),2.6+seed);
  vec3 t=(bounds-start*sign(ray))/max(abs(ray),vec3(.0001));
  float k=min(t.z,min(t.x,t.y));
  vec3 hit=start+k*ray;
  vec3 paint=mix(vec3(.29,.245,.204),vec3(.18,.22,.235),seed);
  vec3 room=paint*.43;
  if(k==t.y){
    room=hit.y>0.?paint*.78:vec3(.076,.056,.043);
    // Edge shadow and ceiling return at the back wall.
    room*=.63+.37*smoothstep(0.,.42,bounds.z-hit.z);
  }else if(k==t.z){
    vec2 p=abs(hit.xy-vec2(seed-.5,.2));
    room=mix(room,vec3(.046,.063,.071),1.-smoothstep(.31,.38,max(p.x*.74,p.y)));
  }
  // Curtains on a separate plane just behind the glazing; soft, stable
  // folds fade out with distance. Closed roller shutters are opaque boxes.
  vec2 q=start.xy+.18*ray.xy;
  float edge=abs(q.x+.12*(seed-.5));
  float veil=smoothstep(.86-.62*seed,.97-.62*seed,edge);
  float nearWeight=1.-smoothstep(15.,52.,length(sight));
  float folds=.9+nearWeight*(.14*sin(q.x*34.+seed)+.06*cos(q.x*63.));
  room=mix(room,vec3(.37,.354,.31)*folds,.88*veil);
  vec2 rim=vec2(.5)-abs(panePos.xy);
  return room*(.57+.43*smoothstep(.0,.075,min(rim.x,rim.y)));
}
`;

// Sample the same height field as the glazing. Keep the coat highlight
// separate from body colour so dark paint still reflects the sky.
export function lacquer(shader){
  shader.uniforms.town=district;
  shader.uniforms.daylightFactor=daylightFactor;
  shader.uniforms.bounceMap=bounce;
  shader.uniforms.uTownSize=span;
  shader.fragmentShader='uniform sampler2D town,bounceMap; uniform float uTownSize,daylightFactor;\n'+shader.fragmentShader
    .replace('#include <opaque_fragment>',`
      vec3 eyeRay=normalize(vViewPosition);
      vec3 reflected=inverseTransformDirection(reflect(-eyeRay,normal),viewMatrix);
      vec3 worldPos=cameraPosition-transpose(mat3(viewMatrix))*vViewPosition;
      float visibleSky=smoothstep(-.04,.1,reflected.y);
      for(int k=1;k<=6;k++){
        vec3 q=worldPos+reflected*(float(k)*7.);
        float roof=textureLod(town,q.xz/uTownSize+.5,1.).r*64.;
        visibleSky=min(visibleSky,smoothstep(roof-1.,roof+1.,q.y));
      }
      float coat=.035+.49*pow(1.-abs(dot(eyeRay,normal)),4.);
      vec3 reflectedSky=mix(vec3(.69,.76,.86),vec3(.16,.33,.62),max(0.,reflected.y));
      outgoingLight=mix(outgoingLight,mix(vec3(.07,.08,.096),reflectedSky,visibleSky)*daylightFactor,coat);
      #include <opaque_fragment>
    `);
}
