// Keep the shell at its largest size. Moving between stops only translates its
// glass surface; the refractive edge map is not rebuilt on every drag frame.
const controllers=new WeakMap();
const portrait='(max-width:730px) and ((min-height:501px) or (orientation:portrait))';
export const persistentMapPanel=()=>matchMedia('(max-width: 1024px), (pointer: coarse)').matches;

export function compactSheet(panel) {
  return matchMedia(portrait).matches && controllers.get(panel);
}

export function mountCompactSheet(panel) {
  const grip=panel.querySelector('.sheet-grip');
  const button=panel.closest('.view-root').querySelector('[aria-controls="'+panel.id+'"]');
  const media=matchMedia(portrait);
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let stop='middle', pos=0, velocity=0, frame=0, drag, suppressClick=false;

  function y(which) {
    const h=panel.offsetHeight;
    if(which==='closed')return h+20;
    if(which==='full')return 0;
    // The half sheet shows the leading stack whole (sky card with its time slider, critique 14 #4),
    // up to 80 % of the map height; otherwise about half the map.
    const H=panel.parentElement.clientHeight,lead=panel.querySelector('.sky-stack')||panel.querySelector('.sky-card');
    let shown=Math.max(252,Math.round(H*.52));
    if(lead && lead.offsetHeight){
      const body=panel.querySelector('.sheet-body');
      // 34 px past the stack: the next group's top edge peeks above the sheet's foot, the cue that
      // the sheet scrolls on.
      const bottom=lead.getBoundingClientRect().bottom-panel.getBoundingClientRect().top+(body?.scrollTop||0)+34;
      shown=Math.max(shown,Math.min(Math.round(H*.8),Math.ceil(bottom)));
    }
    return Math.max(0,h-Math.min(h,shown));
  }
  function draw(){panel.style.transform='translate3d(0,'+pos+'px,0)';}
  function settle(which,instant=false) {
    stop=which;
    const target=y(which);
    const full=which==='full';
    grip.setAttribute('aria-expanded',String(full));
    grip.setAttribute('aria-label',full?'收至半屏':'展开面板');
    if(which!=='closed')panel.style.setProperty('--sheet-rest',target+'px');
    cancelAnimationFrame(frame);
    // A calm timed settle (no spring): ease-out over a duration that scales with distance,
    // 220–380 ms. The release velocity only picks the stop (end()); the settle never overshoots.
    const from=pos,dist=Math.abs(target-from);
    const duration=Math.min(380,Math.max(220,180+dist*.45));
    const start=performance.now();
    velocity=0;
    if(instant || motion.matches || dist<.5){
      pos=target;frame=0;draw();
      if(which==='closed'){panel.hidden=true;panel.style.removeProperty('transform');}
      return;
    }
    function tick(now){
      const t=Math.min(1,(now-start)/duration),e=1-Math.pow(1-t,3);
      pos=from+(target-from)*e;draw();
      if(t<1){frame=requestAnimationFrame(tick);return;}
      pos=target;frame=0;draw();
      if(which==='closed'){panel.hidden=true;panel.style.removeProperty('transform');}
    }
    frame=requestAnimationFrame(tick);
  }
  function show(open){
    drag=null;
    if(open && panel.hidden){
      panel.hidden=false;pos=y('closed');velocity=0;
      panel.querySelector('.sheet-body').scrollTop=0;
    }
    if(!open && panel.hidden)return;
    settle(open?'middle':'closed',!panel.isConnected);
    if(open && document.activeElement===button)grip.focus({preventScroll:true});
  }
  function down(e){
    if(!media.matches || !e.isPrimary || e.button!==0)return;
    cancelAnimationFrame(frame);velocity=0;suppressClick=false;
    drag={id:e.pointerId,start:e.clientY,pos,last:e.clientY,time:e.timeStamp};
    grip.setPointerCapture(e.pointerId);
  }
  function move(e){
    if(drag?.id!==e.pointerId)return;
    const delta=e.clientY-drag.start;
    if(Math.abs(delta)>4)suppressClick=true;
    const raw=drag.pos+delta;
    pos=raw<0?-.17*Math.min(75,-raw):Math.min(y('closed'),raw);
    const dt=e.timeStamp-drag.time;
    if(dt>0)velocity=.55*velocity+.45*(e.clientY-drag.last)*1000/dt;
    drag.last=e.clientY;drag.time=e.timeStamp;draw();
  }
  function end(e){
    if(drag?.id!==e.pointerId)return;
    const moved=suppressClick;
    if(e.timeStamp-drag.time>90)velocity=0;
    drag=null;
    if(e.type!=='pointerup'|| !moved){settle(stop);return;}
    const projected=pos+Math.max(-220,Math.min(220,velocity*.15));
    const next=['full','middle','closed'].reduce((a,b)=>Math.abs(projected-y(a))<Math.abs(projected-y(b))?a:b);
    if(next==='closed'){button.click();button.focus({preventScroll:true});}
    else settle(next);
  }
  function toggle(e){
    if(suppressClick && e.detail){suppressClick=false;return;}
    settle(stop==='full'?'middle':'full');
  }
  function adapt(){
    cancelAnimationFrame(frame);drag=null;velocity=0;
    const open=button.getAttribute('aria-expanded')==='true';
    panel.getAnimations().forEach(a=>a.finish());
    panel.hidden=!open;panel.inert=!open;
    if(media.matches && open)settle(stop==='full'?'full':'middle',true);
    else{panel.style.removeProperty('transform');panel.style.removeProperty('--sheet-rest');}
  }
  // The leading stack (sky card) changes height as its data arrives or the live rows come and go;
  // the half stop follows it. Only the lead is observed, never the panel, so a drag never feeds back.
  const lead=panel.querySelector('.sky-stack');
  const follow=lead && new ResizeObserver(()=>{if(media.matches && !panel.hidden && !drag && stop==='middle')settle('middle');});
  follow?.observe(lead);
  const events={pointerdown:down,pointermove:move,pointerup:end,pointercancel:end,lostpointercapture:end,click:toggle};
  for(const [type,fn] of Object.entries(events))grip.addEventListener(type,fn);
  // ResizeObserver isn't used here: hiding a panel or setting its stops would
  // feed back into the gesture. Viewport changes are enough to resolve detents.
  const resize=()=>{if(media.matches && !panel.hidden)adapt();};
  window.addEventListener('resize',resize);
  media.addEventListener('change',adapt);
  controllers.set(panel,{show});
  return ()=>{
    cancelAnimationFrame(frame);controllers.delete(panel);follow?.disconnect();
    window.removeEventListener('resize',resize);media.removeEventListener('change',adapt);
    for(const [type,fn] of Object.entries(events))grip.removeEventListener(type,fn);
  };
}
