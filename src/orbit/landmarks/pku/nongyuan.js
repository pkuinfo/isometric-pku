// 农园食堂 (农园餐厅; 别处空间 refit, re-opened after the 2025 renovation): a two-storey grey
// stone-clad canteen whose east front is one big glazed hall under a white "sail" canopy. From
// photos $S/refs/pku-daily/nongyuan/01–06 (03 = 2025, 04 = the canopy from the plaza, 05 = the
// steps, 06 = the glass prism): a thin pale-grey metal canopy ≈ 46 × 14 m carried 11.5 m up on
// two rows of slim white columns, its edge tapering to a blade and tilted a little up and
// outward (the "sail"); under it two storeys of dark curtain glass between grey stone piers with
// an upper-floor terrace railing; the glazed hipped prism (农园咖啡馆) in a rose bed in front of
// the south half; a wide flight of steps up to the doors at the north end; 农园 in metal
// letters on the stone wall; a lower second canopy wrapping the north-east corner (03, right).
// Footprint, the open court in the south wing, the 2° skew and the 10.3 m height come from the
// voxel model; canopy, column, prism and step sizes are photo estimates (±10 %). The west and
// south fronts are not photographed and keep plain stone with a window band.
// Roofs: 01 (2016, from the north-east) shows dark grey tiled pitched roofs — a long north–south
// gable over the east range and an east–west gable behind the stair tower; Esri World Imagery
// (reference only) adds a narrow gable along the west range with the flat kitchen roof between.
import {atlas} from '../lib/paint.js';
import {box,cylinder,sphere,part,pose} from '../lib/geometry.js';
import {offset} from '../lib/massing.js';
import {metres,elevation,pane,plate,band,letters} from '../lib/campus.js';
import {roofTiles,tiles} from '../lib/facade.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
import {bikeRow} from '../lib/forecourt.js';

const X0=183,Z0=496,SKEW=.035,H=10.3,STONE='#a8a095';   // round 28: warm light-grey tile (03, 04); round 42 (critique 41 "washed grey"): warmer, as the sunlit beige-grey cladding in 03
// Footprint (local x east, z south, origin X0,Z0), edges ordered with outward normals on the left.
const FOOT=[[-7.5,53],[28,53],[28,-52],[-27.5,-52],[-27.5,20.5],[-7.5,20.5]];
const COURT=[[2,16],[19.5,16],[19.5,31],[2,31]];   // open court, walls facing in
// Pitched roofs [x0,z0,x1,z1, ridge along 'x'|'z', rise] over the flat roof at H (imagery + estimates).
const GABLES=[[8.5,-25,27.8,15,'z',5.6],[-19,-39.5,15,-26,'x',4.4],[-27.4,-34,-20,18.5,'z',2.4]];
// East-front glazed hall: z from GZ0 (north end) to GZ1; the canopy over it.
const XE=28.05,GZ0=-52,GZ1=-8,CAN={y:11.4,out:12,z0:-54,z1:-20};
const WHITE='#eceeea',CANOPY='#aeb3b3',COLUMN='#e9eae6';

export default {
  id:'pku-nongyuan',campus:'pku',replaces:['relation/21822650'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const root=new T.Group(),group=new T.Group();root.add(group);
    group.position.set(X0,anchor.ground,Z0);group.rotation.y=SKEW;
    const A=atlas(ctx,512);
    const panels=(c,w,h)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);c.fillStyle='rgba(40,40,40,.16)';for(let y=.6;y<h;y+=.6)c.fillRect(0,y,w,.03);for(let x=0;x<w;x+=1.2)c.fillRect(x,0,.03,h);};
    const bay=(ground,lit)=>metres(4,H,(c,w,h)=>{
      panels(c,w,h);
      pane(c,.2,1.9,w-.4,2.4,{cols:3,frame:'#3a3c3e',tint:lit?'rgba(62,76,84,.6)':'rgba(56,64,70,.92)'});
      if(ground)pane(c,.2,h-4.4,w-.4,4.2,{cols:2,rows:2,frame:'#3a3c3e',tint:'rgba(50,68,84,.58)'});
      c.fillStyle='#6f6d6c';c.fillRect(0,h-.4,w,.4);
    });
    // Glazed hall bay (4 × H m): dark curtain glass on both storeys, a stone pier on the left, the
    // first-floor slab with its terrace railing (03: a pale rail under the canopy), doors at ground.
    const hall=(door)=>metres(4,H,(c,w,h)=>{
      panels(c,w,h);
      pane(c,.5,.3,w-.5,4.6,{cols:3,rows:2,frame:'#2c2f32',tint:'rgba(44,64,82,.58)',bar:.07});
      c.fillStyle='#b9b7b2';c.fillRect(.5,4.9,w-.5,.45);                                   // floor slab
      c.fillStyle='rgba(225,228,226,.9)';c.fillRect(.5,4.0,w-.5,.06);c.fillRect(.5,4.45,w-.5,.05);   // terrace rail
      for(let x=.8;x<w;x+=.5)c.fillRect(x,4.0,.03,.5);
      pane(c,.5,5.35,w-.5,h-5.35,{cols:3,rows:door?1:2,frame:'#2c2f32',tint:door?'rgba(66,88,104,.5)':'rgba(44,64,82,.6)',bar:.07});
      if(door){c.fillStyle='#4a4d50';c.fillRect(1.2,h-2.6,2.6,.08);c.fillRect(2.47,h-2.6,.06,2.6);}
    });
    const uvG=[A.add('g0',64,160,bay(true,1)),A.add('g1',64,160,bay(true,0))];
    const uvS=[A.add('s0',64,160,bay(false,1)),A.add('s1',64,160,bay(false,0))];
    const uvHall=[A.add('h0',80,200,hall(false)),A.add('h1',80,200,hall(true))];
    // Round 28: the prism's glazing sits in dark grey aluminium mullions (04, 06), the glass a
    // grey sky reflection rather than cyan.
    const uvGlass=A.add('glass',128,128,metres(3,3,(c,w,h)=>pane(c,0,0,w,h,{cols:2,rows:3,tint:'rgba(72,98,118,.62)',frame:'#3b3f42',bar:.09})));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});
    const uvTile=A.add('tile',64,64,roofTiles('#585c60',12,18));     // one cell = 3 × 3 m of tiles
    const uvGableEnd=A.add('gend',32,32,metres(3,3,(c,w,h)=>panels(c,w,h)));
    // 农园 sign: metal characters on the stone (03), one 6 × 3 m cell.
    const uvSign=A.add('sign',160,80,metres(6,3,(c,w,h)=>{panels(c,w,h);letters(c,'农园',w/2,h/2,2.3,'#f7f6f2',{font:'"Noto Serif CJK SC","Songti SC",serif',spacing:.35});}));
    // 农园 on the glass by the doors (03: white characters stacked on the upper-floor glazing).
    // Round 13 (critique 12): 1.7 m characters on a 4.4 × 2.2 m board just above the floor slab, side by
    // side — the search frames look down past the canopy blade, which hides the glazing above ≈ 6.5 m.
    const uvGlassSign=A.add('gsign',112,56,metres(4.4,2.2,(c,w,h)=>{c.fillStyle='rgba(34,44,52,.94)';c.fillRect(0,0,w,h);letters(c,'农园',w/2,h/2,1.7,'#ffffff',{font:'"Noto Serif CJK SC","Songti SC",serif',spacing:.3});}));
    const walls=[],plain=[];
    FOOT.forEach((a,i)=>{
      const b=FOOT[(i+1)%FOOT.length],dx=b[0]-a[0],dz=b[1]-a[1];
      if(dz<-1 && a[0]>20){                       // east front: stone bays south of the hall, the glazed hall north of it
        walls.push(...elevation(a,[a[0],GZ1],0,4,[[H,(c)=>uvG[c%3?0:1]]]));
        walls.push(...elevation([a[0],GZ1],b,0,4,[[H,(c,n)=>c>=n-3?uvHall[1]:uvHall[0]]]));
        return;
      }
      const front=dx<-1 && a[1]<-30;              // north front faces the road
      walls.push(...elevation(a,b,0,4,[[H,(c)=>front?uvG[c%3?0:1]:uvS[c%4?0:1]]]));
    });
    COURT.forEach((a,i)=>walls.push(...elevation(a,COURT[(i+1)%4],0,4,[[H,(c)=>uvS[c%2]]])));
    walls.push(tiles([XE+.04,-33],[XE+.04,-39],6.4,3,1,1,uvSign));
    walls.push(tiles([XE+.06,-39.8],[XE+.06,-44.2],5.0,2.2,1,1,uvGlassSign));   // between the −37 and −44 columns, inside both search frames
    const decks=[deck(FOOT,H,[COURT])];   // flat kitchen roof between the gables: membrane (lib/roof.js)
    plain.push(...gear(FOOT,H,{detail,seed:11,heads:0,rows:0,tank:false,avoid:[[8,-56,30,-6]]}));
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

    // ---- East front: the sail canopy, its columns, the glass prism, the steps (03, 04, 05, 06) ----
    // Canopy (critique 10 #12): a folded plate, not a flat sheet — from the wall the plate climbs
    // to a ridge 6.5 m out, then eases down to the outer blade (03: the fold runs the length of the
    // sail, the outer edge tilted up; 04: the dark grey soffit over the columns). Section (x out
    // from the wall, y): top W–R–E, 0.6 m deep at the ridge and the blade, 0.4 m fascia.
    {
      // Round 12 (critique 11 #6): the fold was too faint (7°/6°) — both planes now sit at ≈ 12°
      // so the ridge reads in flat shading, and a dark seam runs along it.
      const W=[XE-2,CAN.y],R=[XE+6.5,CAN.y+1.8],E=[XE+CAN.out,CAN.y+.65],D=.8;   // round 13: deeper, darker fascia so the soffit colour shows from above
      const sec=new T.Shape();
      sec.moveTo(W[0],W[1]);sec.lineTo(R[0],R[1]);sec.lineTo(E[0],E[1]);sec.lineTo(E[0],E[1]-D);sec.lineTo(R[0],R[1]-D);sec.lineTo(W[0],W[1]-D-.3);sec.closePath();
      const body=new T.ExtrudeGeometry(sec,{depth:CAN.z1-CAN.z0,bevelEnabled:false});body.translate(0,0,CAN.z0);
      plain.push(part(body,'#474b4e'));                                   // dark soffit, fascias and ends
      // Pale top sheets on the two planes (faces wound to point up) with standing seams every 2 m.
      const sheet=(a,b)=>{
        const g=new T.BufferGeometry(),z0=CAN.z0+.02,z1=CAN.z1-.02,y=.03;
        const p=[a[0],a[1]+y,z0, b[0],b[1]+y,z0, b[0],b[1]+y,z1, a[0],a[1]+y,z1];
        g.setAttribute('position',new T.Float32BufferAttribute([...p.slice(0,3),...p.slice(9,12),...p.slice(6,9), ...p.slice(0,3),...p.slice(6,9),...p.slice(3,6)],3));
        g.computeVertexNormals();plain.push(part(g,CANOPY));
        if(detail>0){
          const len=Math.hypot(b[0]-a[0],b[1]-a[1]),ang=Math.atan2(b[1]-a[1],b[0]-a[0]);
          for(let z=CAN.z0+2;z<CAN.z1;z+=2){const s=new T.BoxGeometry(len-.4,.05,.08);s.rotateZ(ang);s.translate((a[0]+b[0])/2,(a[1]+b[1])/2+.08,z);plain.push(part(s,'#d9dcdc'));}
        }
      };
      sheet(W,R);sheet(R,E);
      plain.push(box(.36,.12,CAN.z1-CAN.z0,'#4a4e50',R[0],R[1]+.03,(CAN.z0+CAN.z1)/2));   // fold seam on the ridge
      plain.push(box(.2,.1,CAN.z1-CAN.z0,'#d9dcdc',E[0]-.02,E[1]+.02,(CAN.z0+CAN.z1)/2));   // pale lip on the blade's top edge; the fascia below stays dark
    }
    const seg=detail>1?12:detail?8:6;
    for(let k=0;k<5;k++){                                          // outer column row at the blade
      const z=CAN.z0+2.5+k*7.25;
      plain.push(cylinder(.3,.3,CAN.y+.35,COLUMN,XE+CAN.out-1.6,0,z,seg));
      if(detail>0)plain.push(cylinder(.26,.26,CAN.y+.1,COLUMN,XE+3.2,0,z,seg));   // inner row by the glass
    }
    // Lower canopy over the north-east corner (03, right of the main sail): 7 m deep along the
    // north front's east end, 9 m up, two columns.
    plain.push(box(18,.5,7,CANOPY,XE-9,9.0,-52-3.5),box(18.4,.1,7.4,WHITE,XE-9.2,8.95,-52-3.7));
    for(const x of [XE-15.5,XE-2.5])plain.push(cylinder(.26,.26,9.0,COLUMN,x,0,-52-6.2,seg));
    // Glass prism (农园咖啡馆, 06): a hipped glass tent 18 m along the front, 9 m out, ridge 6.4 m,
    // on a 0.5 m stone plinth; its back stands against the hall glazing.
    {
      const z0=-34,z1=-16,out=9,ridge=6.4,xr=XE+1.6;
      const prism=new T.BufferGeometry(),p=[],uv=[];
      const tri=(a,b,c)=>{p.push(...a,...b,...c);uv.push(0,0,1,0,1,1);};
      const q=(a,b,c,d)=>{p.push(...a,...b,...c,...a,...c,...d);uv.push(0,0,1,0,1,1,0,0,1,1,0,1);};
      q([XE+out,.5,z1],[XE+out,.5,z0],[xr,ridge,z0+2.5],[xr,ridge,z1-2.5]);          // long sloped face (east, up)
      tri([XE,.5,z1],[XE+out,.5,z1],[xr,ridge,z1-2.5]);tri([XE+out,.5,z0],[XE,.5,z0],[xr,ridge,z0+2.5]);   // hipped ends
      q([XE,.5,z1],[xr,ridge,z1-2.5],[xr,ridge,z0+2.5],[XE,.5,z0]);                 // back slope (against the wall)
      prism.setAttribute('position',new T.Float32BufferAttribute(p,3));prism.setAttribute('uv',new T.Float32BufferAttribute(uv,2));prism.computeVertexNormals();
      walls.push({...part(prism,'#ffffff'),uv:uvGlass});
      plain.push(box(out+.6,.5,z1-z0+.6,'#9a9792',XE+out/2,0,(z0+z1)/2));           // plinth
      plain.push(box(.16,.16,z1-z0-5,'#3b3f42',xr,ridge,(z0+z1)/2));                // ridge bar
    }
    // Steps up to the doors (05): 5 risers across the north half of the front, 2.5 m deep in all.
    for(let i=0;i<5;i++)plain.push(box(.5,.18*(5-i),16,'#a9a6a0',XE+.25+i*.5,0,-44));
    plain.push(box(2.5,.9,.5,'#9a9792',XE+1.25,0,-35.8));                            // side cheek
    group.add(ctx.merge([...walls,...roofs,...plain.map(q=>({...q,uv:uvWhite}))],ctx.material({map:A.texture(),snow:.6,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    // Rose beds along the plaza (03: pink roses in a kerbed bed in front of the prism; critique 10
    // #12) and the bike rows (01, 02, 05): world coordinates on the untransformed root (the 2° skew
    // is below their size). A bed = granite kerb, 0.5 m clipped green mass, rose heads at detail ≥ 1.
    const street=[];
    const wx=x=>X0+x,wz=z=>Z0+z;
    const roseBed=(a,b,w,seed)=>{
      const len=Math.hypot(b[0]-a[0],b[1]-a[1]),cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,ry=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),y=ctx.ground(cx,cz);
      street.push(box(len+.3,.28,w+.3,'#a9a6a0',cx,y+.05,cz,ry),box(len,.55,w,'#4f6d3c',cx,y+.2,cz,ry));
      if(!detail)return;
      let s=seed;const r=()=>(s=(s*16807)%2147483647)/2147483647;
      const ux=(b[0]-a[0])/len,uz=(b[1]-a[1])/len,n=Math.round(len*(detail>1?1.6:.9));
      for(let i=0;i<n;i++){const t=.4+r()*(len-.8),o=(r()-.5)*(w-.4);street.push(sphere(.17,r()<.7?'#d4477a':'#f0a7bd',a[0]+ux*t-uz*o,y+.72+r()*.15,a[1]+uz*t+ux*o,5,4));}
    };
    roseBed([wx(XE+10.4),wz(-36)],[wx(XE+10.4),wz(-14)],1.5,3);
    roseBed([wx(XE+17.5),wz(-33)],[wx(XE+17.5),wz(-18)],1.3,5);
    if(detail>0){
      bikeRow(street,ctx,[wx(XE+15),wz(-58)],[wx(XE+15),wz(-38)],[1,0],detail,3);
      bikeRow(street,ctx,[wx(XE+13.4),wz(-12)],[wx(XE+13.4),wz(4)],[1,0],detail,9);
    }
    root.add(ctx.merge(street,ctx.material({snow:.9,flat:true,fill:.4})));
    return root;
  },
};
