# Miguel Delibes 25 · 2433404VK5723C-452324-4473027

## P3-73 · Lectura actual del frente

La anchura histórica de Ferrokey en la tabla de 2025 incluye la actual administración. Usar u 9–15 para la ferretería y 15–18,71 para Loterías hasta medir la foto manual. La farmacia empieza en 18,71. Ver [prioridad y referencias](REFERENCES.md). El color y mobiliario de los escaparates sin fotos interiores son orientativos.

**Lectura de la ficha** · [Comparación por cara](#comparación-repetible) · [Medidas de los doce bloques](#r02--ampliación-a-doce-bloques) · [Control final de Blender](#r03--control-tras-el-ático-de-galerna) · [Índice de 205 cámaras](#r06--revisión-conjunta-del-2-de-enero-de-2027) · [Barrido del escaparate](#barrido-del-escaparate-y-la-vivienda) · [Puerta y estancia](#r11--ensayo-de-cruce-aislado).

El documento conserva resultados de las pruebas intermedias. Las cifras de los controles finales sustituyen las anteriores para la revisión del conjunto.

## R06 · Solsticios

`node tools/canaveral/compare25.mjs ../MappeoBarrio/captures solsticios --solsticios avenida sesgo restaurante banco machon garaje giro galerna`. Ocho cámaras, hora civil de Madrid, Ultra, dos fechas, 48 imágenes en work/delibes25/solsticios e índice HTML local. camaras.json conserva el ángulo solar del visor y la configuración. Las fotos externas son referencias de proporción de otras fechas. Este ejercicio verifica el cambio entre horas, sin medir el soleamiento real.

| Fecha de 2025 | Altura a las 10 / 14 / 17 h | Azimut de sombra a las 10 / 14 / 17 h |
|---|---|---|
| 21 de junio | 34,3 / 72,7 / 51,8° | 267,1 / 347,5 / 76,3° |
| 21 de diciembre | 12,1 / 25,2 / 7,2° | 315,7 / 12,1 / 50,7° |

En giro la farmacia recibe el sol en el lateral a las 10 h de junio. A las 17 h de diciembre la acera está a la sombra. En avenida a las 14 h el banco de la mediana pasa de iluminación directa en junio a sombra en diciembre. En sesgo se distingue en diciembre la sombra sobre el muro y el toldo. Como control, en las imágenes de 840 × 690 la media en gris de Pillow, región (459,489,794,524) de avenida, es 200,4 frente a 107,4 a las 14 h. No es una medición en lux. El follaje es el mismo en ambas fechas. `node --test tools/canaveral/solar.test.js` da 3/3.

## R06 · Primer giro táctil tras recolocar los locales

Ejecutar `node tools/canaveral/touch25.mjs`, repetir con `--reloj`, `--perfil` y `--perfil --base`. [Control con dos mandos](../../tools/canaveral/touch25.mjs) de Chrome 159 en escritorio con pantalla de 390 × 844, densidad emulada 2, perfil automático inicialmente Medio, navegador nuevo por pasada. Las carpetas tacto, tacto-reloj, tacto-perfil y tacto-perfil-base de work/delibes25 contienen los controles y 18 capturas por serie. Hora y perfil se fijan en el formulario. Los mandos reciben eventos de contacto, el botón de mapa y la interacción del archivo reciben toques y los saltos usan el selector del mapa. La opción --base requiere el HTML anterior a B guardado en work/delibes25/base/visor.html, recupera solo el inicio de la página nueva. La prueba por reloj sale con error si el giro queda corto.

- Con el mando derecho durante 1 433,6 ms reales en el primer giro, el límite de 50 ms por cuadro deja 1 233,7 ms efectivos. Pausa máxima 216,5 ms. A 2,2 rad/s faltan unos 25 grados. El trayecto de vuelta de 4 m termina a 2 m del inicio. A las 23 h el máximo es 8,7 ms y se vuelve a 0 m. Se ejecuta primero la toma diurna. No atribuir el cambio al sol.
- Con la misma duración de simulación, el mando se mantiene 1 600 ms en el primer giro para completar 1 433,4 efectivos. Se vuelve a 0 m en ambos recorridos. Incluye archivo, vuelta a la acera y destino Inicio. Esto mide la trayectoria geométrica y deja el problema de fluidez abierto.
- Diagnóstico --perfil en navegador independiente. El fotograma largo de 221,8 ms coincide con tres consultas getProgramInfoLog, de 55,3 ms para streetPos, 69,4 para Standard y 87,8 para Phong. Se enlazan seis programas durante el primer giro y ninguno en el segundo. La versión anterior con la misma cámara también enlaza seis y muestra 224,9 ms en el fotograma largo. Son observaciones instrumentadas, sin evidencia suficiente para atribuir un coste diferencial al nuevo local. Contrastar la preparación de materiales con R01. El visor no se modifica.
- Escritorio 800 × 540 tras el ajuste comercial, `node tools/canaveral/walk25.mjs`. En recorrido/locales.json la parada de 30,006 s tuvo 3 601 cuadros, P99 de 9,5 ms y máximo de 13,2 ms. No representa el primer giro. --plano completó diez vistas. Pendientes móvil físico y Safari.

## R05 · Ajuste de la planta baja tras el cotejo

[Comercios](../../tools/canaveral/shops.js) y [frente de Galerna](../../tools/canaveral/fronts.js). El hospital [Mascotiti](https://www.mascotiti.es/) confirma el nombre y la dirección en su propia web. El paño de bloques de vidrio, la placa, el lector y el rótulo en dos líneas proceden de 2-001/000. La farmacia de 1-001/002 tiene cristal superior, rótulo en el paño derecho y un escaparate estrecho a la izquierda. Se conservan las dos cruces de esquina y una sola rejilla frontal. Las cajas de producto, vinilos y dibujos de cartelería son aproximaciones sin contenido publicitario reproducido.

| Local | Límites adoptados u | Acceso u | Observación |
|---|---|---|---|
| Galerna | −28,56 a −13,71 | −20,52 | Tres módulos distintos con lamas corridas |
| Mascotiti | −11,36 a −2,12 | −5,75 | 1,14 m entre jambas |
| Megafruta | −2,12 a 7,14 | 0 | Archivo ficticio en su punto original, unos 97 cm respecto a la lectura aproximada |
| Ferrokey | 9 a 15 | 11,43 | El inicio del visor y la escena de prueba siguen el mismo eje |
| Loterías | 15 a 18,71 | 17,21 | División reciente estimada |
| Farmacia | 18,71 a 24,76 | 21,17 | 2,19 m entre jambas, machón hasta la esquina |

El atlas conserva 4096 × 512 y el origen pasa a −12. Se comparten las coordenadas del escaparate entre shader, rótulo y prueba de sala. En el paseo el plano de vidrio toma la cota del MDT por secciones de unos 92 cm. Se interpola solo la parte superior para unir los rótulos con la franja horizontal de ventilación. En el umbral independiente la referencia del ojo cambia a 1,7132 m a 5,4 m del portal. Máximo avance al mostrador −13,68 m y salida hasta 3,30 m. El archivo sigue funcionando en el paseo.

Repetir tras `npm run build:canaveral` con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures rotulos restaurante machon veterinario fruteria cruces mostradores banco local izquierda derecha perales botica galerna avenida sesgo habitacion`. La serie antes-locales conserva 13 cámaras antiguas en esta copia. Para local, izquierda y derecha cambió la posición con la puerta. Las seis cámaras de foto sí tienen idénticas coordenadas. Las series locales, rasante y escaparates permiten seguir la corrección del desnivel. Con `node tools/canaveral/walk25.mjs --destinos` se registran 20 destinos, seis saltos a los comercios del 25 y entrada y salida del archivo a las 13 y 23 h. Tras el cambio de eje, el control --acera recorre 46 y 7 m a ambos lados y --salida recorre 4 m. Regreso al origen en ambos casos.

## R02 · Ejes comerciales del 25

Ejecutar `python tools/canaveral/elevation25.py` para repetir catorce cruces de rayos. Las cámaras restaurante, machon, veterinario, fruteria, cruces y mostradores cubren en orden 2-002/001/000 y 1-000/001/002 del barrido de octubre de 2025, a 030° salvo la última a 330°, inclinación cero. Variar tres píxeles por marca mueve u entre 5 y 8 cm. Esta cifra excluye errores de rumbo, posición, paralaje interno del panorama y asociación entre tomas. Las furgonetas tapan sobre todo la ferretería. Las medianeras bien identificadas dan v entre −2,66 y −2,37. El modelo mantiene v en torno a −1,55 por la envolvente existente. La diferencia de cerca de un metro queda pendiente. No trasladar sin revisar Catastro y las cotas del paseo.

| Elemento | u en metros a partir de las fotos | Lectura |
|---|---|---|
| Galerna | −22,19 / −20,52 / −13,71 | Primer pilar del tramo central, acceso aproximado y remate |
| Veterinario | −11,36 / −6,32 y −5,18 / −4,17 | Inicio, jambas de la puerta, escaparate derecho |
| Megafruta | −2,12 / 0,97 / 7,14 | Límites y acceso aproximado |
| Ferrokey | 9,12 a 18,71 | Primera jamba dudosa, final común con la farmacia en 2025 |
| Farmacia | 18,71 / 20,08 y 22,27 / 24,76 / 26,75 | Inicio, jambas, fin del cristal y esquina. Los dos últimos son proyecciones sobre v −2,45 en una sola vista |

El [punto de venta 97865](https://eldecimo.com/administracion/97865/) tiene coordenadas publicadas de 40,40633, −3,56175, hacia u 16,77 y v −6,10. El [listado de SELAE de diciembre de 2026](https://www.loteriasyapuestas.es/f/loterias/documentos/Loter%C3%ADa%20Nacional/notas%20de%20prensa/PREMIOS_MAYORES_DEL_SORTEO_DE_LOTERIA_NACIONAL_SABADO_12_12_26.pdf) respalda la dirección. Ninguna de las dos fuentes fija la medianera. Se conserva Loterías como cambio posterior con ancho provisional. No comparar su cartel con la fotografía antigua como si fuesen coetáneos.

## G-C2 · Dos filas inventariadas y mobiliario

Los alcorques de [boulevard.js](../../tools/canaveral/boulevard.js) siguen la tabla R02 de esta ficha. Se retiran tanto los tres árboles previos como los tres añadidos en la primera versión y los cuatro provisionales de Igualdad. [planting.js](../../tools/canaveral/planting.js) genera tres tipos de copa con las hojas disponibles, dos niveles y altura normalizada por la caja de la geometría. No simula la estación botánica ni el perímetro real del tronco. Los aligustres se estiman entre 3,7 y 4,2 m por elevación de la copa en 2-000-000-000. Las cuatro moreras tienen anchuras de 5,3 a 6 m y alturas de 5,4 a 6,6 m estimadas según 1-007-270-000 y 1-008-270-000. La acera del visor se prolonga más allá de la fila de árboles hasta el bordillo generado. Revisar la sección viaria antes de cambiar el suelo.

Los rayos de píxeles 744 y 860 del par de perales sitúan la farola junto a Ferrokey en (15,43, 0,49). El remate a y 240 y 75 da aproximadamente 10 m de altura incluida la cámara. Para la segunda, columnas 321 y 530 en 1-000-000-000 y 2-000-000-000, se adopta (−13,03, 0,58). Se sustituye el poste aproximado de (4,01, 3,87) y se arrima la papelera al nuevo poste oriental. Bancos frente a Galerna y Ferrokey sobre el eje de alcorques. El de Ferrokey se separa de la puerta para dejar el paso libre.

Tras `npm run build:canaveral` ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mobiliario banco arbolado perales aligustres local izquierda derecha garaje armarios sesgo avenida terraza`. Series locales antes-copas, copas y fronda para comparar la densidad, 22 capturas cada una. Mobiliario incluye además terraza, 24 capturas. En [walk25.mjs](../../tools/canaveral/walk25.mjs) pasar por separado `--salida`, `--acera` y `--igualdad`. La primera usa la posición inicial real de la página, avanza 4 m, mira la ferretería y regresa a 0 m de día y de noche. Las otras parten de coordenadas de comprobación.

## Arbolado del 25 · contraste R02 del 2 de enero de 2027

Fuente del inventario y coordenadas adaptadas al paseo, Ayuntamiento de Madrid, Dirección General de Gestión del Agua y Zonas Verdes, [Arbolado en parques y zonas verdes de Madrid](https://datos.madrid.es/dataset/300761-0-arbolado-especies), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cobertura hasta el 7 de julio de 2026. La [estructura de diciembre](https://datos.madrid.es/dataset/300761-0-arbolado-especies/resource/300761-5-arbolado-especies/download/300761-5-arbolado-especies.pdf) precisa ETRS89 UTM 30, altura en metros y perímetro en cm a 1,3 m del suelo. La fecha del inventario no garantiza la de medición de cada árbol.

Guardar el [CSV municipal](https://datos.madrid.es/dataset/300761-0-arbolado-especies/resource/300761-8-arbolado-especies/download/300761-8-arbolado-especies.csv) en work/delibes25/arbolado2026.csv, SHA256 472DB79F39B89DB93BCEBB86E6B9DA177D732494F29E8E9811BC907D7F40D6DD. Con el Python geográfico ejecutar `python tools/canaveral/trees25.py work/atlas`. El [cálculo](../../tools/canaveral/trees25.py) escribe work/delibes25/arbolado/piloto.csv con 734 pies en el distrito 19 dentro del cuadrado de 512 m. Radios de 1,5 m sobre las ortofotos de 2023 y 2025. El porcentaje de píxeles verdes depende de la sombra, la estación y la perspectiva. Por sí solo no confirma la presencia ni la especie.

| Frente | ASSETNUM | u, v en metros | Altura registrada | Verde en 2025 |
|---|---|---|---|---|
| Delibes, Ligustrum japonicum | 7408542 a 7408539 | −32,13 a −9,63 cada 7,5 en v 1,01 | 3,5 | 27,7 / 0 / 45,2 / 0 % |
| Delibes, Ligustrum japonicum | 9345580 | −2,13 en v 1,02 | 3 | 6,4 % |
| Delibes, Pyrus calleryana | 7408529 y 7408528 | 5,37 y 12,87 en v 1,02 | 4 | 0 / 6,2 % |
| Igualdad, Morus alba Fruitless | 7408605 a 7408602 | 30,59–30,60 en v −19,29 / −26,79 / −41,79 / −49,29 | 3,5 | 98,2 a 100 % |

Street View local de octubre de 2025, 2-000-000-000 permite contar los cinco aligustres. En 1-000-060-000 y 1-001-000-000 las dos puntas de peral trianguladas quedan en (6,05, −0,14) y (13,62, 0,03). El desvío de aproximadamente un metro respecto al tronco municipal puede incluir inclinación de copa y error de navegación. La farola proporciona una altura de cámara estimada de 1,93 m en la acera, con inclinación supuesta nula. Las dos vistas dan 2,94 y 2,85 m sobre la cámara para la copa menor y 5,31 y 5,22 para la mayor. Alturas visuales aproximadas de 4,8 y 7,2 m. El camión tapa el tronco y gran parte del peral menor en la segunda toma. Las posiciones se conservan según inventario y se distingue la altura visual del dato registrado.

[B1 · Arquitectura](ROADMAP.md) · [Fuentes y cautelas](REFERENCES.md) · Consulta del 2 de enero de 2027.

La [ficha municipal de Ferrokey](https://todoestaenmadrid.com/es/shops/ferrokey) confirma el número. La identificación combina el comercio, la farmacia en el giro de Igualdad y Galerna hacia Nine. Los números que muestra el navegador de calle corresponden al punto de cámara. El pasaje aquí es el de Galerna, al lado del 25. Las fotos propias delibes-001 del pasaje hacia Imperio Argentina muestran la acera opuesta.

## Comparación repetible

Desde la raíz, ejecutar `npm run build:canaveral` y `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures actual`. Sustituir el primer argumento si cambia la ubicación del catálogo. Abrir `work/delibes25/actual/index.html`. La serie base conserva el estado anterior en este worktree. El [comparador](../../tools/canaveral/compare25.mjs) utiliza Chrome, 840 × 690, ojo a 1,65 m, campo vertical de 68°, 15 de octubre de 2025 a las 13 y 23 de Madrid. Coordenadas redondeadas en metros de avenue.js, rumbo e inclinación en grados. Encuadre peatonal aproximado, sin calibración óptica.

Las claves D-P-H-T indican delibes-dirD-20261230/posP_hH_pT.png del catálogo local. Fecha de escena leída en Google Street View, distinta de la fecha de captura del catálogo. Solo consulta visual local, sin autorización acreditada para redistribuir o texturizar. Las series del usuario P3-03 y P3-05 constan en [BUILDINGS](BUILDINGS.md), sin fecha acreditada, como referencia prioritaria para lo visible. No se copian originales.

| Cara y control | Observado | Inferido o pendiente |
|---|---|---|
| Delibes, avenida 2-054-030-000 diciembre 2023 y Ferrokey 1-000-030-020 octubre 2025 | Ladrillo crema, cinco filas principales, dos grupos de cuatro huecos separados por ladrillo oscuro, par de terrazas centrales, terrazas simples y huecos estrechos exteriores. Sexta fila asimétrica, áticos retranqueados y viga alta. Persianas grises, toldos, cierres parciales y petos de vidrio. | No deducir interiores, fondo de terrazas ni ocupación a partir de persianas. Comprobar portales. La puerta de archivo es ficticia. |
| Pasaje, esquina 2-058-060-000 y pasaje 2-060-060-000 octubre 2025 | Giro de terrazas con lamas, bandas laterales oscuras en cinco alturas, zócalo oscuro y reja. | Vista lateral del visor sin foto perpendicular. Reparto fino, accesos de garaje y cierre trasero pendientes. |
| Igualdad, 1-005-300-020 octubre 2025 | Cinco huecos por banda, paños oscuros desiguales, terrazas laterales y lamas. Farmacia blanca con ventana apaisada enrejada, puerta gris y rejillas sobre fábrica oscura. | Longitud hasta el fondo y acceso posterior sin medir. |
| Fondo desde Igualdad, 1-007-270-000, 1-008-270-000 y 1-009-240-000 de octubre 2025 | Terrazas con pilar de esquina, lamas, dos bandas oscuras, viga superior, ojo de buey, armarios y cancela en cruz. Huella catastral con dos vacíos sobre planta baja. | Sin frontal de patio. Los árboles ocultan parte del alzado y el extremo de Galerna queda en escorzo. |

Base B1 · 0 de 4 caras completas. Tres con foto en la primera revisión y cuatro tras el barrido de Igualdad. La primera serie del visor muestra bandas 4/5/3 y dos pares de balcones, áticos y lateral de Igualdad en rojo genérico. Corregir antes de aprobar la silueta. No contar la cubierta como quinta cara.

## R02 · Contraste del atlas

Ejecutar con el entorno geográfico del proyecto y Shapely ≥ 2.1 `python tools/canaveral/audit25.py work/atlas`. Puede pasarse otra instantánea del [atlas](ATLAS.md). El [cálculo](../../tools/canaveral/audit25.py) transforma las partes de Catastro a EPSG 25830, une las de más de una planta y selecciona el componente junto al centro de cada bloque. El 25 ocupa unos 57,36 × 25,76 m entre planos principales, sin voladizos. Coordenadas de avenue.js de −30,66 a 26,70 y de −27,42 a −1,66. Partes de 1, 5, 6, 7, 8 y 9 plantas. No equivalen a nueve filas residenciales.

| Bloque | Huella sobre bajos | MDT05 en anillo exterior de 6 m | MDSnE positivo a 2 m del borde | RGB PNOA 2023 / Madrid 2025 |
|---|---:|---:|---:|---|
| 2433404VK5723C · 25 | 1342 m² | 645–647 m | 0/136 | 187 186 178 / 153 150 139 |
| 2433405VK5723C · Nine | 1460 m² | 645–646 m | 0/184 | 198 197 190 / 178 175 165 |
| 2331204VK5723A · [Imperio Argentina](PELABRAVO.md) | 1452 m² | 641–643 m | 0/178 | 174 178 175 / 171 165 153 |
| 2331206VK5723A · [30](DELIBES30.md) | 1263 m² | 641–646 m | 0/109 | 183 180 167 / 157 152 138 |
| 2331204VK5723A · [46](DELIBES46.md) | 1177 m² | 642–647 m | 0/105 | 196 198 191 / 169 163 151 |

MDSnE normalizado de segunda cobertura, EPSG 3042 con anclaje este/norte comprobado, sin restar MDT. El [IGN](https://pnoa.ign.es/web/portal/pnoa-lidar/tercera-cobertura) sitúa el vuelo de tercera cobertura de Madrid en marzo–mayo de 2024. Pendiente cotejar la nube clasificada del [CNIG](https://centrodedescargas.cnig.es/CentroDescargas/lidar-tercera-cobertura), ausente de esta instantánea. Sin altura válida de edificio ni evidencia sobre las copas. El anillo no resuelve bordillos ni pasos a distinto nivel.

Ortos a 25 cm del [atlas y sus fuentes](ATLAS.md). Mediana RGB de píxeles interiores a más de 1,5 m de cambios de nivel y 2 m del contorno, luminancia entre P40 y P85 limitada a 90–240. En el 25 se retienen 2123 de 4710 píxeles municipales. Reduce sombras y reflejos, pero incluye instalaciones. Diferencia entre vuelos suficiente para considerar el color orientativo. No aplicar a la fachada ni extrapolar a suelos.

## R03 · Primera comparación entre generador y Blender

[delibes25.js](../../tools/canaveral/delibes25.js) genera las franjas, terrazas, lamas, áticos y el lateral de farmacia en el lote de avenue.js. fronts.js mantiene las piezas catastrales en crema, con huecos genéricos en zonas desconocidas y el color de cubierta municipal provisional. La geometría de viviendas es aproximada. La base comercial y las colisiones mantienen las cotas del paseo.

Ejecutar `blender --background --factory-startup --threads 4 --python-exit-code 1 --python tools/canaveral/blender25.py` desde la raíz con Node en PATH. La [prueba](../../tools/canaveral/blender25.py) importa los parámetros del generador en Blender 5.3.1 y compara las cajas con un bisel de 12 mm y dos segmentos en avenida, esquina, lateral, retranqueo, vuelo, Ferrokey y cubierta. Salidas en work/delibes25/blender. Mismo encuadre nominal, envolvente simplificada sin comercios, terreno ni oclusores, iluminación Cycles. No es una medición de fotogramas del juego.

| Variante sobre envolvente de control | Triángulos | GLB sin comprimir |
|---|---:|---:|
| Cajas expandidas | 25 296 | 1 377 692 B |
| Bisel aplicado | 227 664 | 9 772 540 B |

Las aristas se suavizan pero la silueta no mejora en la esquina. Corregir una banda en la función compartida actualiza las dos variantes, el GLB exige reexportar y pierde los roles de luz. Conservar las 2047 instancias del generador en el lote del paseo. Pendientes coste comparado con R01, fondos de terraza, persianas individualizadas por foto y remate del ático. Las vistas del visor muestran la farmacia en Igualdad y el par de terrazas centrales sobre Megafruta. Ninguna cara se considera completa.

## R04 y R05 · Interior visible desde la calle

Las dos filas bajas de los cuatro alzados reúnen 77 paños con habitación provisional. Los 142 restantes con cristal visible usan solo luz de ventana. Un único cristal por hueco tras el montante y la persiana. Sin roles en cierres, vidrio de barandilla, zócalo ni tienda.

La [habitación](../../tools/canaveral/daylight.js) mantiene la perspectiva nocturna. El mismo rayo que define techo, paredes y cortinas modula la luz ya asignada al hueco. El foco de techo es genérico. Entre 65 y 90 m se atenúa el detalle interior hasta llegar al material de ventana. El [control de LOD](../../tools/canaveral/windows.test.js) verifica el rol y el centro de los 219 cristales cuando cambian de índice en los cuatro perfiles y vuelven al origen.

Ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures interior habitacion sesgo contrario retranqueo avenida vuelo acera`. Hay 14 imágenes. Comparar la primera planta sobre Ferrokey en habitacion, acera y contrario. El plafón cambia de lado respecto al montante. En sesgo se interponen una farola y un árbol. La serie antes-interior de esta copia contiene las primeras seis cámaras sin la modulación nocturna.

La vista 1-001-000-000 de octubre de 2025 muestra el paño derecho oscuro, cajas, toldo y zócalo gris. Un camión tapa el lado izquierdo. El [escaparate](../../tools/canaveral/hardware-display.js) utiliza la anchura existente de 6 m, puerta de 1,66 m entre montantes exteriores y tiradores a ambos lados. Primera versión, sustituida en R11, de 4,2 m de profundidad con dos planos de exposición a 39 y 148 cm, fondo continuo y paso central. Colores y productos provisionales. Entre 24 y 38 m se funde con el atlas. Las tres cámaras adicionales local, izquierda y derecha son de inspección a pie. No permiten medir el interior ni entrar.

## R06 · Control del paseo

Después del build, ejecutar `node tools/canaveral/walk25.mjs`. [Recorrido](../../tools/canaveral/walk25.mjs) con teclado, ratón y perfil táctil, Chrome 159.0.8154.113 a 800 × 540 en Windows. Evidencias en work/delibes25/recorrido, control.json y 17 PNG. El visor redondea las distancias. La marcha lateral de 330 ms recorrió 2–3 m a ambos lados, vuelta a 0 m y giro de unos 180° de día y de noche. Al caminar de frente se detuvo a 4 m del inicio delante del escaparate y volvió a 0 m. No se cruzó la puerta.

Las capturas 23-alto, 23-bajo y 23-vuelta mantienen el patrón de luz. El conjunto se oscurece en Bajo. En la parada nocturna de 30,006 s hubo 3601 intervalos de animación, p99 de 9,6 ms y máximo de 13 ms. El selector automático mostró Medio, Alto a los 10 s y Ultra a los 20 s. Sin errores de consola. Son intervalos de requestAnimationFrame en reposo, sin medición GPU ni equivalencia con R01. Faltan una revisión independiente, Safari y móvil físico antes de ampliar.

Tras R04 se repitió tres veces la parada. En work/delibes25/recorrido/interior-0.json a interior-2.json se registran P99 de 9,7, 9,9 y 9,6 ms y máximos de 122,4, 80,1 y 20,4 ms. Desde la segunda medición el control anota los intervalos que superan 33,33 ms. Se observaron dos de 46,2 y 80,1 ms en Ultra a 20,085 y 25,370 s en la segunda y ninguno en la tercera. Sin causa demostrada. Trasladar a R01 para contrastar con trazas por pasada.

Posible contraste R02 con el [modelo municipal LOD2 de 2025](https://geoportal.madrid.es/IDEAM_WBGEOPORTAL/dataset.iam?id=CARTO_3D_EDIFICACIONES_2025). El servidor de descargas devolvió HTTP 403. No se han utilizado cotas de esa fuente.

## R11 · Ensayo de cruce aislado

Ejecutar `node tools/canaveral/check-threshold25.mjs` para crear el índice y 36 capturas en work/delibes25/umbral y cerrar el servidor. Después, ejecutar `node tools/canaveral/check-threshold25.mjs --movil` para repetir en work/delibes25/umbral-movil a 390 × 844, densidad 2 y gestos emulados. Ambas órdenes usan el mismo puerto de forma sucesiva. Para recorrer manualmente, ejecutar `npx vite --host 127.0.0.1 --port 5287 --strictPort` y abrir /tools/canaveral/threshold25.html. Avanzar con W o ↑ táctil, retroceder con S o ↓ táctil, A/D para desplazamiento lateral, arrastre para mirar. Mando estándar con ambos sticks.

[Escena](../../tools/canaveral/threshold25.js) y [sala](../../tools/canaveral/hardware-room.js) con una cámara a 1,65 m, acera adaptada al MDT y alzado opuesto simplificado. Conexión acera ↔ puerta ↔ pasillo central ↔ fondo. Dos expositores por lado y estante al fondo según las cotas provisionales R05. Se conservan el atlas, las jambas y el toldo del paseo. Apertura corredera automática supuesta. Distribución, artículos, techo, alumbrado y suelo interiores son provisionales. Sin acceso a almacén ni conexiones interiores acreditadas.

El [control](../../tools/canaveral/check-threshold25.mjs) local de Chrome repitió el cruce con teclado, tacto y mando simulados. Parada a menos de 6 cm del plano, giro y retorno de 180° con teclado y ratón, entrada a 2,25–2,29 m y salida a 3,31–3,35 m. Choque lateral a 47 cm del vidrio. Al abortar a propósito la carga de la estancia aparece ERR_FAILED, se conserva el escaparate con perspectiva del paseo y se impide cruzar. No se integra todavía con el paseo completo ni modifica su archivo. Pendiente medir el resalto real, carga en móvil, colisión catastral y presupuesto de R01.

### Dimensiones de apertura · 02/01/2027

[Alimarket, 7 de mayo de 2021](https://www.alimarket.es/construccion/noticia_amp/331615/ferrokey-abre-su-primera-ferreteria-en-el-nuevo-barrio-madrileno-de-el-canaveral) e [Iberferr, 9 de mayo de 2021](https://iberferr.es/ferrokey-el-canaveral-mas-proximidad-en-vicalvaro-madrid/) recogen el anuncio de apertura. Son dos versiones de la misma información. Citan 140 m² totales, más de 100 de venta, 35 de almacén, mostrador de 3 m, expositores bajos y familias de producto. No acreditan la planta ni su conservación en 2025.

[Parámetros comunes](../../tools/canaveral/hardware-layout.js) para el cristal del paseo y el ensayo de entrada. Asignamos provisionalmente toda la diferencia de 105 m² a venta en un rectángulo de 6 × 17,5 m. Dos pasillos, góndolas bajas, seis secciones, mostrador a 14,4 m y puerta de almacén cerrada. Se descarta la primera hipótesis de fondo inmediato. La lámina del paseo simula profundidad y la sala aislada permite recorrerla. Regenerar las ocho vistas con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures venta local izquierda derecha ferrokey`.

El reloj solar emplea el 15 de octubre de 2025 como día de comparación y admite cambiar la hora. [Rasante](../../tools/canaveral/threshold-grade.js) provisional a partir del terreno y la fila comercial. Se suaviza el último metro y medio hasta la solera. El primer control de teclado registró los ojos a 1,7212 m antes de ajustar el eje comercial, ahora a 1,7132 m en la acera inicial, 1,65 m en sala, tope a 13,68 m del umbral y regreso al exterior. Se simulan las 13 y las 23 horas con cada método de entrada. La columna display registra el cambio de la vista virtual a la sala cargada. El escaparate se desvanece en 0,25 s durante la aproximación. Las capturas herramientas y pintura comprueban la lectura lateral de los artículos provisionales. Con el módulo bloqueado se verifica que la cámara se detiene entre 55 y 70 cm fuera del local.

### Inventario de la estancia y límites

| Zona | Evidencia | Hipótesis en el ensayo | Conexiones comprobables |
| --- | --- | --- | --- |
| Acera y fachada | Fotografía de octubre de 2025 y rasante interpolada | Resalto suavizado y puerta automática de dos hojas | Acera, umbral y vuelta, vidrio fijo a ambos lados |
| Escaparate | Frontal de Ferrokey y paño derecho, con oclusión del izquierdo | Dos expositores por lado, sin inventario comercial real | Vistas desde fuera y desde el eje de entrada |
| Venta | Anuncio de mayo de 2021, más de 100 m² y expositores bajos | 105 m² en rectángulo, paredes con estantes y dos góndolas de 1,37 m de altura | Eje de puerta, hueco entre góndolas y pasillo derecho |
| Atención | Mostrador anunciado de 3 m | Situado a 14,4 m de la puerta, con monitor y rótulo | Vuelta por el mismo eje y giro hacia la calle |
| Almacén | 35 m² publicados | Puerta y ubicación supuestas, sin modelar volumen interior | Cerrado, sin inventar recorridos de servicio |

Posiciones interiores expresadas en metros. El eje x de control.json es relativo al centro de puerta. El eje z es positivo en la acera y negativo en la sala. El ancho libre geométrico del tramo oriental de menaje es 1,21 m, de x 1,84 a 3,05. Para el radio de 0,32 m, el centro del peatón queda entre x 2,16 y 2,73. Son valores del prototipo y no medidas de la tienda.

En el control de carga tardía se retiene solo hardware-room.js. La primera toma decía 0,65 m mientras el peatón aún avanzaba. La nueva exige al menos cinco fotogramas seguidos sin movimiento con avance pulsado. Al liberar la petición se comprueba que la representación cambie una sola vez, que el paso avance sin retrocesos y que el incremento no exceda el límite de simulación de 2,7 m/s por 50 ms, con 1 mm de margen de redondeo. La columna eye conserva la altura de la cámara sobre la solera. Se registran las muestras en cruce.json. No es una medición de latencia de red.

Control adicional de colisión, independiente del giro. En la prueba local, importar hardwareRoom de hardware-room.js en el navegador, crear un Group de Three y usar x 9, w 6 y door 2,43. Antes de abrir, blocked(11.43,0.135) impide pasar. Repetir quince veces update({x:11.43,z:0.7},1/30). Para cada corte en z, recorrer x relativo de −3 a 4 en centímetros enteros. Con la puerta abierta el centro puede pasar entre −0,44 y 0,44 en z 0,135. En z −4,62 y −11,58 las franjas son −1,59 a 0,72 y 2,16 a 2,73. En z −8,10 se comunican.

Partiendo de la acera a 4 m de la puerta se alcanzaron seis destinos por búsqueda en anchura con cuatro vecinos y paso de 5 cm. Se recorrieron la puerta, herramientas, pintura, el paso entre góndolas, menaje y el mostrador. Para reproducir, usar coordenadas enteras i y j desde (0,80) y consultar blocked(11.43+i/20,j/20). El objetivo de mostrador es (0,−274). Multiplicar por 0,05 en lugar de dividir por 20 desplaza el punto exacto de tangencia una fracción de milímetro dentro del sólido en coma flotante. A −13,65 m el paso central está libre y a −13,75 m bloqueado con ambas expresiones.

### Verificación de cierre · 02/01/2027

En las dos series de 36 capturas se alcanzan el mostrador a 13,68 m del umbral y Menaje por el pasillo derecho a 11,57 m, con retorno al exterior. La cuadrícula de colisiones de 5 cm permite ambos trayectos con puerta abierta. En la repetición con mando simulado se libera el eje dentro del navegador al superar 3,30 m para evitar el retraso de la automatización externa. El retorno completo termina a 3,307 m en escritorio y 3,306 m en móvil emulado.

Con la carga retenida, la cámara queda a 0,562 m en la acera. Al liberarla hay un único cambio de escaparate virtual a sala. En cada fichero `cruce.json` se registran 124 muestras y un avance máximo entre muestras de 2,4 cm con variación de altura de hasta 0,2 mm. Las galerías se abrieron a 1180 y 390 px con las 36 imágenes decodificadas en cada una. Estos resultados describen la maqueta y el navegador de prueba.

## G-C2 · Acera del 25

Añadir a la comparación las cámaras banco (1-000-060-000) y arbolado (1-000-000-000), ambas de octubre de 2025. En la primera se ve un respaldo de madera delante de Ferrokey y dos copas entre furgonetas. En la segunda se distingue la sucesión de copas pequeñas delante del veterinario y Galerna. En 1-001-000-000 aparece una papelera junto al extremo oriental del comercio. En la primera versión, sustituida por el inventario de R02, se añadieron tres ejemplares con alcorque en u = −19,30, −5,65 y 2,65, banco en 6,72 y papelera en 13,45. Coordenadas aproximadas. El carril de paseo en v = 2,40 queda libre. En esa versión se desconocía la especie. Sigue pendiente confirmar el modelo de papelera. [Generador](../../tools/canaveral/boulevard.js). Serie actual ampliada a 22 vistas.

## G-C1 · Vehículos estacionados

La toma 1-000-000-000 de octubre de 2025 muestra una furgoneta blanca, un vehículo gris alto y varias carrocerías compactas. Se asigna una furgoneta sin rótulos en u = 4 junto a Megafruta. El camión que circulaba no se trata como plaza permanente. La serie y los colores restantes son aproximaciones para la visualización. Se mantienen los packs originales de Volta, sin matrículas.

[Carrocerías](../../tools/canaveral/parked-types.js) de 3,85 a 5,50 m con tres niveles en boulevard.js. La distancia intermedia conserva la carrocería detallada con guarniciones ligeras. Cada hueco comprueba el cruce y deja 52 cm longitudinales como mínimo entre vehículos de la misma fila. Las colisiones toman longitud y semiancho del modelo. El visor local pasa de 13 718 030 a 14 689 192 bytes (+971 162, sin compresión HTTP). Medir el coste de más lotes y la preparación antes de extender.

## G-C3 · Encuentro con Igualdad

La toma 1-002-330-000 (octubre de 2025) muestra tapa de registro cuadrada a ras de acera, fisura, pareja de bolardos negros, paso con dos bandas de cuadrados y trazo de detención. La cámara registro permite contrastar la disposición. La vista carga comprueba las diagonales amarillas de 1-000-060-000 y el espacio sin turismos. Geometría y desgaste estimados. [Marcas del cruce](../../tools/canaveral/markings.js) limitadas al centro local −82,576 / −31,655. Las fotos de octubre no confirman por sí solas el local de Loterías. Se conserva según la serie del usuario y la dirección que consta en el [listado de SELAE del 12/12/2026](https://www.loteriasyapuestas.es/f/loterias/documentos/Loter%C3%ADa%20Nacional/notas%20de%20prensa/PREMIOS_MAYORES_DEL_SORTEO_DE_LOTERIA_NACIONAL_SABADO_12_12_26.pdf).

## Segunda pasada B1 · Fondo desde Igualdad

Segunda serie de 16 cámaras y 32 capturas. Repetir solo las tres nuevas con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures patio garaje armarios fondo`. Se actualizaron también los conteos de R03 y R04. El [inventario del visor](../../tools/canaveral/neighbourhood.js) distingue los cuatro alzados recreados de los patios y extremos ocultos pendientes. Se mantienen nueve bloques parciales y ninguno totalmente validado.

Las fotos 007 y 008 muestran malla en cruz de dos hojas cerradas, un armario claro junto al portal y otro oscuro al fondo. La 009 deja ver las bandas, el ático y terrazas tras las copas. El recorrido del garaje tras la cancela, la planta del patio, los interiores y los cuartos técnicos no están validados. Se ha modelado solo el exterior del cierre con colisión. Los cuerpos de servicio siguen la rasante local con altura provisional de 2,79 m. Se corrigió un desfase vertical de aproximadamente 1 m causado por mezclar la cota del edificio y la de la acera.

## Tercera pasada B1 · Esquina de farmacia

En 1-003-330-000 y 1-004-300-000 de octubre de 2025 se observa el peto continuo, cerramiento en la primera terraza, lamas en el lateral, placas azules, dos cruces, rejillas en ambas caras, dos escaparates con estores y expositores, ventanilla y rótulo. El contenido de los carteles, el tipo de vidrio y las dimensiones son aproximados. Sin iluminación residencial en estos elementos. La cámara giro comprueba el canto de las dos cruces y botica los estores. Serie de 18 cámaras y 36 imágenes al ejecutar la comparación completa. Para comparar la esquina con la anterior, repetir con la serie farmacia y los nombres giro botica igualdad. La serie botica-base conserva el estado anterior en esta copia.

Tras el build ejecutar `node tools/canaveral/walk25.mjs --igualdad` para recorrer la acera desde la cancela a las 13, 20 y 23 h. Distancias redondeadas en work/delibes25/igualdad. En la primera prueba el portón detiene la marcha a 3 m del inicio, regreso a 0 m, ida de 15 m, vuelta al origen y salida de 27 m hacia la farmacia. Sin verificación de paso tras el cierre.

## Cuarta pasada B1 · Galerna

La fotografía 2-002-030-000 de octubre de 2025 confirma malla de doble hoja y estores, lamas en el frente, árbol y banco. La toma 2-003-090-000 de noviembre de 2025 muestra el giro de terraza, ladrillo oscuro, paño de ventilación, reja y pérgola de lona entre perfiles marrones. La longitud y el remate de fondo del [cierre](../../tools/canaveral/galerna.js) se estiman. Sin inferir el uso del espacio contiguo como garaje. Corregidos el rótulo y el hueco genérico que aparecía en el machón. Luminaria desplazada al exterior de la reja. Pendientes interior y dimensiones contrastadas.

Cuarta serie de 20 cámaras, 40 imágenes. galerna-base conserva el ángulo anterior. La serie terraza contiene galerna, terraza, lateral y pasaje. Ejecutar `node tools/canaveral/walk25.mjs --galerna` tras el build. Chrome local, 12 capturas en work/delibes25/galerna. Parada a 3 m del inicio a 13, 20 y 23 h, regreso a 0 m, recorrido de 18 m por el pasaje, vuelta a 0 m y salida de 10 m hacia la avenida. La posición aproximada de la farola no corta este trayecto. El control de Blender se limita al módulo de vivienda, sin la terraza comercial.

## R02 · Suelos del piloto

Ejecutar `python tools/canaveral/ground25.py work/atlas` con el entorno geográfico, admitiendo otra ruta al atlas. Abrir work/delibes25/suelos/index.html. El [cálculo](../../tools/canaveral/ground25.py) genera el CSV separado por punto y coma, control.json y un [mapa de consulta](../../tools/canaveral/ground25.html) que apunta a las ortofotos locales. Para trasladarlo, volver a generar con el catálogo de destino. Fuentes, resoluciones, fechas y licencias según el [atlas](ATLAS.md). Sin cambios automáticos del pavimento del paseo.

Celdas de 2 × 2 m, 64 píxeles por celda, centro en EPSG 25830. Mediana RGB y desviación del brillo por fecha. En Delibes el pavimento se oscurece entre las tomas. Se usan umbrales distintos y se descartan sombras profundas o mezclas de alto contraste. Excluir huellas de partes con plantas positivas y margen de 2 m. Restringir asfalto a 5 m de ejes rodados OSM y pavimento claro a 18 m de vías, incluidas peatonales. La vegetación indica color compatible, sin distinguir césped, árboles o material artificial. No mide altura.

| Celdas | PNOA 2023 | Madrid 2025 | Coincidencia de clase |
|---|---:|---:|---:|
| Asfalto | 4565 | 2527 | 1973 |
| Pavimento claro | 3987 | 2483 | 1529 |
| Tierra | 2904 | 6995 | 1377 |
| Vegetación | 711 | 779 | 292 |
| Edificación y margen | 14693 | 14693 | 14693 |
| Sin confirmar | 38676 | 38059 | 45672 |

Sobre 50 843 celdas exteriores se proponen 5171 coincidentes. En 22 controles elegidos visualmente para calibración sobre 2025 coinciden 21, una baldosa de mediana queda dudosa y no se asigna suelo a las dos piscinas ni a la sombra examinada. No es validación independiente. En la columna final entran en duda todos los cambios. La máscara catastral es común, incluso si la obra fue posterior al vuelo de 2023. El contraste favorece superficies estables. Las zonas nuevas requieren revisión manual, en particular jardines y solares. No extrapolar al barrio entero.

## R02 · Proporciones desde la otra acera

El [MDS fotogramétrico de Madrid de 2023](https://geoportal.madrid.es/IDEAM_WBGEOPORTAL/dataset.iam?id=MDS_2023) ofrece teselas de 1 km. La malla pública de distribución permite localizar la avenida cerca del límite entre 452-4473 y 452-4474. No contiene alturas. El portal de descargas devolvió HTTP 403. No se han leído cotas de esa fuente.

Ejecutar `python tools/canaveral/elevation25.py`. El [cálculo](../../tools/canaveral/elevation25.py) parte de capturas a 1249 × 1187 y pitch 0. En 2-054 se localizan ocho parejas de marcas al girar 30° entre 000, 030 y 060. La focal equivalente por giro en los tres encuadres da 592,42–595,74 píxeles, mediana 593,70. Se intersecta el rayo con el plano de Catastro en v = −1,66. Se miden cuatro intervalos entre las filas primera y quinta donde hay cristal visible. Las coordenadas de las cámaras proceden de manifest.csv y geo.py.

- Diciembre de 2023, 2-053, 054 y 055 a rumbo 030. Nueve medidas entre 2,92 y 3,00 m por piso. Control de octubre de 2025, 2-056-060-000. Dos medidas de 2,98 y 2,96 m. Conservar 2,95 m. La sensibilidad conjunta a ±1 m de profundidad, ±0,5° de orientación, ±3 píxeles de focal y ±2 píxeles en cada extremo abarca 2,76–3,17 m. No es un intervalo estadístico ni permite fijar la cubierta.
- En la 054, las bandas dan centros u = −12,66 y 8,17 y anchuras 9,61 y 9,70. Las terrazas individuales se centran en −20,41 y 15,94, el par en −2,32. La proyección ignora retranqueos pequeños. Contrastar antes de trasladar a otros planos.
- Para un contacto con la acera entre las filas de imagen 618 y 628, el centro de la primera banda queda a unos 6,14–7,09 m respecto del suelo local. Los coches ocultan puntos de apoyo. En el modelo la cota horizontal se toma en u = −2, v = −14 y la acera en u = 19 queda unos 1,03 m por encima de esa cota. No confundir alturas relativas con altitudes.

## R03 · Escalonamiento del ático y primer piso

La primera banda se sitúa a 7 m del plano horizontal del bloque, 82 cm por encima de la aproximación anterior. Se conserva el paso de planta. Los ejes de la fachada se ajustan a la estimación de R02. Los 7 m se traducen en unos 6 m sobre la acera de Igualdad y algo más de 7 en Galerna. Son cotas de trabajo. Se retiró la placa duplicada de la farmacia y se conservan las dos de esquina.

La extrusión agregada del distrito adelantaba los cuerpos altos hasta la fachada y ocultaba la viga. [Recorte de las dos piezas](../../tools/canaveral/setback25.js) en vista de calle y 3D. Plano y colisión conservan el perímetro anterior. Cada pieza mantiene dos grupos por material. Los dos recortes varían en menos de 0,001 m² el área proyectada de cubierta respecto de cada huella y no generan triángulos degenerados. Verificar con `node --test tools/canaveral/neighbourhood.test.js tools/canaveral/windows.test.js`. Los patios no se resuelven con este recorte. Blender sigue usando su envolvente neutra.

La comparación de áticos se hizo con 21 cámaras y 42 vistas. La serie completa incluye ahora 28 cámaras y 56 vistas. La cámara proporcion usa 2-056-060-000 y permite ver el hueco bajo la viga entre ambos áticos. La serie proporcion-base conserva la vista anterior en esta copia. Para comprobar los modos ejecutar `node tools/canaveral/walk25.mjs --plano`. Dos ciclos de paseo, mapa, plano, 3D y regreso en work/delibes25/plano. A 13 y 23 h el regreso conserva la posición y la disposición de luces. Hay diferencias de muestreo entre imágenes, media absoluta por canal 1,71 y 0,34 sobre 255 entre inicio y última vista del paseo. No se exige igualdad píxel a píxel.

## R02 y R03 · Terrazas, jambas y lamas

Ejecutar `python tools/canaveral/elevation25.py`. La función depth25 usa 17 pares de marcas en 2-053-030-000 de diciembre de 2023 y 2-056-060-000 de octubre de 2025. En la tercera imagen 2-054-030-000 de diciembre de 2023, reservada para comprobación, el error horizontal absoluto tiene mediana de 0,36 px y máximo de 2,77 px. Esto comprueba correspondencias, sin garantizar la exactitud absoluta de la cámara. La profundidad v de las marcas va de −2,01 a −2,99 m y varía a lo largo del frente. Se mantiene la alineación catastral de las esquinas. Las lecturas de los anchos entre jambas desde Galerna hacia la farmacia son 3,78, 9,68, 4,30, 4,24, 9,67 y 3,86 m.

Las tomas 2-002-090-020 de octubre de 2025 y 2-003-090-020 de noviembre de 2025 muestran por separado las terrazas empotradas y el vuelo abierto de la esquina de Galerna. La calle deja ver el intradós y las guías de toldos. En las franjas de cuatro ventanas hay lamas oscuras entre carpinterías, con doble anchura en el centro.

La [pared](../../tools/canaveral/avenue.js) mantiene las juntas de ladrillo alrededor de veinte terrazas y veinte huecos de ventanas o bandas. Se retrasa el fondo de la [envolvente de paseo](../../tools/canaveral/setback25.js) sin alterar la planta de colisión ni la cubierta del mapa. Revestimiento, lamas y ventanas comparten la cota de la planta. Las profundidades de 1,08 m de terraza y 32 cm de jamba son supuestos. Los paños de lamas se reúnen en una sola malla sin emisión. Quedan por contrastar cerramientos individuales, toldos, particiones de petos y profundidad de las terrazas.

Repetir tras la compilación con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures jambas avenida referencia proporcion retranqueo vuelo ferrokey galerna igualdad`. En esta copia, las series antes-logias, logias y jambas permiten comparar las mismas ocho cámaras con dos horas por cámara. Se conservan 77 paños con habitación y 138 ventanas. El generador de control simplifica las texturas de las lamas y representa el revestimiento con cajas.

## R03 · Coste anterior a los remates

Tras ejecutar Blender, repetir tres veces `node tools/canaveral/check-blender25.mjs`. El [control](../../tools/canaveral/check-blender25.mjs) abre y cierra Vite en 127.0.0.1:5288. En work/delibes25/webgl guarda dieciocho imágenes y control.json, que se sobrescribe en cada ejecución. En esta copia se conservan también jambas-1.json a jambas-3.json. [Lote de referencia](../../tools/canaveral/control25.js) idéntico al de Blender. [Ensayo WebGL](../../tools/canaveral/bench25.js) con iluminación Lambert, sin texturas, reloj ni roles de habitación, Chrome 159 y Radeon 8060S sobre Direct3D 11. Se alterna el orden en las seis cámaras, dos fotogramas de calentamiento y diez medidos en cada una. Se incluye lectura síncrona de un píxel. No incluye descarga, tráfico del paseo ni memoria total de GPU.

El lote de control incluye 2108 cajas. Sin descarte, las dos variantes de cajas envían 25 296 triángulos y la de bisel 227 664. Desde Ferrokey el navegador descarta siete grupos del GLB que quedan fuera de campo. Se registran por separado el total, el control sin descarte y las vistas por cámara.

| Variante | Búferes de geometría en bytes | Llamadas | Triángulos | Mediana por pasada | P90 por pasada |
|---|---:|---:|---:|---:|---:|
| Instancias | 161 048 | 1 | 25 296 | 0,3–0,5 ms | 0,5–0,7 ms |
| GLB de cajas | 1 360 512 | 16–23 | 24 756–25 296 | 0,4–0,5 ms | 0,5–0,8 ms |
| GLB con bisel | 9 754 272 | 16–23 | 222 804–227 664 | 0,4–0,6 ms | 0,6–0,9 ms |

La intersección sobre la unión de siluetas es 1 para las cajas y 0,99961–0,99987 con bisel. El error medio absoluto del RGB por canal no supera 0,004 y 0,584 respectivamente sobre 255. Se corrigió la conversión sRGB en Blender. Las cajas conservan el número de triángulos y la envolvente dentro de la tolerancia de 2 cm. El bisel multiplica por nueve las caras sin mejora apreciable de silueta. Se mantiene el lote en la escena. El tiempo aislado es demasiado corto para decidir por décimas de milisegundo. Pendientes R01 y una exportación con identidad por hueco si se ensaya otra pieza de Blender.

## R02 y R03 · Patios y perfil de cubierta

El campo interiores de `python tools/canaveral/audit25.py work/atlas` identifica las partes de una planta que ocupan huecos de la unión de las plantas superiores. Los dos patios de la pieza del 25 miden 75,76 y 75,78 m². Centros u/v de oeste a este en −12,31 / −14,49 y 8,34 / −14,48. Tras retirar un metro de borde quedan 667 píxeles por patio. Mediana de luminancia en la ortofoto de 2023 de 61 y 76 y en 2025 de 43 y 48. La sombra impide asignar color. La [prueba del distrito real](../../tools/canaveral/neighbourhood.test.js) incluye ahora los anillos interiores y seis intersecciones verticales, tres por patio. Alcanzan la cubierta de planta baja a la altura de modelo de 4,50 m. Queda sin medir la altura de esos forjados y sin documentar los huecos interiores.

Dos partes de nueve plantas ocupan 16,63 m² y 62,82 m². La malla general las había unido a la planta octava a 26,25 m. La parte mayor da medianas RGB filtradas 184/185/176 y 167/166/159, con variación entre años. La posición y el perfil visible se contrastan con `python tools/canaveral/elevation25.py`. La función skyline25 cruza las tomas de diciembre de 2023 2-053-030-000 y de octubre de 2025 2-056-060-000 y proyecta en la de diciembre de 2023 2-054-030-000. Errores horizontales de 0,43, 0,42, −0,02 y −0,39 px en las dos esquinas occidentales, el quiebro central y el mástil. Son lecturas sobre las mismas panorámicas de calibración. No miden la precisión de las alturas.

Con primera fila a 7 m, el cruce libre estima 31,61–31,84 m en las tres aristas y 36,15–36,54 m en la punta del mástil. Al fijar v según Catastro, los extremos visibles del centro dan 31,25–31,49 m y los dos petos del ático 27,41–27,90 m. Se adoptan 31,45 y 31,54 m en los cuerpos centrales y occidental, petos de 27,46 y 27,64 y punta a 36,36. Secciones, escalón delantero, color de albardillas y pequeño equipo de antena aproximados. Sin ventanas ni emisión en los remates. Se conserva la malla de plano.

Repetir tras la compilación con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures remates avenida referencia proporcion retranqueo vuelo ferrokey galerna igualdad fondo garaje`. Veinte vistas del paseo en work/delibes25/remates. Las cámaras de control de Blender y WebGL comparten ahora [una lista](../../tools/canaveral/control25.js) que añade cubierta, vista sintética a 55 m, inclinación −43°. La primera versión de esa envolvente neutra rellenaba los patios y dejaba parte de los remates sin apoyo. Se descarta la tanda remates del ensayo aislado. La revisión patios usa quince prismas de apoyo y comprueba las seis intersecciones contra el distrito y la continuidad bajo los dos remates.

### Coste con patios y perfil alto

Mismos comandos, siete vistas y tres pasadas de 70 muestras por variante. Guardar una copia de control.json como patios-1.json, patios-2.json y patios-3.json en work/delibes25/webgl. El control de 2144 cajas da 25 728 triángulos. La cámara elevada permite comprobar apoyos y vacíos. Se mantiene la decisión de usar instancias, con una llamada frente a 17–24. La intersección sobre la unión de siluetas da 1 para cajas y 0,99957–0,99989 para bisel. El error medio por canal no supera 0,004 y 0,584.

| Variante | Bytes de geometría | Triángulos enviados | Mediana por pasada | P90 por pasada |
|---|---:|---:|---:|---:|
| Instancias | 163 784 | 25 728 | 0,4 ms | 0,7–0,8 ms |
| GLB de cajas | 1 383 840 | 25 188–25 728 | 0,4–0,5 ms | 0,8–1,0 ms |
| GLB con bisel | 9 919 656 | 226 692–231 552 | 0,5 ms | 0,7–1,0 ms |

## R02 y R03 · Igualdad desde las posiciones 005 y 006

En octubre de 2025, 1-005-300-020 y 1-006-270-020 dejan ver las esquinas superiores de la tercera banda. La función igualdad25 de elevation25.py deshace los 20° de inclinación y cruza los dos rayos por límite. La mediana u = 26,80 m coincide con el plano de revestimiento u = 26,82. Los nueve bordes visibles en la misma 005 a inclinación nula se apartan 5 cm de mediana y 9 cm de máximo. Es un control de lectura en la misma panorámica. De avenida a trasera, ejes v de −11,11, −13,40, −15,68, −18,17 y −21,52 m, anchos de 1,17, 1,64, 1,63, 1,54 y 1,55 m. El paño oscuro más ancho queda junto al quinto hueco.

En delibes25.js, avenue.js y setback25.js se conserva el contorno para plano y colisión. Los montantes y jambas quedan dentro del revestimiento. Los 25 huecos laterales mantienen el reparto de roles. Repetir tras la compilación con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures laterales25 igualdad banda giro botica fondo avenida proporcion`. Catorce vistas, incluidas las nocturnas de frente y en ángulo. En esta fase faltan la farola con papelera y la señal de paso de 005, la identificación del zócalo de 006 y el soporte cilíndrico en las terrazas de la trasera.

## R02 y R03 · Pasaje de Galerna en oblicua

Sin frontal de calle, se usan 2-003-060-020 de noviembre de 2025 y 2-004-090-020 de octubre. La función passage25 de elevation25.py mide en la tercera banda los ejes v de −20,74, −18,72, −15,27, −12,11 y −10,20 m con vanos de 1,70, 1,58, 1,59, 1,09 y 1,64 m. Mediana u de −30,64 y revestimiento conservado a −30,8. Al proyectar los diez bordes en 2-005-090-020 de octubre, el error horizontal mediano es de 0,37 px y el máximo de 1,44 px. La lectura del primer paño oscuro estrecho es la más sensible. Suponer constantes los límites en las cinco filas. La primera y cuarta terrazas tienen cierre visible por el pasaje. La farola pertenece al paseo junto a Galerna.

En el visor se comparten la textura de ladrillo, la construcción de los paños y las jambas entre laterales. El ancho y el orden dependen de la cara. La malla de paseo retrocede tras los huecos sin tocar la planta de colisión ni el plano. Ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures laterales pasajeCerca pasajeMedio pasajeLejos lateral igualdad banda galerna vuelo avenida proporcion`. Veinte fotos de control del visor, 17/17 pruebas. Las tres vistas nuevas y banda elevan el total a cuarenta cámaras. En pasajeLejos quedan por corregir el remate lateral del ático e interferencias del gimnasio y el arbolado.

Control laterales-1.json a laterales-3.json en work/delibes25/webgl. Nueve vistas comunes, incluida cubierta y dos nuevas de pasaje e Igualdad. 90 muestras por vuelta. Las 2320 cajas de control requieren 177 160 B y 27 840 triángulos. GLB de cajas 1 497 888 B y GLB de bisel 11 395 992 B con 250 560 triángulos. La silueta de cajas coincide en las nueve, la de bisel arroja 0,99947–0,99989. Se mantiene una llamada frente a 17–24. Medianas por variante de 0,4–0,5, 0,4–0,5 y 0,5–0,6 ms en el ensayo aislado. No incluye los materiales del paseo.

## R02 y R03 · Ático sobre Galerna

La función attic25 en elevation25.py usa las posiciones 2-004 a 006 a rumbo 090, inclinación 020, octubre de 2025. En 005 se toma la mediana de la altura de cámara deducida de cinco filas, 0,96 m respecto de la cota del edificio, en una acera en pendiente. Situando la pared a u = −25,94 según Catastro, los cuatro huecos quedan entre v = −21,32 y −9,66 con bordes superiores de 25,58 a 26,08 m. El saliente ciego que separa ambas parejas da u = −26,79 a −26,93 en su extremo de fondo y de −25,90 a −27,73 en el delantero. Se aproxima como prisma a −26,90, hasta 29 m, apoyado en la cubierta, con dos pequeños vuelos. Profundidad, extremos ocultos y función del cuerpo ciego sin confirmar. Se ha suprimido la trama genérica bajo esos huecos en setback25.js. La variante de ensayo laterales precede a esta revisión.

Tras compilar, repetir con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures aticoOeste atico pasajeCerca pasajeMedio pasajeLejos lateral igualdad banda galerna vuelo avenida proporcion`. Usar aticoOeste, la serie atico contiene una prueba intermedia con persianas cerradas. Once vistas en dos horarios, pruebas 17/17. Las cuatro ventanas altas llevan solo el rol de cristal de vivienda. La serie completa alcanza 41 cámaras.

## G-C2 · Señal de Igualdad y encuadre del pasaje

Octubre de 2025, posiciones 1-004-000-000 y 1-005-270-000. En elevation25.py usar triangulate con cámaras (36.39,−6,0), (36.69,−16.23,270) y focal 593,7. Columnas 647/859 para el poste de luz, 746/642 para la señal, 548/231 y 676/324 para los bolardos. Resultados u/v en metros de 30,78/−14,88, 33,06/−13,90, 33,75/−8,96 y 33,70/−10,77. La altura del poste se estima por los 570 píxeles de la 004 y una profundidad de 10,5 m. Se adoptan 10 m. [Farolas](../../tools/canaveral/planting.js) y [mobiliario](../../tools/canaveral/boulevard.js). Para conservar el rebaje del visor en 33,61/−9,53 se trasladan los bolardos a u 33,18 y v −8,62 y −10,44. La papelera junto a la farola es una reproducción aproximada.

Siete aligustres del tramo que encuadra Galerna, según la misma fuente municipal de arbolado. Registros 7408549, 7408550, 10128921, 7408548, 7408546, 7408545 y 7408544. Altura de 3,5 m salvo el tercero de 3 m. Las copas del tramo entre gimnasio y pasaje ya no se colocan por repetición. Se desplaza el banco que coincidía con el tronco del 7408545 a medio camino del anterior. El gimnasio mantiene la profundidad provisional.

Compilar y ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures senales senal farola aligustres15 igualdad banda giro pasajeMedio atico`. Dieciséis vistas comparables con senales-base en esta copia. Serie completa de 44 cámaras. En `node tools/canaveral/walk25.mjs --cruce` de 13 y 23 h, 5 m entre postes, 12 m en la mediana y vuelta a 0 m, ocho vistas. Repetir con --igualdad para recorrer la acera, desde la cancela hasta 27 m hacia la farmacia sin bloqueo. Pendiente el ramal de pavimento y la bahía de aparcamiento. La geometría de calle simplificada usa un bordillo recto.

## G-C3 · Rebaje de Igualdad

[Revestimiento](../../tools/canaveral/pavement.js) con paso de botones en la rampa y acanaladura hacia la fachada. Cortar en el quiebro del rebaje y adaptar a la pendiente. El centro de la arqueta de 72 cm se aproxima con las columnas 719/580 en las vistas 1-004 y 005 anteriores, u 32,96 y v −13,24. Se eliminan las copias exactas del mismo acceso que llegan de dos celdas. La arqueta y la franja se dibujan juntas. Compilar y ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures guia senal farola botica igualdad registro` y `node tools/canaveral/walk25.mjs --cruce`. Diez imágenes y ocho de recorrido en work/delibes25, pruebas del piloto 17/17.

## G-C3 · Salida de Igualdad

Octubre de 2025, 1-004 y 005 a rumbo 210. Dos ceda en la calzada, separador longitudinal, discontinuas y dos señales verticales. La señal de la farmacia, columnas 584 y 888 en 1-004 a 270 y 1-005 a 210, da u 31,78 y v −2,35. La posición de la otra se ajusta a la isla de separación. No se asigna un pictograma al reverso oculto. Los carriles del visor miden unos 3,35 m. Adaptar los dos centros a u 35,29 y 38,64. Las marcas de la isleta rayada quedan pendientes por la diferencia de ancho. La foto 1-003-240-000 muestra barreras temporales en la mediana. Se desconoce la vigencia de las obras.

Repetir tras compilar con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures ceda ceda cedaLateral incorporacion mediana senal giro`. Evidencias en work/delibes25/ceda, doce imágenes y --cruce ocho, 17/17 pruebas. Las cuatro vistas nuevas llevan la serie completa a 48 cámaras.

## G-C3 · Modulación de acera y registros

[Análisis](../../tools/canaveral/slabs25.py) con NumPy y Pillow. Ejecutar `python tools/canaveral/slabs25.py ../MappeoBarrio/captures`. La proyección de suelo horizontal a 1 cm usa las fotos 1-004 y 005 a 270 y 002 a 330, octubre de 2025. En la primera, con altura estimada de 1,84 m, el contraste en v muestra períodos de 62,1 y 30,1 cm. El primer máximo se desplaza a 60,2–66,1 al variar un 5 % la altura. En la segunda, a 1,86 m, el máximo de v cae en 43,6 cm. El patrón no se repite de manera uniforme y el mobiliario aporta bordes ajenos a las juntas. Conservar las losas provisionales de 60 × 40 cm de daylight.js.

Las columnas 1066/633 y 997/715 de 1-003-330-000 y 1-004-270-000 dan dos tapas en 29,34/−1,31 y 28,27/−2,08. Las pequeñas, solo legibles en 003, se estiman con el suelo a 1,84 m bajo la cámara, píxeles (505,790) y (553,793). Las cinco tapas de esta esquina, incluida la previa de Delibes, se adaptan a la pendiente en el lote de bordes de boulevard.js. Serie de 49 cámaras. Tras compilar repetir `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures tapasRasante tapas cedaLateral giro registro`. Ocho tomas, pruebas 17/17.

## G-C2 · Semáforos en el paso de Ferrokey

[Semáforos](../../tools/canaveral/signals.js) bajos con repetidor y figuras de peatón para el paso en x −82,576 y z −31,655. Triangulación de 1-001 a 030 y 1-003 a 330, columnas 657 y 403, u 17,52 y v 2,87. Para la mediana 1-001 a 210 y 1-003 a 240, columnas 673 y 825, u 17,65 y v 19,16. Octubre de 2025. En el modelo el bordillo de la mediana está en v 19,65, por lo que su poste se planta en 20,22. Fases de 36 s del juego, sin tiempos municipales medidos.

Compilar y ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures semaforos peaton isla mediana registro giro local`, `node tools/canaveral/walk25.mjs --semaforo` y `node tools/canaveral/walk25.mjs --acera`. Doce capturas comparables, catorce de control de fases y diez en la acera. La figura se pone verde tras el ámbar y el intervalo de rojo de vehículos. La marcha empieza a partir de 18,4 s del ciclo. Recorrido de 20 m hasta la mediana y vuelta a 0 m a las 13 y las 23 h. No se fuerza el cambio de luces ni se mide la velocidad de una persona. Perfil Ultra. 17/17 pruebas. Serie completa de 51 cámaras.

## G-C2 · Mediana frente al 25

Entre u −36 y 17 aparecen 23 pies en el inventario municipal citado en R02. Filtrar el CSV de [trees25.py](../../tools/canaveral/trees25.py) entre v 17 y 38. Hay dos filas de ocho almeces y una central de seis fresnos y una zelkova (9045333). En [boulevard.js](../../tools/canaveral/boulevard.js) las filas exteriores pasan a v 20,31 y 33,40 para encajar los alcorques del visor. Las dos caras de la farola comparten eje. Mantener el tramo central despejado junto al cruce.

Las fotos 1-000, 2-000 y 2-002 a 210° de octubre de 2025 muestran tutores, bancos mirando al paseo, seto denso, arbustos separados, matas y parterres de tierra. Con v 20 se leen alturas de copa de 6,25, 5,78 y 6,18 m en u 9,62, 1,94 y −5,81 frente a 4 m de inventario. La triangulación en las dos primeras fotos devuelve u/v 2,41/19,24 para el tronco, 0,60/20,17 para el banco y 1,91/26,07 para la farola. Ajustes según la posición del bordillo. Resto de alturas y tamaños aproximados. La zelkova comparte provisionalmente la silueta de fresno. Las hojas no reproducen la variación estacional ni se ha comprobado el riego.

Tras compilar, ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mediana25 almeces fresnos parterre isla mediana peaton avenida referencia proporcion`. Nueve cámaras, 18 imágenes, 54 cámaras en el conjunto del 25. `node tools/canaveral/walk25.mjs --mediana` comprueba la franja libre en v 24,20. Ida de 51–52 m y regreso al origen a las 13 y a las 23 h. El paso con los dos bolardos separados 1,82 m mantiene los 20 m de ida y vuelta a 0 m de --semaforo. --cruce da 12 m en Igualdad y vuelta al origen.

## R02 · Ampliación a doce bloques

Ejecutar `python tools/canaveral/audit25.py work/atlas` sobre el atlas ya generado y sumar el campo muestras. El conjunto de cinco bloques de la tabla inicial se amplía con los siete siguientes. Cero lecturas positivas de MDSnE en 1322 muestras. Los índices RGB son medianas en zonas interiores de cubierta tras la selección de luz. La tesela municipal mad--1_0.jpg, de 25 cm como la central, cubre los tres bloques occidentales recortados por el límite anterior. Si falta, revisar cobertura_muestra_pct por año antes de usar los valores. Se evita mezclar resoluciones de 25 cm y 1 m.

| Parcela y centro UTM | Área sobre bajos en m² | MDSnE interior | Cobertura PNOA 2023 | RGB 2023 | RGB Madrid 2025 con cobertura completa |
|---|---:|---:|---:|---|---|
| [2331205](ESCOBAR75.md) · 452263, 4472899 | 669 | 62 | 100 % | 185 184 172 | 159 153 142 |
| [2331204 · bloque de bandas](PELABRAVO.md) · 452227, 4472924 | 672 | 69 | 100 % | 207 209 202 | 172 167 155 |
| 2331206 · 452161, 4472969 | 639 | 65 | 83,7 % | 183 178 161 | 154 147 131 |
| 2331206 · 452198, 4472944 | 646 | 62 | 100 % | 183 177 161 | 160 152 137 |
| 2331203 · 452148, 4472910 | 1284 | 123 | 35,3 % | 188 186 174 | 163 158 145 |
| 2230108 · 452124, 4472874 | 1217 | 112 | 0 % | Sin muestra | 132 135 134 |
| 2230109 · 452188, 4472829 | 1224 | 117 | 100 % | 179 178 167 | 155 153 150 |

La [capa municipal de alturas](https://geoportal.madrid.es/IDEAM_WBGEOPORTAL/dataset.iam?id=ALTURAS_EDIFICIOS) emplea la cota superior de cada parte y la cota mínima de la huella. Por tanto tampoco equivale a la altura sobre la acera de una foto. El 02/01/2027 [la consulta acotada al piloto](https://sigma.madrid.es/hosted/rest/services/cartografia/EDIFICIOS_ALTURAS/MapServer/0/query?geometry=452080,4472790,452385,4473125&geometryType=esriGeometryEnvelope&inSR=25830&spatialRel=esriSpatialRelIntersects&outFields=OBJECTID,ALTURA,Z_EDIFICIO_CAMBIO_ALTURA,Z_EDIFICIO_HUELLA,ORIGEN,ID_3D&returnGeometry=true&outSR=25830&f=json) respondió 503 y la descarga de la ficha 403. No se asignaron valores de ese servicio.

R02 · En el contraste de posiciones del 02/01/2027 se cambiaron los redondeos a metros de giro, botica, ferrokey, esquina y registro por las coordenadas del manifiesto con dos decimales. Repetir la serie encuadres con esas cinco cámaras. Carga y derecha conservan puntos de inspección de cerca distintos de los de la foto, sin superposición.

## R03 · Control tras el ático de Galerna

El 2 de enero de 2027 se han repetido los comandos de Blender y WebGL en esta misma copia, guardando cada control.json como final-1.json a final-3.json en work/delibes25/webgl. Nueve cámaras con dos visuales laterales y cubierta. Se generan 18 imágenes en Blender y 27 en WebGL por pasada. Las 2349 cajas incluyen la envolvente neutra. Coste de los atributos, índices y matrices medidos por bench25.js, separado del tamaño de los ficheros.

| Variante | Triángulos completos | Bytes en el ensayo | Bytes GLB | Llamadas por vista | Medianas en ms, 90 muestras por vuelta |
| --- | ---: | ---: | ---: | ---: | --- |
| Generador | 28 188 | 179 364 | — | 1 | 0,5 / 0,5 / 0,5 |
| Cajas Blender | 28 188 | 1 516 680 | 1 534 664 | 17–24 | 0,5 / 0,5 / 0,5 |
| Bisel Blender | 253 692 | 11 554 944 | 11 574 016 | 17–24 | 0,6 / 0,6 / 0,5 |

Intersección sobre unión de las siluetas de cajas igual a 1 en las nueve vistas. Bisel entre 0,99948 y 0,99988. Se mantiene el generador por coste de almacenamiento, llamadas, edición y roles de luz. La diferencia temporal está cerca de la precisión del reloj. Falta comparar el paseo completo en R01.

## R06 · Revisión conjunta del 2 de enero de 2027

Se usa la misma página de paseo para todos los puntos. [Catálogo](../../tools/canaveral/cameras25.mjs), [captura](../../tools/canaveral/compare25.mjs), [revisión](../../tools/canaveral/review25.mjs) e [inventario de referencias](../../tools/canaveral/references25.py). Desde la raíz, adaptar la ruta a las capturas locales. La comprobación de coordenadas usa el entorno Python de geo.py y Pillow. La generación recorre las trece series y reemplaza las vistas locales de sus carpetas actual. Los ficheros de base quedan intactos.

```sh
npm run build:canaveral
python tools/canaveral/references25.py ../MappeoBarrio/captures
node tools/canaveral/review25.mjs --generar ../MappeoBarrio/captures
node tools/canaveral/review25.mjs
```

La última orden comprueba las parejas existentes sin abrir Chrome. Revisa huella de compilación, coordenadas, fecha, horas, tamaño de imagen, enlace y cambio de contenido. Genera work/delibes25/revision.html y revision.json. Abrir la pareja para pasar a las fotos en su ubicación original. No distribuir los índices con rutas locales.

- 205 cámaras previstas. De las 144 con Street View, 142 coinciden en rumbo y posición dentro de 20 cm respecto a los manifiestos de 72 posiciones. El margen cubre el redondeo del catálogo. No implica exactitud del GPS ni de altura del ojo. Carga está desplazada 3,902 m y derecha 9,103 m. El giro también cambia, sin superposición en ambas. Otras 25 cámaras parten de fotos propias sin posición precisa, con transformación estimada en ajuste de la 011. Las 36 restantes son de control sin foto. Inventario en work/delibes25/referencias.csv.
- Chrome 159.0.8154.113 a 800 × 540. `node tools/canaveral/walk25.mjs`, copia de control.json en recorrido/final.json. Vuelta a cero tras giros y parada a 4 m ante el local. En 30,007 s, 3600 cuadros, P99 de 9,7 ms y máximo de 18,8 ms. De Medio a Alto a los 10,021 s y a Ultra a los 20,036 s. Es una parada y no incluye los giros.
- `node tools/canaveral/touch25.mjs`, 390 × 844 y densidad 2 emuladas. Vuelta a cero desde 4 m, archivo y mapa de día y noche. El primer giro necesitó 1641,7 ms para 1433,5 ms de simulación, intervalo máximo de 175,1 ms. El segundo 1433,0 ms y máximo de 8,8 ms. Persiste la incidencia del primer giro.

### Cambio de perfil con la cámara fija

```sh
node tools/canaveral/compare25.mjs ../MappeoBarrio/captures perfiles --perfiles habitacion sesgo local avenida pasaje garaje
node tools/canaveral/compare25.mjs ../MappeoBarrio/captures jardines-perfiles --perfiles testero oeste
node tools/canaveral/compare25.mjs ../MappeoBarrio/captures bandas-perfiles --perfiles ajuste
```

54 imágenes. Tras la pareja en Medio se guardan las 23 h en Bajo, Alto, Ultra y Medio, sufijos -0, -2, -3 y -1. Con Pillow, comparar los RGB de nombre-23.png y nombre-23-1.png con ImageChops.difference. Ocho retornos idénticos y cinco píxeles distintos en garaje dentro de (112,49,114,52), diferencia máxima 2 sobre 255.

En habitacion, media de gris de cuadros de 5 × 5 centrados en (398,384), (299,374), (307,251), (309,165) y (407,43). Valores 182, 52, 60, 196, 198 en Medio y 121, 17, 21, 141, 145 en Bajo. Se conservan las mismas tres ventanas encendidas. En sesgo se ven las mismas luces desde un lado y parte de la primera queda tras el árbol.

El salto de luminosidad en Bajo es visible. Media de los 840 × 690 píxeles con ImageStat.Stat(im.convert('L')).mean[0]. En avenida pasa de 39,7 a 16,0 y en local de 45,7 a 16,1. Bajo fija shadow a cero en quality.js, desactiva HDR en daylight.js y dibuja sin Finish en optics.js. Pendiente evaluar con R01 la exposición de ese perfil y el primer giro en móvil físico. Sin cambios de perfil ni de visor en esta prueba.

### Barrido del escaparate y la vivienda

`node tools/canaveral/walk25.mjs --barrido` genera work/delibes25/barrido/index.html, control.json y 32 PNG del visor. Ejecutarlo antes de review25.mjs para que figure en el índice de la misma compilación. Mando estándar simulado con eje ±0,48 y velocidad nominal de 1,28 m/s. La ida recorre desde Ferrokey hacia Megafruta y la vuelta eleva el punto de vista. A las 13 y 23 h el visor fue mostrando los 7 m y la vuelta a 0. La distancia está redondeada, cada captura se solicita con el mando aún activo salvo en los extremos. No usar la secuencia para cronometrar el renderizado.

Entre los metros 3 y 5 se ven el montante y la cortina con el cristal todavía encendido. Las ramas pasan por delante del mismo hueco al caminar. En el escaparate, revisar la puerta y la continuidad de las estanterías entre 0 y 3. Se probó el deslizador a 390 y 1070 px de ancho, con ocho pasos en cada uno y sin desbordamiento horizontal. La tabla de orígenes, rumbos y salidas de las 25 rutas en walk25.mjs coincide con la selección anterior.

### Resultado de las trece series

El índice de la compilación común reúne 410 imágenes de juego, 169 encuadres con referencia, 143 superposiciones y cero referencias ausentes. Delibes 25 ocupa 54 parejas. El índice de revisión permite filtrar por grupo, fuente, superposición y texto. Comprobados en Chrome a 1280 y 390 px los filtros, el enlace al ángulo ferrokey, la elección de las 23 h y el extremo del deslizador. No se califica una cara como validada a partir de la mera existencia de una foto.

Tras `node tools/canaveral/cost25.mjs`, 108 801 830 bytes de matrices y geometría sin duplicados antes del filtrado. En work/delibes25/coste.json, los dos lotes de fachada de imperio.js suman 11 994 piezas y 961 200 bytes. El HTML del paseo local ocupa 14 749 289 bytes. El control de inicio de la primera serie ocupa 13 711 468, con una pequeña diferencia en el texto de las coordenadas de inicio. No interpretar estas cifras como memoria total de GPU, transferencia comprimida o tiempos de carga.
