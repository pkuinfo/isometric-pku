import extent from '../../art/environment/city-extent.json' with {type:'json'};

// Intersect the orthographic screen with the ground, including the displacement
// of that intersection when orbiting a roof above ground level.
export function constrainView(camera, controls, campus) {
  const [west,north,east,south]=extent.bounds;
  const margin=360;
  const bearing=controls.getAzimuthalAngle(),polar=controls.getPolarAngle();
  const sin=Math.sin(bearing),cos=Math.cos(bearing);
  const elevation=Math.max(.1,Math.cos(polar));
  const slope=Math.sin(polar)/elevation;
  const aspect=(camera.right-camera.left)/(camera.top-camera.bottom);
  const xWidth=aspect*Math.abs(cos)+Math.abs(sin)/elevation;
  const zWidth=aspect*Math.abs(sin)+Math.abs(cos)/elevation;
  const maxSpan=Math.min((east-west-2*margin)/xWidth,(south-north-2*margin)/zWidth);
  const span=Math.min((camera.top-camera.bottom)/camera.zoom,maxSpan);
  const target=controls.target;
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  target.y=clamp(target.y,-10,100);
  const xPad=span*xWidth/2,zPad=span*zWidth/2;
  const xOffset=target.y*slope*sin,zOffset=target.y*slope*cos;
  target.x=clamp(target.x,Math.max(campus[0],west+margin+xPad+xOffset),Math.min(campus[2],east-margin-xPad+xOffset));
  target.z=clamp(target.z,Math.max(campus[1],north+margin+zPad+zOffset),Math.min(campus[3],south-margin-zPad+zOffset));
  // At a shallow pitch, the near ground can be kilometres closer than the
  // orbit target. Keep it in front of the near plane, including cached overscan.
  const depth=span*.65*slope+500;
  const distance=Math.max(3600,depth+250);
  camera.position.set(0,0,1).applyQuaternion(camera.quaternion).multiplyScalar(distance).add(target);
  const zoom=(camera.top-camera.bottom)/span,far=distance+depth+400;
  if(Math.abs(camera.zoom-zoom)>1e-10 || Math.abs(camera.far-far)>.001){
    camera.zoom=zoom;camera.far=far;camera.updateProjectionMatrix();
  }
  camera.updateMatrixWorld();
}
