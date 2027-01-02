# El Cañaveral a pie de calle

El objetivo es reconocer tantos edificios como sea posible al caminar por el barrio. Al desplazarse ante un cristal, se debe percibir lo que hay detrás y cómo cambia la perspectiva.

## Alcance

- Reproducir cada cara a partir de fotos del propio inmueble. Usar elementos genéricos provisionales solo donde falten datos, conforme al [criterio de fidelidad](BUILDINGS.md).
- Dar profundidad a los escaparates a pie de calle y a las ventanas de las viviendas, respetando persianas y zonas opacas.
- Reproducir los interiores con fotos, planos y medidas disponibles. Completar solo lo desconocido con elementos genéricos provisionales adaptados al uso y la superficie. Sustituirlos al obtener referencias.
- Como objetivo secundario, permitir entrar y salir por la puerta en todos los espacios que podamos reproducir. Incluye comercios, portales, viviendas, zonas comunes, garajes, gimnasios, piscinas, colegios y otros equipamientos.
- Evaluar Blender para edificios concretos y ordenar las mejoras de Zaragoza, Dartmouth y ThreeRT en el [plan de desarrollo](ROADMAP.md). Conservar el objetivo de 30 FPS en móvil.

## Cómo se recorrerá un local

Desde la acera, el expositor cambia de perspectiva al caminar. Al abrir la puerta se puede cruzar sin corte, detenerse en el umbral, mirar hacia la calle y volver a salir. La entrada continua es la opción preferente. Usar una transición breve solo cuando el rendimiento lo requiera.

## Primera entrega en curso

La línea de tecnología empieza con R01 sobre el visor actual. La de arquitectura empieza con la ficha G-B2 de Miguel Delibes 25. Ambas avanzan por separado y comparten cámaras, recorridos y criterios de revisión. Registrar las condiciones del recorrido y las referencias disponibles por cara. Contrastar las medidas y comparar el generador con Blender antes de extender los detalles a otras promociones. Verificar primero una vivienda y un escaparate desde la calle. Probar después el acceso R11 por separado.

Comparar desde los mismos puntos de vista las fotos, la escena de día y la vista nocturna. Comprobar la estabilidad del interior al desplazarse, la luz por hueco y el objetivo de 30 FPS en un móvil físico. Registrar lo que quede sin medir.

## Integración en el plan general

La fase 3 incluye la profundidad visible desde la calle. Las fases 4 y 5 validan el coste y amplían la cobertura. La fase 6 incluye el acceso transitable. La prueba de una estancia puede adelantarse tras validar el escaparate y el control visual (R05 y R06).

## Material de apoyo

- [Prioridades, dependencias y comprobaciones](ROADMAP.md)
- [Casos de Blender y técnicas de interiores](INTERIORES.md)
