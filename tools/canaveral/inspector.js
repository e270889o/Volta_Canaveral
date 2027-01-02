import * as T from 'three';
import {describe} from './neighbourhood.js';

const kinds={car:'Vehículo',tree:'Árbol',lamp:'Farola',hedge:'Seto',leaves:'Follaje',
  furniture:'Mobiliario',facade:'Fachada',contact:'Sombra de contacto'};
const xyz=p=>p.toArray().map(n=>n.toFixed(2)).join(', ');

// Use the original scene hierarchy and generator slot even in the simplified map.
export function identify(hit,sources){
  hit=hit.object.userData.originalHit?.(hit)??hit;
  const {object,instanceId,point}=hit;
  const original=sources.get(object);
  const mesh=original?.isObject3D?original:object;
  const index=object.userData.sourceIndices?.[instanceId]??instanceId;
  const path=[];
  let node=mesh;
  while(node.parent&&!sources.has(node)){
    path.unshift(node.parent.children.indexOf(node));
    node=node.parent;
  }
  const source=sources.get(node)||'Escena';
  const {lod,plot,height,layer}=mesh.userData;
  const title=kinds[lod?.kind]||mesh.name||(source.endsWith('.js')?'Elemento':source);
  const id=[source,...path].join('/')+(index==null?'':' #'+index);
  const lines=[title===source?id:title+' · '+id,'Punto XYZ (m) '+xyz(point)];
  if(index!=null){
    const matrix=new T.Matrix4();
    object.getMatrixAt(instanceId,matrix);
    lines.push('Origen XYZ (m) '+xyz(new T.Vector3().setFromMatrixPosition(matrix.premultiply(object.matrixWorld))));
  }
  const block=mesh.userData.blockAt?.(hit)??(lod?.kind==='facade'?sources.blockAt?.(hit):null);
  if(block){
    lines.push(describe(block));
    for(const face of block.done)lines.push(face+' · '+block.faces[face]);
  }
  if(plot!=null)lines.push('Parcela '+plot);
  if(height!=null)lines.push('Altura estimada '+height.toFixed(2)+' m');
  if(layer!=null)lines.push('Capa '+layer);
  const part=mesh.userData.role??(hit.faceIndex!=null?'cara '+hit.faceIndex:'superficie');
  lines.push(mesh.geometry.type+' · '+part);
  return {title,lines};
}

function pick(scene,camera,planes,x,y){
  const ray=new T.Raycaster();
  ray.setFromCamera({x:2*x-1,y:1-2*y},camera);
  const meshes=[];
  scene.traverseVisible(o=>{
    if(o.isMesh&&o.layers.test(camera.layers)&&o.userData.lod?.kind!=='contact')meshes.push(o);
  });
  return ray.intersectObjects(meshes,false).find(({object,face,point})=>{
    const mat=Array.isArray(object.material)?object.material[face?.materialIndex]:object.material;
    const z=point.clone().project(camera).z;
    return mat?.visible&&mat.colorWrite&&mat.opacity>0&&Math.abs(z)<=1&&
      (object.userData.datum!=null||planes.every(p=>p.distanceToPoint(point)>=0));
  });
}

export function inspector(canvas,sources,requestFrame){
  const panel=document.querySelector('#inspect'), photo=panel.querySelector('canvas');
  const report=panel.querySelector('textarea'),status=panel.querySelector('output');
  const value=id=>document.getElementById(id).value;
  let hold,timer,pending,suppress=false;
  function cancel(){
    clearTimeout(timer);
    hold=null;
  }
  function select(){
    const rect=canvas.getBoundingClientRect();
    pending={x:(hold.clientX-rect.left)/rect.width,y:(hold.clientY-rect.top)/rect.height};
    suppress=true;
    cancel();
    requestFrame();
  }
  const surface=target=>target===canvas||target.matches?.('.landmark,#pin');
  // Capture before the map's touch handler takes ownership of the gesture.
  window.addEventListener('pointerdown',e=>{
    cancel();
    suppress=false;
    if(!surface(e.target)||!e.isPrimary||e.button!==0||document.body.classList.contains('loading'))return;
    hold=e;
    if(e.pointerType==='mouse'&&e.shiftKey){
      e.stopPropagation();
      select();
    }else timer=setTimeout(select,550);
  },true);
  window.addEventListener('pointermove',e=>{
    if(hold&&Math.hypot(e.clientX-hold.clientX,e.clientY-hold.clientY)>5)cancel();
  },true);
  for(const name of ['pointerup','pointercancel','lostpointercapture','blur','resize'])
    window.addEventListener(name,cancel,true);
  window.addEventListener('contextmenu',e=>{if(surface(e.target)&&(hold||suppress))e.preventDefault();},true);
  window.addEventListener('click',e=>{
    if(suppress&&surface(e.target)&&e.detail){e.preventDefault();e.stopImmediatePropagation();}
  },true);
  panel.querySelector('#dismiss').onclick=()=>panel.close();
  panel.querySelector('#copyRef').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(report.value);
      status.textContent='Referencia copiada';
    }catch{
      report.focus();
      report.select();
      status.textContent='Texto seleccionado. Usa Copiar o Ctrl + C.';
    }
  };
  panel.querySelector('#capture').onclick=()=>{
    const link=document.createElement('a');
    link.download='canaveral-'+Date.now()+'.png';
    link.href=photo.toDataURL();
    link.click();
  };
  return {
    get open(){return panel.open;},
    frame(scene,camera,planes,mode,quality){
      if(!pending)return;
      const {x,y}=pending;
      pending=null;
      const hit=pick(scene,camera,planes,x,y);
      const {title,lines}=hit?identify(hit,sources):{title:'Sin superficie',lines:['Sin superficie en el punto señalado']};
      if(hit?.object.userData.datum!=null)lines.push('Cota MDT aproximada '+(hit.point.y+hit.object.userData.datum).toFixed(1)+' m');
      lines.push(mode+' · '+value('date')+' '+value('time')+' · '+quality,
        'Cámara XYZ '+xyz(camera.position),'Dirección '+xyz(camera.getWorldDirection(new T.Vector3())),
        'Pantalla '+canvas.clientWidth+'×'+canvas.clientHeight+' · '+(100*x).toFixed(2)+'%, '+(100*y).toFixed(2)+'% · zoom '+camera.zoom.toFixed(3));
      report.value=lines.join('\n');
      panel.querySelector('strong').textContent=title;
      status.textContent='';
      // Copy before WebGL discards the frame, without retaining its buffer during play.
      const scale=Math.min(1,1920/Math.max(canvas.width,canvas.height));
      photo.width=Math.round(canvas.width*scale);
      photo.height=Math.round(canvas.height*scale);
      const ctx=photo.getContext('2d'),r=Math.max(9,Math.min(photo.width,photo.height)*.024);
      ctx.drawImage(canvas,0,0,photo.width,photo.height);
      ctx.beginPath();
      ctx.arc(x*photo.width,y*photo.height,r,0,2*Math.PI);
      ctx.lineWidth=r*.52;ctx.strokeStyle='#13242e';ctx.stroke();
      ctx.lineWidth=r*.28;ctx.strokeStyle='#ffdc49';ctx.stroke();
      panel.showModal();
      panel.scrollTop=0;
    }
  };
}
