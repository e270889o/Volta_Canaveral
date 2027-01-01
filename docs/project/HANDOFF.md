# Último relevo

P3-62 · Codex, develop desde df7fe728. Turno libre. Por petición del usuario se agrupa todo el trabajo local en un commit para origin/develop. Incluye .opencode/agents/nocturno.md, docs/project, docs/research, tools/build_map.py, tools/city.py y tools/canaveral, incluidos atlas, referencias, relieve, inspector y barrio completo. Inventario con git show --stat HEAD. Rama remota comprobada antes de preparar el lote. npm run build:canaveral, npm test (86) y node --test tools/canaveral/*.test.js (11) correctos. Tras el push verificar [Pages](https://volta-canaveral.pages.dev/) buscando «1326 bloques» y «Bloques y cruces». Pendientes iPhone físico y G-B2. Casa Elías sigue incompleto.

P3-61 cerrada. Codex, develop df7fe728, turno libre. Sin commit ni publicación. Mapa y paseo municipal, tres estados fotográficos, cruce y destino libre. B2.1 generado con work/geo/Scripts/python.exe tools/canaveral/district.py y catalog.py. map-check y cells-check conformes. 1 077 referencias, 1 326 bloques, 2 075 piezas. 2934935VK5723D solo aporta una parte de 0,565 m² y se descarta al regularizar. B2.2–B2.5 integrados. neighbourhood.js genera ocho familias con H.storeys de Volta, lotes y salientes por proximidad. viewer.js carga celdas municipales con bordillos, rebajes y colisiones. B2.6–B2.8 integrados en places.js, inspector.js y preview.mjs. Probado el relieve con work/district60.cjs. Chrome work/test61.cjs y work/mobile61.cjs con Igualdad, Cerceda a 1 580 m, destino libre, vuelta al mapa y reloj. 313 cruces y 20 destinos previos. B2.9 verificado con npm test (86), node --test tools/canaveral/*.test.js (11, incluidas las dos de windows.test.js), npm run build:canaveral, node tools/canaveral/preview.mjs y git diff --check. En Chrome, node work/debug61.mjs y node work/verify61.cjs permiten comprobar las vistas nocturnas de frente y en ángulo, las colisiones de los 313 destinos y la selección de baldosa. Ayudantes locales en work, fuera de Git. 1 275 ubicaciones, 51 sin baldosa segura. 1 317 genéricos, 9 parciales, 0 completos. La prueba móvil simulada de Chrome registra unos 61 MB de heap JS y 197 MB de almacenamiento auxiliar tras el recorrido, sin contar toda la GPU.

Cambios de este turno en tools/{city.py,build_map.py}, tools/canaveral/{district.py,catalog.py,data/district.json,neighbourhood.js,neighbourhood.test.js,places.js,viewer.js,preview.mjs,daylight.js,imperio.js,inspector.js,quality.js} y docs/project/{PILOT,STATUS,TASKS,ROADMAP,DECISIONS,HANDOFF}. Se mantienen las modificaciones previas. Ver git status -sbuall. Seguir con la validación en iPhone físico (memoria y 30 FPS) y la revisión de G-B2 cuando se autorice. Consultar [guía del visor](PILOT.md).

P3-60 cerrada. Codex, develop df7fe728, turno libre. Sin commit ni publicación. Cambios en tools/canaveral/{terrain.py,terrain.json,terrain.js,terrain.test.js,district-terrain.js,horizon.js,viewer.js,map-touch.js,inspector.js,preview.mjs} y docs/project/{ATLAS,PILOT,TASKS,STATUS,ROADMAP,DECISIONS,HANDOFF}. Se conservan los cambios previos del inspector, el piloto, atlas, referencias, documentación y turno nocturno. Ver git status -sbuall.

Generar según [Atlas](ATLAS.md). Dos generaciones idénticas, 65 sectores, las 9 409 cotas anteriores intactas. node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86, node --test tools/canaveral/*.test.js 9/9. node work/district60.cjs en esta copia comprueba Chrome de escritorio y táctil, zoom, giro, selección interior y exterior, inspector, plano y regreso a pie. Capturas en work/{all060,point160,landscape160}.png. Falta Safari físico. Para futuras calles usar grade(x,z) y validar localmente rasantes, rebajes y colisiones. No se han ampliado las calles ni los límites de paseo.

P3-60 · Mapa e inspector conectados a district-terrain.js. node work/district60.cjs confirma selección de cota fuera del piloto, giro, ampliación y vuelta al paseo en Chrome. Sin diferencias en los 9 409 nodos anteriores. Sigue la validación del marcador y los límites.

P3-60 · work/geo/Scripts/python.exe tools/canaveral/terrain.py ha regenerado terrain.json con 721 × 432 nodos y 6 984 triángulos de borde. Área de 10 567 690,58 m², comprobados los 65 sectores. Sigue conectar la visualización y comprobar la malla en Chrome.

P3-60 en curso. Codex, develop df7fe728. El TIFF del atlas cubre el anillo municipal completo. En memoria se ha comprobado el recorte por triángulos frente a los 65 sectores de work/atlas/sectores.csv. Sigue integrar en terrain.py y en el visor.

P3-59 cerrada en local. Codex, develop df7fe728, turno libre. Sin commit ni publicación. Nuevo tools/canaveral/inspector.js e integración en viewer.js, preview.mjs, quality.js y quality.test.js. Documentación en docs/project/{STATUS,TASKS,ROADMAP,DECISIONS,HANDOFF}. Se mantienen todos los cambios previos del relevo inferior.

node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos. npm.cmd test 86/86 y node --test tools/canaveral/*.test.js 8/8, incluida la identidad de las farolas tras girar la cámara. node work/inspect59.cjs (auxiliar local) probó en Chrome escritorio y emulación 390 × 844 el mapa y el paseo, arrastre, pellizco, copia y PNG. Ver work/insptrue1.png. Para repetir, abrir work/pages/index.html, mantener pulsado sin mover o Mayús + clic, copiar, pegar, descargar y cerrar. El identificador de pieza puede variar al regenerar la escena o cambiar de modelo de detalle. Usar también el punto XYZ. Siguiente paso pendiente de validación física en Android y Safari.

P3-58 y G-B1 cerradas en local. Codex, develop df7fe728, turno libre. Sin commit ni publicación. Se conservan P3-57 y los cambios previos. En tools/canaveral se han actualizado boulevard.js, daylight.js, delibes.js, horizon.js, imperio.js, pavement.js, preview.mjs, survey.json, viewer.js y west-bank.js. Nuevos map-touch.js y terrain.{js,json,py,test.js}. Documentación en docs/project/{ATLAS,DECISIONS,HANDOFF,PILOT,ROADMAP,STATUS,TASKS}. Los demás cambios previos corresponden a coordinación, fuentes, entorno, referencias, atlas, utilidades de comparación y turno nocturno, incluidos .opencode y docs/research. Consultar git status -sbuall antes de editar.

Repetir con Node 22 del [entorno](ENVIRONMENT.md). Generación en [Atlas](ATLAS.md), node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos. npm.cmd test 86/86, node --test tools/canaveral/*.test.js 8/8. En esta copia, node work/map58.cjs, node work/clockB.cjs y node work/relief-final.mjs usan Chrome táctil emulado. Zoom puro 3,8 a 7,6 y vuelta con fotogramas nuevos, giro, inclinación, cancelación, desplazamiento y reanudación. Rango táctil de 44 px y panel sin desbordamiento en cinco tamaños. Ver work/{sun58,pm58,juneB,decB,hillB,frontB,angleB}.png. Las cotas superiores de los 303 volúmenes del modelo son finitas, entre 641,50 y 684,12 m. No hay validación de las alturas reales por ventana.

Siguiente comprobación propuesta en Safari de iPhone físico, especialmente los selectores nativos, el rendimiento del deslizador y el paseo. Contrastar las sombras con fotos fechadas antes de usar el modelo para valorar una vivienda. G-B2 pendiente de autorización.

G-B1 cerrada en local. node work/relief-final.mjs, cuatro recorridos de 501 puntos sin bloqueo, pared a 0,35 m, avance táctil de 6,18 m y descenso de 0,53 m, fachadas de noche en work/frontB.png y work/angleB.png. npm.cmd test 86/86, node --test tools/canaveral/*.test.js 8/8 y node --test tools/canaveral/windows.test.js 2/2. Sigue P3-58 para verificar el redibujado sin giro.

G-B1 · Tras ajustar cinco secciones del pasaje y adaptar la barandilla de delibes.js, el corte exacto de terrain.js da un error máximo de rasante inferior a 0,001 m en 54 406 centroides de acera. work/relief.mjs y work/map58.cjs correctos en Chrome. Pendiente pasada final con la altura superior de los pavimentos superpuestos.

G-B1 · node work/relief.mjs detectó un máximo de 11,2 cm de discrepancia en centroides de acera y un muro elevado en la entrada del pasaje. El MDT mezcla las parcelas a ambos lados del pasaje. Corregir la rasante transversal, el muro y la triangulación antes de cerrar.

G-B1 · Integración inicial en tools/canaveral/{terrain,viewer,horizon,imperio,boulevard,west-bank}.js y preview.mjs. Corte de rasantes con src/land-grid.js y alturas de cámara relativas. Pendiente comprobar visor, colisiones y sombras.

G-B1 en curso, Codex. work/geo/Scripts/python.exe tools/canaveral/terrain.py genera tools/canaveral/terrain.json desde work/atlas/mdt.tif. Origen vertical 648 m, nodos del piloto 638,10–661,95 m. Residuo absoluto mediano 0,16 m y P95 0,63 m respecto al mismo TIFF interpolado, sin validación topográfica independiente. Sigue la integración en el visor.

P3-58 · Codex en develop df7fe728. tools/canaveral/{map-touch.js,viewer.js,preview.mjs,daylight.js} y docs/project/{TASKS,ROADMAP,DECISIONS,HANDOFF,STATUS}. npm.cmd run build:canaveral y node work/map58.cjs en Chrome táctil. Giro, zoom, desplazamiento de 70 y −65 px, inclinación en plano, hora de 12:30 a 17:02 y dos orientaciones. Pendiente Safari físico. Sigue G-B1 con work/atlas/mdt.tif. Sin publicación.

P3-57 cerrada, turno libre. Codex, develop df7fe728. Cambios locales en tools/canaveral/{cross-streets,imperio,boulevard,viewer}.js y docs/project/{CALLES,HANDOFF,TASKS,STATUS,ROADMAP,DECISIONS}. Respeta cambios previos. [Fuentes y límites](CALLES.md). node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86, node --test tools/canaveral/*.test.js 6/6. Chrome local con node work/jumps57.cjs final57 y node work/jumps57.cjs late57 22:00 recorre los tres destinos desde Ir a… en work/pages/index.html. Ver work/canaveral/{esc,imp,paseo}final57.png. Comparación frontal de José Escobar con work/canaveral/josepre.png y joseafter.png. Pendiente verificar móvil físico y afinar portales, mediana y continuidad fuera del piloto. Sin publicación.

P3-56 cerrada. Publicado df7fe728 en [El Cañaveral](https://volta-canaveral.pages.dev/). HTTP 200 con contexto opaco y control Marcas. Pendiente validación en móvil físico. Codex, develop, turno libre. git ls-remote origin refs/heads/develop confirmado. git show --stat df7fe728 incluye solo tools/canaveral/preview.mjs y viewer.js. npm.cmd run build:canaveral, npm.cmd test (86) y node --test tools/canaveral/*.test.js (6) correctos. Quedan locales docs/project/{STATUS,DECISIONS,ROADMAP,HANDOFF,TASKS} y los cambios previos según git status -sbuall.

P3-55 cerrada. Turno libre. Codex, develop desde b90ca066. Cambios sin commit en tools/canaveral/{viewer.js,preview.mjs}, docs/project/{STATUS,HANDOFF,ROADMAP,DECISIONS,TASKS}. Cambios previos conservados. node tools/canaveral/preview.mjs, npm.cmd run build:canaveral, npm.cmd test (86) y node --test tools/canaveral/*.test.js (6) correctos. node work/profile55.cjs b55 y node work/profile55.cjs nohdr55 fallback recorren los cinco perfiles, mapa, plano y paseo en Chrome con y sin EXT_color_buffer_float. Comparar work/canaveral/a55walk0.png y b55walk0.png. Reproducido en Bajo y con Vías desactivadas, no en Alto o Medio con Vías activas. Pendiente verificar Safari físico. Sin publicación.

P3-54 cerrada. Pantalla de carga publicada en [El Cañaveral](https://volta-canaveral.pages.dev/) con b90ca066. Seis etapas reales desde la recepción hasta el primer fotograma, aviso a los 20 s sin avance y opción de reintentar. Codex, develop, turno libre. git show --stat b90ca066 (tools/canaveral/loading.html, preview.mjs, viewer.js). Producción HTTP 200 con loader previo al mapa y luces corregidas. npm.cmd run build:canaveral y node tools/canaveral/preview.mjs correctos. npm.cmd test 86 y node --test tools/canaveral/*.test.js 6. node work/load54.cjs en Chrome con HTML servido por partes, móvil vertical, horizontal y escritorio, fallo simulado y recuperación. node work/slow54.cjs comprueba aviso y reanudación. Pendiente móvil físico. Quedan locales docs/project/{STATUS,DECISIONS,ROADMAP,HANDOFF,TASKS} y cambios anteriores según git status -sbuall. Siguiente propuesta G-B1.

P3-53 cerrada. Un push de 94eb0c04 a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026, HTTP 200 con iluminación por ventana y sin el patrón de cuadrícula anterior. Codex, turno libre. git ls-remote origin refs/heads/develop confirmado. node tools/canaveral/preview.mjs --pages y node --test tools/canaveral/*.test.js correctos (6). Cambios locales de coordinación en docs/project/{STATUS,DECISIONS,ROADMAP,HANDOFF,TASKS}. Resto de cambios anteriores conservados. Siguiente propuesta G-B1.

P3-52 cerrada. Turno libre. Codex, develop, commit local 94eb0c04 desde a3deb9a4. git show --stat 94eb0c04 enumera AGENTS.md y siete archivos de tools/canaveral. Siguen locales docs/project/{STATUS,HANDOFF,DECISIONS,TASKS,ROADMAP} y cambios ajenos al hito según git status -sbuall. node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86 y node --test tools/canaveral/*.test.js 6. Chrome a las 19:25 con node work/windows52.cjs check para Ferrokey, Nine, Redpiso, vial, este y sur. node work/east52.cjs final confirmó la unión de los paneles. Siguiente propuesta G-B1. Sin push.

P3-51 cerrada. Turno libre. Codex en develop desde a3deb9a4. Sin commit ni publicación. Cambios en tools/canaveral/{daylight,avenue,delibes,striped-blocks,striped-wing}.js y docs/project/{HANDOFF,ROADMAP,STATUS,DECISIONS,TASKS}. Cambios locales previos conservados. npm.cmd run build:canaveral, node tools/canaveral/preview.mjs, npm.cmd test (86) y node --test tools/canaveral/quality.test.js tools/canaveral/solar.test.js (4) correctos. node work/window51.cjs after genera las dos capturas en Chrome a las 19:25 del 31/12/2026. Comparar work/canaveral/ferroinitial.png y nineinitial.png con ferroafter.png y nineafter.png. Pendiente comprobar móvil físico y agrupar para la próxima publicación autorizada.

P3-50 cerrada. Codex, develop, a3deb9a4 desde 5c99e3ff. Un push a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026 con HTTP 200, selector solar, destinos y norte geográfico. Turno libre. git show --stat a3deb9a4 enumera los 36 archivos del visor. npm.cmd run build:canaveral, npm.cmd test (86) y node --test tools/canaveral/solar.test.js tools/canaveral/quality.test.js (4) correctos. Quedan locales los cambios de documentación, .opencode y utilidades de atlas, horizonte, comparativas y referencias según git status -sbuall. Siguiente propuesta G-B1.

P3-49 terminada por Codex en develop, base 5c99e3ff. Turno libre, sin commit ni publicación. Cambios en tools/canaveral/solar.js, solar.test.js, check-solar.py, preview.mjs, viewer.js y docs/project/{TASKS,STATUS,DECISIONS,ROADMAP,HANDOFF}. Cambios anteriores conservados.

Con Node en PATH, ejecutar node --test tools/canaveral/solar.test.js (3), npm.cmd test (86), node tools/canaveral/preview.mjs y npm.cmd run build:canaveral. En PowerShell usar $env:PYTHONPATH='work/solar-ref' y work/geo/Scripts/python.exe tools/canaveral/check-solar.py con PyEphem 4.2.1 instalado en esa carpeta auxiliar. En 35 040 instantes de 2026 cada 15 min, diferencia máxima de altura geométrica 0.01102°, aparente 0.01206° desde −1° y rumbo de sombra 0.02374° con centro geométrico sobre el horizonte. Chrome móvil simulado, norte de plano comprobado por proyección del inicio con diferencia inferior a 0.001°. Capturas work/canaveral/east49.png y west49.png del 21 de junio a las 08:15 y 19:15. Siguiente propuesta G-B1 y validación de sombras en campo.

P3-48 terminada el 31/12/2026. El programa gráfico A–D sigue en [ROADMAP](ROADMAP.md) y [TASKS](TASKS.md). Reloj solar de G-D2 adelantado. Quedan la meteorología y la iluminación local de las luminarias. Siguiente prioridad propuesta G-B1, depurar el terreno antes de afinar sombras de viviendas.

Turno libre. Cambios locales en tools/canaveral/solar.js, solar.test.js, daylight.js, optics.js, horizon.js, planting.js, fronts.js, viewer.js, preview.mjs, compare.mjs y phase-a.mjs. Sin publicación. Se conservan cambios previos.

Repetir con node tools/canaveral/preview.mjs y npm.cmd run build:canaveral. Abrir work/pages/index.html en Chrome. npm.cmd test pasó 86 pruebas y node --test tools/canaveral/solar.test.js tools/canaveral/quality.test.js pasó tres. En Chrome con pantalla móvil simulada se comprobó Ahora, el 21 de junio a las 08:15, 14:15, 19:15 y 00:00, plano y 3D, un toque directo, 17 opciones de salto y salida a Imperio en horizontal. Imágenes locales en work/canaveral/ con sufijo 48.png. Pendiente comprobar rendimiento físico y contrastar alturas y sombras sobre el terreno.

Fase gráfica A terminada por Codex en develop desde 5c99e3ff. Turno libre. Sin commit ni publicación. Cambios del turno sin commit en tools/canaveral/ (viewer.js, quality.js, daylight.js, imperio.js, preview.mjs, stock-shaders.js, optics.js, bake-entry.js, bake-paving.mjs, data/paving.json, phase-a.html y phase-a.mjs) y docs/project/ (TASKS, ROADMAP, HANDOFF, STATUS y DECISIONS). Se conservan las modificaciones previas.

Repetir con node tools/canaveral/preview.mjs, npm.cmd run build:canaveral, node tools/canaveral/phase-a.mjs after, node tools/canaveral/compare.mjs y npm.cmd test. Pruebas locales 86/86. Chrome con SwiftShader, cuatro pares de imágenes, tres comparaciones con fotos y controles del comparador comprobados a 390 y 1120 px. node work/profileA.cjs recorrió Ultra, Alto, Medio, Bajo, Automático y Ultra sin pérdida de contexto ni errores GL. node work/spawn336.cjs comprobó orientación, mapa, inicio, interior y vuelta. Pendiente medir memoria, temperatura y FPS reales de móvil. Próxima propuesta G-B1, ajustar el MDT en las rasantes y accesos. B–D pendientes, sin reserva.

G-A3. Seis capas de stone.js preparadas con bake-paving.mjs y bake-entry.js en data/paving.json. Pasaje y avenida con mapas de normales, desgaste y rugosidad. Tres vistas Ultra correctas tras corregir GLSL.

G-A2. Finish, shade y gloss en optics.js, con normales y rugosidad de materiales locales. Tres vistas Chrome sin errores de compilación.

G-A1. Around y mapa de rebote con paso RES de town.js en daylight.js. Se aíslan cambios globales de shaders en stock-shaders.js y viewer.js. Build local y tres vistas de compare.mjs correctas.

P3-47 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Sin commit ni publicación. Cambios del turno en tools/canaveral/ (survey.json, striped-wing.js, imperio.js, daylight.js, quality.js, boulevard.js, planting.js, horizon.py, horizon.js, horizon.json, viewer.js, preview.mjs, compare.mjs, atlas.py y atlas.html) y docs/project/ (ATLAS, REFERENCES, STATUS, TASKS, HANDOFF, ROADMAP y DECISIONS). Se conservan cambios previos.

Comprobaciones locales con la secuencia de [Atlas](ATLAS.md), node tools/canaveral/preview.mjs, node work/core-test.cjs, node work/spawn336.cjs, node work/row345.cjs review y npm test (86/86). Chrome cargó seis imágenes desde el enlace del atlas en 390 × 844. Cámara y dimensiones aproximadas. Siguiente paso propuesto, comprobar cotas del garaje y desnivel del vial antes de modificar la superficie transitable. Patio pendiente. Falta medir FPS en dispositivo real.


P3-46 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios sin commit en tools/canaveral/imperio.js, TASKS, ROADMAP, DECISIONS y HANDOFF. Conservados los cambios anteriores. Foto idéntica por SHA-256 a delibes-001/019. node tools/canaveral/preview.mjs y npm run build:canaveral correctos, node work/row346.cjs final generó ambas vistas en Chrome, npm test 86/86. Sin publicación. Pendiente medir el desnivel real del garaje.


P3-45 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios locales en tools/canaveral/imperio.js, TASKS, HANDOFF, ROADMAP y DECISIONS. Resto de cambios previos conservados. Se corrigieron los dos extremos del bloque de bandas y las diagonales de los portones. node tools/canaveral/preview.mjs y npm run build:canaveral correctos, node work/row345.cjs final generó cinco vistas en Chrome 460 × 780, npm test 86/86. Sin publicación. Pendiente comprobar cotas exactas de ático y profundidad de terrazas en campo.


P3-44 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios locales sin commit ni publicación.

- En tools/canaveral se añadió imperio.js y se editaron viewer.js, fronts.js, avenue.js y boulevard.js para el pasaje, el paseo y la obra. atlas.py y atlas.html incorporan fotos propias. Documentos tocados en docs/project, ATLAS, ROADMAP, STATUS, DECISIONS, TASKS y HANDOFF. Se conservan los cambios previos de P3-42 y anteriores.
- Ejecutados node tools/canaveral/preview.mjs, npm run build:canaveral, npm test (86/86), work/geo/Scripts/python.exe tools/canaveral/atlas.py --reuse y node work/core-test.cjs. En Chrome, node work/row344.cjs final (seis vistas), node work/walk344.cjs check (tres recorridos táctiles de 22 m), node work/spawn336.cjs (rotación, mapa y archivo). Comprobados los 35 destinos locales del atlas.
- Continuar con el desnivel del pasaje, rampas de garaje, huecos y retranqueos de los edificios. Confirmar medidas de obra y mobiliario. Pendiente prueba física en móvil. El recorte de paseo permite ver 75 m más al oeste sin ampliar la zona transitable.

P3-43 cerrada por Codex en develop desde 5c99e3ff. Turno libre. En MappeoBarrio se ampliaron captures/index.json y captures/README.md y se creó captures/fotos-propias/delibes-001 con JPG, galería HTML, manifiestos y GeoJSON. work/geo/Scripts/python.exe work/catalogo43.py verify comprobó 35 fotos y pin por SHA-256, CSV y GeoJSON. Chrome decodificó 35 imágenes y el filtro Forno devolvió una. Mantener photo_collections si se reconstruye el índice. Cambios del turno sin commit en TASKS, STATUS, ROADMAP, DECISIONS y HANDOFF, script local en work. Cambios anteriores intactos. Esperar confirmación de fin de envío antes del mapa 3D.

P3-42 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios previos conservados sin publicar ni modificar el juego.

- El usuario prioriza el núcleo urbano entre las autovías. [Atlas](ATLAS.md) en work/atlas/index.html, perímetro verde aproximado. Se actualizaron tools/canaveral/atlas.py y atlas.html, ATLAS, ROADMAP, DECISIONS, STATUS y TASKS. Las 16 nuevas teselas municipales completan los 23 sectores a 25 cm por píxel. Mantener work fuera de Pages.
- Regenerar con work/geo/Scripts/python.exe tools/canaveral/atlas.py --fetch. Se ejecutó la descarga incremental y se reutilizaron los recortes municipales con --reuse. node work/core-test.cjs comprobó en Chrome 1120 × 690 y 390 × 844 las dos escalas, Delibes, búsquedas, revisión OSM y fondos. Sin prueba en móvil físico.
- Próxima propuesta al retomar el desarrollo con autorización, extender el piloto a E+1N+0 hacia Igualdad, siguiendo el núcleo. El resto del municipio queda como contexto. Conservar solares y conexiones viarias interiores. Las alertas OSM requieren contraste y el LiDAR disponible sigue sin alturas útiles.

## Historial previo

P3-41 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Se conservan todos los cambios previos sin commit ni publicación. El piloto jugable no ha cambiado en esta tarea.

- [Atlas completo](ATLAS.md) en work/atlas/index.html. Fuentes, hashes, siete GeoJSON, cuatro CSV y dos fondos aéreos locales. Generador tools/canaveral/atlas.py y visor tools/canaveral/atlas.html. Actualizados DATA_SOURCES, REFERENCES, STATUS, TASKS, DECISIONS y ROADMAP.
- Se ejecutaron work/geo/Scripts/python.exe tools/canaveral/atlas.py y la regeneración con --reuse. Con Node del entorno local, node work/atlas-test.cjs comprobó en Chrome 1120 × 690 y 390 × 844, buscador, sector, ortofotos y relieve. Sin prueba en terminal físico. Se verificaron las geometrías exportadas con Shapely.
- Próxima ampliación sugerida E+1N+0 hacia Igualdad desde el piloto. Confirmar las 19 referencias recientes con fachadas y cruces, comprobar la cobertura LiDAR más nueva y revisar los candidatos OSM antes de generar celdas. Las vistas que faltan están anotadas sin enviar. No introducir el atlas en Pages.

## Historial previo

P3-40 cerrada por Codex el 31/12/2026. Fin de la sesión programada de Delibes. Turno libre en develop, base 5c99e3ff. Trabajo local sin commit ni publicación. Conservar los cambios anteriores y archivos nuevos. No quedan tareas automáticas de esta sesión que retomar.

- Inicio ante Ferrokey a 1,8 m de la fachada mirando al bloque blanco. El archivo queda separado a unos 8 m. La velocidad máxima es 7 m/s, con precisión en la primera mitad del stick. Véanse tools/canaveral/shops.js y viewer.js.
- La revisión incluye los dos frentes de la avenida, comercios, cruces, mobiliario, aparcamiento, mediana, mapa y parcelas del piloto hasta Humildad y el extremo oriental. Diez comparativas locales en work/references/mappeo/hora.html. Las fotos y los visores de trabajo se quedan fuera del repositorio.
- Cierre sobre la última compilación local con Node de work/runtime/node_modules/node-win-x64/bin en PATH. node work/spawn336.cjs en Chrome comprobó 390 × 844 y 844 × 390, giro de cámara, marcador Inicio · Ferrokey, reinicio, entrada y salida del archivo y vuelta al paseo. npm.cmd test pasó 86/86. git diff --check sin errores. La emulación táctil no mide rendimiento en un móvil físico.
- Próxima sesión, previa autorización, revisar el fondo del pasaje entre promociones, la esquina de farmacia y los bloques orientales aproximados. Consultar REFERENCES.md para las vistas aplazadas, sin solicitudes activas. Medir tiempos de fotograma en móvil real. No publicar automáticamente.

## Historial previo

P3-39 cerrada por Codex. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. A partir de las 11:12 solo comprobar, cerrar el relevo y retirar la programación.

- tools/canaveral/delibes.js y avenue.js. El bloque blanco tiene nuevos huecos de ático, remates, cambios de altura, barandillas y laterales de vidrio. Se corrigió el solape con el volumen catastral tras la primera inspección en Chrome. En el bloque oscuro hay pares de ventanas separados por ladrillo crema, laterales vidriados y jardinera en la terraza. Referencias de las fotos propias, primera serie 1 y segunda serie 3 y 8. Altura y retranqueo aproximados.
- tools/canaveral/boulevard.js y pavement.js. Bolardos, guías podotáctiles de mediana y sumideros en el cruce entre la farmacia y el mercado. Se conservan las huellas y puntos de mapa. Queda por ajustar el fondo genérico visible por el pasaje entre promociones.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row339.cjs before y final, comparación en work/references/mappeo/miradores.html. node work/pass339.cjs final recorrió tres trayectos de 22 m con el stick emulado. node work/spawn336.cjs comprobó inicio, giro, mapa y archivo antes del último ajuste de cubierta y cruce. Índice local de diez comparativas en work/references/mappeo/hora.html. Usar work/runtime/node_modules/node-win-x64/bin en PATH.
- Siguiente comprobación de cierre en Chrome con node work/spawn336.cjs. No lanzar trabajo nuevo al terminar el plazo. Más adelante, cuando se autorice, revisar el fondo del pasaje y el lateral de farmacia, y medir en móvil físico.

## Historial previo

P3-38 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/shops.js, market.js y pavement.js. Banderolas de Ferrokey, Loterías y farmacia, cruz de puntos, rejilla sobre ladrillo oscuro y placa de la avenida. Guía podotáctil hacia la farmacia y herrajes, guías y focos del mercado. Dimensiones aproximadas según fotos propias. Revisar la cristalera genérica restante a la derecha de la farmacia antes de prolongar la esquina.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row338.cjs before y after, comparación en work/references/mappeo/farmacia.html. node work/spawn336.cjs comprobó giro, mapa, inicio y archivo antes del último ajuste de ladrillo y placa.
- Índice local de nueve comparativas en work/references/mappeo/hora.html. Vista de esquina anotada en REFERENCES.md sin enviar.
- P3-39 revisar el bloque blanco frente a Ferrokey, sus áticos, miradores y el encuentro con el bloque vecino según fotos propias. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-37 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/west-bank.js, boulevard.js y signals.js. Talud occidental aproximado en mapa y paseo, arbolado apoyado en la malla, vallado, señal de fin de acera bici, semáforos cortos y continuidad del aparcamiento. Sin barreras provisionales. Queda el corte de horizonte del piloto. Vista pendiente en REFERENCES.md.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row337.cjs before y final, comparación en work/references/mappeo/talud.html. node work/pass337.cjs final con 22 m de cruce, valla a 3 m y 22 m por la acera.
- P3-38 revisar el cruce ante la farmacia y el entorno de Casa Elías. Referencias de la esquina, dir1 pos001 a 004, dir2 pos049 a 053 y fotos propias. Mejorar bajos y equipamiento con pruebas táctiles. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-36 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/striped-blocks.js, fronts.js, boulevard.js y pavement.js. Dos frentes entre u 293 y 353 con puente, ático y retranqueo sobre 8,55 m, selección de acabados por caja completa de huella, aceras, paseo y pasos en u 344. Colores, balcones y huecos estimados. Vista más cercana a 275 m del centro, pendiente en REFERENCES.md.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row336.cjs before y after, comparación en work/references/mappeo/oriente.html. node work/pass336.cjs after con cinco recorridos de 27 m, node work/spawn336.cjs inicio Ferrokey, giro, mapa y retorno al archivo a 8 m.
- P3-37 volver al extremo occidental y completar señalización, pavimento, mobiliario y vegetación entre Alto del Esparragal y el límite. Revisar dir1 pos064 a 067 y dir2 pos012 a 013 a 300° y 330°, comparar fechas. En u -168 hay pasos y poco margen (±256 m mundiales). Evitar barreras de obra temporales sin confirmar. Después revisar el cruce ante la farmacia y el entorno de Casa Elías. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-35 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/boulevard.js y pavement.js. Despejados cruces de José Escobar y Humildad. El mobiliario y los coches respetan la anchura del rebaje y sus alas. Guías táctiles, bolardos y pintura compartida con el mapa. En u 126 no hay paso registrado, se prolonga la mediana. En u 222 tres bordillos sin rebaje en origen anotados en REFERENCES.md.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row335.cjs before y final. Comparación en work/references/mappeo/cruces.html. node work/pass335.cjs after con cinco recorridos de 27 m sin colisiones.
- P3-36 seguir bloques u 293 a 353. Hay hendidura de 10 m a partir de u 323,91 en el sur y entrante central al norte. Respetar los pasos de u 344,25 y 344,89. La avenida se desvía ligeramente hacia v positiva. Verificar límites de mapa ±256 m en coordenadas mundiales. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-34 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/striped-blocks.js, fronts.js y boulevard.js. Ambos frentes tras Humildad entre u 213 y 278, cuatro salientes de 75 cm, bloque escalonado a tres alturas, aceras, estacionamiento, mediana y carriles. Vista más próxima al centro a 196 m. Colores, terrazas, carpinterías, bajos y mobiliario provisionales, petición diferida en REFERENCES.md.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row334.cjs before y after, node work/final334.cjs final para ver el mapa y corregir ventanas espurias en jambas estrechas. Comparación en work/references/mappeo/humildad.html. Cámaras simuladas. node work/pass334.cjs after con 15 m en ambas aceras y mediana, 2 m hasta el saliente.
- P3-35 revisar primero cruces u 126 y 204, pintura, paso y mobiliario, luego bloques u 293 a 353. Hay hendidura de 10 m a partir de u 323,91 en el sur y entrante central al norte. Verificar límites de mapa. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-33 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/striped-blocks.js, avenue.js, fronts.js y boulevard.js. Dos bloques entre u 136 y 195 con áticos, tres entrantes del frente sur, dos aceras, paseo, bancos, setos, papeleras, árboles, coches y marcas en el mapa. Dir2 pos050 h120 y dir1 pos003 h150 muestran vistas oblicuas. Huecos, bajos, mobiliario y terrazas estimados. Falta frontal en REFERENCES.md.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome con node work/row333.cjs before y after, node work/final333.cjs final para ver el mapa y las uniones corregidas. Comparación en work/references/mappeo/franjas.html. Cámaras simuladas, el pin del mapa sigue la cámara de prueba. node work/pass333.cjs after con 15 m en ambas aceras y mediana, 3 m hasta el zócalo.
- P3-34 siguientes dos bloques u 213 a 278 con planta superior y cuerpos salientes. Comprobar vistas lejanas y huellas, sin inventar comercios. Revisar después los cruces en u 126 y 204, pintura, paso y mobiliario. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-32 cerrada. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Seguir avanzando al acabar cada tramo.

- tools/canaveral/avenue.js, boulevard.js y fronts.js. Pasaje Galerna–Nine con adoquines compartidos con mapa, dos drenajes, cierres y luz urbana. Frente y lateral del bloque claro de José Escobar, huecos en esquina, zócalo, arbolado, bancos, setos, coches y marcas de carril. El reparto de persianas, las alturas y los huecos bajos son aproximados. Vista pendiente en REFERENCES.md.
- node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. Chrome local con node work/row330.cjs before y after, comparación en work/references/mappeo/pasaje.html y node work/pass330.cjs after con 15 m por pasaje, 2 m hasta valla y 15 m por acera.
- P3-31 en tools/canaveral/viewer.js. Máximo de 7 m/s, primera mitad del stick sin cambios. node tools/canaveral/preview.mjs y npm.cmd run build:canaveral correctos, npm.cmd test 86/86. node work/pass331.cjs en Chrome durante 2,1 s por recorrido. Máximo 15 m, medio 4 m y valla 2 m. Sin publicación.
- P3-32 en tools/canaveral/{shops.js,fronts.js,preview.mjs,viewer.js,boulevard.js}. Inicio a 1,8 m de la fachada de Ferrokey mirando a la acera opuesta. Árbol y coche desplazados para despejar el eje. Salida del archivo independiente. Ambos builds locales y npm.cmd test 86/86. node work/spawn332.cjs verifica en Chrome el giro, el mapa, Inicio y el retorno a 8 m. Sustituye la prueba de giro que asumía Entrar al iniciar. Sin publicar.
- P3-33 siguiente bloque a franjas blancas y oscuras de la acera opuesta, u 136,36 a 195,45 y v -1,64 a -28,11. Referencia dir2 pos049 h120 y dir1 pos003 h150. Entre u 48 y 130 hay obra en las vistas antiguas y falta huella. Evitar inventar. Seguir después al bloque tras el claro. Usar work/runtime/node_modules/node-win-x64/bin en PATH.

## Historial previo

P3-28 y P3-29 cerradas. Turno libre en develop desde 5c99e3ff. Cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid. Al acabar un edificio seguir con el siguiente y el espacio público.

- tools/canaveral/preview.mjs, boulevard.js y quality.js reutilizan la marquesina de Volta, con cartel local, embarque libre y soporte persistente a distancia. fronts.js, shops.js y viewer.js ajustan Galerna y añaden seis puntos al mapa.
- node tools/canaveral/preview.mjs, npm.cmd run build:canaveral, npm.cmd test (86), node --test tools/canaveral/quality.test.js (1). Chrome local con node work/row328.cjs final, node work/pass328.cjs final y node work/rotate324.cjs. Seis vistas, paso y colisión, giro y retorno del mapa.
- P3-29 en tools/canaveral/avenue.js y boulevard.js. Seis bandas, zócalo de ladrillo, paseo, jardín con malla y árboles. Revisado dir2 pos010 30° y 60°. Profundidad aproximada. Comparación local en work/references/mappeo/parada.html. Repetidos ambos builds locales y npm.cmd test (86). Chrome con node work/row328.cjs garden y node work/pass329.cjs garden, paso 15 m y valla 2 m.
- Siguiente P3-30 pasaje entre Galerna y Nine, u de -51 a -31, v de -2 a -27. Revisar suelo y vallas con las fotos propias del segundo lote 4 a 6 y dir2. Después avanzar al bloque claro más allá de Casa Elías. Usar work/runtime/node_modules/node-win-x64/bin en PATH. Mantener el avance consecutivo hasta las 11:15. Peticiones aplazadas en REFERENCES.md.

## Historial previo

P3-27 cerrada en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Hora autorizada del 31/12/2026 hasta las 11:15 de Madrid.

- tools/canaveral/avenue.js, fronts.js y boulevard.js. Corregida la mezcla del remate rojo con el bloque blanco de Nine Fitness. Seis bandas de ventanas, ático retranqueado, bajos, ventilación, escaparates, marcador del gimnasio, arbolado y bancos. Posiciones aproximadas y local decorativo. Se preserva el panel amarillo de las fotos propias. Actualizados STATUS, TASKS, ROADMAP, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y npm run build:canaveral correctos. node work/gym327.cjs final para las siete vistas en Chrome, comparación local en work/references/mappeo/nine.html. node work/pass327.cjs final, avance de 15 m por acera, parada a 3 m frente a la puerta y 1 m ante el banco. node --test tools/canaveral/quality.test.js y npm test correctos (1 y 86). Scripts y referencias en work solo locales.
- Siguiente turno P3-28, parada de autobús junto al extremo occidental de Nine Fitness. Contrastar vistas del final del bajo con src/models/parada_bus.js y el empaquetado de mobiliario de preview.mjs. Adaptar a Madrid sin carteles de Barcelona. Sigue habiendo coches sobre la zona de parada. Después completar el pasaje peatonal y revisar comercios de Galerna. Mantener el registro diferido en REFERENCES. No lanzar capturas ni publicar.

## Historial previo

P3-26 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar.

- REQ-20261231-001 completada con reutilización de las 24 vistas del nodo existente a 23,6 m. La obra de diciembre de 2023 no resuelve el lateral terminado. Ver [registro para próximas pasadas](REFERENCES.md). Anotar allí las vistas pendientes y seguir con material disponible. No se enviaron peticiones.
- tools/canaveral/pavement.js, boulevard.js y signals.js. Bandas táctiles hacia el jardín y Casa Elías, acceso de tierra, farola doble, armarios, registros, papelera y dos postes con repetidores. Posiciones aproximadas y ciclo simulado de 36 s. Se conserva el bordillo sin rebaje en el lado de Delibes que el generador descartó. Actualizados REFERENCES, STATUS, TASKS, ROADMAP, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y npm run build:canaveral correctos. node work/cross326.cjs final para las siete vistas en Chrome, comparación privada en work/references/mappeo/cruce.html. node work/pass326.cjs final, avance de 15 m por ambos pasos y parada a 1 m frente al armario. node work/rotate324.cjs confirmó cuatro tamaños, interior y reanudación a 7 m. Pruebas y capturas de Chrome locales. Verificados los dos postes cada 100 ms de un ciclo con signals().update, un color por cabezal y al menos una dirección en rojo. node --test tools/canaveral/quality.test.js y npm test correctos (1 y 86).
- Siguiente propuesta, comparar los bajos y el lateral de Nine Fitness desde la acera opuesta con las fotos propias y revisar la transición de los materiales genéricos. Pendiente validar en teléfono real.

## Historial previo

P3-25 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar.

- tools/canaveral/avenue.js, boulevard.js, planting.js y viewer.js. Lateral de Seven, ensanche, estacionamiento y jardín en Alto del Esparragal. Flechas originales de Volta, superficies compartidas con ambos mapas y altura de paso en el ensanche. Dimensiones de mobiliario, ajardinamiento y marcas estimadas. Véase [referencias](REFERENCES.md). Comparación privada en work/references/mappeo/esquina.html. Actualizados STATUS, TASKS, ROADMAP, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y npm run build:canaveral correctos. node work/inspect325.cjs final y node work/west325.cjs final para la comparación en Chrome. node work/pass325.cjs final, avance de 15 m por acera y ensanche, 11 m hacia el seto. node work/rotate324.cjs confirmó cuatro tamaños, interior y reanudación a 7 m. Scripts y capturas locales. node --test tools/canaveral/quality.test.js y npm test correctos (1 y 86).
- Siguiente propuesta, comprobar el encuentro de pavimento táctil y camino de tierra, ajustar zonas verdes y completar el cruce con referencias laterales. Revisar ../MappeoBarrio/requests/REQ-20261231-001.json (Casa Elías, pendiente). Sigue faltando validar en teléfono real.

## Historial previo

P3-24 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios previos conservados, sin push ni despliegue. Siguiente paso propuesto, verificar Safari y Android físicos y revisar la solicitud lateral de P3-23 al recibirla.

- tools/canaveral/viewer.js, preview.mjs y avenue.js. Giro, tamaños táctiles, marcador de posición y etiquetas de comercios en vistas de mapa. Etiquetas filtradas por escala y separación. La cartografía de base sigue siendo la del piloto. Actualizados PILOT, STATUS, TASKS, ROADMAP, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y npm run build:canaveral regeneran las dos salidas locales. node --test tools/canaveral/quality.test.js y npm test correctos (1 y 86). node work/rotate324.cjs local en Chrome táctil emulado, 390×844, 844×390, 568×280 y 568×320. Giro en paseo, interior, plano norte y mapa. Al girar con el stick pulsado se detuvo a 7 m y tras Continuar conservó los 7 m. Capturas locales work/canaveral/*324.png.

## Historial previo

P3-23 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Trabajo local sin push ni despliegue. Conservados los cambios anteriores.

- tools/canaveral/avenue.js y boulevard.js. Bajos de Redpiso a Seven, toldos, acera, mesas, arbolado, plazas en línea y drenaje. Base de Volta, materiales del piloto y colisiones en coordenadas de la calle. Estimados los anchos, la posición de las mesas y el reparto de los sumideros. Escaparates decorativos. Ver [coordinación](COORDINATION.md) para el presupuesto de Pages.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node --test tools/canaveral/quality.test.js y npm test correctos (1 y 86). En Chrome local, node work/inspect323.cjs final y comparativa de seis vistas en work/references/mappeo/delibes.html. Usar el [visor privado](REFERENCES.md) para recuperar los originales. Altura y campo de visión aproximados.
- node work/pass323.cjs verify en Chrome táctil. A lo largo de la acera desde (-90,52) se avanzan 15 m hacia X negativa. Hacia el escaparate desde (-83.8,51) se frena a 3 m tras corregir el paso por el cristal. Hacia la mesa desde (-82.8,52.8) a 2 m. node work/return317.cjs confirma Ultra y entrada y salida del interior de prueba. Scripts en work locales. Falta móvil físico.
- Revisar ../MappeoBarrio/requests/REQ-20261231-001.json (pendiente). Se pidió una posición lateral porque la toma frontal de Casa Elías de diciembre de 2023 muestra obras. Comprobar fecha y esquina antes de modelar. Revisar también el final del aparcamiento y la continuidad del pavimento hacia el cruce.

## Historial previo

P3-22 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente propuesta, revisar el extremo de Casa Elías y Redpiso mediante el [visor privado](REFERENCES.md).

- tools/canaveral/references.py, references.html y test_references.py. Tres manifiestos v2, 3456 tomas y 142 nodos únicos. 2448 tomas de 100 nodos dentro de los 512 m de lado. 17 primeras parcelas según rumbo. Estas cifras miden cobertura potencial, no edificios validados. Sin solicitudes nuevas.
- tools/canaveral/delibes.js, market.js, viewer.js y boulevard.js. Cuatro plantas de miradores sobre terraza, dos ejes laterales de cinco alturas, lamas, paños, esquina, cerramiento con colisión y tres árboles. Sin alterar Catastro. Actualizados REFERENCES, ROADMAP, DECISIONS, STATUS, TASKS y HANDOFF.
- Comando de importación en REFERENCES. work/geo/Scripts/python.exe tools/canaveral/test_references.py pasó dos pruebas. node work/refs322.cjs verificó filtros e imagen en Chrome. work/references/mappeo/comparison.html relaciona cinco pares antes/después con sus referencias locales y la parcela. Las posiciones y ángulos proceden del manifiesto. Campo visual, cota de cámara y dimensiones aproximados. La fecha visible se revisa manualmente.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect322.cjs final, node work/pass322.cjs check y node work/return317.cjs en Chrome. Paso libre de 15 m, parada a 3 m contra el murete, entrada y vuelta táctiles correctas. node --test tools/canaveral/quality.test.js y npm test (86 pruebas) correctos. Scripts y evidencias en work solo locales. Pendiente validar en teléfono real.

## Historial previo

P3-21 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cola nocturna completa. Cambios locales previos conservados, sin commit ni publicación. Siguiente paso recomendado cuando se autorice, medir en teléfono físico y validar las fachadas con las referencias GPS disponibles.

## Noche del 30 al 31 de diciembre de 2026

- P3-13 a P3-17. Arbolado, setos y luminarias. Bloque blanco con Casa Elías, acceso, toldos y miradores. Redpiso con laterales y pérgola. Cinco escaparates del 25 y acceso al archivo conservado.
- P3-18 a P3-20. Alcorques, bolardos y papeleras. Marcas de carril, 49 cruces y bordillos. Iluminación indirecta aproximada y contacto de zócalos con el suelo.
- P3-21. tools/canaveral/quality.js filtra coches, árboles, setos, farolas y mobiliario por la esfera de cada instancia al cambiar la cámara. planting.js identifica los lotes. viewer.js entrega la cámara y la escena. quality.test.js comprueba rotación, colores, sombras y vuelta al mapa. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.

### Coste por fotograma estable

Chrome táctil con SwiftShader, escala de dispositivo 2 y ventana de 844 × 390 o 390 × 844. Medidas de renderer.info.render tras estabilizar la escena, excluyendo la generación inicial de sombras. Antes y después se refieren solo a P3-21.

| Vista | Triángulos antes | Después | Llamadas antes | Después |
| --- | ---: | ---: | ---: | ---: |
| Inicio Bajo | 332 777 | 128 535 | 389 | 381 |
| Inicio Medio | 381 925 | 157 115 | 392 | 385 |
| Inicio Alto | 436 991 | 190 711 | 392 | 384 |
| Inicio Ultra | 538 731 | 228 979 | 394 | 382 |
| Vertical Ultra | 529 692 | 105 116 | 242 | 226 |
| Esquina Redpiso vertical Ultra | 589 378 | 43 636 | 81 | 61 |

- En Ultra, 328 geometrías y 25 texturas registradas en ambos casos. El HTML de Pages ocupa 4 514 666 bytes sin comprimir. Estas cifras no miden memoria GPU, FPS ni temperatura del teléfono. La reducción de triángulos no implica un aumento proporcional de FPS. Quedan muchas llamadas y el coste de los materiales por píxel.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/bench321.cjs after sobre copia instrumentada, work/geo/Scripts/python.exe work/compare321.py sin diferencias RGB en siete pares de work/canaveral/{ultra,tier0,tier1,tier2,tier3,portrait,corner}321{before,after}.png. Mediciones locales en work/before321.txt y work/after321.txt.
- node work/map321.cjs confirmó vuelta al mapa y perfiles Bajo y Ultra. node work/pass318.cjs check321 confirmó 15 m por el paso y 3 m contra el bolardo. node work/return317.cjs verificó entrada y vuelta táctiles. node --test tools/canaveral/quality.test.js y npm test (86 pruebas) correctos. Scripts de work solo locales.
- Alturas, retornos y distribución comercial aproximados. Solo es accesible el archivo de prueba. No se han publicado datos ni fotos. Los cambios anteriores sin commit se detallan por hito a continuación y se pueden inventariar con git status -sbuall.

## Historial previo

P3-20 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente turno P3-21, punto 9 de [la cola](ROADMAP.md). Revisar esquinas, móvil, perfiles y LOD. Medir coste, corregir regresiones, resumir la noche y cerrar la programación al completar la cola.

- tools/canaveral/daylight.js estima cielo visible y rebote de acera sobre fachadas. Combina altura de cubiertas y huella de planta baja en canales separados. viewer.js aporta cotas y geometría personalizada. fronts.js extiende la iluminación a comercios y fachadas genéricas. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect320.cjs after, Chrome táctil a 920 × 480. Comparar work/canaveral/{white,base,corner,side,shop}320{before,after}.png. work/geo/Scripts/python.exe work/measure320.py obtuvo máximos RGB 226/221/216 en el recorte central del bloque blanco, sin saturación, y bajó la media roja de 154,71 a 149,68 en la acera junto al zócalo. node work/return317.cjs verificó Ultra y entrada y vuelta táctiles. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- Aproximación estática con resolución de 50 cm por texel, sin rebotes múltiples. Falta medir el coste de los muestreos en móvil real.

## Historial previo

P3-19 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente turno P3-20, punto 8 de [la cola](ROADMAP.md). Revisar luz indirecta y contacto de edificios en daylight.js, preservando el detalle de los blancos.

- src/road/flat-paint.js nuevo comparte geometría con src/road/paint.js, que conserva su proyección sobre relieve. tools/canaveral/markings.js nuevo aplica desgaste y juntas sobre aK. viewer.js y boulevard.js sustituyen las cajas por pintura plana agrupada. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect319.cjs after, Chrome táctil a 920 × 480. Comparar work/canaveral/{stone,lane,paint,cross,walk}319{before,after}.png. node work/check319.mjs comprobó 49 cruces con 476 franjas y 64 marcas de carril en cuatro lotes, sin muestras en aceras. También construyó una marca con Paint y relieve. node work/pass318.cjs check319 confirmó paso de 15 m y colisión a 3 m. node work/return317.cjs verificó Ultra y entrada y vuelta táctiles. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- Espaciado de carriles estimado según la calzada y las plazas de aparcamiento. El muestreo de aceras no equivale a recorte geométrico exacto. Falta prueba en móvil físico.

## Historial previo

P3-18 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente turno P3-19, punto 7 de [la cola](ROADMAP.md). Revisar marcas de carril, desgaste y juntas de bordillo. Comprobar el rebaje y el paso de la farmacia cerca de X local 20,7.

- tools/canaveral/preview.mjs compila banc_fusta, paperera y pilona en dos niveles. viewer.js entrega los paquetes y los lados de los cruces a boulevard.js. quality.js comparte el criterio de distancia entre los tres modelos. Añadidos 23 alcorques, cuatro papeleras y dos bolardos. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/points318.mjs identifica los rebajes. node work/inspect318.cjs after, Chrome táctil a 920 × 480. Comparar work/canaveral/{pit,bin,cross,walk}318{before,after}.png. node work/pass318.cjs check recorrió 15 m por el centro del cruce frente a 3 m contra el bolardo, y mostró el perfil Bajo a 10 m. node work/return317.cjs verificó Ultra y entrada y vuelta táctiles. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- Modelos y distribución aproximados según las fotos. El HTML de Pages local creció de 4 329 823 a 4 507 466 bytes sin compresión. Falta medir en móvil real.

## Historial previo

P3-17 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente turno P3-18, punto 6 de [la cola](ROADMAP.md). Alcorques, bolardos y papeleras con modelos de Volta donde haya evidencia y paso libre.

- tools/canaveral/shops.js nuevo y fronts.js. Cinco frentes, lamas, carpinterías, toldos y expositores. Corregida puerta pintada desplazada de Megafruta. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect317.cjs after, Chrome táctil a 920 × 480. Comparar work/canaveral/{ferro,lot,fruit,street}317{before,after}.png. node work/return317.cjs verificó Ultra y entrada y vuelta táctiles a 844 × 390. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- Alturas, anchuras y expositores aproximados. Solo se entra a la sala de prueba. Falta medir memoria y rendimiento en móvil real.

## Historial previo

P3-16 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente turno P3-17, punto 5 de [la cola](ROADMAP.md). Revisar Ferrokey y los comercios del 25 sin obstaculizar la entrada al archivo.

- tools/canaveral/avenue.js. Continuidad del zócalo y las esquinas de Redpiso, seis miradores alineados con las celdas, terraza doble y pérgola. No se altera la colisión catastral. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect316.cjs final y node work/edge316.cjs final, Chrome táctil a 920 × 480. Comparar work/canaveral/{left,right,roof,across,close}316{before,final}.png. node work/check311.cjs confirmó Ultra y entrada. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- Estimados los laterales, escaparates, detalles de cubierta y persianas. Pendientes fotos laterales de cerca y validación física en móvil.

## Historial previo

P3-15 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente P3-16, punto 4 de [la cola](ROADMAP.md). Revisar ambos extremos de Redpiso y geometría de cubierta.

- tools/canaveral/daylight.js, delibes.js y avenue.js. Intersección de rayos con estancias virtuales, cortinas y reflejos en los miradores abiertos. No son interiores reales ni transitables. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect315.cjs final para Chrome táctil a 920 × 480. Comparar work/canaveral/{bay,angle,front,access}315{before,final}.png. El portal conserva captura idéntica. red315final.png muestra Redpiso a 10 m. node work/check311.cjs confirmó Ultra y entrada. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- Pendiente rendimiento físico y revisión de iluminación a distancia. Ventanas ordinarias siguen con reflejos simples.

## Historial previo

P3-14 cerrada por Codex en develop desde 5c99e3ff. Turno libre, cambios previos conservados sin publicar. Siguiente turno P3-15, punto 3 de [la cola](ROADMAP.md). Dar profundidad a los miradores sin perder reflejos ni aplicar habitaciones a la barandilla o al acceso de planta baja.

- tools/canaveral/market.js y delibes.js. Zócalo, escaparate de Casa Elías, marcos, rejillas, portal visual y dos toldos sobre la terraza. Geometría estimada. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. node work/inspect314.cjs final para Chrome táctil a 920 × 480. Comparar work/canaveral/{shop,access,front}314{before,final}.png. Coordenadas locales de comercio y portal (22,28 y −16,2 en X, ambos Z 49,8), a unos 5 m. Frente a 55 m desde el inicio. node work/check311.cjs confirmó Ultra y entrada. node --test tools/canaveral/quality.test.js pasó y npm test pasó 86 pruebas. Scripts de work solo locales.
- El interior comercial es una ilustración procedural fija. Pendientes medidas, comprobación en teléfono y fotos frontales próximas.

## Historial previo

P3-13 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios locales previos conservados y sin publicación. Próximo turno de Codex, punto 2 de [cola nocturna](ROADMAP.md), planta baja del bloque blanco. Reservar P3-14. N-01 sigue pausada.

- tools/canaveral/planting.js, boulevard.js, viewer.js, preview.mjs y quality.js. Árboles con dos niveles, setos y farolas. Actualizados ROADMAP, STATUS, TASKS, DECISIONS y HANDOFF.
- node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos, npm test 86 y node --test tools/canaveral/quality.test.js 1 correctos. node work/check311.cjs y node work/inspect312.cjs en esta copia para Chrome táctil, entrada y capturas. work/canaveral/bulevar313.png es la referencia desde la mediana. Conservarla al comparar cambios. Los scripts de work son auxiliares locales.
- Pendiente rendimiento real, tipología y posición de árboles y farolas. El horario depende de que Codex se ejecute en el equipo. Consultar el tablero antes de editar.

## Historial previo

P3-12 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Sin commit ni publicación. Conservar cambios locales anteriores de P3-11 y OpenCode, N-01 pausada. Los apuntes de hitos inferiores son históricos.

- [Referencias](REFERENCES.md). tools/canaveral/references.py, references.html y test_references.py. pillow-heif 1.9.0 instalado en work/geo. Inventario local vacío, originales pendientes. Prueba sintética JPEG correcta, HEIC temporal con seis candidatos seleccionables en Chrome. Reejecutar al recibir fotos.
- src/ground.js y src/road/kerb.js comparten lectura de cruces y rampas. tools/canaveral/viewer.js, pavement.js, boulevard.js, preview.mjs y quality.js. Las celdas contienen 75 líneas de bordillo y 77 lados marcados para rampa. La cámara interpola los triángulos. Comprobación sintética de calzada a acera en metros 0 / 0,019 / 0,069 / 0,119 / 0,12. El material táctil es una aproximación. Bancos instanciados en posiciones estimadas.
- npm test (86), node --test tools/canaveral/quality.test.js (1), node tools/canaveral/preview.mjs y node tools/canaveral/preview.mjs --pages correctos. Chrome táctil simulado, Ultra y entrada correctos. Capturas locales work/canaveral/bench312.png y ramp312.png desde copia de prueba con inicio X −111,21 Z −44,18 y X −76,08 Z −41,14. Pendiente comprobar cotas de mobiliario y rebajes de otras calles, GPS real y rendimiento físico.
- Actualizados STATUS, TASKS, DECISIONS y ROADMAP. Próximo paso, contrastar las fotos originales con la primera manzana y corregir ubicaciones antes de extender el mobiliario.

## Historial de P3-11 y P3-12

P3-11 cerrada por Codex en develop desde 5c99e3ff. Turno libre. Cambios locales sin commit ni publicación. N-01 sigue pausada con 0 de 22 fichas. Se conservan los cambios previos de OpenCode y la preparación nocturna.

- src/road/index.js y stone.js permiten inyectar el destino de las texturas y compilar solo los materiales locales. El visor ya no solicita districts.json.
- tools/canaveral/daylight.js, viewer.js, delibes.js, preview.mjs, quality.js y quality.test.js. Ultra inicial, asfalto y hormigón, alturas para sombras de proximidad y reflejos, orientación de cámara y ventanas retranqueadas.
- Documentos modificados en docs/project, ROADMAP, DECISIONS, STATUS, TASKS y HANDOFF.
- En la raíz, npm test (86), node --test tools/canaveral/quality.test.js (1), node tools/canaveral/preview.mjs y npm run build:canaveral correctos. Chrome táctil 844 × 390 con WebGL por software. Ver work/canaveral/p311.png desde inicio, giro y Entrar hasta Volver a la avenida. upper311.png usa una copia de prueba con cámara desplazada X −23 y Z +34 m y giro hacia arriba.
- Pendiente validar en móvil real y revisar zócalo, miradores, interiores simulados y esquinas. No hay equivalencia visual completa con Volta ni mediciones de FPS en teléfono.

## Relevo previo

Cierre de jornada por OpenCode el 30 de diciembre de 2026 a las 22:33 +01:00. Base: rama develop, HEAD 5c99e3ff, sin commits nuevos. Turno libre: N-01 liberada como Pausada; el subagente `nocturno` (sesión `ses_4bb1612efffemjW83788489662`) no acepta interrupción, no dejó informe ni fichas (0 de 22) y no hay ejecución nocturna en curso. Siguiente paso: reanudar [N-01](../research/TURNO.md) o resolver P0-09.

## Archivos y comprobaciones

Preparados por N-00 y aún sin commit: `.opencode/agents/nocturno.md` y `docs/research/{TURNO.md,NIGHTLY_REPORT.md,parcelas.csv,control.mjs}`. Modificados: `docs/project/{TASKS,STATUS,HANDOFF,ENVIRONMENT}.md`. `node docs/research/control.mjs` muestra HEAD 5c99e3ff, los cambios locales esperados, ninguna fila En curso, 0 de 22 fichas válidas y sin `docs/research/STOP`. `git diff --check` sin avisos. No hay pruebas de juego: solo documentación y coordinación.

## Pendientes

- P0-09: configurar búsqueda web (diagnóstico y procedimiento abajo).
- P0-07: elegir dispositivo.
- N-01: pausada sin fichas; probar permisos de OpenCode antes de reintentar.
- P3-05: prueba en móvil físico.
- Riesgo: el subagente `nocturno` no llegó a escribir la hora inicial en el informe ni ninguna ficha.

## Búsqueda web y verificación de lectura

Comprobación de lectura desde OpenCode (P0-03 Hecha): el resumen de solo lectura coincide con Git (rama `develop`, HEAD 5c99e3ff) y con el relevo (N-00 cerrada por Codex; `.opencode/` y `docs/research/` sin rastrear; cambios locales en HANDOFF, STATUS y TASKS).

Diagnóstico del websearch en OpenCode Desktop (turno OpenCode, sin cambios en el juego). `websearch` cancelaba ("Web search cancelled") porque ningún proveedor estaba configurado ni autenticado: el config global `C:\Users\edu\.config\opencode\opencode.jsonc` no tiene sección `websearch`, así que se usa el proveedor por defecto `claude-agent`, que exige un Claude Agent conectado. No hay Claude Code (sin `claude` en PATH, sin `.claude`), `opencode-cli auth list` vacío y sin claves EXA/FIRECRAWL/PARALLEL/TAVILY/TINYFISH en entorno ni auth. Servidor en `http://127.0.0.1:28894` (Basic auth con la `password` de `C:\Users\edu\.local\state\opencode\service.json`). Arreglo pendiente (P0-09): sacar una clave (Tavily recomendada, capa gratuita) o conectar Claude Agent, añadir `"websearch": { "provider": "..." }` al config global más la credencial, reiniciar el servidor y probar.

Procedimiento P0-09 confirmado contra la documentación oficial (https://opencode.ai/docs/websearch). Opciones concretas: (a) Tavily — clave `TAVILY_API_KEY`, conexión con `/connect` en TUI o variable de entorno antes de arrancar, y `"websearch": { "provider": "tavily" }` en `C:\Users\edu\.config\opencode\opencode.jsonc`; (b) Claude Agent — sin clave, usa el WebSearch de Claude Code, consume plan de Claude y las búsquedas las ejecuta Haiku; basta `"websearch": { "provider": "claude-agent" }`. Alternativa: `"random"` con failover automático (rate limit → cooldown Retry-After o 60 s; cuota agotada → 15 min; un proveedor elegido directamente nunca hace failover). Hay además Exa, Firecrawl, Parallel, Tinyfish (opcional) y Perplexity (requiere clave propia). Permiso: acción `websearch`. Desactivar: `"websearch": false`. Pasos: credencial → sección `websearch` en el config global → reiniciar el servidor → probar `websearch`.

N-01 se delegó al agente `nocturno` (sesión `ses_4bb1612efffemjW83788489662`) con el prompt de [TURNO](../research/TURNO.md). Al cerrar la jornada no había informe en [NIGHTLY_REPORT](../research/NIGHTLY_REPORT.md) ni fichas; la interrupción de la sesión falló y la reserva se liberó como Pausada. Al reanudar, partir de [TURNO](../research/TURNO.md).

## Contexto gráfico anterior

P3-10 cerrada por Codex en develop desde 8266c9ba. Turno libre. Pages sigue develop. Revisar git status y git log -1.

tools/canaveral/quality.js y quality.test.js, boulevard.js, daylight.js, preview.mjs y viewer.js. Mapa → Gráficos. Ver [perfiles y límites](PERFORMANCE.md), [decisiones](DECISIONS.md) y [estado](STATUS.md).

Pasaron npm test (86), node --test tools/canaveral/quality.test.js, compilación local y Pages y pruebas de Chrome táctil. Selección de cinco opciones y persistencia a doble densidad, giro, entrada, secreto, mapa y reinicio a triple densidad. Captura de detalle en work/canaveral/coche.png. Corregido desbordamiento del lienzo en pantallas densas. La adaptación se verificó con tiempos simulados. Falta comparar rendimiento en teléfono físico (P3-05), revisar transiciones y consumo de Ultra antes de optimizar.

P3-12 en curso por Codex en 5c99e3ff. Preservar cambios locales anteriores. Siguiente paso, inventario de fotos y contraste con el piloto.

P3-12 hito GPS. tools/canaveral/references.py y references.html generan work/references/review.html. work/geo/Scripts/python.exe tools/canaveral/test_references.py pasa con GPS sintético. Cero originales presentes. Siguiente paso, reutilizar Kerbs y cutRamps.

P3-12 hito viario. src/ground.js comparte crossOf y rampTiles desde src/road/kerb.js. viewer.js aplica los rebajes y boulevard.js usa el banco banc_fusta compilado en preview.mjs, con dos niveles en quality.js. node tools/canaveral/preview.mjs --pages y acceso táctil correctos. Pendiente comprobar cotas y plano local.
\


P3-44. Primera pasada en imperio.js, avenue.js, fronts.js y viewer.js. Seis vistas de Chrome revisadas. Atlas regenerado con atlas.py --reuse y capa fotos en atlas.html. Revisar recorte oeste y mobiliario antes de cerrar.

P3-47 en curso. Separar bloque y caras por evidencia, probar el vial y mejorar la escena local.

P3-47, hito 1. survey.json y striped-wing.js usan Front.at de Volta, sin selección de tipología. Primeras vistas de Chrome con node work/row346.cjs first. Sigue contraste con atlas y luz.

P3-47, hito 2. Atlas y tres comparativas locales con compare.mjs. Ajustados luz, cercado, coche y acceso. Contexto de MDT y Catastro separado de la zona transitable. Pendiente validación final.
