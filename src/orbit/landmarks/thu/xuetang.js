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
// data/photo-trees.json. 动振小楼 (way/1337329588), the four-storey block inside the U that opened
// as a cream slab, is built here as a grey-brick annex with dark punched windows, a white parapet
// and the glazed roof lantern the aerial shows — no photo of it was found: facade is an estimate.
const GREY=0x6a6d70,TILE='#9c4e40',RIDGE=0x6b3328,WHITE=0xece8dd,FRAME=0x3a2a22,PANE=0x30363a;
// 动振小楼 footprint, world metres (art/tsinghua/campus.geojson), 15.2 m to the parapet (CNBH).
const DZ=[[1326.4,-1050.9],[1326.2,-1052.9],[1307.9,-1051.0],[1310.1,-1029.3],[1327.6,-1031.0],[1328.7,-1033.7],[1347.1,-1035.1],[1344.6,-1052.7]];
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
    // 动振小楼 in the world frame: grey-brick walls, four floors of dark punched windows at 3.6 m
    // bays, a white parapet, pale membrane roof and the 9 × 9 m glazed lantern (aerial); estimate.
    const dz=new T.Group(),dzBrick=[],dzPlain=[],dzGround=ctx.ground(1327.5,-1041),DZH=14.6;
    dzBrick.push(prism(DZ,DZH-plinth,detail?0xffffff:GREY,0,dzGround+plinth,0));
    dzPlain.push(prism(DZ,plinth,GRANITE,0,dzGround,0),prism(DZ,.6,WHITE,0,dzGround+DZH,0),prism(DZ.map(([x,z])=>[x*.9996+1327.5*.0004,z*.9996-1041*.0004]),.12,0x6f6d68,0,dzGround+DZH+.6,0));
    dzPlain.push(box(17,.14,17.5,0xb3b0a6,1337.5,dzGround+DZH+.72,-1043.6));   // pale membrane over the east part (aerial)
    dzPlain.push(box(9,2.2,9,0x435a66,1318.5,dzGround+DZH+.7,-1041),box(9.4,.25,9.4,WHITE,1318.5,dzGround+DZH+2.9,-1041));
    if(detail>0)for(let i=0;i<DZ.length;i++){
      const a=DZ[i],b=DZ[(i+1)%DZ.length],dx=b[0]-a[0],dzz=b[1]-a[1],len=Math.hypot(dx,dzz);if(len<6)continue;
      const nx=-dzz/len,nz=dx/len,ry=Math.atan2(nx,nz),n=Math.floor(len/3.6);
      for(let k=0;k<n;k++){const t=(k+.5)/n,px=a[0]+dx*t,pz=a[1]+dzz*t;
        for(let f=0;f<4;f++){const y=dzGround+plinth+.9+f*3.4;dzPlain.push(box(1.5,1.7,.06,PANE,px+nx*.02,y,pz+nz*.02,ry),box(1.7,.12,.16,WHITE,px+nx*.06,y-.12,pz+nz*.06,ry));}}
    }
    const root=new T.Group();root.add(group,dz);
    if(!detail){group.add(ctx.merge(stone.concat(brick),ctx.material({})));dz.add(ctx.merge(dzPlain.concat(dzBrick),ctx.material({})));}
    else{
      group.add(ctx.merge(stone,ctx.material({})));
      const map=masonryTexture(ctx,{size:detail>1?512:256,pitch:1.2,brick:[.3,.09],mortar:'#8a8c8c',colors:['#63676d','#5c6066','#6a6e74','#575b61']});
      const brickMesh=ctx.merge(brick,ctx.material({map}));planarUV(brickMesh.geometry,1.2);group.add(brickMesh);
      group.add(ctx.merge(signs,ctx.material({map:plaqueTexture(ctx,{text:'清華學堂',w:512,h:128,seals:true})})));
      const dzMesh=ctx.merge(dzBrick,ctx.material({map}));planarUV(dzMesh.geometry,1.2);dz.add(dzMesh,ctx.merge(dzPlain,ctx.material({})));
    }
    group.position.set(cx,anchor.ground,cz);
    group.rotation.y=ROT;
    return root;
  }
};
