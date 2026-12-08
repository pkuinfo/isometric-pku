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
// south front is a sweeping curve of continuous glass ribbon windows between white spandrels, a
// taller grey stair/lift tower, and a projecting glazed entrance block on the curve.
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
    plain.push(...gear(P,H,{detail,seed:4,solar:true,heads:1,avoid:[[-30,0,-20,12],[-16,-16,10,-12]]}));
    // Entrance block on the curve: glazed two-storey lobby under a white frame.
    plain.push(box(19,8.4,6.8,0xeeece6,2.8,0,21.8),box(17,7.6,.2,0x5f7a88,2.8,.2,25.25),box(21,.5,8,0xeeece6,2.8,8.4,22));
    if(detail>0)for(let x=-5.2;x<=10.8;x+=2)plain.push(box(.08,7.6,.1,0xd8dbdc,x,.2,25.38));
    // Name over the entrance (critique 5 #5): red characters on the white frame — placement and
    // size (1.3 m) are estimates, the official thumbnail does not show the entrance.
    if(detail>0){
      const s=signTexture(ctx,{text:'紫荆园',ink:'#c8262b',px:detail>1?96:48});
      g.add(ctx.merge([panel(5.2,1.75,2.8,8.55,26.05)],ctx.material({map:s,alphaTest:.5,snow:0})));
    }
    // Grey tower rising above the roof at the west end of the curve.
    plain.push(box(7,H+4.5,7,0x9ea3a6,-25,0,6,Math.PI/5),box(7.4,.4,7.4,0xe6e6e2,-25,H+4.5,6,Math.PI/5));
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
