# Tablero compartido

[Protocolo](COORDINATION.md) · [Estado](STATUS.md) · [Relevo](HANDOFF.md)

Una sola tarea **En curso** en toda la carpeta. La columna de inicio se usa solo durante una reserva. Al cerrar, conservar el responsable y liberar la hora. Estados permitidos: Pendiente, En curso, Pausada, Bloqueada y Hecha.

Las [dos líneas del plan](ROADMAP.md) trabajan en copias distintas. Esta tabla controla la copia de coordinación. Las entregas NA6 y NB5 se integraron desde sus respectivas copias.

- Tecnología · R01/R08 en cada cambio → NA2 (arranque) → NA1b → NA2 (resolución y reconstrucción) → NA3 → NA4 → completar M01–M05 → NA5/R13.
- Arquitectura · G-B2 y R06 en cada cambio → NB2 → NB3 → NB4 → extensión por manzanas.
- Coordinación · N00, N01 y N02 realizados. Repetir con NA1b y NB2. [Criterios y dependencias](NOOSA.md).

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
| PUB-02 | Publicar integración P3-73 | Hecha | Codex | — | Pages verificado en 91f8724b |
| P3-75 | Activar simulación, interiores y publicar | Hecha | Codex | — | [Pruebas de simulación y accesos](MEDICION.md) · ver publicación en el relevo |
| P3-87 | Noosa · prioridades generales y arranque coordinado A/B | Hecha | Codex coordinación | — | [Plan y primeras entregas A/B](ROADMAP.md) integradas y verificadas en local |
| N00 | Cámaras comunes y medición de referencia | Hecha | Coordinación | — | [12 vistas de Delibes sobre 57a1c827](MEDICION.md) |
| NA1 | Sombras cercanas de mayor densidad | Hecha | Codex A | — | [Prototipo opcional en Ultra](MEDICION.md) |
| NA1b | Limitar objetos que proyectan en el mapa cercano | Pendiente | — | — | Conservar detalle e igualar coste de referencia en GPU y Thor antes de activar |
| NB1 | Expositor y productos de ferretería | Hecha | Codex B | — | [Expositor derecho](REFERENCES.md) con dos niveles de detalle y colisión verificada |
| N01 | Revisar ambos prototipos en conjunto | Hecha | Coordinación | — | [96 pares y coste del piloto en escritorio](MEDICION.md) · falta validación larga en NA1b y R01 |
| NA2 | Arranque, reconstrucción temporal y resolución dinámica | Pendiente | — | — | Presupuesto fijo, sin estelas ni caída de nitidez |
| NB2 | Materiales y biblioteca de interiores | Pendiente | — | — | Primer pase de luz y surtido de Ferrokey en N02. Contrastar con fotos y continuar por estancia |
| NA3 | Geometría progresiva, oclusión, compresión y precarga | Pendiente | — | — | Medir memoria, descargas y transiciones |
| NB3 | Vegetación individual, relieve de calle y encuadre inicial | Pendiente | — | — | Siluetas, escala, acabado y sombras por foto |
| NA4 | Sondas, luces cercanas y reflejos por turnos | Pendiente | — | — | Día, noche, lluvia y pasaje sin fugas |
| NB4 | Extender a los demás locales, vehículos y personas | Pendiente | — | — | Accesos, detalle por distancia y coste |
| NA5 | Comparativa de renderizado para R13 | Pendiente | — | — | Misma escena en web y nativo, paridad de contenido |
| NA6 | Descarte de fachada por grupos y conservación de sombras | Hecha | Codex A | — | [Serie de visibilidad y prueba de giro](MEDICION.md) |
| NB5 | Reconstrucción del alzado sobre Ferrokey y Loterías | Hecha | Codex B y coordinación | — | [Aparejo, terrazas, carpinterías y extensión a las esquinas](BUILDINGS.md) |
| N02 | Validación integrada y perspectiva desde las tiendas | Hecha | Coordinación | — | [112 pares de las tiendas, 56 de Delibes y Thor](MEDICION.md) |
| PUB-05 | Publicar P3-89 y P3-90 y verificar los interiores en Pages | En curso | Coordinación | 2027-01-02T19:36:16+01:00 | Compilación, GitHub y visita pública |
| P3-90 | Acabado de los interiores tras P3-89, materiales, sombras y producto de cerca | Hecha | Coordinación | — | [Vídeo y 17 encuadres](PILOT.md), [14 salidas y pruebas en la Thor](MEDICION.md). Pendientes contraste fotográfico, arranque y exteriores |
| P3-89 | Sustituir objetos de bloques por modelos detallados en los interiores, con Ferrokey y Galerna como referencia | Hecha | Coordinación | — | [14 locales y comparador local](PILOT.md), [prueba en escritorio y Thor](MEDICION.md). Pendientes contraste fotográfico y pausas de carga |
| PUB-04 | Publicar P3-87 y P3-88 y verificar la perspectiva en Pages | Hecha | Coordinación | — | [dc874e5b en Pages](https://volta-canaveral.pages.dev/?v=dc874e5b), perspectiva y entrada de Ferrokey verificadas |
| P3-88 | Delibes 25 · reconstrucción de fachada, visibilidad y perspectiva de calle desde los 14 locales | Hecha | Coordinación | — | [Fachada, escaparates, pruebas de escritorio y Android](MEDICION.md) integrados en local |
| P3-86 | Garaje del vial y cámara del mamut. Publicación de El Cañaveral | Hecha | Codex | — | [Mamut en Pages](https://volta-canaveral.pages.dev/#mamut) · 57a1c827 · recorrido público verificado |
| P3-85 | Documentación individual de las fotos de Escobar | Hecha | Codex | — | [29 fichas](REFERENCES.md) verificadas y enlazadas, sin duplicados |
| P3-84 | Segunda revisión detallada de los edificios de Escobar | Hecha | Codex | — | [29 referencias](REFERENCES.md), 42 comparaciones, 21 vistas nocturnas y 14 visitas comprobadas |
| P3-83 | Capturas propias y revisión de la esquina de Casa Elías | Hecha | Codex | — | [29 fotos en MappeoBarrio](REFERENCES.md), 16 vistas y 14 visitas comprobadas |
| P3-82 | Segundo lote de Escobar, catálogo y modelos | Hecha | Codex | — | [9 tomas nuevas y bloque con patio](REFERENCES.md), 24 vistas verificadas |
| P3-81 | Fotos del teléfono, índice y fachadas | Hecha | Codex | — | [20 fotos, seis bloques](REFERENCES.md), vistas de día y noche y 14 visitas comprobadas |
| P3-80 | M02 y M03 · Pasos y clientes visibles en las tiendas | Hecha | Codex | — | [Primer giro y cuatro destinos comerciales en local](MOVILIDAD.md) |
| PUB-03 | Publicar P3-76 a P3-79 y verificar Pages | Hecha | Codex | — | Publicado 5a4441f1 y verificado en Pages |
| P3-79 | Piloto de viajes M01–M04 y aforos reales | Hecha | Codex | — | [Piloto Delibes, cobertura parcial M01–M05](MOVILIDAD.md) |
| P3-78 | Investigar fuentes y planificar viajes completos del barrio | Hecha | Codex | — | [Aforos y diseño](MOVILIDAD.md) |
| M01 | Red de carriles y aceras con cruces, portales y accesos | Pausada | Codex | — | Falta extender los cruces y validar sentidos |
| M02 | Viajes completos de coches y peatones sin retorno automático | Pausada | Codex | — | Giro de Escobar en P3-86, pendientes más conexiones y garajes |
| M03 | Agendas, estancias, aparcamiento y transbordos de EMT | Pausada | Codex | — | Clientes en cuatro salas en P3-86, faltan agendas y transbordos |
| M04 | Calibrar por aforos y añadir modo en directo con respaldo histórico | Pausada | Codex | — | 11391 activo, validar sentidos y más puntos |
| M05 | Validar caudales, trayectos y rendimiento sostenido en Thor | Pausada | Codex | — | Muestra breve en Thor, falta serie larga |
| P3-77 | Calidad visual, peatones y postprocesado con medición A/B | Hecha | Codex | — | [Modelos y comparativa A/B local](GRAFICOS.md) |
| P3-76 | Android, mando y fidelidad de los 14 locales | Hecha | Codex | — | [AYN Thor y 14 visitas locales](MEDICION.md) |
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
| G-B2 | Arquitectura fotográfica por bloque y cara | Pausada | Codex B | — | 17 fichas parciales en P3-86, pendientes patios, cubiertas y vistas ocultas · Inventario de materiales, huecos, miradores, lamas, terrazas, cubiertas, garajes y cierres con LOD y comparativa fotográfica por cara |
| G-B3 | Horizonte de todo el barrio | Hecha | Codex A | — | [Sectores y franja exterior](MEDICION.md) |
| G-C1 | Seis vehículos y aparcamiento | Hecha | Codex B | — | Delibes 25 y corrección de las dos filas en Imperio · Electric, hatch, saloon, small, SUV y furgoneta con LOD, colores y plazas compatibles |
| G-C2 | Vegetación y mobiliario | Pausada | Codex B | — | 113 posiciones, faltan copas específicas y mobiliario secundario · Especies, estaciones, tutores, cipreses, setos, césped, papeleras, contenedores, bolardos, bicicletas y motos según referencias |
| G-C3 | Detalle urbano y desgaste | Pausada | Codex B | — | Cruces y sumideros en BOSQUE.md, desgaste parcial · Arquetas, tapas, obras, ventilación, electricidad, parches, manchas, neumáticos e imperfecciones |
| G-D1 | Tráfico y peatones | Hecha | Codex A | — | [Cruces, horarios y capturas](MEDICION.md) |
| G-D2 | Ciclo horario y meteorología | Hecha | Codex A | — | [Tiempo, viento, reflejos y audio](MEDICION.md), falta escucha física |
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

| P3-63 | Mandos de juego para paseo y mapa | Hecha | Codex | — | Chrome simulado y 86 + 14 pruebas. Pendiente hardware físico |
| P3-64 | Fijar la prioridad fotográfica del barrio | Hecha | Codex | — | [Criterio por cara](BUILDINGS.md) para G-B2. Solo partes sin datos admiten elementos genéricos provisionales |
| P3-65 | Planificar arquitectura, interiores y rendimiento | Hecha | Codex | — | [Propuesta](FACHADAS.md) y [fuentes](INTERIORES.md). Alcance actualizado en P3-66 |
| P3-66 | Alcance de interiores | Hecha | Codex | — | R11 incluye todos los espacios reproducibles |
| P3-67 | Fidelidad de interiores | Hecha | Codex | — | Criterio por estancia |
| P3-68 | Plan de acceso continuo | Hecha | Codex | — | R11 y criterios de prueba en [Interiores](INTERIORES.md) |
| P3-69 | Integrar el plan general | Hecha | Codex | — | [Ocho fases y 18 prioridades](ROADMAP.md) |
| P3-70 | Separar las líneas de trabajo | Hecha | Codex | — | Dos prioridades independientes y cuatro hitos compartidos |
| P3-71 | Preparar turno nocturno A y B | Hecha | Codex | — | Turnos cerrados e integrados en P3-73 |
| P3-72 | Fuentes visuales de comercios y Ferrokey | Hecha | Codex | — | [Prioridad del móvil y búsqueda en Google y Maps](REFERENCES.md) |
| P3-73 | Integración nocturna y comercios | Hecha | Codex | — | [Paseo y galería de 16 cámaras](HANDOFF.md) |
| P3-74 | Confirmar los 14 locales por sucursal y medir la separación de Loterías | Pausada | Codex | — | [Fotos propias, Google Imágenes, Maps e interiores](REFERENCES.md) |
| R01 | Medir el paseo en móvil y escritorio | Pausada | Codex A | — | [Estabilidad y repetición instrumentada](MEDICION.md), muestra breve en Thor, falta serie larga y contrastar la caída nocturna |
| R02 | Contrastar alturas y materiales | Pausada | Codex B | — | Inventario de Imperio disponible, faltan cotas absolutas · LiDAR y ortofotos validados por parcela |
| R03 | Comparar Blender y generador | Pausada | Codex B | — | Tres vueltas y nueve vistas, pendiente coste del paseo en R01 · Misma esquina y cámaras, coste de corrección y renderizado |
| R04 | Profundidad en viviendas | Hecha | Codex B | — | Perspectiva diurna y nocturna, 219 cristales revisados con LOD · Luz y perspectiva estables por hueco |
| R05 | Profundidad en escaparates | Hecha | Codex B | — | Ajuste comercial por fotografía · Paralaje continuo entre paños y puerta a escala |
| R06 | Validar recorridos y LOD | Pausada | Codex B | — | 205 parejas y barrido verificados, faltan Safari, móvil real, revisión independiente y primer giro · Comparativas en movimiento y revisión independiente |
| R07 | Reducir llamadas de dibujo | Hecha | Codex A | — | [Lotes, tramos y actualizaciones parciales](MEDICION.md) |
| R08 | Optimizar texturas y datos | Pausada | Codex A | — | [Color y peso verificados](MEDICION.md), falta móvil físico |
| R09 | Cargar celdas en segundo plano | Hecha | Codex A | — | [Workers, viajes, mapa y controles de inicio](MEDICION.md) |
| R10 | Evaluar oclusión urbana | Hecha | Codex A | — | [54 capturas y 32 recorridos](MEDICION.md) |
| R11 | Probar entrada y salida continuas | Pausada | Codex B | — | P3-76 en 14 locales, pendientes otros 12 en Thor y ajustar fondos y paralaje |
| R12 | Evaluar sondas de luz | Hecha | Codex A | — | [Rebote verificado, sondas experimentales](MEDICION.md) |
| R13 | Evaluar ThreeRT por separado | Pausada | Codex A | — | [Banco WebGPU](MEDICION.md), falta ThreeRT nativo |

Para tareas nuevas usa el siguiente número libre de la fase. Una petición de solo lectura no altera el tablero.
