// Una pareja de bucles por familia. Sumar energía y orientar el centro
// acústico evita saltar entre vehículos cuando se intercambia el más cercano.
export function vehicleMix(vehicles,u,v,yaw){
  let power=0,motion=0,right=0;
  const c=Math.cos(yaw-.601),s=Math.sin(yaw-.601);
  for(const vehicle of vehicles){
    const dx=vehicle.u-u,dz=(vehicle.v??vehicle.lane.v)-v;
    const d=Math.hypot(dx,dz);
    if(d>=75)continue;
    const weight=(1-d/75)**2/(1+(d/8)**2);
    const speed=vehicle.velocity??vehicle.speed;
    power+=weight;
    motion+=weight*Math.min(1,speed/8);
    right+=weight*(dx*c+dz*s)/Math.max(1,d);
  }
  if(!power)return {volume:0,pan:0,speed:0};
  return {volume:Math.min(1,Math.sqrt(power)),pan:.88*right/power,speed:motion/power};
}

export function ambience(createWorker,traffic,transit){
  const toggle=document.querySelector('#ambience');
  let context,worker,filter,channels={},street=false,passage=false,wet=false,last=-1,listener;
  function engines(time,on){
    last=time;
    for(const [name,vehicles] of [['petrol',listener?.cars],['bus',listener?.buses]]){
      if(!channels[name]||!vehicles)continue;
      const {u,v,yaw}=listener;
      const {volume,pan,speed}=vehicleMix(vehicles,u,v,yaw);
      const level=on?volume*(passage ? .055:name==='bus' ? .26:.19):0;
      for(const moving of [false,true]){
        const channel=channels[name+(moving?'Run':'')];
        if(!channel)continue;
        channel.pan?.setTargetAtTime(pan,time,.08);
        channel.gain.setTargetAtTime(level*(moving?speed:.7*(1-speed)),time,.09);
        channel.rate.setTargetAtTime(moving ? .79+.28*speed:1,time,.1);
      }
    }
  }
  function mix(){
    if(!context||!filter)return;
    const time=context.currentTime,on=street&&!document.hidden;
    filter.frequency.setTargetAtTime(passage?2700:10000,time,.18);
    channels.wind?.gain.setTargetAtTime(on?(passage ? .065:.14):0,time,.12);
    channels.rain?.gain.setTargetAtTime(on&&wet?(passage ? .22:.32):0,time,.12);
    if(traffic)engines(time,on);
  }
  function stop(){
    worker?.terminate();
    worker=null;
    context?.close();
    context=filter=null;
    channels={};
    last=-1;
  }
  function fail(){
    stop();
    toggle.checked=false;
    toggle.disabled=true;
    toggle.parentElement.append(' · No disponible');
  }
  toggle.onchange=async()=>{
    stop();
    if(!toggle.checked)return;
    let ctx;
    try{
      ctx=context=new AudioContext();
      await ctx.resume();
      if(context!==ctx)return;
      filter=ctx.createBiquadFilter();
      filter.connect(ctx.destination);
      worker=createWorker();
      worker.onerror=event=>{event.preventDefault();if(context===ctx)fail();};
      worker.onmessage=({data:{name,sr,ch,done}})=>{
        if(context!==ctx)return;
        try{
          const buffer=ctx.createBuffer(ch.length,ch[0].length,sr);
          ch.forEach((samples,i)=>buffer.copyToChannel(samples,i));
          const source=ctx.createBufferSource(),gain=ctx.createGain();
          const pan=ch.length===1?ctx.createStereoPanner?.():null;
          source.buffer=buffer;
          source.loop=true;
          gain.gain.value=0;
          source.connect(gain);
          if(pan)gain.connect(pan).connect(filter);
          else gain.connect(filter);
          source.start();
          channels[name]={gain:gain.gain,pan:pan?.pan,rate:source.playbackRate};
          mix();
          if(done){worker.terminate();worker=null;}
        }catch{fail();}
      };
      worker.postMessage({traffic,transit});
    }catch{if(toggle.checked&&(!ctx||ctx===context))fail();}
  };
  document.addEventListener('visibilitychange',mix);
  return (outside,inPassage,rain,vehicles)=>{
    if(vehicles)listener=vehicles;
    if(street!==outside||passage!==inPassage||wet!==rain){
      street=outside;
      passage=inPassage;
      wet=rain;
      mix();
    }else if(traffic&&context&&filter&&street&&!document.hidden&&context.currentTime-last>=.05){
      engines(context.currentTime,true);
    }
  };
}
