import * as T from 'three';
import { paint } from './fronts.js';

// The sign faces -Z. Work left to right in image space, right to left in
// street metres. Keep frames, sill and sign aligned with the same openings.
const width=9.1, height=3.24, bottom=.12;
const iron=0x252b2a, trim=0x777e78;

function storefront(lateral=false){
  return paint(1820,648,(ctx,rect)=>{
    rect('#303432',0,0,1820,648);
    rect('#191d1b',0,103,1820,545);
    // Warm shelves seen behind the dark shop glazing. No faces or adverts.
    const goods=['#b99552','#7b8e4f','#98462d','#bdae85','#882f28','#eee1bb'];
    for(let i=0;i<5;i++){
      const y=275+i*68;
      for(let j=0;j<52;j++){
        const h=21+(j*13+i*19)%28,x=14+j*19;
        rect(goods[(Math.floor(j/4)+3*i)%goods.length],x,y-h,16,h);
        rect('#fdf4d680',x,y-h+5,16,5);
      }
      rect('#12160f',0,y,1010,12);
      rect('#98825b',0,y,1010,3);
    }
    for(const x of [70,390,720]){
      rect('#ffedc5',x,153,206,7);
      rect('#f7d99a33',x-4,148,214,18);
    }
    // Cajas inclinadas de producto en la zona baja del vidrio.
    for(let i=0;i<8;i++){
      const x=16+i*124;
      rect('#684229',x,399,117,78);
      for(let j=0;j<40;j++){
        ctx.fillStyle=goods[(i+j%2)%5];
        ctx.beginPath();
        ctx.arc(x+8+j%10*11,410+Math.floor(j/10)*14,7,0,Math.PI*2);
        ctx.fill();
      }
      rect('#bc8c5a',x,455,117,22);
      rect('#efe8cd',x+38,451,40,18);
    }
    rect('#11262891',0,115,1010,533);
    // Broad reflection of the opposite block, interrupted by mullions.
    for(let i=0;i<8;i++){
      const x=i*132,y=180+(i%3)*13;
      rect('#c4d2d331',x,y,130,165);
      for(let j=0;j<4;j++)rect('#20353a44',x+5,y+11+j*37,117,18);
    }
    // Vidrio hasta el suelo en el acceso, zócalo opaco bajo la rotulación.
    rect('#302f30',565,474,445,174);
    rect('#1b1b1b',0,617,560,31);
    rect('#333331',0,605,560,12);
    rect('#d3ded7a8',0,360,1010,5);
    rect('#383738',1010,112,810,536);
    for(const x of [1264,1722])rect('#242526',x,112,3,536);
    for(const y of [239,370,506])rect('#2e2e2f',1010,y,810,2);
    rect('#161819',1046,196,162,288);
    rect('#888788',1051,201,152,278);
    rect('#f6f5ee',1056,206,142,268);
    ctx.textAlign='center';
    ctx.fillStyle='#eeeae1';
    ctx.font='bold 34px Georgia';
    ctx.fillText('CORDERO',827,293);
    ctx.fillText('LECHAL',827,334);
    ctx.font='bold 18px system-ui';
    ctx.fillText('CALIDAD EN FRESCOS',822,241);
    rect('#176b4b',666,387,295,49);
    ctx.fillStyle='#eeeae1';
    ctx.font='bold 14px system-ui';
    ctx.fillText('EL BUEN MERCADO',813,417);
    for(let i=0;i<4;i++)rect('#e8ede99e',637,157+i*13,329,4);
    for(let i=0;i<6;i++)rect('#e8ede980',976,273+i*25,11,11);
    ctx.save();
    ctx.translate(1490,373);
    ctx.strokeStyle='#13895a';
    ctx.lineWidth=28;
    ctx.beginPath();
    ctx.lineJoin='round';
    ctx.lineCap='round';
    // IMG_4432. La copa se cierra a la izquierda de la cubierta
    // triangular y el tronco continúa en la base de la casa.
    ctx.moveTo(-71,51);
    ctx.bezierCurveTo(-181,68,-178,-94,-89,-68);
    ctx.bezierCurveTo(-96,-184,14,-203,14,-101);
    ctx.lineTo(14,15);
    ctx.moveTo(-92,-8);
    ctx.quadraticCurveTo(-65,8,-65,39);
    ctx.lineTo(-65,91);
    ctx.quadraticCurveTo(-65,120,-37,120);
    ctx.lineTo(114,120);
    ctx.quadraticCurveTo(137,120,137,96);
    ctx.lineTo(137,61);
    ctx.moveTo(57,5);
    ctx.lineTo(98,-92);
    ctx.lineTo(142,5);
    ctx.moveTo(58,62);
    ctx.lineTo(58,114);
    ctx.stroke();
    ctx.fillStyle=ctx.strokeStyle;
    ctx.beginPath();
    ctx.arc(98,36,14,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
    if(lateral){
      ctx.drawImage(ctx.canvas,0,112,1005,536,815,112,1005,536);
      ctx.drawImage(ctx.canvas,0,160,590,271,151,160,641,271);
      rect('#1b241fbc',812,135,407,511);
      rect('#605b4f',823,511,391,122);
      rect('#938573',855,541,332,58);
      rect('#262521',872,576,292,51);
      rect('#202224',819,611,389,37);
      rect('#dce4e06b',856,142,36,457);
      rect('#202322',903,141,16,504);
      rect('#202322',1141,141,16,504);
      rect('#343336',0,462,808,186);
      rect('#343336',1230,462,590,186);
      rect('#242627',0,111,1820,24);
      for(const x of [0,391,799,1219,1511,1803])rect('#222527',x,135,17,513);
      rect('#232927',75,232,121,161);
      rect('#f6ebc5',84,242,103,143);
      for(let i=0;i<3;i++)rect('#97793e',94,254+i*41,80,23);
      for(let i=0;i<15;i++)rect('#d5e0dc',212+i*37,418,15,12);
    }else{
      for(let y=2;y<103;y+=8)rect('#131715',1562,y,258,5);
    }
    for(const [color,y] of [['#0c1412',91],['#287e4a',83]]){
      ctx.fillStyle=color;
      ctx.font='900 89px system-ui';
      ctx.fillText('CASA ELIAS',410,y,762);
      ctx.font='bold 75px Georgia';
      ctx.fillText('EL BUEN MERCADO',lateral?1286:1180,y,lateral?980:735);
    }
  });
}

export function groundFloor(box,market){
  // Continuous plinth with a projecting white fascia and a drip under it.
  box(0,2,55.25,59.2,4,.2,0x444549);
  box(0,4.03,55.14,59.3,1.22,.55,0xf4f3ef);
  box(0,3.407,55.02,59.28,.042,.35,0x8c8981);
  box(0,.205,55.108,59.2,.19,.09,0x595b5c);
  // IMG_4432–4434. Carriles de la terraza cerrada bajo los miradores.
  for(const y of [4.67,5.34,7.36])box(11.57,y,54.42,16.91,.083,.11,iron);
  for(let j=0;j<=16;j++){
    const u=3.12+j*1.056;
    box(u,6.01,54.42,j%4===0?.077:.027,2.7,.063,iron);
    box(u,7.36,54.67,.065,.09,.69,iron);
  }
  box(11.57,7.45,54.61,17.04,.15,.83,iron);
  box(11.57,4.59,54.6,17.04,.13,.78,0xf4f3ef);
  for(let i=-12;i<=12;i++)box(i*1.65,4.96,54.696,.032,.67,.055,iron);
  // Recessed visual entry, not a second interactive door.
  const entry=-14;
  box(entry,1.72,55.025,2.38,3.2,.22,iron);
  for(const s of [-1,1]){
    box(entry+s*1.25,1.75,54.95,.32,3.26,.5,0x87847a);
    box(entry+s*.53,1.31,54.873,1.01,2.24,.05,0x536573);
    box(entry+s*.058,1.31,54.812,.055,2.27,.09,iron);
    box(entry+s*.155,1.31,54.72,.035,.68,.045,0xbdbaaa);
  }
  box(entry,2.89,54.86,2.09,.65,.055,0x536573);
  box(entry,2.495,54.815,2.14,.095,.16,iron);
  box(entry,3.29,54.86,2.85,.13,.69,0xbeb9ac);
  box(entry+1.25,1.36,54.681,.17,.4,.055,iron);
  box(entry+1.25,1.43,54.647,.11,.08,.02,trim);
  // The service wall ends in a dark brick pier. A continuous louvre
  // sits immediately under the white fascia towards the side passage.
  box(-28.25,1.74,55.08,2.7,3.35,.2,0x353639);
  for(let i=0;i<45;i++)box(-28.25,.17+i*.072,54.974,2.69,.009,.012,0x9a9790);
  box(-20.45,3.15,55.09,12.9,.46,.14,0x16181a);
  for(let i=0;i<7;i++)box(-20.45,2.96+i*.061,55,12.9,.023,.08,0x323539);
  for(let i=0;i<5;i++)box(-25.77+i*2.35,1.61,55.14,.017,2.63,.045,0x292a2c);
  for(let i=0;i<3;i++)box(-21.15,.93+i*.66,55.14,11.5,.018,.045,0x292a2c);
  for(const x of [1.8,12.7]){
    box(x,.8,55.085,1.16,.65,.09,iron);
    for(let j=0;j<8;j++)box(x,.51+j*.08,55.026,1.12,.032,.07,0x656969);
  }
  if(market===undefined)return;
  const x=market*3.06;
  box(x,1.74,55,9.3,height,.28,iron);
  const local=u=>x+width/2-u;
  // Metal shutter guides, projecting fascia and the two glass door pulls.
  for(const u of [5.12,9.03])box(local(u),1.48,54.705,.074,2.54,.12,0x444946);
  for(const u of [1.59,1.77]){
    box(local(u),1.21,54.636,.03,.62,.032,0xb7b8ac);
    for(const y of [.93,1.49])box(local(u),y,54.733,.03,.04,.2,trim);
  }
  box(x,3.319,54.598,width,.047,.18,0x242925);
  for(const u of [.38,4.55,8.7]){
    box(local(u),3.265,54.604,.29,.07,.155,iron);
    box(local(u),3.224,54.604,.24,.018,.12,0xffe6bf);
  }
  for(const u of [0,1.68,2.82,5.05,9.1]){
    box(local(u),1.46,54.76,.085,2.68,.17,iron);
    box(local(u)+.03,1.46,54.666,.014,2.68,.02,trim);
  }
  box(local(1.41),2.71,54.695,2.82,.107,.24,iron);
  box(local(3.935),1.01,54.764,2.23,.052,.095,iron);
  // El revestimiento ciego continúa hacia el pasaje, con una rejilla alta.
  box(local(11),1.74,54.96,3.8,3.21,.19,0x383738);
  for(let i=0;i<8;i++)box(local(11),2.88+i*.061,54.813,3.8,.042,.11,iron);
  for(const u of [10.33,11.59,12.85])box(local(u),1.46,54.853,.015,2.63,.023,iron);
  box(x,.18,54.77,width,.12,.19,iron);
  box(x,2.81,54.748,width+.08,.075,.23,iron);
  box(x,3.37,54.71,width+.24,.08,.49,0x666a69);
  const sign=new T.Mesh(new T.PlaneGeometry(width,height),storefront());
  sign.position.set(x-2.2,bottom+height/2,54.83);
  sign.rotation.y=Math.PI;
  sign.userData.entrance=new T.Vector3(local(1.68)-2.2,0,54.83);
  // El acceso lateral se representa sin añadir otro destino de visita.
  // Los bajos del mirador sobresalen hasta x=28,18 en el volumen base.
  // El plano de vidrio y sus jambas se apoyan delante de ese retorno.
  const sideX=28.29,sideAxis=61.48,span=9.56;
  const side=new T.Mesh(new T.PlaneGeometry(span,height),storefront(true));
  side.rotation.y=Math.PI/2;
  side.position.set(sideX,bottom+height/2,sideAxis);
  const corner=new T.Group();
  corner.add(sign,side);
  corner.userData.entrance=sign.userData.entrance;
  // Machón con aparejo continuo en las dos caras y banderolas perpendiculares.
  box(29.73,1.71,55.74,1.54,3.55,1.93,0x454347);
  const blade=paint(320,270,(ctx,rect)=>{
    rect('#333336',0,0,320,270);
    ctx.fillStyle='#329263';
    ctx.font='900 46px system-ui';
    ctx.textAlign='center';
    ctx.fillText('CASA ELIAS',160,137,284);
    ctx.font='bold 23px Georgia';
    ctx.fillText('EL BUEN MERCADO',160,175,272);
  });
  for(const s of [-1,1]){
    const across=new T.Mesh(new T.PlaneGeometry(.89,.68),blade);
    across.position.set(sideX+.45,3.14,56.82+s*.045);
    across.rotation.y=s>0?0:Math.PI;
    const along=new T.Mesh(across.geometry,blade);
    along.position.set(26.63+s*.045,3.14,54.38);
    along.rotation.y=s*Math.PI/2;
    corner.add(across,along);
  }
  const edge=sideX+2.2;
  box(edge-.45,1.69,sideAxis,.84,3.35,span,iron);
  box(edge+.08,3.27,sideAxis,.23,.09,span,iron);
  // El forjado está unos 45 cm por debajo de la rasante del centro del local.
  box(edge-.41,4.23,61.03,.88,.81,span+.9,0xf4f3ef);
  box(edge-.56,3.98,55.7,1.13,1.11,1.98,0xf4f3ef);
  for(const z of [56.74,59.86,62.01,66.22])box(edge+.05,1.51,z,.13,2.79,.084,iron);
  box(edge+.45,3.14,56.82,.91,.7,.08,iron);
  box(edge+.11,1.52,60.18,.05,.79,.045,trim);
  box(edge+.11,1.52,61.59,.05,.79,.045,trim);
  box(28.83,3.14,54.38,.08,.7,.91,iron);
  return corner;
}
