// El reloj solo reutiliza los canales rojo (altura) y azul (rasante).
// Conservar ambos bytes permite soltar la copia RGBA del lienzo.
export function bounceHeights(pixels){
  const heights=new Uint16Array(pixels.length/4);
  for(let i=0;i<heights.length;i++)heights[i]=(pixels[4*i]<<8)|pixels[4*i+2];
  return heights;
}

// Las columnas no dependen de la fila de origen ni las filas de la
// columna. Calcular cada intersección con el mapa de alturas una vez por
// eje y conservar la misma operación de redondeo en los bordes.
export function bounceGrid(side,size,n,heights,data){
  const step=side/n;
  const axis=(offset,stride)=>{
    const count=offset.length,table=new Int32Array(n*count);
    for(let i=0;i<n;i++)for(let j=0;j<count;j++){
      const x=(i+.5)*step+offset[j];
      table[i*count+j]=x<0||x>=side?-1:Math.floor(x*size/side)*stride;
    }
    return table;
  };
  const col=axis([0],1),row=axis([0],size);
  const base=Float64Array.from({length:256},(_,i)=>i*32/255-16);
  const wall=Float64Array.from({length:256},(_,i)=>i*64/255);
  const ground=k=>base[heights[k]&255];
  const roof=k=>wall[heights[k]>>8]+ground(k);

  function sky(rays,levels=[0]){
    const distances=[];
    for(let d=1.5;d<64;d*=1.53)distances.push(d);
    const dx=axis(rays.flatMap(([x])=>distances.map(d=>d*x)),1);
    const dz=axis(rays.flatMap(([,z])=>distances.map(d=>d*z)),size);
    const count=rays.length*distances.length;
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const y=ground(row[j]+col[i]);
      const k=4*(j*n+i);
      data[k+3]=255;
      for(let h=0;h<levels.length;h++){
        let open=0;
        for(let r=0;r<count;r+=distances.length){
          let slope=0;
          for(let l=0;l<distances.length;l++){
            const x=dx[i*count+r+l],z=dz[j*count+r+l];
            if(x<0||z<0)break;
            const height=roof(x+z)-y-levels[h];
            if(height>0)slope=Math.max(slope,height/distances[l]);
          }
          open+=1/(1+slope*slope);
        }
        data[k+h]=Math.round(open*255/rays.length);
      }
    }
  }

  function sun(power,direction){
    if(!power){
      for(let k=1;k<data.length;k+=4)data[k]=0;
      return;
    }
    const distances=Array.from({length:55},(_,i)=>2*i+1);
    const dx=axis(distances.map(d=>direction.x*d),1);
    const dz=axis(distances.map(d=>direction.z*d),size);
    const count=distances.length;
    const dy=distances.map(d=>direction.y*d);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const y=ground(row[j]+col[i]);
      let lit=power;
      for(let l=0;l<count;l++){
        const x=dx[i*count+l],z=dz[j*count+l];
        if(x<0||z<0)break;
        if(roof(x+z)-y>dy[l]){lit=0;break;}
      }
      data[4*(j*n+i)+1]=Math.round(255*lit);
    }
  }
  return {sky,sun};
}
