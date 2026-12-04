// 邱德拔体育馆 (2007, 2008 Olympic table-tennis venue). Partial rebuild: the voxel walls, glazed north
// front and steps stay; the roof (a crumpled blob in the overview LOD) is cut out and replaced by a
// silver-grey standing-seam metal hip roof with deep, upturned eaves over a dark finned soffit, and
// the central glazed spherical dome in its raised ring.
// Published (zjw.beijing.gov.cn, via data/building-audit.csv): main hall 72 m E–W × 93.6 m N–S, eave
// 21.9 m, central spherical shell span 24 m, rise 7 m; highest point 31.9 m (voxel model).
// Photos $S/refs/pku-sports/qdb_*.jpg, pku-daily/qdb/qdb1.jpg: roof colour ≈ #8F959B–#B7BCC0, eave
// edge thick and dark with fins underneath, corners flicked up, dome ring off-centre to the south.
// Dome centre and roof extents are measured from the voxel model; the eave overhang (3 m) and the
// roof rise to the ridge are photo estimates.
import {box,cylinder,sphere,lathe,part,pose} from '../lib/geometry.js';
import {roof} from '../lib/timber.js';
import {tiles,curtain} from '../lib/facade.js';

const CX=432.7,CZ=520.5;          // roof rectangle centre (world), x 395–470.5, z 471.5–569.5
const DOME={x:432,z:520};          // voxel dome centre
const RAFTER='#123456';            // sentinel colour: rafters are filtered out (a metal roof has none)

export default {
  id:'pku-qiudeba',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=Math.PI/2;   // local x = world −z
    const metal=ctx.canvas(64,256,(c,w,h)=>{
      // All four rows are panel rows: roof() repeats the 4-row strip down a long slope, so a dark
      // eave row would reappear as stripes; the dark eave edge is the fascia instead.
      for(let r=0;r<4;r++){
        const g=c.createLinearGradient(0,0,w,0);
        g.addColorStop(0,'#a9aeb2');g.addColorStop(.45,'#bfc4c8');g.addColorStop(.9,'#b3b8bc');g.addColorStop(.93,'#e2e5e7');g.addColorStop(1,'#8e9398');
        c.fillStyle=g;c.fillRect(0,r*64,w,64);
      }
    });
    const over=3,eaveY=21.9,W=98-2*over,D=75.5-2*over;
    const r=roof({width:W,depth:D,eaveY,ridgeY:27.6,overhang:over,style:'wudian',ridgeLength:34,detail:Math.min(detail,1),
      upturn:1.1,flare:.8,tileUV:[1.4,2.2],ridgeColor:'#9aa0a5',rafterColor:RAFTER});
    const plain=r.trim.filter(p=>p.color!==RAFTER);
    // Dark finned soffit under the overhang and a fascia band.
    const sw=W+2*over,sd=D+2*over;
    plain.push(box(sw,.25,over+.4,'#3c4045',0,eaveY-.45,sd/2-over/2+.2),box(sw,.25,over+.4,'#3c4045',0,eaveY-.45,-sd/2+over/2-.2));
    plain.push(box(over+.4,.25,sd,'#3c4045',sw/2-over/2+.2,eaveY-.45,0),box(over+.4,.25,sd,'#3c4045',-sw/2+over/2-.2,eaveY-.45,0));
    if(detail>0){
      // Fins every 2 m along the two long sides and the north front.
      for(let x=-sw/2+1;x<sw/2;x+=2)for(const s of [-1,1])plain.push(box(.18,1.0,over,'#2e3236',x,eaveY-1.2,s*(sd/2-over/2)));
      for(let z=-sd/2+1;z<sd/2;z+=2)plain.push(box(over,1.0,.18,'#2e3236',sw/2-over/2,eaveY-1.2,z));
    }
    // Raised dome ring and the glazed spherical shell (span 24 m, rise 7 m → top 31.9 m).
    const dx=-(DOME.z-CZ),dz=DOME.x-CX,seg=detail>1?40:detail?28:16;   // world → local (rotation π/2)
    plain.push(cylinder(15.5,14.5,1.2,'#c3c7ca',dx,25.2,dz,seg));
    plain.push(cylinder(13.8,14.8,1.6,'#a3a8ac',dx,26.4,dz,seg));
    const R=(12*12+7*7)/(2*7),rings=detail>1?8:5,prof=[];
    for(let i=0;i<=rings;i++){const a=Math.asin(12/R)*(1-i/rings);prof.push([R*Math.sin(a),R*Math.cos(a)-(R-7)]);}
    const glass=lathe(prof,'#56707e',dx,24.9,dz,seg);
    plain.push(glass);
    if(detail>0)for(let k=0;k<12;k++){   // steel ribs over the glass
      const a=k/12*Math.PI*2,pts=prof.map(([rr,y])=>new T.Vector3(dx+Math.cos(a)*(rr+.05),24.9+y+.05,dz+Math.sin(a)*(rr+.05)));
      plain.push(part(new T.TubeGeometry(new T.CatmullRomCurve3(pts),rings*2,.12,3,false),'#d7dadc'));
    }
    // Blue-green glass curtain across the north front (the voxel front is a punched grey wall):
    // world z ≈ 471.4, x 409–457, between the stone end bays, under the gold sign band.
    const glassMap=ctx.canvas(128,128,curtain({frame:'#3b4a52',tint:'#3f6274',cols:2,rows:3,alpha:.6}));
    const front=CZ-471.2;
    const curtainWall=tiles([front,24],[front,-24],6.2,13.2,12,4,[0,0,1,1]);
    group.add(ctx.merge([curtainWall],ctx.material({map:glassMap,snow:0,glow:.6,flat:true})));
    group.add(ctx.merge(r.tiles,ctx.material({map:metal,snow:1,wet:.6,side:T.DoubleSide})));
    group.add(ctx.merge(plain,ctx.material({snow:.6,flat:true,side:T.DoubleSide})));
    return group;
  },
};
