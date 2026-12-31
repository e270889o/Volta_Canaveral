import * as T from 'three';
import { bakeStone,LAYER } from '../../src/road/stone.js';
export function generate(){
  const r=new T.WebGLRenderer();
  const maps={tStone:{},tStoneN:{}};
  bakeStone(r,maps,[LAYER.smooth,LAYER.slab,LAYER.sett,LAYER.granite,LAYER.mastic,LAYER.dirt]);
  const gl=r.getContext(),fb=gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d'),img=ctx.createImageData(1024,1024),out=[];
  for(const field of Object.values(maps)){
    const tex=r.properties.get(field.value).__webglTexture;
    for(let i=0;i<6;i++){
      gl.framebufferTextureLayer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,tex,0,i);
      if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Incomplete bake');
      gl.readPixels(0,0,1024,1024,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(img.data.buffer));
      for(let n=3;n<img.data.length;n+=4)img.data[n]=255;
      ctx.putImageData(img,0,0);
      out.push(canvas.toDataURL('image/webp',.96).split(',')[1]);
    }
  }
  if(gl.getError())throw Error('Bake readback failed');
  return out;
}
