import * as T from 'three';
import {part} from '../lib/geometry.js';
import {bayTexture,panel} from '../lib/massing.js';

// 清华大学艺术博物馆 (Mario Botta with CABR, 2012–2016). A 155 × 58 m bar clad in banded pink-beige
// stone; the map had it as an orange brick box with punched windows. Sources (all dated):
//   Enrico Cano's photographs on Botta's project page (archilovers.com/projects/239269, c. 2016):
//     east front, south-east oblique, south portico and pool, column row, south-west corner and the
//     west end of the south elevation;
//   the museum's own 建筑概况 page (artmuseum.tsinghua.edu.cn/aboutus/cgxx/jz, files of 2017-06-22):
//     aerial from the south-east with the whole south face, the roof and both east heads;
//   Commons: Beijing_Haidian_IMG_5966/5968/5969 (Bjoertvedt, 2017-07-16, from the north-east: the
//     north face has the same slot of boxes), 清華大學藝術博物館.jpg and 清華大學博物館.jpg (2016-11-30,
//     east front and south portico), 清華大學藝博館.jpg (2021-06-04) and Tsinghua_University_Art_
//     Museum_Huang_Rulun_Building (2024-07-07): south-west corner with the 黄如论馆 lettering;
//   ESRI World Imagery: roof outline, the slot between the east heads, 8 roof lights, plant grid.
// Plan = OSM way/451335313 (the slot between the heads is centred as in the aerial; OSM has it 3 m
// north). Read off the photos: 15 boxes on the south slot, pitch L/19 ≈ 8.1 m (the roof plant grid
// in the aerial has the same pitch), 17 m of solid wall west of the slot and 15 m east of it; the
// lower south wall ends under box 9, east of it round banded columns stand under the gaps.
// Heights are scaled from the photos: a 1.7 m adult by a column gives a 12.5 m soffit, and the soffit
// is 0.53 of the height in the frontal photo, so 24.4 m (CMAB 2023 gives 21.7 m).
// Estimates, no survey: the 4.5 m slot depth, the 7 m setback of the glazed ground floor, the slope of
// the glass roof between the heads. The north face is in no photo west of its first 5 boxes and
// columns: boxes and columns continue as on the south, its ground-floor wall is plain stone. No
// steps (the plaza is level in every photo). Left out: the 27 m round pool before the south portico.
// The OSM outline follows the roof in a tilted aerial and lies about 8 m south of the walls, so the
// pool's place on the ground is under the model's portico; the sculptures round the building too.
const L=155.15,D2=29.21,H=24.4,WT=11.7,SOF=12.5,BT=19.3,ST=20,P=8.1,BW=6.7,B0=20.1,REC=4.5,ZG=22.2,NZ=4.6;
// Courses under an overcast sky (Commons, 2024-07-07: mean (134,117,110)); in the map's sun they
// come out as in Cano's sunlit photos ((187,166,153) light course, (155,131,117) dark).
const LIGHT='#96857c',MID='#89786f',DARK='#786860';
const GLASS_FRAME='#23282c',ROOF=0x9c9a8e,RECESS=0x3a3531;
const TU=2.4,TV=1.14,GU=2.7,GV=4.2;                   // stone and glazing tiles, metres

export default {
  id:'thu-art-museum',campus:'thu',replaces:['way/451335313'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),stone=[],glazing=[],plain=[];
    const stoneMap=bayTexture(ctx,{bay:TU,storey:TV,px:detail>1?48:detail?28:14,draw(c,bw,bh){
      // Two 0.57 m periods: a light course over a middle and a darker one, joints staggered.
      for(let k=0;k<2;k++){
        const y=k*bh/2;
        c.fillStyle=DARK;c.fillRect(0,y,bw,.17);c.fillStyle=MID;c.fillRect(0,y+.17,bw,.17);c.fillStyle=LIGHT;c.fillRect(0,y+.34,bw,.23);
        if(detail>0){c.fillStyle='rgba(60,40,30,.14)';for(const [j,o] of [[0,.2],[.17,.8],[.34,.5]])for(let x=o+k*.3;x<bw+1.2;x+=1.2)c.fillRect(x%bw,y+j,.02,j>.3?.23:.17);}
      }
    }});
    const glassMap=bayTexture(ctx,{bay:GU,storey:GV,px:detail>1?24:12,draw(c,bw,bh){
      c.fillStyle='#34444e';c.fillRect(0,0,bw,bh);
      const sky=c.createLinearGradient(0,0,0,bh);sky.addColorStop(0,'rgba(20,26,30,.5)');sky.addColorStop(1,'rgba(120,150,165,.28)');c.fillStyle=sky;c.fillRect(0,0,bw,bh);
      c.fillStyle=GLASS_FRAME;c.fillRect(0,0,.09,bh);c.fillRect(0,0,bw,.09);c.fillRect(0,bh/2,bw,.06);
    }});
    // Axis-aligned box in building coordinates (x from the west end, z south of the long axis).
    // sides: letters of the faces to build (s n e w t); soffits never face the camera.
    const quad=(list,a,b,c,d,ua,ub,va,vb,color=0xffffff)=>{
      const geo=new T.BufferGeometry();
      geo.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c,...a,...c,...d],3));
      geo.setAttribute('uv',new T.Float32BufferAttribute([ua,va,ub,va,ub,vb,ua,va,ub,vb,ua,vb],2));
      geo.computeVertexNormals();list.push(part(geo,color));
    };
    const X=x=>x-L/2;
    const block=(list,x0,x1,z0,z1,y0,y1,sides='snew',su=TU,sv=TV,color)=>{
      const a=X(x0),b=X(x1);
      if(sides.includes('s'))quad(list,[a,y0,z1],[b,y0,z1],[b,y1,z1],[a,y1,z1],x0/su,x1/su,y0/sv,y1/sv,color);
      if(sides.includes('n'))quad(list,[b,y0,z0],[a,y0,z0],[a,y1,z0],[b,y1,z0],x1/su,x0/su,y0/sv,y1/sv,color);
      if(sides.includes('e'))quad(list,[b,y0,z1],[b,y0,z0],[b,y1,z0],[b,y1,z1],z1/su,z0/su,y0/sv,y1/sv,color);
      if(sides.includes('w'))quad(list,[a,y0,z0],[a,y0,z1],[a,y1,z1],[a,y1,z0],z0/su,z1/su,y0/sv,y1/sv,color);
      if(sides.includes('t'))quad(list,[a,y1,z1],[b,y1,z1],[b,y1,z0],[a,y1,z0],x0/su,x1/su,z1/sv,z0/sv,color);
    };
    const flat=(x0,x1,z0,z1,y0,y1,color,sides='snewt')=>block(plain,x0,x1,z0,z1,y0,y1,sides,1,1,color);
    const glass=(x0,x1,z0,z1,y0,y1,sides)=>block(glazing,x0,x1,z0,z1,y0,y1,sides,GU,GV);

    // Top band, with the slot between the east heads; roof deck inside a stone parapet.
    block(stone,0,110.6,-D2,D2,ST,H,'snwt');block(stone,110.6,110.6,-NZ,NZ,ST,H,'e');
    block(stone,110.6,L,NZ,D2,ST,H,'snet');block(stone,110.6,L,-D2,-NZ,ST,H,'snet');
    flat(.7,110.6,-D2+.7,D2-.7,H,H+.06,ROOF);flat(110.6,L-.7,NZ+.7,D2-.7,H,H+.06,ROOF);flat(110.6,L-.7,-D2+.7,-NZ-.7,H,H+.06,ROOF);
    // West head over the recessed glazed west end; the lower stone body with the slot floor on top.
    block(stone,0,19.1,-D2,D2,WT,ST,'snew');
    block(stone,11.8,84.5,-D2,D2,0,WT,'snewt');
    glass(5,11.8,-D2+3,D2-3,0,WT,'snw');
    block(stone,8.3,11.8,D2-3,D2,0,6,'swt');
    flat(20.9,35.9,D2,D2+.04,0,4.1,0x1c1b1a,'sew');                      // south door (13.5 × 4 m opening)
    // Recessed upper storeys behind the boxes (in shadow in every photo), split by the slot.
    flat(19.1,110.6,-D2+REC,D2-REC,WT,ST,RECESS,'sn');
    flat(110.6,140.3,NZ,D2-REC,WT,ST,RECESS,'sn');flat(110.6,140.3,-D2+REC,-NZ,WT,ST,RECESS,'sn');flat(140.3,151.5,-D2+REC,-D2+REC,SOF,ST,RECESS,'n');
    // East heads on columns: the south one solid for 15 m, the north one slotted up to its corner.
    block(stone,140.3,L,NZ,D2,SOF,ST,'snew');
    block(stone,140.3,L,-D2+REC,-NZ,SOF,ST,'se');block(stone,151.5,L,-D2,-D2+REC,SOF,ST,'nwe');
    // The boxes: 15 in the south slot, 16 in the north one.
    for(let k=0;k<16;k++){
      const x=B0+P*k;
      if(k<15)block(stone,x,x+BW,D2-REC,D2,SOF,BT,'sewt');
      block(stone,x,x+BW,-D2,-D2+REC,SOF,BT,'newt');
    }
    // Ground floor east of the stone body, set back behind the columns: glazing, a stone block,
    // the glazed hall one sees through, two stone cores with the entrance screen between them.
    glass(84.5,100.5,-ZG,ZG,0,SOF,'sn');
    block(stone,100.5,110,-ZG,ZG,0,SOF,'sne');
    glass(110,130,-ZG+1,ZG-1,0,SOF,'sne');
    block(stone,130,138.5,6,ZG,0,SOF,'snew');block(stone,130,138.5,-ZG,-6,0,SOF,'snew');
    glass(133.9,134,-6,6,0,SOF,'e');
    // Glass roof rising from the bridge between the heads, and the bridge.
    quad(glazing,[X(146.5),14,NZ],[X(146.5),14,-NZ],[X(110.6),ST,-NZ],[X(110.6),ST,NZ],0,2*NZ/GU,0,37/GV);
    glass(146.5,150.5,-NZ,NZ,9.4,14,'ew');flat(146.5,150.5,-NZ,NZ,14,14.15,0x2a2e31,'ewt');
    // Columns: banded drums 1.44 m across, dark steel stubs up to the soffit.
    const seg=detail>1?16:detail?12:8;
    const column=(x,z)=>{
      const drum=new T.CylinderGeometry(.72,.72,10.4,seg,1,true);drum.translate(X(x),5.2,z);
      const uv=drum.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*4.52/TU,uv.getY(i)*10.4/TV);
      stone.push(part(drum,0xffffff));
      const stub=new T.CylinderGeometry(.3,.3,SOF-10.4,6,1,true);stub.translate(X(x),(SOF+10.4)/2,z);
      plain.push(part(stub,0x34363a));
    };
    for(let k=9;k<=16;k++){column(B0+P*k-.7,D2-1.6);column(B0+P*k-.7,-D2+1.6);}
    column(149,7.6);column(149,-7.6);
    // Roof (aerial): 8 roof lights on every fourth bay, rows of plant on the 8.1 m grid.
    for(let k=-1;k<16;k++){
      const x=B0+BW/2+P*k;
      for(const z of [-22,-13,-4,4,13,22]){
        if(Math.abs(z)<5 && x>108)continue;
        if(Math.abs(z)===13 && k%4===2)continue;
        flat(x-1.5,x+1.5,z-2.1,z+2.1,H+.06,H+1.8,0xa4a7a6);
      }
      if(k%4===2)for(const z of [-12.5,12.5]){flat(x-4.1,x+4.1,z-4.1,z+4.1,H+.06,H+1.1,0xdcdedc,'snew');flat(x-3.9,x+3.9,z-3.9,z+3.9,H+1.1,H+1.12,0xc3ced4,'t');}
    }
    g.add(ctx.merge(stone,ctx.material({map:stoneMap,snow:.3,glow:0,fill:.6})));
    g.add(ctx.merge(glazing,ctx.material({map:glassMap,snow:.2,glow:0})));
    g.add(ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    // Lettering (stainless letters on the stone): south face west end, and the two east heads.
    if(detail>0){
      const px=detail>1?64:36,ink='#e3e1dc',sans='"Noto Sans CJK SC","Noto Sans SC","Source Han Sans SC",sans-serif';
      const sign=(w,h,draw)=>{const t=ctx.canvas(Math.round(w*px),Math.round(h*px),(c,cw,ch)=>{c.clearRect(0,0,cw,ch);c.scale(cw/w,ch/h);c.fillStyle=ink;c.textBaseline='middle';draw(c);});t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t;};
      const put=(tex,p)=>g.add(ctx.merge([p],ctx.material({map:tex,alphaTest:.45,snow:0,glow:0})));
      const name=(c,x,y)=>{c.font=`bold .95px ${sans}`;c.textAlign='left';c.fillText('清华大学艺术博物馆',x,y);c.font=`bold .36px ${sans}`;c.fillText('TSINGHUA UNIVERSITY ART MUSEUM',x+.05,y+.82);};
      const tam=(c,x,y)=>{c.font=`900 1.5px ${sans}`;c.textAlign='left';c.fillText('TAM',x,y);};
      put(sign(13.4,2.4,c=>{tam(c,.1,.85);name(c,4.1,.75);}),panel(13.4,2.4,X(2.6+6.7),20.9,D2+.06));
      put(sign(4.4,1.5,c=>{c.font=`bold .8px ${sans}`;c.textAlign='left';c.fillText('黄如论馆',.1,.5);c.font=`bold .3px ${sans}`;c.fillText('HUANG RULUN BUILDING',.12,1.15);}),panel(4.4,1.5,X(9.2+2.2),19.2,D2+.06));
      put(sign(4.6,1.9,c=>tam(c,.1,.95)),panel(4.6,1.9,X(L)+.06,20.2,10.6,Math.PI/2));
      put(sign(9.2,2.2,c=>name(c,.1,.7)),panel(9.2,2.2,X(L)+.06,20,-11.8,Math.PI/2));
    }
    g.position.set(anchor.center.x-.14,anchor.ground,anchor.center.z-.01);
    g.rotation.y=1.769*Math.PI/180;
    return g;
  }
};
