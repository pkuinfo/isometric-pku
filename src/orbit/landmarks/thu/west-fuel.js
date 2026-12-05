import {box,cylinder} from '../lib/geometry.js';
import {deck} from '../lib/roof.js';

// 加油站 canopy 80 m north-east of 西校门 (OSM way/1058893171, amenity=fuel + building=roof): the
// voxel model is a 12 m tan slab on legs (CNBH 2020 height estimate), which the street view read as
// a parking shelter floating beside the gate. Rebuilt as the usual forecourt canopy: a flat white
// deck ≈ 5.5 m clear with a 1.0 m fascia carrying one red band, round steel columns on two rows,
// two pump islands with four dispensers, and a dark apron. Seen from above the deck is light grey
// metal sheeting (painted ≈ #979994 so the scene light lifts it to ≈ #b9bab5 in sun, like the
// aerials) with standing seams, drain stains and grime, under a darker edge fascia. Clearance, fascia and island layout
// are standard values for Beijing stations (estimates ±15 %); the exact brand is not shown.
const WHITE=0xdedddb,FASCIA=0xa8aaa6,EDGE=0x8d8f8c,BAND=0xc8242a,STEEL=0x9a9c9e,ISLAND=0xb9b6ae,PUMP=0xdcdad4,APRON=0x6f6f6c;

export default {
  id:'thu-west-fuel',campus:'thu',replaces:['way/1058893171'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),parts=[];
    const W=anchor.size.x-2,D=anchor.size.z-2,H=5.5;
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    parts.push(box(W+2,.04,D+2,APRON,0,0,0));
    // Deck: soffit box, then the metal roof as a textured deck with a darker fascia band round it.
    parts.push(box(W,.4,D,WHITE,0,H,0));
    parts.push(box(W+.2,.9,D+.2,FASCIA,0,H+.4,0));
    parts.push(box(W+.3,.14,D+.3,EDGE,0,H+1.3,0));
    for(const [w,d,x,z] of [[W+.26,.3,0,-(D+.2)/2],[W+.26,.3,0,(D+.2)/2],[.3,D+.26,-(W+.2)/2,0],[.3,D+.26,(W+.2)/2,0]])parts.push(box(w,.3,d,BAND,x,H+.95,z));
    const roof=ctx.canvas(128,128,(c,w,h)=>{
      c.fillStyle='#979994';c.fillRect(0,0,w,h);
      let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      for(let i=0;i<900;i++){const v=Math.floor(120+r()*50);c.fillStyle=`rgba(${v},${v},${v-2},.12)`;c.fillRect(r()*w,r()*h,1+r()*3,1+r()*3);}
      for(let i=0;i<7;i++){c.fillStyle='rgba(40,40,38,.10)';c.beginPath();c.ellipse(r()*w,r()*h,6+r()*14,4+r()*9,r()*3,0,7);c.fill();}   // grime, drain stains
      c.fillStyle='rgba(255,255,255,.14)';for(let x=0;x<w;x+=8)c.fillRect(x,0,1,h);                 // standing seams every ~1 m
      c.fillStyle='rgba(0,0,0,.10)';for(let x=0;x<w;x+=8)c.fillRect(x+1,0,1,h);
    });
    roof.wrapS=roof.wrapT=T.RepeatWrapping;
    const top=deck([[-W/2,-D/2],[W/2,-D/2],[W/2,D/2],[-W/2,D/2]],H+1.44);
    {const uv=top.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*16/8,uv.getY(i)*16/8);}   // 8 m tile
    group.add(ctx.merge([top],ctx.material({map:roof,flat:true,snow:1,wet:.5,fill:.3})));
    const cols=Math.max(2,Math.round(W/8));
    for(const sz of [-1,1])for(let i=0;i<cols;i++){
      const x=-W/2+W*(i+.5)/cols;
      parts.push(cylinder(.3,.3,H,STEEL,x,0,sz*D*.3,detail?10:6));
    }
    // Pump islands between the column rows, dispensers on each.
    for(const sz of [-1,1]){
      parts.push(box(W*.7,.18,1.4,ISLAND,0,0,sz*D*.3));
      if(detail)for(let i=0;i<cols;i++){
        const x=-W*.35+W*.7*(i+.5)/cols;
        parts.push(box(1.0,1.9,.7,PUMP,x,.18,sz*D*.3));
        parts.push(box(1.0,.2,.72,BAND,x,2.08,sz*D*.3));
      }
    }
    group.add(ctx.merge(parts,ctx.material({snow:.8,flat:true,fill:.5})));
    return group;
  }
};
