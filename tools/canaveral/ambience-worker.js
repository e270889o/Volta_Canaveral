import {RECIPES} from '../../src/sound/cook.js';

// Las recetas de Volta producen canales PCM. Prepararlos fuera del dibujo.
self.onmessage=({data:{traffic,transit}})=>{
  const names=['wind','rain'];
  if(traffic)names.push('petrol','petrolRun');
  if(transit)names.push('bus','busRun');
  for(const name of names){
    const recipe=RECIPES[name]();
    let result=recipe.next();
    while(!result.done)result=recipe.next();
    const {sr,ch}=result.value;
    self.postMessage({name,sr,ch,done:name===names.at(-1)},ch.map(samples=>samples.buffer));
  }
};
