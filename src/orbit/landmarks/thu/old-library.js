import {GRANITE,steps,lampPost,hipRoof,box,prism,planarUV} from '../lib/classical.js';
import {sphere} from '../lib/geometry.js';
import {bikeRow} from '../lib/forecourt.js';

// 清华图书馆老馆 (Murphy 1916–19 east wing; 杨廷宝 1930–31 extension): red-brown brick with grey
// granite plinth, tall round-arched steel-sash windows on the upper floor over rectangular ones,
// broad-eaved grey-tile hipped roofs, and a granite double stair with two globe lamp standards at
// the entrance (west front of the 1931 block). Plan = OSM relation 20779765 (outer ring with the
// inner light-well). 15.7 m is the remote-sensing roof median; eave 12.5 m is an estimate.
// Round 11 (critique 10 #13): the brick is a pink-red face brick (2018年清華老館正門.jpg in low sun,
// Old_library_of_Tsinghua_University.jpg overcast: salmon #c89080 lit, #a8695a in shade), painted
// as running-bond courses with per-brick tint so it reads as masonry, not a flat red; the roofs are
// a pale weathered grey tile (Esri aerial: #b6ae98 lit, #7d785f shade — the old 0x6f6b60 read khaki),
// drawn with tile rows; Boston ivy covers the south faces of the 1919 wing too; bikes stand in
// rows below the entrance stair (both photos). Brick tones are estimates ± one step.
// Round 34 (critique 32, Old_library_of_Tsinghua_University.jpg + thu11/aerial_library.jpg): the
// tile read pale olive-sage in the render; the aerial's lit slopes are a neutral warm grey and the
// photo's roof edge dark, so the tile is a darker neutral grey and the jitter carries no yellow.
// The eaves were a zero-thickness edge: they are now ≈ 2 m deep with a dark timber soffit, a
// fascia board and rafter-end brackets under them (the photo's deep shadowed eave line).
const TILE='#6f6c66',FASCIA=0x4a3228,SOFFIT=0x3a2c24,TRIM=0xcfc7b8,TRIM_CSS='#cfc7b8';
// Round 28 (critique 30, refs/critique7/thu_library_ref.jpg, overcast): the brick is a brown-red,
// not salmon — the old tones rendered pink under the scene light; mortar a light grey.
const BRICKS=['#a3644f','#985a46','#ac6c57','#8f523f','#a66853'],MORTAR='#bba99b';
// Roofs: low hips of weathered grey clay tile over very broad eaves with a dark-brown timber fascia
// and exposed brackets (2018年清華老館正門.jpg, Old_library_of_Tsinghua_University.jpg).
const OUTER=[[35.6,65.0],[50.8,65.1],[50.9,42.9],[75.6,43.3],[75.0,-6.2],[48.5,-6.9],[32.1,-23.2],[-0.2,-22.2],[-0.8,-49.2],[-1.1,-63.2],[-36.6,-62.5],[-49.1,-62.5],[-74.6,-61.7],[-74.9,-47.6],[-17.6,-47.3],[-17.4,-21.7],[-39.5,-21.0],[-39.2,-5.7],[-17.4,-5.9],[-17.4,-2.2],[0.5,-2.3],[0.4,-6.4],[20.2,-6.5],[25.5,-1.0],[35.2,9.0],[35.0,26.1],[31.1,26.3],[31.3,43.2],[35.0,43.3]];

// Clay tile sheet (4 × 4 m when projected at pitch 4): 0.5 m courses with a shaded lower edge, pan
// seams and per-tile tonal jitter, coarse enough to read at the search extent (critique 10 #13).
function tileSheet(base,shade='rgba(0,0,0,.30)'){
  return (c,w,h)=>{
    c.fillStyle=base;c.fillRect(0,0,w,h);
    let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    const rows=8,cols=16,rh=h/rows,cw=w/cols;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const v=r()>.5?255:0;c.fillStyle=`rgba(${v},${v},${v},${(.02+r()*.035).toFixed(3)})`;c.fillRect(i*cw,j*rh,cw,rh);}
    c.fillStyle=shade;for(let j=0;j<rows;j++)c.fillRect(0,j*rh+rh*.72,w,rh*.28);
    c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<cols;i++)c.fillRect(i*cw,0,Math.max(1,cw*.12),h);
  };
}

export default {
  id:'thu-old-library',campus:'thu',replaces:['relation/20779765'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),walls=[],plain=[],roofs=[];
    const plinth=1.2,eave=12.5;
    plain.push(prism(OUTER.map(([x,z])=>[x*1.003,z*1.003]),plinth,GRANITE,0,0,0));
    walls.push(prism(OUTER,eave-plinth,0xffffff,0,plinth,0));
        // Hipped red-tile roofs over the main rectangular wings of the plan.
    const OH=2.0;
    const wing=(x0,z0,x1,z1,rise)=>{
      const w=Math.abs(x1-x0),d=Math.abs(z1-z0);
      const r=hipRoof({w:Math.max(w,d),d:Math.min(w,d),rise,color:0xffffff,overhang:OH,ridge:Math.abs(w-d)});   // tinted by the tile map
      const m=new T.Matrix4().makeTranslation((x0+x1)/2,eave-.2,(z0+z1)/2);
      if(d>w)m.multiply(new T.Matrix4().makeRotationY(Math.PI/2));
      r.matrix=m.multiply(r.matrix);roofs.push(r);
      // Eave: a dark soffit slab under the whole overhang, a fascia board round its edge, and
      // rafter-end brackets every 1.6 m along the long sides (detail ≥ 1).
      const cx=(x0+x1)/2,cz=(z0+z1)/2,W=w+2*OH,D=d+2*OH;
      plain.push(box(W,.3,D,SOFFIT,cx,eave-.5,cz));
      plain.push(box(W+.1,.35,.12,FASCIA,cx,eave-.55,cz+D/2),box(W+.1,.35,.12,FASCIA,cx,eave-.55,cz-D/2),
        box(.12,.35,D+.1,FASCIA,cx+W/2,eave-.55,cz),box(.12,.35,D+.1,FASCIA,cx-W/2,eave-.55,cz));
      if(detail>0){
        for(let t=-W/2+.8;t<W/2;t+=1.6)for(const s of [-1,1])plain.push(box(.16,.32,OH-.2,FASCIA,cx+t,eave-.82,cz+s*(d/2+OH/2)));
        for(let t=-D/2+.8;t<D/2;t+=1.6)for(const s of [-1,1])plain.push(box(OH-.2,.32,.16,FASCIA,cx+s*(w/2+OH/2),eave-.82,cz+t));
      }
    };
    wing(-75,-62,-1,-47,3.2);                          // north bar
    wing(-17.5,-47,0.5,-2,3.4);                         // 1931 west stack block
    wing(-39.5,-21,-17.4,-6,3.0);
    wing(0.5,-22,32,-6,3.2);
    wing(35,-7,75.5,43,4.6);                            // 1919 Murphy east wing
    wing(31,26,51,65,3.4);
    wing(25,-6,36,9,2.4);
    // Entrance (2018年清華老館正門.jpg, Old_library_of_Tsinghua_University.jpg): the 1931 entrance
    // tower stands on the chamfered corner where the 杨廷宝 block meets Murphy's east wing, facing
    // south-west — the plan's 45° edge (20.2,-6.5)–(35.2,9.0). Granite stair between cheek walls up
    // to a landing with two globe lamp standards, dark double door. (It was on the north face of the
    // block, in the yard, before: wrong side.) Stair as one straight flight: the real one splits
    // into side flights (estimate).
    const door=new T.Group();
    door.position.set(27.7,0,1.25);door.rotation.y=3*Math.PI/4;   // local +z = into the building (north-east)
    const dp=[];
    dp.push(...steps({w:7,n:9,rise:.16,tread:.33,x:0,z:-2.2,cheeks:true}));
    dp.push(box(8,1.44,2.2,GRANITE,0,0,-1.1));
    // Two lamp standards on the stair cheeks (thu_library_ref.jpg): a granite pedestal on the
    // cheek wall, a dark post and a cluster of five globes (critique 11 #7).
    for(const s of [-1,1]){
      dp.push(box(.9,1.5,.9,GRANITE,s*3.6,1.44,-2.0),box(1.1,.18,1.1,GRANITE,s*3.6,2.94,-2.0));
      dp.push(...lampPost({x:s*3.6,y:3.1,z:-2.0,h:2.6,detail}));
      if(detail>0)for(const [dx,dz] of [[.42,0],[-.42,0],[0,.42],[0,-.42]])dp.push(sphere(.2,0xf2efe6,s*3.6+dx,5.2,-2.0+dz,6,5));
    }
    // Doorway (thu_library_ref.jpg): dark double doors with a glazed transom in a pale stone
    // surround, set in the ivy.
    dp.push(box(3.6,4.9,.16,TRIM,0,1.44,-.06),box(2.6,3.3,.2,0x2e2620,0,1.44,-.1),box(2.6,.9,.2,0x56646a,0,4.84,-.1));
    dp.push(box(2.6,.12,.24,TRIM,0,4.74,-.12),box(.08,3.3,.24,0x4a3e34,0,1.44,-.12));
    door.add(ctx.merge(dp,ctx.material({snow:.8,flat:true})));
    group.add(door);
    // Facade tile 4.2 m × 11.3 m: a rectangular ground-floor window under a tall arched steel sash.
    const map=ctx.canvas(128,detail?352:176,(c,w,h)=>{
      c.translate(0,h);c.scale(1,-1);
      const sx=w/4.2,sy=h/11.3;
      // Running-bond courses, 0.15 m (two real courses) × 0.52 m so they still read at the texel size.
      c.fillStyle=MORTAR;c.fillRect(0,0,w,h);
      {let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;const ch=sy*.15,cw=sx*.525,rows=Math.round(h/ch),cols=Math.round(w/cw);
        for(let j=0;j<rows;j++)for(let i=-1;i<=cols;i++){c.fillStyle=BRICKS[(r()*BRICKS.length)|0];c.fillRect(i*cw+(j%2)*cw/2+.6,j*ch+.5,cw-1.2,ch-1);}}
      // Steel sashes (thu_library_ref.jpg): thin dark frames round a dense grid of small panes —
      // 4 across, ≈ 0.8 m courses, a fan of glazing bars in the arched head — whose glass mirrors
      // the sky (light grey-blue above, darker low); a pale stone apron panel under each arched
      // window and a small round oculus between the arch heads.
      const FR='#3b3632';
      const glassFill=(x,y,ww,hh)=>{const gr=c.createLinearGradient(0,y,0,y+hh);gr.addColorStop(0,'#3f4b51');gr.addColorStop(1,'#7f8d92');c.fillStyle=gr;c.fillRect(x,y,ww,hh);};
      const win=(x,y,ww,hh,arch)=>{
        c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-sx*.08,y-sy*.06,ww+sx*.16,sy*.12);
        c.fillStyle=FR;c.fillRect(x,y,ww,hh);
        const b=sx*.06;glassFill(x+b,y+b,ww-2*b,hh-(arch?b:2*b));
        if(arch){c.fillStyle=FR;c.beginPath();c.arc(x+ww/2,y+hh,ww/2,0,Math.PI);c.fill();
          const gr=c.createLinearGradient(0,y+hh,0,y+hh+ww/2);gr.addColorStop(0,'#7f8d92');gr.addColorStop(1,'#93a0a4');c.fillStyle=gr;
          c.beginPath();c.arc(x+ww/2,y+hh,ww/2-b,0,Math.PI);c.fill();
          c.strokeStyle=FR;c.lineWidth=Math.max(1,sx*.035);c.beginPath();
          for(let k=1;k<4;k++){const a=k*Math.PI/4;c.moveTo(x+ww/2,y+hh);c.lineTo(x+ww/2+Math.cos(a)*ww/2,y+hh+Math.sin(a)*ww/2);}
          c.stroke();c.beginPath();c.arc(x+ww/2,y+hh,ww*.22,0,Math.PI);c.stroke();}
        c.fillStyle=FR;const bar=Math.max(1,sx*.035);
        for(let i=1;i<4;i++)c.fillRect(x+ww*i/4-bar/2,y,bar,hh);
        const rows=Math.max(2,Math.round(hh/sy/.8));for(let j=1;j<rows;j++)c.fillRect(x,y+hh*j/rows-bar/2,ww,bar);
        c.fillStyle=TRIM_CSS;c.fillRect(x-sx*.15,y-sy*.14,ww+sx*.3,sy*.12);
      };
      win(1.3*sx,1.0*sy,1.6*sx,2.3*sy,false);
      c.fillStyle='#bdb3a5';c.fillRect(1.0*sx,3.55*sy,2.2*sx,.85*sy);                 // stone apron under the arch
      c.fillStyle='rgba(0,0,0,.12)';c.fillRect(1.0*sx,4.32*sy,2.2*sx,.08*sy);
      win(1.0*sx,4.4*sy,2.2*sx,4.9*sy,true);
      for(const ox of [0,w]){c.fillStyle=TRIM_CSS;c.beginPath();c.arc(ox,9.9*sy,.42*sx,0,7);c.fill();
        c.fillStyle='#5a6266';c.beginPath();c.arc(ox,9.9*sy,.3*sx,0,7);c.fill();}
    });
    map.wrapS=map.wrapT=T.RepeatWrapping;
    // Boston ivy (爬山虎) round the entrance (refs/critique7/thu_library_ref.jpg = Commons
    // Old_library_of_Tsinghua_University.jpg, 2018年清華老館正門.jpg: the entrance tower front is
    // green to the eaves except the door, and so is the east wing's face to its right; the arched
    // 1931 front to the left is bare). Extents estimated from the photos. Leaf
    // clusters on a cut-out sheet 0.12 m off the brick, material vine: leaves in summer, red-brown
    // in autumn (shared phenology), bare in winter.
    if(detail>0){
      // Landscape canvas (round 28): the sheets are ≈ 21 m wide × 11 m tall, so a portrait 256 × 512
      // map stretched every leaf 4× sideways into streaks; 512 × 256 keeps texels square (≈ 24 px/m
      // on the half-sheet at the door), 1.5× at full detail.
      const LS=detail>1?1.5:1;
      const leaves=ctx.canvas(512*LS,256*LS,(c,w,h)=>{
        c.clearRect(0,0,w,h);
        let s=17;const r=()=>(s=(s*16807)%2147483647)/2147483647;
        const greens=['#3f5c2c','#4c6a34','#5a7a3d','#466233','#365227'];
        // Round 12 (critique 11 #7): an irregular cover, not a rectangle — coverage is a low-
        // frequency field (three sines) that rises from the ground, fades to nothing well below the
        // eaves with climbing fingers, and bites in from the sides at different heights per sheet
        // half; bare brick shows through as holes where the field dips.
        const field=(x,y)=>{
          const u=x/w,v=y/h;                                      // v = 0 at the eaves, 1 at the plinth
          let f=.62+.45*v-.7*Math.max(0,.05-v)/.05;
          f+=.22*Math.sin(u*19+v*3)+.18*Math.sin(u*7.3-v*11+1.7)+.16*Math.sin(u*31+v*23+.4)+.12*Math.sin(v*41+u*5);
          f-=.35*Math.pow(Math.max(0,.1-Math.min(u,1-u))/.1,2);     // ragged sides
          return f;
        };
        for(let i=0;i<5200*LS*LS;i++){
          const x=r()*w,y=r()*h;
          if(r()>field(x,y))continue;
          // Depth (critique 30: the ivy read as a flat green patch): each leaf cluster casts a dark
          // under-shadow down and to the right and catches a light rim on its upper left.
          const rad=(3.5+r()*7)*LS;
          c.fillStyle='rgba(22,34,14,.85)';c.beginPath();c.arc(x+rad*.35,y+rad*.45,rad,0,7);c.fill();
          c.fillStyle=greens[(r()*greens.length)|0];c.beginPath();c.arc(x,y,rad,0,7);c.fill();
          c.fillStyle='rgba(150,180,95,.35)';c.beginPath();c.arc(x-rad*.3,y-rad*.3,rad*.5,0,7);c.fill();
        }
        // Tendrils climbing above the mass towards the eaves.
        for(let k=0;k<9;k++){const x=w*(.05+r()*.9),top=h*(.02+r()*.2);c.fillStyle=greens[1];for(let y=top;y<h*.45;y+=5){c.beginPath();c.arc(x+Math.sin(y*.05+k)*8,y,2+r()*3,0,7);c.fill();}}
        // Windows peep through; the right half (used by the entrance face) keeps the door and
        // landing clear at its centre bottom.
        for(let i=0;i<14;i++){const x=r()*w,y=h*.2+r()*h*.7;c.clearRect(x,y,w*.05,h*.05);}
        c.clearRect(w*.66,h*.6,w*.18,h*.4);
      });
      leaves.wrapS=leaves.wrapT=T.ClampToEdgeWrapping;
      const inside=(x,z)=>{let hit=false;for(let i=0,j=OUTER.length-1;i<OUTER.length;j=i++){const [xi,zi]=OUTER[i],[xj,zj]=OUTER[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)hit=!hit;}return hit;};
      const sheets=[];
      // South faces of the 1919 east wing and the south-east wing carry the ivy as well (critique 10 #13).
      for(const [a,b,y0,y1,doorway] of [[[20.2,-6.5],[35.2,9.0],plinth,eave-.4,true],[[35.2,9.0],[35.0,26.1],plinth,eave-.4,false],
        [[50.9,42.9],[75.6,43.3],plinth,eave-.6,false],[[35.6,65.0],[50.8,65.1],plinth,eave-.6,false]]){
        const len=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=-(b[1]-a[1])/len,nz=(b[0]-a[0])/len;
        const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(inside(mx+nx,mz+nz)){nx=-nx;nz=-nz;}
        const g=new T.PlaneGeometry(len,y1-y0);
        if(doorway){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,.5+uv.getX(i)*.5);}   // right half of the sheet: the doorway hole
        g.applyMatrix4(new T.Matrix4().makeRotationY(Math.atan2(nx,nz)));
        g.translate(mx+nx*.12,(y0+y1)/2,mz+nz*.12);
        sheets.push({geometry:g,color:0xffffff});
      }
      group.add(ctx.merge(sheets,ctx.material({map:leaves,alphaTest:.5,vine:true,side:T.DoubleSide,snow:.3})));
    }
    const mesh=ctx.merge(walls,ctx.material({map,snow:.5,flat:true}));
    planarUV(mesh.geometry,[4.2,11.3],[2.1,-plinth]);
    // Tile rows on the roofs: top-down projection of a 3 × 3 m tile sheet (rows read on every slope).
    const tiles=ctx.canvas(detail?128:64,detail?128:64,tileSheet(TILE,'rgba(0,0,0,.22)'));
    tiles.wrapS=tiles.wrapT=T.RepeatWrapping;
    const roofMesh=ctx.merge(roofs,ctx.material({map:tiles,snow:1,flat:true}));
    planarUV(roofMesh.geometry,4);
    group.add(mesh,roofMesh,ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=3.0*Math.PI/180;
    const root=new T.Group();root.add(group);
    // Bikes in rows on the forecourt below the stair (both photos), in world metres: the stair
    // centre is local (27.7, 1.25) turned by the group's 3°, facing south-west.
    if(detail>0){
      const c=Math.cos(3*Math.PI/180),sn=Math.sin(3*Math.PI/180),W=(x,z)=>[anchor.center.x+x*c+z*sn,anchor.center.z-x*sn+z*c];
      const bikes=[],out=[-Math.SQRT1_2,Math.SQRT1_2];
      for(const [d,len] of [[11.5,18],[14.5,14]]){
        const mx=27.7+out[0]*d,mz=1.25+out[1]*d,ux=out[1],uz=-out[0];
        bikeRow(bikes,ctx,W(mx-ux*len/2,mz-uz*len/2),W(mx+ux*len/2,mz+uz*len/2),out,detail,d|0);
      }
      root.add(ctx.merge(bikes,ctx.material({snow:.6,flat:true})));
    }
    return root;
  }
};
