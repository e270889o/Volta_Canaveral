import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { unpack } from '../../src/car-unpack.js';
import { decodeBase64 } from '../../src/base64.js';
import * as T from 'three';

// Approximate dressing between the two crossings of Miguel Delibes.
export function boulevard(streets,hatch) {
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  group.updateMatrixWorld();
  const solids=[],leaves=[],cars=[];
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
      cars.push({x,z,color});
      wall(x,z,4.22,1.8);
    }
  }
  function batch(items,geometry) {
    const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),items.length);
    items.forEach(([x,y,z,w,h,d,color],i)=>{
      mesh.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
      mesh.setColorAt(i,new T.Color(color));
    });
    mesh.userData.lod={kind:'street'};
    group.add(mesh);
  }
  batch(solids,new T.BoxGeometry());
  foliage(group,leaves);
  parked(group,cars,hatch);
  return group;
}

// Share Volta's two body packs across three distances. The intermediate
// version keeps the detailed paintwork with the lightweight trim and wheels.
function parked(group,cars,encoded) {
  function decode(payload) {
    const bytes=decodeBase64(payload);
    const end=4+new DataView(bytes.buffer).getUint32(0,true);
    const file=JSON.parse(new TextDecoder().decode(bytes.subarray(4,end)));
    file.bin=bytes.subarray(end);
    const fixed=[];
    const glazing=file.parts.some(q=>q.tag==='root|clear')?'root|clear':'root|glass';
    let body,glass;
    for(const p of file.parts) {
      const g=unpack({THREE:T},file,p);
      g.deleteAttribute('aGap');
      const joint=p.tag.split('|')[0];
      if(joint==='front'||joint==='back')
        g.translate(0,file.info.r,file.info.axles[joint==='front'?0:1]);
      if(p.tag==='root|car')body=g;
      else if(p.tag===glazing)glass=g;
      else fixed.push(g);
    }
    return {body,glass,trim:mergeGeometries(fixed)};
  }
  const [full,far]=encoded.map(decode);
  const paint=new T.MeshPhongMaterial({vertexColors:true,shininess:65,specular:0x626262});
  const trim=new T.MeshPhongMaterial({vertexColors:true,shininess:26,specular:0x333333});
  const glass=new T.MeshPhongMaterial({color:0x344656,shininess:85,specular:0x506775});
  glass.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 v=normalize(vViewPosition);
      vec3 r=inverseTransformDirection(reflect(-v,normal),viewMatrix);
      outgoingLight+=mix(vec3(.015,.021,.027),vec3(.085,.15,.23),smoothstep(.06,.68,r.y));
      #include <opaque_fragment>
    `);
  };
  const windows=glass.clone();
  windows.onBeforeCompile=glass.onBeforeCompile;
  windows.transparent=true;
  windows.opacity=.66;
  windows.depthWrite=false;
  const materials=[paint,trim,glass];
  for(let level=0;level<3;level++){
    const shell=level===2?far:full;
    const fittings=level===0?full:far;
    const parts=[shell.body,fittings.trim,fittings.glass];
    parts.forEach((g,slot)=>{
      const mesh=new T.InstancedMesh(g,level===0 && slot===2?windows:materials[slot],cars.length);
      mesh.userData.lod={kind:'car',level};
      cars.forEach(({x,z,color},i)=>{
        const m=new T.Matrix4().makeRotationY(z<27?Math.PI/2:-Math.PI/2);
        mesh.setMatrixAt(i,m.setPosition(x,.033,z));
        if(!slot)mesh.setColorAt(i,new T.Color(color));
      });
      group.add(mesh);
    });
  }
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=64;
  const ctx=canvas.getContext('2d');
  const gradient=ctx.createRadialGradient(32,32,12,32,32,32);
  gradient.addColorStop(0,'#000b');
  gradient.addColorStop(1,'#0000');
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  const contact=new T.InstancedMesh(new T.PlaneGeometry(5.8,2.8).rotateX(-Math.PI/2),
    new T.MeshBasicMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false}),cars.length);
  contact.userData.lod={kind:'contact'};
  cars.forEach(({x,z},i)=>contact.setMatrixAt(i,new T.Matrix4().makeTranslation(x,.04,z)));
  group.add(contact);
}

// Crossed leaf cards around a shaded core. One shared cutout for all crowns.
function foliage(group,leaves) {
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  let seed=127;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let i=0;i<1000;i++){
    const a=rand()*Math.PI*2,r=118*Math.sqrt(rand()),tone=125+rand()*130;
    ctx.fillStyle='rgb('+tone+','+tone+','+tone+')';
    ctx.beginPath();
    ctx.ellipse(128+Math.cos(a)*r,128+Math.sin(a)*r,4+rand()*9,3+rand()*4,a,0,Math.PI*2);
    ctx.fill();
  }
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  const cards=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshLambertMaterial({
    map,side:T.DoubleSide,alphaTest:.42
  }),leaves.length*8);
  const core=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial(),leaves.length);
  leaves.forEach(([x,y,z,w,h,d,color],i)=>{
    core.setMatrixAt(i,new T.Matrix4().makeScale(w*.58,h*.6,d*.58).setPosition(x,y,z));
    core.setColorAt(i,new T.Color(color).multiplyScalar(.48));
    for(let j=0;j<8;j++){
      const m=new T.Matrix4().makeRotationFromEuler(new T.Euler((rand()-.5)*1.8,j*.785+i,0,'YXZ'));
      m.scale(new T.Vector3(1.65*w,1.66*h,d));
      const offset=new T.Vector3(0,0,.53).applyMatrix4(m);
      cards.setMatrixAt(i*8+j,m.setPosition(x+offset.x,y+offset.y*h/d,z+offset.z));
      cards.setColorAt(i*8+j,new T.Color(color).multiplyScalar(1+rand()));
    }
  });
  cards.userData.lod={kind:'leaves'};
  group.add(core,cards);
}
