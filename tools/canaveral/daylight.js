import * as T from 'three';
import { TIMES } from '../../src/light/hours.js';

// As in Volta's road/stone, generate the surface once and tile in world metres.
export function paving(layer) {
  const size=512,canvas=document.createElement('canvas');
  canvas.width=canvas.height=size;
  const ctx=canvas.getContext('2d');
  let seed=layer;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const slabs=layer===6;
  ctx.fillStyle=slabs?'#898683':'#535659';
  ctx.fillRect(0,0,size,size);
  if(slabs) for(let row=0;row<12;row++) for(let col=-1;col<8;col++){
    const c=166+Math.floor(random()*18);
    ctx.fillStyle='rgb('+c+','+(c-2)+','+(c-6)+')';
    ctx.fillRect(col*64+(row%2)*32,row*size/12,63,size/12-1);
  }
  const pixels=ctx.getImageData(0,0,size,size);
  for(let i=0;i<pixels.data.length;i+=4){
    const grit=(random()+random()-1)*(slabs?16:41);
    for(let k=0;k<3;k++)pixels.data[i+k]+=grit;
  }
  ctx.putImageData(pixels,0,0);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.anisotropy=4;
  return new T.MeshLambertMaterial({map,side:T.DoubleSide});
}

export function daylight(renderer,scene,sun,roads) {
  const light=TIMES.noon;
  const direction=new T.Vector3().setFromSphericalCoords(1,
    T.MathUtils.degToRad(90-light.el),T.MathUtils.degToRad(180-light.az));
  sun.color.setHex(light.sun);
  sun.intensity=2.45;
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
  sun.shadow.normalBias=.09;
  sun.shadow.bias=-.00015;
  sun.shadow.radius=1.6;
  scene.traverse(obj=>{
    if(!obj.isMesh || obj.parent===roads || (obj.geometry.type==='PlaneGeometry' && obj.parent===scene)) return;
    obj.castShadow=obj.userData.lod?.kind!=='contact';
    obj.receiveShadow=true;
  });
  const sky=new T.Mesh(new T.SphereGeometry(880,32,16),new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,
    uniforms:{zenith:{value:new T.Color(light.zen)},horizon:{value:new T.Color(light.hor)},
      glow:{value:new T.Color(light.glow)},sunDir:{value:direction}},
    vertexShader:`varying vec3 ray;
    void main(){ray=position; gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);}`,
    fragmentShader:`uniform vec3 zenith,horizon,glow,sunDir;
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      float s=max(0.,dot(d,sunDir));
      vec3 col=mix(horizon,zenith,pow(max(d.y,0.),.65));
      gl_FragColor=vec4(col+glow*(.17*pow(s,9.)+.52*pow(s,220.)),1.);
      #include <colorspace_fragment>
    }`
  }));
  sky.frustumCulled=false;
  scene.add(sky);
  const fog=new T.Fog(light.hor,95,365);
  return (on,size=2048)=>{
    const target=Math.min(renderer.capabilities.maxTextureSize,size);
    if(!target || sun.shadow.mapSize.x!==target){
      sun.shadow.map?.dispose();
      sun.shadow.map=null;
      if(target)sun.shadow.mapSize.set(target,target);
    }
    sky.visible=on;
    scene.fog=on?fog:null;
    sun.castShadow=on && target>0;
    renderer.shadowMap.enabled=sun.castShadow;
    renderer.shadowMap.needsUpdate=on;
  };
}

// Approximate reflected skyline without rendering the town again for each window.
export function facadeBatch(colors) {
  const glass=new Set([0x536573,0x788589,0x899496,0x899da1,0x687379,0xa6bcb9,0x69787b]);
  const geometry=new T.BoxGeometry();
  geometry.setAttribute('pane',new T.InstancedBufferAttribute(
    Float32Array.from(colors,c=>glass.has(c)?1:0),1));
  const material=new T.MeshLambertMaterial();
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float pane; varying float isGlass;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\nisGlass=pane;');
    shader.fragmentShader='varying float isGlass;\n'+shader.fragmentShader
      .replace('#include <opaque_fragment>',`
        if(isGlass>.5){
          vec3 view=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-view,normal),viewMatrix);
          float angle=atan(ray.x,ray.z);
          float block=floor(angle*6.);
          float height=.12+.21*fract(sin(block*37.42)*253.);
          float skyline=smoothstep(height-.012,height+.012,ray.y);
          vec3 sky=mix(vec3(.58,.69,.76),vec3(.11,.25,.46),max(0.,ray.y));
          vec3 street=vec3(.045,.065,.075)+vec3(.06)*fract(block*.35);
          float fresnel=pow(1.-abs(dot(view,normal)),3.);
          outgoingLight=mix(outgoingLight,mix(street,sky,skyline),.43+.4*fresnel);
        }
        #include <opaque_fragment>
      `);
  };
  const mesh=new T.InstancedMesh(geometry,material,colors.length);
  mesh.userData.lod={kind:'facade'};
  return mesh;
}
