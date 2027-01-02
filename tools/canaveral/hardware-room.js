import {aisleLighting} from './aisle-light.js';
import * as T from 'three';
import {drillDisplay} from './drill-display.js';
import {props} from './shop-props.js';
import {handTool,toolCase,toolPack} from './hand-tools.js';
import {salesArea,counterLength,stations} from './hardware-layout.js';
import {alloy,pegboard,surfaces,withFinishes} from './room-surfaces.js';
import {print} from './shop-print.js';

export function signs(group,items,style){
  // El cálculo de luz sin navegador no incluye los rótulos planos.
  if(typeof document==='undefined')return;
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=items.length*144;
  const ctx=canvas.getContext('2d');
  const geometry=new T.BufferGeometry(),positions=[],uv=[],indices=[];
  items.forEach(([text,x,y,z,w,angle],i)=>{
    const band=style?.line??'#c9d535';
    ctx.fillStyle=style?.background??'#252a2d';ctx.fillRect(0,i*144,1024,144);
    ctx.fillStyle=band;
    if(style){
      for(const u of [26,878])ctx.fillRect(u,i*144+70,120,4);
      ctx.strokeStyle=band;ctx.lineWidth=2;ctx.strokeRect(7,i*144+6,1010,131);
    }else ctx.fillRect(0,i*144+132,1024,12);
    ctx.font=style?.font??'bold 80px system-ui';ctx.textAlign='center';ctx.fillStyle=style?.ink??'#fffbec';
    if(style)ctx.fillText(text,512,i*144+99,706);
    else ctx.fillText(text,512,i*144+96,960);
    const dx=Math.cos(angle)*w/2,dz=-Math.sin(angle)*w/2;
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
      positions.push(x+dx*a,y+b*.16,z+dz*a);
      uv.push((a+1)/2,1-(i+(1-b)/2)/items.length);
    }
    for(const k of [0,1,2,0,2,3])indices.push(i*4+k);
  });
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  const map=new T.CanvasTexture(canvas);
  map.colorSpace=T.SRGBColorSpace;
  map.anisotropy=4;
  group.add(new T.Mesh(geometry,new T.MeshBasicMaterial({map})));
}

// Modelo provisional en metros del escaparate R05. +Z apunta a la acera.
export function hardwareRoom(group,shop){
  const boxes=[], rounds=[], solids=[], occluders=[];
  const {x,w,door}=shop, axis=x+door, far=salesArea/w;
  const add=(...args)=>boxes.push(args);
  const solid=(a,b,c,d)=>solids.push([a,b,c,d]);
  const metal=0xcad0cc;
  add(x+w/2,-.07,-far/2,w,.14,far,0x939698);
  add(x+w/2,3.21,-far/2,w,.12,far,0xddd8cc);
  for(const u of [x,x+w]){
    add(u,1.58,-far/2,.12,3.16,far,0xe6e7dc);
    add(u,.09,-far/2,.165,.18,far,0xb8ce24);
    solid(u-.06,u+.06,-far,0);
  }
  for(const u of [x+1,x+3,x+5])
    for(let i=0;i<11;i++){
      const v=-.84-i*1.54;
      add(u,3.125,v,.19,.05,1.52,metal);
      add(u,3.09,v,.13,.025,1.43,0xfffff5);
    }
  add(x+w/2,1.58,-far,w,3.16,.1,0x928e84);
  solid(x,x+w,-far-.05,-far+.05);
  const paints=[0x963b2b,0xcd963b,0x28505b,0xd7d3c3,0x393e41];
  const finish=new T.MeshLambertMaterial();
  const kit=props(group,finish);
  // La cara de la calle es el escaparate. Por dentro, colgar los niveles,
  // arcos de sierra y reglas entre los montantes, fuera del eje de paso.
  function insideFace(a,b,z,height){
    const mid=(a+b)/2,width=b-a,base=z-.316;
    const dark=0x343b3e,rail=0x828d92,lime=0xc0d425;
    add(mid,height*.5,base,width-.05,height-.06,.019,pegboard(dark));
    add(mid,.112,base-.023,width,.139,.032,lime);
    add(mid,height-.019,z-.141,width,.04,.353,rail);
    for(const side of [-1,1]){
      const u=mid+side*(width/2-.022);
      add(u,height/2,base-.027,.039,height,.058,rail);
      add(u+side*.032,height*.49,z-.142,.019,height*.964,.269,dark);
      for(const h of [.12,height*.5,height-.068])
        add(u+side*.045,h,z-.14,.008,.036,.298,h===.12?lime:rail);
    }
    for(let i=0;i<6;i++)add(mid,.25+i*(height-.34)/5,base-.013,width-.08,.012,.018,rail);
    const n=Math.floor((width-.16)/.23);
    for(let j=0;j<n;j++){
      const u=mid+(j+.5-n/2)*(width-.14)/n;
      const top=height-.137,accent=j%2?0xe57727:0xe9b52a;
      add(u,top,base-.04,.013,.014,.078,metal);
      add(u,top+.035,base-.064,.124,.052,.01,print('ticket',j));
      if(j%3===0){
        const h=height-.462;
        add(u,top-h/2,base-.04,.083,h,.032,accent);
        for(const y of [top-.086,top-h/2,top-h+.086]){
          add(u,y,base-.059,.076,.057,.012,dark);
          add(u,y,base-.066,.054,.018,.009,lime);
        }
      }else if(j%3===1){
        for(const s of [-1,1]){
          add(u+s*.061,top-.213,base-.038,.02,.435,.024,s<0?metal:accent);
          add(u,top-.211+s*.21,base-.038,.139,.024,.024,accent);
        }
        kit.put('soft',u+.048,top-.493,base-.042,.074,.202,.048,0x13817f,.113);
      }else{
        for(const s of [-1,1]){
          const x=u+s*.033;
          add(x,top-.37,base-.04,.045,.737,.017,metal);
          for(let k=0;k<12;k++)add(x-.011,top-.067-k*.056,base-.05,.022,.005,.004,dark);
        }
      }
    }
  }
  function shelf(a,b,z,height,rows,n,display){
    solid(a,b,z-.3,z+.03);
    if(height<1.6)insideFace(a,b,z,height);
    if(display)return display(group,finish,add,a,b,z);
    const step=(b-a)/n, dy=(height-.14)/rows;
    add((a+b)/2,height/2,z-.285,b-a,height,.04,metal);
    add((a+b)/2,.085,z-.14,b-a,.15,.29,0xc0d425);
    for(const edge of [a,b])add(edge,height/2,z-.15,.032,height,.29,metal);
    for(let i=0;i<rows;i++){
      const y=.14+dy*i;
      add((a+b)/2,y,z-.13,b-a,.032,.31,metal);
      for(let j=0;j<n;j++){
        const u=a+step*(j+.5), type=(j*j+7*i+3*j+i*j)%paints.length;
        const h=dy*(.54+.082*type);
        if(height<1.6){
          const d=Math.min(step*.82,.154),base=y+.016;
          occluders.push([u,base+h/2,z-.12,d,h,d]);
          if((i+j)%3===1){
            kit.put('flask',u,base,z-.12,d*.83,h,d*.83,paints[type]);
            kit.put('rod',u,base+h*.3,z-.12,d*.84,h*.32,d*.84,print('paint',type,true));
            kit.put('rod',u,base+h*.944,z-.12,d*.355,.026,d*.355,0x333b40);
          }else{
            kit.put('rod',u,base+h*.5,z-.12,d,h,d,paints[type]);
            kit.put('rod',u,base+h-.012,z-.12,d+.004,.028,d+.004,metal);
            kit.put('rod',u,base+h*.48,z-.12,d+.003,h*.62,d+.003,print('paint',type,true));
          }
        }else{
          add(u,y+h/2+.02,z-.12,step*.91,h,.206,paints[type]);
          add(u,y+h*.68,z-.013,step*.62,.041,.012,0xe6e1d7);
        }
        add(u,y-.004,z+.032,.086,.038,.015,print('ticket',j));
      }
    }
  }
  shelf(x+.12,x+w-1.42,-far+.39,2.35,6,19);
  for(const [a,b] of [[x+.12,axis-.94],[axis+.94,x+w-.12]]){
    shelf(a,b,-.39,1.24,4,Math.round((b-a)/.33),a>axis?drillDisplay:null);
    shelf(a,b,-1.48,1.52,4,Math.round((b-a)/.23));
  }
  // Paneles laterales de entrada. Las herramientas no invaden el pasillo.
  // El surtido y la colocación se podrán sustituir al disponer de fotos propias.
  for(const s of [-1,1]){
    const wall=s===1?x:x+w;
    const peg=(u,...args)=>add(wall+s*u,...args);
    peg(.088,1.56,-2.315,.05,1.53,1.02,pegboard(0x44494a));
    solid(wall-.17,wall+.17,-2.825,-1.805);
    for(let i=0;i<3;i++){
      const y=2.21-.49*i;
      peg(.127,y,-2.315,.036,.048,1.01,metal);
      for(let j=0;j<5;j++){
        const v=-1.92-.196*j;
        peg(.148,y-.035,v,.023,.064,.125,0x222424);
        peg(.16,y-.044,v,.01,.043,.095,print('ticket',i+j));
        handTool(kit.local(wall+s*.158,y,v,s*Math.PI/2),i,j);
      }
    }
  }
  kit.flush(axis,-1.7,6.8);
  const labels=[];
  // Surtido orientativo, sin asignar marcas o referencias al comercio.
  function product(section,u,y,v,side,step,depth,j,k){
    const front=u+side*.162,h=step*(.64+.06*(k%3)),d=depth*.77;
    const tint=paints[(j+section+Math.floor(k/3))%5];
    const cream=0xf5ecd1, black=0x26282a, steel=0xadb5bc;
    const cylinder=(a,b,c,diameter,height,color,turn=false)=>
      rounds.push([a,b,c,diameter,height,diameter,color,turn]);
    add(front+side*.055,y-.018,v,.008,.043,.097,print('ticket',section+j));
    if(section===0){
      const p=kit.local(u,y,v,side*Math.PI/2+.046*Math.sin(j+11*k));
      if(j>1 && (k+j)%5!==0){
        toolPack(p,h,d*.88,j+k);
        occluders.push([u+side*.096,y+h*.5,v,.098,h,d*.88]);
      }else{
        toolCase(p,h,d,[0xd16726,0xd19a2c,0x26867e][(j+Math.floor(k/3))%3]);
        occluders.push([u,y+h*.38,v,.31,h*.76,d]);
      }
    }else if(section===1){
      // Bobina con eje perpendicular a la estantería.
      cylinder(u,y+d*.5,v,d*.83,.237,k%2?0x9f4d24:0x343638,true);
      for(const sign of [-1,1])cylinder(u+sign*.123,y+d*.5,v,d,.012,tint,true);
      cylinder(u,y+d*.5,v,d*.36,.27,cream,true);
      cylinder(u,y+d*.5,v,d*.22,.276,black,true);
      if(j>=2){
        const p=kit.local(u+side*.131,y+d*.5,v,side*Math.PI/2);
        for(let i=0;i<6;i++){
          const a=i*Math.PI/3+k*.68;
          p('box',d*.31*Math.sin(a),d*.31*Math.cos(a),0,.009,d*.265,.008,tint,-a);
        }
        p('box',d*.275,0,.006,d*.195,.037,.005,cream);
      }
    }else if(section===2||section===5){
      const diameter=Math.min(.29,d);
      cylinder(u,y+h/2,v,diameter,h,section===2?cream:steel);
      cylinder(u,y+h*.45,v,diameter+.003,h*.61,section===2?print('paint',j+Math.floor(k/3),true):tint);
      cylinder(u,y+h,v,diameter+.009,.018,section===2?alloy(steel):black);
      if(section===2){
        const p=kit.local(u,y,v,side*Math.PI/2);
        const rim=alloy(0xa6a7a4);
        cylinder(u,y+.012,v,diameter+.006,.019,rim);
        cylinder(u,y+h+.009,v,diameter-.019,.004,tint);
        // Arco de alambre colgado de los remaches del cubo.
        const r=diameter*.5+.011;
        for(const s of [-1,1])p('rod',s*r,h*.84,0,.026,.027,.026,rim,Math.PI/2);
        p('handle',0,h*.84,0,2*r,2*r,2*r,rim,0,1.871);
      }
      if(section===5)cylinder(u,y+h+.021,v,.06,.025,black);
    }else if(section===3){
      cylinder(u,y+.098,v,.173,.265,steel,true);
      cylinder(front-side*.03,y+.098,v,.196,.043,0x939fa5,true);
      cylinder(front,y+.098,v,.144,.012,black,true);
      cylinder(u,y+.172,v,.115,.196,steel);
      cylinder(u,y+.27,v,.14,.037,0x939fa5);
    }else{
      cylinder(u,y+h*.38,v,d*.77,h*.76,k%2?0x69763f:0x42664d);
      cylinder(u,y+h*.4,v,d*.79,h*.34,cream);
      cylinder(u,y+h*.84,v,d*.27,h*.16,steel);
      cylinder(u,y+h*.93,v,d*.32,.035,k%2?0xcc5229:0xefc44c);
    }
  }
  // Laterales y góndolas bajas. Mantener el eje de entrada hasta el mostrador.
  function rack(u,z,length,height,side,section){
    solid(u-.2,u+.2,z-length/2,z+length/2);
    add(u-side*.18,height/2,z,.04,height,length,metal);
    add(u,.077,z,.422,.14,length,0xb9cc25);
    const rows=height>1.6?5:3;
    for(const end of [-1,1])add(u,height/2,z+end*length/2,.41,height,.04,metal);
    for(let j=0;j<rows;j++){
      const step=(height-.11)/rows,y=.11+j*step;
      add(u,y,z,.42,.032,length,metal);
      add(u+side*.21,y,z,.02,.036,length,0xcacbc3);
      for(let k=0;k<10;k++){
        const depth=length/10, v=z+(k-4.5)*depth;
        product(section,u,y+.02,v,side,step,depth,j,k);
      }
    }
  }
  for(const [i,names] of stations.entries()){
    const z=-4.62-i*3.48;
    for(const side of [1,-1]){
      const j=Number(side<0),u=x+.32+j*(w-.64);
      rack(u,z,3.4,2.21,side,2*i+j);
      labels.push([names[j],u+side*.22,2.42,z,2.54,side*Math.PI/2]);
    }
    if(i!==1){
      const mid=axis+1.44;
      for(const side of [1,-1])rack(mid+side*.2,z,2.66,1.37,side,2*i+Number(side>0));
      labels.push([names[0],mid,1.16,z+1.361,.78,0]);
    }
  }
  // Mostrador de 3 m. La posición al fondo y el acceso de almacén son supuestos.
  const till=axis, stop=-far+3.1;
  solid(till-counterLength/2,till+counterLength/2,stop-.38,stop+.38);
  add(till,.52,stop,counterLength,1.04,.71,0x343a3d);
  add(till,1.06,stop,counterLength,.065,.76,0xb5aa92);
  add(till,.8,stop+.361,counterLength,.045,.018,0xcad536);
  add(till-.75,1.25,stop,.06,.36,.08,metal);
  add(till-.75,1.42,stop,.49,.32,.073,0x22252a);
  add(till-.75,1.42,stop+.038,.447,.274,.006,print('panel',1));
  add(till+.71,1.126,stop,.39,.066,.32,0x5d6164);
  // Teclado, escáner y soporte de pedidos sin información personal.
  add(till-.7,1.105,stop+.22,.47,.035,.15,0x27282b);
  add(till+.28,1.18,stop-.1,.1,.18,.1,0x303437);
  add(till+.28,1.29,stop-.1,.14,.08,.19,0x292c30);
  for(let i=0;i<4;i++)add(till+1.08,1.13+i*.107,stop,.41,.105,.32,0xc99559);
  labels.push(['Atención al cliente',till,2.57,stop,2.95,0]);
  for(const u of [till-1.28,till+1.28])add(u,2.95,stop,.02,.39,.02,metal);
  const stock=x+w-.74;
  add(stock,1.1,-far+.09,1.12,2.2,.085,0x43484a);
  add(stock+.37,1.04,-far+.18,.18,.04,.055,0xc2c3b4);
  labels.push(['Almacén',stock,1.64,-far+.14,.86,0]);
  signs(group,labels);
  // El paso útil descuenta los dos montantes y el radio del peatón.
  solid(-20,axis-.77,-.05,.1);
  solid(axis+.77,25,-.05,.1);
  const updateLight=aisleLighting(finish,x,w,far,boxes.concat(occluders),rounds);
  surfaces(finish,shop);
  kit.flush(axis,-4.62,8.5);
  function batchOf(items,shape){
    const batch=new T.InstancedMesh(withFinishes(shape,items,i=>i[6].finish),finish,items.length);
    const m=new T.Matrix4(),rotation=new T.Matrix4().makeRotationZ(Math.PI/2);
    const tint=new T.Color();
    items.forEach(([u,y,z,a,b,c,color,turn],i)=>{
      m.makeScale(a,b,c);
      if(turn)m.premultiply(rotation);
      batch.setMatrixAt(i,m.setPosition(u,y,z));
      batch.setColorAt(i,tint.setHex(color.color??color));
    });
    return batch;
  }
  group.add(batchOf(boxes,new T.BoxGeometry()));
  // Mantener el contorno completo de las bobinas, botes y tubos del
  // pasillo próximo. Los tres tramos comparten las matrices entre niveles.
  const full=new T.CylinderGeometry(.5,.5,1,12),small=new T.CylinderGeometry(.5,.5,1,6);
  for(let i=0;i<stations.length;i++){
    const z=-4.62-i*3.48;
    const items=rounds.filter(item=>Math.abs(item[2]-z)<1.74);
    const close=batchOf(items,full);
    const distant=new T.InstancedMesh(withFinishes(small,items,i=>i[6].finish),finish,0);
    distant.instanceMatrix=close.instanceMatrix;
    distant.instanceColor=close.instanceColor;
    distant.count=close.count;
    const lod=new T.LOD();
    lod.position.set(axis,1.3,z);
    for(const level of [close,distant])level.position.copy(lod.position).negate();
    lod.addLevel(close,0);
    lod.addLevel(distant,5.25,.1);
    group.add(lod);
  }
  return slidingDoor(group,shop,solids,updateLight);
}

export function slidingDoor(group,{x,w,door},solids,light=()=>{}){
  const axis=x+door;
  const glass=new T.MeshPhongMaterial({color:0x9cadb1,transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide});
  const aluminium=new T.MeshLambertMaterial({color:0x737779});
  function box(parent,material,u,y,z,a,b,c){
    const mesh=new T.Mesh(new T.BoxGeometry(a,b,c),material);
    mesh.position.set(u,y,z);
    parent.add(mesh);
  }
  for(const [a,b] of [[x+.18,axis-.83],[axis+.83,x+w-.18]])
    box(group,glass,(a+b)/2,1.73,.076,b-a,2.55,.015);
  const leaves=[-1,1].map(s=>{
    const leaf=new T.Group();
    group.add(leaf);
    box(leaf,glass,s*.39,1.39,.126,.78,2.64,.018);
    box(leaf,aluminium,s*.021,1.39,.135,.042,2.65,.048);
    box(leaf,aluminium,s*.08,1.15,.185,.025,.5,.035);
    return leaf;
  });
  let aperture=0;
  function update(p,dt){
    const near=Math.abs(p.x-axis)<1.13 && Math.abs(p.z)<1.84;
    aperture=T.MathUtils.clamp(aperture+(near?1:-1)*dt*1.95,0,.81);
    leaves.forEach((leaf,i)=>{leaf.position.x=axis+(2*i-1)*aperture;});
    return aperture;
  }
  update({x:axis,z:3},0);
  const radius=.32;
  function blocked(u,v){
    if(v>6 || (v<0 && (u<x || u>x+w)) || u<x-1 || u>x+w+1)return true;
    if(Math.abs(v-.135)<radius && Math.abs(u-axis)+radius>aperture-.045)return true;
    return solids.some(([a,b,c,d])=>u>a-radius && u<b+radius && v>c-radius && v<d+radius);
  }
  return {update,blocked,light};
}
