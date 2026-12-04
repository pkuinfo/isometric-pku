'use strict';

export function createCloseMap(root,onFirstPaint){
  const atlas = window.CAMPUS;
  const canvas = root.querySelector('#detail');
  const ctx = canvas.getContext('2d');
  const preview = new Image();
  const figure = new Image();
  const levels = [.5, 1, 2, 4, 8];
  const available = new Map(levels.map(level => [level, new Set(window.PKU_TILES?.[level] || [])]));
  const side = 512, cacheLimit = 80;
  const cache = new Map();
  let camera, person, frame = 0, stableTimer, moving = false;
  let requested = [], active = 0;
  let lastMovingRequest=0;
  const pending = new Set(), retries = new Map();
  let retryTimer;
  function retrySoonest(deadline) {
    clearTimeout(retryTimer);
    if (Number.isFinite(deadline)) retryTimer=setTimeout(schedule,Math.max(1,deadline-performance.now()));
  }
  window.addEventListener('online',() => {retries.clear();schedule();});
  function schedule() {
    if (root.isConnected && !frame) frame = requestAnimationFrame(paint);
  }
  preview.onload = figure.onload = schedule;
  preview.onerror = () => {onFirstPaint?.(false);};
  preview.src = 'art/detail/preview.webp?v=bake1';
  figure.src = 'art/detail/sprites/prop-person.webp';

  function pump() {
    while (root.isConnected && active < 4 && requested.length) {
      const task = requested.shift();
      const {key,level,x,y} = task;
      if (cache.has(key) || pending.has(key)) continue;
      pending.add(key);
      active++;
      const img = new Image();
      img.decoding = 'async';
      img.src = 'art/detail/'+(window.PKU_TILESET || 'tiles')+'/'+level+'/'+x+'_'+y+'.webp?v=bake1';
      img.decode().then(() => {
        retries.delete(key);
        cache.set(key,img);
        while (cache.size > cacheLimit) cache.delete(cache.keys().next().value);
        schedule();
      }).catch(() => {
        const delay = Math.min(30000, 2*(retries.get(key)?.delay || 300));
        retries.set(key,{delay,at:performance.now()+delay});
        schedule();
      }).finally(() => {
        pending.delete(key); active--;pump();
      });
    }
  }
  function tileLevel(zoom,ratio,w,h) {
    const density=zoom*ratio;
    let i=levels.findIndex(level=>level>=density*.77);
    if (i<0) i=levels.length-1;
    while (i>0) {
      const span=side*zoom/levels[i];
      if ((Math.ceil(w/span)+1)*(Math.ceil(h/span)+1)<=cacheLimit-4) break;
      i--;
    }
    return levels[i];
  }
  function paint() {
    frame=0;
    if (!camera) return;
    const {dx,dy,zoom,w,h} = camera;
    const ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(5000000/Math.max(w*h,1)));
    if (canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)) {
      canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
    }
    ctx.setTransform(1,0,0,1,0,0);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    const scale=zoom*ratio, tx=dx*ratio, ty=dy*ratio;
    ctx.imageSmoothingEnabled=zoom<8;
    if (preview.naturalWidth) {
      ctx.drawImage(preview,tx,ty,atlas.width*scale,atlas.height*scale);
      if(tx<canvas.width && ty<canvas.height && tx+atlas.width*scale>0 && ty+atlas.height*scale>0){
        onFirstPaint?.(true);onFirstPaint=null;
      }
    }
    const x0=Math.max(0,-dx/zoom), y0=Math.max(0,-dy/zoom);
    const x1=Math.min(atlas.width,(w-dx)/zoom), y1=Math.min(atlas.height,(h-dy)/zoom);
    const wanted=tileLevel(zoom,ratio,w,h), tasks=[];
    let nextRetry=Infinity;
    const prefetch = moving && performance.now()-lastMovingRequest>150;
    if (prefetch) lastMovingRequest=performance.now();
    // Parents cover newly exposed areas until their children have decoded.
    for (const level of levels) {
      if (level>wanted) break;
      const step=side/level;
      for (let y=Math.floor(y0/step); y<Math.ceil(y1/step); y++) {
        for (let x=Math.floor(x0/step); x<Math.ceil(x1/step); x++) {
          if (!available.get(level).has(128*y+x)) continue;
          const key=level+'/'+x+'/'+y;
          const tile=cache.get(key);
          if (tile) {
            cache.delete(key);cache.set(key,tile);
            const left=Math.round(tx+x*step*scale), top=Math.round(ty+y*step*scale);
            const right=Math.round(tx+(x+1)*step*scale), bottom=Math.round(ty+(y+1)*step*scale);
            // Each level includes alpha along the island's border.
            ctx.clearRect(left,top,right-left,bottom-top);
            ctx.drawImage(tile,left,top,right-left,bottom-top);
            onFirstPaint?.(true);onFirstPaint=null;
          } else if (level===wanted && (!moving || prefetch) && !pending.has(key)) {
            const retry=retries.get(key);
            if (retry && retry.at>performance.now()) {
              nextRetry=Math.min(nextRetry,retry.at);
              continue;
            }
            const dist=Math.hypot(((x+.5)*step-(x0+x1)/2)*zoom/w,((y+.5)*step-(y0+y1)/2)*zoom/h);
            tasks.push({key,level,x,y,priority:(level===wanted ? 0 : 1)+dist});
          }
        }
      }
    }
    retrySoonest(nextRetry);
    requested=tasks.sort((a,b)=>a.priority-b.priority);
    if (moving) requested=requested.slice(0,2);
    pump();
    if (person && figure.naturalWidth && zoom>=1.65) {
      const [px,py] = person, [l,t,sw,sh]=window.PKU_WALK.person;
      ctx.drawImage(figure,tx+(px+l/8)*scale,ty+(py+t/8)*scale,sw*scale/8,sh*scale/8);
      if (zoom>=5) {
        ctx.strokeStyle='#a34632';ctx.lineWidth=ratio;
        ctx.beginPath();ctx.ellipse(tx+px*scale,ty+py*scale,10*ratio,3*ratio,0,0,Math.PI*2);ctx.stroke();
      }
    }
  }
  return {
    draw(dx,dy,zoom,w,h) {
      if (camera && (dx!==camera.dx || dy!==camera.dy || zoom!==camera.zoom)) {
        moving=true;requested=[];clearTimeout(stableTimer);
        stableTimer=setTimeout(()=>{moving=false;schedule();},90);
      }
      camera={dx,dy,zoom,w,h};
      // map.js already batches camera updates to one per animation frame.
      if (frame) cancelAnimationFrame(frame);
      paint();
    },
    setPerson(x,y) {
      let distance=Infinity;
      for (const p of [...window.PKU_WALK.stand,...window.THU_PIXEL.walk]) {
        const d=(x-p[0])**2+(y-p[1])**2;
        if (d<distance) {distance=d;person=p;}
      }
      return person;
    },
    clearPerson() {person=null;}
  };
}
