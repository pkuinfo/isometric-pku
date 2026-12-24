import {STONE,GRANITE,BRONZE,GLASS,column,entablature,pediment,wall,archivolt,steps,window_,balustrade,dome,polygonPrism,gableRoof,lampPost,box,lathe,part,pose,masonryTexture,planarUV} from '../lib/classical.js';

// 大礼堂 (Murphy & Dana, 1917–20): cruciform red-brick auditorium, "lower square, upper round".
// Plan from the OSM footprint (body 31 × 20.8 m, north/south arms 21 × 12 m); 27 m to the dome
// top from the renovation notice (SOURCES.md). Elevation proportions are read from the front
// photos: four fluted Ionic columns of white marble, three round-arched bronze doors with a
// balcony and window above each, two flights of granite steps with lamp standards, a brick
// pediment on every arm, an octagonal drum with a white frieze and the green copper dome.
// Column height, window sizes and dome diameter are estimates (±10 %).
// Roof and drum from the lawn-axis photos (refs/thu-hall/THU_Auditorium.jpg, 2019年清華大禮堂1.jpg):
// red clay-tile gable roofs run from the drum out to the four brick pediments; the drum is wide
// (≈ 0.7 × the front, ≈ 21.6 m across the flats), plain brick with a row of white diamonds under
// a brick cornice; the low dome is weathered copper, grey-green (olive in sun, slate in rain), with
// dense standing seams and a small finial — no lantern.
// Dome colour re-checked against the photos (THU_Auditorium.jpg overcast, the 2009 sunny
// Grand_auditorium.JPG, hazy View_of_Grand_Auditorium…): dark weathered copper, a grey-green that
// is almost neutral — median #6A6866 overcast, #929690 in full sun — with darker seams, a dark
// band at the foot and lighter verdigris runs down single panels. Not the mint #ACE0CE of the
// earlier guess. Albedo #63696A (the scene light brightens it), per-panel streaks below.
// FAR_BRICK: the mean of the brick map with its joints, as the close-up walls average out.
const FAR_BRICK=0xa06655,COPPER=0x586f60,SEAM=0x36483e,TILE=0x9a5a45,TILE_DARK=0x7a4535,TRIM=0xebe7dc,STEP=0x9a968e;

export default {
  id:'thu-auditorium',campus:'thu',replaces:['way/33457842'],
  build(ctx){
    const {THREE:T,detail,anchor}=ctx;
    const group=new T.Group(),brick=[],stone=[],courses=[],seams=[],WALL=detail?0xffffff:FAR_BRICK;
    const floor=1.5;                                        // entrance floor above the forecourt
    const body={w:31,d:20.8,h:14.0},arm={w:21,d:12,h:14.7};
    const base=.6;                                          // granite base course
    // Four facades per block as 0.6 m slabs; openings are cut, windows sit in the reveals.
    function block(w,d,h,z0,faces){
      for(const [ry,fw,ox,oz,openings] of [[0,w,0,d/2,faces.s],[Math.PI,w,0,-d/2,faces.n],[Math.PI/2,d,w/2,0,faces.e],[-Math.PI/2,d,-w/2,0,faces.w]]){
        if(openings===null)continue;
        brick.push(wall({w:fw,h:h-base,d:.6,x:ox,y:base,z:z0+oz,ry,color:WALL,openings:openings||[],segments:detail?14:6}));
        stone.push(box(fw+.1,base,.7,GRANITE,ox,0,z0+oz,ry));
        stone.push(box(fw+.5,.45,.9,TRIM,ox,h-.45,z0+oz,ry));   // cornice band
        for(const o of openings||[]){
          if(o.own)continue;                                  // filled by the portico code
          const m=new T.Matrix4().makeRotationY(ry),c=new T.Vector3(o.x,0,oz+.3).applyMatrix4(m);
          const frame=new T.Matrix4().makeTranslation(c.x,0,c.z+z0).multiply(m);
          for(const q of window_({w:o.w,h:o.h,y:o.sill||0,arched:o.round,cols:o.cols||2,rows:o.rows||4,detail,lintel:!o.round})){
            q.matrix=frame.clone().multiply(q.matrix||new T.Matrix4());stone.push(q);
          }
        }
      }
      stone.push(box(w-.2,.3,d-.2,TILE_DARK,0,h-.3,z0));            // roof deck under the tiles
    }
    const sideWindows=(len,n,h,sill,round)=>Array.from({length:n},(_,i)=>({x:-(n-1)/2*(len/(n+.5))+i*(len/(n+.5)),w:round?2.0:1.5,h,sill,round}));
    block(body.w,body.d,body.h,0,{s:null,n:null,e:sideWindows(20.8,3,6.5,3.2,true),w:sideWindows(20.8,3,6.5,3.2,true)});
    block(arm.w,arm.d,arm.h,body.d/2+arm.d/2,{s:[-4.9,0,4.9].flatMap(x=>[
      {x,w:1.7,h:floor+4.0-base,round:true,sill:floor-base,own:true},{x,w:1.7,h:floor+4.0+1.9+2.3-base,sill:floor+4.0+1.9-base,own:true}]),n:null,e:sideWindows(12,2,4.5,3.0,false),w:sideWindows(12,2,4.5,3.0,false)});
    block(arm.w,arm.d,arm.h,-(body.d/2+arm.d/2),{n:sideWindows(21,3,3.5,4,false),s:null,e:sideWindows(12,1,4,3.5,true),w:sideWindows(12,1,4,3.5,true)});
    // The body is wider than the arms: close its north and south faces beside them (re-entrant
    // corners of the cross), with the same base course and cornice.
    const side=(body.w-arm.w)/2;
    for(const sz of [1,-1])for(const sx of [1,-1]){
      const x=sx*(arm.w/2+side/2),z=sz*body.d/2,ry=sz>0?0:Math.PI;
      brick.push(wall({w:side,h:body.h-base,d:.6,x,y:base,z,ry,color:WALL,segments:4}));
      stone.push(box(side+.1,base,.7,GRANITE,x,0,z,ry),box(side+.3,.45,.9,TRIM,x,body.h-.45,z,ry));
    }
    // Brick pediments with white raking coping on the four arms; red clay-tile gable roofs behind
    // them run back into the drum (ridge ⟂ pediment), with tile courses on every close-up level.
    // Courses and dome seams are the same at detail 1 and 2 and melt into the roof / dome tone as a
    // pixel outgrows them (material `fine`), so neither level swap nor the far bake (detail 0,
    // none of them) changes the roof (critique c59 #4: tiles and ribs appeared at 103 → 82 m).
    const front=body.d/2+arm.d,pedW={ns:arm.w*.93,ew:body.d*.93},pedR={ns:5.5,ew:5.2};
    for(const [ry,x,z,w,r,y] of [[0,0,front,pedW.ns,pedR.ns,arm.h],[Math.PI,0,-front,pedW.ns,pedR.ns,arm.h],[Math.PI/2,body.w/2,0,pedW.ew,pedR.ew,body.h],[-Math.PI/2,-body.w/2,0,pedW.ew,pedR.ew,body.h]]){
      const ped=pediment({w,rise:r,d:.7,color:TRIM,tympanum:WALL,band:.32});
      const m=new T.Matrix4().makeTranslation(x,y,z).multiply(new T.Matrix4().makeRotationY(ry));
      for(const p of ped){p.matrix=m.clone().multiply(p.matrix||new T.Matrix4());(p.color===WALL?brick:stone).push(p);}
    }
    // roof(len, span, rise, y, centre, alongZ): slab + courses; local ridge along x.
    function tileRoof(len,span,rise,y,cx,cz,alongZ){
      const m=new T.Matrix4().makeTranslation(cx,0,cz).multiply(new T.Matrix4().makeRotationY(alongZ?Math.PI/2:0));
      const parts=[gableRoof({w:len,d:span,rise,y,color:TILE,overhang:.15,thick:.25})];
      if(detail>0){
        const slope=Math.hypot(span/2,rise),n=Math.floor(slope/.55);
        for(const sgn of [-1,1])for(let i=1;i<n;i++){
          const t=i/n,zz=sgn*span/2*(1-t),yy=y+rise*t+.02;
          const c=box(len,.05,.06,TILE_DARK,0,yy,zz);c.matrix=m.clone().multiply(c.matrix||new T.Matrix4());courses.push(c);
        }
      }
      parts.push(box(len,.18,.3,TILE_DARK,0,y+rise-.05,0));               // ridge capping
      for(const p of parts){p.matrix=m.clone().multiply(p.matrix||new T.Matrix4());stone.push(p);}
    }
    const armLen=arm.d+body.d/2-4;                                          // pediment back to inside the drum
    tileRoof(armLen,pedW.ns,pedR.ns-.35,arm.h,0,front-armLen/2,true);
    tileRoof(armLen,pedW.ns,pedR.ns-.35,arm.h,0,-(front-armLen/2),true);
    const wingLen=body.w/2-6;
    tileRoof(wingLen,pedW.ew,pedR.ew-.35,body.h,body.w/2-wingLen/2,0,false);
    tileRoof(wingLen,pedW.ew,pedR.ew-.35,body.h,-(body.w/2-wingLen/2),0,false);
    // South front: stylobate, four fluted Ionic columns, entablature with dentils, attic.
    const colX=[-7.2,-2.6,2.6,7.2],colH=8.6,colR=.52;
    stone.push(box(18.5,floor,2.6,STEP,0,0,front+1.3));
    for(const x of colX)stone.push(...column({r:colR,h:colH,order:'ionic',detail,flutes:true,x,y:floor,z:front+1.3}));
    stone.push(...entablature({w:18.6,d:3.2,y:floor+colH,h:2.2,z:front+.3,dentils:true,detail,color:TRIM}));
    stone.push(box(18.9,arm.h-floor-colH-2.2+.1,3.4,TRIM,0,floor+colH+2.2,front+.3));   // attic up to the pediment
    // Behind the columns the whole front bay is faced in white marble (photos), doors cut through.
    stone.push(wall({w:16.4,h:colH+.1,d:.08,x:0,y:floor,z:front+.33,color:STONE,segments:detail?14:6,
      openings:[-4.9,0,4.9].flatMap(x=>[{x,w:1.7,h:4.0,round:true},{x,w:1.7,h:4.0+1.9+2.3,sill:4.0+1.9}])}));
    // Three bronze doors in marble archivolts; balcony and six-light window above each.
    for(const x of [-4.9,0,4.9]){
      const dw=1.7,dh=4.0;
      stone.push(box(dw,dh,.1,BRONZE,x,floor,front-.2));
      if(detail>0){stone.push(box(.06,dh,.14,0x8a7a4a,x,floor,front-.18));for(let r=1;r<4;r++)stone.push(box(dw,.05,.14,0x8a7a4a,x,floor+r,front-.18));}
      stone.push(lathe([[0,0],[dw/2-.05,0],[dw/2-.05,.02],[0,.02]],0x6a7a85,x,floor+dh-dw/2,front-.2,16));
      stone.push(...archivolt({w:dw+.1,h:dh,band:.36,d:.25,x,y:floor,z:front+.12,segments:detail?18:6,keystone:detail>0}));
      stone.push(box(.5,dh-dw/2-.1,.22,STONE,x-dw/2-.25,floor,front+.1),box(.5,dh-dw/2-.1,.22,STONE,x+dw/2+.25,floor,front+.1));
      stone.push(box(2.6,.22,.9,STONE,x,floor+dh+.65,front+.4));
      stone.push(...balustrade({w:2.4,h:.9,x,y:floor+dh+.87,z:front+.55,detail,pitch:detail?.26:.4}));
      stone.push(...window_({w:1.7,h:2.3,x,y:floor+dh+1.9,z:front,cols:2,rows:3,detail,surround:STONE}));
    }
    // Two flights of granite steps with cheek walls and lamp standards.
    stone.push(...steps({w:17,n:4,rise:.17,tread:.36,y:floor-.68,z:front+1.3+4*.36+2.2,cheeks:true,color:STEP}));
    stone.push(box(17.9,.82,2.2,STEP,0,0,front+1.3+1.1));
    stone.push(...steps({w:17,n:5,rise:.164,tread:.36,y:0,z:front+1.3+4*.36+2.2+5*.36,cheeks:true,color:STEP}));
    for(const s of [-1,1])stone.push(...lampPost({x:s*9.6,z:front+1.3+4*.36+2.2+5*.36+.2,h:3.4,detail}));
    // Octagonal brick drum: white diamond row under a brick dentil cornice, then the low copper dome
    // on a dark stepped ring, with a small finial. Dome top ≈ 27 m (map height).
    const drumR=11.7,drumH=7.9,drumY=body.h-.3,flat=drumR*Math.cos(Math.PI/8);
    brick.push(polygonPrism({sides:8,r:drumR,h:drumH,y:drumY,color:WALL,rot:Math.PI/8}));
    brick.push(polygonPrism({sides:8,r:drumR+.25,h:.55,y:drumY+drumH,color:WALL,rot:Math.PI/8}));       // brick cornice
    stone.push(polygonPrism({sides:8,r:drumR+.08,h:.12,y:drumY+drumH-.12,color:TRIM,rot:Math.PI/8}));
    stone.push(polygonPrism({sides:8,r:drumR+.08,h:.1,y:drumY+drumH-1.3,color:TRIM,rot:Math.PI/8}));
    if(detail>0)for(let i=0;i<8;i++){
      const a=i*Math.PI/4,side=2*drumR*Math.sin(Math.PI/8),n=5;
      for(let k=0;k<n;k++){
        const u=(k-(n-1)/2)*side/n,cx=Math.cos(a)*(flat+.02)-Math.sin(a)*u,cz=-Math.sin(a)*(flat+.02)-Math.cos(a)*u;
        const d=box(.32,.32,.06,TRIM);
        d.matrix=new T.Matrix4().makeTranslation(cx,drumY+drumH-.72,cz).multiply(new T.Matrix4().makeRotationY(a+Math.PI/2)).multiply(new T.Matrix4().makeRotationZ(Math.PI/4)).multiply(new T.Matrix4().makeTranslation(0,-.16,0));
        stone.push(d);
      }
    }
    const domeY=drumY+drumH+.55,domeR=drumR*.86;
    stone.push(lathe([[domeR+.5,0],[domeR+.5,.35],[domeR+.15,.35],[domeR+.15,.6],[domeR,.6]],0x4c524e,0,domeY,0,detail?24:8));
    const domeParts=dome({r:domeR,h:4.4,y:domeY+.6,color:COPPER,seg:detail?40:10,rings:detail?9:4,ribs:detail?40:0,ribColor:SEAM});
    {
      // Weathering per triangle: each seam panel gets its own shade, some carry pale verdigris runs
      // from the crown, and the lowest ring darkens (photos). Deterministic hash, no texture.
      const shell=domeParts[0],g=shell.geometry.toNonIndexed(),p=g.attributes.position.array,cols=[];
      const base=[.39,.412,.396],streak=[.5,.56,.53],foot=[.29,.31,.30];
      const hash=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x);};
      for(let i=0;i<p.length;i+=9){
        const cx=(p[i]+p[i+3]+p[i+6])/3,cy=(p[i+1]+p[i+4]+p[i+7])/3,cz=(p[i+2]+p[i+5]+p[i+8])/3;
        const panel=Math.floor((Math.atan2(cz,cx)/(2*Math.PI)+.5)*(detail?40:24)),t=cy/4.4,h=hash(panel);
        const run=h>.72?Math.max(0,Math.min(1,(t-.15+h*.3)*1.6))*(h-.72)/.28:0;   // streak fades toward the foot
        const shade=.9+hash(panel+97)*.18,low=Math.max(0,1-t/.18);
        const c=base.map((b,k)=>((b+(streak[k]-b)*run)*shade)*(1-low)+foot[k]*low);
        for(let v=0;v<3;v++)cols.push(...c);
      }
      // mergeParts takes per-vertex display-sRGB colours as 0-1 floats.
      domeParts[0]={...shell,geometry:g,colors:cols};
    }
    stone.push(domeParts[0]);seams.push(...domeParts.slice(1));
    stone.push(lathe([[.45,0],[.4,.3],[.12,.5],[.18,.75],[0,1.0]],0x5d665f,0,domeY+.6+4.35,0,detail?10:5));
    group.add(ctx.merge(detail?stone:stone.concat(brick),ctx.material({})));
    // Fade targets: the tile roof's own colour and the weathered shell's mean panel tone.
    if(courses.length)group.add(ctx.merge(courses,ctx.material({fine:{to:[.604,.353,.271],width:.06}})));
    if(seams.length)group.add(ctx.merge(seams,ctx.material({fine:{to:[.385,.408,.392],width:.08}})));
    if(detail){
      const map=masonryTexture(ctx,{size:detail>1?512:256,pitch:1.2,brick:[.24,.075],flemish:true,mortar:'#cdc3b4',colors:['#a65c48','#9c5140','#b06a52','#8f4a3c','#a85a4a']});
      const brickMesh=ctx.merge(brick,ctx.material({map}));
      planarUV(brickMesh.geometry,1.2);group.add(brickMesh);
    }
    group.position.set(anchor.center.x-.2,anchor.ground,anchor.center.z);
    group.rotation.y=3.0*Math.PI/180;
    return group;
  }
};
