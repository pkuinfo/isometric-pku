// 办公楼 (贝公楼 Bashford Hall, 1926, Henry K. Murphy): the hall at the head of the west axis.
// Official description: tall central block with a 歇山 roof, flanked by 庑殿-roofed two-storey halls;
// grey 筒瓦, red columns, white plaster walls, blue-green 斗拱 and 彩画; the 2nd floor is the 942-seat
// auditorium. Source: https://zys.pku.edu.cn/wwbh/wwxx/6bazys312.htm. Bay rhythm (a red column
// every two window pairs, ≈ 6 m) and the 26 m centre block are photo estimates ($S/refs/pku-admin,
// pku-misc/Campus_of_Peking_University.jpg); the 72.5 × 29 m footprint comes from the voxel model.
import {atlas,caihua,plaque,bracketBand,barrelTiles,eaveTiles,granite,GOLD,WHITE,RED,BLUE,GREEN} from '../lib/paint.js';
import {box,surface,pose,lerp} from '../lib/geometry.js';
import {roof,column,platform,wallStrip,balustrade} from '../lib/timber.js';

// One bay of the white wall: red column strip at the left edge, a pair of 3-light red casements.
function bayWall(upper){
  return (c,w,h)=>{
    c.fillStyle='#e9e4d8';c.fillRect(0,0,w,h);
    c.fillStyle='#a22a1f';c.fillRect(0,0,w*.055,h);
    for(const k of [.19,.58]){
      const x=w*k,ww=w*.26,y=h*(upper?.16:.22),hh=h*(upper?.64:.60);
      c.fillStyle='#a22a1f';c.fillRect(x-3,y-3,ww+6,hh+6);
      c.fillStyle='#2b3038';c.fillRect(x,y,ww,hh);
      c.fillStyle='#a22a1f';for(let i=1;i<3;i++)c.fillRect(x+i*ww/3-1.5,y,3,hh);
      c.fillRect(x,y+hh*.3-1.5,ww,3);
      c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x,y,ww,hh*.3);
    }
    c.fillStyle='#8c8c84';c.fillRect(w*.055,h*.92,w,h*.08);
  };
}

export default {
  id:'pku-office',campus:'pku',replaces:['way/240832216'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=-Math.PI/2;   // faces west: local +z = west
    const length=anchor.size.z,centreW=26,wingW=(length-centreW)/2,wingD=15,centreD=22;
    const storey=4.3,plinth=.8,band=.7;
    const A=atlas(ctx,1024);
    const uvBeam=A.add('beam',1000,96,caihua(false));
    const uvBeamB=A.add('beamB',1000,96,caihua(true));
    const uvBand=A.add('band',1000,56,bracketBand(40));
    const uvStone=A.add('stone',160,160,granite('#b9b5aa'));
    const uvPlaque=A.add('plaque',360,110,plaque('办公楼','"KaiTi","STKaiti","Noto Serif CJK SC",serif','#1c1c22',GOLD));
    const walls=ctx.canvas(256,512,c=>{bayWall(false)(c,256,256);c.save();c.translate(0,256);bayWall(true)(c,256,256);c.restore();});
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles('#6a6c67','#45474a'),eave=eaveTiles();
      for(let i=0;i<4;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,448);eave(c,128,64);c.restore();
    });
    const painted=[],plain=[],facade=[],tileParts=[];
    // Two-storey wall bands for a block of width w, depth d, centred at x. Wall pitch ≈ 6 m per bay.
    function block(x,w,d,eaveY){
      const bays=Math.max(2,Math.round(w/6.05)),dBays=Math.max(2,Math.round(d/6.05));
      for(const [lvl,y0] of [[0,plinth],[1,plinth+storey+band]]){
        const v=lvl?.5:0;
        const strips=[wallStrip(x-w/2,d/2,x+w/2,d/2,y0,storey,bays),wallStrip(x+w/2,-d/2,x-w/2,-d/2,y0,storey,bays),
          wallStrip(x+w/2,d/2,x+w/2,-d/2,y0,storey,dBays),wallStrip(x-w/2,-d/2,x-w/2,d/2,y0,storey,dBays)];
        for(const s of strips){const uv=s.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,uv.getY(i)*.5+v);facade.push(s);}
        // Painted band above each storey on all four sides.
        const by=y0+storey,uvs=lvl?uvBeam:uvBeamB;
        painted.push(box(w+.3,band,.3,'#ffffff',x,by,d/2,0,uvs));painted.push(box(w+.3,band,.3,'#ffffff',x,by,-d/2,0,uvs));
        painted.push(Object.assign(box(d,band,.3,'#ffffff'),{matrix:pose(x+w/2,by,0,Math.PI/2),uv:uvs}));
        painted.push(Object.assign(box(d,band,.3,'#ffffff'),{matrix:pose(x-w/2,by,0,Math.PI/2),uv:uvs}));
      }
      plain.push(box(w,plinth+2*storey+2*band-.2,d-.3,'#e4dfd3',x,0,0));   // solid core behind the strips
      painted.push(box(w+.4,plinth,d+.4,'#ffffff',x,0,0,0,uvStone));
      // Bracket band directly under the eave.
      const topY=plinth+2*storey+2*band;
      painted.push(box(w+.5,eaveY-topY,.5,'#ffffff',x,topY,d/2,0,uvBand));painted.push(box(w+.5,eaveY-topY,.5,'#ffffff',x,topY,-d/2,0,uvBand));
      // Red columns on the front and back at every bay.
      const colSeg=detail>1?8:6;
      for(let i=0;i<=bays;i++){const bx=x-w/2+i*w/bays;for(const z of [d/2+.15,-d/2-.15])plain.push(...column(bx,plinth,z,eaveY-plinth-.1,.26,RED,colSeg));}
      return eaveY;
    }
    const wingEave=plinth+2*storey+2*band+.6,centreEave=wingEave+1.3;
    // Wings (庑殿) and the centre block (歇山), plus the roof of each.
    for(const sx of [-1,1]){
      const x=sx*(centreW/2+wingW/2);
      block(x,wingW,wingD,wingEave);
      const r=roof({width:wingW+.6,depth:wingD+.6,eaveY:wingEave,ridgeY:wingEave+4.6,overhang:1.6,style:'wudian',detail,upturn:.3,flare:.3,tileUV:[.24,.32]});
      for(const p of r.tiles){p.matrix=pose(x,0,0);tileParts.push(p);}
      for(const p of r.trim){p.matrix=(p.matrix?pose(x,0,0).multiply(p.matrix):pose(x,0,0));plain.push(p);}
    }
    block(0,centreW,centreD,centreEave);
    const r=roof({width:centreW+.6,depth:centreD+.6,eaveY:centreEave,ridgeY:anchor.size.y-.2,overhang:1.8,style:'xieshan',detail,breakV:.38,upturn:.34,flare:.32,gableHalf:centreW/2-.4,tileUV:[.24,.32]});
    tileParts.push(...r.tiles);plain.push(...r.trim);
    // Entrance: stone terrace with balustrade and steps, plaque over the central door.
    const front=centreD/2;
    plain.push(...platform(14,5,plinth,0,0,front+2.2,'#bdb9ae',4,['front']));
    if(detail>0){plain.push(...balustrade([-7,front+4.6],[-2.4,front+4.6],plinth,detail));plain.push(...balustrade([2.4,front+4.6],[7,front+4.6],plinth,detail));}
    plain.push(box(3.2,3.4,.3,'#8a2a20',0,plinth,front+.1));
    painted.push(box(3.0,.9,.12,'#ffffff',0,plinth+storey-.95,front+.25,0,uvPlaque));

    group.add(ctx.merge(tileParts,ctx.material({map:tiles,roofTiles:1,snow:1})));
    group.add(ctx.merge(facade,ctx.material({map:walls,snow:.2,glow:.35,flat:true,side:T.DoubleSide})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.5,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
