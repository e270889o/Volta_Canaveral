# Las dos alas de 2331206 entre Delibes e Imperio Argentina

[Fichas por inmueble](BUILDINGS.md) · 02/01/2027. El acceso desde el pasaje identifica el conjunto como avenida de Miguel Delibes 30 a 44 en la foto propia 006. Las fichas públicas del [34](https://www.idealista.com/maps/madrid-madrid/avenida-miguel-delibes/34/) y el [44](https://www.idealista.com/maps/madrid-madrid/avenida-miguel-delibes/44/) remiten a 2331206VK5723A, con año 2018 y distinto número de plantas. No se asigna un portal concreto a cada ala. El [frente de la avenida](DELIBES30.md) es otra pieza.

Fotos propias delibes-001, uso local. Fecha e inclinación desconocidas, cámara aproximada según el manifiesto sin GPS. En [el comparador](../../tools/canaveral/compare25.mjs) se enlazan los originales sin ajuste angular. Street View de octubre de 2025 según la fecha visible del barrido. Las posiciones 074, 075, 077 y 078 de Delibes dir1 corresponden a 008, 009, 011 y 012 del Alto dir1. No contar las repeticiones como comprobación independiente.

## 452161-4472969 · Paseo del Alto

| Cara | Evidencia | Visible y pendiente |
|---|---|---|
| Paseo | 1-074-120-000, 1-075-120-000 y 1-077-090-000 | Cuatro filas sobre zócalo de grafito. Cuatro ejes de miradores con dos ventanas entre cada pareja y seis en el centro. Ladrillo crema, paño oscuro hacia Delibes, persianas y ático gris más corto. Setos ocultan parte del bajo. |
| Hacia Delibes | Propia 028 | Paños ciegos de ladrillo claro y grafito a los lados, huecos y terrazas intercalados en el centro. Pérgola de lamas en cubierta. Murete, armarios y cerrajería junto al paseo. |
| Hacia Imperio | 1-078-090-000 y propia 020 a la izquierda, al fondo | Retranqueo del ático y pérgola. Solo parte de las ventanas y el tramo de balcón. Verificar los cierres sin duplicar la otra cara. |
| Patio | Propia 020 al fondo | Miradores y retornos de ladrillo oscuro y claro. Falta un frontal del tramo central. |

Huella del visor de 640 m². Plano del paseo en u −110,58. Patio en u −95,98 con entrante central hasta −98,58 y salientes hasta −95,22. Testeros en v 102,43 y 147,43. La [auditoría](DELIBES25.md#r02--ampliación-a-doce-bloques) cubre el 83,7 % del área interior de muestreo en 2023 y toda en 2025. Tres caras exteriores con referencias parciales y solo un fragmento del patio.

## 452198-4472944 · Pasaje del 30 al 44

| Cara | Evidencia | Visible y pendiente |
|---|---|---|
| Pasaje | Propias 005, 009, 012 y 020 | Dos parejas de miradores, plantas de ladrillo claro y remate oscuro. Persianas de aluminio independientes de los vidrios. Valla con ocultación, rejilla de ventilación y farola. Falta una frontal métrica. |
| Hacia Delibes | Propia 005 a la derecha | Esquina de cristal oscuro, paño ciego crema y balcones con antepecho opaco. La reja y el espejo ocultan la rampa. |
| Hacia Imperio | Propia 020 | Cuatro niveles de terrazas con cerramientos diferentes. Paño ciego claro al patio y oscuro hacia la calle. Portón, espejo convexo y bolardos amarillos. |
| Patio | Sin frontal | Conservar el entrante central catastral como referencia. No se acredita la carpintería. |

Huella del visor de 648 m². Plano de fachada en u −52,09, miradores hasta −51,34. Desde Delibes se extienden entre v 104,08–106,88, 113,09–115,29, 134,59–136,79 y 143,00–145,80. Patio en u −66,70 con entrante central hasta −64,09. Tres caras exteriores con evidencia parcial. Ninguna de las dos alas aprobada en conjunto.

## Repetición

Ejecutar `npm run build:canaveral` y luego `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures alto-base` y `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures vial-base`. Cada índice de work/delibes25 incluye seis puntos con día y noche. El alzado perpendicular al pasaje y el del patio son controles del visor sin fotografía. En el modelo inicial [imperio.js](../../tools/canaveral/imperio.js) y [cross-streets.js](../../tools/canaveral/cross-streets.js) muestran cinco filas completas, un ático adicional y testeros de balcón continuo idénticos. Conservar como referencia al corregir la silueta.

## R02 · Filas de Alto y planos de cubierta

`python tools/canaveral/elevation25.py` triangula doce ejes y bordes de 1-074 y 075 a 120°. Los extremos aparentes dan v 102,04 y 146,16. La separación mediana sobre el plano u −110,58 es 3,046 m en ambas vistas para tres intervalos, con primera fila 4,15 y 4,20 m sobre la cámara. No se conoce su altura exacta. La diferencia de rasante del modelo entre las cámaras y el origen de la pieza es de unos 2,76 m. La primera fila a 5,8 m del origen es demasiado baja en la comparativa frontal.

En partes.geojson de [atlas.py](../../tools/canaveral/atlas.py), filtrar por 2331206VK5723A. Las partes tienen cinco plantas en los extremos y seis al centro. En Alto y pasaje la sexta planta llega al frente entre v 115,67 y 134,19, se retira 1,61 m en las franjas contiguas y desaparece antes de v 107,27 y después de 142,58. La altura de 20,35 m del distrito procede de una aproximación. No usar las nueve plantas máximas de parcela para dimensionar estas alas.

## G-B2 · Silueta de las alas del piloto

Repetir la comparación con series alto-actual y vial-actual. Cuatro filas completas por ala y una parcial en el ático. Las ventanas tienen un único vidrio residencial con perspectiva por hueco. En la frontal del Alto la franja oscura y los seis ejes centrales se aproximan a la foto, con el perfil superior todavía algo bajo y los miradores exteriores desfasados. El arranque a 8,55 m del origen de Alto y 5,8 m del pasaje es una hipótesis de ajuste visual al MDT. Revisar si llegan cotas de cubierta. Los testeros conservan distintas combinaciones de terraza y cierre. Falta confirmar el orientado a Imperio del Alto, los interiores y los dos patios.

En [el inventario](../../tools/canaveral/neighbourhood.js) se acreditan dos caras del Alto y tres del pasaje con modelo y foto, sin aprobar los edificios completos. En la generación de las dos alas, el recuento en box pasa de 1385 piezas a 1120. Los 164 centros residenciales son distintos. Sin añadir lotes. Se revisaron las frontales y las oblicuas de noche en Chrome. `node --test tools/canaveral/windows.test.js` da 4/4, `node --test tools/canaveral/*.test.js` 17/17 y tras anotar las caras `node --test tools/canaveral/neighbourhood.test.js` 3/3.

## G-C2 · Paseo del Alto

Repetir con el [inventario municipal y las ortofotos](DELIBES25.md) y `python tools/canaveral/trees25.py work/atlas --oeste`. En work/delibes25/arbolado/alto.csv hay 31 posiciones que sustituyen cinco aproximaciones. Diez perales de flor, cinco moreras sin fruto, cinco acacias de Constantinopla, seis tilos, tres jaboneros y dos liquidámbares. Estas tres últimas especies comparten respectivamente la forma de fresno, morera y peral. Las alturas visuales de los perales entre 4,1 y 6,9 m son estimaciones, distintas de las registradas. El mosaico occidental municipal amplía la comparación de 2025. En 2023 el campo vacío indica falta de cobertura.

Referencias 1-072 a 076 a 120° en octubre de 2025. La abertura del seto en 076 entre las columnas 214 y 670 proyectada en u −141,45 recorre v 137,33 a 142,07. Junto al camino de arena se identifican banco y papelera en torno a v 133,73, farola a 129,8 y peral a 129,92. Cuatro puntos de luz aproximados. La franja pavimentada junto al muro se extiende de u −115 a −111. El seto usa un núcleo opaco con textura de hojas para evitar franjas lisas.

Tras el build, repetir la serie alto-final con compare25.mjs (18 vistas), y setos-final fresnos isla pasaje giro (8 vistas). En acceso-13 queda una trama fina sobre la arena en ángulo. Antes del último ajuste de textura, `node tools/canaveral/walk25.mjs --alto` alcanzó 10 y 22 m con giro y regreso a 0. Con `--paseo` se alcanzaron 39 y 77 m con regreso a 0, en ambos casos a las 13 y 23 h.

## G-C3 · Rejas y registros

En la foto 028 el cerramiento de Alto alterna malla abierta, caseta clara con dos hojas y rejillas arriba y abajo, cuatro parejas de tapas bajas y paños con ocultación. La posición del cuerpo alto en v 92–94,5 y el final de los registros en v 101 son estimaciones visuales. La caseta y los registros eran seis cajas iguales en v 85–89,6, detrás de la cámara del comparador. Sin fecha de la foto ni dimensiones contrastadas. Las fotos 009 y 012 del otro paseo muestran ventilación junto a dos farolas. Se interpretan como dos huecos, a v 120,80 y 134,25, con centro a 0,80 y 0,87 sobre la rasante del modelo. No se conoce la distribución interna.

Primera prueba tras el build con `node tools/canaveral/walk25.mjs --pasaje`. Distancias 39, 86 y 0 m a las 13 y a las 23 en Ultra. En la serie alto-servicios se aprecia el salto entre hojas del mismo armario. El terreno del visor desciende unos 68 cm de v 92 a 100 junto al muro, por lo que hay que compensar la cota de las piezas de cada puerta. En vial-servicios se aprecia la textura del lote de ladrillo en el poste.

Los índices alto-cierres delibes armarios acceso y vial-cierres paseo oblicua rejilla rejilla-sur frente imperio muestran el ajuste de cota y los postes metálicos. Los faroles del pasaje comparten los dos lotes del barrio y se encendieron a las 23. Se elimina el poste provisional en u −115,24, v 86,17 que tapaba la foto 028. En el visor persisten diferencias de porte, arbolado, fecha y campo de visión. Las tapas y lamas permanecen oscuras. Build y 17/17 del piloto, incluidas 4/4 de ventanas. Tras los cambios se repitieron --pasaje y --paseo con máximos de 86 y 77 m y vuelta a 0 m de día y noche.

### Inventario de geometría

Tras el build ejecutar `node tools/canaveral/cost25.mjs`. En Chrome carga una copia en memoria del mismo visor para contar buffers de atributos, índices, color y matrices tras adaptar la rasante y antes de filtrar por distancia. En work/delibes25/coste.json, parts cuenta entradas de malla incluidas las repetidas entre materiales y niveles, groups cuenta grupos con índices o vértices y triangles aplica sus rangos. Los bytes se deduplican por fila y de nuevo para el total. Excluye texturas, edificios generales, terreno de fondo, bordillos bajo demanda y recursos posteriores a la toma. No equivale al coste de un fotograma ni a R01.

A las 04:42 se midieron 108 206 652 bytes entre elementos del piloto, farolas y vías. De los 97 644 726 de vías sin marcas, 95 710 152 corresponden a capas de distrito 2, 6, 10 y 14. Las superficies de Imperio añaden 1 043 186 bytes, las de boulevard 731 126. Los dos lotes de fachada de imperio.js incluyen 10 221 instancias de todo el conjunto.

| Categoría | Triángulos por nivel completo antes de recorte | Bytes por fila |
|---|---|---|
| Vehículos de boulevard | 1 542 820 / 592 770 / 126 536 | 4 833 582 / 1 427 904 / 399 780 |
| Árboles de boulevard | 453 874 / 249 216 | 1 257 452 compartidos |
| Setos | 188 352 | 77 528 |
| Mobiliario | 281 656 / 15 220 | 631 246 / 33 550 |
| Farolas del conjunto | 121 472 | 46 832 |
| Marcas | 21 346 | 1 289 676 |

### Sombra rasante

Comparar alto-cierres con alto-sombra acceso delibes frente y vial-cierres con vial-sombra paseo oblicua rejilla. Manteniendo el material y el encuadre de acceso-13, al proyectar únicamente el reverso del plano de suelo desaparecen las bandas inclinadas sobre la arena. Las sombras del seto y arbolado se conservan. En el rectángulo de píxeles x [162,440), y [398,450), la desviación estándar de la luminancia en gris de 8 bits con PIL y NumPy baja de 9,40 a 5,62. Se revisó el adoquín en paseo-13 y las ventanas pasaron 4/4.
