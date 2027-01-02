# Delibes a pie de calle · Qué podemos aprender de Noosa

## P3-88 · Primer tramo integrado en local

- **A** · NA6 agrupa instancias de fachada en celdas de 8 m. El grupo conserva el volumen completo de cada pieza, también si sobresale. Las sombras incluyen los objetos fuera de cámara.
- **B** · NB5 reconstruye los huecos sobre Ferrokey y Loterías. La integración prolonga el vidrio por las cuatro columnas de terrazas empotradas y los vuelos de esquina. NB2 ha empezado por la luz, el expositor y el frente de la ferretería.
- **Coordinación** · N02 incorpora el descarte de calle tras paredes opacas y corrige la perspectiva de los 14 locales, además de medir la integración en el Android. [Mediciones](MEDICION.md) y [recorrido](PILOT.md).

Seguir con el coste de arranque, la sombra opcional y la sustitución del inventario de referencia en cuanto haya fotos útiles. Validar con material propio cada frente antes de pasar a Delibes 46.

[Plan y prioridades](ROADMAP.md) · [Tablero](TASKS.md) · [Pruebas del visor](MEDICION.md) · [Referencias del barrio](REFERENCES.md)

La decisión de P3-87 es invertir primero en lo que se ve al caminar, mirar de lado y entrar. El tramo piloto de unos 150 m reúne una fachada soleada, un pasaje en sombra, cristales, interior, comercios contiguos, vegetación y tráfico. El criterio de parecido es la fotografía del lugar. De Noosa nos interesa la calidad de la imagen en movimiento y cómo distribuye su coste.

## Qué sabemos y qué queda por demostrar

La línea A examinó la [publicación de Scott Tonges](https://x.com/tongesy/status/2139239407450566804), [Noosa Heads](https://noosa.tongesy.com/), Hastings Street y el Bar Capri. Los enlaces a módulos corresponden a la versión 83 que consultó A. Pueden caducar al renovar la demo. Las cantidades siguientes son observaciones de aquella sesión, dependientes de versión y perfil. Las propuestas para Delibes se validan por separado. [Créditos observados](https://noosa.tongesy.com/v/83-4dfd5a8/licences.txt). Mantener implementación propia y referencias privadas fuera de la compilación.

| Prueba de A | Noosa | El Cañaveral Ultra | Lectura |
|---|---|---|---|
| AYN Thor, Adreno 740, Android 13, Chrome 159, dos paseos diurnos de 12 s | 32,8 y 32,9 FPS a 894 × 504 | 58 y 59 FPS a 1 918 × 1 079 | Presentación en pantalla, escenas distintas. En el pasaje y Casa Elías se midieron 48,4 y 49,4 FPS en nuestro visor |
| Misma consola, noche | 29,4 FPS, mínimo interno 596 × 336 | 65–66 FPS a 1 918 × 1 079 | El trabajo por píxel cambia. La relación de píxeles internos alcanza 4,6 de día y 10,4 en el mínimo nocturno |
| Preparación inicial en la consola | 15,2 s | 6,1 s | Medir de nuevo con la misma red, caché y definición de control |
| Chrome automatizado en Radeon 8060S, ventana 1 280 × 720 | 77–83 MB y 110–112 s hasta ofrecer el paseo. Interna 666 × 374 | 11,34 MB y 5,2 s hasta el mapa, interna 1 280 × 720 | Hitos distintos. Descartar la comparación de FPS por la espera anómala de GPU de Noosa. Los avisos del navegador tampoco acreditan presentaciones |

En la consola, A observó tres cascadas, reconstrucción temporal, resolución variable y texturas principales de 512 px en Noosa. Los reflejos planos, el entorno dinámico de vehículos y la iluminación global completa estaban desactivados. Esto sitúa las siluetas, la sombra cercana, el relieve y la densidad de objetos por delante de los reflejos caros en móvil. El resultado máximo de escritorio y el del teléfono requieren presupuestos distintos.

## A · Tecnología y rendimiento

### NA1 · Sol y contacto

- El [visor actual](../../tools/canaveral/daylight.js) mantiene un mapa en caché de 260 m durante el paseo. En Ultra, 4 096 muestras equivalen a unos 6,35 cm por texel antes del filtrado. En el [renderizador estudiado](https://noosa.tongesy.com/v/83-4dfd5a8/js/render.js), A identificó coberturas de 36, 160 y 860 m. La primera a 2 048 da 1,76 cm por texel. La densidad teórica no mide por sí sola el resultado.
- Comparar una zona cercana estabilizada y la cobertura actual. Comprobar bordes, sesgo, sombras de emisores fuera de cámara, parpadeos al caminar, hojas, cornisas, pasos de rueda y contacto con el suelo. Medir por separado la actualización y la reutilización. Invalidar al cambiar el sol, el sector o la calidad. Probar más cascadas solo si mejoran el conjunto.
- Separar estáticos y móviles. Reservar la frecuencia alta para lo cercano, escalonar lo lejano y evitar que coincidan todas las actualizaciones. [Planificación de pases](https://noosa.tongesy.com/v/83-4dfd5a8/js/turns.js).

### NA2 · Más detalle por milisegundo

1. Perfilar arranque, primer giro y traslados antes de introducir pases. Preparar programas críticos, diferir alta resolución y amortizar subidas de textura y geometría. Comparar un pase diferido o híbrido en un sector con el [acabado existente](GRAFICOS.md), manteniendo transparentes aparte. Medir ancho de banda y memoria de las superficies intermedias en móvil.
2. Separar tamaño de salida de resolución interna. La [referencia](https://noosa.tongesy.com/v/83-4dfd5a8/js/level.js) usa presupuestos de hasta 2,4, 1,3 y 0,45 millones de píxeles según perfil. En el ejemplo de 4K del autor se reconstruyen unos 8,3 millones desde 2,4. Experimentar con [ajustes graduales](https://noosa.tongesy.com/v/83-4dfd5a8/js/pace.js) alrededor del objetivo del dispositivo. Acotar escala y esperar estabilidad antes de recuperarla. Mantener el HUD a resolución de salida.
3. Partir de la acumulación temporal existente. Ensayar muestreo desplazado, reproyección con profundidad y movimiento, rechazo del historial en desoclusiones y cambios de cámara, y [selección de detalle de textura](https://noosa.tongesy.com/v/83-4dfd5a8/js/keen.js) según salida. Comprobar estelas en peatones, cristales, letras, persianas, lluvia y ruedas. Evitar duplicar tratamiento de color, brillo, oclusión o suavizado. Reservar alternativa espacial para perfiles bajos.

### NA3 · Geometría y residencia

- Sobre R07, R09 y G-B3, preparar grupos de geometría con [meshoptimizer](https://github.com/zeux/meshoptimizer), errores por nivel y límites espaciales. La [referencia de carga](https://noosa.tongesy.com/v/83-4dfd5a8/js/stream.js) usa grupos de hasta 128 triángulos, error próximo a un píxel y anticipación del orden de un segundo. Comparar esos parámetros con los lotes actuales, incluyendo CPU, índices y sobrecoste de gestión. A observó hasta 20 millones de vértices y 65 millones de índices citados en la referencia. Evitar convertirlos en objetivo de memoria.
- Escoger por error proyectado, conservar el padre mientras llega el hijo, cancelar pedidos obsoletos y liberar por presupuesto. Validar en un giro de 180°, viajes rápidos y cambios de perfil sin grietas ni perder la selección de parcela.
- Comparar [oclusión por profundidad anterior](https://noosa.tongesy.com/v/83-4dfd5a8/js/occlude.js) con el descarte de sectores actual. Ser conservador con puertas, hojas, cristales, coches, bordes y movimientos rápidos. Invalidar al saltar de cámara y mantener listas independientes de sombras y reflejos. Aceptar solo con ahorro neto y sin objetos ausentes.
- Compartir atlas y niveles de textura. Evaluar [compresión en GPU](https://noosa.tongesy.com/v/83-4dfd5a8/js/squeeze.js), BC7 o ASTC según soporte, frente a WebP, BC1 y KTX2 del piloto. Registrar bytes en red y residentes, tiempo de conversión y alternativa compatible.

### NA4 · Iluminación y reflejos

- [La iluminación estudiada](https://noosa.tongesy.com/v/83-4dfd5a8/js/lighting.js) combina vóxeles de 1 m, sondas cada 2 m en siete alturas y luz indirecta en pantalla. El volumen observado de 376 × 192 × 7 suma 505 344 posiciones. Alterna actualizaciones de 36 288 próximas y 31 584 del resto, aproximadamente un 6–7 % por turno. La pasada indirecta cercana a media resolución por eje usa una cuarta parte de los píxeles.
- Probar una celda antes de ampliar. Comparar con el rebote de fachadas y las sondas de cuatro alturas de R12, que oscurecieron el portal. Revisar luz bajo balcones, fugas en paredes finas, cambios de hora y contacto entre estantes. Priorizar luces visibles por zona y alcance. [Lámparas de la referencia](https://noosa.tongesy.com/v/83-4dfd5a8/js/lamps.js).
- Mantener la perspectiva compartida del interior actual. Añadir, por separado, [reflejos planos](https://noosa.tongesy.com/v/83-4dfd5a8/js/mirror.js) para uno o dos escaparates prioritarios por turnos. Comparar entorno por caras en vehículos, reflejo aproximado y suelo mojado. Recortar por visibilidad y coste. Vigilar inversiones y reflejos obsoletos al cruzar el cristal.

### NA5 · Web y nativo

Mantener WebGL2 operativo. Aislar materiales que dependen de GLSL y onBeforeCompile. Portar un subconjunto a TSL y medir en WebGPURenderer antes de plantear migración. Usar [integración de ThreeRT](https://threert.dev/docs/integrate/), [TokyoRT](https://github.com/threert/TokyoRT) y [The Great Library](https://github.com/threert/the-great-library) como referencias de R13. Comparar sombras, reflejos y luz indirecta híbrida en PC en el mismo recorrido y a igual resolución. Verificar soporte y coste físico en Android por separado. La adopción depende de resultados, acceso web y mantenimiento.

## B · Arquitectura y fotografía

### NB1 y NB2 · El escaparate y la tienda forman una sola escena

A comparó el [Bar Capri real](https://www.cibarianoosa.au/bar-capri) con su recreación. Observó lámparas, alicatado, barra, cartas, botellas y taburetes. Contó 314 instancias clasificadas como interiores a 6 m, entre ellas 60 botellas de licor, 29 de vino, 27 de cerveza, 23 de agua, 26 vasos, 29 platos, 17 cartas, 17 velas y 7 taburetes. En la escena cargada identificó 4 129 tipos y 63 598 instancias de interior. Son indicios de reutilización y densidad. No prueban reconstrucción fotogramétrica automática, medidas exactas ni un inventario real.

1. Conservar [ficha de fuentes](REFERENCES.md), vistas del teléfono, búsqueda en Google y Google Maps por local, fecha, lado visible y medida disponible. Las panorámicas propias a unos 50 m son contexto cuando existan. Las fotos antiguas de Ferrokey no permiten invadir Loterías. Marcar observado, inferido y provisional en cada familia. No usar ninguna foto privada en la web.
2. Reconstruir primero paso, plano, techo, perfiles, mostrador, luminarias y líneas de visión. En la zona identificada como herramientas, una familia reconocible, con variantes de carcasa y envase. Revisar cerca, fuera y detrás del cristal. Mantener libre el recorrido de compra.
3. Extender a estantes, taladros, martillos, blísteres, expositores, cajas y terminales según evidencia. [Productos de referencia](https://noosa.tongesy.com/v/83-4dfd5a8/js/goods.js). Compartir mallas, colores, atlas y simplificación por categoría. Medir grupos, triángulos, carga de la estancia y liberación al alejarse. Preparar oclusión local sin fijar una sombra solar.
4. Ajustar materiales físicamente plausibles por escala. Metal, pintura, fibras, madera, grosor del vidrio y terrazo necesitan respuestas distintas. Añadir variación donde se vea, desde el relieve de una junta hasta las marcas de uso. Revisar [materiales](https://noosa.tongesy.com/v/83-4dfd5a8/js/shaders.js) y [microdetalle](https://noosa.tongesy.com/v/83-4dfd5a8/js/grain.js). Aplicar a Loterías, Casa Elías y después farmacia, gimnasio, inmobiliaria y hostelería con familias propias.

### NB3 y NB4 · La calle

- Individualizar árboles por ubicación, especie, ramas, silueta y densidad. Calibrar luz transmitida por hojas, interior de copa, viento y corteza a contraluz. Comparar vistas lejanas simplificadas con la [vegetación estudiada](https://noosa.tongesy.com/v/83-4dfd5a8/js/foliage.js). Las cifras de árboles de otra ciudad no definen el inventario del barrio.
- Romper repeticiones en asfalto y baldosas con mezcla de muestras giradas, áridos, juntas a escala, rugosidad, manchas y reparaciones por foto. Contrastar el precálculo actual con síntesis al cargar. Comprobar escala de los relieves, bordillos y alcorques sin alterar la rasante.
- Revisar la primera vista en vertical y horizontal. Presentar la avenida y su actividad desde una acera segura, conservando el destino directo a Ferrokey, hora, clima y vuelta al mapa. Usar el cruce para verificar peatones, ropa, contacto de pies y ruedas, materiales de coches y reflejos al moverse.
- Mantener [viajes y aforos](MOVILIDAD.md) en las pruebas. Además de la hora controlada, probar la punta histórica de 1 402 veh/h. Distinguir intensidad municipal, reparto estimado y destinos simulados. Al ampliar, validar sentidos y prioridades, garajes, estancias, agendas, aparcamiento y transbordos antes de aumentar población.

## Criterio común de decisión

- Coordinación compara base, A, B y conjunto con las mismas cámaras. Cada línea deja cambios mínimos verificables, evidencia, costes y límites en su copia. Se contrasta el resultado desde la otra copia, conservando los trabajos previos. No incorporar un árbol antiguo completo.
- Fotografías de frente y oblicuas junto a imágenes del visor de día, ocaso, noche y lluvia. Marcar por separado silueta y escala, materiales, sombras, legibilidad de producto, transparencia y continuidad en movimiento. Evitar usar diferencia de píxeles como medida de realismo.
- En la [serie técnica](MEDICION.md), separar capturas de tiempos. Tres repeticiones frías y calientes, mismas opciones y equipo, registro de navegador, resolución interna y de salida, conexión, temperatura, bytes, preparación de shaders, llamadas, triángulos, memoria, p95, p99, peor pausa y presentación física cuando esté disponible. Contrastar primero a igual resolución y luego a igual presupuesto. Ensayar 30 minutos y revisar ventanas de 5 s. Probar Chrome, Safari, mando y tacto por separado.
- Las pruebas cortas habilitan revisión local. Para extender, repetir R01/R06, visita de los 14 locales, móvil físico y tramo largo. Mantener el camino anterior cuando se pierda fluidez, identidad o compatibilidad. Separar la decisión de publicación.
