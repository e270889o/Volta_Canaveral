import * as T from 'three';
import {bounceGrid} from './bounce.js';

// Una celda cada dos muestras del mapa de rebote. Cada canal contiene la
// apertura hemisférica de una altura sobre el suelo, de abajo arriba.
const field={value:null},tint={value:new T.Vector3()};
export function bakeProbes(side,size,n,rays,heights){
  const width=Math.ceil(n/2);
  const bytes=new Uint8Array(width*width*4);
  bounceGrid(side,size,width,heights,bytes).sky(rays,[0,4,10,20]);
  const texture=new T.DataTexture(bytes,width,width);
  texture.minFilter=texture.magFilter=T.LinearFilter;
  texture.needsUpdate=true;
  field.value=texture;
}

const night=new T.Vector3(.088,.075,.069);
const dusk=new T.Vector3(.135,.076,.044);
const day=new T.Vector3(.114,.092,.069);
export function probeTime(elevation){
  tint.value.copy(night).lerp(dusk,T.MathUtils.smoothstep(elevation,-8,0))
    .lerp(day,T.MathUtils.smoothstep(elevation,0,18));
}

export function bindProbes(shader){
  shader.uniforms.skyProbes=field;
  shader.uniforms.probeTint=tint;
  shader.fragmentShader='uniform sampler2D skyProbes; uniform vec3 probeTint;\n'+shader.fragmentShader;
}

// Mantener la muestra de sol sobre pavimento, la luz directa y la emisión
// de ventanas. Atenuar el rebote cuando el punto de consulta cae en un muro.
export const probeLight=`
    vec2 sampleUV=origin+aim*3.;
    vec4 access=texture2D(skyProbes,sampleUV);
    float openness=above<4.?mix(access.r,access.g,clamp(above/4.,0.,1.)):
      above<10.?mix(access.g,access.b,(above-4.)/6.):
      mix(access.b,access.a,clamp((above-10.)/10.,0.,1.));
    float obstacle=texture2D(town,sampleUV).r*64.;
    float outside=1.-smoothstep(.15,1.5,obstacle);
    float indirect=(.23+.37*openness+.95*groundLight.g)*outside;
    reflectedLight.indirectDiffuse*=mix(.84,1.04,openness);
    reflectedLight.indirectDiffuse+=diffuseColor.rgb*probeTint*low*indirect;
`;
