# Delibes 30 · 2331206VK5723A-452212-4473004

[Plan B1](ROADMAP.md) · 02/01/2027 · [Redpiso](https://www.redpiso.es/oficina/inmobiliaria-el-canaveral/venta) y el [directorio de Caprichos](https://www.paginasamarillas.es/f/madrid/caprichos-coffee-bakery_200243475_000000003.html) sitúan ambos comercios en el 30. La placa junto a la inmobiliaria lo confirma. El encabezado de varias panorámicas menciona otra avenida. Para identificar la fachada se usan la placa, la posición y el orden de los comercios.

## Evidencia por cara

Google Street View, octubre de 2025 en las seis tomas. Claves y condiciones de uso según [Delibes 25](DELIBES25.md). Observación local, sin redistribuir imágenes, personas, matrículas, anuncios ni logotipos. Completa las vistas aportadas P3-05 y el control P3-08 de [BUILDINGS](BUILDINGS.md).

| Cara | Toma | Observado | Comparación con el visor |
|---|---|---|---|
| Delibes | 2-007-210-000 | Seis filas sobre zócalo comercial. Ladrillo grafito, cinco bandas crema, seis miradores por fila. En la superior los dos del centro se separan dejando espacio para una terraza oscura. Pérgola retranqueada y remates verticales. | Se reconocen el frente, los seis ejes y la coronación. La banda crema se percibe muy blanca. Un coche tapa parte de la calzada en la vista a pie. |
| Bajos de Delibes | 2-059-210-000 y 2-062-210-000 | Cartel perpendicular, placa 30 y escaparates a los lados de la entrada de Redpiso. Rejilla y cristales con perfilería marrón de Caprichos. Más adelante, toldos oscuros, mesas y taburetes altos y tutores junto al bordillo. Los miradores tienen tres hojas y travesaño. | El visor acierta el orden y las divisiones principales. Faltan detalles de los accesos, del mobiliario y la diferenciación entre locales. Sin planta interior verificable. |
| Pasaje hacia Casa Elías | 2-057-270-000 | Un eje de ventanas hacia la esquina y dos al fondo sobre ladrillo oscuro. Entrante claro entre ambos con paños verticales oscuros, terraza y estructura ligera en la base. Murete crema, reja y armarios oscuros. | El visor coloca dos y tres ejes respectivamente y prolonga el grafito en el fondo del entrante. El muro bajo resulta demasiado oscuro y liso. Pendiente corrección. |
| Alto del Esparragal | 1-069-120-000 y 1-071-090-000 | Un eje en el ala delantera y dos en la posterior. Hueco intermedio claro con una ventana por altura entre dos bandas negras. Seis filas, seto denso y árboles delante del bajo. | Los ejes, el entrante y el contraste coinciden. El seto del visor permite ver más del zócalo de lo que acreditan las fotos. |
| Fondo al patio | 1-071-090-000 | Vista rasante a la derecha del testero. Varios volúmenes oscuros y claros, salientes y estructura sobre cubierta. | Sin frontal que permita contar módulos ni identificar accesos. Mantener provisional. |

## Reproducción

Ejecutar `npm run build:canaveral` y `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures redpiso-base` adaptando la ruta del catálogo. Abrir work/delibes25/redpiso-base/index.html. Seis cámaras, día y noche. Para repetir sin sobrescribir, conservar el prefijo redpiso- y cambiar el sufijo. Los ángulos de elevación se ajustan a la altura de los ojos del visor.

El distrito sitúa el centro local en u ≈ −81 y v ≈ 67. El cuerpo de siete niveles de partes.geojson va de −110,57 a −51,46 m. La envolvente comercial proyectada tiene 59,11 m. No confundir las dos alas separadas alrededor de v = 125 ni las tres piezas pequeñas de la misma parcela con el cuerpo de Delibes. El máximo de nueve plantas del distrito no representa nueve filas en este alzado.

El [inventario](../../tools/canaveral/neighbourhood.js) acredita únicamente las dos caras con modelo específico y referencia. El bloque sigue parcial. Cuatro caras con alguna vista, ninguna aprobada en conjunto. La lectura del patio y el presupuesto R01 quedan pendientes.

## R02 · Separación de filas

Se añade la oblicua 2-005-240-000 de octubre de 2025 a las seis cámaras iniciales. Usar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures redpiso-medidas avenida medida` y `python tools/canaveral/elevation25.py`. Tres columnas por toma y cinco intervalos por columna sobre fábrica. En la frontal 007 la anchura reconstruida es de 60,13 m y en la oblicua 005 de 59,61 m. La mediana del paso resulta 3,14 y 3,12 m. Al normalizar por los 59,11 m catastrales se obtienen 3,09 y 3,10 m. Contraste de sensibilidad, sin corrección automática de la altura. Revisar los 2,96 m del generador al disponer de una medida de campo.

El [contraste de superficies](DELIBES25.md) excluye cuerpos de una sola planta. Los 1263 m² no representan la planta baja completa. En el anillo hay cinco metros entre extremos del MDT, sin localización precisa de los cambios de rasante.
