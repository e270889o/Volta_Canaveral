# Tablero compartido

[Protocolo](COORDINATION.md) · [Estado](STATUS.md) · [Relevo](HANDOFF.md)

Una sola tarea **En curso** en toda la carpeta. La columna de inicio se usa solo durante una reserva. Al cerrar, conservar el responsable y liberar la hora. Estados permitidos: Pendiente, En curso, Pausada, Bloqueada y Hecha.

| ID | Tarea | Estado | Responsable | Inicio ISO | Evidencia o condición de cierre |
| --- | --- | --- | --- | --- | --- |
| P0-01 | Registrar análisis y plan | Hecha | Codex | — | [Índice](../../PROJECT.md) y referencia completa en STATUS |
| P0-02 | Preparar coordinación local | Hecha | Codex | — | AGENTS.md, protocolo, tablero y relevo |
| P0-03 | Verificar lectura en OpenCode | Pendiente | — | — | Comparar su resumen de solo lectura con Git y el relevo. Registrar el resultado en el próximo turno de escritura |
| P0-04 | Revisar aislamiento de Git y despliegue | Hecha | Codex | — | Confirmar destino, proteger referencia y preparar rama de desarrollo sin publicar |
| P0-05 | Preparar entorno local | Hecha | Codex | — | Registrar versiones y dependencias reproducibles en entorno aislado |
| P0-06 | Medir Volta original | Hecha | Codex | — | [Muestra exploratoria en escritorio y comprobación táctil](PERFORMANCE.md) |
| P0-08 | Resolver verificación en Windows | Hecha | Codex | — | [Arranque y compilación desde la raíz](ENVIRONMENT.md), smoke y touch verificados |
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

Para tareas nuevas usa el siguiente número libre de la fase. Una petición de solo lectura no altera el tablero.
