import * as T from 'three';

export const profiles=[
  {name:'Bajo', near:8, mid:22, far:85, ratio:1, shadow:0},
  {name:'Medio',near:14,mid:40,far:115,ratio:1.35,shadow:1024},
  {name:'Alto',near:20,mid:60,far:150,ratio:2,shadow:2048},
  {name:'Ultra',near:35,mid:90,far:220,ratio:3,shadow:4096}
];

// Keep a single copy of each mesh on the GPU. Compact only when membership
// changes. Test the expensive distributed batches per instance, since their
// combined bounds can span the whole avenue even in a narrow portrait view.
function prepare(mesh) {
  const {kind,level}=mesh.userData.lod;
  const cull=['tree','car','furniture','hedge','lamp'].includes(kind);
  const n=mesh.count, matrices=mesh.instanceMatrix.array.slice();
  const colors=mesh.instanceColor?.array.slice();
  const panes=mesh.geometry.getAttribute('pane'), glass=panes?.array.slice();
  const positions=[], active=new Int8Array(n).fill(-1);
  // The slot sent to the GPU changes as the camera moves.
  const source=mesh.userData.sourceIndices=Uint32Array.from({length:n},(_,i)=>i);
  const matrix=new T.Matrix4();
  mesh.computeBoundingSphere();
  for(let i=0;i<n;i++){
    matrix.fromArray(matrices,16*i);
    const point=new T.Vector3(),scale=new T.Vector3();
    point.setFromMatrixPosition(matrix).applyMatrix4(mesh.matrixWorld);
    scale.setFromMatrixScale(matrix);
    const thin=[scale.x,scale.y,scale.z].filter(v=>v<.16).length>=2;
    const bounds=cull && mesh.geometry.boundingSphere.clone().applyMatrix4(matrix).applyMatrix4(mesh.matrixWorld);
    positions.push({x:point.x,z:point.z,small:Math.max(scale.x,scale.y,scale.z)<.95,thin,bounds});
  }
  return (eye,p,frustum,moved)=>{
    if(!moved && !cull)return;
    let changed=false;
    for(let i=0;i<n;i++){
      const {x,z,small,thin,bounds}=positions[i];
      const d=Math.hypot(x-eye.x,z-eye.z);
      let keep;
      if(kind==='car'){
        const tier=d<p.near?0:d<p.mid?1:d<p.far?2:3;
        keep=level===tier;
      } else if(kind==='tree'){
        keep=level===Number(d>=p.mid);
      } else if(kind==='furniture'){
        keep=(mesh.userData.lod.persistent || d<p.far) && level===Number(d>=p.near);
      } else if(kind==='lamp' || kind==='hedge'){
        keep=true;
      } else if(kind==='leaves'){
        keep=i%8 < (d<p.mid?8:d<p.far?4:0);
      } else if(kind==='facade'){
        keep=(!small || d<p.mid) && (!thin || d<p.far);
      } else if(kind==='contact'){
        keep=d<p.far;
      } else {
        keep=!small || d<p.mid;
      }
      if(keep && bounds && frustum)keep=frustum.intersectsSphere(bounds);
      if(active[i]!==Number(keep)){active[i]=Number(keep);changed=true;}
    }
    if(!changed) return;
    let count=0;
    for(let i=0;i<n;i++) if(active[i]){
      source[count]=i;
      mesh.instanceMatrix.array.set(matrices.subarray(i*16,i*16+16),count*16);
      if(colors)mesh.instanceColor.array.set(colors.subarray(i*3,i*3+3),count*3);
      if(glass)panes.array[count]=glass[i];
      count++;
    }
    mesh.count=count;
    mesh.instanceMatrix.needsUpdate=true;
    if(colors)mesh.instanceColor.needsUpdate=true;
    if(glass)panes.needsUpdate=true;
  };
}

export function quality(group,renderer,setDaylight) {
  const select=document.querySelector('#quality'),status=document.querySelector('#performance');
  const key='canaveral.graphics';
  const updates=[];
  group.updateMatrixWorld(true);
  group.traverse(mesh=>{if(mesh.userData.lod)updates.push(prepare(mesh));});
  let index=3,walking=false,frames=0,since=0,previous=0,votes=0,lastFPS=0;
  const origin=new T.Vector3(Infinity,0,Infinity);
  const frustum=new T.Frustum(),current=new T.Matrix4(),previousView=new T.Matrix4();
  let filtered=false;
  const mobile=globalThis.matchMedia?.('(pointer: coarse)').matches;
  try {select.value=localStorage.getItem(key)||(mobile?'auto':'3');} catch {}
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
    origin.x=Infinity;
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
      // Lamps are also visible from the orbit camera. Restore the whole
      // batch before the first map render, which has no walking update.
      if(!on && filtered){
        for(const update of updates)update(origin,profiles[index],null,false);
        filtered=false;
      }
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
      const moved=origin.distanceToSquared(eye)>=.64;
      // The cached sun pass must include off-camera casters. Restore the
      // camera filter on the following frame even if the player stands still.
      const filter=!!camera && !(renderer.shadowMap?.enabled && renderer.shadowMap.needsUpdate);
      if(filter){
        camera.updateMatrixWorld();
        current.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
        if(!moved && filtered && current.equals(previousView))return;
        frustum.setFromProjectionMatrix(current);
        previousView.copy(current);
      }else if(!moved && !filtered)return;
      filtered=filter;
      if(moved)origin.copy(eye);
      for(const update of updates)update(origin,profiles[index],filter?frustum:null,moved);
    }
  };
}
