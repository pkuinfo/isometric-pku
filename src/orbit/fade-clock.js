// Progress (ms) of a short dither fade at frame time `now` (a rAF timestamp).
// Frame time since the last step, at most 50 ms per frame: a frame delayed by a long task (a
// landmark build on settling) still changes the dither by one step, not by a third of the fade at
// once. Never negative: a fade started after this frame's timestamp wrapped the Uint8 mask (255 →
// a value near 0), one frame of the other look.
// But never slower than `duration` per FADE_WALL_MS of wall time since the fade's first step: on a
// slow or loaded device (frames of 200 ms–1 s while the map loads) the 50 ms clamp alone stretched
// a 260 ms fade to 6 frames, i.e. seconds of stippled ghost (O9). So a fade ends within ~1 s of
// wall time (plus one frame) however slow the frames are, and in its nominal time when they are not.
// And none at all while frames are slow (framePace below): a frame that takes seconds to draw
// stays on screen for seconds, so each in-between step of a fade showed as a dotted ghost for that
// long (O9: 5-10 s dissolves at 5× CPU throttle, every frame waiting on a software GPU). There the
// fade ends at its first step (the old look until the new one is drawn, in one swap), and a fade
// that meets a frame gap longer than SLOW_MS mid-way ends at that step.
// job: {elapsed, last, first}, reset by setting last = undefined.
// snapFades: before a long synchronous task (a loading build) the running fades end at their next
// step, so the frame left on screen during the task is a finished look, not a half dissolve.
export const FADE_WALL_MS=1000,SLOW_MS=250;
let slow=0,slowUntil=0,gpuUntil=0,snapAt=-Infinity;
const open=new Set();
export function snapFades(){snapAt=performance.now();}
// A fade stepped within the last 2 s and not yet done (one cut short elsewhere drops out then).
export function fadesRunning(){
  const now=performance.now();
  for(const job of open)if(now-job.seen>2000)open.delete(job);
  return open.size>0;
}
// The map's render loop reports how late each requested frame started (ms from requestAnimation-
// Frame to its callback): a backed-up GPU or a long task delays it. Slow from one late frame,
// fast again after three prompt ones, or without frames for three times the late one's delay (at
// least 2 s: frames seconds apart keep it slow from one to the next).
export function framePace(late){
  if(late>SLOW_MS){slow=3;slowUntil=performance.now()+Math.min(30000,Math.max(2000,3*late));}else slow=Math.max(0,slow-1);
}
// The GPU itself is slow (orbit.js: a frame's fence took longer than SLOW_MS): slow for `ms`,
// whatever the frame pacing says (a busy GPU does not always delay the next frame's callback).
export function gpuSlow(ms){gpuUntil=Math.max(gpuUntil,performance.now()+ms);}
// Long tasks (the loading builds, a shader link on first draw: seconds each on a slow CPU) hold
// whatever frame is on screen; while they keep coming, a fade could stop at any step, so fades
// end at their first step for four times the last one's length (500 ms or longer counts).
let longUntil=0;
try{
  new PerformanceObserver(list=>{
    for(const e of list.getEntries())if(e.duration>=2*SLOW_MS)longUntil=Math.max(longUntil,e.startTime+e.duration+Math.min(20000,4*e.duration));
  }).observe({type:'longtask'});
}catch{}
export function framesSlow(){const now=performance.now();return slow>0 && now<slowUntil || now<gpuUntil || now<longUntil;}
export function fadeClock(job,now,duration){
  const done=step(job,now,duration)>=duration;
  if(done){open.delete(job);return duration;}
  job.seen=performance.now();open.add(job);
  return job.progress;
}
function step(job,now,duration){
  if(job.last===undefined){job.first=now;job.last=now;job.elapsed=0;return job.progress=framesSlow()?duration:0;}
  const gap=now-job.last;
  if(gap>SLOW_MS || job.first<=snapAt)return duration;
  job.elapsed=(job.elapsed||0)+Math.min(50,Math.max(0,gap));job.last=now;
  return job.progress=Math.max(job.elapsed,Math.max(0,now-job.first)*duration/Math.max(FADE_WALL_MS,duration));
}
