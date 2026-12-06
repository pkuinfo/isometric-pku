// 海淀路 in front of 南门: the street every photo of the south gate is taken from (the map ground
// outside the campus is blank). Centre line = OSM way/177353873 (tertiary, two-way), passing
// ≈ 12 m south of the gate. Cross-section (photo estimate, refs/pku-dorm/south_gate*.jpg and
// common Beijing practice): 4 m paved sidewalks, granite kerbs, an 18 m carriageway with a painted
// bike lane on each side (solid white), one dashed lane line per direction and a double yellow
// centre line.
// Round 7 (critique 7 #2): the street scene across the road, from OSM (Overpass, 2026-12) —
// the row of two-storey shops directly opposite the gate (way 344715114, 61 × 11 m), 中成大厦
// (way 978626940) west of it, the 海淀区体育运动与卫生健康促进中心 (way 978626939) at the 娘娘庙街
// corner, flats and shop rows east along the road, and a second row of flats behind — plus the
// pavement furniture every photo from the gate shows: a bus shelter on the south pavement, the
// white centre railing of 海淀路, cantilever signals at the 五四路 junction, street lamps and
// bikes parked at the shopfronts. The shopfronts face north onto 海淀路 (towards the gate). Footprints are OSM; storey counts (OSM has none here) are
// estimates from street views (shops 2, 中成大厦 11, the sports centre 4, flats 6); shop signs
// carry no readable names (not surveyed). Street trees come from data/photo-trees.json.
import {floor} from '../lib/facade.js';
import {atlas} from '../lib/paint.js';
import * as T from 'three';
import {box,pose} from '../lib/geometry.js';
import {walls} from '../lib/massing.js';
import {bikeRow,car,person} from '../lib/forecourt.js';
import {trafficLight,railing,busShelter,streetLamp,pavement,blockTexture,shopfrontTexture,cityBlock,awning,roofBoard,SHOP_NAMES} from '../lib/street.js';

const LINE=[[-133.4,769.1],[-120.6,768.6],[16.7,763.6],[125.2,759.6],[145.9,758.9],[198.1,757.0],[207.3,756.7],[221.4,756.0],[281.1,754.1]];
const WIDTH=26,PX=24.6;   // metres across, pixels per metre in the cell
// Blocks across the road (OSM footprints, world metres) with their type and estimated storeys.
const BLOCKS=[
  {pts:[[94.7,780.1],[155.7,778.4],[155.7,789.3],[95.0,790.3]],style:'shops',levels:2,name:'shop row opposite the gate'},
  {pts:[[25.9,829.7],[24.4,781.5],[93.8,779.6],[94.4,802.9],[66.3,803.1],[67.1,828.8]],style:'office',levels:11,name:'中成大厦'},
  {pts:[[-60.1,801.0],[-60.6,784.7],[-17.0,783.0],[-16.9,787.0],[16.8,785.9],[17.3,802.2],[-15.8,802.9],[-16.0,799.6]],style:'office',levels:4,name:'体育运动与卫生健康促进中心'},
  {pts:[[159.0,780.5],[219.0,778.6],[219.5,803.5],[159.5,804.0]],style:'office',levels:5,name:'way/344715060'},
  {pts:[[227.9,778.1],[266.5,777.6],[266.8,788.8],[228.2,789.1]],style:'flats',levels:6,name:'way/1433682844'},
  {pts:[[278.5,775.5],[337.3,773.8],[337.6,784.2],[278.8,786.0]],style:'shops',levels:2,name:'way/344715117'},
  {pts:[[26.2,831.5],[84.0,831.1],[84.8,845.1],[26.5,847.0]],style:'flats',levels:6,name:'way/344715064'},
  {pts:[[158.4,827.9],[219.9,825.5],[220.4,839.5],[159.0,841.9]],style:'flats',levels:6,name:'way/344715065'},
  {pts:[[234.1,825.0],[294.5,823.3],[295.1,835.6],[234.7,837.9]],style:'flats',levels:6,name:'way/344715083'},
  {pts:[[101.8,835.2],[149.5,833.8],[149.9,845.8],[102.2,847.2]],style:'flats',levels:6,name:'way/344715133'},
];
// Road centre z at x along LINE (for the railing and signals).
function centreZ(x){
  for(let i=0;i<LINE.length-1;i++){const [ax,az]=LINE[i],[bx,bz]=LINE[i+1];if(x>=ax && x<=bx)return az+(bz-az)*(x-ax)/(bx-ax);}
  return LINE[LINE.length-1][1];
}

function section(c,w,h){
  const m=v=>v*PX;
  const walk=(y0,y1)=>{c.fillStyle='#b4b1a9';c.fillRect(0,m(y0),w,m(y1-y0));c.fillStyle='rgba(0,0,0,.10)';
    for(let x=0;x<w;x+=m(.5))c.fillRect(x,m(y0),1,m(y1-y0));for(let y=y0;y<y1;y+=.5)c.fillRect(0,m(y),w,1);};
  walk(0,4);walk(22,26);
  c.fillStyle='#d6d3cc';c.fillRect(0,m(4),w,m(.3));c.fillRect(0,m(21.7),w,m(.3));
  c.fillStyle='#505256';c.fillRect(0,m(4.3),w,m(17.4));
  let s=5;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<w*h/40;i++){const v=60+rnd()*50;c.fillStyle=`rgba(${v},${v},${v+3},.35)`;c.fillRect(rnd()*w,m(4.3)+rnd()*m(17.4),1.5,1.5);}
  c.fillStyle='#e8e6df';
  for(const y of [6.8,19.2])c.fillRect(0,m(y)-2,w,4);                       // bike lane edges
  for(const y of [10.1,15.9])c.fillRect(0,m(y)-2,m(6),4);                    // dashed lane lines (6 m on, 4 m off)
  c.fillStyle='#d9b23a';c.fillRect(0,m(12.85)-2,w,4);c.fillRect(0,m(13.15)-2,w,4);   // double yellow
}

export default {
  id:'pku-haidian-road',campus:'pku',replaces:[],
  build(ctx){
    const {THREE:T,detail}=ctx;
    const group=new T.Group();
    const A=atlas(ctx,1024);
    const uvRoad=A.add('road',256,Math.round(WIDTH*PX),section);
    const parts=[],plain=[];
    for(let i=0;i<LINE.length-1;i++){
      const [ax,az]=LINE[i],[bx,bz]=LINE[i+1],len=Math.hypot(bx-ax,bz-az),ry=-Math.atan2(bz-az,bx-ax);
      const pieces=Math.max(1,Math.round(len/20));
      for(let k=0;k<pieces;k++){
        const t0=k/pieces,t1=(k+1)/pieces,l=len/pieces;
        const mx=ax+(bx-ax)*(t0+t1)/2,mz=az+(bz-az)*(t0+t1)/2,y=ctx.ground(mx,mz)+.08;
        const f=floor(-l/2-.05,-WIDTH/2,l/2+.05,WIDTH/2,0,Math.max(1,Math.round(l/10)),1,uvRoad);
        f.matrix=new T.Matrix4().makeRotationY(ry).setPosition(mx,y,mz);
        parts.push(f);
        if(detail>0)for(const side of [-1,1]){   // kerb stones
          const kb=box(l+.1,.15,.3,'#cfccc4',0,0,side*(WIDTH/2-4.15));
          kb.matrix=new T.Matrix4().makeRotationY(ry).setPosition(mx,y,mz).multiply(kb.matrix);plain.push(kb);
        }
      }
    }
    group.add(ctx.merge(parts,ctx.material({map:A.texture(),snow:.9,wet:.8})));
    // ---- Across the road: coarse blocks (one draw per facade style) and pavement furniture.
    const byStyle={shops:[],office:[],flats:[]},front=[],boards=[];
    for(const b of BLOCKS){
      const shop=b.style==='shops';
      const {wall,plain:pp}=cityBlock(ctx,b.pts,{levels:b.levels,storey:b.style==='office'?3.6:shop?3.3:3.0,base:shop?4.2:0,style:b.style});
      byStyle[b.style].push(...wall);plain.push(...pp);
      if(shop){
        // Shopfronts only on the face towards 海淀路 (outward normal pointing north, towards the
        // gate, as on the street); the other ground-floor faces are plain backs with windows.
        const pts=b.pts,y0=Math.min(...pts.map(([x,z])=>ctx.ground(x,z)));
        const sgn=Math.sign(pts.reduce((a,[x,z],i)=>{const [x2,z2]=pts[(i+1)%pts.length];return a+x*z2-x2*z;},0))||1;
        const north=(i,a,bb)=>-(bb[0]-a[0])*sgn/Math.hypot(bb[0]-a[0],bb[1]-a[1])<-.7;   // outward nz < −0.7
        const f=walls(pts,0,4.2,{bay:4*SHOP_NAMES.length,storey:4.2,skip:(i,a,bb)=>!north(i,a,bb)});f.matrix=pose(0,y0,0);front.push(f);
        // Awnings over every other shop bay and a rooftop signboard along the north parapet
        // (critique 9 #6: the row read as a blank office from the gate side).
        for(let i=0;i<pts.length;i++){
          const a=pts[i],bb=pts[(i+1)%pts.length];if(!north(i,a,bb))continue;
          const len=Math.hypot(bb[0]-a[0],bb[1]-a[1]),ux=(bb[0]-a[0])/len,uz=(bb[1]-a[1])/len,nx=-uz*sgn,nz=ux*sgn;
          if(detail>0)for(let t=2;t<len-2;t+=8){const x=a[0]+ux*t,z=a[1]+uz*t;awning(plain,x,z,-nx,-nz,y0+2.8,3.4,1.3,Math.round(t/8)%2?0xc8392e:0x2f6f4a);}
          roofBoard(boards,[a[0]-nx*.3,a[1]-nz*.3],[bb[0]-nx*.3,bb[1]-nz*.3],y0+4.2+b.levels*3.3+.6);
        }
        const back=walls(pts,0,4.2,{bay:4.0,storey:3.3,v0:.9,skip:north});back.matrix=pose(0,y0,0);byStyle.shops.push(back);
      }
    }
    for(const style of Object.keys(byStyle))if(byStyle[style].length)group.add(ctx.merge(byStyle[style],ctx.material({map:blockTexture(ctx,style,detail),flat:true,snow:.4,glow:.7,fill:.5})));
    if(front.length)group.add(ctx.merge(front,ctx.material({map:shopfrontTexture(ctx,detail),flat:true,snow:.2,glow:1,fill:.5})));
    if(boards.length){
      // Rooftop board: generic red/white adverts on both faces (uv 0-1 along; box faces share it).
      const bm=ctx.canvas(512,64,(c,w,h)=>{c.fillStyle='#d7332a';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.fillRect(w*.34,0,w*.3,h);c.fillStyle='#2d5aa8';c.fillRect(w*.64,0,w*.36,h);
        c.fillStyle='#ffffff';c.font='bold 36px "Noto Sans CJK SC",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('超市  餐饮  书店',w*.17,h/2);c.fillText('便利 · 打印 · 奶茶',w*.82,h/2);c.fillStyle='#d7332a';c.fillText('海淀路',w*.49,h/2);});
      group.add(ctx.merge(boards,ctx.material({map:bm,flat:true,snow:.1,fill:.6})));
    }
    // Pavement in front of the shops (south kerb at z ≈ 772.6 opposite the gate), railing on the
    // double yellow line broken at the gate crossing, signals at the 五四路 junction, lamps.
    pavement(plain,ctx,88,772.8,160,779.8);
    railing(plain,ctx,[40,centreZ(40)],[100,centreZ(100)],detail);
    railing(plain,ctx,[150,centreZ(150)],[215,centreZ(215)],detail);
    trafficLight(plain,ctx,152,751.2,-Math.PI/2,detail);
    trafficLight(plain,ctx,98,769.0,Math.PI/2,detail);
    for(const x of [60,120,180])streetLamp(plain,ctx,x,747.4,-Math.PI/2,detail);
    for(const x of [90,150,210])streetLamp(plain,ctx,x,772.4,Math.PI/2,detail);
    busShelter(plain,ctx,140,770.4,Math.PI,detail);
    if(detail>0){
      bikeRow(plain,ctx,[92,778.6],[118,778.4],[0,-1],detail,4);
      bikeRow(plain,ctx,[150,778.4],[174,778.1],[0,-1],detail,5);
      // The road band (critique 9 #6): cars at the south kerb and in the lanes, a bus at the
      // shelter, people on the gate crossing and the pavements. Positions are a snapshot, not a survey.
      [[70,770.2,0,0],[104,770.0,0,1],[176,768.8,0,2],[214,768.0,0,3],[48,763.8,0,4],[160,764.6,0,5],[190,752.6,Math.PI,6],[80,752.9,Math.PI,2]].forEach(([x,z,ry,k])=>car(plain,ctx,x,z,ry,k));
      plain.push(box(11,2.6,2.5,0x3f7a5a,138,ctx.ground(138,768.6)+.4,768.6),box(10.4,1.1,2.3,0x2a3238,138,ctx.ground(138,768.6)+1.6,768.6));   // bus
      [[122,748.5,0],[126.5,752,3.1],[119,756,.4],[131,760,2.8],[112,773.5,1.6],[150,773.8,-1.2],[98,774,.8],[136,747.8,2.2]].forEach(([x,z,ry],i)=>person(plain,ctx,x,z,ry,i));
    }
    if(plain.length)group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
