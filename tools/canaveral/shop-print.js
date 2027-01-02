import * as T from 'three';

// Gráfica original de muestra, sin fotografías, marcas ni precios ficticios.
// Cada diseño ocupa 256 × 128 px. Los envases repiten el frente dos veces.
const rows=['wine','paint','tool','ticket','care','pastry','panel','listing','sign','shelf','fruit','scale'];
export const printRows=rows.length;
export function print(row,variant=0,wrap=false){
  if(!rows.includes(row))throw Error('Falta el diseño de '+row);
  return {color:0xffffff,finish:(wrap?64:16)+4*rows.indexOf(row)+variant%4};
}

let atlas;
export function printAtlas(){
  if(atlas)return atlas;
  const canvas=document.createElement('canvas');
  canvas.width=1024;canvas.height=128*printRows;
  const g=canvas.getContext('2d');
  const paper='#f8efd9',ink='#19242d',gold='#e4b263';
  const rect=(color,x,y,w,h)=>{g.fillStyle=color;g.fillRect(x,y,w,h);};
  function type(text,x,y,size,color=ink,font='system-ui',max=233){
    g.fillStyle=color;
    g.font='bold '+size+'px '+font;
    g.fillText(text,x,y,max);
  }
  function circle(x,y,r,color){
    g.fillStyle=color;
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
  }
  function bars(x,y,n,h){
    for(let i=0;i<n;i++)rect(ink,x+4*i,y,i%3+1,h);
  }
  g.textAlign='center';
  rows.forEach((row,j)=>{
    for(let i=0;i<4;i++){
      g.save();g.translate(i*256,j*128);
      g.beginPath();g.rect(0,0,256,128);g.clip();
      rect(paper,0,0,256,128);
      if(row==='wine'){
        const c=['#7b2c25','#204235','#1c2332','#9c6236'][i];
        if(i%2)rect(c,0,0,256,128);
        for(const y of [8,116])rect(gold,8,y,240,4);
        for(let l=0;l<3;l++)for(let k=0;k<3-l;k++)circle(128+(k-1+l/2)*10,25+l*9,5,gold);
        type(['Cosecha','Reserva','Roble','Blanco'][i],128,83,39,i%2?paper:c,'Georgia');
        type('S E L E C C I Ó N',128,105,14,i%2?gold:c);
      }else if(row==='paint'){
        const c=['#b3432a','#267076','#c7952c','#3b4754'][i];
        rect(c,0,0,256,51);rect(c,0,108,256,20);
        circle(49,51,32,c);circle(49,51,22,paper);
        rect(c,31,42,36,13);rect(c,46,53,6,14);
        type('PINTURA',155,40,27,paper);
        type(['MATE','SATINADA','ESMALTE','INTERIOR'][i],155,84,29,c);
        bars(14,86,16,16);
      }else if(row==='tool'){
        const c=['#e77825','#1c8484','#e9b33d','#c4481d'][i];
        rect(ink,0,0,256,128);
        for(let k=0;k<5;k++)rect(c,12+10*k,11,6,105);
        type(['5 m','4 PIEZAS','ACERO','SERIE 8'][i],159,75,47,paper,'system-ui',163);
        rect(c,79,91,157,7);
      }else if(row==='ticket'){
        rect('#ffe775',0,0,256,30);
        type(['BASIC','TALLER','EQUIPO','METAL'][i],81,66,33,ink,'system-ui',132);
        type('0'+(i+2),197,93,65);
        bars(19,81,31,29);
      }else if(row==='care'){
        const c=['#176253','#306f83','#9d7355','#318d85'][i];
        rect('#fafbf6',0,0,256,128);rect(c,0,104,256,24);
        rect(c,117,10,22,43);rect(c,106,21,44,21);
        type(['CREMA','DERMO','GEL','LOCIÓN'][i],128,90,31,c);
      }else if(row==='pastry'){
        rect('#27221d',0,0,256,128);
        g.strokeStyle=gold;g.lineWidth=2;g.strokeRect(9,9,238,110);
        type(['Cacao','Arándanos','Fresa','Limón'][i],128,72,37,paper,'Georgia');
        type('P A S T E L E R Í A',128,101,12,gold);
      }else if(row==='panel'){
        rect('#142729',0,0,256,128);
        if(i===0){
          type('12  :  00',75,58,32,paper);
          type('KM/H',192,50,21,gold);
          for(let k=0;k<23;k++)rect(k>18?gold:'#77e9c2',15+10*k,113,7,-12-(k*13)%31);
        }else if(i===1){
          for(let k=0;k<6;k++){
            rect('#709ba6',15,14+17*k,140-(k*37)%77,10);
            rect(k<5?'#488c84':gold,184,14+17*k,54,10);
          }
        }else if(i===2){
          for(const u of [39,217]){
            circle(u,64,28,paper);circle(u,64,23,ink);
            for(let k=0;k<11;k++)circle(u-17*Math.cos(k*.31),64-17*Math.sin(k*.31),2,gold);
            g.strokeStyle='#e3302a';g.lineWidth=3;g.beginPath();g.moveTo(u,64);g.lineTo(u+7,49);g.stroke();
          }
          type('ESPRESSO',128,58,16,paper);
          for(let k=0;k<4;k++)circle(96+k*21,80,7,k===0?gold:paper);
        }else{
          type('CAFÉ',128,43,33,gold,'Georgia');
          for(const [k,word] of ['Espresso','Cortado','Cappuccino'].entries())type(word,128,65+21*k,18,paper,'Georgia');
        }
      }else if(row==='sign'){
        if(i===0){
          rect('#372526',0,0,256,128);
          g.strokeStyle=gold;g.lineWidth=2;g.strokeRect(5,6,246,116);
          type('CAPRICHOS',128,76,45,paper,'Georgia',219);
          type('P A S T E L E R Í A',128,105,14,gold);
          for(let k=0;k<5;k++)circle(98+15*k,26,k===2?6:2,gold);
        }else if(i===1){
          rect('#142729',0,0,256,128);
          type('BEBIDAS',128,43,33,gold,'Georgia');
          for(const [k,word] of ['Vinos','Cerveza','Refrescos'].entries())type(word,128,65+21*k,18,paper,'Georgia');
        }else if(i===2){
          rect('#164078',0,0,256,33);
          type('M U E S T R A',128,23,17,paper);
          for(let j=0;j<4;j++)for(let k=0;k<13;k++)circle(24+17*k,51+19*j,6,
            (j+7*k)%9===0?'#266590':'#b9c9d4');
        }else{
          rect('#225756',0,0,256,128);
          for(let j=0;j<4;j++)circle(86+j*28,j===1||j===2?24:42,11,paper);
          for(const s of [-1,1])circle(128+s*16,80,22,paper);
          circle(128,66,21,paper);
        }
      }else if(row==='shelf'){
        const c=['#70513b','#247879','#436937','#b6612a'][i];
        rect(c,0,0,256,16);
        type(['HORNO','CUIDADO','FRUTA','HUERTA'][i],128,67,39,c);
        bars(28,80,49,32);
      }else if(row==='fruit'){
        rect('#223a2c',0,0,256,128);
        g.strokeStyle=paper;g.lineWidth=2;g.strokeRect(6,7,244,114);
        circle(126,40,21,['#add15b','#fdac32','#da4d3e','#9fac46'][i]);
        circle(144,23,9,'#689841');
        type(['Manzanas','Naranjas','Tomates','Peras'][i],128,100,36,paper,'Georgia');
      }else if(row==='scale'){
        rect(ink,0,0,256,128);
        type('PESO   /   kg',128,34,21,paper);
        type('0.000',128,100,70,'#71e6a8','monospace');
      }else{
        rect('#dce4e4',0,0,256,128);
        rect('#849b9a',0,91,256,37);
        for(let k=0;k<4;k++){
          const x=7+61*k,y=18+(k*27+i*21)%36;
          rect(['#a27258','#efe5d2','#908c7e','#c5b29a'][(k+i)%4],x,y,61,114-y);
          for(let n=0;n<3;n++)for(const a of [0,1])rect('#42494b',x+8+26*a,y+7+n*17,17,11);
        }
      }
      g.restore();
    }
  });
  atlas=new T.CanvasTexture(canvas);
  atlas.colorSpace=T.SRGBColorSpace;
  atlas.anisotropy=4;
  return atlas;
}
