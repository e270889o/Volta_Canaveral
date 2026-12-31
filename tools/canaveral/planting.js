import { green as hedge } from '../../src/models/hedge.js';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { tree } from '../../src/green/grow.js';
import { leafSheet } from '../../src/green/mat.js';

// Local shapes, not a species inventory. Keep the low limbs above pedestrians.
const recipe={
  seed:43,tiles:['holm','holmB','laurel'],bark:'ridged',h:5.5,girth:.115,
  stem:[1.85,2.25],crown:{y:3.88,r:1.55,up:1.65,down:1.31},
  boughs:12,clumps:5,spread:1.08,cards:9,size:.51,droop:.17,up:.8,
  gap:.28,clear:2.2,low:1.25,lean:.05,moss:.03,lush:.36,thick:.12,limbs:4
};

export async function planting(encoded){
  const image=await new T.ImageLoader().loadAsync('data:image/webp;base64,'+encoded);
  const map=typeof OffscreenCanvas==='function'?leafSheet(image):new T.Texture(image);
  map.flipY=false;
  map.colorSpace=T.SRGBColorSpace;
  map.needsUpdate=true;
  const leaf=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.4,vertexColors:true});
  // Backlit leaf cards transmit part of the warm key light. Preserve
  // the existing per-clump occlusion baked by Volta's tree generator.
  leaf.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      #if NUM_DIR_LIGHTS > 0
        float through=max(0.,dot(-normal,directionalLights[0].direction));
        outgoingLight+=diffuseColor.rgb*vec3(.21,.17,.055)*through;
      #endif
      #include <opaque_fragment>
    `);
  };
  const bark=new T.MeshStandardMaterial({color:0x735744,roughness:.91});
  function detailLevels(g){
    const tint=g.attributes.aT;
    const colors=new T.BufferAttribute(new Float32Array(tint.count*3),3);
    for(let i=0;i<tint.count;i++){
      const light=2*(.55+.65*tint.getW(i));
      colors.setXYZ(i,tint.getX(i)**2*light,tint.getY(i)**2*light,tint.getZ(i)**2*light);
    }
    const [fine,count]=g.userData.a;
    const end=g.userData.b[1];
    // Cards are sorted by importance. Keep every limb and split off the
    // short twigs only for the close mesh, using Volta's index ranges.
    const kinds=g.attributes.aG;
    let last=fine;
    while(last<fine+count && kinds.getX(g.index.getX(last))<.5)last+=6;
    return [0,1].map(level=>{
      const shape=new T.BufferGeometry();
      for(const key of ['position','normal','uv'])shape.setAttribute(key,g.attributes[key]);
      shape.setAttribute('color',colors);
      shape.setIndex(g.index);
      if(!level)shape.addGroup(last,fine+count-last,0);
      else shape.addGroup(0,fine,0);
      shape.addGroup(fine,(level?end:last)-fine,1);
      return shape;
    });
  }
  const variants=[0,1].map(v=>detailLevels(tree(recipe,v)));
  const shrub=detailLevels(hedge.make(1));
  const heart=new T.MeshLambertMaterial({color:0x34472a});
  return (parent,items,hedges=[])=>{
    if(hedges.length){
      const mesh=new T.InstancedMesh(shrub[0],[heart,leaf],hedges.length*3);
      mesh.userData.lod={kind:'hedge'};
      hedges.forEach(({x,y,z,turn},i)=>{
        for(let j=0;j<3;j++){
          const m=new T.Matrix4().makeScale(.88,.7,1.25);
          if((i+j)%2)m.makeScale(-.88,.7,-1.25);
            const offset=(j-1)*1.8;
            if(turn)m.premultiply(new T.Matrix4().makeRotationY(Math.PI/2));
            mesh.setMatrixAt(3*i+j,m.setPosition(turn?x:x+offset,y,turn?z-offset:z));
        }
      });
      parent.add(mesh);
    }
    variants.forEach((levels,v)=>{
      const subset=items.filter((_,i)=>i%2===v);
      if(!subset.length)return;
      levels.forEach((geometry,level)=>{
        const mesh=new T.InstancedMesh(geometry,[bark,leaf],subset.length);
        subset.forEach(({x,z,y,scale},i)=>{
          const matrix=new T.Matrix4().makeRotationY(x*13+z);
          matrix.scale(new T.Vector3(scale,scale,scale)).setPosition(x,y,z);
          mesh.setMatrixAt(i,matrix);
        });
        mesh.userData.lod={kind:'tree',level};
        parent.add(mesh);
      });
    });
  };
}

export function lights(parent,lamps,ground){
  const metal=new T.MeshStandardMaterial({color:0x878d8e,metalness:.25,roughness:.49});
  const lens=new T.MeshStandardMaterial({color:0xe1e2d9,roughness:.35});
  lens.userData.lens=true;
  const head=(r,h,y)=>new T.SphereGeometry(1,16,8).scale(r,h,.57).translate(0,y,-.6);
  const parts=[
    new T.CylinderGeometry(.062,.105,6,12).translate(0,3,0),
    new T.CylinderGeometry(.14,.16,.23,12).translate(0,.115,0),
    new T.CylinderGeometry(.042,.05,.69,10).rotateX(Math.PI/2).translate(0,5.86,-.34),
    head(.235,.095,5.86)
  ];
  for(const [g,m] of [[mergeGeometries(parts),metal],[head(.204,.057,5.799),lens]]){
    const mesh=new T.InstancedMesh(g,m,lamps.length);
    mesh.userData.lod={kind:'lamp'};
    lamps.forEach(({x,z,angle},i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeRotationY(-angle).setPosition(x,ground.height(x,z),z));
    });
    parent.add(mesh);
  }
}
