import * as T from 'three';

// El plano conserva las extrusiones originales. Agrupar solo la representación
// estática de calle, después de ajustar el terreno y las UV de cada parcela.
export function groupBlocks(blocks,switches,build=mergeSector){
  for(const change of switches)change(true);
  const sectors=new Map(), originals=[];
  for(const mesh of blocks.children){
    const g=mesh.geometry;
    if(!mesh.visible||!mesh.userData.blockAt||!Array.isArray(mesh.material)||
       g.type!=='ExtrudeGeometry'||g.index)continue;
    const center=g.boundingBox.getCenter(new T.Vector3());
    const sector=[Math.floor(center.x/128),Math.floor(center.z/128)].join(',');
    originals.push(mesh);
    for(const {start,count,materialIndex} of g.groups){
      if(!count)continue;
      const material=mesh.material[materialIndex],key=sector+'/'+material.id;
      if(!sectors.has(key))sectors.set(key,{material,sector,parts:[],vertices:0});
      const bucket=sectors.get(key);
      bucket.parts.push({mesh,start,count,offset:bucket.vertices});
      bucket.vertices+=count;
    }
  }
  const batches=[];
  for(const bucket of sectors.values()){
    const batch=build(bucket);
    batch.userData.sector=bucket.sector;
    batch.userData.blockAt=hit=>batch.userData.originalHit(hit).object.userData.blockAt(hit);
    blocks.add(batch);
    batches.push(batch);
  }
  return street=>{
    for(const change of switches)change(street);
    for(const mesh of originals)mesh.visible=!street;
    for(const batch of batches)batch.visible=street;
  };
}

function mergeSector({material,parts,vertices}){
  const g=new T.BufferGeometry();
  for(const key of ['position','normal','uv']){
    const size=key==='uv'?2:3;
    const values=new Float32Array(size*vertices);
    for(const {mesh,start,count,offset} of parts){
      const attr=mesh.geometry.attributes[key];
      values.set(attr.array.subarray(size*start,size*(start+count)),size*offset);
      if(key==='position'){
        for(let i=offset;i<offset+count;i++)values[3*i+1]+=mesh.position.y;
      }
    }
    g.setAttribute(key,new T.BufferAttribute(values,size));
  }
  const batch=new T.Mesh(g,material);
  batch.userData.originalHit=hit=>{
    const {mesh,start,offset}=parts.findLast(p=>p.offset<=3*hit.faceIndex);
    return {...hit,object:mesh,faceIndex:hit.faceIndex+(start-offset)/3};
  };
  return batch;
}
