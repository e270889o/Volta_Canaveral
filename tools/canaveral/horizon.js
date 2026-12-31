import * as T from 'three';
import {step,terrain,shells} from './horizon.json';

// Background only, outside the playable square. No invented windows or shops.
export function horizon(){
  const vertices=[],colors=[],radius=(terrain.length-1)*step/2;
  const point=(i,j)=>[i*step-radius,terrain[j][i]-.09,j*step-radius];
  function triangle(a,b,c,shade){
    vertices.push(...a,...b,...c);
    colors.push(shade,shade,shade);
  }
  for(let j=0;j<terrain.length-1;j++)for(let i=0;i<terrain.length-1;i++){
    const a=point(i,j),b=point(i+1,j),c=point(i+1,j+1),d=point(i,j+1);
    if(a[0]>=-256 && a[2]>=-256 && c[0]<=256 && c[2]<=256)continue;
    triangle(a,b,c,0);triangle(a,c,d,0);
  }
  for(const [floors,line] of shells){
    const base=Math.min(...line.map(([x,z])=>terrain[Math.round((z+radius)/step)][Math.round((x+radius)/step)]));
    for(let i=1;i<line.length;i++){
      const [x,z]=line[i-1],[u,v]=line[i];
      const y=base+floors*3.1, a=[x,base-5,z],b=[u,base-5,v],c=[u,y,v],d=[x,y,z];
      const shade=.55+.4*Math.abs(x-u)/Math.max(.01,Math.hypot(x-u,z-v));
      triangle(a,b,c,shade);triangle(a,c,d,shade);
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('shade',new T.Float32BufferAttribute(colors,1));
  // Omit the pilot clipping planes for this one background mesh.
  const mesh=new T.Mesh(geo,new T.ShaderMaterial({
    uniforms:{skyLevel:{value:1}},side:T.DoubleSide,
    vertexShader:`attribute float shade; varying float tone; varying float dist;
      void main(){tone=shade;dist=distance(position,cameraPosition);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader:`uniform float skyLevel; varying float tone; varying float dist;
      void main(){
        vec3 base=tone==0.?vec3(.32,.33,.23):tone*vec3(.45,.43,.4);
        gl_FragColor=vec4(skyLevel*mix(base,vec3(.64,.76,.87),.25+.75*smoothstep(40.,680.,dist)),1.);
        #include <colorspace_fragment>
      }`
  }));
  mesh.userData.background=true;
  return mesh;
}
