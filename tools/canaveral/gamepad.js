import {MathUtils,Spherical,Vector3} from 'three';

const deadZone=.18;
function stick(x=0,y=0){
  const length=Math.hypot(x,y);
  if(!Number.isFinite(length)||length<=deadZone)return [0,0];
  const scale=(Math.min(1,length)-deadZone)/((1-deadZone)*length);
  return [x*scale,y*scale];
}

const idle={x:0,y:0,turn:0,tilt:0,zoom:0,action:false,back:false,menu:false,connected:false};

export function controller(getPads=()=>navigator.getGamepads?.()){
  const previous=new Map();
  let active;
  return function poll(paused=false){
    let pads;
    try{pads=getPads()??[];}
    catch{pads=[];} // La página puede estar en un marco sin permiso para mandos.
    if(!pads.length){previous.clear();active=undefined;return idle;}
    let chosen;
    const present=new Set();
    for(const pad of pads){
      if(!pad?.connected||pad.axes.length<2)continue;
      const key=pad.index;
      present.add(key);
      const old=previous.get(key);
      const button=i=>!!pad.buttons[i]?.pressed;
      const standard=pad.mapping==='standard';
      const [x,y]=stick(pad.axes[0],pad.axes[1]);
      // En mandos sin asignación los ejes extra pueden ser gatillos en reposo a -1.
      // AYN Thor en Chrome. Z y RZ llegan en 2/3 y hay otros dos ejes.
      // Esperar al centro una vez para distinguir gatillos en reposo a -1.
      const centered=pad.axes.length===6&&pad.buttons.length===17&&
        (old?.centered||Math.hypot(pad.axes[2],pad.axes[3])<=deadZone);
      const [turn,tilt]=standard||pad.axes.length===4||centered?stick(pad.axes[2],pad.axes[3]):[0,0];
      const trigger=i=>Math.max(0,(pad.buttons[i]?.value??0)-.06)/.94;
      const state={
        x:x||(standard?Number(button(15))-Number(button(14)):0),
        y:y||(standard?Number(button(13))-Number(button(12)):0),
        turn,tilt,zoom:standard?trigger(7)-trigger(6):0,
        action:button(0),back:button(1),menu:standard&&button(9),connected:true
      };
      const moving=state.x||state.y||turn||tilt||state.zoom;
      const held=moving||state.action||state.back||state.menu;
      state.blocked=paused||!!(old?.blocked&&held);
      previous.set(key,{...state,centered});
      const input=state.blocked?{...idle,connected:true}:{...state,
        action:state.action&&!old?.action,back:state.back&&!old?.back,menu:state.menu&&!old?.menu};
      const priority=(input.action||input.back||input.menu?4:moving?2:0)+(active===key?1:0);
      if(!chosen||priority>chosen.priority)chosen={key,input,priority};
    }
    for(const key of previous.keys())if(!present.has(key))previous.delete(key);
    active=chosen?.key;
    return chosen?.input??idle;
  };
}

export function steerMap(input,dt,camera,controls,[west,north,east,south]){
  const {x,y,turn,tilt,zoom}=input;
  if(!(x||y||turn||tilt||zoom))return;
  const offset=new Vector3().subVectors(camera.position,controls.target);
  const orbit=new Spherical().setFromVector3(offset);
  orbit.theta-=turn*dt*1.9;
  orbit.phi=MathUtils.clamp(orbit.phi+tilt*dt*1.25,.00001,controls.maxPolarAngle);
  const c=Math.cos(orbit.theta),s=Math.sin(orbit.theta);
  const step=Math.min(camera.right,camera.top)*dt/camera.zoom;
  const target=controls.target;
  target.x=MathUtils.clamp(target.x+(x*c+y*s)*step,west,east);
  target.z=MathUtils.clamp(target.z+(y*c-x*s)*step,north,south);
  camera.position.copy(target).add(offset.setFromSpherical(orbit));
  camera.zoom=MathUtils.clamp(camera.zoom*Math.exp(zoom*dt*1.8),controls.minZoom,controls.maxZoom);
  camera.updateProjectionMatrix();
  if(!controls.update())controls.dispatchEvent({type:'change'});
}
