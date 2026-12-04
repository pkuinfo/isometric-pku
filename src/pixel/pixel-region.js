// The regional tile pyramid shares the existing pixel map's origin and screen scale.
export function createRegionMap(root,onFirstPaint){
  const data=window.THU_PIXEL,canvas=root.querySelector('#regional-detail'),ctx=canvas.getContext('2d');
  const levels=Object.keys(data.tiles).map(Number).sort((a,b)=>a-b);
  const available=new Map(levels.map(l=>[l,new Set(data.tiles[l])]));
  const cache=new Map(),pending=new Set(),retry=new Map();
  let camera,frame=0,queue=[];
  function schedule(){if(root.isConnected && !frame)frame=requestAnimationFrame(render);}
  function pump(){
    while(root.isConnected && pending.size<4 && queue.length){
      const url=queue.shift();if(pending.has(url)||cache.has(url))continue;
      const im=new Image();pending.add(url);im.decoding='async';im.src=url;
      im.decode().then(()=>{cache.set(url,im);while(cache.size>85)cache.delete(cache.keys().next().value);})
        .catch(()=>{retry.set(url,Date.now()+5000);setTimeout(schedule,5100);})
        .finally(()=>{pending.delete(url);schedule();pump();});
    }
  }
  function render(){
    frame=0;if(!root.isConnected||!camera)return;
    const [dx,dy,zoom,w,h]=camera,dpr=Math.min(devicePixelRatio,1.5),scale=zoom*dpr;
    if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
    ctx.clearRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingEnabled=scale<2;
    const wanted=levels.find(l=>l>=scale*.7)??levels.at(-1),tasks=[];
    for(const l of levels){
      if(l>wanted)break;
      const side=512/l;
      for(let j=Math.floor(-dy/zoom/side);j<Math.ceil((h-dy)/zoom/side);j++)
        for(let i=Math.floor(-dx/zoom/side);i<Math.ceil((w-dx)/zoom/side);i++){
          const index=i+'_'+j;if(!available.get(l).has(index))continue;
          const url='art/tsinghua/pixel/'+l+'/'+index+'.webp?v=bake1',img=cache.get(url);
          const x=Math.round((dx+i*side*zoom)*dpr),y=Math.round((dy+j*side*zoom)*dpr);
          if(img){
            cache.delete(url);cache.set(url,img);
            const cw=Math.round((dx+(i+1)*side*zoom)*dpr)-x,ch=Math.round((dy+(j+1)*side*zoom)*dpr)-y;
            ctx.clearRect(x,y,cw,ch);ctx.drawImage(img,x,y,cw,ch);
            onFirstPaint?.(true);onFirstPaint=null;
          }else if((l===wanted||l===levels[0])&&!pending.has(url)&&!(retry.get(url)>Date.now())){
            tasks.push([l===levels[0]?0:1,Math.hypot(x+side*scale/2-w*dpr/2,y+side*scale/2-h*dpr/2),url]);
          }
        }
    }
    queue=tasks.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(r=>r[2]);pump();
  }
  return {draw(...args){camera=args;schedule();}};
}
