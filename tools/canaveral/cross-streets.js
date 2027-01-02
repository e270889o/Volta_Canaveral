// Delibes metres. Survey references in docs/project/CALLES.md.
// 2331206. ALTO.md, tomas 074 y 075, fotos propias 005, 009, 012, 020 y 028.
// La planta del mapa permanece en Catastro. El paseo comparte un único lote.
export function creamWing({side,box,elevation,opening,cream,coal,ink}){
  const alto=side<0,x=alto?-103.28:-59.39,z=124.93;
  const start=alto?8.55:5.8,step=3.046,roof=start+3.5*step;
  const front=elevation(x+7.3*side,z,-side*Math.PI/2);
  const local=(v,y,t,w,h,d,c,role)=>front(side*(v-z),y,t,w,h,d,c,role);
  // Tres tramos dejan el entrante central de 2,60 m hacia el patio.
  for(const s of [-1,1])box(x,roof/2,z+s*12.9,14.6,roof,18.5,cream);
  box(x+side*1.3,roof/2,z,12,roof,7.3,cream);
  const base=start-step/2;
  local(z,base/2,.045,44.3,base,.1,coal);
  for(const v of [105,112,119,126,133,140,145])
    local(v,base-1.6,.12,1.87,1.14,.095,ink);
  const shade=alto?106.1:143.76;
  local(shade,(base+roof)/2,.027,6.79,roof-base,.065,coal);
  const bays=[105.47,114.18,135.68,144.39];
  const axes=[108,110.61,116.77,119.35,121.91,124.95,127.68,130.4,137.4,140.03];
  for(let i=0;i<4;i++){
    const y=start+i*step;
    axes.forEach((v,j)=>opening(local,v,y,30+3*i+j,false,.09));
    bays.forEach((v,j)=>{
      const scale=(j===0||j===3) ? .92 : .74;
      const bay=(u,h,t,w,...rest)=>local(v+u*scale,h,t,w*scale,...rest);
      opening(bay,0,y,17+3*j+i,true,.09);
    });
  }
  // Sexta planta con los dos hombros a 1,61 m del frente.
  box(x,roof+1.53,z,14.6,3.06,18.52,coal);
  for(const s of [-1,1]){
    box(x-side*.8,roof+1.53,z+s*12.64,12.98,3.06,6.76,coal);
    box(x-side*.8,roof+1.53,z+s*16.835,6.3,3.06,1.63,coal);
    local(z+s*15.7,roof+.44,.03,12.86,.87,.09,coal);
    local(z+s*15.7,roof+.94,.03,12.86,.06,.12,ink);
    for(const d of [11.1,14.4])opening(local,z+s*d,roof+1.51,Math.round(d),false,-1.59);
  }
  for(const [j,v] of axes.slice(2,8).entries())opening(local,v,roof+1.51,j+12,false,.03);
  local(z,roof+3.09,0,18.54,.085,.24,ink);
  // Cada testero combina mampostería ciega con dos huecos, uno de ellos
  // retranqueado en las terrazas abiertas. No iluminar el pretil ni la reja.
  for(const s of [-1,1]){
    const end=elevation(x,z+s*22.15,s>0?Math.PI:0);
    end(-4.96,roof/2,.035,4.88,roof,.1,coal);
    end(0,roof-.31,.06,14.6,.62,.12,coal);
    end(0,base/2,.047,5.08,base,.12,coal);
    for(let i=0;i<4;i++){
      const y=start+i*step;
      end(0,y,-.015,5.08,step,.16,coal);
      for(const dir of [-1,1]){
        const u=dir*1.26;
        let open=dir<0&&i!==1;
        if(alto&&s<0)open=i===3 ? dir<0 : i===2&&dir>0;
        if(!alto&&s>0)open=i===1||i===2&&dir<0;
        if(open)end(u,y,.105,2.38,2.66,.08,0x35373b);
        opening(end,u,y,16+i+dir,false,open ? .17 : .32);
        end(u,y-.89,.63,2.48,1.01,.12,ink);
        end(u,y-.36,.63,2.51,.055,.16,coal);
      }
      end(0,y-1.45,.34,5.1,.16,.73,coal);
      end(0,y,.34,.15,step,.72,coal);
    }
    if(alto){
      for(const u of [-4,0,4])end(u,roof+.65,-1.3,.09,1.3,.09,ink);
      end(0,roof+1.31,-1.3,8.12,.1,.11,ink);
      if(s<0)end(0,roof+1.26,-2.81,8,.07,3,0xb4aea4);
    }
  }
}
