// 博雅塔 (1924 Yenching water tower): 13-storey octagonal dense-eave (密檐) pagoda, 37 m, modelled on
// the Liao-style 通州燃灯塔. Unpainted concrete/brick: charcoal shaft, pale grey eave tiles, no glaze
// and no 彩画; dark 斗拱 band under each eave, up-curled corners, 须弥座 base, concave 八角攒尖 top with
// a small dark ball finial. Sources: zh.wikipedia 博雅塔, english.pku.edu.cn/news_events/news/campus/
// 8349.html; proportions measured on refs/pku-boya-lake/2017-05-05_Boya_Pagoda.jpg and
// Boya_Pagoda,_Peking_University.jpg: eave stack ≈ 2× its width, top eave ≈ 0.93× the bottom one
// (near-vertical, slightly convex), storey pitch ≈ 1.7 m, top roof ≈ 3.9 m. Base width, the tall first
// storey (≈ 7 m) and the storey pitch are photo estimates.
import {lathe,surface,prism,box,sphere} from '../lib/geometry.js';
import {atlas,granite} from '../lib/paint.js';

// Photo colours (sunny 2017-05-05 shot, refs/pku-boya-lake/2017-05-05_Boya_Pagoda.jpg, and the
// Commons CC0 Boya_Pagoda,_Peking_University.jpg): the whole tower reads as one warm mid grey —
// sunlit shaft ≈ #8a8178, shaded shaft ≈ #5e5852, the eave stack a darker grey-brown band
// (#4a4540 soffits under #777169 tile slopes); nothing on it is bright and nothing is near-black.
// Round 7 (critique 7 #4): the old #3e3a39 shaft rendered as a dark brown shaft under light
// ribbed eaves; the ribs moiréd into stripes on phones.
const BODY='#7a7168',DARK='#3f3b37',LIP='#8f8a82',FINIAL='#4a4640';

// Monochrome 斗拱 band: dark ground with lighter bracket heads (no Qing paint on this tower).
function bracketsPlain(pitch){
  return (c,w,h)=>{
    c.fillStyle='#2c2a28';c.fillRect(0,0,w,h);
    for(let x=0;x<w;x+=pitch){
      c.fillStyle='#55524c';c.fillRect(x+pitch*.30,h*.62,pitch*.40,h*.38);   // 坐斗
      c.fillStyle='#625e57';c.fillRect(x+pitch*.10,h*.36,pitch*.80,h*.14);   // 栱
      c.fillStyle='#6d6961';c.fillRect(x+pitch*.36,h*.10,pitch*.28,h*.18);   // 升 / 耍头
      c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x+pitch*.10,h*.50,pitch*.80,h*.06);
    }
    c.fillStyle='rgba(0,0,0,.4)';c.fillRect(0,0,w,h*.08);
  };
}
// Grey 筒瓦 eave tiles seen from above: a dark slope with one thin shadow line per tile row (no
// bright ribs: at phone size alternating light/dark rows aliased into stripes); v runs up the slope.
function eaveTilesPlain(rows){
  return (c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#7c766e');g.addColorStop(1,'#66615a');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    const p=w/rows;
    for(let i=0;i<rows;i++){
      c.fillStyle='rgba(30,28,26,.28)';c.fillRect(i*p+p*.80,0,p*.14,h);
      c.fillStyle='rgba(255,250,240,.07)';c.fillRect(i*p+p*.30,0,p*.2,h);
    }
    c.fillStyle='rgba(0,0,0,.10)';c.fillRect(0,0,w,h*.12);   // shade under the storey wall above
  };
}

export default {
  id:'pku-boya',campus:'pku',replaces:['way/240825562'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    const plain=[],painted=[];
    const A=atlas(ctx,512);
    const uvBand=A.add('band',512,40,bracketsPlain(512/(8*4)));     // 4 bracket sets per side
    const uvTile=A.add('tile',512,48,eaveTilesPlain(8*8));           // 8 tile lines per side (14 real rows blur to stripes)
    const uvStone=A.add('stone',120,120,granite('#807c75'));
    const segs=detail>1?4:detail>0?3:1;   // subdivisions per octagon edge (3+ keeps the corner up-curl a hook, not a chamfer)
    const nu=8*segs;
    const octagon=r=>Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4;return [r*Math.cos(a),r*Math.sin(a)];});
    // Point on the octagon of circumradius r at parameter u (0-1 around), corner-lifted by `lift`.
    function ring(r,u,y,lift=0){
      const k=u*8,i=Math.floor(k)%8,t=k-Math.floor(k);
      const a0=(i+.5)*Math.PI/4,a1=(i+1.5)*Math.PI/4;
      const x=r*(Math.cos(a0)*(1-t)+Math.cos(a1)*t),z=r*(Math.sin(a0)*(1-t)+Math.sin(a1)*t);
      const c=Math.pow(Math.max(0,Math.abs(t-.5)*2-.45)/.55,2);
      return [x,y+lift*c,z];
    }
    const octPrism=(r,h,y,color)=>prism(octagon(r),h,color,0,y,0);
    const stone=p=>painted.push(Object.assign(p,{uv:uvStone}));
    // 须弥座: stepped octagonal tiers with a recessed waist, about 3 m.
    stone(octPrism(5.4,.5,0,'#ffffff'));
    stone(octPrism(4.9,.8,.5,'#ffffff'));
    stone(octPrism(4.45,.8,1.3,'#ffffff'));
    stone(octPrism(4.9,.9,2.1,'#ffffff'));
    // Wall radius per storey. The 2017 frontal photo (telephoto, little perspective) has the top
    // eave ≈ 0.76× the bottom one: a clear taper with a faint Liao bulge in the lower third; the
    // eave overhang shrinks with it so the stack narrows as one silhouette.
    const n=13,baseY=3.0,firstH=7.2,pitch=1.8;
    const radius=i=>{const t=i/(n-1);return 3.75-.95*t+.12*Math.sin(Math.PI*t);};
    const overOf=i=>1.0-.22*i/(n-1);
    let y=baseY;
    for(let i=0;i<n;i++){
      const r=radius(i),h=i?pitch:firstH,bandH=i?.42:.6,wallH=h-bandH-.30;
      plain.push(octPrism(i?r:r+.15,wallH,y,BODY));
      if(i===0){
        // 券门 doors and blind windows on alternate faces of the tall first storey.
        for(let a=0;a<8;a++){
          const ang=a*Math.PI/4,d=(r+.15)*Math.cos(Math.PI/8)-.1,door=a%2===0;
          plain.push(box(door?1.3:.8,door?2.6:1.2,.4,DARK,Math.cos(ang)*d,y+(door?.4:2.6),Math.sin(ang)*d,Math.PI/2-ang));
        }
        plain.push(octPrism(r+.4,.25,y+wallH-.6,'#4b4744'));   // 平座 string course
      }
      // Bracket band flaring out under the eave (painted), then the eave slab.
      const y0=y+wallH,r0=i?r:r+.15;
      painted.push(Object.assign(surface(nu,1,(u,v)=>ring(r0+.42*v,u,y0+bandH*v),'#ffffff'),{uv:uvBand}));
      const eaveY=y0+bandH,rise=.38,lift=.5,ro=r0+overOf(i);
      // Dark soffit from the bracket band out to the drip edge.
      plain.push(surface(nu,1,(u,v)=>ring(r0+.42+(ro-r0-.42)*v,u,eaveY+.02*v,lift*v),DARK));
      // Drip edge (pale lit lip) and the tiled slope rising back to the wall above.
      plain.push(surface(nu,1,(u,v)=>ring(ro,u,eaveY+.13*v,lift),LIP));
      const nv=detail>1?2:1;
      painted.push(Object.assign(surface(nu*(detail>1?2:1),nv,(u,v)=>ring(ro-(ro-r+.05)*v,u,eaveY+.13+rise*Math.pow(v,.8),lift*(1-v)),'#ffffff'),{uv:uvTile}));
      y+=h;
    }
    // Concave 八角攒尖 top roof (tiled) and the 刹: 覆钵, short 相轮 and a dark ball.
    const rt=radius(n-1);
    painted.push(Object.assign(surface(nu,detail?4:2,(u,v)=>ring((rt+.1)*(1-v)+.25*v,u,y-.3+3.0*Math.pow(v,1.6),.3*(1-v)),'#ffffff'),{uv:uvTile}));
    plain.push(lathe([[.55,0],[.55,.25],[.32,.32],[.3,.8],[.42,.9],[.42,1.0],[.2,1.1],[.36,1.3],[.4,1.5],[.3,1.7],[.08,1.85],[0,1.9]],FINIAL,0,y+2.6,0,detail?12:6));
    // Clipped juniper and box mounds round the foot of the 须弥座 (every photo shows low evergreen
    // shrubs and a few rocks between the base and the pines; counts and sizes are estimates).
    if(detail>0){
      const shrubs=[];
      for(let k=0;k<10;k++){
        const a=k*Math.PI/5+.3,r=6.6+(k%3)*.7,sx=Math.cos(a)*r,sz=Math.sin(a)*r;
        shrubs.push(sphere(.9+(k%2)*.3,'#3f5f36',sx,.1,sz,detail>1?9:7,5,1,.55,1));
        if(k%4===1)shrubs.push(sphere(.55,'#8a8780',sx*1.18,0,sz*1.18,6,4,1.3,.6,1));
      }
      group.add(ctx.merge(shrubs,ctx.material({snow:.6,flat:true,fill:0})));
    }
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.5,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.7,flat:true})));
    return group;
  },
};
