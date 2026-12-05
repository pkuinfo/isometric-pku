// 农园食堂 (农园餐厅; refits 2019 and 2023): a two-storey grey stone-clad canteen. From photos
// $S/refs/pku-daily/nongyuan/01–06: grey stone panels, a glazed ground floor behind slim columns, a
// thin sloping metal canopy carried high on tall white columns over the east end (03, 04), a
// lean-to glass prism under it (01, 02, 06) and a wide flight of steps up to the glazed entrance (05).
// 02 looks west along the road at sunset (西山 on the horizon), so the canopy, prism and plaza are at
// the north-east corner facing east. Footprint, the open court in the south wing, the 2° skew and
// the 10.3 m height come from the voxel model; the prism, canopy and steps sizes, and the upper-floor
// window band on the other fronts, are photo estimates (the west and south fronts are not
// photographed and are kept as plain stone with that band).
// Roofs: 01 (2016, from the north-east) shows dark grey tiled pitched roofs, not a flat deck — a
// long north–south gable over the east range (gable end with one window facing north) and an
// east–west gable behind the stair tower. Esri World Imagery (reference only) adds a narrow
// north–south gable along the west range with the flat kitchen roof between them, three small
// skylights on the west slope of the east gable and flat roofs over the north strip and the south
// wing with its court. Plan extents from the imagery (±1 m); ridge heights are estimates (≈ 33°).
import {atlas} from '../lib/paint.js';
import {box,cylinder,part} from '../lib/geometry.js';
import {offset} from '../lib/massing.js';
import {metres,elevation,pane,plate,band} from '../lib/campus.js';
import {roofTiles} from '../lib/facade.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';

const X0=183,Z0=496,SKEW=.035,H=10.3,STONE='#8f8c8b';
// Footprint (local x east, z south, origin X0,Z0), edges ordered with outward normals on the left.
const FOOT=[[-7.5,53],[28,53],[28,-52],[-27.5,-52],[-27.5,20.5],[-7.5,20.5]];
const COURT=[[2,16],[19.5,16],[19.5,31],[2,31]];   // open court, walls facing in
// Pitched roofs [x0,z0,x1,z1, ridge along 'x'|'z', rise] over the flat roof at H (imagery + estimates).
const GABLES=[[8.5,-25,27.8,15,'z',5.6],[-19,-39.5,15,-26,'x',4.4],[-27.4,-34,-20,18.5,'z',2.4]];

export default {
  id:'pku-nongyuan',campus:'pku',replaces:['relation/21822650'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(X0,anchor.ground,Z0);group.rotation.y=SKEW;
    const A=atlas(ctx,512);
    const panels=(c,w,h)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(40,40,40,.16)';for(let y=.6;y<h;y+=.6)c.fillRect(0,y,w,.03);for(let x=0;x<w;x+=1.2)c.fillRect(x,0,.03,h);};
    const bay=(ground,lit)=>metres(4,H,(c,w,h)=>{
      panels(c,w,h);
      pane(c,.2,1.9,w-.4,2.4,{cols:3,frame:'#3a3c3e',tint:lit?'rgba(62,76,84,.6)':'rgba(56,64,70,.92)'});
      if(ground)pane(c,.2,h-4.4,w-.4,4.2,{cols:2,rows:2,frame:'#3a3c3e',tint:'rgba(52,62,68,.58)'});
      c.fillStyle='#6f6d6c';c.fillRect(0,h-.4,w,.4);
    });
    const uvG=[A.add('g0',64,160,bay(true,1)),A.add('g1',64,160,bay(true,0))];
    const uvS=[A.add('s0',64,160,bay(false,1)),A.add('s1',64,160,bay(false,0))];
    const uvGlass=A.add('glass',128,128,metres(3,3,(c,w,h)=>pane(c,0,0,w,h,{cols:2,rows:2,tint:'rgba(120,150,160,.55)',frame:'#d8dbdc',bar:.08})));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const uvTile=A.add('tile',64,64,roofTiles('#585c60',12,18));     // one cell = 3 × 3 m of tiles
    const uvGableEnd=A.add('gend',32,32,metres(3,3,(c,w,h)=>panels(c,w,h)));
    const walls=[],plain=[];
    FOOT.forEach((a,i)=>{
      const b=FOOT[(i+1)%FOOT.length],dx=b[0]-a[0],dz=b[1]-a[1];
      const front=dz<-1 && a[0]>20 || dx<-1 && a[1]<-30;     // east and north fronts face the road and plaza
      walls.push(...elevation(a,b,0,4,[[H,(c)=>front?uvG[c%3?0:1]:uvS[c%4?0:1]]]));
    });
    COURT.forEach((a,i)=>walls.push(...elevation(a,COURT[(i+1)%4],0,4,[[H,(c)=>uvS[c%2]]])));
    const decks=[deck(FOOT,H,[COURT])];   // flat kitchen roof between the gables: membrane (lib/roof.js)
    plain.push(...gear(FOOT,H,{detail,seed:11,heads:0,rows:0,tank:false}));
    const roofs=[];
    // Slope from eave edge e0→e1 (plan points at y=H-.1) up to the ridge offset by (rx,rz), split into
    // ≈ 3 m tile cells so the courses keep their size. Gable ends are stone triangles.
    const slope=(e0,e1,rx,rz,rise)=>{
      const len=Math.hypot(e1[0]-e0[0],e1[1]-e0[1]),run=Math.hypot(rx,rz,rise),nu=Math.max(1,Math.round(len/3)),nv=Math.max(1,Math.round(run/3));
      const g=new T.BufferGeometry(),pos=[],uvs=[],y=H-.1;
      const at=(u,v)=>[e0[0]+(e1[0]-e0[0])*u+rx*v,y+rise*v,e0[1]+(e1[1]-e0[1])*u+rz*v];
      // Wind every quad so it faces up (sign of the y component of (b−a)×(d−a)).
      const A0=at(0,0),B0=at(1,0),D0=at(0,1),up=(B0[2]-A0[2])*(D0[0]-A0[0])-(B0[0]-A0[0])*(D0[2]-A0[2])>0;
      for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
        const a=at(i/nu,j/nv),b=at((i+1)/nu,j/nv),c=at((i+1)/nu,(j+1)/nv),d=at(i/nu,(j+1)/nv);
        if(up){pos.push(...a,...b,...c,...a,...c,...d);uvs.push(0,0,1,0,1,1,0,0,1,1,0,1);}
        else{pos.push(...a,...c,...b,...a,...d,...c);uvs.push(0,0,1,1,1,0,0,0,0,1,1,1);}
      }
      g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.computeVertexNormals();
      roofs.push({...part(g,'#ffffff'),uv:uvTile});
    };
    for(const [x0,z0,x1,z1,axis,rise] of GABLES){
      const o=.6,y=H-.1;
      if(axis==='z'){
        const xm=(x0+x1)/2,hw=(x1-x0)/2+o;
        slope([x0-o,z0-o],[x0-o,z1+o],hw,0,rise);slope([x1+o,z0-o],[x1+o,z1+o],-hw,0,rise);
        for(const z of [z0,z1]){
          const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x0,y,z,x1,y,z,xm,y+rise,z],3));
          g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));g.computeVertexNormals();
          if(g.attributes.normal.array[2]*(z===z0?-1:1)<0)g.setAttribute('position',new T.Float32BufferAttribute([x1,y,z,x0,y,z,xm,y+rise,z],3)),g.computeVertexNormals();
          walls.push({...part(g,'#ffffff'),uv:uvGableEnd});
        }
        plain.push(box(.35,.3,z1-z0+2*o,'#3f4245',xm,y+rise-.12,(z0+z1)/2));      // ridge
        if(detail>0 && x0>0)for(let k=0;k<3;k++){                                  // skylights on the west slope (imagery)
          const zc=z0+8+k*11,g=new T.BufferGeometry(),r=rise*.55,x=x0+hw*.25;
          g.setAttribute('position',new T.Float32BufferAttribute([x,y+rise*.25,zc-1.6,x,y+rise*.25,zc+1.6,xm-.6,y+r+.9,zc, x,y+rise*.25,zc+1.6,x,y+rise*.25,zc-1.6,xm-.6,y+r+.9,zc],3));
          g.computeVertexNormals();roofs.push({...part(g,'#9aa3a8'),uv:uvWhite});
        }
      }else{
        const zm=(z0+z1)/2,hd=(z1-z0)/2+o;
        slope([x0-o,z0-o],[x1+o,z0-o],0,hd,rise);slope([x0-o,z1+o],[x1+o,z1+o],0,-hd,rise);
        for(const x of [x0,x1]){
          const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x,y,z0,x,y,z1,x,y+rise,zm],3));
          g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,.5,1],2));g.computeVertexNormals();
          if(g.attributes.normal.array[0]*(x===x0?-1:1)<0)g.setAttribute('position',new T.Float32BufferAttribute([x,y,z1,x,y,z0,x,y+rise,zm],3)),g.computeVertexNormals();
          walls.push({...part(g,'#ffffff'),uv:uvGableEnd});
        }
        plain.push(box(x1-x0+2*o,.3,.35,'#3f4245',(x0+x1)/2,y+rise-.12,zm));
      }
    }
    // Plant boxes on the flat kitchen roof between the gables (imagery: ducts and units).
    if(detail>0)for(const [x,z,w,d] of [[-12,-12,4,3],[-6,-6,6,2.5],[-14,2,3,5],[-2,8,5,3]])plain.push(box(w,1.2,d,'#8e8f8c',x,H,z));
    plain.push(band(offset(FOOT,.1),H-.1,H+.5,'#6f6d6c'));
    // East end: lean-to glass prism, high sloping canopy on slim white columns, steps (estimates).
    const xe=28.05,z0=-50,z1=-32;
    const prism=new T.BufferGeometry(),p=[],uv=[];
    const tri=(a,b,c)=>{p.push(...a,...b,...c);uv.push(0,0,1,0,1,1);};
    const q=(a,b,c,d)=>{p.push(...a,...b,...c,...a,...c,...d);uv.push(0,0,1,0,1,1,0,0,1,1,0,1);};
    q([xe+7,.3,z1],[xe+7,.3,z0],[xe,7,z0],[xe,7,z1]);                   // sloped glass face (east, up)
    tri([xe,0,z1],[xe+7,.3,z1],[xe,7,z1]);tri([xe+7,.3,z0],[xe,0,z0],[xe,7,z0]);
    prism.setAttribute('position',new T.Float32BufferAttribute(p,3));prism.setAttribute('uv',new T.Float32BufferAttribute(uv,2));prism.computeVertexNormals();
    walls.push({...part(prism,'#ffffff'),uv:uvGlass});
    const canopy=new T.BoxGeometry(11,.35,30);canopy.rotateZ(.09);canopy.translate(xe+4.5,H+.9,(z0+z1)/2+3);
    plain.push(part(canopy,'#c9cbcc'));
    for(let k=0;k<4;k++)plain.push(cylinder(.2,.2,H+1.3,'#e8e8e4',xe+9.3,0,z0-1+k*9.5,detail>1?10:6));
    if(detail>0){
      for(let i=0;i<6;i++)plain.push(box(.5,.18*(6-i),16,'#a9a6a0',xe+.25+i*.5,0,-22));
    }
    group.add(ctx.merge([...walls,...roofs,...plain.map(q=>({...q,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
