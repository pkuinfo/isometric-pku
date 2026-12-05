// Front doors for the search camera: data/facades.json (tools/detail/facades.py) places doors on
// the footprint edges that face a path, best first. The first door of each building becomes its
// front: {id: [x, z, azimuth]} (world metres; azimuth of the camera, 0 = south, 90 = east).
// OpenStreetMap has almost no entrance nodes on campus (12 on 燕园, none on the searched halls),
// so the path-facing door is the evidence. Run: bun tools/detail/fronts.mjs
import {readFileSync,writeFileSync} from 'node:fs';
const root=new URL('../../',import.meta.url);
const facades=JSON.parse(readFileSync(new URL('data/facades.json',root),'utf8'));
const AZIMUTH={0:90,1:-90,3:0,4:180};
const fronts={};
for(const campus of Object.values(facades))for(const [id,f] of Object.entries(campus)){
  const door=f.ent?.[0];
  if(door && door[2] in AZIMUTH)fronts[id]=[Math.round(door[0]*10)/10,Math.round(door[1]*10)/10,AZIMUTH[door[2]]];
}
writeFileSync(new URL('data/building-fronts.json',root),JSON.stringify(fronts)+'\n');
console.log(Object.keys(fronts).length,'fronts');
