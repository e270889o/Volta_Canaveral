# Plan de desarrollo

[Proyecto](../../PROJECT.md) · [Tareas actuales](TASKS.md)

Las fases ordenan dependencias. Los criterios sirven para decidir si ampliar el alcance. Las cifras de [rendimiento](PERFORMANCE.md) se revisarán con evidencia.

| Fase | Entregable y trabajo | Criterio para avanzar |
| --- | --- | --- |
| 0 · Preparación | Documentar referencia, coordinar asistentes, revisar Git y despliegue, preparar herramientas, arrancar Volta y registrar costes | Relevo comprobado, referencia recuperable, desarrollo independiente y medición reproducible |
| 1 · Móvil mínimo | Entrada ligera, escena pequeña, cámara, joystick, movimiento a pie, celdas, resolución dinámica y métricas | Control táctil y 30 FPS sostenidos sin cierres en un teléfono identificado |
| 2 · Geografía | Seleccionar recorte de 512 × 512 m, integrar Catastro, OSM, relieve, aceras, volúmenes y excepciones | Coordenadas contrastadas, calles continuas y zona básica recorrible y regenerable |
| 3 · Arquitectura | Inventario autorizado, 4–6 estilos, promociones, terrazas, portales, garajes, cierres y referencias singulares | Comparativas guardadas y reconocimiento de cruces y promociones sin mapa |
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
