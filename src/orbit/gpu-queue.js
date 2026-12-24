// Frame pacing. A zoom draws a fresh map frame per rAF, and on an integrated GPU each takes 35–50 ms
// (Intel UHD 630, spans of 300–1500 m; timer queries). Nothing stopped the page from queueing three
// or four of them within 40 ms; the browser then had to wait for the whole queue, so the view
// jumped through a burst of steps and stood still for 120–170 ms. So a frame starts only while at
// most `limit` earlier ones are still on the GPU. One keeps the GPU busy without a break (the same
// frame rate), the frames come out evenly, and each shows the camera as it is now. A GPU that
// finishes a frame within a rAF interval never waits.
const LOST_MS = 5000;   // a fence that never signals (driver trouble) must not stop the map
export function gpuQueue(gl, limit = 1) {
  const fences = [];
  return {
    // Marks the end of a drawn frame.
    push() {
      if (typeof gl.fenceSync !== 'function' || gl.isContextLost()) return;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (sync) { fences.push({sync, at: performance.now()}); gl.flush(); }
    },
    full() {
      if (gl.isContextLost()) fences.length = 0;   // its fences died with the context
      while (fences.length) {
        const {sync, at} = fences[0];
        if (gl.getSyncParameter(sync, gl.SYNC_STATUS) !== gl.SIGNALED && performance.now() - at < LOST_MS) break;
        gl.deleteSync(sync); fences.shift();
      }
      return fences.length > limit;
    },
  };
}
