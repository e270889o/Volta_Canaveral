import * as T from 'three';

function box(parent, color, x,y,z, w,h,d) {
  const mesh = new T.Mesh(new T.BoxGeometry(w,h,d), new T.MeshLambertMaterial({color}));
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

export function doorway(scene, x,z, angle) {
  const frame = new T.Group();
  frame.position.set(x,0,z);
  frame.rotation.y = angle;
  scene.add(frame);
  for (const sign of [-1,1]) box(frame,0x263839,sign*.77,1.3,0,.14,2.6,.18);
  box(frame,0x263839,0,2.6,0,1.7,.16,.24);
  const hinge = new T.Group();
  hinge.position.x = -.7;
  frame.add(hinge);
  box(hinge,0x994322,.7,1.28,0,1.4,2.56,.09);
  for (let i=0;i<4;i++) box(hinge,0xffdca0,.25+i*.3,1.94,.05,.22,.79,.02);
  box(hinge,0xffbe55,1.2,1.06,.12,.06,.47,.12);
  return {frame, hinge};
}

// Fictional archive, built once on first entry. Its coordinates are room-local.
export function archive() {
  const scene = new T.Scene();
  scene.add(new T.HemisphereLight(0xffefd6,0x876b58,1.6));
  const light = new T.PointLight(0xffda99,18);
  light.position.set(0,2.9,0);
  scene.add(light);
  box(scene,0x9a6844,0,-.1,0,8,.2,10);
  box(scene,0xeee4cc,0,3.6,0,8,.2,10);
  for (const sign of [-1,1]) {
    box(scene,0x27615d,4*sign,1.75,0,.1,3.5,10);
    box(scene,0xead8b4,0,1.75,5*sign,8,3.5,.1);
    for (let i=0;i<16;i++) {
      const z = i*.57-4.3;
      box(scene,0x543520,3.73*sign,1.45,z,.45,2.9,.05);
      for (let j=0;j<5;j++) {
        box(scene,0x623e27,3.72*sign,j*.55+.2,z,.49,.06,.57);
        for (let k=0;k<4;k++) box(scene,[0x883326,0x306363,0xb79045,0x42505c][(i+j+k)%4],
          3.73*sign,j*.55+.43,z+.09+k*.12,.34,.4,.1);
      }
    }
  }
  doorway(scene,0,4.84,Math.PI);
  box(scene,0x633f25,0,1.55,-4.87,2.6,1.9,.1);
  box(scene,0x173b40,0,1.55,-4.8,2.4,1.7,.08);
  const star = new T.Mesh(new T.OctahedronGeometry(.32),new T.MeshBasicMaterial({color:0xffcb52}));
  star.position.set(0,1.55,-4.3);
  scene.add(star);
  return {scene,star};
}
