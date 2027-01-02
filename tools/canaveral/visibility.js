import * as T from 'three';

// Las teselas del MDT comparten atributos, índice y transformación. Si dos
// rangos visibles son consecutivos basta con prolongar el primero. El mapa
// sigue usando el índice completo y el inspector recupera la tesela real.
export function terrainRuns(group){
  if(!group?.children.length)return;
  const first=group.children[0];
  if(!group.children.every(mesh=>mesh.userData.sector&&mesh.userData.background&&
    mesh.material===first.material&&mesh.geometry.index===first.geometry.index&&
    mesh.geometry.attributes.position===first.geometry.attributes.position))return;
  const parts=group.children.map(mesh=>{
    const {start,count}=mesh.geometry.drawRange;
    return {mesh,start,count,box:mesh.geometry.boundingBox.clone()};
  });
  const originalHit=hit=>{
    const offset=hit.faceIndex*3;
    const part=parts.find(p=>offset>=p.start&&offset<p.start+p.count);
    return part?{...hit,object:part.mesh}:hit;
  };
  for(const {mesh} of parts)mesh.userData.originalHit=originalHit;
  return (restore=false)=>{
    let head=null;
    for(const {mesh,start,count,box} of parts){
      const g=mesh.geometry;
      if(g.drawRange.count!==count){
        g.setDrawRange(start,count);
        g.boundingBox.copy(box);
        box.getBoundingSphere(g.boundingSphere);
      }
      if(restore){mesh.visible=true;continue;}
      if(!mesh.visible){head=null;continue;}
      if(!head||head.drawRange.start+head.drawRange.count!==start){head=g;continue;}
      mesh.visible=false;
      head.drawRange.count+=count;
      head.boundingBox.union(box).getBoundingSphere(head.boundingSphere);
    }
  };
}

// Reducir solo receptores opacos. El pase solar conserva su lista propia.
// El margen de dos píxeles cubre el desplazamiento temporal de la proyección.
export function visibility(terrain,rim,roads,blocks,walls,kerbs,separate=false){
  const sectors=[];
  const joinTerrain=separate?null:terrainRuns(terrain),joinRim=separate?null:terrainRuns(rim);
  for(const group of [terrain,rim]){
    if(!group)continue;
    group.updateMatrixWorld(true);
    for(const mesh of group.children){
      const box=mesh.geometry.boundingBox.clone().applyMatrix4(mesh.matrixWorld);
      sectors.push([mesh,box]);
    }
  }
  const screens=[];
  if(walls)for(const mesh of blocks.children){
    if(!mesh.userData.sector||mesh.material.transparent||mesh.material.alphaTest)continue;
    const {position,normal}=mesh.geometry.attributes;
    for(let i=0;i<position.count;i+=3){
      if(Math.abs(normal.getY(i))>.01)continue;
      const triangle=new T.Triangle().setFromAttributeAndIndices(position,i,i+1,i+2);
      if(triangle.getArea()<50)continue;
      const box=new T.Box3().setFromPoints([triangle.a,triangle.b,triangle.c]);
      screens.push({triangle,box});
    }
  }
  const projection=new T.Matrix4(),frustum=new T.Frustum();
  const cone=new T.Triangle(),p=new T.Vector3(),occluders=[];
  function prepare(camera){
    occluders.length=0;
    for(const screen of screens){
      if(screen.box.distanceToPoint(camera.position)>50||!frustum.intersectsBox(screen.box))continue;
      const {a,b,c}=cone.copy(screen.triangle);
      for(const v of [a,b,c])v.applyMatrix4(camera.matrixWorldInverse);
      if(Math.max(a.z,b.z,c.z)>-.3)continue;
      const depth=Math.min(a.z,b.z,c.z);
      for(const v of [a,b,c]){v.applyMatrix4(camera.projectionMatrix);v.z=0;}
      if(cone.getArea()>.04)occluders.push({depth,face:cone.clone()});
    }
  }
  function hidden(camera,box){
    const {min,max}=box;
    for(const {depth,face} of occluders){
      let covered=true;
      for(let i=0;i<8;i++){
        p.set(i&1?max.x:min.x,i&2?max.y:min.y,i&4?max.z:min.z);
        p.applyMatrix4(camera.matrixWorldInverse);
        if(p.z>depth-.5){covered=false;break;}
        p.applyMatrix4(camera.projectionMatrix);
        p.z=0;
        if(!face.getBarycoord(p,p)||Math.min(p.x,p.y,p.z)<.01){covered=false;break;}
      }
      if(covered)return true;
    }
    return false;
  }
  const filters=new WeakMap();
  function filter(mesh){
    if(!mesh?.visible||mesh.castShadow)return;
    if(!filters.has(mesh))filters.set(mesh,roadGroups(mesh,12));
    filters.get(mesh)?.(frustum);
  }
  function update(camera,canvas){
    camera.updateMatrixWorld();
    projection.copy(camera.projectionMatrix);
    projection.elements[0]/=1+4/canvas.width;
    projection.elements[5]/=1+4/canvas.height;
    projection.multiply(camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projection);
    if(walls)prepare(camera);
    let rejected=0;
    function visible(box){
      if(!frustum.intersectsBox(box))return false;
      if(walls&&hidden(camera,box)){rejected++;return false;}
      return true;
    }
    for(const [mesh,box] of sectors)mesh.visible=visible(box);
    joinTerrain?.();
    joinRim?.();
    for(const [mesh,box] of roads)if(mesh.visible&&!mesh.castShadow)mesh.visible=visible(box);
    if(kerbs){
      for(const [mesh] of roads)filter(mesh);
      for(const entry of kerbs)filter(entry.mesh);
    }
    return rejected;
  }
  update.restore=()=>{
    joinTerrain?.(true);
    joinRim?.(true);
    for(const [mesh] of roads)filters.get(mesh)?.(null);
  };
  return update;
}

// Conservar el orden de las caras y los vértices compartidos. Solo se
// compactan índices de grupos completos. El último puede ser más corto.
export function roadGroups(mesh,margin=0){
  const g=mesh.geometry,index=g.index,faces=128,stride=faces*3;
  if(mesh.castShadow||!index||index.count<stride*2||g.groups.length||
    g.drawRange.start!==0||g.drawRange.count<index.count||mesh.userData.originalHit)return;
  mesh.updateWorldMatrix(true,false);
  const original=index.array.slice(),points=g.attributes.position;
  const groups=[],point=new T.Vector3(),count=g.drawRange.count;
  for(let i=0;i<original.length;i+=stride){
    const box=new T.Box3(),end=Math.min(i+stride,original.length);
    for(let j=i;j<end;j++)box.expandByPoint(point.fromBufferAttribute(points,original[j]));
    groups.push({box:box.applyMatrix4(mesh.matrixWorld),start:i,end,visible:true});
  }
  const source=Uint32Array.from(groups,(_,i)=>i);
  const guard=margin?roadGuard(groups,margin):null;
  mesh.userData.originalHit=hit=>({...hit,
    faceIndex:source[Math.floor(hit.faceIndex/faces)]*faces+hit.faceIndex%faces});
  return frustum=>{
    if(guard){
      frustum=guard(frustum);
      if(frustum===undefined)return;
    }
    let changed=false;
    for(const entry of groups){
      const visible=!frustum||frustum.intersectsBox(entry.box);
      if(visible!==entry.visible){entry.visible=visible;changed=true;}
    }
    if(!changed)return;
    let used=0,n=0,firstChanged=Infinity,lastChanged=0;
    for(let i=0;i<groups.length;i++){
      const {start,end,visible}=groups[i];
      if(!visible)continue;
      if(source[n]!==i){
        index.array.set(original.subarray(start,end),used);
        firstChanged=Math.min(firstChanged,used);
        lastChanged=used+end-start;
      }
      source[n++]=i;
      used+=end-start;
    }
    g.setDrawRange(0,used===index.count?count:used);
    if(lastChanged){
      // Si Three omitió la malla, la transferencia anterior sigue pendiente.
      for(const range of index.updateRanges){
        firstChanged=Math.min(firstChanged,range.start);
        lastChanged=Math.max(lastChanged,range.start+range.count);
      }
      index.clearUpdateRanges();
      index.addUpdateRange(firstChanged,lastChanged-firstChanged);
      index.needsUpdate=true;
    }
  };
}

// Para una caja, el máximo cambio de distancia a un plano está acotado
// por el cambio en el centro más la proyección de las semiextensiones.
// Mientras los seis cambios quepan en el margen, ninguna cara excluida
// del frustum ampliado puede entrar en el encuadre actual.
function roadGuard(groups,margin){
  const box=new T.Box3(),center=new T.Vector3(),half=new T.Vector3();
  for(const entry of groups)box.union(entry.box);
  box.getCenter(center);
  box.getSize(half).multiplyScalar(.5);
  const reference=new T.Frustum(),wide=new T.Frustum(),delta=new T.Vector3();
  let valid=false;
  return current=>{
    if(!current){valid=false;return null;}
    if(valid){
      for(let i=0;i<6;i++){
        const a=reference.planes[i],b=current.planes[i];
        delta.subVectors(a.normal,b.normal);
        const shift=Math.abs(delta.dot(center)+a.constant-b.constant)
          +Math.abs(delta.x)*half.x+Math.abs(delta.y)*half.y+Math.abs(delta.z)*half.z;
        if(shift>=margin){valid=false;break;}
      }
      if(valid)return;
    }
    valid=true;
    reference.copy(current);
    wide.copy(current);
    for(const plane of wide.planes)plane.constant+=margin;
    return wide;
  };
}
