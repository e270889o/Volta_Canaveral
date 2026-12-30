# Estado de El Cañaveral

**Fase 0 en curso.** Documentación, coordinación, referencia Git y [entorno local](ENVIRONMENT.md) preparados. Consulta el [tablero](TASKS.md) y el [relevo](HANDOFF.md).

## Referencia original

- Rama observada al comenzar: main, con seguimiento de origin/main.
- Commit de Volta: `d78d07af602aa2295417fef90162f32a3bea2702`.
- main y la etiqueta local volta-original-d78d07af conservan la base. La rama local develop parte de ella y contiene la documentación desde 9bf93638.
- origin corresponde a El Cañaveral. upstream apunta a Volta y ya tenía el envío deshabilitado. develop sigue a origin/develop. Pages publica el piloto al enviar cambios a develop.

## Límites actuales

El juego sigue siendo Volta. Hay un [piloto cartográfico independiente](PILOT.md) de El Cañaveral. El piloto consume celdas de Volta, permite caminar desde Miguel Delibes 25 y explorar un archivo ficticio. P3-01 añade fachadas provisionales, farolas y árboles. P3-02 y P3-04 añaden el frente singular y Casa Elías en el paseo. P3-03 ajusta la fachada y los locales del 25 con referencias fotográficas. P3-05 amplía la calle hasta Galerna, el paso de Nine Fitness y el bloque de seis miradores. P3-06 añade mobiliario de mediana, aparcamiento y detalle del gimnasio. P3-07 añade semáforos simulados en dos cruces. P3-08 corrige la esquina de Redpiso y actualiza las cuatro celdas. P3-09 prioriza calidad visual en el tramo del 25 con sombras, pavimentos, copas y vehículos. P3-10 añade perfiles de calidad y LOD en el paseo. El piloto prioriza el móvil con arranque directo a pie, dos sticks y botones táctiles. Mapa permite pausar y continuar. Quedan la entrada principal y las pruebas en teléfono real. Las dependencias locales están fuera de Git. Los scripts de deploy siguen vinculados al proyecto original. El aislamiento de publicación es operativo, sin bloqueo técnico de ejecución manual.

La siguiente comprobación recomendada es la lectura del proyecto desde OpenCode. El [plan](ROADMAP.md) contiene el resto de la fase 0.


Piloto público verificado el 30 de diciembre de 2026 en [Cloudflare Pages](https://volta-canaveral.pages.dev/). Cada push a develop ejecuta npm run build:canaveral y publica work/pages. Los datos procesados se versionan en tools/canaveral/data. La copia de trabajo en work/canaveral sigue siendo local. El proyecto de carga directa el-canaveral-madrid quedó vacío.
