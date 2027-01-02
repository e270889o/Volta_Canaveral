# R01 · Delibes 25 y pasaje

## P3-90 · Comparación del acabado de los interiores · 02/01/2027

Compilaciones de medición 6ee099c00bc51c7f (P3-89) y 6861e5b852f51647 (P3-90). Chrome en AYN Thor por USB, Adreno 740, Ultra, 1 921 × 897, hora de Madrid 13:30, despejado. Misma ruta, resolución y hora. FPS calculados como 1 000 dividido por el intervalo medio. Se descartan las dos muestras iniciales y se informa aparte del arranque. En el recorrido corto se promedian las dos pasadas de cada versión, en orden P3-90, P3-89, P3-89 y P3-90.

| Recorrido | Versión | Pasadas × muestras | FPS | p95 | CPU media | Dibujos medios | Triángulos medios |
|---|---|---:|---:|---:|---:|---:|---:|
| Delibes y Ferrokey | P3-89 | 2 × 280 | 56,46 | 17,1 ms | 6,07 ms | 132,8 | 761 167 |
| Delibes y Ferrokey | P3-90 | 2 × 280 | 56,48 | 17,0–17,1 ms | 6,14 ms | 133,4 | 767 271 |
| 14 escaparates | P3-89 | 1 × 1 609 | 58,08 | 23,7 ms | 6,71 ms | 275,8 | 1 352 627 |
| 14 escaparates | P3-90 | 1 × 1 609 | 57,94 | 23,8 ms | 6,64 ms | 276,4 | 1 356 181 |

En la serie corta el peor intervalo tras el arranque en el pasaje fue 208,8 ms frente a 212,4. En los 14 locales se midieron 96,8 frente a 123,3 ms. El primer intervalo de esta ruta fue de 227,3 frente a 243,7 ms. La marca de visor listo pasó de 3,40 a 3,60 s en esta pasada y de 3,44 a 3,62 s en la serie corta. Estas pruebas locales no miden descarga en red móvil ni estabilidad térmica. Falta repetir con sesiones largas y aislar las pausas de los primeros giros.

En un ensayo inicial del acabado sin adelantar los escaparates, el primer intervalo en Ferrokey alcanzó 319,2 ms. Para aislar la preparación se repitió Delibes con y sin ella dentro de P3-90. Dos pasadas por variante. El coste medio de CPU del primer fotograma se redujo de 369,5 a 210,5 ms y la marca de listo pasó de 3,47 a 3,52 s. Se conserva la preparación al arrancar a pie. El mapa en escritorio sigue su ruta habitual.

El mapa estático pesa 97 268 bytes y se incluye en el HTML. La entrega pasa de 8 762 043 a 8 910 986 bytes, de 5 668 816 a 5 775 115 con gzip de Node. Sin nuevas peticiones de red. En las salas aisladas el pasillo de Ferrokey da 17 llamadas y 150 068 triángulos, el comedor de Galerna 18 y 81 846. Los perfiles de alambre de los cubos ahorran 13 200 triángulos frente al primer intento de P3-90.

Chrome de escritorio en Radeon 8060S, serie de 14 escaparates, entre 116,89 y 119,64 FPS de día y noche, en frío y en caliente. La serie comprueba la posición del ojo tras el umbral, al fondo, al desplazarse lateralmente y en un giro. El cruce a pie de los 14 accesos y la variante de pantalla táctil para Ferrokey y Loterías terminaron sin errores. Barrio y ventanas pasan 10 de 10. Se revisó de noche la fachada de frente y en ángulo. El [comparador privado](PILOT.md) carga 34 parejas en cada ancho probado, 320 y 1 024 px.

### Repetición de P3-90 en PowerShell

```powershell
node tools/canaveral/bake-shops.mjs
npm.cmd run build:canaveral -- --bench
$env:QUALITY='3'
$env:RUNS='1'
$env:SERIES='p90-final'
node tools/canaveral/bench.mjs --escaparate --gzip
npm.cmd run build:canaveral
node tools/canaveral/visit-check.mjs
node tools/canaveral/visit-check.mjs --touch
node --test tools/canaveral/neighbourhood.test.js tools/canaveral/windows.test.js
```

En esta copia se conservan los resultados de Android en `work/results/p90/final` y `final14`, la comparación de arranque en `prueba` y las versiones iniciales en `serie` y `escaparate`. Los auxiliares locales `final.cjs` y `final14.cjs` necesitan la instantánea de medición de P3-89, Chrome y el dispositivo autorizado sin uso. Cierran su pestaña y las conexiones de la prueba.

## P3-89 · Objetos de cerca · 02/01/2027

Mismo recorrido corto `?delibes` en la AYN Thor por USB, Chrome, Adreno 740, Ultra a 1 921 × 897, hora de Madrid 13:30 con sol. Dos pasadas por versión, en orden alternado por pares. Se conservan las 280 muestras tras las dos iniciales de cada serie. Es una ruta exterior y de Ferrokey, no una prueba sostenida de todos los locales.

| Pasada | Versión | FPS | p95 del intervalo | CPU media | Dibujos medios | Triángulos medios |
|---|---|---:|---:|---:|---:|---:|
| 1 | P3-89 | 55,13 | 17,1 ms | 6,67 ms | 132,8 | 761 167 |
| 2 | P3-88 | 56,70 | 17,2 ms | 5,71 ms | 125,2 | 737 173 |
| 3 | P3-88 | 56,65 | 17,1 ms | 5,76 ms | 125,2 | 737 173 |
| 4 | P3-89 | 55,86 | 17,2 ms | 6,16 ms | 132,8 | 761 167 |

Media entre pasadas de 56,68 a 55,49 FPS. El p95 se mantiene, pero hay pausas en las primeras vistas. En el pasaje el mayor intervalo fue de 257 ms frente a 213 ms, y en Loterías de 86 ms frente a 33 ms. Falta aislar la preparación de salas, compilación y primera presentación en NA2. Tamaño de index.html de entrega de 8 740 214 a 8 762 043 bytes, de 5 660 420 a 5 668 816 con gzip de Node. No se han añadido descargas de modelos ni imágenes.

El pasillo aislado a 2,31 m del umbral pasa de 97 820 a 140 024 triángulos y de 4 a 16 llamadas. El comedor aislado de Galerna pasa de 9 554 a 66 576 y de 7 a 16 llamadas. El primer pase de detalle del pasillo sin simplificación daba 169 696 triángulos. La diferencia procede de los perfiles, accesorios y patas. [Revisión visual](PILOT.md). Mantener la comprobación en el teléfono antes de ampliar el catálogo.

En Chrome de escritorio se comprobó el cruce a pie de los 14 locales, sin errores ni botón de acceso. La ruta de escaparates pasó en las cuatro combinaciones de día y noche, en frío y en caliente, con verificación de la posición de cámara y regreso a la calle. La serie dio 114,05 a 119,34 FPS en la Radeon 8060S. Pruebas de barrio y ventanas, 10 de 10.

### Repetición en PowerShell

```powershell
npm.cmd run build:canaveral -- --bench
$env:QUALITY='3'
$env:RUNS='1'
$env:SERIES='p89-serie'
node tools/canaveral/bench.mjs --escaparate --gzip
$env:SERIES='p89-delibes'
node tools/canaveral/bench.mjs --delibes --gzip
npm.cmd run build:canaveral
node tools/canaveral/visit-check.mjs
node --test tools/canaveral/neighbourhood.test.js tools/canaveral/windows.test.js
```

Cambiar el nombre de la serie en cada repetición. En esta copia los auxiliares locales de la prueba A/B son `node work/results/p89/serie.cjs` para la Thor conectada y en reposo y `node work/results/p89/salas.mjs` para las salas aisladas. Base de medición a241677143ff3a51 y entrega de medición 6ee099c00bc51c7f. La prueba de Android retiró las conexiones y cerró su pestaña. La base del comparador se generó mediante `node work/results/p89/salas.mjs old` con HEAD en dc874e5b. Las capturas y auxiliares privados se mantienen fuera del repositorio.

## P3-88 · N02 · Delibes 25 y perspectiva desde las tiendas

**Comprobaciones aisladas de las dos líneas** · Antes de unir el modelo, A comparó el descarte de NA6 con la base en 960 encuadres repartidos entre cuatro perfiles. Conservó las 529 320 intersecciones de cajas que superaban el nivel de detalle, 572 lecturas del inspector y 114 pases de sombra simulados. B comprobó la primera revisión de NB5 con 219 cristales residenciales, incluidos 77 con habitación, y detectó un mayor coste de arranque. La integración prolongó el vidrio de las terrazas contiguas y se volvió a probar en el visor.

**Escritorio** · Chrome con Radeon 8060S, Ultra, 960 × 540, sin la opción de segunda sombra. P3-87 corresponde a NB1. Una pasada diurna de cada versión con red caliente, 281 dibujos más el mapa. Las medias de geometría incluyen todos los pases salvo el mapa. Los tiempos se toman sin guardar imágenes.

| Medida | P3-87 | P3-88 |
|---|---:|---:|
| Triángulos por dibujo, media | 969 419 | 639 909 |
| Llamadas de dibujo, media | 149,62 | 112,67 |
| Triángulos de fachada frente a Ferrokey | 160 032 | 16 104 |
| Llamadas de fachada frente a Ferrokey | 4 | 1 |
| Triángulos de fachada en el pasaje | 314 772 | 174 888 |
| Llamadas de todos los pases en el pasillo | 113 | 5 |
| FPS del recorrido corto | 113,35 | 113,20 |
| Intervalos p95 y p99 | 8,6 y 21,6 ms | 8,6 y 20,8 ms |
| Primera imagen con red fría | 4,89 s | 6,90 s |
| Transferencia con red fría | 5 659 390 B | 5 665 181 B |

La geometría total desciende un 34 % y las llamadas un 24,7 %. En la posición de Ferrokey, 16 104 es solo el lote de fachada que mira la cámara. Toda la imagen pasa de 794 258 a 651 698 triángulos. La media de FPS se mantiene prácticamente igual. El primer dibujo y la compilación en frío merecen otra serie. En la versión final de noche con red caliente se midieron 103,90 llamadas, 631 977 triángulos y p95 de 8,6 ms. En 83 dibujos diurnos se omitió el fondo de calle tras las paredes. La comparación aislada de ese descarte dio seis PNG idénticos en el pasillo y los dos giros, con día y noche.

**AYN Thor por USB** · Chrome, Adreno 740, Ultra, 1 921 × 897, hora de Madrid 13:30, día despejado. Mismo recorrido `?delibes` en la compilación de medición, sin NA1. Se alternaron P3-87, P3-88, P3-88 y P3-87. Se cerró la pestaña de prueba y se retiraron las dos conexiones temporales.

| Orden | Versión local | FPS | p95 de intervalo | Triángulos medios sin mapa | Primer dibujo |
|---:|---|---:|---:|---:|---:|
| 1 | P3-87 | 56,91 | 17,0 ms | 1 057 614 | 3,66 s |
| 2 | P3-88 | 56,67 | 17,0 ms | 739 668 | 4,42 s |
| 3 | P3-88 | 56,38 | 17,2 ms | 739 668 | 4,08 s |
| 4 | P3-87 | 51,39 | 17,2 ms | 1 055 216 | 3,85 s |

Antes de omitir la calle, dos rondas intermedias mostraron p95 de 23,3–23,6 ms, especialmente al salir de Ferrokey. Con el cambio, p95 vuelve al rango de referencia. El recorrido distinto `?escaparate` en la Thor terminó con 1 609 intervalos, 58,06 FPS y p95 de 23,7 ms. Ambas pruebas son breves, con cámara automatizada y sin tiempos de GPU. No equivalen a media hora de juego ni miden el mando.

**Comprobación de perspectiva** · Los 14 locales se recorren mirando a la calle. A 0,57 m, a 1,65 m, a 1,65 m con paso lateral de 0,432 m y en giro de 0,67 radianes. Comprobación automática en el visor con tolerancia de 2 mm entre el ojo real y las posiciones previstas. Se exige el local correcto en cada parada y la vuelta a la calle tras la salida. Día y noche en escritorio, 112 pares antes y después en `work/results/calle88.html`, sin errores WebGL. Se revisó el recorte de las fachadas y el bloque catastral para que no reaparezcan muros en el cristal. El comparador `work/results/delibes88.html` ofrece 56 pares, incluidas las cuatro cámaras elevadas. Son archivos privados de esta copia.

**Repetición local en PowerShell** · Usar un nombre de serie nuevo por recorrido. Para las cifras de rendimiento repetir `--delibes` sin `--capture`.

```powershell
npm.cmd run build:canaveral -- --bench
$env:QUALITY='3'
$env:RUNS='1'
$env:SERIES='n02-calle'
node tools/canaveral/bench.mjs --escaparate --gzip --capture
$env:SERIES='n02-alzado'
node tools/canaveral/bench.mjs --alzado --gzip --capture
$env:SERIES='n02-paseo'
node tools/canaveral/bench.mjs --delibes --gzip --capture
node tools/canaveral/bench.mjs --delibes --gzip
npm.cmd run build:canaveral
node tools/canaveral/visit-check.mjs
```

Para repetir en dispositivo con la compilación instrumentada, servir `work/bench` mediante `localViewer('bench',{gzip:true})` de `tools/canaveral/local.mjs`, reenviar el puerto de pruebas por USB y fijar Ultra, tiempo despejado y 1 de febrero de 2026 a las 12:30 UTC antes de cargar `?delibes` o `?escaparate`. Los datos quedan en `window.result`. Calcular los intervalos desde el tercer elemento de `samples` hasta el mapa, como en `metrics.js`. Los controles automatizados de esta copia se guardan en `work/results/thorRoom88` y `work/results/thorGlass88`. Para comparar con P3-87 hace falta conservar su compilación local con NB1.

## P3-87 · N01 · Comparación integrada local

Serie N00 sobre 57a1c827. Mismas 12 cámaras, orientación, búfer de 960 × 540 y tienda activa en cada parada. 281 dibujos más el mapa por pasada. Chrome 159 y Radeon 8060S en Ultra. Para aislar costes, una repetición por condición y variante en localhost, sin capturas. Datos diurnos con caché de red caliente. El p95 y el p99 son intervalos del bucle de prueba, no tiempos de GPU.

| Variante | Llamadas medias | Triángulos medios | p95 | p99 | Peor intervalo tras arranque |
|---|---:|---:|---:|---:|---:|
| Base | 148,71 | 968 546 | 8,7 ms | 21,5 ms | 125 ms |
| Solo sombra | 150,72 | 989 802 | 8,6 ms | 26,6 ms | 148 ms |
| Solo expositor | 149,62 | 969 419 | 8,6 ms | 21,6 ms | 120 ms |
| Conjunto | 151,63 | 990 676 | 8,6 ms | 21,7 ms | 116 ms |

Con red fría, primera imagen enviada a los 4,95 s en la base y 6,49 s con ambas mejoras. En esa misma serie el peor intervalo tras el arranque pasó de 181 a 223 ms. La nueva compilación de medición transfiere 2 099 bytes adicionales con gzip. La variabilidad, la compilación inicial y los saltos impiden concluir que se conserva la fluidez. Contrastar con la prueba de GPU de A y repetir en sesiones largas y sin actividad concurrente.

Pruebas privadas en work/results con SERIES n00, na1, nb1 y n01, más n00lluvia y n01lluvia. Las compilaciones instrumentadas tienen identificadores bb7a3d343d0c41ee (base), b08567140a71cc3d (A) y b23dc48f48539220 (B y conjunto, alternando el parámetro). Para repetir la comparación histórica, partir de la base con las modificaciones de bench.mjs, route.js, measure.js y la llamada a bench.next en viewer.js. Añadir daylight.js y near-shadow.js para A, hardware-room.js y drill-display.js para B. En el visor integrado, al quitar `?na1` se conserva el nuevo expositor.

Comparador privado work/results/delibes87.html, 12 encuadres con tres variantes de día y de noche más el conjunto con lluvia a ambas horas. 96 pares abiertos en Chrome. Las sombras del banco se definen mejor y se distinguen los taladros desde la acera. Siguen planos el interior y la iluminación de los estantes. Mantener el expositor en el piloto local. Pendiente NA1b antes de activar la sombra de forma general.

## P3-87 · Resultado de NB1 en la copia B

Chrome, Ultra a 1 440 × 900. Catorce parejas de imágenes, de frente, en oblicua, llegada, umbral y pasillo. El material se comparte con la sala. El mueble aprovecha el lote de cajas. El nivel cercano añade 2 616 triángulos de detalle y el lejano 288, con umbral de 7 m e histéresis. La parte estática pasa de 136 cajas a 96. Ambos niveles quedan residentes al crear la habitación.

| Primera proyección de Ferrokey a 1 024 × 512 | Llamadas | Triángulos |
|---|---:|---:|
| Base 57a1c827 | 20 | 96 356 |
| Expositor nuevo, cerca | 22 | 98 492 |
| Expositor nuevo a 11 m | 21 | 96 164 |

Coste de la proyección cuando se regenera, no del fotograma completo. El HTML de B crece 2 662 bytes sin comprimir. Se compararon 120 132 puntos de colisión, con puerta abierta y cerrada, sin diferencias. Paso libre central hasta 13,6 m. Queda por medir la residencia al viajar por varios locales.

## P3-87 · Resultados de NA1 en la copia A

Mapa de 2 048² para 48 m, 2,34 cm por muestra frente a 6,35 cm en los 260 m del original de 4 096². Mezcla de 10 a 15 m, recentrado a 8 m sobre los ejes de sombra. Se limita al sol en Ultra y a equipos con textura máxima de al menos 4 096. Sin segundo pase nocturno, en Bajo o Alto. La ferretería, avenida, lateral, pasaje y mapa nocturnos coincidieron en RGB en el ensayo de A.

| Chrome, Radeon 8060S, Ultra, 1 280 × 720, orden ABBA | Control | NA1 |
|---|---:|---:|
| Dibujos con actualización de sombra sobre 241 | 7 | 35 |
| Llamadas medias por dibujo | 243,96 | 264,15 |
| Triángulos medios | 1 398 671 | 1 616 853 |
| Mediana GPU | 3,74 ms | 3,95 ms |
| p95 GPU | 6,72 ms | 7,89 ms |
| p95 CPU | 10,1 ms | 12,1 ms |

Prueba independiente de N00. Recorrido acelerado del visor de medición con `?steps=24&gpu` y la misma URL añadiendo `&na1`. La primera versión con umbral de 4 m actualizaba sombras en 95 dibujos. A verificó tres posiciones solares y 3 000 pasos sintéticos en CPU. Pendiente verificar estabilidad subpíxel en movimiento en GPU.

En la AYN Thor física, Ultra a 1 921 × 897, 240 intervalos por variante de día sin primer dibujo ni mapa. La cadencia del bucle pasó de 48,71 a 47,15 FPS y el p95 de 32,0 a 33,5 ms. Una pasada corta por variante. No equivale al conteo del compositor de la comparación externa de Noosa. Sin ensayo térmico. La siguiente prueba NA1b debe medir el descarte de objetos fuera de la sombra cercana sin perder proyectores que estén fuera de cámara.

## P3-87 · N00 · Serie común de Delibes

Usar Node y Chrome [como en el entorno local](ENVIRONMENT.md). Desde la raíz en PowerShell, elegir un nombre distinto por compilación. Se genera work/bench con los mismos datos, opciones de escena y tráfico que la versión de Pages, más instrumentación local. La publicación normal no activa el banco.

```powershell
npm.cmd run build:canaveral -- --bench
$env:QUALITY = '3'
$env:SERIES = 'delibes-control'
$env:WEATHER = 'clear'
$env:RUNS = '3'
node tools/canaveral/bench.mjs --delibes --gzip --capture
node tools/canaveral/bench.mjs --delibes --gzip
node tools/canaveral/report.mjs work/results/delibes-control/desktop-3
```

Para la variante de sombra añadir `--na1` a los dos comandos de bench y cambiar SERIES. Para lluvia repetir en otra carpeta con WEATHER en rain. Añadir `--dusk` para el ocaso y `--touch` para pantalla táctil emulada. Guardar aparte las series con instrumentos de GPU y las físicas. El informe general sirve por carpeta, su auditoría `--r01` corresponde al recorrido anterior de once cámaras.

La serie `--delibes` fija 12 vistas y termina en el mapa. Compara Delibes 25, pasaje, Casa Elías, Loterías, oblicua, sombra de banco y árbol, expositor, frente, pasillo, izquierda, derecha y regreso. Cada vista se conserva 12 dibujos. Para entrar y salir se invoca el movimiento de la tienda a pasos fijos de 0,1 m con la misma corrección de velocidad interior que en el paseo. Se comprueba el identificador de la tienda en cada parada y se guarda el tamaño del búfer por fotograma. El tráfico se fija al primer segundo. La meteorología y la exposición pueden variar. Los saltos entre posiciones sirven para detectar costes de cambio de escena. Esta serie no sustituye al paseo continuo, la prueba de teclado ni la medición de pantalla en el dispositivo.

Comparar los tiempos de las pasadas sin capturas. En cada fichero cold o warm, excluir el primer intervalo y separar el regreso al mapa según walkIntervals de metrics.js. Considerar también el arranque por separado. El tiempo first termina al enviar el primer dibujo, antes de confirmar la presentación física. La caché se refiere a la red del navegador, no garantiza compilación de shaders en frío. Para comparar llamadas y triángulos, tomar las muestras de paseo sin el mapa, incluyendo la preparación de sombras y escaparates.

N00 sobre 57a1c827 con instrumentación. Chrome en Radeon 8060S, Ultra, 960 × 540, una repetición por condición, gzip en localhost. La entrega de día con red fría registró 5 657 291 bytes. El primer dibujo terminó en 4,95 s y el peor intervalo tras el arranque fue 181 ms. En caliente el peor intervalo fue 125 ms. Revisar la primera llegada al pasaje antes de aumentar el coste. No extrapolar a Android ni considerar estos datos una prueba de estabilidad.

## P3-80 · 02/01/2027 · Pruebas locales posteriores a PUB-03

Chrome Android 13 en la AYN Thor por USB, Alto fijo, lienzo de 1666 × 778. Cuatro intervalos de 12 segundos con 3 de estabilización cada uno. Demanda histórica de 1 402 veh/h, 18/11/2026 a las 18 h. Medición temporal con work/thor80.mjs, cerrada tras la prueba.

| Destino | FPS | p95 |
|---|---:|---:|
| Portal | 60,05 | 16,7 ms |
| Tráfico | 60,06 | 16,8 ms |
| Casa Elías | 60,07 | 16,8 ms |
| Giro de Escobar | 60,06 | 16,8 ms |

Cero intervalos de requestAnimationFrame mayores de 25 ms. No son mediciones de GPU ni una prueba térmica larga. En Chrome de escritorio, capturas de la curva y de los dos clientes durante sus visitas a los cuatro locales desde el escaparate y desde el interior, forzando tiempos de simulación con herramientas de diagnóstico en work. Las cuatro posiciones de parada quedan libres de colisión con los muebles.

Desde la raíz, `node --test tools/canaveral/flow.test.js` comprueba la continuidad del giro, la espera ante el jugador, distancia con el bus y las estancias de los dos clientes. Prueba exploratoria local en work/stress80.mjs, 30 min simulados con salidas de prueba de autobús cada 36 s. Con 1 402 veh/h de referencia se observaron 1 394,4 veh/h en u = 0 durante los últimos 25 minutos. La muestra de demanda de 2 000 alcanzó el límite de 64 coches y 1 519,2 veh/h. Estos ensayos no validan los porcentajes de giro reales.

## P3-79 · 02/01/2027 · Movilidad y sensor

Chrome de escritorio recibió HTTP 200 y mostró 640 veh/h con sello de las 12 h 50. Al fijar 18/11/2026 a las 03 h y a las 18 h cambió a 31 y 1 402 veh/h. Al pulsar Ahora recuperó la lectura. Comprobada también la ruta histórica sin DNS. En la Thor por USB, Android 13, Chrome y Alto a 1666 × 778, se midieron tres ventanas de 12 s tras 3 s de estabilización cada una.

| Vista | Referencia | FPS | p95 |
|---|---|---:|---:|
| Portal | 800 veh/h · sensor a las 12 h 55 | 60,04 | 16,7 ms |
| Tráfico | 1 402 veh/h · histórico | 60,04 | 16,7 ms |
| Casa Elías | 1 402 veh/h · histórico | 60,05 | 16,8 ms |

Cero intervalos de requestAnimationFrame mayores de 25 ms. La muestra histórica mide el cambio de demanda sin esperar a estabilizar toda la cola. La sonda temporal de work/thor79.mjs se cerró. No sustituye a media hora física con control térmico.

En Node, `node --test tools/canaveral/flow.test.js` simula 30 minutos con pasos de 50 ms, sin autobuses en la prueba de caudal. Durante los últimos 25 minutos se contaron los coches que cruzan u=0, ambos sentidos. Para una demanda de 1 402 veh/h se observaron 1 392 veh/h y hasta 40 coches activos. En la exploración adicional con 2 000 veh/h el modelo se saturó cerca de 1 392. No extrapolar por encima ni tomar la referencia como capacidad medida. Los dos itinerarios pasaron por los cinco destinos. Comprobados el cierre de entradas a cero y la salida de los vehículos ya presentes.

## P3-77 · 02/01/2027 · Prueba A/B en AYN Thor

Chrome Android 13 por USB. Perfil Alto fijo, lienzo de 1666 × 778. A es el HTML de P3-76 conservado antes de editar. B incluye los dos peatones y el revelado solar, previo a solapar la carga y añadir el destino de menú. Orden A-B-B-A, sin contar un arranque previo interrumpido. Cada visita dejó 2,4 s de estabilización y contó intervalos de requestAnimationFrame durante 6 s. Fecha simulada 02/01/2027. La cámara de diagnóstico de Casa Elías se situó en coordenadas locales (21, 46), rumbo π + 0,601. El acceso del menú queda más cerca en la acera y en ángulo.

| Escena | FPS A1 / A2 | FPS B1 / B2 | Peor p95 de las cuatro |
|---|---|---|---|
| Casa Elías, 13 h 30 | 60,06 / 60,08 | 60,07 / 60,07 | 16,8 ms |
| Tráfico, 13 h 30 | 60,07 / 60,08 | 60,08 / 60,08 | 16,8 ms |
| Casa Elías, 23 h con lluvia | 60,07 / 60,07 | 60,08 / 60,08 | 16,8 ms |

Cero intervalos por encima de 25 ms en los 12 tramos. Es cadencia del navegador limitada por refresco, no tiempo GPU ni prueba térmica. Sin incluir cambios de escena, descarga o compilación. HTML final de 7 829 513 a 8 674 259 bytes. Con gzip local de Node de 5 067 502 a 5 632 159 bytes, +564 657. Aún falta medir la entrega real y el arranque en frío.

Reproducción local · npm run build:canaveral y node tools/canaveral/visit-check.mjs. Para el cruce determinista ejecutar node tools/canaveral/preview.mjs --bench --assets --traffic y en PowerShell `$env:SERIES='cruce77'; $env:RUNS='1'; node tools/canaveral/bench.mjs --capture --crossing`. Revisadas vistas de día y noche durante el paso. La comparación física usó una sonda temporal en work/ab77.mjs y las últimas doce filas de work/ab77.log, fuera del repositorio. Antes de repetir conservar ambas compilaciones y reproducir los encuadres descritos. [Investigación y límites](GRAFICOS.md).

## P3-76 · 02/01/2027 · AYN Thor física

Android 13, Chrome, 980 × 457 CSS, DPR 2,306, calidad automática de Medio a Ultra. Compilación local por ADB reverse. Seis intervalos seguidos de seis segundos contando callbacks de requestAnimationFrame con página visible. En cada fachada avanzar con W para el intervalo siguiente.

| Escena | FPS medios |
|---|---:|
| Acera de Ferrokey | 60,1 |
| Entrada y sala de Ferrokey | 58,6 |
| Acera de Loterías | 59,8 |
| Entrada y sala de Loterías | 56,6 |
| Tráfico en Miguel Delibes | 60,1 |
| Mismo destino con lluvia a las 23 h | 60,0 |

Muestra breve. Falta medir tiempos de cuadro, memoria y temperatura en sesiones largas y contrastar la caída nocturna histórica. Chrome entregó seis ejes sin asignación y 17 botones. El usuario confirmó el giro tras corregir el filtro. Se cerró la instrumentación temporal.

Escritorio · npm run build:canaveral y node tools/canaveral/visit-check.mjs. Entrada y salida andando en 14 de 14, sin errores. Capturas en work/visitas. Comparación de noche frontal y oblicua con node tools/canaveral/compare25.mjs ../MappeoBarrio/captures comercios-vidrio frente angulo farmacia galerna redpiso-caprichos casa-elias.

## P3-75 · 02/01/2027 · Configuración para Pages

Tras `npm run build:canaveral`, ejecutar por separado `node tools/canaveral/visit-check.mjs` y `node tools/canaveral/visit-check.mjs --touch`. Chrome en este equipo. Medias de intervalos de requestAnimationFrame de tres segundos con cámara quieta tras el acceso. Ejecución local sin medir red, uso sostenido ni picos al compilar. Capturas en work/visitas.

| Prueba | Escritorio 1280 × 720 Ultra | Táctil emulado 390 × 844 DPR 2 Medio |
|---|---:|---:|
| Primer paso, calle, interior de Ferrokey y avenida | 120 FPS | 120 FPS |
| Lluvia a las 23 h | 119,7 FPS | 120 FPS |

En ambos casos se comprobó el cruce andando y el regreso en Ferrokey. Acceso asistido y salida en los 14 locales de escritorio y en Ferrokey y Loterías con pulsaciones táctiles emuladas. Sin errores registrados en las dos ejecuciones. Tráfico visible desde la mediana en capturas sucesivas. El perfil automático y el equipo limitan la comparación con otros dispositivos. Repetir con teléfono físico y Safari antes de cerrar R01.

## Lectura rápida al cierre del 2 de enero de 2027

- **Referencia HTTP con compresión**. Serie hojas-control, 4 158 547 B en frío. De día 157,11 llamadas por fotograma a pie en escritorio frente a 204,60 en la referencia inicial. Cambiaron la compilación, la entrega y los recursos. Para aislar cada mejora, consultar las parejas de cada apartado.
- **Estabilidad**. En cuatro pasadas de media hora, 1 439 de 1 440 ventanas de cinco segundos alcanzaron 30 FPS. Una cayó a 8,8 FPS de noche en escritorio. La repetición instrumentada no la reprodujo. Toda la evidencia procede del mismo ordenador. La serie larga en móvil físico sigue pendiente.
- **Entrega local**. Paseo de 7 181 019 B y medición de 6 553 653 B en los HTML finales. Las cifras de apartados anteriores corresponden a sus revisiones. Los guiones auxiliares bajo `work` y los datos generados permanecen en la copia de trabajo, fuera del control de versiones.


## Guía de la copia A

Los dos HTML autónomos de la copia local se abren con un navegador con WebGL2. La carpeta `work` está excluida de Git. Para regenerarlos, usar Node 22, las dependencias del repositorio y el [entorno de geografía](ENVIRONMENT.md). Se necesita Pillow con soporte de escritura DDS y WebP. Los comandos con Python suponen ese entorno activado.

| Objetivo | Ruta bajo `work` | Uso |
|---|---|---|
| Explorar el piloto | `portable/index.html` | Abrir el mapa, entrar a pie y usar el panel de hora para el tiempo y los autobuses |
| Medir sin consola | `field-portable/index.html` | Esperar el regreso al mapa, indicar el dispositivo y guardar el JSON. Elegir noche o una prueba de duración si procede |
| Medir transferencia y caché | `bench/index.html` | Usar `bench.mjs`, que abre un servidor temporal en bucle local |
| Comparar capturas | `results/<serie>/<equipo>` | Usar carpetas distintas por compilación. Excluir las capturas del análisis de tiempo |

### Preparar las dos versiones autónomas

```powershell
python tools/canaveral/paving-bc1.py 512
python tools/canaveral/leaf-strip.py
node tools/canaveral/preview.mjs --field --portable --small-webp --leaf-strip --stream --volume --prewarm --map-warm
```

Solo para la demostración con franja exterior, meteorología, tráfico y transporte, se necesitan además `work/atlas/mdt.tif`, `work/atlas/boundary.json` y `work/canaveral/crtm.zip` de la edición indicada en el apartado de transporte. La demostración incorpora la atribución. No distribuye el ZIP de origen.

```powershell
python tools/canaveral/rim.py
python tools/canaveral/transit.py
node tools/canaveral/preview.mjs --portable --small-webp --leaf-strip --stream --volume --prewarm --map-warm --rim --wet-reflections --transit
```

### Comparar una variante por HTTP

En una sesión PowerShell nueva, usar un nombre de serie sin resultados previos. El comando de informe comprueba la cobertura de cada carpeta por separado. El acceso desde otro dispositivo requiere un entorno de prueba autorizado. Este servidor se limita al equipo local.

```powershell
$env:SERIES='revision'
node tools/canaveral/preview.mjs --bench --small-webp --leaf-strip --stream --volume --prewarm --map-warm
node tools/canaveral/bench.mjs --fresh --gzip
$env:DPR='2'
node tools/canaveral/bench.mjs --fresh --gzip --touch
node tools/canaveral/report.mjs --r01 work/results/revision/desktop-1 work/results/revision/touch-1-dpr2
```

`--sustain` ejecuta dos minutos por franja. `--half-hour` recorre quince vueltas por franja y añade `-30min` a la carpeta del equipo. Usar `report.mjs` sin `--r01` para estas pruebas. El intervalo de compilación inicial se informa aparte. En el recorrido continuo la última cámara marca el final de la medición. La apertura del mapa queda fuera. En media hora se conservan 360 ventanas de cinco segundos, el primer dibujo, la salida, la llegada y el mapa. La estadística de memoria procede de muestras del navegador, puede estar redondeada y excluye la memoria gráfica.

**Estado de la evidencia**. Las series de escritorio y táctil simulado usan el mismo ordenador. La validación en teléfono físico sigue abierta. Las comparaciones siguientes son históricas, con las opciones y la revisión descritas en cada apartado. No se deben sumar ahorros de series diferentes.

## Referencia inicial sin opciones de optimización


Desde la raíz, con las dependencias de desarrollo y Chrome instalado, en PowerShell:

```powershell
$env:SERIES='r01'
node tools/canaveral/preview.mjs --bench
node tools/canaveral/bench.mjs --capture
node tools/canaveral/bench.mjs
node tools/canaveral/bench.mjs --touch
node tools/canaveral/report.mjs work/results/r01/desktop-1 work/results/r01/touch-1
```

El visor de prueba vive en work/bench. El servidor escucha en bucle local durante la prueba. Las capturas son independientes y sus tiempos se excluyen. Cambiar SERIES al ensayar otra variante. RUNS controla las parejas por franja (3), STEPS los fotogramas por tramo (12) y QUALITY el perfil fijo (1, Medio). Las salidas JSON y PNG quedan en work/results, fuera de Git.

[Recorrido](../../tools/canaveral/route.js) del 1 de febrero de 2026 a las 13:30 y 22:30 de Madrid. Empieza en Ferrokey mirando a la avenida. Frente y oblicua apuntan al 25. Cruce y pasaje llevan al bloque de bandas. Delibes, vial e Imperio usan las cámaras y fotos de [survey.json](../../tools/canaveral/survey.json), que corresponden a ese otro bloque. Vuelta, salida, regreso y mapa completan la prueba. Se interpola por fotograma y se ejecutan las colisiones del visor. Las distancias por paso varían. Es una secuencia acelerada de cámaras, sin equivalencia con una marcha a velocidad real.

Un contexto nuevo por pareja y segunda navegación en otra pestaña del mismo contexto. Se comparte proceso y controlador gráfico. Comprobar siempre los bytes efectivos. El arranque abre directamente a pie en ambos formatos. Primer envío incluye el trabajo síncrono del primer dibujo. El primer intervalo se guarda aparte. FPS, p99 y máximo se calculan sobre los siguientes 120 intervalos de inicio a inicio, hasta iniciar el mapa. Las llamadas, sombras, efectos y miles de triángulos son medias de los fotogramas de paseo tras el inicial. Mapa incluye todos los dibujos al cambiar de modo. La tabla resume las medianas de cada columna entre pasadas.

Cada JSON separa el inicio de geometría, iluminación y preparación, tiempos de CPU de las llamadas WebGL de compilación, enlace y consulta de programas, llamadas y triángulos por origen y pasada, posición corregida, programas, geometrías, texturas y muestras de heap JS. La compilación asíncrona de GPU puede continuar tras esas llamadas. El máximo muestreado de heap excluye la memoria gráfica y puede preceder a una recolección de basura. No mide la memoria total del proceso.

Equipo de referencia local del 2 de enero de 2027 · Windows, Ryzen AI MAX+ 395, Radeon 8060S D3D11, Chrome 159.0.8154.113. Escritorio 960 × 540 y emulación táctil 390 × 844, ambos DPR 1. **Falta repetir la serie en móvil físico** para validar 30 FPS sostenidos, memoria y temperatura.

## Referencia R01

Tres pares por fila de equipo y franja en work/results/r01. Primer envío, p99 y peor intervalo en ms. La página transfirió 13,72 MB en ambas visitas. Hubo 18 llamadas de efectos por fotograma. La media de sombras incluye las actualizaciones esporádicas de la caché.

| Formato | Luz | Visita | Primer envío | FPS | p99 | Peor | Llamadas | Sombras | Miles de triángulos | Heap máximo MB | Heap mapa MB |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Escritorio | Día | Primera | 2403 | 110,75 | 22,5 | 63,1 | 204,60 | 10,33 | 1240 | 368 | 352 |
| Escritorio | Día | Segunda | 2432 | 113,07 | 21,9 | 60,5 | 204,60 | 10,33 | 1240 | 387 | 373 |
| Escritorio | Noche | Primera | 2358 | 113,18 | 21,4 | 57,4 | 204,88 | 10,62 | 1240 | 376 | 357 |
| Escritorio | Noche | Segunda | 2359 | 113,19 | 20,7 | 53,8 | 204,88 | 10,62 | 1240 | 375 | 351 |
| Táctil simulado | Día | Primera | 2403 | 113,02 | 29,9 | 41,7 | 131,78 | 10,33 | 1071 | 380 | 376 |
| Táctil simulado | Día | Segunda | 2369 | 114,14 | 26,5 | 36,9 | 131,78 | 10,33 | 1071 | 377 | 353 |
| Táctil simulado | Noche | Primera | 2355 | 113,42 | 26,0 | 38,9 | 132,06 | 10,62 | 1071 | 387 | 387 |
| Táctil simulado | Noche | Segunda | 2357 | 113,71 | 25,5 | 37,5 | 132,06 | 10,62 | 1071 | 374 | 368 |

La primera navegación del proceso alcanzó 5675 ms hasta el primer envío y un peor intervalo posterior de 436 ms en escritorio. La mediana de tres contextos atenúa este coste. En la primera repetición diurna de escritorio en caliente hubo 162 llamadas a compileShader, 81 enlaces y 243 consultas de programa (12,6 ms en consultas).

## R07 · Comparación de lotes

Medio, escritorio. En work/results/r07 se agruparon techos y paredes por sector de 128 m y material conservando las extrusiones para el plano. work/results/multi usó la misma división con BatchedMesh y descarte por objeto en WebGL2. Para repetir esa variante usar otra SERIES y añadir --multi al comando bench.mjs. Ambas comparaciones preceden al ajuste de sombras y mapa de r07b.

| Serie | Día, llamadas | Noche, llamadas | Día, miles de triángulos | Día, p99 primera visita | Noche, p99 primera visita |
| --- | ---: | ---: | ---: | ---: | ---: |
| r01 | 204,60 | 204,88 | 1239,98 | 22,5 | 21,4 |
| r07 | 155,28 | 155,15 | 1240,50 | 23,6 | 21,4 |
| multi | 154,51 | 154,35 | 1239,98 | 25,8 | 28,6 |

Se conserva la fusión estática. La diferencia de menos de una llamada por fotograma y unos 520 triángulos no justifica cambiar el método para estas extrusiones. Los tiempos dependen también de la actividad del equipo. No se acredita una subida sostenida de FPS.

En r07b, la cámara usa el prefijo visible de las instancias y la pasada solar incluye el resto de proyectores. Comparando las capturas diurnas de r07 y r07b, los seis fotogramas de actualización solar conservan idénticos recuentos de triángulos de sombra. Ferrokey baja de 2.387.650 a 1.965.468 triángulos totales. El retorno al mapa pasa de 225 a 143 llamadas al suprimir el segundo dibujo provocado por OrbitControls. Los reflejos del cristal se aproximan en el shader del visor y carecen de una lista de dibujo independiente.

En escritorio, r07b da 154,97 llamadas y 1.219.030 triángulos diurnos, 154,84 y 1.219.010 nocturnos. Con pantalla táctil simulada quedan 110,25 y 110,13 llamadas respectivamente. p99 de primera visita diurna de 23,0 y 24,2 ms.

## R08 · Recursos locales

Compilar con `node tools/canaveral/preview.mjs --bench --assets` y repetir el protocolo con SERIES r08. Para servir por HTTP sin instrumentación usar --assets a secas y la carpeta work/split. El HTML de --pages conserva el funcionamiento autónomo por file://. Con --compact se reducen las capas del pavimento a 512 × 512 al decodificar. Se conserva la descarga WebP original. A 1024 × 1024 se usan 44 MiB de datos RGBA para 11 capas y a 512 × 512 se usan 11 MiB, antes de mipmaps. Se omite la normal de desgaste, que el shader no consulta.

El empaquetador verifica 72 cabeceras y todas las secciones tras leer con unpack. El distrito en gzip pasa de 1.435.963 a 1.002.485 bytes. Chrome registró 10.718.160 bytes transferidos en la primera visita, frente a 13.715.148 en R01. En la segunda solo quedan 300 bytes del icono solicitado por el navegador. Caché de prueba de una hora para HTML y un año para recursos con huella de contenido. Servidor de bucle local sin compresión HTTP adicional. El tiempo de arranque también depende de la preparación gráfica.

En escritorio de día, el máximo de heap muestreado en primera visita pasó de 387 MB (r07b) a 356 MB (r08), y al volver al mapa de 362 a 340 MB. El primer envío pasó de 2400 a 2702 ms. En la segunda visita fue de 2385 y 2364 ms respectivamente. La reducción de transferencia no garantiza menos tiempo hasta caminar.

En táctil simulado diurno con --compact, primera visita, el máximo pasó de 347 MB a 322 MB y el mapa de 319 a 222 MB. Los 33 MiB de diferencia entre los dos tamaños del atlas explican solo una parte de la variación del heap, sensible al momento de recogida de basura. Se mantiene la opción experimental. El contexto WebGL anunció S3TC y S3TC sRGB. No se hallaron toktx, ktx o basisu en PATH. Falta comparar un atlas KTX2 y comprobar ASTC en hardware compatible.

## R09 · Preparación en segundo plano

Compilar con `node tools/canaveral/preview.mjs --bench --assets --stream`. La serie r09 probó el detalle por celdas. La serie r09b además descomprime el distrito y prepara sus 72 paquetes en un Worker mientras se decodifican pavimentos. Comprobar la marca worker en stages. La marca district indica el camino de reserva. Los volúmenes base y las colisiones quedan residentes. Se priorizan las piezas de detalle próximas y delante del observador, con una incorporación por actualización. El regreso al mapa libera los lotes y termina el Worker de detalle.

En escritorio diurno de primera visita, r08, r09 y r09b dieron p99 de 22,5, 16,1 y 16,7 ms. Los primeros envíos se hicieron a 2702, 2296 y 2232 ms. La geometría diferida puede aparecer después del primer dibujo. No extrapolar a móvil.

Para forzar viajes rápidos, usar RUNS=1, SERIES=saltos y `node tools/canaveral/bench.mjs --jumps`. Cuatro ciclos por navegación, con giro completo y retorno a Ferrokey. En las cuatro navegaciones se enviaron 17 tareas de detalle, se cancelaron 5 y se instalaron y liberaron 12 por navegación. Las cuatro vueltas diurnas mostraron 299 geometrías y 75 texturas en cada vuelta. El peor intervalo fue 773 ms al inicio del proceso y 151–157 ms en las otras tres pruebas. Sigue habiendo pausas al viajar. Para aislar el heap retenido añadir --gc en una ejecución aparte, que fuerza recolecciones y queda excluida del informe de tiempos.

La prueba --jumps --gc reveló una retención temporal de 1.585.628 bytes por vuelta en backingStorageSize. El historial de movimiento de Volta conservaba las matrices hasta 240 fotogramas. Al retirar un lote destruido del historial, work/results/libera muestra 190.909.782, 190.910.358, 190.910.358 y 190.910.358 bytes de día. De noche también hay solo 576 bytes de diferencia entre la primera y la última muestra. El heap JS usado aumenta unos 0,46 MB en cuatro vueltas, incluyendo la acumulación de las muestras del banco. Esta comprobación acotada no sustituye una sesión larga.

## G-B3 · Suelo y siluetas

El paseo divide los índices exteriores del terreno en sectores de 512 m. Comparte posiciones, normales e índices con el mapa y conserva intacto el tramo del piloto. La serie terreno frente a r09b reduce de 1.178.830 a 940.550 los triángulos medios de día. Aumenta de 154,77 a 167,94 las llamadas. p99 de primera visita de 16,7 a 16,4 ms.

Con --horizon se usan las siluetas de los bloques registrados detrás de la niebla y se ajusta el alcance de detalle a resolución, campo visual y perfil. Umbrales de entrada y salida separados 45 m. --dither añade un tramado a los últimos 24 m y se deja como comparación. En escritorio ambas opciones dieron 173,47 llamadas y 959.980 triángulos medios de día (series horizonte y trama). No se acredita ventaja estable del tramado.

Con el entorno de geografía de [ENVIRONMENT](ENVIRONMENT.md), work/atlas/mdt.tif y work/atlas/boundary.json:

```powershell
& .\work\geo\Scripts\python.exe -B tools/canaveral/rim.py
node tools/canaveral/preview.mjs --bench --stream --horizon --rim
$env:SERIES='franja'
node tools/canaveral/bench.mjs --capture --limits
```

La franja exterior de 88 m procede del MDT05 y ocupa 440.070 bytes gzip. Se verifican el área recortada y los 4472 vértices de costura. Los ocho encuadres por franja horaria en work/results/franja/desktop-1 miran dentro y fuera desde los cuatro extremos. Sin corrección de posición por colisión. La franja es solo fondo. El mapa y la selección se limitan al municipio. Las carreteras terminan en su recorte anterior. No se han inventado edificios exteriores.

## R10 · Visibilidad

Series franja, volumen y muros con --bench --stream --horizon --rim, añadiendo --volume o --walls en las dos últimas. En escritorio de día pasaron de 178,43 a 175,98 y 174,93 llamadas y de 967.060 a 940.260 y 937.730 triángulos. p99 diurno en segunda visita de 19,3, 15,8 y 16,6 ms. Las variantes son optativas. La comprobación de muros exige que un único triángulo opaco cubra por completo la caja del receptor y esté delante de ella. Solo ahorra una llamada adicional por fotograma y queda como ensayo. Se evitan descartes de proyectores de sombras.

Para comparar imágenes sin variación en la llegada del detalle, compilar con --bench --rim --horizon sin --stream y con la opción de visibilidad correspondiente. Usar SERIES vista-base, vista-volume y vista-walls. Repetir `node tools/canaveral/bench.mjs --capture --sight` y ejecutar:

```powershell
& .\work\geo\Scripts\python.exe -B tools/canaveral/compare-frames.py work/results/vista-base/desktop-1 work/results/vista-volume/desktop-1 work/results/vista-walls/desktop-1
```

Las 14 capturas de cada variante fueron idénticas píxel a píxel a la referencia en avenida, lateral, pasaje, patio, dos cubiertas y mapa de día y noche. Igual suma de triángulos de sombra, 3.561.662 de día y 3.536.732 de noche. Las cámaras de diagnóstico fijan altura y tráfico y omiten la resolución de colisiones para no desplazar las vistas altas.

## R12 · Luz indirecta

Compilar --bench --assets sin y con --probes. Repetir `node tools/canaveral/bench.mjs --capture --sight --dusk` con SERIES luz-base y sondas2. Desde R12 la serie sight también incluye el acceso de Ferrokey y el punto de portal de Imperio Argentina junto a su cierre exterior. Ocaso a las 18:30 de Madrid, elevación solar de 0,09°. Comparar con:

```powershell
& .\work\geo\Scripts\python.exe -B tools/canaveral/compare-frames.py --light work/results/luz-base/desktop-1 work/results/sondas2/desktop-1
```

La variante calcula en la carga 100 × 100 sondas de apertura al cielo sobre el piloto. Cuatro canales a 0, 4, 10 y 20 m de altura, una textura adicional de 40.000 bytes antes de sobrecostes de GPU. Interpola la apertura por altura y el color del rebote entre noche, ocaso y día. Reduce el rebote junto a obstáculos conservando la luz directa y la decisión de cada ventana.

Luma de pantalla del 50 % central en ambos ejes, escala 0–255. De noche la referencia, la primera variante y el ajuste cálido dieron 54,88 / 44,49 / 52,09 en Ferrokey, 47,87 / 40,65 / 45,41 en el pasaje y 35,71 / 26,47 / 31,32 en el cierre de Imperio. En el pasaje de día pasó de 81,30 a 80,69. En el ocaso pasó de 82,95 a 82,25. El ajuste cálido evita parte de la pérdida de lectura nocturna. Falta referencia radiométrica para atribuir el cambio a una reducción real de fugas. No cambiar el comportamiento predeterminado.

## G-D2 · Meteorología y sonido

Compilar `node tools/canaveral/preview.mjs --pages --weather`. Abrir work/pages/index.html y usar el reloj del paseo. Despejado, nublado, niebla y lluvia son simulaciones locales. El reloj solar sigue controlando el anochecer. Se probaron los cuatro estados, el paso a las 22:30 y el retorno al mapa y al paseo en Chrome 960 × 540 y 390 × 844 táctil simulado. Evidencia en work/{desktop,mobile}-{clear,cloudy,fog,rain,panel,night,map,back}.png.

El sonido requiere marcar la casilla. Las recetas de Volta generan viento y lluvia en un Worker. Comprobados por instrumentación los dos bucles estéreo de 9 s a 24 kHz y 11 s a 32 kHz. Atenuación y filtro en el pasaje, silencio en mapa e interior. Pendiente escucha física. Las farolas se proyectan sobre el suelo del piloto con un campo de 256 × 256 sin resolver la oclusión por cada luminaria.

Para comparar el coste, compilar con --bench --assets --weather y ejecutar bench.mjs con WEATHER=rain y SERIES=lluvia, después WEATHER=clear y SERIES=despejado. Con Medio, la lluvia añade una llamada y 4600 triángulos por fotograma. Capturas de Bajo en work/results/lluvia/touch-0. Para los demás ensayos dejar WEATHER en clear.

## G-D1 · Cruce con prioridad peatonal

Compilar `node tools/canaveral/preview.mjs --bench --assets --traffic`. En PowerShell ejecutar `$env:SERIES='cruce'; node tools/canaveral/bench.mjs --capture --crossing`. Las nueve tomas por hora solar fijan el tiempo de la simulación entre 1 y 38 s, con pasos de 50 ms. Excluirlas del cálculo de rendimiento. En work/results/cruce/desktop-1 se ve el ámbar a 15 s, el coche detenido, el peatón en la calzada a 24 s, el paso despejado a 32 s y la marcha a 38 s. Repetir sin --capture ni --crossing para el paseo habitual. En work/results/trafico, antes de fijar el reloj de diagnóstico, se midieron 171,55 llamadas medias y 955 mil triángulos por fotograma diurno en Medio.

Doce turismos y dos peatones en dos tramos de la avenida con cuatro pasos del paquete local. Las velocidades, la vuelta al inicio de cada tramo y el ciclo de 36 s son simulados. Sin transporte público ni horarios contrastados, sin sombras dinámicas ni faros de circulación. La prueba `node --test tools/canaveral/flow.test.js` incluye cinco ciclos, frenada por el jugador y ocupación prolongada del paso aun con verde para coches. Verificado también --pages --weather --traffic en paseo, mapa y regreso en dos formatos.

## R13 · Sector inmóvil y compatibilidad

Ejecutar `node tools/canaveral/preview.mjs --bench --assets` y luego `node tools/canaveral/sector.mjs`. En Chrome se detiene el paseo en Ferrokey y el pasaje, se copian las mallas opacas enviadas a cámara y se comparan variantes a 960 × 540. Quedan fuera las transparencias, las texturas originales, materiales múltiples, efectos y sombras. El visor sigue en WebGL2. La entrada de este banco se inyecta solo al medir. Salidas PNG y JSON en work/results/sector.

La prueba usa WebGLRenderer, WebGPURenderer en compatibilidad WebGL2 y WebGPU, una variante de color según la normal en TSL, fusión automática de mallas estáticas compatibles y descarte por cajas de 128 triángulos consecutivos. Solo se crea el índice para la cámara inmóvil. No hay jerarquía de detalle ni paginación. Cada variante registra copia, inicialización, compileAsync y primer dibujo por separado, luego 12 fotogramas de calentamiento y 60 observaciones. Se conserva el tiempo de envío y la espera hasta leer un píxel en WebGL2 o completar la cola en WebGPU. Los mecanismos de espera difieren y el orden fijo beneficia a los últimos en las cachés. No usar estos tiempos para predecir FPS del paseo.

El [proyecto ThreeRT](https://github.com/meshy-dev/ThreeRT) distingue la ejecución nativa de la web. En este equipo vulkaninfo enumera Radeon 8060S y RTX 5080, con extensiones de consulta de rayos. Chrome identificó AMD RDNA 3 para WebGPU y Radeon 8060S D3D11 para WebGL2. No hay ejecutable de ThreeRT ni Cargo en PATH. Pendientes el motor nativo, la geometría virtual y la iluminación híbrida. Los ensayos locales usan Three.js.

En WebGL2 la fusión reduce 125 a 51 llamadas en Ferrokey y 110 a 45 en el pasaje. La mediana con espera cambia de 2,4 a 2,3 ms y de 2,0 a 2,1 ms. En el pasaje 5 píxeles cambian más de 8 niveles por canal en al menos un canal. El descarte por cajas reduce 607 362 a 426 266 y 888 046 a 635 347 triángulos, sin cambios de píxeles en WebGL2. La copia y preparación del índice costó en total 73 y 93 ms. Descartada su reconstrucción por fotograma. En WebGPU las medianas de origen y con fusión fueron 4,6 y 4,2 ms en Ferrokey, 4,5 y 4,1 ms en el pasaje. El primer compileAsync de cada cámara pasó de 16 y 15 ms con WebGL2 a 157 y 140 ms con WebGPU. Conservar WebGL2.

## R09 · Primera visita a materiales lejanos

Compilar con --bench --assets --stream y después añadir --prewarm. En cada caso ejecutar `$env:RUNS='1'; node tools/canaveral/bench.mjs --jumps` con SERIES distinta. Las series viajes, previa y previa2 guardan respectivamente el control, solo compileAsync y el ensayo completo. El diagnóstico de saltos registra tiempo de CPU por origen y llamadas WebGL. La suma de los tiempos puede incluir esperas del controlador.

Al girar desde el oeste, la vista entra en contacto por primera vez con los materiales de Delibes. Ensayar un corte a distancia de las fachadas (serie lejos) trasladó la pausa al regreso a Ferrokey y se retiró. Solo compileAsync dejó 521 ms de peor intervalo inicial. Con --prewarm se prepara también una vista de 1 × 1 del piloto en un destino temporal de los mismos formatos. Solo se aplica al arrancar directamente a pie con posprocesado, salvo la compilación, que también se intenta en Bajo. Se fuerza la actualización posterior de las sombras.

Una pareja de navegaciones por franja. De día el coste de CPU del giro bajó de 776 a 4 ms en la primera visita y de 153 a 5 ms en la segunda. El peor intervalo durante el recorrido pasó de 777 a 82 ms y de 153 a 22 ms. El primer envío pasó de 5085 a 5476 ms y de 2127 a 2211 ms. De noche, con proceso ya iniciado, peor intervalo de 166 a 20 ms y de 159 a 17 ms. El primer mapa sigue costando unos 670 ms con el controlador frío y unos 90 ms en caliente. La precarga queda opcional.

En el paseo normal, series calor-antes y calor-despues, el peor intervalo diurno de segunda visita pasó de 60 a 10,6 ms. Las 18 capturas obtenidas con --sight --capture resultan idénticas píxel a píxel, incluido el mapa. No extrapolar al teléfono sin comprobar la presión de memoria.

## R08 · KTX2 nativo con alternativa WebP

El entorno geográfico tiene Pillow 13 con codificación DDS DXT1. Preparar las dos resoluciones con el intérprete de ese entorno. La compilación comprueba la huella de paving.json y recupera todos los bloques de los once mapas con el lector KTX2 incluido en Three.js. Los descriptores siguen el [modelo BC1 de Khronos](https://github.com/KhronosGroup/KTX-Software/blob/main/external/dfdutils/createdfd.c). Color sRGB en seis capas y datos lineales en cinco. No requiere transcodificar Basis durante el paseo.

```powershell
python tools/canaveral/paving-bc1.py 1024
python tools/canaveral/paving-bc1.py 512
node tools/canaveral/preview.mjs --bench --stream --ktx --small-webp
$env:RUNS='1'
$env:SERIES='bc1touch'
node tools/canaveral/bench.mjs --touch
$env:SERIES='fallback'
node tools/canaveral/bench.mjs --touch --no-s3tc
```

Para BC1 a 1024 omitir --small-webp. Para 512 con alternativa WebP original usar --compact en su lugar. --small-webp sin --ktx solo emite los once WebP pequeños, sin construir los KTX2. Usar --floor --capture para las cuatro vistas próximas del suelo y --sight --capture para las generales, siempre en series distintas. La simulación --no-s3tc desactiva el acceso a las extensiones del navegador. Se comprueba que no se descargue ningún KTX2. Las rutas alternativas a 512 terminaron sin errores WebGL.

Primera visita diurna, una pareja por serie, Chrome, Medio. Preparación desde la creación del contexto hasta disponer de los mapas, en paralelo al distrito. Pico y retorno del heap JavaScript en MB decimales. La columna de textura es el tamaño teórico con mipmaps en MiB, sin sobrecoste del controlador.

| Serie | Formato | MB transferidos | Preparación ms | Pico | Mapa | Textura MiB |
|---|---|---:|---:|---:|---:|---:|
| calor-antes | WebP 1024 | 10,76 | 549 | 381 | 356 | 58,67 |
| bc1 | BC1 1024 | 13,98 | 78 | 298 | 234 | 7,33 |
| bc1compact | BC1 512 | 8,21 | 36 | 320 | 320 | 1,83 |
| bc1touch | BC1 512 táctil simulado | 8,21 | 37 | 302 | 210 | 1,83 |
| fallback | WebP 512 táctil simulado | 7,32 | 164 | 320 | 225 | 14,67 |

Segunda visita diurna de 300 bytes en los cinco casos. La recolección de basura introduce variación en el heap. Series suelo-webp1024, suelo-bc11024, suelo-webp512, suelo-bc1512 y suelo-small. Frente al WebP original, diferencia absoluta media diurna por canal sobre 255 de 1,78 junto a la ferretería, 1,29 en el pasaje y 2,20 en el vial con BC1 a 512. Con WebP pequeño, 1,43, 0,89 y 1,23. En la vista general de la ferretería BC1 a 1024 dio 0,27. WebP pequeño ahorra más descarga y BC1 pequeño reduce más el tamaño en GPU. No elegir automáticamente sin medir en el teléfono. Sin cambios en --pages autónomo.

## G-D1 · Transporte de referencia en Miguel Delibes

Fuente de la simulación local de EMT Madrid, datos procesados del [GTFS del 6 de diciembre de 2026](https://crtm.maps.arcgis.com/home/item.html?id=868df0e58fca47e79b942902dffd7da0) · [Powered by CRTM](https://www.crtm.es/). Consultar [condiciones del CRTM](https://www.crtm.es/licencia-de-uso/) y [EMT](https://mobilitylabs.emtmadrid.es/sip/terms-of-use). El archivo de contraste del [Ayuntamiento](https://datos.madrid.es/dataset/900030-0-emt-autobus-gtfs), fechado el 30 de diciembre de 2026, coincide en las cuatro posiciones y las líneas. Solo trae viajes FE para ellas y se excluye del cálculo. No mezclar horarios de ediciones diferentes. Sin información de llegadas en tiempo real.

Guardar el [ZIP de la ficha del CRTM](https://crtm.maps.arcgis.com/sharing/rest/content/items/868df0e58fca47e79b942902dffd7da0/data) en work/canaveral/crtm.zip. El enlace se actualiza. La extracción conserva la fecha de stop_times.txt, la huella del archivo, la fuente y las condiciones. Comprobar la edición antes de comparar o reutilizar. Con Python y pyproj:

```powershell
python tools/canaveral/transit.py
node tools/canaveral/preview.mjs --pages --transit --weather
node tools/canaveral/preview.mjs --bench --transit --assets
$env:SERIES='bus4'
node tools/canaveral/bench.mjs --capture --bus
node tools/canaveral/bench.mjs --capture --bus --touch
node --test tools/canaveral/flow.test.js tools/canaveral/transit.test.js
```

El reloj permite elegir parada. Se extraen 971 pares de referencia de stop_times por viaje entre las paradas 4801 y 51003 hacia El Cañaveral y 4722 y 4803 en sentido contrario. Se aplican calendar y calendar_dates y se considera la madrugada del servicio anterior. Los tiempos orientan la simulación, sin expandir de nuevo frequencies ni garantizar horarios exactos. La fecha manual inicia la animación en el minuto elegido. La lista corresponde al minuto del reloj y no incorpora retrasos de la animación.

Cámaras de 1 a 110 s el 2 de enero de 2027, a partir de las 13:32 y las 02:02 de Madrid. La E5 y la 159 de día, la N6 de noche. Se limitan a un tramo recto con frenada por semáforo, peatón, otro autobús o jugador. El carril, el modelo de 12 m y las detenciones de seis segundos son aproximaciones. En el oeste se ajusta el centro del autobús a la marquesina dibujada en lugar de ocupar el paso de cebra. La entrada y la salida de la simulación se producen en los extremos del tramo. Sin modelar la ruta completa, el embarque ni la señalización de cada parada.

## R01 · Medición sin consola

`node tools/canaveral/preview.mjs --field` genera work/field/index.html autónomo. Abrir en un navegador que permita ejecutar el HTML con WebGL2. La vista previa del gestor de archivos puede no ejecutar JavaScript. El recorrido arranca en Medio a las 13:30 de Madrid. Al terminar se puede elegir tipo de equipo, guardar un JSON, repetir o medir de noche. Las vistas de diagnóstico no se activan en este modo. No se envían resultados. Una pérdida de visibilidad o cambio de tamaño invalida la pasada. Si el navegador no ofrece memoria, se registra como ausente. Desde archivo local no se clasifica la caché ni se estima la transferencia.

Para medir transferencia, compilar con --field --assets y usar el directorio work/field completo en un servidor HTTP local autorizado. Guardar tres pares de primera visita con caché vacía y repetición con la misma caché por franja. Verificar los bytes, registrar equipo, versión, orientación y estado térmico sin datos personales. Conservar los JSON por equipo y compilación en carpetas distintas y ejecutar `node tools/canaveral/report.mjs work/results/field` cambiando la ruta. El informe separa procedencia declarada, resolución, luz y caché. Los JSON incluyen navegador y GPU. La medición de memoria es del heap indicado por el navegador.

Verificado en emulación Chrome 390 × 844 con DPR 2, búfer de 526 × 1139. Dos descargas locales con 120 intervalos válidos, sin URL de navegación en el archivo guardado. Otra descarga por bucle local en horizontal con --field --stream --ktx --small-webp y 8 214 610 bytes. Repetir y cambiar la orientación invalidó la siguiente. Esto no sustituye al teléfono físico.

## R01 · Combinación de opciones

`node tools/canaveral/preview.mjs --bench --stream --prewarm --small-webp --volume`. Requiere preparar WebP a 512 con paving-bc1.py. Serie conjunto. Tres parejas independientes por franja y formato. Repetir el protocolo de R01. Usar `node tools/canaveral/report.mjs --sources work/results/conjunto/desktop-1` para separar el coste por origen. Las partidas de sombra y efectos quedan separadas de la cámara. Algunas mallas de generadores mixtos se agrupan por módulo. Perfil Medio, misma Radeon. 7 313 344 bytes en primera visita y 300 en la segunda.

| Formato | Luz | Primer envío ms | FPS | p99 ms | Peor ms | Llamadas | Miles de triángulos | Pico JS MB | Mapa JS MB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Escritorio | Día | 1983 | 120,42 | 8,8 | 8,8 | 165,75 | 914 | 290 | 270 |
| Escritorio | Noche | 1911 | 120,75 | 9,0 | 9,5 | 165,63 | 914 | 290 | 270 |
| Táctil simulado | Día | 1912 | 120,16 | 8,9 | 9,3 | 114,76 | 706 | 290 | 263 |
| Táctil simulado | Noche | 1918 | 120,24 | 8,8 | 9,5 | 114,63 | 706 | 290 | 263 |

Medianas de primeras visitas, con caché HTTP vacía. La primera navegación de cada proceso necesitó 5097 y 4405 ms respectivamente, con peores intervalos de 75 y 51 ms. El coste del controlador frío sí importa. El viario suma 305 mil triángulos de día en escritorio. La frecuencia ya roza el límite observado del navegador, por lo que también se deben comparar trabajo enviado, picos y preparación.

## R10 · Índices de viario y tiempo de GPU

Añadir --road-groups a conjunto. Descarta grupos de 128 caras del pavimento y bordillo fuera del encuadre, sin alterar los vértices ni el orden. Conserva la correspondencia de caras para inspección, excluye proyectores y restituye el índice al pasar al mapa. Serie grupos con tres parejas por luz. El paseo diurno de escritorio pasó de 914 a 778 mil triángulos, con las mismas 165,75 llamadas. En táctil simulado pasó de 706 a 554 mil. La primera versión copiaba todo el prefijo. La final solo actualiza el intervalo cambiado.

En las primeras capturas táctiles seis vistas diurnas diferían al adaptarse la exposición al tiempo entre tomas. Comparar con --sight --capture --still para reiniciar exposición entre vistas fijas. Los 36 PNG de fijo-base y fijo-grupos coinciden por píxel en escritorio y táctil simulado, incluidos ambos mapas. En el pasaje de escritorio el grupo Vía pasó de 317 335 a 149 893 triángulos, agregando bordillos. La prueba de terrain.test.js comprueba identidad de cara, grupo final incompleto, giro y retorno al mapa.

Series gpu-a y gpu-b como control y ensayo de recorte, respectivamente. Compilar conjunto sin y con --road-groups. Usar RUNS=2 y ejecutar bench.mjs --gpu en escritorio y bench.mjs --gpu --touch con DPR=2 en emulación. Perfil Medio limita este último búfer a 526 × 1139. El banco lee EXT_disjoint_timer_query_webgl2 tras el mapa y descarta resultados sin reloj válido. Agregar las dos horas solares, dos contextos y dos estados de caché por formato, 960 observaciones por fila sin el arranque ni el mapa.

| Formato | CPU ms sin / con | GPU ms sin / con |
|---|---:|---:|
| Escritorio | 4,033 / 4,504 | 2,611 / 2,682 |
| Táctil simulado DPR 2 | 4,390 / 4,405 | 2,484 / 2,434 |

Las consultas capturan un intervalo de comandos que puede incluir esperas. Sin ventaja estable en esta GPU. Mantener el experimento desactivado.

## R09 · Entrada desde el mapa y regreso

Para medir el sentido habitual de escritorio, preparar --bench --stream --small-webp --volume y lanzar bench.mjs --from-map --gpu con RUNS=1. Repetir añadiendo --prewarm --map-warm a la compilación. Además de los contadores de GPU, el informe añade primer mapa y demora desde la solicitud de paseo hasta enviar el primer fotograma. Repetir con --from-map --still --sight --capture en otra ejecución. El visor sigue arrancando en el mapa en escritorio y directamente a pie con puntero grueso.

| Serie | Preparación | Primer mapa ms | Entrar ms | Total hasta paseo ms | Entrar al repetir ms |
|---|---|---:|---:|---:|---:|
| desde-mapa | Sin precarga | 3498 | 2668 | 6186 | 375 |
| desde-mapa1 | Compilar el mapa y precargar materiales del paseo | 4869 | 375 | 5245 | 50 |
| desde-mapa2 | También los efectos al preparar el paseo | 4880 | 171 | 5051 | 41 |
| desde-mapa3 | Efectos antes de iniciar la geometría | 4793 | 175 | 4968 | 49 |

Primera navegación del proceso diurno y segunda navegación con caché. Los tiempos se toman desde el inicio de navegación, salvo las columnas Entrar. Se conserva desde-mapa2 con sus dos opciones. Evita duplicar la decisión de calidad antes de construir la escena. El coste del primer mapa en frío sube, de modo que conviene reservarlo para cuando se priorice entrar en el paseo. Las 18 vistas de desde-mapa y desde-mapa2 coinciden píxel a píxel.

Al iniciar a pie, --map-warm prepara solo los programas de materiales visibles en el mapa. En la primera prueba de mapa1 frente al control gpu-a, el trabajo del primer retorno al mapa bajó de 666 a 46 ms y en la repetición de 93 a 15 ms. El primer envío a pie pasó de 5165 a 5310 ms. Se trata de una pareja de comprobación anterior a la preparación explícita de efectos.

### G-D2 · escucha por posición

`node tools/canaveral/preview.mjs --pages --weather --transit` y `node --test tools/canaveral/flow.test.js`. Los motores mezclan reposo y marcha según velocidad, energía por distancia hasta 75 m y orientación estéreo respecto al jugador. La mezcla se recalcula a 20 Hz como máximo durante el paseo estable. El pasaje atenúa y filtra. Sin activar el control no se crea el contexto.

En Chrome sin interfaz, con lluvia el 02/01/2027 a las 13:32, intercalar un AnalyserNode de 4096 muestras a la salida del filtro de Web Audio. En la pasada de autobús medí RMS 0,03227 y pico 0,10550. Al volver al mapa bajó a RMS 0,0000093 y al regresar a calle dio 0,01167. Se mantuvieron seis fuentes en total y el contexto quedó cerrado al desmarcar. Valores instantáneos de una ejecución con síntesis aleatoria. Prueba local auxiliar `work/listen.mjs`, cinco pruebas de flujo correctas. Falta valorar el resultado en auriculares o altavoces.

### G-D2 · reflejos con lluvia

`node tools/canaveral/preview.mjs --bench --small-webp --stream --weather --volume` para la base y añadir `--wet-reflections` para activar seguimiento en pantalla de Volta bajo lluvia. En PowerShell fijar `$env:WEATHER='rain'`, `$env:RUNS='1'` y cambiar `$env:SERIES` por variante. En `tools/canaveral/bench.mjs` usar `--capture --still --floor --dusk` y luego `--gpu` para mojado y espejo. Usar `--capture --still --bus` para rasantebase y rasante, sin tráfico móvil. Ahora `--still` fija también origen de las gotas, exposición del movimiento y tiempo del cielo.

En 960 × 540, Medio, cuatro pasadas por variante (día y noche, fría y caliente), temporizadores válidos sin contar inicio ni mapa. La media GPU pasó de 4,058 a 4,138 ms, CPU de 5,633 a 5,806 ms y se sumaron dos llamadas. Ensayo exploratorio, sujeto a variación. Revisadas doce vistas inclinadas y otras veintidós a nivel de calle por variante. Mirando hacia los pies hay poca diferencia, por ejemplo 0,413 niveles RGB medios ante la ferretería de día. A ras de calle aparecen las luces alargadas y edificios reflejados, limitados a la información visible. Perfil Bajo conserva el material mojado sin posprocesado. Se mantiene la opción aparte hasta medir en terminal físico.

### G-D2 · viento y repetibilidad

`planting.js` desplaza las hojas en el shader con fase por posición de raíz y altura. La intensidad cambia con los cuatro estados, se anula en el mapa y usa el tiempo de las nubes y la lluvia. Las sombras estáticas conservan la postura de reposo. Repetir el comando de rasante con nombres viento y viento2 dio 24 PNG idénticos entre ambas ejecuciones, incluidos los dos mapas. La prueba auxiliar `node work/weather-audio.mjs` en la versión `--pages --wet-reflections` recorrió los cuatro estados, noche, mapa y regreso, con dos bucles de audio en escritorio y táctil simulado. `node --test tools/canaveral/*.test.js` pasó 24 de 24.

### R01 · procedencia y cobertura de cada serie

Desde la serie referencia, `preview.mjs` guarda una huella de la página completa en los visores de medición. `measure.js` la incluye en cada JSON con las opciones de compilación y recorrido. El informe agrupa por versión, trayectoria, navegador, procesador, GPU, formatos, modo de inicio, resolución, DPR, clima y perfil. Las descargas de campo anteriores se separan como «sin identificador». No juntar en la misma carpeta terminales físicos distintos aunque anuncien las mismas características.

`node tools/canaveral/preview.mjs --bench --small-webp --stream --volume --prewarm --map-warm`, `$env:SERIES='referencia'`, `node tools/canaveral/bench.mjs`, `$env:DPR='2'`, `node tools/canaveral/bench.mjs --touch`. Ejecutar `node tools/canaveral/report.mjs --r01 work/results/referencia/desktop-1 work/results/referencia/touch-1-dpr2`. Se verificaron 12 pasadas por perfil, tres por combinación entre día, noche, fría y caliente. Primer dibujo diurno mediano en frío HTTP 1986,6 y 1947,7 ms, respectivamente. Ambos perfiles compartieron la GPU de escritorio. Los 7 316 469 B iniciales bajaron a 300 B. El informe indica explícitamente «emulated» en el segundo caso.

La comprobación opcional `--r01` exige una sola configuración por carpeta y cobertura por equipo. Rechaza muestras duplicadas, locales sin transferencia, incompletas o sin identificador. No certifica que un teléfono declarado sea real ni que se haya limpiado la caché. Sin esa opción se admiten sesiones parciales. `prepare` abarca preparación gráfica previa, `firstGap` el primer intervalo y `over33` el porcentaje de intervalos posteriores que superan 1000/30 ms. La mediana de ese porcentaje no representa el peor caso.

### R01 · proceso por pareja

Para aislar mejor el coste de inicio usar el mismo visor de referencia. Con `$env:DPR='1'`, `$env:SERIES='proceso'`, ejecutar `node tools/canaveral/bench.mjs --fresh` y `node tools/canaveral/report.mjs --r01 work/results/proceso/desktop-1`. Chrome se inicia de nuevo para cada pareja y conserva contexto para la segunda visita. Los tiempos se cuentan desde la navegación. No se vacían cachés del sistema operativo ni del controlador.

| Mediana de tres parejas | Primer dibujo ms | Preparación previa ms | Primer intervalo ms | FPS posteriores | p99 ms | Máximo ms |
|---|---:|---:|---:|---:|---:|---:|
| Día fría | 4165,9 | 1720,3 | 186,3 | 115,28 | 10,8 | 54 |
| Día caliente | 1948,2 | 398,8 | 45,9 | 120,35 | 8,7 | 9,7 |
| Noche fría | 4119,7 | 1707,1 | 166 | 114,61 | 11,5 | 54,9 |
| Noche caliente | 2032,5 | 411 | 43,1 | 120,19 | 8,8 | 8,9 |

El primer arranque diurno aislado dio 5099,9 ms. La mediana fría con Chrome compartido (1986,6 ms en referencia) subestima el inicio de una sesión nueva. La preparación gráfica y el primer intervalo merecen una revisión aparte en R09.

### R09 · efectos y recursos de cielo

La prueba efectos adelantó la compilación del posprocesado al inicio del contexto gráfico. Frente a proceso, las medianas de primer dibujo frío diurno y nocturno quedaron en 4204 y 4104 ms, sin mejora consistente. Se retiró ese cambio. Las marcas de `viewer.js` desglosan ahora el cálculo del rebote, marcas viales, asentamiento, mapa, grupos, cielo y reloj. Con opciones de proceso y una pareja por franja, la serie cielo registró 516–566 ms entre settled y overview, donde se ajustan las superficies viarias a las cotas.

En `daylight.js` se conserva la textura de entorno y se libera el generador de convolución del cielo al terminar. Las series fases y cielo (`--capture --still --sight --dusk`) coinciden en los 27 PNG. Al primer dibujo los contadores de Three.js pasaron de 73 a 72 texturas y de 77 a 74 programas.

### R09 · cortar el viario mientras se construye el barrio

Con `--stream`, `road-worker.js` recibe la cuadrícula del MDT una vez y las superficies sin transformar por celda. `split-grid.js` comparte el corte en las dos vías. Al final se ajustan solo las piezas pendientes, las que tienen transformaciones y el resto de viario especial. Se conservan las coordenadas originales para recuperar una interrupción. Los atributos vuelven por transferencia y se libera el Worker al terminar.

Con las opciones de proceso y SERIES viario2, `node tools/canaveral/bench.mjs --fresh` y `node tools/canaveral/report.mjs --r01 work/results/viario2/desktop-1` dieron 4070,5 y 3986 ms de primer dibujo frío día/noche, 1781,6 y 1763 ms en caliente. La fase de geometría ahora incluye los trabajos que terminan en paralelo. La mejora total frente a proceso es inferior al ahorro de la fase final. En la primera pareja diurna de viario2 el tramo final de espera fue de 10 y 1 ms más 36 ms de trabajo local. El primer intervalo frío sigue alto (187,3 y 172 ms de mediana).

Comparadas las 27 capturas `--capture --still --sight --dusk` de cielo, viario y viario2, idénticas. También coinciden las de sinworker, repitiendo viario con `--no-workers` para provocar el bloqueo del constructor en Chrome. `node --test tools/canaveral/*.test.js` pasó 25 pruebas, incluida la interrupción tras devolver solo una pieza.

### R08 · modelos externos

`assets.mjs` comprime y verifica juntos los dos coches y el mobiliario en un paquete de 350 514 B frente a 1 238 449 B de JSON. `viewer.js` lo solicita en paralelo al distrito y a los pavimentos. El HTML autónomo conserva su carga integrada. La serie modelos con las opciones de proceso y una pareja por franja bajó de 7 318 489 a 6 431 167 B en frío. El control `--capture --still --sight --dusk` coincidió con viario2 en 27 de 27 PNG.

### R08 · franja de hojas

`python tools/canaveral/leaf-strip.py` requiere Pillow con WebP. Añadir `--leaf-strip` a la compilación de modelos. El programa guarda en work/canaveral las cuatro celdas de 512 px usadas por árboles y setos, verifica sus bytes RGBA y registra huellas de origen y resultado. En el lector compartido `src/green/mat.js`, deducir las filas de la relación de aspecto permite calcular la cobertura de una o siete filas. El visor reasigna las coordenadas antes de compartir los vértices entre LOD. Detiene la carga si se pide una celda ausente.

Serie hojas, 5 474 760 B en frío. El WebP pasó de 1 790 906 a 834 168 B. Los niveles RGBA8 desde ancho 2048 hasta 8 suman 39 146 688 B antes y 5 592 384 B después (37,33 frente a 5,33 MiB). Son bytes de textura sin contar alineación, copias o sobrecoste del controlador. Las 27 capturas frente a modelos muestran diferencias de filtrado. En ferretería de día, media 0,2766 niveles RGB y máximo puntual 100. Las vistas del pasaje y el mapa coinciden. Mantener como alternativa de memoria, sin cambiar la hoja original. `node --test tools/canaveral/*.test.js` pasó 25 pruebas.

### R08 · banco HTTP reproducible

`tools/canaveral/local.mjs` sirve una instantánea del visor en 127.0.0.1. Solo admite lectura de la página y paquetes referenciados. No publica ni recibe resultados. Para probar en el propio ordenador usar Node 26 y ejecutar lo siguiente desde la raíz tras generar los WebP pequeños y la franja de hojas.

```powershell
node tools/canaveral/preview.mjs --field --small-webp --leaf-strip --stream --volume --prewarm --map-warm
node tools/canaveral/local.mjs --gzip
```

Abrir la dirección local indicada en la terminal, con `#night` al final para la noche. Ctrl+C detiene el proceso. Se puede seleccionar `--assets` para work/split o `--pages` para work/pages en vez de work/field. Iniciar de nuevo tras recompilar. No reutilizar un puerto fijo con una copia antigua aún en caché. El servidor no abre la red local al teléfono. Los ensayos físicos siguen requiriendo acceso al visor en el propio dispositivo.

Para el banco automático, cambiar --field por --bench y ejecutar `node tools/canaveral/bench.mjs --fresh --gzip`. Se comprime el HTML antes de las pasadas. Los datos binarios y WebP ya están comprimidos. El informe distingue este modo del HTML sin comprimir. En la serie http la transferencia diurna bajó de 5 474 760 a 4 156 213 B. El control de campo `node work/control-server.mjs` en táctil simulado DPR 2 midió 4 158 370 B y 300 B. El JSON conserva el peso codificado y decodificado del documento, sin guardar la URL. Comprobados GET, HEAD, rechazo de peticiones ajenas al visor, descarga de resultados y bloqueo de guardado al girar la pantalla.

### R08 · 24 pasadas HTTP y dos HTML sin conexión

Serie comprimido, opciones de hojas, `--fresh --gzip`, tres parejas en cada franja, `--touch` con `$env:DPR='2'` solo en la segunda carpeta. `node tools/canaveral/report.mjs --r01 work/results/comprimido/desktop-1 work/results/comprimido/touch-1-dpr2` verificó ambas coberturas. Transferencia 4 156 213 B en frío y 300 B en caliente. La compresión de transporte forma parte de estas cifras.

| Equipo y luz | Primer dibujo frío / caliente ms | FPS fríos | p99 frío ms | Máximo frío ms | Llamadas | Miles de triángulos |
|---|---:|---:|---:|---:|---:|---:|
| Escritorio día | 3817,7 / 1462,3 | 114,81 | 10 | 57,5 | 165,75 | 914,13 |
| Escritorio noche | 4053,3 / 1578,5 | 114,04 | 11,9 | 57,5 | 165,63 | 914,11 |
| Emulación día | 3627,7 / 1491,6 | 114,92 | 27,8 | 32 | 114,75 | 705,89 |
| Emulación noche | 3626,5 / 1467,9 | 115,34 | 11,4 | 53,6 | 114,63 | 705,87 |

Cada columna es una mediana independiente. El peor intervalo posterior al primero suele caer en la cuarta transición de la aproximación frontal. El perfil táctil usa el equipo de escritorio, no acredita el objetivo de rendimiento en teléfono físico.

```powershell
node tools/canaveral/preview.mjs --field --portable --small-webp --leaf-strip --stream --volume --prewarm --map-warm
node tools/canaveral/preview.mjs --portable --small-webp --leaf-strip --stream --volume --prewarm --map-warm --rim --wet-reflections --transit
```

Salidas en `work/field-portable/index.html` (6 545 590 B) y `work/portable/index.html` (7 177 441 B) respectivamente en esta revisión. Se necesitan los derivados locales del pavimento y las hojas, además del MDT exterior y los horarios en la segunda compilación. Se abren como archivos sin servidor. Los paquetes usan URL de datos y se descartan sus referencias tras leerlos. Se probaron con Chrome sin conexión, día y noche de campo, 120 intervalos, JSON sin cifra de transferencia, seis combinaciones de perfil y pantalla, vuelta al mapa, plano, isométrica, cuatro paradas, N6, fecha fuera de cobertura, audio de tráfico y silencio en mapa. Auxiliares locales `work/{field,profiles,listen,bus}-portable.mjs`.

### R09 · preparar los controles bajo la pantalla de carga

En arranque-gpu, la pausa de 85 ms antes de la quinta muestra diurna coincidía con solo 5 ms de dibujo GPU en la muestra anterior. La traza de Chrome de `work/timeline.mjs` registró dos tareas RendererRasterWorker de 41 y 25 ms y una presentación de 38 ms en ese tramo de otra pasada. La variante reservas adelantó la creación de búferes gráficos y se retiró al no corregirlo. Con `--prewarm` e inicio a pie, `loading.html` permite componer el panel durante la compilación, con controles inertes y una opacidad de 0,996 para evitar la omisión de la capa inferior. `viewer.js` coloca el nombre de calle antes de abrir y no vuelve a escribir textos idénticos.

Repetir comprimido con SERIES interfaz. `node tools/canaveral/report.mjs --r01 work/results/interfaz/desktop-1 work/results/interfaz/touch-1-dpr2` verificó las 24 pasadas. La columna ready indica el momento de retirar la portada, sin garantizar el instante de presentación física. La tabla conserva el primer intervalo por separado para que no quede oculto.

| Perfil frío | Retirada de portada ms | Primer intervalo ms | p99 posterior ms | Peor intervalo posterior antes / ahora ms |
|---|---:|---:|---:|---:|
| Escritorio día | 3692,2 | 209,4 | 10 | 57,5 / 13,7 |
| Escritorio noche | 3650 | 162,8 | 9 | 57,5 / 9,7 |
| Emulación día | 3778 | 185,3 | 10,5 | 32 / 13,9 |
| Emulación noche | 3741,5 | 160,2 | 9 | 53,6 / 12,1 |

Todas son medianas. En el HTML portátil, `node work/paint.mjs` comprobó en táctil simulado y sin red que el botón queda inerte, no recibe foco ni pulsaciones a través de la portada, y permite salir y volver al paseo tras retirarla.

### R07 · intervalos contiguos del terreno

Añadir `--rim` al visor de interfaz. Con `--volume`, prolongar el rango de la primera tesela visible de cada tramo contiguo, manteniendo el índice original y la consulta del inspector por número de cara. El mapa restituye las cajas y los rangos individuales. Para el control del banco, `node tools/canaveral/bench.mjs --gpu --gzip --separate-tiles`. Omitir el último parámetro para unir. Comandos de capturas `--capture --still --sight` y `--capture --still --limits` en series diferentes.

En escritorio tramos0/tramos1, una pareja por franja, 18,85 → 8,35 llamadas del suelo, 170,40 → 159,90 totales y 920 819 triángulos. Media GPU 2,635 → 2,722 ms, CPU 4,208 → 4,765 ms. En emulación DPR 2, dos parejas por franja, teselas/unidas, 9,62 → 5,83 llamadas del suelo, 116,41 → 112,62 totales, mismos 708 516 triángulos y GPU 2,470 → 2,474 ms, CPU 3,912 → 3,986 ms. Mantener la agrupación dentro del experimento de volumen. No hay mejora demostrada de tiempo GPU.

Las 18 vistas de diagnóstico coinciden. Al repetir el borde este se detectó una cota inicial inestable. El sello de la animación podía preceder a la inicialización del reloj y producir tiempo negativo. Se acota también por abajo el paso del peatón y el mando. Tras corregirlo, las 18 vistas de bordescontrol, bordeestable1 y bordeestable2 coinciden píxel a píxel, con cota local inicial −76,355398 m en ambos horarios. Seis pruebas de terreno correctas, incluido reconocimiento de la pieza original al agrupar y desagrupar.

### R07 · tráfico de atributos de instancia

Sobre la variante interfaz con tramos, ejecutar `node tools/canaveral/bench.mjs --gzip --uploads --gpu` con RUNS=1 y repetir en táctil DPR 2. `--uploads` cuenta llamadas a bufferSubData y bytes de atributos e índices por fotograma, sin asignaciones iniciales ni texturas. Para comprobar imágenes, `--capture --still` en la misma ruta. La comparación abarca día y noche, en frío y caliente.

| Serie | Escrituras escritorio / emulación | kB de atributos por fotograma escritorio / emulación |
|---|---:|---:|
| subidas, lote completo | 38,95 / 33,92 | 1564,60 / 1497,37 |
| subidas2, posiciones modificadas | 35,03 / 29,81 | 989,82 / 949,24 |
| subidas3, además comparar distancias al cuadrado | 35,03 / 29,81 | 989,82 / 949,24 |

Las tres series conservaron el recuento de triángulos y los mismos 24 PNG. Verificadas las ventanas de frente, en oblicua y de noche. Tiempo CPU medio de escritorio 4,95 / 3,62 / 3,94 ms y emulación 3,86 / 4,17 / 3,89 ms, sin mejora uniforme. Se evita reconstruir una posición si ya guarda el índice de origen correcto y se conserva la unión de cambios pendientes aunque el renderizador omita una malla. `node --test tools/canaveral/quality.test.js tools/canaveral/windows.test.js` pasó tres pruebas.

## R01 · Recorrido continuo de dos minutos

Desde la misma compilación del recorrido corto, PowerShell en una sesión nueva.

```powershell
node tools/canaveral/preview.mjs --bench --small-webp --leaf-strip --stream --volume --prewarm --map-warm
$env:SERIES='continuo'
$env:DPR='2'
node tools/canaveral/bench.mjs --gzip --sustain --touch --fresh
node tools/canaveral/report.mjs work/results/continuo/touch-1-dpr2
node --test tools/canaveral/metrics.test.js
```

El reloj arranca tras el primer intervalo. Diez transiciones de doce segundos unen las once cámaras, con aceleración y frenada suaves. Los FPS por tramo cuentan inicios de fotograma en 24 ventanas contiguas de cinco segundos, incluidas las vacías. La primera pausa se mide aparte. Se conservan totales por fotograma y se desactiva la instrumentación por dibujo. Para desglosar llamadas por fuente o validar las tres parejas de R01, usar el recorrido corto en otra carpeta.

Una pasada de día y una de noche, Chrome 159 de escritorio, Radeon 8060S, **emulación táctil** a DPR 2, búfer 526 × 1139. Día 119,97 FPS de media, mínimo 119,6 en cinco segundos, p99 8,7 ms y máximo 25 ms. Noche 119,98 FPS, mínimo 119,8, p99 8,7 ms y máximo 20,3 ms. Ningún tramo por debajo de 30 FPS. Primer intervalo aparte de 224 y 169,7 ms. Son resultados limitados por la cadencia del ordenador. Pendientes el teléfono identificado y la prueba de estabilidad de media hora.

En el HTML portátil de campo, tras el recorrido corto se puede elegir «Prueba de 2 minutos» o «Prueba de 30 minutos». «Detener» vuelve al recorrido corto de la misma franja sin guardar una pasada parcial. Para entrar directamente, añadir `#day-long`, `#night-long`, `#day-30` o `#night-30` a la URL. Mantener el navegador visible y la pantalla en la misma orientación. Repetir si se interrumpe.

La primera prueba de toque detectó que el botón heredaba el bloqueo de la página. El diálogo modal protege el resto de la escena. Tras corregirlo, `node work/duration.mjs` comprobó interrupción, reinicio, descarga y 24 tramos mediante toques sin red. En `work/results/duration`, 119,6 FPS de media, mínimo 114,8, con una pausa aislada de 224,7 ms cerca del inicio en una sesión con captura de pantalla. No usar esa sesión de interfaz para comparar rendimiento.

### R01 · Origen observado de los recursos

`report.mjs` cruza la declaración de cada visita con la transferencia observada en el HTML y en los binarios, WebP y KTX2 del visor. Excluye el icono del navegador de esta clasificación, aunque lo sigue sumando en los bytes totales. `network` indica más de 300 B por recurso, `cached` cero en todos, `partial` combina señales o incluye revalidaciones y `unknown` indica archivo local o información incompleta. Es una comprobación de coherencia con Resource Timing. El navegador no revela si el usuario vació todas las cachés. Recargar puede volver a solicitar el HTML con el resto de recursos en caché.

La agrupación incluye el inventario de recursos y sus tamaños decodificados. En modo `--r01`, también se comparan las series temporales para rechazar una misma medición exportada dos veces con distinto nombre. Comprobados los seis directorios de referencia, comprimido e interfaz en escritorio y táctil simulado, 72 pasadas. En interfaz se observan por perfil seis visitas con red y seis con caché. Los archivos locales de duración quedan como desconocidos.

## G-D1 · Regularidad y cruces al cambiar de hora

`node tools/canaveral/transit-check.mjs` usa el GTFS local y los pasos de cebra extraídos del mismo distrito que el visor. Acepta fechas ISO separadas por espacios. Reinicia cada dos horas, avanza en pasos de 50 ms y mantiene hasta 200 s de margen para terminar las rutas iniciadas. Jugador fuera de los carriles. Se contabiliza una llegada por servicio, al comenzar la parada de destino. Las cifras son diferencias en segundos respecto al horario cargado en el simulador, sin datos de circulación real.

| Enero de 2027 | Llegadas | Mediana antes | Mediana ajustada | Máximo antes | Máximo ajustado |
|---|---:|---:|---:|---:|---:|
| Sábado 2 | 326 | 12,85 | 2 | 58,25 | 28,85 |
| Domingo 3 | 247 | 12,60 | 3 | 44,25 | 28,85 |
| Lunes 4 | 397 | 13,30 | 0,15 | 53,25 | 29,95 |
| Viernes 8 | 397 | 13,30 | 0,15 | 53,25 | 29,95 |

Control previo `node work/base-transit.mjs` con velocidad constante calculada al inicio. La revisión de `flow.js` estima el crucero según distancia y tiempo restante, aceleración y frenada. Los semáforos, el resto del tráfico y la posición del jugador tienen prioridad. Los 1 367 servicios completaron el tramo. En el modelo hubo hasta cuatro autobuses simultáneos, separación mínima longitudinal de 15 m entre centros de autobuses en un carril y 8,17 m del centro de un autobús a un paso con peatón en movimiento. El límite simulado sigue en 9 m/s.

Al saltar de hora, dos líneas podían comenzar juntas. Separar el segundo vehículo podía situarlo encima del jugador. La colocación considera todos los intervalos ocupados en orden de avance de la cola, también si obliga a esperar antes de la primera parada. `node --test tools/canaveral/flow.test.js tools/canaveral/transit.test.js` pasó siete pruebas, incluida esta regresión en ambos sentidos.

## R08 · Alternativa de color para las hojas

Con `python tools/canaveral/leaf-strip.py` se genera también `work/canaveral/leaf-light.webp`. Sustituir `--leaf-strip` por `--leaf-light` en la compilación. Se mantienen los cuatro recortes, el tamaño 2048 × 512 y el canal alfa exacto de cada píxel, verificado por el generador. El color WebP a calidad 96 reduce 834 168 a 330 264 B, ahorro de 503 904 B (60,4 % de la franja). En `work/hojas.py`, sobre píxeles con alfa superior a 100/255, el error medio de canal frente al original decodificado es 0,98 en 255, p99 de 4 y máximo de 9. Por debajo de ese umbral los colores pueden afectar al filtrado. La prueba de captura queda separada de esta comprobación del archivo. La memoria de textura se mantiene en 5,33 MiB.

`viewer.js` pide el atlas junto a las otras texturas y al distrito y conserva el orden de creación de los materiales. Marcas `leafImage`, `leafStart` y `leafEnd` para separar la recepción de la generación de niveles. Compilado con `node tools/canaveral/preview.mjs --bench --small-webp --leaf-light --stream --volume --prewarm --map-warm`. Verificados 72 paquetes y 29 pruebas de Node.

## R12 · Coste del rebote y del reloj solar

`bounce.js` calcula por separado las filas y columnas de las muestras de cada rayo. Reutiliza sus índices en toda la cuadrícula. Al salir del mapa se acaba el rayo. Los dos canales del lienzo que necesita el reloj se conservan en enteros de 16 bits, 2 MiB en vez de retener los 4 MiB del RGBA de 1024 × 1024. Esta cifra describe el arreglo de alturas en CPU. El lienzo del distrito y sus texturas siguen siendo necesarios. El cálculo de cielo y las sondas usan el mismo código con una y cuatro alturas respectivamente.

`node work/luz.mjs` y `node work/sondas.mjs` comparan con la implementación previa en Node, relieve del piloto y obstáculos sintéticos, sin GPU. Cuatro repeticiones, 12 rayos y 30 posiciones solares de febrero, junio y octubre. Igualdad de cada byte de los dos mapas. Medianas de CPU de apertura al cielo 56,9 → 30,7 ms y de actualización del sol 5,86 → 3,69 ms. Para las cuatro alturas de sondas por separado 26,4 → 27,0 ms incluida otra preparación del arreglo de alturas que el visor comparte. No atribuir estas diferencias de CPU al tiempo total de entrada.

`node --test tools/canaveral/terrain.test.js` comprueba además un muro conocido, una sonda por encima de él, los límites del mapa y el paso por la noche. 7 pruebas de terreno y 30 del directorio completas. Pendiente comparar imágenes del visor con y sin sondas al terminar R01.

## R10 · Reutilizar los grupos de viario entre fotogramas

Solo en `--road-groups`. Ampliar doce metros los seis planos de recorte usados para agrupar índices. En cada actualización, comparar los planos actuales con los del último cálculo. Para cada plano, sumar el valor absoluto del desplazamiento en el centro de la caja y la proyección absoluta de sus semiextensiones sobre la diferencia de normales. Si cualquiera llega al margen, recalcular. Así, incluso tras rotar o cambiar de relación de aspecto, un grupo descartado antes de tiempo nunca se presupone invisible solo por la distancia recorrida. Al volver al mapa se invalida la referencia.

Prueba de CPU `node work/vias2.mjs`, 16 mallas de pavimento extraídas del distrito con rampas y rasante, sin bordillos separados. Trayectoria de 3 601 poses a 30 Hz y cámara de escritorio. En la segunda repetición, sin margen y con 12 m respectivamente, 0,032 y 0,009 ms por pose, 64 315 y 38 503 bytes de índices marcados para actualizar, 109 792 y 113 395 triángulos. A 24 m la cifra subía a 117 041 triángulos. La cámara de prueba usa la trayectoria previa a colisiones. Son costes aislados de CPU y conteos de índices, sin medir la transferencia final del controlador ni el tiempo de GPU.

`node work/vias-check.mjs` comprobó 7 943 806 parejas de grupo y pose. Se conservaron las 3 102 104 que intersectaban el encuadre exacto. `node --test tools/canaveral/terrain.test.js` pasó siete pruebas, incluida la ampliación con giro, cambio de aspecto, identificación de cara y retorno al mapa. Falta repetir con el visor.

## R01 · Quince vueltas de día sin conexión

En la compilación portátil de campo de las 03:18, franja de hojas sin pérdida, antes de los cambios en el cálculo de luz. `node work/mediahora.mjs` en Chrome sin red, emulación táctil 390 × 844 DPR 2, perfil Medio, búfer 526 × 1139. `node tools/canaveral/report.mjs work/results/mediahora` muestra quince vueltas, con 215 476 intervalos en 30 minutos. 119,71 FPS de media, p99 8,7 ms, máximo 326,5 ms y 23 intervalos por encima de 33,33 ms. Primer intervalo separado 37,8 ms. Ninguna de las 360 ventanas de cinco segundos bajó de 30 FPS. En la última vuelta las ventanas que terminan en los segundos 1 725 y 1 730 dieron 74 y 72,6 FPS. Sin datos para atribuir esa pausa al visor o al sistema.

El heap JS máximo notificado por Chrome fue 269 MB durante las primeras diez vueltas y 225 MB en las cinco últimas y en el mapa. Mediciones redondeadas. Se guardó un JSON de 16 721 B con cuatro fotogramas de referencia y los 360 tramos. Pendientes repetir en un teléfono identificado, de noche y con la configuración que se decida conservar.

## R12 · Comprobación en el visor

`node tools/canaveral/preview.mjs --bench --small-webp --leaf-strip --stream --volume --prewarm --map-warm`. Serie luz-ejes con `--capture --sight --still --dusk` de escritorio y táctil simulado, y luz-ejes-paseo con `--capture --still` de escritorio. Las 27 imágenes respecto a hojas y las 24 respecto a subidas3 coincidieron píxel a píxel. Revisión nocturna frontal y lateral de Delibes 25 y del pasaje. La versión con `--probes` generó la serie sondas-ejes. En las capturas nocturnas de escritorio, la luma central de Ferrokey, pasaje y portal fue 52,09, 45,41 y 31,32, respectivamente, como en sondas2. En la emulación táctil pasó de 55,61 / 41,75 / 32,25 a 53,66 / 38,38 / 29,49. Se mantiene la decisión de no activar las sondas por defecto.

## R08 · Color de hojas en el visor

Las 54 vistas de `hojas96` y `luz-ejes` combinan las tres horas de Madrid y dos formatos con `--capture --sight --still --dusk`. En el encuadre de Ferrokey de día en escritorio, la diferencia absoluta media de canal fue 0,0199 sobre 255. Hubo 286 píxeles con cambios de más de tres niveles, máximo puntual de 44. Las vistas del pasaje de ambos formatos coinciden. El alfa del archivo sigue siendo exacto.

Serie `hojas96-http` con los comandos HTTP de la guía y `--leaf-light` en lugar de `--leaf-strip`. Tres pares por franja y formato. Se transfirieron 3 654 641 B en frío y 300 B al volver a abrir. El primer dibujo mediano de día fue de 4 060 ms en escritorio y 4 151 ms en emulación. Es una opción de descarga que conserva el tamaño de la textura en memoria.

La serie de control `hojas-control` en la misma revisión dio 4 158 547 B en frío. La reducción HTTP es de 503 906 B (12,1 %). El primer dibujo mediano de día fue de 3 900 y 3 982 ms, respectivamente. Sin mejora de arranque acreditada en bucle local. Conservar la franja sin pérdida en los dos HTML de referencia y la alternativa ligera para redes con menor ancho de banda.

## R10 · Comprobación del margen en Chrome

Las 54 capturas de `margen12` y `luz-ejes` coinciden por píxel. Medición con las opciones HTTP de la guía sin `--fresh`, `$env:RUNS='2'`, `--gpu --uploads --gzip` y compilación con y sin `--road-groups`. Series margen12-gpu y margen-control. En cada combinación 960 fotogramas de paseo con reloj de GPU válido, excluidos el primero y el mapa.

| Equipo | CPU ms sin / con | GPU ms sin / con | Miles de triángulos sin / con | Índices subidos con recorte, kB por fotograma |
|---|---:|---:|---:|---:|
| Escritorio | 3,634 / 4,786 | 2,941 / 3,186 | 914 / 783 | 366 |
| Táctil simulado DPR 2 | 3,250 / 3,744 | 2,785 / 2,858 | 706 / 559 | 284 |

Las llamadas no variaron. En este recorrido acelerado de Chrome el coste de sustituir índices sigue superando la ventaja del recorte. El banco anterior en Node mide desplazamientos más pequeños y omite los bordillos. Mantener el experimento fuera del visor de referencia.

## G-D1 · Comprobación del ajuste horario en Chrome

Serie `bus-ajuste`, compilación del banco HTTP con `--transit`, capturas `--bus --still --capture` y repetición con `--touch`. 48 imágenes. Verificadas las dos direcciones y el rótulo nocturno N6 en Avenida Miguel Delibes. `node work/bus-portable.mjs` comprobó las cuatro paradas, fecha sin servicio y horario de madrugada en el HTML local sin red. Regenerados los dos HTML con las opciones de la guía, 7 181 019 B para el paseo y 6 553 570 B para la prueba sin consola.

## R01 · Estabilidad de la referencia HTTP

Compilación de la guía con `--leaf-strip`, huella `c37509e6a9a848d0`. Usar `$env:SERIES='estable'`, `$env:DPR='2'` y `node tools/canaveral/bench.mjs --fresh --gzip --half-hour --touch`. Repetir con DPR 1 sin `--touch` en escritorio. El informe de las dos carpetas se genera con `node tools/canaveral/report.mjs work/results/estable/touch-1-dpr2-30min work/results/estable/desktop-1-30min`. Quince vueltas de dos minutos por franja. Un proceso independiente por franja. No se ejecutan otras pruebas de GPU en paralelo.

Emulación diurna terminada a las 04:30. 215 980 intervalos, 119,99 FPS de media, 119,6 de mínimo en cinco segundos, p99 8,7 ms y máximo 29,9 ms. Primer intervalo separado de 259,6 ms. Máximo de heap JS 286,73 MB y 222,61 MB al regresar al mapa. Sin errores WebGL.

Emulación nocturna completada a las 05:00. 215 986 intervalos, 119,99 FPS de media, mínimo 119,6 en cinco segundos, p99 8,7 ms y máximo 25 ms. Máximo de heap JS 290,05 MB y 224,31 MB en el mapa. Ninguna ventana bajo 30 FPS ni errores WebGL en las dos franjas.

Escritorio diurno, 215 982 intervalos, 119,99 FPS de media, mínimo de 119,4 en cinco segundos, p99 8,7 ms y máximo 35,7 ms. Un intervalo por encima de 33,33 ms. Pico de heap 265,33 MB y regreso al mapa 219,15 MB.

**Incidencia nocturna en escritorio**. En 214 613 intervalos hubo 103 por encima de 33,33 ms. La media fue de 119,23 FPS y el p99 de 8,7 ms. El máximo llegó a 344,3 ms. Las tres ventanas que empiezan en los segundos 775, 780 y 785 registraron 48,8, 8,8 y 74,8 FPS. Entre los segundos 1 215 y 1 225 hubo otra bajada hasta 84,6 FPS. Pico de heap JS 278,08 MB y regreso al mapa 218,79 MB. Sin error WebGL. La media de paso no basta para considerar estable toda la sesión.

Repetición diagnóstica con el mismo HTML, `$env:SERIES='noche-observada'` y `node tools/canaveral/bench.mjs --fresh --gzip --half-hour --night-only --observe`. Se guardan tiempos de tareas y fotogramas largos que comunica el navegador, hasta 2 048 por categoría, más los cambios de visibilidad. El informe separa las pasadas con observación.

La repetición nocturna `noche-observada` conservó la misma huella del HTML. Media 119,99 FPS, p99 8,7 ms, máximo 68,4 ms y mínimo de cinco segundos de 118,6 FPS. En los tramos desde 775, 780 y 785 segundos se midieron 120, 119,8 y 120 FPS respectivamente. Pestaña visible durante toda la prueba. Chrome informó de un fotograma largo y ninguna tarea larga solapada con el paseo. En este segundo ensayo no se reprodujo el descenso. No se puede atribuir una causa a la primera incidencia con la instrumentación de otra pasada. Mantener el caso abierto.

## R01 · Combinación de transporte, franja exterior y lluvia

A la compilación HTTP de la guía añadir `--rim --wet-reflections --transit`. Fijar `$env:DPR='2'`, `$env:WEATHER='rain'` y `$env:SERIES='lluvia-servicio'`. Ejecutar `node tools/canaveral/bench.mjs --fresh --gzip --sustain --touch --service-day --observe`. Repetir con `clear` en la serie `seco-servicio`. Solo en el banco, `--service-day` usa las horas de transporte del 2 de enero de 2027 pero mantiene el paseo desde Ferrokey. Su reloj manual evita que el reloj en vivo reponga la posición de los autobuses al refrescar una fecha fijada. Se descarta la primera serie lluvia-continua por este motivo.

Las cuatro pasadas de dos minutos compartieron la huella 6ee996ed8ad1a12d y transfirieron 4 616 224 B cada una. En lluvia hubo 112,17 llamadas de día y 112,56 de noche frente a 109,17 y 109,56 en seco. Intervalos máximos de 25,1 y 16,1 ms con lluvia y de 20,9 y 20,7 ms sin lluvia. Mínimo observado de 119,6 FPS en cinco segundos. Una sola pasada por condición, emulación táctil en ordenador.
