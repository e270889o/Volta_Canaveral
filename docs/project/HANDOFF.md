# Último relevo

P3-01 cerrada por Codex en develop. Turno libre. Consultar git log -1 y git status. Cloudflare Pages publica cada push a develop con npm run build:canaveral desde tools/canaveral/data hacia work/pages. La regeneración geográfica local se hace aparte y requiere revisar la instantánea antes de actualizarla.

fronts.js y viewer.js añaden texturas compartidas por parcela, huecos y rótulos aproximados cerca del inicio, árboles y farolas instanciados. Verificado el paquete de Pages en Chrome táctil emulado, entrada, pausa, secreto, salida, orientación horizontal y reinicio. Próximo paso: contrastar el 25 con fotografías autorizadas y revisar los huecos, bajos, materiales y terrazas. Falta teléfono físico.

## Avances

Perfil geográfico en tools/city.py, cadastre.py, build_map.py, map-check.mjs y cells.mjs. tools/canaveral contiene geo.py, pilot.py, preview.mjs, viewer.js y room.js. src/streets.js usa la constante de bordillo de pack.js para no cargar el entorno costero. AGENTS.md establece registro por hito. Ver STATUS, TASKS, ROADMAP, DECISIONS, DATA_SOURCES y [PILOT](PILOT.md).

## Repetir y continuar

Activar [entorno](ENVIRONMENT.md). Ejecutar work/geo/Scripts/python.exe tools/canaveral/pilot.py desde la raíz con los dos archivos locales descritos en PILOT. Para cambios visuales basta node.exe tools/canaveral/preview.mjs. Abrir work/canaveral/index.html. Fuentes y productos ignorados por Git. Sin publicación.

Se completó la cadena de generación hasta cells-check y pasaron las 86 pruebas de npm test. Chrome local permitió entrar con E, avanzar con W, descubrir el secreto con E, volver con S y salir con E. Sin pruebas en móvil real.

Siguiente paso sugerido: contrastar el entorno del 25 con ortofoto y relieve y preparar controles táctiles. El visor carga las cuatro celdas juntas. La sala se crea al entrar y conserva el hallazgo en memoria. Faltan persistencia, fachadas e integración con el arranque principal. P0-03 y elección de teléfono pendientes.


Piloto público verificado el 30 de diciembre de 2026 en [Cloudflare Pages](https://volta-canaveral.pages.dev/). Cada push a develop ejecuta npm run build:canaveral y publica work/pages. Los datos procesados se versionan en tools/canaveral/data. La copia de trabajo en work/canaveral sigue siendo local. El proyecto de carga directa el-canaveral-madrid quedó vacío.
