# Cruces del piloto · 1 de enero de 2027

En ../MappeoBarrio/captures, consultar index.json y cada manifest.json de los barridos terminados en 20261231. Los seis suman 340 posiciones de barrido, 278 node_id distintos y 8.160 archivos. Los nombres, tamaños y combinaciones de 12 rumbos por dos inclinaciones coinciden con los manifiestos. Inspección visual por muestreo. Numeración de posiciones desde cero. El día del barrido no data la escena.

| Barrido | Posición, rumbo, inclinación en grados | Aplicación |
|---|---|---|
| escobar-saliente-dir2 | 054/300/35, 052/330/0, 056/210/0, 058/120/0 | Testero de 2331204, calle y arbolado. Se reconocen cuatro alturas de miradores y dos bandas verticales en 2023. No conservar andamios provisionales. |
| escobar-saliente-dir1 | 010/300/0 | Separación entre alas. Obra de febrero de 2023. |
| imperio-argentina-dir1 | 013/060/35, 014/030/0, 014/210/0, 011/180/0, 012/120/0 | Portal, terraza, zócalos de lamas y acceso cerrado. Prioridad al acabado de octubre de 2025 frente a 015/300/0 y 016/000/35 de 2023. |
| alto-esparragal-dir1 | 008/120/35, 009/120/0, 010/150/0, 011/090/0 | Ala crema de 2331206, ático oscuro, arbolado y setos del paseo. |

Proyectar gps_lat y gps_lng con tools/canaveral/geo.py y aplicar la inversa del grupo de imperio.js. En metros locales, work/atlas/vias.geojson sitúa los ejes de Escobar en u≈38 y 48, Imperio en v≈203 y Alto en u≈−148. Contraste con partes BU de Catastro en work/canaveral/pilot.json. La cámara puede saltar a una travesía. Por ejemplo, Escobar dir1 pos015 está en u≈24, v≈204.

La primera pasada se limita al piloto. Las posiciones de puertas, vegetación y huecos son aproximadas. El acceso blanco se interpreta también en el ala contigua por semejanza. Pendiente comprobar la simetría, los retranqueos y los extremos de manzana, completar la mediana de Escobar y extender el terreno antes de continuar hacia el sur. Revisar la discontinuidad de unos 650 m en Alto y el salto indicado en el manifiesto de Imperio antes de interpolar. No repetir solicitudes ya cubiertas.
