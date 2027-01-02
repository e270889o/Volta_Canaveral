# Registro de decisiones

## PUB-05 · Referencias para la calidad visual

Volta y Noosa son las referencias principales elegidas para el aspecto del proyecto. Volta aporta técnicas reutilizables para la calle y Noosa sirve para evaluar el acabado de cerca. Para decidir qué hay en cada lugar prevalecen las [referencias de El Cañaveral](REFERENCES.md). La entrega de P3-89 y P3-90 cubre los interiores y su visibilidad desde la acera.

## P3-90 · Iluminación de interiores y materiales

Calcular fuera del visor las sombras del mobiliario fijo sobre el suelo, las paredes laterales y el fondo de cada local. Compartir dimensiones y generador de objetos entre el cálculo y el paseo. Conservar en el repositorio el WebP de luz para que una compilación normal no necesite repetir el trazado. Regenerarlo al cambiar las salas siguiendo [Interiores](INTERIORES.md). Las personas y las hojas móviles quedan fuera del cálculo de luz estática.

Compartir una textura de acabados y una de impresos originales. Seleccionar la variante por instancia sin crear un material por envase. Carteles, rótulos interiores, etiquetas y objetos ilustrativos se sustituyen cuando existan datos propios. Las fotos del móvil tienen prioridad, incluida la separación de Loterías respecto de Ferrokey.

En el arranque a pie, aprovechar la compilación asíncrona de la calle para preparar los escaparates visibles en el punto de partida. La caché existente se invalida con el movimiento de la cámara o de los clientes. Se acepta el pequeño coste de carga observado a cambio de reducir el pico del primer dibujo. [Comparación en el dispositivo](MEDICION.md).

## P3-89 · Silueta de los objetos de primer plano

Dar prioridad a los objetos identificables por su contorno al acercarse. Compartir mallas e instanciar componentes por perfil dentro de cada sala. Conservar en la proyección del escaparate el mismo modelo que se recorre a pie. Eliminar piezas pequeñas y simplificar la geometría lejana con histéresis. Los comedores aproximan el efecto de las lámparas y los apoyos sin una luz dinámica ni un mapa de sombra por mesa. No se incorpora la prueba previa de focos en tiempo real.

Los objetos de catálogo son muestras sustituibles. No deducir marcas, productos reales, decoración ni una distribución distinta por analogía con las capturas de Noosa. Mantener la separación actual de Ferrokey y Loterías y el criterio de fuentes de [Edificios](BUILDINGS.md).

## PUB-04 · Publicación conjunta de P3-87 y P3-88 · dc874e5b

La solicitud de publicación cubre el piloto de Delibes y la corrección de perspectiva con la configuración validada. Mantener la sombra cercana opcional en Ultra y conservar fuera de Git las referencias fotográficas y las pruebas privadas. Usar la integración existente de `origin/develop` con el Pages de El Cañaveral.

## P3-88 · Un punto de vista para las dos cámaras

Usar la misma posición física para la vista de calle y la de la sala. Aplicar los dos ejes locales, incluido el avance negativo tras cruzar el umbral. La altura de referencia es la rasante de la puerta. Al mirar hacia fuera, recortar los volúmenes del edificio y las carpinterías fijas hasta 23 cm delante del origen, conservando el vidrio y las hojas móviles de la sala. No recortar personas, mobiliario ni viales. El plano permanece inactivo bajo el suelo fuera de la visita. Al preparar los materiales se fija el número de planos. El recorte global ensayado al entrar elevaba los programas de 115 a 184 en la serie de escaparates y provocaba una pausa inicial. La versión local usa 124.

Omitir la calle solo si queda fuera del encuadre el frente completo con margen y el ojo ya ha cruzado el umbral. Esto depende de que ambos laterales, fondo, suelo y techo sean opacos. Para locales futuros con más de una salida o ventanales laterales, incluir todos los huecos antes de aplicar esta optimización. Reiniciar el historial temporal al ocultar el exterior. Mantener el avance del mundo.

## P3-88 · Validación de la primera integración

Extender a la misma fachada el tratamiento de barandillas tras detectar en la vista elevada la diferencia entre vidrio y peto opaco contiguos. Conservar un solo lote sin emisión. Para Ferrokey, oclusión precalculada a partir del surtido estático e iluminación compartida entre la proyección y la sala. Evitar el coste de renderizar otra vista de la calle para reflejos. Separar `--alzado` de `--delibes` y contrastar el percentil 95 en el Android además de la tasa media.

## P3-88 · 02/01/2027

Reconstruir por cara manteniendo huellas, ejes, huecos, acceso y material acreditado. Preferir geometría donde cambia la silueta, la sombra o el paralaje. Crear el detalle repetitivo por módulos instanciados y el acabado pequeño por material. El [control de Blender](DELIBES25.md) multiplicó por nueve los triángulos al biselar todas las cajas. Reservar modelado singular para elementos que justifiquen su coste. Las mediciones de descarte por caja son una hipótesis hasta validar los pases y los tiempos.

## P3-87 · Resultados del piloto

NA1 se activa solo bajo petición en Ultra diurno. La densidad teórica cercana mejora 2,7 veces, con sobrecoste en el percentil 95 de GPU y en la prueba de la Thor. Antes de plantear su activación, reducir el trabajo por actualización (NA1b) y repetir el recorrido. La adaptación de ShaderChunk supone Three r188 y una sola pareja de luces direccionales con sombras. Revisarla al cambiar de versión o de luces.

NB1 conserva el soporte de colisiones del expositor y el material de Ferrokey. Una familia de seis herramientas comparte instancias y dos niveles de detalle entre la sala y su proyección. La foto 035 manda sobre la anchura histórica. Los productos son una hipótesis sustituible.

## P3-87 · 02/01/2027 · Calidad a pie de calle

El primer tramo de Miguel Delibes será la referencia visual y de coste antes de extender el nuevo detalle. Noosa orienta las técnicas, las fotografías del barrio deciden qué representar. Mantener Three.js y la web actual operativa. Evaluar WebGPU y TSL de forma incremental y ThreeRT en un ensayo nativo independiente. No trasladar código, modelos ni texturas de Noosa sin acreditar permisos. Reutilizar la escena, los datos geográficos y la simulación del barrio.

La prioridad se decide por mejora visible en las mismas cámaras y coste medido por dispositivo. Separar píxeles calculados, fotogramas presentados y tiempo hasta poder caminar. Registrar un resultado negativo cuando una prueba falle. Las referencias externas con escenas y resoluciones distintas sirven para formular hipótesis.

## P3-86 · 02/01/2027

El yacimiento es una intervención ficticia para el juego. La foto del garaje fija la ubicación. La referencia del mamut guía la composición, con hielo, maquinaria y barreras. Mantener el subsuelo separado del terreno y las fotos privadas fuera de Pages.

Publicación de 57a1c827 por la integración de origin/develop con Pages de El Cañaveral. El enlace con fragmento `#mamut` llega al portón. El inicio normal se conserva para el resto de visitantes.

## P3-85 · 02/01/2027

Mantener una ficha por original en cada índice privado, unidas por SHA-256 e identificador de captura. Usar nombres de edificios y rasgos visibles en lugar de letras de trabajo. Registrar vistas secundarias en la misma ficha, sin sumar fotos ni deducir parcelas solo del rumbo EXIF.

## P3-84 · 02/01/2027

Usar las vistas cruzadas de Escobar para distinguir los testeros de las fachadas a calle. Conservar en el plano las huellas catastrales y en el paseo dar profundidad a las terrazas y al paso entre pilares. Las dos parcelas centrales conservan los nueve volúmenes originales para el plano. Al pasar a la calle se ocultan juntos por identificador de edificio para evitar duplicar paredes y ventanas. Se conserva la colisión catastral y se añaden los cierres de patio. Los retornos no acreditados quedan provisionales.

La decisión de iluminación se mantiene en un solo vidrio por hueco. Los montantes, protecciones, persianas independientes y cierres de terraza no añaden otra luz. Se amplió la prueba de compactación a las tres piezas de Escobar.

## P3-83 · 02/01/2027

Separar las fotos HEIC del teléfono de los barridos panorámicos en photo_collections. Conservar rumbo real y error horizontal EXIF sin corregir la posición ni deducir la parcela solo del rumbo. Los JPEG son previsualizaciones locales.

## P3-82 · 02/01/2027

Conservar la parcela de cp.ndjson y distinguir la huella estimada en la ortofoto municipal de las partes oficiales ausentes en bu.ndjson. La referencia de parcela permite detectar una futura duplicación al regenerar el distrito. El teléfono prevalece para los alzados visibles.

## P3-81 · 02/01/2027

Mantener el cotejo visual del teléfono en un índice privado por SHA-256, separado de los candidatos automáticos. Un rumbo puede apuntar a la acera opuesta o al fondo de la calle. El inventario recupera el cotejo al regenerarse.

## P3-80 · 02/01/2027

Mantener la identidad de cada peatón al cruzar el umbral reutilizando su malla. Invalidar la proyección del escaparate mientras cambia la sala. El giro de Escobar consume viajes ya generados a partir de 11391. Usar distancia recorrida sobre el arco para la frenada y orientar también la sombra y la colisión del vehículo. La cuota y la fase transversal son supuestos por validar. [Detalle](MOVILIDAD.md).

## P3-79 · 02/01/2027

Usar 11391 como única referencia inicial y un reparto estimado a partes iguales entre sentidos. No sumar puntos consecutivos. Conservar los viajes en curso al cambiar el reloj. El XML admite CORS, por lo que el piloto consulta directamente en Worker con opción de desconexión y perfil histórico integrado. Aplazar la caché compartida y la red completa. [Método y límites](MOVILIDAD.md).

## P3-78 · 02/01/2027

Dar a cada desplazamiento un origen, un destino y una razón. Mantener el itinerario fuera de cámara y conectar modos en puertas, aparcamientos y paradas. Separar tasas medidas, perfiles históricos y demanda sintética. Un aforo no identifica una ruta. No usar tráfico en directo cuando el reloj simulado esté en otra fecha. [Evidencia y límites](MOVILIDAD.md).

## P3-77 · 02/01/2027

Reutilizar los modelos y poses del repositorio en los dos cruces y el revelado de Finish en el paseo. Conservar WebGL2 en Pages, comprobar los efectos con perfil fijo y valorar también carga y memoria. No extrapolar cifras de una GPU de portátil ni confundir una pantalla a 60 Hz con margen GPU. [Alternativas y siguientes pruebas](GRAFICOS.md).

## P3-76 · 02/01/2027

Reutilizar la sala para el escaparate y la visita. Compartir proyección entre paños del mismo comercio, actualizarla al desplazarse y limitarla por distancia y perfil. Cruzar andando en ambos sentidos. Conservar la acción especial de Megafruta. Las fotos propias mandan sobre la antigua planta de Ferrokey. Distinguir las propuestas de los elementos documentados en [referencias](REFERENCES.md).

En Chrome de AYN Thor los ejes 2 y 3 gobiernan la cámara. Admitir seis ejes y 17 botones sin mapeo tras detectar centrado, para evitar giro permanente por gatillos en reposo a −1.

## P3-75 · 02/01/2027 · Configuración pública y visitas

La compilación de Pages incluye datos procesados versionados en tools/canaveral/data/runtime para no depender de work ni de las copias nocturnas. El atlas compacto requiere siete celdas tras integrar las especies de B. El fichero de transporte procede del GTFS procesado por transit.py. Se mantiene la atribución en el reloj. Cada coche móvil selecciona una sola carrocería entre las variantes aparcadas.

[Visitas](../../tools/canaveral/shop-visit.js) reutiliza el interior y la puerta del ensayo de Ferrokey. Cada sala se crea al primer acceso. Una cámara local recorre el interior y la exterior se queda en el umbral para mostrar la calle tras el vidrio. Esto aproxima el paralaje hacia fuera. Los límites de Ferrokey y Loterías son independientes. Las salas son recreaciones, con muebles por actividad donde falta evidencia. Se conservan las [prioridades de fuentes](REFERENCES.md). La medición, los formatos alternativos de textura y las pruebas de motor siguen como herramientas separadas.

## 2027-01-02 · P3-73 · Integración en develop

Se conservan los lotes, la carga y las fases de semáforo de A con el arbolado, los huecos y las cámaras de B. El paseo principal mantiene WebGL2. La entrada continua sigue en el ensayo independiente hasta verificar colisión, coste y giro en dispositivo físico.

La foto manual y la confirmación del usuario prevalecen sobre el frente histórico. Ferrokey ocupa provisionalmente u 9–15 m y Loterías 15–18,71 m. La proyección del interior termina en su medianera. Se elimina el 25 como supuesto número de administración. Los demás escaparates usan los atlas existentes, sin emisión residencial ni fotos de terceros. Ver [fuentes y límites](REFERENCES.md).

## Cierres originales de las dos copias · historial anterior a la integración

## B1 · Cierre local del 02/01/2027

- Contar grupos de caras documentadas por separado de la aprobación de un bloque. Conservar supuestos y fechas en las [fichas](BUILDINGS.md#fichas-por-inmueble--b1). Sin muestra positiva de altura de edificio en la cobertura consultada, las cotas por fotografía son estimaciones.
- Mantener el generador del 25 por su menor coste frente al GLB de control. Preservar el centro y el rol del cristal entre niveles de detalle. En el paseo se simula la profundidad del escaparate. Probar la entrada de forma aislada mientras falten medidas del acceso y presupuesto de rendimiento.
- Comparar las 13 series sobre una sola compilación. Separar las cámaras con referencia de los controles y las pruebas de móvil emulado de la validación en dispositivo físico.

[Historial de la línea B](BITACORA_B.md#decisions) · 02/01/2027.

## 2027-01-02 · Configuración de referencia al cierre de A

Conservar la franja de hojas sin pérdida, los pavimentos WebP de 512, la carga en segundo plano, el descarte por volumen y la preparación gráfica para las mediciones de referencia. Los grupos de viario y la compresión adicional de color no acreditaron una mejora de tiempo en el equipo local. Mantener el transporte con una hora manual en los ensayos de fecha fija. En caso de caídas de rendimiento, conservar la primera observación y separar las repeticiones instrumentadas.


## 2027-01-02 · Comparación temporal de R01

Dar por terminado el recorrido cronometrado al llegar a la última cámara y medir el mapa aparte. El ensayo breve conserva la convención inicial para comparar con las primeras series. En media hora mostrar por vuelta los FPS, el mínimo en cinco segundos y el máximo de memoria JS cuando esté disponible.


## 2027-01-02 · Margen conservador del viario

Para la prueba de grupos de índices, aceptar un ligero aumento de triángulos si se evitan reconstrucciones a cada paso. El criterio de renovación incluye la orientación de los seis planos y el tamaño de la malla. Se mantiene la comprobación de visibilidad de la malla completa en cada fotograma.


## 2027-01-02 · Conservar el muestreo del cielo

Precalcular los índices por eje sin cambiar las distancias de los rayos ni las alturas. Mantener la lectura de la rasante y la altura del edificio con los dos bytes originales para el reloj. El nuevo cálculo de CPU no activa por defecto el experimento de sondas.


## 2027-01-02 · Separar fidelidad de color y transparencia de vegetación

Conservar la franja RGBA exacta y ofrecer por separado una variante con compresión de color. En ambos casos comprobar las cuatro celdas y mantener el canal alfa completo para que la cobertura de las hojas siga el mismo patrón.


## 2027-01-02 · Regularidad de los autobuses del piloto

Adaptar la velocidad a la distancia y tiempo disponibles sin superar 9 m/s ni anteponer la hora al paso peatonal o a los semáforos. Mantener el panel de horarios como referencia estática. Los retrasos de la animación se evalúan con la misma red de cruces y el extracto local del visor.


## 2027-01-02 · Medición larga acotada

En media hora conservar 360 ventanas de cinco segundos, estadísticas acumuladas y cuatro fotogramas de referencia. Para el p99 se usa un histograma de décimas de milisegundo. El último cubo indica saturación desde 999,95 ms. Conservar el máximo exacto, los tramos vacíos y el pico de heap por ventana. Separar las señales de transferencia observadas de la caché declarada por el usuario.


## 2027-01-02 · Separar estabilidad y diagnóstico

El recorrido breve identifica el coste por origen. Para estabilidad se fija el tiempo de paso por cámara y se cuentan fotogramas por ventanas de cinco segundos, incluidas las vacías. La media global puede ocultar un bloqueo. La descarga local queda sin dato y la emulación nunca valida la meta de móvil físico.


## 2027-01-02 · Actualizaciones parciales de instancias

Conservar matrices, colores y rol de cristal en la misma posición cuando no cambia el índice de origen. Subir el intervalo modificado y acumular cambios aún no enviados. Medir aparte el tráfico de búferes y el tiempo de fotograma.


## 2027-01-02 · Tramos de suelo y tiempo de animación

Agrupar teselas contiguas solo dentro de la opción de volumen y conservar el control separado en el banco. Limitar el tiempo de movimiento al intervalo de 0 a 50 ms tras la compilación, también al controlar el mapa.


## 2027-01-02 · Controles inertes durante la preparación

Permitir que Chrome pinte los controles a pie mientras se compilan los materiales. Conservar su bloqueo hasta retirar la pantalla de carga y registrar ese momento independientemente del primer dibujo.


## 2027-01-02 · Separar demostración y prueba sin consola

La variante portátil incluye los paquetes en el propio documento y puede leerse sin red. Mantener el recorrido de campo sin tráfico ni meteorología al comparar con la referencia. Reservar la medición de descarga para HTTP.


## 2027-01-02 · Identificar la compresión HTTP

Servir solo la página y sus recursos desde bucle local. La compresión de HTML se activa con `--gzip`. Separar las muestras comprimidas para no atribuir a cambios en la escena la diferencia del transporte.


## 2027-01-02 · Hoja de vegetación reducida

Reservar `--leaf-strip` para el atlas del piloto con cuatro celdas. Se ahorran 32 MiB de datos de textura nominales sin reducir la resolución de cada celda. Mantener la hoja completa como referencia visual.


## 2027-01-02 · Modelos en el visor HTTP

Separar coches y mobiliario del documento cuando se genera la salida por paquetes. Verificar el contenido descomprimido antes de guardar el lote con nombre derivado de sus bytes.


## 2027-01-02 · Reparto del corte del MDT

Usar un Worker adicional solo con `--stream` para repartir las superficies regulares del viario. Mantener el ajuste local para piezas transformadas y tareas incompletas tras un fallo. El límite de espera final no mide el coste total de la construcción.


## 2027-01-02 · Recursos de cielo

Generar el entorno una sola vez con los parámetros actuales de Volta y liberar los recursos de cálculo. La preparación de efectos permanece junto a la del paseo porque adelantarla no dio una mejora consistente.


## 2027-01-02 · Separar inicio del proceso y caché HTTP

Usar `--fresh` al evaluar la preparación de gráficos. Sigue disponible la reutilización del proceso entre parejas para comparar con las series históricas.


## 2027-01-02 · Separar las configuraciones de medición

El identificador de compilación, el trayecto y el entorno deben coincidir antes de calcular medianas. Mantener el primer intervalo aparte y mostrar el porcentaje de intervalos posteriores de más de 33,33 ms. Indicar el tipo de equipo de forma explícita.


## 2027-01-02 · Viento por ejemplar

Conservar la fase de la copa al cambiar de detalle con el origen de la instancia. Evitar la actualización continua del mapa de sombras por unos centímetros de movimiento de hojas.


## 2027-01-02 · Reflejos en pantalla

Reservar `--wet-reflections` para quien quiera evaluar el coste extra en lluvia. Implica `--weather` y suma dos pases en Medio. Se conserva la rugosidad de la superficie como alternativa sin esos pases.


## 2027-01-02 · Sonido opcional del tráfico

Compartir dos fuentes por familia y ponderar sus ganancias por velocidad y distancia. Los motores solo acompañan a los vehículos activos con ambiente habilitado. Mantener el silencio al iniciar y en el mapa.


## 2027-01-02 · Alternar entre mapa y paseo

Ofrecer --prewarm y --map-warm por separado. La primera reduce el bloqueo al entrar a pie a costa de preparar más trabajo antes de mostrar el mapa. La segunda prepara los materiales visibles del mapa cuando se empieza a pie. No habilitarlas de forma general sin medir el arranque en el dispositivo objetivo.


## 2027-01-02 · Índices del viario

Mantener --road-groups opcional. Se conservan selección y píxeles, pero el coste de actualizar el índice anula el ahorro de dibujo en escritorio. Separar las pruebas GPU de los tiempos habituales.


## 2027-01-02 · Comparación integrada

Usar conjunto como referencia local de optimizaciones opcionales, separando el primer arranque del proceso de las medianas de visita. Medir el viario antes de introducir más variantes.


## 2027-01-02 · R01 portátil

Usar el mismo cálculo para el JSON descargable y el informe de Chrome. Identificar tipo de equipo y resolución. No inferir móvil físico a partir de la entrada táctil ni asignar bytes de red a un archivo local.


## 2027-01-02 · Tramo de autobús

Separar los puntos de referencia del horario y el centro del vehículo, en especial junto al paso de cebra de Alto del Esparragal. Simular demoras por prioridad peatonal sin modificar el horario de referencia.


## 2027-01-02 · Transporte de referencia

Se usa el GTFS de EMT publicado por el [CRTM](https://crtm.maps.arcgis.com/home/item.html?id=868df0e58fca47e79b942902dffd7da0) con servicios de diciembre de 2026. El paquete del Ayuntamiento del 30 de diciembre solo contenía servicios festivos para las tres líneas. No combinar ediciones. Tratar las horas como referencias de simulación.


## 2027-01-02 · Alternativas de pavimento

Conservar la ruta WebP cuando falta S3TC o falla el contenedor. BC1 de 1024 consume más transferencia que la referencia. Reservar la decisión de calidad por dispositivo hasta medir en móvil físico.


## 2027-01-02 · R09 y primer uso de materiales

Descartado ocultar el piloto por distancia para resolver la pausa. El trabajo aparecía al regresar. Mantener --prewarm optativo para inicio a pie. El beneficio en el paseo debe contrastarse con el arranque y la memoria del teléfono.


## 2027-01-02 · R13 en un banco aparte

La reducción de llamadas del sector recortado no se tradujo en mejoras estables al esperar al dibujo. Mantener el acceso WebGL2 y separar la compatibilidad WebGPU en navegador de la prueba nativa de ThreeRT.


## 2027-01-02 · Circulación opcional

G-D1 comparte el reloj de semáforos y movimiento en --traffic. Conservar la prioridad de quien ya está cruzando aunque cambie la fase. No extrapolar el ciclo local a una frecuencia real.


## 2027-01-02 · G-D2

Preservar la referencia despejada y ofrecer los estados meteorológicos con --weather. Usar los generadores de Volta y preparar el audio solo por acción del usuario. Mantener el mapa legible sin lluvia.


## 2027-01-02 · R12

Mantener las sondas en --probes. El resultado depende del color del rebote nocturno. La luma de las capturas permite comparar legibilidad, pero no demuestra por sí sola precisión lumínica.


## 2027-01-02 · R10

Comparar con capturas sin carga asíncrona de detalle. Limitar el descarte de muros a receptores completamente ocultos. No activarlo de serie por el escaso ahorro frente a las cajas de volumen.


## 2027-01-02 · Horizonte

Conservar índices y normales del mapa para dibujar el terreno por sectores a pie. El MDT periférico opcional es fondo visual, sin destinos. Reutilizar la geometría con identidad de bloque detrás de la niebla. Mantener --dither como experimento.


## 2027-01-02 · R09 por capas

El distrito descomprimido y las colisiones son independientes del detalle descargable. Usar un Worker de arranque y otro para el detalle de proximidad. Al retirar un lote, darlo de baja en el historial de movimiento para evitar retener sus matrices. Dejar --stream en prueba hasta validar los saltos y el móvil.


## 2027-01-02 · Transporte de R08

Mantener la página autónoma para las herramientas por file://. Activar por separado --assets para ensayar descarga HTTP y caché local. Comparar todos los paquetes con el lector original antes de generar la variante LDN2. Mantener la resolución de pavimento reducida como prueba explícita.


## 2027-01-02 · Lotes de R07

Conservar extrusiones para el plano y la identificación de caras. En calle agrupar por material y sector. BatchedMesh ahorra menos de una llamada adicional por fotograma en esta muestra. Mantenerlo como opción de comparación del banco local.


## 2027-01-02 · R01 en la copia A

Fijar cámaras y perfil en una compilación local separada. Medir capturas y tiempos en ejecuciones distintas. Separar el primer intervalo y el mapa del paseo.

## Historial previo

## 2027-01-02 · Referencias por negocio

P3-72. Por indicación del usuario, sus fotos manuales del teléfono prevalecen. Consultar Google Imágenes y Maps para cada fachada e interior comercial. Conservar la separación actual de Ferrokey y Loterías según el [ejemplo documentado](REFERENCES.md).

## 2027-01-02 · Ejecución nocturna en dos copias

Por petición del usuario, el chat principal coordina y los dos chats de implementación avanzan hasta las 07:00 de Madrid. Cada copia conserva un solo escritor. Compartir cámaras y resultados del piloto y revisar diferencias antes de integrar. Sin publicación.

## 2027-01-02 · Dos líneas independientes

P3-70. El usuario elige prioridades separadas para tecnología y arquitectura. La medición del visor y la investigación fotográfica pueden avanzar por turnos sin bloquearse. Se comparan los resultados en el piloto, al ampliar sectores y al probar accesos.

## 2027-01-02 · Plan general

P3-69. La fase 3 incorpora interiores visibles y la fase 6 el acceso transitable. La fase 7 conserva las opciones de producto pendientes. Integrar el plan no inicia su ejecución.

## 2027-01-02 · Paso por el umbral

P3-68. El usuario elige caminar por la puerta sin cortes siempre que sea posible. R11 admite una transición breve cuando el rendimiento la requiera. Validar el cruce en ambos sentidos respecto a R01.

## 2027-01-02 · Fidelidad por estancia

P3-67. Aplicar el mismo criterio al interior visible y al transitable. Reproducir lo documentado y usar genéricos solo para lo desconocido, adaptados a superficie y actividad. Registrar la procedencia para poder reemplazar cada parte provisional.

## 2027-01-02 · Espacios visitables

P3-66. El usuario incluye todos los espacios que podamos reproducir, sin limitar R11 a los comercios. La prueba inicial de una estancia sirve para validar el acceso.

## 2027-01-02 · Profundidad desde la calle y entrada opcional

P3-65. Priorizar la percepción de profundidad al mirar por ventanas y escaparates. Estudiar por separado la posibilidad de entrar por la puerta. El [plan](FACHADAS.md) dejó abiertas las puertas elegibles y el tratamiento de interiores sin referencias. Blender y ThreeRT se evaluarán como opciones. El orden propuesto en el [roadmap](ROADMAP.md) no autoriza la implementación.

## 2027-01-01 · Fidelidad fotográfica en todo el barrio

P3-64. Por indicación del usuario, maximizar el número de edificios reconocibles a partir de fotografías del propio inmueble. La cobertura genérica es provisional y se limita a partes sin datos. La revisión de G-B2 se hace [por cara](BUILDINGS.md) para aprovechar también las referencias parciales.

P3-63 · Leer la Gamepad API del navegador con zona muerta radial y pulsaciones individuales. Reutilizar el movimiento, las colisiones y los límites de cámara existentes.

P3-61 · Los 313 destinos de cruce proceden de nodos con tres o más aristas, agrupados por proximidad y nombres, con acera válida a un máximo de 32 m. El toque libre busca en 45 m y la selección de edificio puede ampliar la búsqueda a 95 m. En ausencia de acera se evita el salto. En móvil sin preferencia guardada se inicia en Automático medio. El mapa automático conserva sombras. Los bordillos y salientes se generan por proximidad, la base y las colisiones quedan disponibles desde el inicio.

P3-61 · Conservar el piloto como referencia local y generar la ampliación por separado con los mismos ejes. Catastro para los bloques, OSM para el viario. No completar automáticamente discrepancias OSM. Clasificar por bloque y fachadas recreadas, sin inferir fidelidad de una foto disponible. Baldosas y contornos ocultables, independientes de las marcas viales.

P3-60 · La cobertura del relieve sigue el anillo municipal del barrio 194. Conservar los ejes, los 8 m de paso, los 648 m de referencia y el ajuste local del pasaje. La delimitación de edificios y calles transitables sigue siendo independiente.

P3-59 · Inspección integrada. El usuario señala y Codex corrige. Conservar el punto y la cámara además de la pieza de origen porque el visor compacta instancias al caminar. La referencia de pieza corresponde a la versión de la escena.

G-B1 · En el pasaje de Delibes a Imperio, interpolar la rasante entre cinco secciones del MDT suavizado, sin contrapendiente ni el talud transversal de las parcelas contiguas. Transición lateral de 18 m. Es un ajuste de ingeniería para el recorrido, no una medición de la calle.

G-B1 · Leer el centro de píxel del TIFF original en EPSG 25830 con su paso real. Mediana 3 × 3 y suavizado gaussiano de 10 m por la cuantización entera. Compartir la malla de 8 m entre peatón y renderizado. Mantener rebajes y bordillos relativos a la rasante, sin atribuirles precisión topográfica.

P3-58 · Mantener el rumbo y la hora solar de Madrid. Ajustar solo el contraste del mapa y advertir del carácter aproximado de las sombras.

P3-57 · Cuando dos barridos mezclen años, usar la obra solo para identificar geometría, priorizar el acabado visible más reciente y contrastar el rumbo con el eje cartográfico. No publicar panoramas ni suplir huecos como observaciones.

P3-56 cerrada. Publicado df7fe728 en [El Cañaveral](https://volta-canaveral.pages.dev/). HTTP 200 con contexto opaco y control Marcas. Pendiente validación en móvil físico.

P3-55 cerrada. Crear explícitamente el contexto WebGL2 opaco. La luz indirecta usa alfa en los búferes de Volta, pero la página no debe mezclarse con ese canal en la salida directa. Separar base y calzada para profundidad limitada. El control Marcas solo afecta a la pintura del mapa.

P3-54 cerrada. Pantalla de carga publicada en [El Cañaveral](https://volta-canaveral.pages.dev/) con b90ca066. Seis etapas reales desde la recepción hasta el primer fotograma, aviso a los 20 s sin avance y opción de reintentar. Incluir el indicador en el primer tramo del HTML antes del JSON pesado. Ceder fotogramas entre etapas. Evitar el render inicial del mapa oculto en móviles.

P3-53 cerrada. Un push de 94eb0c04 a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026, HTTP 200 con iluminación por ventana y sin el patrón de cuadrícula anterior.

P3-52 cerrada. AGENTS.md exige identificar window y room de forma explícita. Los tres generadores de facadeBatch comparten la regla. windows.test.js verifica cristales de igual color y terrazas generadas.

P3-51 cerrada. Solo las ventanas residenciales explícitas y miradores con interior admiten emisión. El color de cristal solo habilita reflejos. La semilla depende del centro de la instancia y se conserva al compactar LOD. Se excluyen cantos y barandillas.

P3-50 cerrada. Codex, develop, a3deb9a4 desde 5c99e3ff. Un push a origin/develop. [Producción](https://volta-canaveral.pages.dev/) verificada el 31/12/2026 con HTTP 200, selector solar, destinos y norte geográfico.

P3-49 sustituye las coordenadas de P3-48. geo.py, pilot.json y las celdas usan ETRS89 / UTM 30N, E 452410, N 4472960. PROJ invierte el centro a 40.40589355, −3.56085650 y da convergencia −0.363553°. Para acimut geográfico A usar A menos convergencia, X este y Z sur. La rotación local de Miguel Delibes (−0.601 rad) ya está en la geometría. Su eje +u apunta a 124.071° reales. No aplicar el giro al sol. Plano ↑ N alinea la cámara con norte verdadero. Se bloquea el build si cambia origen o CRS sin recalibrar.

Se asume un único sol para 512 m, paralaje horizontal medio, 939 hPa y 15 °C. Refracción aproximada de NOAA con extensión polinómica hasta −1°. La luz directa sigue el centro aparente del disco. No predice el primer rayo ni trata el horizonte del terreno.

P3-48 terminada el 31/12/2026. El programa gráfico A–D sigue en [ROADMAP](ROADMAP.md) y [TASKS](TASKS.md). Reloj solar de G-D2 adelantado. Quedan la meteorología y la iluminación local de las luminarias. Siguiente prioridad propuesta G-B1, depurar el terreno antes de afinar sombras de viviendas.

Usar el instante del dispositivo en modo Ahora y hora civil Europe/Madrid para las fechas manuales. Validar hueco y repetición de horario de verano. Modelo solar geométrico según [NOAA](https://gml.noaa.gov/grad/solcalc/calcdetails.html) en 40.40564, −3.56322, corregido al norte de cuadrícula UTM 30. Sin refracción ni nubosidad medida. Luz ambiental legible en el mapa nocturno. La planta conserva alturas, la órbita comparte fachadas y simplifica piezas del paseo antes del LOD. Buscar los destinos sobre triángulos peatonales con holgura y comprobar colisiones. Las comparativas usan 01/02/2026 a las 12:30 UTC.

G-A4. Reutilizar Finish y sus pases de oclusión, contacto, reflejos, acumulación, exposición y revelado. Sustituir solo la integración de rayos por la consulta de cubiertas del piloto. La iluminación indirecta usa una estimación estática propia a la resolución de town.js y Around para el entorno. Los reflejos fuera del encuadre siguen siendo aproximados. No activar desenfoque de movimiento durante la inspección arquitectónica. Bajo y dispositivos sin soporte flotante conservan renderizado directo. La versión local aísla los cambios globales de shaders de Barcelona antes de crear el renderizador.

G-A3. Seis capas de stone.js preparadas con bake-paving.mjs y bake-entry.js en data/paving.json. Pasaje y avenida con mapas de normales, desgaste y rugosidad. Tres vistas Ultra correctas tras corregir GLSL.

G-A2. Finish, shade y gloss en optics.js, con normales y rugosidad de materiales locales. Tres vistas Chrome sin errores de compilación.

G-A1. Around y mapa de rebote con paso RES de town.js en daylight.js. Se aíslan cambios globales de shaders en stock-shaders.js y viewer.js. Build local y tres vistas de compare.mjs correctas.

G-A. Adaptar los módulos de Volta al piloto, mantener Ultra por defecto y separar la validación visual local de las medidas en teléfono.

P3-47. Separar evidencia de cada fachada de la referencia parcelaria. La silueta lejana usa partes de Catastro y MDT filtrado. No extender el relieve al piloto hasta coordinar suelo, accesos, objetos y colisiones.

P3-46. Mantener el volumen simétrico con diferencias en vidrio, pérgolas y acceso al garaje de Imperio Argentina. Medidas estimadas.


P3-45. Separar el bloque de bandas 2331204VK5723A de la plantilla de miradores. Catastro indica cuatro plantas en los extremos. Fotos 005 y 019 distinguen las terrazas de esquina. Alturas en metros aproximadas.


P3-44. Conservar las huellas en la vista general y alternar sus mallas con fachadas locales durante el paseo. Extender el fondo oeste solo al andar. Separar las fotos estimadas de los indicadores de cobertura panorámica.

P3-43. Mantener fotos propias en photo_collections separadas de sweeps porque los rumbos y posiciones son estimaciones visuales, sin GPS EXIF ni nodos panorámicos.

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

### P3-11 · Calidad inicial
Ultra por defecto sin cambiar la selección guardada. Usar dos capas de stone.js y un mapa local de alturas para el piloto fijo. Evitar cargar distritos de Barcelona. Mantener el modo automático disponible.

La cámara inicial mira al bloque blanco desde el mismo punto. La luz lateral usa la paleta de mediodía con dirección artística. El mapa de alturas aproxima la silueta para cristales y la sombra ambiental en pavimento. El mapa de iluminación completo sigue pendiente.

### P3-12 · Evidencia fotográfica
Guardar originales, coordenadas e inventario exclusivamente bajo work/references. La orientación y distancia generan candidatos, nunca una asociación automática definitiva.

P3-12 viario. Aprovechar kerb y side de cada celda con los cortes originales de Volta, sin cargar terreno de Barcelona. Mantener el mapa plano en su base.

P3-12 mobiliario. Compilar banc_fusta sin inscripciones de Barcelona y reutilizar las posiciones aproximadas del bulevar. Revisar la tipología con fotos antes de extenderla.

P3-13. Codex continuará por turnos locales esta noche. Usar geometría de grow.js y hojas de Volta con parámetros aproximados, sin importar posiciones ni especies atribuidas a Barcelona.

Se comparten dos variantes de árbol con dos niveles de índices, hojas de green-leaf.webp y setos de src/models/hedge.js. Atlas incluido en el HTML local, luminarias aproximadas según las fotos. Sin viento ni inventario municipal de especies.

P3-14. Mantener el anclaje comercial de Casa Elías de las celdas y el lado izquierdo de las fotos. No trasladar los toldos de Galerna al mercado. El acceso de la derecha será visual y aproximado.

P3-14. Mantener marcos y umbrales en la malla instanciada y un único plano texturado para el escaparate. Motivo verde, estantes y portal son interpretaciones. Los dos toldos se sitúan en la primera planta. La interacción del archivo permanece en el 25.

P3-15. Identificar cristales de mirador explícitamente en la geometría existente. Adaptar la intersección de habitación de roomLook sin atribuir distribución real a viviendas. Conservar reflexión del mapa y no añadir geometría de interiores.

P3-15. Reutilizar el atributo pane que conserva el LOD. Valor 2 para miradores abiertos. Calcular dimensiones desde las instancias y semilla según posición, con cortinas en plano independiente. Portal, barandilla y persianas cerradas excluidos.

P3-16. Mantener el retorno bajo de Catastro y colisiones. Ajustar los seis ejes de mirador a los salientes medidos. Evitar la banda superior de ventanas detrás de la terraza, rematar los cantos del zócalo y reconstruir la pérgola con la foto 8 como guía.

P3-16. La cubierta aprovecha el volumen existente hasta 26,25 m. Se retira el cuerpo duplicado, se separan dos módulos de terraza y se dan remates a los laterales. El reparto de persianas toma como referencia la foto 8 de la segunda serie y es ilustrativo.

P3-17. Conservar un atlas para los cinco comercios y el hueco de la sala en X local 0. Dibujar interiores comerciales ilustrativos y separar toldos, marcos y lamas en geometría instanciada. Sin copiar publicidad temporal, personas ni matrículas.

P3-17. Atlas de 4096 × 512 compartido entre frente y faldones. Revisar su coste en móvil en el punto 9. Tras la comparación se corrigieron montantes que cruzaban rótulos, el origen del ladrillo y la presentación de fruta.

P3-18. Reutilizar paperera y pilona con los dos niveles de los bancos, sin calcas locales de Barcelona. Situar bolardos fuera del rebaje del cruce de la farmacia y papeleras en la línea de bancos de la mediana. Emplazamientos aproximados según las fotos.

P3-19. Separar el lote plano de Paint de la proyección sobre relieve para reutilizar las marcas sin cargar los parches globales de land.js. Usar aK de Kerbs para las juntas. Mantener el cruce y sus rebajes en las coordenadas del paquete local.

P3-20. Adaptar la estimación de cielo visible de src/light/town.js a la escena fija con el mapa de alturas existente. Separar el contacto en planta de la luz difusa para mantener legibles los materiales.

P3-20. El canal verde del mapa de 1024 × 1024 recoge huellas a ras de suelo, incluidos los zócalos personalizados antes del filtrado por distancia. El rojo conserva alturas para reflejos y visibilidad del cielo. Se evita una segunda textura residente de iluminación.
P3-21. La esquina en vertical enviaba 589 378 triángulos aunque los vehículos quedaban detrás. Filtrar por esfera de cada instancia en los lotes costosos y conservar todos los proyectores cuando se genere el mapa de sombras.

P3-21. Descartar por cámara solo instancias estáticas de alto coste. Conservar los niveles de distancia y la selección de Ultra. Reintegrar las farolas al volver al mapa. La comparación de siete pares de capturas a igual perfil resultó idéntica en RGB.

P3-22. Usar los manifiestos GPS y rumbo para proponer parcelas, y contrastar con fotografías propias de obra terminada. Mantener imágenes, rutas y vínculos de tomas en work local. No usar fechas de barrido como fecha de la escena.

P3-23. Contrastar las fotos propias con vistas de octubre de 2025 del frente de Redpiso. Aplicar el procedimiento de shops.js con un atlas procedural y carpintería en relieve. Separar visualmente acera, plaza y asfalto conservando alturas de Volta. Validar por hitos en local antes de publicar con autorización.

P3-24. Seguir las dimensiones visibles del canvas al girar, sin forzar orientación. Compartir ejes de puertas entre edificio y mapa. Conservar posición y cámara al cambiar de tamaño y soltar las entradas activas.

P3-25. Conservar el retranqueo catastral de 3,22 m y modelar los huecos del lateral según la vista desde Alto del Esparragal. Reutilizar la flecha de src/road/decals/words.js. Compartir la geometría del suelo con la capa Vías y registrar los nuevos planos transitables en footway.

P3-26. Registrar las necesidades en REFERENCES sin iniciar capturas. Distinguir una solicitud completada por reutilización de una nueva toma. Ajustar el pavimento a las rampas existentes sin forzar las descartadas por el generador. Alternar semáforos en sentidos transversales con intervalo de rojo común.

P3-27. Identificar los tres volúmenes del gimnasio por huella y mantener el material blanco en los retranqueos. Guiar los seis niveles por la toma frontal y conservar el amarillo de las fotos propias en la entrada.

P3-28. Separar vidrio y estructura de la parada y conservar su versión lejana junto a las señales. P3-29 usa las bandas del edificio y el vallado visibles en dir2 pos010.

P3-30. Priorizar la vista de octubre de 2025 y la foto propia del cruce frente a la obra de 2023. Mantener el tono claro de las tres partes catastrales. Elevar el adoquín sobre la capa peatonal y compartirlo con el mapa.

P3-31. Subir de 3,5 a 7 m/s con teclado y stick. Mantener el primer medio recorrido analógico y aumentar progresivamente el resto. Normalizar diagonales.

P3-32. Derivar el inicio jugable de la puerta de Ferrokey y de la normal de su fachada. Mantener el ancla geográfica del piloto para volver del interior y mostrar ese lugar al abrir el mapa dentro del archivo.

P3-33. Usar las tres hendiduras de 1,7 m del Catastro para separar las terrazas. Conservar bajos sin marcas por falta de vista cercana. Reutilizar la geometría instanciada del paseo.

P3-34. Conservar cotas de los tres cuerpos escalonados y no dibujar ventanas automáticas en las caras estrechas de los salientes. Distinguir estimaciones de mediciones en las referencias.

P3-35. Reservar un corredor continuo entre bordillos antes de instanciar mobiliario y colisiones. Usar DROP.half y DROP.flare incluso donde el generador no ha podido recortar el rebaje.

P3-36. Agrupar acabados por límites de huella completa en la referencia local de la calle. Mantener el retranqueo de 1,48 m por encima de la base y separar la posición del arbolado oriental de la de los primeros tramos.

P3-37. Asentar los árboles en la altura de los triángulos del talud, estimado visualmente. Preferir los semáforos de octubre de 2025 y descartar el cierre provisional y decoración navideña de 2023.

P3-38. Reservar la franja derecha del atlas comercial para las banderolas de doble cara y reutilizar el espacio bajo la farmacia para la placa. Conservar los puntos de mapa y el acceso independiente al archivo.

P3-39. Ajustar los huecos de ático al plano del muro con un marco de poco fondo. Mantener el frente por delante de la envolvente catastral para que las esquinas no oculten los huecos. Reutilizar la geometría instanciada para los laterales de vidrio y alinear la señalización de mediana con los rebajes de Volta.

P3-41. Usar el anillo municipal 194 para las estadísticas y conservar OSM para contraste. Mantener el atlas fuera del juego. No convertir ausencia de BU o señal LiDAR nula en evidencia de solar vacío. Revisar la fotografía más reciente antes de modelar.

P3-42. A partir de la captura del usuario se prioriza el núcleo entre la M-45 y la R-3. El perímetro aproximado se mantiene separado del administrativo para conservar los datos de contexto y la continuidad de vías.

P3-47 en curso. Separar bloque y caras por evidencia, probar el vial y mejorar la escena local.

P3-47, hito 1. survey.json y striped-wing.js usan Front.at de Volta, sin selección de tipología. Primeras vistas de Chrome con node work/row346.cjs first. Sigue contraste con atlas y luz.

P3-47, hito 2. Atlas y tres comparativas locales con compare.mjs. Ajustados luz, cercado, coche y acceso. Contexto de MDT y Catastro separado de la zona transitable. Pendiente validación final.
