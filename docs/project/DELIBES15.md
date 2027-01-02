# Delibes 15 · 2433405VK5723C-452258-4473071

[Plan B1](ROADMAP.md) · 02/01/2027 · [Club Nine Fitness](https://www.9fitness.app/club/canaveral) y [sitio local](https://9fcanaveral.com/) coinciden en la dirección del comercio. No asignar el 15 a todos los portales. La placa y los escaparates vinculan las fotos con el bloque blanco junto a Galerna. La serie P3 documentada en [BUILDINGS](BUILDINGS.md) complementa el acceso.

## Evidencia por cara

Claves y condiciones de uso según [Delibes 25](DELIBES25.md). Google Street View solo para comparar, sin copia de imágenes, personas, matrículas, códigos ni marcas en el juego. Lectura del mes de escena impreso en cada toma. Las posiciones se han convertido con project de geo.py y los ejes locales de avenue.js. El campo y la altura del ojo del paseo difieren de la cámara original.

| Cara | Fecha y toma | Observado | Diferencia en el visor o dato pendiente |
|---|---|---|---|
| Avenida | Octubre 2025 · 2-062-030-000, 2-005-030-000 y 2-007-030-000 | Cinco bandas altas, una inferior tras el peto de las terrazas del bajo. Tres parejas de huecos prolongados por planta, paños oscuros y lamas. Coronación retranqueada y viga con tres apoyos. Ladrillo oscuro en el bajo, vidrio negro con cenefa blanca, rejillas, recepción a la derecha y máquinas al otro extremo. | Se aproxima la silueta. En el visor sobra la gráfica amarilla ficticia. Faltan vela y divisorias de terrazas. La recepción permite identificar un sofá y plantas, sin distribución interior verificable. |
| Pasaje del 25 | Noviembre 2025 · 2-003-000-000 | Fachada de bandas con terraza central hundida entre dos rejillas. Garaje con dos hojas negras, espejo circular, armarios y cerca de malla sobre murete claro. | El visor simplifica el portón y sustituye los retranqueos por ventanas. Sin vista interior. |
| Jardín hacia Alto del Esparragal | Octubre 2025 · 1-060-120-000 | Cinco bandas sobre una inferior, huecos emparejados a cada lado de un par de terrazas separadas por tabique claro. Dos remates oscuros en cubierta. | Zócalo oculto por árboles y seto. La sucesión de huecos del modelo es demasiado regular. |
| Fondo | Octubre 2025 · 1-058-120-000 | Dos conjuntos de bandas con huecos que descuelgan y núcleo central blanco con ranura oscura vertical. Es el edificio de la derecha. | El visor mantiene ventanas genéricas, también en el edificio distinto de la izquierda. Faltan frontal y cota del jardín. |

## Reproducción

Ejecutar `npm run build:canaveral` y `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures nine-base`. Cambiar la ruta del catálogo según su ubicación. Comparar desde work/delibes25/nine-base/index.html. Para otra revisión usar un nombre que comience por nine-. Seis cámaras, doce capturas a 13 y 23 h. El archivo HTML usa referencias locales. Contraste de huella [R02](DELIBES25.md) de 1460 m², frente superior de 57,93 m en u = −110,56 a −52,63, fondo principal en v = −26,43. Hay partes de 1, 6, 7, 8 y 9 plantas. Sin altura válida del MDS.

Cuatro caras con evidencia, ninguna validada en conjunto. Mantener el estado parcial. Antes de extender R03–R06 hacen falta el presupuesto R01 y una comparación de las terrazas y el fondo.

## R02 · Retranqueo del plano de ventanas

Ejecutar `python tools/canaveral/elevation25.py` y `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures nine-medidas avenida medida pasaje`. La nueva oblicua 2-060-030-000 es de octubre de 2025 y se suma a las seis iniciales. Entre 062 y 060 hay 19,87 m en u. El [cálculo](../../tools/canaveral/elevation25.py) cruza los dos rayos de cada una de once marcas. Las esquinas, límites de banda y huecos prolongados sitúan el paño entre v = −6,80 y −5,98 m. La mediana es −6,30. Variar ambos rumbos ±0,5°, ambas lecturas ±2 px y la focal ±3 px da extremos de −10,29 a −3,06 m para la mediana. Un error común de posición queda fuera de esta prueba.

| Plano catastral ensayado | Anchura desde 062 | Anchura desde 060 | Referencia |
|---|---:|---:|---:|
| v = −1,68 m, plano exterior del bajo | 53,59 m | 53,81 m | 57,93 m |
| v = −5,53 m, cambio al cuerpo de siete niveles | 58,15 m | 58,35 m | 57,93 m |

El segundo plano reduce el error de anchura a menos de medio metro en las dos fotos y concuerda con el vuelo del basamento visible en el pasaje. Da pasos de planta de 2,95 y 3,01 m, compatibles con los 2,96 del generador. El [modelo actual](../../tools/canaveral/avenue.js) sitúa la pared en −1,57 m y el vidrio en −1,21 m. Probar un retranqueo de unos 3,85 m respecto del bajo cuando se actualice la geometría. Comprobar antes cómo separar la envolvente catastral, las jambas y la terraza sin desplazar el gimnasio ni sus colisiones.
