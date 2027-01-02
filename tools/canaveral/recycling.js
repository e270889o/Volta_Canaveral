import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { grade } from './terrain.js';

// Centros de tapa de 1-078, 2-014 y 2-015. Ver BOSQUE.md.
// Una sola malla con las franjas de identificación en un atlas local.
export function recycling(group,wall){
  const stops=[162.81,164.78,166.93,169.3,172.07,174.59,177.06,180.45];
  const types=[0,1,1,2,2,3,4,4];
  const colors=['#489568','#448fce','#e47a42','#915041','#e8bf43'];
  const canvas=document.createElement('canvas');
  canvas.width=512;canvas.height=512;
  const g=canvas.getContext('2d');
  g.fillStyle='white';g.fillRect(0,0,512,512);
  g.font='bold 47px Arial';g.textAlign='center';
  ['Vidrio','Papel','Resto','Orgánica','Envases'].forEach((label,i)=>{
    g.fillStyle=colors[i];g.fillRect(0,i*88,512,88);
    g.fillStyle='#f8f6ea';g.fillText(label,256,i*88+62);
  });
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  const parts=[],x=-144.45,z=171.6;
  function ground(v){
    const p=group.localToWorld(new T.Vector3(x,0,v));
    return grade(p.x,p.z);
  }
  const base=ground(z);
  for(const [i,v] of stops.entries()){
    const category=types[i],tall=category<2;
    const low=tall?1.32:1.04,span=tall?1.54:1.76,dy=ground(v)-base;
    function add(shape,c,label=false){
      const geo=shape.index?shape.toNonIndexed():shape;
      geo.translate(0,dy,v-z);
      const uv=geo.attributes.uv,tint=new T.Color(c),rgb=[];
      for(let k=0;k<uv.count;k++){
        if(label)uv.setXY(k,.01+.98*uv.getX(k),1-(category*88+5+78*(1-uv.getY(k)))/512);
        else uv.setXY(k,.5,.04);
        rgb.push(tint.r,tint.g,tint.b);
      }
      geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));
      parts.push(geo);
    }
    function block(a,y,b,w,h,d,c){
      add(new T.BoxGeometry(w,h,d).translate(a,y,b),c);
    }
    // Cuerpo con conicidad, base y tapa con arco transversal.
    const tub=new T.BoxGeometry(1.38,low,span);
    const p=tub.attributes.position;
    for(let k=0;k<p.count;k++)if(p.getY(k)<0){
      p.setX(k,p.getX(k)*.91);p.setZ(k,p.getZ(k)*.93);
    }
    tub.computeVertexNormals();
    add(tub.translate(0,.052+low/2,0),0x202428);
    block(0,.066,0,1.34,.12,span*.97,0x1d2124);
    block(0,low+.075,0,1.46,.116,span+.052,0x1b2024);
    const lid=new T.Shape();
    const rise=tall?.48:.35;
    lid.moveTo(-.71,0);
    lid.quadraticCurveTo(-.63,rise,0,rise);
    lid.quadraticCurveTo(.63,rise,.71,0);
    lid.closePath();
    add(new T.ExtrudeGeometry(lid,{depth:span,curveSegments:5,bevelSegments:1,
      bevelSize:.027,bevelThickness:.025}).translate(0,low+.134,-span/2),0x35383c);
    if(tall){
      add(new T.TorusGeometry(.082,.014,5,12).translate(0,low+rise+.15,0),0x969da0);
      block(-.661,.6,0,.071,.68,.78,0x2a2c31);
      block(-.709,.6,0,.047,.59,.69,0x202428);
      block(-.74,.72,0,.047,.21,.069,0x161b1f);
      if(category===1){
        block(-.645,low+.29,0,.097,.22,.85,0x3376ba);
        block(-.705,low+.28,0,.04,.143,.77,0x13181a);
      }
    }else{
      block(-.681,.37,0,.059,.67,.085,0x1b1f23);
      block(-.714,.37,0,.018,.65,.019,0xb6b8ad);
      for(const s of [-1,1])block(0,low-.19,s*(span/2+.033),.13,.37,.09,0x181b1e);
    }
    add(new T.PlaneGeometry(1.04,.144).rotateY(-Math.PI/2).translate(-.704,low-.125,0),0xffffff,true);
    wall(x,v,1.46,span+.076);
  }
  const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({map,vertexColors:true,roughness:.71}));
  mesh.position.set(x,0,z);
  mesh.castShadow=mesh.receiveShadow=true;
  group.add(mesh);
}
