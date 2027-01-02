import * as T from 'three';

// Relieve de la excavación. Se agrupan las caras por acabado para que el
// pelo, las vetas del hielo y los cables no supongan una llamada por pieza.
// Una textura de grano compartida, proyectada en metros, evita cortes
// entre triángulos. La luz y el hielo conservan sus propios colores.
let grain;
function strata(){
  if(!grain){
    const values=new Uint8Array(128*128);
    let s=1421;
    for(let i=0;i<values.length;i++)values[i]=(s=Math.imul(s,16807)>>>0)>>>24;
    grain=new T.DataTexture(values,128,128,T.RedFormat);
    grain.wrapS=grain.wrapT=T.RepeatWrapping;
    grain.magFilter=T.LinearFilter;
    grain.minFilter=T.LinearMipmapLinearFilter;
    grain.generateMipmaps=grain.needsUpdate=true;
  }
  const m=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
  m.onBeforeCompile=shader=>{
    shader.uniforms.strata={value:grain};
    shader.vertexShader='varying vec3 place;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nplace=position;');
    shader.fragmentShader='varying vec3 place; uniform sampler2D strata;\n'+shader.fragmentShader
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        vec2 st=place.xy+place.z*vec2(.416,.72);
        float grit=texture2D(strata,st*.28).r;
        float crack=texture2D(strata,st*.075).r;
        float broad=texture2D(strata,st*.021).r;
        float tone=.44+.36*grit+.35*crack+.28*broad;
        diffuseColor.rgb*=tone*tone*(.72+.35*smoothstep(.15,.43,crack));
      `);
  };
  return m;
}
export function sculpture(scene){
  let seed=812;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const bins=[[],[]].map(()=>({p:[],c:[]}));
  const point=new T.Vector3(),color=new T.Color(),matrix=new T.Matrix4(),rotation=new T.Quaternion();
  function face(a,b,c,hex,shade=1,lit=false){
    const bin=bins[+lit];
    color.set(hex).multiplyScalar(shade);
    for(const v of [a,b,c]){
      bin.p.push(v.x,v.y,v.z);
      bin.c.push(color.r,color.g,color.b);
    }
  }
  const cube=new T.BoxGeometry().toNonIndexed(),rocks=[0,1,2].map(n=>new T.IcosahedronGeometry(1,n));
  function solid(g,xyz,scale,hex,angles,jitter,lit){
    rotation.setFromEuler(new T.Euler(...angles));
    matrix.compose(new T.Vector3(...xyz),rotation,new T.Vector3(...scale));
    const pos=g.attributes.position;
    const get=i=>{
      point.fromBufferAttribute(pos,i);
      if(jitter)point.multiplyScalar(1+jitter*Math.sin(point.x*31+point.y*72+point.z*17));
      return point.clone().applyMatrix4(matrix);
    };
    for(let i=0;i<pos.count;i+=3)face(get(i),get(i+1),get(i+2),hex,jitter?.79+.37*random():1,lit);
  }
  const box=(x,y,z,w,h,d,c,rot=[],lit=false)=>solid(cube,[x,y,z],[w,h,d],c,rot,0,lit);
  const rock=(x,y,z,w,h,d,c,j=.08,rot=[],n=1,lit=false)=>solid(rocks[n],[x,y,z],[w,h,d],c,rot,j,lit);
  // Secciones circulares transportadas a lo largo de una curva de radio variable.
  function tube(nodes,hex,sides=8,steps=nodes.length*3,lit=false){
    const line=new T.CatmullRomCurve3(nodes.map(([x,y,z])=>new T.Vector3(x,y,z)));
    const frames=line.computeFrenetFrames(steps,false);
    let prev;
    for(let i=0;i<=steps;i++){
      const u=i/steps,t=line.getUtoTmapping(u),mid=line.getPoint(t),q=t*(nodes.length-1);
      const k=Math.min(nodes.length-2,Math.floor(q));
      const r=T.MathUtils.lerp(nodes[k][3],nodes[k+1][3],q-k);
      const ring=[];
      for(let j=0;j<sides;j++){
        const a=j*2*Math.PI/sides;
        ring.push(mid.clone().addScaledVector(frames.normals[i],r*Math.cos(a)).addScaledVector(frames.binormals[i],r*Math.sin(a)));
      }
      if(prev)for(let j=0;j<sides;j++){
        const m=(j+1)%sides,shade=.925+.12*random();
        face(prev[j],prev[m],ring[j],hex,shade,lit);
        face(ring[j],prev[m],ring[m],hex,shade,lit);
      }
      prev=ring;
    }
  }
  const spike=(x,y,z,h,r,c)=>tube([[x,y,z,r],[x+.035,y-h,z,.003]],c,5,1);
  function finish(){
    bins.forEach(({p,c},i)=>{
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
      geo.setAttribute('color',new T.Float32BufferAttribute(c,3));
      geo.computeVertexNormals();
      const material=i?new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}):strata();
      scene.add(new T.Mesh(geo,material));
    });
  }
  return {random,face,box,rock,tube,spike,finish};
}

// Eje +Z hacia el espectador. La cruz del lomo sobresale por encima de
// la cabeza y la masa de hielo oculta la mitad posterior del animal.
export function mammoth(scene){
  const body=new T.Group();
  scene.add(body);
  body.position.set(-1.83,0,-28.25);
  body.rotation.y=.59;
  body.scale.setScalar(1.075);
  const {rock,tube,spike,random,finish}=sculpture(body);
  const fur=0x684433,ice=0x88b4de,frost=0xd4f2ff;
  rock(0,2.77,-.7,2.18,2.52,3.54,0x513833,.045,[],2);
  rock(0,4.07,-.12,1.93,1.76,2.36,fur,.045,[],2);
  rock(0,3.79,2.15,1.43,1.65,1.34,0x885b3b,.039,[],2);
  rock(0,4.74,2,1.18,.97,1.13,0x71442b,.049,[],2);
  for(const s of [-1,1]){
    rock(s*1.04,1.43,.88,.68,1.93,.75,fur);
    rock(s*1.35,3.42,1.94,.6,1.27,.55,0x53342b,.06,[0,s*.3,s*.15],2);
    rock(s*1.48,3.57,2.22,.39,.87,.31,0x865039,.045);
    rock(s*.89,3.85,3.1,.21,.135,.17,0x2d1f20,.02);
    rock(s*.89,3.87,3.22,.088,.071,.061,0x110f0d,.01);
    rock(s*.88,3.89,3.278,.018,.013,.012,0xd1e4fd,.01,[],0,true);
    tube([[s*.54,4.08,3.32,.19],[s*.94,4.08,3.17,.194],[s*1.23,4,2.83,.07]],0x987052);
    rock(s*.74,3.01,3.01,.54,.67,.58,0x825538);
    const tusk=[[.71,3.04,3.14,.309],[.92,2.54,3.83,.265],[1.68,2.19,4.83,.218],
      [2.41,2.33,5.63,.18],[2.65,3.04,6.17,.145],[2.36,3.91,6.5,.1],[1.65,4.12,6.69,.048],[1.3,4.08,6.75,.004]];
    // Las puntas giran hacia dentro después de avanzar. Mantener el
    // colmillo próximo bajo el ojo incluso al mirar desde la rampa.
    const ivory=tusk.map(([x,y,z,r],i)=>[
      s*x*(s<0?[1,1,.97,.8,.56,.47,.47,.48][i]:1),
      y-(i<2?0:s<0?.42:.23),z-(s>0&&i>4?.42:0),r
    ]);
    tube(ivory,0xe9d2b4,12,42);
    for(const j of [2,5])for(let i=0;i<16;i++){
      const [x,y,z,r]=ivory[j].map((n,k)=>T.MathUtils.lerp(n,ivory[j+1][k],i/16));
      spike(x,y-r*.39,z,.14+random()*.54,.014+.036*random(),j===2?ice:frost);
    }
  }
  // Anillos de piel en la trompa, con una ligera curva al llegar al hielo.
  const trunk=[];
  for(let i=0;i<=38;i++){
    const t=i/38;
    trunk.push([-.32*Math.sin(4*t),3.94-3.39*t,3.08+1.12*t+.28*Math.sin(t*5),
      (.59-.32*t)*(i%2?.938:1)]);
  }
  tube(trunk,0x93664b,12,76);
  // Mechones cónicos, agrupados en capas bajo las orejas y la frente.
  for(let i=0;i<850;i++){
    const a=random()*Math.PI*2,b=random()*1.22-.48;
    const x=1.42*Math.cos(b)*Math.sin(a),z=2.08+1.32*Math.cos(b)*Math.cos(a);
    const y=3.91+1.69*Math.sin(b);
    if(z>2.65&&Math.abs(x)<1.17&&y<4.42)continue;
    const l=.18+random()*(y>4.5?.6:1.04);
    tube([[x,y,z,.075+random()*.066],[x*1.1,y-l*.47,z+.09,.07],[x*1.14,y-l,z+.095,.002]],
      [0x6a402b,0x9e6740,0x553326,0x835337,0xb57e52][i%5],4,2);
  }
  // Costra helada con borde irregular sobre lomo y cráneo.
  for(const [x,y,z,w,h,d] of [[0,4.56,-1.23,2.48,1.58,3.25],[0,5.27,.41,1.95,.99,1.98],[-.44,5.26,1.98,1.17,.58,1.14]]){
    rock(x,y,z,w,h,d,ice,.07,[],2);
    for(let j=0;j<90;j++){
      const a=j*.07,r=.91+random()*.09;
      spike(x+Math.sin(a)*w*r,y+.13,z+Math.cos(a)*d*r,.18+random()*.79,.025+random()*.074,j%2?frost:ice);
    }
  }
  for(let i=0;i<85;i++){
    const t=random();
    const x=(random()-.5)*(.96-.42*t);
    const y=3.97-3.28*t;
    const z=3.51+.91*t+.28*Math.sin(t*5);
    tube([[x,y,z,.056],[x-.039,y-.16,z+.035,.012]],i%2?0x553229:0x9a6f4a,4,1);
  }
  for(let i=0;i<46;i++){
    const a=i*.14,h=.27+random()*.51+(1-Math.cos(a))*1.7;
    rock(Math.sin(a)*2.59,h*.4,-.17+Math.cos(a)*3.95,.64+random(),h,.86+random(),[0x638dba,0x87a9cb,0x5577a2][i%3],.19,[.16,0,random()*.63],1);
  }
  finish();
}
