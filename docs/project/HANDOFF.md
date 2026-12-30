# Último relevo

**Codex · P0-08 cerrada.** Turno libre en develop, con seguimiento de origin/develop. Para confirmar el último commit consultar Git.

## Cambios y comprobaciones

- vite.config.js admite CRLF y recupera fallos de renombrado de los datos compilados en Windows. tools/serve.mjs normaliza las rutas URL y tools/game.mjs reconoce el aviso táctil compilado.
- Actualizados ENVIRONMENT, STATUS, TASKS, PERFORMANCE y este documento. Usar la raíz y el [entorno local](ENVIRONMENT.md). La copia histórica work/lf ya no es necesaria.
- Pasaron 86 pruebas rápidas, compilación local, smoke de arranque y shaders, y touch en fuente y dist. Se verificaron los 3.122 archivos de datos. Recorrido de escritorio en Vite con movimiento y dibujo confirmados. Sin cambios en src, datos originales ni despliegue.

## Siguiente turno

P0-03 requiere una sesión real de OpenCode. Usar el [mensaje de lectura](COORDINATION.md#primer-cambio-de-herramienta). Queda P0-07 para elegir dispositivo y recorte piloto. Volta aún muestra el aviso de escritorio en dispositivos táctiles.
