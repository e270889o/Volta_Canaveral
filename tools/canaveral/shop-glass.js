import * as T from 'three';
import {daylightFactor} from './daylight.js';
import {grade} from './terrain.js';

// Huecos de vidrio en metros desde el eje de entrada. Respetar pavés,
// carteles, jambas, guías, zócalos y la persiana cerrada del mercado.
function panes({name,kind,x,w}){
  if(name==='Casa Elías')return [[-1.6,1.09,.25,2.66],[1.19,3.3,1.03,2.73]];
  if(name==='Galerna')return [[-7.77,-1.94,.28,2.96],[-.94,1.15,.15,2.95],[2.31,6.54,.28,2.96]];
  if(name==='Nine Fitness')return [[-31.25,-5.84,.32,2.94,-.123],[-1.16,1.16,.19,2.86]];
  if(!kind){
    const sill=name==='redpiso'?.8:1.08;
    return [[-.66,.66,.17,3.14],[x+.19,-.93,sill,3.14],[.93,x+w-.19,sill,3.14]];
  }
  const half=kind==='vet'?.57:kind==='pharmacy'?1.095:.83;
  const door=[-half+.05,half-.05,.14,2.68];
  if(kind==='vet')return [door,[1.61,3.38,.49,2.95]];
  const right=[half+.04,x+w-.21,.49,2.95];
  if(kind==='lottery'||kind==='pharmacy')return [door,right];
  return [door,[x+.21,-half-.04,.49,2.95],right];
}

function glazing(d){
  const pos=[],uv=[],indices=[];
  const base=u=>grade(d.origin.x+u*d.c,d.origin.z+u*d.s);
  for(const [a,b,y0,y1,z=.025] of panes(d)){
    if(a>=b)continue;
    const i=pos.length/3;
    for(const [u,y] of [[a,y0],[b,y0],[b,y1],[a,y1]]){
      pos.push(u,base(u)+y,z);
      uv.push((u-d.x)/d.w,y/3.2);
    }
    indices.push(i,i+1,i+2,i,i+2,i+3);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const mesh=new T.Mesh(geometry,new T.MeshBasicMaterial({
    transparent:true,depthWrite:false,opacity:.87,side:T.FrontSide
  }));
  // Un único reflejo de cielo y pavimento aproximado por el ángulo de
  // incidencia, sin volver a dibujar la calle ni ocultar la sala tras el vidrio.
  mesh.material.onBeforeCompile=shader=>{
    shader.uniforms.streetDay=daylightFactor;
    const varying='varying vec3 paneEye;\n';
    shader.vertexShader=varying+shader.vertexShader.replace('#include <begin_vertex>',`
      #include <begin_vertex>
      paneEye=(cameraPosition-(modelMatrix*vec4(position,1.)).xyz)*mat3(modelMatrix);
    `);
    shader.fragmentShader=varying+'uniform float streetDay;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 dir=normalize(paneEye);
      float rim=1.-clamp(dir.z,0.,1.);
      float reflection=.043+.42*rim*rim*rim;
      vec3 sky=mix(vec3(.085,.103,.119),vec3(.49,.65,.82),smoothstep(-.4,.15,-dir.y));
      float sunlight=clamp(streetDay,0.,1.);
      vec3 glass=diffuseColor.rgb*vec3(.87,.916,.935)*(.76+.24*sunlight);
      diffuseColor.rgb=mix(glass,sky*(.055+.945*sunlight),reflection);
    `);
  };
  mesh.position.copy(d.origin).setY(0);
  mesh.rotation.y=-d.turn;
  mesh.updateMatrixWorld();
  mesh.visible=false;
  return mesh;
}

// Una proyección asimétrica por local visible. El mismo mobiliario se
// observa desde la acera y al atravesar la puerta. Sin cámara por cristal.
export function shopGlass(scene,doors,furnish){
  const camera=new T.PerspectiveCamera(),frustum=new T.Frustum(),vp=new T.Matrix4();
  const group=new T.Group(),slots=[];
  group.visible=false;
  scene.add(group);
  for(const d of doors){
    d.glass=glazing(d);
    group.add(d.glass);
  }
  return function project(renderer,eye,level){
    group.visible=!!eye;
    if(!eye)return;
    eye.updateMatrixWorld();
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse));
    const visible=[];
    for(const d of doors){
      d.glass.visible=false;
      const dx=eye.position.x-d.origin.x,dz=eye.position.z-d.origin.z;
      const u=dx*d.c+dz*d.s,v=dz*d.c-dx*d.s;
      const distance=Math.hypot(u-T.MathUtils.clamp(u,d.x,d.x+d.w),v);
      if(v<.18||distance>24||!frustum.intersectsObject(d.glass))continue;
      visible.push({d,u,v,distance});
    }
    visible.sort((a,b)=>a.distance-b.distance);
    const previous=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
    try{
      for(let i=0;i<Math.min(visible.length,level<2?3:4);i++){
        const {d,u,v,distance}=visible[i];
        const h=eye.position.y-grade(d.origin.x,d.origin.z);
        const slot=slots[i]??={rt:new T.WebGLRenderTarget(i?512:1024,i?256:512)};
        const tolerance=.004*distance;
        if(slot.d!==d||slot.frame!==d.customerFrame||Math.abs(u-slot.u)+Math.abs(v-slot.v)+Math.abs(h-slot.h)>tolerance){
          d.room??=furnish(d);
          const n=v+.11,k=n/v;
          camera.position.set(u,h,v);
          camera.projectionMatrix.makePerspective((d.x-u)*k,(d.x+d.w-u)*k,(3.2-h)*k,-h*k,n,v+32);
          camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
          renderer.setRenderTarget(slot.rt);
          renderer.render(d.room.scene,camera);
          Object.assign(slot,{d,u,v,h,frame:d.customerFrame});
        }
        const mat=d.glass.material;
        mat.map=slot.rt.texture;
        mat.opacity=(d.name==='redpiso'?.66:d.name==='Casa Elías'?.42:.9)*(1-T.MathUtils.smoothstep(distance,17,24));
        d.glass.visible=true;
      }
    }finally{
      renderer.setRenderTarget(previous);
      renderer.shadowMap.needsUpdate=shadow;
    }
  };
}
