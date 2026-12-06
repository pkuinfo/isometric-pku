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
const BRICK='#a65a42',ROOF=0x7a7570,GOLD=0xc9a44a;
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
    // West entrance: glazed lobby under a gold-framed canopy, on a wide stone plaza.
    const ex=cx-R;
    plain.push(box(2.2,5.6,17,0x2f3a40,ex+.4,0,cz));                                   // glazed lobby
    plain.push(box(1.8,1.3,20.4,GOLD,ex-.5,5.6,cz));                                  // deep gold frame
    for(const z of [-9.6,9.6])plain.push(box(1.8,5.6,1.2,GOLD,ex-.5,0,cz+z));
    if(detail>0)for(let z=-7.5;z<=7.5;z+=3)plain.push(box(.5,5.6,.3,0x8a6f2e,ex-.6,0,cz+z));
    plain.push(box(60,.25,40,0xb9ae9c,ex-28,0,cz));
    const map=ctx.canvas(256,128,(c,w,h)=>{
      // One tile = 6 m around × 17 m up; textures are flipY=false, so canvas row 0 = v 0 = ground.
      c.fillStyle=BRICK;c.fillRect(0,0,w,h);
      c.fillStyle='rgba(0,0,0,.06)';for(let y=0;y<h;y+=h/40)c.fillRect(0,y,w,1);
      const tri=(pts,fill)=>{c.fillStyle=fill;c.beginPath();c.moveTo(...pts[0]);for(const p of pts.slice(1))c.lineTo(...p);c.closePath();c.fill();};
      // Upper ring: folded panels (light/shade triangles) with a tall diamond window between.
      const y0=h*.50,y1=h*.86,ym=(y0+y1)/2;
      for(const ox of [0,w]){
        tri([[ox,y0],[ox+w/2,ym],[ox,y1]],'rgba(0,0,0,.12)');
        tri([[ox,y0],[ox-w/2,ym],[ox,y1]],'rgba(255,255,255,.06)');
      }
      tri([[w/2,y0],[w*.62,ym],[w/2,y1],[w*.38,ym]],'#c3b29f');
      tri([[w/2,y0+h*.015],[w*.6,ym],[w/2,y1-h*.015],[w*.4,ym]],'#2f3a40');
      // Band of downward triangles at a third of the height.
      for(let i=0;i<4;i++){const x=i*w/4;tri([[x+w*.02,h*.38],[x+w/4-w*.02,h*.38],[x+w/8,h*.30]],'#2f3a40');}
      // Tall door / window slots at the base.
      c.fillStyle='#2f3a40';c.fillRect(w*.18,0,w*.14,h*.2);c.fillRect(w*.68,0,w*.14,h*.2);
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
