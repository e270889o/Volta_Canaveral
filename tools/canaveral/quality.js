import * as T from 'three';

export const profiles=[
  {name:'Bajo', near:8, mid:22, far:85, ratio:1, shadow:0},
  {name:'Medio',near:14,mid:40,far:115,ratio:1.35,shadow:1024},
  {name:'Alto',near:20,mid:60,far:150,ratio:2,shadow:2048},
  {name:'Ultra',near:35,mid:90,far:220,ratio:3,shadow:4096}
];

// Keep a single copy of each mesh on the GPU. Compact its active instances
// only after a distance boundary changes. All distances are in world metres.
function prepare(mesh) {
  const {kind,level}=mesh.userData.lod;
  const n=mesh.count, matrices=mesh.instanceMatrix.array.slice();
  const colors=mesh.instanceColor?.array.slice();
  const panes=mesh.geometry.getAttribute('pane'), glass=panes?.array.slice();
  const positions=[], active=new Int8Array(n).fill(-1);
  const matrix=new T.Matrix4();
  mesh.computeBoundingSphere();
  for(let i=0;i<n;i++){
    matrix.fromArray(matrices,16*i);
    const point=new T.Vector3(),scale=new T.Vector3();
    point.setFromMatrixPosition(matrix).applyMatrix4(mesh.matrixWorld);
    scale.setFromMatrixScale(matrix);
    const thin=[scale.x,scale.y,scale.z].filter(v=>v<.16).length>=2;
    positions.push({x:point.x,z:point.z,small:Math.max(scale.x,scale.y,scale.z)<.95,thin});
  }
  return (eye,p)=>{
    let changed=false;
    for(let i=0;i<n;i++){
      const {x,z,small,thin}=positions[i];
      const d=Math.hypot(x-eye.x,z-eye.z);
      let keep;
      if(kind==='car'){
        const tier=d<p.near?0:d<p.mid?1:d<p.far?2:3;
        keep=level===tier;
      } else if(kind==='leaves'){
        keep=i%8 < (d<p.mid?8:d<p.far?4:0);
      } else if(kind==='facade'){
        keep=(!small || d<p.mid) && (!thin || d<p.far);
      } else if(kind==='contact'){
        keep=d<p.far;
      } else {
        keep=!small || d<p.mid;
      }
      if(active[i]!==Number(keep)){active[i]=Number(keep);changed=true;}
    }
    if(!changed) return;
    let count=0;
    for(let i=0;i<n;i++) if(active[i]){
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
  try {select.value=localStorage.getItem(key)||'auto';} catch {}
  if(select.selectedIndex<0)select.value='auto';
  const show=()=>{status.textContent=profiles[index].name+(lastFPS?' · '+lastFPS+' FPS':'');};
  function reset(){
    since=previous=frames=votes=0;
  }
  function apply(){
    const profile=profiles[index];
    const ratio=Math.min(devicePixelRatio,profile.ratio);
    if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio);
    setDaylight(walking,profile.shadow);
    origin.x=Infinity;
    reset();
    show();
  }
  function choose(){
    index=select.value==='auto'?3:Number(select.value);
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
    mode(on){
      walking=on;
      apply();
    },
    reset,
    update(now,eye){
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
      if(origin.distanceToSquared(eye)<.64)return;
      origin.copy(eye);
      for(const update of updates)update(eye,profiles[index]);
    }
  };
}
