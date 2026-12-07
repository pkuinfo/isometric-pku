import * as T from 'three';

// The scene is drawn into an overscanned capture and presented through a crop. With orthographic
// projection a pan moves every depth by the same screen offset, so a pan reuses the capture
// shifted by a whole number of capture pixels (an exact copy of the pixels, never resampled) until
// the viewport reaches the edge of the overscan. Any zoom or turn draws a fresh frame: the former
// reuse also stretched the capture by up to ±6.7 % and shifted it by sub-pixel amounts, and that
// bilinear resampling read as blur and shimmer while zooming.
export function gestureFrame(renderer) {
  const saved = new T.OrthographicCamera();
  const transform = new T.Matrix4(), savedVP = new T.Matrix4(), size = new T.Vector2();
  const uv = new T.Vector4();
  const frame = {texture:null, crop:uv, drawn:false};
  // One capture per (scale, samples) pair (scale is 1 everywhere now). The overscan gutter stays:
  // the water pass samples the frame a little beyond the viewport (ripples, shore mirror).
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
      if (valid) {
        // Snap the pan offset to whole capture pixels: the copy is then pixel-exact.
        uv.z = Math.round(uv.z*width)/width; uv.w = Math.round(uv.w*height)/height;
      }
      if (
        !valid ||
        saved.quaternion.angleTo(camera.quaternion) > 1e-6 ||
        Math.abs(uv.x*width/size.x - 1) > 1e-5 || Math.abs(uv.y*height/size.y - 1) > 1e-5 ||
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
