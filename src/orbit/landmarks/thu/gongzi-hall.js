import {atlas,caihua,lattice,plaster,barrelTiles,eaveTiles,bracketBand,RED,STONE} from '../lib/paint.js';
import {box,pose} from '../lib/geometry.js';
import {roof,column,platform,balustrade} from '../lib/timber.js';

// 工字厅 (Kangxi-era 工字殿 of 熙春园): two south-facing timber halls joined by a covered corridor,
// the "工" plan read straight from the OSM footprint (north hall 28 × 10 m, south hall 26 × 10 m,
// 8 m corridor). Grey 筒瓦 歇山 roofs (ridge at the 6.26 m map height), red columns with a verandah,
// grey 槛墙 under green lattice windows, 苏式彩画 beams. Bay widths and eave height are estimates.
const LAT=3.9*Math.PI/180;

export default {
  id:'thu-gongzi-hall',campus:'thu',replaces:['way/659826161'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=LAT;
    const A=atlas(ctx,512);
    const uvBeam=A.add('beam',500,60,caihua(false));
    const uvBand=A.add('band',500,30,bracketBand(40));
    const uvLattice=A.add('lattice',160,200,lattice(3,4,'#2d6e52'));
    const uvGrey=A.add('grey',80,80,plaster('#7b7b76'));
    const uvRed=A.add('red',80,80,plaster('#9a2a22'));
    const uvPlaque=A.add('plaque',256,72,(c,w,h)=>{
      c.fillStyle='#f0ece2';c.fillRect(0,0,w,h);c.strokeStyle='#3a2a1c';c.lineWidth=5;c.strokeRect(3,3,w-6,h-6);
      c.fillStyle='#1c1a18';c.font='bold '+Math.round(h*.62)+'px "Noto Serif CJK SC","AR PL UKai CN",serif';c.textAlign='center';c.textBaseline='middle';
      [...'华清木水'].forEach((ch,i)=>c.fillText(ch,w*(.14+i*.24),h*.54));   // 水木清华 read right→left
    });
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles(),eave=eaveTiles();
      for(let i=0;i<3;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,384);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.translate(0,64);eave(c,128,64);c.restore();
    });
    const painted=[],plain=[],tileParts=[];
    const base=.55,colH=3.3,beamH=.42,eaveY=base+colH+beamH+.18;
    // hall(cx,cz,width,depth): columns on a 5-bay grid, a 1.6 m verandah on the south (+z) side.
    // rear=true: the north hall's pond side is a second open front (水木清华 verandah, plaque).
    function hall(cx,cz,width,depth,ridgeY,rear=false){
      const bays=[width*.18,width*.2,width*.24,width*.2,width*.18];
      let x=cx-width/2;const bounds=[x];for(const b of bays){x+=b;bounds.push(x);}
      plain.push(...platform(width+1.4,depth+1.4,base,cx,0,cz,STONE,2,rear?['front','back']:['front']));
      const front=cz+depth/2,back=cz-depth/2;
      const face=(edge,s)=>{
        const wallZ=edge-s*1.6;
        for(const bx of bounds){
          plain.push(...column(bx,base,edge,colH,.2,RED,detail>1?10:8));
          plain.push(...column(bx,base,wallZ,colH,.2,RED,detail>1?10:8));
        }
        for(let i=0;i<5;i++){
          const bx=(bounds[i]+bounds[i+1])/2,w=bays[i]-.4;
          if(i===2 && s>0){painted.push(box(w,colH,.12,'#ffffff',bx,base,wallZ,0,uvRed));}
          else{
            painted.push(box(w,.9,.3,'#ffffff',bx,base,wallZ,0,uvGrey));
            painted.push(box(w,colH-.9-.3,.12,'#ffffff',bx,base+.9,wallZ,0,uvLattice));
          }
          painted.push(box(w+.4,.3,.3,'#ffffff',bx,base+colH-.3,wallZ,0,uvRed));
        }
        return wallZ;
      };
      const wallF=face(front,1);
      // Solid grey side walls (and back wall unless the rear is open) with a red frieze under the beam.
      if(rear){
        face(back,-1);
        // 水木清华 plaque: white board, black characters (right→left), on the rear 额枋 of the centre bay.
        painted.push(Object.assign(box(3.2,.9,.1,'#ffffff',0,0,0,0,uvPlaque),{matrix:pose(cx,base+colH-.95,back-.18,Math.PI)}));
      }else painted.push(box(width+.4,colH,.5,'#ffffff',cx,base,back+.25,0,uvGrey));
      const sideD=rear?depth-3.2:depth-1.6,sideZ=rear?cz:cz-.8;
      for(const s of [-1,1])painted.push(Object.assign(box(sideD,colH,.5,'#ffffff',0,0,0,0,uvGrey),{matrix:pose(cx+s*(width/2),base,sideZ,Math.PI/2)}));
      for(const z of [front,back])painted.push(box(width+.4,beamH,.3,'#ffffff',cx,base+colH,z,0,uvBeam),box(width+.5,.18,.4,'#ffffff',cx,base+colH+beamH,z,0,uvBand));
      for(const s of [-1,1]){
        painted.push(Object.assign(box(depth,beamH,.3,'#ffffff',0,0,0,0,uvBeam),{matrix:pose(cx+s*width/2,base+colH,cz,Math.PI/2)}));
        painted.push(Object.assign(box(depth,.18,.4,'#ffffff',0,0,0,0,uvBand),{matrix:pose(cx+s*width/2,base+colH+beamH,cz,Math.PI/2)}));
      }
      const r=roof({width,depth,eaveY,ridgeY,overhang:1.1,style:'xieshan',detail,breakV:.42,upturn:.25,flare:.22,gableHalf:width/2-.4});
      for(const p of r.tiles){p.matrix=pose(cx,0,cz).multiply(p.matrix||new T.Matrix4());tileParts.push(p);}
      for(const p of r.trim){p.matrix=pose(cx,0,cz).multiply(p.matrix||new T.Matrix4());plain.push(p);}
    }
    hall(-.4,-9.5,28,9.8,base+5.7,true);
    hall(1.3,9.2,26,10.4,base+5.7);
    // 穿堂 corridor: red columns both sides under a low 卷棚-like gable.
    plain.push(...platform(7.6,10,base,1.1,0,-.2,STONE,0,[]));
    for(const z of [-3.6,-1.2,1.2,3.6])for(const s of [-1,1])plain.push(...column(1.1+s*3.4,base,z,2.7,.17,RED,detail>1?10:8));
    for(const s of [-1,1])painted.push(Object.assign(box(8.4,.36,.26,'#ffffff',0,0,0,0,uvBeam),{matrix:pose(1.1+s*3.4,base+2.7,0,Math.PI/2)}));
    plain.push(...balustrade([1.1-3.4,-4.1],[1.1-3.4,4.1],base,detail,'#7a2f24'),...balustrade([1.1+3.4,-4.1],[1.1+3.4,4.1],base,detail,'#7a2f24'));
    const r=roof({width:9.6,depth:7.6,eaveY:base+2.7+.5,ridgeY:base+4.6,overhang:.8,style:'yingshan',detail,upturn:.05,flare:.05});
    const turn=pose(1.1,0,-.2,Math.PI/2);
    for(const p of r.tiles){p.matrix=turn.clone().multiply(p.matrix||new T.Matrix4());tileParts.push(p);}
    for(const p of r.trim){p.matrix=turn.clone().multiply(p.matrix||new T.Matrix4());plain.push(p);}
    group.add(ctx.merge(tileParts,ctx.material({map:tiles,roofTiles:1,snow:1})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,glow:.5,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
