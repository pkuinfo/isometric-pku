import {atlas,caihua,barrelTiles,eaveTiles,plaster} from '../lib/paint.js';
import {box,lathe,pose} from '../lib/geometry.js';
import {roof,column,platform} from '../lib/timber.js';

// 自清亭 (named for 朱自清, by the 水木清华 pond near his statue). From 清華大學自清亭.jpg and 自清亭.jpg
// (葉又嘉, CC BY-SA 4.0): a square pavilion on a low stone base, four green-lacquered round columns,
// richly painted 苏式彩画 beams (landscape medallions on blue/green ground), red rafters, a black
// board with gold characters 自清亭 (read right→left) under the beam, and a grey-tiled pyramidal
// (攒尖) roof. Plan 4.2 m square and heights are estimates.
const GREEN='#2f6a4c';

export default {
  id:'thu-ziqing-pavilion',campus:'thu',replaces:[],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx,g=new T.Group();
    const A=atlas(ctx,256);
    const uvBeam=A.add('beam',250,44,caihua(true));
    const uvBoard=A.add('board',128,40,(c,w,h)=>{c.fillStyle='#16140f';c.fillRect(0,0,w,h);c.strokeStyle='#c9a24a';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);c.fillStyle='#d4b25a';c.font='bold 26px "Noto Serif CJK SC",serif';c.textAlign='center';c.textBaseline='middle';c.fillText('亭清自',w/2,h/2+1);});
    const uvRed=A.add('red',32,32,plaster('#8e2a20'));
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles(),eave=eaveTiles();
      for(let i=0;i<3;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,384);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.translate(0,64);eave(c,128,64);c.restore();
    });
    const S=4.2,base=.5,colH=2.9,plain=[],painted=[],tileParts=[];
    plain.push(...platform(S+1.6,S+1.6,base,0,0,0,'#b3ada2',2,['front']));
    for(const x of [-S/2,S/2])for(const z of [-S/2,S/2])plain.push(...column(x,base,z,colH,.16,GREEN,detail>1?10:6));
    for(let k=0;k<4;k++){
      const m=pose(0,0,0,k*Math.PI/2);
      const at=b=>Object.assign(b,{matrix:m.clone().multiply(b.matrix)});   // keep each box's own offset
      painted.push(at(box(S+.3,.5,.22,'#ffffff',0,base+colH-.1,S/2,0,uvBeam)));
      painted.push(at(box(S+.3,.16,.3,'#ffffff',0,base+colH+.4,S/2,0,uvRed)));
    }
    if(detail>0)painted.push(box(1.3,.42,.06,'#ffffff',0,base+colH-.62,S/2+.12,0,uvBoard));
    if(detail>0)plain.push(box(S-.3,.12,.12,'#7a2a20',0,base+.55,S/2),box(.12,.12,S-.3,'#7a2a20',S/2,base+.55,0),box(.12,.12,S-.3,'#7a2a20',-S/2,base+.55,0),box(S-.3,.12,.12,'#7a2a20',0,base+.55,-S/2));
    const r=roof({width:S,depth:S,eaveY:base+colH+.55,ridgeY:base+colH+2.7,overhang:.9,style:'wudian',ridgeLength:0,detail,upturn:.28,flare:.2,gableBoard:false});
    tileParts.push(...r.tiles);plain.push(...r.trim);
    plain.push(lathe([[.22,0],[.26,.12],[.14,.3],[.18,.5],[0,.75]],'#6e6e6a',0,base+colH+2.65,0,detail>1?10:6));
    g.add(ctx.merge(tileParts,ctx.material({map:tiles,roofTiles:1,snow:1})));
    g.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.4,flat:true})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    g.position.set(anchor.center.x,ctx.ground(anchor.center.x,anchor.center.z),anchor.center.z);
    return g;
  }
};
