# Fidelidad arquitectónica

## P3-88 · Primer alzado integrado

[Geometría de Delibes 25](../../tools/canaveral/delibes25.js) y [material residencial](../../tools/canaveral/residential25.js). Las cuatro columnas de terrazas y ambos vuelos de esquina se construyen sobre las cotas comunes de la avenida. Las ventanas son las únicas piezas con rol residencial. Los petos de vidrio, hojas correderas exteriores y perfiles no emiten luz. El aparejo oscuro separa los huecos de los dos paños largos. La geometría reproduce las variaciones de persianas del frente de Ferrokey sin deducir ocupación. El lado de Igualdad y el patio conservan el trabajo anterior. [Referencias y estimaciones](REFERENCES.md).

## P3-88 · Reconstrucción del alzado a pie de calle

[Análisis por subdivisiones de Müller et al.](https://peterwonka.net/Publications/pdfs/2007.SG.Mueller.ImagebasedProceduralModelingOfFacades.print.pdf), [modelado interactivo de fachadas](https://www.cg.tuwien.ac.at/research/publications/2012/musialski-2012-icb/musialski-2012-icb-draft-hires.pdf) y [componentes modulares de City Sample](https://dev.epicgames.com/documentation/unreal-engine/city-sample-pcg-for-unreal-engine?lang=en-US). El procedimiento para cada cara combina corrección de perspectiva, módulos repetidos y excepciones por planta. Mantener el generador y reservar Blender para módulos especiales. No aplicar el mismo acabado a todas las cajas.

- Acreditar por foto el plano de muro, plantas, ejes y vuelos. En tramos sin datos mantener el elemento provisional y anotar qué foto lo sustituiría.
- Modelar por separado el hueco, sus retornos, marco, vidrio, guías, vierteaguas, resultado de persiana y elementos de terraza. Geometría para perfiles visibles en escorzo, relieve de superficie para juntas finas. Conservar lectura del hueco y su luz a distintas distancias.
- Delibes 25 primero. La foto 035 conserva el límite de Loterías. En Delibes 46 revisar el zócalo de Casa Elías, rejas y terraza acristalada (4432–4435, 4441). En Escobar cotejar jambas y persianas del testero beige (4437), fondo de terrazas y soportal del bloque arena (4444, 4447), bandas y retranqueos del bicolor (4446, 4448).
- El diagnóstico de N01 en Ultra 960 × 540 contabilizó 160 032 triángulos del grupo view/facade frente a Ferrokey. Sobre las instancias enviadas, 11 292 intersectaban el encuadre según sus cajas envolventes. Agrupar centros en cubos de 8 m y conservar los límites completos de cada grupo dio 14 928 candidatos. En el pasaje, 314 772 frente a 174 372. Esto excluye calles, edificio base del distrito y sombras. La [medición final de P3-88](MEDICION.md) dio 16 104 frente a Ferrokey con el detalle nuevo y 174 888 en el pasaje.

[Proyecto](../../PROJECT.md) · [Fachadas de Volta](../FACADES.md) · [Fuentes](DATA_SOURCES.md)

## Criterio por edificio y por cara

Buscar fotografías del propio edificio y contrastarlas con su huella, alturas y demás datos disponibles. Si solo hay fotos de la fachada principal, reproducirla y conservar los datos conocidos de laterales, patios y trasera. Usar elementos genéricos únicamente para las partes sin datos. Marcarlas como provisionales y sustituirlas cuando aparezcan referencias.

Comparar cada cara con su fotografía desde un punto de vista equivalente. Una tipología vecina no acredita la fachada. Al reducir detalle por distancia o rendimiento, conservar los rasgos que identifican el edificio.

## Qué reutilizar

[buildings.js](../../src/buildings.js) genera envolventes y cubiertas a partir de huellas. Reutiliza buffers tipados y ajusta la base al terreno. El sistema distingue partes de un mismo edificio catastral. Conservar su identidad y sus patios.

La función layout define plantas, ejes, huecos, materiales y puertas. El [shader](../../src/facade/shader.js) representa ventanas, profundidad aparente y detalles sin crear un objeto por ventana. La función dress añade balcones, marcos, barandillas y salientes mediante [relieve](../../src/facade/relief.js). Ambas deben usar las mismas medidas. En Volta el detalle ordinario desaparece aproximadamente a 185 m, con excepciones para elementos grandes.

[place.js](../../src/facade/place.js) selecciona estilos bcn_ según barrio, época y referencias. Revisar también el catálogo, sus filtros, estilos de reserva y reglas de cubiertas. Sustituir chaflanes, comercio y subdivisiones inferidas cuando no correspondan a la promoción. Mantener semilla e identidad estables entre regeneraciones.

## Unidad de trabajo

Una promoción agrupa bloques, portales, perímetro, entradas peatonales y de garaje, patios y zonas comunes. Registrar piscinas o jardines solo con evidencia. Compartir paleta y módulos entre bloques y admitir excepciones por fachada. La propiedad catastral, el bloque y la promoción pueden tener límites distintos.

| Orden | Evidencia y corrección |
| --- | --- |
| 1 | Situación, orientación, huella y vacíos interiores |
| 2 | Plantas, altura, escalonamientos y retranqueos |
| 3 | Terrazas, vuelos, balcones y silueta de cubierta |
| 4 | Ritmo de ventanas, materiales y color |
| 5 | Portales, garajes, cerramientos y relación con la acera |
| 6 | Vegetación interior, equipamiento y elementos menores |

Clasificar como A los hitos con modelo propio, B las promociones reconocibles con parámetros individuales, C las construcciones secundarias con estilo tipológico y D el fondo simplificado. En distancia conservar los volúmenes que definen la silueta.

## Catálogo por validar

Contrastar ladrillo claro y oscuro, revestimiento blanco, composiciones mixtas y grandes terrazas. Inventariar por separado adosados, locales, equipamientos, obras y solares. Elegir entre cuatro y seis familias iniciales según frecuencia real. No asignar una familia aleatoria a cada fachada.

## Ficha de revisión por promoción

- Identificador estable, bloques asociados, fuentes, fecha y confianza por campo.
- Plantas y cotas por parte, tipo de cubierta, retranqueos y profundidad de terrazas.
- Por orientación, número de ejes, huecos, materiales, barandillas, portales y accesos.
- Posiciones de comparación, altura de cámara, rumbo, inclinación, campo de visión y perfil gráfico.
- Capturas frontal, de esquina y lejana. Registrar discrepancias, coste y corrección pendiente.

Repetir vistas fijas en móvil y escritorio. Cruzar el límite de detalle en ambos sentidos y comprobar que los balcones no saltan de posición. Caminar junto a cierres y rampas para contrastar colisión y aspecto. Pedir a alguien familiarizado con el barrio que identifique los cruces y promociones sin etiquetas. Guardar aciertos y confusiones antes de ampliar el mapa.

## Fachadas de Miguel Delibes tras el contraste fotográfico

P3-03. Las nueve fotos aportadas sustituyen las hipótesis del [dossier inicial, página 5](https://www.prygesa.es/media/2019/01/M31BCG-Dossier-J.PELABRAVO.52-25-sep-23-v0.pdf#page=5) en las zonas visibles. Mantener las fotos fuera de Git y del sitio. El modelo se genera con código.

- Fotos 1, 2 y 7. Frente continuo blanco con cinco filas, dos pares de ventanas en los extremos por fila, dos bandas de cuatro huecos por fila y cuatro miradores oscuros (dos centrales juntos). Dos áticos blancos, cuerpos superiores grises retranqueados y zócalo oscuro. Casa Elías queda a la izquierda según se mira desde el 25. Se usa el punto de las celdas y la [dirección comercial](https://www.casa-elias.com/).
- Fotos 3 a 5 y 8 a 9. Mirando hacia el 25 de izquierda a derecha se ven veterinario, Megafruta, Ferrokey, Loterías y farmacia. Un atlas generado comparte los escaparates. Se mantiene la puerta ficticia en Megafruta.
- Fotos 2, 6 y 7. Pendientes los bloques vecinos, mediana arbolada, bancos, semáforos y cruces detallados. Falta reproducir el ladrillo claro y terrazas del 25.

Las cotas, profundidades, anchos comerciales, materiales y persianas son aproximados. La fachada singular del paseo se superpone a la base catastral. Comprobar laterales y cubierta con más ángulos antes de cambiar las colisiones o la vista de mapa.

### Segunda serie de diez fotos · P3-05

- 1 y 2. Galerna junto al veterinario, tres paños con carpintería marrón, toldos, ladrillo claro y terrazas. Ajuste parcial del 25.
- 3, 7 y 8. El bloque vecino de Casa Elías tiene seis miradores, bandas crema y ático oscuro con pérgola. Redpiso y Caprichos permiten orientar el frente.
- 4 a 6 y 9 a 10. Paso lateral entre el 25 y el edificio blanco de franjas oscuras. Adoquines, rejas y local de Nine Fitness junto a la esquina. La ubicación se infiere de las fotos.

avenue.js usa ejes locales desde el inicio. Hacia Galerna, el paso se encuentra entre X −31 y −51 m. En la otra acera, el bloque oscuro ocupa aproximadamente X −111 a −52 m. Las cotas y la cubierta son estimadas. Pendientes remates, mobiliario, mediana, integración con colisiones y comprobación física. Las fotos permanecen fuera del proyecto.

### Tercera serie de seis fotos · P3-06

Las fotos 1 a 3 detallan la placa, el ladrillo oscuro y el acceso de Nine Fitness. La gráfica amarilla es ficticia. Las fotos 4 a 6 orientan las marcas viales, coches estáticos, bancos, setos y arbolado. Los ejes de calzada de OSM están aproximadamente a 12 y 42 m del inicio en el eje transversal. boulevard.js concentra los objetos en tres grupos de instancias y registra colisiones con Streets.wall. Distribución estimada, sin matrículas ni imágenes originales. Quedan pendiente y semáforos del cruce por comprobar.

### Cuarta serie · P3-07

Las tres vistas repiten referencias de la serie anterior. Las dos perspectivas de la avenida orientan los brazos curvos y la señalización. signals.js selecciona por ancho, orientación y posición cuatro accesos entre ocho pasos de las celdas. Añade líneas de detención y ocho postes con colisión. Ciclo visual compartido de 14 segundos en verde, 3 en ámbar y 15 en rojo. Las dimensiones y los tiempos son aproximados. No controla vehículos ni peatones.

### P3-08 · Esquina de Redpiso

En 2331206VK5723A se fusionaba un retorno de 5,1 × 1,2 m de una planta con el cuerpo de siete. cadastre.py conserva los volúmenes de una planta de esta parcela. fronts.js reconoce el bloque por su contorno en el marco local de Delibes, usa grafito en los laterales y deja lisos los paños estrechos y el fondo de los miradores. Si cambia el origen del piloto, revisar estos límites. Las ventanas laterales son aproximadas. Comprobar siempre ambos extremos y una vista cercana de las fachadas singulares.

### P3-09 · Revisión visual y posición de las fotografías

Se revisaron 29 JPEG de cuatro series. Todos tenían cabecera EXIF, ninguno aportó etiquetas GPS. No se incorporaron imágenes ni metadatos personales al repositorio. Registrar por serie los puntos de referencia y distinguir siempre posición de cámara, dirección de la toma y parcela. Conservar los originales en un ZIP privado si se quiere comprobar geolocalización en otra entrega.

Se revisaron frente, laterales cercanos y esquinas de Casa Elías y Redpiso. Los laterales de Casa Elías usan blanco, carpintería oscura y zócalo continuo. Los huecos siguen siendo aproximados. Comprobar el 25 y el gimnasio desde el paso lateral en la siguiente revisión.

## Fichas por inmueble · B1

- [Miguel Delibes 25](DELIBES25.md), [15](DELIBES15.md), [30](DELIBES30.md) y [46](DELIBES46.md).
- [José Escobar y Saliente 75 a 81](ESCOBAR75.md).
- [Alto y pasaje del 30 al 44](ALTO.md), dos alas de 2331206.

- [Jardín de Pelabravo](PELABRAVO.md), tres bloques de 2331204 con ficha de bandas, Imperio y Delibes 46.
- [Fuentes del Bosque](BOSQUE.md), 2331203 en Imperio Argentina 3, 5 y 7.
- [Jardines del Cañaveral y bloque de Escobar](JARDINES.md), 2230108 y 2230109.

Cierre B · 02/01/2027. El inventario de la compilación local contiene 1326 bloques, 24 en el piloto. De los doce estudiados, once tienen geometría parcial y Escobar 75–81 conserva el volumen genérico. El visor registra 33 grupos de caras con evidencia y geometría y otros 14 pendientes entre esos once bloques. Los grupos pueden incluir tramos de dos calles. Ningún inmueble tiene aprobación integral.
