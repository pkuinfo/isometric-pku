// The terrain grid shared by the renderer and the node checks (tests/grounding.test.mjs).
// terrain-delta.dat: the terrain.dat grid (int16 cm) as 2-D differences (tools/detail/first_frame.py).
export function terrainGrid(info,deltas){
  const h=new Int16Array(deltas);
  if(h.length!==info.cols*info.rows)throw Error('Terrain dimensions');
  for(let i=1;i<info.cols;i++)h[i]+=h[i-1];
  for(let j=1,k=info.cols;j<info.rows;j++)for(let i=0;i<info.cols;i++,k++)h[k]+=h[k-info.cols]+(i?h[k-1]-h[k-info.cols-1]:0);
  const [west,north]=info.bounds,step=info.step;
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  function height(x,z){
    const u=clamp((x-west)/step,0,info.cols-1.00001),v=clamp((z-north)/step,0,info.rows-1.00001);
    const i=Math.floor(u),j=Math.floor(v),p=j*info.cols+i,a=u-i,b=v-j;
    // Match the diagonal in the rendered grid exactly for roots and annotations.
    if(a+b<=1)return (h[p]+(h[p+1]-h[p])*a+(h[p+info.cols]-h[p])*b)/100;
    const k=p+info.cols+1;
    return (h[k]+(h[k-1]-h[k])*(1-a)+(h[k-info.cols]-h[k])*(1-b))/100;
  }
  return {h,height};
}
