// Terrain offset of a catalog model (shared by orbit.js and tests/grounding.test.mjs).
// layer: {info:{offsets}, height(x,z)}. The offsets come from tools/detail/model_ground.py, which
// sets each model's base on the lowest ground along its walls (Tsinghua; PKU where its pad hung).
export function modelOffset(m,layer){
  let offset=layer.info.offsets[m.id]??layer.height(m.origin[0],m.origin[2]);
  // Small props (steles, carved stones, a lintel: < 30 m² and < 8 m tall) anchored by an upstream
  // pad that the 4 m terrain does not reproduce hung in the air: no point of their base touched
  // the ground (audit r96: 断桥残雪 lintel 0.9 m, the 燕宫太液 and 挹翠 stones 1 m up). Rest
  // them on the highest ground under their box.
  const [x0,y0,z0,x1,y1,z1]=m.bounds;
  if((x1-x0)*(z1-z0)<30 && y1-y0<8){
    const ground=[0,.5,1].flatMap(u=>[0,.5,1].map(v=>layer.height(x0+(x1-x0)*u,z0+(z1-z0)*v)));
    const lift=y0+offset-Math.max(...ground);
    if(lift>.15)offset-=lift;
  }
  return offset;
}
