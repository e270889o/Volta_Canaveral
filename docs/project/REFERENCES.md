# Referencias de campo · El Cañaveral

[Estado](STATUS.md) · [Fidelidad arquitectónica](BUILDINGS.md) · [Entorno](ENVIRONMENT.md)

## Uso local

Desde la raíz, con el entorno geográfico preparado y la instantánea bruta work/canaveral/pilot.json de esta copia. Este archivo contiene buildings y roads, a diferencia del manifiesto reducido de tools/canaveral/data. Si cambia la cobertura, actualizar la instantánea antes de usar los resultados. El proceso actual de pilot.py no regenera esa instantánea.

Depositar originales en work/references/originals, con subcarpetas si se desea. También se puede leer otro directorio añadiendo --source seguido de la ruta entre comillas. Cada ejecución reconstruye el inventario de una única fuente. El índice no se actualiza al copiar archivos.

~~~powershell
work/geo/Scripts/python.exe -m pip install --only-binary=:all: pillow-heif==1.9.0
work/geo/Scripts/python.exe tools/canaveral/test_references.py
work/geo/Scripts/python.exe tools/canaveral/references.py
Start-Process -FilePath work/references/review.html
~~~

El [importador](../../tools/canaveral/references.py) lee JPEG, HEIC/HEIF con el complemento, TIFF, PNG y WebP. Guarda inventory.json y review.html exclusivamente en work/references. Ambos incluyen rutas privadas y pueden contener GPS y fechas. No subirlos, incluirlos en Pages ni compartir capturas del mapa sin revisión. Los originales se leen sin escribir en ellos. El navegador puede requerir una aplicación externa para HEIC.

## Interpretación

- Identidad por SHA-256 de los bytes. Las copias idénticas comparten registro. Un recorte o una conversión genera otra identidad.
- El punto naranja corresponde a la cámara en EPSG 25830. La vía más cercana con nombre a menos de 40 m solo orienta. El mapa representa ejes OSM y partes de Catastro, con norte arriba.
- Desde un punto del piloto se consultan hasta seis parcelas en un radio de 120 m. Un rumbo EXIF geográfico T prioriza intersecciones con un rayo. Un rumbo magnético M se conserva sin usarlo. La línea dibujada termina en el punto de referencia del candidato seleccionado. No se calcula visibilidad, campo visual ni oclusión.
- Revisar también el lado opuesto de la avenida. Contrastar comercios, silueta, portales y vistas oblicuas. La selección de la página sirve para explorar y no persiste. Antes de vincular a un modelo, anotar por separado ID de foto, parcela, frente y evidencia. Evitar cualquier referencia privada en Git.
- Las fotos sin posición, fuera de cobertura o ilegibles quedan identificadas. No se infiere posición por orden cronológico. Para ampliar al resto del barrio hará falta ampliar las huellas fuera del piloto de 512 m.

## Validación

Una [prueba local](../../tools/canaveral/test_references.py) comprueba el orden de candidatos con rumbo real y magnético, duplicados, ausencia de GPS, archivo ilegible y posición fuera del recorte. En P3-12 también se verificó un HEIC sintético y la selección en Chrome. P3-22 añade pruebas de manifiestos, inclinaciones y tamaños incoherentes.

## MappeoBarrio

Con ambos proyectos en carpetas hermanas, ejecutar desde la raíz del juego.

~~~powershell
work/geo/Scripts/python.exe tools/canaveral/references.py --captures ../MappeoBarrio/captures
Start-Process -FilePath work/references/mappeo/review.html
~~~

El modo de barridos lee index.json v2 y cada manifest.json. Comprueba número de tomas, existencia y tamaño declarado de los PNG. Conserva cada toma por ruta relativa, sin calcular SHA ni copiar originales. Guarda el inventario aparte en work/references/mappeo. Los nodos se pueden repetir. GPS corresponde al punto de cámara, heading al rumbo central desde el norte y pitch a la elevación solicitada. El visor dibuja el rumbo azul y permite seleccionar la primera parcela cortada por ese rayo y la inclinación. Una fachada lateral puede verse aunque el rayo pase por otra parcela.

La fecha del barrido no indica la de la escena. En Delibes hay vistas de obra de 2023 intercaladas con otras de 2025. Revisar fecha visible, silueta y continuidad en varias posiciones antes de modelar. Conservar en work los vínculos a los originales. Las capturas consultadas incluyen la interfaz de Street View. No se incorporaron PNG ni recortes al juego.

Para posibles huecos, consultar primero captures/README.md y requests/README.md del proyecto hermano. El modo position solicita un nodo y street una calle. Comprobar duplicados y cobertura de ambos sentidos antes de solicitar. En P3-22 bastaron las tomas existentes.

## Registro para próximas pasadas

Durante esta etapa, anotar aquí las vistas que falten. Los ficheros REQ del directorio de solicitudes activan al procesador y se dejan para otra pasada. Antes de pedir una vista, revisar si un nodo alternativo, otro rumbo o una foto propia ya resuelven la duda. Si el mismo punto devuelve el mismo panorama, solo repetir con evidencia de un cambio de fecha o cobertura.

| Zona | Estado | Evidencia y criterio de cierre |
|---|---|---|
| Casa Elías, lateral | REQ-20261231-001 completada con reutilización | El nodo más cercano queda a 23,6 m. Sus 24 encuadres son de diciembre de 2023, con el edificio en obras. La toma a 210° sirve para contrastar el pavimento. Para el lateral se necesita una foto posterior a la obra desde la bocacalle que muestre esquina y zócalo. Evitar duplicar la petición. |
| Jardín de Seven, paso desde Delibes | Diferida, sin enviar | Las vistas oblicuas de octubre de 2025 muestran la banda roja. El generador descarta la rampa en ese borde. Comprobar a ras de acera el rebaje y el encuentro con el camino si se dispone de una pasada a pie. |
| Alto del Esparragal, junto al semáforo bajo | Diferida, sin enviar | El coche tapa parte del bordillo. Una vista lateral libre de vehículos permitiría delimitar el inicio del aparcamiento. Evitar repetir el mismo panorama con el coche delante. |
| Jardín tras la parada de Nine | Diferida, sin enviar | Confirmar profundidad y apertura del fondo a pie. El follaje oculta la última parte del cierre. |
| Delibes y José Escobar, bloque claro | Diferida, sin enviar | Confirmar huecos del zócalo gris y el extremo opuesto. La toma de 2023 aún muestra la obra, la de 2025 queda oblicua. |
| Dos bloques a franjas después de José Escobar | Diferida, sin enviar | Las vistas de calle muestran los laterales y las siluetas. Faltan frontales desde la mediana para contar balcones y distinguir los bajos de ambos edificios. Mantener sin rótulos hasta comprobar. |
| Delibes y Humildad | Diferida, sin enviar | El nodo más próximo al centro del tramo está a 196 m. Pedir en otra pasada ambas esquinas y los frentes desde la mediana. Solo la huella, la profundidad de los salientes y el escalonamiento están respaldados por la geometría del piloto. |
| Humildad, pasos al este del cruce | Diferida, sin enviar | Confirmar tres rebajes descartados por la geometría del bordillo. Los itinerarios están libres y se puede cruzar, pero con un escalón visual en esos extremos. |
| Últimos dos bloques orientales del piloto | Diferida, sin enviar | A 275 m del nodo más cercano. Verificar los dos frentes desde la mediana, especialmente el cuerpo bajo del sur y el enlace entre alas al norte. |
| Talud occidental | Diferida, sin enviar | Confirmar longitud del vallado desde la calle lateral y posición del final de la acera bici. Pos012 de octubre de 2025 muestra semáforos en lugar de las señales azules de diciembre de 2023. |
| Esquina de farmacia | Diferida, sin enviar | Confirmar la longitud del paño oscuro desde la rejilla hasta el giro lateral antes de cubrir el vidrio genérico. Aprovechar la próxima pasada por la calle transversal. |
| Igualdad, Canarios y Aloe Vera | Diferida, sin enviar | E+1N+0. Priorizar cruces públicos y continuidad de aceras desde Delibes. 19 referencias desde 2024 sin posición de cámara en el sector. |
| Juan Carreño de Miranda, Antonio Maeso Joana, Arpa y Piano | Diferida, sin enviar | E+0N-2 a E+2N-2. Confirmar alturas, retranqueos, vados y cerramientos desde vías públicas. |
| Entorno de Mario Moreno | Diferida, sin enviar | E-1N-1. Confirmar volumen y acceso exterior del centro de la ficha OSM 1567931951 sin captar alumnado. Véase [atlas](ATLAS.md). |

Conservar los identificadores de tomas y enlaces a los originales en el visor local. Al revisar cada solicitud, comprobar tanto el estado como el campo de reutilización y la fecha visible de la escena.

### P3-47 · Bloque de bandas del pasaje

En el catálogo delibes-001, 005 y 006 muestran el extremo de Delibes, 010, 011 y 013 el lateral, 018 y 019 la vuelta por Imperio Argentina. Las posiciones se estimaron sin GPS EXIF. Falta una vista del patio, si es visible desde la vía pública. Quedan por medir la rampa de garaje, el retranqueo y la altura de cubierta. Sin nueva solicitud externa.
