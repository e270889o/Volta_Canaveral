import * as T from 'three';
import {read,VK_FORMAT_BC1_RGB_SRGB_BLOCK,VK_FORMAT_BC1_RGB_UNORM_BLOCK} from 'three/addons/libs/ktx-parse.module.js';

export async function pavingArrays(renderer,urls,size=1024){
  if(!urls||!renderer.extensions.has('WEBGL_compressed_texture_s3tc')||
    !renderer.extensions.has('WEBGL_compressed_texture_s3tc_srgb'))return null;
  try{
    return await Promise.all(urls.map(async(url,part)=>{
      const response=await fetch(url);
      if(!response.ok)throw Error('HTTP '+response.status);
      const data=read(new Uint8Array(await response.arrayBuffer()));
      const format=part?VK_FORMAT_BC1_RGB_UNORM_BLOCK:VK_FORMAT_BC1_RGB_SRGB_BLOCK;
      if(data.vkFormat!==format||data.pixelWidth!==size||data.pixelHeight!==size||
          data.layerCount!==6-part||data.levels.length!==Math.log2(size)+1||data.supercompressionScheme)
        throw Error('Formato de pavimento inesperado');
      const levels=data.levels.map(({levelData},i)=>{
        const width=size>>i;
        if(levelData.length!==Math.ceil(width/4)**2*8*data.layerCount)throw Error('Nivel BC1 incompleto');
        return {width,height:width,data:levelData};
      });
      return new T.CompressedArrayTexture(levels,size,size,data.layerCount,T.RGB_S3TC_DXT1_Format,T.UnsignedByteType);
    }));
  }catch(error){
    console.warn('Se usará el pavimento WebP',error.message);
    return null;
  }
}
