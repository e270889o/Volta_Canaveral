import * as T from 'three';

// Hipótesis de surtido. Metros desde el centro del mueble, +Z hacia la acera.
// La estructura y los maletines se incorporan al lote de cajas de la sala.
export function drillDisplay(group,finish,add,a,b,z){
  const center=(a+b)/2, width=b-a, pitch=(width-.08)/6;
  const steel=0xcad0cc, slate=0x343b40, rubber=0x202428, lime=0xb9cc25;
  const paper=0xffefbf, silver=0xabb3b6, rail=0x565e62;
  const shelf=(x,y,v,w,h,d,color)=>add(center+x,y,z+v,w,h,d,color);
  shelf(0,.62,-.28,width,1.24,.04,steel);
  shelf(0,.075,-.145,width-.06,.14,.29,lime);
  // Laterales bajos para ver las máquinas también al cruzar el umbral.
  for(const x of [-width/2+.015,0,width/2-.015])
    shelf(x,.423,-.13,.03,.846,.26,steel);
  for(const y of [.15,.435,.82]){
    shelf(0,y,-.132,width-.06,.03,.29,steel);
    shelf(0,y,-.002,width-.008,.044,.032,rail);
  }
  shelf(0,1.215,-.25,width,.036,.03,lime);
  const variants=[
    // Escala, largo de motor, color de carcasa y giro hacia el vidrio.
    [.87,.109,0xea7319,.06],[1,.133,0xe29d18,.36],[1.08,.14,0x08757b,.18]
  ];
  const models=[];
  for(let i=0;i<6;i++){
    const side=i<3?-1:1, x=(i-2.5)*pitch;
    const [scale,length,color,yaw]=variants[side<0?i:5-i];
    models.push({side,x,scale,length,color,yaw});
    // Maletín rígido con asa hueca y dos cierres. Estuche de puntas debajo.
    shelf(x,.575,-.127,.352,.25,.145,slate);
    shelf(x,.649,-.127,.358,.042,.15,color);
    for(const s of [-1,1]){
      shelf(x+s*.11,.652,-.045,.031,.054,.02,silver);
      shelf(x+s*.056,.724,-.09,.018,.05,.032,rubber);
    }
    shelf(x,.75,-.09,.13,.021,.032,rubber);
    shelf(x,.266,-.14,.32,.202,.175,color);
    shelf(x,.325,-.14,.324,.033,.18,rubber);
    shelf(x,.253,-.05,.121,.046,.008,paper);
    for(const y of [.435,.82]){
      shelf(x,y,.019,.105,.05,.013,paper);
      shelf(x,y,.027,.059,.011,.003,slate);
    }
  }

  // Un nivel para todo el lineal. La cámara de la proyección y la del paseo
  // usan el mismo origen. La histéresis evita alternancias en el umbral.
  const lod=new T.LOD();
  lod.position.set(center,.83,z-.13);
  function level(detail){
    const rack=new T.Group(), boxes=[],rounds=[];
    // Ranuras del panel, nervios del maletín y apoyos de goma solo de cerca.
    const trim=(x,y,v,w,h,d,color)=>{
      boxes.push([new T.Matrix4().makeScale(w,h,d).setPosition(x,y-.83,v+.13),color]);
    };
    if(detail)for(let i=0;i<4;i++)trim(0,.92+i*.077,-.257,width-.06,.007,.006,0xa1acae);
    for(const {side,x,scale,length,color,yaw} of models){
      // La punta mira hacia el eje del expositor. La batería apoya en la balda.
      const pose=new T.Matrix4().makeRotationY(side===1?Math.PI+yaw:-yaw);
      pose.scale(new T.Vector3(scale,scale,scale));
      pose.setPosition(x+side*.06,detail ? .015 : .005,0);
      function part(list,u,y,v,w,h,d,tint,angle=0){
        const m=new T.Matrix4().makeRotationZ(angle);
        m.scale(new T.Vector3(w,h,d));
        list.push([m.setPosition(u,y,v).premultiply(pose),tint]);
      }
      const box=(...args)=>part(boxes,...args);
      box(0,.023,0,.127,.046,.082,rubber);
      box(-.006,.116,0,.043,.15,.046,rubber,.145);
      if(!detail){
        box(.014,.196,0,length,.077,.075,color);
        box(.014+length/2+.037,.196,0,.076,.044,.047,rubber);
        continue;
      }
      trim(x,.84,-.13,.263,.01,.175,0x899190);
      trim(x,.546,-.051,.119,.052,.009,rubber);
      trim(x,.546,-.045,.08,.011,.005,color);
      for(const s of [-1,1])trim(x+s*.125,.54,-.05,.014,.134,.016,rail);
      // Zapata, pulsador de extracción, empuñadura inclinada y gatillo.
      box(0,.049,0,.116,.018,.079,color);
      box(.064,.033,0,.01,.018,.05,color);
      box(-.019,.118,0,.027,.133,.05,color,.145);
      box(.018,.148,0,.021,.034,.026,slate,.14);
      box(-.011,.237,0,.037,.014,.025,rubber);
      const nose=.014+length/2;
      function barrel(u,len,d,tint){
        part(rounds,u,.196,0,d,len,d,tint,Math.PI/2);
      }
      barrel(.014,length,.088,color);
      barrel(.014-length/2-.007,.014,.079,slate);
      barrel(nose+.013,.026,.076,slate);
      barrel(nose+.031,.01,.069,silver);
      barrel(nose+.053,.034,.054,rubber);
      barrel(nose+.077,.014,.038,rail);
      barrel(nose+.102,.036,.009,silver);
      const face=-side;
      for(let j=0;j<3;j++)
        box(.025-length/2+.011*j,.198,face*.043,.005,.023,.004,slate,-.16);
      box(.035,.197,face*.043,.046,.018,.004,rubber);
      box(.035,.197,face*.046,.03,.006,.003,paper);
    }
    for(const items of [boxes,rounds]){
      if(!items.length)continue;
      const shape=items===boxes?new T.BoxGeometry():new T.CylinderGeometry(.5,.5,1,8);
      const batch=new T.InstancedMesh(shape,finish,items.length);
      items.forEach(([matrix,tint],i)=>{
        batch.setMatrixAt(i,matrix);
        batch.setColorAt(i,new T.Color(tint));
      });
      rack.add(batch);
    }
    return rack;
  }
  lod.addLevel(level(true),0);
  lod.addLevel(level(false),7,.1);
  group.add(lod);
}
