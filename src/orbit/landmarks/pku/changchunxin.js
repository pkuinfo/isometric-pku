// 畅春新园 student housing (designed 2004 by 北京市住宅建筑设计研究院 as "北京大学 畅春园"; the OSM /
// catalog rows are labelled 畅春园51–56号楼 — the six bars west of 北大附中 by 万泉河路, listed by the
// 公寓服务中心 as 畅春新园 1–4号楼). From photos $S/refs/places6/changchunxin (ccxy2_01/07/08 by the
// design institute, ccxy_14 PKU news 2009): five to six storeys, every room with an open balcony on the
// long fronts — white slab edges and solid white parapets, white cross walls every 3.3 m room, dark
// grey-brown brick back walls with a window and a door per room; a recessed ground floor behind brick
// piers with grilled windows; dark brick end walls and stair towers with vertical window slots; flat
// roof with a thin parapet and a number plate on the end. Footprints, 1.5° skews and heights (15.8 /
// 19.4 m) are the voxel model's; storey height, balcony depth (1.3 m) and the ground-floor treatment
// are photo estimates; the real blocks also have end wings the OSM bars omit.
import {atlas} from '../lib/paint.js';
import {box,pose} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,brickWall,pane,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const BAY=3.3,DEEP=1.3,PL=.4,WHITE='#e9e9e5',DARK_BRICK=[92,86,82];
// [num, way, centre x, centre z, length, depth, height, skew, stair-tower offsets along the bar]
const BARS=[
  ['51','way/849765898',-802.3,-82.8,53.5,11.2,19.4,.026,[-14,14]],
  ['52','way/637244943',-816.2,-47.6,54.5,11.1,15.8,.026,[-14,14]],
  ['53','way/849765896',-828.2,-14.4,54.6,11.1,15.8,.026,[-14,14]],
  ['54','way/849765897',-841.5,20.5,54.6,11.1,15.8,.026,[-14,14]],
  ['55','way/849765900',-854.2,57.1,56.7,16.5,15.8,.012,[-15,15]],
  ['56','way/849765901',-724.2,-84.4,54.5,11.1,15.8,.026,[-14,14]],
];

export const BARS_SPEC=BARS.map(([num,way,cx,cz,L,D,H,skew,cores])=>({
  id:'pku-changchunxin-'+num,campus:'pku',replaces:[way],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();group.position.set(cx,anchor.ground,cz);group.rotation.y=skew;
    const levels=Math.round((H-PL-.6)/3.1),FL=(H-PL-.6)/levels;
    const A=atlas(ctx,512);
    const LIT='rgba(64,78,86,.6)',DARK='rgba(52,60,66,.92)';
    const back=(c,w,h,lit)=>{
      brickWall(c,0,0,w,h,{base:DARK_BRICK,course:.07,unit:[.18,.28],jitter:8,joint:'rgba(150,146,140,.35)',s:lit?3:4});
      c.fillStyle='#e6e6e2';c.fillRect(.4,.5,1.45,1.45);c.fillRect(2.2,.3,.85,2.6);
      pane(c,.48,.58,1.3,1.3,{cols:2,frame:'#e9e9e5',bar:.06,tint:lit?LIT:DARK});
      pane(c,2.28,.38,.7,2.45,{rows:2,frame:'#e9e9e5',bar:.06,tint:lit?LIT:DARK});
    };
    const uvBack=[A.add('k0',96,90,metres(BAY,FL,(c,w,h)=>back(c,w,h,1))),A.add('k1',96,90,metres(BAY,FL,(c,w,h)=>back(c,w,h,0)))];
    const flat=lit=>metres(BAY,FL,(c,w,h)=>{back(c,w,h,lit);c.fillStyle=WHITE;c.fillRect(0,h-1.1,w,1.1);c.fillRect(0,0,.2,h);c.fillStyle='#d4d4d0';c.fillRect(0,0,w,.16);});
    const uvFlat=[A.add('f0',96,90,flat(1)),A.add('f1',96,90,flat(0))];
    // Ground floor: brick piers, grilled window between (ccxy2_08).
    const uvGround=A.add('g',96,100,metres(BAY,FL+PL,(c,w,h)=>{
      brickWall(c,0,0,w,h,{base:DARK_BRICK,course:.07,unit:[.18,.28],jitter:8,joint:'rgba(150,146,140,.35)',s:9});
      pane(c,.5,.9,2.3,1.6,{cols:2,frame:'#d6d6d2',bar:.06,tint:DARK});
      c.fillStyle='#e2e2de';for(let x=.6;x<2.75;x+=.14)c.fillRect(x,.85,.03,1.7);c.fillStyle='#bfbfbb';c.fillRect(0,0,w,.18);
    }));
    // End walls / stair towers: dark brick with a vertical slot per floor.
    const uvEnd=[A.add('e0',96,90,metres(BAY,FL,(c,w,h)=>{brickWall(c,0,0,w,h,{base:DARK_BRICK,course:.07,unit:[.18,.28],jitter:8,joint:'rgba(150,146,140,.35)',s:5});pane(c,1.35,.5,.6,2.2,{rows:2,frame:'#d6d6d2',bar:.06,tint:LIT});})),
      A.add('e1',96,90,metres(BAY,FL,(c,w,h)=>brickWall(c,0,0,w,h,{base:DARK_BRICK,course:.07,unit:[.18,.28],jitter:8,joint:'rgba(150,146,140,.35)',s:6})))];
    const uvDoor=A.add('door',96,100,metres(BAY,FL+PL,(c,w,h)=>{brickWall(c,0,0,w,h,{base:DARK_BRICK,course:.07,s:7});c.fillStyle='#cfcfcb';c.fillRect(0,h-3.3,w,.3);pane(c,.6,h-3,2.1,3,{cols:2,frame:'#4a4a46',bar:.08,tint:'rgba(40,40,40,.55)'});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[],decks=[];   // decks: grey membrane roofs (lib/roof.js)
    const n=Math.round(L/BAY),bay=L/n,top=PL+levels*FL;
    for(const s of [1,-1]){
      const zo=s*D/2,zb=s*(D/2-DEEP);
      const a=[-s*L/2,zo],e=[s*L/2,zo];
      walls.push(tiles(a,e,0,PL+FL,n,1,uvGround));
      if(detail>0){
        walls.push(tiles([-s*L/2,zb],[s*L/2,zb],PL+FL,(levels-1)*FL,n,levels-1,(c,r)=>uvBack[(c*7+r*3+(s>0?1:0))%5?0:1]));
        for(let k=1;k<=levels;k++){
          plain.push(box(L,.18,DEEP,WHITE,0,PL+k*FL-.18,s*(D/2-DEEP/2)));
          if(k<levels)plain.push(box(L,1.05,.12,WHITE,0,PL+k*FL,s*(D/2-.06)));
        }
        for(let i=0;i<=n;i++)plain.push(box(.18,(levels-1)*FL,DEEP,WHITE,-L/2+i*bay,PL+FL,s*(D/2-DEEP/2)));
      }else walls.push(tiles(a,e,PL+FL,(levels-1)*FL,n,levels-1,(c,r)=>uvFlat[(c*7+r*3)%5?0:1]));
      // Gable ends: dark brick, a slot window on each floor.
      walls.push(tiles([s*L/2,s*D/2],[s*L/2,-s*D/2],0,top,Math.max(1,Math.round(D/BAY)),levels,(c,r)=>c===1&&r>0?uvEnd[0]:uvEnd[1]));
    }
    const roofPoly=[[-L/2,D/2],[L/2,D/2],[L/2,-D/2],[-L/2,-D/2]];
    decks.push(deck(roofPoly,top));plain.push(...gear(roofPoly,top,{detail,seed:cores[0]|0,heads:0,tank:false,drains:false,rows:1}));
    plain.push(band([[-L/2-.2,D/2+.2],[L/2+.2,D/2+.2],[L/2+.2,-D/2-.2],[-L/2-.2,-D/2-.2]],top-.1,H,'#6e6660'));
    // Stair towers on the north side with the entrances at their foot.
    for(const x of cores){
      const z0=-D/2,z1=-(D/2+1.8),cw=BAY;
      walls.push(tiles([x+cw/2,z1],[x-cw/2,z1],0,top+.6,1,levels+1,(c,r)=>r===0?uvDoor:uvEnd[0]));
      walls.push(tiles([x-cw/2,z1],[x-cw/2,z0],0,top+.6,1,levels+1,uvEnd[1]));
      walls.push(tiles([x+cw/2,z0],[x+cw/2,z1],0,top+.6,1,levels+1,uvEnd[1]));
      plain.push(box(cw+.3,.3,2.1,'#6e6660',x,top+.6,-(D/2+.9)));
      if(detail>0)plain.push(box(cw+.6,.2,1.4,'#cfcfcb',x,PL+FL-.3,-(D/2+2.5)));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
}));
