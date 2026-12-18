// 百周年纪念讲堂 (Centennial Hall, 1998): the hall stands diagonally in its block, its main front
// facing south-east onto a granite plaza. Published: highest point 34.8 m, main body 3 storeys,
// podium 2 storeys (https://www.pkuef.org). From photos ($S/refs/pku-daily/bzn/*, refs/pku-bzn/*,
// pku-misc/Peking_University_Centennial_Hall_*.jpg): sand-grey stone everywhere; a two-storey
// colonnade of paired slender piers (≈ 7.5 m pair spacing) in front of black-framed glazing, a deep
// stone fascia on top, a carved "百周年纪念讲堂" relief panel over the centre bay; behind it the
// auditorium steps up in two shoulders to the fly tower, whose front carries one octagonal window
// between 3 + 3 vertical slits under a low dark hip roof; two hip-roofed stone wings close the
// colonnade at both ends. In the plaza: a black granite reflecting pool and a large round stone disc
// framed by dark paving bands. Orientation and the wing / tower positions come from the voxel model
// (tower centre world (29.8, 369.5), front normal ≈ 47° east of south); bay counts, wing and shoulder
// sizes are photo estimates.
import {atlas} from '../lib/paint.js';
import {box,cylinder} from '../lib/geometry.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
import {tiles,ring,rect,cap,floor,hipRoof,cladding,windowBay,curtain,inscription,glass,noise} from '../lib/facade.js';

const CX=29.8,CZ=369.5,ANGLE=47*Math.PI/180;
// Stone and pier tones set by rendered pixels against the 2023-12-03 Commons front (12:22, sun on
// the front): lit fly-tower face ≈ #d1c4b2, lit wing walls ≈ #f5eedc, piers in their own shade ≈
// #bcb8ae; the old #d6c8b0 rendered the tower ≈ #eae7dd (too pale and cool). Dark glazed roof tile.
// Round 34 (critique 32, refs/critique7/pku_centennial_ref.jpg, low winter sun): the walls rendered
// peach; the photo's stone is a warm grey-beige, so the stone loses a little red.
const STONE='#b4aa9d',PIER='#c9beaf',DARK='#3b3d40',ROOF='#46494e';
const BOUNDS=[0.3,320,92.3,425];   // voxel model / OSM block, world x0,z0,x1,z1

// Clip polygon to z <= zc (local frame).
function clipBehind(poly,zc){
  const out=[];
  for(let i=0;i<poly.length;i++){
    const a=poly[i],b=poly[(i+1)%poly.length],ina=a[1]<=zc,inb=b[1]<=zc;
    if(ina)out.push(a);
    if(ina!==inb){const t=(zc-a[1])/(b[1]-a[1]);out.push([a[0]+(b[0]-a[0])*t,zc]);}
  }
  return out;
}

export default {
  id:'pku-centennial-hall',campus:'pku',replaces:['way/188711087'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=ANGLE;
    const cos=Math.cos(ANGLE),sin=Math.sin(ANGLE);
    const local=([x,z])=>{const dx=x-CX,dz=z-CZ;return [dx*cos-dz*sin,dx*sin+dz*cos];};

    const A=atlas(ctx,1024);
    const uvStone=A.add('stone',256,192,cladding(STONE,'rgba(60,45,30,.09)',.375,.25));
    // Glazing deep behind the colonnade reads near-black in every daylight photo (sampled ≈ #262725
    // on the 2023 Commons front, the second-floor band ≈ #47453f): dark tint, high alpha, no sky band.
    const uvGround=A.add('ground',192,256,curtain({frame:'#1c1e20',tint:'#121518',alpha:.9,cols:3,rows:4,doors:true}));
    const uvGlass=A.add('glass',192,256,curtain({frame:'#1c1e20',tint:'#121518',alpha:.9,cols:3,rows:4}));
    const uvUpper=A.add('upper',192,256,(c,w,h)=>{curtain({frame:'#2a2b2c',tint:'#1a1d20',alpha:.85,cols:3,rows:2})(c,w,h);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(0,0,w,h*.25);});
    const uvWingTop=A.add('wingtop',192,256,windowBay({wall:STONE,frame:'#2a2c2e',win:[.06,.08,.88,.62],mullions:[3,2]}));
    const uvPodium=A.add('podium',192,240,windowBay({wall:STONE,frame:'#4a4844',win:[.1,.36,.8,.2],mullions:[3,1]}));
    const uvRelief=A.add('relief',300,200,inscription('百周年纪念讲堂',{ground:'#d4ccbd',ink:'#8b8274'}));
    // Fly-tower front: stone, octagonal window centred between 3 + 3 vertical slits.
    const uvTower=A.add('tower',352,176,(c,w,h)=>{
      cladding(STONE,'rgba(60,45,30,.14)',1/11,.125)(c,w,h);
      for(const s of [-1,1])for(let k=0;k<3;k++){const x=w/2+s*(w*.13+k*w*.075)-w*.012;c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-1,h*.18-1,w*.024+2,h*.62+2);glass(c,x,h*.18,w*.024,h*.62,'#2a3138',.6);}
      const r=h*.12,cx=w/2,cy=h*.42;
      c.fillStyle='#b5aa98';c.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;c.lineTo(cx+Math.cos(a)*r*1.3,cy+Math.sin(a)*r*1.3);}c.fill();
      c.save();c.beginPath();for(let i=0;i<8;i++){const a=Math.PI/8+i*Math.PI/4;c.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}c.clip();
      glass(c,cx-r,cy-r,2*r,2*r,'#2a3138',.6);c.fillStyle='#e6e1d6';c.fillRect(cx-r,cy-1,2*r,2);c.fillRect(cx-1,cy-r,2,2*r);c.restore();
      c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,h*.93,w,h*.07);
    });
    const uvPaving=A.add('paving',256,256,(c,w,h)=>{cladding('#bdb8ae','rgba(0,0,0,.10)',.125,.125,21)(c,w,h);c.fillStyle='#5d5d5c';c.fillRect(0,h*.47,w,h*.06);});
    const uvDisc=A.add('disc',256,256,(c,w,h)=>{c.fillStyle='#bdb8ae';c.fillRect(0,0,w,h);c.fillStyle='#4a4a49';c.beginPath();c.arc(w/2,h/2,w*.49,0,7);c.fill();
      c.fillStyle='#c8c2b5';c.beginPath();c.arc(w/2,h/2,w*.45,0,7);c.fill();noise(c,w,h,.12,23);c.strokeStyle='rgba(80,70,60,.35)';c.lineWidth=2;
      for(const r of [.08,.2,.32])c.beginPath(),c.arc(w/2,h/2,w*r,0,7),c.stroke();});
    const walls=[],plain=[];

    // Podium (2 storeys, 10 m) filling the block behind the front line.
    const block=[[BOUNDS[0],BOUNDS[1]],[BOUNDS[2],BOUNDS[1]],[BOUNDS[2],BOUNDS[3]],[BOUNDS[0],BOUNDS[3]]].map(local);
    const podium=clipBehind(block,13.5);
    walls.push(...ring(podium,0,10,4,5,(c,r)=>r===1&&c%3!==0?uvPodium:uvStone));   // mostly solid stone, one broken ribbon
    // Podium and shoulder roofs: shared membrane deck with plant (lib/roof.js), the auditorium
    // block kept clear.
    const decks=[deck(podium,10,[rect(0,-4.5,48.4,35.4)])];
    plain.push(...gear(podium,10,{detail,seed:9,avoid:[[-26,-24,26,15],[-31,13,31,27]]}));

    // Front colonnade block: glazing recessed 2 m behind paired piers, floor band, deep fascia.
    const L=60,zf=26.4,zg=24.4;
    const zt=zg+.06;   // in front of the core's own wall face (no z-fighting)
    walls.push(tiles([-L/2,zt],[L/2,zt],0,6,16,1,(c)=>c%2?uvGround:uvGlass));
    walls.push(tiles([-L/2,zt],[L/2,zt],6,5.6,16,1,uvUpper));
    walls.push(...ring(rect(0,(13.5+zg)/2,L,zg-13.5),0,11.6,4,5.8,uvStone));
    walls.push(tiles([-L/2,zf],[L/2,zf],11.6,2.6,16,1,uvStone));
    decks.push(deck(rect(0,(13.5+zf)/2,L,zf-13.5),14.2));
    plain.push(box(L,2.6,.2,STONE,0,11.6,zf-.1));                                   // fascia underside depth
    plain.push(box(L,.6,zf-zg,STONE,0,11.6,(zf+zg)/2));
    plain.push(box(L,.55,zf-zg+.3,PIER,0,5.9,(zf+zg)/2));                           // first-floor slab edge
    // Glass roof over the lobby (reviewer round 4, Y11): a lean-to skylight runs along the front
    // behind the fascia. Esri World Imagery (2026-01): a white-framed glazed strip 47.6 m long and
    // ≈ 4.2 m deep on the front's axis, two panes deep, about 38 panes long. Baidu Baike 北京大学
    // 百周年纪念讲堂 (the view from above the plaza): the same strip, centred under the octagonal
    // window, rising from the fascia toward the hall, blue with the sky. Its rise (1.1 m) is read off
    // that photo (± 0.3 m); the position across the roof is the fascia line (the aerial leans).
    {
      const uvSky=A.add('skylight',32,64,(c,w,h)=>{
        c.fillStyle='#e6e9e8';c.fillRect(0,0,w,h);
        for(const y of [3,h/2+2]){const g=c.createLinearGradient(0,y,0,y+h/2-5);g.addColorStop(0,'#86a9c2');g.addColorStop(1,'#a9c6d8');c.fillStyle=g;c.fillRect(2,y,w-4,h/2-5);}
      });
      const GL=47.6,n=detail?38:19,z0=zf-.5,z1=z0-4.2,y0=14.3,y1=15.4;
      for(let i=0;i<n;i++){
        const x0=-GL/2+GL*i/n,x1=x0+GL/n,g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute([x0,y0,z0,x1,y0,z0,x1,y1,z1,x0,y0,z0,x1,y1,z1,x0,y1,z1],3));
        g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));g.computeVertexNormals();
        walls.push({geometry:g,color:'#ffffff',uv:uvSky});
      }
      plain.push(box(GL+.4,y1-14.2+.1,.25,STONE,0,14.2,z1-.12),box(GL+.4,.12,.3,PIER,0,y0-.1,z0+.1));
      for(const s of [-1,1]){   // stone cheeks closing the ends
        const x=s*GL/2,g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(s>0?[x,14.2,z0,x,14.2,z1,x,y1,z1]:[x,14.2,z0,x,y1,z1,x,14.2,z1],3));g.computeVertexNormals();
        plain.push({geometry:g,color:STONE});
      }
    }
    // Round 81 (front photo from the plaza axis): 14 pairs of piers, 13 bays — a wider entrance bay
    // on the axis under the relief, six ≈ 4.4 m bays each side — not 9 pairs at 7.5 m.
    const bay=L/13.6,mid=bay*.8;
    for(let k=0;k<7;k++)for(const side of [-1,1])for(const s of [-1,1]){
      const x=side*(mid+k*bay)+s*.5;if(Math.abs(x)>L/2)continue;
      plain.push(box(.6,11.6,.95,PIER,x,0,zf-.5));
      if(detail>1)plain.push(box(.22,11.6,.25,'#c4bbad',x+s*.42,0,zf-.95));    // thin secondary fin
    }
    walls.push({...box(3.6,2.4,.14,'#ffffff',0,8.2,zf+.02),uv:uvRelief});
    // Steps along the whole front.
    for(let i=0;i<3;i++)plain.push(box(L+2,.15*(3-i),.4,'#b9b4aa',0,0,zf+.2+i*.4));

    // Auditorium: two stepped shoulders and the fly tower with its low hip roof.
    walls.push(...ring(rect(0,-4.5,48,35),0,17,4,4.25,uvStone));
    decks.push(deck(rect(0,-4.5,48,35),17,[rect(0,-5,34.4,30.4)]));
    walls.push(...ring(rect(0,-5,34,30),17,5,4,5,uvStone));
    decks.push(deck(rect(0,-5,34,30),22,[rect(0,-1.25,22.8,24.3)]));
    const tw=22,td=23.5,tz=-1.25;
    walls.push(...ring(rect(0,tz,tw,td),17,12.6,4,4.2,uvStone));
    walls.push(tiles([-tw/2,tz+td/2+.08],[tw/2,tz+td/2+.08],17,12.6,1,1,uvTower));
    plain.push(box(tw+.8,.5,td+.8,PIER,0,29.6,tz));
    plain.push(...hipRoof(tw+.8,td+.8,3.9,1.2,0,30.1,tz,ROOF,null,DARK));   // tile colour, not a stretched tile map (critique 38)

    // End wings with hip roofs, closing the colonnade.
    for(const s of [-1,1]){
      const wx=s*37.5,wz=19.5,ww=15,wd=19;
      walls.push(...ring(rect(wx,wz,ww,wd),0,15.6,3.75,3.9,(c,r)=>r===3?uvWingTop:uvStone));
      plain.push(...hipRoof(ww,wd,2.6,1.6,wx,15.6,wz,ROOF,null,DARK));
      // Ground-floor loggia in each wing's front (pku_centennial_ref.jpg: a deep dark opening on
      // two piers at the plaza level of both wings).
      plain.push(box(ww*.62,4.6,.12,'#2b2b2a',wx+s*ww*.1,0,wz+wd/2+.03));
      for(const px of [-1,1])plain.push(box(.7,4.6,.5,PIER,wx+s*ww*.1+px*ww*.31,0,wz+wd/2+.1));
    }

    // Plaza: granite paving with dark bands, black reflecting pool, the round stone disc.
    const world=(x,z)=>[CX+x*cos+z*sin,CZ-x*sin+z*cos];
    const py=Math.max(0,ctx.ground(...world(0,50))-anchor.ground)+.07;
    if(detail>0)walls.push(floor(-24,28,24,50,py,6,3,uvPaving));
    plain.push(box(18,.55,3.6,'#202123',0,py-.07,36));
    plain.push(box(17.4,.05,3.0,'#3a4148',0,py+.48,36));
    const seg=detail>1?48:detail?32:16;
    const disc=new T.CircleGeometry(11,seg);disc.rotateX(-Math.PI/2);disc.translate(0,py+.02,62);
    const duv=disc.attributes.uv;
    walls.push({geometry:disc.toNonIndexed(),color:'#ffffff',uv:uvDisc});
    

    group.add(ctx.merge(walls,ctx.material({map:A.texture(),snow:.6,glow:.7,flat:true})));
    group.add(ctx.merge(plain,ctx.material({snow:.6,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
