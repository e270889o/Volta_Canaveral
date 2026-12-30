import * as T from 'three';

// Local axes along the cadastral frontage and towards the courtyard.
// The shell behind the frontage still provides the roofs and collision walls.
export function delibesFront() {
  const parts = [];
  const white = 0xf4f3ef, frame = 0x383940, glass = 0x536573;
  function box(x,y,z,w,h,d,color) {
    parts.push({x,y,z,w,h,d,color});
  }
  box(0,2.28,55.25,59.2,4.55,.18,0x928d85);
  for (let i=-9;i<=9;i++) {
    const x=i*3.06;
    box(x,2,55.1,2.94,3.8,.18,frame);
    box(x,1.98,54.99,2.76,3.42,.08,glass);
    box(x,1.98,54.92,.09,3.42,.08,frame);
  }
  // Five residential levels. Recesses have their own returns and shadows.
  function bay(x,w,z,n,band) {
    box(x,12.37,z+1.6,w,15.75,3.2,white);
    for(let i=0;i<5;i++) {
      const y=6.15+i*2.95;
      if(band) box(x,y,z-.06,w,1.62,.15,frame);
      for(let j=0;j<n;j++) {
        const u=x+w*((j+.5)/n-.5);
        box(u,y,z-.14,1.46,1.65,.16,frame);
        box(u,y,z-.24,1.26,1.41,.06,glass);
        box(u,y,z-.29,.06,1.41,.06,frame);
        box(u,y-.85,z-.19,1.57,.1,.38,white);
      }
    }
  }
  bay(0,14.4,55.38,4,true);
  for(const s of [-1,1]) {
    bay(s*21.35,14.3,55.43,4,false);
    bay(s*10.7,7,57.25,2,true);
    for(const x of [7.2,14.2]) {
      box(s*x,12.1,56.1,2.58,15.2,1.7,frame);
      for(let i=0;i<5;i++) {
        const y=6.2+i*2.95;
        box(s*x,y,55.2,2.19,2.49,.18,glass);
        box(s*x,y,55.08,.1,2.5,.1,frame);
        box(s*x,y-.9,55.05,2.24,.12,.15,frame);
      }
    }
  }
  box(0,21.56,57.4,54,2.7,3.8,frame);
  for(let i=-8;i<=8;i++) {
    box(i*3.1,21.6,55.42,1.52,1.6,.18,glass);
    box(i*3.1,21.6,55.3,.09,1.6,.1,frame);
  }
  box(0,20.18,55.41,57.1,.42,.6,white);
  box(0,4.45,55.13,59.3,.46,.74,white);
  const mesh=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshLambertMaterial(),parts.length);
  const matrix=new T.Matrix4();
  parts.forEach(({x,y,z,w,h,d,color},i)=>{
    mesh.setMatrixAt(i,matrix.makeScale(w,h,d).setPosition(x-2.2,y,z));
    mesh.setColorAt(i,new T.Color(color));
  });
  mesh.position.set(-92.79,0,-53.374);
  mesh.rotation.y=-.601;
  return mesh;
}
