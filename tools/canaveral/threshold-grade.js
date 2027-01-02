import {grade} from './terrain.js';
import {shopRow} from './shops.js';

// Desnivel respecto del centro de la puerta. En el ensayo la altura de bordillo
// es constante y se cancela al restar la cota de origen.
export function thresholdGrade(axis){
  const {position,rotation}=shopRow();
  const c=Math.cos(rotation.y),s=Math.sin(rotation.y);
  const height=(x,z)=>grade(position.x+c*x+s*z,position.z-s*x+c*z);
  const origin=height(axis,0);
  return (x,z)=>{
    if(z<=0)return 0;
    // Encuentro de proyecto con la solera plana. La pendiente exacta del umbral
    // no se puede deducir de la resolución de 5 m del MDT.
    const t=Math.min(1,z/1.5);
    return (height(x,z)-origin)*t*t*(3-2*t);
  };
}
