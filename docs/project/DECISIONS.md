# Registro de decisiones

P3-61 · Los 313 destinos de cruce proceden de nodos con tres o más aristas, agrupados por proximidad y nombres, con acera válida a un máximo de 32 m. El toque libre busca en 45 m y la selección de edificio puede ampliar la búsqueda a 95 m. En ausencia de acera se evita el salto. En móvil sin preferencia guardada se inicia en Automático medio. El mapa automático conserva sombras. Los bordillos y salientes se generan por proximidad, la base y las colisiones quedan disponibles desde el inicio.

P3-61 · Conservar el piloto como referencia local y generar la ampliación por separado con los mismos ejes. Catastro para los bloques, OSM para el viario. No completar automáticamente discrepancias OSM. Clasificar por bloque y fachadas recreadas, sin inferir fidelidad de una foto disponible. Baldosas y contornos ocultables, independientes de las marcas viales.

P3-60 · La cobertura del relieve sigue el anillo municipal del barrio 194. Conservar los ejes, los 8 m de paso, los 648 m de referencia y el ajuste local del pasaje. La delimitación de edificios y calles transitables sigue siendo independiente.

P3-59 · Inspección integrada. El usuario señala y Codex corrige. Conservar el punto y la cámara además de la pieza de origen porque el visor compacta instancias al caminar. La referencia de pieza corresponde a la versión de la escena.

G-B1 · En el pasaje de Delibes a Imperio, interpolar la rasante entre cinco secciones del MDT suavizado, sin contrapendiente ni el talud transversal de las parcelas contiguas. Transición lateral de 18 m. Es un ajuste de ingeniería para el recorrido, no una medición de la calle.

G-B1 · Leer el centro de píxel del TIFF original en EPSG 25830 con su paso real. Mediana 3 × 3 y suavizado gaussiano de 10 m por la cuantización entera. Compartir la malla de 8 m entre peatón y renderizado. Mantener rebajes y bordillos relativos a la rasante, sin atribuirles precisión topográfica.

P3-58 · Mantener el rumbo y la hora solar de Madrid. Ajustar solo el contraste del mapa y advertir del carácter aproximado de las sombras.

P3-57 · Cuando dos barridos mezclen años, usar la obra solo para identificar geometría, priorizar el acabado visible más reciente y contrastar el rumbo con el eje cartográfico. No publicar panoramas ni suplir huecos como observaciones.

P3-56 cerrada. Publicado df7fe728 en [El Cañaveral](https://volta-canaveral.pages.dev/). HTTP 200 con contexto opaco y control Marcas. Pendiente validación en móvil físico.

P3-55 cerrada. Crear explícitamente el contexto WebGL2 opaco. La luz indirecta usa alfa en los búferes de Volta, pero la página no debe mezclarse con ese canal en la salida directa. Separar base y calzada para profundidad limitada. El control Marcas solo afecta a la pintura del mapa.

P3-54 cerrada. Pantalla de carga publicada en [El Cañaveral](https://volta-canaveral.pages.dev/) con b90ca066. Seis etapas reales desde la recepción hasta el primer fotograma, aviso a los 20 s sin avance y opción de reintentar. Incluir el indicador en el primer tramo del HTML antes del JSON pesado. Ceder fotogramas entre etapas. Evitar el render inicial del mapa oculto en móviles.

P3-53 cerrada. Un push de 94eb0c04 a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026, HTTP 200 con iluminación por ventana y sin el patrón de cuadrícula anterior.

P3-52 cerrada. AGENTS.md exige identificar window y room de forma explícita. Los tres generadores de facadeBatch comparten la regla. windows.test.js verifica cristales de igual color y terrazas generadas.

P3-51 cerrada. Solo las ventanas residenciales explícitas y miradores con interior admiten emisión. El color de cristal solo habilita reflejos. La semilla depende del centro de la instancia y se conserva al compactar LOD. Se excluyen cantos y barandillas.

P3-50 cerrada. Codex, develop, a3deb9a4 desde 5c99e3ff. Un push a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026 con HTTP 200, selector solar, destinos y norte geográfico.

P3-49 sustituye las coordenadas de P3-48. geo.py, pilot.json y las celdas usan ETRS89 / UTM 30N, E 452410, N 4472960. PROJ invierte el centro a 40.40589355, −3.56085650 y da convergencia −0.363553°. Para acimut geográfico A usar A menos convergencia, X este y Z sur. La rotación local de Miguel Delibes (−0.601 rad) ya está en la geometría. Su eje +u apunta a 124.071° reales. No aplicar el giro al sol. Plano ↑ N alinea la cámara con norte verdadero. Se bloquea el build si cambia origen o CRS sin recalibrar.

Se asume un único sol para 512 m, paralaje horizontal medio, 939 hPa y 15 °C. Refracción aproximada de NOAA con extensión polinómica hasta −1°. La luz directa sigue el centro aparente del disco. No predice el primer rayo ni trata el horizonte del terreno.

P3-48 terminada el 31/12/2026. El programa gráfico A–D sigue en [ROADMAP](ROADMAP.md) y [TASKS](TASKS.md). Reloj solar de G-D2 adelantado. Quedan la meteorología y la iluminación local de las luminarias. Siguiente prioridad propuesta G-B1, depurar el terreno antes de afinar sombras de viviendas.

Usar el instante del dispositivo en modo Ahora y hora civil Europe/Madrid para las fechas manuales. Validar hueco y repetición de horario de verano. Modelo solar geométrico según [NOAA](https://gml.noaa.gov/grad/solcalc/calcdetails.html) en 40.40564, −3.56322, corregido al norte de cuadrícula UTM 30. Sin refracción ni nubosidad medida. Luz ambiental legible en el mapa nocturno. La planta conserva alturas, la órbita comparte fachadas y simplifica piezas del paseo antes del LOD. Buscar los destinos sobre triángulos peatonales con holgura y comprobar colisiones. Las comparativas usan 01/02/2026 a las 12:30 UTC.

G-A4. Reutilizar Finish y sus pases de oclusión, contacto, reflejos, acumulación, exposición y revelado. Sustituir solo la integración de rayos por la consulta de cubiertas del piloto. La iluminación indirecta usa una estimación estática propia a la resolución de town.js y Around para el entorno. Los reflejos fuera del encuadre siguen siendo aproximados. No activar desenfoque de movimiento durante la inspección arquitectónica. Bajo y dispositivos sin soporte flotante conservan renderizado directo. La versión local aísla los cambios globales de shaders de Barcelona antes de crear el renderizador.

G-A3. Seis capas de stone.js preparadas con bake-paving.mjs y bake-entry.js en data/paving.json. Pasaje y avenida con mapas de normales, desgaste y rugosidad. Tres vistas Ultra correctas tras corregir GLSL.

G-A2. Finish, shade y gloss en optics.js, con normales y rugosidad de materiales locales. Tres vistas Chrome sin errores de compilación.

G-A1. Around y mapa de rebote con paso RES de town.js en daylight.js. Se aíslan cambios globales de shaders en stock-shaders.js y viewer.js. Build local y tres vistas de compare.mjs correctas.

G-A. Adaptar los módulos de Volta al piloto, mantener Ultra por defecto y separar la validación visual local de las medidas en teléfono.

P3-47. Separar evidencia de cada fachada de la referencia parcelaria. La silueta lejana usa partes de Catastro y MDT filtrado. No extender el relieve al piloto hasta coordinar suelo, accesos, objetos y colisiones.

P3-46. Mantener el volumen simétrico con diferencias en vidrio, pérgolas y acceso al garaje de Imperio Argentina. Medidas estimadas.


P3-45. Separar el bloque de bandas 2331204VK5723A de la plantilla de miradores. Catastro indica cuatro plantas en los extremos. Fotos 005 y 019 distinguen las terrazas de esquina. Alturas en metros aproximadas.


P3-44. Conservar las huellas en la vista general y alternar sus mallas con fachadas locales durante el paseo. Extender el fondo oeste solo al andar. Separar las fotos estimadas de los indicadores de cobertura panorámica.

P3-43. Mantener fotos propias en photo_collections separadas de sweeps porque los rumbos y posiciones son estimaciones visuales, sin GPS EXIF ni nodos panorámicos.

[Proyecto](../../PROJECT.md) · [Tablero](TASKS.md)

| ID | Estado | Decisión y motivo | Cuándo revisarla |
| --- | --- | --- | --- |
| D01 | Acordada | Sandbox original de El Cañaveral con fidelidad arquitectónica y móviles de gama media como prioridades | Si cambia el alcance del producto |
| D02 | Acordada | Codex y OpenCode se alternan en la misma carpeta mediante AGENTS.md y documentación compartida | Si se necesita escritura simultánea |
| D03 | Acordada para este turno | Preparar documentación sin modificar código del juego | Al recibir una tarea posterior que amplíe el alcance |
| D04 | Propuesta | Conservar Three.js, físicas y generadores aprovechables. Separar el arranque por etapas para reducir dependencias | Tras medir el prototipo |
| D05 | Propuesta | Recorte piloto de 512 m y proyección local basada en EPSG:25830 | Tras revisar fuentes y puntos de control |
| D06 | Propuesta | Comparar ventanas antes de reducir el tamaño de celda. Objetivo de 30 FPS | Con trazas de dispositivos reales |
| D07 | Aplicada localmente | Mantener main en la base original, etiqueta volta-original-d78d07af y desarrollo en develop sin seguimiento remoto. Evita mezclar la documentación con la referencia | Antes de compartir ramas o preparar un despliegue propio |
| D08 | 2026-12-30 · Acordada | Solo El Cañaveral como mundo jugable. Reutilizar los generadores de Volta y empezar en Miguel Delibes 25 | Verificar la puerta real con referencias |
| D09 | 2026-12-30 · Objetivo del usuario | Descubrir secretos a pie y abrir puertas en edificios seleccionados. El prototipo usa una sala ficticia independiente siguiendo docs/INSIDE.md | Tras probar la interacción y el coste en móvil |

| D10 | 2026-12-30 · Acordada | Uso principal táctil. Inicio directo a pie, dos sticks, interacción contextual y mapa con reanudación | Revisar ergonomía en teléfono físico |

Al cambiar una decisión, registrar fecha, evidencia y la decisión a la que sustituye. Conservar el motivo anterior.

### P3-09 · Calidad antes de ampliar el recorte

Concentrar las mejoras en el tramo del 25. Reutilizar la paleta TIMES.noon y el compacto de bajo detalle de Volta, con su decodificador común en src/car-unpack.js. Para el piloto estático se adapta el enfoque de docs/LIGHT.md con una sombra local almacenada de hasta 2048 px. Pavimentos y hojas se generan al cargar. Los cristales usan un horizonte simulado. No se han integrado los mapas de iluminación urbana, reflejos de escena ni niveles de detalle dinámicos del motor completo. Medir GPU y memoria en móvil antes de aumentar el coste.

### P3-10 · Priorizar detalle cercano

Sustituir el uso permanente del compacto lejano por LOD dinámico. Ofrecer elección manual y automático desde Ultra. Mantener el selector y los FPS en el mapa para dejar libres los controles del paseo. Véase [rendimiento](PERFORMANCE.md).

### P3-11 · Calidad inicial
Ultra por defecto sin cambiar la selección guardada. Usar dos capas de stone.js y un mapa local de alturas para el piloto fijo. Evitar cargar distritos de Barcelona. Mantener el modo automático disponible.

La cámara inicial mira al bloque blanco desde el mismo punto. La luz lateral usa la paleta de mediodía con dirección artística. El mapa de alturas aproxima la silueta para cristales y la sombra ambiental en pavimento. El mapa de iluminación completo sigue pendiente.

### P3-12 · Evidencia fotográfica
Guardar originales, coordenadas e inventario exclusivamente bajo work/references. La orientación y distancia generan candidatos, nunca una asociación automática definitiva.

P3-12 viario. Aprovechar kerb y side de cada celda con los cortes originales de Volta, sin cargar terreno de Barcelona. Mantener el mapa plano en su base.

P3-12 mobiliario. Compilar banc_fusta sin inscripciones de Barcelona y reutilizar las posiciones aproximadas del bulevar. Revisar la tipología con fotos antes de extenderla.

P3-13. Codex continuará por turnos locales esta noche. Usar geometría de grow.js y hojas de Volta con parámetros aproximados, sin importar posiciones ni especies atribuidas a Barcelona.

Se comparten dos variantes de árbol con dos niveles de índices, hojas de green-leaf.webp y setos de src/models/hedge.js. Atlas incluido en el HTML local, luminarias aproximadas según las fotos. Sin viento ni inventario municipal de especies.

P3-14. Mantener el anclaje comercial de Casa Elías de las celdas y el lado izquierdo de las fotos. No trasladar los toldos de Galerna al mercado. El acceso de la derecha será visual y aproximado.

P3-14. Mantener marcos y umbrales en la malla instanciada y un único plano texturado para el escaparate. Motivo verde, estantes y portal son interpretaciones. Los dos toldos se sitúan en la primera planta. La interacción del archivo permanece en el 25.

P3-15. Identificar cristales de mirador explícitamente en la geometría existente. Adaptar la intersección de habitación de roomLook sin atribuir distribución real a viviendas. Conservar reflexión del mapa y no añadir geometría de interiores.

P3-15. Reutilizar el atributo pane que conserva el LOD. Valor 2 para miradores abiertos. Calcular dimensiones desde las instancias y semilla según posición, con cortinas en plano independiente. Portal, barandilla y persianas cerradas excluidos.

P3-16. Mantener el retorno bajo de Catastro y colisiones. Ajustar los seis ejes de mirador a los salientes medidos. Evitar la banda superior de ventanas detrás de la terraza, rematar los cantos del zócalo y reconstruir la pérgola con la foto 8 como guía.

P3-16. La cubierta aprovecha el volumen existente hasta 26,25 m. Se retira el cuerpo duplicado, se separan dos módulos de terraza y se dan remates a los laterales. El reparto de persianas toma como referencia la foto 8 de la segunda serie y es ilustrativo.

P3-17. Conservar un atlas para los cinco comercios y el hueco de la sala en X local 0. Dibujar interiores comerciales ilustrativos y separar toldos, marcos y lamas en geometría instanciada. Sin copiar publicidad temporal, personas ni matrículas.

P3-17. Atlas de 4096 × 512 compartido entre frente y faldones. Revisar su coste en móvil en el punto 9. Tras la comparación se corrigieron montantes que cruzaban rótulos, el origen del ladrillo y la presentación de fruta.

P3-18. Reutilizar paperera y pilona con los dos niveles de los bancos, sin calcas locales de Barcelona. Situar bolardos fuera del rebaje del cruce de la farmacia y papeleras en la línea de bancos de la mediana. Emplazamientos aproximados según las fotos.

P3-19. Separar el lote plano de Paint de la proyección sobre relieve para reutilizar las marcas sin cargar los parches globales de land.js. Usar aK de Kerbs para las juntas. Mantener el cruce y sus rebajes en las coordenadas del paquete local.

P3-20. Adaptar la estimación de cielo visible de src/light/town.js a la escena fija con el mapa de alturas existente. Separar el contacto en planta de la luz difusa para mantener legibles los materiales.

P3-20. El canal verde del mapa de 1024 × 1024 recoge huellas a ras de suelo, incluidos los zócalos personalizados antes del filtrado por distancia. El rojo conserva alturas para reflejos y visibilidad del cielo. Se evita una segunda textura residente de iluminación.
P3-21. La esquina en vertical enviaba 589 378 triángulos aunque los vehículos quedaban detrás. Filtrar por esfera de cada instancia en los lotes costosos y conservar todos los proyectores cuando se genere el mapa de sombras.

P3-21. Descartar por cámara solo instancias estáticas de alto coste. Conservar los niveles de distancia y la selección de Ultra. Reintegrar las farolas al volver al mapa. La comparación de siete pares de capturas a igual perfil resultó idéntica en RGB.

P3-22. Usar los manifiestos GPS y rumbo para proponer parcelas, y contrastar con fotografías propias de obra terminada. Mantener imágenes, rutas y vínculos de tomas en work local. No usar fechas de barrido como fecha de la escena.

P3-23. Contrastar las fotos propias con vistas de octubre de 2025 del frente de Redpiso. Aplicar el procedimiento de shops.js con un atlas procedural y carpintería en relieve. Separar visualmente acera, plaza y asfalto conservando alturas de Volta. Validar por hitos en local antes de publicar con autorización.

P3-24. Seguir las dimensiones visibles del canvas al girar, sin forzar orientación. Compartir ejes de puertas entre edificio y mapa. Conservar posición y cámara al cambiar de tamaño y soltar las entradas activas.

P3-25. Conservar el retranqueo catastral de 3,22 m y modelar los huecos del lateral según la vista desde Alto del Esparragal. Reutilizar la flecha de src/road/decals/words.js. Compartir la geometría del suelo con la capa Vías y registrar los nuevos planos transitables en footway.

P3-26. Registrar las necesidades en REFERENCES sin iniciar capturas. Distinguir una solicitud completada por reutilización de una nueva toma. Ajustar el pavimento a las rampas existentes sin forzar las descartadas por el generador. Alternar semáforos en sentidos transversales con intervalo de rojo común.

P3-27. Identificar los tres volúmenes del gimnasio por huella y mantener el material blanco en los retranqueos. Guiar los seis niveles por la toma frontal y conservar el amarillo de las fotos propias en la entrada.

P3-28. Separar vidrio y estructura de la parada y conservar su versión lejana junto a las señales. P3-29 usa las bandas del edificio y el vallado visibles en dir2 pos010.

P3-30. Priorizar la vista de octubre de 2025 y la foto propia del cruce frente a la obra de 2023. Mantener el tono claro de las tres partes catastrales. Elevar el adoquín sobre la capa peatonal y compartirlo con el mapa.

P3-31. Subir de 3,5 a 7 m/s con teclado y stick. Mantener el primer medio recorrido analógico y aumentar progresivamente el resto. Normalizar diagonales.

P3-32. Derivar el inicio jugable de la puerta de Ferrokey y de la normal de su fachada. Mantener el ancla geográfica del piloto para volver del interior y mostrar ese lugar al abrir el mapa dentro del archivo.

P3-33. Usar las tres hendiduras de 1,7 m del Catastro para separar las terrazas. Conservar bajos sin marcas por falta de vista cercana. Reutilizar la geometría instanciada del paseo.

P3-34. Conservar cotas de los tres cuerpos escalonados y no dibujar ventanas automáticas en las caras estrechas de los salientes. Distinguir estimaciones de mediciones en las referencias.

P3-35. Reservar un corredor continuo entre bordillos antes de instanciar mobiliario y colisiones. Usar DROP.half y DROP.flare incluso donde el generador no ha podido recortar el rebaje.

P3-36. Agrupar acabados por límites de huella completa en la referencia local de la calle. Mantener el retranqueo de 1,48 m por encima de la base y separar la posición del arbolado oriental de la de los primeros tramos.

P3-37. Asentar los árboles en la altura de los triángulos del talud, estimado visualmente. Preferir los semáforos de octubre de 2025 y descartar el cierre provisional y decoración navideña de 2023.

P3-38. Reservar la franja derecha del atlas comercial para las banderolas de doble cara y reutilizar el espacio bajo la farmacia para la placa. Conservar los puntos de mapa y el acceso independiente al archivo.

P3-39. Ajustar los huecos de ático al plano del muro con un marco de poco fondo. Mantener el frente por delante de la envolvente catastral para que las esquinas no oculten los huecos. Reutilizar la geometría instanciada para los laterales de vidrio y alinear la señalización de mediana con los rebajes de Volta.

P3-41. Usar el anillo municipal 194 para las estadísticas y conservar OSM para contraste. Mantener el atlas fuera del juego. No convertir ausencia de BU o señal LiDAR nula en evidencia de solar vacío. Revisar la fotografía más reciente antes de modelar.

P3-42. A partir de la captura del usuario se prioriza el núcleo entre la M-45 y la R-3. El perímetro aproximado se mantiene separado del administrativo para conservar los datos de contexto y la continuidad de vías.

P3-47 en curso. Separar bloque y caras por evidencia, probar el vial y mejorar la escena local.

P3-47, hito 1. survey.json y striped-wing.js usan Front.at de Volta, sin selección de tipología. Primeras vistas de Chrome con node work/row346.cjs first. Sigue contraste con atlas y luz.

P3-47, hito 2. Atlas y tres comparativas locales con compare.mjs. Ajustados luz, cercado, coche y acceso. Contexto de MDT y Catastro separado de la zona transitable. Pendiente validación final.
