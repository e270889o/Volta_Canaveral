# Rendimiento y compatibilidad móvil

[Proyecto](../../PROJECT.md) · [Memoria de Volta](../MEMORY.md) · [Pruebas del repositorio](../../CONTRIBUTING.md)

## Punto de partida

Volta bloquea punteros gruesos en [main.js](../../src/main.js) y en el arranque de producción de [hold.mjs](../../tools/hold.mjs). No hay controles táctiles generales. Probar desarrollo y compilación por separado. Desactivar el aviso sin reducir la carga deja sin resolver el límite de memoria.

| Observación heredada de MEMORY.md | Valor aproximado |
| --- | --- |
| Cierre del proceso de Safari en el iPhone 15 Pro ensayado | 1,95–1,99 GB |
| Página y proceso gráfico en la prueba WebKit de Mac | 1,9 GB y 2,4 GB |
| Asignaciones temporales acumuladas durante la carga en Chrome | 5,7 GB |
| Desglose parcial de temporales | 1,3 GB hitos lejanos, 1,1 GB entorno, 0,4 GB tráfico, 0,4 GB manzanas y 0,6 GB preparación de materiales |

Mediciones de entornos distintos. No sumar procesos ni confundir asignaciones acumuladas con memoria simultánea. El límite observado en un teléfono no es universal.

En d78d07af se contaron 3.122 archivos y 569.739.993 bytes en public/data. Su subdirectorio cells contiene 1.186 archivos y 107.288.912 bytes, cerca del 19 %. El número de archivos no equivale al de celdas. Medir por separado disco, transferencia comprimida, memoria CPU y recursos GPU.

## Objetivos experimentales

| Indicador | Perfil medio inicial, teléfono de unos 6 GB de RAM |
| --- | --- |
| Fluidez | 30 FPS sostenidos, 33,3 ms por fotograma |
| Resolución interna | Empezar cerca de 720p y ajustar dinámicamente |
| Memoria de aplicación estimada | 350–600 MB estables y pico inferior a 800 MB |
| Geometría y llamadas por fotograma | 150.000–300.000 triángulos y 80–150 llamadas como referencias de coste |
| Primera carga | 10–25 MB comprimidos y control en menos de 10 s con buena conexión documentada |
| Estabilidad | 30 minutos sin cierres ni crecimiento sostenido al repetir la ruta |

Menor coste es aceptable. Seleccionar teléfono, navegador y condiciones de red antes de fijar umbrales de aceptación. La primera muestra de escritorio se recoge al final.

| Perfil | Resolución orientativa | Sombras, reflejos y población |
| --- | --- | --- |
| Bajo, 30 FPS | 540–720p | Sombras simuladas, reflejos simples y pocos agentes |
| Medio, 30 FPS | 720–900p | Sombras cercanas, reflejos aproximados y densidad moderada |
| Alto, 60 FPS | 1080p o más | Efectos y distancias adicionales si queda margen |

## Experimentos en orden

1. Medir arranque original en escritorio y comprobar el aviso táctil. Comparar después el arranque mínimo sin hitos, cine, puerto, tráfico global ni actividades.
2. Mantener celdas de 512 m y comparar 5 × 5 con 3 × 3. Después ensayar 3 × 3 de 256 m con datos regenerados. La superficie pasa de 6,55 a 2,36 y 0,59 km². El ahorro de memoria depende del contenido y los costes globales.
3. Comparar uno y dos workers, precarga según velocidad y dirección, y presupuesto de subida. Verificar que dar media vuelta no deja huecos ni colisiones ausentes.
4. Probar geometría completa hasta 35 m, balcones simplificados hasta 90 m, fachada por shader hasta 220 m, volúmenes hasta 500 m y horizonte después. Contrastar avenidas largas y esquinas. Ajustar según silueta y tamaño en pantalla.
5. Probar atlas compartidos, vegetación instanciada, sombras de contacto, luz ambiental precalculada y ventanas simuladas. Reducir efectos antes de sacrificar la arquitectura.

## Protocolo repetible

Registrar commit, versión de mapa, dispositivo, sistema, navegador, perfil, resolución, batería, red y temperatura disponible. Comparar una variable por vez. Repetir al menos tres veces el arranque en frío y en caliente, separando tiempo hasta control del tiempo de carga total.

Recorrer la misma ruta con cámara fija en puntos de control, cruce de celdas, giro de 180°, vuelta al origen y pausa en segundo plano. Añadir conducción cuando exista. Medir tiempos de fotograma p50, p95 y p99, FPS por tramo, llamadas, triángulos, celdas, recursos y memoria al inicio, pico y final. Comparar primeros y últimos cinco minutos. Si el navegador no expone una métrica, marcarla como no disponible e indicar la herramienta usada. No equiparar heap JS con memoria total.

| Fecha y base | Equipo y perfil | Ruta y caché | Carga y bytes | FPS y p95 | Pico y final | Incidencias |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 · d78d07af | Windows, Chrome 159.0.8154.113 sin ventana, 1280 × 720 | Inicio en bici, contexto nuevo, servidor local | 110,69 s hasta detectar LDN, bytes sin medir | 807 callbacks en 10,01 s, p95 de intervalo 21,9 ms | Heap JS final 1.141.425.703 bytes, pico sin medir | 25 celdas y 26,17 m de desplazamiento |
| 2026-12-30 · P0-08 | Windows, Chrome 159.0.8154.113 sin ventana, 1280 × 720 | Vite desde la raíz con CRLF, bicicleta | 111,59 s hasta detectar LDN | 746 callbacks en 10,01 s, p95 de intervalo 21,6 ms | Heap JS final 1.211.842.924 bytes, pico sin medir | 25 celdas, 23,74 m y cero errores de página |

### Alcance de la primera muestra

Código de Volta sin modificaciones, exportado con LF como explica [el entorno](ENVIRONMENT.md). Vite en bucle local, URL /?ride, Playwright con Chrome y perfil predeterminado. Primero se probó un contexto táctil. Mostró el aviso en 1,75 s sin iniciar el mundo. Luego se abrió el contexto de escritorio. El tiempo mide desde la navegación hasta observar window.LDN, con el servidor ya iniciado. Se esperó a LDN.warm hasta 15 s adicionales, se omitió el vuelo inicial y se mantuvo ArrowUp durante la muestra.

Se midieron intervalos de requestAnimationFrame de la página y usedJSHeapSize al final. Los callbacks no cuentan fotogramas efectivamente dibujados por Volta. La memoria excluye costes como la GPU. No se midieron FPS de renderizado, pico, descarga ni estabilidad térmica. Es una ejecución exploratoria, pendiente de repeticiones y contraste en hardware móvil.

## P3-10 · Perfiles del paseo

En Mapa → Gráficos se elige un perfil. La selección se guarda en localStorage si está disponible. El indicador recoge el último promedio de FPS del exterior. Automático arranca en Ultra. Dos ventanas de 2,5 s por debajo de 28 FPS bajan un nivel y cuatro de al menos 50 FPS suben uno. El mapa y el interior no cuentan. Son umbrales iniciales sin calibración en teléfono.

| Perfil | Completo hasta | Intermedio hasta | Ligero hasta | Densidad máxima | Sombra |
| --- | ---: | ---: | ---: | ---: | ---: |
| Bajo | 8 m | 22 m | 85 m | 1 | sin mapa |
| Medio | 14 m | 40 m | 115 m | 1,35 | 1024 |
| Alto | 20 m | 60 m | 150 m | 2 | 2048 |
| Ultra | 35 m | 90 m | 220 m | 3 | 4096 |

El compacto usa las dos geometrías de Volta y una combinación intermedia. Tras el último límite desaparece visualmente. Las colisiones permanecen. Ambos modelos se cargan al inicio. El LOD se revisa tras 0,8 m de desplazamiento. Las copas del bulevar muestran 8, 4 o 0 planos sobre un núcleo sólido. Se retiran detalles de mobiliario y fachadas singulares conservando los volúmenes. La sombra estática se vuelve a calcular al entrar al paseo y cambiar de perfil. El tamaño se limita a la capacidad de la GPU.

Prueba reproducible con node --test tools/canaveral/quality.test.js. En dispositivo registrar FPS, memoria y temperatura en cada perfil con la misma ruta. Verificar cambios de orientación y regreso al mapa.
