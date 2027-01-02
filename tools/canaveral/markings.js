import * as T from 'three';
import { STONE } from '../../src/road/kerb.js';
import { hash } from '../../src/data.js';

// Volta's metre spacing, centred between measured kerbs. Reserve the
// projecting lip at both ends, including on oblique approaches.
export function crossingBars(paint,{x,z,c,s,w,side}){
  const [a,b]=side.map(r=>r?.t??w/2);
  const count=Math.floor(a+b);
  // Delibes 25 junto a Igualdad, dir1 pos002 h330. La calzada del lado de
  // la farmacia lleva dos hileras discontinuas y una línea de detención.
  const pharmacy=Math.hypot(x+82.576,z+31.655)<.45;
  if(pharmacy){
    const shift=(b-a)/2;
    paint.mark(x-s*shift-2.17*c,z+c*shift-2.17*s,-s,c,a+b-.56,.33,undefined,.31);
  }
  for(let i=0;i<count;i++){
    const d=(b-a+i*2-count+1)/2;
    const u=x-s*d,v=z+c*d;
    if(side.some(r=>r && (u-r.x)*r.nx+(v-r.z)*r.nz+
      1.5*Math.abs(c*r.nx+s*r.nz)+.25*Math.abs(c*r.nz-s*r.nx)>-.15))continue;
    const wear=.18+.12*hash(i,Math.round(z));
    if(pharmacy){
      for(const sign of [-1,1])paint.mark(u+sign*c*1.25,v+sign*s*1.25,c,s,.48,.5,undefined,wear);
    }else paint.mark(u,v,c,s,3,.5,undefined,wear);
  }
}

// One mipmapped grain field for both surfaces. Coordinates are in metres,
// so the wear remains fixed when the camera or the render scale changes.
export function roadMaterials(){
  const pixels=Uint8Array.from({length:256*256},(_,i)=>255*hash(i,83));
  const grain=new T.DataTexture(pixels,256,256,T.RedFormat);
  grain.wrapS=grain.wrapT=T.RepeatWrapping;
  grain.generateMipmaps=true;
  grain.minFilter=T.LinearMipmapLinearFilter;
  grain.magFilter=T.LinearFilter;
  grain.needsUpdate=true;
  function surface(options,attributes,assign,code){
    const mat=new T.MeshStandardMaterial(options);
    mat.customProgramCacheKey=()=>attributes;
    mat.onBeforeCompile=shader=>{
      shader.uniforms.uGrain={value:grain};
      const vary='varying vec4 markUV; varying vec4 pigment;\n';
      shader.vertexShader=vary+attributes+'\n'+shader.vertexShader.replace(
        '#include <begin_vertex>','#include <begin_vertex>\n'+assign);
      shader.fragmentShader=vary+'uniform sampler2D uGrain;\n'+shader.fragmentShader.replace(
        '#include <map_fragment>',code);
    };
    return mat;
  }
  const paintMaterial=surface({transparent:true,depthWrite:false,roughness:.7},
    'attribute vec3 aU; attribute vec4 aP;',
    'markUV=vec4(position.xz,aU.yz); pigment=aP;',
    `
      vec2 p=markUV.xy;
      float grit=texture2D(uGrain,p/1.35).r;
      float patchiness=texture2D(uGrain,p/13.).r;
      float edge=markUV.w-abs(markUV.z);
      float age=pigment.a+.21*(1.-smoothstep(.0,.04,edge));
      float coverage=smoothstep(age-.14,age+.13,grit*.64+patchiness*.36);
      diffuseColor=vec4(pigment.rgb*(.72+.4*grit),.93*coverage);
    `);
  const curbMaterial=surface({color:0xb6afa3,roughness:.88},
    'attribute vec2 aK;', 'markUV=vec4(aK,0.,0.); pigment=vec4(0.);',
    `
      vec2 p=markUV.xy;
      float cell=p.x/${STONE};
      float joint=abs(fract(cell+.5)-.5)*${STONE};
      float px=fwidth(p.x);
      float seam=(1.-smoothstep(.003,.009+px*.45,joint))*(1.-smoothstep(.01,.055,px));
      float stone=texture2D(uGrain,vec2(floor(cell)/256.,.5)).r;
      float speck=texture2D(uGrain,p/1.35).r;
      diffuseColor.rgb*=.72+.29*speck+.22*stone-.48*seam;
      diffuseColor.rgb*=1.-.38*smoothstep(.31,.43,p.y);
    `);
  return {paintMaterial,curbMaterial};
}
