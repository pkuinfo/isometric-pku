import * as T from 'three';

// With orthographic projection, a pan or zoom moves every depth by the same
// screen-space affine transform. A small overscan lets us reuse the actual
// rendered roofs, markings and shadows until the viewport reaches its edge.
export function gestureFrame(renderer) {
  const saved = new T.OrthographicCamera();
  const transform = new T.Matrix4(), savedVP = new T.Matrix4(), size = new T.Vector2();
  const uv = new T.Vector4();
  const frame = {texture:null, crop:uv, drawn:false};
  // One capture per (scale, samples) pair. Motion and settled frames keep separate
  // targets so dynamic resolution never reallocates renderbuffers mid-gesture.
  const targets = new Map();
  let target = null, key = '',
    valid = false;
  function crop(camera) {
    transform.copy(savedVP).multiply(camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    const e = transform.elements;
    uv.set(e[0], e[5], (1 + e[12] - e[0]) / 2, (1 + e[13] - e[5]) / 2);
  }
  return {
    invalidate() {
      valid = false;
    },
    release() {
      for (const t of targets.values()) t.dispose();
      targets.clear();
      target = null; key = '';
      frame.texture = null;
      valid = false;
    },
    // scale < 1 renders the capture below the drawing-buffer resolution (dynamic resolution);
    // the presenting quad upsamples it. samples is the MSAA count of the capture.
    capture(camera, draw, scale = 1, samples = 4) {
      camera.updateMatrixWorld();
      renderer.getDrawingBufferSize(size);
      if (scale < 1) size.set(Math.max(1, Math.round(size.x*scale)), Math.max(1, Math.round(size.y*scale)));
      samples = Math.min(samples, renderer.capabilities.maxSamples);
      const nextKey = scale + '/' + samples;
      if (nextKey !== key) {
        key = nextKey; valid = false;
        target = targets.get(key) || null;
      }
      frame.drawn = false;
      const margin = .87;
      // An integer gutter on each side keeps the capture pixel centres aligned
      // with the viewport at both DPR 1 and fractional display scales.
      const width = size.x + 2*Math.ceil(size.x*(1/margin-1)/2),
        height = size.y + 2*Math.ceil(size.y*(1/margin-1)/2);
      if (!target) {
        target = new T.WebGLRenderTarget(width, height, {
          minFilter: T.LinearFilter,
          magFilter: T.LinearFilter,
          generateMipmaps: false, samples,
        });
        targets.set(key, target);
        // Keep at most the settled and the motion capture alive.
        for (const [k, t] of targets) if (targets.size > 2 && t !== target) { t.dispose(); targets.delete(k); }
      } else if (target.width !== width || target.height !== height) {
        target.setSize(width, height);
        valid = false;
      }
      if (valid) crop(camera);
      if (
        !valid ||
        saved.quaternion.angleTo(camera.quaternion) > 1e-6 ||
        Math.abs(Math.log(uv.x/margin)) > .065 ||
        uv.z < 0 ||
        uv.w < 0 ||
        uv.x + uv.z > 1 ||
        uv.y + uv.w > 1
      ) {
        saved.copy(camera);
        saved.left*=width/size.x;saved.right*=width/size.x;
        saved.top*=height/size.y;saved.bottom*=height/size.y;
        saved.updateProjectionMatrix();
        saved.updateMatrixWorld();
        savedVP.multiplyMatrices(saved.projectionMatrix, saved.matrixWorldInverse);
        const previous = renderer.getRenderTarget();
        renderer.setRenderTarget(target);
        try {
          draw(saved);
        } finally {
          renderer.setRenderTarget(previous);
        }
        valid = true; frame.drawn = true;
        crop(camera);
      }
      frame.texture = target.texture;
      return frame;
    },
  };
}
