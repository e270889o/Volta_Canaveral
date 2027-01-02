import {gunzipSync} from 'three/addons/libs/fflate.module.js';
import {decodeBase64} from '../../src/base64.js';
import electric from '../../public/data/m/car_electric.car.json' with {type:'json'};
import electricFar from '../../public/data/m/car_electric_far.car.json' with {type:'json'};
import saloon from '../../public/data/m/car_saloon.car.json' with {type:'json'};
import saloonFar from '../../public/data/m/car_saloon_far.car.json' with {type:'json'};
import small from '../../public/data/m/car_small.car.json' with {type:'json'};
import smallFar from '../../public/data/m/car_small_far.car.json' with {type:'json'};
import suv from '../../public/data/m/car_suv.car.json' with {type:'json'};
import suvFar from '../../public/data/m/car_suv_far.car.json' with {type:'json'};
import van from '../../public/data/m/white_van.car.json' with {type:'json'};
import vanFar from '../../public/data/m/white_van_far.car.json' with {type:'json'};

// El hatch ya viene en el manifiesto. El resto conserva la compresión original.
const models={electric:[electric,electricFar],saloon:[saloon,saloonFar],
  small:[small,smallFar],suv:[suv,suvFar],van:[van,vanFar]};
export function carFiles(hatch){
  const files={};
  for(const [name,packs] of Object.entries({hatch,...models})){
    files[name]=packs.map(pack=>{
      const bytes=name==='hatch'?decodeBase64(pack):gunzipSync(decodeBase64(pack.z));
      const end=4+new DataView(bytes.buffer,bytes.byteOffset).getUint32(0,true);
      const file=JSON.parse(new TextDecoder().decode(bytes.subarray(4,end)));
      file.bin=bytes.subarray(end);
      return file;
    });
  }
  return files;
}

// Bordillos ajustados en planta a partir de las dos polilíneas del distrito.
export const imperioKerb=(x,north)=>(north?198.0:207.8)-x*.0016;

// Referencias i1-004, 007, 008, 010 y 013 de octubre de 2025.
// En ambas bandas los morros apuntan hacia Alto. No incluir el tráfico
// que aparece en el carril de circulación. Se dejan libres los vados.
export function* imperioCars(files){
  const white=0xe6e5df, grey=0x9b9fa1, black=0x262a30, blue=0x46668b, red=0xb13c35;
  const bosque=[
    [-125.96,'saloon',black],[-119.16,'van',white],
    [-107.7,'suv',grey],[-102.2,'small',white],[-96.75,'hatch',grey],
    [-91.1,'saloon',black],[-85.54,'small',grey],[-80.68,'hatch',black],
    [-75.91,'small',blue],[-68.02,'hatch',grey],[-62.8,'saloon',black],
    [-57.36,'electric',white],[-52.22,'small',grey],
    [-30.47,'suv',0x444953],[-25.29,'small',grey],[-20.37,'small',red],
    [-15.18,'hatch',black],[-9.98,'suv',grey],[-4.7,'hatch',black],
    [.65,'small',white],[6,'electric',grey],[11.7,'saloon',white]
  ];
  const ladrillo=[
    [-127.21,'suv',grey],[-121.83,'saloon',white],[-116.82,'small',grey],
    [-108.1,'small',white],[-102.86,'hatch',grey],[-97.28,'saloon',black],
    [-91.91,'small',grey],[-85.99,'saloon',0x654e47],[-80.31,'small',white],
    [-74.81,'saloon',grey],[-69.4,'hatch',black],[-64.39,'small',red],
    [-59.36,'hatch',black],[-54.14,'suv',white],
    [-29.66,'suv',white],[-24.48,'small',red],[-19.45,'hatch',black],
    [-14,'saloon',grey],[-8.37,'electric',grey],[-2.8,'hatch',white],
    [3.06,'van',white],[9.2,'hatch',black],[14.5,'small',grey]
  ];
  for(const row of [bosque,ladrillo]){
    const north=row===bosque;
    for(const [x,type,color] of row){
      const {W}=files[type][0].info;
      const z=imperioKerb(x,north)+(north?1:-1)*(W+.14);
      yield {x,z,type,color,angle:Math.PI/2};
    }
  }
}

// Las fotos orientan clases y color. No reproducir matrículas ni publicidad.
export function parkedType(x,z,i){
  if(z===7.2 && x===4)return 'van';
  if(z===7.2 && x===-12)return 'suv';
  if(z===7.2 && x===-20)return 'saloon';
  if(z===7.2 && x===-27)return 'small';
  if(z===46.8 && x===9)return 'electric';
  return ['hatch','small','saloon','suv','hatch','electric'][(i+(z>27?1:0))%6];
}
