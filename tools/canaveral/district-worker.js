import {districtParts} from './district-pack.js';
import {unpack} from '../../src/data.js';

self.onmessage=async({data})=>{
  try{
    const area=await districtParts(data),buffers=[];
    async function decode(raw){
      const {buffer,head,base}=await unpack([raw],'distrito');
      buffers.push(buffer);
      return {buffer,head,base};
    }
    area.streets=await decode(area.streets);
    for(let i=0;i<area.cells.length;i++)area.cells[i]=await decode(area.cells[i]);
    self.postMessage(area,buffers);
  }catch(error){
    // Propagar al manejador de error del propietario para activar la reserva.
    setTimeout(()=>{throw error;});
  }
};
