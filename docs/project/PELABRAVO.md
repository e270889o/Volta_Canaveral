# Jardín de Pelabravo · M-31BCG

## P3-84 · Miradores y porche

En 4454–4455 se ve el vuelo de los miradores hacia Escobar. Se añadieron perfiles de borde y persianas parciales en el bloque 1. En el bajo se distinguen los paños oscuros y los dinteles entre pilares tras el cierre de malla. El aparcamiento sigue limitado a la boca de entrada. [Serie de campo](REFERENCES.md).

## P3-82 · Escobar terminado

El [segundo lote del teléfono](REFERENCES.md) confirma en el bloque 1 dos miradores de cuatro alturas, franjas verticales en los extremos y malla sobre el zócalo bajo los pilares. La ventana del ático y el retranqueo se estiman por perspectiva. El hueco de acceso entre fincas queda cerrado al paso hacia el sótano. Faltan vistas del fondo del paso y del patio. Los recuentos de piezas de los apartados siguientes son anteriores a este ajuste.

## Antecedentes

[Índice de edificios](BUILDINGS.md) · 02/01/2027. En el [dossier de Prygesa, versión 52](https://www.prygesa.es/media/2019/01/M31BCG-Dossier-J.PELABRAVO.52-25-sep-23-v0.pdf#page=5) la planta cenital sitúa el bloque 1 en Imperio Argentina, el 2 a lo largo del pasaje y el 3 en [Delibes 46](DELIBES46.md). El archivo lleva fecha 25/09/2023 y título interno 18/07/2023. Coinciden los cuatro límites, los tres volúmenes y los dos pasos a garajes de 2331204VK5723A. La parcela central hacia Escobar no se atribuye a esta promoción. Las denominaciones B1, B2 y B3 del plano son propias de la promotora.

La [memoria en la página 12](https://www.prygesa.es/media/2019/01/M31BCG-Dossier-J.PELABRAVO.52-25-sep-23-v0.pdf#page=12) prevé dos tonos de ladrillo visto, PVC, doble vidrio y persianas de aluminio enrollables. Las imágenes comerciales son indicativas. No se ha comprobado el material de ejecución más allá de lo visible en las fotos. No incorporar infografías, planos ni fotos al juego. Comparar en local, sin redistribución.

## Bloque 2 · 2331204VK5723A-452227-4472924

Fotos propias delibes-001, sin fecha ni EXIF de posición utilizable. El manifiesto ofrece posiciones visuales con radio orientativo de 10 m. No usarlas como coordenadas topográficas. En el [inventario](../../tools/canaveral/survey.json) hay tres caras identificadas y una sin vista directa. Ninguna aprobada en conjunto.

| Cara | Referencias | Observación y contraste |
|---|---|---|
| Pasaje | Frontal 011 y oblicuas 009, 010, 013, 018 | Cinco filas sobre zócalo. Paño central oscuro con dos ternas de huecos por planta y entrepaños blancos. Bandas laterales de color inverso. En la quinta fila se acortan los extremos. En 011 el paso al patio queda a la derecha de la junta central. En el visor aparece centrado, con demasiada superficie acristalada a los lados. La posición del acceso de la valla respecto al coche es aproximada. |
| Hacia Delibes | 004, 005 | Dos ejes de lamas y reja inferior, ventanas sueltas exteriores y esquina de tres terrazas, la superior cerrada. Remate escalonado y pérgola. El portón de garaje y su espejo tapan el zócalo. |
| Hacia Imperio | 018, 019 | Tres terrazas abiertas con vidrio, dos bandas de lamas en el testero y varios bastidores de cubierta. Garaje con portón arriostrado y cubierta ligera. La inclinación de la rampa no se conoce. |
| Patio | Dossier p. 5, sin alzado | El plano identifica un itinerario ajardinado y retranqueos de cubierta. El volumen del visor tiene pared ciega y un único paso. No acredita huecos. |

[Medidas del atlas](DELIBES25.md#r02--ampliación-a-doce-bloques) sobre el contorno individual de 672 m². En partes.geojson las piezas ocupan aproximadamente u −31,78 a −16,37 y v 102,37 a 147,41. Los extremos de cuatro plantas alcanzan v 108,22 y 141,52. Hay partes de siete y ocho plantas retiradas hacia el interior. El máximo de la parcela no es la altura del frente.

## Comparación del bloque 2

Tras `npm run build:canaveral`, ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures bandas-base`, adaptando la ruta. El índice local en work/delibes25/bandas-base enlaza siete fotos y otras cuatro cámaras de control, todas con vistas a las 13 y a las 23. La foto 004 permite ver también el fondo del bloque 3 acabado, pendiente de revisar en su ficha.

En [striped-wing.js](../../tools/canaveral/striped-wing.js), la función de testero front pierde el rol de los cristales de vivienda tras las lamas y en las correderas. En terrazas-23 esos huecos están oscuros. Corregir el paso del rol y evitar dos decisiones independientes por corredera. Mantener sin emisión rejas, lamas, vidrio exterior de terraza y bajos.

## R02 · Proyección del alzado 011

Ejecutar `python tools/canaveral/rectify11.py` con NumPy y SciPy. Se anotan 30 centros y dos puntos de cada borde del paño oscuro. El ajuste supone píxeles cuadrados, centro de imagen (640,480), seis alineaciones verticales y cinco filas equidistantes. Se da escala con los 16,30 m entre retranqueos de Catastro, v 116,72 y 133,02 en u −31,42. Los extremos blancos sobresalen 36 cm. El error interno de 0,019 m es residual de ajuste bajo estos supuestos, no precisión de obra.

Entre focales de 460 y 580 px la distancia vertical entre plantas varía de 3,05 a 3,12 m. La primera fila pasa de 3,20 a 4,87 m sobre la cámara. No fijar una cota absoluta con esta foto. Los ejes centrales se mantienen a menos de 3 cm de −6,84, −4,34, −1,59, 1,65, 4,39 y 6,83 m respecto de v 124,87. A la derecha, el arranque de los huecos de planta baja se lee entre +3,22 y +5,18 m, y el vano en sombra de la izquierda entre −5,62 y −3,74 m. Solo el primero deja ver el fondo iluminado. No inferir paso público.

El pie del muro del visor a 4,86 m de la fachada y la altura del ojo de 1,65 m dan una hipótesis de 540 px. Repetir con la serie bandas-ajuste ajuste. El índice ofrece superposición a 126,43° y 19,347° sobre la horizontal, obviando 0,19° de alabeo. Comprobados originales de 1280 × 960 y 840 × 690, selector nocturno y mezcla. En la vista inicial se aprecia el paso desplazado, altura del muro insuficiente y diferencia en el extremo de la quinta fila.

## G-B2 · Contraste del bloque de bandas

Repetir la serie bandas-actual para obtener doce puntos, incluido ajuste, a las 13 y a las 23. `survey.json` contiene las cuatro líneas del conjunto y las seis columnas medidas. El visor usa cinco filas con paso 3,07 m, centro inicial 5,45 m respecto al origen local, veinte centímetros de incertidumbre o más en los extremos y 36 cm de retranqueo real en la franja oscura. En la quinta fila se omite el eje exterior de cada extremo. El paso visible, a v 129,07, y el vano ciego sustituyen el bajo acristalado continuo. La toma 011 no permite afirmar que el segundo vano comunique con el jardín.

Comparar la foto 011 en ajuste con la serie bandas-ajuste anterior. Las ternas y la junta central se aproximan a la foto. El pie y el borde superior de la valla se sitúan a 1,38 y 2,98 m sobre la acera, y el poste en v 124,99, bajo la hipótesis de 540 px. Se ajustan las nueve rejas, el portillo y la posición del vehículo en función de la valla. En la mezcla se observa que el coche sigue algo desplazado y la farola tiene distinta forma. Se mantienen los 10 m de incertidumbre de las demás tomas y el patio provisional. La banda de última planta y la posición del garaje requieren más referencias.

La función del testero transmite el rol de vivienda. Seis correderas con un solo centro de decisión y doce vidrios tras las lamas. En terrazas-23 y testero-23 las barras permanecen a oscuras ante las ventanas encendidas. Revisadas también ajuste, portal e imperio a las 23. Se añade una regresión a `node --test tools/canaveral/windows.test.js`, 5/5. Piloto 18/18. En coste.json los dos lotes de fachada de imperio.js pasan a 10 322 instancias (+101) y 827 440 bytes (+8080). La cifra incluye los cierres de todo el paso.

Después de mover el coche y el portal se repitió `node tools/canaveral/walk25.mjs --pasaje`. Distancias 39, 86 y 0 m en ambos horarios sin errores.

## Bloque 1 · 2331204VK5723A-452213-4472865

En [la página 6 de Prygesa](https://www.prygesa.es/media/2019/01/M31BCG-Dossier-J.PELABRAVO.52-25-sep-23-v0.pdf#page=6) hay dos alzados de proyecto. El del patio se contrasta con la foto 017. El de calle con las posiciones 012 a 016. Las fechas cambian en mitad de la misma calle. Para fechar cada foto usar su cartela, sin asociar el número postal del visor a la parcela.

| Cara | Testimonio | Diferencia con jardin-base |
|---|---|---|
| Imperio Argentina | i1-012-060-000, i1-013-060-035, i1-014-030-000 y 035, octubre de 2025. i1-015-030-000 e i1-016-030-035, febrero de 2023. | Hay dos extremos adelantados de dos ventanas, dos bandas de cuatro huecos por planta y cuatro columnas de miradores de cuatro alturas sobre terraza corrida. Los dos áticos blancos con visera y las divisorias de vidrio faltan. La serie uniforme de 17 ejes da cinco ventanas en la banda occidental. La reja ligera sobre murete deja ver los pilares de ladrillo oscuro y el patio. La entrada tiene un lateral inclinado y marquesina clara. |
| Pasaje | Propias 017, 021 y 026, sin fecha. | Dos miradores de cuatro alturas con cortinas, una persiana bajada en el segundo piso de la columna junto a Imperio, dos huecos con reja y lamas entre ambos. Bandas verticales oscuras hasta sexta planta. En la base hay un cierre de malla sobre ladrillo blanco, armarios oscuros y rejilla al girar hacia Imperio. |
| Piscina | Propia 017 y dossier, p. 6. | Cuatro columnas de miradores que bajan una altura más que en la calle. Cinco parejas de ventanas superpuestas en el extremo cercano. Bandas de cuatro en la parte central. Los bajos quedan ocultos por el portón y la rampa. |
| Escobar | e1-013-300-035, febrero de 2023. | Dos ejes de salientes de cuatro alturas flanquean dos huecos. Bandas de ladrillo gris en extremos. Planta baja en obra con pilares. El modelo previo tiene los vuelos pero añade dos ventanas al centro superior. Sin referencia del acabado. |

Generar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures jardin-base` tras compilar. 14 cámaras y 28 imágenes a las 13 y 23 h. i1 corresponde a imperio-argentina-dir1-20261231, e1 a escobar-saliente-dir1-20261231. Los tres números son posición, rumbo e inclinación. Las fotos propias tienen posición aproximada y no se superponen. Comparar por separado las tomas de obra y las acabadas.

### R02 · Banda junto al pasaje

`python tools/canaveral/elevation25.py`, función imperio14. En octubre de 2025, seis jambas de la banda occidental leídas en i1-013-060-000 e i1-014-030-000 dan v entre 191,99 y 192,23 m, mediana 192,19. Centros u −17,52, −11,24 y −8,30. El segundo se interpola entre el primero y el tercero por la copa. Repetir sobre i1-014-030-035 y 000. Con el plano catastral de v 193,18 el paso de planta sería 2,76 a 2,78 m, con el plano triangulado 3,07 m en el tercer eje. Conservar 3,03 m como aproximación común con el 46. La diferencia de casi un metro entre planos impide fijar altura absoluta o trasladar la fachada sin ajustar antes toda la calle.

En i1-013-060-000 e i1-014-060-000 los límites de la entrada se estiman en u −6,57 y −2,49, el arranque del murete inclinado en −9,01. El cierre queda 1,5 m por delante del ladrillo de la banda. Las partes del atlas dan miradores de 2,8 × 0,75 en u −20,74, −5,19, 0,81 y 16,34 al sur y −21,18, −4,74, 0,37 y 16,84 al norte. Los testeros ocupan u −31,79 y 27,42. Centros v 177,48 y 185,08 al oeste, 177,69 y 184,89 al este. El núcleo de nueve niveles se limita a 28,35 m².

### G-B2 · Revisión del bloque 1

En [pelabravo.js](../../tools/canaveral/pelabravo.js), la parte común con el 46 es la carpintería. El bloque de Imperio tiene cuatro alzados propios y el cierre en su posición relativa al portal. Las cinco parejas de ventanas en el extremo de la calle sobre los dos huecos inferiores se comprueban en i1-012-060-035. Hay cinco parejas hacia la piscina en 017. Los dos huecos inferiores de calle tienen persiana opaca y uso sin confirmar. El frente de la terraza usa vidrio transparente sin rol, la ventanilla del acceso solo refleja y cada mirador comparte un cristal frontal entre las hojas.

Tras compilar, repetir `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures jardin-actual` para 32 vistas. Respecto a jardin-base se añaden acceso y pilares y el control frente avanza 4 m para salir de una copa. En jardin-revision se contrastaron de nuevo pasaje, frente, patio, acceso, esquina, armarios, porton, escobar y portal. Las vistas de noche de frente, pasaje y porton permiten comprobar la malla, los cuatro pisos de miradores de calle y los cinco interiores. Corregido el solape bajo el testero y retirado el pilar que tapaba la ventanilla. Faltan cierre terminado de Escobar, reparto del espacio bajo el bloque, cubiertas y vegetación del patio. Las pequeñas placas de la portería no reproducen textos.

`node tools/canaveral/walk25.mjs --imperio` guarda 14 vistas en work/delibes25/imperio-acceso. La trayectoria inicial en v 196,62 pasa por los troncos y se detiene a 7 m hacia el pasaje. En v 195,82 pasa 37/36 m hacia el pasaje y 29 m hacia Escobar, regresa a 0 y se detiene ante el acceso a las 13 y 23 h. No se suprimen colisiones. Las cinco pruebas de ventanas incluyen los centros y orientaciones de ambos bloques. 232 cristales con interior y 16 sin interior en el bloque 1. Con `node tools/canaveral/cost25.mjs` los dos lotes de imperio.js pasan juntos de 10 322 a 10 640 instancias, de 827 440 a 852 880 bytes. Se suma un paño transparente.
