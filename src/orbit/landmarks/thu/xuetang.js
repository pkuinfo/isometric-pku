import {STONE,GRANITE,column,window_,balustrade,hipRoof,box,lathe,part,pose,prism,masonryTexture,plaqueTexture,planarUV} from '../lib/classical.js';

// 清华学堂 (Emil Fischer, 1909–11; east half 1916–18): two-storey German-classical block in grey
// 青砖 with white string courses and window surrounds, steep red-tile hipped roofs, and white
// corner pavilions under Mansard roofs at the south-west and south-east corners. The plan is the
// OSM footprint (an 88 m south bar with wings running north at both ends, chamfered corners);
// the south-west pavilion carries the "清華學堂" plaque (那桐, 1911) over a balcony loggia with two
// columns. Eave 8.6 m / ridge 14.5 m; window pitch and pavilion width are estimates (±10 %).
// Round 11 (critique 10 #14, refs/critique7/thu_xuetang_ref.jpg, refs/thu-misc/Tsinghua_Xuetang.jpg,
// Esri aerial): the roofs are drawn as red clay tile rows with a darker ridge cap and small
// dormers (two per long slope in the aerial), the mansards get the same tile relief; the brick is
// the bluer 青砖 of the photos, dark enough (round 22, Tsinghua_Xuetang.jpg ≈ #5f646a in shade)
// that the white string courses, surrounds and the frontispiece stand out as they do on site; the big 国槐 before the south-west pavilion come from
// data/photo-trees.json.
// 动振小楼 (way/1337329588), the annex inside the U, follows its renovation as 张剑辉楼 (关肇邺 / THAD,
// opened 2025-09-29: rendering, finished photo and opening-day photos of the north front on
// thad.com.cn/front/page/news_info?id=561, via Bing image search 2026-12-17) and the Esri
// aerial 2026-01-11: a grey masonry entrance block (about three storeys) with a two-storey recessed
// portico on the north front (white one-storey porch on columns inside it), a white banded cornice
// and a red-tile crown round a glazed skylight grid (the grid is plain in the aerial); east of it a
// lower two-storey flat-roofed wing with tall window strips on the north front. The red-roofed
// gabled house west of it is 同方部 (its own model). Heights are read from the photo against 清华学堂's
// 8.6 m eave (block ≈ 12 m + crown, wing ≈ 9 m; the CNBH 15.2 m is the crown top). Not drawn
// (not visible in any source): the south and east fronts' openings.
const GREY=0x6a6d70,TILE='#9c4e40',RIDGE=0x6b3328,WHITE=0xece8dd,FRAME=0x3a2a22,PANE=0x30363a;
// 动振小楼 footprint, world metres (art/tsinghua/campus.geojson), split at the step in the plan.
// West (entrance) block and east wing; CW / CE: their centres.
const DZW=[[1326.2,-1052.9],[1307.9,-1051.0],[1310.1,-1029.3],[1327.6,-1031.0]],DZE=[[1344.6,-1052.7],[1326.4,-1050.9],[1328.7,-1033.7],[1347.1,-1035.1]];
const CW=[1318.0,-1041.1],CE=[1336.7,-1043.1];
const ROT=4.9*Math.PI/180;
// Footprint (art/tsinghua/source.osm.gz) in the local frame: x along the south bar, +z south,
// counter-clockwise seen from above. Edge 0 = south-west chamfer, edge 2 = south-east chamfer.
const P=[[-54.0,12.1],[-41.9,22.2],[46.3,22.2],[54.9,12.3],[54.9,-21.1],[42.0,-21.1],[42.0,-1.5],[32.1,9.4],[-29.8,9.4],[-41.9,-1.7],[-42.0,-22.6],[-54.0,-22.6]];

// Clay tile sheet (4 × 4 m when projected at pitch 4): 0.5 m courses with a shaded lower edge, pan
// seams and per-tile tonal jitter, coarse enough to read at the search extent (critique 10 #14).
function tileSheet(base,shade='rgba(0,0,0,.30)'){
  return (c,w,h)=>{
    c.fillStyle=base;c.fillRect(0,0,w,h);
    let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    const rows=8,cols=16,rh=h/rows,cw=w/cols;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){c.fillStyle=`rgba(${r()>.5?255:0},${r()>.5?255:0},0,${(.04+r()*.09).toFixed(3)})`;c.fillRect(i*cw,j*rh,cw,rh);}
    c.fillStyle=shade;for(let j=0;j<rows;j++)c.fillRect(0,j*rh+rh*.72,w,rh*.28);
    c.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<cols;i++)c.fillRect(i*cw,0,Math.max(1,cw*.12),h);
  };
}

export default {
  id:'thu-xuetang',campus:'thu',replaces:['way/83805067','way/1337329588'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),brick=[],stone=[],signs=[],roofs=[];
    const cx=anchor.center.x,cz=anchor.center.z;
    const eave=8.6,plinth=.9;
    brick.push(prism(P,eave,detail?0xffffff:GREY,0,plinth,0));   // the brick map colours it at detail ≥ 1
    stone.push(prism(P.map(([x,z])=>[x*1.004,z*1.004]),plinth,GRANITE,0,0,0));
    // Window bays along every edge: two floors of 1 × 2.2 m casements in white surrounds, a
    // string course at each floor and a white cornice under the eave.
    const pavilion=new Set([0,2]);
    const edge=i=>{
      const a=P[i],b=P[(i+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);
      const nx=-dz/len,nz=dx/len;                      // outward normal of a counter-clockwise edge
      return {a,b,dx,dz,len,nx,nz,ry:Math.atan2(nx,nz),mx:(a[0]+b[0])/2,mz:(a[1]+b[1])/2};
    };
    for(let i=0;i<P.length;i++){
      const {a,dx,dz,len,nx,nz,ry,mx,mz}=edge(i);
      stone.push(box(len+.1,.22,.3,WHITE,mx+nx*.1,plinth+3.9,mz+nz*.1,ry),box(len+.3,.5,.5,WHITE,mx+nx*.15,eave+plinth-.5,mz+nz*.15,ry));
      if(pavilion.has(i) || len<6 || !detail)continue;           // detail 0: windows come from the facade tile
      const n=Math.max(1,Math.floor(len/2.7)),pitch=len/n;
      for(let k=0;k<n;k++){
        const t=(k+.5)/n,px=a[0]+dx*t,pz=a[1]+dz*t;
        for(const y of [plinth+.9,plinth+4.9]){
          const frame=new T.Matrix4().makeTranslation(px+nx*.02,0,pz+nz*.02).multiply(new T.Matrix4().makeRotationY(ry));
          // Detail 1 keeps the triangle budget (≈ 280 windows): recessed pane, white jambs and sill.
          const win=detail>1?window_({w:1.05,h:2.2,y,cols:2,rows:3,detail,frame:FRAME,surround:WHITE,sill:true}):
            [box(1.05,2.2,.02,PANE,0,y,-.16),box(.16,2.2,.08,WHITE,-.6,y,.04),box(.16,2.2,.08,WHITE,.6,y,.04),box(1.45,.12,.2,WHITE,0,y-.12,.1)];
          for(const q of win){q.matrix=frame.clone().multiply(q.matrix||new T.Matrix4());stone.push(q);}
        }
      }
    }
    // Steep red hipped roofs over the south bar and both wings (ridge ≈ 14.5 m): tile rows from the
    // shared map, a dark ridge cap and small dormers low on each long slope (detail ≥ 1).
    const roof=(x0,z0,x1,z1,w)=>{
      const len=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(-(z1-z0),x1-x0);
      const M=new T.Matrix4().makeTranslation((x0+x1)/2,eave+plinth-.1,(z0+z1)/2).multiply(new T.Matrix4().makeRotationY(ry));
      const r=hipRoof({w:len,d:w,rise:5.6,color:0xffffff,overhang:.6,ridge:len-w});
      r.matrix=M.clone().multiply(r.matrix);roofs.push(r);
      const cap=box(len-w+.6,.28,.5,RIDGE,0,5.5,0);cap.matrix=M.clone().multiply(cap.matrix);stone.push(cap);
      if(detail>0){
        const run=len-w,n=Math.max(2,Math.round(run/16));
        for(let k=0;k<n;k++)for(const sd of [-1,1]){
          const x=-run/2+(k+.5)*run/n,zz=sd*(w/2)*.6,y=5.6*(1-Math.abs(zz)/(w/2+.6))-.55;
          const d=box(1.0,.9,1.0,0xd9d6cc,x,y,zz),pane=box(.6,.5,.06,PANE,x,y+.25,zz+sd*.52);
          d.matrix=M.clone().multiply(d.matrix);pane.matrix=M.clone().multiply(pane.matrix);stone.push(d,pane);
        }
      }
    };
    roof(-44,15.8,48,15.8,12.0);                      // south bar
    roof(-48,-21.5,-48,13,11.4);                        // west wing
    roof(48.4,-20,48.4,13,12.2);                        // east wing
    // Corner pavilions: white three-storey blocks across the chamfers with a Mansard roof,
    // a round-headed door, a two-column loggia and the plaque (south-west only).
    for(const [i,plaque] of [[0,true],[2,false]]){
      const {ry,mx,mz,nx,nz}=edge(i),w=8.6,d=6,h=eave+plinth+3.4;
      const M=new T.Matrix4().makeTranslation(mx-nx*(d/2-.6),0,mz-nz*(d/2-.6)).multiply(new T.Matrix4().makeRotationY(ry));
      // Grey-brick block with a white frontispiece bay (door, loggia, plaque) and white cornice/attic.
      const body=box(w,h-.5,d,detail?0xffffff:GREY,0,0,0);body.matrix=M.clone().multiply(body.matrix);brick.push(body);
      const parts=[box(4.6,h-.5,.3,WHITE,0,0,d/2+.1),box(w+.4,.5,d+.4,WHITE,0,h-.5,0),box(w*.9,.45,d*.9,WHITE,0,h,0)];
      // Mansard: a steep truncated pyramid with a flat top.
      // Square lathe turned 45° so its faces (not corners) meet the walls, squeezed to the w × d plan;
      // steep 2.6 m lower slope, then a low hipped cap (photo). Dormer: white surround, dark light.
      const k=Math.SQRT2,a0=w/2+.35,a1=w/2-.9;
      const mansard=lathe([[a0*k,0],[a1*k,2.6],[a1*k*.96,2.65],[0,3.2]],0xffffff,0,0,0,4);
      mansard.matrix=M.clone().multiply(pose(0,h+.4,0)).multiply(new T.Matrix4().makeScale(1,1,d/w)).multiply(new T.Matrix4().makeRotationY(Math.PI/4));roofs.push(mansard);
      parts.push(box(a1*k*1.1,.2,a1*k*1.1*d/w,RIDGE,0,h+3.0,0),box(1.3,1.25,.9,WHITE,0,h+.75,(a0-.55)*d/w),box(.8,.75,.05,FRAME,0,h+.95,(a0-.55)*d/w+.46));
      parts.push(box(2.0,3.3,.1,0x4a2c22,0,plinth-.2,d/2+.3));                 // double door
      parts.push(lathe([[0,0],[1.0,0],[1.0,.02],[0,.02]],0x2d3b45,0,plinth+3.1,d/2+.31,12));   // fanlight
      parts.push(box(.35,3.4,.25,WHITE,-1.2,plinth-.2,d/2+.3),box(.35,3.4,.25,WHITE,1.2,plinth-.2,d/2+.3),box(2.9,.4,.3,WHITE,0,plinth+4.3,d/2+.3));
      for(const sx of [-2.9,2.9])for(const q of window_({w:1.05,h:2.2,x:sx,y:plinth+.9,z:d/2+.2,cols:2,rows:detail?3:1,detail,frame:FRAME,surround:null}))parts.push(q);
      parts.push(box(w*.6,.25,1.2,WHITE,0,plinth+4.9,d/2+.5));                 // balcony slab
      parts.push(...balustrade({w:w*.56,h:.9,y:plinth+5.15,z:d/2+.95,detail}));
      for(const sx of [-1.9,1.9])parts.push(...column({r:.2,h:3.3,order:'tuscan',detail,x:sx,y:plinth+6.0,z:d/2+.8,plinth:false}));
      parts.push(box(w*.6,.5,1.6,WHITE,0,plinth+9.3,d/2+.3));
      for(const sx of [-1.0,1.0]){
        for(const q of window_({w:1.3,h:2.4,x:sx,y:plinth+6.2,z:d/2+.45,cols:2,rows:detail?3:1,detail,frame:FRAME,surround:null,arched:true}))parts.push(q);
      }
      for(const q of parts){q.matrix=M.clone().multiply(q.matrix||new T.Matrix4());stone.push(q);}
      if(plaque){
        const g=new T.PlaneGeometry(3.2,.75);
        signs.push(part(g,0xffffff,M.clone().multiply(pose(0,plinth+10.1,d/2+.28))));
      }
    }
    const tiles=ctx.canvas(detail?128:64,detail?128:64,tileSheet(TILE));
    tiles.wrapS=tiles.wrapT=T.RepeatWrapping;
    const roofMesh=ctx.merge(roofs,ctx.material({map:tiles,snow:1,flat:true}));planarUV(roofMesh.geometry,4);
    group.add(roofMesh);
    // 动振小楼 in the world frame, as renovated (THAD rendering and photo, Esri aerial; see header):
    // the taller entrance block on the west with its two-storey recessed portico to the north, a
    // white cornice band and a red-tile crown round a glazed skylight; the two-storey flat-roofed
    // wing on the east with the rendering's tall window strips on its north front.
    const dz=new T.Group(),dzBrick=[],dzPlain=[],dzRoof=[],dzGround=ctx.ground(1327.5,-1041);
    const RY=.103,HW=12.2,HE=8.8,ux=[Math.cos(RY),-Math.sin(RY)],uz=[Math.sin(RY),Math.cos(RY)];   // block axes (east, south)
    const at=(c,e,s)=>[c[0]+ux[0]*e+uz[0]*s,c[1]+ux[1]*e+uz[1]*s];
    const tone=detail?0xffffff:GREY;
    dzBrick.push(prism(DZW,HW-plinth,tone,0,dzGround+plinth,0),prism(DZE,HE-plinth,tone,0,dzGround+plinth,0));
    dzPlain.push(prism(DZW,plinth,GRANITE,0,dzGround,0),prism(DZE,plinth,GRANITE,0,dzGround,0));
    dzPlain.push(prism(DZW.map(([x,z])=>[x+(x-CW[0])*.02,z+(z-CW[1])*.02]),.9,WHITE,0,dzGround+HW,0));            // cornice band (photo)
    dzPlain.push(prism(DZE.map(([x,z])=>[x+(x-CE[0])*.012,z+(z-CE[1])*.012]),.35,WHITE,0,dzGround+HE,0));          // coping
    dzPlain.push(prism(DZE.map(([x,z])=>[x+(CE[0]-x)*.04,z+(CE[1]-z)*.04]),.1,0xb3b0a6,0,dzGround+HE+.3,0));        // pale flat roof (aerial)
    dzPlain.push(prism(DZW.map(([x,z])=>[x+(CW[0]-x)*.05,z+(CW[1]-z)*.05]),.1,0x9a9892,0,dzGround+HW+.85,0));
    {
      // Crown: red tile slopes (truncated hip, 13 × 14.5 m) round the 8.5 × 10 m skylight grid.
      const k=Math.SQRT2,w=13,d=14.5,y=dzGround+HW+.9;
      const crown=lathe([[w/2*k,0],[(w/2-2.2)*k,2.3]],0xffffff,0,0,0,4);
      crown.matrix=pose(CW[0],y,CW[1],RY).multiply(new T.Matrix4().makeScale(1,1,d/w)).multiply(new T.Matrix4().makeRotationY(Math.PI/4));dzRoof.push(crown);
      dzPlain.push(box(w-4.2,.25,(w-4.2)*d/w,WHITE,CW[0],y+2.25,CW[1],RY),box(w-5,.12,(w-5)*d/w,0x3d4c57,CW[0],y+2.5,CW[1],RY));
      if(detail>0){for(let i=-1;i<=1;i++)dzPlain.push(box(.16,.14,(w-5)*d/w,WHITE,...at(CW,i*2.1,0).slice(0,1),y+2.56,at(CW,i*2.1,0)[1],RY));
        for(let i=-1;i<=1;i++)dzPlain.push(box(w-5,.14,.16,WHITE,at(CW,0,i*2.6)[0],y+2.56,at(CW,0,i*2.6)[1],RY));}
      // North portico: a recess 7.2 m wide and 8.6 m high, a white one-storey porch on four columns
      // with a balustraded deck inside it, steps down to the road.
      const nf=-10.85,[rx,rz]=at(CW,0,nf);   // on the north face
      dzPlain.push(box(7.2,8.6,.5,0x33383d,rx,dzGround+plinth,rz,RY));
      const [qx,qz]=at(CW,0,nf-.9);
      dzPlain.push(box(6.4,.35,2.0,WHITE,qx,dzGround+plinth+3.3,qz,RY));
      for(const e of [-2.7,-.9,.9,2.7]){const [px,pz]=at(CW,e,nf-1.6);dzPlain.push(box(.3,3.3,.3,WHITE,px,dzGround+plinth,pz,RY));}
      const [bx,bz]=at(CW,0,nf-1.8);dzPlain.push(box(6.4,.8,.1,WHITE,bx,dzGround+plinth+3.65,bz,RY));
      for(let i=0;i<4;i++){const [sx,sz]=at(CW,0,nf-2.6-i*.4);dzPlain.push(box(9,plinth*(4-i)/4,.4,GRANITE,sx,dzGround,sz,RY));}
      // East wing, north front: five tall window strips (rendering).
      if(detail>0)for(let i=0;i<5;i++){const [wx,wz]=at(CE,-7.2+i*3.6,-8.88);dzPlain.push(box(1.3,5.8,.08,PANE,wx,dzGround+plinth+1.0,wz,RY));}
    }
    const root=new T.Group();root.add(group,dz);
    if(!detail){group.add(ctx.merge(stone.concat(brick),ctx.material({})));dz.add(ctx.merge(dzPlain.concat(dzBrick,dzRoof.map(p=>({...p,color:0x9c4e40}))),ctx.material({})));}
    else{
      group.add(ctx.merge(stone,ctx.material({})));
      const map=masonryTexture(ctx,{size:detail>1?512:256,pitch:1.2,brick:[.3,.09],mortar:'#8a8c8c',colors:['#63676d','#5c6066','#6a6e74','#575b61']});
      const brickMesh=ctx.merge(brick,ctx.material({map}));planarUV(brickMesh.geometry,1.2);group.add(brickMesh);
      group.add(ctx.merge(signs,ctx.material({map:plaqueTexture(ctx,{text:'清華學堂',w:512,h:128,seals:true})})));
      const dzMesh=ctx.merge(dzBrick,ctx.material({map}));planarUV(dzMesh.geometry,1.2);dz.add(dzMesh,ctx.merge(dzPlain,ctx.material({})));
      const dzTiles=ctx.merge(dzRoof,ctx.material({map:tiles,snow:1,flat:true}));planarUV(dzTiles.geometry,4);dz.add(dzTiles);
    }
    group.position.set(cx,anchor.ground,cz);
    group.rotation.y=ROT;
    return root;
  }
};
