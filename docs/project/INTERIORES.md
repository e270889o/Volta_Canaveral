# Blender, ventanas y comercios de El Cañaveral

## P3-90 · Acabados e iluminación de los 14 locales

Al modificar mobiliario fijo, distribución o luces, ejecutar desde la raíz `node tools/canaveral/bake-shops.mjs`, revisar las salas y guardar [el mapa de luz](../../tools/canaveral/data/runtime/room-light.webp) junto con el cambio. El [generador](../../tools/canaveral/bake-shops.mjs) usa la geometría opaca próxima y un índice espacial de triángulos. Combina 16 direcciones de oclusión ambiental y 16 muestras hacia la luminaria aproximada más próxima. En cada celda hay un plano de suelo de 512 × 256, un fondo de 512 × 80 y dos laterales de 256 × 80. La primera fila corresponde al umbral. El orden de [las salas](../../tools/canaveral/shop-layout.js) debe coincidir con el visor.

[Los materiales](../../tools/canaveral/room-surfaces.js) aplican el mapa en una sola lectura sobre esas superficies. La respuesta del metal, la madera, el tejido y el esmalte se aproxima en el sombreador. [La gráfica](../../tools/canaveral/shop-print.js) usa cuatro columnas y un máximo de doce filas. Reservar 0–15 para acabados, 16–63 para impresos planos y 64–111 para etiquetas envolventes. No introducir fotografías de terceros ni atribuir las muestras a la tienda real. [Prueba visual](PILOT.md) y [mediciones](MEDICION.md).

## P3-89 · Modelos de proximidad

[Piezas compartidas](../../tools/canaveral/shop-props.js) para muebles y objetos de los 14 locales. Las formas de revolución, cantos redondeados y apoyos se agrupan por perfil y nivel de detalle. [Herramientas](../../tools/canaveral/hand-tools.js), [restauración](../../tools/canaveral/dining.js), [productos de comercio](../../tools/canaveral/retail-props.js) y [equipamiento](../../tools/canaveral/equipment.js) separan los modelos del [recorrido](../../tools/canaveral/shop-visit.js). [Ferrokey](../../tools/canaveral/hardware-room.js) mantiene su sala y calcula la ocupación de los nuevos maletines y envases.

Se conservan los anchos y ejes de paso. El detalle de las piezas y la distribución interior sin documentación siguen siendo muestras. La perspectiva de calle se corrigió en P3-88. [Prueba actual](PILOT.md) y [coste](MEDICION.md).

## P3-76 local · 14 accesos de Miguel Delibes

El [paseo](PILOT.md) crea cada sala al acercarse. shop-glass.js proyecta su mobiliario en los cristales con perspectiva según la cámara. Muestra hasta tres o cuatro locales visibles según el perfil y desvanece la proyección entre 17 y 24 m. La cámara local avanza al cruzar el hueco, con colisiones en los límites y en los muebles principales. Se entra y se sale por el hueco sin botones. En P3-76 la proyección de la calle quedaba anclada a la puerta. El archivo ficticio se activa desde el fondo de Megafruta.

Ferrokey conserva la distribución de prueba de hardware-room.js. Las otras trece salas se generan en shop-visit.js según actividad y anchura de fachada. Los fondos y muebles son interpretaciones provisionales. Mantener el límite de Loterías al sustituirlos por datos propios y comprobar especialmente locales estrechos, esquinas y accesos con el teléfono.

[Plan a pie de calle](FACHADAS.md) · [Orden de trabajo](ROADMAP.md) · [Criterio fotográfico](BUILDINGS.md)

## Cuándo compensa Blender

Blender permite ajustar a escala una silueta irregular, revisar una esquina desde varias cámaras, desplegar las coordenadas de las texturas y precalcular detalles estáticos. El navegador recibe el resultado exportado. El coste depende de los materiales, las texturas, los vértices y el número de objetos que se dibujan. Un edificio exportado como una sola pieza puede obligar a cargar partes que quedan ocultas.

| Caso comprobado | Procedimiento | Aplicación propuesta |
|---|---|---|
| [Dartmouth](https://github.com/fagellalex-glitch/build-your-campus-in-3d/blob/main/GUIDE.md) | Recoge fotos, contrasta medidas y prueba la forma antes de detallar. Automatiza Blender con scripts. | Conservar medidas y cámaras para corregir el modelo cuando aparezcan fotos laterales. |
| [Montclair State](https://github.com/jamditis/campus-explorer) | Usa scripts de Blender y exporta el campus por sectores de 160 m en GLB comprimidos con meshopt. | Ensayar piezas por sector compatibles con las celdas del barrio. Elegir el tamaño con mediciones locales. |
| [College Campus 3D Visualization](https://github.com/abmah/College-Campus-3D-Visualization) | Precalcula texturas en Blender y muestra el edificio en Three.js. | Probar relieve y oclusión de elementos fijos. Mantener dinámicos el sol, las luces y los reflejos. |

**Comparación propuesta para R03.** Usar una esquina documentada de Delibes con mirador, acceso y retranqueo. Construir la misma pieza con el generador y con Blender. Mantener metros, origen local, orientación, cotas y puntos de anclaje. Exportar GLB con materiales identificables, malla de colisión sencilla y niveles de detalle. Verificar que la escala, las normales, los huecos y las referencias por cara sobreviven a la importación.

Registrar tiempo de creación y de corregir una medida, errores frente a las fotos, tamaño, llamadas de dibujo, memoria y tiempo por fotograma. Reservar Blender para formas singulares donde mejore el resultado. Reutilizar el generador para ritmos repetidos de ventanas, lamas y balcones cuando las fotos los acrediten. Una combinación permite corregir un portal singular sin rehacer el bloque.

## Cómo ver profundidad al caminar

El [método de Joost van Dongen](https://joostdevblog.blogspot.com/2018/09/interior-mapping-real-rooms-without.html) proyecta la dirección de la mirada desde el cristal hacia una habitación virtual. Al moverse por la acera, se ve más de una pared y menos de la otra. Esta ilusión, conocida como *interior mapping*, puede fallar en esquinas si cada paño inventa una habitación distinta.

| Desde la acera | Solución propuesta | Límite |
|---|---|---|
| Ventana de vivienda | Marco, alféizar y retranqueo reales. Habitación virtual con suelo, paredes, techo, cortina y persiana por hueco. | Permite mirar desde fuera. Una persiana cerrada tapa el interior. |
| Escaparate cercano | Vidrio y marco, producto en primer plano, expositor intermedio y fondo común al local. Añadir volumen real solo donde el perfil se vea de lado. | Compartir coordenadas entre cristales. En una esquina muy visible, usar un recinto 3D poco profundo si las capas se contradicen. |
| Puerta habilitada | Estancia 3D con suelo, colisiones y salida. Mantener la distribución, luz y objetos visibles desde el escaparate. | La habitación virtual por sí sola no sirve para caminar. |

### R04 · Viviendas

El [material de los miradores](../../tools/canaveral/daylight.js) ya calcula perspectiva con `lookInside`. La rama actual se aplica a menos de 90 m y atenúa el interior con la luz diurna antes de sumar iluminación nocturna. Comprobar si de noche desaparece el relieve y si hay un salto al cambiar de distancia. En [el barrio genérico](../../tools/canaveral/neighbourhood.js) los huecos tienen color y luz, con menos detalle.

Mantener una identidad por edificio, cara, planta y hueco, independiente del índice de instancia. Usar `window` solo en cristales residenciales y `room` cuando se simule el interior. Conservar la misma decisión de luz al cambiar de cámara y LOD. Barandillas, petos, lamas, marcos, persianas, escaparates y muros quedan sin rol de emisión residencial.

### R05 · Comercios

En [Delibes](../../tools/canaveral/shops.js) ya están las posiciones de las puertas y parte del dibujo de los locales. [Volta](../../src/facade/shops.js) separa fondo, muebles y producto. Adaptar el procedimiento a referencias del local madrileño, con iluminación comercial independiente. Al pasear frente a Ferrokey, por ejemplo, el marco debe ocultar primero el producto cercano y después el fondo al variar la perspectiva. Comprobarlo en los dos sentidos.

Registrar qué se observa desde la calle, qué procede de referencias interiores autorizadas y qué queda sin documentar. En viviendas y locales, conservar cada detalle acreditado y completar los huecos con elementos genéricos provisionales. Con plano y sin fotos, respetar la distribución y adaptar el mobiliario al uso y las dimensiones. Si solo se conoce el escaparate, conservarlo y marcar como provisional el fondo recreado. Actualizar ambas vistas al recibir referencias. No atribuir una distribución inventada a un inmueble real.

### R11 · Entrada secundaria

El [archivo ficticio](../../tools/canaveral/room.js) y la [interacción del visor](../../tools/canaveral/viewer.js) permiten abrir una puerta y volver a la avenida. Para el primer ensayo se propone asociar a cada puerta habilitada un destino, un punto seguro en la acera, orientación de retorno y una estancia que se prepara al acercarse. Mantener el interior visible hasta que la geometría transitable esté lista y alinear ambas representaciones antes del cambio.

| Alternativa | Experiencia y coste |
|---|---|
| Transición breve | Aparece «Entrar» junto a la puerta. Se carga la sala y se regresa a la misma acera. Reutiliza el archivo y limita la memoria activa. |
| Cruce continuo | Se puede mirar hacia la calle mientras se cruza. Exige abrir físicamente el muro, coordinar cámaras, cotas, iluminación y colisiones y mantener ambos lados disponibles. |

Mostrar la acción solo desde el lado correcto, sin atravesar vidrio ni paredes. Si falla la carga, conservar el paseo y los controles en el exterior. Repetir entrada y salida, comprobar que el paso queda libre y que se mantiene la hora. Conservar el acceso al archivo. El alcance incluye todas las categorías de espacios reproducibles. El cruce continuo tiene prioridad en ambos sentidos.

**Prueba de aceptación.** Comparar con R01 el mismo recorrido con la puerta abierta y cerrada. Detenerse a mitad del umbral, girar y retroceder. Verificar continuidad de altura, orientación, iluminación y posición de los expositores. Mantener ambos lados cargados durante el cruce. Si el dispositivo no sostiene el objetivo de 30 FPS o la memoria impide mantener ambas escenas, probar la transición breve y registrar dispositivo, perfil y motivo. Elegir el modo antes de cruzar y mantenerlo hasta completar el paso.

## Verificación prevista

Desde la raíz, tras implementar cada cambio de fachada, ejecutar `node --test tools/canaveral/windows.test.js` y `node tools/canaveral/preview.mjs`. Comparar en el visor la misma posición de frente y en ángulo, caminando, de día, al anochecer y de noche. Revisar esquinas, persianas, reflejos, cambios de perfil y distancia. Guardar capturas comparables con fotos y medir con R01. Ver la primera muestra física en [medición](MEDICION.md). Falta recorrer todos los accesos en el dispositivo.
