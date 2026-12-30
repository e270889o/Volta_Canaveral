import * as T from 'three';

// Only the two photographed junctions. Keep the offset from the world origin
// independent of the player's current position.
export function signals(crossings,streets) {
  const group=new T.Group();
  const metal=0x868986, housing=0x1e2224;
  const boxes=[],poles=[],lenses=[];
  for(const [x,z,a,w] of crossings) {
    const u=(x+92.79)*.825+(z+53.374)*.565;
    const v=(z+53.374)*.825-(x+92.79)*.565;
    if(Math.abs(w-15)>.1 || ![-168,-132,21,64].some(k=>Math.abs(u-k)<1) ||
       Math.min(Math.abs(v-12),Math.abs(v-42))>2) continue;
    // The packed heading follows traffic. Use the approach before each junction.
    const facingEast=Math.cos(a)>0;
    if(facingEast !== (u<-150 || (u>0 && u<40))) continue;
    const c=Math.cos(a),s=Math.sin(a);
    function part(list,l,y,t,width,height,depth,color,tilt=0) {
      const matrix=new T.Matrix4().makeRotationY(-a);
      matrix.multiply(new T.Matrix4().makeRotationX(tilt));
      matrix.scale(new T.Vector3(width,height,depth));
      matrix.setPosition(x+c*l-s*t,y,z+s*l+c*t);
      list.push([matrix,color]);
    }
    const half=w/2;
    part(boxes,-2.5,.049,0,.39,.02,w-.32,0xf7f5eb);
    for(const sign of [-1,1]) {
      const edge=sign*(half+.56);
      const px=x-2*c-s*edge,pz=z-2*s+c*edge;
      streets.wall(px-.09,pz,px+.09,pz);
      part(poles,-2,2.25,edge,.105,4.5,.105,metal);
      // Quarter-circle elbow joining the vertical post and overhead arm.
      for(let j=0;j<6;j++){
        const theta=(j+.5)*Math.PI/12;
        part(poles,-2,4.5+1.5*Math.sin(theta),edge-sign*1.5*(1-Math.cos(theta)),
          .089,.43,.089,metal,-sign*theta);
      }
      const reach=half-.94;
      part(poles,-2,6,sign*(reach+3.1)/2,.084,reach-3.1,.084,metal,Math.PI/2);
      part(boxes,-2,5.87,sign*3.1,.31,1.12,.43,housing);
      for(let j=0;j<3;j++){
        const y=6.2-j*.33;
        part(lenses,-2.17,y,sign*3.1,.13,.13,.13,0x211e21);
        part(boxes,-2.25,y+.15,sign*3.1,.23,.035,.32,housing);
      }
    }
  }
  function batch(items,geometry,material) {
    const mesh=new T.InstancedMesh(geometry,material,items.length);
    items.forEach(([matrix,color],i)=>{
      mesh.setMatrixAt(i,matrix);
      mesh.setColorAt(i,new T.Color(color));
    });
    group.add(mesh);
    return mesh;
  }
  batch(boxes,new T.BoxGeometry(),new T.MeshLambertMaterial());
  batch(poles,new T.CylinderGeometry(1,1,1,8),new T.MeshLambertMaterial());
  const lights=batch(lenses,new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial());
  const colors=[0xff3425,0xffbd19,0x25f698].map(n=>new T.Color(n));
  const off=new T.Color(0x302c2c);
  let last=-1;
  function update(now) {
    const t=now%32000;
    const phase=t<14000?2:t<17000?1:0;
    if(phase===last || !lights.count) return;
    for(let i=0;i<lights.count;i++) lights.setColorAt(i,i%3===phase?colors[phase]:off);
    lights.instanceColor.needsUpdate=true;
    last=phase;
  }
  return {group,update};
}
