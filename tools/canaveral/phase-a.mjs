import {chromium} from 'playwright-core';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';

const version=process.argv[2]??'after';
if(!['before','after'].includes(version))throw Error('Use before or after');
fs.copyFileSync('tools/canaveral/phase-a.html','work/canaveral/phase-a.html');
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
const views=[
  ['avenida',-85.975,-48.399,0,.145],
  ['vial',-200.588,24.276,-1.55,.46],
  ['imperio',-216.77423270931573,53.190112343144136,-2.36,.27],
  ['delibes',-172.82084788494387,-10.034487003001814,-.56,.31]
];
try {
  const page=await browser.newPage({viewport:{width:880,height:660},hasTouch:true});
  await page.addInitScript(()=>{Date.now=()=>Date.UTC(2026,1,1,12,30);});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const source=fs.readFileSync('work/pages/index.html','utf8');
  for(const [id,x,z,yaw,pitch] of views){
    const html=source.replace(/(<script id="map" type="application\/json">)(.*?)(<\/script>)/s,(_,a,s,b)=>{
      const data=JSON.parse(s);
      Object.assign(data.start,{x,z});
      return a+JSON.stringify(data)+b;
    });
    fs.writeFileSync('work/testPhaseA.html',html);
    await page.goto(pathToFileURL('work/testPhaseA.html').href);
    await page.waitForFunction(()=>document.body.classList.contains('walking'));
    await page.waitForTimeout(400);
    await page.mouse.move(665,390);
    await page.mouse.down();
    await page.mouse.move(665+yaw*200,390-(pitch-.145)*200);
    await page.mouse.up();
    await page.addStyleTag({content:'body>*:not(canvas){visibility:hidden!important}'});
    await page.evaluate(async()=>{
      for(let i=0;i<6;i++)await new Promise(r=>requestAnimationFrame(()=>r(true)));
    });
    if(errors.length)throw Error(errors.join(' ').slice(0,600));
    await page.screenshot({path:'work/canaveral/'+id+'PhaseA'+version+'.png'});
  }
}finally{await browser.close();}
