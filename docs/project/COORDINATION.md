# Coordinación en una carpeta compartida

La memoria común son los documentos y el estado real de Git. Ningún asistente necesita el historial del otro. Tanto Codex como [OpenCode](https://opencode.ai/docs/instructions/) pueden leer [AGENTS.md](../../AGENTS.md) desde la raíz. Abre ambos en la raíz y alterna sesiones de escritura.

## Entrada

1. Lee el [índice](../../PROJECT.md), [estado](STATUS.md), [tablero](TASKS.md) y [relevo](HANDOFF.md). Si una herramienta omite las instrucciones, pídele explícitamente que abra AGENTS.md antes de continuar.
2. Comprueba el directorio, rama, base y cambios. En PowerShell, si Git no está en PATH, usa estas consultas de solo lectura.

```powershell
$gitExe = Join-Path $env:ProgramFiles 'Git\cmd\git.exe'
& $gitExe rev-parse --show-toplevel
& $gitExe --no-optional-locks status --short --branch --untracked-files=all
& $gitExe rev-parse --short HEAD
& $gitExe diff --stat
& $gitExe diff --cached --stat
```

3. Compara los resultados con el relevo. Una diferencia puede ser trabajo del usuario, un cambio de rama o un relevo incompleto. Examina el alcance antes de editar. Conserva los cambios ajenos, incluidos los archivos nuevos sin seguimiento.
4. Para una petición de solo lectura, no reserves ni actualices archivos. Para editar, identifica la tarea solicitada, añade una fila si falta y pasa a **En curso** con agente y hora ISO 8601 con zona horaria. Vuelve a leer la fila antes de continuar.

## Durante el turno

Solo puede haber una fila en curso. El tablero es una convención manual, sin bloqueo automático. El usuario debe terminar o pausar la sesión anterior antes de iniciar otra que escriba. Si ya hay un responsable, no tomes su tarea por antigüedad. Si se interrumpió el proceso, confirma que terminó, revisa sus cambios y deja constancia de la recuperación en el relevo.

No cambies de rama con trabajo pendiente sin revisar su procedencia. No uses reset, clean, stash ni restauraciones masivas para despejar la carpeta. Mantén fuera de los documentos las credenciales, rutas privadas, archivos de entorno y salidas privadas. Para trabajo simultáneo futuro, usa ramas y worktrees separados y sincroniza los documentos al integrar.

## Salida

1. Ejecuta las comprobaciones pertinentes de [AGENTS.md](../../AGENTS.md). Registra por separado lo comprobado, lo pendiente y cualquier bloqueo.
2. Anota en [DECISIONS.md](DECISIONS.md) las decisiones duraderas y su motivo. Cambia [STATUS.md](STATUS.md) si varía la situación del proyecto.
3. Sustituye [HANDOFF.md](HANDOFF.md) con tarea, agente, base Git, archivos, comprobaciones, riesgos y siguiente paso. Si hay cambios sin commit, enuméralos. Un commit local no implica publicación.
4. Libera la fila al final. Usa **Hecha**, **Pausada** o **Bloqueada** e indica el motivo de los dos últimos estados. Comprueba de nuevo Git y que no quede una reserva activa. Si se solicita un commit, incluye solo los archivos de la tarea.

## Primer cambio de herramienta

Mensaje sugerido para probar la lectura desde OpenCode o Codex:

> Lee AGENTS.md y los documentos de entrada. Sin editar nada, resume la fase, la tarea libre recomendada, los cambios locales y las restricciones. Indica si Git contradice el relevo.

El resultado debe coincidir con los documentos y con Git. Si la herramienta no detecta archivos nuevos, comprueba que abrió la misma carpeta y que los archivos están guardados en disco. Para probar el relevo de escritura, usa la siguiente tarea autorizada y verifica al regresar que el otro agente ve su cierre.

## Presupuesto de Cloudflare Pages

Probar en local con node tools/canaveral/preview.mjs --pages. Agrupar cambios verificados por hito antes de un push autorizado a develop. La compilación local y los commits locales no gastan builds. Git no indica la cuota consumida.

El [plan gratuito](https://developers.cloudflare.com/pages/platform/limits/) admite 500 builds mensuales. Si se decide ajustar Pages, revisar las [ramas de preview](https://developers.cloudflare.com/pages/configuration/branch-build-controls/) y [rutas excluidas](https://developers.cloudflare.com/pages/configuration/build-watch-paths/) como docs/*, AGENTS.md y PROJECT.md. Propuesta pendiente, sin cambios remotos.
