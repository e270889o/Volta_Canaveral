import * as T from 'three';

// Aparejo a soga. Una baldosa continua de 16 × 64 piezas a la escala de
// las jambas de la fachada. La variación es fija y se filtra con los mipmaps.
export function frontBrick25(paint){
  const material=paint(512,512,(_,rect)=>{
    let seed=25;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    rect('#b29e82',0,0,512,512);
    for(let i=0;i<64;i++){
      const y=i*8;
      for(let j=0;j<16;j++){
        const x=32*j+16*(i%2), light=Math.floor(random()*15)-7;
        const warm=Math.floor(random()*8)-4;
        const length=30.6+random()*.6;
        const fill='rgb('+(234+light)+','+(218+light)+','+(187+light+warm)+')';
        // La última pieza de cada hilada impar cruza el borde de la baldosa.
        for(let u=x;u>=-16;u-=512){
          rect(fill,u,y+.8,length,7);
          rect('#fff8e4a0',u,y+.8,length,.8);
          rect('#8e755339',u,y+6.85,length,.94);
          rect('#fff8df55',u,y+1,.75,5.8);
        }
      }
    }
  });
  const map=material.map;
  material.vertexColors=true;
  map.wrapT=T.RepeatWrapping;
  map.repeat.set(15,4);
  // Aprovechar la luminancia de las juntas sin otra textura residente.
  material.bumpMap=map;
  material.bumpScale=.1;
  return material;
}

// Vidrios sin emisión. Cada lámina tiene un tinte graduado y absorción propia.
// El ambiente precalculado del paseo proporciona el reflejo al mover la cámara.
export function terraceGlass25(group,x,y,z){
  const positions=[],colors=[],indices=[];
  const pane=(u,h,v,w,height,enclosure,side=0)=>{
    const start=positions.length/3;
    const tint=new T.Color(enclosure?0x78949d:0x769598);
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      // En las esquinas el ancho continúa sobre el eje Z, con normal exterior.
      const offset=a*w/2;
      positions.push(u-x+(side?0:offset),h-y+b*height/2,v-z-side*offset);
      const light=b>0?1.12:.74;
      colors.push(tint.r*light,tint.g*light,tint.b*light,enclosure ? .4 : .48);
    }
    for(const i of [0,1,2,0,2,3])indices.push(start+i);
  };
  const geometry=new T.BufferGeometry();
  const material=new T.MeshStandardMaterial({
    vertexColors:true,transparent:true,depthWrite:false,roughness:.16,metalness:.18
  });
  const mesh=new T.Mesh(geometry,material);
  // El origen determina la cota horizontal de planta en settleObjects.
  mesh.position.set(x,y,z);
  group.add(mesh);
  return {pane,finish(){
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('color',new T.Float32BufferAttribute(colors,4));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
  }};
}
