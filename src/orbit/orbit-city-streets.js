import * as T from 'three';
import {fetchRetry} from './orbit-retry.js';
import {afterPaint,secondary,heavyBuild} from './orbit-loading.js';
import {shadowGLSL} from './orbit-shadow.js';

// The road network outside the campus ground (tools/detail/city_streets.py): every street from
// residential up as asphalt with the campus streets' tone, edge lines and lane markings, so 北四环,
// 中关村大街, 颐和园路 and their side streets stay legible past the campus while the city's blocks
// and land cover stay simplified on the pale plane.
//
// Each centreline is a ribbon widened in the vertex shader by a 1.5 px margin; the fragment shader
// box-filters the true carriageway (and each painted line) over the pixel's footprint and mixes it
// with the city plane's own shading (cityGround). A road thinner than a pixel therefore keeps its
// share of the pixel instead of flickering or vanishing, and the network reads the same at every
// zoom: no layer swap, no distance fade. Where the campus ground (ground-extent.png) has its own
// carriageway meshes the ribbon ends on the ground's edge curve; a street the ground has no mesh for
// runs on across it (flag 32), with a hard edge like the ribbons in the ground's fading rim.
//
// The interchanges on 北四环 (万泉河桥, 海淀桥, 彩和坊桥) stand on decks: their ribbons carry a height
// above the terrain (tools/detail/city_ramps.py), and structure() builds the slab, parapets, piers
// and retaining walls under them.
const MARGIN_PX=1.5;
// Structure of a lifted ribbon, metres: edge strip and parapet beside the carriageway, parapet
// height, girder depth (as in city_ramps.py).
const WALL=.55,PARAPET=.85,DEPTH=1.5;

function parse(buffer){
  const view=new DataView(buffer),count=view.getInt32(0,true),roads=[];
  let at=4;
  for(let r=0;r<count;r++){
    const n=view.getUint16(at,true),cls=view.getUint8(at+2),lanes=view.getUint8(at+3),flags=view.getUint8(at+4),half=view.getUint8(at+5)/8;
    at+=6;
    let x=view.getInt32(at,true),z=view.getInt32(at+4,true);at+=8;
    const points=[[x/4,z/4]];
    for(let i=1;i<n;i++){x+=view.getInt16(at,true);z+=view.getInt16(at+2,true);at+=4;points.push([x/4,z/4]);}
    const marks=new Uint8Array(buffer,at,n-1).slice();at+=n-1;
    roads.push({points,cls,lanes,oneway:flags&1,layer:(flags>>1)&7,over:(flags>>4)&1,inner:(flags>>5)&1,link:(flags>>6)&1,half,marks});
  }
  // Lifted ribbons: metres above the terrain per point; per segment 1 = parapet on the left edge,
  // 2 = on the right edge, 4 = a pier under its start.
  for(let k=view.getInt32(at,true),i=at+4;k>0;k--){
    const r=roads[view.getInt32(i,true)],n=r.points.length;i+=4;
    r.lift=Array.from({length:n},(_,j)=>view.getUint16(i+2*j,true)/100);i+=2*n;
    r.edges=new Uint8Array(buffer,i,n-1);i+=n-1;
  }
  return roads;
}

export async function loadCityStreets(){
  await secondary;
  const blob=await fetchRetry('art/environment/city-streets.bin.gz',{read:'blob'});
  return parse(await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}

// grid: [west,north,east,south] of the detailed terrain; heights are followed every 12 m there.
export function createCityStreets(group,height,grid,regional,request,refresh,recast=refresh){
  const uniforms={...regional.thematic,viewport:{value:new T.Vector2(1,1)},depthScale:{value:1e-4}};
  const material=new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`
    uniform vec2 viewport;
    attribute vec2 miter;attribute vec4 road;attribute vec3 meta;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    void main(){
      float hw=road.x,side=road.y;
      vec3 m=vec3(miter.x,0.,miter.y);
      vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.),b=projectionMatrix*modelViewMatrix*vec4(position+m,1.);
      // Pixels per metre across the road (the miter vector is ≥ 1 m long): the ribbon is the
      // carriageway plus a margin of ${MARGIN_PX} px for the fragment shader's box filter.
      float ppm=max(length((b.xy/b.w-a.xy/a.w)*viewport*.5),1e-4);
      float reach=hw+${MARGIN_PX}/ppm;
      p=position+m*side*reach;
      lateral=vec2(side*reach,hw);along=road.z;mark=road.w;info=meta;
      vec4 v=modelViewMatrix*vec4(p,1.);
      // Drawn over the city plane (and its surface-model humps between the 12 m samples): pulled
      // toward the eye in depth only, which leaves the orthographic image where it is.
      // Higher road classes, then bridges (OSM layer) over the roads they cross: an overpass is drawn
      // at grade but whole, its carriageway and paint running on over the road beneath.
      // Slip roads (flag 64) rank just under tertiary roads whatever their class, and within a rank
      // the wider carriageway wins (≤ 2.4 cm, under the 4 cm step). A ramp starts on the main road's
      // centreline (OSM) and merges into the side road (tertiary) at grade: drawn over them, the
      // ramp's asphalt hid their lane lines for ~40 m at every merge on 北四环 (reviewer V15). Under
      // them it comes out at their edge line, as at the gore in an aerial photo.
      float cls=mod(meta.z,4.),layer=floor(mod(meta.z,32.)/4.),rank=meta.z>=64.?1.5:cls;
      v.z+=.35+.04*(2.-rank)+.15*layer+.002*min(hw,12.);
      gl_Position=projectionMatrix*v;
    }`,fragmentShader:`
    ${shadowGLSL}
    uniform bool roads,waterMask;uniform sampler2D groundExtent;uniform vec4 bounds;uniform float depthScale;
    varying vec3 p;varying vec2 lateral;varying vec3 info;varying float along,mark;
    // Share of a pixel footprint f (centred at offset d) covered by a band of width w around 0.
    float band(float d,float w,float f){f=max(f,1e-4);return clamp((min(d+f*.5,w*.5)-max(d-f*.5,-w*.5))/f,0.,1.);}
    // Share of [s-f/2, s+f/2] covered by dashes of length D repeating every P.
    float dashes(float s,float D,float P,float f){
      f=max(f,1e-4);float a=s-f*.5,b=s+f*.5;
      float A=floor(a/P)*D+min(a-floor(a/P)*P,D),B=floor(b/P)*D+min(b-floor(b/P)*P,D);
      return clamp((B-A)/f,0.,1.);
    }
    void main(){
      if(!roads)discard;
      // The campus ground draws its own streets: end on its edge (signed distance, positive inside).
      vec2 extentUV=(p.xz-bounds.xy)/bounds.zw;
      float sd=all(greaterThanEqual(extentUV,vec2(0.))) && all(lessThanEqual(extentUV,vec2(1.)))?(texture2D(groundExtent,extentUV).r*255.-128.)*.25:-99.;
      // Overpasses drawn at grade, and streets the ground has no carriageway mesh for (双清路's south
      // section, 清华西路, 清华南路: city_streets.py), run on over the ground.
      if(sd>0. && mod(info.z,64.)<32.)discard;
      float u=lateral.x,hw=lateral.y,fu=fwidth(u),fs=fwidth(along);
      float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
      float cover=band(u,2.*hw,fu);
      // In the ground's fading edge (its last 10 m) the ground under a soft road edge is not the
      // city plane: the edge is cut at half coverage there instead of blended toward the plane.
      if(sd>-12.){if(cover<.5)discard;cover=1.;}
      // The campus asphalt's lit tone (≈ #80857F beside 中关村北大街): the campus streets also take the
      // ground's occlusion fill, so the same swatch lit here came out a step paler and greener.
      vec3 colour=asphaltDetail(vec3(.375,.38,.375),p.xz,px);
      // Paint: edge lines on every road with lanes to mark, lane lines and the centre line on major
      // and tertiary roads (Beijing urban marking: 6 m dashes on 9 m gaps, 15 cm lines).
      float lanes=info.x,oneway=info.y,cls=mod(info.z,4.);
      // One-lane one-way carriageways (slip roads) keep their edge lines: they meet the main road's
      // edge line in the gore's V instead of fading into it as bare asphalt.
      if(mark>.5 && cls<1.5 && (hw>2.6 || oneway>.5 && hw>1.8)){
        float white=0.,yellow=0.,inner=hw-.45;
        white=max(white,band(abs(u)-inner,.15,fu));
        if(oneway>.5){
          for(int k=1;k<8;k++){
            if(float(k)>=lanes)break;
            float at=-inner+2.*inner*float(k)/lanes;
            white=max(white,band(u-at,.15,fu)*dashes(along,6.,15.,fs));
          }
        }else{
          float each=max(1.,floor(lanes*.5));
          yellow=lanes>=4.?max(band(u-.15,.15,fu),band(u+.15,.15,fu)):band(u,.15,fu)*dashes(along,6.,15.,fs);
          for(int k=1;k<4;k++){
            if(float(k)>=each)break;
            float at=.3+(inner-.3)*float(k)/each;
            white=max(white,max(band(u-at,.15,fu),band(u+at,.15,fu))*dashes(along,6.,15.,fs));
          }
        }
        colour=mix(colour,vec3(.80,.70,.36),yellow);
        colour=mix(colour,vec3(.83,.83,.80),white);
      }
      vec3 up=vec3(0.,1.,0.);
      vec3 c=citySample(p);
      // Lamp pools at full strength beside the campus, .55 of it out in the city: a modest line of
      // street light along the road, not a string of glowing blobs.
      vec3 lit=surfaceLight(colour,p,up,.42,.82,mix(.55,1.,smoothstep(.05,.98,c.g)),.90,.02);
      // Sodium-white street light at night (the city plane's own former road glow).
      if(envDark>.01 && envPhysical>.5)lit+=envDark*vec3(.17,.115,.06)*(cls<.5?1.:cls<1.5?.75:.5)*(.55+.45*smoothstep(400.,1600.,envSpan));
      vec3 plane=envPhysical>.5?cityGround(c,p,up,false):vec3(.90,.90,.885);
      vec3 colourOut=mix(envHaze,mix(plane,lit,cover),c.b);
      gl_FragColor=vec4(colourOut,waterMask?.97:1.);
      // Margin pixels sit a little behind the carriageway: where ribbons overlap at junctions the
      // solid road wins over a neighbour's soft edge, whatever the draw order.
      gl_FragDepth=gl_FragCoord.z+(1.-cover)*depthScale;
    }`});
  const mesh=new T.Mesh(new T.BufferGeometry(),material);
  mesh.frustumCulled=false;mesh.visible=false;
  // Decks, parapets, piers and retaining walls of the lifted ribbons: plain concrete.
  const solid={position:[],normal:[]};
  const decks=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({uniforms,side:T.DoubleSide,vertexShader:`
    varying vec3 p,n;
    void main(){p=position;n=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
    ${shadowGLSL}
    uniform bool roads,waterMask;varying vec3 p,n;
    void main(){
      if(!roads)discard;
      // The 35 cm tops of the parapets, then the walls, fall under a pixel in wide views and broke
      // the ramps into pale dots: there they ease into the asphalt's tone, and a ramp reads as one road.
      float px=max(length(dFdx(p)),length(dFdy(p)));
      vec3 ink=mix(vec3(.56,.555,.54),vec3(.375,.38,.375),n.y>.5?smoothstep(.35,1.3,px):smoothstep(.8,2.,px));
      vec3 lit=surfaceLight(ink,p,normalize(n),.7,.7,.35,.92,.02);
      gl_FragColor=vec4(mix(envHaze,lit,citySample(p).b),waterMask?.97:1.);
    }`}));
  decks.layers.enable(2);decks.visible=false;group.add(decks);   // layer 2: casts sun shadows
  // Layer 2 also feeds the top-down height map behind the ground's sky occlusion. Its texels are a
  // metre or more here, and along a deck hundreds of metres long they drew a stepped grey fringe
  // on the ground and stripes on the walls: the decks stay out of that one pass.
  decks.onBeforeRender=(renderer,scene,camera)=>{if(camera.layers.mask===4 && camera.matrixWorld.elements[9]>.9999)decks.geometry.setDrawRange(0,0);};
  decks.onAfterRender=()=>decks.geometry.setDrawRange(0,Infinity);
  const size=new T.Vector2();
  mesh.onBeforeRender=(renderer,scene,camera)=>{
    renderer.getDrawingBufferSize(size);
    const target=renderer.getRenderTarget();
    if(target)size.set(target.width,target.height);
    uniforms.viewport.value.copy(size);
    // 20 cm of depth for the soft edge (orthographic depth is linear in [near, far]): more than
    // the 4 cm between road classes, so any carriageway beats any soft edge.
    uniforms.depthScale.value=.2/Math.max(1,camera.far-camera.near);
  };
  group.add(mesh);
  Promise.all([request,afterPaint()]).then(([roads])=>heavyBuild(()=>build(roads))).catch(error=>console.error('City streets',error));
  function build(roads){
    const [w,n,e,s]=grid;
    const position=[],miter=[],road=[],meta=[],index=[];
    // Where one lifted ribbon runs on into the next (a deck and its approach), both take the mean
    // direction at the joint, so their parapets meet; neither needs an end cap, which would lie over
    // the other's lane lines.
    const joints=new Map(),joint=p=>p.join();
    for(const r of roads)if(r.lift)for(const [a,b,s] of [[r.points[0],r.points[1],1],[r.points.at(-1),r.points.at(-2),-1]]){
      const l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=joint(a);
      if(!joints.has(k))joints.set(k,[]);
      joints.get(k).push({r,dir:[(b[0]-a[0])*s/l,(b[1]-a[1])*s/l]});
    }
    const onward=(r,p,dir)=>{
      const next=r.lift&&(joints.get(joint(p))||[]).filter(j=>j.r!==r&&j.r.half===r.half&&j.dir[0]*dir[0]+j.dir[1]*dir[1]>.8);
      return next?.length===1?next[0].dir:null;
    };
    for(const r of roads){
      // Resample: 12 m on the detailed terrain, long straight runs elsewhere.
      const pts=[],marks=[];
      for(let i=1;i<r.points.length;i++){
        const [ax,az]=r.points[i-1],[bx,bz]=r.points[i],len=Math.hypot(bx-ax,bz-az);
        const inside=Math.max(ax,bx)>w-50 && Math.min(ax,bx)<e+50 && Math.max(az,bz)>n-50 && Math.min(az,bz)<s+50;
        const k=r.lift?1:Math.max(1,Math.ceil(len/(inside?12:400)));   // lifted ribbons come sampled
        for(let j=i===1?0:1;j<=k;j++){pts.push([ax+(bx-ax)*j/k,az+(bz-az)*j/k]);if(j>0)marks.push(r.marks[i-1]);}
      }
      if(pts.length<2)continue;
      // Along-distance and per-vertex lift: the highest the terrain rises under the adjacent
      // segments above the straight chord (sampled every 3 m), so no hump of the city plane's
      // surface model pokes through.
      const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
      const y=pts.map(([x,z])=>height(x,z)),rise=new Float32Array(pts.length);
      for(let i=1;i<pts.length;i++){
        const [ax,az]=pts[i-1],[bx,bz]=pts[i],len=d[i]-d[i-1],k=Math.ceil(len/3);
        let worst=0;
        if(len<60)for(let j=1;j<k;j++){const t=j/k;worst=Math.max(worst,height(ax+(bx-ax)*t,az+(bz-az)*t)-(y[i-1]+(y[i]-y[i-1])*t));}
        rise[i-1]=Math.max(rise[i-1],worst);rise[i]=Math.max(rise[i],worst);
      }
      // A deck does not follow the ground's humps; where it comes down it meets the road there.
      if(r.lift)for(let i=0;i<pts.length;i++){y[i]+=r.lift[i];rise[i]*=Math.max(0,1-2*r.lift[i]);}
      // Ends: extend half a width along the road so ribbons that meet overlap instead of notching.
      const ext=r.half;
      const dir=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return [dx/l,dz/l];};
      const first=dir(pts[0],pts[1]),last=dir(pts.at(-2),pts.at(-1));
      // Stations: start cap, the mitred polyline, end cap; each segment is its own quad (paint flag
      // constant along it) and neighbours share their mitred edge exactly.
      const stations=[];
      const L=pts.length-1,before=onward(r,pts[0],first),after=onward(r,pts[L],last);
      // On a slope the caps run on down (or up) it, 3 cm under the ribbon they reach over.
      const slope=(i,j)=>r.lift&&r.lift[i]>.3?(y[i]+rise[i]-y[j]-rise[j])/Math.max(1,Math.abs(d[i]-d[j]))*ext-.03:0;
      stations.push([pts[0][0]-first[0]*ext,pts[0][1]-first[1]*ext,y[0]+rise[0]+slope(0,1),-first[1],first[0],-ext]);
      for(let i=0;i<=L;i++){
        const a=i?dir(pts[i-1],pts[i]):before||first,b=i<L?dir(pts[i],pts[i+1]):after||last;
        let nx=-(a[1]+b[1]),nz=a[0]+b[0];const l=Math.hypot(nx,nz);
        if(l<1e-3){nx=-a[1];nz=a[0];}else{nx/=l;nz/=l;}
        const cos=Math.max(.5,nx*-a[1]+nz*a[0]);
        stations.push([pts[i][0],pts[i][1],y[i]+rise[i],nx/cos,nz/cos,d[i]]);
      }
      stations.push([pts[L][0]+last[0]*ext,pts[L][1]+last[1]*ext,y[L]+rise[L]+slope(L,L-1),-last[1],last[0],d[L]+ext]);
      for(let k=1;k<stations.length;k++){
        if(k===1 && before || k===stations.length-1 && after)continue;
        const paint=k===1 || k===stations.length-1?0:marks[k-2];
        const base=position.length/3;
        for(const [x,z,yy,mx,mz,sd] of [stations[k-1],stations[k]])for(const side of [-1,1]){
          position.push(x,yy,z);miter.push(mx,mz);road.push(r.half,side,sd,paint);meta.push(r.lanes,r.oneway,r.cls+4*r.layer+32*(r.over||r.inner)+64*r.link);
        }
        index.push(base,base+1,base+2,base+1,base+3,base+2);
      }
      if(r.lift)structure(r,stations);
    }
    const g=mesh.geometry;
    g.setAttribute('position',new T.Float32BufferAttribute(position,3));
    g.setAttribute('miter',new T.Float32BufferAttribute(miter,2));
    g.setAttribute('road',new T.Float32BufferAttribute(road,4));
    g.setAttribute('meta',new T.Float32BufferAttribute(meta,3));
    g.setIndex(index);
    if(solid.position.length){
      const g=decks.geometry;
      g.setAttribute('position',new T.Float32BufferAttribute(solid.position,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(solid.normal,3));
      g.computeBoundingSphere();decks.visible=true;
    }
    mesh.visible=true;recast();refresh();
  }
  function quad(a,b,c,d,n){
    for(const p of [a,b,c,b,d,c]){solid.position.push(...p);solid.normal.push(...n);}
  }
  // The structure under one lifted ribbon. stations: cap, one per point, cap ([x,z,y,miter x,z]).
  function structure(r,stations){
    const at=(k,o,y)=>{const s=stations[k+1];return [s[0]+s[3]*o,y,s[1]+s[4]*o];},level=k=>stations[k+1][2];
    const deck=r.layer>0,W=r.half+WALL;
    for(let k=0;k<r.edges.length;k++){
      const bits=r.edges[k],a=level(k),b=level(k+1);
      if(Math.max(r.lift[k],r.lift[k+1])<.3)continue;
      const L=bits&1?-W:-r.half,R=bits&2?W:r.half;
      quad(at(k,L,a-.06),at(k,R,a-.06),at(k+1,L,b-.06),at(k+1,R,b-.06),[0,1,0]);
      if(deck)quad(at(k,L,a-DEPTH),at(k,R,a-DEPTH),at(k+1,L,b-DEPTH),at(k+1,R,b-DEPTH),[0,-1,0]);
      for(const [bit,s] of [[1,-1],[2,1]]){
        if(!(bits&bit))continue;
        const n=[stations[k+1][3]*s,0,stations[k+1][4]*s],l=Math.hypot(n[0],n[2]);n[0]/=l;n[2]/=l;
        const i=(W-.35)*s,o=W*s;
        // Under a deck the girder's face; on an approach the retaining wall, down into the ground.
        const foot=(j,y)=>{if(deck)return y-DEPTH;const p=at(j,o,0);return Math.min(y,height(p[0],p[2]))-.5;};
        quad(at(k,i,a+PARAPET),at(k,o,a+PARAPET),at(k+1,i,b+PARAPET),at(k+1,o,b+PARAPET),[0,1,0]);
        quad(at(k,o,a+PARAPET),at(k,o,foot(k,a)),at(k+1,o,b+PARAPET),at(k+1,o,foot(k+1,b)),n);
        quad(at(k,i,a+PARAPET),at(k,i,a-.06),at(k+1,i,b+PARAPET),at(k+1,i,b-.06),[-n[0],0,-n[2]]);
        // Ends of a run.
        const t=[stations[k+2][0]-stations[k+1][0],0,stations[k+2][1]-stations[k+1][1]],m=Math.hypot(t[0],t[2]);
        if(!(k && r.edges[k-1]&bit))quad(at(k,i,a+PARAPET),at(k,o,a+PARAPET),at(k,i,a-.06),at(k,o,a-.06),[-t[0]/m,0,-t[2]/m]);
        if(!(r.edges[k+1]&bit))quad(at(k+1,i,b+PARAPET),at(k+1,o,b+PARAPET),at(k+1,i,b-.06),at(k+1,o,b-.06),[t[0]/m,0,t[2]/m]);
      }
      if(bits&4){
        // One column under a ramp, two under a carriageway, below a cross beam.
        const top=a-DEPTH,s=stations[k+1],n=[s[3],s[4]],t=[n[1],-n[0]];
        const box=(o,w,y0,y1)=>{
          const c=(u,v,y)=>[s[0]+n[0]*(o+u*w)+t[0]*v*.6,y,s[1]+n[1]*(o+u*w)+t[1]*v*.6];
          for(const [u,v] of [[1,0],[-1,0],[0,1],[0,-1]]){
            const p=u?[u,-1]:[-1,v],q=u?[u,1]:[1,v];
            quad(c(...p,y0),c(...q,y0),c(...p,y1),c(...q,y1),[n[0]*u+t[0]*v,0,n[1]*u+t[1]*v]);
          }
        };
        const ground=height(s[0],s[1])-1;
        box(0,r.half*.75,top-.9,top);
        for(const o of r.half>4.5?[-r.half*.5,r.half*.5]:[0])box(o,.6,ground,top-.9);
      }
    }
  }
  return {mesh,decks};
}
