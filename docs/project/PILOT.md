# El Cañaveral · piloto 01

Abrir work/canaveral/index.html en Chrome con WebGL 2. Es un visor local autónomo. Arrastrar para girar, usar rueda o pellizco para ampliar y pulsar un bloque para ver sus plantas. Plano ↑ N restablece la vista cenital orientada al norte. Los archivos generados permanecen fuera de Git.

## Punto de inicio

Dirección elegida por el usuario para el sandbox: **Avenida Miguel Delibes 25, 28052 Madrid**. El visor abre en este punto y el botón Inicio vuelve a centrarlo. La vista general y el origen de coordenadas del recorte permanecen independientes del inicio.

El campo start de pilot.json sitúa al jugador en la acera, X −92,790 m y Z −53,375 m, aproximadamente 40.406369, −3.561954. Se proyectó el [punto comercial central del número 25](https://www.openstreetmap.org/node/10011137794) sobre la [vía peatonal](https://www.openstreetmap.org/way/1284509692). Cinco comercios comparten el número. La muestra de direcciones del Catastro no identificó un portal 25 para esa vía. La puerta exacta sigue pendiente de contraste. Al integrar el juego usar start, comprobar la cota y volver a validar la colisión del personaje.

## Elección y límites

Cuadrado de 512 m de lado centrado en [Miguel Delibes](https://www.openstreetmap.org/#map=17/40.405894/-3.560856), junto a Cilantro y la calle de la Igualdad. Centro UTM 30N ETRS89 (EPSG:25830) E 452410, N 4472960. El primer candidato, 210 m al oeste y 120 m al norte, incluía enlaces de autovía y menos frentes residenciales. La elección es provisional.

El primer recorte de inspección tenía 1.129 polígonos y 146 segmentos OSM. Ahora se consumen cuatro celdas LDN1 generadas con Volta, con margen alrededor del recorte. El generador agrupa las partes en 303 volúmenes de 49 parcelas y calcula 55 tramos de red, 49 cruces y 17 comercios. Se dibujan las mallas de suelo y los volúmenes con alturas estimadas. Las fachadas, ventanas y comercios son interpretaciones provisionales. El modo a pie usa texturas compartidas por parcela y rótulos próximos al inicio con nombres de las celdas. Se instancian árboles y farolas de la cartografía procesada. Faltan relieve, contraste visual, terrazas y carga dinámica.

## Explorar

Con puntero principal táctil el piloto empieza a pie. En escritorio seleccionar **A pie**. Mapa pausa el paseo, Continuar conserva posición e interior e Inicio devuelve al punto de partida. En móvil usar el stick izquierdo para andar y el derecho para mirar. Pulsar Entrar, Examinar el destello o Volver a la avenida según la posición. Las fuentes solo aparecen al pulsar la i del mapa. En escritorio se mantienen los controles de teclado. WASD mueve, las flechas permiten avanzar y girar, arrastrar orienta la vista y E interactúa. La puerta ficticia abre un archivo independiente. Acercarse al destello, pulsar E y regresar a la puerta con S y E. Esc vuelve al mapa. El hallazgo dura hasta recargar. El acceso es de ficción y su posición no representa una puerta privada verificada.

## Fuentes de la muestra local del 30 de diciembre de 2026

| Archivo en work/canaveral | Fuente y fecha de datos | SHA-256 |
| --- | --- | --- |
| madrid.zip | [D. G. del Catastro, INSPIRE, Madrid 28900](https://www.catastro.hacienda.gob.es/INSPIRE/Buildings/28/28900-MADRID/A.ES.SDGC.BU.28900.zip), [índice](https://www.catastro.hacienda.gob.es/INSPIRE/buildings/28/ES.SDGC.bu.atom_28.xml) actualizado el 21 de agosto de 2026 para Madrid | 7c6551bb1f7a3faa925af387f31dcc82f39ac9e08a9261140b9659fcc5cfe348 |
| madrid.osm.pbf | [© OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright), [Geofabrik Madrid](https://download.geofabrik.de/europe/spain/madrid-latest.osm.pbf), 29 de diciembre de 2026 21:22:51 UTC | 34507297ef8a5ec67c889b0e761769dd45c1d6d37116094708d5e4980a4b5ad6 |

Las URL son actualizables. Comparar hashes antes de atribuir cambios al generador. Revisar condiciones de redistribución de cada fuente y de la combinación antes de publicar datos o el visor.

## Regeneración

Desde la raíz, preparar el [entorno](ENVIRONMENT.md) y guardar ambos archivos con los nombres indicados. Ejecutar en orden:

```powershell
& .\work\geo\Scripts\python.exe tools/canaveral/pilot.py
if ($LASTEXITCODE -ne 0) { throw 'Error de cartografía' }
node.exe tools/canaveral/preview.mjs
```

pilot.py lanza extract.py, cadastre.py, build_map.py, kerb-ease.mjs, map-check.mjs, cells.mjs y cells-check.mjs y finalmente preview.mjs. Basta el primer comando para regenerar todo. El segundo reconstruye solo el visor. El perfil VOLTA_CITY=canaveral se aplica a los subprocesos. Los paquetes intermedios quedan en work/canaveral/world y las celdas y pilot.json en work/canaveral/data. Usar solo los pickle generados localmente. No ejecutar bake.mjs con recursos de la ciudad original. Las capturas son de revisión manual.

Piloto público verificado el 30 de diciembre de 2026 en [Cloudflare Pages](https://volta-canaveral.pages.dev/). Cada push a develop ejecuta npm run build:canaveral y publica work/pages. Los datos procesados se versionan en tools/canaveral/data. La copia de trabajo en work/canaveral sigue siendo local. El proyecto de carga directa el-canaveral-madrid quedó vacío.
