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
// Round 34 (critique 32; refs/critique7/thu_zijing_ref.jpg, thu-modern/zijing_aerial.jpg): the
// round-12 ochre spandrel on every floor and the cream wall read as orange-and-yellow toy stripes.
// The photo: white render above, a muted tan ceramic tile on the lower two storeys only, a grey
// band at every floor line, and the front alternating between window bays and recessed balconies
// (dark loggias behind a grey parapet with a pale rail). The aerial's roofs are a grey-blue slate,
// not the light periwinkle the old albedo rendered. The facade map now spans two bays (window bay,
// balcony bay); tones are photo picks painted ≈ 0.75× for the scene light (± one step).
// Reviewer round 4 (Y4): the base is dark red brick, not tan tile. Photos: zhihu question 288389912
// (front, red brick on the two storeys over the stilt floor, cream render and grey bands above),
// Sina slide 2009 image_11_264_80 and sohu 326196195 (gable ends, same brick). The brick samples
// #895148 lit under an overcast sky and #583533 in shade; painted #763c31 (≈ 0.8 × the lit pick,
// a little redder than the median, which includes the grey mortar) for the scene light.
const ST=3.2,BASE=2.2,EAVE=BASE+6*ST,SLATE=0x68707c,BAY=3.3,PAIR=6.6,PROJ=.9,PITCH=13.2,WHITE='#d2d1cb',WHITE_HEX=0xd2d1cb,BRICK='#6a3e35',BAND='#86888a';

export default {
  id:'thu-zijing',campus:'thu',replaces:IDS,
  build(ctx){
    const {detail,anchor}=ctx;
    const g=new T.Group(),wall=[],roof=[],plain=[],decks=[];
    const map=bayTexture(ctx,{bay:PAIR,storey:EAVE,px:detail>1?32:detail?20:10,draw(c,bw,bh){
      c.fillStyle=WHITE;c.fillRect(0,0,bw,bh);
      // Open stilt storey: deep shade between square render columns, bikes under it (painted).
      c.fillStyle='#3b3a37';c.fillRect(0,0,bw,BASE);c.fillStyle='#55524d';c.fillRect(.2,0,bw-.4,.9);
      for(const x of [0,BAY])c.fillStyle='#cfcdc6',c.fillRect(x,0,.5,BASE),c.fillRect(x+BAY-.5,0,.5,BASE);
      c.fillStyle='#9c9a94';c.fillRect(0,BASE-.25,bw,.25);
      for(let k=0;k<6;k++){
        const y=BASE+k*ST;
        if(k<2){                                     // red brick on the lower two storeys, 0.2 m course lines
          c.fillStyle=BRICK;c.fillRect(0,y,bw,ST);
          c.fillStyle='rgba(0,0,0,.07)';for(let j=0;j<ST;j+=.2)c.fillRect(0,y+j,bw,.02);for(let i=0;i<bw;i+=.2)c.fillRect(i,y,.02,ST);
        }
        c.fillStyle=BAND;c.fillRect(0,y+ST-.45,bw,.45);                          // grey floor band
        c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,y+ST-.5,bw,.05);
        // Window bay: a dark-framed window with a grey sill.
        glass(c,(BAY-1.3)/2,y+1.0,1.3,1.5,{cols:2,rows:1,frame:'#2f3438',bar:.07,color:'rgba(60,72,80,.6)'});
        c.fillStyle=BAND;c.fillRect((BAY-1.5)/2,y+.86,1.5,.14);
        // Balcony bay: a dark loggia, a door and window glinting inside, grey parapet, pale rail.
        const bx=BAY+.3,bw2=BAY-.6;
        c.fillStyle='#3d4144';c.fillRect(bx,y,bw2,ST-.45);
        glass(c,bx+.35,y+.2,bw2-.7,1.9,{cols:3,rows:1,frame:'#2a2e31',bar:.06,color:'rgba(70,84,92,.55)'});
        c.fillStyle=BAND;c.fillRect(bx-.05,y,bw2+.1,.55);
        c.fillStyle='#b9c0c4';c.fillRect(bx,y+1.05,bw2,.07);for(let i=bx+.1;i<bx+bw2;i+=.25)c.fillRect(i,y+.55,.03,.5);
      }
    }});
    for(const pts of FOOT){
      wall.push(walls(pts,0,EAVE,{bay:PAIR,storey:EAVE}));
      // Mansard attic: steep slate slope, then a low hipped top; white eave band below it.
      const lo=offset(pts,.35),mid=offset(pts,-1.5),top=offset(pts,-8);
      plain.push(walls(lo,EAVE-.35,EAVE,{color:WHITE_HEX}),cap(lo,EAVE-.35,WHITE_HEX,true));
      roof.push(skirt(lo,mid,EAVE,EAVE+2.7),skirt(mid,top,EAVE+2.7,EAVE+4.6));decks.push(deck(top,EAVE+4.6));
      // Projecting bays with their gables on every long side (gables at every detail level: they
      // are the roofline seen from the overview; bay walls from detail 1).
      const gable=new T.ExtrudeGeometry(new T.Shape([new T.Vector2(-BAY/2-.45,0),new T.Vector2(BAY/2+.45,0),new T.Vector2(0,3.1)]),{depth:PROJ+3.2,bevelEnabled:false});
      gable.translate(0,0,-3.0);
      // UVs: the gable faces sample the wall sheet at the top storey (u across the bay, v up from
      // the storey line), so the spandrel, parapet and rail stripes continue into the sawtooth.
      {const p=gable.attributes.position,uv=gable.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,(p.getX(i)/BAY+.5)*.5,(BASE+5*ST+p.getY(i)*.6)/EAVE);}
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
            wall.push(walls(bay,BASE,EAVE,{bay:PAIR,storey:EAVE,u0:2.4,skip:j=>j===0}));
            plain.push(cap(offset(bay,.1),EAVE,WHITE_HEX));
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
