import * as T from 'three';
import { hash } from '../../src/data.js';
import { paint } from './fronts.js';

// Fenced embankment across the junction. The slope is a visual estimate
// from the October view, not a city-wide change of terrain datum.
export function westBank(surfaces,group,wire,box,wall,pathHeight){
  const width=69,depth=46,cx=-192.5,cz=-24;
  const ground=new T.PlaneGeometry(width,depth,69,46).rotateX(-Math.PI/2).translate(cx,0,cz);
  const pos=ground.attributes.position,colors=[];
  const dry=new T.Color(0xbf996b),grass=new T.Color(0x85834f);
  for(let i=0;i<pos.count;i++){
    const x=pos.getX(i),z=pos.getZ(i);
    const edge=Math.min(width/2-Math.abs(x-cx),depth/2-Math.abs(z-cz));
    const crest=T.MathUtils.smoothstep(edge,0,16);
    const y=.142+crest*(6.4+.68*Math.sin(x*.31)+.33*Math.cos(z*.44)+hash(i,8)*.21);
    pos.setY(i,y);
    const color=dry.clone().lerp(grass,hash(i,32)*.65).multiplyScalar(.78+hash(i,54)*.35);
    colors.push(color.r,color.g,color.b);
  }
  ground.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  ground.computeVertexNormals();
  const grit=Uint8Array.from({length:256*256},(_,i)=>159+hash(i,19)*96);
  const map=new T.DataTexture(grit,256,256,T.RedFormat);
  map.wrapS=map.wrapT=T.RepeatWrapping;
  map.repeat.set(14,9);
  map.generateMipmaps=true;
  map.minFilter=T.LinearMipmapLinearFilter;
  map.needsUpdate=true;
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:1,map});
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
      'diffuseColor.rgb *= texture2D(map,vMapUv).rrr;');
  };
  const bank=new T.Mesh(ground,material);
  bank.receiveShadow=true;
  surfaces.add(bank);
  bank.updateWorldMatrix(true,false);
  // The existing planted trees and the walking camera sample these triangles.
  pathHeight.add(ground.toNonIndexed().applyMatrix4(bank.matrixWorld).attributes.position.array);
  const fence=wire.clone();
  fence.transparent=true;
  fence.alphaTest=.02;
  fence.opacity=.58;
  fence.depthWrite=false;
  fence.map=wire.map.clone();
  fence.map.wrapT=T.RepeatWrapping;
  fence.map.repeat.set(20,1.5);
  for(const [x,z,side] of [[-179,-1,false],[-158,-22,true]]){
    const panel=new T.Mesh(new T.PlaneGeometry(42,1.57),fence);
    panel.position.set(x,.94,z);
    panel.rotation.y=side?Math.PI/2:0;
    group.add(panel);
    wall(x,z,side?.06:42,side?42:.06);
    for(let i=-21;i<=21;i+=3){
      box(x+(side?0:i),.99,z+(side?i:0),.052,1.78,.052,0x737576);
    }
  }
  // End of the shared cycle pavement, present in both survey dates.
  const sign=paint(192,256,(ctx,rect)=>{
    rect('#848483',0,0,192,256);
    rect('#f1efea',5,5,182,246);
    ctx.fillStyle='#192327';
    ctx.textAlign='center';
    ctx.font='bold 43px system-ui';
    ctx.fillText('ACERA',96,60);
    ctx.fillText('BICI',96,109);
    rect('#235b97',35,126,122,102);
    ctx.strokeStyle='#eee';ctx.lineWidth=5;
    for(const x of [65,127]){
      ctx.beginPath();ctx.arc(x,192,21,0,2*Math.PI);ctx.stroke();
    }
    ctx.beginPath();ctx.moveTo(65,192);ctx.lineTo(82,160);ctx.lineTo(96,192);
    ctx.lineTo(65,192);ctx.lineTo(117,161);ctx.lineTo(127,192);ctx.stroke();
    ctx.strokeStyle='#c13e35';ctx.lineWidth=14;
    ctx.beginPath();ctx.moveTo(9,245);ctx.lineTo(182,10);ctx.stroke();
  });
  const board=new T.Mesh(new T.PlaneGeometry(.61,.82),sign);
  board.rotation.y=Math.PI/2;
  board.position.set(-164.32,2.69,-.38);
  group.add(board);
  box(-164.38,1.6,-.38,.07,2.98,.07,0x959698);
  box(-164.35,2.69,-.38,.048,.83,.62,0x73787b);
  wall(-164.38,-.38,.09,.09);
}
