# Plan de desarrollo

## Referencias visuales · Volta y Noosa

Conservar la arquitectura real del barrio según las fotos del móvil. Para el exterior, adaptar primero las técnicas de relieve, objetos urbanos y detalles sobre el pavimento de Volta. Comparar a pie en Miguel Delibes con la misma cámara y el mismo perfil gráfico antes de extenderlas a otros bloques. Para materiales, luz nocturna, vehículos y escaparates usar las capturas de Noosa como referencia de acabado. Mantener la [medición en la Thor](MEDICION.md) en cada paso. La integración exterior sigue pendiente tras P3-90.

## P3-90 · Materiales, luz y objetos de cerca integrados en local

NB2 incorpora [sombras estáticas, acabados e impresos](INTERIORES.md) en las 14 salas. NA2 adelanta los escaparates del arranque a pie mientras se compila la calle. Ver [visita y comparación con dos versiones](PILOT.md) y [mediciones en la Thor](MEDICION.md).

1. NB2 · Sustituir repeticiones por módulos contrastados con las fotos del móvil, desde la entrada y el mostrador de Ferrokey a la barra de Galerna y la vitrina de Caprichos. Mantener el límite actual de Loterías. Revisar el vidrio a contraluz y el contacto entre objetos y estantes.
2. NA2 · Separar el coste de generar la sala del de subir sus texturas y compilar materiales. Queda una pausa en la primera vista del pasaje. Comparar arranque total y fluidez en una sesión prolongada.
3. NB3 y NB4 · Revisar al mismo tamaño de imagen el tramo de acera, el mobiliario urbano, las copas de árboles y los vehículos cercanos. Las capturas nocturnas de referencia también incluyen exteriores. Esta entrega se concentra en los comercios.

## P3-89 · Detalle de primer plano integrado en local

Primera entrega de NB2 sobre objetos visibles de cerca. [Prueba de los 14 comercios](PILOT.md) y [mediciones](MEDICION.md). Avanzar con el contraste fotográfico por establecimiento, empezando por Ferrokey y Galerna. Prioridad de las fotografías propias sobre imágenes antiguas, especialmente junto a Loterías. Pendientes los modelos exclusivos de cada negocio, las texturas de producto y la iluminación de contacto más precisa. En paralelo, aislar en NA2 las pausas de primera aparición de escaparates, medir una visita prolongada y revisar el cambio de detalle en cada perfil. Quedan fuera de esta entrega los coches, peatones, vegetación y pavimento.

## P3-88 · Delibes 25 integrado y prioridades

La [entrega PUB-04 publicada](https://volta-canaveral.pages.dev/?v=dc874e5b) reúne el primer tramo de mejora sobre P3-87. Están activos NA6, NB5, el primer trabajo de NB2 y la perspectiva exterior corregida en los 14 locales. Se conserva la separación actual de Ferrokey y Loterías. [N02 y resultados en la Thor](MEDICION.md) · [Prueba a pie](PILOT.md) · [Método de reconstrucción](BUILDINGS.md).

| Prioridad | Tecnología | Arquitectura |
|---|---|---|
| 1 | NA2, aislar el tiempo de compilación y el primer dibujo en móvil y escritorio. Repetir R01 con cámara en movimiento y sesión larga | NB2, contrastar el surtido y la sala de Ferrokey con fotos recientes, mejorar materiales y sustituir mobiliario provisional donde haya evidencia |
| 2 | NA1b, limitar objetos en el mapa de sombra cercano. Seguir midiendo memoria y transferencias antes de activarlo | Contrastar el zócalo de Casa Elías, rejas y terraza de Delibes 46. Comprobar los retornos de Delibes 25 con nuevos ángulos |
| 3 | NA2, resolución dinámica y reconstrucción temporal. NA3, descarga y visibilidad | NB3, arbolado y suelo. NB4, demás locales y variantes de personas y vehículos. Revisar fachadas y soportales de Escobar |

Mantener en cada iteración la [prueba de las 14 salidas](MEDICION.md), ventanas de noche, giros, umbral y tráfico. El objetivo sigue siendo mejorar la apariencia de cerca sin perder la escala del barrio. El piloto aún no cubre todos los edificios.

## P3-87 · Plan de partida · Calidad y rendimiento en Miguel Delibes

**Primer objetivo, unos 150 m recorribles** entre Delibes 25, Ferrokey, Loterías, el pasaje, Casa Elías y el cruce con José Escobar. [Noosa Heads](https://noosa.tongesy.com/) sirve de referencia de detalle por fotograma. La apariencia de los edificios y locales se verifica con fotos de El Cañaveral, primero las del móvil. Conservar los 1 327 bloques, los 14 accesos, el tráfico, los peatones, el mando y el mapa. Validar aquí antes de repetir en otras manzanas.

**Punto de partida de P3-87** · Integrados los primeros prototipos. NA1 conserva la sombra lejana y mejora la definición cercana solo al pedir `?na1` en Ultra. El coste subió en la [prueba de A](MEDICION.md). **Siguiente paso de A, NA1b**, limitar los objetos enviados al mapa cercano y repetir la prueba en la Thor antes de activar por defecto. NB1 sustituye las cajas del escaparate derecho por producto tridimensional provisional. **Siguiente paso de B, NB2**, trabajar la luz, el contacto y los materiales del mueble antes de repetirlo.

Esta tabla ordena el trabajo pendiente. Las dos columnas avanzan de forma independiente, con una revisión del conjunto en cada hito. Los códigos 01–18 del [plan de partida](#plan-general-de-el-cañaveral) se conservan para consultar entregas, fuentes y dependencias. [Tablero](TASKS.md) · [Investigación de Noosa y pruebas de aceptación](NOOSA.md) · [Mediciones](MEDICION.md).

| Orden y prioridad | A · Tecnología y rendimiento | B · Arquitectura y fotografía | Revisión de coordinación |
|---|---|---|---|
| 0 · Crítica, en paralelo al primer prototipo | R01/R08 · Registrar arranque, primer giro, resolución interna y coste de cada pase | G-B2/R06 · Fijar cámaras y cotejar referencias manuales, fechas y elementos inferidos | N00 · [12 vistas verificadas](MEDICION.md) sobre 57a1c827. Comparar base, A, B y conjunto por separado |
| 1 · Crítica | NA1 y NA1b · Sombra solar cercana estable y contacto. Conservar cobertura lejana y reducir el coste de actualización | NB1 · Un expositor y productos de Ferrokey a escala. Conservar puerta, medianera y recorrido de compra | N01 · [96 pares disponibles en el comparador](MEDICION.md). Repetir en móvil con ambas mejoras y validar el coste sostenido |
| 2 · Crítica | NA2 · Repartir cargas, compilar lo imprescindible y medir resolución dinámica, reconstrucción temporal y detalle de texturas | NB2 · Materiales PBR a escala, luz interior y biblioteca de mobiliario. Completar Ferrokey y contrastar Loterías y Casa Elías | Comparar a igual resolución y luego a igual presupuesto. Revisar nitidez al girar, etiquetas, vidrio y arranque |
| 3 · Muy alta | NA3 · Geometría jerárquica, oclusión conservadora, carga anticipada y compresión según equipo | NB3 · Vegetación por ejemplar, relieve de aceras y fachadas, desgaste, garajes y mobiliario según las tomas | Validar transición cerca/lejos, memoria, contraluz y lluvia. Probar encuadre de llegada sin perder el acceso a Inicio |
| 4 · Muy alta | NA4 · Rebote local y sondas por altura, luces de tienda, reflejos de escaparates y vehículos por turnos | NB4 · Fachadas y estancias de los otros negocios, variantes de personas y vehículos, sombras interiores | Revisar el pasaje sin fugas de luz, vidrio por ambos lados y los 14 destinos. Ensayo de 30 minutos |
| 5 · Alta | M01–M05 · Completar conexiones y aforos, viajes, aparcamiento y EMT. Medir antes de aumentar densidad | G-B2/R02–06/R11 · Validar medidas, LiDAR, ortofotos, Blender y accesos. Extender por sectores con fotos | Conservar el tráfico real como caso de carga desde el primer día. Probar 30 FPS sostenidos en móvil físico por sector |
| 6 · Experimental | NA5/R13 · Comparativa aislada WebGL2, WebGPU/TSL y ThreeRT nativo, con la misma escena | Reutilizar geometría y materiales del piloto con equivalencia comprobada | Decidir por coste, compatibilidad y diferencia visible en cada equipo |

Objetivos para aceptar el conjunto, aún por demostrar. Poder caminar en menos de 10 s en la conexión de referencia documentada, 60 FPS en escritorio, 45–60 en la Thor y al menos 30 sostenidos en el móvil de referencia. Rechazar regresiones repetibles frente a la base del mismo equipo aunque se supere el mínimo. Mantener el modo anterior si aparece una pérdida sin resolver. El piloto conserva las tareas de [movilidad](MOVILIDAD.md) y el criterio de [entrada continua](INTERIORES.md).

## Historial de avances anteriores

## P3-86 · Restos arqueológicos

Integrados el portón, el descenso, las antorchas y la cámara del mamut. Validado el recorrido local de ida y vuelta. Publicados también los avances de Escobar y movilidad. [Acceso directo](PILOT.md) comprobado en el sitio público.

## P3-85 · Documentación de las tomas de Escobar

Completadas y verificadas las [29 fichas](REFERENCES.md) en ambos catálogos privados. Hay 21 vistas con edificios secundarios identificados y 29 enlaces a la comparativa P3-84.

## P3-84 · Revisión de alzados de Escobar

Completada la segunda revisión de las [29 tomas](REFERENCES.md) entre Casa Elías e Imperio Argentina. Dos bloques con geometría independiente, ajustes a los extremos y al jardín. Se compararon 42 encuadres con P3-83 y se revisaron 21 de noche. Quedan provisionales las caras sin vistas directas.

## P3-83 · Galería de Escobar y Casa Elías

[Serie del teléfono catalogada](REFERENCES.md) en MappeoBarrio y esquina revisada en el paseo. Pendientes las medidas del local y una vista interior.

## P3-82 · Continuación de Escobar

[Nueve fotos incorporadas](REFERENCES.md), bloque nuevo con patio, lateral de Pelabravo y esquinas contrastadas en el visor. Faltan las vistas ocultas del bloque nuevo y las medidas del acceso rodado.

## P3-81 · Recorrido fotográfico

20 tomas catalogadas y seis bloques ajustados en Delibes, José Escobar e Imperio Argentina. Pendientes los interiores y las caras ocultas. [Cotejo](REFERENCES.md).

## P3-80 · M02 y M03

Base P3-79 publicada en PUB-03. Probados en local los cruces del eje de Delibes, el giro hacia José Escobar y las visitas en cuatro comercios. Pendientes validación de prioridades, red de giros y agendas variables.

## P3-79 · 02/01/2027 · Primer tramo operativo

[Delibes](MOVILIDAD.md) ya admite aforo municipal e histórico, tráfico de paso sin retorno modular y dos rutas de compras. Avance parcial en M01–M05. Próximos hitos por orden, validar sentidos y accesos, ampliar el grafo con giros y portales, diversificar las agendas y conectar EMT, contrastar varios puntos sin duplicar flujos y medir la serie larga en Thor.

## P3-78 · 02/01/2027 · Movilidad con origen y destino

[Investigación, sensores y pruebas de aceptación](MOVILIDAD.md). G-D1 cubre el piloto inicial. Su ampliación exige viajes completos de coches y peatones, con motivos y estancias. Ningún agente debe volver automáticamente al terminar un tramo. Antes de aumentar la población, ejecutar M01 → M02 → M03 → M04 → M05. M01 conecta la línea de arquitectura con la de movilidad mediante portales y accesos. Medir con R01 desde el primer prototipo. Mantener el trabajo de calidad visual de P3-77.

## P3-77 · 02/01/2027 · Calidad visual

[Investigación, resultados y prioridades](GRAFICOS.md). Completados dos peatones y tratamiento de color por hora. Próximo orden de pruebas en las dos líneas existentes. Tecnología empieza por coste de arranque y estabilidad R01/R08, después materiales y reflejos. Arquitectura empieza por detalles y oclusión de Ferrokey y Casa Elías, después pavimento y vehículos. Escalar población y comparar ThreeRT tras validar presupuestos.

## P3-76 · 02/01/2027 · Avance local

- Arquitectura · Comprobados 14 recorridos de ida y vuelta y visibilidad desde la calle. P3-74 sigue pendiente de medidas y vistas propias de interiores, primero Ferrokey y la medianera de Loterías. Después ajustar fondos, paralaje de salida y vistas oblicuas de R11.
- Rendimiento · Primera muestra física R01 en AYN Thor y giro confirmado por el usuario. Repetir con sesiones largas, temperatura y memoria, incluyendo la escena nocturna.

## P3-75 · Paseo integrado con simulación y visitas

Primera versión de R11 para los 14 comercios del piloto, con entrada a pie y asistida. G-D1 y G-D2 se incorporan a la compilación de Pages junto a las mejoras de carga e iluminación. Ver [controles](PILOT.md). Mantener R01 en teléfono físico y Safari, P3-74 para sustituir mobiliario provisional y revisión de alineación y paralaje desde el interior. El objetivo continúa siendo ampliar las visitas a los edificios reproducibles del barrio.

## P3-73 · Integración del 2 de enero de 2027

Paseo unificado y [recorrido de comercios](REFERENCES.md). Doce bloques estudiados, once parciales. Los resultados de rendimiento nocturnos corresponden a las copias originales.

1. Tecnología · retomar R01 y R08 en el modelo integrado. Medir el primer giro, la carga, las caídas nocturnas y la memoria en móvil físico y Safari.
2. Arquitectura · P3-74 y G-B2. Foto 035 identificada en NB1. Medir la medianera y los fondos, cerrar las búsquedas por local y revisar cada cara. Completar R02, R03 y R06 con las mismas cámaras.
3. Hito común R11 · contrastar entrada y salida continuas con el presupuesto medido antes de incorporarlas al paseo. R13 sigue experimental.

## Cierres originales de las dos copias · historial anterior a la integración

## B1 · Cierre local del 02/01/2027

[Doce bloques estudiados](BUILDINGS.md#fichas-por-inmueble--b1), once con geometría parcial. Hechas G-C1, R04 y R05 en el alcance del piloto. Pausadas G-B2, G-C2, G-C3, R02, R03, R06 y R11. El [comparador](DELIBES25.md) reúne 205 vistas diurnas y sus parejas nocturnas. Quedan la revisión independiente por cara, cotas fiables, zonas ocultas, detalle vegetal y desgaste. Contrastar el primer giro en móvil y el coste con R01 antes de decidir sobre la integración del interior. La continuación depende del coordinador.

[Historial de la línea B](BITACORA_B.md#roadmap) · 02/01/2027.

## Avance de la línea A · 2 de enero de 2027

[Resultados, comandos y series](MEDICION.md) · [Tablero](TASKS.md) · [Historial de la copia](HANDOFF.md)

| Hito | Resultado local | Pendiente o decisión |
|---|---|---|
| R01 | Once cámaras, banco portátil, cobertura por configuración y recorridos de dos y treinta minutos | Repetir en móvil físico y contrastar la caída nocturna puntual en escritorio |
| R07 | Lotes por material, tramos de terreno, listas de cámara y sombras, actualización parcial | Mantener el inspector y la selección por parcela |
| R08 | LDN2 verificado, modelos comprimidos, atlas reducido, WebP y BC1 en KTX2 | Verificados dos HTML autónomos. Elegir presupuesto con móvil físico |
| R09 | Celdas y corte del viario en segundo plano, liberación y precarga gráfica | Preparar también la interfaz reduce pausas iniciales |
| G-B3 | Terreno por sectores, franja exterior y transición de siluetas | Sin ampliar el área transitable |
| R10 | Pruebas de volumen, pared y grupos de índices de viario con margen de recorte | Mantener el recorte de viario opcional por su coste de CPU |
| R12 | Sondas a cuatro alturas, día, ocaso y noche, cálculo de rebote por ejes | Mantener el rebote original por defecto |
| G-D2 | Viento, cuatro estados de tiempo, audio posicional y reflejos opcionales | Señal medida. Pendiente escucha física |
| G-D1 | Circulación, prioridad de paso y tres líneas de EMT con 1 367 llegadas simuladas | Sin predicción de llegadas reales |
| R13 | Sector aislado en WebGL2 y WebGPU con TSL y fusión de mallas | Mantener la web y evaluar ThreeRT nativo por separado |

## Historial previo

## Plan general de El Cañaveral

El turno nocturno terminó el 2 de enero de 2027. Consultar el [estado integrado](STATUS.md) y el [tablero](TASKS.md) antes de retomar las dos líneas.

El paseo ya cubre 10,57 km². Las fases describen el producto completo. Las 18 actuaciones se distribuyen en dos líneas independientes con hitos compartidos.

Las fases ordenan dependencias. Los criterios sirven para decidir si ampliar el alcance. Las cifras de [rendimiento](PERFORMANCE.md) se revisarán con evidencia.

| Fase | Entregable y trabajo | Criterio para avanzar |
| --- | --- | --- |
| 0 · Preparación | Documentar referencia, coordinar asistentes, revisar Git y despliegue, preparar herramientas, arrancar Volta y registrar costes | Relevo comprobado, referencia recuperable, desarrollo independiente y medición reproducible |
| 1 · Móvil mínimo | Entrada ligera, escena pequeña, cámara, joystick, movimiento a pie, celdas, resolución dinámica y métricas | Control táctil y 30 FPS sostenidos sin cierres en un teléfono identificado |
| 2 · Geografía | Seleccionar recorte de 512 × 512 m, integrar Catastro, OSM, relieve, aceras, volúmenes y excepciones | Coordenadas contrastadas, calles continuas y zona básica recorrible y regenerable |
| 3 · Arquitectura | Fotos por cara, medidas, comparación de Blender y generador, profundidad de ventanas y escaparates (02–07), promociones, terrazas, portales, garajes, cierres y referencias singulares | Comparativas guardadas y reconocimiento de cruces y promociones sin mapa |
| 4 · Optimización | Ajustar ventana, niveles de detalle, shaders, texturas, oclusión, precarga y liberación | Recorrido de 30 minutos estable en móvil y sin pérdida de identidad visual |
| 5 · Expansión | Extender las fachadas por sectores (13) con genéricos solo donde falten datos. Completar avenidas, rotondas, parques, arbolado, obras y parcelas | Cada sector supera controles de bordes, parecido y rendimiento |
| 6 · Sandbox | Movimiento completo, conducción, entrada continua a todos los espacios reproducibles (14), tráfico, peatones, interacción, guardado, mapa, horario y actividad propia | Cruzar y volver por la misma puerta con transición breve solo si el rendimiento lo requiere. Recorrido a pie y en vehículo con progreso recuperable |
| 7 · Producto | Evaluar personalización, economía y multijugador. Estudiar web instalable, Android e infraestructura propia | Alcance elegido, licencias revisadas, pruebas de dispositivos y publicación autorizada por separado |

## Dos líneas de trabajo para el barrio completo

P3-65 · [El Cañaveral a pie de calle](FACHADAS.md) · [Tablero](TASKS.md) · [Investigación de Blender y de interiores](INTERIORES.md)

El objetivo es reconocer cada inmueble desde la calle. Empezar por una manzana con comercios y viviendas, propuesta en Miguel Delibes 25. Repetir el ciclo por promociones, priorizando referencias disponibles y calles contiguas. Un lateral sin fotos no bloquea la fachada principal. Los datos conocidos prevalecen sobre cualquier plantilla.

La prioridad vigente figura al comienzo de este documento. Estas tablas detallan el alcance original de cada línea. Los números 01–18 identifican las actuaciones originales y se conservan para consultar las fuentes. Se puede pasar de una línea a otra sin esperar a que termine la anterior. En la copia compartida se reserva una sola tarea por turno, según el [protocolo](COORDINATION.md).

### Tecnología y rendimiento

Empezar con el visor actual. Tras medir, priorizar el coste dominante entre dibujo, memoria y descarga. Repetir el recorrido al cambiar cada sistema y comprobar que conserva los rasgos documentados.

| Ref. | Tarea | Entrega y comprobación |
|---|---|---|
| 01 | R01 · Medición reproducible | Grabar paseo desde Ferrokey, pasaje, esquina, vuelta y mapa. Tres pasadas en frío y en caliente, día y noche, en móvil físico y escritorio. Registrar tiempo hasta caminar, descarga, preparación de geometría y shaders, FPS, tiempo de fotograma p99, peor pausa, memoria disponible para medir, llamadas y triángulos por pasada. Aislar sombras, vegetación, fachadas y efectos. Objetivo de 30 FPS sostenidos en el móvil de referencia. |
| 08 | R07 · Llamadas de dibujo | Omitir capas vacías, agrupar por sector y material e instanciar piezas compatibles. Comparar BatchedMesh con los lotes actuales en WebGL2. Separar listas de cámara, sombras y reflejos, reutilizar sombras estáticas y escalonar pasadas lejanas. Conservar selección por bloque y sombras de objetos fuera de cámara. |
| 09 | R08 · Descarga y memoria | Separar pavimentos y vegetación del HTML, probar caché, atlas, KTX2/Basis y formatos compatibles ASTC o BC, con alternativa. Comparar LDN2 y gzip con el paquete actual verificando igualdad de datos. Cuantizar donde sea preciso, liberar duplicados recuperables y ajustar textura por presupuesto de memoria. Medir bytes transferidos, pico y retorno al mapa. |
| 10 | R09 · Celdas y Workers | Preparar geometría fuera del navegador cuando compense. Reutilizar la lógica de Volta para descomprimir y preparar celdas en segundo plano. Priorizar inicio y dirección del paseo, cancelar pedidos obsoletos, repartir subidas a GPU y liberar sectores. Verificar giros, viajes rápidos, vuelta y ausencia de bloqueos o crecimiento continuo. |
| 11 | G-B3 · Horizonte y transiciones | Mantener mapa y siluetas ligeras durante 10. Ajustar distancia al perfil y tamaño en pantalla. Conservar la versión previa hasta disponer del detalle, comparar transición tramada y umbrales distintos de entrada y salida. Sin huecos, duplicados ni cambios de identidad. |
| 12 | R10 · Visibilidad urbana | Tras 10–11, descartar sectores por volumen y ensayar horizonte de alturas conservador en calles cerradas. Comparar con el descarte desactivado desde avenida, patios, azoteas y mapa. Descartar la técnica si oculta objetos visibles o cuesta más de lo que ahorra. |
| 15 | R12 · Luz indirecta | Comparar el rebote actual con sondas precalculadas por zona y altura, interpoladas entre día, ocaso y noche. Limitar datos residentes, medir fugas de luz en pasajes y portales, exposición, reflejos y memoria. |
| 17 | G-D2 y G-D1 · Entorno y movimiento | Compartir reloj solar, viento, nubes, lluvia, niebla, humedad, luces y sonido según calle. Añadir tráfico, pasos peatonales y transporte con rutas y horarios contrastados. Probar simulación en Worker si bloquea la cámara. Verificar coherencia horaria y cruces. |
| 18 | R13 · Experimento ThreeRT | Solo con una referencia WebGL2 estable. Comparar en el mismo sector WebGPU, materiales TSL, agrupación automática, geometría virtual por grupos de triángulos y luz híbrida nativa. Documentar equipo, precarga, resolución y compatibilidad. Mantener el acceso web móvil. |

### Investigación y reproducción arquitectónica

En G-B2, R05 y R11, aplicar la [prioridad de las fotos del móvil y la doble búsqueda por negocio](REFERENCES.md) antes de modelar o actualizar fachadas e interiores.

Empezar con la ficha fotográfica sin esperar a las optimizaciones. Avanzar con las medidas contrastadas aunque falte LiDAR reciente. Si falta una medición de rendimiento, conservar la comparación visual y dejar abierta la evaluación técnica.

| Ref. | Tarea | Entrega y comprobación |
|---|---|---|
| 02 | G-B2 · Ficha fotográfica | Por bloque y cara, reunir fecha, procedencia, uso permitido, fotos frontal y oblicua, huella, alturas, huecos, balcones, portales y locales. Separar observado, inferido y pendiente. Contrastar silueta y accesos antes del detalle. Registrar cuántas caras pasan la comparación, además del total de edificios. |
| 03 | R02 · Alturas y materiales | Sobre las fichas, revisar fecha, coordenadas y cobertura de LiDAR, MDT y MDS con puntos conocidos. Contrastar altura de edificios y copas. Si fallan las muestras, conservar la incertidumbre. Extraer de ortofoto colores interiores de cubiertas sin sombras ni bordes y clasificar suelos sin datos. Verificar sobre parcelas conocidas y generalizar la rasante calzada, bordillo, acera y terreno respetando pasos a distinto nivel. |
| 04 | R03 · Edificio de referencia | Con 02 y las medidas fiables de 03, comparar generador y Blender en la misma esquina. Revisar desde tres cámaras y contra fotos. Elegir por fidelidad, facilidad de corregir, tamaño y coste frente a 01. Conservar módulos repetibles, materiales con relieve y detalle propio por cara. |
| 05 | R04 · Ventanas de vivienda | Extender la habitación con perspectiva a huecos documentados. Comprobar persianas, profundidad al caminar y luz estable por hueco en ambos sentidos del cambio de detalle. Ver [prueba de cristales](INTERIORES.md). |
| 06 | R05 · Local a pie de calle | A partir de 02, probar un escaparate con fondo, producto, expositores, rotulación y puerta a escala. Compartir perspectiva entre paños. Validar de frente, desde ambos lados y de noche. Puede avanzar independientemente de 05. |
| 07 | R06 · Control visual | Repetir 01 con 04–06. Comparar vistas cargadas y en movimiento, giro de 180°, ida y vuelta, parada de 30 s y cambio automático de perfil. Registrar saltos de nivel de detalle (LOD), luces, colisiones y tiempos. Revisar en Chrome y Safari. Conservar capturas, diferencias y recorrido de referencia. |
| 13 | G-B2 · Extensión por manzanas | Repetir 02–07 con presupuesto de 01. Reutilizar piezas solo si encajan con las fotos. Revisar patios, laterales, cubiertas, garajes, comercios y cierres. Publicar en el inventario local el estado por cara y sustituir provisionales al obtener evidencia. Puede comenzar tras 07 si se cumple el presupuesto. |
| 14 | R11 · Entrada continua preferente | Tras 06–07, probar una estancia bajo demanda y extender el acceso a todos los espacios reproducibles según el [alcance acordado](FACHADAS.md). Inventariar por estancia las referencias, las conexiones y los elementos genéricos provisionales. Sustituir solo estos últimos con las nuevas referencias y comprobar la coherencia desde fuera y desde dentro. Entrar, salir y volver a entrar por la misma puerta con tacto, teclado y mando. Comprobar el giro en el umbral y la vuelta sin cortes. Reservar la [transición breve](INTERIORES.md) para límites medidos de rendimiento. No condiciona la extensión de fachadas. |
| 16 | G-C2, G-C1 y G-C3 · Calle | Contrastar arbolado, alcorques y mobiliario con fotos, después vehículos y plazas, luego desgaste, manchas bajo salientes, pavimento, terrazas comerciales y obras. Verificar paso libre, escala, orientación y coste por categoría. |

### Hitos compartidos

| Hito | Qué se contrasta | Resultado esperado |
|---|---|---|
| Referencia de Delibes | R01 y ficha G-B2 | Vincular las fotos con las cámaras y horarios del recorrido. Registrar equipo, tiempos y mediciones pendientes. |
| Edificio piloto | R03–R06 y la versión medida del visor | Comparar una vivienda y un local de día, de noche y en movimiento. Si se pierde detalle o rendimiento, identificar la causa antes de replicar esa solución. Las fichas de otras promociones pueden continuar. |
| Ampliación por sectores | G-B2 con carga y visibilidad del visor | Comprobar bordes, continuidad, memoria y 30 FPS sostenidos durante 30 minutos en móvil físico. Repetir al incorporar sectores. |
| Acceso transitable | R11 y el recorrido R01 tras validar el piloto | Medir el cruce en ambos sentidos y comprobar el interior desde la calle. Probarlo sin esperar a terminar el barrio. La entrada no bloquea la extensión de fachadas. |

### Fuentes y control de cada entrega

- [Zaragoza](https://x.com/arafo93/status/2138670883946332417) inspira 02–03 y 08–17. [Dartmouth](https://github.com/fagellalex-glitch/build-your-campus-in-3d/tree/main/prompts) aporta el ciclo de fotos, modelo, pruebas de rendimiento, móvil y revisión independiente. El revisor reproduce las pruebas sin corregir en el mismo turno. Para turnos nocturnos autorizados, acotar tarea y dejar relevo. Antes de una entrega, revisar regresiones, licencias, comprobaciones y, si conviene, un vídeo del recorrido. Respetar la [coordinación local](COORDINATION.md).
- [TokyoRT](https://github.com/threert/TokyoRT) orienta 10–11 y 18. [The Great Library](https://github.com/threert/the-great-library) y la [prueba de Workers](https://x.com/ThreeRT3D/status/2138592162669642087) orientan 09–10 y 17. Las [reglas de agrupación de ThreeRT](https://github.com/meshy-dev/ThreeRT/blob/main/packages/three/src/batching/rules.ts) excluyen varios materiales personalizados. Las cifras de las demos externas no son objetivos de rendimiento del barrio.

## Historial del visor

P3-63 · Mandos integrados en local junto a teclado, ratón y gestos. Pendiente validar hardware físico.

P3-61 entregada en local · B2.1 inventario, B2.2 familias, B2.3 envolventes, B2.4 calles y colisiones, B2.5 carga por proximidad, B2.6 estados y baldosas, B2.7 contornos y filtros, B2.8 destinos y cruces, B2.9 verificación. Verificados Igualdad y Cerceda. Pendiente comprobar 30 FPS sostenidos en móvil físico. G-B2 conserva la revisión fotográfica por fachada.

P3-60 cerrada · Relieve de G-B1 ampliado al límite municipal completo, incluidas las áreas sin edificios. Los 65 sectores se han verificado con el atlas y se pueden consultar cotas en el visor.

P3-59 · Inspector de solo lectura en paseo y mapa, con referencia copiable y captura marcada en PC y móvil. Edición manual fuera del alcance actual.

G-B1 y P3-58 cerradas en el visor local. Comprobados el pasaje, Delibes, Imperio y el paseo del Esparragal con rasante local, además del zoom centrado y los controles solares. Pendiente móvil físico.

G-B1 · Usar el MDT05 local del atlas y la interpolación de Volta. Validar rasantes, cruces, fachadas y paso entre Delibes e Imperio Argentina.

P3-58 · Gestos de mapa y estudio solar en pantalla pequeña antes de integrar el MDT de G-B1.

P3-57 · Completada la [primera pasada fotográfica](CALLES.md) en José Escobar y Saliente, Imperio Argentina y Alto del Esparragal dentro del piloto. Quedan la extensión fuera del piloto y las zonas sin cobertura.

P3-56 cerrada. Publicado df7fe728 en [El Cañaveral](https://volta-canaveral.pages.dev/). HTTP 200 con contexto opaco y control Marcas. Pendiente validación en móvil físico.

P3-55 cerrada. Mantener la comprobación de suelo al cambiar el perfil y entrar al plano antes de trabajar en G-B1.

P3-54 cerrada. Pantalla de carga publicada en [El Cañaveral](https://volta-canaveral.pages.dev/) con b90ca066. Seis etapas reales desde la recepción hasta el primer fotograma, aviso a los 20 s sin avance y opción de reintentar.

P3-53 cerrada. Un push de 94eb0c04 a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026, HTTP 200 con iluminación por ventana y sin el patrón de cuadrícula anterior.

P3-52 cerrada. Mantener windows.test.js y control frontal y oblicuo de noche al ampliar G-B2. Revisión de seis vistas superada.

P3-51 cerrada. Corregida la emisión de ventanas en el piloto. En G-B2 etiquetar cada hueco residencial al modelarlo y revisar las terrazas de noche. Se mantiene G-B1 como siguiente prioridad propuesta.

P3-50 cerrada. Codex, develop, a3deb9a4 desde 5c99e3ff. Un push a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026 con HTTP 200, selector solar, destinos y norte geográfico.

P3-49 cerrada. Norte y reloj calibrados. En G-B1 validar desniveles y cotas de cubierta, después comprobar sombras en ventanas contra fotos fechadas, con hora y punto de toma conocidos.

P3-48 terminada el 31/12/2026. El programa gráfico A–D sigue en [ROADMAP](ROADMAP.md) y [TASKS](TASKS.md). Reloj solar de G-D2 adelantado. Quedan la meteorología y la iluminación local de las luminarias. Siguiente prioridad propuesta G-B1, depurar el terreno antes de afinar sombras de viviendas.

Conservar los destinos ligados a las aceras al cambiar el terreno. Incorporar en G-B2 referencias por fachada para sustituir acabados provisionales. Comprobar las sombras a igual cámara en ambos solsticios y validar en móvil real. En G-B3 añadir los obstáculos del horizonte ausentes del piloto.

G-A4 completada. A1–A4 verificadas en local. Las tareas G-B1 a G-D2 quedan pendientes en el [tablero](TASKS.md).

Para comparar una modificación, ejecutar node tools/canaveral/phase-a.mjs before sobre una compilación anterior y after sobre la siguiente. Cada ejecución sustituye cuatro capturas locales de la versión elegida en work/canaveral. Conservar las originales si se quiere mantener la comparación de esta fase. El visor phase-a.html usa encuadres coincidentes de Miguel Delibes, entrada, centro y salida del vial. Las fotos y las capturas quedan fuera de Pages.

Ultra utiliza los pases de luz y reflejos completos, Alto conserva acumulación temporal y oclusión, Medio usa suavizado espacial y Bajo renderiza directamente. Automático alterna los mismos perfiles. Para regenerar los materiales si cambia stone.js, ejecutar node tools/canaveral/bake-paving.mjs antes del build. Seis pares WebP de 1024 px en data/paving.json. El HTML local pasa de unos 5 a 11 MB. Verificar memoria en dispositivo real.

G-A3. Seis capas de stone.js preparadas con bake-paving.mjs y bake-entry.js en data/paving.json. Pasaje y avenida con mapas de normales, desgaste y rugosidad. Tres vistas Ultra correctas tras corregir GLSL.

G-A2. Finish, shade y gloss en optics.js, con normales y rugosidad de materiales locales. Tres vistas Chrome sin errores de compilación.

G-A1. Around y mapa de rebote con paso RES de town.js en daylight.js. Se aíslan cambios globales de shaders en stock-shaders.js y viewer.js. Build local y tres vistas de compare.mjs correctas.

## Programa gráfico local A–D

Complementa las fases generales. Ultra por defecto. Comparar cámaras idénticas en Miguel Delibes y el pasaje antes de optimizar. Medir en teléfono físico por separado. Las tareas B–D requieren un turno posterior.

- G-A1 · Luz indirecta, cielo y sombras. Adaptar town y around al piloto, comprobar luz rebotada y cobertura al andar.
- G-A2 · Oclusión y reflejos. Contactos, esquinas y reflejos de entorno en cristales y vehículos.
- G-A3 · Materiales procedurales. Juntas, relieve, asfalto, granito, hormigón, tierra, adoquín y variación de rugosidad.
- G-A4 · Acabado y estabilidad temporal. Exposición, contraste, brillo, atmósfera solar, acumulación estable, comparativas fijas y perfiles.
- G-B1 · Relieve transitable. Depurar MDT, adaptar pendientes, rampas, muros, rasantes, edificios y colisiones en Delibes e Imperio.
- G-B2 · Arquitectura fotográfica por bloque y cara. Inventario de materiales, huecos, miradores, lamas, terrazas, cubiertas, garajes y cierres con LOD y comparativa fotográfica por cara.
  Priorizar las fotos de cada edificio en todo el barrio. Registrar qué caras siguen sin datos y revisar los elementos genéricos provisionales al obtener referencias. Aplicar el [criterio de fidelidad](BUILDINGS.md).
- G-B3 · Horizonte de todo el barrio. Completar siluetas y suelo lejano sin cortes ni duplicados y validar desde los límites.
- G-C1 · Seis vehículos y aparcamiento. Electric, hatch, saloon, small, SUV y furgoneta con LOD, colores y plazas compatibles.
- G-C2 · Vegetación y mobiliario. Especies, estaciones, tutores, cipreses, setos, césped, papeleras, contenedores, bolardos, bicicletas y motos según referencias.
- G-C3 · Detalle urbano y desgaste. Arquetas, tapas, obras, ventilación, electricidad, parches, manchas, neumáticos e imperfecciones.
- G-D1 · Tráfico y peatones. Adaptar rutas, semáforos, pasos y prevención de colisiones a Madrid.
- G-D2 · Ciclo horario cubierto por P3-48. Pendientes luz local, nubes variables, niebla, lluvia y superficies mojadas.

P3-47. Primer bloque por caras comprobado en Chrome. Para extender la cobertura, separar las otras alas por bloque físico antes de modelar. Pendiente relieve transitable y rendimiento en móvil real.

P3-46 completada. Segundo extremo del bloque ajustado según la foto 019.


P3-45 completada. Testeros escalonados, terrazas de esquina y huecos del pasaje revisados desde ambos sentidos.


P3-44 terminada. Primera reconstrucción de los tres entornos. Quedan ajustes de rasante, retranqueos y materiales.

P3-43 completada. Galería de 35 fotos propias en MappeoBarrio. Pendiente aplicar las referencias al mapa cuando termine el envío.

[Proyecto](../../PROJECT.md) · [Tareas actuales](TASKS.md)


La interacción táctil es prioritaria por decisión del usuario. Toda mecánica nueva debe poder usarse sin teclado, en vertical y horizontal. Validar también en teléfono físico. P1-01 y P1-02 se adelantaron en el piloto.

## Secuencia de fase 0

Se adelantaron dos pruebas por petición del usuario. P2-03 aplica el flujo de Volta al barrio y EXP-01 incorpora exploración a pie desde Miguel Delibes 25. La exploración pasa a ser una mecánica central. En el piloto validar una puerta, un espacio ficticio, un descubrimiento y el regreso al exterior. En fase 3 identificar accesos elegidos para cada promoción. En fase 6 integrar carga por proximidad, interacción táctil y persistencia de hallazgos por identificador estable. Ampliar interiores solo tras medir el coste móvil.

1. Conservar el identificador de partida y definir el relevo. Comprobar lectura desde la segunda herramienta.
2. Revisar destino de Git, estrategia de rama y separación del despliegue. Antes de cambiar de rama tener en cuenta los documentos nuevos sin seguimiento. Evitar cualquier push o publicación heredada.
3. Verificar Node 22 compatible con el mínimo 22.12.0, npm, Python y navegador. Revisar dependencias geográficas listadas en [EXPAND.md](../EXPAND.md). Preparar entornos aislados y registrar versiones efectivas.
4. En una sesión de entorno autorizada, instalar dependencias reproducibles con npm ci y ejecutar npm run dev. Comprobar el juego original y las pruebas pertinentes de [CONTRIBUTING.md](../../CONTRIBUTING.md). No ejecutar scripts de publicación.
5. Registrar arranque, recorrido, memoria y bloqueo táctil. Seleccionar dispositivo y vistas de referencia. Cerrar la fase solo cuando se puedan repetir los resultados o queden explícitas las limitaciones aceptadas.

El primer hito integral llega al cerrar la fase 4. La expansión depende de demostrar fidelidad y rendimiento juntos.

### P3-11 · Delibes como referencia gráfica
Primero calidad en Ultra, después mediciones en móvil. Adaptar el pavimento de Volta y la luz urbana a la geometría local, revisar el bloque blanco y conservar los perfiles existentes.

Primera integración comprobada. Siguiente prioridad visual, zócalo y escaparates, interiores aparentes de shader.js y continuidad lateral. Pendiente comparar con Volta al mismo encuadre.

### P3-12 · Referencias de campo
Inventario GPS privado y correspondencia revisable con fachadas y calles. Revisar la geometría de bordillos disponible antes de ampliar el piloto.

P3-12 completada localmente. Tras recibir los originales contrastar en [referencias](REFERENCES.md) la primera manzana y registrar frente y confianza. Revisar la distribución de bancos y comparar paradas y vegetación con las fotos.

### Cola nocturna de Codex · 30 al 31 de diciembre

Turnos locales en esta conversación hasta las 07:00 de Madrid como máximo. Una mejora comprobable por turno. Reservar la siguiente tarea libre al empezar y registrar aquí el resultado después. No publicar. Si una tarea está bloqueada, documentarla y pasar a la siguiente viable.

1. P3-13 completada. Arbolado con grow.js, setos de hedge.js y luminarias modernas de Delibes. Chrome verificado.
2. P3-14 completada. Planta baja del bloque blanco, Casa Elías, acceso y toldos de terraza. Revisada a 5 y 55 m.
3. P3-15 completada. Miradores de ambos bloques con paralaje de habitación y reflejos locales. Portal sin cambios.
4. P3-16 completada. Ambos retornos, zócalo, seis ejes de mirador, terraza y pérgola de Redpiso revisados en Chrome.
5. P3-17 completada. Cinco escaparates, toldos, marcos y lamas en el 25. Entrada y regreso táctiles comprobados.
6. P3-18 completada. Alcorques, bolardos y papeleras. Cruce verificado con stick táctil en Chrome.
7. P3-19 completada. Marcas agrupadas con desgaste, juntas de bordillo y 49 cruces comprobados por muestreo.
8. P3-20 completada. Cielo visible, rebote difuso y contacto con el suelo mediante el mapa estático de alturas y huellas. Verificado el bloque blanco en Chrome.
9. P3-21 completada. Descarte de instancias fuera de cámara, pruebas de perfiles y esquina. [Resultados y límites](HANDOFF.md). Cola nocturna cerrada el 31 de diciembre de 2026.

## Contraste de fotografía georreferenciada

P3-22 completada. [Visor de barridos](REFERENCES.md) y primera corrección del bloque blanco desde cinco encuadres. Siguiente propuesta, contrastar el extremo de Casa Elías y el frente de Redpiso separando fechas de obra.

P3-23 completada en local. Revisados cuatro comercios, franja de terraza, pavimento, estacionamiento y desagües. Próximo tramo propuesto, esquina de Casa Elías tras verificar la solicitud lateral y transición hacia el cruce en el extremo de Seven.

P3-24 completada localmente. Giro y posición en mapa probados en Chrome emulado. Pendientes las barras dinámicas y zonas seguras en dispositivos físicos.

P3-25 completada en local. Lateral y jardín de Seven, ensanche y marcas de carril. Revisar el itinerario táctil del cruce y la continuidad de las zonas verdes. Casa Elías pendiente de solicitud lateral.

P3-26 completada en local. Itinerarios táctiles y mobiliario del cruce. REQ-20261231-001 cerrada por reutilización. Aplazar pasadas según el [registro de vistas](REFERENCES.md). Siguiente propuesta, revisar el frente de Nine Fitness con material existente.

P3-27 local. Nine Fitness y su acera. Durante la hora autorizada hasta las 11:15 de Madrid del 31/12/2026 continuar con la marquesina y estacionamiento, el pasaje y el frente de Galerna, según tiempo disponible. Sin publicaciones ni nuevas capturas externas.

P3-28 local. Parada y Galerna. P3-29 local en el flanco del gimnasio y el jardín. Sigue el pasaje y el siguiente bloque.

P3-30 local. Pasaje y bloque claro de José Escobar. Siguiente frente a franjas de la acera opuesta.

P3-31 local. Máxima a pie duplicada. Próximo tramo P3-32 en la acera opuesta.

P3-32 local. Inicio ante Ferrokey y mapa sincronizado. Sigue P3-33 en la acera opuesta.

P3-33 local. Dos bloques y paseo tras José Escobar. Siguen los volúmenes del siguiente tramo y sus cruces.

P3-34 local. Humildad. Siguen cruces y siguiente tramo del piloto.

P3-35 local. Cruces despejados. Siguiente frente entre u 293 y 353.

P3-36 local. Últimas huellas orientales del piloto. Volver a las referencias del extremo occidental.

P3-37 local. Extremo occidental. Revisar la esquina de la farmacia y Casa Elías.

P3-38 local. Bajos de ambas aceras y guía de la farmacia. Sigue la revisión del alzado blanco desde Ferrokey.

P3-39 local. Revisados el bloque blanco, el bloque oscuro y el cruce de la mediana. En otra sesión autorizada, revisar el fondo del pasaje entre ambos y validar rendimiento en móvil.

P3-41 local. [Atlas de 65 sectores](ATLAS.md) y comparación aérea 2023–2025. Siguiente propuesta de ampliación contigua hacia Igualdad. Pendientes las fachadas, el contraste de alturas y la integración del terreno.

P3-42. Concentrar las ampliaciones en los 23 sectores que intersectan el [núcleo urbano](ATLAS.md). Priorizar continuidad desde Delibes hacia Igualdad y después las calles interiores. Limitar los tramos periféricos al contexto necesario.


P3-44. Primera pasada en imperio.js, avenue.js, fronts.js y viewer.js. Seis vistas de Chrome revisadas. Atlas regenerado con atlas.py --reuse y capa fotos en atlas.html. Revisar recorte oeste y mobiliario antes de cerrar.

P3-47 en curso. Separar bloque y caras por evidencia, probar el vial y mejorar la escena local.

P3-47, hito 1. survey.json y striped-wing.js usan Front.at de Volta, sin selección de tipología. Primeras vistas de Chrome con node work/row346.cjs first. Sigue contraste con atlas y luz.

P3-47, hito 2. Atlas y tres comparativas locales con compare.mjs. Ajustados luz, cercado, coche y acceso. Contexto de MDT y Catastro separado de la zona transitable. Pendiente validación final.
