import * as T from 'three';

// Approximate dressing between the two crossings of Miguel Delibes.
export function boulevard(streets) {
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  group.updateMatrixWorld();
  const solids=[],leaves=[],wheels=[];
  const iron=0x343b3e, wood=0x84563e;
  const box=(...args)=>solids.push(args);
  function wall(x,z,w,d) {
    const corners=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>
      group.localToWorld(new T.Vector3(x+i*w/2,0,z+j*d/2)));
    corners.forEach((a,i)=>{
      const b=corners[(i+1)%4];
      streets.wall(a.x,a.z,b.x,b.z);
    });
  }
  function bench(x,z,sign) {
    for(const dx of [-.78,.78]) {
      box(x+dx,.34,z,.07,.63,.53,iron);
      box(x+dx,.66,z+sign*.25,.06,.64,.06,iron);
    }
    for(let i=0;i<3;i++) {
      box(x,.49,z+(i-1)*.16,2,.07,.145,wood);
      box(x,.64+i*.13,z+sign*.24,2,.11,.06,wood);
    }
    wall(x,z,2,.55);
  }
  for(const z of [20.4,33.6]) {
    const sign=z<27?1:-1;
    box(-53,.064,z,139,.11,.24,0xbdb6a8);
    for(let i=0;i<7;i++) {
      const x=-114+i*20+(sign<0?5:0), row=z+sign*1.35;
      bench(x+4,row,sign);
      box(x-3,.38,row,5.4,.74,1.05,0x40512e);
      wall(x-3,row,5.4,1.05);
      for(let j=0;j<7;j++) leaves.push([x-5.3+j*.76,.69,row,.76,.35,.63,j%2?0x526337:0x465831]);
      box(x,.065,row,1.25,.1,1.25,0x776451);
      wall(x,row,.14,.14);
      box(x,1.84,row,.14,3.55,.14,0x67503f);
      for(let j=0;j<3;j++) leaves.push([x+(j-1)*.62,3.73+(j===1?.67:0),row,.99,1.2,.92,0x778451-j*0x070701]);
    }
  }
  for(const z of [10.1,13.7,40.1,43.7])
    for(let x=-121;x<18;x+=9) box(x,.04,z,3,.015,.1,0xe1dfd4);
  for(const x of [-103,-94,-85,-76,-67,-60,-26,-13,10]) {
    wall(x,2,.17,.17);
    box(x,1.68,2,.17,3.25,.17,0x695343);
    for(let j=0;j<4;j++) leaves.push([x+Math.cos(j*2)*.61,3.28+j*.24,2+Math.sin(j*2)*.53,1.1,1.28,1.05,j%2?0x405b36:0x536939]);
  }
  bench(-57,2,1);
  bench(-22,2,1);

  // Stationary cars, with no identifying plates.
  const colors=[0x398ac0,0x3e454c,0xa73732,0xd5d4cb,0x667783];
  for(const z of [7.2,46.8]) {
    for(const [i,x] of [-113,-106,-99,-88,-81,-73,-66,-59,-27,-20,-12,9,15].entries()) {
      const color=colors[(i+(z<27?3:0))%colors.length];
      box(x,.043,z,4.35,.012,1.96,0x353c3e);
      box(x,.62,z,4.22,.72,1.8,color);
      box(x,.97,z,3.85,.18,1.73,color);
      box(x,1.2,z,2.77,.57,1.61,0x26373e);
      box(x,1.51,z,2.62,.09,1.63,color);
      for(const s of [-1,1]) {
        box(x+s*.61,1.22,z,.1,.56,1.64,iron);
        box(x-2.12,.73,z+s*.57,.04,.16,.51,z<27?0xf9eed6:0xb3292b);
        box(x+2.12,.73,z+s*.57,.04,.16,.51,z<27?0xb3292b:0xf9eed6);
        for(const t of [-1,1]) {
          wheels.push([x+s*1.38,.36,z+t*.85,.35,.35,.14,0x202327]);
          wheels.push([x+s*1.38,.36,z+t*.86,.2,.2,.15,0x929599]);
        }
      }
      wall(x,z,4.22,1.8);
    }
  }
  function batch(items,geometry) {
    const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),items.length);
    items.forEach(([x,y,z,w,h,d,color],i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
      mesh.setColorAt(i,new T.Color(color));
    });
    group.add(mesh);
  }
  batch(solids,new T.BoxGeometry());
  batch(leaves,new T.IcosahedronGeometry(1,0));
  batch(wheels,new T.CylinderGeometry(1,1,2,10).rotateX(Math.PI/2));
  return group;
}
