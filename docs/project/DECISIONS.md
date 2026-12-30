# Registro de decisiones

[Proyecto](../../PROJECT.md) · [Tablero](TASKS.md)

| ID | Estado | Decisión y motivo | Cuándo revisarla |
| --- | --- | --- | --- |
| D01 | Acordada | Sandbox original de El Cañaveral con fidelidad arquitectónica y móviles de gama media como prioridades | Si cambia el alcance del producto |
| D02 | Acordada | Codex y OpenCode se alternan en la misma carpeta mediante AGENTS.md y documentación compartida | Si se necesita escritura simultánea |
| D03 | Acordada para este turno | Preparar documentación sin modificar código del juego | Al recibir una tarea posterior que amplíe el alcance |
| D04 | Propuesta | Conservar Three.js, físicas y generadores aprovechables. Separar el arranque por etapas para reducir dependencias | Tras medir el prototipo |
| D05 | Propuesta | Recorte piloto de 512 m y proyección local basada en EPSG:25830 | Tras revisar fuentes y puntos de control |
| D06 | Propuesta | Comparar ventanas antes de reducir el tamaño de celda. Objetivo de 30 FPS | Con trazas de dispositivos reales |
| D07 | Aplicada localmente | Mantener main en la base original, etiqueta volta-original-d78d07af y desarrollo en develop sin seguimiento remoto. Evita mezclar la documentación con la referencia | Antes de compartir ramas o preparar un despliegue propio |
| D08 | 2026-12-30 · Acordada | Solo El Cañaveral como mundo jugable. Reutilizar los generadores de Volta y empezar en Miguel Delibes 25 | Verificar la puerta real con referencias |
| D09 | 2026-12-30 · Objetivo del usuario | Descubrir secretos a pie y abrir puertas en edificios seleccionados. El prototipo usa una sala ficticia independiente siguiendo docs/INSIDE.md | Tras probar la interacción y el coste en móvil |

| D10 | 2026-12-30 · Acordada | Uso principal táctil. Inicio directo a pie, dos sticks, interacción contextual y mapa con reanudación | Revisar ergonomía en teléfono físico |

Al cambiar una decisión, registrar fecha, evidencia y la decisión a la que sustituye. Conservar el motivo anterior.

### P3-09 · Calidad antes de ampliar el recorte

Concentrar las mejoras en el tramo del 25. Reutilizar la paleta TIMES.noon y el compacto de bajo detalle de Volta, con su decodificador común en src/car-unpack.js. Para el piloto estático se adapta el enfoque de docs/LIGHT.md con una sombra local almacenada de hasta 2048 px. Pavimentos y hojas se generan al cargar. Los cristales usan un horizonte simulado. No se han integrado los mapas de iluminación urbana, reflejos de escena ni niveles de detalle dinámicos del motor completo. Medir GPU y memoria en móvil antes de aumentar el coste.

### P3-10 · Priorizar detalle cercano

Sustituir el uso permanente del compacto lejano por LOD dinámico. Ofrecer elección manual y automático desde Ultra. Mantener el selector y los FPS en el mapa para dejar libres los controles del paseo. Véase [rendimiento](PERFORMANCE.md).
