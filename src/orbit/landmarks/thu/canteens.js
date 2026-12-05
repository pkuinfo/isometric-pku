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
    if(detail>1)for(let i=0;i<6;i++)plain.push(box(2.2,1.0,1.4,0xb9bcbc,-12+i*4,H,-14));
    g.add(ctx.merge(wall,ctx.material({map,flat:true,snow:.3,glow:.9})),ctx.merge(plain,ctx.material({snow:.8,flat:true})),ctx.merge(decks,roofMaterial(ctx)));
    g.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    return g;
  }
};

// 桃李园 (2004, 4 floors incl. basement, 9 696 m², between 紫荆 and the teaching area): a curved
// cream volume banded with ribbon windows and louvres facing the east, a straight back, and white
// stone corner towers — the south-west one carries the big round window with a tree-shaped tracery
// (photo), mirrored in a reflecting pool. Tower heights are estimates.
export const taoliyuan={
  id:'thu-taoliyuan',campus:'thu',replaces:['way/79696971'],
  build(ctx){
    const {THREE,detail,anchor}=ctx,g=new T.Group(),wall=[],plain=[],sign=[];
    const P=[[-33.6,20.6],[-23.3,28.9],[-20.1,25.3],[-13.2,29.4],[-3.5,32.9],[8.6,33.3],[16.9,28.4],[23.3,32.4],[33.6,19.6],[29.1,16.3],[32.6,6.1],[31.5,-3.8],[26.0,-15.0],[17.9,-20.8],[21.3,-25.2],[10.7,-33.3]];
    const H=13.2;
    const map=bayTexture(ctx,{bay:3,storey:4.2,px:detail>1?40:20,draw(c,bw,bh){
      c.fillStyle='#e2dccd';c.fillRect(0,0,bw,bh);
      glass(c,0,1.0,bw,1.7,{cols:2,rows:1,frame:'#cfc8b8',bar:.06,color:'rgba(60,72,80,.55)'});
      c.fillStyle='#cfc7b5';for(let y=2.95;y<3.95;y+=.18)c.fillRect(0,y,bw,.08);   // louvre band
    }});
    wall.push(walls(P,0,H,{bay:3,storey:4.2,v0:.2}));
    plain.push(...coping(P,H,.5,0xe9e4d8,.25));
    const decks=[deck(P,H)];
    plain.push(...gear(P,H,{detail,seed:5,solar:true,heads:0,avoid:[[-31,17,-19,29],[13,-29,25,-17]]}));
    // White stone towers (lift/stair cores) at the ends of the curve, one with the round window.
    for(const [x,z,r] of [[-25,23,-.68],[19,-23,-.68]]){
      plain.push(box(10,19.5,9,0xeeebe3,x,0,z,r),box(10.4,.5,9.4,0xf4f2ec,x,19.5,z,r));
      if(detail>0)for(let f=0;f<4;f++)for(const k of [-2.5,2.5])plain.push(Object.assign(box(.9,15,.1,0x55646c,0,0,0),{matrix:pose(x,2,z,r+f*Math.PI/2).multiply(pose(k,0,f%2?5.05:4.55))}));
    }
    if(detail>0){
      const rose=ctx.canvas(256,256,(c,w,h)=>{
        c.clearRect(0,0,w,h);c.fillStyle='#eeebe3';c.fillRect(0,0,w,h);
        c.fillStyle='rgba(60,74,82,.5)';c.beginPath();c.arc(w/2,h/2,w*.44,0,Math.PI*2);c.fill();
        c.strokeStyle='#f4f2ec';c.lineWidth=w*.045;c.beginPath();c.arc(w/2,h/2,w*.44,0,Math.PI*2);c.stroke();
        c.beginPath();c.moveTo(w/2,h*.94);c.lineTo(w/2,h*.45);c.moveTo(w/2,h*.55);c.lineTo(w*.22,h*.22);c.moveTo(w/2,h*.55);c.lineTo(w*.78,h*.22);c.moveTo(w/2,h*.45);c.lineTo(w/2,h*.06);c.stroke();
      });
      const p=panel(7.5,7.5,0,0,0);
      p.matrix=pose(-25,10,23,-.68).multiply(pose(0,0,4.56));
      g.add(ctx.merge([p],ctx.material({map:rose,snow:0,glow:.8})));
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
      plain.push(box(3,.3,8,0x2e2f30,-24.4,4.2,-14));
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
