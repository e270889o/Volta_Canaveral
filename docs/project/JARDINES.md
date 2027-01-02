# Imperio Argentina · Jardines del Cañaveral y bloque de Escobar

Línea B, 02/01/2027. Dos edificios que ya se sustituían en el paseo de imperio.js. El plano conserva la geometría de Catastro. Solo se revisan las alas de Imperio Argentina.

## Procedencia

- 2230108VK5723A-452124-4472874, oeste. En i1-006-150 se lee Residencial Los Jardines del Cañaveral, Alto del Esparragal 210–228. [Alto del Esparragal 220](https://www.idealista.com/maps/madrid-madrid/calle-alto-del-esparragal/220/) corrobora la parcela y fecha el edificio en 2020. [Comunidades Santa Gema](https://comunidadessantagema.com/portfolio-item/jardines-del-canaveral/) describe 202 viviendas entregadas ese año.
- 2230109VK5723A-452188-4472829, este. [José Escobar y Saliente 55](https://www.idealista.com/maps/madrid-madrid/calle-jose-escobar-y-saliente/55/) comparte parcela y figura en 2017. No identifica la puerta. [Hercesa](https://hercesa.com/proyecto/los-jardines-del-canaveral/) presenta un conjunto de 404 viviendas en dos fases en su ficha de 2018. El parecido no justifica duplicar el rótulo ni fijar fechas de obra para cada ala.
- Google Street View en capturas locales de MappeoBarrio de 31/12/2026. i1 corresponde a imperio-argentina-dir1, a1 a alto-esparragal-dir1, e1 y e2 a escobar-saliente-dir1 y dir2. La serie 2 del [piloto](DELIBES25.md) se capturó el día anterior. Mes del pie de imagen. Las direcciones automáticas de la cámara no se usan como números de portal. Fotos propias delibes-001 del pasaje sin fecha verificable. No se distribuyen las imágenes.

## Lectura por cara

| Bloque y orientación | Referencias y fecha | Lectura |
| --- | --- | --- |
| Oeste, Imperio | i1-004, 006–009, octubre 2025 | Ladrillo tostado, seis bandas centrales, chapa grafito y persianas. Portería con vidrio fijo, puerta de barrotes, letrero en cuatro líneas. Rejillas en Alto y armarios junto al pasaje. |
| Oeste, Alto | a1-016 a 019, junio 2024, 2-015-150 e i1-004-210, octubre 2025 | Cuatro filas dobles con hendidura vertical. Quinta parcial con toldo, dos huecos altos, casetón y chimeneas. Placa azul. |
| Oeste, pasaje | i1-011-210 a 0 y 35°, i1-013-300, octubre 2025 | Cinco filas hacia la calle, cuatro hacia el patio. Retranqueo central y terrazas con vigas metálicas. Malla galvanizada junto al cierre perforado. |
| Oeste, patio | a1-019-090, junio 2024 | Retorno con bandas y columnas de planta baja. Solo se ve en oblicua. Número exacto de vanos, jardín y cubierta parciales. |
| Este, Imperio | i1-012 y 014, octubre 2025, i1-015, febrero 2023 | Cuatro filas en esquina de pasaje y dos retranqueadas detrás. Zócalo de ladrillo, lamas antracita, pilares claros, pequeña puerta y armario eléctrico. |
| Este, pasaje | i1-010 y 011, octubre 2025 | Cuatro bandas de cuatro huecos y volumen posterior más alto. Paño estrecho hundido entre ambos. Portón y paso peatonal. |
| Este, Escobar | e1-017-300 y e2-048-330, octubre 2025 | Cinco plantas junto a la calle, cuatro al patio. Huecos verticales en el entrante, pérgolas y toldo sobre la terraza. Muro de ladrillo con rejillas. |
| Este, patio | e2-048-330, octubre 2025 | Porticado, cambio de plano y bandas de altura diferente. Se ve el arranque desde la cancela. El fondo se estima con Catastro. |

## R02 · Medidas

Sobre partes.geojson de Catastro y los ejes locales de [Bosque](BOSQUE.md), el cuerpo oeste va de u −110,60 a −51,39 y el este de −31,85 a 27,41. Límites de profundidad en v 212,52 y 236,54. Casetones escalonados entre v 220,34 y 226,54. Las plantas catastrales incluyen niveles que no equivalen uno a uno a filas de ventanas.

Con `python tools/canaveral/elevation25.py`, comparar la sexta ventana sobre la primera en 007 con las cuatro filas de 012. En el plano v 212,52 el paso aparente de 007 es 3,409 m. La triangulación de tres jambas en 007 y 008 sitúa la puerta en v 211,82 a 211,91. Usar v 211,83 para la estimación reduce el intervalo a 3,12 m. En 012 se obtienen 3,138 m en la esquina. La lectura transversal de a1-017 a 36,72 m da 3,055 m. Se adopta un paso provisional de 3,08 m. No equivale a una cota de láser. El vado de i1-011 se proyecta en u −46,61 a −35,71. Se conserva el cierre del recinto.

## G-B2 · Ejecución y comprobaciones

Con las dependencias del visor instaladas, desde la raíz ejecutar

```powershell
npm run build:canaveral
node tools/canaveral/compare25.mjs ../MappeoBarrio/captures jardines-actual
node tools/canaveral/walk25.mjs --jardines
node tools/canaveral/walk25.mjs --ladrillo
node tools/canaveral/walk25.mjs --vado
node --test tools/canaveral/windows.test.js
node --test tools/canaveral/*.test.js
```

En work/delibes25/jardines-actual/index.html se enlazan las originales y las vistas de las 13 y 23 h. jardines-base se hizo con 19 cámaras antes del cambio. La nueva serie añade rotulo, vano, armarios, laterales, arco y paso hasta reunir 25 cámaras. La siguiente incorpora entrada, aparatos, sendero, perales y testero hasta 30. El taller de [comparación](../../tools/canaveral/compare25.mjs) admite subconjuntos tras el nombre de serie.

- jardines.js reemplaza las cajas de imperio.js y el zócalo de cross-streets.js. Tras revisar 016 hay 2062 y 2118 piezas en los generadores oeste y este. Se cuentan 311 y 315 cristales con interior. En el oeste son 111 hacia la calle, 110 al patio y 44 y 46 por testero. En el este son 113, 110, 46 y 46. Un centro de decisión por cristal y cuatro orientaciones comprobadas en windows.test.js. La ventanilla de control solo refleja el entorno. En los huecos sin lectura directa se estiman anchuras y aperturas de las persianas.
- En la primera pasada, 311 centros por ala. En jardines-revision se revisaron las juntas del ladrillo específicas de estos dos bloques en daylight.js, la chapa perforada de la cancela y los apoyos de cubierta. En jardines-ajuste se añadieron cuatro cristales de retorno por ala, se ajustó el escalón del toldo y se llevó el pie de cada lama a la rasante. Vista frontal nocturna en oeste y este, oblicua en laterales y retorno. Las cinco pruebas de ventanas y las 18 locales pasan.
- En la foto de 004 se ve la placa. Se sustituyó la furgoneta supuesta que la ocultaba en [las plazas](BOSQUE.md). El adoquín del vado sigue la calle y la acera, con el bordillo del distrito todavía visible. La hoja peatonal queda cerrada aunque en 011 se ve entreabierta. Revisar la continuidad del acceso si se abre el recinto algún día. El control --vado cruza 16 m y regresa a cero y --plano conmuta dos veces entre vistas.

## Paso de Escobar

Repetir tras compilar con `node tools/canaveral/walk25.mjs --jardines` y `node tools/canaveral/walk25.mjs --ladrillo`. Registros en work/delibes25/jardines-oeste y jardines-este. A las 13 y 23 h se recorren los frentes y 29 m de retorno lateral. Ambos vuelven al origen sin errores. El primer intento del este volvía a 2 m por dos árboles provisionales en mitad de la acera. En 016 y 017 de Imperio se ve libre. Se retiraron esos dos ejemplares y se incorporaron la señal y la banda táctil. Se revisó la separación entre la cancela y las lamas en jardines-fin, cámaras arco, este, paso y retorno. En ese punto había 315 centros distintos por bloque.

## Parque del extremo de Alto

[Arbolado de Madrid](https://datos.madrid.es/dataset/300761-0-arbolado-especies), Ayuntamiento de Madrid, CC BY 4.0, fichero de 2026 como en [Delibes 25](DELIBES25.md). Con `python tools/canaveral/trees25.py work/atlas --jardines` se obtiene work/delibes25/arbolado/jardines.csv. El atlas necesita mad--1_0.jpg al oeste. Cinco perales, cuatro árboles del amor, dos tilos, un jabonero y dos moreras. Referencia de porte en junio de 2024 desde a1-017 a 019 y octubre de 2025 desde i1-002 a 004. Cuatro perales de Alto más altos que en el inventario según las fotografías. Albizia y fresno prestan la silueta a los árboles del amor, tilos y jabonero. Señal verde de 2023 fuera de cobertura al oeste.

Triangulación con i1-003-180 e i1-004-210. Cartel en (−125,12, 218,53), farola en (−125,65, 217,68) y dos postes de barras en (−122,15, 219,91) y (−119,96, 219,84). Altura y peldaños estimados, cartel sin instrucciones inventadas. Dos farolas más desde Alto según 017 y 018. En [boulevard.js](../../tools/canaveral/boulevard.js) van los bancos, papeleras, barras y setos. En [planting.js](../../tools/canaveral/planting.js) se incorporan las farolas. Entrada, aparatos, sendero y perales amplían la comparación. Repetir `node tools/canaveral/walk25.mjs --aparatos`. Se recorren 29 m de camino desde el paso de peatones y se vuelve a cero a las 13 y 23 h. El límite visual del distrito se aprecia al sur y al oeste.

## Toldo del testero hacia Alto

Corrección de la hipótesis anterior. En a1-016-150-000 se ve la quinta fila sin el árbol. Hay cuatro bandas completas a ambos lados de la hendidura, solo dos ventanas delante de la mitad del patio en la quinta y el toldo va hacia el sur. No se aplica por simetría a Escobar. [elevation25.py](../../tools/canaveral/elevation25.py) cruza el píxel 635 de 016 con 806 de 017 y 640 de 018. Resultados para el borde del toldo en (−110,68, 230,53) y (−110,48, 230,63). Casetón entre v 221,37–221,55 y 225,57–225,77. La primera revisión tapaba el hueco alto tras el peto. En jardines-remate se revisaron las dos ventanas superiores y el perfil en testero, alto, jardin, rotulo, oeste y piscina de día y noche. Pasan 5/5 ventanas y 18/18 pruebas del piloto. Se mantienen los detalles ocultos como aproximaciones.
