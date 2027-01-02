import {instants} from './solar.js';

// El XML municipal expresa la hora local de Madrid sin desplazamiento UTC.
// En la hora repetida de otoño no asumir que un dato antiguo es reciente.
export function readPoint(xml){
  const stamp=xml.match(/<fecha_hora>\s*(\d\d)\/(\d\d)\/(\d{4}) (\d\d:\d\d):(\d\d)\s*<\/fecha_hora>/);
  if(!stamp||+stamp[5]>59)return null;
  const times=instants(stamp[3]+'-'+stamp[2]+'-'+stamp[1]+'T'+stamp[4]);
  if(times.length!==1)return null;
  for(const [row] of xml.matchAll(/<pm>[\s\S]*?<\/pm>/g)){
    if(!/<idelem>\s*11391\s*<\/idelem>/.test(row))continue;
    const value=row.match(/<intensidad>\s*(\d+)\s*<\/intensidad>/);
    if(!value||!/<error>\s*N\s*<\/error>/.test(row)||!Number.isSafeInteger(+value[1]))return null;
    return {rate:+value[1],ms:times[0]+1000*Number(stamp[5]),stamp:stamp[4]};
  }
  return null;
}

export function demand(local,live,now,point,profile){
  if(live&&point&&now>=point.ms&&now-point.ms<=900000){
    return {rate:point.rate,source:'Sensor · '+point.stamp};
  }
  const day=new Date(local.slice(0,10)+'T12:00Z').getUTCDay();
  const series=profile.hours[day===0||day===6?1:0];
  const hour=Number(local.slice(11,13));
  if(series[hour]!=null)return {rate:series[hour],source:'Histórico · '+profile.month};
  let a=1,b=1;
  while(a<24&&series[(hour+24-a)%24]==null)a++;
  while(b<24&&series[(hour+b)%24]==null)b++;
  return {rate:(b*series[(hour+24-a)%24]+a*series[(hour+b)%24])/(a+b),source:'Estimación · '+profile.month};
}
