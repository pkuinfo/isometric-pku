import {STONE,GRANITE,column,window_,balustrade,hipRoof,box,lathe,part,pose,prism,masonryTexture,plaqueTexture,planarUV} from '../lib/classical.js';

// 清华学堂 (Emil Fischer, 1909–11; east half 1916–18): two-storey German-classical block in grey
// 青砖 with white string courses and window surrounds, steep red-tile hipped roofs, and white
// corner pavilions under Mansard roofs at the south-west and south-east corners. The plan is the
// OSM footprint (an 88 m south bar with wings running north at both ends, chamfered corners);
// the south-west pavilion carries the "清華學堂" plaque (那桐, 1911) over a balcony loggia with two
// columns. Eave 8.6 m / ridge 14.5 m; window pitch and pavilion width are estimates (±10 %).
const GREY=0x8b8c8a,RED_TILE=0xa8584c,ROOF_TILE=0x8a4a3c,WHITE=0xece8dd,FRAME=0x3a2a22,PANE=0x30363a;
const ROT=4.9*Math.PI/180;
// Footprint (art/tsinghua/source.osm.gz) in the local frame: x along the south bar, +z south,
// counter-clockwise seen from above. Edge 0 = south-west chamfer, edge 2 = south-east chamfer.
const P=[[-54.0,12.1],[-41.9,22.2],[46.3,22.2],[54.9,12.3],[54.9,-21.1],[42.0,-21.1],[42.0,-1.5],[32.1,9.4],[-29.8,9.4],[-41.9,-1.7],[-42.0,-22.6],[-54.0,-22.6]];

export default {
  id:'thu-xuetang',campus:'thu',replaces:['way/83805067'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),brick=[],stone=[],signs=[];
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
    // Steep red hipped roofs over the south bar and both wings (ridge ≈ 14.5 m).
    const roof=(x0,z0,x1,z1,w)=>{
      const len=Math.hypot(x1-x0,z1-z0),ry=Math.atan2(-(z1-z0),x1-x0);
      const r=hipRoof({w:len,d:w,rise:5.6,color:ROOF_TILE,overhang:.6,ridge:len-w});
      r.matrix=new T.Matrix4().makeTranslation((x0+x1)/2,eave+plinth-.1,(z0+z1)/2).multiply(new T.Matrix4().makeRotationY(ry)).multiply(r.matrix);
      stone.push(r);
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
      const mansard=lathe([[a0*k,0],[a1*k,2.6],[a1*k*.96,2.65],[0,3.2]],RED_TILE,0,0,0,4);
      mansard.matrix=pose(0,h+.4,0).multiply(new T.Matrix4().makeScale(1,1,d/w)).multiply(new T.Matrix4().makeRotationY(Math.PI/4));
      parts.push(mansard,box(1.3,1.25,.9,WHITE,0,h+.75,(a0-.55)*d/w),box(.8,.75,.05,FRAME,0,h+.95,(a0-.55)*d/w+.46));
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
    if(!detail){group.add(ctx.merge(stone.concat(brick),ctx.material({})));}
    else{
      group.add(ctx.merge(stone,ctx.material({})));
      const map=masonryTexture(ctx,{size:detail>1?512:256,pitch:1.2,brick:[.3,.09],mortar:'#9d9e9a',colors:['#878986','#7f817e','#8f918d','#767875']});
      const brickMesh=ctx.merge(brick,ctx.material({map}));planarUV(brickMesh.geometry,1.2);group.add(brickMesh);
      group.add(ctx.merge(signs,ctx.material({map:plaqueTexture(ctx,{text:'清華學堂',w:512,h:128,seals:true})})));
    }
    group.position.set(cx,anchor.ground,cz);
    group.rotation.y=ROT;
    return group;
  }
};
