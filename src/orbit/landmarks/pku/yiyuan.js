// 艺园食堂 (opened 1989; 1F canteen, 2F restaurant), south of 45楼 by the campus ICBC branch. From
// photos $S/refs/pku-daily/yiyuan/01–02 (the entrance only): pale grey-white tiled walls, white-framed
// windows, glazed doors in stainless frames either side of a dark green marble panel carved "藝園",
// a long flat canopy over the entrance with air-conditioner condensers on it and the red "艺园 · 食堂"
// letters with the university seal on the wall above. The footprint (main hall + north-west annex),
// the two storeys (9.8 m), the window rhythm and the east-facing entrance come from the voxel model
// (the other fronts are not photographed: plain tiles with its windows); canopy size is a photo
// estimate.
import {atlas} from '../lib/paint.js';
import {box} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,elevation,pane,letters,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const H=9.8,FL=4.6,TILE='#d4d0cb';
// World footprints (no skew in the voxel model); edges ordered with the outward normal on the left.
const HALL=[[-279,571.5],[-256.3,571.5],[-256.3,533.3],[-279,533.3]];
const ANNEX=[[-289.4,533.3],[-279,533.3],[-279,520.5],[-289.4,520.5]];
const DOOR=[545,552.5];   // entrance span (world z) on the east front

export default {
  id:'pku-yiyuan',campus:'pku',replaces:['way/188712163'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(0,anchor.ground,0);
    const A=atlas(ctx,512);
    const tiled=(c,w,h)=>{c.fillStyle=TILE;c.fillRect(0,0,w,h);c.fillStyle='rgba(90,86,82,.13)';for(let y=h;y>0;y-=.3)c.fillRect(0,y,w,.025);for(let x=0;x<w;x+=.6)c.fillRect(x,0,.025,h);};
    const win=(c,x,y,w,h,lit)=>{c.fillStyle='#f1f0ec';c.fillRect(x-.1,y-.1,w+.2,h+.2);pane(c,x,y,w,h,{cols:2,frame:'#f4f3ef',bar:.07,tint:lit?'rgba(62,76,84,.6)':'rgba(56,64,70,.92)'});};
    const bay=lit=>metres(3.45,FL,(c,w,h)=>{tiled(c,w,h);win(c,.75,1.3,1.95,2.1,lit);});
    const uvBay=[A.add('b0',64,84,bay(true)),A.add('b1',64,84,bay(false))];
    const uvBase=A.add('base',64,16,metres(3.45,.6,(c,w,h)=>{c.fillStyle='#8f8b86';c.fillRect(0,0,w,h);}));
    const uvEntry=A.add('entry',192,128,metres(DOOR[1]-DOOR[0],FL,(c,w,h)=>{
      tiled(c,w,h);
      c.fillStyle='#b9bcbc';c.fillRect(.2,.2,w-.4,h-.2);
      for(const x of [.4,4.6])pane(c,x,.6,2.5,h-.6,{cols:2,rows:1,frame:'#c9cccd',bar:.09,tint:'rgba(70,74,72,.5)'});
      c.fillStyle='#24443a';c.fillRect(3.05,.6,1.4,h-.6);                         // green marble panel
      letters(c,'藝',3.75,1.7,.85,'#d9dccf',{font:'"Noto Serif CJK TC","Noto Serif CJK SC",serif'});
      letters(c,'園',3.75,2.85,.85,'#d9dccf',{font:'"Noto Serif CJK TC","Noto Serif CJK SC",serif'});
    }));
    const uvSign=A.add('sign',256,64,metres(10,2.2,(c,w,h)=>{
      c.clearRect(0,0,w,h);c.fillStyle='rgba(0,0,0,0)';
      letters(c,'艺 园',2.2,h/2,1.6,'#c72a2c',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.2});
      letters(c,'食 堂',7.8,h/2,1.6,'#c72a2c',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.2});
      c.strokeStyle='#a8282a';c.lineWidth=.14;c.beginPath();c.arc(5,h/2,.75,0,7);c.stroke();c.beginPath();c.arc(5,h/2,.5,0,7);c.stroke();
    }));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[],decks=[];   // decks: grey membrane roofs (lib/roof.js)
    const ring=(poly,skip)=>poly.forEach((a,i)=>{
      const b=poly[(i+1)%poly.length];if(skip?.(a,b))return;
      walls.push(...elevation(a,b,0,3.45,[[.6,uvBase],[FL,(c)=>uvBay[c%3?0:1]],[FL,(c)=>uvBay[c%4?0:1]]]));
    });
    // East front of the hall: bays, the entrance in the ground floor.
    const ex=HALL[1][0];
    walls.push(...elevation([ex,571.5],[ex,DOOR[1]],0,3.45,[[.6,uvBase],[FL,(c)=>uvBay[c%3?0:1]]]));
    walls.push(tiles([ex,DOOR[1]],[ex,DOOR[0]],0,FL+.6,1,1,uvEntry));
    walls.push(...elevation([ex,DOOR[0]],[ex,533.3],0,3.45,[[.6,uvBase],[FL,(c)=>uvBay[c%3?0:1]]]));
    walls.push(...elevation([ex,571.5],[ex,533.3],FL+.6,3.45,[[FL,(c)=>uvBay[c%4?0:1]]]));
    ring(HALL,(a,b)=>a[0]===ex&&b[0]===ex);
    ring(ANNEX);
    // Canopy, the red letters above it, condensers; roof slabs and parapets.
    plain.push(box(3,.35,16,'#d8d7d3',ex+1.5,FL+.25,(DOOR[0]+DOOR[1])/2));
    if(detail>0){   // (not in the far bake: its transparent ground would average dark)
      const g=new T.PlaneGeometry(10,2.2);g.rotateY(Math.PI/2);g.translate(ex+.04,FL+2.2,(DOOR[0]+DOOR[1])/2);
      walls.push({geometry:g,color:'#ffffff',uv:uvSign});
    }
    if(detail>0)for(let k=0;k<5;k++)plain.push(box(.7,.7,.9,'#e9e9e6',ex+2.2,FL+.6,DOOR[0]-4+k*3.6));
    for(const poly of [HALL,ANNEX]){decks.push(deck(poly,H));plain.push(band(poly,H,H+.4,'#c3bfb8'));plain.push(...gear(poly,H,{detail,seed:poly===HALL?11:12,heads:poly===HALL?1:0,tank:false}));}
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true,alphaTest:.05})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
