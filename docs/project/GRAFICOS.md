# Calidad visual del paseo · P3-77 · 02/01/2027

## P3-88 · Dónde se aplica el detalle

[Residencial](../../tools/canaveral/residential25.js) agrupa vidrio de terraza sin emisión y comparte mapa de ladrillo para color y relieve. [Visibilidad](../../tools/canaveral/quality.js) limita la geometría repetida por encuadre, con margen de dos píxeles. En [Ferrokey](../../tools/canaveral/aisle-light.js) el sombreado de contacto usa ocupación R8 de 96 × 48 × 256 con mipmaps, unos 1,29 MiB de textura. Se calcula al amueblar la sala. El volumen no contiene personas ni puertas móviles. Los brillos del pavimento y la reflexión de cielo de los escaparates son aproximaciones. El paralaje desde el interior sí usa el mundo 3D en movimiento. [Resultados y costes](MEDICION.md).

## Qué cambia y qué cuesta

En la versión local, seleccionar **Mapa → Ir a… → Peatones · Casa Elías**. Los dos peatones originales se componían de 16 cápsulas por cuerpo en un único lote. La silueta y la falta de ropa, cara y manos limitaban el primer plano. Un filtro sobre la imagen no puede reconstruir esos detalles.

Se reutilizan dos modelos de [Volta](../PEOPLE.md), student_f y suit_man. El empaquetador conserva las mallas comprimidas con Meshopt y prepara un mapa WebP de color y cobertura de 512 × 512 por persona. Sin fotos nuevas ni descarga de terceros. Se reutilizan las paletas, sin la capa avanzada de relieve del vestuario. La carga se solapa con la del distrito. Cada modelo visible usa una malla animada con su esqueleto y un material, hasta dos llamadas por pase de color frente a una anterior. No escalar este diseño directamente a una multitud.

| Distancia horizontal | Triángulos por persona | Animación |
|---|---:|---|
| Menos de 9 m | 22 928–24 631 | Paso por distancia, mirada y respiración |
| 9 a menos de 33 m | 3 363–3 754 | Mismo esqueleto y fase |
| 33 a menos de 100 m | 365–367 | Pose hasta 10 veces/s, traslación continua |
| Desde 100 m | 0 | Simulación de tráfico independiente |

Los tres índices comparten atributos. El cambio ahorra trabajo de dibujo, mantiene los datos residentes. El esqueleto se resuelve en CPU y los vértices se deforman en GPU. La esfera envolvente cubre la zancada sin recalcular vértices cada fotograma. Para más personas, comparar el lote original de Volta con el [ejemplo de instancias animadas de Three.js](https://threejs.org/examples/webgpu_skinning_instancing.html). Este último usa WebGPU. Ver también [SkinnedMesh](https://threejs.org/docs/pages/SkinnedMesh.html).

## Tratamiento de la imagen

[Óptica](../../tools/canaveral/optics.js) ya llamaba a [Finish](../../src/light/finish.js). En equipos compatibles hay oclusión ambiental, exposición adaptativa, resplandor y curva de color. Alto y Ultra conservan historia temporal. Ultra añade luz volumétrica con sol y reflejos, también disponibles en mojado según compilación. Se ha sustituido el ajuste fijo de mediodía por contraste, saturación, exposición objetivo, sombras frías, luces cálidas y resplandor según altura solar y crepúsculo. Se reutilizan los uniformes del revelado existente. No hay texturas ni pasadas de pantalla adicionales para este cambio. Bajo y la ruta sin soporte HDR siguen dibujando directamente. El mapa y las salas renderizadas aparte no reciben este ajuste.

## Referencias externas contrastadas

- [TokyoRT](https://github.com/threert/TokyoRT) declara 53,8 FPS en RTX 5070 Laptop con DLSS de 960 × 540 a 1080p, recorrido precargado y geometría de Shibuya residente. Su gestión de detalle y residencia sirve para planificar las manzanas. No permite inferir el rendimiento de Chrome en Android.
- [ThreeRT](https://github.com/meshy-dev/ThreeRT) ofrece ejecución nativa. [The Great Library](https://github.com/threert/the-great-library) distingue la aplicación con trazado de rayos de la web adaptada a la memoria sin ese trazado. Conservar R13 como ensayo separado y comparar el mismo encuadre, precarga y resolución interna. La publicación de X no fue verificable directamente.
- [Bruno Simon](https://medium.com/@bruno_simon/bruno-simon-portfolio-case-study-960402cc259b) separa sombras estáticas y móviles. [Windland](https://tympanus.net/codrops/2022/04/25/case-study-windland-an-immersive-three-js-experience/) precalcula iluminación del suelo. En Delibes solo conviene precalcular oclusión local y luz difusa estable para no fijar la sombra del sol de una hora.
- [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) combina efectos compatibles en una pasada. Aprovechar el revelado propio antes de añadir otro compositor. [Buenas prácticas de WebGL](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) para evaluar compresión de texturas y coste de memoria por píxel.

## Propuestas iniciales de P3-77

La [prioridad vigente](ROADMAP.md) y el [estudio de Noosa](NOOSA.md) concretan estas propuestas en Delibes.

1. **R01 y R08**. Medir carga fría, tiempo GPU cuando esté disponible, memoria y estabilidad durante 30 minutos. Contrastar la descarga separada del detalle cercano con el HTML portátil. Comparar a igual calidad y con caché fría y caliente.
2. **Ferrokey y Casa Elías**. Usar primero fotos del teléfono. Probar relieve real en marcos, retranqueos, cantos biselados y juntas. Preparar en Blender o en el generador un atlas de oclusión de contacto para zócalos, estantes y huecos. Conservar iluminación solar dinámica y el límite de Loterías.
3. **Calle y vehículos**. Revisar normales, rugosidad de pavimento y pintura, huellas de uso y contacto de ruedas. Medir el coste de lectura de texturas en Android. Reutilizar geometría y materiales entre objetos repetidos. Verificar al desplazarse, no solo en fotos fijas.
4. **Iluminación e interiores**. Comparar rebote difuso precalculado y reflejos locales de baja resolución frente al coste de los escaparates actuales. Medir bordes, estelas y rótulos al girar. Evitar duplicar oclusión, bloom y antialiasing o añadir desenfoque de movimiento por defecto.
5. **Más peatones y R13**. Antes de aumentar la población, medir un lote animado con atlas y poses por distancia. Evaluar ThreeRT nativo por separado.

Mantener en cada prueba el encuadre, la hora, el perfil y la resolución. Registrar p95, p99, fotogramas lentos, arranque y bytes además de FPS. Rechazar mejoras con caídas repetibles de fluidez o que dependan de bajar calidad inadvertidamente. Ver [mediciones](MEDICION.md).
