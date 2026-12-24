import {box,prism,lathe,part,pose,planarUV} from '../lib/classical.js';
import {flatRoof,roofMaterial} from '../lib/roof.js';

// 新清华学堂 (2011, 关肇邺): a round auditorium drum clad in orange-red brick with a ring of deep-set
// diamond (rhombic) windows, a low flat roof, a gold-framed glazed entrance canopy on the west
// plaza, and the rectangular fly tower / stage block behind it (east). Plan from the OSM footprint
// (drum ≈ 42 m radius, stage block 46 × 77 m); 32.6 m is the published tower height; the drum at
// 17 m and the window ring are photo estimates.
// From New_Tsinghua_Xuetang_(20190709092306).jpg: the terracotta drum flares outward toward the top,
// a ring of tall dark-glazed diamonds sits between folded (zig-zag) panels, a continuous band of
// downward triangles runs at a third of the height, tall door slots at the base, and the west
// entrance is a deep bronze-gold rectangular frame around a glazed lobby.
// Round 28 (critique 30): a browner terracotta — '#a65a42' rendered orange in the sun.
const BRICK='#97523d',ROOF=0x7a7570,GOLD=0xc9a44a;
const BLOCK=[[-3.7,34.0],[-4.0,39.7],[30.6,39.7],[30.5,27.2],[41.5,27.3],[42.0,-37.7],[-3.7,-37.2]];

export default {
  id:'thu-new-xuetang',campus:'thu',replaces:['way/158112141'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),walls=[],plain=[];
    const R=41.5,drumH=17,cx=-1.5,cz=0,seg=detail>1?64:detail?40:24;
    const flare=1.6,drum=new T.CylinderGeometry(R+flare,R,drumH,seg,1,true);drum.translate(cx,drumH/2,cz);
    walls.push(part(drum,0xffffff));
    plain.push(part(new T.CylinderGeometry(R+flare+.15,R+flare+.15,.5,seg,1).translate(cx,drumH,cz),0x9c5440));
    // Roofs (critique 9 #11: blank grey discs and boxes): grey membrane decks with seams, parapet
    // copings and rooftop plant from lib/roof.js — the drum's ring roof round the raised
    // auditorium lid, the stage block's roof with its condenser rows, the fly tower's with its
    // lift head and a louvre band on the stage house (ESRI aerial; plant positions are the
    // shared estimate).
    const decks=[];
    const ringPoly=[],lidPoly=[];
    for(let i=0;i<seg;i++){const a=i/seg*Math.PI*2;ringPoly.push([cx+Math.cos(a)*(R+flare-.3),cz+Math.sin(a)*(R+flare-.3)]);lidPoly.push([cx+Math.cos(a)*R*.55,cz+Math.sin(a)*R*.55]);}
    {const r=flatRoof(ctx,ringPoly,drumH+.3,{holes:[lidPoly],parapet:0,heads:0,rows:detail?2:0,tank:false,seed:3});decks.push(...r.deck);plain.push(...r.plain);}
    plain.push(part(new T.CylinderGeometry(R*.55,R*.55,2.4,seg,1,true).translate(cx,drumH+.5,cz),0x8a8580));
    {const r=flatRoof(ctx,lidPoly,drumH+2.9,{parapet:.3,coping:'#8a8580',heads:0,rows:0,tank:false,drains:false});decks.push(...r.deck);plain.push(...r.plain);}
    // Stage block and fly tower.
    walls.push(prism(BLOCK,22,0xffffff,0,0,0));
    {const r=flatRoof(ctx,BLOCK,22,{parapet:.6,coping:'#9c5440',heads:1,rows:detail?3:0,seed:5,avoid:[[9,-23,39,11]]});decks.push(...r.deck);plain.push(...r.plain);}
    walls.push(box(30,32.6-22,34,0xffffff,24,22,-6));
    {const r=flatRoof(ctx,[[9,11],[39,11],[39,-23],[9,-23]],32.6,{parapet:.7,coping:'#9c5440',heads:1,rows:1,tank:false,seed:9});decks.push(...r.deck);plain.push(...r.plain);}
    if(detail>0){for(let i=0;i<6;i++)plain.push(box(.12,1.2,26,0x6a6560,39.2,27+i*.5,-6));   // stage-house louvre blades (east face)
      plain.push(box(.4,3.2,.4,0x6a6560,39.3,26.6,6.5),box(.4,3.2,.4,0x6a6560,39.3,26.6,-18.5));}
    // West entrance and plaza (reviewer round 4, Y3 b). The hall's floor stands above the road to
    // the west: two broad granite flights with a landing between climb to a stone terrace in front
    // of the door, and four brick pylons with dark steel cage lanterns stand in a row on the landing.
    // Esri World Imagery (2026-01): terrace from the wing's south wall (z ≈ -940) to z ≈ -890; its
    // west edge at x ≈ 1570; the flights at x 1565.5–1570 and 1557–1561.5 (each with its handrails
    // running east–west); the four pylons on the landing at (1564,-926), (1564.5,-914), (1565,-902),
    // (1565.5,-890), 12 m apart, each with a 14 m shadow. Photo tsinghua.edu.cn/info/1181/94400.htm:
    // ten risers below the landing and nine above; with the two people on the landing as scale the
    // flights rise ≈ 1.0 m and ≈ 0.9 m, the pylon shafts are ≈ 1.1 m square and ≈ 4.4 m tall, the
    // lanterns ≈ 1.4 m; the lobby under its pale gold frame is ≈ 2.3 people (≈ 3.9 m) high; the
    // flights turn the south-west corner in a curve and carry on along the south side. Not built:
    // the handrails.
    // South side (Y3, second pass). Five more pylons of the same design stand in a row along it:
    // four aerial captures of different dates (feet clear of the tree shadow in three) put
    // them at (1576,-880), (1588,-880.6), (1600,-881.2), (1612,-881.8), (1624,-882.4), ± 1-2 m,
    // 12 m apart = local x -82.9 + 12 i, z 41.9. In the same tiles the handrails of the upper
    // flight lie ≈ 10 m north of that row and those of the lower flight ≈ 4.5 m south of it, so
    // the south landing is wider than the west one (≈ 7.6 m, the pylons in it) and the lower
    // flight starts 3.6 m further out; bjd.com.cn's view from the south-west shows the same:
    // the pylons on the landing, a flight below them and one behind, the steps passing the
    // easternmost pylon. The flights therefore run on east to the terrace's end (x -29).
    const ex=cx-R,TH=1.9,LAND=1.0;
    plain.push(box(2.2,3.9,17,0x34403f,ex+.4,TH,cz));                                   // glazed lobby
    plain.push(box(1.8,1.1,20.4,GOLD,ex-.5,TH+3.9,cz));                                // deep gold frame
    for(const z of [-9.6,9.6])plain.push(box(1.8,3.9,1.2,GOLD,ex-.5,TH,cz+z));
    if(detail>0)for(let z=-7.5;z<=7.5;z+=3)plain.push(box(.5,3.9,.3,0x8a6f2e,ex-.6,TH,cz+z));
    if(detail>0)plain.push(box(.5,.3,17,0x8a6f2e,ex-.6,TH+2.6,cz),box(.1,2.6,15.6,0x56666a,ex-.25,TH,cz));   // transom + glass of the lobby doors
    {
      const X0=-87,X1=-40,Z0=-18.5,Z1=32.4,STEP=0x74706a;
      // One level of the stair: the terrace outline pushed out d metres to the west and south, the
      // south-west corner rounded with that radius.
      const level=(d,y,color,s=0)=>{
        const pts=[[-29,Z0],[-29,Z1+d+s]];
        for(let i=0;i<=6;i++){const a=Math.PI/2+i/6*Math.PI/2;pts.push([X0+Math.cos(a)*d,Z1+Math.sin(a)*(d+s)]);}
        pts.push([X0-d,Z0]);
        return prism(d>0?pts:[[X1,Z0],[X1,Z1],[X0,Z1],[X0,Z0]],y,color,0,0,0);
      };
      plain.push(level(0,TH,0x7c7872),box(X1+29,TH,Z1-Z0,0x7c7872,(X1-29)/2,0,(Z0+Z1)/2));   // terrace, carried on under the drum
      for(let i=1;i<9;i++)plain.push(level(4*i/9,TH-i*(TH-LAND)/9,STEP));               // upper flight, 9 risers
      plain.push(level(8,LAND,0x7c7872,3.6));                                           // landing, wider on the south
      for(let i=1;i<10;i++)plain.push(level(8+4.5*i/10,LAND-i*LAND/10,STEP,3.6));       // lower flight, 10 risers
      for(const [x,z] of [...[-4.7,7.3,19.3,31.3].map(z=>[-92.6,z]),...[0,1,2,3,4].map(i=>[-82.9+12*i,41.9])]){
        plain.push(box(1.1,4.4,1.1,BRICK,x,LAND,z),box(1.2,.12,1.2,0x2c2a28,x,LAND+4.4,z));
        if(detail>0){
          plain.push(box(.8,1.05,.8,0xd6dad4,x,LAND+4.6,z));
          for(const [w,y] of [[1.05,4.5],[1.25,5.15],[1.45,5.8]])for(const s of [-1,1])
            plain.push(box(w,.09,.09,0x2c2a28,x,LAND+y,z+s*w/2),box(.09,.09,w,0x2c2a28,x+s*w/2,LAND+y,z));
          for(const sx of [-1,1])for(const sz of [-1,1])plain.push(box(.09,1.4,.09,0x2c2a28,x+sx*.62,LAND+4.5,z+sz*.62));
        }else plain.push(box(1.3,1.35,1.3,0xb4b8b4,x,LAND+4.5,z));   // the far lantern in the mean tone of the pale glass and its dark cage (was dark grey: it changed colour between levels)
      }
    }
    // Diamond reveals in relief (round 28, critique 30): a light terracotta frame bar along each
    // edge of every diamond, standing ≈ 0.3 m off the drum, so the windows read as framed openings
    // and not as painted slits. Diamond: v .56-.85 of the drum, 2.4 m wide (as the map).
    if(detail>0){
      const bays=Math.round(2*Math.PI*R/6),rAt=y=>R+flare*y/drumH,yb=.56*drumH,yt=.85*drumH,ym=(yb+yt)/2;
      const P=(a,y)=>new T.Vector3(cx+Math.cos(a)*(rAt(y)+.05),y,cz+Math.sin(a)*(rAt(y)+.05));
      for(let k=0;k<bays;k++){
        const ac=(k+.5)/bays*Math.PI*2,d=1.2/rAt(ym);
        const v=[P(ac,yt),P(ac+d,ym),P(ac,yb),P(ac-d,ym)];
        for(let i=0;i<4;i++){
          const p1=v[i],p2=v[(i+1)%4],e=p2.clone().sub(p1),L=e.length();e.normalize();
          const mid=p1.clone().add(p2).multiplyScalar(.5),n=new T.Vector3(mid.x-cx,0,mid.z-cz).normalize(),b=new T.Vector3().crossVectors(n,e).normalize();
          const g=new T.BoxGeometry(L+.2,.16,.32);
          plain.push(part(g,0xb27c62,new T.Matrix4().makeBasis(e,b,n).setPosition(mid.addScaledVector(n,.1))));
        }
      }
    }
    // One tile = 6 m around × 17 m up; textures are flipY=false, so canvas row 0 = v 0 = ground.
    // Round 28 (critique 30: the diamonds read as black slits on flat orange). Measured off
    // New_Tsinghua_Xuetang_(20190709092306).jpg: the diamonds span v .56-.85, about 2:1 tall,
    // 2.4 m wide (two-fifths of a bay), glazed in green-grey glass that mirrors the sky in its upper half, with a central mullion, in
    // a reveal lit on its left/top edges and shaded on the right; folded panels between them; a
    // row of glazed downward triangles (two per bay) at v .27-.41; terracotta panel joints.
    const map=ctx.canvas(256,256,(c,w,h)=>{
      c.fillStyle=BRICK;c.fillRect(0,0,w,h);
      {let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const pw=w/4,ph=h/28;
        for(let j=0;j<28;j++)for(let i=0;i<4;i++){c.fillStyle=`rgba(${r()>.5?255:0},${r()>.5?200:0},${r()>.5?160:0},${(.02+r()*.035).toFixed(3)})`;c.fillRect(i*pw+((j%2)*pw/2),j*ph,pw,ph);}
        c.fillStyle='rgba(0,0,0,.09)';for(let j=0;j<28;j++)c.fillRect(0,j*ph,w,1);}
      const tri=(pts,fill)=>{c.fillStyle=fill;c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();c.fill();};
      // Folded panels of the upper ring: shade on the right of each fold line, light on the left.
      const y0=h*.53,y1=h*.88,ym=(y0+y1)/2;
      for(const ox of [0,w]){tri([[ox,y0],[ox+w/2,ym],[ox,y1]],'rgba(0,0,0,.10)');tri([[ox,y0],[ox-w/2,ym],[ox,y1]],'rgba(255,230,210,.05)');}
      const glassD=(pts,cx,top,bot)=>{
        const gr=c.createLinearGradient(0,top,0,bot);gr.addColorStop(0,'#26302f');gr.addColorStop(.5,'#3c4a48');gr.addColorStop(.62,'#7e8f8c');gr.addColorStop(1,'#a3b1ae');
        tri(pts,gr);
      };
      // Diamond: outer reveal (left/top lit, right shaded), then the glass, then the mullion.
      const dx=w*.2,dt=h*.56,db=h*.85,dm=(dt+db)/2,cx=w/2;
      tri([[cx,dt-h*.012],[cx+dx+w*.02,dm],[cx,db+h*.012]],'#5e3022');
      tri([[cx,dt-h*.012],[cx-dx-w*.02,dm],[cx,db+h*.012]],'#c09074');
      const ix=dx-w*.035;
      glassD([[cx,dt+h*.01],[cx+ix,dm],[cx,db-h*.01],[cx-ix,dm]],cx,dt,db);
      c.fillStyle='#b9b4a8';c.fillRect(cx-1,dt+h*.01,2,db-dt-h*.02);c.fillRect(cx-ix*.55,dm-1,ix*1.1,2);
      // Round 81 (front photos, 新清华学堂 west plaza): the lower ring is a deep sawtooth — folded
      // panels, two per bay, whose downward points run from under the diamond ring (v .50) to v .22,
      // lit on the left face and in shade on the right, so the drum reads as a zig-zag band from
      // the plaza and not as plain wall; the glazed triangles sit in the folds.
      for(let i=0;i<2;i++){const x=i*w/2+w/4,hw=w/4,t=h*.50,b2=h*.22;
        tri([[x-hw,t],[x,t],[x,b2]],'rgba(255,226,200,.09)');
        tri([[x,t],[x+hw,t],[x,b2]],'rgba(40,12,4,.24)');
        c.fillStyle='rgba(40,12,4,.30)';c.fillRect(x-hw,t-1,2*hw,h*.012);}
      // Row of glazed downward triangles, two per bay.
      for(let i=0;i<2;i++){const x=i*w/2+w/4,hw=w*.13,t=h*.41,b2=h*.27;
        tri([[x-hw-w*.015,t+h*.01],[x+hw+w*.015,t+h*.01],[x,b2-h*.012]],'#c09074');
        tri([[x+hw+w*.015,t+h*.01],[x+w*.012,t],[x,b2-h*.012]],'#5e3022');
        const gr=c.createLinearGradient(0,b2,0,t);gr.addColorStop(0,'#2a3433');gr.addColorStop(1,'#8b9a97');
        tri([[x-hw,t],[x+hw,t],[x,b2]],gr);c.fillStyle='#b9b4a8';c.fillRect(x-1,b2,2,t-b2);}
      // Tall door / window slots at the base, in pairs.
      for(const x of [w*.14,w*.32,w*.64,w*.82]){c.fillStyle='#4a261b';c.fillRect(x-w*.005,0,w*.1,h*.2);
        const gr=c.createLinearGradient(0,0,0,h*.19);gr.addColorStop(0,'#2a3234');gr.addColorStop(1,'#5f6d70');c.fillStyle=gr;c.fillRect(x+w*.005,0,w*.08,h*.19);}
      c.fillStyle='rgba(255,255,255,.08)';c.fillRect(0,h*.95,w,h*.05);
    });
    map.wrapS=map.wrapT=T.RepeatWrapping;
    const mesh=ctx.merge(walls,ctx.material({map,snow:.4,flat:true}));
    // Drum uvs: the cylinder's own u (0-1 around) scaled to ~43 bays; the block uses planar bays.
    const uv=mesh.geometry.attributes.uv,pos=mesh.geometry.attributes.position;
    for(let i=0;i<uv.count;i++){
      const x=pos.getX(i)-cx,z=pos.getZ(i)-cz,y=pos.getY(i);
      if(Math.hypot(x,z)>R-.5 && Math.hypot(x,z)<R+flare+.5 && y<drumH+.01)uv.setXY(i,Math.atan2(z,x)/(Math.PI*2)*Math.round(2*Math.PI*R/6),y/drumH);
      else uv.setXY(i,(x+z)/6,y/drumH);
    }
    // Unwrap the seam on the west (atan2 = ±π) so no triangle spans the whole texture.
    const bays=Math.round(2*Math.PI*R/6);
    for(let i=0;i<uv.count;i+=3){
      const u=[uv.getX(i),uv.getX(i+1),uv.getX(i+2)];
      if(Math.max(...u)-Math.min(...u)>bays/2)for(let k=0;k<3;k++)if(u[k]<0)uv.setX(i+k,u[k]+bays);
    }
    uv.needsUpdate=true;
    group.add(mesh,ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=3.0*Math.PI/180;
    return group;
  }
};
