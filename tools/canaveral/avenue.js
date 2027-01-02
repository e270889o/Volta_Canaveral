import { facadeSkin25, delibes25, sidePanels25, frontage, screens25 } from './delibes25.js';
import { frontBrick25, terraceGlass25 } from './residential25.js';
import { galerna } from './galerna.js';
import { facadeBatch } from './daylight.js';
import * as T from 'three';
import { paint } from './fronts.js';
import { stripedBlocks } from './striped-blocks.js';

// Street coordinates relative to the starting pavement, X towards Ferrokey.
export function avenue() {
  const group=new T.Group();
  group.position.set(-92.79,0,-53.374);
  group.rotation.y=-.601;
  const parts=[];
  const iron=0x343338, dark=0x484348, cream=0xf2e5c7, glass=0x899da1;
  function box(x,y,z,w,h,d,color,role=false,turn=0) {
    parts.push([x,y,z,w,h,d,color,role,turn]);
  }
  function panel(x,y,z,w,h,angle,material) {
    const plane=new T.Mesh(new T.PlaneGeometry(w,h),material);
    plane.position.set(x,y,z);
    plane.rotation.y=angle;
    group.add(plane);
  }
  // Shared running bond for the cream brickwork on both sides of the corner.
  const brick=paint(256,256,(_,rect)=>{
    rect('#efdebb',0,0,256,256);
    for(let i=0;i<32;i++) {
      rect('#bda987',0,i*8,256,1);
      for(let j=0;j<8;j++) rect('#c4b391',j*32+i%2*16,i*8,1,8);
    }
  });
  brick.map.wrapT=T.RepeatWrapping;
  brick.map.repeat.set(22,6);
  // Un único material con juntas continuas en el perímetro de cada hueco.
  function panels(layout,z,material,continuous,side=0){
    const positions=[],coords=[],colors=[];
    layout((a,b,base,top,dark=false,lower=1,upper=1,depth=0)=>{
      const corners=[[a,base],[b,base],[b,top],[b,top],[a,top],[a,base]];
      if(side<0)corners.reverse();
      for(const [x,y] of corners){
        positions.push(side?side*(x-14.5):x+2,y-12.81,depth);
        if(side)colors.push(...(dark?[.09,.1,.12]:[1,1,1]));
        else if(continuous){
          const shade=y===base?lower:upper;
          colors.push(shade,shade,shade);
        }
        if(side)coords.push((x-1.5)/26,(y-4.5)/16.62);
        else if(continuous)coords.push((x+30.7)/57.4,(y-4.5)/16.62);
        else coords.push(x/2,y/1.28);
      }
    });
    const skin=new T.BufferGeometry();
    skin.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    skin.setAttribute('uv',new T.Float32BufferAttribute(coords,2));
    if(colors.length)skin.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    skin.computeVertexNormals();
    // settleObjects debe aplicar la cota horizontal de la planta, no la acera.
    const surface=new T.Mesh(skin,material);
    if(side){
      surface.rotation.y=side*Math.PI/2;
      surface.position.set(z,12.81,-14.5);
    }else surface.position.set(-2,12.81,z);
    group.add(surface);
  }
  panels(facadeSkin25,frontage,frontBrick25(paint),true);
  const darkBrick=paint(256,160,(_,rect)=>{
    rect('#999591',0,0,256,160);
    for(let i=0;i<20;i++)for(let j=-1;j<8;j++){
      const x=j*32+(i%2)*16;
      rect((i+2*j)%3?'#3f3d3f':'#474647',x,i*8,30.8,7);
      rect('#2f2c2d',x,i*8,30.8,1);
    }
  });
  darkBrick.map.wrapT=T.RepeatWrapping;
  panels(screens25,frontage-.036,darkBrick,false);
  const sideBrick=brick.clone();
  sideBrick.map=brick.map.clone();
  sideBrick.map.repeat.set(10,6);
  sideBrick.vertexColors=true;
  for(const s of [-1,1])panels(put=>sidePanels25(s,put),s<0?-30.8:26.82,sideBrick,true,s);

  function ribbon(x,y,z,w,n,side=0) {
    const strip=(u,d,width,h,c,role)=>side
      ? box(x+d*side,y,z+u,.09,h,width,c,role)
      : box(x+u,y,z+(z<0?d:-d),width,h,.09,c,role);
    strip(0,0,w,1.36,dark);
    for(let j=0;j<n;j++) {
      const u=((j+.5)/n-.5)*w;
      strip(u,.07,1.85,1.26,iron);
      const open=(j+Math.floor(y))%3!==0;
      strip(u,.13,1.69,1.05,open?0x687379:0x39383a,open?'window':false);
      strip(u,.19,.075,1.12,iron);
    }
  }
  panel(-2,12.81,-27.55,57.4,16.62,Math.PI,brick);
  const railing=terraceGlass25(group,15.94,12.81,frontage);
  delibes25(box,railing.pane);
  railing.finish();
  // Ojo de buey en el zócalo de Igualdad. Solo pintura, sin rol de ventana.
  const port=paint(128,128,(ctx,rect)=>{
    ctx.beginPath();
    ctx.arc(64,64,62,0,Math.PI*2);
    ctx.clip();
    rect('#b1afaa',0,0,128,128);
    ctx.beginPath();
    ctx.arc(64,64,56,0,Math.PI*2);
    ctx.clip();
    rect('#23282a',0,0,128,128);
    for(let y=16;y<124;y+=14)rect('#777976',0,y,128,2);
  });
  port.alphaTest=.5;
  // Igualdad 7 y 8. Dos hojas de malla, armario ventilado claro y cuarto oscuro.
  const gate=paint(768,288,(ctx,rect)=>{
    for(let x=0;x<768;x+=8)rect('#777979',x,0,1.6,288);
    for(let y=0;y<288;y+=8)rect('#777979',0,y,768,1.6);
    rect('#bcbcb8',0,241,768,47);
    ctx.strokeStyle='#a5a7a5';ctx.lineWidth=6;
    ctx.beginPath();
    for(const x of [0,384]){
      ctx.moveTo(x,4);ctx.lineTo(x+384,240);
      ctx.moveTo(x,240);ctx.lineTo(x+384,4);
    }
    ctx.stroke();
  });
  gate.alphaTest=.28;
  gate.side=T.DoubleSide;
  panel(27.05,1.32,-37.4,6.8,2.64,Math.PI/2,gate);
  for(const z of [-34,-37.4,-40.8])box(27.05,1.38,z,.107,2.76,.11,iron);
  box(27.05,2.66,-37.4,.09,.08,6.8,iron);
  for(const [z,width,finish] of [[-31.6,4.8,0xb7b9b8],[-43.22,4.84,0x44484a]]){
    // Hasta 2,8 m settleObjects sigue la acera. Evitar el datum de las viviendas.
    box(25.71,1.355,z,2.58,2.71,width,0x514b46);
    box(25.7,2.747,z,2.74,.09,width+.08,0x9e9a94);
    box(27.08,1.295,z,.14,2.59,2.98,finish);
    box(27.17,1.295,z,.05,2.59,.035,iron);
    for(const side of [-1,1]){
      box(27.22,1.36,z+side*.17,.066,.085,.12,iron);
      for(const y of [.12,1.96])for(let i=0;i<9;i++)
        box(27.17,y+i*.067,z+side*.74,.06,.025,1.39,0x696b6b);
    }
  }
  for(const y of [.78,1.48])box(27.1,y,-29.68,.22,.62,.68,0xb5b6b3);
  box(26.75,1.23,-28.67,.17,2.46,1.07,0x5d6161);
  for(let i=0;i<12;i++)box(26.85,1.29,-28.17-i*.09,.05,2.18,.023,0xa2a19b);
  panel(27.08,2.19,-26,1.25,1.25,Math.PI/2,port);
  // Dos escaparates de Igualdad con estores opacos y producto bajo. Sin emisión.
  panel(27.1,1.56,-6.34,6.03,3.11,Math.PI/2,paint(768,392,(ctx,rect)=>{
    rect('#e4e0d9',0,0,768,392);
    for(const offset of [16,335]){
      rect('#666b6b',offset,4,270,378);
      rect('#33454b',offset+6,10,258,365);
      for(let j=0;j<8;j++){
        const height=36+(j*43+offset)%86;
        const x=offset+7+j*32;
        rect(['#c3d6d5','#4a838a','#d2cbc0','#4272a0'][j%4],x,374-height,30,height);
        rect('#edece5',x,378-height,30,10);
        for(let l=0;l<3;l++)rect('#52626b',x+5,380-height+l*3,20,1);
        rect('#efeee7',x+6,401-height,18,8);
      }
      const blind=ctx.createLinearGradient(offset,0,offset+255,210);
      blind.addColorStop(0,'#acb8bb');blind.addColorStop(1,'#d7dcda');
      rect(blind,offset+6,9,258,221);
      rect('#c6d1d341',offset+8,12,100,361);
      rect('#b9bcba',offset+5,229,259,5);
    }
    rect('#a18b77',633,0,135,392);
    for(let i=0;i<4;i++)rect('#c4b5a4',634+i*33,0,1,392);
    rect('#534f47',659,138,84,150);
    rect('#8c9fa0',663,142,76,142);
    ctx.fillStyle='#eeeeea';
    ctx.beginPath();ctx.arc(700,70,49,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#30736e';ctx.font='bold 54px system-ui';ctx.fillText('e+',670,87);
  }));
  for(const [x,z,turn,kind,name] of [
    [27.05,-.29,0,'AVENIDA DE','MIGUEL DELIBES'],
    [27.94,-1.23,Math.PI/2,'CALLE DE','LA IGUALDAD']
  ])panel(x,5.32,z,1.14,.32,turn,paint(384,108,(ctx,rect)=>{
    rect('#efefe9',0,0,384,108);
    rect('#182b59',3,3,378,102);
    ctx.fillStyle='#efefe9';
    ctx.font='bold 24px sans-serif';ctx.fillText(kind,24,36);
    ctx.font='bold 42px sans-serif';ctx.fillText(name,24,86,336);
  }));
  panel(27.17,3.75,-11.75,4.28,.76,Math.PI/2,paint(512,108,ctx=>{
    ctx.fillStyle='#e5e2d9';
    ctx.fillRect(0,0,512,108);
    ctx.font='bold 80px sans-serif';
    ctx.textAlign='center';
    ctx.fillStyle='#363531';
    ctx.fillText('FARMACIA',256,83,482);
  }));
  box(-30.86,2.25,-14.5,.2,4.5,26,iron);
  for(let j=0;j<5;j++) box(-31,2.42,-11-j*3,.1,1.5,2.84,0x686967);

  // The gym corner across the pedestrian passage.
  const chalk=0xf5f2e7;
  box(-81.55,11.65,-1.57,57.9,23.3,.27,chalk);
  box(-81.55,21.8,-3.53,57.9,3,4,chalk);
  box(-81.55,23.31,-1.62,58,.12,.58,0xbab9b2);
  box(-80.95,24.78,-6.12,49.5,2.95,4.96,chalk);
  box(-80.95,24.98,-3.22,43,.16,1.14,0xd3cfc6);
  for(const x of [-94,-81,-68])box(x,24.14,-3.25,.14,1.68,1.15,chalk);
  box(-52.05,11.65,-16,1.96,23.3,21,0xf5f2e7);
  box(-52.05,2.4,-14.2,2.18,4.8,25,dark);
  // Return towards the fenced garden beyond the shelter.
  box(-110.56,11.65,-14.71,.26,23.3,26.5,chalk);
  box(-110.72,2.6,-14.71,.24,5.2,26.5,iron);
  box(-110.73,23.31,-14.71,.41,.12,26.5,0xbab9b2);
  for(let i=0;i<6;i++) {
    const y=6.32+i*2.96;
    ribbon(-110.76,y,-16.3,21,7,-1);
    for(const z of [-20.75,-11.75]){
      box(-110.86,y,z,.14,1.34,1.02,0x28272a);
      for(let j=-4;j<=4;j++)box(-110.95,y+j*.133,z,.06,.035,.94,0x626267);
    }
    ribbon(-50.97,y,-16,18,6,1);
    // Paired full-height panes interrupt the dark ribbon. The end walls
    // remain blank for about six metres on either side.
    box(-82.3,y,-1.36,44.6,1.29,.1,0x444349);
    for(let j=0;j<23;j++){
      const x=-103.42+j*1.92;
      const tall=[2,4,8,10,13,17,19].includes(j);
      if(!tall && j%3===0 && j!==0)continue;
      const h=tall?2.16:1.26,cy=y-(h-1.26)/2;
      box(x,cy,-1.275,1.76,h,.09,0x282b30);
      box(x,cy,-1.21,1.59,h-.13,.06,0x788589,'window');
      const drop=[0,.24,.63,.94,0,.37,0][(i*5+j*3)%7];
      if(drop)box(x,y+.58-drop*h/2,-1.155,1.61,drop*h,.045,0x505257);
      if(tall){
        box(x,y-.51,-1.12,1.69,.06,.085,iron);
        box(x,y-1.51,-1.11,1.83,.07,.17,iron);
      }
    }
  }
  box(-52.54,11.65,-3.56,.34,23.3,4.45,chalk);
  box(-81.55,2.58,-1.28,57.9,5.16,.27,iron);
  const coal=paint(256,128,(_,rect)=>{
    rect('#454449',0,0,256,128);
    for(let i=0;i<16;i++){
      rect('#d5cdbb',0,i*8,256,.85);
      for(let j=0;j<8;j++) rect('#c7c0af',32*j+16*(i%2),8*i,.8,8);
    }
  });
  coal.map.repeat.set(29,4);
  coal.map.wrapT=T.RepeatWrapping;
  panel(-81.55,2.65,-1.03,57.9,5.1,0,coal);
  const returnBrick=coal.clone();
  returnBrick.map=coal.map.clone();
  returnBrick.map.repeat.set(13.45,4);
  panel(-110.86,2.65,-14.52,26.9,5.1,-Math.PI/2,returnBrick);
  box(-110.95,1.65,-12.5,.14,3.3,11.5,0xe4ddca);
  for(let j=0;j<7;j++)box(-111.03,1.65,-17.5+j*1.65,.03,3.3,.019,0x96948d);
  box(-111.03,3.31,-12.5,.34,.1,11.64,0x676263);
  box(-81.55,5.23,-1.21,58,.09,.59,iron);
  for(const x of [-105.7,-98,-90.3,-82.6,-74.9,-67.2,-59.5])
    box(x,5.48,-1.29,.13,.51,.5,chalk);
  for(const [x,w] of [[-106.1,4.8],[-95.7,6.6]]){
    box(x,1.85,-.99,w,3.44,.06,0xe6e1d6);
    box(x,.34,-.94,w,.43,.06,iron);
    for(const y of [1.32,2.42])box(x,y,-.94,w,.016,.02,0xaaa79f);
  }
  for(const x of [-100.55,-88.9]){
    box(x,1.27,-.96,1.1,2.27,.1,iron);
    for(let i=0;i<19;i++)box(x,.24+i*.11,-.89,1,.028,.05,0x626568);
  }
  // The gym windows share one atlas, with the original photos used only
  // to locate the dark frames, vents and broad glazing.
  const gymWindows=paint(2048,256,(ctx,rect)=>{
    const glass=ctx.createLinearGradient(0,0,0,256);
    glass.addColorStop(0,'#101316');
    glass.addColorStop(.58,'#445056');
    glass.addColorStop(1,'#151c1e');
    rect(glass,0,0,2048,256);
    for(let i=0;i<16;i++){
      const x=i*128;
      rect('#dce9ef24',x,64,126,78);
      for(let j=0;j<3;j++)rect('#101d2c50',x+6,72+j*24,114,10);
      rect('#ffe5a7',x+14,58,68,2);
      if(i%5!==2){
        const height=128+(i*19)%23;
        ctx.save();
        ctx.translate(x+60,0);
        if(i%3===0)ctx.scale(-1,1);
        ctx.strokeStyle='#232b2e';
        ctx.lineWidth=7;
        ctx.beginPath();ctx.moveTo(22,198);ctx.lineTo(37,height);ctx.lineTo(9,height-16);ctx.stroke();
        rect('#161818',-48,195,90,12);
        rect('#171c21',10,height-17,29,11);
        rect('#84949a',13,height-14,18,3);
        rect('#21272a',-3,height+4,38,5);
        ctx.restore();
      }else{
        rect('#262628',x+3,72,22,148);
        rect('#777369',x+7,80,5,129);
        for(let y=136;y<206;y+=21){
          rect('#969e9b',x+26,y,96,4);
          for(let j=0;j<3;j++)rect('#141719',x+29+j*31,y-13,24,13);
        }
      }
      rect('#a6c4ce19',x+2,91+i%3*13,121,79);
      rect('#b0c1c628',x+4,55,5,170);
    }
    rect('#191b1e',0,0,2048,42);
    rect('#25282c',0,220,2048,36);
    ctx.fillStyle='#d5dad9';ctx.font='italic bold 16px system-ui';
    for(let x=14;x<2048;x+=112)ctx.fillText('9F   NINE',x,29);
  });
  panel(-75.25,1.65,-.95,25.6,3.04,0,gymWindows);
  box(-75.25,3.37,-.96,25.6,.43,.09,0x202126);
  for(let i=0;i<=8;i++)box(-88.05+i*3.2,1.85,-.89,.14,3.45,.14,iron);
  for(const x of [-86.4,-76.8,-67.2]){
    for(let i=0;i<5;i++)box(x,3.21+.075*i,-.88,2.92,.025,.08,0x535759);
  }
  box(-90.7,1.84,-.97,2.7,3.43,.09,0x253035);
  box(-56.8,1.85,-.98,3.3,3.45,.09,0x232429);
  box(-60.22,1.85,-.98,4.3,3.45,.09,0x232429);
  box(-54.35,1.8,-.98,2.1,3.55,.18,0xf6efda);
  box(-54.35,2.15,-.83,1.48,1.48,.15,iron);
  panel(-54.35,2.15,-.74,1.42,1.42,0,paint(256,256,(ctx,rect)=>{
    rect('#18191b',0,0,256,256);
    ctx.fillStyle='#deded9';
    ctx.textAlign='center';
    ctx.font='italic bold 118px system-ui';
    ctx.fillText('9F',128,122);
    ctx.font='bold 45px Georgia';
    ctx.fillText('N I N E',128,177);
    ctx.font='bold 33px Georgia';
    ctx.fillText('FITNESS',128,222);
  }));
  box(-56.72,1.65,-.95,2.62,3.26,.14,0x151a1e);
  for(const x of [-57.36,-56.08]) {
    box(x,1.51,-.85,1.17,2.88,.09,0x536573);
    box(x,2.43,-.78,1.16,.045,.04,0x7f9193);
  }
  for(let i=0;i<8;i++) box(-61.46,3.4+i*.06,-.93,1.46,.032,.12,0x747376);
  panel(-60.22,1.64,-.89,4.16,2.99,0,paint(512,384,(ctx,rect)=>{
    rect('#efad32',0,0,512,384);
    rect('#bf4c34',0,66,512,7);
    rect('#bf4c34',0,77,512,3);
    ctx.fillStyle='#282831';
    ctx.font='900 italic 53px system-ui';
    ctx.fillText('NINE FITNESS',60,195,392);
    ctx.font='bold 27px system-ui';
    ctx.fillText('ENTRENA EN EL BARRIO',64,241,390);
  }));
  // Two different boundaries face each other across the passage.
  panel(-50.92,4.14,-14.2,25,1.9,Math.PI/2,returnBrick);
  panel(-31.01,2.13,-14.5,26,4.26,-Math.PI/2,returnBrick);
  galerna(box,panel,paint,coal,T.DoubleSide);
  box(-50.94,1.63,-15,.08,3.26,21,0xe5d8be);
  box(-50.91,1.63,-3,.1,3.26,3,0x191b1d);
  for(let i=0;i<23;i++)box(-50.82,1.65,-4.43+i*.126,.07,3,.035,0x353639);
  box(-50.8,1,-15,.31,.06,21,0xafa699);
  box(-50.87,.48,-15,.23,.96,21,cream);
  box(-50.84,1.96,-15,.16,.12,21,iron);
  for(let i=0;i<=7;i++) box(-50.84,1.39,-4.5-3*i,.16,1.19,.13,iron);
  for(let i=0;i<12;i++) box(-50.84,1+i*.08,-15,.04,.019,21,iron);
  for(let i=0;i<5;i++) {
    box(-31.1,1.63,-11-i*3,.11,.09,2.92,0x97989a);
    box(-31.1,3.18,-11-i*3,.11,.09,2.92,0x97989a);
    box(-31.1,2.4,-9.55-i*3,.11,1.6,.09,0x97989a);
    for(let j=0;j<10;j++) box(-31.08,1.74+j*.15,-11-i*3,.06,.025,2.84,iron);
  }
  for(let j=0;j<8;j++){
    box(-31.11,.66+j*.09,-6,.12,.038,3.8,0x959698);
    box(-31.1,4.19+j*.055,-14.5,.15,.024,25.9,0x929498);
  }

  // Delibes at José Escobar. A white mullion links the two corner windows.
  const stucco=0xe6e1d3, stone=0x938f89, frame=0xe1e1dc;
  box(87.04,11.67,55.25,59.42,23.34,.26,stucco);
  box(87.04,1.93,55.05,59.42,3.86,.19,0x444649);
  box(87.04,23.36,55.24,59.48,.08,.36,0xcac6be);
  box(87.04,22.02,58.98,59.35,2.64,7.53,stucco);
  box(85,24.24,62.2,9.3,1.88,4.3,0xcecabe);
  function opening(side,along,y,width,seed){
    const pane=(u,dy,offset,w,h,c,role)=>{
      if(side)box(57.28-offset,y+dy,along+u,.052,h,w,c,role);
      else box(along+u,y+dy,55.06-offset,w,h,.052,c,role);
    };
    pane(0,0,0,width,1.56,0x646363);
    pane(0,-.04,.044,width-.13,1.38,0x899da1,'window');
    const drop=[1.32,.93,1.12,.24,1.31,.61,.09][seed%7];
    pane(.14*width,.65-drop/2,.081,width*.64,drop,0xb7bab9);
    if(seed%4!==1)pane(-.33*width,.035,.083,width*.29,1.26,0xc5c5c2);
    pane(-.18*width,0,.115,.072,1.44,frame);
    pane(0,-.76,.11,width+.05,.061,frame);
  }
  box(57.35,11.67,68.54,.18,23.34,26.6,stucco);
  box(62.03,21.85,72.35,9.37,2.98,18.96,stucco);
  box(57.22,1.93,68.54,.14,3.86,26.6,stone);
  box(59.61,1.93,54.91,4.61,3.86,.11,stone);
  box(57.09,1.97,64.7,.14,3.77,3.9,0x2a2827);
  for(let i=0;i<8;i++)box(57,1.91,63.14+i*.44,.07,3.56,.075,0x514339);
  for(const z of [59.55,73.4,77.1]){
    box(57.1,2.7,z,.14,.93,3.56,0x394244);
    box(57.01,2.7,z,.065,.96,.08,stone);
  }
  for(let i=0;i<6;i++){
    const y=5.84+i*3.04;
    for(let j=0;j<11;j++){
      const corner=j===0||j===10;
      opening(false,58.36+5.73*j,y,corner?1.87:3.12,3*i+5*j);
    }
    box(57.35,y,55.12,.29,1.58,.3,frame);
    opening(true,56.16,y,1.82,i*3);
    for(let j=0;j<6;j++)opening(true,59.98+j*3.96,y,2.65,i+j*5);
  }
  for(const x of [72,90,104]){
    box(x,1.39,54.91,1.62,2.6,.1,0x303338);
    for(let j=0;j<6;j++)box(x,2.29+j*.055,54.84,1.35,.025,.05,0x777878);
  }

  stripedBlocks(box,ribbon);

  // Redpiso. The 59.11 m frontage has six projecting bays in the cell
  // footprint. Leave the cadastral shell and its low return for collision.
  const west=-110.57,east=-51.46,mid=(east+west)/2,span=east-west;
  // From right to left when facing the shops. Sample closed blinds from
  // the reference elevation, keeping the six bays independent.
  const bays=[[-108.63,[2,3]],[-96.02,[2]],[-85.61,[]],
              [-76.41,[3]],[-66.01,[2,4]],[-53.41,[2,5]]];
  const slate=0x323136,cap=0x56545a;
  // Alto del Esparragal. Preserve the 3.22 m recess between the two wings.
  for(const [a,b] of [[55.3,63.47],[70.46,79.57]]){
    box(-110.64,13.89,(a+b)/2,.14,18.86,b-a,dark);
    box(-110.65,23.28,(a+b)/2,.24,.14,b-a,cap);
  }
  box(-107.43,13.88,66.965,.16,18.77,6.99,cream);
  for(let i=0;i<6;i++){
    const y=5.94+2.96*i;
    for(const [z,blinds] of [[61.86,[2,5]],[72.25,[1,4]],[75.08,[0,3]]]){
      ribbon(-110.77,y,z,1.94,1,-1);
      if(blinds.includes(i)){
        const h=i===2?1.12:.72;
        box(-111.05,y+.56-h/2,z,.06,h,1.72,slate);
      }
    }
    ribbon(-107.57,y-.24,66.96,1.95,1,-1);
    for(const z of [64.46,69.47]){
      box(-107.57,y, z,.12,2.52,1.85,0x1b1e22);
      box(-107.66,y+.42,z,.07,1.28,1.22,0x495155);
      box(-107.72,y-.43,z,.12,.08,1.84,iron);
    }
  }
  box(-110.67,2.28,67.43,.2,4.42,24.27,dark);
  for(const [z,w] of [[69,2.1],[71.7,1.4],[75.6,5.25]]){
    box(-110.82,1.88,z,.09,2.8,w,0x191c1e);
    box(-110.9,.86,z,.08,.87,w,cream);
    for(let d=.12;d<w;d+=.22)box(-110.91,2.24,z-w/2+d,.04,1.9,.025,iron);
  }
  box(mid,11.8,55.25,span,23.6,.37,dark);
  box(mid,11.9,54.99,46.6,15.5,.2,cream);
  // Cap the entire gap from the storefront to the street wall and carry
  // the head and sill round the corners. The east return is one storey.
  box(mid,2.1,54.73,span,4.2,1.04,iron);
  box(mid,4.17,54.51,span+.08,.16,1.18,slate);
  box(mid,.25,54.11,span,.32,.28,cap);
  for(const [x,sign] of [[west,-1],[east,1]]){
    box(x-sign*.16,13.87,54.88,.34,19.26,1.14,dark);
    box(x-sign*.37,2.13,54.14,.72,4.05,.32,slate);
    box(x-sign*.26,23.47,55.02,.54,.24,1.51,dark);
    box(x-sign*.07,23.34,59.42,.21,.23,8.15,cap);
  }
  box(-48.9,2.24,55.30,5.11,4.48,.15,dark);
  box(-48.9,4.47,55.89,5.19,.12,1.43,cap);
  box(-48.9,.26,55.21,5.1,.3,.11,slate);
  // Windows stop at the projecting frames instead of continuing under them.
  for(let i=0;i<6;i++){
    const y=5.94+i*2.96, attic=i===5;
    for(const s of [-1,1]){
      // The outer pairs have a cream masonry pier between the windows.
      for(const offset of [18.18,21.44]){
        const x=mid+s*offset;
        const closed=(i===3&&s===1)||(i===2&&s===-1&&offset>20);
        box(x,y,54.83,2.88,1.31,.15,iron);
        box(x,y,54.73,2.72,1.15,.07,closed?slate:0x687379,closed?false:'window');
        if(!closed){
          for(const dx of [-.47,.47])box(x+dx,y,54.68,.064,1.16,.06,iron);
          const h=(i+Math.round(offset))%3===0?.73:.24;
          box(x,y+.58-h/2,54.62,2.76,h,.067,slate);
        }
        box(x,y-.68,54.75,2.95,.067,.31,cap);
      }
      if(attic)ribbon(mid+s*11.18,y,54.77,3.7,1);
      else ribbon(mid+s*9.78,y,54.77,6.42,2);
      ribbon(mid+s*24.45,y,54.77,1.97,1);
    }
    if(!attic)ribbon(mid,y,54.77,5.96,2);
    for(const [axis,blinds] of bays){
      const dx=axis-mid;
      const x=attic&&Math.abs(dx)<5?mid+Math.sign(dx)*7.28:axis;
      box(x,y,54.53,3.04,2.96,1.14,iron);
      if(blinds.includes(i)){
        box(x,y,53.925,2.48,2.1,.09,slate);
        box(x,y-1.04,53.85,2.51,.06,.09,iron);
      }else{
        box(x,y,53.925,2.48,2.1,.09,glass,'room');
        for(const u of [-.42,.42])box(x+u,y,53.84,.09,2.12,.08,iron);
        box(x,y,53.83,2.53,.1,.09,iron);
      }
      box(x,y-1.42,53.97,3.12,.12,.43,0x24242a);
      for(const s of [-1,1]){
        box(x+s*1.35,y,53.91,.145,2.84,.19,slate);
        if(!blinds.includes(i)){
          box(x+s*1.53,y,54.33,.047,2.1,.64,glass);
          box(x+s*1.55,y,54.33,.045,.1,.67,iron);
        }
      }
    }
  }
  // Split terrace with two recessed openings, parapets and a steel pergola.
  box(mid,23.14,54.83,span,.72,1.15,dark);
  box(mid,23.55,54.97,span+.12,.13,1.58,cap);
  box(mid,21.06,54.85,11.42,3.34,.18,0x1e2022);
  for(const s of [-1,1]){
    const x=mid+s*2.87;
    box(x,21.08,54.70,5.34,1.91,.09,0x687379,'window');
    for(const dx of [-1.32,0,1.32])box(x+dx,21.08,54.6,.08,1.93,.11,iron);
    box(x,20.14,54.12,5.68,1.04,.34,dark);
    box(x,20.71,54.04,5.74,.11,.45,slate);
    box(x,20.97,54.07,5.68,.06,.09,iron);
    for(let i=0;i<8;i++)box(x+(i-3.5)*.68,20.84,54.07,.037,.27,.046,iron);
    if(s>0){
      box(x,20.82,54.34,4.78,.26,.33,0x594337);
      for(let j=0;j<18;j++){
        const h=.14+.26*Math.abs(Math.sin(j*2.35));
        box(x+(j-8.5)*.26,20.93+h/2,54.32,.29,h,.35,j%3?0x475332:0x607041);
      }
    }
  }
  box(mid,21.04,54.26,.17,3.08,1.12,dark);
  box(mid,22.58,54.18,11.68,.44,1.28,dark);
  box(mid,19.55,54.33,11.56,.16,.95,slate);
  // The tall roof volume already exists at Z 58.31 in the pilot.
  for(const x of [mid-7.5,mid,mid+7.5]){
    for(const z of [54.64,57.95])box(x,24.53,z,.13,1.94,.13,iron);
    box(x,25.48,56.29,.17,.15,3.48,iron);
  }
  for(const z of [54.64,57.95])box(mid,25.47,z,15.18,.16,.15,iron);
  for(let j=1;j<12;j++)if(j!==6)box(mid-7.5+j*1.25,25.43,56.29,.065,.09,3.3,iron);
  for(const dx of [-12.4,-9.6,10.5,12.6]){
    box(mid+dx,26.77,60.9,.55,1.16,.63,dark);
    box(mid+dx,27.39,60.9,.67,.12,.77,slate);
  }
  // Left to right from the avenue. The door axes sit below the projecting bays.
  const shops=[
    [52.2,58,55.1,'redpiso'],[58,68,64,'CAPRICHOS'],
    [68,89.8,76.4,"ARTURO’S"],[89.8,98,94,'Seven'],
    [98,106,102,'Sapporo Ramen'],[106,110,108,'Forno Gamberro']
  ];
  group.userData.shops=shops.map(([left,right,door,name])=>({name,w:right-left,door:door-left,point:new T.Vector3(-door,0,53.94)}));
  group.userData.shops.push({name:'Nine Fitness',door:31.33,w:32.64,point:new T.Vector3(-56.72,0,-.8)});
  panel(-81,2.09,53.94,58,3.9,Math.PI,paint(4060,273,(ctx,rect)=>{
    ctx.textAlign='center';
    rect('#29282a',0,0,4060,273);
    for(let i=0;i<45;i++){
      rect('#665f58',3780,i*6,271,1);
      for(let j=0;j<13;j++)rect('#665f58',3780+j*20+i%2*10,i*6,1,6);
    }
    rect('#656961',3780,126,104,75);
    rect('#193660',3600,1,110,24);
    ctx.fillStyle='white';ctx.font='bold 11px system-ui';
    ctx.fillText('MIGUEL DELIBES',3655,17);
    for(const [left,right,door,name] of shops){
      const agency=left===52.2, bakery=left===58;
      const w=(right-left)*70,entry=(door-left)*70;
      ctx.save();
      ctx.translate((left-52)*70,0);
      rect(left===106?'#94392f':left===98?'#851c20':agency?'#b62929':bakery?'#353230':'#232326',0,0,w,58);
      ctx.fillStyle='#fffaeb';
      ctx.font=name==='Seven'?'italic bold 40px Georgia':'bold 28px system-ui';
      ctx.fillText(name,entry,left===68?25:bakery||agency?32:40,w-14);
      ctx.font='14px system-ui';
      if(bakery||agency)ctx.fillText(bakery?'COFFEE & BAKERY':'Servicios inmobiliarios',entry,51);
      else if(left<98){
        ctx.font='bold 19px system-ui';
        ctx.fillText(left===68?'R E S T A U R A N T E':'CAFETERÍA',entry/2,36);
        ctx.fillText('C E R V E C E R Í A',(entry+w)/2,36);
      }
      const frame=bakery?0x59483f:0x242529;
      if(name==='Seven'||left===98){
        for(let i=0;i<11;i++){
          rect('#807873',0,211+i*6,w,1);
          for(let j=0;j<w;j+=20)rect('#807873',j+i%2*10,211+i*6,1,6);
        }
      }
      for(const [a,b] of [[10,entry-62],[entry-49,entry+49],[entry+62,w-10]]){
        const isDoor=a===entry-49;
        const bottom=isDoor?272:agency?230:211;
        const x=-left-(a+b)/140;
        const width=(b-a)/70;
        ctx.save();
        ctx.beginPath();ctx.rect(a,60,b-a,bottom-60);ctx.clip();
        const glaze=ctx.createLinearGradient(0,60,0,273);
        glaze.addColorStop(0,'#101212');
        glaze.addColorStop(.52,isDoor?'#262020':'#534c42');
        glaze.addColorStop(1,'#192426');
        rect(glaze,a,60,b-a,213);
        if(left===98){
          // delibes-001-034. Jambas naranjas y carta sobre el vidrio.
          rect('#934920',a,60,24,151);
          rect('#934920',b-24,60,24,151);
          if(!isDoor){
            rect('#99aead',a,188,b-a,23);
            rect('#eae4cd',a+32,128,60,55);
            for(let j=0;j<12;j++)rect(j%3?'#71372a':'#d18a48',a+36+j%4*14,137+Math.floor(j/4)*15,10,9);
          }
        }
        if(!isDoor&&left===68){
          for(let j=a+6;j<b;j+=13){
            const h=12+Math.floor(j)%11;
            rect('#bda17c',j,137-h,4,h);
            rect('#694938',j-2,143-h,8,h-6);
          }
          rect('#c18e57',a,137,b-a,3);
        }
        if(bakery&&!isDoor){
          rect('#a2c2bf66',a,119,b-a,45);
          for(let y=135;y<164;y+=17){
            rect('#ead6ac',a,y,b-a,2);
            for(let j=a+6;j<b;j+=18)rect('#ca8753',j,y-8,14,8);
          }
        }
        for(let i=a+30;!agency&&!isDoor&&i<b;i+=bakery?93:157){
          const drop=28+13*Math.cos(i*.21);
          rect('#191919',i,60,2,drop);
          rect('#ffdeb0',i-5,60+drop,10,6);
          rect('#ffcc8422',i-10,56+drop,20,14);
          rect('#2b201a',i-12,166,80,40);
          rect('#b98a57',i-17,164,92,5);
          if(bakery){
            for(let j=0;j<6;j++)rect(j%2?'#cf874c':'#d5af71',i+j*11,157,10,7);
          }else{
            for(const dx of [-17,52]){
              rect('#281d1a',i+dx,155,27,42);
              rect('#69513d',i+dx+2,159,23,11);
            }
            rect('#dbd1af',i+24,154,8,10);
          }
        }
        for(let j=a;j<b;j+=94){
          rect('#bcd5e32b',j,103,92,76);
          for(let k=0;k<3;k++)rect('#101d2a55',j+3,111+k*23,85,11);
        }
        if(isDoor){
          rect('#95acac44',a+50,70,44,198);
          rect('#fff6de99',a+61,137,24,32);
          for(let j=0;j<5;j++)rect('#38373199',a+64,143+j*5,18,2);
        }else if(agency){
          for(let i=a+7;i<b-34;i+=40)for(let y=91;y<211;y+=35){
            rect('#deded6',i,y,35,29);
            rect('#b93632',i,y,35,4);
            rect('#90afb8',i+3,y+6,28,13);
            rect(y%2?'#ceb69b':'#9a715f',i+5,y+9,21,10);
            for(let j=0;j<3;j++)rect('#425362',i+7+j*6,y+11,4,5);
            rect('#686863',i+3,y+22,27,2);
          }
        }else if(name==='Seven'){
          for(let i=a+36;i<b;i+=134){
            rect('#ab8c73',i-9,197,18,14);
            for(let j=0;j<16;j++)rect(['#526c3c','#98453d','#8aa45d','#f3dcc3'][j%4],
              i+13*Math.sin(j*3.8),181+15*Math.abs(Math.cos(i+j)),5,5);
          }
        }
        ctx.restore();
        const panes=isDoor?1:Math.ceil(width/(agency||name==='Seven'?2.9:1.45));
        for(let j=0;j<=panes;j++)
          box(x-width/2+j*width/panes,1.68,53.88,.075,3.1,.1,frame);
        if(name!=='Seven'&&!agency)box(x,2.38,53.88,width,.065,.1,frame);
        if(isDoor)box(x+.54,1.3,53.79,.042,.7,.08,0xb7b5a8);
        else box(x,4.04-bottom/70,53.865,width,.085,.14,cap);
      }
      ctx.restore();
    }
  }));
  for(const [x,w] of [[-74,3.6],[-78.7,5.6],[-92.4,4.6],[-100.6,6.6]]){
    box(x,3.12,53.38,w,.09,1.16,iron);
    box(x,2.94,52.82,w,.32,.06,0x222328);
    box(x,2.79,52.81,w,.025,.075,cap);
  }
  const metal=new Set([0x646563,0x696b6b,0xb7b9b8,0x44484a,0x757675,0x929290,0x989795,0x393a3b,0x777878,0x858584]);
  const trim=facadeBatch(parts.map(p=>p[6]),i=>parts[i][7],color=>metal.has(color)?-1:0);
  parts.forEach(([x,y,z,w,h,d,color,role,turn],i)=>{
    // El shader de habitación mira hacia -Z. Conservar centro y espesor al girar.
    if(role==='room'){
      const side=w<d;
      trim.setMatrixAt(i,new T.Matrix4().makeRotationY(turn)
        .scale(new T.Vector3(side?d:w,h,side?w:d)).setPosition(x,y,z));
    }else{
      trim.setMatrixAt(i,new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z));
    }
    trim.setColorAt(i,new T.Color(color));
  });
  group.add(trim);
  return group;
}
