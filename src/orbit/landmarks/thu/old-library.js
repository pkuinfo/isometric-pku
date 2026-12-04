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
    // Entrance: granite double stair between cheek walls, globe lamps at the landing.
    plain.push(...steps({w:7,n:9,rise:.16,tread:.33,x:-28.5,z:-21,cheeks:true}));
    plain.push(box(8,1.44,2,GRANITE,-28.5,0,-22.2));
    for(const s of [-1,1])plain.push(...lampPost({x:-28.5+s*3.2,y:1.44,z:-22.2,h:3.2,detail}));
    plain.push(box(2.6,3.8,.2,0x3a3028,-28.5,1.44,-21.2));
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
    const mesh=ctx.merge(walls,ctx.material({map,snow:.5,flat:true}));
    planarUV(mesh.geometry,[4.2,11.3],[2.1,-plinth]);
    group.add(mesh,ctx.merge(plain,ctx.material({snow:.8,flat:true})));
    group.position.set(anchor.center.x,anchor.ground,anchor.center.z);
    group.rotation.y=3.0*Math.PI/180;
    return group;
  }
};
