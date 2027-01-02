import * as T from 'three';
import {plant} from './shop-props.js';
import {alloy,bottleGlass,enamel,fabric,timber} from './room-surfaces.js';
import {print} from './shop-print.js';

const iron=alloy(0x232627), copper=alloy(0xbf8645), porcelain=enamel(0xf5ebd7), steel=alloy(0xc6cccb);
const walnut=timber(0x68412a),oak=timber(0xd6a16c);
const bottles=[0x304831,0x793f2c,0x3c5649,0x442622,0x756833,0x233d36].map(bottleGlass);

// Las dos filas de colgantes están a 2 y 4,55 m del escaparate. Se evalúa
// la más próxima, sin mapas de sombra ni luces nuevas por mesa.
export function diningFinish(x,w,counter,bakery){
  const finish=new T.MeshLambertMaterial();
  const bounds=new T.Vector4(x+.6,x+w-.6,x+w/2,bakery?-counter/2:counter/2);
  finish.onBeforeCompile=shader=>{
    shader.uniforms.diningRoom={value:bounds};
    shader.fragmentShader='uniform vec4 diningRoom;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
      vec3 eye=transpose(mat3(viewMatrix))*vViewPosition;
      vec3 p=cameraPosition-eye;
      vec3 n=inverseTransformDirection(normal,viewMatrix);
      bool bakery=diningRoom.w<0.;
      float x=sign(p.x)*(1.78+2.15*floor((abs(p.x)-.705)/2.15));
      float z=p.z < -3.275 ? -4.55 : -2.;
      vec3 delta=vec3(x,2.08,z)-p;
      float r2=dot(delta.xz,delta.xz);
      float lamp=0.;
      if(abs(x)>1. && x>diningRoom.x && x<diningRoom.y && (!bakery || x<0.)){
        lamp=exp2(-r2*1.76)*max(0.,dot(n,normalize(delta)))*(1.-smoothstep(.72,1.15,r2));
      }
      float bar=abs(p.x-diningRoom.z);
      float litBar=(1.-smoothstep(abs(diningRoom.w),abs(diningRoom.w)+1.,bar))*exp2(-.52*(p.z+7.86)*(p.z+7.86));
      float corner=min(p.x-diningRoom.x+.6,min(diningRoom.y+.6-p.x,9.+p.z));
      float edge=.63+.37*smoothstep(0.,.46,abs(n.y)>.9?corner:min(p.y,3.16-p.y));
      float ambient=bakery? .71:.35;
      float shelfGlow=0.;
      if(!bakery && p.z< -8.42 && bar<1.92){
        float rise=min(abs(p.y-1.89),abs(p.y-2.32));
        shelfGlow=exp2(-rise*rise*52.)*smoothstep(8.42,8.7,-p.z);
      }
      if(abs(diningRoom.w)>3. && bar<3.51 && p.z< -7.09 && p.z> -7.21 && p.y<1.06){
        shelfGlow+=1.2*exp2(-abs(p.y-1.02)*6.);
      }
      vec3 light=vec3(ambient+exp2(min(0.,p.z)*1.66)*.35)+vec3(1.,.83,.66)*(1.13*lamp+litBar*.63)+vec3(1.,.64,.33)*shelfGlow;
      outgoingLight*=edge*light;
      if(bakery && p.y<1.84 && p.x>diningRoom.y-.16 && p.z<-.83 && p.z> -6.94){
        outgoingLight*=.52+.48*smoothstep(.04,.62,diningRoom.y+.6-p.x);
      }
      if(p.y<.01)outgoingLight*=1.-.36*litBar;
      vec3 halfDir=normalize(normalize(eye)+normalize(vec3(diningRoom.z,2.96,-5.)-p));
      outgoingLight+=vec3(.08,.069,.056)*pow(max(0.,dot(n,halfDir)),36.)*smoothstep(.1,.45,p.y);
      if(diffuseColor.r>.93 && diffuseColor.g>.71 &&
        (p.y>3.055 || abs(p.y-2.082)<.01 || (p.z< -7. && n.y<.1)))outgoingLight=diffuseColor.rgb;
      #include <opaque_fragment>
    `);
  };
  return finish;
}

function bottle(p,x,y,z,i){
  const h=.266+.017*(i%5),d=.076+.006*(i%3);
  p('flask',x,y,z,d,h,d,bottles[i%6]);
  p('rod',x,y+h*.94,z,d*.44,h*.14,d*.44,i%2?copper:iron);
  p('rod',x,y+h*.34,z,d+.003,h*.324,d+.003,print('wine',i,true));
  p('rod',x,y+h*.81,z,d*.392,.007,d*.392,copper);
  p('shadow',x,y+.002,z,.154,1,.154);
}

function glass(p,x,y,z,stem=false){
  const h=stem?.192:.109;
  p(stem?'goblet':'tumbler',x,y,z,stem?.086:.079,h,stem?.086:.079);
  p('ring',x,y+h,z,stem?.071:.084,stem?.071:.084,.018,0xe5eddf,0,Math.PI/2);
  p('shadow',x,y+.001,z,.142,1,.142);
}

// Láminas de muestra en relieve sobre el zócalo de madera. Los marcos,
// paspartús y piezas del motivo comparten los lotes de la barra.
export function wallPanels(kit,edge,side,accent){
  const p=kit.local(edge-side*.086,0,-4.55,-side*Math.PI/2);
  p('box',0,.489,0,8.85,.967,.052,walnut);
  p('box',0,.992,0,8.85,.029,.074,copper);
  p('box',0,.054,.021,8.85,.108,.043,iron);
  for(let j=-1;j<=1;j++){
    const u=j*1.336;
    p('soft',u,1.949,.024,1.053,1.302,.067,walnut);
    p('box',u,1.949,.061,.987,1.244,.018,porcelain);
    p('box',u,1.949,.074,.823,1.076,.016,j===0?0xc0ad8e:0x31535a);
    p('rod',u-j*.172,2.127+j*.078,.087,.284,.008,.284,j===0?0xc75b39:0xffcc79,0,Math.PI/2);
    for(let i=0;i<4;i++){
      const a=i*.026;
      p('box',u,1.808-i*.093,.096+i*.006,.806,.076,.008,
        [0x587475,accent,0xb7744a,0x243b3b][i],(j-1)*a+.024);
    }
  }
}

// Mismos límites de paso que las mesas anteriores. Los pies y las sillas
// quedan dentro del obstáculo, con pequeñas diferencias estables de giro.
export function table(kit,x,z,name,i){
  const ramen=name==='Sapporo Ramen',bar=name==='Galerna'||name==='Seven';
  const seat=fabric(ramen?0x942d23:name==='Seven'?0x394751:bar?0x345149:0x935736);
  const wood=ramen?timber(0x975433):bar?oak:timber(0xc39168);
  const p=kit.local(x,0,z);
  p('shadow',0,.004,0,2.4,1,2.84);
  p('soft',0,.749,0,1.15,.077,.82,wood);
  p('rod',0,.365,0,.108,.69,.108,iron);
  p('rod',0,.02,0,.46,.038,.46,iron);
  p('rod',0,.08,0,.117,.037,.117,copper);
  p('shadow',0,.005,0,.94,1,.94);
  for(const s of [-1,1]){
    const yaw=s<0?Math.PI:0;
    const chair=kit.local(x+.026*Math.sin(i+3*s),0,z+s*.618,yaw+.115*Math.sin(7*i+s));
    chair('soft',0,.449,0,.497,.098,.45,seat);
    chair('soft',0,.392,0,.456,.039,.41,walnut);
    for(const a of [-1,1]){
      for(const b of [-1,1]){
        chair('rod',a*.184,.199,b*.168,.039,.402,.039,walnut,a*.145,-b*.127);
        chair('rod',a*.209,.024,b*.19,.039,.048,.039,bar?copper:iron);
        chair('shadow',a*.21,.005,b*.19,.151,1,.151);
      }
      chair('rod',a*.188,.617,.195,.037,.445,.037,walnut,0,.09);
    }
    if(ramen){
      for(let j=0;j<3;j++)chair('soft',0,.697+j*.075,.206,.49,.055,.052,walnut);
    }else{
      chair('soft',0,.792,.205,.501,.263,.077,seat,0,.095);
      chair('soft',0,.858,.241,.455,.027,.02,walnut);
    }
    const t=kit.local(x,.788,z,yaw);
    t('shadow',0,.001,.229,.39,1,.39);
    t('dish',0,.002,.229,.254,ramen?.094:.026,.254,ramen?iron:porcelain);
    if(ramen){
      t('rod',0,.068,.229,.212,.008,.212,0xca772d);
      t('ball',.047,.082,.212,.071,.032,.06,porcelain);
      t('ball',.047,.096,.212,.04,.019,.04,0xffb028);
      for(let j=0;j<2;j++)t('rod',.16+j*.016,.007,.224,.006,.243,.006,walnut,0,1.57,.09);
    }else{
      t('soft',0,.018,.23,.077,.015,.152,seat,0,0,.22*Math.sin(i+s));
      for(const a of [-1,1]){
        t('rod',a*.16,.006,.25,.011,.144,.011,steel,0,1.57);
        t('box',a*.16,.007,.159,.02,.006,.046,steel);
      }
    }
    glass(t,.244,.001,.143,!ramen&&i%3!==1);
    if(bar&&i%2===0)glass(t,.35,.001,.194);
  }
  if(i%3!==1)bottle(p,-.323,.789,.013,i);
  if(i%3)plant(p,-.178,.789,.008,.088);
  else for(const a of [-1,1]){
    p('taper',-.19,.826,a*.041,.042,.075,.042,a<0?porcelain:walnut);
    p('rod',-.19,.871,a*.041,.044,.017,.044,steel);
  }
  p('rod',0,2.67,0,.012,.96,.012,iron);
  p('rod',0,3.126,0,.108,.042,.108,iron);
  if(ramen){
    p('ball',0,2.314,0,.381,.531,.381,0xdd4a22);
    for(let j=-2;j<=2;j++){
      const d=.39*Math.sqrt(1-(j*.314)**2);
      p('rod',0,2.314+j*.082,0,d,.012,d,walnut);
    }
  }else{
    p('rod',0,2.35,0,.072,.15,.072,bar?copper:iron);
    p('shade',0,2.085,0,.415,.221,.415,bar?alloy(0xa36b35):seat);
  }
  p('rod',0,2.082,0,ramen?.152:.419,.016,ramen?.152:.419,0xffedb5);
}

export function backBar(kit,x,wide,bar,ramen){
  const p=kit.local(x,0,-9);
  const width=Math.min(wide-.35,bar?3.77:3.12);
  p('box',0,1.851,.087,width+.083,.995,.038,timber(0x865839));
  p('box',0,2.351,.215,width+.11,.059,.325,walnut);
  p('box',0,2.318,.311,width,.014,.078,0xffe6aa);
  for(let i=0;i<4;i++)p('rod',width*(i/3-.5),1.866,.137,.025,.942,.025,copper);
  for(let j=0;j<2;j++){
    const y=1.458+j*.43;
    p('soft',0,y,.226,width,.046,.314,walnut);
    p('box',0,y-.027,.343,width-.04,.009,.018,0xffe6aa);
    const n=Math.floor(width/.139);
    for(let k=0;k<n;k++){
      const u=(k+.5-n/2)*.139;
      if((k+j*3)%8===5)continue;
      if((ramen && (k+j)%5<3)||k%8===0){
        for(let l=0;l<=k%3;l++)p('dish',u,y+.024+.038*l,.246,.129,.054,.129,porcelain);
      }else bottle(p,u,y+.024,.21+.046*Math.cos(k*11+j),k*(j+2)+j);
    }
  }
  // Accesorios de servicio sobre la encimera. Se respeta la posición del TPV.
  for(let i=0;i<4;i++)glass(p,.55+.126*i,1.171,1.59,bar&&i<2);
  if(!bar){
    plant(p,-1.05,1.171,1.48,.21);
    return;
  }
  p('shadow',-2.42,1.172,1.357,1.41,1,.746);
  p('soft',-2.42,1.444,1.276,.817,.546,.423,iron);
  p('soft',-2.42,1.566,1.497,.723,.23,.059,steel);
  p('box',-2.42,1.567,1.53,.61,.151,.012,print('panel',2));
  p('box',-2.42,1.192,1.583,.773,.037,.245,steel);
  for(let j=0;j<21;j++)p('box',-2.755+.033*j,1.211,1.595,.012,.003,.176,iron);
  for(let j=0;j<3;j++){
    const u=-1.882+j*.152;
    for(let k=0;k<4-j;k++)p('dish',u,1.172+.032*k,1.514,.143,.051,.143,porcelain);
    p('shadow',u,1.173,1.514,.255,1,.255);
  }
  // Soportes, portafiltros y tazas con asas.
  for(const u of [-2.64,-2.22]){
    p('taper',u,1.791,1.28,.217,.151,.217,walnut);
    p('rod',u,1.869,1.28,.227,.018,.227,iron);
    p('rod',u,1.44,1.54,.122,.073,.122,steel);
    p('rod',u,1.394,1.54,.104,.028,.104,iron);
    p('rod',u,1.397,1.647,.035,.157,.035,iron,0,1.57);
    p('rod',u,1.35,1.54,.026,.067,.026,steel);
    p('dish',u,1.213,1.558,.108,.088,.108,porcelain);
    p('ring',u+.05,1.264,1.558,.054,.047,.093,porcelain);
  }
  for(const s of [-1,1]){
    const u=s*2.822;
    p('soft',u,1.981,.1,1.272,.816,.072,walnut);
    p('box',u,1.981,.139,1.19,.743,.014,s<0?print('panel',3):print('sign',1));
    p('rod',u,2.461,.191,.035,.323,.035,copper,0,1.22);
    p('shade',u,2.342,.337,.22,.164,.22,iron);
    p('rod',u,2.343,.337,.212,.013,.212,0xffecbd);
  }
  plant(p,-3.228,1.171,1.455,.29);
  plant(p,3.126,1.171,1.453,.319);
  p('soft',1.659,1.183,1.603,.598,.021,.241,iron);
  for(let i=0;i<11;i++)p('box',1.421+.047*i,1.196,1.606,.018,.006,.178,steel);
  p('rod',1.65,1.336,1.488,.052,.33,.052,copper);
  p('rod',1.65,1.50,1.488,.069,.365,.069,copper,Math.PI/2);
  for(let k=-1;k<=1;k++){
    p('rod',1.65+k*.119,1.564,1.519,.033,.179,.033,iron);
    p('rod',1.65+k*.119,1.448,1.554,.027,.092,.027,steel,0,-.52);
    bottle(p,2.39+k*.133,1.171,1.596+.073*k,k+3);
  }
  p('rod',0,.186,2.062,.037,6.91,.037,copper,Math.PI/2);
  for(const u of [-2.4,-1.25,1.25,2.4]){
    p('shadow',u,.005,2.42,.97,1,.97);
    p('taper',u,.042,2.42,.32,.069,.32,iron);
    p('rod',u,.35,2.42,.085,.625,.085,iron);
    p('rod',u,.638,2.42,.405,.036,.405,copper);
    p('rod',u,.707,2.42,.441,.104,.441,fabric(0x364844));
    p('ring',u,.252,2.42,.368,.368,.25,copper,0,Math.PI/2);
    p('rod',u,.186,1.961,.032,.221,.032,copper,0,Math.PI/2);
  }
}
