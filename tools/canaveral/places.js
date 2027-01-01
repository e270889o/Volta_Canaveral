import * as T from 'three';
import {grade} from './terrain.js';
import {contains,describe,labels} from './neighbourhood.js';

const colors=['#ae4808','#0959aa','#13774d'], icons=['◷','◐','✓'];
const $=id=>document.getElementById(id);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const normalize=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase();
const position=(x,z)=>new T.Vector3(x,grade(x,z),z);

function safeSearch(area,streets,path,crossings){
  const grid=new Map(),cell=n=>Math.floor(n/32);
  for(const b of area.blocks){
    const xs=b.outline.map(p=>p[0]),zs=b.outline.map(p=>p[1]);
    for(let i=cell(Math.min(...xs));i<=cell(Math.max(...xs));i++)
      for(let j=cell(Math.min(...zs));j<=cell(Math.max(...zs));j++){
        const key=i+65536*j;
        if(!grid.has(key))grid.set(key,[]);
        grid.get(key).push(b);
      }
  }
  const offsets=[[0,0],[.57,.57],[.57,-.57],[-.57,.57],[-.57,-.57],[0,.57],[0,-.57],[.57,0],[-.57,0]];
  return (origin,radius,tile=false)=>{
    for(let r=0;r<=radius;r+=1.2){
      const samples=Math.max(1,Math.ceil(5*r));
      for(let i=0;i<samples;i++){
        const a=i*2*Math.PI/samples,x=origin.x+r*Math.cos(a),z=origin.z+r*Math.sin(a);
        if(!offsets.every(([dx,dz])=>path.height(x+dx,z+dz)>.115))continue;
        if(!contains(area.edge,x,z))continue;
        if(grid.get(cell(x)+65536*cell(z))?.some(b=>contains(b.outline,x,z)))continue;
        const p=position(x,z);
        if(streets.resolve(p,.82)||streets.bumpPosts(p,.82))continue;
        if(tile&&crossings.some(q=>distance(q,p)<q.radius))continue;
        p.y+=path.height(x,z);
        return p;
      }
    }
  };
}

function junctions(area,streets,safe){
  const groups=[];
  streets.adj.forEach((edges,i)=>{
    if(edges.length<3)return;
    const x=streets.nodes[2*i],z=streets.nodes[2*i+1];
    if(!contains(area.edge,x,z))return;
    const names=[...new Set(edges.map(e=>streets.names[streets.name[e]-1]).filter(Boolean))].sort();
    const name=names.join(' × ')||'Cruce sin nombre';
    const point=position(x,z);
    if(groups.some(g=>distance(g.origin,point)<(g.name===name?32:9)))return;
    const p=safe(point,32);
    if(p)groups.push({name,origin:point,p});
  });
  const counts=new Map();
  for(const g of groups)counts.set(g.name,(counts.get(g.name)||0)+1);
  groups.forEach((g,i)=>{if(counts.get(g.name)>1)g.name+=' · '+(i+1);});
  return groups.sort((a,b)=>a.name.localeCompare(b.name,'es'));
}

function plaque(state){
  const c=document.createElement('canvas');c.width=c.height=256;
  const ctx=c.getContext('2d');
  ctx.fillStyle='#f6f1df';ctx.fillRect(0,0,256,256);
  ctx.fillStyle=colors[state];ctx.fillRect(8,8,240,240);
  ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold 112px system-ui';
  if(state===0){
    ctx.lineWidth=10;ctx.strokeStyle='white';ctx.strokeRect(65,65,126,78);
    ctx.fillRect(101,48,54,16);ctx.beginPath();ctx.arc(128,104,23,0,7);ctx.stroke();
  }else ctx.fillText(icons[state],128,135);
  ctx.font='bold 36px system-ui';ctx.fillText(labels[state],128,207,220);
  const texture=new T.CanvasTexture(c);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;
  return new T.MeshBasicMaterial({map:texture,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
}

export function places({area,streets,path,crossings,scene,sources,jump,draw,focusMap}){
  const safe=safeSearch(area,streets,path,crossings);
  function pavement(b){
    // Buscar desde la fachada hacia la vía. Evitar el interior de un patio
    // incluso si el centroide de la manzana cae dentro de él.
    const options=[];
    for(let i=0;i<b.outline.length;i++){
      const [x,z]=b.outline[i],[u,v]=b.outline[(i+1)%b.outline.length];
      const width=Math.hypot(u-x,v-z);
      if(width<1.6)continue;
      const mid={x:(x+u)/2,z:(z+v)/2};
      const road=streets.nearest(mid.x,mid.z,55);
      if(!road)continue;
      const dx=road.x-mid.x,dz=road.z-mid.z;
      if(contains(b.outline,mid.x+.5*dx/road.d,mid.z+.5*dz/road.d))continue;
      const along=normalize(streets.names[streets.name[road.e]-1]||'')===normalize(b.street);
      options.push({mid,road,score:road.d-Math.min(width,25)*.35-(along?12:0)});
    }
    options.sort((a,b)=>a.score-b.score);
    for(const {mid,road} of options.slice(0,10)){
      // En unifamiliares el jardín puede separar la fachada de la acera.
      for(const depth of [2,road.d-streets.w[road.e]/2-1.6,road.d*.6]){
        if(depth<0||road.d<.01)continue;
        const t=Math.min(.94,depth/road.d);
        const p=safe({x:mid.x+(road.x-mid.x)*t,z:mid.z+(road.z-mid.z)*t},7,true);
        if(p&&streets.clear(mid.x+(p.x-mid.x)*.05,mid.z+(p.z-mid.z)*.05,p.x,p.z))return p;
      }
    }
  }
  const nodes=junctions(area,streets,safe);
  const filters=[],batches=[],tiles=new Map();
  const overlay=$('badges'),ctx=overlay.getContext('2d'),card=$('place'),menu=$('district');
  const enabled=()=>$('marks').checked&&!$('solar').open;
  const hits=[];
  let walking=false,last;
  function show(p,b,name){
    menu.open=false;
    card.hidden=false;
    $('placeName').textContent=b?describe(b):name;
    $('travel').hidden=walking||!p;
    $('travel').onclick=()=>jump(p,Math.atan2((b?.x??p.x)-p.x,p.z-(b?.z??p.z)));
    $('unsafe').hidden=walking||!!p;
  }
  $('closePlace').onclick=()=>card.hidden=true;
  const search=()=>{
    const terms=normalize($('query').value).split(/\s+/);
    const list=$('matches');list.replaceChildren();
    for(const g of nodes){
      if(!terms.every(t=>normalize(g.name).includes(t)))continue;
      const btn=document.createElement('button');btn.textContent=g.name;
      btn.onclick=()=>jump(g.p,Math.atan2(g.origin.x-g.p.x,g.p.z-g.origin.z));
      list.append(btn);
    }
    $('total').textContent=list.childElementCount+' cruces con acera';
  };
  $('query').oninput=search;search();
  menu.ontoggle=()=>{if(menu.open)card.hidden=true;};
  $('marks').onchange=draw;
  $('solar').addEventListener('toggle',()=>{menu.open=false;card.hidden=true;});
  labels.forEach((label,i)=>{
    const count=area.blocks.filter(b=>b.state===i).length;
    const row=document.createElement('label'),input=document.createElement('input');
    input.type='checkbox';input.checked=true;input.onchange=draw;filters.push(input);
    row.style.color=colors[i];
    row.append(input,' '+icons[i]+' '+label+' · '+count+' ('+(100*count/area.blocks.length).toFixed(1)+' %)');
    $('states').append(row);
    const mesh=new T.InstancedMesh(new T.PlaneGeometry(.84,.84,3,3),plaque(i),count);
    mesh.count=0;mesh.frustumCulled=false;mesh.visible=false;
    mesh.userData.blockAt=hit=>mesh.userData.items[hit.instanceId];
    batches.push(mesh);scene.add(mesh);sources.set(mesh,'places.js');
  });
  function walk(eye){
    if(last&&distance(last,eye)<4&&last.mask===mask())return;
    last=eye.clone();last.mask=mask();
    for(const m of batches){m.count=0;m.userData.items=[];}
    for(const b of area.blocks){
      if(!enabled()||!filters[b.state].checked||distance(b,eye)>85+Math.sqrt(b.area))continue;
      if(!tiles.has(b)){
        const p=pavement(b);
        tiles.set(b,p);
      }
      const p=tiles.get(b);
      if(!p||distance(p,eye)>52)continue;
      const m=batches[b.state],a=Math.atan2(p.x-b.x,p.z-b.z);
      const mat=new T.Matrix4().makeRotationY(a).multiply(new T.Matrix4().makeRotationX(-Math.PI/2));
      for(const k of [0,4]){
        const dx=mat.elements[k]*.42,dz=mat.elements[k+2]*.42;
        mat.elements[k+1]=(grade(p.x+dx,p.z+dz)-grade(p.x-dx,p.z-dz))/.84;
      }
      mat.setPosition(p.x,p.y+.012,p.z);
      m.setMatrixAt(m.count++,mat);m.userData.items.push(b);
    }
    for(const m of batches){m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;m.boundingSphere=null;}
  }
  function mask(){return [enabled(),...filters.map(x=>x.checked)].join();}
  function map(camera){
    const w=innerWidth,h=innerHeight,r=Math.min(devicePixelRatio,2);
    if(overlay.width!==Math.round(w*r)||overlay.height!==Math.round(h*r)){
      overlay.width=Math.round(w*r);overlay.height=Math.round(h*r);
    }
    ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h);hits.length=0;
    if($('solar').open)return;
    const v=new T.Vector3();
    function project(x,y,z){
      v.set(x,y,z).project(camera);
      return {x:(1+v.x)*w/2,y:(1-v.y)*h/2};
    }
    const scale=w*camera.zoom/(2*camera.right),groups=new Map();
    function badge(p,text,color,rad){
      ctx.beginPath();ctx.arc(p.x,p.y,rad,0,7);ctx.fillStyle=color;ctx.fill();
      ctx.strokeStyle='white';ctx.lineWidth=1.5;ctx.stroke();
      ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';
      if(text===icons[0]){
        ctx.lineWidth=1.3;ctx.strokeRect(p.x-5.8,p.y-3.5,11.6,8);ctx.fillRect(p.x-2.5,p.y-5.8,5,2);
        ctx.beginPath();ctx.arc(p.x,p.y+.5,2.1,0,7);ctx.stroke();
      }else{
        ctx.font='bold 13px system-ui';ctx.fillText(text,p.x,p.y,rad*1.7);
      }
    }
    if(enabled())for(const b of area.blocks){
      if(!filters[b.state].checked)continue;
      const p=project(b.x,b.y+b.height,b.z);
      if(p.x<-50||p.y<-50||p.x>w+50||p.y>h+50)continue;
      if(scale>.75){
        ctx.strokeStyle=colors[b.state];ctx.lineWidth=1.65;ctx.beginPath();
        for(const [x,z] of b.outline){
          const q=project(x,b.y+b.height,z);ctx.lineTo(q.x,q.y);
        }
        ctx.closePath();ctx.stroke();
      }
      const size=scale<.75?56:scale>2?1:25;
      const key=[Math.round(p.x/size),Math.round(p.y/size),b.state].join();
      if(!groups.has(key))groups.set(key,{...p,b,count:0,zoom:camera.zoom,center:{x:0,z:0}});
      const group=groups.get(key);
      group.count++;
      for(const k of ['x','y'])group[k]+=(p[k]-group[k])/group.count;
      for(const k of ['x','z'])group.center[k]+=(b[k]-group.center[k])/group.count;
    }
    const dot=$('location');
    const reserved=dot.hidden?[]:[{x:parseFloat(dot.style.left),y:parseFloat(dot.style.top)}];
    for(const g of groups.values()){
      const s=g.b.state;
      if(scale<.75){
        const {x,y}=g;
        if(x<0||y<0||x>w||y>h)continue;
        const blocked=()=>g.x<15||g.x>w-15||g.y<15||g.y>h-15||
          reserved.some(h=>Math.hypot(g.x-h.x,g.y-h.y)<26);
        for(let i=0;i<16&&blocked();i++){
          const r=28+28*Math.floor(i/8);
          g.x=x+r*Math.cos(i*Math.PI/4);g.y=y+r*Math.sin(i*Math.PI/4);
        }
        if(blocked()){g.x=Math.max(15,Math.min(w-15,x));g.y=Math.max(15,Math.min(h-15,y));}
        reserved.push(g);
        if(g.x!==x||g.y!==y){
          ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(g.x,g.y);
          ctx.lineWidth=1;ctx.strokeStyle=colors[s];ctx.stroke();
        }
      }
      badge(g,g.count>1?g.count:icons[s],colors[s],g.count>1?12:10);
      hits.push(g);
    }
    if(scale>.8)for(const g of nodes){
      const p=project(g.origin.x,g.origin.y,g.origin.z);
      if(p.x<0||p.y<0||p.x>w||p.y>h)continue;
      badge(p,'+', '#104342',9);hits.push({...p,node:g});
    }
  }
  return {map,walk,mode(on,study){
    walking=on;last=null;card.hidden=true;menu.open=false;overlay.hidden=on||study;
    for(const m of batches)m.visible=false;
  },select(ray,e,objects){
    if(walking){
      const hit=ray.intersectObjects(batches.filter(m=>m.visible),false)[0];
      if(hit&&hit.distance<12)return show(null,hit.object.userData.blockAt(hit));
      const wall=ray.intersectObjects(objects.filter(o=>o.visible&&o.userData.blockAt),false)[0];
      if(wall&&wall.distance<65)show(null,wall.object.userData.blockAt(wall));
      return;
    }
    const d=g=>Math.hypot(g.x-e.clientX,g.y-e.clientY);
    const item=hits.filter(g=>d(g)<14).sort((a,b)=>d(a)-d(b))[0];
    if(item?.count>1)return focusMap(item.center.x,item.center.z,item.zoom*3);
    if(item?.node)return show(item.node.p,null,item.node.name);
    const hit=item?null:ray.intersectObjects(objects,false)[0];
    const b=item?.b||hit?.object.userData.blockAt?.(hit);
    const point=hit?.point||b;
    if(!point||!contains(area.edge,point.x,point.z))return show(null,null,'Fuera del barrio');
    const p=(b&&pavement(b))||safe(point,b?95:45);
    show(p,b,p?streets.where(p.x,p.z,0,-1).street||'El Cañaveral':'El Cañaveral');
  }};
}
