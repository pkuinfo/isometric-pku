// Progress (ms) of a short dither fade at frame time `now` (a rAF timestamp).
// Frame time since the last step, at most 50 ms per frame: a frame delayed by a long task (a
// landmark build on settling) still changes the dither by one step, not by a third of the fade at
// once. Never negative: a fade started after this frame's timestamp wrapped the Uint8 mask (255 →
// a value near 0), one frame of the other look.
// But never slower than `duration` per FADE_WALL_MS of wall time since the fade's first step: on a
// slow or loaded device (frames of 200 ms–1 s while the map loads) the 50 ms clamp alone stretched
// a 260 ms fade to 6 frames, i.e. seconds of stippled ghost (O9). So a fade ends within ~1 s of
// wall time (plus one frame) however slow the frames are, and in its nominal time when they are not.
// job: {elapsed, last, first}, reset by setting last = undefined.
export const FADE_WALL_MS=1000;
export function fadeClock(job,now,duration){
  if(job.last===undefined){job.first=now;job.last=now;job.elapsed=0;return 0;}
  job.elapsed=(job.elapsed||0)+Math.min(50,Math.max(0,now-job.last));job.last=now;
  return Math.max(job.elapsed,Math.max(0,now-job.first)*duration/Math.max(FADE_WALL_MS,duration));
}
