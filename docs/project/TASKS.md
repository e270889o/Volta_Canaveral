# Tablero compartido

[Protocolo](COORDINATION.md) · [Estado](STATUS.md) · [Relevo](HANDOFF.md)

Una sola tarea **En curso** en toda la carpeta. La columna de inicio se usa solo durante una reserva. Al cerrar, conservar el responsable y liberar la hora. Estados permitidos: Pendiente, En curso, Pausada, Bloqueada y Hecha.

| ID | Tarea | Estado | Responsable | Inicio ISO | Evidencia o condición de cierre |
| --- | --- | --- | --- | --- | --- |
| P0-01 | Registrar análisis y plan | Hecha | Codex | — | [Índice](../../PROJECT.md) y referencia completa en STATUS |
| P0-02 | Preparar coordinación local | Hecha | Codex | — | AGENTS.md, protocolo, tablero y relevo |
| P0-03 | Verificar lectura en OpenCode | Hecha | OpenCode | — | Resumen de solo lectura en [Relevo](HANDOFF.md) coincide con Git (rama `develop`, HEAD 5c99e3ff) y el relevo |
| P0-04 | Revisar aislamiento de Git y despliegue | Hecha | Codex | — | Confirmar destino, proteger referencia y preparar rama de desarrollo sin publicar |
| P0-05 | Preparar entorno local | Hecha | Codex | — | Registrar versiones y dependencias reproducibles en entorno aislado |
| P0-06 | Medir Volta original | Hecha | Codex | — | [Muestra exploratoria en escritorio y comprobación táctil](PERFORMANCE.md) |
| P0-08 | Resolver verificación en Windows | Hecha | Codex | — | [Arranque y compilación desde la raíz](ENVIRONMENT.md), smoke y touch verificados |
| P0-09 | Configurar búsqueda web | Pendiente | — | — | Proveedor con clave (Tavily recomendada) o Claude Agent conectado. Diagnóstico y procedimiento confirmado en [Relevo](HANDOFF.md) |
| P0-07 | Fijar equipo y zona piloto | Pendiente | — | — | [Recorte candidato](PILOT.md) preparado. Falta elegir dispositivo |
| P1-01 | Controles táctiles del piloto | Hecha | Codex | — | Dos sticks y botones verificados en Chrome táctil emulado |
| P1-02 | Prioridad táctil y reanudación | Hecha | Codex | — | Inicio y reanudación comprobados en Chrome táctil emulado |
| PUB-01 | Publicar piloto en Cloudflare Pages | Hecha | Codex | — | Pages verificado sin sesión |
| P3-01 | Fachadas y comercios del piloto | Hecha | Codex | — | Recorrido táctil en Chrome emulado |
| P2-01 | Primer recorte geográfico de El Cañaveral | Hecha | Codex | — | [Piloto 01](PILOT.md) verificado en Chrome |
| P2-02 | Inicio en Avenida Miguel Delibes 25 | Hecha | Codex | — | Localizar el portal y marcar el inicio |
| P2-03 | Generar datos de Volta para El Cañaveral | Hecha | Codex | — | Cuatro celdas, map-check y cells-check superados |
| EXP-01 | Paseo, puerta e interior ficticio con secreto | Hecha | Codex | — | Verificar entrada, hallazgo y salida |
| P3-02 | Frente continuo frente al 25 | Hecha | Codex | — | Prototipo visual comprobado en Chrome |
| P3-03 | Contrastar fachada del bloque 3 y comercios del 25 | Hecha | Codex | — | Nueve fotos y revisión en Chrome |
| P3-04 | Contrastar comercios y mejorar fachada de Delibes | Hecha | Codex | — | Casa Elías en dos vistas de Chrome táctil emulado |
| P3-05 | Revisar laterales, cubierta y terrazas del 25 | Pausada | Codex | — | Cuatro vistas emuladas. Falta prueba en móvil físico |
| P3-06 | Mediana y gimnasio | Hecha | Codex | — | Serie 3 y revisión en Chrome emulado |
| P3-07 | Cruces de Delibes | Hecha | Codex | — | Dos vistas y ciclo simulado verificados |
| P3-08 | Esquina de Redpiso | Hecha | Codex | — | Altura corregida y tres vistas verticales |
| P3-09 | Luz, pavimentos y revisión de fachadas | Hecha | Codex | — | Inspección EXIF, Chrome y 86 pruebas |
| P3-10 | LOD y perfiles | Hecha | Codex | — | Cinco opciones y prueba de adaptación |
| N-00 | Preparar investigación nocturna | Hecha | Codex | — | [Turno y control](../research/TURNO.md) |
| N-01 | Investigar Delibes y comparar Volta | Pausada | nocturno | — | Pausada al cerrar la jornada: subagente `nocturno` interrumpido sin recuperación (la sesión no acepta interrupción), 0 de 22 fichas y sin informe. Reanudar desde [TURNO](../research/TURNO.md) |
| P3-11 | Integrar materiales y luz de Volta | Hecha | Codex | — | Pavimento y alturas locales. [Relevo](HANDOFF.md) |
| P3-12 | Referencias GPS y revisión del viario | Hecha | Codex | — | [Importación](REFERENCES.md), bordillos, rebajes y bancos verificados en local |
| P3-13 | Arbolado y alumbrado | Hecha | Codex | — | Árboles y setos de Volta, dos niveles y farolas |
| P3-14 | Planta baja del bloque blanco | Hecha | Codex | — | Comparación a 5 y 55 m en Chrome |
| P3-15 | Profundidad en miradores | Hecha | Codex | — | Comparación frontal y oblicua, portal sin cambios |
| P3-16 | Redpiso y cubierta | Hecha | Codex | — | Comparación de cinco vistas en Chrome |
| P3-17 | Ferrokey y locales del 25 | Hecha | Codex | — | Comparación de cuatro vistas en Chrome y acceso táctil |
| P3-18 | Detalles de acera | Hecha | Codex | — | Comparativas, paso y colisión en Chrome táctil |
| P3-19 | Calzadas y bordillos | Hecha | Codex | — | 49 cruces, comparativas y control táctil |
| P3-20 | Iluminación indirecta y contacto | Hecha | Codex | — | Cinco vistas de Chrome, blancos y acceso táctil |
| P3-21 | Revisión móvil y LOD | Hecha | Codex | — | Siete pares idénticos en RGB, métricas y límites en HANDOFF |
| P3-22 | MappeoBarrio y validación de Delibes | Hecha | Codex | — | Inventario privado, cinco encuadres y prueba de colisión |
| P3-23 | Delibes y presupuesto de Pages | Hecha | Codex | — | Cuatro comercios, acera, aparcamiento y terraza. Solicitud lateral pendiente |
| P3-24 | Giro móvil y mapas | Hecha | Codex | — | Cuatro tamaños táctiles y reanudación a 7 m |
| P3-25 | Esquina de Seven y mapa | Hecha | Codex | — | Fachada lateral, jardín, marcas y ensanche comprobados en Chrome |
| P3-26 | Cruce y registro de vistas | Hecha | Codex | — | Dos itinerarios, mobiliario y semáforos verificados. Vistas aplazadas en REFERENCES |
| P3-27 | Nine Fitness y acera | Hecha | Codex | — | Siete vistas y comprobación táctil de paso y colisiones |
| P3-28 | Parada y frente de Galerna | Hecha | Codex | — | Seis vistas, paso y mapa |
| P3-29 | Lateral del gimnasio y jardín | Hecha | Codex | — | Paseo y colisión verificados |
| P3-30 | Pasaje y siguiente bloque de Delibes | Hecha | Codex | — | Seis vistas y tres pruebas táctiles |
| P3-31 | Duplicar velocidad máxima a pie | Hecha | Codex | — | 7 m/s, stick y colisión verificados |
| P3-32 | Inicio ante Ferrokey | Hecha | Codex | — | Giro, mapa y salida del archivo comprobados |
| P3-33 | Bloques tras José Escobar y paseo | Hecha | Codex | — | Seis vistas, mapa y cuatro recorridos táctiles |
| P3-34 | Volúmenes y paseo tras el segundo cruce | Hecha | Codex | — | Seis vistas, mapa y cuatro recorridos táctiles |
| P3-35 | Cruces y continuidad de Delibes | Hecha | Codex | — | Seis vistas y cinco recorridos de 27 m |
| P3-36 | Dos parcelas y pasos del tramo oriental | Hecha | Codex | — | Seis vistas, cinco recorridos y vuelta al inicio |
| P3-37 | Extremo occidental y señalización peatonal | Hecha | Codex | — | Seis vistas y tres pruebas táctiles |
| P3-38 | Farmacia y Casa Elías | Hecha | Codex | — | Seis vistas y giro |
| P3-39 | Alzados frente a Ferrokey | Hecha | Codex | — | Seis vistas y tres recorridos de 22 m |
| P3-40 | Verificación final y relevo de Delibes | Hecha | Codex | — | Chrome, diez comparativas locales y 86 pruebas correctas |
| P3-41 | Cartografía de todo El Cañaveral | Hecha | Codex | — | Atlas local, 65 sectores, siete capas SIG y verificación en Chrome |
| P3-42 | Delimitar núcleo urbano | Hecha | Codex | — | 23 sectores, dos escalas y verificación en Chrome |
| P3-43 | Catalogar 35 fotos propias en MappeoBarrio | Hecha | Codex | — | 35 fotos y referencia verificadas en MappeoBarrio |
| P3-44 | Aplicar 35 fotos al mapa | Hecha | Codex | — | Pasaje, esquina, obra y atlas. Chrome y 86 pruebas |
| P3-45 | Corregir bloque escalonado del pasaje | Hecha | Codex | — | Bloque escalonado, cinco vistas, 86 pruebas |
| P3-46 | Esquina de Imperio Argentina según foto 019 | Hecha | Codex | — | Terrazas, cubierta y garaje. Chrome y 86 pruebas |
| P3-47 | Arquitectura fotográfica del vial, atlas y escena | Hecha | Codex | — | Tres vistas, atlas, horizonte y 86 pruebas |
| G-A1 | Luz indirecta, cielo y sombras | Hecha | Codex | — | Adaptar town y around al piloto, comprobar luz rebotada y cobertura al andar |
| G-A2 | Oclusión y reflejos | Hecha | Codex | — | Contactos, esquinas y reflejos de entorno en cristales y vehículos |
| G-A3 | Materiales procedurales | Hecha | Codex | — | Juntas, relieve, asfalto, granito, hormigón, tierra, adoquín y variación de rugosidad |
| G-A4 | Acabado y estabilidad temporal | Hecha | Codex | — | Finish, tres vistas con foto, cuatro pares en phase-a.html, cinco perfiles y 86 pruebas |
| G-B1 | Relieve transitable | Hecha | Codex | — | [MDT05](ATLAS.md), cuatro itinerarios, rampas, muros, cubiertas y colisiones en Chrome |
| G-B2 | Arquitectura fotográfica por bloque y cara | Pendiente | — | — | Inventario de materiales, huecos, miradores, lamas, terrazas, cubiertas, garajes y cierres con LOD y comparativa fotográfica por cara |
| G-B3 | Horizonte de todo el barrio | Pendiente | — | — | Completar siluetas y suelo lejano sin cortes ni duplicados y validar desde los límites |
| G-C1 | Seis vehículos y aparcamiento | Pendiente | — | — | Electric, hatch, saloon, small, SUV y furgoneta con LOD, colores y plazas compatibles |
| G-C2 | Vegetación y mobiliario | Pendiente | — | — | Especies, estaciones, tutores, cipreses, setos, césped, papeleras, contenedores, bolardos, bicicletas y motos según referencias |
| G-C3 | Detalle urbano y desgaste | Pendiente | — | — | Arquetas, tapas, obras, ventilación, electricidad, parches, manchas, neumáticos e imperfecciones |
| G-D1 | Tráfico y peatones | Pendiente | — | — | Adaptar rutas, semáforos, pasos y prevención de colisiones a Madrid |
| G-D2 | Ciclo horario y meteorología | Pendiente | — | — | Reloj realizado en P3-48. Pendientes luz local, nubes variables, niebla, lluvia y superficies mojadas |
| P3-48 | Sol, fecha, mapa y teletransporte | Hecha | Codex | — | Solsticios y horario de Madrid verificados, 17 destinos, mapa 3D y plano en Chrome |
| P3-49 | Calibrar norte y sol | Hecha | Codex | — | PROJ, PyEphem, 35 040 instantes y Chrome |
| P3-50 | Publicar visor en GitHub | Hecha | Codex | — | a3deb9a4 en develop y Pages verificada |
| P3-51 | Luces de ventanas | Hecha | Codex | — | Comparación nocturna Ferrokey y Nine Fitness en Chrome |
| P3-52 | Prevención de luces incorrectas y commit | Hecha | Codex | — | 94eb0c04, 6 vistas y 92 pruebas |
| P3-53 | Publicar luces corregidas | Hecha | Codex | — | 94eb0c04 en GitHub y Pages |
| P3-54 | Pantalla de carga móvil | Hecha | Codex | — | b90ca066 en Pages, recuperación verificada |
| P3-55 | Revisar suelo y perfiles | Hecha | Codex | — | Mapa y paseo en cinco perfiles con y sin HDR |
| P3-56 | Publicar suelo corregido | Hecha | Codex | — | df7fe728 en GitHub y Pages |
| P3-57 | Revisar capturas y comenzar calles transversales | Hecha | Codex | — | [Tres frentes y tres destinos locales](CALLES.md) |
| P3-58 | Gestos del mapa, contraste y panel solar móvil | Hecha | Codex | — | [Cinco tamaños táctiles y zoom centrado](HANDOFF.md). Pendiente Safari físico |
| P3-59 | Inspector de objetos para PC y táctil | Hecha | Codex | — | Copia y PNG en Chrome, pendiente móvil físico |
| P3-60 | Relieve de todo el barrio municipal | Hecha | Codex | — | [MDT05 del IGN](ATLAS.md), 65 sectores, consulta de cotas en Chrome de escritorio y táctil |

| P3-61 | Barrio completo, fachadas procedurales, estados y navegación | Hecha | Codex | — | B2.1–B2.9 en local, 1 326 bloques, 313 cruces, 1 275 baldosas, Chrome y 86 + 11 pruebas. Pendiente móvil físico |
| P3-62 | Commit de todos los cambios y publicación en Pages de El Cañaveral | Hecha | Codex | — | Lote completo validado con 86 + 11 pruebas y compilación local. Comprobar la publicación tras el push |

Para tareas nuevas usa el siguiente número libre de la fase. Una petición de solo lectura no altera el tablero.
