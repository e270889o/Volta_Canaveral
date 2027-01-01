import {Vector2,Vector3,Spherical,MathUtils} from 'three';

// Keep the ground under the gesture fixed, even in an oblique view.
export function mapTouch(canvas,camera,controls,[west,north,east,south]){
  const points=new Map();
  let base,moved=false,frame;
  const offset=new Vector3(),orbit=new Spherical();
  function ground({x,y}){
    const p=new Vector3(2*x/canvas.clientWidth-1,1-2*y/canvas.clientHeight,0).unproject(camera);
    const dir=camera.getWorldDirection(new Vector3());
    return p.addScaledVector(dir,(controls.target.y-p.y)/dir.y);
  }
  function measure(){
    const [a,b]=points.values();
    if(!b)return {center:a.clone(),span:1,angle:0};
    return {center:a.clone().lerp(b,.5),span:Math.max(12,a.distanceTo(b)),
      angle:Math.atan2(b.y-a.y,b.x-a.x)};
  }
  function begin(){
    if(!points.size)return;
    base=measure();
    base.anchor=ground(base.center);
    base.zoom=camera.zoom;
    base.orbit=new Spherical().setFromVector3(offset.subVectors(camera.position,controls.target));
  }
  function apply(){
    frame=0;
    if(!points.size || !moved || !controls.enabled)return;
    const {center,span,angle}=measure();
    orbit.copy(base.orbit);
    orbit.theta+=angle-base.angle;
    if(points.size===2){
      orbit.phi=MathUtils.clamp(orbit.phi+(center.y-base.center.y)*.005,.00001,controls.maxPolarAngle);
      center.y=base.center.y;
    }
    camera.zoom=MathUtils.clamp(base.zoom*span/base.span,controls.minZoom,controls.maxZoom);
    camera.updateProjectionMatrix();
    camera.position.copy(controls.target).add(offset.setFromSpherical(orbit));
    camera.lookAt(controls.target);
    camera.updateMatrixWorld();
    const delta=base.anchor.clone().sub(ground(center));
    controls.target.add(delta);
    controls.target.x=MathUtils.clamp(controls.target.x,west,east);
    controls.target.z=MathUtils.clamp(controls.target.z,north,south);
    camera.position.copy(controls.target).add(offset);
    // A centred pinch changes only the orthographic projection. OrbitControls
    // detects its own wheel zoom, but not a direct change to camera.zoom.
    if(!controls.update())controls.dispatchEvent({type:'change'});
  }
  const surface=e=>e.target===canvas || e.target.matches('.landmark,#pin');
  function pointer(e){
    if(e.pointerType!=='touch'||!controls.enabled)return;
    const id=e.pointerId;
    if(e.type==='pointerdown'){
      if(!surface(e))return;
      e.stopImmediatePropagation();
      if(points.size>=2)return;
      if(!points.size)moved=false;
      else{
        if(frame){cancelAnimationFrame(frame);apply();}
        moved=true;
      }
      e.target.setPointerCapture(id);
      points.set(id,new Vector2(e.clientX,e.clientY));
      begin();
    }else if(points.has(id)){
      e.stopImmediatePropagation();
      if(e.type==='pointermove'){
        const p=points.get(id).set(e.clientX,e.clientY);
        moved ||= p.distanceTo(base.center)>4;
        if(moved&&!frame)frame=requestAnimationFrame(apply);
      }else{
        if(frame){cancelAnimationFrame(frame);apply();}
        points.delete(id);
        begin();
      }
    }
  }
  for(const name of ['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture'])
    document.addEventListener(name,pointer,true);
  document.addEventListener('click',e=>{
    if(moved&&surface(e)&&e.detail&&e.pointerType!=='mouse')e.stopImmediatePropagation();
  },true);
  return ()=>{points.clear();cancelAnimationFrame(frame);frame=0;};
}
