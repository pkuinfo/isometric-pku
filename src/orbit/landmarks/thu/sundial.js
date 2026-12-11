import {box,cylinder,part,pose} from '../lib/geometry.js';
import {atlas} from '../lib/paint.js';

// 日晷 (gift of the class of 1920) at the north end of the 大草坪, 大礼堂 across the lawn to the south.
// From the photos (雨后的清华大礼堂和日晷.jpg, Sundial_at_THU.jpg, 2021年清華日晷雪景.jpg) it is a SQUARE
// stone post, not a turned one: a two-step moulded plinth on a square paved pad, a plain die, the
// carved body (C-scroll shoulders, acanthus/lotus relief and a round cartouche "行勝於言" read
// right→left), a thick square cap slab, and on top a thick round equatorial dial (hour ring with
// the twelve 地支) held by a scroll-and-lotus cradle, a steel gnomon through its centre parallel to
// the polar axis (40° N). Overall ≈ 2.4 m, widths and heights estimated from the photos (the dial
// ≈ 0.55 m across). Weathered grey-white marble.
const MARBLE='#d8d2c4',SHADE='#b9b2a3';

export default {
  id:'thu-sundial',campus:'thu',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const A=atlas(ctx,256);
    const plain=A.add('plain',32,32,(c,w,h)=>{c.fillStyle=MARBLE;c.fillRect(0,0,w,h);grain(c,w,h,.05);});
    const shade=A.add('shade',32,32,(c,w,h)=>{c.fillStyle=SHADE;c.fillRect(0,0,w,h);grain(c,w,h,.05);});
    // Carved body face: relief drawn as light/shadow strokes; canvas y down = up the stone (flipY off,
    // box uvs v=0 at the bottom → remapped so canvas row 0 is the top).
    const body=A.add('body',128,160,(c,w,h)=>{
      c.fillStyle=MARBLE;c.fillRect(0,0,w,h);grain(c,w,h,.06);
      const relief=(path,width)=>{c.lineCap='round';c.strokeStyle='rgba(60,52,40,.42)';c.lineWidth=width+1.5;path(1.2);c.stroke();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=width;path(0);c.stroke();};
      // Scroll shoulders curling outward at the top corners.
      for(const s of [-1,1]){
        relief(o=>{c.beginPath();const x=w/2+s*w*.36;c.arc(x+o,h*.16+o,w*.1,0,Math.PI*2);},3);
        relief(o=>{c.beginPath();const x=w/2+s*w*.36;c.arc(x+o,h*.16+o,w*.045,0,Math.PI*2);},2);
        relief(o=>{c.beginPath();c.moveTo(w/2+s*w*.36+o,h*.26+o);c.bezierCurveTo(w/2+s*w*.46,h*.5,w/2+s*w*.3,h*.72,w/2+s*w*.42+o,h*.9+o);},3);
      }
      // Lotus / acanthus at the foot.
      for(let i=-2;i<=2;i++)relief(o=>{c.beginPath();const x=w/2+i*w*.12;c.ellipse(x+o,h*.86+o,w*.05,h*.07,0,0,Math.PI*2);},2);
      // Round cartouche with the motto.
      c.fillStyle='rgba(0,0,0,.10)';c.beginPath();c.arc(w/2+1,h*.47+1,w*.27,0,Math.PI*2);c.fill();
      c.fillStyle='#ddd7ca';c.beginPath();c.arc(w/2,h*.47,w*.26,0,Math.PI*2);c.fill();
      c.strokeStyle='rgba(60,52,40,.5)';c.lineWidth=2;c.stroke();
      c.fillStyle='#4a443a';c.font='bold '+Math.round(w*.15)+'px "Noto Serif CJK SC","AR PL UKai CN",serif';
      c.textAlign='center';c.textBaseline='middle';
      // Two rows read right→left as on the stone: 行勝 over 於言.
      c.fillText('行',w/2+w*.08,h*.42);c.fillText('勝',w/2-w*.08,h*.42);
      c.fillText('於',w/2+w*.08,h*.53);c.fillText('言',w/2-w*.08,h*.53);
    });
    const dial=A.add('dial',96,96,(c,w,h)=>{
      c.fillStyle='#d3cdbf';c.fillRect(0,0,w,h);grain(c,w,h,.07);
      c.strokeStyle='rgba(70,62,50,.55)';c.lineWidth=1.2;
      for(const r of [.47,.40,.30]){c.beginPath();c.arc(w/2,h/2,w*r,0,Math.PI*2);c.stroke();}
      for(let i=0;i<24;i++){const a=i*Math.PI/12;c.beginPath();c.moveTo(w/2+Math.cos(a)*w*.3,h/2+Math.sin(a)*h*.3);c.lineTo(w/2+Math.cos(a)*w*.4,h/2+Math.sin(a)*h*.4);c.stroke();}
      c.fillStyle='rgba(60,52,40,.7)';c.font=Math.round(w*.07)+'px serif';c.textAlign='center';c.textBaseline='middle';
      [...'子丑寅卯辰巳午未申酉戌亥'].forEach((ch,i)=>{const a=-Math.PI/2+i*Math.PI/6;c.fillText(ch,w/2+Math.cos(a)*w*.435,h/2+Math.sin(a)*h*.435);});
    });
    const parts=[],seg=detail>1?28:detail?16:10;
    const P=(p,uv=plain)=>{p.uv=uv;p.color=0xffffff;parts.push(p);};
    // Paved pad, moulded two-step plinth, die, carved body, cap slab.
    P(box(2.6,.06,2.6,0x9d9a92,0,0,0),shade);
    P(box(1.16,.2,1.16,0,0,.06,0),shade);P(box(1.06,.08,1.06,0,0,.26,0));P(box(.98,.14,.98,0,0,.34,0));
    P(box(.82,.36,.82,0,0,.48,0));
    P(box(.9,.08,.9,0,0,.84,0));
    const bodyH=.98;
    if(detail>0){
      // Four carved faces as separate thin slabs so each carries the relief map upright.
      for(let k=0;k<4;k++){
        const g=new T.PlaneGeometry(.78,bodyH);g.translate(0,bodyH/2,.39);
        const m=pose(0,.92,0,k*Math.PI/2);
        parts.push(part(g,0xffffff,m,body));
      }
      P(box(.76,bodyH,.76,0,0,.92,0));
      // Scroll shoulders: rolled volutes at the four top corners.
      const vs=detail>1?8:5;
      for(let k=0;k<4;k++){
        const a=k*Math.PI/2+Math.PI/4,g=new T.CylinderGeometry(.09,.09,.18,vs);g.rotateZ(Math.PI/2);g.rotateY(a+Math.PI/2);
        P(part(g,0xffffff,pose(Math.cos(a)*.4,.92+bodyH-.12,Math.sin(a)*.4)));
      }
    }else{
      const g=new T.BoxGeometry(.8,bodyH,.8);g.translate(0,bodyH/2,0);parts.push(part(g,0xffffff,pose(0,.92,0),body));
    }
    P(box(.92,.06,.92,0,0,.92+bodyH,0));
    P(box(.96,.12,.96,0,0,.98+bodyH,0));
    const top=1.10+bodyH;
    // Cradle: lotus cushion with two scrolls, then the tilted dial facing north (−z) up 50°.
    P(box(.5,.12,.34,0,0,top,0));
    if(detail>0)for(const s of [-1,1]){
      const g=new T.CylinderGeometry(.075,.075,.12,detail>1?10:6);g.rotateZ(Math.PI/2);
      P(part(g,0xffffff,pose(s*.27,top+.12,0)));
    }
    const tilt=new T.Matrix4().makeTranslation(0,top+.4,.02).multiply(new T.Matrix4().makeRotationX(-50*Math.PI/180));
    const disc=new T.CylinderGeometry(.32,.32,.15,seg,1);
    // Dial faces get the hour ring; the rim stays plain.
    const face=new T.CircleGeometry(.312,seg);face.rotateX(-Math.PI/2);face.translate(0,.076,0);
    const back=new T.CircleGeometry(.312,seg);back.rotateX(Math.PI/2);back.translate(0,-.076,0);
    // The upper face looks north and up: its ring turned half round reads upright from there, with
    // 午 at the foot, where the noon shadow of the polar rod falls (the sign check had it upside down).
    {const u=face.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,1-u.getX(i),1-u.getY(i));}
    parts.push(part(disc,0xffffff,tilt.clone(),plain));
    for(const f of [face,back]){
      // No v flip: merge maps the circle's own uvs into the atlas cell right way round (a second
      // flip mirrored the hour ring).
      parts.push(part(f,0xffffff,tilt.clone(),dial));
    }
    // Gnomon through the dial, parallel to the polar axis (dial normal).
    const rod=new T.CylinderGeometry(.008,.008,.62,4,1);
    parts.push(part(rod,0x8a8c8e,tilt.clone(),plain));
    const g=new T.Group();
    g.add(ctx.merge(parts,ctx.material({map:A.texture(),snow:.8})));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  },
};

function grain(c,w,h,amount){
  let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<w*h/14;i++){const v=r()>.5?255:40;c.fillStyle=`rgba(${v},${v},${v},${amount*r()})`;c.fillRect(r()*w,r()*h,1.5,1.5);}
}
