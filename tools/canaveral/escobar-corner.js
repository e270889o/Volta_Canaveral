import spec from './escobar-corner.json' with {type:'json'};

// Parcela 2430405. Límites de cp.ndjson y planta aproximada de mad-piloto.
// La foto del cruce muestra seis filas habitadas sobre un zócalo de obra.
export function cornerBlock(){
  const c=Math.cos(.601),s=Math.sin(.601);
  const point=(u,v)=>[-92.79+c*u-s*v,-53.374+s*u+c*v];
  const ring=([l,n,r,f])=>[[l,n],[l,f],[r,f],[r,n]].map(([u,v])=>point(u,v));
  const size=([l,n,r,f])=>(r-l)*(f-n);
  const [l,n,r,f]=spec.outer,[x,z]=point((l+r)/2,(n+f)/2);
  return {id:spec.id,x,z,height:spec.height,floors:7,use:'residential',
    street:'Calle José Escobar y Saliente',area:size(spec.outer)-size(spec.court),
    outline:ring(spec.outer),court:ring(spec.court),
    surveyFaces:{'Escobar':'Teléfono · huecos de esquina y portones',
      'Frente al retranqueo':'Teléfono · alzado largo', 'Imperio Argentina':null,
      'Testero opuesto':null, 'Patio':null}};
}

export function escobarCorner(box){
  const [l,n,r,f]=spec.outer,[a,b,d,e]=spec.court;
  const wall=0xe6e1d7,cement=0x938e86,trim=0x544e49,steel=0x676668;
  const base=3.63,h=spec.height;
  // Los cuatro cuerpos dejan libre el rectángulo interior también en cubierta.
  for(const [x,z,u,v] of [[l,n,r,b],[l,e,r,f],[l,b,a,e],[d,b,r,e]]){
    const block=(y,height,color)=>box((x+u)/2,y,(z+v)/2,u-x,height,v-z,color);
    block((base-.38)/2,base+.38,cement);
    block((h+base)/2,h-base,wall);
    block(h+.025,.05,0xb7b2ac);
  }
  const escobar=(v,y,t,w,k,q,color,role)=>box(l-t,y,v,w,k,q,color,role,Math.PI/2);
  const court=(u,y,t,w,k,q,color,role)=>box(u,y,n-t,w,k,q,color,role,0);
  const imperio=(u,y,t,w,k,q,color,role)=>box(u,y,f+t,w,k,q,color,role,Math.PI);
  const back=(v,y,t,w,k,q,color,role)=>box(r+t,y,v,w,k,q,color,role,-Math.PI/2);
  // Las caras sin toma solo repiten una modulación provisional.
  for(const [face,start,end,count] of [[escobar,n,f,6],[court,l,r,13],[imperio,l,r,13],[back,n,f,6]]){
    const corner=face===escobar||face===court;
    const first=start+(corner?1.13:2.28),last=end-(face===escobar?1.15:2.3);
    const mid=(start+end)/2,width=end-start;
    face(mid,base-.035,.055,width,.12,.17,0xcac6be);
    face(mid,h,.045,width,.085,.13,steel);
    // IMG_4452 y 4456. El plano continuo queda detrás de los huecos.
    // El aparejo avanza 39 cm y deja las jambas visibles en escorzo.
    if(corner){
      const offset=face===escobar?0:.195;
      for(let i=0;i<=6;i++){
        const bottom=i===0?base:5.56+(i-1)*2.99+.88;
        const top=i===6?h:5.56+i*2.99-.88;
        face(mid-offset,(top+bottom)/2,.195,width+2*offset,top-bottom,.39,wall);
      }
      face(mid-offset,h+.02,.2,width+2*offset,.09,.46,steel);
    }
    let left=start;
    for(let j=0;j<count;j++){
      const turn=(corner&&j===0)||(face===escobar&&j===count-1);
      const axis=first+(last-first)*j/(count-1);
      const w=turn?2.16:face===escobar?2.88:2.41;
      if(corner){
        const edge=axis-w/2-.08;
        if(edge>left)face((left+edge)/2,(h+base)/2,.19,edge-left,h-base,.38,wall);
        left=axis+w/2+.08;
        if(j===count-1&&end>left)face((end+left)/2,(h+base)/2,.19,end-left,h-base,.38,wall);
      }
      for(let i=0;i<6;i++){
        const y=5.56+i*2.99;
        face(axis,y,.035,w+.16,1.76,.12,trim);
        // En los retornos de esquina se ve la persiana cerrada. La luz
        // residencial se decide únicamente en el vidrio que da a Escobar.
        const closed=turn&&face!==escobar;
        if(!closed)face(axis,y,.106,w,1.62,.038,0x69787b,'room');
        const drop=corner?(face===escobar&&i===0&&j===count-1?.12:1.62):
          [1.62,1.62,.2,1.62,1.62,.71,1.62,.1,1.62][(i*5+j*7)%9];
        face(axis,y+.81-drop/2,.149,w,drop,.039,0x847e76);
        if(!turn)face(axis,y,.175,.105,1.66,.08,0xbab5a9);
        face(axis,y-.86,.126,w+.17,.072,.26,steel);
        if(corner){
          face(axis,y-.86,.322,w+.17,.061,.23,steel);
          face(axis,y+.83,.199,w+.09,.08,.157,trim);
          if(!turn)face(axis,y-.78,.159,w,.06,.098,0xc0b9ad);
        }
      }
    }
  }
  for(const v of [n,f])for(let i=0;i<6;i++)
    box(l-.13,5.56+i*2.99,v+(v===n?-.13:.01),.31,1.76,v===n?.31:.14,0xbab5a9);
  // Andamio ceñido a los dos últimos ejes del alzado largo.
  for(const u of [r-9.2,r-6.2,r-3.2,r-.2]){
    court(u,10.96,1.52,.057,22.07,.057,steel);
    for(let i=0;i<7;i++)court(u,2.52+2.99*i,1,.071,.061,1.1,steel);
  }
  for(let i=0;i<7;i++){
    const y=2.52+2.99*i;
    court(r-4.7,y,1,9.19,.1,1.04,cement);
    for(const dy of [.46,.97])court(r-4.7,y+dy,1.52,9.18,.05,.058,steel);
  }

  // El cerramiento provisional se interrumpe antes del chaflán.
  for(let i=0;i<4;i++){
    const v=n+2+i*3;
    escobar(v,1.14,.67,.085,2.59,.094,steel);
    if(i===3)continue;
    for(let j=0;j<=8;j++)escobar(v+1.5,.18+j*.267,.67,3,.023,.032,steel);
    for(let j=1;j<12;j++)escobar(v+j*.25,1.24,.67,.024,2.15,.036,steel);
    escobar(v,.18,.67,.59,.28,.43,cement);
  }
  // Muros de hormigón, jambas, huecos de obra y portones aún sin acabado.
  for(const [v,w,y,k] of [[170.8,2,2.1,1.1],[175.4,1.3,1.94,1.34],
    [180.35,3.8,1.52,3.04],[184.38,3.16,2.06,1],[190.05,1.13,2.25,1.12],[192.96,2.61,1.48,2.96]]){
    escobar(v,y,.046,w,k,.106,0x292a2b);
    escobar(v,y+k/2,.12,w+.18,.13,.24,steel);
  }
  escobar(187.26,1.41,.11,2.48,3.01,.22,0x51575a);
  escobar(187.26,1.43,.24,.046,2.9,.05,trim);
  for(let i=0;i<3;i++)escobar(184.42,1.69+i*.34,.13,3.18,.052,.09,steel);
  for(let i=0;i<12;i++){
    const u=l+2.6+i*4.95;
    court(u,1.98,.05,3.36,1.37,.11,0x544f47);
    court(u,1.98,.13,.094,1.39,.12,steel);
  }
}
