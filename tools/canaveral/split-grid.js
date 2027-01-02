const lerp=(a,b,t)=>(1-t)*a+t*b;

// Split convex polygons at each X, Z and NW–SE grid line. A complete
// triangle then lies on one plane of heightOf, even for long, thin kerbs.
export function splitGrid(grid,position,indices,attrs){
  const P=Array.from(position.array),I=[];
  const extra=Object.values(attrs).map(a=>({a,values:Array.from(a.array)}));
  const coord=[i=>P[3*i],i=>P[3*i+2],i=>P[3*i]-P[3*i+2]];
  function interpolate(a,b,t){
    const index=P.length/3;
    for(let k=0;k<3;k++)P.push(lerp(P[3*a+k],P[3*b+k],t));
    for(const {a:{itemSize:n},values} of extra)
      for(let k=0;k<n;k++)values.push(lerp(values[n*a+k],values[n*b+k],t));
    return index;
  }
  function split(poly,axis){
    if(axis===3){
      for(let i=2;i<poly.length;i++)I.push(poly[0],poly[i-1],poly[i]);
      return;
    }
    const at=coord[axis];
    let min=Infinity,max=-Infinity;
    for(const i of poly){
      const x=at(i);
      min=Math.min(min,x);
      max=Math.max(max,x);
    }
    for(let line=(Math.floor((min+1e-6)/grid.step)+1)*grid.step;line<max-1e-6;line+=grid.step){
      const lower=[],upper=[];
      let a=poly[poly.length-1];
      for(const b of poly){
        const da=at(a)-line,db=at(b)-line;
        if(da*db<0){
          const j=interpolate(a,b,da/(da-db));
          lower.push(j);upper.push(j);
        }
        if(db<=0)lower.push(b);
        if(db>=0)upper.push(b);
        a=b;
      }
      split(lower,axis+1);
      poly=upper;
    }
    split(poly,axis+1);
  }
  if(indices){
    for(let i=0;i<indices.length;i+=3)split([indices[i],indices[i+1],indices[i+2]],0);
  }else{
    for(let i=0;i<position.array.length/3;i+=3)split([i,i+1,i+2],0);
  }
  for(const {a,values} of extra){
    a.array=a.normalized?a.array.constructor.from(values,Math.round):Float32Array.from(values);
    a.count=a.array.length/a.itemSize;
  }
  return {P,I};
}
