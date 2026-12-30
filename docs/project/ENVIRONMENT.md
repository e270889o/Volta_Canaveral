# Entorno local de desarrollo

[Proyecto](../../PROJECT.md) · [Mediciones](PERFORMANCE.md)

Windows x64. La carpeta work y node_modules están ignoradas por Git. En este equipo se instaló un runtime local de Node 22.24.0 y npm 10.9.11, sin sustituir Node 26 del sistema. El entorno de geografía usa Python 3.12.10. Chrome está instalado. OpenCode Desktop incluye un CLI cuya versión declarada es 2.7.0. Queda por comprobar su lectura del proyecto.

## En cada terminal PowerShell

Desde la raíz, anteponer los binarios locales durante la sesión. Usar extensiones explícitas evita depender de las políticas de scripts de PowerShell.

```powershell
$env:Path = "$PWD\work\runtime\node_modules\node-win-x64\bin;$PWD\work\runtime\node_modules\.bin;$env:ProgramFiles\Git\cmd;$env:Path"
node.exe -v
npm.cmd -v
git.exe status -sb
& .\work\geo\Scripts\python.exe -c "import osmium,numpy,scipy,shapely,pyproj,mapbox_earcut,PIL"
```

Para pruebas rápidas usar `npm.cmd test`. La prueba `node.exe tools/test.mjs touch` abre su propio servidor local y Chrome. En este checkout de Windows falló la carga de módulos con errores de tipo MIME. El servidor de tools/serve.mjs comprueba prefijos con barras Unix sobre rutas normalizadas por el sistema. Queda por aislar la causa exacta.

## Arranque de referencia en Windows

El checkout actual tiene CRLF en src/cover/cover.js. La función plain de vite.config.js elimina imports cuando terminan en LF. Al compilar desde la raíz queda un import dentro de new Function y se interrumpe el arranque. Para probar sin editar el juego se exportó el índice a work/lf con LF. No usar esa copia como carpeta de desarrollo ni confundirla con los cambios más recientes de la raíz.

En este equipo ya existe work/lf. Para repetir desde otra copia, usar una carpeta de destino vacía dentro de work. No ejecutar checkout-index sobre la raíz.

```powershell
git.exe -c core.autocrlf=false checkout-index --all --prefix=work/lf/
Push-Location work/lf
try {
    node.exe ../../node_modules/vite/bin/vite.js --host 127.0.0.1
} finally {
    Pop-Location
}
```

La exportación toma el índice y omite archivos sin seguimiento. Reutiliza node_modules de la raíz. La compilación de la copia LF superó la portada pero falló dos veces en el rename de la carpeta de datos con EPERM. Las salidas dist y verify-build de esa copia son incompletas. No publicarlas. Revisar permisos y archivos en uso antes de reintentar.

## Reconstrucción en una copia nueva

1. Con npm de arranque disponible, ejecutar `npm.cmd install --prefix work/runtime --ignore-scripts --no-audit --no-fund node-win-x64@22.24.0 npm@10.9.11`.
2. Aplicar la línea de Path anterior, comprobar Node 22 y ejecutar `npm.cmd ci --no-audit --no-fund` en la raíz con el lockfile versionado. Este comando reinstala node_modules.
3. Con Python 3.12 crear el entorno mediante `py -3.12 -m venv work/geo` o indicar la ruta del intérprete en lugar del lanzador. Instalar las versiones directas verificadas.

```powershell
& .\work\geo\Scripts\python.exe -m pip install --only-binary=:all: osmium==4.4.0 numpy==2.6.0 scipy==1.18.1 shapely==2.2.0 pyproj==3.8.0 mapbox_earcut==2.1.0 pillow==13.0.0
```

La comprobación de importación verifica la disponibilidad de los módulos. La generación de Madrid y las dependencias opcionales de otras herramientas están pendientes. No ejecutar el despliegue heredado para validar una sesión local.
