// 学五食堂: a two-storey canteen (9.2 m) with a one-storey west annex, front to the SOUTH onto a car
// park. From photos $S/refs/places6/xue5 (xue5_00, xue52_00 front): pale grey ceramic tile walls with a
// fine joint grid, five pale stone piers framing four bays, the upper floor almost fully glazed in blue
// glass (3 × 3 lights per bay), a concrete canopy slab over the ground floor whose steel rail carries the
// red "学五食堂" characters, four glazed double doors with yellow-framed curtains at ground level, poster
// boards between, a round decorative disc on each outer pier, a flat roof with a thin parapet. Footprint,
// the 2° skew and the heights follow the voxel model; sides and back are not photographed and repeat
// plain tile with small windows (estimate).
import {atlas} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,elevation,pane,letters,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const CX=-272,CZ=484,SKEW=.039;
const TILE='#a3a6a4',PIER='#b4b6b3',H=9.2,H1=4.4,FL=4.4,CAN=4.6;   // lit ≈ #c8cac8 after the scene light (xue5 front photo)
const x=v=>v-CX,z=v=>v-CZ;
const MAIN=[x(-278),z(468),x(-252.5),z(500)],ANNEX=[x(-297),z(482.5),x(-278),z(500)];

export default {
  id:'pku-xuewu',campus:'pku',replaces:['way/240832243'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;
    const A=atlas(ctx,1024);
    const tile=(c,w,h,s=3)=>{c.fillStyle=TILE;c.fillRect(0,0,w,h);c.fillStyle='rgba(60,60,58,.18)';for(let y=0;y<h;y+=.6)c.fillRect(0,y,w,.03);for(let xx=0;xx<w;xx+=.6)c.fillRect(xx,0,.03,h);};
    const LIT='rgba(70,110,150,.55)',DARK='rgba(50,70,90,.9)';
    // South front: 25.5 m, five piers / four bays, canopy and sign painted in the texture, doors below.
    const FW=MAIN[2]-MAIN[0];
    const uvFront=A.add('front',Math.round(FW*18),Math.round(H*18),metres(FW,H,(c,w,h)=>{
      tile(c,w,h);
      const px=1.0,n=4,inner=w-2*1.6,bw=(inner-px)/n;   // piers 1 m, outer margins 1.6 m
      for(let k=0;k<n;k++){
        const bx=1.6+px+k*bw;
        pane(c,bx+.25,h-H+.9,bw-px-.5,FL-1.4,{cols:3,rows:3,frame:'#9ea3a6',bar:.08,tint:k%3?LIT:DARK});   // upper glazing
        pane(c,bx+.35,h-2.9,bw-px-.7,2.85,{cols:2,rows:1,frame:'#b9a654',bar:.08,tint:'rgba(40,46,52,.5)'});  // doors
        c.fillStyle='rgba(224,206,160,.55)';c.fillRect(bx+.45,h-2.75,bw-px-.9,2.65);                         // curtains
        if(k===0||k===n-1){c.fillStyle='#d8dcd8';c.fillRect(bx+(k?bw-px-1.6:.4),h-4.1,1.2,1.1);}               // poster boards
      }
      for(let k=0;k<=n;k++){c.fillStyle=PIER;c.fillRect(1.6+k*bw,0,px,h);}
      c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,0,w,.5);
      c.fillStyle='rgba(0,0,0,.18)';c.fillRect(1.6,h-CAN-.5,w-3.2,.5);                                        // canopy shadow line
      c.strokeStyle='#8c9094';c.lineWidth=.07;c.strokeRect(2.4,h-CAN-1.45,w-4.8,.95);                        // rail over the canopy
      letters(c,'学 五 食 堂',w/2,h-CAN-1.0,.95,'#c8262a',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.35});
      c.strokeStyle='#7a7e80';c.lineWidth=.08;for(const cx of [.9,w-.9]){c.beginPath();c.arc(cx,h-CAN-1.0,.55,0,Math.PI*2);c.stroke();}
    }));
    const win=(c,xx,y,lit)=>pane(c,xx,y,1.5,1.6,{cols:2,rows:1,frame:'#a7abad',bar:.07,tint:lit?LIT:DARK});
    const uvSide=[A.add('s0',90,80,metres(5,FL,(c,w,h)=>{tile(c,w,h,4);win(c,1.75,1.2,1);})),A.add('s1',90,80,metres(5,FL,(c,w,h)=>{tile(c,w,h,5);win(c,1.75,1.2,0);}))];
    const uvPlain=A.add('p',90,80,metres(5,FL,(c,w,h)=>tile(c,w,h,6)));
    const uvAnnex=A.add('an',90,80,metres(5,H1,(c,w,h)=>{tile(c,w,h,7);pane(c,1.6,1.1,1.8,1.5,{cols:2,frame:'#a7abad',bar:.07,tint:LIT});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[];
    const [x0,z0,x1,z1]=MAIN,[a0,b0,a1,b1]=ANNEX;
    walls.push(tiles([x0,z1],[x1,z1],0,H,1,1,uvFront));
    walls.push(...elevation([x1,z1],[x1,z0],0,5,[[FL,(c)=>uvSide[c%3?0:1]],[H-FL,(c)=>uvSide[c%2?0:1]]]));
    walls.push(...elevation([x1,z0],[x0,z0],0,5,[[FL,uvPlain],[H-FL,(c)=>uvSide[c%2?1:0]]]));
    walls.push(...elevation([x0,z0],[x0,b0],0,5,[[FL,uvPlain],[H-FL,uvSide[0]]]));
    walls.push(...elevation([x0,b0],[x0,z1],H1,5,[[H-H1,uvSide[0]]]));
    // Annex (one storey): south front, west side, north side.
    walls.push(...elevation([a0,b1],[a1,b1],0,5,[[H1,uvAnnex]]));
    walls.push(...elevation([a0,b0],[a0,b1],0,5,[[H1,uvAnnex]]));
    walls.push(...elevation([a1,b0],[a0,b0],0,5,[[H1,uvPlain]]));
    // Grey membrane roofs with their plant (lib/roof.js); the parapet is the wall's tile grey (xue5_00: no white band).
    const main=[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],annex=[[a0,b0],[a1,b0],[a1,b1],[a0,b1]];
    const decks=[deck(main,H),deck(annex,H1)];
    plain.push(band([[x0-.15,z0-.15],[x1+.15,z0-.15],[x1+.15,z1+.15],[x0-.15,z1+.15]],H-.05,H+.45,TILE));
    plain.push(band([[a0-.15,b0-.15],[a1+.15,b0-.15],[a1+.15,b1+.15],[a0-.15,b1+.15]],H1-.05,H1+.35,TILE));
    plain.push(...gear(main,H,{detail,seed:5,heads:1,tank:false}),...gear(annex,H1,{detail,seed:6,heads:0,tank:false,rows:1}));
    // Canopy slab over the ground floor, with the rail posts; steps.
    plain.push(box(x1-x0-3.2,.35,1.6,'#c9cbc7',(x0+x1)/2,CAN,z1+.8));
    if(detail>0){
      for(let i=0;i<9;i++)plain.push(box(.06,1.0,.06,'#8c9094',x0+2.4+i*(x1-x0-4.8)/8,CAN+.35,z1+1.5));
      plain.push(box(x1-x0-3.2,.08,.06,'#8c9094',(x0+x1)/2,CAN+1.3,z1+1.5));
      plain.push(box(x1-x0-2,.15,.9,'#b4b2ac',(x0+x1)/2,0,z1+.45));
      for(let k=0;k<2;k++)plain.push(cylinder(.06,.06,.9,'#8c9094',x0+.9+k*(x1-x0-1.8),CAN+1.2,z1+.08,6));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.85,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
