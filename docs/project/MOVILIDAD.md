# Viajes completos en El Cañaveral · P3-78

## P3-80 · Continuación local sobre PUB-03

Los mismos dos personajes pasan de la calle a las escenas de Ferrokey, farmacia, Loterías y Casa Elías. El eje interior es el centro de la puerta. Avanzan por el pasillo, se orientan al producto o la ventanilla y vuelven a salir. Se reutiliza el esqueleto y el material al cambiar de escena. Se actualiza la proyección del cristal con cliente hasta diez veces por segundo aunque la cámara esté quieta. En el portal de vivienda la estancia sigue oculta. La visita comercial es una animación de compra, sin cobro ni inventario. No hay navegación interior general ni evasión de otros clientes y el jugador aún puede cruzarse con ellos dentro. La vista de tráfico se separa de la espera en la mediana para que la propia cámara no bloquee el recorrido.

Se incorporan los pasos del corredor disponibles en el modelo en torno a u = −168, −132, 21 y 64 m. El primer ramal usa como referencia work/atlas/vias.geojson, vía OSM 196598087. En coordenadas del piloto, su eje pasa por (37,1, 41,8), (37,2, 62,6), (37,5, 186,8), (37,5, 203) y (37,2, 344,2). Se aproxima con una recta en u = 37,2 y una curva de 9 m desde el carril exterior de Delibes. Se limita la velocidad en la curva y se cede al jugador, peatones y autobuses. Se asume fase transversal antes de Imperio Argentina. Los coches del ramal terminan al llegar a v = 344,2. Las salidas pueden ser visibles.

Uno de cada cinco viajes candidatos en sentido positivo que se originan antes de u = 0 toma este ramal. Es un supuesto de ensayo, no una medición municipal. Se descuentan de los viajes de la avenida. Quedan por contrastar el sentido de cada carril, giros autorizados, prioridad y fases reales. No extender el reparto por defecto a otros cruces. Siguiente paso de M01–M03, contrastar restricciones y definir el siguiente ramal, aparcamiento y acceso a transporte.

## P3-79 · Piloto funcionando en local · 02/01/2027

En el reloj del visor, **Ahora** con **Usar aforo** activo consulta el [XML municipal](https://informo.madrid.es/informo/tmadrid/pm.xml) desde un Worker. El servicio permitió CORS en la prueba. Se descarga el XML completo en el cliente y se extrae únicamente 11391. No se envían rutas del jugador. La consulta se intenta al iniciar y en las actualizaciones del reloj, cada cinco minutos aproximadamente. Desactivar la casilla interrumpe la consulta. Sin petición durante pruebas de rendimiento instrumentadas, con hora manual o al actualizar con la pestaña oculta. Un caché compartido para reducir descarga móvil sigue pendiente, sin cambios de infraestructura.

Solo se acepta una lectura N, no negativa, fechada en Madrid, con antigüedad de 0 a 15 minutos. Ante hora ambigua, fallo, lectura caducada o tiempo manual se aplica la mediana de la hora y tipo de día del [perfil de noviembre de 2026](../../tools/canaveral/data/runtime/delibes-flow.json). Para regenerar guardar el ZIP con su nombre original y usar `python tools/canaveral/mobility-audit.py work/pm78.xml work/l78.csv work/11-2026.zip tools/canaveral/data/runtime/delibes-flow.json`. Si hay menos de doce intervalos fiables, se interpola entre las horas vecinas y se etiqueta como estimación. En este corte ocurre los fines de semana a las 06 h. Los festivos aún se agrupan por día de semana.

- **Coches.** Dos carriles de paso, demanda repartida provisionalmente por igual. El dato mostrado es la referencia de entrada. La simulación conserva una cola exterior acotada y hasta 64 coches. Cada vehículo sale definitivamente del tramo de 480 m. No hay retorno modular. El caudal cambia al generar los viajes siguientes. Las entradas y salidas aún se pueden ver si se observa el borde. Faltan ramales, giros, garajes y estacionamiento.
- **Personas.** Dos itinerarios encadenados desde el portal modelado junto a Casa Elías, las puertas comerciales y el paso doble. Se usa el origen de cada puerta en el visor. Una persona comienza el recorrido ya en el paso. La otra sale del portal hacia Casa Elías. Hay espera de semáforo antes de cada calzada y estancias lógicas en farmacia, Ferrokey, Loterías, Casa Elías y portal. Las figuras se ocultan junto al umbral y reaparecen para continuar. Recorridos prefijados con tiempos abreviados. Faltan horarios y agendas variables, representación interior, interacción entre peatones y autobuses, y grafo general.
- **Validación.** [Mediciones de escritorio y Thor](MEDICION.md). Inspeccionar desde Mapa → Ir a… → Portal · Ruta de compras, Peatones · Casa Elías y Tráfico · Miguel Delibes. Probar el cambio de hora dejando circular los coches ya presentes.

El diagnóstico siguiente describe la base P3-78 anterior al piloto. Las propuestas restantes siguen abiertas.

Investigación del 02/01/2027. La simulación de partida estaba en [flow.js](../../tools/canaveral/flow.js). Doce coches circulan en dos carriles con retorno modular a los 480 m. Dos peatones recorren unos 17 m y cambian el signo de su dirección al otro lado. El modelado de P3-77 mejoró su apariencia. P3-79 sustituyó el recorrido. Conservar los pasos, ceda el paso, separación, semáforos y buses de la primera versión como pruebas de regresión.

## Qué se puede medir

El Ayuntamiento publica [mediciones aproximadas cada cinco minutos](https://datos.madrid.es/dataset/202087-0-trafico-intensidad/information) en [XML](https://informo.madrid.es/informo/tmadrid/pm.xml), [ubicación de los puntos](https://datos.madrid.es/dataset/202468-0-intensidad-trafico) e [histórico](https://datos.madrid.es/dataset/208627-0-transporte-ptomedida-historico). Son totales en un punto, sin matrículas ni itinerarios. Coordenadas relativas al inicio de [Delibes 25](PILOT.md), E 452317,21 y N 4473013,375. Distancias en línea recta. La muestra XML fechada el 02/01/2027 a las 12 h 40 min 01 s contenía 4 903 puntos con coordenadas. Ocho dentro de 500 m, diecisiete dentro de 1 km. El radio de búsqueda no implica que todos estén dentro del piloto de 512 m de lado.

| ID | Tramo | Distancia | Marca XML | Cuartos de hora completos en noviembre de 2026 sobre 2 880 |
|---|---|---:|---|---:|
| 11423 | Igualdad 13 | 89 m | S | 824 |
| 11424 | José Escobar y Saliente 80 | 144 m | S | 931 |
| 11422 | Alto del Esparragal entre Tolerancia y Miguel Delibes | 158 m | N | 1 213 |
| 11421 | Alto del Esparragal 38 | 179 m | N | 2 849 |
| 11391 | Miguel Delibes entre M-45 y Alto del Esparragal | 258 m | N | 2 736 |
| 11426 | Diálogo 9 | 370 m | N | 1 031 |
| 11425 | Concejal Victorino Graniza 139 según XML | 380 m | N | 1 662 |
| 11406 | Miguel Delibes entre Ilusión y Diálogo | 492 m | S | 1 235 |

Priorizar 11391 y 11421 por continuidad. Los nombres indican tramos, pendiente verificar sentidos, carriles y agrupación de detectores en las ortofotos y en campo. La descarga XML repetida devolvió el mismo sello temporal. Controlar siempre su antigüedad. Excluir por defecto los códigos distintos de N y las intensidades ausentes o negativas. Cero válido sigue siendo cero. El [diccionario del histórico](https://datos.madrid.es/dataset/208627-0-transporte-ptomedida-historico/resource/208627-81-transporte-ptomedida-historico/download/208627-81-transporte-ptomedida-historico.pdf) documenta los códigos y las unidades. Para esta comparación exigir además periodo_integracion de 15. Es un filtro conservador que puede sesgar la muestra. Mostrar n y evitar extrapolar los huecos más grandes.

### Punto 11391 · mediana de la intensidad en veh/h por hora de la etiqueta del registro

| Hora | Lunes a viernes | Sábado y domingo |
|---|---:|---:|
| 03 h | 31 (84) | 100 (35) |
| 08 h | 565 (81) | 145,5 (22) |
| 14 h | 1 031 (83) | 889 (35) |
| 18 h | 1 402 (83) | 765 (36) |
| 21 h | 858,5 (84) | 694,5 (36) |

Entre paréntesis se indica el número de intervalos. Este corte incluye festivos según el día de la semana. Son tasas horarias. Para un intervalo de 15 min dividir por cuatro. No introducir 1 402 coches simultáneos ni sumar sensores consecutivos de un mismo corredor.

Reproducir con el XML anterior, el [inventario CSV](https://datos.madrid.es/dataset/202468-0-intensidad-trafico/resource/202468-311-intensidad-trafico/download/pmed_ubicacion_11-2026.csv) y el [histórico ZIP](https://datos.madrid.es/dataset/208627-0-transporte-ptomedida-historico/resource/208627-163-transporte-ptomedida-historico/download/11-2026.zip). Archivos locales de investigación excluidos de Git. Una nueva consulta XML puede cambiar las marcas y los puntos.

```powershell
python tools/canaveral/mobility-audit.py work/pm78.xml work/l78.csv work/h78.zip
```

## Demanda de peatones

En el [CSV municipal de peatones de 2024](https://datos.madrid.es/dataset/300321-0-aforos-peatones-bicicletas/resource/300321-0-aforos-peatones-bicicletas-csv/download/300321-0-aforos-peatones-bicicletas-csv.csv) no se identificó un contador del tramo. Tampoco se encontró en los 100 controles de la [campaña de octubre de 2025](https://datos.madrid.es/dataset/300197-0-aforo-trafico/resource/300197-53-aforo-trafico/download/aforos_peatones_octubre_2025.csv). No trasladar el volumen del centro de Madrid al barrio.

- Generar hogares sintéticos con pesos por viviendas y [padrón agregado](https://datos.madrid.es/dataset/200076-0-padron). Contrastar destinos con [censo de locales](https://datos.madrid.es/dataset/200085-0-censo-locales), actividad, horarios y fotos actuales del móvil. La puerta confirmada manda sobre el centroide. Los 14 accesos comerciales existentes son el primer inventario.
- Usar [EDM del CRTM](https://www.crtm.es/edm2018) para hipótesis de motivos, modos y franjas. Es anterior a buena parte del barrio. Contrastar flujos externos con [movilidad agregada del Ministerio](https://transportes.gob.es/ministerio/proyectos-singulares/estudio-de-movilidad-con-big-data) solo si la zonificación resulta útil. Ninguna de estas fuentes acredita el destino de una persona concreta.
- Para calibrar en campo contar por sentido durante 15 minutos en Delibes–Igualdad, Casa Elías y las paradas. Repetir mañana, mediodía y tarde entre semana y fin de semana. Registrar tiempo, obras y lluvia, sin identificar ni seguir a personas. Las fotos 360 sirven para ubicar puertas, barreras y cruces, no para deducir caudales horarios.

## Implementación propuesta

1. **M01 · Dos redes conectadas.** Partir del viario OSM, calles y pasos existentes. Crear grafo dirigido por carril, sentidos, giros legales, rotondas, garajes, estacionamiento y conexiones exteriores. Por separado aceras, pasos, isletas, rebajes, portales, comercios y andenes. Compartir conflictos y tiempos semafóricos. No unir por proximidad dos aceras separadas por una calzada. Revisar a mano el primer corredor y los destinos desconectados.
2. **M02 · Viajes completos antes de aumentar población.** Ruta A* con coste por tiempo de recorrido, espera y maniobras. Coche desde garaje hasta plaza, conductor a pie hasta tienda y regreso tras una estancia. Tráfico de paso desde un acceso exterior hasta otro. Aceleración, seguimiento, colas, límite de velocidad, cesión y bloqueo de cruces ocupados. No girar al final de un segmento salvo maniobra válida. Un peatón retoma la acera al cruzar. Si no hay ruta, esperar o elegir otro destino alcanzable y registrar el fallo.
3. **M03 · Agenda y transporte.** Ejemplos de prueba. Portal → farmacia → Casa Elías → portal con dos compras. Portal → parada → autobús → salida del barrio. Viajero que baja → oficina. Empleado → Ferrokey → turno → regreso. Variar salida, marcha, estancia y desvíos con semilla reproducible. Entrada física por el umbral, espera y salida con la misma identidad. Sin sala cargada conservar la estancia lógica. Respetar horarios y cierres conocidos. Sincronizar subidas y bajadas con las cuatro paradas ya importadas en [transit.py](../../tools/canaveral/transit.py). El GTFS representa servicio programado.
4. **M04 · Ajuste histórico y opción en directo.** Generar rutas candidatas y ajustar sus pesos para reproducir los aforos sin contar dos veces el mismo viaje. Evaluar [SUMO routeSampler](https://sumo.dlr.de/docs/Demand/Routes_from_Observation_Points.html) fuera del dispositivo y [pasos y aceras de SUMO](https://sumo.dlr.de/docs/Simulation/Pedestrians.html) como referencia. Comparar contra el planificador ligero. Reservar días para validar. Si faltan datos de giros usar proporciones estimadas y etiquetarlas. En modo reloj real, proponer un servicio compartido que filtre el XML por ID cada cinco minutos, con caché, fecha Europe/Madrid y atribución. No descargar el XML completo en cada móvil. Propuesta de caducidad de 15 minutos. Si falla, volver al perfil histórico, después al estimado. En tiempo simulado usar la fecha elegida. Cambiar progresivamente la generación de nuevos viajes sin borrar agentes. Mostrar fuente y antigüedad.
5. **M05 · Rendimiento y aceptación.** Simulación en pasos fijos interpolados. Rutas almacenadas por origen, destino y modo. Rejilla espacial para vecinos. En segundo plano conservar itinerario y hora prevista, con detalle físico solo cerca del jugador. Medir antes de trasladar cálculo a Worker. Sin desapariciones visibles, vueltas artificiales, cruces de muros ni saltos al cambiar el nivel de detalle. Conservar los mismos viajes al mover la cámara.

Para aprobar el piloto, seguir un viaje de cada tipo de principio a fin y revisar conflictos coche–peatón, colas y paradas en hora punta, valle y lluvia. Probar desconexión, puntos S, dato cero, registro antiguo, destino cerrado y ruta cortada. Publicar error absoluto de caudal cada 15 minutos, cobertura de intervalos y duración de colas contra días reservados. Comparar en la Thor la misma ruta y perfil durante 30 minutos, con p95/p99, memoria, temperatura y FPS. Mantener el objetivo de 60 FPS en Alto donde P3-77 ya los sostenía en la muestra breve. No reducir resolución para ocultar el coste.
