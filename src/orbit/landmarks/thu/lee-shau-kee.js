// 李兆基科技大楼 (Lee Shau Kee Science and Technology Building, THAD 2012–15; ≈110 000 m², 6–10 storeys
// above ground, 44.45 m parapet from the design institute). From photos $S/refs/places7/lee-shau-kee
// (lsk_sohu2 / lsk_sina: the west entrance court, lsk_baike1/2: the wings, lsk_thupdi: the design
// rendering from the south-west, lsk_sohu3: the aerial rendering) and the OSM outline: a U of six-storey
// wings round an inner court, closed on the south by a ten-storey bar; warm pale stone panels in a
// strict grid, two tall dark-glass windows per 4.2 m bay between stone piers, continuous stone floor
// bands; the west side is recessed 16 m between the two west wings and holds the entrance under a
// dark steel canopy with a glazed gable roof and the name on its fascia; a glazed pergola band tops the
// tall bar. The 4.3 m storey, the bay, the canopy size and where the ribbon-glazed floors sit are
// photo estimates; the local frame is turned 1.9° to the OSM edges.
import * as T from 'three';
import {atlas} from '../lib/paint.js';
import {box,part,pose} from '../lib/geometry.js';
import {noise} from '../lib/facade.js';
import {metres,elevation,pane,letters,plate,band} from '../lib/campus.js';
import {deck,gear,roofMaterial} from '../lib/roof.js';
import {massing} from '../lib/blocks.js';

const SKEW=.0337,CX=1676.5,CZ=-397.6;
// Daylit stone in the photos ≈ #c9c6bd (warm pale grey), glass blue-grey, mullions white-grey; the shader
// lifts a sunlit face only ≈ 5 % here, so the paint sits close to the photographed value.
const STONE='#c6c3ba',STONE_DARK='#b3b0a7',FRAME='#c9cac6',STEEL='#3a3d40';
const FL=4.3,PAR=.9,BAY=4.2;
// Bars [x0,z0,x1,z1,floors] (local metres, +x east, +z south).
const BARS=[
  [-73.6,17,73.1,35.9,10],[-64.6,35.9,73.1,43.8,10],   // south bar (ten storeys), with the OSM jog at its west end
  [-73.1,-43.5,73.1,-23,6],                               // north wing
  [39.4,-43.5,73.1,17,6],                                 // east wing
  [-57.5,-23.3,-26.7,17,6],                               // west wing behind the entrance recess
].map(([x0,z0,x1,z1,levels])=>({x0,z0,x1,z1,levels}));
const FRONT_X=-57.5,FRONT_Z=-3.4;   // entrance recess face and the canopy centre

// Quad p0→p1→p2→p3 (counter-clockwise seen from its front), used for the canopy's glass slopes.
function quad(p0,p1,p2,p3,color){
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute([...p0,...p1,...p2,...p0,...p2,...p3],3));
  g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));g.computeVertexNormals();
  return part(g,color);
}

export default {
  id:'thu-lee-shau-kee',campus:'thu',replaces:['relation/10327870'],
  build(ctx){
    const {detail,anchor}=ctx;
    const group=new T.Group();
    group.position.set(CX,anchor.ground,CZ);group.rotation.y=SKEW;
    const A=atlas(ctx,detail>0?1024:512);
    const px=detail>0?18:11;
    const LIT='rgba(104,134,156,.55)',DARK='rgba(76,100,120,.7)';   // blue-grey glass behind white-grey mullions (lsk_sohu2)
    const stone=(c,w,h,s)=>{c.fillStyle=STONE;c.fillRect(0,0,w,h);noise(c,w,h,.04,s);c.fillStyle='rgba(0,0,0,.09)';for(let y=0;y<h;y+=1.05)c.fillRect(0,y,w,.03);for(let x=.2;x<w;x+=1.4)c.fillRect(x,0,.025,h);};
    // Typical bay: two 1.5 × 2.5 m windows in stone piers, a floor band (lsk_sohu2).
    const bay=(lit,s,ground)=>metres(BAY,FL,(c,w,h)=>{
      stone(c,w,h,s);
      const y=ground?.5:.9,hh=ground?h-.9:2.5;
      for(const x of [.45,2.25]){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x-.08,y-.08,1.66,hh+.16);pane(c,x,y,1.5,hh,{cols:1,rows:ground?2:2,frame:FRAME,tint:lit?LIT:DARK,bar:.07});}
      c.fillStyle=STONE_DARK;c.fillRect(0,h-.35,w,.35);   // floor band
    });
    const uvBay=[A.add('b0',BAY*px|0,FL*px|0,bay(1,3)),A.add('b1',BAY*px|0,FL*px|0,bay(0,4)),A.add('b2',BAY*px|0,FL*px|0,bay(1,5))];
    const uvGround=A.add('g',BAY*px|0,FL*px|0,bay(1,6,true));
    // Ribbon-glazed floors of the tall bar (lsk_thupdi): continuous dark glass with louvre lines between stone bands.
    const uvRibbon=A.add('r',BAY*px|0,FL*px|0,metres(BAY,FL,(c,w,h)=>{stone(c,w,h,7);pane(c,0,.7,w,h-1.2,{cols:3,rows:1,frame:FRAME,tint:LIT,bar:.05});c.fillStyle='rgba(255,255,255,.18)';for(let y=1.0;y<h-.6;y+=.35)c.fillRect(0,y,w,.05);c.fillStyle=STONE_DARK;c.fillRect(0,h-.35,w,.35);}));
    const uvParapet=A.add('p',BAY*px|0,PAR*px|0,metres(BAY,PAR,(c,w,h)=>{stone(c,w,h,8);c.fillStyle='#c8c3b6';c.fillRect(0,0,w,.15);}));
    // Rooftop pergola band on the tall bar: glass louvres on dark steel.
    const uvPergola=A.add('pg',BAY*px|0,PAR*px|0,metres(BAY,PAR,(c,w,h)=>{c.fillStyle=STEEL;c.fillRect(0,0,w,h);pane(c,.1,.1,w-.2,h-.2,{cols:6,rows:1,frame:'#4a4e52',tint:'rgba(120,150,170,.4)',bar:.05});}));
    const uvSign=A.add('sign',360,40,metres(18,2,(c,w,h)=>{c.fillStyle=STEEL;c.fillRect(0,0,w,h);letters(c,'李兆基科技大楼',w/2,.75,.9,'#cfb37a',{font:'"Noto Serif CJK SC","Noto Serif SC",serif',spacing:.3});letters(c,'Lee Shau Kee Science and Technology Building',w/2,1.55,.32,'#cfb37a',{weight:'normal'});}));
    const uvGlass=A.add('gl',64,64,metres(4,4,(c,w,h)=>pane(c,0,0,w,h,{cols:4,rows:2,frame:'#4a4e52',tint:'rgba(130,160,180,.35)',bar:.06})));
    const uvWhite=A.add('white',8,8,(c,w,h)=>{c.fillStyle='#fff';c.fillRect(0,0,w,h);});

    const topOf=b=>b.levels*FL+PAR;
    const bandsOf=(b,k)=>{
      const bands=[[FL,uvGround]];
      for(let f=1;f<b.levels;f++)bands.push([FL,(c)=>(b.levels>6&&f>=6&&f<b.levels-1)?uvRibbon:uvBay[(c*5+f*3+k)%3]]);
      bands.push([PAR,b.levels>6?uvPergola:uvParapet]);
      return bands;
    };
    const walls=[],plain=[],decks=[];   // decks: grey membrane roofs (lib/roof.js)
    for(const r of massing(BARS,topOf)){
      const bands=bandsOf(BARS[r.bar],r.bar);let y=0;const use=[];
      for(const [hh,uv] of bands){if(y>=r.y0-.01&&y+hh<=r.y1+.01)use.push([hh,uv]);y+=hh;}
      if(use.length)walls.push(...elevation(r.a,r.b,r.y0,BAY,use));
    }
    BARS.forEach((b,k)=>{
      const top=topOf(b),poly=[[b.x0,b.z0],[b.x1,b.z0],[b.x1,b.z1],[b.x0,b.z1]];
      decks.push(deck(poly,top-PAR+.05+k*.004));if(k>0)plain.push(...gear(poly,top-PAR+.05,{detail,seed:20+k,heads:0,tank:false,drains:false,rows:1}));
      if(b.levels<=6)plain.push(band(poly,top-.3,top,'#c8c3b6'));
    });
    // Stair / plant rooms on the tall bar.
    if(detail>0){plain.push(box(8,2.8,5,'#a39d91',-20,topOf(BARS[0]),28));plain.push(box(8,2.8,5,'#a39d91',40,topOf(BARS[0]),28));}
    // Entrance canopy in the west recess: dark steel posts and fascia, glazed gable roof, name on the fascia.
    {
      const x1=FRONT_X,x0=FRONT_X-9.5,zc=FRONT_Z,hw=8,y=5.2,peak=7.2;
      for(const s of [-1,1]){plain.push(box(.55,y,.55,STEEL,x0+.6,0,zc+s*(hw-.6)));if(detail>0)plain.push(box(.55,y,.55,STEEL,x1-.8,0,zc+s*(hw-.6)));}
      plain.push(box(x1-x0,.5,.5,STEEL,(x0+x1)/2,y-.5,zc-hw));plain.push(box(x1-x0,.5,.5,STEEL,(x0+x1)/2,y-.5,zc+hw));
      plain.push(box(.5,.5,2*hw,STEEL,x0+.25,y-.5,zc));
      // Glass slopes rising to a ridge that runs from the facade out to the gable front.
      walls.push({...quad([x0,y,zc-hw],[x0,peak,zc],[x1,peak,zc],[x1,y,zc-hw],'#ffffff'),uv:uvGlass});
      walls.push({...quad([x1,y,zc+hw],[x1,peak,zc],[x0,peak,zc],[x0,y,zc+hw],'#ffffff'),uv:uvGlass});
      plain.push(box(.2,peak-y+.1,2*hw,STEEL,x0+.1,y,zc));   // gable frame
      const g=new T.PlaneGeometry(18,2);g.translate(0,1,0);g.rotateY(-Math.PI/2);g.translate(x0-.12,y-1.2,zc);
      walls.push({geometry:g,color:'#ffffff',uv:uvSign});
      // Glazed lobby wall and the steps up to it.
      walls.push({...quad([x1-.05,0,zc+7],[x1-.05,FL-.4,zc+7],[x1-.05,FL-.4,zc-7],[x1-.05,0,zc-7],'#ffffff'),uv:uvGlass});
      for(let i=0;i<4;i++)plain.push(box(.4,.15*(4-i),2*hw+8,'#a9a59b',x0-1.4-i*.4,0,zc));
      plain.push(box(x1-x0+1.4,.6,2*hw+8,'#b3afa5',(x0+x1)/2-.7,0,zc));
    }
    group.add(ctx.merge([...walls,...plain.map(p=>({...p,uv:p.uv||uvWhite}))],ctx.material({map:A.texture(),snow:.75,glow:.8,flat:true})));
    group.add(ctx.merge(decks,roofMaterial(ctx)));
    return group;
  },
};
