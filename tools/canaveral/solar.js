// NOAA solar coordinates, solar centre with topocentric parallax and standard refraction.
// https://gml.noaa.gov/grad/solcalc/calcdetails.html
const rad=Math.PI/180, sin=x=>Math.sin(rad*x), cos=x=>Math.cos(rad*x);
// EPSG:25830 origin from geo.py. Reproduce with check-solar.py.
export const site={origin:[452410,4472960],lat:40.40589355,lon:-3.56085650,
  convergence:-.363553003,pressure:939,temperature:15};
export const trueNorth=[sin(-site.convergence),0,-cos(-site.convergence)];

// NOAA refraction in degrees, scaled to typical pressure at 642 m.
// Extend the near-horizon polynomial to -1°, then fade into geometric twilight.
function refraction(h){
  if(h>85 || h< -3)return 0;
  const fade=Math.min(1,(h+3)/2);
  h=Math.max(-1,h);
  const t=Math.tan(h*rad);
  const arcsec=h>5 ? 58.1/t-.07/t**3+.000086/t**5 :
    1735+h*(-518.2+h*(103.4+h*(-12.79+.711*h)));
  return fade*arcsec/3600*(site.pressure/1010)*(283/(273+site.temperature));
}

export function solar(ms){
  const {lat,lon}=site;
  const t=(ms/86400000-10957.5)/36525;
  const L=(280.46646+t*(36000.76983+.0003032*t))%360;
  const M=357.52911+t*(35999.05029-.0001537*t);
  const e=.016708634-t*(.000042037+.0000001267*t);
  const omega=125.04-1934.136*t;
  const lambda=L+(1.914602-t*(.004817+.000014*t))*sin(M)
    +(.019993-.000101*t)*sin(2*M)+.000289*sin(3*M)-.00569-.00478*sin(omega);
  const eps=23+(26+(21.448-t*(46.815+t*(.00059-.001813*t)))/60)/60+.00256*cos(omega);
  const y=Math.tan(eps*rad/2)**2;
  const equation=(y*sin(2*L)-2*e*sin(M)+4*e*y*sin(M)*cos(2*L)
    -.5*y*y*sin(4*L)-1.25*e*e*sin(2*M))/rad;
  const H=(ms%86400000)/240000-180+lon+equation;
  const sd=sin(eps)*sin(lambda),cd=Math.sqrt(1-sd*sd);
  const north=cos(lat)*sd-sin(lat)*cd*cos(H),east=-cd*sin(H);
  const up=sin(lat)*sd+cos(lat)*cd*cos(H);
  const azimuth=(Math.atan2(east,north)/rad+360)%360;
  // UTM 30N. Map axes are easting and negative northing.
  const grid=azimuth-site.convergence;
  const geometric=Math.atan2(up,Math.hypot(north,east))/rad;
  const topocentric=geometric-8.794/3600*cos(geometric);
  const elevation=topocentric+refraction(topocentric);
  return {azimuth,elevation,geometric:topocentric,
    vector:[cos(elevation)*sin(grid),sin(elevation),-cos(elevation)*cos(grid)]};
}

const madrid=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hourCycle:'h23',
  year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'});
export function localMinute(ms){
  const p=Object.fromEntries(madrid.formatToParts(ms).map(({type,value})=>[type,value]));
  return p.year+'-'+p.month+'-'+p.day+'T'+p.hour+':'+p.minute;
}
export function instants(local){
  const utc=Date.parse(local+'Z');
  return [2,1].map(h=>utc-h*3600000).filter(ms=>Number.isFinite(ms)&&localMinute(ms)===local);
}

export function clock(update,initial){
  const el=id=>document.getElementById(id);
  const date=el('date'),time=el('time'),range=el('minutes'),late=el('late');
  let live=initial===undefined;
  if(!live)[date.value,time.value]=localMinute(initial).split('T');
  function refresh(){
    let ms=Date.now();
    if(live)[date.value,time.value]=localMinute(ms).split('T');
    const choices=instants(date.value+'T'+time.value);
    late.parentElement.hidden=choices.length!==2;
    if(choices.length!==2)late.checked=false;
    if(!choices.length || !date.validity.valid || !time.validity.valid){
      el('angles').textContent='Fecha u hora no válida en Madrid. Se mantiene la anterior.';
      return;
    }
    const [h,m]=time.value.split(':').map(Number);
    range.value=h*60+m;
    if(live)late.checked=ms>=choices[1];
    else ms=choices[Number(late.checked)];
    const state=solar(ms);
    el('stamp').textContent=(state.elevation>0?'☀ ':'☾ ')+time.value+(live?' · Ahora':' · '+date.value.slice(8)+'/'+date.value.slice(5,7));
    el('angles').textContent=(state.elevation<=0?'Sin sol directo · ':'')+'Altura '+state.elevation.toFixed(1)+'° · Azimut '+state.azimuth.toFixed(1)+'°';
    const shadow=(state.azimuth+180)%360;
    if(state.elevation>0)el('angles').textContent+=' · Sombra hacia '+shadow.toFixed(1)+'°';
    update(state,{ms,live});
  }
  for(const input of [time,date,late,range])input.oninput=()=>{
    live=false;
    if(input===range)time.value=new Date(+range.value*60000).toISOString().slice(11,16);
    refresh();
  };
  el('now').onclick=()=>{live=true;refresh();};
  refresh();
  function tick(){
    setTimeout(()=>{
      if(live&&!document.hidden)refresh();
      tick();
    },60000-Date.now()%60000);
  }
  tick();
  document.addEventListener('visibilitychange',()=>{if(live&&!document.hidden)refresh();});
}
