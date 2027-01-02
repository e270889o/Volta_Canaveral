import {heightOf} from '../../src/land-grid.js';
import {splitGrid} from './split-grid.js';

let grid;
self.onmessage=({data})=>{
  if(data.grid){grid=data.grid;return;}
  const {id,position,uv}=data;
  const attrs={uv:{array:uv,itemSize:2}};
  const {P,I}=splitGrid(grid,{array:position},null,attrs);
  for(let i=0;i<P.length;i+=3)P[i+1]+=heightOf(grid,P[i],P[i+2]);
  const xyz=Float32Array.from(P);
  const ix=P.length/3>65535?Uint32Array.from(I):Uint16Array.from(I);
  const mapped=attrs.uv.array;
  self.postMessage({id,xyz,ix,mapped},[xyz.buffer,ix.buffer,mapped.buffer]);
};
