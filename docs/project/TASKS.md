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
| P0-08 | Resolver verificación en Windows | Pendiente | — | — | Revisar CRLF, MIME y EPERM según [entorno](ENVIRONMENT.md). Repetir pruebas sobre build completo |
| P0-07 | Fijar equipo y zona piloto | Pendiente | — | — | Dispositivo identificado y recorte candidato con referencias |
| P1-01 | Prototipo táctil mínimo | Pendiente | — | — | Requiere cierre de fase 0 y autorización para implementar |

Para tareas nuevas usa el siguiente número libre de la fase. Una petición de solo lectura no altera el tablero.
