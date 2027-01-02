# Último relevo

## PUB-05 · Coordinación · Preparación de la entrega del 02/01/2027

Base dc874e5b en develop. Reunir P3-89 y P3-90 en una entrega, incluido el mapa de luz de las 14 salas. Conservar en local el vídeo, las capturas, el comparador y las fotos privadas. Verificar el JavaScript servido por Pages y la visita a Ferrokey, Galerna y Caprichos tras el envío a GitHub.

## P3-90 · Coordinación · Integrado en local sobre P3-89 · 02/01/2027

Turno libre. Rama develop, base dc874e5b. Sin commit ni publicación. Se conservan el cierre de PUB-04 y los cambios de P3-89. Documentos en docs/project, STATUS, TASKS, HANDOFF, ROADMAP, DECISIONS, INTERIORES, PILOT y MEDICION.

En tools/canaveral se han modificado avenue.js, shops.js, hardware-room.js, shop-visit.js, preview.mjs y viewer.js. Archivos nuevos acumulados de P3-89 y P3-90, shop-props.js, hand-tools.js, dining.js, retail-props.js, equipment.js, shop-layout.js, shop-print.js, room-surfaces.js, bake-shops.mjs y data/runtime/room-light.webp. El mapa definitivo de 97 268 bytes acompaña al código. [Regeneración](INTERIORES.md) al cambiar muebles fijos.

[Medición y comandos](MEDICION.md). Dos compilaciones, 10 pruebas del barrio y las ventanas, cruce de los 14 locales, prueba de pantalla táctil en Ferrokey y Loterías, serie diurna y nocturna con cambios de perspectiva y comparación en la Thor. En Ultra se midieron 56,48 FPS en Delibes y 57,94 en los 14 escaparates. Aumenta el tiempo hasta visor listo. Comprobados HTTP 200 y contenido idéntico a la compilación con `node tools/canaveral/local.mjs --pages --gzip`.

[Visita](PILOT.md), vídeo en `work/results/p90/paseo.mp4` y comparador en `work/results/p90/index.html`, probado en dos anchos. Para retomar, seguir el [plan](ROADMAP.md). Contrastar el surtido y la disposición con fotos propias. En NA2 queda el pico de unos 209 ms del pasaje. Las fachadas, aceras, personas y vehículos no cambian en esta entrega.

## P3-89 · Coordinación · Integrado en local sobre dc874e5b · 02/01/2027

Turno libre. En develop, sin commit ni publicación de esta revisión. Se conservan las cinco modificaciones de cierre de PUB-04. Se han actualizado STATUS, TASKS, HANDOFF, ROADMAP, DECISIONS, INTERIORES, PILOT y MEDICION en docs/project. En tools/canaveral se han modificado hardware-room.js y shop-visit.js. Archivos nuevos que deben acompañarlos en una futura integración, shop-props.js, hand-tools.js, dining.js, retail-props.js y equipment.js.

Los 14 locales incorporan detalle por actividad. Se revisaron las bandas entre lámparas, la geometría de las etiquetas de envases, el coste de las bandejas de pan y los dos lados de las góndolas de Ferrokey. La división con Loterías y el movimiento de las cámaras se mantienen. [Guía de visita](PILOT.md) y comparador privado en `work/results/p89/index.html` con 17 parejas. Para recuperar el visor con la versión compilada ejecutar `node tools/canaveral/local.mjs --pages --gzip`.

[Comprobaciones reproducibles y resultados](MEDICION.md). Compilación de medición y entrega, cruce a pie de los 14 comercios en Chrome sin errores, serie de escaparates de día y de noche, 10 pruebas del barrio y de las ventanas, 17 parejas verificadas en dos anchos y prueba A/B en la Thor. El visor local respondió HTTP 200 idéntico a la compilación. En el recorrido corto de Delibes se midieron 55,49 frente a 56,68 FPS. Hay picos en la primera presentación. En work quedan las capturas y los auxiliares locales de la prueba.

Retomar según el [plan](ROADMAP.md). Contrastar el interior de cada local con las fotografías propias, aislar en NA2 el coste de primera vista y recorrer las salas más pesadas en Android durante más tiempo. No se ha certificado el mobiliario como reproducción del establecimiento real.

## PUB-04 · Publicado y comprobado · 02/01/2027 · Coordinación

Turno libre. `develop` y `origin/develop` coinciden en [dc874e5b](https://github.com/e270889o/Volta_Canaveral/commit/dc874e5b9182e640bd049c258671ec28188ea98f). [Página pública de El Cañaveral](https://volta-canaveral.pages.dev/?v=dc874e5b) con P3-87 y P3-88. Se publicaron los 28 archivos de la integración. Solo queda en local el registro del cierre en HANDOFF, TASKS, STATUS, DECISIONS y ROADMAP para evitar una segunda compilación de Pages.

`git ls-remote --heads origin develop` coincide con HEAD. HTTP 200 con y sin parámetro de versión. Código JavaScript servido idéntico al de `npm.cmd run build:canaveral`. Prueba de Chrome contra el sitio público con el auxiliar privado `node work/pub04.mjs`, sin errores. Se entró en Ferrokey, se giró hacia el exterior, se retrocedió, se hizo un paso lateral y se volvió a la acera. Confirmado el desplazamiento del árbol y del banco respecto a las viviendas. El recorrido de los 14 locales se verificó en la compilación local. Siguiente paso según [prioridades](ROADMAP.md), medir el arranque en frío y contrastar el interior actual de Ferrokey sin ampliar la planta a costa de Loterías.

## PUB-04 · envío confirmado

`git push origin develop` completado. `git ls-remote --heads origin develop` devuelve `dc874e5b9182e640bd049c258671ec28188ea98f`. Se usó la identidad de Codex del commit anterior solo para este commit. Pendiente comprobar actualización efectiva del sitio y recorrido público de Ferrokey.

## PUB-04 · preparación de la publicación de P3-87 y P3-88

Coordinación en `develop` sobre 57a1c827. Petición expresa de publicación. Comprobados repositorio de El Cañaveral y rama `origin/develop` con `git ls-remote --heads origin develop`. La entrega se limita al código y la documentación enumerados en P3-88. Se conserva la integración de Git de [Pages de El Cañaveral](https://volta-canaveral.pages.dev/). Las fotos, capturas y comparadores privados quedan fuera. Compilación de distribución correcta, pruebas de ventanas 5/5, distrito 41/41 y generales 86/86. Tras el envío verificar el código que sirve Pages y probar el acceso desde la calle.

## P3-88 · Cierre local · 02/01/2027 · Coordinación · develop 57a1c827

Turno libre al cierre. Las copias aisladas de A y B han terminado NA6 y NB5. Se comprobaron los cinco archivos de sus entregas contra la instantánea de integración antes de las ampliaciones de coordinación. En esta copia se conservan también los cambios sin commit de P3-87. Sin publicación ni cambios de remoto. Partir de esta copia al reanudar.

- **Perspectiva**. La posición local de cada tienda se transforma al mundo en los dos ejes. Altura de la puerta, recorte de fachadas y bloques al mirar hacia fuera, descarte de la calle al mirar hacia una pared opaca. La prueba `--escaparate` falla si el ojo queda anclado, cambia el negocio esperado o no se sale. [Método y resultados](MEDICION.md).
- **Cambios locales en tools/canaveral**. Aportaciones de las dos sesiones y coordinación en avenue.js, bench.mjs, daylight.js, delibes25.js, hardware-room.js, measure.js, quality.js, quality.test.js, route.js, shop-glass.js, shop-visit.js, shops.js y viewer.js. Nuevos aisle-light.js, drill-display.js, near-shadow.js y residential25.js. La sombra de NA1 sigue siendo opcional.
- **Documentación en docs/project**. BUILDINGS, DECISIONS, GRAFICOS, HANDOFF, MEDICION, PILOT, REFERENCES, ROADMAP, STATUS y TASKS, más el nuevo NOOSA, todos en Markdown.
- **Verificación**. Compilaciones normales e instrumentadas. `node --test tools/canaveral/windows.test.js` 5/5, `node --test tools/canaveral/*.test.js` 41/41 y `npm.cmd test` 86/86. `node tools/canaveral/visit-check.mjs` sin errores en los 14 negocios, tráfico y lluvia nocturna. Vistas de alzado frontales y oblicuas de día y noche. En Ultra, 56 pares del edificio y 112 pares interiores. Pruebas cortas en escritorio y Thor por USB. Visor por HTTP en 127.0.0.1 puerto 5423, comparado con la compilación local y paso de ida y vuelta por Ferrokey. Comprobados enlaces relativos y diferencias de Git.
- **Reanudación**. [Roadmap](ROADMAP.md), [controles y comparadores](PILOT.md). Aislar el incremento de tiempo hasta la primera imagen. Probar en sesión larga y con los cuatro perfiles antes de extender el detalle. Confirmar surtido, colores, cierres y espesores con nuevas referencias propias. Si se añaden locales con vidrio lateral, ampliar la prueba de visibilidad del frente.

## P3-88 · ampliación solicitada durante la validación

El usuario detectó la perspectiva de calle congelada al moverse dentro de las tiendas. La cámara de paseo se ancla a 65 cm de la puerta. Ajustar la perspectiva horizontal y de profundidad en todos los locales y controlar que no asome la cara posterior del edificio. Ya se descartaba el exterior en 83 dibujos de la serie `--delibes` y los seis PNG de pasillo y giros coincidían byte a byte con la versión anterior al descarte. En escritorio se verificaron los 14 accesos. Repetir tras corregir la proyección.

## P3-88 · segunda revisión y coste del interior

Tras integrar NB5, coordinación extiende el vidrio a los otros tres ejes empotrados y a los vuelos de esquina, corrige el encuentro del canto, los cierres de Galerna y el ladrillo oscuro de ambas bandas en `delibes25.js`, `avenue.js` y `residential25.js`. Referencias 1-001-000/030-020 y 2-001-000-020. Revisados frontal y escorzo diurnos y nocturnos en `n02alto`. Se redujo el filtrado de la ocupación, pero en la segunda ronda el p95 de la Thor se mantuvo en 23,5–23,6 ms frente a 17 ms de P3-87. Se prueba en `shop-visit.js` y `viewer.js` el descarte de calle tras paredes opacas. Comprobar el frente al girar, atravesar las puertas y comparar el resultado con y sin descarte.

## P3-88 · primera integración NA6, NB5 y NB2

Integración selectiva de A (`quality.js`, `quality.test.js`) y B (`avenue.js`, `delibes25.js`, `residential25.js`) contrastada con sus copias. Las primeras cinco pruebas de ventanas, 41 de distrito y 86 generales pasan. En `alto88` el vidrio de las terrazas sobre Loterías contrasta con las placas opacas de las contiguas. Revisar 000 y 030 de 001 para extender el modelo. En Thor 1 921 × 897, Ultra, dos pasadas de la primera integración y dos de P3-87. Mejora la media pero el p95 de intervalo aumenta de 17–18,4 a 23,3–23,5 ms y conviene reducir el coste del material al salir. Próximo paso, ajustar y repetir antes del cierre.

## P3-88 · carpintería y segunda serie de cámaras

`tools/canaveral/shops.js`, `shop-glass.js` y `hardware-room.js`. Perfiles del trío comercial, rótulo, voladizo y paneles interiores de Ferrokey. Revisadas en el visor las tomas de frente y escorzo, el pasillo, Loterías y la luz de noche de la serie local `front88`. La calle usa un reflejo angular aproximado. En `bench.mjs`, `route.js` y `measure.js` se añade `--alzado` para revisar los pisos sin tocar la secuencia base de doce vistas de `--delibes`. Pendiente revisar las cuatro cámaras de altura e integrar los módulos de las otras dos sesiones.

## P3-88 · primer pase de iluminación de Ferrokey

La reserva sigue activa en la copia principal. En `tools/canaveral/aisle-light.js` y `hardware-room.js` la tienda calcula un volumen de ocupación al construirla. Sirve para los contactos y el sombreado de las dos vistas del mismo mobiliario. Compilación instrumentada y capturas día/noche con `QUALITY=3 SERIES=ao88 RUNS=1 node tools/canaveral/bench.mjs --delibes --gzip --capture` tras `npm run build:canaveral -- --bench`. Pendiente ajustar exterior, integrar las dos copias y medir el conjunto.

## P3-88 · Coordinación de fachada sobre P3-87

Turno reservado en la copia principal. Se preservan las entregas locales anteriores. A prueba el descarte de grandes lotes de fachada en su copia y B revisa los pisos de Delibes 25 en la suya. Coordinación trabaja en los bajos y la luz de Ferrokey. Partir de la comparación N01 y mantener acceso e identidad de cada negocio.

## P3-87 · Cierre local · 02/01/2027 · Codex coordinación en develop 57a1c827

Turno libre. Terminadas las sesiones A y B. Trabajo local sin commit ni publicación. Se conservan el cierre documental de P3-86 y las copias anteriores. Se comprobaron contra sus entregas los cuatro archivos de los prototipos y se consolidó la documentación en la principal. Próximo turno, partir de esta integración, no de los árboles de la noche ni de un clon que solo contenga el último commit.

- Código en tools/canaveral. NA1 en daylight.js y near-shadow.js. NB1 en hardware-room.js y drill-display.js. N00 en route.js, measure.js, bench.mjs y viewer.js. Los módulos near-shadow.js y drill-display.js son nuevos.
- Documentos en docs/project. Nuevo NOOSA.md y cambios en ROADMAP, TASKS, STATUS, HANDOFF, DECISIONS, MEDICION, GRAFICOS, REFERENCES y PILOT. [Orden vigente](ROADMAP.md) y [criterios](NOOSA.md).
- Compilaciones normales y con `npm.cmd run build:canaveral -- --bench`. `node --test tools/canaveral/*.test.js` 40/40, incluidas las cinco de ventanas. `npm.cmd test` 86/86. `node tools/canaveral/visit-check.mjs` sin errores en los 14 locales, tráfico y lluvia. Tras el ajuste final de los laterales del mueble, recompiladas las dos versiones, repetidas las 40 pruebas, las series B y conjunta y la visita a Ferrokey con la variante de sombra. [Mediciones y comandos](MEDICION.md).
- Comparador en work/results/delibes87.html y pruebas en work/check-n01.mjs, solo locales. 96 pares cargados. Visor local en 127.0.0.1 puerto 5423, compilación comprobada por HTTP y recorrido de ida y vuelta con `?na1`. [Reinicio y controles](PILOT.md). Enlaces locales y diferencias comprobados.
- Siguiente paso de A, NA1b, filtrar los objetos del mapa cercano y repetir GPU y Thor. De B, NB2, mejorar materiales y luz en Ferrokey, manteniendo el surtido provisional. Coordinación debe repetir N01, comprobar estabilidad en móvil físico y revisar el arranque y el primer salto al pasaje. Sin promoción automática a producción.

### P3-87 · NB1 recibido

Cotejado el modelo final de B, con dos niveles de detalle y laterales bajos. La comprobación de B conserva 120 132 puntos de colisión. [Procedencia](REFERENCES.md) y [recorrido de prueba](PILOT.md). Compilación normal e instrumentada regeneradas. Siguiente paso, confirmar el recorrido completo en la versión local y el control de enlaces.

### P3-87 · NA1 recibido

Transferidos y contrastados los dos archivos de tecnología. [Resultados de escritorio y de la Thor](MEDICION.md). Se prioriza NA1b por el sobrecoste, sin activación general. Integrados también los laterales bajos del mueble NB1 para verlo al entrar. El comparador privado en work/results/delibes87.html permite examinar 96 pares. Se repiten las capturas con los últimos ajustes.

### P3-87 · Inicio de N01

Leídos los cambios de las dos copias. Prueba selectiva de daylight.js y near-shadow.js de A con el parámetro na1, y de hardware-room.js y drill-display.js de B. Revisar de nuevo posibles cambios antes del cierre de las dos sesiones. Ya se distingue la sombra de los apoyos del banco en la acera de Ferrokey. Conservar la comparación privada en work/results.

### P3-87 · N00 verificado

Doce encuadres con entrada por tienda y comprobación de salida. [Comandos y primera serie](MEDICION.md). Control en work/results/n00/desktop-3. Siguiente paso, comparar las variantes y comprobar que el trabajo adicional de NA1 se limita al alcance acordado.

### P3-87 · Primera prueba N00

Compilación instrumentada de Delibes sobre la base de P3-86. La comprobación de regreso detectó que el trayecto automático retrocedía hasta una posición anterior a la desactivación de la sala. Se corrigió el número de pasos del ensayo y se repitió la entrada y salida de día y noche, en seco y con lluvia, sin tocar las colisiones. Se añaden primeros planos de sombra y expositor para las pruebas definitivas. [Investigación de A y propuestas de B](NOOSA.md).

### P3-87 · Hito de planificación

Prioridades en ROADMAP y TASKS, criterio de aceptación en DECISIONS y alcance en STATUS. R01 y R06 acompañan cada entrega. Se inicia N00 dentro de la reserva de coordinación. Añadir a bench.mjs una serie local repetible con los mismos destinos en las variantes A, B y conjunta.

## P3-87 · 02/01/2027 · Coordinación sobre develop 57a1c827

Reserva en la copia principal. Preservado el cierre documental P3-86. Se han reanudado las sesiones de tecnología y arquitectura en dos copias locales independientes basadas en 57a1c827, verificadas con git rev-parse. Los árboles de la noche anterior en 49b3df20 tienen cambios ajenos y quedan intactos. NA1 prueba sombras y NB1 modela el expositor. No integrar las copias completas. Siguiente paso, fijar los criterios comunes, medir Delibes y revisar los cambios de cada copia contra esa base.

## P3-86 · Codex en develop 57a1c827 desde 5a4441f1

Turno libre. [Pages de El Cañaveral](https://volta-canaveral.pages.dev/#mamut) comprobado. El lote publicado agrupa P3-80 a P3-86. Solo queda en local el registro del cierre en HANDOFF, TASKS, DECISIONS, ROADMAP y STATUS para no iniciar otra publicación.

Petición explícita de publicación del conjunto en el Pages de El Cañaveral. Remoto origin/develop verificado en 5a4441f1. La foto 2 corresponde al acceso del vial junto al extremo Delibes de la fachada de bandas. Portón abierto y cámara 3D navegable. Primera prueba de entrada y regreso correcta en Chrome. Ajustados el volumen del hielo, la iluminación y la curva de los colmillos. Comprobada la primera prueba vertical en emulación táctil. El recorrido táctil de entrada, salida, selección del destino y vista nocturna pasó en la compilación de Pages. La cámara es ficticia y se integra sin recortar el terreno del mapa.

Cambios de este hito en tools/canaveral/{excavation.js,excavation.test.js,mammoth.js,imperio.js,viewer.js} y docs/project/{DECISIONS,HANDOFF,PILOT,REFERENCES,ROADMAP,STATUS,TASKS}. La publicación incluye los cambios pendientes de P3-80 a P3-85 descritos debajo. Dos JPG sin GPS bajo work/references/supplementary y registro en el índice privado, fuera de Git y de la compilación pública.

Pruebas con `node --test tools/canaveral/windows.test.js` (5), `node --test tools/canaveral/*.test.js` (40), `npm test` (86), `npm run build:canaveral` y los auxiliares locales `node work/cam86.mjs --pages`, `node work/check86.cjs` y `node work/route86.cjs --touch`. Prueba de los 14 locales, tráfico y lluvia con `node tools/canaveral/visit-check.mjs` sin errores. Commit 57a1c827 en origin/develop mediante `git push origin develop`. HTTP 200 y `node work/route86.cjs --web` en Chrome sin errores. Confirmados portón, rampa, mamut, salida, selector y noche. El código de la página coincide con el local. Datos del distrito y modelos iguales al descomprimir gzip. Redondeo máximo en las paletas de peatones de 1,12 × 10⁻¹⁶. Si se retoma la revisión, probar el recorrido en un teléfono físico. El ensayo táctil fue emulado.

## P3-85 · Codex en develop 5a4441f1

Turno libre. Actualizadas las 29 fichas de [Escobar](REFERENCES.md) en las dos colecciones privadas. Ocho bloques principales y 21 fotos con otros edificios identificados. El índice general de capturas ya contenía el registro y sus rutas. Se conservan los originales, los identificadores, las previsualizaciones y los cambios de P3-80 a P3-84 enumerados debajo. Sin commit ni publicación.

Cambios en tools/canaveral/references.html y docs/project/{DECISIONS,HANDOFF,REFERENCES,ROADMAP,STATUS,TASKS}. En work/references se actualizan index.json, inventory.json, review.html y la selección por enlace en comparativa84.html. En ../MappeoBarrio/captures/fotos-propias/escobar-001 se actualizan manifest.json, manifest.csv, positions.geojson e index.html. Copia previa de las fichas en work/capturas85/previo.

Comprobaciones locales con `work/geo/Scripts/python.exe tools/canaveral/references.py` y `work/geo/Scripts/python.exe work/verify85.py --live`. Se cotejaron SHA-256, GPS, rumbo, hora, precisión, archivos y correspondencias entre formatos. 29 cotejadas, cero duplicadas. `node work/index82.cjs`, `node work/end83.cjs`, `node work/checkgallery84.cjs` y `node work/links85.cjs` verificaron filtros, galerías, 29 enlaces distintos y selección del encuadre en Chrome. Enlaces locales y `git diff --check` correctos.

Si se incorporan nuevas fotos, comprobar primero la huella. Conservar las comparativas locales mientras se usen sus enlaces. La inclinación no figura en el EXIF y las identificaciones de edificios secundarios son visuales.

## P3-84 · Codex en develop 5a4441f1

Turno libre. Segunda pasada por los 29 originales de Escobar. Se conservaron las dos copias catalogadas en P3-83. Trabajo local sin commit ni publicación. [Referencias y límites](REFERENCES.md). Abrir `work/references/comparativa84.html` para las 29 tomas, 13 controles adicionales y el filtro de 21 vistas nocturnas. Visor en `work/pages/index.html`.

### Cambios sin commit

- En tools/canaveral se añade escobar-housing.js. Se modifican escobar.js, escobar-corner.js, imperio.js, terrain.js, neighbourhood.js, fronts.js, viewer.js, delibes.js, market.js, pelabravo.js, jardines.js, striped-wing.js y windows.test.js.
- En docs/project se actualizan DECISIONS, DELIBES46, HANDOFF, PELABRAVO, REFERENCES, ROADMAP, STATUS y TASKS.
- Se mantienen los cambios anteriores de P3-80 a P3-83, también en MEDICION, MOVILIDAD, PILOT, flow.js, flow.test.js, journeys.js, mobility.js, neighbourhood.test.js, preview.mjs, references.html, references.py, shop-glass.js, shop-visit.js, escobar-corner.json y escobar-turn.js. No se repitió la exportación de MappeoBarrio.

### Comprobación y reanudación

- `node --test tools/canaveral/windows.test.js` pasó 5 pruebas, incluida la conservación de centros y roles al cambiar de cámara y perfil. `node --test tools/canaveral/*.test.js` pasó 39 y `npm test` pasó 86.
- `npm run build:canaveral` y `node tools/canaveral/visit-check.mjs` en Chrome, 14 locales, tráfico y lluvia nocturna sin errores.
- Ayudantes locales privados en work. `node work/cam84.mjs --pages`, `node work/run84.cjs final` y `node work/map84.cjs`. Comparados los encuadres frontales y oblicuos de las 13:30 y 23:30. Los nueve sólidos de las dos parcelas se ven solo en el plano. Conservar los JPEG base84 de P3-83 para el antes.
- `work/geo/Scripts/python.exe work/gallery84.py`, `node work/checkgallery84.cjs` y `node work/end83.cjs`. Se cargaron las 134 imágenes, se comprobaron filtros, ancho móvil y galería anterior.
- Enlaces relativos y `git diff --check` correctos.
- La primera revisión mostró una terraza repetida, una cubierta demasiado alta y una pared blanca al fondo del jardín. Corregidas con 4444–4445 y 4454. Si hay nuevas vistas, cotejar primero los retornos de los patios, las profundidades y las caras posteriores. Sin ensayo en móvil físico.

## P3-83 · Codex en develop 5a4441f1

Cuatro ZIP y 29 originales en Volta, sin nuevos adjuntos. Colección escobar-001 registrada en ../MappeoBarrio/captures con 29 originales verificados. Se conserva delibes-001 y los 23 barridos. Ajustados rótulos, paños, puerta y esquina de Casa Elías, miradores y portal del 46 y testero opuesto. El primer pase en Chrome mostró parte del rótulo y el portal ocultos tras el volumen base. Se adelantaron los paños al plano del mirador y se ajustó el dintel al desnivel. Turno libre, sin commit ni publicación. Se conservan P3-80 a P3-82.

Cambios en tools/canaveral/{escobar.js,market.js,pelabravo.js,shop-glass.js}, docs/project/{DECISIONS,DELIBES46,HANDOFF,REFERENCES,ROADMAP,STATUS,TASKS}. En ../MappeoBarrio/captures se actualiza index.json y se añade fotos-propias/escobar-001 con manifiestos, galería, originales y vistas previas. En work/references se enlaza el índice privado por hash y se añade comparativa83.html. Copia del índice previo en work/capturas83. No repetir la exportación sobre la colección existente.

Verificados SHA-256, EXIF, CSV, GeoJSON e igualdad del índice previo al excluir la nueva entrada. work/geo/Scripts/python.exe tools/canaveral/references.py (29, sin duplicados), node work/index82.cjs y node work/end83.cjs (galería, filtro y comparativa). Chrome con node work/cam82.mjs --pages y node work/run83.cjs, ocho encuadres a las 13:30 y 23:30, de frente y oblicuos. Ayudantes locales en work. node --test tools/canaveral/windows.test.js (5), node --test tools/canaveral/*.test.js (39), npm test (86), npm run build:canaveral, node tools/canaveral/visit-check.mjs (14 locales, cero errores), enlaces y git diff --check correctos. Pendiente cotejar el interior y medir la entrada lateral, actualmente visual.

## P3-82 · Codex en develop 5a4441f1

Turno libre. Segundo lote de Escobar, [referencias](REFERENCES.md) y [Pelabravo](PELABRAVO.md). 9 HEIC nuevos, 29 cotejados en total. En 2430405VK5723A la huella es estimada. El identificador del volumen se añade al final para conservar el orden catastral. En la primera revisión se detectó y corrigió un escaparate genérico en los registros. Se conservan todos los cambios previos de P3-80 y P3-81. Sin commit ni publicación.

Cambios de P3-82 en tools/canaveral/{escobar-corner.js,escobar-corner.json,escobar.js,fronts.js,imperio.js,jardines.js,neighbourhood.js,neighbourhood.test.js,pelabravo.js,preview.mjs,references.html,references.py,terrain.js,viewer.js,windows.test.js} y docs/project/{DECISIONS,HANDOFF,PELABRAVO,REFERENCES,ROADMAP,STATUS,TASKS}. Índice, originales, comparativa y ayudantes en work, fuera de Git.

Desde la raíz, work/geo/Scripts/python.exe tools/canaveral/references.py (29, sin duplicados), work/geo/Scripts/python.exe tools/canaveral/test_references.py (2), node work/index82.cjs (29 previsualizaciones y siete parcelas principales). node --test tools/canaveral/windows.test.js (5), node --test tools/canaveral/*.test.js (39), npm test (86) y npm run build:canaveral correctos. node work/cam82.mjs --pages y node work/run82.cjs en Chrome, 12 encuadres de frente y en ángulo a las 13:30 y 23:30, cubierta, hueco de patio, colisión y destino de acera verificados. node work/end82.cjs comprueba las 27 imágenes de la comparativa y el visor compilado. Enlaces locales y git diff --check correctos.

Al retomar, cotejar el frente de Imperio y el patio cuando haya referencias. Revisar la posible aparición de partes oficiales al regenerar. Sin ensayo en móvil físico.

## P3-81 · Codex · 02/01/2027 · develop 5a4441f1

Tres ZIP y 20 HEIC distintos cotejados por SHA-256. [Índice y límites](REFERENCES.md). Seis bloques ajustados. Cambios en tools/canaveral/{references.py,references.html,delibes.js,escobar.js,fronts.js,jardines.js,market.js,neighbourhood.js,pelabravo.js,shop-glass.js} y docs/project/{DELIBES46,REFERENCES,DECISIONS,ROADMAP,STATUS,TASKS,HANDOFF}. Se mantiene el trabajo previo de P3-80 incluido el ajuste anterior de shop-glass.js. Sin commit ni publicación.

Desde la raíz, work/geo/Scripts/python.exe tools/canaveral/test_references.py (2), work/geo/Scripts/python.exe tools/canaveral/references.py (20 cotejadas), node work/index81.cjs (20 vistas, seis filtros), node --test tools/canaveral/windows.test.js (5), node --test tools/canaveral/*.test.js (39) y npm test (86). Chrome con node work/cam81.mjs --pages y node work/run81.cjs, 12 encuadres a las 13:30 y 23:30, de frente y en ángulo. Comparativa privada en work/references/comparativa81.html. Ayudantes locales fuera de Git.

La compilación simple --pages omite destinos de tráfico de visit-check. Usar npm run build:canaveral antes de node tools/canaveral/visit-check.mjs. Compilación local correcta y 14 entradas y salidas sin errores. Enlaces locales y git diff --check correctos. Turno libre. Próxima evidencia útil, interior de Casa Elías, acceso lateral y patios. Las cotas y colores son aproximados. Sin medición de rendimiento en móvil.

## P3-80 · 02/01/2027 · Codex en develop sobre 5a4441f1

Después de publicar PUB-03, cambios de desarrollo local sin segundo push ni commit. En tools/canaveral se añade escobar-turn.js y se actualizan flow.js, flow.test.js, mobility.js, journeys.js, shop-glass.js, shop-visit.js y viewer.js. En docs/project se actualizan HANDOFF, TASKS, MEDICION, MOVILIDAD, PILOT, STATUS, ROADMAP y DECISIONS.

npm run build:canaveral correcto, node --test tools/canaveral/*.test.js 39/39, npm test 86/86, node tools/canaveral/visit-check.mjs sin errores en las 14 tiendas. Inspección en Chrome de cuatro visitas y un giro. [Resultados en la Thor](MEDICION.md) en cuatro vistas. Sin sonda activa, visor por USB disponible. Quedan M01–M05 parciales. Siguiente paso, validar sentidos y prioridades de Escobar, generalizar los ramales y las agendas, probar aparcamiento y transbordos. [Limitaciones](MOVILIDAD.md).

PUB-03 · 02/01/2027. Commit 5a4441f1 en origin/develop, 33 archivos. En Pages HTTP 200 y código del visor idéntico tras normalizar saltos de línea. Tras descomprimir, los datos difieren en doce números por un máximo de 1,12 × 10⁻¹⁶. Chrome recibió 580 veh/h a las 14 h 10, alternó entre históricos de 31 y 1 402 y recuperó el sensor. P3-80 reservado para cambios locales posteriores.

## PUB-03 · 02/01/2027 · develop desde 6cdce20b

Se agrupan P3-76 a P3-79 por petición del usuario. Archivos en docs/project y tools/canaveral, incluidos modelos empaquetados en compilación y perfil agregado del sensor 11391. npm run build:canaveral correcto, node --test tools/canaveral/*.test.js 37/37 y npm test 86/86. Tras el push comprobar la versión pública y retomar M01–M05.

## P3-79 · 02/01/2027 · Codex en develop sobre 6cdce20b

Piloto local sin commit ni publicación. Conservados los cambios P3-76 a P3-78. En tools/canaveral se añaden journeys.js, traffic-clock.js, traffic-reading.js, traffic-worker.js y data/runtime/delibes-flow.json. Se modifican mobility-audit.py, flow.js, flow.test.js, mobility.js, pedestrians.js, preview.mjs, shop-visit.js y viewer.js. Actualizados MOVILIDAD, PILOT, MEDICION, ROADMAP, STATUS, DECISIONS, TASKS y HANDOFF.

npm run build:canaveral correcto. node --test tools/canaveral/*.test.js 37/37, npm test 86/86 y node tools/canaveral/visit-check.mjs sin errores en los 14 accesos. [Lecturas y rendimiento](MEDICION.md) en escritorio y Thor. Comprobados el rechazo de datos inválidos y la alternativa sin red. Servidor de prueba cerrado, visor limpio disponible por USB. Herramientas temporales de diagnóstico fuera de Git.

Retomar M01 con validación de los carriles de 11391 y giros. M02–M05 siguen parciales por las limitaciones descritas en [movilidad](MOVILIDAD.md), entre ellas dos itinerarios prefijados, permanencia lógica en locales y saturación del tramo. Sin cambio de infraestructura.

## P3-78 · 02/01/2027 · Codex en develop sobre 6cdce20b

Sin cambios en el visor ni publicación. Se conservan P3-76 y P3-77 locales. Añadidos docs/project/MOVILIDAD.md y tools/canaveral/mobility-audit.py. Actualizados ROADMAP, TASKS, STATUS, DECISIONS y HANDOFF.

Ejecutado `python tools/canaveral/mobility-audit.py work/pm78.xml work/l78.csv work/h78.zip` con los datos del Ayuntamiento. Ocho coincidencias a 500 m, 2 736 muestras completas en 11391. Revisados work/pie78.csv y work/camp78.csv sin contador del tramo identificado. Datos fuera del repositorio. [Fuentes y método](MOVILIDAD.md). Pendiente M01, verificar sentidos, portales y continuidad entre aceras antes de implementar itinerarios. Ninguna conexión periódica activada.

## P3-77 · 02/01/2027 · Codex en develop sobre 6cdce20b

Trabajo local sin commit. Se mantienen los archivos de P3-76 enumerados debajo. En tools/canaveral se añaden pedestrian-assets.mjs y pedestrians.js y se actualizan mobility.js, preview.mjs, optics.js, viewer.js y visit-check.mjs. En docs/project se añade GRAFICOS.md y se actualizan STATUS, ROADMAP, DECISIONS, MEDICION, PILOT, TASKS y HANDOFF.

npm run build:canaveral correcto. node tools/canaveral/visit-check.mjs sin errores en los 14, capturas de peatones y recorrido de cruce diurno y nocturno en work/results/cruce77. node --test tools/canaveral/*.test.js 35/35 y npm test 86/86. [A/B en la Thor y límites](MEDICION.md). Diagnóstico detenido, visor local por USB sin sonda. Sin publicación ni cambio de remotos.

Primero medir arranque y estabilidad R01/R08. El HTML gzip crece unos 565 kB. Antes de aumentar la población revisar el coste por persona. Para la línea de modelado, consultar [prioridades](GRAFICOS.md).

## 02/01/2027 · P3-76 · Codex · Local en develop sobre 6cdce20b

Cambios en tools/canaveral/ · gamepad.js y gamepad.test.js para los ejes de Thor, shop-glass.js nuevo para escaparates, hardware-room.js y shop-visit.js para salas, avenue.js y shops.js para huecos, viewer.js y visit-check.mjs para cruce sin botones. [Uso](PILOT.md), [referencias](REFERENCES.md), [interiores](INTERIORES.md), [mediciones](MEDICION.md), tablero, estado, plan y decisiones actualizados. Se conserva el relevo de publicación previo.

npm run build:canaveral, node tools/canaveral/visit-check.mjs sin errores en los 14, revisión de capturas frontales y oblicuas de noche. node --test tools/canaveral/windows.test.js 5/5, node --test tools/canaveral/*.test.js 35/35, npm test 86/86. Giro confirmado por el usuario en AYN Thor. Visor limpio en el dispositivo durante la conexión USB, adb reverse tcp:5396 tcp:5398 con servidor local temporal en 127.0.0.1. Sin publicación nueva.

Retomar P3-74 con medidas y vistas propias, R11 con el paralaje hacia la calle y los demás recorridos físicos y R01 con prueba sostenida. Las salas son aproximaciones.

## P3-75 · 02/01/2027 · Codex · base 91f8724b

Integración de visitas y simulación terminada. Publicado 6cdce20b en origin/develop. [Pages](https://volta-canaveral.pages.dev/) HTTP 200. Coinciden con work/pages/index.html el código y los datos al normalizar saltos y descomprimir gzip. Verificados en público Tráfico, Casa Elías y acceso a Ferrokey desde A pie. Turno libre. Solo este cierre queda en local para evitar otra compilación. Archivos en package.json, tools/canaveral (incluido data/runtime) y docs/project. El cambio incluye el cierre local de PUB-02. Ver [controles](PILOT.md) y [mediciones](MEDICION.md).

`npm.cmd run build:canaveral`, `node tools/canaveral/visit-check.mjs` y su variante --touch correctos. `npm.cmd test` 86/86, `node --test tools/canaveral/*.test.js` 34/34, `node --test tools/canaveral/windows.test.js` 5/5. `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures comercios-publicado frente angulo` produjo cuatro vistas. Revisadas ambas nocturnas. Próximos pasos autorizables R01 y P3-74.

PUB-02 · 02/01/2027 · Codex. Publicado 91f8724b desde develop en [Cloudflare Pages](https://volta-canaveral.pages.dev/). HTTP 200 y visor cargado con 1326 bloques. Tras autorización explícita, git push origin develop completado. HTML idéntico a npm.cmd run build:canaveral al normalizar saltos de línea. Registro local en TASKS.md, STATUS.md y HANDOFF.md. Turno libre. Pendientes P3-74 y R01.

## P3-73 · 02/01/2027 · Codex · cerrada, turno libre

Integración en develop desde 49b3df20 de las copias cerradas 77b6 y bffc y los cambios previos del piloto. Sin despliegue. Inventario del commit con `git show --stat HEAD`. Aporta AGENTS.md, PROJECT.md, docs/project, src/green/mat.js, tools/zip.mjs y tools/canaveral. Revisados los solapes de preview, viewer, daylight, neighbourhood, planting y signals. Comercios en shops.js, hardware-display.js, avenue.js, fronts.js y market.js. Recorrido en cameras25.mjs y compare25.mjs.

- `npm.cmd run build:canaveral` y `node tools/canaveral/preview.mjs --portable` generan work/pages/index.html y work/portable/index.html.
- `node tools/canaveral/compare25.mjs ../MappeoBarrio/captures comercios` genera work/delibes25/comercios/index.html. Chrome, perfil Medio, 16 cámaras a las 13 y 23 h, 32 capturas con la misma compilación. Revisados el frente y ángulo nocturnos, el corte comercial, los rótulos y la posición de Casa Elías. Hay arbolado delante de algunos rótulos. El navegador integrado bloqueó la apertura automática de file, entregar por enlace local.
- `npm.cmd test` 86/86, `node --test tools/canaveral/*.test.js` 34/34, incluidas las cinco de `node --test tools/canaveral/windows.test.js`. Enlaces relativos sin destinos ausentes y `git diff --cached --check` limpio.

Siguiente paso al retomar [P3-74](TASKS.md) con autorización. Cruzar la toma manual pendiente de Loterías con [la ficha de fuentes](REFERENCES.md), medir anchos, verificar interiores y completar Google Imágenes y Maps por establecimiento. En paralelo de planificación, repetir R01 en dispositivo físico y Safari antes de llevar R11 al paseo. Los ensayos de las copias no certifican el rendimiento de esta integración.

## Cierres originales de las dos copias · historial anterior a la integración

## Codex B · Cierre del 02/01/2027 · Madrid

Copia aislada bffc, HEAD separado 49b3df20c05d734c59a857d295eaa8df94258438. Tras la interrupción por actualización se revisaron las salidas guardadas y Git antes de cerrar. Sin cambios preparados, commits, publicación ni escritura en la copia principal. El tablero local se libera. Coordinar con A las diferencias de documentación antes de integrar.

### Inventario sin commit

Se recibió PROJECT.md y en docs/project/ se recibieron BUILDINGS, DECISIONS, HANDOFF, PILOT, ROADMAP, STATUS, TASKS, FACHADAS e INTERIORES. Se conservan las ediciones previas y los archivos heredados de tools/canaveral/ (viewer.js, preview.mjs, gamepad.js y gamepad.test.js) sin intervenir en esos cuatro. El inventario completo incluye PROJECT.md y los siguientes archivos, tanto modificados como nuevos.

- docs/project/ ALTO.md, BITACORA_B.md, BOSQUE.md, BUILDINGS.md, DECISIONS.md, DELIBES15.md, DELIBES25.md, DELIBES30.md, DELIBES46.md, ESCOBAR75.md, FACHADAS.md, HANDOFF.md, INTERIORES.md, JARDINES.md, PELABRAVO.md, PILOT.md, ROADMAP.md, STATUS.md, TASKS.md.
- tools/canaveral/ audit25.py, avenue.js, bench25.js, blender25.py, boulevard.js, cameras25.mjs, check-blender25.mjs, check-threshold25.mjs, compare25.mjs, control25.js, cost25.mjs, cross-streets.js, daylight.js, delibes.js, delibes25.js, elevation25.py, fronts.js, fuentes.js, galerna.js, gamepad.js, gamepad.test.js, ground25.html, ground25.py, hardware-display.js, hardware-layout.js, hardware-room.js, imperio.js, jardines.js, m31.js, markings.js, neighbourhood.js, neighbourhood.test.js, overlay25.mjs, parked-types.js, pavement.js, pelabravo.js, planting.js, preview.mjs, rectify11.py, recycling.js, references25.py, review25.mjs, setback25.js, shops.js, signals.js, slabs25.py, striped-wing.js, survey.json, threshold-grade.js, threshold25.html, threshold25.js, touch25.mjs, trees25.py, viewer.js, walk25.mjs, windows.test.js.

### Resultado y comprobaciones

- [Fichas por inmueble](BUILDINGS.md#fichas-por-inmueble--b1) y [referencias de Ferrokey y pasaje](DELIBES25.md). Once bloques parciales y Escobar 75–81 genérico. En el 25 se revisaron 219 cristales de vivienda, escaparates, terrazas y cubiertas desde el paseo de día y noche, de frente y en ángulo. En el entorno hay seis tipos de vehículo y 113 posiciones municipales de arbolado.
- Visor local en work/pages/index.html. Ejecutar `node tools/canaveral/review25.mjs` para revisar las series existentes en work/delibes25/revision.html. Se comprobaron 410 capturas de 205 cámaras, 169 con referencia y 143 con superposición. El barrido de 32 imágenes se abre en work/delibes25/barrido/index.html. Las evidencias de work/ son locales. La ficha del 25 explica cómo regenerarlas con las referencias externas.
- `node tools/canaveral/check-threshold25.mjs` y después la misma orden con `--movil` en 5287. Dos galerías de 36 en work/delibes25/{umbral,umbral-movil}/index.html. Cruce con carga diferida, mostrador, pasillo, retorno y bloqueo ante fallo de carga correctos. Interior supuesto en escena independiente.
- `node --test tools/canaveral/windows.test.js` 5/5, `node --test tools/canaveral/*.test.js` 18/18 y `npm test` 86/86. Revisión de enlaces locales y anclas de los documentos modificados y nuevos, inventario de Git y `git diff --check`.

### Pendientes y reanudación

El primer giro con `node tools/canaveral/touch25.mjs --reloj` deja 2 m de error de retorno en Chrome emulado. Por tiempo simulado vuelve a 0. Entregar a A para R01 junto con el cambio de brillo en Bajo. Faltan teléfono físico, Safari y revisión independiente. El LiDAR consultado no acredita las alturas de estos bloques. Faltan patios, cubiertas, tramos ocultos y medidas del local. Siguiente paso propuesto al coordinador para B, cotejar la ficha del 25 desde Ferrokey y Galerna con las referencias originales y priorizar nuevas tomas de las zonas ocultas. Esperar autorización para reanudar.

[Historial de la línea B](BITACORA_B.md#handoff) · 02/01/2027.

## 06:46 · A · R01

Cierre del 2 de enero de 2027 · Codex A, copia aislada 77b6, HEAD separado 49b3df20. Turno libre. Sin commits, despliegues ni cambios de remotos. Trabajo local sin preparar para commit. [Guía, series y límites](MEDICION.md). Abrir `work/portable/index.html` para el paseo o `work/field-portable/index.html` para medir sin consola.

**Siguiente paso de la línea A**. Repetir R01 en un teléfono identificado, con tres parejas por luz en HTTP y pruebas de media hora. En escritorio nocturno una ventana cayó a 8,8 FPS y otra pasada con observación no lo reprodujo. Conservar `work/results/{estable,noche-observada,mediahora}`. R08 espera decisión de memoria en móvil. Pendientes la escucha física de G-D2 y ThreeRT nativo de R13. El experimento WebGPU se limita a un sector. Los autobuses son una simulación local sobre el GTFS estático del CRTM. No se trabajó en fichas ni arquitectura de la línea B.

**Archivos locales**. En la copia se heredaron `PROJECT.md`, `docs/project/{BUILDINGS,DECISIONS,HANDOFF,PILOT,ROADMAP,STATUS,TASKS,FACHADAS,INTERIORES}.md` y `tools/canaveral/{preview.mjs,viewer.js,gamepad.js,gamepad.test.js}`. A amplió los documentos de seguimiento, `preview.mjs` y `viewer.js`, añadió `docs/project/MEDICION.md` y modificó `src/green/mat.js` y `tools/zip.mjs`. Resto del trabajo de A bajo `tools/canaveral/`:

- Banco y entrega · `bench.mjs`, `local.mjs`, `report.mjs`, `measure.js`, `metrics.js`, `metrics.test.js`, `route.js`, `field.js`, `compare-frames.py`, `loading.html`, `assets.mjs`, `leaf-strip.py`, `paving-array.js`, `paving-bc1.py`, `paving-ktx.mjs`.
- Escena y rendimiento · `detail.js`, `detail-worker.js`, `district-pack.js`, `district-worker.js`, `district-terrain.js`, `inspector.js`, `neighbourhood.js`, `neighbourhood.test.js`, `optics.js`, `quality.js`, `quality.test.js`, `rim.py`, `road-worker.js`, `sector.js`, `sector.mjs`, `sectors.js`, `split-grid.js`, `terrain.js`, `terrain.test.js`, `visibility.js`.
- Luz y entorno · `ambience-worker.js`, `ambience.js`, `bounce.js`, `daylight.js`, `planting.js`, `probes.js`, `solar.js`, `weather.js`, `fleet.js`, `flow.js`, `flow.test.js`, `mobility.js`, `signals.js`, `transit-check.mjs`, `transit.js`, `transit.py`, `transit.test.js`.

**Verificado**. `node --test tools/canaveral/*.test.js` pasó 30 pruebas con Node 22.24.0 y 26.15.1. `node --test tools/canaveral/windows.test.js` pasó las dos pruebas. Verificadas las vistas nocturnas de frente y en ángulo. En Chrome sin conexión pasaron los auxiliares locales `work/{field,profiles,listen,bus}-portable.mjs`. Los HTML, dependencias locales, capturas y resultados bajo `work` y `node_modules` están fuera de Git. Se usaron dependencias de desarrollo y el entorno de geografía de la copia principal en lectura. Para regenerar los derivados consultar la guía.

## Historial del turno A

## 06:32 · A · R01

En `work/results/noche-observada/desktop-1-30min` se completó otra media hora nocturna. [La incidencia no se reprodujo](MEDICION.md). A las 06:32 comenzó la comparación de meteorología con transporte, usando `--service-day` en `bench.mjs` para que el recorrido normal tenga una fecha dentro de la cobertura del GTFS.

## 06:01 · A · R01

En `work/results/estable/desktop-1-30min` se observó una ventana nocturna de 8,8 FPS. [Detalle y reproducción](MEDICION.md). `bench.mjs` permite repetir solo la noche con observación de tareas y visibilidad. `metrics.js` separa la serie instrumentada. Repetición iniciada a las 06:01.

## 05:31 · A · R01

Escritorio diurno completado con mínimo de 119,4 FPS en cinco segundos y pausa máxima de 35,7 ms. En curso la prueba de escritorio nocturna con la misma compilación de referencia.

## 05:01 · A · R01

Dos pasadas completas de media hora en emulación con la misma huella. [Datos y comandos](MEDICION.md) en `work/results/estable/touch-1-dpr2-30min`. A las 05:00 comenzó la pareja de escritorio sin compartir GPU con el ensayo anterior.

## 04:00 · A · G-D1

Serie bus-ajuste y prueba del panel portátil correctas. [Resultados](MEDICION.md). Siguiente R01, estabilidad con la compilación actual de referencia en las dos franjas y ambos formatos.

## 03:58 · A · R10

Sin diferencias visuales con margen de 12 m. El coste sigue siendo desfavorable en el ensayo acelerado. [Comparación GPU](MEDICION.md). Repetir las cámaras de transporte.

## 03:56 · A · R08

Tras reiniciar la aplicación se comprobó la reserva en 77b6. [54 capturas y dos series HTTP de 24 visitas](MEDICION.md). Conservar las hojas sin pérdida en ambos HTML. Siguiente R10, comprobar el margen de doce metros en Chrome.

## 03:51 · A · Verificación de luz

[Resultados](MEDICION.md) en `work/results/{luz-ejes,luz-ejes-paseo,sondas-ejes}`. 51 coincidencias de píxeles con dos series previas y nueva revisión de día, ocaso y noche en escritorio y táctil simulado. Sigue R08 con las hojas.


## 03:49 · A · Quince vueltas completas

[Resultados de media hora](MEDICION.md) en `work/results/mediahora`. Sin cierre ni ventanas bajo 30 FPS, una pausa de 326,5 ms. Emulación sin red. En el visor de campo HTTP, `node work/field-failure.mjs` verificó reintento tras 503 y cancelación de media hora. `node work/control-server.mjs` comprobó 4 161 466 y 300 B e invalidación por giro. Siguiente paso contrastar iluminación, hojas, recorte de viario y tráfico en las capturas del visor.


## 03:39 · A · Reproducción del banco

[Guía y comprobaciones](MEDICION.md) al inicio de la medición. `bench.mjs`, `metrics.js`, `metrics.test.js`, `field.js`, `report.mjs`. Node 22.24.0 pasó 30 pruebas, compilación `--pages` e informe de interfaz. `node work/auditoria.mjs` comprobó el rechazo de exportaciones repetidas con distinto nombre, equipo desconocido, serie interrumpida y cobertura insuficiente. La prueba de media hora continúa.


## 03:36 · A · Reutilización de índices al caminar

`visibility.js` y `terrain.test.js`. [R10, margen de recorte](MEDICION.md) comprobado en 3 601 poses sobre el viario. Pendiente comprobar imágenes y costes con `--road-groups` tras R01. El experimento sigue sin activarse por defecto.


## 03:33 · A · Cálculo de luz compartido

`bounce.js`, `daylight.js`, `probes.js`, `terrain.test.js`. [Medianas de CPU e igualdad de texturas](MEDICION.md) en relieve del distrito y obstáculos sintéticos. 30 pruebas. Pendiente comprobar el visor con capturas fijas tras la medición de R01.


## 03:28 · A · Peso de hojas y carga inicial

`leaf-strip.py`, `assets.mjs`, `preview.mjs`, `planting.js`, `viewer.js`. [Color opcional y alfa verificado](MEDICION.md) con 503 904 B menos. Pendientes capturas comparables con `--still` y medición de inicio con y sin `--leaf-light`. Mientras R01 mantiene la GPU, evaluar en R12 el cálculo en CPU del rebote.


## 03:25 · A · Tráfico y cambio de hora

`flow.js`, `flow.test.js`, `transit-check.mjs`. [Comparación de 1 367 llegadas](MEDICION.md) en los cruces cargados desde el distrito. 7 pruebas, con regresión de solapamiento en las dos direcciones. Pendiente repetir las capturas `--bus` tras terminar la prueba de media hora de R01 para evitar compartir la GPU.


## 03:21 · A · Verificación de caché y prueba de media hora

`field.js`, `metrics.js`, `metrics.test.js`, `report.mjs`, `measure.js`, `route.js`, `bench.mjs` y `viewer.js`. [R01](MEDICION.md) comprueba la caché observada y rechaza duplicados por cronología. 28 pruebas de Node, seis carpetas de R01 y JSON portátil de dos minutos verificados. En ejecución desde las 03:18, `node work/mediahora.mjs` en la versión portátil previa al indicador de caché. Pendiente recoger la serie, volver a generar los HTML y comprobar Reintentar tras un fallo de carga.


## 03:16 · A · Medición continua

`route.js`, `measure.js`, `metrics.js`, `metrics.test.js`, `bench.mjs`, `report.mjs`, `field.js` y `viewer.js`. [Dos minutos de día y dos de noche](MEDICION.md) en emulación, sin tramos bajo 30 FPS. En curso comprobación sin conexión y ampliación a media hora con memoria acotada.


## 03:10 · A · Actualizaciones de instancias

`quality.js`, `quality.test.js`, `bench.mjs`, `measure.js` y `report.mjs`. [Series subidas](MEDICION.md) con 36–37 % menos bytes en atributos. Sin divergencias en 24 capturas. Siguiente paso R01, extender la medición temporal evitando que instrumentar el paseo sea la causa del consumo de memoria.


## 03:06 · A · Tramos y cámara de borde

`visibility.js`, `terrain.test.js`, `measure.js`, `bench.mjs`, `viewer.js`. [Series y comprobaciones de bordes](MEDICION.md). R07 continúa midiendo actualizaciones de matrices y color al cambiar el conjunto de instancias visibles.


## 03:01 · A · Controles de inicio

`loading.html`, `viewer.js` y `report.mjs`. [Serie interfaz y diagnóstico](MEDICION.md). Vuelve a R07 para reducir llamadas de terreno sin transferir índices en cada fotograma.


## 02:55 · A · Entrega local portátil

[Medianas de 24 pasadas y comandos](MEDICION.md). `preview.mjs`, `assets.mjs` y `viewer.js` generan work/portable/index.html para el paseo con tiempo y transporte, y work/field-portable/index.html para la prueba sin consola, verificados sin conexión. R08 queda pendiente de móvil. R09 vuelve a la pausa de los fotogramas iniciales.


## 02:52 · A · Servidor de medición local

`local.mjs`, `bench.mjs`, `sector.mjs`, `field.js`, `metrics.js` y `report.mjs`. [Banco local y resultados](MEDICION.md) en bucle local con HTML comprimido. El teléfono sigue sin probar. En curso, consolidar la serie comprimido en escritorio y táctil simulado.


## 02:50 · A · Hojas

`leaf-strip.py`, `preview.mjs`, `assets.mjs`, `planting.js`, `viewer.js` y una línea de `src/green/mat.js` para deducir el número de filas. [Serie hojas](MEDICION.md). Diferencias de filtrado en vegetación. R08 sigue con compresión HTTP y verificación local del banco de campo.


## 02:47 · A · Paquete de modelos

`assets.mjs` y `viewer.js` separan los modelos en el formato HTTP. [Serie modelos](MEDICION.md) idéntica en las 27 vistas. R08 sigue con las cuatro celdas usadas del atlas de hojas.


## 02:46 · A · Viario en segundo plano

`terrain.js`, `terrain.test.js`, `split-grid.js`, `road-worker.js`, `viewer.js`, `bench.mjs`, `report.mjs` y `metrics.js`. [Series viario y viario2](MEDICION.md). Primer dibujo caliente diurno 1781,6 ms. Verificada la caída a cálculo local. Sigue R08 con modelos repetidos y atlas de hojas.


## 02:41 · A · Cielo y diagnóstico de inicio

`viewer.js` añade tiempos por fase y `daylight.js` libera el generador de cielo. [Fases y cielo](MEDICION.md) idénticos en 27 vistas. Se descartó la compilación anticipada de efectos. R09 continúa con el ajuste del viario al MDT en paralelo a la construcción de la escena.


## 02:38 · A · Medición aislada

`bench.mjs --fresh` abre Chrome por pareja. [Proceso frente a referencia](MEDICION.md). R01 queda pendiente de terminal. Retomar R09 para medir y adelantar trabajo gráfico de arranque sin alterar el recorrido ni el mapa.


## 02:37 · A · Procedencia de R01

`preview.mjs`, `bench.mjs`, `measure.js`, `metrics.js` y `report.mjs`. [Serie referencia y cobertura](MEDICION.md). Doce pasadas verificadas en escritorio y otras doce en emulación DPR 2. Continúa R01 con aislamiento del proceso de Chrome por pareja.


## 02:34 · A · Cierre local de G-D2 y vuelta a R01

`planting.js` y `weather.js` comparten viento por posición y hora de animación. [Dos series fijas idénticas y pruebas](MEDICION.md). Pendientes móvil físico y escucha humana. Revisar la procedencia de las series y evitar que el informe combine configuraciones incompatibles.


## 02:32 · A · Reflejos de lluvia

G-D2 continúa. `preview.mjs`, `optics.js`, `weather.js` y `viewer.js` permiten comparar lluvia fija y reflejos. [Series mojado, espejo, rasantebase y rasante](MEDICION.md). Siguiente paso, coordinar viento de las copas con la meteorología y verificar el mapa.


## 02:30 · A · G-D2 en curso

Mezcla posicional en `ambience.js`, `ambience-worker.js`, `weather.js`, `mobility.js`, `viewer.js` y `flow.test.js`. [Prueba de señal y límites](MEDICION.md). El mapa silencia la salida y el control libera el contexto. Siguiente paso, evaluar reflejos de calzada bajo lluvia.


R09 · Codex A, 77b6. [Entrada y salida](MEDICION.md) en tools/canaveral/{optics.js,viewer.js,preview.mjs,bench.mjs,measure.js,report.mjs}. Con --pages --stream --prewarm --map-warm --volume --weather --transit se probaron en Chrome los cuatro perfiles y automático en dos formatos, mapa, plano, 3D, paseo y retorno. work/profiles.mjs comprobó 18 capturas sin error WebGL. Se conserva desde-mapa2. Siguiente G-D2 para verificar y mejorar la mezcla por calle.


R10 · Codex A, 77b6. [Resultado de grupos](MEDICION.md) en tools/canaveral/{visibility.js,terrain.test.js,viewer.js,bench.mjs,measure.js,preview.mjs,report.mjs}. 36 capturas fijas idénticas. 32 recorridos con consulta GPU válida. El menor número de triángulos no asegura menor tiempo. Siguiente R09 para medir y resolver el primer mapa.


R01 · Codex A, 77b6. [Serie conjunto](MEDICION.md) en tools/canaveral/report.mjs con --sources. Completadas 24 mediciones en dos formatos, sin dispositivo físico. Siguiente R10 para ensayar recorte de grupos de índices del viario.


R01 · Codex A, 77b6. [Exportación](MEDICION.md) en tools/canaveral/{field.js,metrics.js,measure.js,quality.js,solar.js,viewer.js,preview.mjs,bench.mjs,report.mjs}. work/field/index.html sin servidor y variante HTTP local probadas por emulación con work/{field,field-http}.mjs. JSON de día, noche y control por HTTP. Pendiente teléfono. Continúa R01 con prueba integrada.


G-D1 · Codex A, 77b6. [Transporte](MEDICION.md) en tools/canaveral/{fleet.js,flow.js,flow.test.js,solar.js,transit.js,transit.py,transit.test.js,mobility.js,viewer.js,route.js,measure.js,bench.mjs,preview.mjs}. 22 pruebas correctas y 48 capturas de bus4. Verificado el panel combinado con --weather. Solo tramo del piloto, modelo y tiempos aproximados. Siguiente R01, permitir la exportación local desde teléfono sin consola.


G-D1 · Segundo hito en 77b6. tools/canaveral/{transit.py,transit.js,transit.test.js,viewer.js,preview.mjs}. Con work/canaveral/crtm.zip usar python tools/canaveral/transit.py y node tools/canaveral/preview.mjs --pages --transit. Comprobados en Chrome los cuatro selectores de parada con work/bus.mjs en 960 × 540 y 390 × 844. Fecha fuera de muestra, N6 tras medianoche y prueba unitaria de cambio de día correctas. Siguiente simular el tramo entre paradas.


R08 · Codex A, 77b6. [KTX2 y WebP reducido](MEDICION.md) en tools/canaveral/{paving-bc1.py,paving-ktx.mjs,paving-array.js,assets.mjs,preview.mjs,daylight.js,viewer.js,bench.mjs,sector.mjs,measure.js,route.js}. Capturas próximas y generales. Comprobados --ktx --small-webp y --no-s3tc en escritorio y táctil simulado, sin errores WebGL en las pruebas instrumentadas. Pendiente hardware móvil. Siguiente G-D1, comprobar fuentes de transporte.


R09 · Codex A, 77b6. [Segunda pasada](MEDICION.md) en tools/canaveral/{preview.mjs,viewer.js,optics.js,measure.js}. 20 pruebas correctas. Series viajes, previa2 y calor-{antes,despues}, sin diferencias en 18 capturas con --sight. La precarga reduce la pausa al girar. Pendiente primer mapa. Retomar R08 con BC1 local en KTX2.


R13 · Codex A, 77b6. [Banco de sector](MEDICION.md) en tools/canaveral/{measure.js,sector.js,sector.mjs}. Revisadas dos cámaras con WebGL2, compatibilidad, WebGPU y TSL en work/results/sector. Pendiente ThreeRT nativo. Siguiente R09 para aislar las pausas de los saltos.


G-D1 · Codex A, 77b6. [Cruce](MEDICION.md) en tools/canaveral/{flow.js,flow.test.js,mobility.js,signals.js,viewer.js,preview.mjs,route.js,measure.js,bench.mjs}. 20 pruebas correctas con node --test tools/canaveral/*.test.js. Revisadas 18 tomas en work/results/cruce y combinación con meteorología y sonido. Quedan rutas y horarios contrastados y revisión de iluminación de vehículos. Siguiente R13.


G-D2 · Codex A, 77b6. [Protocolo](MEDICION.md). tools/canaveral/{weather.js,ambience.js,ambience-worker.js,viewer.js,preview.mjs,daylight.js,bench.mjs}. Compilación --weather y pruebas con work/weather-audio.mjs en dos formatos, cuatro estados, reloj, mapa y creación de PCM. Pendientes escucha y rendimiento físicos. Siguiente G-D1.


R12 · Codex A, copia 77b6. [Resultados](MEDICION.md) en work/results/{luz-base,sondas,sondas2}. tools/canaveral/{probes.js,daylight.js,preview.mjs,bench.mjs,route.js,compare-frames.py}. Capturas Chrome diurnas, de ocaso y nocturnas y 17 pruebas locales correctas. El acceso comercial pierde lectura con sondas frías. Ajustado el rebote sin activar por defecto. Siguiente G-D2.


R10 · Codex A, 77b6. [Resultados y órdenes](MEDICION.md). tools/canaveral/{visibility.js,viewer.js,terrain.test.js,route.js,measure.js,bench.mjs,preview.mjs,compare-frames.py}. Verificadas las series franja, volumen, muros y vista-{base,volume,walls} en Chrome. Sin diferencias de píxeles ni triángulos de sombra en las vistas fijas. Comprobada la recuperación al girar y la exclusión de proyectores. Siguiente R12.


G-B3 · Codex A, copia 77b6. [Resultados](MEDICION.md). tools/canaveral/{district-terrain.js,terrain.test.js,rim.py,assets.mjs,neighbourhood.js,viewer.js,preview.mjs,measure.js,bench.mjs,route.js}. Capturas Chrome de día y noche por --limits, --jumps y recorrido. 16 pruebas locales correctas. MDT y límite copiados a work/atlas. Franja generada en work/canaveral/rim.gz. Mantener el límite jugable y el viario original. Siguiente R10.


R09 · Codex A, copia 77b6. [Resultados y órdenes](MEDICION.md). tools/canaveral/{district-pack.js,district-worker.js,detail.js,detail-worker.js,viewer.js,neighbourhood.js,neighbourhood.test.js,optics.js,preview.mjs,measure.js,bench.mjs,route.js}. Chrome, work/results/{r09,r09b,saltos,libera}, 16 pruebas locales correctas. Cuatro viajes de ida y vuelta con cancelación y liberación. Corregida la retención del historial de movimiento. Quedan pausas en viajes rápidos y validación física. Siguiente G-B3.


R08 · Codex A, copia 77b6. [Protocolo y bytes](MEDICION.md). tools/zip.mjs exporta pack, tools/canaveral/{assets.mjs,bench.mjs,measure.js,report.mjs,preview.mjs,daylight.js,planting.js,neighbourhood.js,viewer.js}. En work/results/r08 están 24 navegaciones y capturas. 72 paquetes equivalentes y 13 recursos externos. CPU y RAM de Chrome en escritorio y táctil simulado. Verificado el visor --pages por file://, plano, 3D y paseo con work/smoke.mjs. Pendiente probar KTX2/Basis y teléfono. Sigue R09.


R07 · Codex A, copia 77b6. [Resultados](MEDICION.md) en work/results/{r07,multi,r07b}. tools/canaveral/{sectors.js,viewer.js,quality.js,inspector.js,measure.js,bench.mjs,quality.test.js,neighbourhood.test.js}. Chrome, capturas de día y noche, node --test tools/canaveral/*.test.js (15 correctas), preview.mjs --pages y --bench. De 204,60 a 154,97 llamadas de paseo diurno, 587 a 143 en el retorno al mapa. Pendiente móvil físico. Siguiente R08.


A1/R01 · Codex A, 49b3df20 separado, copia 77b6. [Protocolo y equipo](MEDICION.md). Añadidos tools/canaveral/{bench.mjs,measure.js,report.mjs,route.js} y docs/project/MEDICION.md. Cambios sobre preview.mjs y viewer.js heredados. Capturas diurnas y nocturnas en work/results/base/desktop-1, posiciones de las once paradas sin corrección. Medición base en work/results/r01. Pendiente móvil físico. Siguiente R07. Conservado P3-70 y el resto de cambios heredados.

## Historial previo

P3-72 cerrada. Codex, develop 49b3df20, turno libre. Actualizados AGENTS.md y docs/project/{REFERENCES,ROADMAP,DECISIONS,STATUS,TASKS,HANDOFF}.md. Conservados los cambios anteriores de P3-71 y las dos copias nocturnas, ya cerradas. Revisados Google Imágenes, Maps, enlaces relativos y git diff --check. Al integrar B, asociar la foto manual de Loterías con la ficha de Delibes 25 y comprobar el interior actual de Ferrokey. Sin cambios del visor.

P3-71 · Coordinación preparada en develop 49b3df20. Chats A (worktree 77b6, R01) y B (worktree bffc, G-B2) activos en copias independientes. Verificados con git worktree list y lectura de sus reservas. Seguimiento local cada diez minutos hasta las 07:00 de Madrid del 2 de enero de 2027. Para el cierre, leer ambos relevos, distinguir medición física y simulada, resumir evidencias y revisar posibles solapes antes de integrar. Sin publicación ni fusión automática.

Cambios de coordinación en docs/project/{FACHADAS,ROADMAP,STATUS,TASKS,DECISIONS,HANDOFF}.md. Conservados los cambios locales detallados en P3-65. Comprobaciones con git status -sbuall y git diff --check. La reserva de preparación queda libre en la copia principal. El trabajo de las otras dos copias continúa.

P3-70 cerrada. Codex, develop 49b3df20, turno libre. Dos líneas en PROJECT.md y docs/project/{ROADMAP,FACHADAS,STATUS,DECISIONS,TASKS,HANDOFF}.md. Conservados los cambios locales detallados en P3-65. Revisados enlaces, 18 referencias sin duplicar y git diff --check. Pendiente autorización para R01 y ficha G-B2, por turnos. Sin implementación.

P3-69 cerrada. Codex, develop 49b3df20, turno libre. Plan general integrado en PROJECT.md y docs/project/{ROADMAP,FACHADAS,DECISIONS,STATUS,TASKS,HANDOFF}.md. Conservados los cambios locales detallados en P3-65. Revisados enlaces, ocho fases, 18 prioridades y git diff --check. Pendiente autorización para R01 y ficha G-B2. Sin implementación.

P3-68 cerrada. Codex, develop 49b3df20, turno libre. Plan listo para revisión en docs/project/{FACHADAS,INTERIORES,ROADMAP,STATUS,DECISIONS,TASKS,HANDOFF}.md. Conservados los cambios locales detallados en P3-65. Revisados enlaces relativos y git diff --check. Pendiente aprobación para empezar por R01 y G-B2. Sin cambios de juego.

P3-67 cerrada. Codex, develop 49b3df20, turno libre. Criterio por estancia en docs/project/{FACHADAS,INTERIORES,ROADMAP,DECISIONS,TASKS,HANDOFF}.md. Conservados los cambios locales detallados en P3-65. Revisados enlaces locales y git diff --check. Pendiente elegir transición de entrada. Sin implementación.

P3-66 cerrada. Codex, develop 49b3df20, turno libre. Alcance de R11 en docs/project/{FACHADAS,INTERIORES,ROADMAP,STATUS,DECISIONS,TASKS,HANDOFF}.md. Conservados los cambios locales detallados en P3-65. Comprobar con git diff --check y git status -sbuall. Siguiente decisión sobre estancias sin fotos ni planos. Sin implementación.

P3-65 cerrada como actualización documental. Codex, develop 49b3df20, turno libre. [Plan de desarrollo](ROADMAP.md), [resumen](FACHADAS.md), [investigación](INTERIORES.md), TASKS, STATUS, DECISIONS y HANDOFF. Comprobados git diff --check, destinos relativos y correspondencia R01–R13 con el tablero. Documentación sin commit. Se mantienen los cambios anteriores de PROJECT.md, docs/project/{BUILDINGS,DECISIONS,HANDOFF,PILOT,ROADMAP,STATUS,TASKS}.md y tools/canaveral/{gamepad.js,gamepad.test.js,viewer.js,preview.mjs}. Sin cambios de juego en este turno. Siguiente paso de planificación, concretar qué puertas se podrán usar. R01 y las fichas de G-B2 esperan autorización. Sigue pendiente medir en móvil físico.

P3-64 cerrada por Codex en develop, 49b3df20. Turno libre. Objetivo fotográfico documentado en [Proyecto](../../PROJECT.md), [Fidelidad](BUILDINGS.md), ROADMAP, DECISIONS, TASKS y HANDOFF. Enlaces locales, coherencia y git diff --check revisados. Sin cambios de juego. Se conservan los cambios locales de P3-63 enumerados abajo. Cuando se autorice G-B2, reunir fotos del propio bloque por cara y reservar lo genérico para las partes sin datos.

P3-63 cerrada en local. Codex, develop 49b3df20, turno libre. P3-62 publicado y verificado. Sin commit ni publicación de P3-63. Cambios en tools/canaveral/{gamepad.js,gamepad.test.js,viewer.js,preview.mjs} y docs/project/{PILOT,STATUS,TASKS,ROADMAP,DECISIONS,HANDOFF}. npm test (86), node --test tools/canaveral/*.test.js (14), npm run build:canaveral y node tools/canaveral/preview.mjs correctos. Chrome con mando simulado mediante auxiliares locales node work/debug61.mjs y node work/pad63.cjs. Verificados conexión en mapa, giro, zoom, paseo, desconexión, regreso y bloqueo solar. Sigue probar mando físico Xbox y Android.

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
