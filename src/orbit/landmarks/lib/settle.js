// Footings on slopes. A landmark stands at its anchor level (the replaced model's base, or the
// ground at its pin); where its plinth, steps or walls reach past the model's walls the ground may
// fall away below them, and they hung in the air (audit r96: 博雅塔's octagonal plinth 1.9 m over
// the knoll's flank, 主楼's wings, 新清华学堂, 照澜院). As on a real building on a slope, the
// footing continues down to the ground: every vertex at or below the anchor level (+ REACH) that
// is more than CLEAR over the ground under it is moved down onto it (SINK into it), so the
// lowest wall course stretches into a plinth and a forecourt follows the fall of the ground.
// Runs once per build in world space (createLandmarks build(); tools/checks/harness.mjs).
const REACH=.12,CLEAR=.1,SINK=.05;

// ground(x,z): the visible ground (terrain). base: the anchor level. Returns the vertices moved.
export function settle(object,ground,base){
  object.updateMatrixWorld(true);
  const users=new Map();
  object.traverse(o=>{if(o.isMesh && o.geometry?.attributes.position)users.set(o.geometry,(users.get(o.geometry)||0)+1);});
  let moved=0;
  object.traverse(o=>{
    if(!o.isMesh || o.isInstancedMesh || !o.geometry?.attributes.position)return;
    const e=o.matrixWorld.elements,P0=o.geometry.attributes.position;
    // Only meshes whose local y maps to world y (no tilt): then a world drop is a local y change.
    if(Math.abs(e[1])>1e-6 || Math.abs(e[9])>1e-6 || Math.abs(e[4])>1e-6 || Math.abs(e[6])>1e-6 || !(e[5]>0))return;
    let P=P0,changed=false;
    for(let i=0;i<P0.count;i++){
      const lx=P0.getX(i),ly=P0.getY(i),lz=P0.getZ(i);
      const y=e[1]*lx+e[5]*ly+e[9]*lz+e[13];
      if(y>base+REACH)continue;
      const x=e[0]*lx+e[4]*ly+e[8]*lz+e[12],z=e[2]*lx+e[6]*ly+e[10]*lz+e[14],t=ground(x,z);
      if(!(y-t>CLEAR))continue;
      if(!changed){
        // A geometry shared with other meshes gets its own copy before it is changed.
        if(users.get(o.geometry)>1){o.geometry=o.geometry.clone();users.set(o.geometry,1);}
        P=o.geometry.attributes.position;changed=true;
      }
      P.setY(i,ly+(t-SINK-y)/e[5]);moved++;
    }
    if(changed){P.needsUpdate=true;o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere();}
  });
  return moved;
}
