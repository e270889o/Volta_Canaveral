import TrafficWorker from './traffic-worker.js?worker&inline';
import {demand} from './traffic-reading.js';
import {localMinute} from './solar.js';
import profile from './data/runtime/delibes-flow.json';

export function trafficClock(setRate,offline){
  const toggle=document.querySelector('#local-traffic'),output=document.querySelector('#traffic-rate');
  let live=false,ms,point=null,worker,next=0;
  if(offline){toggle.checked=false;toggle.disabled=true;}
  function apply(){
    const current=live&&toggle.checked;
    const {rate,source}=demand(localMinute(ms),current,Date.now(),point,profile);
    setRate(rate);
    output.textContent=source+' · '+Math.round(rate)+' veh/h';
  }
  function stop(){
    worker?.terminate();
    worker=null;
  }
  function refresh(){
    apply();
    if(!live||!toggle.checked||document.hidden){stop();return;}
    if(worker||Date.now()<next)return;
    next=Date.now()+300000;
    try{
      worker=new TrafficWorker();
      worker.onmessage=({data})=>{point=data;stop();apply();};
      worker.onerror=()=>{point=null;stop();apply();};
      worker.postMessage(null);
    }catch{stop();}
  }
  toggle.onchange=()=>{next=0;refresh();};
  return (time,now)=>{
    ms=time;
    live=now;
    refresh();
  };
}
