import * as T from 'three';

// Prototipo NA1. En el paseo hay una sola direccional. La segunda, de
// intensidad cero, permite que Three dibuje y enlace el mapa de detalle.
// En r188 el bucle se desenrolla y los índices de sampler son constantes.
function blendShadows(){
  const chunks=T.ShaderChunk;
  const source=chunks.lights_fragment_begin;
  const loop=source.match(/directionalLight = directionalLights\[ i \];[\s\S]*?RE_Direct\(.*?;/)?.[0];
  const line=loop?.match(/directLight\.color \*= .*getShadow\( directionalShadowMap\[ i \].*;/)?.[0];
  if(!line)return false;
  const combined=loop.replace(line,`
    #if NUM_DIR_LIGHT_SHADOWS == 2
        if (directLight.visible && receiveShadow) {
          float blend = smoothstep(10.*10., 15.*15., dot(geometryPosition,geometryPosition));
          float farSun = 1., nearSun = 1.;
          if (blend > 0.) farSun = getShadow(directionalShadowMap[0],
            directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity,
            directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[0]);
          if (blend < 1.) {
            directionalLightShadow = directionalLightShadows[1];
            nearSun = getShadow(directionalShadowMap[1],
              directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity,
              directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[1]);
          }
          directLight.color *= mix(nearSun, farSun, blend);
        }
    #else
      ${line}
    #endif
  `);
  chunks.lights_fragment_begin=source.replace(loop,`
    #if NUM_DIR_LIGHT_SHADOWS != 2 || UNROLLED_LOOP_INDEX == 0
      ${combined}
    #endif
  `);
  return true;
}

export function nearShadow(renderer,scene,sun){
  if(!blendShadows())return;
  const detail=new T.DirectionalLight(0xffffff,0);
  const {shadow,target}=detail;
  const radius=24,size=2048,step=2*radius/size;
  shadow.mapSize.set(size,size);
  shadow.normalBias=.013;
  shadow.bias=-.000055;
  shadow.radius=1.6;
  Object.assign(shadow.camera,{left:-radius,right:radius,top:radius,bottom:-radius,near:1,far:480});
  shadow.camera.updateProjectionMatrix();
  detail.visible=false;
  detail.castShadow=true;
  scene.add(detail,target);

  const right=new T.Vector3(),up=new T.Vector3(),offset=new T.Vector3();
  const anchor=sun.target.position.clone();
  function center(eye,direction){
    // Fijar la retícula en el plano ortogonal al sol. Al cambiar de centro
    // cada punto inmóvil vuelve a caer en la misma fracción de texel.
    right.crossVectors(shadow.camera.up,direction).normalize();
    up.crossVectors(direction,right).normalize();
    target.position.copy(eye);
    for(const axis of [right,up]){
      const d=eye.dot(axis);
      target.position.addScaledVector(axis,Math.round(d/step)*step-d);
    }
    detail.position.copy(target.position).addScaledVector(direction,240);
  }
  return {
    configure(active,direction){
      detail.visible=active;
      sun.shadow.autoUpdate=!active;
      sun.shadow.needsUpdate=true;
      if(active)center(anchor,direction);
      else if(shadow.map){
        shadow.map.dispose();
        shadow.map=null;
      }
    },
    follow(eye,direction){
      // Automático puede subir a Ultra tras follow, dentro del mismo dibujo.
      anchor.copy(eye);
      if(!detail.visible)return;
      // Una reconstrucción general (p. ej. tras precalentar) incluye el fondo.
      if(renderer.shadowMap.needsUpdate)sun.shadow.needsUpdate=true;
      // Importa el desplazamiento sobre el mapa, no el giro ni la marcha
      // paralela al sol. 15 m de alcance + 8 dejan 1 m para filtro y ajuste.
      offset.subVectors(eye,target.position);
      if(Math.abs(offset.dot(right))<8 && Math.abs(offset.dot(up))<8 && offset.lengthSq()<64*64)return;
      center(eye,direction);
      renderer.shadowMap.needsUpdate=true;
    }
  };
}
