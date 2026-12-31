import * as T from 'three';
import { TIMES } from '../../src/light/hours.js';
import { Finish } from '../../src/light/finish.js';
import { FACE, L } from '../../src/light/chunks.js';
import { pass, GRAIN, VIEW, v, v4 } from '../../src/light/pass.js';
import { district, span } from './daylight.js';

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
  // The pilot has a single sun and a clear sky, with no weather or colour cast.
  const noon=TIMES.noon.look;
  finish.look={...finish.look,...noon,key:.42,con:1.52,cool:0,warm:.65,mist:0};
  let previous=-1;
  const lastDirection=new T.Vector3(),forward=new T.Vector3();
  return {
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
      const {width:w,height:h}=renderer.domElement;
      if(profile!==previous || w!==finish.size.x || h!==finish.size.y){
        finish.remembers=profile>=2;
        finish.level=profile===3?2:1;
        finish.resize(Math.max(2,w),Math.max(2,h),0);
        finish.fresh=true;
        previous=profile;
      }
      const dir=L.lSun.value;
      dir.set(sun.position.x-sun.target.position.x,sun.position.y-sun.target.position.y,
        sun.position.z-sun.target.position.z,0).normalize();
      dir.w=sun.intensity>0?1:0;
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
