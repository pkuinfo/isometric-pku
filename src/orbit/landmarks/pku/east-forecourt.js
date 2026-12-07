// 东门 inner forecourt. Behind the gate the map showed a blank grey lot with bikes on a cream
// rectangle (the OSM bicycle_parking area way/1100981096 drawn as a pale surface). What is there
// (photos $S/refs/pku-daily/dongmen/04–07, the 2019 plaza renovation; OSM edges in
// art/3d/surfaces.json campusStreets): the gate road runs straight west (asphalt, z ≈ 132–138)
// between 生命科学学院大楼 (north, east face x ≈ 421) and 理科三号楼 (south, x ≈ 425); a 4 m
// service road hugs the fence on the inside (x ≈ 436–440, running north–south); between that
// road and the fence is a granite pavement where the bikes stand nose to the fence; west of it,
// in front of the two buildings, are lawn beds with granite kerbs and clipped hedges, the
// southern one given over to bike parking (OSM), and two round planters flank the road just
// inside the gate. Paving slab size, hedge heights and bike counts are photo estimates (±20 %).
import {box,cylinder,sphere} from '../lib/geometry.js';
import {bikeRow} from '../lib/forecourt.js';

// LAWN matches the map's own lawns (rendered ≈ #70983f at noon; 0x97b956 read as lime, critique 9 #7).
const GRANITE=0xb0aca3,LOT=0x8f8d88,KERB=0xa6a29a,LAWN=0x60803a,HEDGE=0x4a7340,ASPHALT=0x5e5f5c;
const FENCE=449.6;                  // inner face of the gate fence (x)
const ROAD=[132.2,138.4];           // gate road (z)

export default {
  id:'pku-east-forecourt',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group(),parts=[];
    const lift=.17;                 // over the map's road/surface strips (≤ .158)
    const slab=(x0,z0,x1,z1,color,h=.02)=>{
      const cx=(x0+x1)/2,cz=(z0+z1)/2,y=ctx.ground(cx,cz)+lift;
      parts.push(box(x1-x0,h,z1-z0,color,cx,y,cz));
    };
    // Granite pavement between the service road and the fence, north and south of the gate road.
    slab(440.5,60,FENCE,ROAD[0]-.3,GRANITE);
    slab(440.5,ROAD[1]+.3,FENCE,205,GRANITE);
    // Asphalt of the gate road and the service road (the map's own strips sit below the slabs).
    slab(426,ROAD[0],453,ROAD[1],ASPHALT,.015);
    slab(436.2,60,440.5,205,ASPHALT,.015);
    // Lawn beds in front of the two buildings with granite kerbs and a hedge along the road side.
    for(const [z0,z1,bikes] of [[98,ROAD[0]-2.2,false],[ROAD[1]+2.2,172,true]]){
      const x0=426.5,x1=435.6;
      if(bikes){
        slab(x0,z0,x1,z1,GRANITE);              // OSM bike parking (replaces the cream mat)
      }else{
        slab(x0,z0,x1,z1,LAWN,.03);
        for(const [a,b,c,d] of [[x0-.3,z0-.3,x1+.3,z0],[x0-.3,z1,x1+.3,z1+.3],[x0-.3,z0,x0,z1],[x1,z0,x1+.3,z1]])slab(a,b,c,d,KERB,.12);
        parts.push(box(.7,.7,z1-z0-1,HEDGE,x1-.35,ctx.ground(x1,(z0+z1)/2)+lift+.12,(z0+z1)/2));
      }
    }
    // Round granite planters with clipped shrubs flanking the road inside the gate.
    for(const z of [ROAD[0]-2.4,ROAD[1]+2.4]){
      const x=446.5,y=ctx.ground(x,z)+lift;
      parts.push(cylinder(1.1,1.0,.55,KERB,x,y,z,detail?12:8));
      parts.push(sphere(.9,HEDGE,x,y+1.0,z,detail?10:7,6,1,.7,1));
    }
    // The two OSM bike lots west of the beds (way/1100981096, x 409.5–432.6 × z 141.3–166.0, and
    // way/1100981097, x 409.6–431.0 × z 119.8–125.9) were drawn as pale cream mats, so their mapped
    // rows (street-life.json) read as hundreds of dark specks on a bright plaza (critique 30): pave
    // them in the darker worn concrete of a campus bike lot instead (tone estimated).
    slab(409.5,141.3,426.4,166.0,LOT);
    slab(409.6,119.8,426.3,125.9,LOT);
    // Bikes nose to the fence at 0.62 m pitch (the OSM rows). The southern bed's own row is dropped:
    // the mapped rows of the lot already stand there (x ≈ 430–432), so it double-parked.
    bikeRow(parts,ctx,[FENCE-1.4,90],[FENCE-1.4,126],[1,0],detail,1);
    bikeRow(parts,ctx,[FENCE-1.4,146],[FENCE-1.4,186],[1,0],detail,2);
    group.add(ctx.merge(parts,ctx.material({snow:.9,flat:true,fill:.4})));
    return group;
  },
};
