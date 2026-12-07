// 南阁 / 北阁 (燕京大学女部 甘德阁 and 麦风阁, Murphy 1920s), the twin square pavilion-halls either side of
// the path north of 静园. Photos ($S/refs/yenching/ge: Baidu 南阁北阁 set, meipian 2023; the 1930s
// Commons "Campus, Yenching University 4"): two storeys on a low granite base, white plaster between
// red columns, the upper storey set back behind a grey-tile 腰檐 skirt roof, a 彩画 band under each
// eave, a pale grey 四角攒尖 pyramid roof with strongly upturned corners and a 宝顶 finial; the front
// shows five bays below (door in the middle) and five windows above. Footprints 18.5 m square (OSM).
// Doors facing the shared path, the set-back and the storey heights are estimates.
import {atlas,caihua,bracketBand,granite,barrelTiles,eaveTiles} from '../lib/paint.js';
import {box,cylinder,sphere} from '../lib/geometry.js';
import {roof} from '../lib/timber.js';
import {tiles} from '../lib/facade.js';
import {metres} from '../lib/campus.js';
import {casement,PLASTER,COLUMN} from '../lib/yenching.js';

const W1=18.4,W2=15.0,PL=.7,H1=4.6,Y2=6.5,H2=3.2;
function make(id,replace,cx,cz,ry){
  return {id,campus:'pku',replaces:[replace],build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const A=atlas(ctx,512);
    const cell=(h,door)=>metres(W1/5,h,(c,w)=>{
      c.fillStyle=PLASTER;c.fillRect(0,0,w,h);
      if(door){
        c.fillStyle='#9a2a20';c.fillRect(.45,h-3.5,w-.9,3.5);
        for(const k of [0,1])casement(c,.6+k*(w-1.2)/2,h-3.35,(w-1.2)/2-.08,3.2,{transom:.25,lights:2});
      }else casement(c,.55,h-.55-2.7-(h>4?.3:0),w-1.1,2.7,{transom:.3,lights:3});
      c.fillStyle=COLUMN;c.fillRect(0,0,.3,h);c.fillRect(w-.3,0,.3,h);
    });
    const uvWin1=A.add('w1',110,140,cell(H1,false)),uvDoor=A.add('d1',110,140,cell(H1,true));
    const uvWin2=A.add('w2',110,100,cell(H2,false));
    const uvBeam=A.add('beam',160,32,caihua(false)),uvBr=A.add('br',160,16,bracketBand(16));
    const uvStone=A.add('stone',48,48,granite('#a9a59a')),uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[];
    const square=(s,y,h,cols,uv)=>{
      const q=s/2,corners=[[-q,q],[q,q],[q,-q],[-q,-q]];
      corners.forEach((a,i)=>walls.push(tiles(a,corners[(i+1)%4],y,h,cols,1,typeof uv==='function'?c=>uv(c,i):uv)));
    };
    plain.push({...box(W1+1.2,PL,W1+1.2,'#ffffff',0,0,0),uv:uvStone});
    square(W1,PL,H1,5,(c,side)=>side===0 && c===2?uvDoor:uvWin1);
    square(W1,PL+H1,.7,4,uvBeam);
    square(W2,Y2,H2,5,uvWin2);
    square(W2,Y2+H2,.8,4,uvBeam);square(W2,Y2+H2+.8,.4,8,uvBr);
    for(let i=0;i<3;i++)plain.push(box(3.4-i*.3,PL*(3-i)/3,.34,'#b4afa3',0,0,W1/2+.6+.17+i*.34));
    if(detail>0)for(const [s,y,h] of [[W1,PL,H1+.6],[W2,Y2,H2+.7]]){
      const q=s/2+.1,seg=detail>1?8:6;
      for(let i=0;i<=5;i++){const t=-q+i*2*q/5;for(const [x,z] of [[t,q],[t,-q],[q,t],[-q,t]])plain.push(cylinder(.27,.25,h,COLUMN,x,y,z,seg));}
    }
    // 腰檐 skirt roof over the ground storey, then the 攒尖 pyramid with its 宝顶.
    const pale={tileUV:[.24,.32],gableColor:'#a23128',rafterColor:'#2f4f6a'};
    const skirt=roof({width:W1+.2,depth:W1+.2,eaveY:PL+H1+.75,ridgeY:Y2+.9,overhang:1.25,style:'wudian',ridgeLength:W2*.7,detail:Math.min(detail,1),upturn:.35,flare:.3,...pale});
    const eave=Y2+H2+1.2;
    const top=roof({width:W2+.2,depth:W2+.2,eaveY:eave,ridgeY:anchor.size.y-1.3,overhang:1.7,style:'wudian',ridgeLength:.02,detail,upturn:.55,flare:.45,...pale});
    plain.push(box(W2+.3,.1,W2+.3,'#3a3f45',0,eave-.1,0));
    plain.push(cylinder(.42,.3,.5,'#55585a',0,anchor.size.y-1.45,0,8),cylinder(.18,.24,.6,'#55585a',0,anchor.size.y-.95,0,8),sphere(.3,'#5d6062',0,anchor.size.y-.2,0,8,6,1,1.4,1));
    const tileMap=ctx.canvas(128,512,c=>{
      const tile=barrelTiles('#8b8d88','#5e605c'),e=eaveTiles();   // the 阁 roofs read paler than the halls (photos)
      for(let i=0;i<4;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,448);e(c,128,64);c.restore();
    });
    const group=new T.Group();
    group.add(ctx.merge([...skirt.tiles,...top.tiles],ctx.material({map:tileMap,roofTiles:1,snow:1})));
    group.add(ctx.merge([...walls,...[...plain,...skirt.trim,...top.trim].map(p=>p.uv?p:{...p,uv:uvWhite})],ctx.material({map:A.texture(),snow:.5,glow:.6,flat:true})));
    group.position.set(cx,anchor.ground,cz);group.rotation.y=ry;
    return group;
  }};
}
// 北阁 faces south onto the path, 南阁 north (estimate); both ~0.9° off the grid (OSM edges).
export const BEIGE=make('pku-beige','way/272353673',-218.9,24.65,-.016);
export const NANGE=make('pku-nange','way/272353674',-217.65,61.45,Math.PI-.012);
export default BEIGE;
