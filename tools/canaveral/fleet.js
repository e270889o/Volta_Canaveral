import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

// Vehículo genérico de 12 m. El frontal mira al eje local +X.
function body(){
  const parts=[];
  const blue=0x2563a2,glass=0x22313e,dark=0x151c24,silver=0xb9c2c7;
  function paint(g,hex){
    const c=new T.Color(hex),colors=new Float32Array(3*g.attributes.position.count);
    for(let i=0;i<colors.length;i+=3)c.toArray(colors,i);
    g.setAttribute('color',new T.BufferAttribute(colors,3));
    parts.push(g);
  }
  function box(x,y,z,w,h,d,color){
    paint(new T.BoxGeometry(w,h,d).translate(x,y,z),color);
  }
  box(0,.71,0,11.94,.96,2.46,blue);
  box(0,1.96,0,11.91,1.54,2.42,glass);
  box(0,2.83,0,11.96,.21,2.47,blue);
  box(-.52,3.06,0,7.36,.27,2.06,0xd3dadb);
  box(-5.96,1.89,0,.045,1.45,2.43,blue);
  box(5.975,.35,0,.06,.17,2.45,dark);
  box(5.975,.9,0,.055,.16,2.45,dark);
  box(5.975,.56,0,.06,.12,.52,0xcacdd2);
  box(5.964,1.78,0,.035,1.18,.045,dark);
  box(5.965,1.23,0,.028,.08,2.41,dark);
  for(let i=0;i<6;i++)box(-6,1.24+.085*i,0,.045,.045,1.72,dark);
  for(const sign of [-1,1]){
    for(const x of [-5.86,-4.32,-2.61,-.94,.78,2.48,4.23,5.87])box(x,1.93,sign*1.215,.08,1.52,.04,dark);
    box(0,1.16,sign*1.235,11.91,.068,.015,0xe3e9e9);
    box(0,.31,sign*1.235,11.94,.12,.02,0x263346);
    box(6,.69,sign*.91,.06,.23,.55,dark);
    box(6.035,.68,sign*.91,.035,.13,.43,0xfff6cf);
    box(6.035,.68,sign*1.14,.035,.13,.07,0xffa023);
    box(5.82,2.45,sign*1.27,.05,.06,.28,dark);
    paint(new T.BoxGeometry(.035,.035,.9).rotateX(-.2).translate(5.99,1.44,sign*.57),dark);
    box(-5.99,.75,sign*1.065,.04,.55,.16,0xcd3830);
    box(5.77,2.43,sign*1.37,.11,.32,.18,dark);
    for(const x of [-3.35,3.25]){
      for(const [radius,depth,z,color] of [[.5,.3,1.15,dark],[.309,.025,1.31,silver],[.16,.035,1.33,0x48525c]]){
        paint(new T.CylinderGeometry(radius,radius,depth,16).rotateX(Math.PI/2).translate(x,.5,sign*z),color);
      }
    }
  }
  for(const x of [-4.94,.14,4.96]){
    box(x,1.33,1.25,1.23,2.1,.035,dark);
    for(const side of [-1,1])box(x+side*.298,1.44,1.275,.52,1.74,.015,glass);
    box(x,.285,1.266,1.18,.05,.04,0xe3b14e);
  }
  return mergeGeometries(parts);
}

function display(label){
  const canvas=document.createElement('canvas');
  canvas.width=384;canvas.height=64;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#11191b';ctx.fillRect(0,0,384,64);
  ctx.fillStyle='#ffbe54';ctx.font='bold 43px system-ui';ctx.textBaseline='middle';
  ctx.fillText(label,10,31,364);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  return new T.MeshBasicMaterial({map});
}

export function fleet(group){
  const pool=[],labels=new Map(),geometry=body(),material=new T.MeshLambertMaterial({vertexColors:true});
  const board=new T.PlaneGeometry(2.26,.38);
  return (buses,road,slope)=>{
    while(pool.length<buses.length){
      const mesh=new T.Mesh(geometry,material);
      mesh.receiveShadow=true;
      const front=new T.Mesh(board,material),side=new T.Mesh(board,material);
      front.rotation.y=Math.PI/2;
      front.position.set(5.97,2.52,0);
      side.position.set(2.55,2.52,1.235);
      mesh.add(front,side);
      group.add(mesh);
      pool.push({mesh,front,side});
    }
    for(const [i,{mesh,front,side}] of pool.entries()){
      const bus=buses[i];
      mesh.visible=!!bus;
      if(!bus)continue;
      const {u,v,run,lane}=bus;
      const label=run.line+'  '+run.to;
      if(!labels.has(label))labels.set(label,display(label));
      front.material=side.material=labels.get(label);
      mesh.position.set(u,(road(u-3.3,v)+road(u+3.3,v))*.5+.035,v);
      mesh.rotation.set(0,lane.dir>0?0:Math.PI,slope(u,v,3.3),'ZYX');
    }
  };
}
