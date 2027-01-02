import {readFileSync} from 'node:fs';
import {createDefaultContainer,write,read,VK_FORMAT_BC1_RGB_SRGB_BLOCK,VK_FORMAT_BC1_RGB_UNORM_BLOCK,
  KHR_DF_TRANSFER_SRGB,KHR_DF_TRANSFER_LINEAR} from 'three/addons/libs/ktx-parse.module.js';
import assert from 'node:assert/strict';

export function compressPaving(size=1024){
  return [6,5].map((depth,part)=>{
    const data=readFileSync('work/canaveral/paving-'+size+'-'+part+'.bc1');
    const container=createDefaultContainer();
    Object.assign(container,{pixelWidth:size,pixelHeight:size,layerCount:depth,
      vkFormat:part?VK_FORMAT_BC1_RGB_UNORM_BLOCK:VK_FORMAT_BC1_RGB_SRGB_BLOCK});
    // KHR_DF_MODEL_BC1A, un canal de color de 64 bits por bloque 4 × 4.
    Object.assign(container.dataFormatDescriptor[0],{colorModel:128,
      transferFunction:part?KHR_DF_TRANSFER_LINEAR:KHR_DF_TRANSFER_SRGB,
      texelBlockDimension:[3,3,0,0],bytesPlane:[8,0,0,0,0,0,0,0],
      samples:[{bitOffset:0,bitLength:63,channelType:0,samplePosition:[0,0,0,0],sampleLower:0,sampleUpper:0xffffffff}]});
    let offset=0;
    for(let w=size;w>0;w>>=1){
      const length=Math.ceil(w/4)**2*depth*8;
      container.levels.push({levelData:data.subarray(offset,offset+length),uncompressedByteLength:length});
      offset+=length;
    }
    assert.equal(offset,data.length);
    container.levelCount=container.levels.length;
    const bytes=write(container),check=read(bytes);
    assert.deepEqual(Buffer.concat(check.levels.map(l=>l.levelData)),data);
    assert.equal(check.layerCount,depth);
    for(const level of check.levels)assert.equal(level.levelData.byteOffset%8,0);
    return bytes;
  });
}
