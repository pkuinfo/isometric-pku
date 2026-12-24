import divider from '../../data/avenue-divider.json';

// 中关村北大街's measured divider (written by tools/tsinghua/avenue_junctions.py) between two
// stations, as [x, z] points: centre railings stand on the same line the road surface draws.
export function dividerLine(from,to){
  const at=z=>{
    const i=Math.max(1,divider.findIndex(p=>p[0]>=z)),[z0,x0]=divider[i-1],[z1,x1]=divider[i];
    return [x0+(x1-x0)*(z-z0)/(z1-z0),z];
  };
  return [at(from),...divider.filter(([z])=>z>from+2 && z<to-2).map(([z,x])=>[x,z]),at(to)];
}
