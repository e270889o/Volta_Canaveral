import {instances} from './detail.js';

self.onmessage=({data})=>{
  const result=instances(data);
  self.postMessage(result,[result.matrices.buffer,result.owners.buffer]);
};
