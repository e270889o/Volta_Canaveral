import sharp from 'sharp';
import {readFileSync} from 'node:fs';
import {palette} from '../../src/people/cast.js';

// El álbum completo y los mapas de relieve no viajan al móvil. La tercera
// lámina del mapa de detalle de Volta contiene la cobertura del pelo y ropa.
export async function walkers(){
  return Promise.all(['student_f','suit_man'].map(async(id,seed)=>{
    const {J,H,fing,eyes,n,lo,span,v,i,idx,a,x,portrait}=JSON.parse(
      readFileSync(new URL('../../public/data/people/'+id+'.json',import.meta.url)));
    if(portrait)throw Error('El paseo necesita un atlas único por persona: '+id);
    const mask=await sharp(Buffer.from(x,'base64')).extract({left:0,top:2048,width:1024,height:1024})
      .resize(512,512).extractChannel(0).raw().toBuffer();
    const tex=await sharp(Buffer.from(a,'base64')).resize(512,512)
      .joinChannel(mask,{raw:{width:512,height:512,channels:1}})
      .webp({quality:86,alphaQuality:85}).toBuffer();
    return {id,J,H,fing,eyes,n,lo,span,v,i,idx,pal:palette(id,0,seed),tex:tex.toString('base64')};
  }));
}
