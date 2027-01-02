import {readPoint} from './traffic-reading.js';

// La respuesta de toda la ciudad se descarta en el Worker. Solo se
// comunica al visor una medición agregada de la avenida.
self.onmessage=async()=>{
  try{
    const response=await fetch('https://informo.madrid.es/informo/tmadrid/pm.xml',{
      credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)
    });
    self.postMessage(response.ok?readPoint(await response.text()):null);
  }catch{self.postMessage(null);}
};
