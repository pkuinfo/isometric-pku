// 45楼 / 45甲 / 45乙 student dorm slabs — a TYPE-BASED ESTIMATE. The photos $S/refs/pku-daily/d45/01–05
// (Sina "实拍北大学生宿舍楼", building not named) show the slab type of this dorm family: white
// render, an open balcony for every room on the long fronts (white slab edges, solid white parapets,
// white cross walls between rooms), grey brick behind the balconies with white-framed windows and
// balcony doors, ground-floor windows behind white security grilles, a thin flat cornice and
// grey-brick stair cores at the entrances (05). Plans (d45/06–08, dorm.pku.edu.cn) give each block's
// shape: a long double-loaded bar with a short wing at the west end (north for 45 / 45甲, south for
// 45乙) and entrances at the stair cores. Footprints, the 2.3° skew, heights (19.3–19.9 m) and the
// stair-core positions come from the voxel models; storey height (3.0 m), room bay (3.6 m),
// balcony depth (1.3 m), the wings' plain fronts and the low shelter south of 45楼 (blue-grey roof in
// the voxel model) are estimates.
import {atlas} from '../lib/paint.js';
import {box,pose} from '../lib/geometry.js';
import {tiles} from '../lib/facade.js';
import {metres,brickWall,pane,plate,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
import {bikeRow} from '../lib/forecourt.js';

const ANG=.04,PL=.6,FL=3.0,LEVELS=6,BAY=3.6,DEEP=1.3,WHITE='#ecebe6';
// Per block: main bar {x,z,L,D} (centre, length along the bar, depth incl. balconies), wing, height,
// stair cores [offset along the bar, side ±1].
const BLOCKS=[
  {id:'45',H:19.4,bar:[-349,468.2,64,13.8],wing:[-388.2,464.3,13.6,25.3],cores:[[-17,1],[17,1]],shelter:[-351,487.3,57,8.4]},
  {id:'45甲',H:19.3,bar:[-358,428.8,72,16],wing:[-386.5,414.6,17,15],cores:[[-11,-1],[17,-1]]},
  {id:'45乙',H:19.9,bar:[-357.7,386.9,75.5,18.8],wing:[-386.7,401.4,17.5,12.3],cores:[[-4,1],[16,-1]]},
];

export default {
  id:'pku-dorms45',campus:'pku',replaces:['way/272303341','way/272303337','way/272303338'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(0,anchor.ground,0);
    const A=atlas(ctx,512);
    const render=(c,w,h)=>{c.fillStyle=WHITE;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.05)';c.fillRect(0,h-.1,w,.1);};
    const LIT='rgba(64,78,86,.6)',DARK='rgba(56,64,70,.92)';
    // Back wall of a balcony: grey brick, window + balcony door, white frames.
    const back=(c,w,h,lit)=>{
      brickWall(c,0,0,w,h,{base:[112,108,102],course:.07,unit:[.2,.26],jitter:10,joint:'rgba(200,196,188,.5)',s:lit?3:4});
      c.fillStyle='#f1f0ec';c.fillRect(.45,.45,1.6,1.5);c.fillRect(2.35,.25,.95,2.45);
      pane(c,.53,.53,1.44,1.34,{cols:2,frame:'#f4f3ef',bar:.06,tint:lit?LIT:DARK});
      pane(c,2.43,.33,.79,2.29,{rows:2,frame:'#f4f3ef',bar:.06,tint:lit?LIT:DARK});
    };
    const uvBack=[A.add('k0',96,80,metres(BAY,FL,(c,w,h)=>back(c,w,h,1))),A.add('k1',96,80,metres(BAY,FL,(c,w,h)=>back(c,w,h,0)))];
    // Flat painted balcony bay (far levels): back wall seen over a white parapet between cross walls.
    const flat=lit=>metres(BAY,FL,(c,w,h)=>{back(c,w,h,lit);c.fillStyle=WHITE;c.fillRect(0,h-1.15,w,1.15);c.fillRect(0,0,.22,h);c.fillStyle='#d8d7d2';c.fillRect(0,0,w,.18);});
    const uvFlat=[A.add('f0',96,80,flat(1)),A.add('f1',96,80,flat(0))];
    // Ground floor: white render, windows behind white grilles.
    const uvGround=A.add('g',96,96,metres(BAY,FL+PL,(c,w,h)=>{
      render(c,w,h);pane(c,.5,.8,2.6,1.7,{cols:2,frame:'#f4f3ef',bar:.06,tint:DARK});
      c.fillStyle='#f6f6f2';for(let x=.6;x<3.1;x+=.16)c.fillRect(x,.7,.035,1.9);c.fillRect(.45,1.6,2.7,.05);
    }));
    const uvPlain=[A.add('p0',96,80,metres(BAY,FL,(c,w,h)=>{render(c,w,h);pane(c,1.1,.7,1.4,1.4,{cols:2,frame:'#f4f3ef',bar:.06,tint:LIT});})),
      A.add('p1',96,80,metres(BAY,FL,(c,w,h)=>{render(c,w,h);pane(c,1.1,.7,1.4,1.4,{cols:2,frame:'#f4f3ef',bar:.06,tint:DARK});}))];
    const uvCore=A.add('core',96,80,metres(BAY,FL,(c,w,h)=>{brickWall(c,0,0,w,h,{base:[104,100,96],course:.07,unit:[.2,.26],jitter:10,joint:'rgba(200,196,188,.5)',s:9});pane(c,1.3,.9,1.0,1.3,{rows:2,frame:'#f4f3ef',bar:.06,tint:LIT});}));
    const uvDoor=A.add('door',96,96,metres(BAY,FL+PL,(c,w,h)=>{brickWall(c,0,0,w,h,{base:[104,100,96],course:.07,s:5});c.fillStyle='#2c2a28';c.fillRect(0,.7,w,.35);pane(c,.8,1.1,2.0,h-1.1,{cols:2,frame:'#4a4440',bar:.08,tint:'rgba(40,40,40,.55)'});}));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[],decks=[],bikes=[];   // decks: grey membrane roofs (lib/roof.js), the photos' white is the parapet only
    // Helpers in a block's rotated frame (centre x,z; local +x along the bar, +z south).
    const lift=(p,x,z)=>{p.matrix=p.matrix?pose(x,0,z,ANG).multiply(p.matrix):pose(x,0,z,ANG);return p;};
    for(const b of BLOCKS){
      const [bx,bz,L,D]=b.bar,top=PL+LEVELS*FL,H=b.H;
      const w=[],p=[];
      const n=Math.round(L/BAY),bay=L/n;
      for(const s of [1,-1]){
        const zo=s*D/2,zb=s*(D/2-DEEP);
        const a=[-s*L/2,zo],e=[s*L/2,zo];                                 // outer line, outward normal on the left
        w.push(tiles(a,e,0,PL+FL,n,1,(c)=>uvGround));
        if(detail>0){
          w.push(tiles([-s*L/2,zb],[s*L/2,zb],PL+FL,(LEVELS-1)*FL,n,LEVELS-1,(c,r)=>uvBack[(c*7+r*3+(s>0?1:0))%5?0:1]));
          for(let k=1;k<=LEVELS;k++){
            p.push(box(L,.2,DEEP,WHITE,0,PL+k*FL-.2,s*(D/2-DEEP/2)));
            if(k<LEVELS)p.push(box(L,1.05,.14,WHITE,0,PL+k*FL,s*(D/2-.07)));
          }
          for(let i=0;i<=n;i++)p.push(box(.2,(LEVELS-1)*FL,DEEP,WHITE,-L/2+i*bay,PL+FL,s*(D/2-DEEP/2)));
        }else w.push(tiles(a,e,PL+FL,(LEVELS-1)*FL,n,LEVELS-1,(c,r)=>uvFlat[(c*7+r*3)%5?0:1]));
        // Gable ends: white render, one window per floor.
        const g0=[s*L/2,s*D/2],g1=[s*L/2,-s*D/2];
        w.push(tiles(g0,g1,0,top,Math.max(1,Math.round(D/BAY)),LEVELS,(c,r)=>uvPlain[(c+r)%3?0:1]));
      }
      decks.push(lift(deck([[-L/2,D/2],[L/2,D/2],[L/2,-D/2],[-L/2,-D/2]],top),bx,bz));
      for(const q of gear([[-L/2,D/2],[L/2,D/2],[L/2,-D/2],[-L/2,-D/2]],top,{detail,seed:b.cores[0][0]+40,heads:0,tank:false,drains:false,rows:detail>1?2:1}))p.push(q);
      p.push(band([[-L/2-.25,D/2+.25],[L/2+.25,D/2+.25],[L/2+.25,-D/2-.25],[-L/2-.25,-D/2-.25]],top-.1,H,WHITE));
      p.push(plate([[-L/2-.25,D/2+.25],[L/2+.25,D/2+.25],[L/2+.25,-D/2-.25],[-L/2-.25,-D/2-.25]],H,'#d6d5d0',[[[-L/2+.2,D/2-.2],[L/2-.2,D/2-.2],[L/2-.2,-D/2+.2],[-L/2+.2,-D/2+.2]]]));   // parapet top (white: photo)
      // Grey-brick stair cores with the entrance at their foot; bikes parked along the wall on
      // both sides of every door (refs/critique6/pku_d45_lane_ref.jpg; world coordinates).
      const world=(lx,lz)=>[bx+lx*Math.cos(ANG)+lz*Math.sin(ANG),bz-lx*Math.sin(ANG)+lz*Math.cos(ANG)];
      for(const [x,s] of b.cores){
        if(detail>0){
          const n=[Math.sin(ANG)*s,Math.cos(ANG)*s];   // outward normal of this face (world)
          for(const d of [-1,1])bikeRow(bikes,ctx,world(x+d*3,s*(D/2+1.2)),world(x+d*13,s*(D/2+1.2)),[-n[0],-n[1]],detail,d>0?10:11);
        }
        const z0=s*D/2,z1=s*(D/2+2.2),cw=3.6;
        const fr=s>0?[[x-cw/2,z1],[x+cw/2,z1]]:[[x+cw/2,z1],[x-cw/2,z1]];
        w.push(tiles(fr[0],fr[1],0,top+1,1,LEVELS+1,(c,r)=>r===0?uvDoor:uvCore));
        for(const sx of [-1,1]){const zs=sx>0?[Math.max(z0,z1),Math.min(z0,z1)]:[Math.min(z0,z1),Math.max(z0,z1)];w.push(tiles([x+sx*cw/2,zs[0]],[x+sx*cw/2,zs[1]],0,top+1,1,LEVELS+1,uvCore));}
        p.push(box(cw+.3,.3,2.5,'#d6d5d0',x,top+1,s*(D/2+1.1)));
        p.push(box(cw+.8,.25,1.6,'#3a3836',x,PL+FL-.4,s*(D/2+3)));
      }
      for(const q of w)walls.push(lift(q,bx,bz));
      for(const q of p)plain.push(lift(q,bx,bz));
      // Wing: plain white render bays.
      {
        const [wx,wz,wl,wd]=b.wing,ww=[],wp=[];
        const pts=[[-wl/2,wd/2],[wl/2,wd/2],[wl/2,-wd/2],[-wl/2,-wd/2]];
        pts.forEach((a,i)=>{const e=pts[(i+1)%4],len=Math.hypot(e[0]-a[0],e[1]-a[1]);
          ww.push(tiles(a,e,0,PL+FL,Math.max(1,Math.round(len/BAY)),1,uvGround));
          ww.push(tiles(a,e,PL+FL,(LEVELS-1)*FL,Math.max(1,Math.round(len/BAY)),LEVELS-1,(c,r)=>uvPlain[(c*5+r)%4?0:1]));});
        decks.push(lift(deck(pts,top),wx,wz));
        wp.push(band(pts.map(([x,z])=>[x*(1+.5/wl),z*(1+.5/wd)]),top-.1,H,WHITE));
        for(const q of ww)walls.push(lift(q,wx,wz));
        for(const q of wp)plain.push(lift(q,wx,wz));
      }
      if(b.shelter && detail>0){   // low bicycle shelter (voxel: 2–3 m, blue-grey roof)
        const [sx,sz,sl,sd]=b.shelter;
        plain.push(lift(box(sl,.15,sd,'#7f9097',0,2.5,0),sx,sz));
        for(let i=0;i<=8;i++)plain.push(lift(box(.12,2.5,.12,'#5b5f62',-sl/2+.2+i*(sl-.4)/8,0,-sd/2+.4),sx,sz));
      }
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    if(bikes.length){const b=ctx.merge(bikes,ctx.material({snow:.8,flat:true,fill:.4}));b.position.y=-anchor.ground;group.add(b);}
    return group;
  },
};
