// 第二教学楼 (二教, 李兆基楼; opened 2007): L-shaped five-storey teaching block, not a traditional
// building (Baike, CETL). From photos $S/refs/pku-daily/erjiao/01–06: warm grey-brown brick-faced
// (ceramic panel) walls — medians of the photos: sunlit west face #736f67 (02, winter sun), soft
// overcast light #94857d (critique-5 ref), deep shade #504655 (03); the purple cast is shade only, so
// the base brick is painted #7a7269 (critique 5 #6: the old #6a6364 with dark joints rendered as a
// near-black monolith) — narrow two-light windows in rows with wide blank piers and occasional slot
// windows, a full-height glass stair tower in white steel at the north-west corner, proud of both
// faces and rising above the eave (01, 02, 05), "李兆基楼 / Lee Shau Kee Building" in white letters
// high on the west front, a deep ground-floor entrance under dark canopies; the fifth storey is set
// back as a pale band with a ribbon of windows under a flat membrane roof with a thin dark
// parapet cap (02, critique-6 ref; the hip of round 5 was wrong). The L plan, the
// 2.5° skew, the set-back (2.5 m), eave / ridge heights, the north-west stair tower, the west
// entrance position, the glazed south end and the one-storey podium with a roof garden inside the L
// all come from the voxel model; storey heights and window rhythm are photo estimates.
import {atlas} from '../lib/paint.js';
import {box} from '../lib/geometry.js';
import {ring,rect} from '../lib/facade.js';
import {offset} from '../lib/massing.js';
import {metres,elevation,brickWall,pane,letters,plate,band} from '../lib/campus.js';
import {deck,gear,flatRoof,roofMaterial} from '../lib/roof.js';

const X0=250,Z0=379.5,SKEW=.044;
const BRICK=[156,147,136],PALE='#d6d0bf';   // see the header: the shaded west front at 10:00 must still read grey-brown (critique 6 #7: #514d46 → ≈ #6e665c)
const PL=.5,FL=4.25,TOP=PL+4*FL,TS=3.2,SET=2.5;
// L footprint, local (u east, v south), ordered so each edge's outward normal is on its left.
const L=[[0,91],[32,91],[32,27],[97,27],[97,0],[0,0]];

export default {
  id:'pku-erjiao',campus:'pku',replaces:['way/240825557'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(X0,anchor.ground,Z0);group.rotation.y=SKEW;
    const A=atlas(ctx,1024);
    const wall=(c,w,h,s=3)=>brickWall(c,0,0,w,h,{base:BRICK,course:.09,unit:[.22,.3],jitter:8,joint:'rgba(90,84,80,.35)',s});
    const LIT='rgba(60,72,82,.6)',DARK='rgba(54,62,70,.93)';
    // Storey bay (3.6 × 4.25 m): two narrow two-light windows, or blank, or a slot window.
    const bay=(kind,lit=[1,1])=>metres(3.6,FL,(c,w,h)=>{
      wall(c,w,h,kind.length);
      if(kind==='win')for(const [k,x] of [[0,.55],[1,2.0]])pane(c,x,1.0,1.05,2.4,{cols:2,rows:3,frame:'#2f3134',tint:lit[k]?LIT:DARK});
      if(kind==='slot')pane(c,1.55,0,.5,h,{rows:2,frame:'#2f3134'});
    });
    const uvWin=[[1,1],[1,0],[0,1],[1,1],[0,0]].map((lit,i)=>A.add('win'+i,96,112,bay('win',lit)));
    const uvBlank=A.add('blank',96,112,bay('blank')),uvSlot=A.add('slot',96,112,bay('slot'));
    const uvPlinth=A.add('plinth',96,16,metres(3.6,PL,(c,w,h)=>{c.fillStyle='#6d6a66';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.2)';c.fillRect(0,0,w,.05);}));
    const uvGlass=A.add('glass',96,112,metres(3.6,FL,(c,w,h)=>pane(c,0,0,w,h,{cols:3,rows:3,tint:'rgba(78,100,112,.6)',frame:'#3c4246',bar:.07})));
    const uvTower=A.add('tower',96,112,metres(3.6,FL,(c,w,h)=>pane(c,0,0,w,h,{cols:2,rows:2,tint:'rgba(96,120,134,.5)',frame:'#d9dbdc',bar:.09})));
    const uvDoor=A.add('door',96,112,metres(3.6,FL,(c,w,h)=>{pane(c,0,0,w,h,{cols:3,rows:2,tint:'rgba(48,56,62,.55)',frame:'#26292c',bar:.08});c.fillStyle='#202326';c.fillRect(0,0,w,.5);}));
    const uvTop=A.add('top',96,86,metres(3.6,TS,(c,w,h)=>{c.fillStyle=PALE;c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,h-.3,w,.3);pane(c,.4,.7,2.8,1.6,{cols:2,frame:'#5a5d60'});}));
    const uvSign=A.add('sign',192,112,metres(7.2,FL,(c,w,h)=>{
      wall(c,w,h,9);
      letters(c,'李兆基楼',w/2,1.5,.95,'#eeeeea',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.25});
      letters(c,'Lee Shau Kee Building',w/2,2.45,.42,'#eeeeea',{weight:'600',font:'"Noto Serif","DejaVu Serif",serif'});
    }));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const walls=[],plain=[];
    const rhythm=c=>c%5===4?uvBlank:uvWin[(c*3)%5];
    // Per edge: uv(col,row,cols) for rows 0…3 (storeys). Row 0 = ground floor.
    const faces=[
      (c,r)=>c>=4&&c<=7&&r<3?uvGlass:rhythm(c),                       // south end of the west wing (glazed hall)
      (c,r)=>rhythm(c),                                                // courtyard faces
      (c,r)=>rhythm(c),
      (c,r)=>c===3?uvSlot:rhythm(c),                                   // east end
      (c,r,n)=>c===n-2?uvSlot:rhythm(c),                               // north front
      (c,r)=>r===0&&c>=11&&c<=14?uvDoor:c===4?uvSlot:c<=2?uvBlank:rhythm(c),   // west front: sign, entrance
    ];
    L.forEach((a,i)=>{
      const b=L[(i+1)%L.length];
      const bands=[[PL,uvPlinth]];
      for(let r=0;r<4;r++)bands.push([FL,(c,n)=>faces[i](c,r,n)]);
      walls.push(...elevation(a,b,0,3.6,bands));
    });
    // Sign high on the west front, north end (a panel just proud of the wall).
    {
      const g=new T.PlaneGeometry(7.2,FL);g.rotateY(-Math.PI/2);g.translate(-.06,PL+3*FL+FL/2,7.3);
      walls.push({geometry:g,color:'#ffffff',uv:uvSign});
    }
    // Set-back pale top storey, low hipped roofs over both wings.
    const top=offset(L,-SET);
    walls.push(...ring(top,TOP,TS,3.6,TS,uvTop));
    // Membrane ledge round the set-back storey (lib/roof.js deck), parapet band, low hipped roofs.
    const decks=[deck(L,TOP,[top])];
    plain.push(band(L,TOP,TOP+.35,'#77716f'));
    const ey=TOP+TS;
    {const r=flatRoof(ctx,top,ey,{parapet:.45,coping:'#5a5c5e',over:.12,width:.3,seed:7,heads:2,avoid:[[0,0,9,7]]});decks.push(...r.deck);plain.push(...r.plain);}
    // North-west glass stair tower (7.2 × 5.2 m, white steel, 1.2 m above the eave) wrapping the
    // corner, and the courtyard podium with its roof garden and plant deck.
    walls.push(...ring(rect(2.4,1.2,7.2,5.2),0,ey+1.2,3.6,FL,uvTower));
    plain.push(box(7.5,.35,5.5,'#3c4044',2.4,ey+1.2,1.2));
    const pod=[[32,66],[46,66],[46,55],[76,55],[76,27],[32,27]];
    walls.push(...elevation(pod[0],pod[1],0,3.6,[[3.4,uvDoor]]));
    walls.push(...elevation(pod[1],pod[2],0,3.6,[[3.4,uvGlass]]));
    walls.push(...elevation(pod[2],pod[3],0,3.6,[[3.4,uvDoor]]));
    walls.push(...elevation(pod[3],pod[4],0,3.6,[[3.4,uvGlass]]));
    const garden=[[50,52],[74,52],[74,39],[50,39]];
    decks.push(deck(pod,3.4,[garden]));
    plain.push(plate(garden,3.45,'#6f8a4c'));
    plain.push(...gear(pod,3.4,{detail,seed:2,heads:0,drains:false,tank:false,avoid:[[48,37,76,54]]}));
    if(detail>0){
      // Entrance canopy on the west front, steps; thin white canopy over the glazed south hall.
      plain.push(box(1.6,.3,14.8,'#2b2e31',-.8,PL+FL-.2,47));
      for(let i=0;i<3;i++){const d=1.8-i*.6;plain.push(box(d,.17*(i+1),13.4,'#9e9a93',-d/2,0,47));}
      plain.push(box(16,.25,1.8,'#e6e6e2',22,PL+FL-.3,91.9));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.85,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
