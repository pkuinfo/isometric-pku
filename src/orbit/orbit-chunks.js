import * as T from 'three';

// Ground pieces built in tiles (paving, regional streets) share one buffer set per group: each
// tile is a draw range of it, so close views cull per tile while wide views draw the whole set
// in a single call (setWide) instead of one call per tile. pieces: [{name: array}], layout:
// {name: itemSize}; every piece holds the same attributes and a `position`.
export function tiledMesh(group,material,pieces,layout){
  const vertices=pieces.reduce((n,piece)=>n+piece.position.length/3,0);
  const arrays=Object.fromEntries(Object.entries(layout).map(([name,size])=>[name,new Float32Array(vertices*size)]));
  const attributes=Object.fromEntries(Object.entries(arrays).map(([name,array])=>[name,new T.BufferAttribute(array,layout[name])]));
  const geometry=()=>{const g=new T.BufferGeometry();for(const [name,a] of Object.entries(attributes))g.setAttribute(name,a);return g;};
  const tiles=[],position=arrays.position,v=new T.Vector3();
  let start=0;
  for(const piece of pieces){
    const count=piece.position.length/3;
    for(const [name,array] of Object.entries(arrays))array.set(piece[name],start*layout[name]);
    const g=geometry();g.setDrawRange(start,count);
    const box=g.boundingBox=new T.Box3();
    for(let i=start;i<start+count;i++)box.expandByPoint(v.fromArray(position,i*3));
    g.boundingSphere=box.getBoundingSphere(new T.Sphere());
    const mesh=new T.Mesh(g,material);group.add(mesh);tiles.push(mesh);
    start+=count;
  }
  const all=geometry();
  all.boundingBox=tiles.reduce((box,m)=>box.union(m.geometry.boundingBox),new T.Box3());
  all.boundingSphere=all.boundingBox.getBoundingSphere(new T.Sphere());
  const whole=new T.Mesh(all,material);whole.visible=false;group.add(whole);
  return {setWide(on){
    if(whole.visible===on)return;
    whole.visible=on;for(const m of tiles)m.visible=!on;
  }};
}
