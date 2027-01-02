// Comparación local, sin generar copias de las referencias. El origen de
// la foto y el del ojo pueden diferir en altura y posición dentro del vial.
export function angularTransform(sourcePitch,pitch,{f=593.70,cx=624.5,cy=593.5}={}){
  // Focal de elevation25.py para 1249 × 1187 y de viewer.js para 840 × 690.
  const g=345/Math.tan(34*Math.PI/180);
  const angle=(sourcePitch-pitch)*Math.PI/180,s=Math.sin(angle),c=Math.cos(angle);
  // Rotación de rayos alrededor del eje derecho. D = z / f en homogéneas.
  const d=c-s*cy/f,r=s/f;
  return [
    g/f,0,0,0,
    420*r,345*r+g*c/f,0,r,
    0,0,1,0,
    420*d-cx*g/f,345*d-g*(c*cy/f+s),0,d
  ];
}

export const compareStyle=`
details{margin:1rem 0;background:#20313b;padding:.8rem}
summary{cursor:pointer}label{display:inline-flex;align-items:center;margin:.6rem 1rem .6rem 0;gap:.6rem}
section{width:min(100%,840px);aspect-ratio:840/690;overflow:hidden;background:#142028}
article{width:840px;height:690px;position:relative;transform-origin:0 0}
article img{position:absolute;inset:0;transform-origin:0 0;width:auto}
article img:last-child{opacity:.5}
`;

export function overlay(name,url,id,date,pitch,camera){
  const sourcePitch=camera?.pitch??Number(id.split('-').at(-1));
  const matrix=angularTransform(sourcePitch,pitch,camera);
  return `<details>
    <summary>Superponer al mismo campo visual · ${name}</summary>
    <label>Visor <select><option value="${name}-13.png">13 h</option><option value="${name}-23.png">23 h</option></select></label>
    <label>Foto <input type="range" min="0" max="100" value="50"> Visor</label>
    <section><article>
      <img alt="Referencia ${id}" src="${url}" style="transform:matrix3d(${matrix})">
      <img alt="Visor ${name}" src="${name}-13.png">
    </article></section>
    <small>${camera?.origin??'Google Street View'} · ${date} · <a href="${url}">Original con atribución</a>.
    Se aplica el campo angular estimado. La altura del ojo, la posición y las oclusiones pueden variar.</small>
  </details>`;
}

export const compareControls=`<script>
for(const panel of document.querySelectorAll('details')){
  const scene=panel.querySelector('article'),game=scene.lastElementChild;
  panel.querySelector('input').oninput=e=>game.style.opacity=e.target.value/100;
  panel.querySelector('select').onchange=e=>game.src=e.target.value;
  new ResizeObserver(([entry])=>{
    scene.style.transform='scale('+entry.contentRect.width/840+')';
  }).observe(scene.parentElement);
}
</script>`;

export const sweepReview=`<!doctype html><html lang="es"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Delibes 25 · Paseo lateral</title>
<style>
body{max-width:1450px;margin:auto;padding:2vw;background:#142028;color:#f4f1e9;font:16px/1.5 system-ui}
h1{font-size:clamp(20px,3vw,34px);margin:0}section{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1vw}
@media(max-width:720px){section{grid-template-columns:1fr}}img{width:100%;height:auto;display:block}
input{width:100%;accent-color:#e4ba65;margin:1rem 0}output{color:#ffdc95;font-weight:bold}
h2{font-size:16px;margin:.25rem 0}a{color:inherit}label{display:block}
</style><h1>Delibes 25 · Paseo lateral</h1>
<p>15 de octubre de 2025 · Ultra · Ida ante los escaparates y vuelta mirando a las viviendas.
La distancia desde Ferrokey se redondea al metro. Las vistas se tomaron en movimiento.</p>
<label>Desplazamiento hacia Megafruta · <output></output>
<input type="range" min="0" max="7" step="1" value="0"></label>
<section></section><script>
const range=document.querySelector('input'),section=document.querySelector('section');
for(const [kind,title] of [['local','Escaparate'],['vivienda','Vivienda']]){
  for(const h of [13,23]){
    const panel=document.createElement('div');
    panel.innerHTML='<h2>'+title+' · '+h+' h</h2><a><img width="800" height="540" alt="'+title+' a las '+h+' h"></a>';
    section.appendChild(panel);
    panel.update=m=>{
      const name=h+'-'+(m===0&&kind==='local'?'inicio':kind+'-'+m)+'.png';
      panel.querySelector('a').href=name;
      panel.querySelector('img').src=name;
    };
  }
}
function draw(){
  document.querySelector('output').value=range.value+' m';
  for(const panel of section.children)panel.update(Number(range.value));
}
range.oninput=draw;draw();
</script></html>`;
