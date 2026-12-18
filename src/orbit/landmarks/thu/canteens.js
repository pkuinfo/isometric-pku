import * as T from 'three';
import {box,cylinder,part,pose} from '../lib/geometry.js';
import {walls,cap,coping,offset,bayTexture,glass,brickFill,signTexture,panel,rect} from '../lib/massing.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
// Roofs: shared membrane deck + plant (lib/roof.js). The ESRI aerials show rows of solar water
// heaters on 紫荆园 and 桃李园 and a plant deck on 清芬园 (critique 5 #1).

// Three everyday canteens rebuilt on their OSM outlines; photos are the official thumbnails on
// tsinghua.edu.cn/ysfwzx/info/1004/1007.htm (floors, areas, years from the same page) plus the
// ESRI aerial for roofs and entrances. Window bands, storey heights and tower positions are
// estimates. Each module below shares the helpers here.

// 紫荆园 (5 floors incl. basement, 11 671 m², NE campus in the 紫荆 dorm area): white building whose
// south front is a sweeping curve of continuous glass ribbon windows between white spandrels, with
// the taller entrance tower in the middle of the curve (see below).
export const zijingyuan={
  id:'thu-zijingyuan',campus:'thu',replaces:['way/79696970'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],plain=[];
    const P=[[-35.7,-23.2],[-35.4,-10.6],[-29.5,-10.9],[-29.0,.3],[-20.6,13.5],[-6.9,19.4],[12.4,18.3],[25.4,9.0],[30.0,-1.9],[30.7,-13.6],[35.7,-13.8],[35.3,-26.1]];
    const H=16.4;
    const map=bayTexture(ctx,{bay:3,storey:4,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#eceae4';c.fillRect(0,0,bw,bh);
      glass(c,0,1.05,bw,2.45,{cols:2,rows:1,frame:'#d8dbdc',bar:.06,color:'rgba(70,96,112,.5)'});
      c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,3.5,bw,.05);
    }});
    wall.push(walls(P,0,H,{bay:3,storey:4,v0:.4}));
    plain.push(...coping(P,H,.6,0xeeece6,.2));
    const decks=[deck(P,H)];
    plain.push(...gear(P,H,{detail,seed:4,solar:true,heads:1,avoid:[[-30,0,-20,12],[-16,-16,10,-12],[-7,11,13,26]]}));
    // Entrance tower (reviewer round 4, Y5). Photo: zhihu 479775888 (THAD's own picture of the south
    // front). In the middle of the curve stands a tower taller than the wings: two pale stone piers,
    // one window per floor, either side of a glazed strip crossed by white floor bands with a white
    // disc at its head; a dark two-storey glazed entrance at its foot under 紫荆园 in gold letters;
    // the piers run on above the strip as two square heads (their tops are cut off by the photo:
    // drawn 3 m, the part that shows). The Esri aerial has the block on the curve's axis, ≈ 19 m
    // wide, standing a few metres proud of the arc: the place and width of the low white lobby box
    // drawn here before. Height 22.5 m: the tower's cornice stands ≈ 1.3–1.4 × the wings' roof line
    // in the photo (16.4 m here), ± 1.5 m. The grey tower at the west end of the curve is gone: the
    // aerial shows a flat roof there and the photo no tower on either wing.
    {
      const TW=19,TH=22.5,TX=3.2,ZF=25.2,ZB=12,PW=5.5,HEAD=3,STONE=0xa9a59c;
      plain.push(box(TW,TH,ZF-ZB,STONE,TX,0,(ZF+ZB)/2),box(TW+.3,.35,ZF-ZB+.3,0xb6b2a9,TX,TH,(ZF+ZB)/2));
      for(const s of [-1,1])plain.push(box(PW,HEAD,PW,STONE,TX+s*(TW-PW)/2,TH+.35,ZF-PW/2),box(PW+.25,.3,PW+.25,0xb6b2a9,TX+s*(TW-PW)/2,TH+.35+HEAD,ZF-PW/2));
      plain.push(box(13,.3,4.4,0xb9b6ae,TX,0,ZF+2.2),box(14.2,.15,5.0,0xb0ada5,TX,0,ZF+2.5));   // entrance platform, two risers
      const px=detail>1?36:detail?22:10;
      const front=ctx.canvas(Math.round(TW*px),Math.round(TH*px),(c,w,h)=>{
        c.scale(w/TW,h/TH);
        c.fillStyle='#a9a59c';c.fillRect(0,0,TW,TH);
        c.fillStyle='rgba(0,0,0,.05)';for(let y=0;y<TH;y+=.6)c.fillRect(0,y,TW,.03);
        const G0=PW,GW=TW-2*PW,rows=9,st=(TH-1.2)/rows;
        // Pier windows, one per floor (dark frames, violet-grey glass).
        for(const x of [PW/2,TW-PW/2])for(let k=0;k<rows;k++)glass(c,x-.85,1.1+k*st+.2,1.7,st*.6,{cols:2,rows:2,frame:'#33363b',bar:.07,color:'rgba(70,74,104,.75)'});
        // Glazed strip: blue glass, a white band at every floor, a white centre mullion, the disc.
        const gr=c.createLinearGradient(0,6.4,0,TH);gr.addColorStop(0,'#3f7fa6');gr.addColorStop(1,'#56a2cc');c.fillStyle=gr;c.fillRect(G0,6.4,GW,TH-6.9);
        c.fillStyle='#f0eee8';
        for(let k=3;k<rows;k++)c.fillRect(G0-.15,1.1+k*st-.28,GW+.3,.5);
        c.fillRect(G0+GW/2-.12,6.4,.24,TH-6.9);c.fillRect(G0-.15,TH-.6,GW+.3,.6);
        c.beginPath();c.arc(G0+GW/2,TH-2.55,1.25,0,7);c.fill();
        // Entrance: dark glazing two storeys high with slim mullions and a transom.
        c.fillStyle='#1d2a33';c.fillRect(G0-.6,0,GW+1.2,6.4);
        c.fillStyle='rgba(120,160,180,.25)';c.fillRect(G0-.6,3.3,GW+1.2,3.1);
        c.fillStyle='#3a4046';for(let x=G0-.6;x<=G0+GW+.61;x+=(GW+1.2)/8)c.fillRect(x-.04,0,.08,6.4);c.fillRect(G0-.6,3.2,GW+1.2,.14);
        // 紫荆园 in gold over the door.
        c.save();c.translate(G0+GW/2,7.35);c.scale(.01,-.01);c.fillStyle='#d9a437';c.textAlign='center';c.textBaseline='middle';
        c.font='bold 135px "Noto Sans CJK SC","Noto Sans SC",sans-serif';
        [...'紫荆园'].forEach((ch,i)=>c.fillText(ch,(i-1)*175,0));c.restore();
      });
      const pg=new T.PlaneGeometry(TW,TH);pg.translate(TX,TH/2,ZF+.05);
      g.add(ctx.merge([{geometry:pg,color:0xffffff}],ctx.material({map:front,flat:true,snow:.2,glow:.8})));
    }
    // Rooftop vents (2 m boxes) on every level: level 2 alone had them, so they popped in at
    // 201 → 161 m (critique c59 #7).
    for(let i=0;i<6;i++)plain.push(box(2.2,1.0,1.4,0xb9bcbc,-12+i*4,H,-14));
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};

// 桃李园 (2004, 4 floors incl. basement, 9 696 m², between 紫荆 and the teaching area). From the
// Commons photo (Taoliyuan Restaurant of Tsinghua University.JPG, critique-6 ref): a curved volume
// of pale grey ceramic tile (lit ≈ #c9cbc7) with continuous dark ribbon glazing on every floor
// under white horizontal slit bands and a white curved eave; at the apex of the curve the
// entrance — a recessed glass field carrying the giant white circle with a "Y" mullion over a
// white grid, between two square grey tile stair towers rising above the eave; red lanterns
// and 桃李园 over the doors; a straight back. Tower size/height, the circle (Ø ≈ 9 m) and the
// apex position (the point of the OSM outline farthest from the back wall) are photo estimates.
export const taoliyuan={
  id:'thu-taoliyuan',campus:'thu',replaces:['way/79696971'],
  build(ctx){
    const {THREE,detail,anchor}=ctx,g=new T.Group(),wall=[],plain=[],sign=[];
    const P=[[-33.6,20.6],[-23.3,28.9],[-20.1,25.3],[-13.2,29.4],[-3.5,32.9],[8.6,33.3],[16.9,28.4],[23.3,32.4],[33.6,19.6],[29.1,16.3],[32.6,6.1],[31.5,-3.8],[26.0,-15.0],[17.9,-20.8],[21.3,-25.2],[10.7,-33.3]];
    const H=13.2;
    const map=bayTexture(ctx,{bay:3,storey:4.2,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#9c9e9a';c.fillRect(0,0,bw,bh);   // lit ≈ #c9cbc7 after the scene light
      c.fillStyle='rgba(0,0,0,.07)';for(let y=0;y<bh;y+=.6)c.fillRect(0,y,bw,.03);for(let x=0;x<bw;x+=.6)c.fillRect(x,0,.03,bh);   // tile joints
      glass(c,0,.9,bw,2.0,{cols:3,rows:1,frame:'#8e9294',bar:.05,color:'rgba(44,54,62,.6)'});
      c.fillStyle='#eeece6';for(let y=3.1;y<4.0;y+=.3)c.fillRect(0,y,bw,.14);   // white slit bands
    }});
    wall.push(walls(P,0,H,{bay:3,storey:4.2,v0:.2}));
    plain.push(...coping(P,H,.5,0xeeece6,.35));
    const decks=[deck(P,H)];
    plain.push(...gear(P,H,{detail,seed:5,solar:true,heads:0,avoid:[[14,12,38,36]]}));
    // Entrance at the apex of the curve: two grey tile stair towers (7 × 7 m, 18 m) flanking a
    // recessed glass field 10 m wide and 12.6 m high that carries the white circle + "Y" and grid.
    const C=[28.3,25.6],N=[.77,.63],TG=[-.63,.77],ry=Math.atan2(N[0],N[1]);
    for(const s of [-1,1]){
      const x=C[0]+TG[0]*s*8.5+N[0]*.7,z=C[1]+TG[1]*s*8.5+N[1]*.7;   // a little proud of the curve, so the field stays in view from the side
      plain.push(box(7,18,7,0x7e807d,x,0,z,ry),box(7.3,.4,7.3,0xeeece6,x,18,z,ry));
      if(detail>0)for(let f=1;f<4;f++)plain.push(Object.assign(box(1.1,1.4,.1,0x3a4650,0,0,0),{matrix:pose(x,1.2+f*4.2,z,ry).multiply(pose(0,0,3.52))}));
    }
    {
      const field=ctx.canvas(256,320,(c,w,h)=>{
        c.clearRect(0,0,w,h);c.fillStyle='rgba(40,52,62,.55)';c.fillRect(0,0,w,h);
        c.strokeStyle='#eeece6';c.lineCap='butt';
        // Circle with the Y, then the grid of white mullions below it (photo: 2 × 4 panels).
        const cx=w/2,cy=h*.3,r=w*.4;
        c.lineWidth=w*.055;c.beginPath();c.arc(cx,cy,r,0,Math.PI*2);c.stroke();
        c.lineWidth=w*.05;c.beginPath();c.moveTo(cx,cy+r);c.lineTo(cx,cy+r*.12);c.lineTo(cx-r*.72,cy-r*.68);c.moveTo(cx,cy+r*.12);c.lineTo(cx+r*.72,cy-r*.68);c.stroke();
        c.lineWidth=w*.04;c.beginPath();for(const fx of [.28,.5,.72]){c.moveTo(w*fx,cy+r*.6);c.lineTo(w*fx,h);}
        for(const fy of [.58,.7,.82,.94]){c.moveTo(w*.14,h*fy);c.lineTo(w*.86,h*fy);}c.stroke();
        c.fillStyle='rgba(20,24,28,.8)';c.fillRect(w*.3,h*.9,w*.4,h*.1);   // doors
        c.fillStyle='#d8262a';for(const fx of [.36,.64]){c.beginPath();c.arc(w*fx,h*.86,w*.025,0,7);c.fill();}   // lanterns
      });
      const p=panel(10,12.6,0,0,0,ry);p.matrix=pose(C[0]+N[0]*.6,0,C[1]+N[1]*.6);   // just proud of the wall line
      g.add(ctx.merge([p],ctx.material({map:field,snow:0,glow:.9})));
      plain.push(box(10.6,.5,2.6,0xeeece6,C[0]+N[0]*1.0,12.6,C[1]+N[1]*1.0,ry));   // eave over the field
      if(detail>0)for(let i=0;i<4;i++)plain.push(box(11,.15,.5,0xb3b0a8,C[0]+N[0]*(2.2+i*.5),(3-i)*.15,C[1]+N[1]*(2.2+i*.5),ry));   // steps
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};

// 清芬园 (rebuilt 2015 on the 1957 七食堂 site, 4 floors, SE of the 学堂路 / 至善路 crossing):
// warm red brick with pierced (perforated) brick screen panels, dark glazing, a glazed ground floor
// with the name 清芬园 on the brick over the west entrance, and a dark-grey sloped roof rim round a
// flat plant deck (aerial). The OSM spike at the north end (a covered link) is left out.
export const qingfenyuan={
  id:'thu-qingfenyuan',campus:'thu',replaces:['way/544328791'],
  build(ctx){
    const {detail,anchor}=ctx,g=new T.Group(),wall=[],plain=[];
    const P=[[-23.0,-20.2],[11.3,-19.5],[16.1,-19.7],[17.1,9.6],[21.6,9.5],[23.1,39.6],[8.9,40.5],[9.3,47.2],[-7.9,48.0],[-8.1,44.2],[-19.6,44.9]];
    const H=15.4,BR={colors:['#a85a3c','#9e5235','#b26445','#97492f'],mortar:'#b99c88'};
    const map=bayTexture(ctx,{bay:3.6,storey:H,px:detail>1?36:18,draw(c,bw,bh){
      brickFill(c,0,0,bw,bh,{...BR,course:detail>1?.1:.2});
      glass(c,.1,0,bw-.2,4.0,{cols:2,rows:1,frame:'#2a2a2a',bar:.08,color:'rgba(40,46,50,.6)'});
      for(let k=0;k<3;k++){
        const y=4.6+k*3.6;
        if(k%2===0){glass(c,.5,y,1.3,2.4,{cols:1,rows:2,frame:'#2a2a2a',bar:.05});
          c.fillStyle='rgba(30,22,18,.55)';for(let yy=y;yy<y+2.6;yy+=.24)for(let xx=2.0+((yy*4|0)%2)*.12;xx<bw-.2;xx+=.24)c.fillRect(xx,yy,.12,.1);}
        else{glass(c,1.8,y,1.3,2.4,{cols:1,rows:2,frame:'#2a2a2a',bar:.05});
          c.fillStyle='rgba(30,22,18,.55)';for(let yy=y;yy<y+2.6;yy+=.24)for(let xx=.2+((yy*4|0)%2)*.12;xx<1.6;xx+=.24)c.fillRect(xx,yy,.12,.1);}
      }
    }});
    wall.push(walls(P,0,H,{bay:3.6,storey:H}));
    const lo=offset(P,.3),hi=offset(P,-2.2);
    plain.push(...rim(lo,hi,H,H+1.6,0x4d5052),walls(lo,H-.2,H,{color:0x4d5052}));
    const decks=[deck(hi,H+1.6)];
    plain.push(...gear(hi,H+1.6,{detail,seed:6,heads:1,drains:false}));
    if(detail>0){
      const s=signTexture(ctx,{text:'清芬园',ink:'#f4f1ea',px:96});
      const p=panel(5.4,1.8,0,0,0,-Math.PI/2);p.matrix=pose(-22.95,5.2,-14);
      g.add(ctx.merge([p],ctx.material({map:s,alphaTest:.5,snow:0})));
      // Entrance (round 28, critique 30; refs/thu-canteen/qingfenyuan.png): a dark steel portal
      // — a deep canopy slab on two slim posts — over a recessed set of dark-framed glass doors,
      // with the name on the brick above. Sizes are photo estimates.
      plain.push(box(3.4,.5,8.6,0x2e2f30,-24.55,4.0,-14));                                   // canopy slab
      for(const z of [-18.1,-9.9])plain.push(box(.3,4.0,.3,0x2e2f30,-26.05,0,z));            // posts
      plain.push(box(.2,3.6,6.2,0x1d2124,-22.75,0,-14),box(.3,.25,6.6,0x3c3f41,-22.8,3.6,-14)); // doors + transom bar
      for(let z=-16.5;z<=-11.4;z+=1.25)plain.push(box(.1,3.6,.09,0x6c7073,-22.9,0,z));        // door mullions
      plain.push(box(3.6,.12,8.8,0x8a8a86,-24.6,0,-14));                                      // threshold apron
    }
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})),ctx.merge(plain,ctx.material({snow:.9,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};
// Sloped band from an outer ring (y0) to an inner ring (y1).
function rim(outer,inner,y0,y1,color){
  const pos=[],s=Math.sign(outer.reduce((a,[x,z],i)=>{const [x2,z2]=outer[(i+1)%outer.length];return a+x*z2-x2*z;},0))||1;
  for(let i=0;i<outer.length;i++){
    const j=(i+1)%outer.length,a=[outer[i][0],y0,outer[i][1]],b=[outer[j][0],y0,outer[j][1]],c=[inner[j][0],y1,inner[j][1]],d=[inner[i][0],y1,inner[i][1]];
    for(const p of s>0?[a,c,b,a,d,c]:[a,b,c,a,c,d])pos.push(...p);
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  return [part(g,color)];
}
