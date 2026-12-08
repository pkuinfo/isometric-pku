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
    valid = false, streak = false;
  // Capture pixels drawn for the current capture: the whole overscan, or (scissored) the viewport
  // and, while the water pass mirrors, everything above it. [x0, y0, x1, y1], y up.
  const drawnRect = [0, 0, 0, 0];
  // World boxes whose pixels changed while the capture stays valid (a building fading between its
  // detailed and overview meshes): redrawn alone, scissored to their rectangle (see capture()).
  const damaged = [], corner = new T.Vector3();
  function damageRect(width, height) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const b of damaged) for (let k = 0; k < 8; k++) {
      corner.set(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(savedVP);
      const x = (corner.x + 1)/2*width, y = (corner.y + 1)/2*height;
      x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y);
    }
    // A few pixels of margin (rasterisation rounds outward), clipped to what was drawn.
    x0 = Math.max(drawnRect[0], Math.floor(x0) - 2); y0 = Math.max(drawnRect[1], Math.floor(y0) - 2);
    x1 = Math.min(drawnRect[2], Math.ceil(x1) + 2); y1 = Math.min(drawnRect[3], Math.ceil(y1) + 2);
    return x1 > x0 && y1 > y0 ? [x0, y0, x1 - x0, y1 - y0] : null;
  }
  function crop(camera) {
    transform.copy(savedVP).multiply(camera.matrixWorld).multiply(camera.projectionMatrixInverse);
    const e = transform.elements;
    uv.set(e[0], e[5], (1 + e[12] - e[0]) / 2, (1 + e[13] - e[5]) / 2);
  }
  return {
    invalidate() {
      valid = false; damaged.length = 0;
    },
    // Only what lies inside these world boxes changed (boxes: Box3 list, world space).
    damage(boxes) {
      if (!valid) return;
      for (const b of boxes) damaged.push(b.clone());
    },
    // Diagnostics: whether the last fresh draw covered only the viewport (see capture()).
    get scissored() { return drawnRect[2] - drawnRect[0] < (target?.width || 0) || drawnRect[3] - drawnRect[1] < (target?.height || 0); },
    release() {
      for (const t of targets.values()) t.dispose();
      targets.clear();
      target = null; key = '';
      frame.texture = null;
      valid = false;
    },
    // scale < 1 renders the capture below the drawing-buffer resolution (dynamic resolution);
    // the presenting quad upsamples it. samples is the MSAA count of the capture.
    // above: the presenter samples the capture above the viewport too (the water mirror marches
    // screen-up), so a viewport-only draw must also cover the rows above it.
    capture(camera, draw, scale = 1, samples = 4, above = false) {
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
      // The viewport (and, for the mirror, the rows above it) must lie inside what was drawn.
      const x0 = uv.z*width, y0 = uv.w*height, x1 = x0 + uv.x*width, y1 = above ? height : y0 + uv.y*height;
      const pad = 16;   // ripple shear of the mirrored image (orbit-water.js), in capture pixels; at
      // the capture's own edges the old clamping applies, as for any reused frame
      // changed: the content or the projection differs (not only the pan offset).
      const changed = !valid ||
        saved.quaternion.angleTo(camera.quaternion) > 1e-6 ||
        Math.abs(uv.x*width/size.x - 1) > 1e-5 || Math.abs(uv.y*height/size.y - 1) > 1e-5;
      if (
        changed ||
        x0 < drawnRect[0] + (above && drawnRect[0] > 0 ? pad : 0) - 1e-3 ||
        y0 < drawnRect[1] - 1e-3 ||
        x1 > drawnRect[2] - (above && drawnRect[2] < width ? pad : 0) + 1e-3 ||
        y1 > drawnRect[3] + 1e-3
      ) {
        saved.copy(camera);
        saved.left*=width/size.x;saved.right*=width/size.x;
        saved.top*=height/size.y;saved.bottom*=height/size.y;
        saved.updateProjectionMatrix();
        saved.updateMatrixWorld();
        savedVP.multiplyMatrices(saved.projectionMatrix, saved.matrixWorldInverse);
        // A fresh draw right after another one (zoom, turn, fades: the camera or the scene keeps
        // changing) shades only the viewport, not the overscan gutter around it (~25 % of the
        // pixels): the next frame redraws anyway. The pixels inside are the same either way (same
        // projection, the scissor only skips fragments). A first draw after reused frames (a pan
        // reaching the gutter, a single change at rest) fills the whole overscan for later reuse,
        // and so does a pan leaving a viewport-only draw with nothing else changed: drawing the
        // viewport again would leave the next pan frame outside it too (a fresh draw every frame
        // of the drag).
        const gx = (width - size.x)/2, gy = (height - size.y)/2;
        const partial = streak && changed;
        if (partial) drawnRect.splice(0, 4, Math.max(0, gx - (above ? pad : 0)), gy, Math.min(width, gx + size.x + (above ? pad : 0)), above ? height : gy + size.y);
        else drawnRect.splice(0, 4, 0, 0, width, height);
        const previous = renderer.getRenderTarget();
        target.scissor.set(drawnRect[0], drawnRect[1], drawnRect[2] - drawnRect[0], drawnRect[3] - drawnRect[1]);
        target.scissorTest = partial;
        renderer.setRenderTarget(target);
        try {
          draw(saved);
        } finally {
          target.scissorTest = false; target.scissor.set(0, 0, width, height);
          renderer.setRenderTarget(previous);
        }
        valid = true; frame.drawn = true; damaged.length = 0;
        crop(camera);
        streak = true;
      } else if (damaged.length) {
        // Same camera as the capture (a pan reuses it shifted): redraw only the damaged rectangle
        // with the capture's own projection. The scissor limits the clear, the draw and the MSAA
        // resolve, so the pixels inside come out as a full redraw would make them and the rest
        // stays; the capture keeps its whole drawn area for later pan reuse.
        const rect = damageRect(width, height);
        damaged.length = 0;
        if (rect) {
          const previous = renderer.getRenderTarget();
          target.scissor.set(...rect);
          target.scissorTest = true;
          renderer.setRenderTarget(target);
          try {
            draw(saved);
          } finally {
            target.scissorTest = false; target.scissor.set(0, 0, width, height);
            renderer.setRenderTarget(previous);
          }
          frame.drawn = true;
        }
        streak = false;
      } else streak = false;
      frame.texture = target.texture;
      return frame;
    },
  };
}
