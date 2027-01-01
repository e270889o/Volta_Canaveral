# Plan de desarrollo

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

Las fases ordenan dependencias. Los criterios sirven para decidir si ampliar el alcance. Las cifras de [rendimiento](PERFORMANCE.md) se revisarán con evidencia.

| Fase | Entregable y trabajo | Criterio para avanzar |
| --- | --- | --- |
| 0 · Preparación | Documentar referencia, coordinar asistentes, revisar Git y despliegue, preparar herramientas, arrancar Volta y registrar costes | Relevo comprobado, referencia recuperable, desarrollo independiente y medición reproducible |
| 1 · Móvil mínimo | Entrada ligera, escena pequeña, cámara, joystick, movimiento a pie, celdas, resolución dinámica y métricas | Control táctil y 30 FPS sostenidos sin cierres en un teléfono identificado |
| 2 · Geografía | Seleccionar recorte de 512 × 512 m, integrar Catastro, OSM, relieve, aceras, volúmenes y excepciones | Coordenadas contrastadas, calles continuas y zona básica recorrible y regenerable |
| 3 · Arquitectura | Inventario autorizado, componentes por material y fachada documentada, promociones, terrazas, portales, garajes, cierres y referencias singulares | Comparativas guardadas y reconocimiento de cruces y promociones sin mapa |
| 4 · Optimización | Ajustar ventana, niveles de detalle, shaders, texturas, oclusión, precarga y liberación | Recorrido de 30 minutos estable en móvil y sin pérdida de identidad visual |
| 5 · Expansión | Añadir sectores, avenidas, rotondas, parques, arbolado, obras y parcelas | Cada sector supera controles de bordes, parecido y rendimiento |
| 6 · Sandbox | Movimiento completo, conducción, entrada y salida, tráfico, peatones, interacción, guardado, mapa, horario y actividad propia | Recorrido jugable a pie y en vehículo con progreso recuperable |
| 7 · Producto | Evaluar interiores, personalización, economía y multijugador. Estudiar web instalable, Android e infraestructura propia | Alcance elegido, licencias revisadas, pruebas de dispositivos y publicación autorizada por separado |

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
