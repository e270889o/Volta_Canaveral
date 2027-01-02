import * as T from 'three';

export function signalPhase(now){
  const ms=now%36000;
  return ms<14000?2:ms<17000?1:0;
}

// Keep photographed junctions at a fixed offset from the world origin
// independent of the player's current position.
export function signals(crossings,streets) {
  const group=new T.Group();
  const metal=0x868986, housing=0x1e2224;
  const boxes=[],poles=[],lenses=[],figures=[];
  const transverse=new Set();
  for(const [x,z,a,w] of crossings) {
    const u=(x+92.79)*.825+(z+53.374)*.565;
    const v=(z+53.374)*.825-(x+92.79)*.565;
    const c=Math.cos(a),s=Math.sin(a);
    function part(list,l,y,t,width,height,depth,color,tilt=0) {
      const matrix=new T.Matrix4().makeRotationY(-a);
      matrix.multiply(new T.Matrix4().makeRotationX(tilt));
      matrix.scale(new T.Vector3(width,height,depth));
      matrix.setPosition(x+c*l-s*t,y,z+s*l+c*t);
      list.push([matrix,color]);
    }
    const half=w/2;
    const sideStreet=Math.hypot(u+148.46,v-62.92)<.6;
    const bank=Math.hypot(u+167.5,v-12.71)<.6;
    // Delibes, calzada de Ferrokey. Las dos cabezas bajas quedan después
    // del paso. El poste de la mediana sigue su bordillo en el visor.
    const pharmacy=Math.hypot(x+82.576,z+31.655)<.45;
    if(pharmacy || sideStreet || bank || Math.hypot(u+132.13,v-41.57)<.6){
      // Short pole at the garden corner, facing the approaching lane.
      const l=pharmacy?3.12:bank?-3.3:-2.45;
      const edges=pharmacy?[half+1.78,-half-.57]:bank?[half+.7,-half-.7]:[half+.7];
      for(const t of edges){
        const px=x+c*l-s*t,pz=z+s*l+c*t;
        streets.wall(px-.09,pz,px+.09,pz);
        part(poles,l,1.67,t,.109,3.1,.109,metal);
        part(poles,l,.2,t,.25,.16,.25,metal);
        if(pharmacy){
          const dir=t>0?-1:1;
          const post=l+.18;
          part(boxes,post,2.51,t,.28,.54,.22,housing);
          for(const y of [2.78,2.51])part(boxes,post,y,t+dir*.14,.29,.02,.22,housing);
          // Siluetas de parada y marcha con una fase común a ambas aceras.
          for(const walk of [false,true]){
            const center=walk?2.38:2.64;
            const dot=(dx,dy,w,h)=>part(figures,post+dx,center+dy,t+dir*.116,w,h,.014,walk?1:0);
            dot(0,.071,.044,.044);
            dot(0,.004,.046,.078);
            for(const sign of [-1,1]){
              const stride=walk?.048:.016;
              dot(sign*stride*.6,-.053,.022,.045);
              dot(sign*stride,-.081,.022,.04);
              dot(sign*.039,.011,.02,.045);
              dot(sign*(walk?.059:.04),-.013,.02,.03);
            }
          }
        }
        for(const [center,step] of [[2.88,.24],[1.14,.115]]){
          part(boxes,l-.09,center,t,step*.83,step*3.1,step*1.25,housing);
          for(let j=0;j<3;j++){
            const y=center+(1-j)*step;
            if(sideStreet)transverse.add(lenses.length);
            part(lenses,l-.09-step*.44,y,t,pharmacy?.045:step*.38,step*.38,pharmacy?step*.38:.045,0x211e21);
            part(boxes,l-.09-step*.68,y+step*.44,t,step*.6,.024,step,housing);
          }
        }
      }
      continue;
    }
    if(Math.abs(w-15)>.1 || ![-168,-132,21,64].some(k=>Math.abs(u-k)<1) ||
       Math.min(Math.abs(v-12),Math.abs(v-42))>2) continue;
    // The packed heading follows traffic. Use the approach before each junction.
    const facingEast=Math.cos(a)>0;
    if(facingEast !== (u<-150 || (u>0 && u<40))) continue;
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
  const walkers=figures.length?batch(figures,new T.BoxGeometry(),new T.MeshBasicMaterial()):null;
  const colors=[0xff3425,0xffbd19,0x25f698].map(n=>new T.Color(n));
  const off=new T.Color(0x302c2c);
  let last=-1;
  function update(now) {
    const main=signalPhase(now),side=signalPhase(now+18000);
    const state=main*3+side;
    if(state===last || !lights.count) return;
    for(let i=0;i<lights.count;i++){
      const active=transverse.has(i)?side:main;
      lights.setColorAt(i,i%3===active?colors[active]:off);
    }
    lights.instanceColor.needsUpdate=true;
    if(walkers){
      const walk=side===2;
      for(const [i,[,moving]] of figures.entries())
        walkers.setColorAt(i,Boolean(moving)===walk?colors[walk?2:0]:off);
      walkers.instanceColor.needsUpdate=true;
    }
    last=state;
  }
  return {group,update};
}
