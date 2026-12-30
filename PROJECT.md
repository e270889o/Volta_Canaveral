# El Cañaveral · Madrid

Proyecto de sandbox urbano original sobre la base técnica de Volta. El primer hito es recorrer a pie desde un móvil una zona de unos 512 × 512 m, reconocer las promociones y los cruces principales y sostener 30 FPS en un dispositivo de referencia.

**Para retomar el trabajo**, abre el [estado](docs/project/STATUS.md), el [tablero](docs/project/TASKS.md) y el [último relevo](docs/project/HANDOFF.md). Codex y OpenCode comparten [instrucciones](AGENTS.md) y [protocolo](docs/project/COORDINATION.md).

## Guía del proyecto

| Documento | Para qué sirve |
| --- | --- |
| [Entorno local](docs/project/ENVIRONMENT.md) | Activar Node 22 y Python en Windows y repetir comprobaciones |
| [Análisis técnico](docs/project/ARCHITECTURE.md) | Seguir el recorrido de los datos y decidir qué reutilizar |
| [Cartografía y fuentes](docs/project/DATA_SOURCES.md) | Preparar el recorte, documentar procedencia y corregir geometrías |
| [Fidelidad arquitectónica](docs/project/BUILDINGS.md) | Inventariar promociones y comprobar su parecido |
| [Rendimiento](docs/project/PERFORMANCE.md) | Separar mediciones heredadas, presupuestos y pruebas reales |
| [Plan por fases](docs/project/ROADMAP.md) | Consultar entregables y criterios de avance |
| [Decisiones](docs/project/DECISIONS.md) | Saber qué se ha acordado y qué sigue en evaluación |

## Prioridades

1. Reproducir trazado, relieve, alturas, siluetas y accesos antes de añadir detalle ornamental.
2. Mantener el barrio reconocible en el perfil móvil. Reducir primero el coste de sombras, efectos y población.
3. Separar progresivamente la tecnología reutilizable de los datos, el arte y las mecánicas específicas de Barcelona.
4. Ampliar por sectores después de validar la zona piloto. Interiores, economía y multijugador quedan abiertos.

El [README original](README.md), [CONTEXT.md](CONTEXT.md) y la documentación de Volta describen el juego de partida. Las propuestas de este índice indican el diseño futuro. El código de referencia conserva su [licencia MIT](LICENSE). Los datos y recursos de terceros requieren revisión individual.
