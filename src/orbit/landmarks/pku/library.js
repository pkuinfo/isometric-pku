// 北京大学图书馆东楼 (1998, rebuilt 2020): the east façade facing the 东门 plaza. Partial rebuild — the
// voxel model (relation/3249649, all wings) stays; its plain hip roof and brown entrance canopy are cut
// out and replaced by: a Tang-style grey 庑殿 roof with deep eaves, a heavy ridge and two curled 鸱吻,
// the recessed attic loggia under it (white posts and 人字拱, the gold-on-dark "北京大学图书馆" plaque),
// and the dark segmental-arched canopy over the three entrance doors.
// Evidence: $S/refs/pku-lib/west_wing_front.jpg, plaque_eave.jpg (photos of the east wing front) and
// $S/research/pku-landmarks.md §5 / D. Roof footprint, eave (≈ 25 m) and ridge (≈ 31.5 m) heights,
// attic and canopy extents are measured from the voxel model itself; the 15-bay attic rhythm and the
// 3.0 m 鸱吻 are photo estimates.
import {atlas,plaque,barrelTiles,eaveTiles,GOLD} from '../lib/paint.js';
import {box,surface,loft,v3,part,pose} from '../lib/geometry.js';
import {dome} from '../lib/classical.js';
import {roof,chiwei} from '../lib/timber.js';

const CX=15.65,CZ=152.5;   // world centre of the roof's eave rectangle (x -4…35.3, z 120.3…184.7)

// One attic bay: white posts at both edges, a 人字拱 (inverted V) strut between, beam above, rail below.
function atticBay(c,w,h){
  c.fillStyle='#2e3134';c.fillRect(0,0,w,h);
  c.fillStyle='#3b3f43';c.fillRect(0,h*.30,w,h*.48);           // glazing behind the loggia
  c.fillStyle='rgba(150,170,180,.25)';c.fillRect(0,h*.30,w,h*.08);
  c.fillStyle='#ddd8cc';
  c.fillRect(0,0,w,h*.16);                                     // 额枋 beam
  c.fillStyle=GOLD;c.fillRect(0,h*.13,w,h*.025);
  c.fillStyle='#ddd8cc';
  c.fillRect(0,0,w*.07,h);c.fillRect(w*.93,0,w*.07,h);          // posts
  c.lineWidth=h*.05;c.strokeStyle='#ddd8cc';c.beginPath();
  c.moveTo(w*.18,h*.30);c.lineTo(w*.5,h*.17);c.lineTo(w*.82,h*.30);c.stroke();   // 人字拱
  c.fillRect(w*.47,h*.16,w*.06,h*.12);
  c.fillRect(0,h*.80,w,h*.05);c.fillRect(0,h*.93,w,h*.07);       // rail and floor slab
  for(let k=1;k<8;k++)c.fillRect(w*k/8-w*.006,h*.80,w*.012,h*.13);
}

export default {
  id:'pku-library',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    // Local frame: x along the east façade (world −z), +z = front (east), y up from the model base.
    group.position.set(CX,anchor.ground,CZ);
    group.rotation.y=Math.PI/2;

    const A=atlas(ctx,512);
    const uvBay=A.add('bay',200,160,atticBay);
    const uvPlaque=A.add('plaque',420,90,plaque('北京大学图书馆','"KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif','#202226',GOLD));
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles('#62655f','#3c3f3d'),eave=eaveTiles();
      for(let i=0;i<4;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,448);eave(c,128,64);c.restore();
    });
    const painted=[],plain=[];

    // Attic loggia (voxel attic: world x 3.5…30.1, z 128…177, y 20.6…25), enclosed slightly larger.
    const ax0=-24.7,ax1=24.7,az0=-12.35,az1=14.65,ay0=20.4,ay1=25.0,ah=ay1-ay0;
    plain.push(box(ax1-ax0-.3,ah,az1-az0-.3,'#55585a',0,ay0,(az0+az1)/2));
    const bays=15,bw=(ax1-ax0)/bays;
    for(let i=0;i<bays;i++){
      const x=ax0+(i+.5)*bw;
      painted.push(box(bw,ah,.12,'#ffffff',x,ay0,az1,0,uvBay));
      painted.push(box(bw,ah,.12,'#ffffff',-x,ay0,az0,Math.PI,uvBay));
    }
    const sideBays=Math.round((az1-az0)/bw),sw=(az1-az0)/sideBays;
    for(let i=0;i<sideBays;i++){
      const z=az0+(i+.5)*sw;
      painted.push(box(sw,ah,.12,'#ffffff',ax1,ay0,z,Math.PI/2,uvBay));
      painted.push(box(sw,ah,.12,'#ffffff',ax0,ay0,-z+(az0+az1),-Math.PI/2,uvBay));
    }
    painted.push(box(7.2,1.5,.16,'#ffffff',0,ay0+ah*.40,az1+.12,0,uvPlaque));

    // Tang-style 庑殿 roof: eave rectangle 64.4 × 39.3 m (as the voxel roof), 2.6 m eaves, ridge 42 m.
    const eaveY=24.9,ridgeY=31.4,over=2.6;
    const r=roof({width:64.4-2*over,depth:39.3-2*over,eaveY,ridgeY,overhang:over,style:'wudian',ridgeLength:42,
      detail,upturn:.45,flare:.35,tileUV:[.30,.36],rafterColor:'#cfc8b8'});
    plain.push(...r.trim);
    // Heavy Tang ridge with the two 鸱吻 curling inward.
    const rect=(w,h)=>[[-w/2,0],[w/2,0],[w/2,h],[-w/2,h]];
    plain.push(loft(rect(.75,1.05),[v3(-21.1,ridgeY-.35,0),v3(21.1,ridgeY-.35,0)],'#3d403f'));
    for(const sx of [-1,1])plain.push(chiwei(sx*21.15,ridgeY+.55,0,sx,3.0,'#3d403f',.6));

    // Entrance canopy (voxel: world x 38.6…42.8, z 138.3…166.7, y 5.2…7.6): dark segmental arch.
    const half=14.4,cz0=21.4,cz1=27.4,rise=2.4,base=5.6,R=(half*half+rise*rise)/(2*rise);
    const arc=x=>base+rise-R+Math.sqrt(R*R-x*x);
    const nu=detail>1?24:detail>0?14:8;
    plain.push(surface(nu,1,(u,v)=>{const x=(u*2-1)*half;return [x,arc(x)+.75,cz0+(cz1-cz0)*v];},'#3a3c3f'));
    plain.push(surface(nu,1,(u,v)=>{const x=(1-u*2)*half;return [x,arc(x)+.75*(1-v),cz1];},'#2f3134'));
    plain.push(surface(nu,1,(u,v)=>{const x=(1-u*2)*half;return [x,arc(x),cz0+(cz1-cz0)*v];},'#6b6158'));
    for(const sx of [-1,1])plain.push(box(.4,.75,cz1-cz0,'#2f3134',sx*half,arc(half),(cz0+cz1)/2));

    group.add(ctx.merge(r.tiles,ctx.material({map:tiles,roofTiles:1,snow:1,side:T.DoubleSide})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.3,glow:.6,flat:true})));
    // The west wing's skylight dome (阳光大厅): the voxel cap is a pale aqua egg (critique 9 #15);
    // this dark-glazed ribbed dome (Ø 16 m, 4.8 m high) covers it. Centre from the plan view
    // (−29.4, 164.3 world), base at the wing's 15.3 m roof (data/building-audit.csv 模型屋面中位高);
    // the glass tone is the aerials' blue-grey; rib count is an estimate.
    const dx=-29.4-CX,dz=164.3-CZ;
    const dp=dome({r:8.0,h:4.8,x:dx,y:15.1,z:dz,color:0x4a5c68,seg:detail>1?36:detail?24:12,rings:detail?8:4,ribs:detail>1?24:detail?16:0,ribColor:0xd3d7d6});
    plain.push(...dp,box(16.6,.4,16.6,'#7c7b77',dx,14.95,dz));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,side:T.DoubleSide})));
    return group;
  },
};
