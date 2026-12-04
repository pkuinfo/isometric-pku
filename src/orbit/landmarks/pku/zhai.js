// 德才均备斋 (德斋, 才斋, 均斋, 备斋; 燕京大学 men's dormitories of 1929, "红一楼–红四楼"), four long halls on
// the north shore of 未名湖. Photos ($S/refs/yenching/zhai, Baidu 德才均备斋 set; the Commons/Baike text:
// "燕京大学1929年建于未名湖北岸的四座传统建筑群"): two storeys of white plaster between red columns on
// a granite basement, the 彩画 band and a long grey 筒瓦 歇山 roof whose red gables face the lake and the
// north; at the lake (south) end the roof runs on over a two-storey open loggia — four red columns,
// a red-railed balcony over a painted beam, the end wall with a door and windows behind; the main door
// is mid-way along a long side under a white canopy, up steps with a carved 御路 slab. Footprints from
// OSM. The doors face the courtyard of each pair (德/才, 均/备 are mirror pairs in plan), the bay
// count along the long sides and storey heights are estimates.
import {atlas,lattice} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {hall} from '../lib/yenching.js';
import {tiles} from '../lib/facade.js';

// [centre x, centre z, length (N-S), width, door side (+1 east / -1 west), skew of the long axis]
const HALLS=[[-261.05,-232.6,53.4,18.3,1,.0094],[-203.9,-233.7,53.6,17.3,-1,.0244],
  [-151.9,-237.9,51.0,20.4,1,.0158],[-94.05,-238.75,51.9,19.4,-1,.0058]];
const LOG=3.2,PL=1.3,H=7.6,FL=3.8;

// One landmark per hall (own LOD and triangle budget); index.js picks ZHAI[i].
export const ZHAI=HALLS.map(([cx,cz,len,D,door,skew],k)=>({
  id:'pku-zhai-'+k,campus:'pku',replaces:[['way/240832219','way/240832220','way/240832222','way/240832223'][k]],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const A=atlas(ctx,1024),uvRail=A.add('rail',96,32,lattice(6,2,'#a2291f'));
    // Local frame: +z = door side, +x toward the lake (south) — the loggia end.
    const L=len-LOG,b=(L-4.6)/8;
    const front=[[b,'w2'],[b,'w2'],[b,'w2'],[b,'w2'],[4.6,'door'],[b,'w2'],[b,'w2'],[b,'w2'],[b,'w2']];
    const end3=t=>[[D/3,'w1'],[D/3,t],[D/3,'w1']];
    const lake=door>0?-1:1;   // with the door east the local frame is turned so +x points north
    const h=hall(ctx,{atlas:A,L,D,plinth:PL,H,floor:FL,beam:1.3,bracket:.6,ridgeY:anchor.size.y-.4,style:'xieshan',columns:'all',
      front,endsRight:lake>0?end3('door'):end3('w1'),endsLeft:lake<0?end3('door'):end3('w1'),
      roofL:len,roofDX:lake*LOG/2,roof:{gableHalf:len/2-2.4},
      entrances:[{side:1,x:0,w:3.4,canopy:true,yulu:true}]});
    const parts=h.plain,ex=lake*(L/2+LOG);   // outer line of the loggia
    // Loggia: basement, four red columns, balcony slab with a painted face and red lattice railing.
    parts.push({...box(LOG+.3,PL,D+.5,'#ffffff',lake*(L/2+LOG/2),0,0),uv:h.uvStone});
    if(detail>0)for(let i=0;i<4;i++)parts.push(cylinder(.32,.3,H+.6,'#a2291f',ex-lake*.35,PL,-D/2+.4+i*(D-.8)/3,detail>1?10:6));
    parts.push(box(LOG,.35,D,'#e9e5da',lake*(L/2+LOG/2),PL+FL-.1,0));
    const [a,b2]=lake>0?[[ex,D/2],[ex,-D/2]]:[[ex,-D/2],[ex,D/2]];   // outward face toward the lake
    h.walls.push(tiles(a,b2,PL+FL-.95,.85,3,1,h.uvBeam));
    h.walls.push(tiles(a,b2,PL+FL+.25,1.0,5,1,uvRail));
    h.walls.push(tiles(a,b2,PL+H,1.3,3,1,h.uvBeam));
    const group=h.finish();
    // Walls + loggia span −L/2 … L/2+LOG on the lake side: shift back so the whole footprint is centred.
    const inner=new T.Group();inner.add(...group.children);inner.position.x=-lake*LOG/2;group.add(inner);
    group.position.set(cx,anchor.ground,cz);group.rotation.y=door>0?Math.PI/2+skew:-Math.PI/2+skew;
    return group;
  },
}));
export default ZHAI[0];
