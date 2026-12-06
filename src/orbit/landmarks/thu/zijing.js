import * as T from 'three';
import {box,part,pose} from '../lib/geometry.js';
import {walls,cap,offset,bayTexture,glass} from '../lib/massing.js';
import {deck,roofMaterial} from '../lib/roof.js';

// 紫荆学生公寓 1–13号楼 (late 1990s–2002): six-storey slab blocks on an open stilt storey under a
// slate-blue mansard attic with gabled dormers — from any aerial view the rows of blue roofs ARE 紫荆
// (critique #11; refs/thu-modern/zijing_aerial.jpg, zijing_court.jpg, zijing_brick.jpg). The OSM
// outlines are simplified rectangles/parallelograms (the real fronts are stepped); mansard pitch,
// dormer spacing and the 3.3 m storey are estimates.
// Round 2 (critique #12, refs zijing_aerial.jpg, zijing_court.jpg): the roofs are a soft grey-blue
// (#8E9DB0 shade – #A6B6CB lit in the aerial; the old #8A9DB3 albedo rendered periwinkle), pitched up
// to a narrow ridge, and the long fronts are broken by full-height projecting bays, one every ≈ 4
// windows, each ending in its own gable that cuts into the roof — the sawtooth silhouette of every
// block. Bay depth (0.9 m), width (one 3.3 m bay) and gable pitch are estimates.
// Round 7 (critique 6 #13): the storey count stays six — the 2002 清华新闻 report on the apartments
// (tsinghua.edu.cn/info/2011/78140.htm) gives 3.2 m storeys and an open 2.2 m stilt storey under
// every block for bicycles (所有学生公寓楼均架空2.2米), so the base is now that open storey on
// square columns (OSM: 7 levels, 23.1 m). The bay gables are faces of the wall cutting into the
// slate roof, as in the aerial, not blue-grey dormers sitting on it.
// Round 11 (critique 10 #15, refs/critique7/thu_zijing_ref.jpg = Commons Dormitory_of_Tsinghua_
// University.JPG): the blocks read white, but the walls are a warm cream render, the lower two
// storeys are faced in ochre-tan ceramic tile (not the orange panels of zijing_court.jpg, which
// shows the later blocks), every floor carries a continuous grey-sage balcony parapet with a pale
// blue pipe railing on top, and the window frames are dark. Colours are picked from the overcast
// photo and painted ≈ 0.75× so the scene light (sunlit walls ≈ 1.4×) lands on them (estimate ± one step).
const IDS=['way/79696972','way/79696973','way/79696974','way/79696964','way/79696965','way/79696966','way/79696968','way/79696969','way/79696955','way/79696956','way/79696957','way/79696958','way/79696959'];
const FOOT=[[[-75.3,37.5],[27.7,32.5],[76.4,-23.6],[59.7,-37.5],[17.9,10.9],[-76.4,15.4]],[[-81.3,-11.2],[6.9,-16.2],[45.8,-58.8],[30.2,-72.3],[-1.8,-35.8],[-82.0,-31.6]],[[-84.3,-55.6],[-6.7,-58.5],[-7.5,-77.3],[-85.0,-74.3]],[[95.4,-49.3],[157.1,-125.1],[197.8,-126.5],[197.6,-146.5],[147.5,-145.4],[79.8,-62.4]],[[57.9,-74.6],[133.5,-167.7],[168.6,-168.6],[167.2,-188.4],[124.6,-186.8],[43.5,-87.6]],[[41.0,-121.6],[117.9,-215.7],[150.8,-216.4],[150.0,-234.5],[108.6,-232.9],[25.0,-133.8]],[[20.1,-168.5],[61.6,-218.7],[49.5,-228.6],[8.0,-178.4]],[[215.8,-126.3],[325.1,-131.3],[324.0,-153.1],[214.8,-148.1]],[[238.9,-194.8],[239.7,-174.0],[323.4,-177.3],[322.6,-198.1]],[[262.2,-220.3],[322.2,-223.2],[321.3,-242.2],[261.3,-239.3]],[[342.0,-131.5],[448.5,-136.3],[447.5,-157.8],[341.0,-153.0]],[[339.1,-178.1],[415.3,-181.8],[414.3,-203.0],[338.1,-199.3]],[[335.8,-222.6],[381.5,-225.2],[380.4,-244.9],[334.7,-242.3]]];
// Round 12 (critique 11 #8): the render still read white — only the base turned ochre. Now the
// cream is a step darker, every floor carries an ochre-tan spandrel under its sage balcony band
// (the tile band wraps every floor in thu_zijing_ref.jpg's near block), and the bay gables sample
// the same wall sheet at the top storey instead of a flat cream, so the sawtooth is striped too.
const ST=3.2,BASE=2.2,EAVE=BASE+6*ST,SLATE=0x7e8996,BAY=3.3,PROJ=.9,PITCH=13.2,CREAM='#d6cdb4',CREAM_HEX=0xd6cdb4,OCHRE='#b48f5e';

export default {
  id:'thu-zijing',campus:'thu',replaces:IDS,
  build(ctx){
    const {detail,anchor}=ctx;
    const g=new T.Group(),wall=[],roof=[],plain=[],decks=[];
    const map=bayTexture(ctx,{bay:3.3,storey:EAVE,px:detail>1?32:detail?20:10,draw(c,bw,bh){
      c.fillStyle=CREAM;c.fillRect(0,0,bw,bh);
      // Open stilt storey: deep shade between square render columns, bikes under it (painted).
      c.fillStyle='#3b3a37';c.fillRect(0,0,bw,BASE);c.fillStyle='#55524d';c.fillRect(.2,0,bw-.4,.9);
      c.fillStyle='#d9d6ce';c.fillRect(0,0,.5,BASE);c.fillRect(bw-.5,0,.5,BASE);c.fillStyle='#9c9a94';c.fillRect(0,BASE-.25,bw,.25);
      for(let k=0;k<6;k++){
        const y=BASE+k*ST;
        if(k<2){                                     // ochre-tan tile on the lower two storeys, 0.2 m joints
          c.fillStyle='#b8905a';c.fillRect(0,y,bw,ST);
          c.fillStyle='rgba(0,0,0,.06)';for(let j=0;j<ST;j+=.2)c.fillRect(0,y+j,bw,.02);for(let i=0;i<bw;i+=.4)c.fillRect(i,y,.02,ST);
        }
        // Ochre spandrel between the floor line and the balcony parapet on every storey.
        c.fillStyle=OCHRE;c.fillRect(0,y,bw,.3);c.fillStyle='rgba(0,0,0,.06)';for(let j=0;j<.3;j+=.2)c.fillRect(0,y+j,bw,.02);
        c.fillStyle=OCHRE;c.fillRect(0,y+ST-.62,bw,.4);c.fillStyle='rgba(0,0,0,.06)';for(let j=0;j<.4;j+=.2)c.fillRect(0,y+ST-.62+j,bw,.02);for(let i=0;i<bw;i+=.4)c.fillRect(i,y+ST-.62,.02,.4);
        c.fillStyle='#8f8d87';c.fillRect(0,y+ST-.28,bw,.28);                     // grey floor band
        // Continuous grey-sage balcony parapet across the bay with the window recessed above it
        // (thu_zijing_ref.jpg: every floor; critique 7 #5), a pale blue pipe rail on its top and
        // its shadow line on the wall below.
        c.fillStyle='#7f877c';c.fillRect(0,y+.25,bw,.95);c.fillStyle='#656c62';c.fillRect(0,y+.25,bw,.08);
        c.fillStyle='#9db2c4';c.fillRect(0,y+1.2,bw,.07);for(let i=.15;i<bw;i+=.8)c.fillRect(i,y+1.0,.05,.25);
        c.fillStyle='rgba(0,0,0,.14)';c.fillRect(0,y+1.27,bw,.16);
        glass(c,(bw-1.5)/2,y+1.4,1.5,1.3,{cols:2,rows:1,frame:'#2f3438',bar:.07,color:'rgba(64,78,86,.5)'});
      }
    }});
    for(const pts of FOOT){
      wall.push(walls(pts,0,EAVE,{bay:3.3,storey:EAVE}));
      // Mansard attic: steep slate slope, then a low hipped top; white eave band below it.
      const lo=offset(pts,.35),mid=offset(pts,-1.5),top=offset(pts,-8);
      plain.push(walls(lo,EAVE-.35,EAVE,{color:CREAM_HEX}),cap(lo,EAVE-.35,CREAM_HEX,true));
      roof.push(skirt(lo,mid,EAVE,EAVE+2.7),skirt(mid,top,EAVE+2.7,EAVE+4.6));decks.push(deck(top,EAVE+4.6));
      // Projecting bays with their gables on every long side (gables at every detail level: they
      // are the roofline seen from the overview; bay walls from detail 1).
      const gable=new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-BAY/2-.45,0),new T.Vector2(BAY/2+.45,0),new T.Vector2(0,3.1)]),{depth:PROJ+3.2,bevelEnabled:false});
      gable.translate(0,0,-3.0);
      // UVs: the gable faces sample the wall sheet at the top storey (u across the bay, v up from
      // the storey line), so the spandrel, parapet and rail stripes continue into the sawtooth.
      {const p=gable.attributes.position,uv=gable.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/BAY+.5,(BASE+5*ST+p.getY(i)*.6)/EAVE);}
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
            plain.push(cap(offset(bay,.1),EAVE,CREAM_HEX));
          }
          wall.push(part(gable,0xffffff,pose(cx,EAVE-.05,cz,ry)));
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
