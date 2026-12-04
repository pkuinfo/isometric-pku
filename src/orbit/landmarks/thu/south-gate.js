import {box,part,pose} from '../lib/geometry.js';

// 清华南门 (south gate on 成府路 side of 学堂路). From refs/thu-gym-gate/south_gate.jpg (Baidu, reference
// only; research notes [B]): a flat-slab concrete portal — two rectangular piers (#8D8479,
// ≈ 1.2 × 1.2 m) and a long thin canopy slab (pale grey #B5B3AE) over the carriageway and both footways,
// the school name 清華大學 in red on a white board, read top to bottom, on the east pier; a
// second pier pair stands at the kerbs; barrier arms and a guard
// booth. Spans (7.8 m road, 16 m slab) and heights (pier 5.6 m) are estimates; the gate is aligned with 学堂路 (north–south).
export default {
  id:'thu-south-gate',campus:'thu',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx,g=new T.Group(),plain=[];
    plain.push(box(16.4,.6,4.6,0xb5b3ae,0,5.6,0),box(16.8,.15,4.8,0xc9c7c2,0,6.2,0));
    for(const x of [-3.9,3.9,-7.6,7.6])plain.push(box(1.2,5.6,1.2,0x8d8479,x,0,0));
    if(detail>0){
      
      for(const s of [-1,1])plain.push(box(3.2,.1,.1,0xd23a2a,s*1.8,1.0,s*1.5),box(.3,1.1,.3,0x555555,s*3.3,0,s*1.5));
      for(const s of [-1,1])plain.push(box(2.6,2.4,.08,0x2c2f30,s*5.75,0,-.4));   // folded iron gate leaves
    }
    g.add(ctx.merge(plain,ctx.material({snow:.9,flat:true})));
    if(detail>0){
      const name=ctx.canvas(64,256,(c,w,h)=>{c.fillStyle='#f1eee6';c.fillRect(0,0,w,h);c.fillStyle='#c8261e';c.font='bold 52px "Noto Serif CJK SC","AR PL UKai CN",serif';c.textAlign='center';c.textBaseline='middle';[...'清華大學'].forEach((ch,i)=>c.fillText(ch,w/2,h*(i+.5)/4));});
      const p=new T.PlaneGeometry(1.0,4.0);const uv=p.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));
      p.translate(3.9,2.2,.61);
      g.add(ctx.merge([{geometry:p}],ctx.material({map:name,snow:0})));
    }
    g.position.set(anchor.center.x,ctx.ground(anchor.center.x,anchor.center.z),anchor.center.z);
    g.rotation.y=-2.5*Math.PI/180;   // the service road through the gate runs north–south (OSM way/42364942)
    return g;
  }
};
