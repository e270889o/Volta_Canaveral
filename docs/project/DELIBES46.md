# Delibes 46 · 2331204VK5723A-452277-4472958

## P3-84 · Cierre de terraza y portal

Las tomas 4432–4435 confirman la carpintería continua sobre el comercio. Se añadieron carriles, montantes, marquesina y un paño transparente independiente de la luz de vivienda. Se revisó el símbolo del panel ciego. Las tomas 4441–4442 guían el acceso con pilares y verja. El hueco comercial y su entrada interactiva conservan su ubicación. [Comparación local](REFERENCES.md).

## P3-83 · Cruce con José Escobar y Saliente

La [serie del teléfono](REFERENCES.md) confirma el machón oscuro, las banderolas, el acceso a ras de suelo y el vidrio sobre zócalo opaco. En el retorno se corrigió la posición del rótulo y del portal frente al volumen catastral. Se ajustaron las persianas altas de ambos miradores, las protecciones de la terraza, el ático y el testero beige de la acera opuesta. La única entrada interactiva a la tienda continúa en Delibes.

## P3-81 · Esquina terminada

Las fotos del teléfono del 02/01/2027 muestran el machón oscuro, las dos banderolas, los paños de Casa Elías a ambas calles y el portal bajo los miradores de Escobar. [Catálogo](REFERENCES.md). La segunda puerta es visual. Falta medir el paso y comprobar el patio. Los recuentos y pendientes siguientes corresponden a revisiones anteriores.

## Antecedentes

[Plan B1](ROADMAP.md) · 02/01/2027 · El [directorio de Casa Elías](https://www.casa-elias.com/) y la vista desde Igualdad identifican el supermercado en el extremo de José Escobar y Saliente. El número se refiere al comercio. La parcela comprende otros edificios, incluido el bloque de Imperio Argentina examinado en el primer contraste de alturas.

## Evidencia por cara

Claves y condiciones según [Delibes 25](DELIBES25.md). Google Street View solo para comparación local. La fecha corresponde al mes de cada escena. La serie P3-03 aportada y resumida en [BUILDINGS](BUILDINGS.md) acredita la fachada acabada. Se descartan grúas, redes y vallas provisionales de 2023 para la reconstrucción actual.

| Cara | Fecha y toma | Observado | Contraste con el paseo |
|---|---|---|---|
| Delibes | Octubre 2025 · 2-000-210-000 y 1-003-210-000 | Cinco filas sobre zócalo oscuro. Dos parejas exteriores de ventanas, dos bandas horizontales de cuatro huecos, cuatro miradores de cuatro alturas sobre terraza corrida. Dos cuerpos blancos adelantados y coronación gris. Rótulo verde del supermercado junto al cruce. | El visor conserva el ritmo y el orden. Las copas impiden comprobar simultáneamente todos los ejes. Persiana y ocupación de los bajos aproximadas. |
| Bajo y terraza | Octubre 2025 · 2-057-150-000 | Ladrillo blanco, carpintería antracita. Rejilla continua sobre el plano opaco. Barandilla transparente, divisorias y vuelos de los miradores visibles en escorzo. | Se reconocen el antepecho y el vidrio. Faltan juntas finas de paneles y revisión de rejillas. |
| Pasaje hacia Redpiso | Octubre 2025 · 2-058-180-000 | Dos miradores oscuros paralelos separados por dos huecos con reja por planta. Cuatro alturas de mirador visibles, sobre el zócalo. Franja vertical gris en el extremo. Cierre claro y reja oscura. | El modelo de [delibes.js](../../tools/canaveral/delibes.js) crea cinco alturas. Revisar la primera, la terminación de cubierta y las ventanas añadidas bajo los vuelos. |
| José Escobar y Saliente | Diciembre 2023 · 2-047-300-000 y 2-050-270-000 | Obra con dos líneas de forjados salientes, dos huecos entre ellas y franjas longitudinales en grafito junto a los extremos claros. | El modelo genérico distribuye ventanas planas sin esas franjas ni los vuelos. Falta una toma terminada para identificar carpinterías, accesos y cierres. |
| Fondo al patio | Diciembre 2023 · 2-044-330-000 | Obra con coronación escalonada, vanos horizontales agrupados y varios ejes de salientes sobre pilares. | El modelo presenta una sucesión regular de ventanas sueltas. Falta frontal y detalle terminado. |

## Reproducción

Ejecutar `npm run build:canaveral` y `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mercado-base` adaptando la ruta. Abrir work/delibes25/mercado-base/index.html. Siete cámaras de día y noche. Cambiar el sufijo de mercado- para comparar otra versión. Los modelos se comprueban a pie y las fotos tienen otra altura y campo visual.

El distrito sitúa el centro local en u ≈ −2 y v ≈ 68. Las partes del bloque van de u = −31,77 a 27,44 y de v = 55,33 a 81,54. El generador resta 2,2 m a los ejes de la fachada. Mantener la separación entre la terraza de primera planta y los miradores al ajustar las cotas.

Cuatro caras con evidencia, dos con modelo específico y referencia en el [inventario](../../tools/canaveral/neighbourhood.js). Ninguna aprobada en conjunto. No extrapolar por simetría el acabado del pasaje al lateral de Escobar.

## R02 · Separación de filas

Se añade 2-002-180-000, oblicua de octubre de 2025, a las siete cámaras iniciales. Usar `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mercado-medidas avenida medida` y `python tools/canaveral/elevation25.py`. Tres columnas por toma y cuatro intervalos. Los huecos en banda se sitúan en v = 56,74 y los del extremo en v = 55,63. Las anchuras de las tomas 000 y 002 resultan 56,77 y 57,47 m, frente a los 56,59 m entre extremos del cuerpo alto. Medianas de paso de 3,10 y 3,09 m. Normalizadas por la anchura dan 3,09 y 3,05 m. Revisar los 2,95 m del generador cuando exista una referencia de altura independiente.

El [contraste de superficies](DELIBES25.md) distingue este componente de 1177 m² sobre bajos del otro bloque de 1452 m² de la parcela. Las 105 muestras interiores del modelo de superficies carecen de altura positiva. El color de cubierta de 2023 corresponde al año de la obra.

## G-B2 · Bloque 3 de Jardín de Pelabravo

La [planta de la promotora](PELABRAVO.md) sitúa este edificio en Delibes. La foto propia delibes-001-004, sin fecha, muestra el alzado hacia la piscina ya acabado. Las 002, 003 y 007 y la esquina izquierda de 004 aclaran el testero hacia el pasaje. La comparación de obra en 2-044-330-000 y 2-047-300-000 se limita a posiciones y volúmenes.

- Foto 002. Cuatro miradores superpuestos en cada columna del testero. Una persiana baja en la segunda fila. Dos ejes de huecos con reja y lamas entre ambos. En los extremos, dos franjas oscuras de una ventana por altura en cada lado, con seis filas visibles en la más próxima. En el arranque se ven carpinterías oscuras y un zócalo opaco. La 003 confirma la reja inferior y los perfiles oscuros.
- Fotos 004 y 007. En el retorno del pasaje al patio aparecen dos ventanas por planta en ladrillo blanco y antepecho alto de vidrio. En 004 la pareja de huecos mira a la piscina. A continuación se ve un mirador de cuatro alturas, franjas de ventanas con entrepaños y otra pareja de miradores. La primera fila abre a una terraza con vidrio sobre un forjado blanco. Bajo ese forjado hay huecos entre pilares. No trasladar el rótulo de la avenida.
- Escobar. En 2-047 se distinguen cuatro vuelos por columna, dos huecos con protección entre medias y dos bandas verticales en los extremos. La planta baja oriental sigue en obra. No reproducir la malla azul, el acopio ni el ladrillo provisional.

Repetir con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mercado-patio rampa garaje lateral lamas fondo testero terraza miradores pasaje escobar patio`. Las 22 vistas de partida muestran una quinta fila de miradores y huecos genéricos por debajo. En el patio y en Escobar aparece solo la textura plana de ventanas. Las cámaras fondo, testero y terraza son controles adicionales, sin fotografía frontal.

## R02 · Medida de vuelos

En `python tools/canaveral/elevation25.py` las tomas 2-046 y 047 a 300° dan cuatro intervalos entre cinco cantos de cada mirador. El paso estimado en la fachada de Escobar con frente u 28,18 es 3,040 y 3,044 m en 046, 3,030 y 3,002 m en 047. La triangulación da centros v 71,64 y 64,57 m, frente a 72,19 y 64,99 de Catastro. Para las bandas laterales da v 76,38 y 59,92. Mantener el plano catastral y un margen de seis decímetros en las correspondencias. La distancia al primer canto sobre la cámara es variable y no fija la cota del forjado.

En partes.geojson de 2331204VK5723A, los miradores de cuatro alturas ocupan 2,8 × 0,75 m. Centros de Escobar v 64,99 y 72,19, del pasaje v 64,78 y 72,38, del patio u −20,72, −5,17, 0,84 y 16,36. Planos exteriores en u 28,18 y −32,52 y v 81,24. Los extremos de patio de dos ventanas arrancan sobre v 81,53. Al condensar las partes en el distrito se fusionan alturas de las proyecciones con las del cuerpo general. No tomar ese máximo como número de huecos.

Las posiciones 044 de las comparativas iniciales de patio y miradores de Escobar correspondían a 043. Corregidas a u 45,82, v 96,50 en mercado-obra y escobar-obra. Repetir con `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mercado-obra forjados escobar patio`.

G-B2 · Primera corrección de los testeros en [pelabravo.js](../../tools/canaveral/pelabravo.js), delibes.js y fronts.js. Mercado-lateral aporta 18 vistas de comprobación, incluidas testero y lateral de noche. Quedan cuatro filas de miradores, franjas oscuras y un frente de vidrio por mirador. Los dos paños de cada corredera de la avenida comparten decisión. Escobar tiene carpintería aproximada. Ventanas 5/5.

## G-B2 · Patio y testeros en el paseo

Ejecutar tras la compilación `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures mercado-actual`. Las 16 cámaras producen 32 imágenes. Contrastar rampa con la fotografía 004, fondo y terraza con los controles sin foto, patio con la esquina en obras. La revisión de 13 y 23 h muestra el forjado con antepecho y separadores sin emisión, cuatro columnas de miradores con cuatro alturas sobre el primer piso y dos parejas de ventanas en los extremos. Se mantiene la aproximación en el paño oculto por el portón, los niveles altos retirados y los retornos cortos. La planta baja de Escobar no se ha podido verificar terminada. Los cuatro alzados tienen tratamiento específico en el inventario, sin aprobación del bloque.

En [pelabravo.js](../../tools/canaveral/pelabravo.js) hay 1100 piezas en las tres caras revisadas, 123 vidrios con interior y 16 sin interior. Los 139 centros residenciales son distintos y miran al exterior. El vidrio de protección está en delibes.js. Con `node tools/canaveral/cost25.mjs` el lote del 46 pasa de 1204 a 2138 instancias en una malla, de 97 160 a 171 880 bytes. El vidrio añade otra malla. Cuenta estática, sin deducir tiempos de cuadro.
