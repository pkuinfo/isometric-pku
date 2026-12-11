// 北京大学西校门 (1926, 燕京大学校门; 2001 年全国重点文物保护单位 "未名湖燕园建筑" 组成部分)
// Classical three-bay vermilion gate: 歇山 grey-tile roof, 旋子彩画 beams, 斗拱, "北京大学" plaque,
// nailed red doors, lattice-window end bays on grey 槛墙, two Qing stone lions (bought 1924).
// Height "under 8 m" (北大文物页面); bay widths and depths are estimated from photos and the
// 25.5 m × 11 m voxel footprint (see $S/research/pku-landmarks.md). The gate faces west.
import {atlas,caihua,door,lattice,brick,granite,plaster,barrelTiles,eaveTiles,bracketBand,RED,STONE} from '../lib/paint.js';
import {box,cylinder,lathe,pose} from '../lib/geometry.js';
import {roof,bracketSet,column,platform,lion} from '../lib/timber.js';
import {rubble} from '../lib/facade.js';

// 匾额 with the 回纹 fret frame of the real plaque (wide brown-gold band, navy board, gold letters).
function fretPlaque(text){
  return (c,w,h)=>{
    const b=h*.18;
    c.fillStyle='#7a4a22';c.fillRect(0,0,w,h);
    c.strokeStyle='#d0a347';c.lineWidth=Math.max(1,b*.1);
    const step=b*.8;
    const key=(x,y,s)=>{c.beginPath();c.moveTo(x,y+s);c.lineTo(x,y);c.lineTo(x+s,y);c.lineTo(x+s,y+s*.75);c.lineTo(x+s*.3,y+s*.75);c.lineTo(x+s*.3,y+s*.35);c.lineTo(x+s*.65,y+s*.35);c.stroke();};
    for(let x=b*.1;x<w-step*.5;x+=step){key(x,b*.1,step*.8);key(x,h-b*.1-step*.8,step*.8);}
    for(let y=b;y<h-b-step*.5;y+=step){key(b*.1,y,step*.8);key(w-b*.1-step*.8,y,step*.8);}
    c.strokeStyle='#e2b65a';c.lineWidth=Math.max(1,b*.12);c.strokeRect(b*.04,b*.04,w-b*.08,h-b*.08);c.strokeRect(b*.96,b*.96,w-b*1.92,h-b*1.92);
    c.fillStyle='#1d2f6a';c.fillRect(b,b,w-2*b,h-2*b);
    c.fillStyle='#e0b24e';c.textAlign='center';c.textBaseline='middle';
    const size=Math.min((h-2*b)*.78,(w-2*b)/text.length*.9);
    c.font=`bold ${size}px "KaiTi","STKaiti","Kaiti SC","AR PL UKai CN","Noto Serif CJK SC",serif`;
    [...text].forEach((ch,i)=>c.fillText(ch,b+(w-2*b)*(i+.5)/text.length,h/2+size*.04));
  };
}

export default {
  id:'pku-west-gate',campus:'pku',replaces:['way/226703926'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    // Local frame: x along the facade (north→south), +z = front (west).
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=-Math.PI/2;

    const bays=[3.4,3.8,4.8,3.8,3.4],inner=bays.reduce((a,b)=>a+b,0); // 19.2 m between pier faces
    const pierW=1.6,gridW=inner+pierW,depth=4.8,colH=3.95,beamH=.55,bracketH=.55;
    const eaveY=.45+colH+beamH+bracketH,ridgeY=.45+7.45;
    const bounds=[];let x=-inner/2;for(const b of bays){bounds.push(x);x+=b;}bounds.push(x);

    const A=atlas(ctx,1024);
    const uvBeam=A.add('beam',1000,110,caihua(false));
    const uvBeamB=A.add('beamB',380,110,caihua(true,false));
    const uvBand=A.add('band',1000,60,bracketBand(50));
    const uvPlaque=A.add('plaque',440,200,fretPlaque('北京大学'));
    const uvDoor=A.add('door',200,330,door(7,5));
    const uvLattice=A.add('lattice',200,300,lattice(3,4));
    const uvBrick=A.add('brick',300,120,brick());
    const uvStone=A.add('stone',160,160,granite());
    const uvRed=A.add('red',120,120,plaster('#9a2a22'));
    const uvGrey=A.add('grey',120,120,plaster('#8a8c88'));
    const uvRubble=A.add('rubble',256,128,rubble);
    const tiles=ctx.canvas(128,512,c=>{
      const tile=barrelTiles(),eave=eaveTiles();
      for(let i=0;i<3;i++){c.save();c.translate(0,i*128);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);c.restore();}
      c.save();c.translate(0,384);c.beginPath();c.rect(0,0,128,128);c.clip();tile(c,128,128);
      c.translate(0,64);eave(c,128,64);c.restore();
    });
    tiles.repeat.set(1,1);

    const painted=[],plain=[];
    // 台基 platform with three steps on both sides of the passage bays.
    plain.push(...platform(gridW+2.4,depth+2.2,.45,0,0,0,STONE,3,['front','back']));
    // End piers: grey stone base, red plaster above, stone cap.
    for(const sx of [-1,1]){
      const px=sx*(inner/2+pierW/2);
      painted.push(box(pierW,1.3,2.0,'#ffffff',px,.45,0,0,uvBrick));
      painted.push(box(pierW,colH-1.3+beamH,1.9,'#ffffff',px,1.75,0,0,uvRed));
      plain.push(box(pierW+.3,.14,2.3,STONE,px,1.75-.14,0));
      // 短墙 wing wall beyond each pier with a tiled coping.
      painted.push(box(1.6,2.5,.55,'#ffffff',sx*(gridW/2+.8),.45,0,0,uvGrey));
      plain.push(box(1.8,.18,.8,'#4a4d4a',sx*(gridW/2+.8),2.95,0));
    }
    // Columns: two rows, at every bay boundary.
    for(const bx of bounds)for(const z of [depth/2,-depth/2])plain.push(...column(bx,.45,z,colH,.23,RED,detail>1?10:8));
    // Middle-plane infill: lattice end bays, nailed doors in the three passage bays.
    for(let i=0;i<bays.length;i++){
      const cx=(bounds[i]+bounds[i+1])/2,w=bays[i]-.46;
      if(i===0||i===4){
        painted.push(box(w,.9,.32,'#ffffff',cx,.45,0,0,uvBrick));   // 青砖 dado ≈ 0.9 m (photo)
        painted.push(box(w,colH-.9,.26,'#ffffff',cx,1.35,0,0,uvLattice));
        painted.push(box(w+.46,.3,.34,'#ffffff',cx,.45+colH-.3,0,0,uvRed));
      }else{
        const open=i===2,leaf=w/2-.04,leafH=colH-.5;
        plain.push(box(w+.46,.5,.34,'#7a2f24',cx,.45+leafH,0));
        for(const s of [-1,1]){
          const hinge=cx+s*w/2;
          const d=box(leaf,leafH,.1,'#ffffff',0,0,0,0,uvDoor);
          d.matrix=pose(hinge,.45,0,open?s*1.35:0).multiply(pose(-s*leaf/2,0,0));
          painted.push(d);
        }
        if(detail>0)for(const s of [-1,1])plain.push(lathe([[.3,0],[.3,.35],[.18,.4],[.22,.6],[.1,.62]],'#8d8d86',cx+s*(w/2-.2),.45,.32,8));
      }
    }
    // 额枋 painted beams on all four faces, then the bracket band, then the plaque.
    for(const z of [depth/2,-depth/2]){
      painted.push(box(gridW,beamH,.34,'#ffffff',0,.45+colH,z,0,uvBeam));
      painted.push(box(gridW+.2,bracketH,.5,'#ffffff',0,.45+colH+beamH,z,0,uvBand));
    }
    for(const sx of [-1,1]){
      painted.push(Object.assign(box(depth,beamH,.34,'#ffffff',0,0,0,0,uvBeamB),{matrix:pose(sx*(gridW/2),.45+colH,0,Math.PI/2)}));
      painted.push(Object.assign(box(depth-.2,bracketH,.5,'#ffffff',0,0,0,0,uvBand),{matrix:pose(sx*(gridW/2),.45+colH+beamH,0,Math.PI/2)}));
    }
    // Plaque on both faces (identical lettering inside and out). Close-up PekingUniversityGate.jpg
    // (Commons) scaled by the 4.8 m centre bay: ≈ 3.3 × 1.5 m, its top under the eave rafters so it
    // covers the bracket band, bottom ≈ 0.5 m below the beam, leaning slightly forward; a wide
    // brown-gold 回纹 fret frame (≈ 18 % of the height) round a navy board, gold cursive 北京大学
    // left to right, two small fret blocks under it. Earlier 2.7 × 1.15 m read as a band.
    for(const face of [1,-1]){
      const tilt=new T.Matrix4().makeRotationX(.12);      // local +z is the outer face on both sides
      const at=pose(0,.45+colH-.5,face*(depth/2+.36),face>0?0:Math.PI).multiply(tilt);
      painted.push(Object.assign(box(3.3,1.5,.16,'#ffffff',0,0,0,0,uvPlaque),{matrix:at}));
      for(const sx of [-1,1])painted.push(Object.assign(box(.28,.22,.24,'#ffffff',0,0,0,0,uvPlaque),{matrix:pose(sx*1.1,.45+colH-.68,face*(depth/2+.3),face>0?0:Math.PI)}));
    }
    // Campus boundary wall continuing north and south from the wing walls along 颐和园路: ≈ 2.6 m
    // 虎皮墙 rubble with a grey tiled coping (refs/pku-west-gate/West_Gate_of_Peking_University_HDR1.jpg;
    // length shown here is limited to the gate's surroundings, 30 m each side).
    for(const sx of [-1,1]){
      const x0=gridW/2+1.6,len=30;
      for(let k=0;k<5;k++){
        const cx=sx*(x0+(k+.5)*len/5);
        painted.push(box(len/5,2.6,.6,'#ffffff',cx,0,-.3,0,uvRubble));
      }
      plain.push(box(len,.22,.95,'#555856',sx*(x0+len/2),2.6,-.3));
      plain.push(box(len,.18,.35,'#474a48',sx*(x0+len/2),2.82,-.3));
    }
    if(detail>1){
      for(const z of [depth/2,-depth/2]){
        const sign=Math.sign(z);
        for(let bx=-gridW/2+.6;bx<=gridW/2-.5;bx+=1.15)plain.push(...bracketSet(bx,.45+colH+beamH,z+sign*.1,sign>0?0:Math.PI,'#2b5a8c'));
      }
      for(const sx of [-1,1])for(let bz=-depth/2+.6;bz<=depth/2-.5;bz+=1.15)plain.push(...bracketSet(sx*gridW/2+sx*.1,.45+colH+beamH,bz,sx>0?Math.PI/2:-Math.PI/2,'#2b5a8c'));
      // Lanterns under the central bay. U10: PekingUniversityGate.jpg shows hexagonal lanterns of pale
      // glass in dark frames hanging at the beam ends, not red palace lanterns — tone taken from it.
      for(const sx of [-1,1]){plain.push(cylinder(.26,.26,.42,'#c4c2b6',sx*1.3,eaveY-1.0,depth/2+.6,6));plain.push(cylinder(.05,.05,.5,'#3a2a1a',sx*1.3,eaveY-.58,depth/2+.6,4));}
    }
    const r=roof({width:gridW,depth,eaveY,ridgeY,overhang:1.35,style:'xieshan',detail,breakV:.42,upturn:.30,flare:.26,gableHalf:gridW/2-.3,rafterColor:'#9a3a2e',rafterCap:'#d2ad4c'});
    plain.push(...r.trim);
    // Stone lions on pedestals before the piers, facing west like the gate.
    for(const sx of [-1,1])plain.push(...lion(sx*(gridW/2+.1),.1,depth/2+3.2,0,detail,1.05,'#8d8d86',sx>0));

    group.add(ctx.merge(r.tiles,ctx.material({map:tiles,roofTiles:1,snow:1})));
    group.add(ctx.merge(painted,ctx.material({map:A.texture(),snow:.6,glow:.5,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    return group;
  },
};
