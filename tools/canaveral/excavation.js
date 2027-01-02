import * as T from 'three';
import { mammoth,sculpture } from './mammoth.js';

// Coordenadas de la puerta en los ejes de Delibes. En la excavación el
// origen es el umbral, +X mira hacia Imperio y el avance se hace hacia -Z.
export const gate={u:-36.15,v:92,width:7.6,turn:.601+Math.PI/2};
const clamp=T.MathUtils.clamp;
const floor=z=>4.35*clamp((z+15)/14,0,1);
const iron=0x323640,gold=0xfbbc46,slate=0x585666;
const barrier=-19.76;
const spans=[[ -5.9,-3.15,-19.35,-17.64 ],[3.75,6.45,-20,-18.54]];
export function moveInDig(q,dx,dz){
  const blocked=(x,z)=>Math.abs(x)>(z> -14.87?2.36:8.26)||z< -22.45||
    (Math.abs(x)<6.65&&z<barrier+.48)||
    spans.some(([l,r,a,b])=>x>l-.33&&x<r+.33&&z>a-.33&&z<b+.33);
  // Al acercarse a las vitrinas se reduce la marcha para poder inspeccionarlas.
  const pace=1-.53*T.MathUtils.smoothstep(-q.z,12,16);
  dx*=pace;dz*=pace;
  if(!blocked(q.x+dx,q.z))q.x+=dx;
  if(!blocked(q.x,q.z+dz))q.z+=dz;
  q.y=1.65+floor(q.z);
  return q.z<=0;
}

function texture(w,h,draw){
  const c=document.createElement('canvas');
  c.width=w;c.height=h;
  draw(c.getContext('2d'));
  const map=new T.CanvasTexture(c);
  map.colorSpace=T.SRGBColorSpace;
  return map;
}
function panel(root,map,x,y,z,w,h){
  const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));
  mesh.position.set(x,y,z);
  root.add(mesh);
  return mesh;
}
function label(title,detail){
  return texture(1024,180,c=>{
    c.fillStyle='#211c19';c.fillRect(0,0,1024,180);
    c.strokeStyle='#d9a85d';c.lineWidth=5;c.strokeRect(7,7,1010,166);
    c.textAlign='center';c.fillStyle='#ffe1a3';c.font='bold 68px Georgia';
    c.fillText(title,512,90,960);
    c.fillStyle='#edb661';c.font='bold 33px system-ui';c.fillText(detail,512,146,940);
  });
}
function display(){
  return texture(512,320,c=>{
    c.fillStyle='#061320';c.fillRect(0,0,512,320);
    c.strokeStyle='#15394b';
    for(let i=0;i<512;i+=20){c.strokeRect(i,0,1,320);c.strokeRect(0,i,512,1);}
    c.strokeStyle=c.fillStyle='#71eaff';c.lineWidth=4;
    c.font='bold 21px monospace';c.fillText('MAMMUTHUS  /  01',18,32);
    c.fillText('−18.4 °C',374,32);
    c.strokeRect(9,9,494,300);
    c.beginPath();c.moveTo(391,218);c.quadraticCurveTo(419,57,247,83);
    c.bezierCurveTo(144,44,106,82,117,129);c.lineTo(140,154);
    c.bezierCurveTo(37,267,39,112,69,137);c.stroke();
    for(let j=0;j<10;j++){
      c.beginPath();c.ellipse(194+j*14,139,17,51-j*1.35,.2,0,6.29);c.stroke();
    }
    for(const x of [180,212,339,371])for(let i=0;i<6;i++)c.fillRect(x+Math.sin(i)*6,174+i*12,8,10);
    for(let i=0;i<40;i++)c.fillRect(26+i*11,289,6,-6-(i*17)%19);
  });
}
function effects(){
  const halo=texture(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    for(const [t,a] of [[0,1],[.12,.66],[.4,.21],[1,0]])g.addColorStop(t,'rgba(255,255,255,'+a+')');
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  const fires=[],mist=[];
  function glow(root,x,y,z,color,w,h,opacity=.55){
    const s=new T.Sprite(new T.SpriteMaterial({map:halo,color,opacity,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
    s.position.set(x,y,z);s.scale.set(w,h,1);root.add(s);
    return s;
  }
  function torch(root,x,y,z){
    const g=new T.Group();
    root.add(g);g.position.set(x,y,z);
    const handle=new T.Mesh(new T.CylinderGeometry(.11,.065,.98,8),new T.MeshLambertMaterial({color:0x552c18}));
    handle.position.y=-.58;g.add(handle);
    const cup=new T.Mesh(new T.CylinderGeometry(.214,.1,.33,9),new T.MeshLambertMaterial({color:0x352520}));
    cup.position.y=-.12;g.add(cup);
    const tongues=[];
    for(let j=0;j<5;j++){
      const m=new T.Mesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:[0xff5404,0xff8a0a,0xffa51b,0xffe142,0xfffee1][j]}));
      m.position.set(Math.sin(5*j)*.092,.27,.055*j-.05);
      tongues.push(m);g.add(m);
    }
    const halo=glow(g,0,.26,.095,0xff7615,2.4,2.7,.67);
    const sparks=Array.from({length:6},()=>glow(g,0,0,0,0xffba39,.06,.105,1));
    fires.push({tongues,halo,sparks});
  }
  function steam(x,y,z,s){
    for(let i=0;i<9;i++)mist.push({p:glow(s,x,y,z,0xaccdff,2,1.56,.12),x,y,z});
  }
  function tick(now){
    const t=now*.001;
    fires.forEach(({tongues,halo,sparks},k)=>{
      const time=t+k*8;
      halo.material.opacity=.6+.13*Math.cos(21*time);
      tongues.forEach((m,j)=>{
        const h=(.46-j*.058)*(1+.22*Math.sin(16*time+4*j)+.14*Math.sin(29*time-j));
        m.scale.set(.173-.017*j,h,.16-.016*j);
        m.rotation.z=.27*Math.sin(time*11+j);m.position.y=h*.81;
      });
      sparks.forEach((m,i)=>{
        const f=(time*1.16+i*.31)%1;
        m.position.set(Math.sin(7*time+i)*f*.28,.42+f*.79,.04);
        m.material.opacity=1-f;
      });
    });
    mist.forEach(({p,x,y,z},i)=>{
      const f=(t*.22+i*.391)%1;
      p.position.set(x-Math.sign(x)*2.1*f,y+f*.95+Math.sin(7*i+t)*.32,z+Math.cos(i)*.45);
      p.material.opacity=Math.sin(f*Math.PI)*.27;
    });
  }
  return {glow,torch,steam,tick};
}

function chamber(fx){
  const scene=new T.Scene(),{box,rock,face,tube,random,finish}=sculpture(scene);
  scene.fog=new T.FogExp2(0x161522,.021);
  scene.add(new T.HemisphereLight(0xc0cef9,0x68698d,.39));
  function light(x,y,z,c,p,d){
    const l=new T.PointLight(c,p,d,1.65);l.position.set(x,y,z);scene.add(l);
    return l;
  }
  const lamp=light(0,6,-9,0xff8726,26,12);
  light(3,6.7,-20,0xffe3bd,54,16);
  light(-4.75,7.6,-25,0x7ab8ff,57,16);
  light(-4,1.8,-17.5,0xff9c3c,9,6);
  light(1.6,1.24,-22,0x659aff,9,7);
  const stone=()=>[0x5b4742,0x564744,0x514344,0x685555,0x615052][Math.floor(random()*5)];
  const v=(...a)=>new T.Vector3(...a);
  function quad(a,b,c,d,hex){
    face(a,b,c,hex,.73+.33*random());face(c,d,a,hex,.7+.39*random());
  }
  // Anillos de roca con un tramo recto entre hastiales para la rampa.
  function vault(a,b,r,h,rows,segments){
    let prev;
    for(let i=0;i<=rows;i++){
      const ring=[],z=a+(b-a)*i/rows;
      for(let j=0;j<=segments;j++){
        const theta=Math.PI*j/segments;
        const t=z+(i===0||i===rows?0:random()*.6);
        ring.push(v(Math.cos(theta)*(r+random()*.68),floor(t)-.44+Math.pow(Math.sin(theta),.62)*(h+random()*.81),t));
        if(i&&j)quad(prev[j-1],prev[j],ring[j],ring[j-1],stone());
      }
      prev=ring;
    }
  }
  vault(0,-14,3.55,4.14,22,18);
  vault(-13.65,-32,9.52,9.58,20,32);
  for(const z of [-13.84,-31.44]){
    for(let j=-9;j<=9;j++){
      const low=z< -20||Math.abs(j)>=4?-.5:4.15;
      box(j,(low+10)/2,z,1.05,10-low,.42,0x3e3338);
      for(let y=low+.58;y<10;y+=1.38)rock(j,y,z,.97,1.33,.68,stone(),.22);
    }
  }
  // Suelo de losas erosionadas. Las juntas comparten vértices en la pendiente.
  for(let i=0;i<64;i++){
    const z=-i*.5,w=i<27?8:20;
    for(let j=-w;j<w;j++){
      const p=(j,z)=>v(j*.5,floor(z),z);
      quad(p(j,z),p(j+1,z),p(j+1,z-.5),p(j,z-.5),stone());
    }
  }
  for(const s of [-1,1]){
    for(const z of [-1.25,-5,-9,-12.75]){
      const y=floor(z);
      box(s*3.2,y+1.23,z,.32,2.96,.29,0x583926);
      box(s*2.83,y+2.86,z,1.53,.28,.31,0x744930,[0,0,s*-.87]);
      if(s>0)box(0,y+3.38,z,5.51,.3,.32,0x805034);
      for(const h of [.48,2.08])box(s*3.2,y+h,z,.35,.148,.34,iron);
      box(s*2.97,y+1.34,z,.55,.13,.19,iron);
      fx.torch(scene,s*2.75,y+1.85,z+.09);
      fx.glow(scene,s*2.75,y+1.93,z+.12,0xff791c,3.3,4,.34);
    }
    for(let j=0;j<68;j++){
      const z=-1-random()*12.65;
      rock(s*(3+random()*.39),floor(z)+.055,z,.17+random()*.3,.1+random()*.3,.34,stone(),.19,[],0);
    }
    tube([[s*2.48,4.41,-1,.052],[s*2.48,.06,-15,.052]],0xb89668,6,2);
  }
  for(let i=0;i<35;i++)box(0,floor(-1-i*.4)+.006,-1-i*.4,4.88,.027,.049,0x3c3536);
  // Hojas abiertas a lo largo de los muros.
  for(const s of [-1,1]){
    for(const h of [.43,.76,2.58])box(s*2.99,4.35+h,-1.92,.1,h===.43?.6:.086,3.81,iron);
    for(let j=0;j<28;j++)box(s*2.99,6,-.07-j*.138,.065,1.84,.045,iron);
    box(s*2.99,6,-1.9,.09,.08,4.22,iron,[-.45]);
  }
  mammoth(scene);
  rock(0,.06,-26.44,6.19,.73,4.96,0x5979a1,.067,[],2);
  for(let i=0;i<74;i++){
    const a=6.28*i/74;
    rock(Math.cos(a)*5.48,.24,-26.44+Math.sin(a)*4.3,.52+random()*.72,.26+random()*.52,.8,0x7197b8,.22,[0,a,.3]);
  }
  const screen=display();
  function crate(x,y,z,k){
    box(x,y+.46*k,z,1.22*k,.92*k,.94*k,0x805337);
    for(const s of [-1,1]){
      box(x+s*.531*k,y+.46*k,z,.118*k,.96*k,1.01*k,0x513527);
      box(x,y+(.46+s*.376)*k,z,1.25*k,.116*k,1.03*k,0x644331);
    }
    box(x,y+.45*k,z+.512*k,1.31*k,.103*k,.073*k,0x61412c,[0,0,.52]);
  }
  for(const s of [-1,1]){
    const x=s*5.73,z=-25.1;
    box(x,1.89,z,1.48,3.78,1.56,0x505568);
    box(x,4.06,z,1.19,.77,1.26,iron);
    for(let j=0;j<8;j++)box(x,3.79+j*.079,z+.65,1.02,.038,.06,slate);
    for(let j=0;j<3;j++){
      box(x,1.18+j*.8,z+.81,1.28,.71,.12,iron);
      for(const d of [-1,1])box(x+d*.52,1.18+j*.8,z+.89,.055,.064,.05,0x9297a1);
    }
    panel(scene,screen,x,2.78,z+.897,.85,.51);
    box(x,4.51,z,.25,.18,.25,0xff3514,[],true);
    fx.glow(scene,x,4.58,z,0xff2a08,1.16,1.3);
    fx.steam(s*4.86,2.82,-24.12,scene);
    const pipe=[[s*5.74,3.68,z,.19],[s*4.7,3.59,z,.19],[s*4.04,2.3,z,.21],[s*3.22,2.24,z-.43,.22]];
    tube(pipe,0x2d303c,9,32);
    for(let j=0;j<11;j++)box(x-.53+j*.105,.57,z+.81,.063,.22,.07,j%2?gold:iron,[0,0,-.32]);
    box(x*.75,7.13,z+2,2.56,.18,.69,iron);
    for(const k of [-1,1]){
      box(x*.75+k,8.52,z+2,.036,2.78,.036,iron);
      box(x*.75,7.01,z+2+k*.14,2.39,.081,.099,0xfff0cb,[],true);
    }
    fx.glow(scene,x*.75,6.98,z+2,0xffde9c,4.8,1.26,.5);
    for(const z of [-27.1,-28.23]){
      for(const x of [6.4,7.73])crate(s*x,0,z,1);
      crate(s*7.61,.92,z,.9);
    }
  }
  // Baliza perimetral. La posición del vallado coincide con los límites de paseo.
  for(let i=-3;i<=3;i++){
    const x=i*2.1;
    box(x,.52,barrier,.082,1.04,.082,iron);
    box(x,.053,barrier,.46,.106,.42,iron);
    if(i===3)continue;
    box(x+1.05,.94,barrier,2.1,.145,.024,0xf2af2b);
    for(let j=0;j<9;j++)box(x+.11+j*.232,.94,barrier,.099,.156,.036,0x1e1b21,[0,0,-.46]);
  }
  for(const x of [-6.3,6.3]){
    for(let i=0;i<5;i++){
      box(x,.52,barrier-(i+1)*1.64,.085,1.04,.085,iron);
      box(x,.94,barrier-(i+.5)*1.64,.035,.14,1.64,gold);
    }
  }
  // Mesa de reconocimiento, lámpara de aceite y placa de inventario.
  box(-4.52,.98,-18.47,2.71,.16,1.23,0x75503a);
  for(const x of [-5.7,-3.35])for(const z of [-18.98,-17.97])box(x,.47,z,.124,.94,.13,iron);
  box(-4.96,1.52,-18.72,1.26,.87,.24,iron);
  panel(scene,screen,-4.96,1.53,-18.59,1.12,.72);
  box(-4.96,1.09,-18.15,.84,.075,.32,slate);
  box(-3.71,1.35,-18.28,.22,.43,.22,0xffcd6e,[],true);
  for(const y of [1.12,1.62])box(-3.71,y,-18.28,.34,.11,.34,iron);
  fx.glow(scene,-3.71,1.35,-18.09,0xffb042,2.35,2.35);
  for(const x of [4.51,5.78])crate(x,0,-19.27,1.07);
  crate(5.73,.98,-19.25,.84);
  box(4.62,1.34,-18.77,2.06,.54,.088,iron);
  panel(scene,label('MAMUT LANUDO','Mammuthus primigenius'),4.62,1.34,-18.72,2,.48);
  // Sombras de contacto y polvo iluminado bajo los dos fluorescentes.
  const shade=texture(128,128,ctx=>{
    const g=ctx.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'#000109ff');g.addColorStop(.6,'#010108ca');g.addColorStop(1,'#01010700');
    ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  });
  const mat=new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false,opacity:.87});
  function shadow(x,z,w,d){
    const m=new T.Mesh(new T.PlaneGeometry(w,d),mat);
    m.rotation.x=-Math.PI/2;m.position.set(x,.012,z);scene.add(m);
  }
  shadow(0,-25.58,17.1,13.2);
  shadow(5.1,-19.2,4,2.4);shadow(-4.55,-18.54,4.5,2.6);
  for(let i=-3;i<=3;i++)shadow(i*2.1,barrier,1.25,1.08);
  const shaft=texture(128,256,ctx=>{
    for(let y=0;y<256;y++){
      const radius=18+y*.18;
      const g=ctx.createLinearGradient(64-radius,0,64+radius,0);
      g.addColorStop(0,'#ffdea300');g.addColorStop(.5,'#ffdea3');g.addColorStop(1,'#ffdea300');
      ctx.globalAlpha=.25*(1-y/256)**1.3;ctx.fillStyle=g;ctx.fillRect(0,y,128,1);
    }
  });
  for(const s of [-1,1]){
    const ray=panel(scene,shaft,s*4.3,4.51,-23.04,5.6,5);
    Object.assign(ray.material,{transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide});
    for(let j=0;j<90;j++)rock(s*4.3+(random()-.5)*2.1,3.6+random()*3.32,-23+random(),.008,.009,.009,0x9b8e79,0,[],0,true);
  }
  finish();
  return {scene,lamp};
}

// El hueco proyecta la misma escena que recorre el jugador. La cámara
// exterior acompaña el cruce desde la acera, como en las visitas a locales.
export function excavation(city,front,walkHeight){
  const origin=front.localToWorld(new T.Vector3(gate.u,0,gate.v));
  origin.y=walkHeight(origin.x,origin.z);
  const c=Math.cos(gate.turn),s=Math.sin(gate.turn);
  const street=new T.Group();
  street.rotation.y=-gate.turn;street.position.copy(origin);
  city.add(street);
  const fx=effects(),{box,finish}=sculpture(street);
  const width=gate.width,height=3.54;
  const door=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({color:0x100c0b}));
  door.position.set(0,height/2,.016);
  street.add(door);
  for(const sign of [-1,1]){
    const x=sign*3.78;
    box(x,1.9,-.05,.48,4.27,.68,iron);
    for(let i=0;i<8;i++)box(x, .24+i*.46,.278,.56,.431,.2,i%2?0x53463d:0x625448);
    box(x,1.52,.54,.24,.14,.71,iron);
    fx.torch(street,x,2.1,.78);
    fx.glow(street,x,2.39,.56,0xff7611,3,3,.43);
    box(x,3.98,-1.94,.39,.11,4.16,iron);
  }
  box(0,3.78,-1.83,8.2,.51,4.44,0x443832);
  box(0,3.66,.35,8.22,.72,.24,iron);
  box(0,3.7,.54,6.18,1.146,.21,0x36251b);
  panel(street,label('RESTOS ARQUEOLÓGICOS','↓   EXCAVACIÓN   ·   ACCESO   ↓'),0,3.7,.657,6.02,1.06);
  for(const x of [-3.46,3.46])box(x,3.72,.489,.38,.115,.056,gold,[],true);
  finish();
  const mirror=new T.Mesh(new T.CircleGeometry(.33,24),new T.MeshLambertMaterial({color:0x96aabb}));
  mirror.position.set(4.14,2.86,.55);street.add(mirror);
  const rim=new T.Mesh(new T.TorusGeometry(.33,.033,6,24),new T.MeshBasicMaterial({color:0xbb3624}));
  rim.position.copy(mirror.position);street.add(rim);

  const camera=new T.PerspectiveCamera(),q=new T.Vector3(),vp=new T.Matrix4(),frustum=new T.Frustum();
  const entry=street.localToWorld(new T.Vector3(0,0,9.58));
  let active=false,room,target,stamp=-1;
  function reset(){active=false;}
  function move(p,oldX,oldZ){
    const dx=p.x-oldX,dz=p.z-oldZ;
    if(!active){
      const x=p.x-origin.x,z=p.z-origin.z;
      const across=c*x+s*z,out=c*z-s*x;
      if(Math.abs(across)>gate.width/2||out>.09||out<-.52||c*dz-s*dx>=0)return false;
      if(Math.abs(across)>2.36){
        p.x-=s*(.1-out);p.z+=c*(.1-out);
        return false;
      }
      active=true;
      room??=chamber(fx);
      q.set(across,floor(0)+1.65,Math.min(0,out));
    }else if(!moveInDig(q,dx*c+dz*s,dz*c-dx*s)){
      active=false;
    }
    const offset=active ? .49 : .62;
    p.x=origin.x+c*q.x-s*offset;
    p.z=origin.z+s*q.x+c*offset;
    return true;
  }
  function project(renderer,eye,now){
    street.visible=!!eye;
    if(!eye)return;
    const x=eye.position.x-origin.x,z=eye.position.z-origin.z;
    const u=x*c+z*s,v=z*c-x*s;
    if(!active&&Math.hypot(u,v)>48)return;
    fx.tick(now);
    if(active||v<.05)return;
    if(room){
      room.lamp.position.set(0,5.45,-6);
      room.lamp.intensity=28+Math.sin(now*.016)*2;
    }
    eye.updateMatrixWorld();
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(eye.projectionMatrix,eye.matrixWorldInverse));
    if(!frustum.intersectsObject(door))return;
    if(v>14&&stamp>0&&now-stamp<90)return;
    room??=chamber(fx);
    if(!target){
      target=new T.WebGLRenderTarget(896,416);
      door.material.map=target.texture;
      door.material.color.set(0xffffff);door.material.needsUpdate=true;
    }
    const h=eye.position.y-origin.y,n=v+.01,k=n/v;
    camera.position.set(u,floor(0)+h,v);
    camera.projectionMatrix.makePerspective((-width/2-u)*k,(width/2-u)*k,(height-h)*k,-h*k,n,v+48);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    const previous=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate;
    const background=renderer.getClearColor(new T.Color());
    try{
      renderer.setRenderTarget(target);
      renderer.setClearColor(0x17141b);
      renderer.render(room.scene,camera);
      stamp=now;
    }finally{
      renderer.setRenderTarget(previous);
      renderer.setClearColor(background);
      renderer.shadowMap.needsUpdate=shadow;
    }
  }
  function draw(renderer,eye,yaw,pitch,now){
    camera.projectionMatrix.copy(eye.projectionMatrix);
    camera.projectionMatrixInverse.copy(eye.projectionMatrixInverse);
    camera.position.copy(q);
    // Acompañar la pendiente sin quitar al jugador el control de la vista.
    const slope=T.MathUtils.smoothstep(-q.z,0,3)*(1-T.MathUtils.smoothstep(-q.z,9,15));
    const tilt=.28*slope*Math.cos(yaw-gate.turn);
    camera.rotation.set(pitch-tilt,gate.turn-yaw,0,'YXZ');
    if(eye.aspect<1){
      camera.fov=T.MathUtils.lerp(94,eye.fov,T.MathUtils.smoothstep(eye.aspect,.52,1));
      camera.aspect=eye.aspect;
      camera.updateProjectionMatrix();
    }
    room.lamp.position.set(0,floor(q.z)+2.82,clamp(q.z,-12,-2));
    room.lamp.intensity=31+Math.sin(now*.016)*3;
    const clear=renderer.autoClear;
    try{
      renderer.autoClear=false;
      renderer.clearDepth();
      renderer.render(room.scene,camera);
    }finally{renderer.autoClear=clear;}
  }
  function covered(yaw,pitch,eye){
    if(q.z> -3)return false;
    const halfAngle=Math.atan(Math.tan(T.MathUtils.degToRad(Math.max(eye.fov,94)/2))*Math.hypot(1,eye.aspect));
    return Math.cos(gate.turn-yaw)*Math.cos(pitch) > Math.sin(halfAngle);
  }
  return {entry,project,move,reset,draw,covered,get active(){return active;},
    get label(){return q.z> -13.6?'Restos arqueológicos · Rampa':'Cámara del mamut · Excavación ficticia';}};
}
