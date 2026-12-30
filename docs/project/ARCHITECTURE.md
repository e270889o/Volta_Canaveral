# Auditoría técnica de Volta

[Proyecto](../../PROJECT.md) · [Plan](ROADMAP.md) · [Rendimiento](PERFORMANCE.md)

Lectura estática de d78d07af. Los valores de configuración describen esa versión. No se ha perfilado una sesión local ni verificado cada módulo en ejecución.

## Del mapa al fotograma

1. Python combina OSM, Catastro y capas locales. Node precalcula elementos urbanos y divide el mapa en celdas. Véase [cartografía](DATA_SOURCES.md).
2. [main.js](../../src/main.js) inicia la interfaz, el renderizador Three.js, terreno y datos globales. Carga calles, aparcamiento, zonas y recursos gráficos. Construye mundo, horizonte, tráfico y actividades antes de entregar el control.
3. [Cells](../../src/cells.js) registra partes del mundo mediante generadores add y remove. Dos [workers](../../src/cells-worker.js) descargan, desempaquetan y rasterizan superficies y edificios para luz y sonido mediante OffscreenCanvas.
4. Suelo, calles, [edificios](BUILDINGS.md), mobiliario y otros sistemas aportan geometría y colisiones. La subida progresiva a GPU precede a la activación de la celda. Las máscaras del terreno y del horizonte coordinan el reemplazo de volúmenes distantes.
5. El bucle requestAnimationFrame alterna simulación y dibujo. En main.js el tiempo bruto se limita a 100 ms y el paso de simulación a 50 ms antes del factor de velocidad. Las pausas largas pueden alterar el avance percibido. Medirlo al conducir con caídas de FPS.

## Ventana y almacenamiento

[pack.js](../../src/pack.js) usa coordenadas locales a la celda y floor para los índices, también al oeste y norte del origen. Cada celda de 512 m contiene cuatro subdivisiones de 256 m. La [ventana](../WINDOW.md) habitual de 5 × 5 cubre hasta 6,55 km². El margen de 70 m evita cambios repetidos al cruzar el borde. El presupuesto nominal de subida es 1,6 MB por fotograma.

| Recurso | Alcance | Consecuencia |
| --- | --- | --- |
| streets.json | Grafo, nombres y lista de celdas globales | Recortar el grafo con margen para rutas |
| parked.json y zones.json | Datos globales de aparcamiento y zonas | Limitar el coste previo al primer movimiento |
| cells/cx_cz.json | Suelo, edificios, puntos y comercios | Conservar empaquetado y carga bajo demanda |
| cells/cx_cz.street.json | Vegetación y elementos precalculados | Regenerar las celdas y vecinas afectadas |
| Horizonte, hitos y materiales | Recursos compartidos | Presupuestar por separado de la ventana |

Conservar la retirada de celdas parcialmente construidas, el reparto de trabajo mediante yield y la transición coordinada con [Horizon](../../src/horizon.js). Probar arranques, giros, fronteras negativas, teletransportes, retornos rápidos y red lenta. Una celda retirada no debe reactivarse por una respuesta tardía. Antes de cambiar el tamaño revisar pack, máscaras, shaders, herramientas, vecinos, colisiones y puntos donde main.js solicita radios explícitos. Evitar duplicar edificios que cruzan el borde.

## Dibujo y memoria

Three.js 0.188 y Vite 8 figuran en [package.json](../../package.json). WebGLRenderer se inicia sin antialias y con preferencia de alto rendimiento. [Iluminación](../LIGHT.md) modifica bloques globales de shaders de Three.js. Aislar la inicialización y comprobar compilación antes de actualizar la dependencia. [Seen](../SEEN.md) filtra la cámara principal mediante estimaciones de oclusión en un worker. Los objetos ocultos pueden seguir proyectando sombras. Medir ambas pasadas.

[lean.js](../../src/lean.js) descarta copias CPU tras subir geometrías. Los atributos modificables necesitan DynamicDrawUsage o conservación explícita mediante userData.keep cuando convenga. No leer arrays descartados. Conservar límites y colisiones independientes. El proyecto recarga la página al perder el contexto gráfico. Evaluar recuperación y persistencia antes de añadir progreso del jugador.

[squeeze.js](../../src/squeeze.js) comprime ciertas texturas grandes a BC7 si hay soporte. No asumirlo en móviles. Comparar texturas preparadas KTX2/Basis con ETC2 o ASTC según GPU, coste de transcodificación y alternativa sin compresión. [pace.js](../../src/pace.js) ajusta calidad y [screen.js](../../src/screen.js) gestiona densidad. Revisar umbrales, resolución interna y preparación de materiales para el objetivo de 30 FPS.

## Movimiento y colisiones

[body.js](../../src/drive/body.js) separa la dinámica del coche de Three.js. Usa metros, segundos, radianes y kilogramos. Modela cuatro muelles, neumáticos, transferencia de carga, motor, frenos, derrape e impactos con paso interno de 1/240 s. Medir el coste de los subpasos con tiempos de fotograma variables antes de reducir precisión.

[touch.js](../../src/drive/touch.js) calcula contactos del contorno orientado del vehículo contra paredes, postes y otros coches. [Streets](../../src/streets.js) y [Grid](../../src/grid.js) permiten consultar superficies y obstáculos cercanos. Mantener la geometría física estable entre niveles visuales. Validar rampas, bordillos, pasos rebajados, garajes, patios y uniones entre celdas. Evaluar un motor generalista solo si futuras interacciones necesitan cuerpos rígidos adicionales.

## Inventario y destino

| Sistema | Tratamiento propuesto |
| --- | --- |
| Three.js, Vite, workers, empaquetado, buffers, pruebas focalizadas | Conservar y medir |
| Catastro, OSM, terreno, carreteras y GPS | Cambiar proyección, recorte, proveedores y reglas locales |
| Fachadas, cubiertas, atlas, vegetación, mobiliario | Mantener generadores útiles y sustituir catálogo y selección |
| Cielo, efectos, horizonte, sombras, oclusión, calidad | Ajustar coste y alcance a perfiles móviles |
| A pie, bici, coche, cámara, daño, peatones y tráfico | Reutilizar simulación, adaptar controles y densidad |
| Bicing, monumentos, playas, puerto, barcos, teleférico y transporte local | Excluir del nuevo arranque y evitar sus descargas |
| Interfaz, introducción, audio, radio, personajes, arte y misiones | Diseñar contenido propio y revisar licencias |
| Interiores, carreras, conducción automática, multijugador y servicios | Diferir hasta validar el recorrido principal |
| Despliegue de Volta | Mantener separado de cualquier publicación futura |

## Arquitectura futura

Introducir un punto de entrada mínimo y separar responsabilidades conforme se necesiten. El motor gestiona renderizado, memoria, entrada, audio, físicas y carga. El mundo construye terreno, edificios, vías y vegetación. La configuración de ciudad aporta proyección, estilos, excepciones y lugares. El juego administra jugador, vehículos, interacciones y persistencia. La interfaz ofrece controles móviles y de escritorio.

Extraer primero las dependencias que obligan a iniciar Barcelona. Comprobar la red y los recursos creados al arrancar. Evitar una reorganización masiva de archivos o una migración de motor antes de disponer de mediciones.
