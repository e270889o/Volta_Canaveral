# Entorno local de desarrollo

[Proyecto](../../PROJECT.md) · [Mediciones](PERFORMANCE.md)

Windows x64. La carpeta work y node_modules están ignoradas por Git. En este equipo se instaló un runtime local de Node 22.24.0 y npm 10.9.11, sin sustituir Node 26 del sistema. El entorno de geografía usa Python 3.12.10. Chrome está instalado. OpenCode Desktop incluye un CLI cuya versión declarada es 2.7.0. Su lectura del proyecto quedó comprobada el 30 de diciembre de 2026 (P0-03).

## En cada terminal PowerShell

Desde la raíz, anteponer los binarios locales durante la sesión. Usar extensiones explícitas evita depender de las políticas de scripts de PowerShell.

```powershell
$env:Path = "$PWD\work\runtime\node_modules\node-win-x64\bin;$PWD\work\runtime\node_modules\.bin;$env:ProgramFiles\Git\cmd;$env:Path"
node.exe -v
npm.cmd -v
git.exe status -sb
& .\work\geo\Scripts\python.exe -c "import osmium,numpy,scipy,shapely,pyproj,mapbox_earcut,PIL"
```

## Arranque y verificación en Windows

Trabajar desde la raíz en develop. La copia histórica work/lf se usó para aislar el problema original de CRLF y ya no es necesaria. No usar sus compilaciones parciales.

Para abrir el juego ejecutar `npm.cmd run dev -- --host 127.0.0.1` y visitar la URL local que indica Vite. Con la configuración predeterminada es http://127.0.0.1:5199/. Para confirmar el funcionamiento con Chrome instalado, ejecutar desde una terminal preparada como se indica arriba, sin SITE definido al comienzo.

```powershell
npm.cmd test
node.exe tools/test.mjs touch
npm.cmd run build
if ($LASTEXITCODE -ne 0) { throw 'Error de compilación' }
node.exe tools/smoke.mjs
$env:SITE = 'dist'
try { node.exe tools/test.mjs touch } finally { Remove-Item Env:SITE }
```

La prueba touch comprueba que Volta muestra el aviso de escritorio sin iniciar el mundo. El soporte de juego táctil queda para la fase 1.

- Vite normaliza CRLF al leer el código de la portada. No hace falta cambiar core.autocrlf.
- El servidor de pruebas mantiene las rutas URL con barras hacia delante hasta unirlas con las rutas del disco. Así aplica las transformaciones CSS y Three.js también en Windows.
- Si Windows bloquea el renombrado de los datos generados y el destino aún no existe, la compilación intenta copiar el árbol antes de retirar la copia de salida sin versionar. Cualquier error definitivo interrumpe la compilación.
- El comprobador espera tanto el aviso de desarrollo como la portada bloqueada de dist. Evita agotar el tiempo de espera al probar la compilación.

## Reconstrucción en una copia nueva

1. Con npm de arranque disponible, ejecutar `npm.cmd install --prefix work/runtime --ignore-scripts --no-audit --no-fund node-win-x64@22.24.0 npm@10.9.11`.
2. Aplicar la línea de Path anterior, comprobar Node 22 y ejecutar `npm.cmd ci --no-audit --no-fund` en la raíz con el lockfile versionado. Este comando reinstala node_modules.
3. Con Python 3.12 crear el entorno mediante `py -3.12 -m venv work/geo` o indicar la ruta del intérprete en lugar del lanzador. Instalar las versiones directas verificadas.

```powershell
& .\work\geo\Scripts\python.exe -m pip install --only-binary=:all: osmium==4.4.0 numpy==2.6.0 scipy==1.18.1 shapely==2.2.0 pyproj==3.8.0 mapbox_earcut==2.1.0 pillow==13.0.0
```

La comprobación de importación verifica la disponibilidad de los módulos. La generación de Madrid y las dependencias opcionales de otras herramientas están pendientes. No ejecutar el despliegue heredado para validar una sesión local.
