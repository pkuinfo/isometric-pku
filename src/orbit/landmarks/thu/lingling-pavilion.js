import * as T from 'three';
import {box,cylinder,lathe,part,pose} from '../lib/geometry.js';
import {letters} from '../lib/campus.js';

// 零零阁 (1996, 00字班 alumni, 近春园 south-west hill; tsinghua.org.cn/info/1760/12846.htm and the
// photo on that page, $S/refs/thu-lingling/lingling_alumni.jpg): a two-storey Chinese-style
// viewing pavilion, octagonal below and round above, white walls and balustrades ("白玉做栏"),
// red timber frame, two tiers of dark grey eaves ("重檐") and a pointed 宝顶, on a granite
// platform of 160 m² with a stone railing and steps on four sides, the 零零阁 board by 金德年.
// The voxel was a bare white octagon. Footprint (10.5 m) from the OSM way; heights (11.4 m to
// the finial) and the tier radii are estimates from the photo (±10 %).
const WHITE=0xf1efe8,RED=0x9a2e24,DARK=0x3d4044,STONE=0xa9a59b;

export default {
  id:'thu-lingling-pavilion',campus:'thu',replaces:['way/1070554929'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),plain=[],seg=detail>1?24:detail?16:10;
    const oct=(r,h,color,y=0)=>{const c=cylinder(r,r,h,color,0,y,0,8);c.geometry.rotateY(Math.PI/8);return c;};
    // Platform, railing posts and steps.
    plain.push(oct(6.6,.5,STONE),oct(6.2,.05,0xb8b4aa,.5));
    if(detail>0){
      for(let k=0;k<32;k++){const a=k/32*Math.PI*2;plain.push(box(.14,.85,.14,WHITE,Math.cos(a)*6.1,.5,Math.sin(a)*6.1));}
      plain.push(cylinder(6.15,6.15,.08,WHITE,0,1.3,0,32));   // top rail as a thin ring
      for(const [x,z,ry] of [[6.9,0,0],[-6.9,0,0],[0,6.9,Math.PI/2],[0,-6.9,Math.PI/2]])for(let i=0;i<3;i++)plain.push(box(.4,.5-i*.16,1.8,STONE,x*(1+i*.06),0,z*(1+i*.06),ry));
    }
    // Ground storey: white octagon, red corner columns, red doors on four sides, red beam band.
    const y0=.55;
    plain.push(oct(4.1,3.4,WHITE,y0));
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8;plain.push(cylinder(.17,.17,3.6,RED,Math.cos(a)*4.25,y0,Math.sin(a)*4.25,detail?8:6));}
    for(const [x,z,ry] of [[4.15,0,0],[-4.15,0,0],[0,4.15,Math.PI/2],[0,-4.15,Math.PI/2]])plain.push(box(.1,2.3,1.5,0x6e1f18,x,y0,z,ry));
    plain.push(oct(4.3,.35,RED,y0+3.35));
    // Lower eave: a dark tile skirt from the wall out to the drip, white soffit, rafter band.
    plain.push(lathe([[4.0,y0+4.15],[5.9,y0+3.35],[5.9,y0+3.2],[4.0,y0+3.55]],DARK,0,0,0,seg));
    plain.push(lathe([[.6,0],[.8,.32],[0,.32]],DARK,0,y0+4.1,0,8));
    // Upper terrace balustrade (octagon, white) on the lower roof.
    const y1=y0+4.2;
    if(detail>0)for(let k=0;k<8;k++){
      const a=k/8*Math.PI*2+Math.PI/8,b=(k+1)/8*Math.PI*2+Math.PI/8,ax=Math.cos(a)*3.9,az=Math.sin(a)*3.9,bx=Math.cos(b)*3.9,bz=Math.sin(b)*3.9;
      plain.push(box(Math.hypot(bx-ax,bz-az),.08,.12,WHITE,(ax+bx)/2,y1+.85,(az+bz)/2,Math.atan2(-(bz-az),bx-ax)),box(.14,.9,.14,WHITE,ax,y1,az));
      for(let i=1;i<4;i++){const t=i/4;plain.push(box(.05,.7,.05,WHITE,ax+(bx-ax)*t,y1+.08,az+(bz-az)*t));}
    }else plain.push(oct(3.9,.9,WHITE,y1));
    // Upper storey: round white drum with red columns and a red window band; the name board.
    plain.push(cylinder(2.8,2.8,2.6,WHITE,0,y1,0,seg));
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2;plain.push(cylinder(.14,.14,2.8,RED,Math.cos(a)*2.95,y1,Math.sin(a)*2.95,detail?8:6));}
    plain.push(cylinder(2.95,2.95,.7,RED,0,y1+1.5,0,seg),cylinder(3.05,3.05,.3,RED,0,y1+2.6,0,seg));
    // Middle eave (circular), short upper drum, the pointed top roof and 宝顶.
    plain.push(lathe([[2.7,y1+3.5],[4.4,y1+2.75],[4.4,y1+2.62],[2.7,y1+2.95]],DARK,0,0,0,seg));
    plain.push(cylinder(2.3,2.3,1.3,WHITE,0,y1+3.4,0,seg));
    for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8;plain.push(box(.12,1.3,.12,RED,Math.cos(a)*2.35,y1+3.4,Math.sin(a)*2.35,a));}
    plain.push(lathe([[3.7,y1+4.5],[2.9,y1+5.3],[1.6,y1+6.2],[.5,y1+6.9],[0,y1+7.0]],DARK,0,0,0,seg));
    plain.push(lathe([[3.7,y1+4.5],[3.7,y1+4.38],[2.4,y1+4.7]],DARK,0,0,0,seg));
    plain.push(lathe([[.3,0],[.36,.12],[.2,.35],[.28,.6],[.22,.85],[0,1.1]],0x8a8c88,0,y1+6.95,0,detail?10:6));
    if(detail>0)for(let k=0;k<8;k++){const a=k/8*Math.PI*2+Math.PI/8;   // 垂脊 on the top roof
      const rib=new T.BoxGeometry(2.9,.12,.14);rib.rotateZ(.66);rib.translate(1.95,y1+5.45,0);rib.rotateY(-a);plain.push(part(rib,0x2f3236));}
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true,fill:.6})));
    // Name board under the middle eave, facing the pond (+z, north: the photo is from the path below).
    const board=ctx.canvas(192,64,(c,w,h)=>{c.fillStyle='#17140f';c.fillRect(0,0,w,h);c.strokeStyle='#c9a24a';c.lineWidth=3;c.strokeRect(3,3,w-6,h-6);
      c.fillStyle='#d4b25a';c.font='bold 40px "KaiTi","STKaiti","AR PL UKai CN","Noto Serif CJK SC",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('零零阁',w/2,h/2+2);});
    const bg=new T.PlaneGeometry(1.6,.55);bg.translate(0,0,0);
    const uv=bg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
    g.add(ctx.merge([part(bg,0xffffff,pose(0,y1+2.3,-3.12,Math.PI))],ctx.material({map:board,snow:0,fill:.8})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
