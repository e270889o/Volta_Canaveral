# Cartografía, procedencia y regeneración

[Proyecto](../../PROJECT.md) · [Proceso heredado](../EXPAND.md) · [Terreno](../LAND.md)

Véase el [atlas del barrio](ATLAS.md) para el inventario por sector, la comparación de vuelos y los límites de uso del relieve.

## Fuentes candidatas

| Capa | Fuente | Comprobación previa |
| --- | --- | --- |
| Edificios, partes, plantas, usos y parcelas | [Catastro INSPIRE](https://www.catastro.hacienda.gob.es/webinspire/index.html) | Fecha, referencia, anillos, patios, códigos y CRS de cada capa |
| Red viaria, pasos y caminos | [OpenStreetMap](https://www.openstreetmap.org/) | Conectividad, sentido, accesos, atribución y ODbL |
| Relieve, ortofotos y LiDAR | [CNIG / PNOA](https://centrodedescargas.cnig.es/CentroDescargas/) | Cobertura y fecha de vuelo, resolución, datum vertical y clases de puntos |
| Arbolado, mobiliario y equipamientos | [Datos abiertos de Madrid](https://datos.madrid.es/) | Cobertura, licencia y fecha de inventario |
| Urbanismo y desarrollos | [Geoportal de Madrid](https://geoportal.madrid.es/) | Distinguir planificación de obra ejecutada |
| Fachadas y accesos | Fotografías propias o autorizadas | Fecha, dirección de vista, permiso y privacidad |

El [piloto 01](PILOT.md) ya usa Catastro y OSM en local. Falta revisar la redistribución. Registrar por lote identificador, URL, fecha de captura y descarga, versión o hash, licencia, atribución requerida, CRS, unidades, recorte, transformaciones y salida. Revisar por separado las obligaciones de datos y recursos, la [licencia del código](../../LICENSE) y las [normas de contribución](../../CONTRIBUTING.md). No incluir datos personales ni material sin permiso.

## Coordenadas y alturas

[city.js](../../src/city.js) aproxima metros mediante diferencias de longitud y latitud con factores KX y KZ. [city.py](../../tools/city.py) extrae constantes numéricas del JS por expresión regular. Cambiar el formato sin revisar este lector rompería la generación. [cadastre.py](../../tools/cadastre.py) usa EPSG:25830 con VOLTA_CITY=canaveral y mantiene EPSG:25831 para Barcelona.

Probar ETRS89 / UTM 30N (EPSG:25830) como plano común de Madrid, leyendo primero el CRS declarado por cada fuente. Fijar y versionar un origen local E0, N0 y una referencia vertical. Usar X = E − E0, Z = N0 − N e Y hacia arriba. Verificar ida y vuelta entre Python y JS y puntos de control repartidos por el recorte. No confundir cota absoluta de cubierta con altura sobre terreno.

## Secuencia de trabajo propuesta

1. Elegir un cuadrado de unos 512 m con cruce, dos promociones distintas, un acceso y una línea de visión larga. Añadir margen para vías y edificios limítrofes. Fijar fecha de referencia del barrio.
2. Adaptar outline.py y extract.py. Recortar OSM conservando continuidad y conexiones. Separar calles transitables, privadas y en obras.
3. Adaptar cadastre.py y build_map.py. Conservar identificadores, partes, plantas y huecos. Resolver solapamientos con OSM. Sustituir entradas municipales de Barcelona y Bicing.
4. Sustituir el proveedor ICGC de land.py por un MDT compatible. Usar LiDAR, si es adecuado, para contrastar alturas de cubiertas con terreno. Distinguir árboles, maquinaria y edificios. Una ausencia en un vuelo antiguo no demuestra que la parcela siga vacía.
5. Aplicar correcciones versionadas por identificador estable antes de empaquetar. Registrar campo, valor, procedencia, fecha y motivo. Detectar excepciones huérfanas al actualizar fuentes.
6. Revisar bordillos con kerb-ease.mjs, topología con map-check.mjs y perfiles con land-level.mjs y land_check.py. Dividir con cells.mjs, precalcular con bake.mjs y verificar con cells-check.mjs. Generar un horizonte simplificado coherente.
7. Comparar recorridos y vistas con referencias. Regenerar dos veces y comprobar que las correcciones sobreviven y que no cambian celdas ajenas sin motivo.

Los scripts heredados pueden escribir en public/data o procesar la ciudad completa. Preparar salidas independientes antes de ejecutarlos. Conservar datos brutos fuera del árbol publicado y de Git.
