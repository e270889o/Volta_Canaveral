// Delibes metres. Survey references in docs/project/CALLES.md.
// 2331204, eastern end. Local horizontal increases towards Imperio.
export function escobarEnd(f,opening,ink,coal,chalk){
  for(const s of [-1,1]){
    f(s*7.65,11.86,.13,3.38,23.72,.32,chalk);
    f(s*7.65,12.85,.32,1.98,19,.09,coal);
    f(s*7.65,23.74,.17,3.5,.1,.42,coal);
    for(let i=0;i<6;i++)opening(f,s*7.65,5.75+i*3,8+i+s,false,.39);
    for(let i=0;i<4;i++){
      const y=5.75+i*3;
      opening(f,s*3.64,y,9+3*i+s,true,.05);
      // Deep loggia, with a separate guard outside the door.
      f(s*1.09,y,.08,2.1,2.67,.18,0x35373b);
      opening(f,s*1.09,y,12+i+s,false,.18);
      for(let j=0;j<12;j++)f(s*(.16+.17*j),y-.82,.89,.032,.98,.04,ink);
      f(s*1.09,y-.32,.89,2.13,.052,.065,ink);
      f(s*1.09,y-1.42,.51,2.18,.19,1.04,chalk);
    }
    f(s*2.15,17.92,.17,4.2,3.28,.38,coal);
    opening(f,s*2.15,17.75,8+s,false,.38);
  }
  f(0,10.25,.48,.21,12.16,1,chalk);
  f(0,16.3,.46,10.5,.27,1.13,chalk);
  f(0,19.65,.43,10.5,.08,.08,ink);
  for(let i=-5;i<=5;i++)f(i,19.16,.43,.045,.97,.05,ink);
  f(0,2,.02,23.9,4,.09,0x35373b);
  for(const u of [-11,-6,0,6,11])f(u,2,.37,.45,4,.66,chalk);
  f(0,.62,.76,26,1.23,.23,chalk);
  for(let i=-6;i<=6;i++)f(i*2,1.83,.77,1.93,1.26,.1,ink);
}

// Imperio Argentina. The two sides have different plinths and closures.
export function imperioBase(f,ochre,entry,ink,coal,chalk,clay){
  if(ochre){
    f(0,2,.025,58.96,4,.06,0x252629);
    f(0,.51,.18,58.98,1.02,.37,clay);
    for(let i=-9;i<=9;i++)f(i*3.1,2.4,.15,.28,2.84,.27,clay);
    for(let i=-146;i<=146;i++)f(i*.2,2.28,.32,.076,2.54,.18,coal);
    f(0,3.56,.31,58.96,.09,.19,ink);
    return;
  }
  f(0,2,.04,58.96,4,.1,0x302f30);
  f(0,3.93,.56,59,.52,1.22,chalk);
  for(let i=-6;i<=6;i++)f(i*4.68,1.92,.35,.44,3.84,.61,coal);
  for(let i=-14;i<=14;i++){
    const u=i*2;
    f(u,4.69,1.12,1.96,1,.05,0x829193);
    f(u-1,4.69,1.13,.05,1,.07,ink);
    if(Math.abs(u-entry)<2.9)continue;
    f(u,.61,.89,2,1.21,.26,chalk);
    for(let k=-5;k<=5;k++)f(u+k*.18,1.84,.93,.035,1.3,.052,ink);
    for(const y of [1.24,2.47])f(u,y,.93,2,.06,.065,ink);
  }
  f(0,5.2,1.12,58,.056,.075,ink);
  f(entry,1.52,.23,5.9,3,.25,ink);
  for(const s of [-1,1])f(entry+s*2.76,1.51,.68,.44,3.02,1.15,chalk);
  f(entry,3.04,.81,6.12,.19,1.66,chalk);
  f(entry+.96,1.46,.39,1.68,2.82,.08,0x515c60);
  f(entry+.29,1.42,.46,.046,.74,.08,0xcacccd);
}

// 2331206. Four stacks of bays with an inset darker top storey.
export function altoFront(f,opening,cream,coal,ink){
  f(0,10.05,.035,44.94,18.86,.08,cream);
  f(0,2.02,.11,44.98,4.04,.12,coal);
  for(const u of [-20,-13,-6,1,8,15,20])f(u,2.48,.2,2.25,1.2,.11,ink);
  for(const u of [-20.7,-14,10.9,20.55]){
    f(u,11.75,.11,3.32,15.52,.14,coal);
    for(let i=0;i<5;i++)opening(f,u,5.8+2.99*i,20+i+Math.round(u+1),true,.19);
  }
  for(const u of [-17.36,-10.65,-7.6,-4.42,-1.23,1.98,5.18,8.05,14.18,17.35]){
    for(let i=0;i<5;i++)opening(f,u,5.8+2.99*i,30+i*3+Math.round(u),false,.09);
  }
  f(0,19.46,.22,45,.13,.51,coal);
  f(-1,20.79,-1.48,24.3,2.65,3.1,coal);
  for(let i=-3;i<=3;i++)opening(f,i*3-1,20.8,i+5,false,.09);
}
