import * as T from 'three';

export const profiles=[
  {name:'Bajo', near:8, mid:22, far:85, ratio:1, shadow:0},
  {name:'Medio',near:14,mid:40,far:115,ratio:1.35,shadow:1024},
  {name:'Alto',near:20,mid:60,far:150,ratio:2,shadow:2048},
  {name:'Ultra',near:35,mid:90,far:220,ratio:3,shadow:4096}
];

// El renderizador puede omitir una malla fuera de cámara antes de enviar
// sus cambios. Ampliar el intervalo pendiente evita perder esa escritura.
function upload(attribute,first,end){
  let start=first*attribute.itemSize,limit=end*attribute.itemSize;
  for(const range of attribute.updateRanges){
    start=Math.min(start,range.start);
    limit=Math.max(limit,range.start+range.count);
  }
  attribute.clearUpdateRanges();
  attribute.addUpdateRange(start,limit-start);
  attribute.needsUpdate=true;
}

// El centro solo decide el grupo. La caja contiene cada pieza completa,
// incluidos los vuelos y muros inclinados que cruzan varias celdas de 8 m.
function facadeCells(mesh,positions,matrices){
  const cells=new Map(),world=new T.Matrix4(),box=new T.Box3();
  const geometry=mesh.geometry;
  if(!geometry.boundingBox)geometry.computeBoundingBox();
  for(let i=0;i<positions.length;i++){
    world.fromArray(matrices,16*i).premultiply(mesh.matrixWorld);
    const {x,z}=positions[i],y=world.elements[13];
    const key=Math.floor(x/8)+','+Math.floor(y/8)+','+Math.floor(z/8);
    let cell=cells.get(key);
    if(!cell)cells.set(key,cell={box:new T.Box3(),visible:true});
    cell.box.union(box.copy(geometry.boundingBox).applyMatrix4(world));
    positions[i].cell=cell;
  }
  return [...cells.values()];
}

// Keep a single copy of each mesh on the GPU. Compact only when membership
// changes. Test distributed batches per instance or per facade cell.
function prepare(mesh,facadeView) {
  const {kind,level}=mesh.userData.lod;
  const cull=['tree','car','furniture','hedge','lamp'].includes(kind);
  const n=mesh.count, matrices=mesh.instanceMatrix.array.slice();
  const colors=mesh.instanceColor?.array.slice();
  const panes=mesh.geometry.getAttribute('pane'), glass=panes?.array.slice();
  const positions=[], active=new Int8Array(n).fill(-1);
  // The slot sent to the GPU changes as the camera moves.
  const source=mesh.userData.sourceIndices=Uint32Array.from({length:n},(_,i)=>i);
  const matrix=new T.Matrix4(),point=new T.Vector3(),scale=new T.Vector3();
  mesh.computeBoundingSphere();
  for(let i=0;i<n;i++){
    matrix.fromArray(matrices,16*i);
    point.setFromMatrixPosition(matrix).applyMatrix4(mesh.matrixWorld);
    scale.setFromMatrixScale(matrix);
    const thin=Number(scale.x<.16)+Number(scale.y<.16)+Number(scale.z<.16)>=2;
    const bounds=cull && mesh.geometry.boundingSphere.clone().applyMatrix4(matrix).applyMatrix4(mesh.matrixWorld);
    positions.push({x:point.x,z:point.z,small:Math.max(scale.x,scale.y,scale.z)<.95,thin,bounds});
  }
  // La cámara usa el prefijo del mismo búfer que consume el sol. El resto
  // solo se añade al actualizar sombras, incluso con la cámara de espaldas.
  const cells=kind==='facade' && facadeCells(mesh,positions,matrices);
  let visible=n,casters=n,shadowReady=false;
  if(cull||cells){
    mesh.onBeforeShadow=()=>{mesh.count=casters;};
    mesh.onAfterShadow=()=>{mesh.count=visible;};
  }
  return (eye,p,frustum,moved,shadow)=>{
    if(cells){
      let dirty=moved || (shadow&&!shadowReady),any=false;
      for(const cell of cells){
        const seen=!frustum || facadeView.intersectsBox(cell.box);
        if(seen)any=true;
        if(seen!==cell.visible){cell.visible=seen;dirty=true;}
      }
      // Un giro pequeño no obliga a recorrer todas las instancias. Si se
      // renueva el sol en reposo también necesitamos el sufijo de sombra.
      if(!dirty)return;
      shadowReady=shadow;
      if(!any&&!shadow){
        if(casters)active.fill(0);
        visible=casters=mesh.count=0;
        return;
      }
    }else if(!moved && !cull)return;
    let changed=false;
    const near2=p.near*p.near,mid2=p.mid*p.mid,far2=p.far*p.far;
    for(let i=0;i<n;i++){
      const {x,z,small,thin,bounds}=positions[i];
      const dx=x-eye.x,dz=z-eye.z,d2=dx*dx+dz*dz;
      let keep;
      if(kind==='car'){
        const tier=d2<near2?0:d2<mid2?1:d2<far2?2:3;
        keep=level===tier;
      } else if(kind==='tree'){
        keep=level===Number(d2>=mid2);
      } else if(kind==='furniture'){
        keep=(mesh.userData.lod.persistent || d2<far2) && level===Number(d2>=near2);
      } else if(kind==='lamp' || kind==='hedge'){
        keep=true;
      } else if(kind==='leaves'){
        keep=i%8 < (d2<mid2?8:d2<far2?4:0);
      } else if(kind==='facade'){
        keep=(!small || d2<mid2) && (!thin || d2<far2);
        if(keep&&!positions[i].cell.visible)keep=shadow?2:0;
      } else if(kind==='contact'){
        keep=d2<far2;
      } else {
        keep=!small || d2<mid2;
      }
      if(keep && bounds && frustum && !frustum.intersectsSphere(bounds))keep=shadow?2:0;
      if(active[i]!==Number(keep)){active[i]=Number(keep);changed=true;}
    }
    if(!changed) return;
    let count=0,first=n,end=0;
    function copy(i){
      const slot=count++;
      if(source[slot]===i)return;
      source[slot]=i;
      first=Math.min(first,slot);
      end=slot+1;
      for(let j=0;j<16;j++)mesh.instanceMatrix.array[slot*16+j]=matrices[i*16+j];
      if(colors)for(let j=0;j<3;j++)mesh.instanceColor.array[slot*3+j]=colors[i*3+j];
      if(glass)panes.array[slot]=glass[i];
    }
    for(let i=0;i<n;i++)if(active[i]===1)copy(i);
    visible=mesh.count=count;
    if(shadow&&(cull||cells))for(let i=0;i<n;i++)if(active[i]===2)copy(i);
    casters=count;
    if(!end)return;
    upload(mesh.instanceMatrix,first,end);
    if(colors)upload(mesh.instanceColor,first,end);
    if(glass)upload(panes,first,end);
  };
}

export function quality(group,renderer,setDaylight,fixed) {
  const select=document.querySelector('#quality'),status=document.querySelector('#performance');
  const key='canaveral.graphics';
  const updates=[],facadeView=new T.Frustum();
  group.updateMatrixWorld(true);
  group.traverse(mesh=>{if(mesh.userData.lod)updates.push(prepare(mesh,facadeView));});
  let index=3,walking=false,frames=0,since=0,previous=0,votes=0,lastFPS=0;
  const origin=new T.Vector3();
  const frustum=new T.Frustum(),current=new T.Matrix4(),previousView=new T.Matrix4();
  let filtered=false,preparedShadow=false,refresh=true,width=0,height=0;
  function restore(){
    if(!filtered)return;
    for(const update of updates)update(origin,profiles[index],null,false);
    filtered=false;
  }
  // Durante la apertura del archivo se dibuja la escena sin update().
  // Si el reloj invalida el sol, restaurar antes de la subida de atributos.
  if(group.isScene){
    const before=group.onBeforeRender;
    group.onBeforeRender=function(...args){
      before.apply(this,args);
      if(!preparedShadow && renderer.shadowMap?.enabled && renderer.shadowMap.needsUpdate)restore();
    };
  }
  const mobile=globalThis.matchMedia?.('(pointer: coarse)').matches;
  try {select.value=localStorage.getItem(key)||(mobile?'auto':'3');} catch {}
  if(fixed!==undefined){select.value=fixed;select.disabled=true;}
  if(select.selectedIndex<0)select.value='3';
  const show=()=>{status.textContent=profiles[index].name+(lastFPS?' · '+lastFPS+' FPS':'');};
  function reset(){
    since=previous=frames=votes=0;
  }
  function apply(){
    const profile=profiles[index];
    const ratio=Math.min(devicePixelRatio,profile.ratio);
    if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio);
    setDaylight(walking,!walking&&select.value==='auto'?Math.max(1024,profile.shadow):profile.shadow);
    refresh=true;
    reset();
    show();
  }
  function choose(){
    index=select.value==='auto'?(mobile?1:3):Number(select.value);
    lastFPS=0;
    apply();
  }
  select.onchange=()=>{
    try {localStorage.setItem(key,select.value);} catch {}
    choose();
    select.blur();
  };
  choose();
  document.addEventListener('visibilitychange',reset);
  return {
    get index(){return index;},
    mode(on){
      walking=on;
      // La cámara del mapa no pasa por la actualización del paseo.
      if(!on)restore();
      apply();
    },
    reset,
    update(now,eye,camera){
      setDaylight.follow?.(eye);
      if(!since || now-previous>1500){since=now;frames=0;}
      else frames++;
      previous=now;
      if(now-since>=2500){
        lastFPS=Math.round(frames*1000/(now-since));
        frames=0;since=now;
        if(select.value==='auto'){
          if(lastFPS<28)votes=Math.min(0,votes)-1;
          else if(lastFPS>=50)votes=Math.max(0,votes)+1;
          else votes=0;
          if(votes<=-2 && index>0){index--;apply();}
          else if(votes>=4 && index<3){index++;apply();}
        }
        show();
      }
      const moved=refresh || origin.distanceToSquared(eye)>=.64;
      const shadow=renderer.shadowMap?.enabled && renderer.shadowMap.needsUpdate;
      const filter=!!camera;
      if(filter){
        camera.updateMatrixWorld();
        current.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
        const canvas=renderer.domElement;
        if(!shadow && !moved && filtered && current.equals(previousView) &&
          width===canvas?.width && height===canvas?.height)return;
        frustum.setFromProjectionMatrix(current);
        previousView.copy(current);
        // Mismo margen de dos píxeles que el terreno para el muestreo temporal.
        width=canvas?.width;
        height=canvas?.height;
        if(width && height){
          current.copy(camera.projectionMatrix);
          current.elements[0]/=1+4/width;
          current.elements[5]/=1+4/height;
          facadeView.setFromProjectionMatrix(current.multiply(camera.matrixWorldInverse));
        }else facadeView.copy(frustum);
      }else if(!moved && !filtered)return;
      filtered=filter;
      preparedShadow=shadow;
      if(moved){origin.copy(eye);refresh=false;}
      for(const update of updates)update(origin,profiles[index],filter?frustum:null,moved,shadow);
    }
  };
}
