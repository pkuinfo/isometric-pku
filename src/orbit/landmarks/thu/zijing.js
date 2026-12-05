import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {walls,cap,offset,bayTexture,glass} from '../lib/massing.js';
import {deck,roofMaterial} from '../lib/roof.js';

// 紫荆学生公寓 1–13号楼 (late 1990s–2002): white slab blocks of six storeys under a slate-blue
// mansard attic storey with gabled dormers — from any aerial view the rows of blue roofs ARE 紫荆
// (critique #11; refs/thu-modern/zijing_aerial.jpg, zijing_court.jpg, zijing_brick.jpg). Walls:
// white render (#E8E6E0) with grey-tan floor bands, terracotta-orange panels (#C14A1D) between
// the windows of the lower two floors, windows ≈ 1.5 × 1.4 m at 3.3 m centres with brown frames.
// The OSM outlines are simplified rectangles/parallelograms (the real fronts are stepped);
// mansard pitch, dormer spacing and the 3.3 m storey are estimates.
// Round 2 (critique #12, refs zijing_aerial.jpg, zijing_court.jpg): the roofs are a soft grey-blue
// (#8E9DB0 shade – #A6B6CB lit in the aerial; the old #8A9DB3 albedo rendered periwinkle), pitched up
// to a narrow ridge, and the long fronts are broken by full-height projecting bays, one every ≈ 4
// windows, each ending in its own gable that cuts into the roof — the sawtooth silhouette of every
// block. The orange panels on the lower two floors are confirmed by zijing_court.jpg. Bay depth
// (0.9 m), width (one 3.3 m bay) and gable pitch are estimates.
// Round 7 (critique 6 #13): the storey count stays six — the 2002 清华新闻 report on the apartments
// (tsinghua.edu.cn/info/2011/78140.htm) gives 3.2 m storeys and an open 2.2 m stilt storey under
// every block for bicycles (所有学生公寓楼均架空2.2米), so the base is now that open storey on
// square columns (OSM: 7 levels, 23.1 m). The bay gables are faces of the wall (white render)
// cutting into the slate roof, as in the aerial, not blue-grey dormers sitting on it.
const IDS=['way/79696972','way/79696973','way/79696974','way/79696964','way/79696965','way/79696966','way/79696968','way/79696969','way/79696955','way/79696956','way/79696957','way/79696958','way/79696959'];
const FOOT=[[[-75.3,37.5],[27.7,32.5],[76.4,-23.6],[59.7,-37.5],[17.9,10.9],[-76.4,15.4]],[[-81.3,-11.2],[6.9,-16.2],[45.8,-58.8],[30.2,-72.3],[-1.8,-35.8],[-82.0,-31.6]],[[-84.3,-55.6],[-6.7,-58.5],[-7.5,-77.3],[-85.0,-74.3]],[[95.4,-49.3],[157.1,-125.1],[197.8,-126.5],[197.6,-146.5],[147.5,-145.4],[79.8,-62.4]],[[57.9,-74.6],[133.5,-167.7],[168.6,-168.6],[167.2,-188.4],[124.6,-186.8],[43.5,-87.6]],[[41.0,-121.6],[117.9,-215.7],[150.8,-216.4],[150.0,-234.5],[108.6,-232.9],[25.0,-133.8]],[[20.1,-168.5],[61.6,-218.7],[49.5,-228.6],[8.0,-178.4]],[[215.8,-126.3],[325.1,-131.3],[324.0,-153.1],[214.8,-148.1]],[[238.9,-194.8],[239.7,-174.0],[323.4,-177.3],[322.6,-198.1]],[[262.2,-220.3],[322.2,-223.2],[321.3,-242.2],[261.3,-239.3]],[[342.0,-131.5],[448.5,-136.3],[447.5,-157.8],[341.0,-153.0]],[[339.1,-178.1],[415.3,-181.8],[414.3,-203.0],[338.1,-199.3]],[[335.8,-222.6],[381.5,-225.2],[380.4,-244.9],[334.7,-242.3]]];
const ST=3.2,BASE=2.2,EAVE=BASE+6*ST,SLATE=0x7e8996,BAY=3.3,PROJ=.9,PITCH=13.2;

export default {
  id:'thu-zijing',campus:'thu',replaces:IDS,
  build(ctx){
    const {detail,anchor}=ctx;
    const g=new T.Group(),wall=[],roof=[],plain=[],decks=[];
    const map=bayTexture(ctx,{bay:3.3,storey:EAVE,px:detail>1?32:detail?20:10,draw(c,bw,bh){
      c.fillStyle='#e8e6e0';c.fillRect(0,0,bw,bh);
      // Open stilt storey: deep shade between square render columns, bikes under it (painted).
      c.fillStyle='#3b3a37';c.fillRect(0,0,bw,BASE);c.fillStyle='#55524d';c.fillRect(.2,0,bw-.4,.9);
      c.fillStyle='#d9d6ce';c.fillRect(0,0,.5,BASE);c.fillRect(bw-.5,0,.5,BASE);c.fillStyle='#bdb8ad';c.fillRect(0,BASE-.25,bw,.25);
      for(let k=0;k<6;k++){
        const y=BASE+k*ST;
        if(k<2){c.fillStyle='#c65a33';c.fillRect(.55,y+.2,bw-1.1,ST-.5);}
        c.fillStyle='#b9b2a6';c.fillRect(0,y+ST-.28,bw,.28);                     // grey-tan floor band
        // Grey concrete balcony parapet across the bay (refs/thu-real/Dormitory_of_Tsinghua_
        // University.JPG: every floor carries a continuous grey balcony band with the window
        // recessed above it; critique 7 #5), its shadow line on the wall below.
        c.fillStyle='#a9aba8';c.fillRect(0,y+.25,bw,.95);c.fillStyle='#8f918e';c.fillRect(0,y+.25,bw,.08);
        c.fillStyle='rgba(0,0,0,.14)';c.fillRect(0,y+1.2,bw,.2);
        glass(c,(bw-1.5)/2,y+1.35,1.5,1.3,{cols:2,rows:1,frame:'#6a4a36',bar:.06,color:'rgba(64,78,86,.5)'});
        c.fillStyle='#f2f0ea';c.fillRect((bw-1.5)/2-.08,y+1.22,1.66,.13);
      }
    }});
    for(const pts of FOOT){
      wall.push(walls(pts,0,EAVE,{bay:3.3,storey:EAVE}));
      // Mansard attic: steep slate slope, then a low hipped top; white eave band below it.
      const lo=offset(pts,.35),mid=offset(pts,-1.5),top=offset(pts,-8);
      plain.push(walls(lo,EAVE-.35,EAVE,{color:0xf0eee8}),cap(lo,EAVE-.35,0xf0eee8,true));
      roof.push(skirt(lo,mid,EAVE,EAVE+2.7),skirt(mid,top,EAVE+2.7,EAVE+4.6));decks.push(deck(top,EAVE+4.6));
      // Projecting bays with their gables on every long side (gables at every detail level: they
      // are the roofline seen from the overview; bay walls from detail 1).
      const gable=new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-BAY/2-.45,0),new T.Vector2(BAY/2+.45,0),new T.Vector2(0,3.1)]),{depth:PROJ+3.2,bevelEnabled:false});
      gable.translate(0,0,-3.0);
      const sg=Math.sign(area(pts));
      for(let i=0;i<pts.length;i++){
        const a=pts[i],b=pts[(i+1)%pts.length],len=Math.hypot(b[0]-a[0],b[1]-a[1]);
        if(len<24)continue;
        const ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len,nx=uz*sg,nz=-ux*sg,ang=Math.atan2(nz,nx),ry=Math.PI/2-ang;
        const n=Math.floor((len-6)/PITCH)+1,start=(len-(n-1)*PITCH)/2;
        for(let k=0;k<n;k++){
          const d=start+k*PITCH,cx=a[0]+ux*d,cz=a[1]+uz*d;
          const p0=[cx-ux*BAY/2,cz-uz*BAY/2],p1=[cx+ux*BAY/2,cz+uz*BAY/2];
          if(detail>0){
            const bay=[p0,p1,[p1[0]+nx*PROJ,p1[1]+nz*PROJ],[p0[0]+nx*PROJ,p0[1]+nz*PROJ]];
            wall.push(walls(bay,BASE,EAVE,{bay:3.3,storey:EAVE,u0:2.4,skip:j=>j===0}));
            plain.push(cap(offset(bay,.1),EAVE,0xf0eee8));
          }
          plain.push(part(gable,0xeeece6,pose(cx,EAVE-.05,cz,ry)));
        }
      }
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})));
    g.add(ctx.merge(roof,ctx.material({color:SLATE,flat:true,snow:1})));
    g.add(ctx.merge(plain,ctx.material({snow:.6,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
function area(p){return p.reduce((s,[x,z],i)=>{const [x2,z2]=p[(i+1)%p.length];return s+x*z2-x2*z;},0);}
// Sloped band between an outer ring at y0 and an inner ring at y1 (same vertex count), outward.
function skirt(outer,inner,y0,y1){
  const pos=[],s=Math.sign(area(outer))||1;
  for(let i=0;i<outer.length;i++){
    const j=(i+1)%outer.length,a=[outer[i][0],y0,outer[i][1]],b=[outer[j][0],y0,outer[j][1]],c=[inner[j][0],y1,inner[j][1]],d=[inner[i][0],y1,inner[i][1]];
    const tri=s>0?[a,c,b,a,d,c]:[a,b,c,a,c,d];
    for(const p of tri)pos.push(...p);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  return part(g,0xffffff);
}
