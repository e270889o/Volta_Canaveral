import * as T from 'three';
import { TIMES } from '../../src/light/hours.js';
import { Finish } from '../../src/light/finish.js';
import { FACE, L } from '../../src/light/chunks.js';
import { pass, GRAIN, VIEW, v, v4 } from '../../src/light/pass.js';
import { district, span, daylightFactor } from './daylight.js';

// Volta's regular light chunks depend on a streamed city. Supply just the
// view-space normal, roughness, Fresnel share and ambient fraction to Finish.
function outputs(){
  T.ShaderChunk.common+='\n#ifdef MANY_OUT\n'+FACE+'\n#endif\n';
  T.ShaderChunk.opaque_fragment+=`
    #if defined(MANY_OUT) && defined(OPAQUE) && (defined(STANDARD) || defined(PHONG))
      {
        float facing=abs(dot(normal,normalize(vViewPosition)));
        #ifdef STANDARD
          float rough=roughnessFactor;
          float strength=rough<.32?.18:.04;
        #else
          float rough=clamp(sqrt(2./(2.+shininess)),.12,.94);
          float strength=.058;
        #endif
        pc_face=vec4(octa(normal),rough,envShare(strength,rough,facing));
        float indirect=length(reflectedLight.indirectDiffuse);
        gl_FragColor.a=clamp(indirect/(indirect+length(reflectedLight.directDiffuse)+.001),.16,.94);
      }
    #endif
  `;
}

// Volta's shafts integrate light along each view ray. Sample the pilot's
// roof field instead of the streamed shadow cascade and wind uniform block.
function air(){
  return pass({tZ:v(null),P:v4(),eye:v(new T.Vector3()),back:v(new T.Matrix3()),
    sun:v(null),light:v(null),thick:v(0),mist:v(0),tick:v(0),town:district,span},`
    uniform highp sampler2D tZ,town;
    uniform vec3 eye,sun,light; uniform mat3 back; uniform float tick,span,thick;
    ${VIEW} ${GRAIN}
    void main(){
      vec3 ray=back*vp(u,1.);
      float far=min(texture2D(tZ,u).r,150.);
      float g=.72, s=max(0.,dot(normalize(ray),sun));
      float phase=(1.-g*g)*.0796/pow(1.+g*g-2.*g*s,1.5);
      float j=grain(gl_FragCoord.xy,tick),lit=0.;
      for(int i=0;i<16;i++){
        float f=(float(i)+j)/16.;
        vec3 p=eye+ray*f*f*far;
        float visible=1.;
        for(int k=0;k<6;k++){
          vec3 q=p+sun*(1.+float(k*k)*1.8);
          float roof=textureLod(town,q.xz/span+.5,1.).r*64.;
          visible=min(visible,smoothstep(roof-.6,roof+.6,q.y));
        }
        lit+=visible*(2.*float(i)+1.)/256.;
      }
      gl_FragColor=vec4(light*(phase+.02)*lit*far*length(ray)*thick,1.);
    }`);
}

export function optics(renderer,sun){
  const gl=renderer.getContext();
  if(!renderer.extensions.has('EXT_color_buffer_float') || gl.getParameter(gl.MAX_DRAW_BUFFERS)<3)
    return {draw:(scene,camera)=>renderer.render(scene,camera),reset(){}};
  const finish=new Finish(renderer);
  outputs();
  finish.warm=false;
  finish.streaks=false;
  finish.mAir.dispose();
  finish.mAir=air();
  // La iluminación del cielo y la niebla ya se aplican en daylight.
  const noon=TIMES.noon.look;
  finish.look={...finish.look,...noon,key:.42,con:1.52,cool:0,warm:.65,mist:0};
  let previous=-1;
  const lastDirection=new T.Vector3(),forward=new T.Vector3();
  function resize(profile){
    const {width:w,height:h}=renderer.domElement;
    if(profile!==previous || w!==finish.size.x || h!==finish.size.y){
      finish.remembers=profile>=2;
      finish.level=profile===3?2:1;
      finish.resize(Math.max(2,w),Math.max(2,h),0);
      finish.fresh=true;
      previous=profile;
    }
  }
  function prepareEffects(profile){
    const {mesh,scene,camera}=finish.painter,original=mesh.material;
    const passes=[finish.mZ,finish.mAO,finish.mBlur,finish.mJoin,finish.mDown,
      finish.mUp,finish.mEye,finish.mOut];
    if(profile>=2)passes.push(finish.mSteady);
    if(profile===3||__WET_REFLECTIONS__)passes.push(finish.mMir,finish.mStreak);
    if(profile===3)passes.push(finish.mAir,finish.mSoft);
    try{
      renderer.setRenderTarget(finish.out);
      mesh.material=passes;
      renderer.compile(scene,camera);
      renderer.setRenderTarget(null);
      mesh.material=finish.mEnd;
      renderer.compile(scene,camera);
    }finally{
      mesh.material=original;
      renderer.setRenderTarget(null);
    }
  }
  return {
    async prepare(scene,camera,profile){
      if(profile>0){
        resize(profile);
        prepareEffects(profile);
        renderer.setRenderTarget(finish.rt);
      }
      let compilation;
      try{compilation=renderer.compileAsync(scene,camera);}
      finally{renderer.setRenderTarget(null);}
      await compilation;
      if(!profile)return;
      const top=camera.clone();
      top.position.set(0,400,0);
      top.rotation.set(-Math.PI/2,0,0);
      top.aspect=1;
      top.fov=90;
      top.updateProjectionMatrix();
      const target=finish.alike(1,1,0);
      try{
        renderer.setRenderTarget(target);
        renderer.render(scene,top);
      }finally{
        renderer.setRenderTarget(null);
        target.dispose();
        renderer.shadowMap.needsUpdate=renderer.shadowMap.enabled;
      }
    },
    // Los lotes de detalle se destruyen al salir del sector. No pueden
    // reaparecer con la misma identidad durante la ventana de Motion.
    release(mesh){finish.motion.crowds.delete(mesh);},
    reset(){finish.blank=finish.fresh=true;},
    draw(scene,camera,profile){
      if(profile===0){
        if(previous>0){
          for(const target of finish.all)target.dispose();
          finish.all=[];
        }
        renderer.setRenderTarget(null);
        renderer.render(scene,camera);
        previous=0;
        return;
      }
      resize(profile);
      const dir=L.lSun.value;
      dir.set(sun.position.x-sun.target.position.x,sun.position.y-sun.target.position.y,
        sun.position.z-sun.target.position.z,0).normalize();
      dir.w=sun.intensity>0?1:0;
      // Reutilizar el revelado HDR. La altura solar y el crepúsculo se
      // calculan por separado para no confundir un día cubierto con la noche.
      const light=daylightFactor.value;
      const lowSun=light*(1-T.MathUtils.smoothstep(dir.y,.05,.57));
      const look=finish.look;
      look.con=1.48+.15*light+.05*lowSun;
      look.sat=1.06+.05*light;
      look.key=.43-.025*light+.018*lowSun;
      look.cool=.76+.54*lowSun;
      look.warm=.18+.35*light+.60*lowSun;
      look.bloom=.046-.019*light+.012*lowSun;
      L.lSunC.value.set(sun.color.r,sun.color.g,sun.color.b).multiplyScalar(sun.intensity);
      camera.updateMatrixWorld();
      // Camera reprojection handles walking. A snap turn has little history in common.
      camera.getWorldDirection(forward);
      if(lastDirection.dot(forward)<.8)finish.blank=true;
      lastDirection.copy(forward);
      try{finish.picture(scene,camera,1.93,camera.position.y);}
      finally{renderer.setRenderTarget(null);}
    }
  };
}
