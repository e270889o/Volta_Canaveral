# José Escobar y Saliente 75 a 81 · 2331205VK5723A-452263-4472899

[Fichas por cara](BUILDINGS.md) · 02/01/2027 · El muro de acceso lleva la numeración 75 a 81. El nombre del panorama identifica la acera opuesta. Las fichas de [79](https://www.idealista.com/maps/madrid-madrid/calle-jose-escobar-y-saliente/79/) y [81](https://www.idealista.com/maps/madrid-madrid/calle-jose-escobar-y-saliente/81/) vinculan las dos escaleras a 2331205VK5723A. La del 81 indica 2023 y seis plantas. El [tramero de Madrid de junio de 2024](https://www.madrid.es/UnidadesDescentralizadas/UDCEstadistica/Nuevaweb/Elecciones%20y%20Participaci%C3%B3n%20Ciudadana/Elecciones/Procesos%20en%20curso/Parlamento%209%20junio%202024/Tramero%20EUPE2024.pdf#page=1049) sitúa el extremo impar en 81.

## Evidencia por cara

Google Street View, diciembre de 2023. Consulta local según [Delibes 25](DELIBES25.md). En los manifiestos coinciden los once node_id de Delibes dir2 036 a 046 y Escobar dir2 054 a 064, en ese orden. No contarlos dos veces. Las grúas y el vallado de obra de otras parcelas quedan fuera de la propuesta.

| Cara | Referencia | Observación y contraste |
|---|---|---|
| Escobar | 2-041-300-000, 2-042-300-000 y 2-044-240-000 | Ladrillo claro, seis ejes de huecos altos, dos pares de huecos apaisados en los extremos. Cuatro miradores oscuros de tres paños frontales. Los dos interiores llegan cuatro plantas y los extremos tres. Persianas de distinta apertura. Bajo porticado con murete, rejas y entrada retranqueada. En el visor el ladrillo naranja, los cinco huecos centrales y los escaparates continuos son provisionales. |
| Hacia Delibes | 2-045-270-000 | Terrazas con vidrio y zócalo de ladrillo, paños verticales y peto superior corrido. Armario de instalaciones junto a la acera. Faltan vuelos y cierres. |
| Hacia Imperio Argentina | 2-038-330-000 | Portón de garaje, descenso tras la reja y balcones con banda de ladrillo en el canto. El vuelo deja un hueco libre sobre el acceso. El volumen genérico no representa el portón. |
| Patio | 2-038-330-000 y 2-045-270-000 | Solo retornos de esquina y borde del cerramiento. Falta un frontal. No trasladar el ritmo de ventanas de Escobar al patio. |
| Coronación | 2-041-300-020 | Dos volúmenes ciegos sobre las franjas de miradores interiores, terraza central con vidrio y cuerpos menores retranqueados. Sin medida de los casetones. |

Centro del bloque en u 19,72 y v 124,95. La envolvente de 687 m² recorre u 11,47 a 28,18 y v 102,44 a 147,44. El plano central de Escobar queda en u 27,42. Los cuatro resaltes alcanzan 28,18. Altura de 20,35 m estimada en el distrito. Tres caras documentadas de cuatro, ninguna aprobada. Mantener el estado genérico hasta que haya reproducción específica y se cumpla el presupuesto de R01. Al cambiar de LOD preservar la diferencia de altura de los miradores, las terrazas y el pórtico.

## Comparación local

Tras `npm run build:canaveral`, ejecutar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures escobar-base`. Abrir `work/delibes25/escobar-base/index.html`. Ocho cámaras, 16 imágenes de día y noche, siete con referencia. La cámara patio examina el fondo sin atribuir una vista a la calle.

El desplegable de [superposición](../../tools/canaveral/overlay25.mjs) ajusta los rayos de la toma original sin modificar el fichero. Focal de 593,70 px sobre 1249 × 1187, visor de 840 × 690 a 68° verticales. Se corrige la diferencia de inclinación cuando el rumbo coincide. Persisten los errores de posición, altura y costura del panorama. La vista del portal permite contar los huecos y la oblicua hacia Delibes distingue los dos escalones de cubierta. Controles de opacidad y horario comprobados en Chrome.

## R02 · Geometría comprobable

`python tools/canaveral/elevation25.py` triangula los centros de los seis huecos entre los miradores interiores en 2-041 y 2-042 a 300° sin inclinación. Resultan u 27,30 a 27,53 y v 131,20 / 128,48 / 125,90 / 122,91 / 120,42 / 117,66. La cámara testigo 2-040-300-000 permite medir cinco ejes ajenos a la estimación inicial. Sus errores horizontales en píxeles son 0,11 / 1,17 / 1,38 / 1,15 / 2,39. En el plano u 27,42 las medianas de separación entre plantas son 3,13 y 3,17 m a partir de tres intervalos. La altura total sigue pendiente de una fuente independiente.

En [la auditoría de cubiertas](DELIBES25.md#r02--ampliación-a-doce-bloques) se mide el cuerpo de 669 m² por encima de la primera planta. La lectura de la ortofoto corresponde al conjunto de cubiertas, sin asignar ese tono a la fábrica vertical.

Corrección del 02/01/2027. La cámara miradores usa ahora las coordenadas de 2-044, u 45,82 y v 96,50. La base usaba las de 043. Repetir la serie escobar-obra miradores.
