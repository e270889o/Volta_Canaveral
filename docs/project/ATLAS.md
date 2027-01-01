# Atlas de El Cañaveral · 31 de diciembre de 2026

La capa Fotos propias muestra las cámaras estimadas mediante flechas amarillas. Acércate y pulsa una flecha para abrir las fotos y consultar su rumbo y margen orientativo. Se lee el manifiesto delibes-001 del catálogo hermano MappeoBarrio al regenerar con --reuse. Sin el catálogo se omite la capa. No modifica los conteos de panorámicas.

[Proyecto](../../PROJECT.md) · [Fuentes](DATA_SOURCES.md) · [Capturas](REFERENCES.md)

Abrir `work/atlas/index.html` en Chrome. Es un visor local de investigación independiente de `work/pages/index.html`. Conservar la carpeta completa. Los ficheros grandes quedan en `work` y fuera de Pages.

## Ámbito prioritario del proyecto

La vista **Núcleo** abre el tejido urbano entre la M-45 y la R-3, con los solares centrales, las glorietas y las calles de borde. La captura del usuario orienta el encuadre. El polígono verde es una aproximación de trabajo construida con la red y ortofoto locales. Su geometría se define en CORE en tools/canaveral/atlas.py. **Delibes** centra el piloto amarillo y **Todo** recupera el perímetro municipal blanco y su inventario completo.

El núcleo ocupa 3,10066 km² e intersecta 23 sectores, algunos solo en una esquina. Reúne 1.361 referencias de parcela, 1.069 de edificación, las 134 con año desde 2024 y las 142 posiciones de cámara. El MDT da entre 623 y 662 m. No confundir las referencias con el número de bloques físicos.

En work/atlas se entregan nucleo.geojson, sectores-nucleo.csv y catastro-nucleo.csv. Las fichas se seleccionan por el punto representativo de la edificación o, en su ausencia, de la parcela. Las áreas de ficha conservan el recorte municipal, mientras que los m² de cada sector corresponden a su intersección con el núcleo. El límite no corta huellas BU en este lote. Los buscadores, la capa de vías y las alertas OSM siguen consultando el conjunto municipal.

## Cómo investigar una manzana

1. Seleccionar un sector o buscar una calle. El botón Delibes centra los 512 m del piloto. Los sectores se ordenan por referencias con año de construcción desde 2024.
2. Cambiar entre Madrid 2025 y PNOA 2023 sin mover la cámara. Desactivar las capas de dibujo para ver tejados, sombras, árboles y aceras. Las capturas son puntos de cámara, con varias orientaciones por punto.
3. Pulsar sobre una parcela o buscar la referencia completa. La capa de plantas oscurece los volúmenes más altos. El máximo puede corresponder a un cuerpo técnico. La vía más próxima al punto de ficha sirve para orientarse y puede diferir del portal.
4. Activar Revisar OSM o buscar un identificador de `revisar.csv`. Contrastar el solape, las fechas y las fotos antes de sustituir geometría.

## Cobertura comprobada

| Dato | Interpretación |
| --- | --- |
| 10,56769 km² | Anillo municipal cerrado del barrio 194, calculado en ETRS89 UTM 30N. La relación OSM 9237502 da 10,50570 km². La diferencia simétrica ocupa 115.735 m². |
| 1.658 referencias de parcela | 1.079 con huella de edificación BU. Las otras 579 requieren contraste antes de clasificarlas como suelo libre. Una referencia puede contener varios cuerpos. |
| 1.078 con partes sobre rasante | 9.924 polígonos de partes con plantas positivas. Revisar 3419239VK5731G, sin dato positivo. No se asignó una altura ficticia. |
| 134 referencias desde 2024 | Año de construcción de BU. Conviene comprobarlas con el vuelo municipal y documentación posterior. |
| 1.892 tramos OSM | 112 nombres distintos. Los 287,36 km suman ejes, calzadas separadas, caminos, servicios y tramos en obras. No equivalen a km de calles jugables. |
| 65 sectores de 512 m | 20 con punto representativo de alguna huella. Los recortes periféricos cuentan aunque solo una fracción entre en el barrio. Se conserva la cuadrícula del piloto. |
| 3.456 vistas, 142 posiciones | Solo tres sectores con cámaras en el inventario MappeoBarrio disponible. 100 posiciones en el piloto, 21 al norte y 21 al oeste. La distancia a la cámara más próxima se mide desde el punto de ficha y no demuestra visibilidad. |
| 567 a 666 m | Rango de muestras del MDT dentro del barrio. El piloto da 635 a 662 m en origen y 638,10 a 661,95 m en la malla depurada. |

## Orden de trabajo sugerido

| Sector | Referencias BU | Desde 2024 | Motivo |
| --- | ---: | ---: | --- |
| E+0N+0 | 21 | 6 | Control de escala y alineación de Delibes. Mantener el inicio frente a Ferrokey. |
| E+1N+0 | 46 | 19 | Continuidad hacia Igualdad, Canarios y Aloe Vera. Primera ampliación contigua propuesta. |
| E-1N-1 | 32 | 0 | Revisar el contorno escolar OSM 1567931951 y la parcela 2126801VK5722E. |
| E+0N-2 | 149 | 36 | Juan Carreño de Miranda y Antonio Maeso Joana. |
| E+1N-2 | 44 | 29 | Arpa, Luis Ocaña y Ferenc Puskás. |
| E+2N-2 | 257 | 18 | Calle Piano y entorno, mayor concentración de referencias. |
| E+3N+0 | 0 | 0 | Contrastar el borde oriental antes de tratarlo como un frente residencial continuo. |

La consulta de discrepancias selecciona vías cerradas OSM con etiqueta building, área recortada de al menos 100 m² y solape inferior al 20 % con la unión BU. Encuentra 159 casos, de los que 152 tienen su punto en E ≥ 453700. Se excluyen relaciones multipolígono como tales y construcciones pequeñas. Puede haber cubiertas, obras y cartografía desfasada. No añadir automáticamente estos candidatos al juego.

### Comprobaciones visuales

- En E+1N+0 se ven obras y diferencias de cubierta entre PNOA y Madrid. Usar la segunda para estudiar la planta, pendiente de verificar a pie.
- Al buscar 1567931951 se ve una cubierta y paneles en la imagen municipal de 2025 donde la parcela carece de BU asociada. No se deduce de la ortofoto el número de plantas ni la apertura del centro.
- Al buscar 339132685 se distinguen varias cubiertas en la franja oriental. El contorno de OSM coincide parcialmente con lo visible y el sector no tiene puntos representativos de BU. Trazar los volúmenes por separado tras revisar los desfases.

## Procedencia y límites

- [Ayuntamiento de Madrid, barrios municipales](https://servpub.madrid.es/IDEAM_WBGEOPORTAL/dataset.iam?id=422fa235-762b-11e9-861d-ecb1d753f6e8). KML de líneas, código 194. Se comprueba el cierre antes de usarlo como polígono.
- [Ayuntamiento y Comunidad de Madrid, ortofoto actualizada](https://geoportal.madrid.es/IDEAM_WBGEOPORTAL/dataset.iam?id=555821cd-9c3f-4043-87ed-2f3c002c2f22), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Vuelo del 11 de septiembre al 15 de octubre de 2025, ortofoto verdadera de 10 cm en origen. El exterior municipal usa 2023. El visor pide 1 m por píxel y 25 cm en los 23 sectores que tocan el núcleo.
- [PNOA, IGN](https://pnoa.ign.es/pnoa-imagen/catalogo-y-casos-de-uso). Se consultó OI.MosaicElement en el centro del piloto y otros cuatro puntos de la extensión. Los cinco devolvieron julio de 2023, 25 cm, orto convencional. No garantiza una sola fecha en todo el mosaico. Fondo local a 1 m y detalle a 25 cm en el piloto. Las cubiertas pueden aparecer desplazadas por perspectiva.
- [D. G. del Catastro, INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/index.html), Madrid 28900, CP y BU de agosto de 2026. Se usa el lector BU de Volta, conservando patios y partes antes de las simplificaciones del juego. El cruce CP–BU se hace por referencia y se recorta al barrio.
- [OpenStreetMap, ODbL](https://www.openstreetmap.org/copyright), extracto de Geofabrik ya disponible, 29 de diciembre de 2026. Véase [piloto](PILOT.md). Mantener las capas y sus atribuciones al evaluar cualquier redistribución.
- [MDT del IGN](https://www.idee.es/csw-codsi-idee/srv/api/records/spaignwcs_mdt), malla nominal 5 m. [MDS normalizado de edificación de segunda cobertura](https://centrodedescargas.cnig.es/CentroDescargas/modelo-digital-superficies-edificacion-segunda-cobertura), 2,5 m. El TIFF del segundo servicio declara EPSG 3042 y entrega coordenadas de anclaje este y norte. Ninguna de las 63.227 muestras interiores de las huellas BU resultó positiva. El ráster contiene valores fuera de esas huellas. Dejar P90 sin asignar hasta comprobar fecha, alineación y cobertura LiDAR más reciente. No restar de nuevo el terreno a alturas normalizadas.

## Regeneración local en PowerShell

Se necesitan el entorno geográfico del [piloto](PILOT.md), Pillow, Shapely 2.1 o superior, osmium, NumPy, pyproj, curl y los originales `work/canaveral/madrid.zip` y `work/canaveral/madrid.osm.pbf`. El inventario `work/references/mappeo/inventory.json` es opcional. Sin él se omiten las posiciones de cámara.

```powershell
work/geo/Scripts/python.exe tools/canaveral/atlas.py --fetch
work/geo/Scripts/python.exe tools/canaveral/atlas.py --reuse
```

La primera orden obtiene los ficheros públicos ausentes. Sin opciones se recalcula todo con originales locales. Usar la segunda solo con los mismos ZIP y límite. Las capas de actualidad cambian con el tiempo. Conservar la instantánea, comprobar fechas y actualizar las etiquetas antes de cambiar de edición. Revisar `work/atlas/resumen.json` para ver URLs y hashes SHA-256.

En `work/atlas`, los CSV usan punto decimal y separador de punto y coma. Las ocho capas GeoJSON para SIG se exportan en longitud y latitud WGS84. Las áreas y distancias se calculan antes en EPSG 25830. `datos.js` contiene la copia local en metros y el MDT. Se conserva el origen de Volta en E 452410 y N 4472960, con Z del juego creciente hacia el sur. La cuadrícula del atlas usa norte positivo.

### Contraste por fachada

Buscar 2331204VK5723A en el atlas y abrir la cara deseada del bloque de bandas. Verde indica que existen fotos, rojo que falta una vista directa. El color no certifica exactitud métrica. Los demás bloques de la misma parcela no heredan esta ficha. El visor comparativo enlaza archivos locales de MappeoBarrio, sin incluir fotos en Pages.

Desde la raíz con los datos ya descargados y Chrome instalado, ejecutar en orden

```powershell
work/geo/Scripts/python.exe tools/canaveral/atlas.py --reuse
work/geo/Scripts/python.exe tools/canaveral/horizon.py
work/geo/Scripts/python.exe tools/canaveral/terrain.py
npm.cmd run build:canaveral
node tools/canaveral/compare.mjs
```

El resultado está en work/atlas/comparar.html. Las cámaras de survey.json usan coordenadas locales de Delibes en metros y giros relativos en radianes. El primer número de photos elige la referencia principal. La línea de cada fachada va de izquierda a derecha vista desde el exterior. Se mide con Front.at. No se aplica el selector de estilos de Barcelona. Las alturas y los huecos proceden de una interpretación manual. El modelo del bloque sigue teniendo geometría específica en striped-wing.js.

horizon.py genera horizon.json con las siluetas de Catastro y una cuadrícula de contexto de 32 m. Desde P3-60 el visor toma las cotas de esa cuadrícula del mismo terreno que el mapa. Las siluetas son partes de edificios con altura aproximada de 3,1 m por planta. Son contexto visual sin colisión.

## Relieve transitable de G-B1

El generador [terrain.py](../../tools/canaveral/terrain.py) lee work/atlas/mdt.tif del IGN, cobertura Elevacion25830_5 en EPSG 25830, SHA-256 C82FFEB8548D95766554D51705CA6D9A2E3BC01D6CBCC63B277435D364BF5F26. La malla inicial tenía 97 × 97 nodos a 8 m y origen vertical de 648 m. El visor usa los mismos triángulos para la rasante, los rebajes y el peatón. Los edificios tienen cubiertas horizontales y zócalos prolongados en pendiente.

El TIFF tiene cotas enteras. Tras la mediana, el suavizado y el [ajuste del pasaje](DECISIONS.md), la diferencia absoluta frente al propio ráster interpolado tiene mediana de 0,16 m y percentil 95 de 0,71 m en los nodos del piloto. No mide la exactitud real del terreno. El eje del pasaje baja unos 3,52 m en 138 m. Los accesos, las alturas de planta y las cubiertas siguen siendo aproximaciones. Para validar insolación por ventana faltan cotas independientes y fotos fechadas con hora y posición conocidas.

## P3-60 · Cobertura municipal completa

Desde la raíz, con el atlas local ya generado y Shapely 2.1 o posterior, ejecutar lo siguiente.

```powershell
work/geo/Scripts/python.exe tools/canaveral/terrain.py
node --test tools/canaveral/terrain.test.js
npm.cmd run build:canaveral
```

El generador usa también boundary.json y sectores.csv de work/atlas. La cuadrícula de terrain.json tiene 721 × 432 nodos, con dos de margen por lado. Almacena la primera cota de cada fila y diferencias enteras en milímetros. Esa unidad de almacenamiento conserva la malla anterior sin aumentar la precisión de la fuente. Las cotas de los 165 107 nodos interiores van de 568,59 a 665,30 m. Frente al TIFF interpolado, la diferencia absoluta mediana es 0,26 m y el percentil 95 es 1,42 m.

[district-terrain.js](../../tools/canaveral/district-terrain.js) reconstruye tramos de fila y 6 984 triángulos de borde. La superficie horizontal es 10 567 690,58 m² frente a 10 567 690,64 m² del polígono municipal. El generador comprueba cada uno de los 65 sectores, incluidos los que solo contienen fracciones de celda. La vista Relieve usa iluminación fija del noroeste y curvas de nivel de 5 o 10 m según la escala local. Las sombras solares y el paseo siguen asociados a la zona modelada.

Para extender el viario se puede consultar `grade(x,z)` en terrain.js. X es el este menos 452410 y Z es 4472960 menos el norte. Sumar `datum` a la rasante para obtener metros de altitud. Consultar el límite municipal para delimitar cada nueva zona, pues la cuadrícula rectangular incluye margen exterior.
