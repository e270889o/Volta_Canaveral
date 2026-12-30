# Fidelidad arquitectónica

[Proyecto](../../PROJECT.md) · [Fachadas de Volta](../FACADES.md) · [Fuentes](DATA_SOURCES.md)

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

## Primera fachada singular frente al 25

Contrastamos las tres calles de la parcela en Catastro con la [vista cenital de Prygesa, página 5](https://www.prygesa.es/media/2019/01/M31BCG-Dossier-J.PELABRAVO.52-25-sep-23-v0.pdf#page=5). El bloque 3 de Jardín de Pelabravo es la referencia probable. La página 6 muestra el bloque 1. Sus colores y miradores orientan el prototipo, sin confirmar los del bloque 3. No se incorporan imágenes al juego.

En el paseo, tools/canaveral/delibes.js añade una fachada instanciada sobre la geometría del piloto. Las dimensiones de detalle y la continuidad en altura son hipótesis. Comprobar desde el inicio y en diagonal con fotos propias antes de ajustar la malla, las colisiones y el mapa. Conservar la generación general para edificios corrientes.

### Planta baja de Miguel Delibes 46

La [web de Casa Elías](https://www.casa-elias.com/) confirma la dirección. El punto Casa Elias de las celdas OSM se proyecta al módulo más próximo. Los tres módulos, el rótulo tipográfico, las persianas y los colores son provisionales. La [foto de la guía local](https://www.elcanaveral.info/supermercados/casa-elias/) muestra el interior. Falta una vista exterior verificada. La puerta es decorativa.
