// Screen offset projected onto the horizontal plane through the orbit target.
function groundOffset(x, y, camera, width, height) {
  const yaw = camera.heading * Math.PI / 180;
  const scale = camera.span / height;
  const right = (x - width / 2) * scale;
  const down = (y - height / 2) * scale / Math.sin(camera.pitch * Math.PI / 180);
  return [right * Math.cos(yaw) + down * Math.sin(yaw), down * Math.cos(yaw) - right * Math.sin(yaw)];
}

function pair([a,b]) {
  const dx=b.x-a.x, dy=b.y-a.y;
  return {x:(a.x+b.x)/2, y:(a.y+b.y)/2, distance:Math.max(1,Math.hypot(dx,dy)), angle:Math.atan2(dy,dx)};
}

// Parallel travel orbits the target. Changing the finger separation or the
// angle between the fingers scales and twists the map about their midpoint.
export function pairIntent(start, points, fixed) {
  if (fixed) return 'transform';
  const [a,b]=points.map((p,i)=>({x:p.x-start[i].x,y:p.y-start[i].y}));
  const parallel=Math.hypot(a.x+b.x,a.y+b.y)/2;
  const difference=Math.hypot(a.x-b.x,a.y-b.y)/2;
  if (parallel>=5 && parallel>difference*1.4 && a.x*b.x+a.y*b.y>0) return 'orbit';
  if (difference>=5) return 'transform';
  return null;
}

export function touchStep(camera, previous, points, mode, fixed, width, height, limits) {
  const next={...camera};
  let before=previous[0], after=points[0];
  if (points.length===2) {
    before=pair(previous);after=pair(points);
    if (mode==='orbit') {
      next.heading-=(after.x-before.x)*.3;
      next.pitch=Math.max(20, Math.min(65, camera.pitch-(after.y-before.y)*.22));
      return next;
    }
    next.span=Math.min(limits.max,Math.max(limits.min,camera.span*before.distance/after.distance));
    const twist=after.angle-before.angle;
    if (!fixed) next.heading+=Math.atan2(Math.sin(twist),Math.cos(twist))*180/Math.PI;
  }
  const a=groundOffset(before.x,before.y,camera,width,height);
  const b=groundOffset(after.x,after.y,next,width,height);
  next.x+=a[0]-b[0];next.z+=a[1]-b[1];
  return next;
}

export function bindTouchCamera(canvas, {read, apply, limits, fixed, start, end, pick}) {
  const contacts=new Map();
  let previous=[], probe=[], intent=null, tap=null, frame=0;
  const points=()=>Array.from(contacts.values());
  function flush() {
    cancelAnimationFrame(frame);frame=0;
    if (!contacts.size || contacts.size>2) return;
    const now=points();
    if (now.every((p,i)=>p.x===previous[i].x && p.y===previous[i].y)) return;
    if (now.length===2) {
      const direction=pairIntent(probe,now,fixed());
      if(direction){intent=direction;probe=now;}
      if (!intent) return;
    }
    if(now.length===1 && tap)return;
    apply(touchStep(read(),previous,now,intent,fixed(),canvas.clientWidth,canvas.clientHeight,limits()));
    previous=now;
  }
  function reset() {previous=points();probe=previous;intent=null;}
  function locationOf(e) {
    const rect=canvas.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  }
  function down(e) {
    if(e.pointerType!=='touch')return;
    e.stopImmediatePropagation();
    flush();
    const pos=locationOf(e);
    tap=contacts.size===0?pos:null;
    if(!contacts.size)start();
    contacts.set(e.pointerId,pos);
    canvas.setPointerCapture(e.pointerId);
    reset();
  }
  function move(e) {
    if(!contacts.has(e.pointerId))return;
    e.stopImmediatePropagation();
    const pos=locationOf(e);
    if(tap && Math.hypot(tap.x-pos.x,tap.y-pos.y)>4)tap=null;
    contacts.set(e.pointerId,pos);
    if(!frame)frame=requestAnimationFrame(flush);
  }
  function up(e) {
    if(!contacts.has(e.pointerId))return;
    e.stopImmediatePropagation();
    if(e.type==='pointerup')move(e);
    else tap=null;
    flush();contacts.delete(e.pointerId);reset();
    if(!contacts.size) {
      end();
      if(tap)pick(e.clientX,e.clientY);
    }
    tap=null;
  }
  function cancel() {
    cancelAnimationFrame(frame);frame=0;tap=null;
    const ids=[...contacts.keys()];
    contacts.clear();reset();
    for(const id of ids)if(canvas.hasPointerCapture(id))canvas.releasePointerCapture(id);
    if(ids.length)end();
  }
  // Own touch pointers before OrbitControls receives them. Mouse, pen and wheel
  // continue through its native handlers on the same canvas.
  for(const [event,handler] of Object.entries({pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up}))
    canvas.addEventListener(event,handler,true);
  window.addEventListener('blur',cancel);
  return {cancel};
}
