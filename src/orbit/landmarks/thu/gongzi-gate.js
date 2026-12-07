import {atlas,caihua,plaque,door,plaster,barrelTiles,eaveTiles,bracketBand,RED,STONE,GOLD} from '../lib/paint.js';
import {box,lathe,pose} from '../lib/geometry.js';
import {roof,column,platform,lion} from '../lib/timber.js';

// 工字厅 大门 ("清华园" gate, the former 二宫门 of 熙春园): three-bay 悬山 gate pavilion in the south wall
// of the 工字厅 compound (OSM node 9731738269, compound outline way/1369111544), grey 筒瓦 roof,
// four red columns, 苏式彩画 beam, grey 水磨砖 side bays with pale grey recessed panels, a red nailed
// double door, black plaque with gold "清華園" and two stone lions on stepped plinths.
// Bay widths (3.2 / 3.6 / 3.2 m), 3.6 m eave and 5.6 m ridge are photo estimates.
export default {
  id:'thu-gongzi-gate',campus:'thu',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=3.2*Math.PI/180;
    const bays=[3.2,3.6,3.2],inner=10,depth=4.2,colH=3.1,beamH=.45,base=.3;
    const eaveY=base+colH+beamH+.2,ridgeY=base+5.3;
    const A=atlas(ctx,512);
    const uvBeam=A.add('beam',500,60,caihua(false));
    const uvBand=A.add('band',500,30,bracketBand(40));
    const uvPlaque=A.add('plaque',220,70,plaque('園華清',undefined,'#141414',GOLD));
    const uvDoor=A.add('door',110,180,door(7,5));
    const uvGrey=A.add('grey',80,80,plaster('#6f6b66'));
    const uvWhite=A.add('white',80,80,plaster('#aaa498'));       // recessed panel: pale grey-beige (photo), not white
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles(),eave=eaveTiles();
      for(let i=0;i<3;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,384);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.translate(0,64);eave(c,128,64);c.restore();
    });
    const painted=[],plain=[];
    plain.push(...platform(inner+1.2,depth+1.2,base,0,0,0,STONE,2,['front','back']));
    let x=-inner/2;const bounds=[x];for(const b of bays){x+=b;bounds.push(x);}
    for(const bx of bounds)for(const z of [depth/2,-depth/2])plain.push(...column(bx,base,z,colH,.2,RED,detail>1?10:8));
    for(let i=0;i<3;i++){
      const cx=(bounds[i]+bounds[i+1])/2,w=bays[i]-.4;
      if(i===1){
        const leaf=w/2-.03,leafH=colH-.35;
        plain.push(box(w+.4,.35,.3,'#7a2f24',cx,base+leafH,0));
        for(const s of [-1,1]){
          const d=box(leaf,leafH,.08,'#ffffff',0,0,0,0,uvDoor);
          d.matrix=pose(cx+s*w/2,base,0,s*1.25).multiply(pose(-s*leaf/2,0,0));painted.push(d);
        }
      }else{
        painted.push(box(w+.4,colH,.4,'#ffffff',cx,base,0,0,uvGrey));
        for(const z of [.22,-.22])painted.push(box(w-.6,colH-1.1,.03,'#ffffff',cx,base+.5,z,0,uvWhite));
      }
    }
    for(const z of [depth/2,-depth/2]){
      painted.push(box(inner+.4,beamH,.3,'#ffffff',0,base+colH,z,0,uvBeam));
      painted.push(box(inner+.5,.2,.4,'#ffffff',0,base+colH+beamH,z,0,uvBand));
    }
    painted.push(box(1.7,.55,.1,'#ffffff',0,base+colH-.05,depth/2+.22,0,uvPlaque));
    if(detail>0)for(const sx of [-.55,-.18,.18,.55])plain.push(lathe([[.07,0],[.1,.04],[.07,.08]],'#c9a227',sx,base+colH-.12,depth/2+.25,6));
    const r=roof({width:inner+.4,depth,eaveY,ridgeY,overhang:1.0,style:'yingshan',detail,upturn:.08,flare:.08});
    plain.push(...r.trim);
    // Grey compound walls with tiled coping run east and west from the gate.
    for(const s of [-1,1]){
      painted.push(box(14,2.3,.5,'#ffffff',s*(inner/2+7.4),0,-.3,0,uvGrey));
      plain.push(box(14.2,.25,.8,'#56595a',s*(inner/2+7.4),2.3,-.3));
    }
    for(const sx of [-1,1])plain.push(...lion(sx*(inner/2+2.6),0,depth/2+1.6,0,detail,1.0,'#9a9890',sx>0));
    group.add(ctx.merge(r.tiles,ctx.material({map:tiles,roofTiles:1,snow:1})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
