# El Cañaveral · Codex y OpenCode

Este directorio contiene la base de Volta y el proyecto de El Cañaveral. Trabajamos por turnos en una sola copia. Usa español para la documentación compartida.

1. Al abrir una sesión, lee [PROJECT.md](PROJECT.md), [estado](docs/project/STATUS.md), [tareas](docs/project/TASKS.md) y [relevo](docs/project/HANDOFF.md). Comprueba la rama, HEAD y los cambios locales, incluidos los archivos nuevos.
2. Sigue el [protocolo de coordinación](docs/project/COORDINATION.md). Antes de editar, comprueba el alcance pedido y reserva la tarea. Si hay otro escritor activo, limita el trabajo a lectura hasta resolver el relevo. Respeta los cambios previos.
3. Al cerrar, actualiza el tablero y el relevo con archivos, comprobaciones, pendientes y siguiente paso. Actualiza el estado si cambia la fase o el alcance. Una tarea pendiente no concede permiso para ejecutarla.
4. El Cañaveral no se publica en la infraestructura de Volta. No ejecutes despliegues ni cambies remotos como parte del desarrollo local. La sección de despliegue inferior solo se aplica al supuesto indicado del repositorio original.

## Fachadas de El Cañaveral

Da siempre prioridad a las fotografías que el usuario sube manualmente desde su teléfono. Al mapear cada negocio, busca fotos de fachada e interior en Google Imágenes y Google Maps, incluidas las del negocio y la comunidad. Sigue el [procedimiento de referencias](docs/project/REFERENCES.md). Las fotos antiguas solo completan detalles compatibles con las del usuario.

Al crear o modificar un edificio, asigna en el generador el rol `window` solo a cristales de vivienda y `room` a los que además simulan el interior. En `facadeBatch` deja sin rol de emisión las barandillas de vidrio, petos, lamas, marcos, persianas, escaparates y muros. Mantén una única decisión de luz por hueco al mover la cámara o cambiar de LOD. Comprueba en el visor la fachada de noche, de frente y en ángulo, y ejecuta `node --test tools/canaveral/windows.test.js`.

Para documentación comprueba enlaces, coherencia y diferencias. Las instrucciones de prueba siguientes corresponden a cambios del juego.

Registra cada cambio de planificación y cada avance al producirse, también en sesiones de otros asistentes. Mantén ROADMAP y DECISIONS al día y deja en HANDOFF un punto de reanudación tras cada hito, incluso si queda trabajo en curso. Usa rutas relativas, comandos reproducibles, resultados y pendientes.

## Testing

Verify changes in the running game. Run only the checks relevant to the change. Use `npm test` for a quick check across systems. See [CONTRIBUTING.md](CONTRIBUTING.md) for targeted checks.

Do not add tests by default. Add one for critical behavior, complex logic or a recurring regression. Extend an existing check when possible. Do not lock in creative choices or duplicate the same scenario across suites.

## Deploy after merging

After a merge into `jcllobet/volta`’s `main`, deploy the site and the `volta` Cloudflare Worker to https://tourbarcelona.live. Never deploy from a pull request, a fork or a local branch with unmerged changes.

1. Use a clean checkout of the latest upstream `main` and the Node version in `.nvmrc`. From the repository root, run:

   ```sh
   npm ci && SITE_URL=https://tourbarcelona.live PUBLIC=1 npm run build -- --outDir dist-public
   ```

2. If the build passed, confirm `HEAD` still matches the upstream `main` tip. If it moved, rebuild from the new tip. Run `bash deploy/put.sh dist-public` to check the public files, stamp the page and publish. Never publish the default build or bypass a failed check.
3. Verify with `curl -fsS https://tourbarcelona.live/ | cmp - dist-public/index.html`. Report the deployed commit and whether the live page matched.

Use an authorized local Wrangler login. If access is missing, stop and report the blocker. Never print, commit or paste credentials, `.env` contents or private check output into logs, issues, pull requests or chat.
