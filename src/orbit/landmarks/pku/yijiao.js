// 第一教学楼 (一教): three-storey reinforced-concrete teaching block in the 仿古 style, main entrance on
// the south front (Baidu Baike: 三层, 青砖墙, 仿古歇山顶, 主入口朝南). From photos
// $S/refs/pku-daily/yijiao/01 (south entrance), 04–05 (eaves, red gable with gilt ornament): grey
// brick walls on a 水刷石 plinth, large red-framed windows, 水刷石 panels with diamond motifs under the
// third-floor windows, a painted (blue-green 旋子彩画) eave beam over a red board, a grey 筒瓦 歇山 roof
// with 正吻 and corner beasts; in front of the centre a three-bay porch on four red columns carrying
// a terrace with a solid balustrade, glazed doors behind. Layout (5 window bays, a 10.5 m centre
// block, 5 bays; four bays on the ends; a small door on the north centre), the 2.8° skew and the eave
// / ridge heights (12.3 / 16.4 m) follow the voxel model; storey heights and porch depth are photo
// estimates. 哲学楼 is the same design (pku/zhexue.js) built through hall() below.
import {atlas,caihua,barrelTiles,eaveTiles} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {roof} from '../lib/timber.js';
import {tiles} from '../lib/facade.js';
import {metres,elevation,brickWall,pane,plate} from '../lib/campus.js';

const L=59,D=18.3,H=12.0,BEAM=.8,EAVE=12.3,PL=.6,F=[.6,4.4,8.2];
const RED='#a3302a',SHUA='#bdb6a7',GREY=[118,118,114];

// opts: id, replaces, cx/cz (world centre of the hall), skew (rad), ridge (m), front ('south' |
// 'north': side of the entrance, local +z), porch ('terrace' = 一教's columned terrace, 'canopy'
// = a narrow door canopy on two red columns).
export function hall({id,replaces=[],cx,cz,skew,ridge,front='south',porch='terrace'}){return {
  id,campus:'pku',replaces,
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const RIDGE=ridge;
    const group=new T.Group();
    group.position.set(cx,anchor.ground,cz);group.rotation.y=skew+(front==='north'?Math.PI:0);   // local +z = entrance front
    const A=atlas(ctx,1024);
    const wall=(c,w,h)=>{
      brickWall(c,0,0,w,h,{base:GREY,course:.1,unit:[.22,.3],jitter:10,joint:'rgba(70,70,68,.5)'});
      c.fillStyle=SHUA;c.fillRect(0,h-PL,w,PL);c.fillRect(0,h-F[1]-.25,w,.3);               // plinth, first-floor band
      c.fillStyle='rgba(0,0,0,.12)';c.fillRect(0,h-PL,w,.05);
    };
    // Red casement: three lights over a transom row.
    const casement=(c,x,y,w,h,lit=true)=>{
      c.fillStyle=RED;c.fillRect(x-.12,y-.12,w+.24,h+.24);
      pane(c,x,y,w,h,{cols:3,rows:1,frame:RED,bar:.08,tint:lit?'rgba(60,76,84,.6)':'rgba(56,66,72,.92)'});
      c.fillStyle=RED;c.fillRect(x,y+h*.28,w,.08);
    };
    const panel=(c,x,y,w)=>{   // 水刷石 apron panel under a third-floor window, diamond motifs
      c.fillStyle=SHUA;c.fillRect(x-.2,y,w+.4,.9);c.fillStyle='rgba(90,84,76,.35)';
      for(const k of [.25,.75]){const cx=x+w*k,cy=y+.45;c.beginPath();c.moveTo(cx,cy-.22);c.lineTo(cx+.22,cy);c.lineTo(cx,cy+.22);c.lineTo(cx-.22,cy);c.fill();}
    };
    // Window bay (4.85 m): one large casement per floor, apron panel under the third floor.
    const bay=(lit)=>metres(4.85,H,(c,w,h)=>{
      wall(c,w,h);
      const x=(w-2.5)/2;
      F.forEach((f,i)=>casement(c,x,h-f-3.05,2.5,2.45,lit[i]));
      panel(c,x,h-F[2]+.2,2.5);
      c.fillStyle=RED;c.fillRect(x-.12,h-F[2]-.4,2.74,.12);
    });
    const uvBays=[[1,1,0],[0,1,1],[1,0,1]].map((lit,i)=>A.add('bay'+i,192,480,bay(lit)));
    // Centre (10.5 m): south = glazed doors behind the porch, window pairs either side of a brick pier.
    const centre=(south)=>metres(10.5,H,(c,w,h)=>{
      wall(c,w,h);
      for(const s of [-1,1])for(const f of [F[1],F[2]]){const x=w/2+s*2.65-.95;casement(c,x,h-f-2.95,1.9,2.35);if(f===F[2])panel(c,x,h-F[2]+.2,1.9);}
      if(south && porch==='canopy'){casement(c,w/2-1.4,h-F[0]-3.0,2.8,3.0);for(const s of [-1,1])casement(c,w/2+s*3.4-.6,h-F[0]-2.5,1.2,1.4);}
      else if(south)for(let k=0;k<3;k++)pane(c,1.0+k*3.0,h-F[0]-3.0,2.5,3.0,{cols:2,rows:2,frame:'#6e2a22',bar:.09,tint:'rgba(40,46,50,.6)'});
      else{casement(c,w/2-.9,h-F[0]-2.9,1.8,2.9);for(const s of [-1,1])casement(c,w/2+s*3-.6,h-F[0]-2.5,1.2,1.4);}
    });
    const uvCS=A.add('centreS',420,480,centre(true)),uvCN=A.add('centreN',420,480,centre(false));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const uvBeam=A.add('beam',256,40,caihua(false,false)),uvBeamB=A.add('beamB',256,40,caihua(true,false));
    // Roof tile strip (3 tile rows + eave row), as in office.js.
    const tileMap=ctx.canvas(128,512,c=>{
      const tile=barrelTiles('#6a6c67','#45474a'),eave=eaveTiles();
      for(let i=0;i<4;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,448);eave(c,128,64);c.restore();
    });
    const walls=[],plain=[],roofTiles=[];
    const wing=L/2-5.25,uvBay=c=>uvBays[(c*5+1)%3];
    // South and north fronts: 5 bays, centre, 5 bays; ends: 4 bays. Beam band of 彩画 over each.
    for(const sz of [1,-1]){
      const at=x=>[sz*x,sz*D/2];
      walls.push(...elevation(at(-L/2),at(-5.25),0,4.85,[[H,uvBay]]));
      walls.push(tiles(at(-5.25),at(5.25),0,H,1,1,sz>0?uvCS:uvCN));
      walls.push(...elevation(at(5.25),at(L/2),0,4.85,[[H,(c)=>uvBay(c+3)]]));
      walls.push(tiles(at(-L/2),at(L/2),H,BEAM,12,1,(c)=>c%2?uvBeam:uvBeamB));
      const end=[[sz*L/2,sz*D/2],[sz*L/2,-sz*D/2]];
      walls.push(...elevation(end[0],end[1],0,4.6,[[H,(c)=>uvBay(c+1)]]));
      walls.push(tiles(end[0],end[1],H,BEAM,4,1,(c)=>c%2?uvBeamB:uvBeam));
    }
    plain.push(plate([[-L/2,D/2],[L/2,D/2],[L/2,-D/2],[-L/2,-D/2]],H+BEAM-.02,'#7a2c24'));
    plain.push(box(L+.3,.12,D+.3,RED,0,H+BEAM-.12,0));                               // red board under the beam
    const r=roof({width:L+.4,depth:D+.4,eaveY:EAVE+.5,ridgeY:RIDGE,overhang:1.6,style:'xieshan',detail:Math.min(detail,1),
      breakV:.42,upturn:.3,flare:.25,gableHalf:L/2-1.2,tileUV:[.24,.32],gableColor:'#9b3328',rafterColor:'#2f5a54'});
    roofTiles.push(...r.tiles);plain.push(...r.trim);
    if(porch==='canopy'){
      // Narrow entrance: tiled canopy on two red columns over four steps (voxel: 4 m wide, 1.2 m deep).
      const pz=D/2,pd=1.6;
      for(const x of [-1.9,1.9])plain.push(cylinder(.22,.22,3.4,RED,x,0,pz+pd-.25,detail>1?12:detail?8:6));
      plain.push(box(5.0,.35,pd+.5,'#5d5c58',0,3.4,pz+pd/2),box(5.2,.14,pd+.7,'#4a4a47',0,3.75,pz+pd/2));
      for(let i=0;i<4;i++)plain.push(box(5.4-i*.3,.15*(4-i),pd+1.4-i*.35,'#a7a296',0,0,pz+(pd+1.4-i*.35)/2));
      if(detail>0)plain.push(box(L+.6,.12,D+.6,'#9c978b',0,0,0));
    }else{
      // Porch (every level: it is what identifies the building): four red columns, terrace slab with solid 水刷石 balustrade, three steps.
      const pz=D/2,pd=2.9;
      plain.push(box(10.6,.55,pd+.2,SHUA,0,F[1]-.45,pz+pd/2));
      plain.push(box(10.6,1.0,.22,SHUA,0,F[1]+.1,pz+pd-.01));
      for(const s of [-1,1])plain.push(box(.22,1.0,pd,SHUA,s*5.19,F[1]+.1,pz+pd/2));
      for(const x of [-4.95,-1.65,1.65,4.95])plain.push(cylinder(.27,.27,F[1]-.45,RED,x,0,pz+pd-.45,detail>1?12:detail?8:6));
      for(let i=0;i<3;i++)plain.push(box(11.4-i*.4,.15*(3-i),pd+1.4-i*.4,'#a7a296',0,0,pz+(pd+1.4-i*.4)/2));
      if(detail>1)for(const x of [-5.19,-2.6,0,2.6,5.19])plain.push(box(.3,1.25,.3,'#b3ad9e',x,F[1]+.1,pz+pd-.02));   // balustrade posts
      if(detail>0)plain.push(box(L+.6,.12,D+.6,'#9c978b',0,0,0));
    }
    group.add(ctx.merge(roofTiles,ctx.material({map:tileMap,roofTiles:1,snow:1})));
    // Two draws: tiles, and everything else through the atlas (plain parts on its white cell).
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.7,flat:true})));
    return group;
  },
};}

export default hall({id:'pku-yijiao',replaces:['way/226702307'],cx:29,cz:50.3,skew:.049,ridge:16.4});
