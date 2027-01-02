// Horas de paso de referencia del GTFS estático. El día de servicio puede
// continuar tras medianoche y no coincide siempre con la fecha del reloj.
export function serviceDay(data,date){
  const key=date.replaceAll('-','');
  const weekday=(new Date(date+'T00:00Z').getUTCDay()+6)%7;
  return Object.entries(data.services).filter(([id,[start,end,week]])=>
    data.exceptions[key]?.[id]??(key>=start&&key<=end&&week[weekday]==='1')
  ).map(([id])=>id);
}

export function services(data,local){
  const [date,time]=local.split('T');
  const [hour,minute]=time.split(':').map(Number);
  const seconds=hour*3600+minute*60;
  const today=Date.parse(date+'T00:00Z'),runs=[];
  if(!serviceDay(data,date).length)return null;
  for(const delta of [-1,0,1]){
    const day=new Date(today+delta*86400000).toISOString().slice(0,10);
    for(const id of serviceDay(data,day)){
      for(const [a,b,direction,line,to] of data.runs[id]){
        const shift=delta*86400-seconds;
        if(b+shift< -120||a+shift>7200)continue;
        runs.push({from:a+shift,until:b+shift,direction,line,to});
      }
    }
  }
  return runs.sort((a,b)=>a.from-b.from);
}

export function timetable(data){
  const select=document.querySelector('#bus-stop'),board=document.querySelector('#bus-times');
  for(const pair of data.pairs)for(const id of pair){
    select.add(new Option(id+' · '+data.stops[id].name,id));
  }
  document.querySelector('#bus-edition').textContent=data.edition;
  let runs,local;
  function refresh(){
    const id=select.value;
    const direction=data.pairs.findIndex(pair=>pair.includes(id));
    const key=data.pairs[direction][0]===id?'from':'until';
    const rows=runs?.filter(r=>r.direction===direction&&r[key]>=0)
      .sort((a,b)=>a[key]-b[key]).slice(0,3);
    const origin=Date.parse(local+'Z');
    board.textContent=rows?.length?rows.map(r=>{
      const time=new Date(origin+r[key]*1000).toISOString().slice(11,16);
      return time+'  '+r.line+' · '+r.to;
    }).join('\n'):runs?'Sin pasos en las dos horas siguientes':'Fecha fuera de la muestra';
  }
  select.onchange=refresh;
  return value=>{
    local=value;
    runs=services(data,local);
    refresh();
    return runs??[];
  };
}
