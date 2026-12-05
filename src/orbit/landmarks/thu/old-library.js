import {GRANITE,steps,lampPost,hipRoof,box,prism,planarUV} from '../lib/classical.js';

// 清华图书馆老馆 (Murphy 1916–19 east wing; 杨廷宝 1930–31 extension): red-brown brick with grey
// granite plinth, tall round-arched steel-sash windows on the upper floor over rectangular ones,
// broad-eaved grey-tile hipped roofs, and a granite double stair with two globe lamp standards at
// the entrance (west front of the 1931 block). Plan = OSM relation 20779765 (outer ring with the
// inner light-well). 15.7 m is the remote-sensing roof median; eave 12.5 m is an estimate.
const BRICK='#a8695a',TILE=0x6f6b60,FASCIA=0x5e3b2d,TRIM=0xcfc7b8,TRIM_CSS='#cfc7b8';
// Roofs: low hips of weathered grey clay tile over very broad eaves with a dark-brown timber fascia
// and exposed brackets (2018年清華老館正門.jpg, Old_library_of_Tsinghua_University.jpg).
const OUTER=[[35.6,65.0],[50.8,65.1],[50.9,42.9],[75.6,43.3],[75.0,-6.2],[48.5,-6.9],[32.1,-23.2],[-0.2,-22.2],[-0.8,-49.2],[-1.1,-63.2],[-36.6,-62.5],[-49.1,-62.5],[-74.6,-61.7],[-74.9,-47.6],[-17.6,-47.3],[-17.4,-21.7],[-39.5,-21.0],[-39.2,-5.7],[-17.4,-5.9],[-17.4,-2.2],[0.5,-2.3],[0.4,-6.4],[20.2,-6.5],[25.5,-1.0],[35.2,9.0],[35.0,26.1],[31.1,26.3],[31.3,43.2],[35.0,43.3]];

export default {
  id:'thu-old-library',campus:'thu',replaces:['relation/20779765'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),walls=[],plain=[];
    const plinth=1.2,eave=12.5;
    plain.push(prism(OUTER.map(([x,z])=>[x*1.003,z*1.003]),plinth,GRANITE,0,0,0));
    walls.push(prism(OUTER,eave-plinth,0xffffff,0,plinth,0));
    plain.push(prism(OUTER.map(([x,z])=>[x*1.02,z*1.02]),.5,FASCIA,0,eave-.5,0));   // eaves fascia
    // Hipped red-tile roofs over the main rectangular wings of the plan.
    const wing=(x0,z0,x1,z1,rise)=>{
      const w=Math.abs(x1-x0),d=Math.abs(z1-z0);
      const r=hipRoof({w:Math.max(w,d),d:Math.min(w,d),rise,color:TILE,overhang:1.2,ridge:Math.abs(w-d)});
      const m=new T.Matrix4().makeTranslation((x0+x1)/2,eave-.2,(z0+z1)/2);
      if(d>w)m.multiply(new T.Matrix4().makeRotationY(Math.PI/2));
      r.matrix=m.multiply(r.matrix);plain.push(r);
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
    for(const s of [-1,1])dp.push(...lampPost({x:s*3.2,y:1.44,z:-1.6,h:3.2,detail}));
    dp.push(box(2.6,3.8,.2,0x3a3028,0,1.44,-.08));
    door.add(ctx.merge(dp,ctx.material({snow:.8,flat:true})));
    group.add(door);
    // Facade tile 4.2 m × 11.3 m: a rectangular ground-floor window under a tall arched steel sash.
    const map=ctx.canvas(128,detail?352:176,(c,w,h)=>{
      c.translate(0,h);c.scale(1,-1);
      const sx=w/4.2,sy=h/11.3;
      c.fillStyle=BRICK;c.fillRect(0,0,w,h);
      c.fillStyle='rgba(0,0,0,.07)';for(let y=0;y<h;y+=sy*.3)c.fillRect(0,y,w,1);
      const win=(x,y,ww,hh,arch)=>{
        c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-sx*.08,y-sy*.06,ww+sx*.16,sy*.12);
        c.fillStyle='#4a4440';c.fillRect(x,y,ww,hh);c.fillStyle='#4e5e66';c.fillRect(x+sx*.07,y+sy*.07,ww-sx*.14,hh-sy*.14);
        if(arch){c.fillStyle='#4a4440';c.beginPath();c.arc(x+ww/2,y+hh,ww/2,0,Math.PI);c.fill();c.fillStyle='#4e5e66';c.beginPath();c.arc(x+ww/2,y+hh,ww/2-sx*.07,0,Math.PI);c.fill();}
        c.fillStyle='#4a4440';for(let i=1;i<3;i++)c.fillRect(x+ww*i/3-1,y,2,hh+(arch?ww/2:0));
        for(let j=1;j<Math.round(hh/sy/1.1);j++)c.fillRect(x,y+hh*j/Math.round(hh/sy/1.1)-1,ww,2);
        c.fillStyle=TRIM_CSS;c.fillRect(x-sx*.15,y-sy*.14,ww+sx*.3,sy*.12);
      };
      win(1.3*sx,1.0*sy,1.6*sx,2.3*sy,false);
      win(1.0*sx,4.4*sy,2.2*sx,4.9*sy,true);
    });
    map.wrapS=map.wrapT=T.RepeatWrapping;
    // Boston ivy (爬山虎) round the entrance (refs/critique7/thu_library_ref.jpg = Commons
    // Old_library_of_Tsinghua_University.jpg, 2018年清華老館正門.jpg: the entrance tower front is
    // green to the eaves except the door, and so is the east wing's face to its right; the arched
    // 1931 front to the left is bare). Extents estimated from the photos. Leaf
    // clusters on a cut-out sheet 0.12 m off the brick, material vine: leaves in summer, red-brown
    // in autumn (shared phenology), bare in winter.
    if(detail>0){
      const leaves=ctx.canvas(256,512,(c,w,h)=>{
        c.clearRect(0,0,w,h);
        let s=17;const r=()=>(s=(s*16807)%2147483647)/2147483647;
        const greens=['#3f5c2c','#4c6a34','#5a7a3d','#466233','#365227'];
        for(let i=0;i<4000;i++){
          const x=r()*w,y=r()*h,edge=Math.min(x,w-x)/w;          // thinner towards the sheet edges
          if(r()>.35+edge*2.6)continue;
          if(y<h*.12 && r()>.4)continue;                           // ragged top under the eaves
          c.fillStyle=greens[(r()*greens.length)|0];c.beginPath();c.arc(x,y,4+r()*8,0,7);c.fill();
        }
        // Windows peep through; the right half (used by the entrance face) keeps the door and
        // landing clear at its centre bottom.
        for(let i=0;i<14;i++){const x=r()*w,y=h*.2+r()*h*.7;c.clearRect(x,y,w*.05,h*.05);}
        c.clearRect(w*.66,h*.6,w*.18,h*.4);
      });
      leaves.wrapS=leaves.wrapT=T.ClampToEdgeWrapping;
      const inside=(x,z)=>{let hit=false;for(let i=0,j=OUTER.length-1;i<OUTER.length;j=i++){const [xi,zi]=OUTER[i],[xj,zj]=OUTER[j];if((zi>z)!==(zj>z)&&x<(xj-xi)*(z-zi)/(zj-zi)+xi)hit=!hit;}return hit;};
      const sheets=[];
      for(const [a,b,y0,y1,doorway] of [[[20.2,-6.5],[35.2,9.0],plinth,eave-.4,true],[[35.2,9.0],[35.0,26.1],plinth,eave-.4,false]]){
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
    group.add(mesh,ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=3.0*Math.PI/180;
    return group;
  }
};
