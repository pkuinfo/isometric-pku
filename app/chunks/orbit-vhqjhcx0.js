import{a as d8,b as u0,c as Y6,d as B6,e as M6,f as H6,g as N6}from"./app-mnbkwz3q.js";import{la as y3,ma as L8,na as z2,oa as K6}from"./app-hfxnr8w7.js";import{pa as r3,qa as B5,ra as L3,sa as $3,ua as e8,va as a3}from"./app-3k7vrh9e.js";import{Ja as T3,Ka as N3,La as u2,Ma as P2,Na as Z6,Oa as c3,Pa as s2,Qa as X6,Ra as Q6,Ta as S3}from"./app-4c34shaw.js";import{rc as r}from"./app-ch9kdhag.js";function w0($,X,Q,H,D){let J=Q.heading*Math.PI/180,A=Q.span/D,B=($-H/2)*A,G=(X-D/2)*A/Math.sin(Q.pitch*Math.PI/180);return[B*Math.cos(J)+G*Math.sin(J),G*Math.cos(J)-B*Math.sin(J)]}function g0([$,X]){let Q=X.x-$.x,H=X.y-$.y;return{x:($.x+X.x)/2,y:($.y+X.y)/2,distance:Math.max(1,Math.hypot(Q,H)),angle:Math.atan2(H,Q)}}function W6($,X,Q){if(Q)return"transform";let[H,D]=X.map((B,G)=>({x:B.x-$[G].x,y:B.y-$[G].y})),J=Math.hypot(H.x+D.x,H.y+D.y)/2,A=Math.hypot(H.x-D.x,H.y-D.y)/2;if(J>=5&&J>A*1.4&&H.x*D.x+H.y*D.y>0)return"orbit";if(A>=5)return"transform";return null}function G6($,X,Q,H,D,J,A,B){let G={...$},N=X[0],V=Q[0];if(Q.length===2){if(N=g0(X),V=g0(Q),H==="orbit")return G.heading-=(V.x-N.x)*0.3,G.pitch=Math.max(20,Math.min(65,$.pitch-(V.y-N.y)*0.22)),G;G.span=Math.min(B.max,Math.max(B.min,$.span*N.distance/V.distance));let W=V.angle-N.angle;if(!D)G.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Y=w0(N.x,N.y,$,J,A),M=w0(V.x,V.y,G,J,A);return G.x+=Y[0]-M[0],G.z+=Y[1]-M[1],G}function b0($,{read:X,apply:Q,limits:H,fixed:D,start:J,end:A,pick:B}){let G=new Map,N=[],V=[],Y=null,M=null,W=0,U=()=>Array.from(G.values());function P(){if(cancelAnimationFrame(W),W=0,!G.size||G.size>2)return;let z=U();if(z.every((T,x)=>T.x===N[x].x&&T.y===N[x].y))return;if(z.length===2){let T=W6(V,z,D());if(T)Y=T,V=z;if(!Y)return}if(z.length===1&&M)return;Q(G6(X(),N,z,Y,D(),$.clientWidth,$.clientHeight,H())),N=z}function E(){N=U(),V=N,Y=null}function j(z){let T=$.getBoundingClientRect();return{x:z.clientX-T.left,y:z.clientY-T.top}}function L(z){if(z.pointerType!=="touch")return;z.stopImmediatePropagation(),P();let T=j(z);if(M=G.size===0?T:null,!G.size)J();G.set(z.pointerId,T),$.setPointerCapture(z.pointerId),E()}function _(z){if(!G.has(z.pointerId))return;z.stopImmediatePropagation();let T=j(z);if(M&&Math.hypot(M.x-T.x,M.y-T.y)>4)M=null;if(G.set(z.pointerId,T),!W)W=requestAnimationFrame(P)}function q(z){if(!G.has(z.pointerId))return;if(z.stopImmediatePropagation(),z.type==="pointerup")_(z);else M=null;if(P(),G.delete(z.pointerId),E(),!G.size){if(A(),M)B(z.clientX,z.clientY)}M=null}function F(){cancelAnimationFrame(W),W=0,M=null;let z=[...G.keys()];G.clear(),E();for(let T of z)if($.hasPointerCapture(T))$.releasePointerCapture(T);if(z.length)A()}for(let[z,T]of Object.entries({pointerdown:L,pointermove:_,pointerup:q,pointercancel:q,lostpointercapture:q}))$.addEventListener(z,T,!0);return window.addEventListener("blur",F),{cancel:F}}import*as j2 from"three";import*as G2 from"three";var I1={envSun:{value:new G2.Vector3(0,1,0)},envBeam:{value:new G2.Vector3(1,1,1)},envSky:{value:new G2.Vector3(0.7,0.7,0.7)},envGround:{value:new G2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new G2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new G2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new G2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new G2.Vector4},envPhenology:{value:new G2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new G2.Vector3},envGlow:{value:new G2.Vector3},envFocus:{value:new G2.Vector3},envEye:{value:new G2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new G2.Matrix4},envNearInfo:{value:new G2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new G2.Matrix4},envTopInfo:{value:new G2.Vector4(640,200,0,0)},envHeightMask:{value:0}},D6=[0.085,0.16,0.33],U6=[0.05,0.06,0.07];function l3($,X){let Q=Math.max($,-3),H=1/(Math.sin(Q*Math.PI/180)+0.15*Math.pow(Q+3.885,-1.253));return D6.map((D,J)=>Math.exp(-(D+U6[J]*(1+4*X))*H))}var v0=($,X,Q)=>{return $=Math.min(1,Math.max(0,($-X)/(Q-X))),$*$*(3-2*$)},n3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function o3({alt:$,cloud:X,rain:Q,snow:H,haze:D,day:J,twilight:A,daylight:B}){let G=(a,p)=>Math.exp(-(((J-a)/p)**2)),N=G(205,60),V=G(15,50)+G(365,50),Y=0.08+0.1*N-0.03*V+0.6*D+0.15*Q,M=l3(60,Y),W=l3(Math.max($,-1),Y).map((a,p)=>(a/M[p])**0.6),U=l3(Math.max($,6),Y).map((a,p)=>(a/M[p])**0.6),P=n3(U),E=[1.42,0.88,0.47],j=1-v0($,-1,7),L=U.map((a,p)=>a/P*(1-j)+E[p]*j),_=v0($,-1,0.6),q=Math.max(n3(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),F=0.92+0.06*B,z=L.map((a)=>F*a*q*_*(1-X*0.94)),T=X*A*(0.3+0.08*B-0.07*Q+0.06*H),x=(0.72-0.14*B*(1-X))*(1-X)+X,s=[(0.46+0.1*A+0.3*B)*x+T,(0.55+0.09*A+0.255*B)*x+T*0.97,(0.69+0.03*A+0.22*B)*x+T*0.9],$1=n3(s),J1=Math.min(1,Y*0.9+D*0.6);s=s.map((a,p)=>a*(1-J1)+$1*[1.03,1,0.96][p]*J1);let o=s.map((a,p)=>a*[0.7,0.66,0.56][p]+z[p]*0.16*[1,0.96,0.88][p]);return{beam:z,sky:s,ground:o}}function x0($,X,Q){let H=null,D=0,J=new G2.OrthographicCamera;J.layers.set(2);let A=new G2.Color(16777215);return{render(B,G,N){if(D!==N)H?.dispose(),H=new G2.WebGLRenderTarget(N,N,{minFilter:G2.NearestFilter,magFilter:G2.NearestFilter,generateMipmaps:!1}),D=N;let V=new G2.Box3().setFromPoints(G),Y=V.getCenter(new G2.Vector3);J.position.set(Y.x,V.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,V.min.y,Y.z),J.updateMatrixWorld();let M=Math.max(V.max.x-V.min.x,V.max.z-V.min.z);Object.assign(J,{left:-M/2,right:M/2,top:M/2,bottom:-M/2,near:1,far:V.max.y-V.min.y+20}),J.updateProjectionMatrix(),X.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),X.envTopInfo.value.set(M,J.far-J.near,0,0);let{background:W,overrideMaterial:U}=B,P=$.getRenderTarget();B.background=A,B.overrideMaterial=Q,$.setRenderTarget(H),$.render(B,J),$.setRenderTarget(P),B.overrideMaterial=U,B.background=W,X.envTop.value=H.texture},dispose(){H?.dispose(),X.envTop.value=null}}}var o2=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${d8[0]}.0,${d8[1]}.0))/vec2(${d8[2]-d8[0]}.0,${d8[3]-d8[1]}.0)).rgb;}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
// Same ink at every zoom (no lighter far roads): nothing may change colour with the view span.
vec3 cityInk(vec3 c,bool roads){return vec3(.90,.90,.885)-vec3(.48,.455,.396)*(roads?c.r:0.)*(.50+.50*c.g);}
// Inside the campus the city map's open ground is paving, not the cream city plane: road ink
// over a warm granite grey (lit ≈ #A29E96; photographed paving #9C9A94, dry asphalt #8E8B84).
// The granite tone holds at every view span: the overview used to blend the campus ground back
// to the map's light cream between 250 m and 700 m extent, so the far view read pale and the
// ground changed colour while zooming. groundNear() stays for its callers and is now constant.
float groundNear(){return 1.;}
vec3 campusInk(vec3 c,bool roads){
  return mix(cityInk(c,roads),mix(vec3(.475,.47,.455),vec3(.40,.41,.39),roads?c.r*(.50+.50*c.g):0.),groundNear());
}
uniform mat4 envShadowMatrix,envTopMatrix;
uniform vec4 envWeather,envPhenology,envLampBounds,envTopInfo;
uniform vec3 envSun,envBeam,envSky,envGround,envHaze,envGlow,envFocus,envEye;
uniform float envDark,envShadowOn,envMapSize,envPhysical,envTier,envAO,envHeightMask;
// Frame alpha of an upright surface (buildings, landmarks, trees) while the water pass
// captures the scene: world height −12…68 m encoded as .96 → .66 (≈ 1 m steps), between
// the water levels (≤ .64) and flat ground (.97). orbit-water.js walks this to mirror
// what stands above each lake pixel; plain 1.0 means "not mirrored". Tall = low alpha,
// so a leaf edge resolved against the sky or lawn (alpha ≈ 1) decodes *lower*, never as
// a phantom tower.
float frameAlpha(float y){return envHeightMask>.5?.96-.30*clamp((y+12.)/80.,0.,1.):1.;}
float lampPool(vec3 p){
  vec2 uv=(p.xz-envLampBounds.xy)/envLampBounds.zw;
  if(any(lessThan(uv,vec2(0.)))||any(greaterThan(uv,vec2(1.))))return 0.;
  return texture2D(envLampMap,uv).r;
}
float screenHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float shadowDepthTest(sampler2D map,ivec2 at,float z){
  return step(unpackRGBAToDepth(texelFetch(map,clamp(at,ivec2(0),textureSize(map,0)-1),0))+.00015,z);
}
// Filtered depth tests weighted by where the point falls between texel centres. Unweighted
// taps (four box taps, or eight Poisson taps on the high tier) gave every edge the texel
// staircase of the map (0.3–1.5 m on the ground) in four or eight grey steps: the stepped,
// dithered blotches along tree and wall shadows in every close view. Weighted taps run the
// edge as a smooth line through the texels instead.
float mapOcclusion(sampler2D map,float size,vec3 uv,bool smooth9){
  vec2 st=uv.xy*size-.5;
  if(!smooth9){
    // Bilinear: the four nearest texels (same fetch count as the old box taps), a one-texel ramp.
    ivec2 i0=ivec2(floor(st));vec2 f=st-floor(st);
    float a=shadowDepthTest(map,i0,uv.z),b=shadowDepthTest(map,i0+ivec2(1,0),uv.z),
          c=shadowDepthTest(map,i0+ivec2(0,1),uv.z),d=shadowDepthTest(map,i0+ivec2(1,1),uv.z);
    return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }
  // High tier: quadratic B-spline over 3 × 3 texels, a smooth (C1) two-texel penumbra.
  vec2 c0=floor(st+.5),t=st-c0;
  vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
       wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
  float occlusion=0.;
  for(int j=0;j<3;j++)for(int i=0;i<3;i++)occlusion+=wx[i]*wy[j]*shadowDepthTest(map,ivec2(c0)+ivec2(i-1,j-1),uv.z);
  return occlusion;
}
// Close views (medium/high tier) add a near map fitted to what the camera sees (≈0.1 m
// texels instead of the region map's 0.3–0.45 m, whose texel staircase showed along every
// building and tree shadow). Its window is snapped to its own texel grid, so the edges hold
// still while panning; it fades into the region map over its outer 4 %, never on screen.
uniform sampler2D envShadowNear;uniform mat4 envNearMatrix;uniform vec4 envNearInfo;
float shadowTaps(vec3 p,bool soft){
  if(envShadowOn<.5)return 1.;
  vec4 w=vec4(p+vec3(0.,.22,0.),1.);
  bool smooth9=soft && envTier>1.5;
  float near=0.,occlusion=0.;
  if(envNearInfo.z>.5){
    vec3 nv=(envNearMatrix*w).xyz*.5+.5;
    vec2 e=min(nv.xy,1.-nv.xy);
    if(nv.z>0. && nv.z<1.)near=envNearInfo.w*smoothstep(0.,.04,min(e.x,e.y));
    // Every surface takes the B-spline here: magnified up to ~8 px per texel, the bilinear ramp
    // drew each sunfleck under the trees as a sharp little diamond.
    if(near>0.)occlusion=near*mapOcclusion(envShadowNear,envNearInfo.x,nv,true);
  }
  if(near<1.){
    vec3 uv=(envShadowMatrix*w).xyz*.5+.5;
    if(all(greaterThanEqual(uv,vec3(0.))) && all(lessThanEqual(uv,vec3(1.))))occlusion+=(1.-near)*mapOcclusion(envShadow,envMapSize,uv,smooth9);
  }
  return 1.-.86*occlusion;
}
// Normal offset for shadow lookups: one and a half shadow texels along the surface normal.
// A fixed depth bias cannot cover a texel that spans metres (the whole-campus shadow map);
// without it sloped and flat roofs show a diagonal acne hatch.
uniform float envShadowTexel;
vec3 shadowLift(vec3 n){return n*min(1.5*envShadowTexel,.8);}
// Four box taps everywhere; the high tier's rich surfaces (buildings, ground) refine the
// penumbra. Foliage cards stay on four taps: their dappled edges are everywhere.
float lightAt(vec3 p){return shadowTaps(p,false);}
// Height-field ambient occlusion from the top-down map: columns rising above the surface
// within ~3 m close off part of the sky. Walls only look outward from their own face.
float skyOcclusion(vec3 p,vec3 n){
  if(envAO<.001)return 1.;
  vec3 origin=p+n*.45;
  vec4 q=envTopMatrix*vec4(origin,1.);
  vec3 uv=q.xyz*.5+.5;
  if(any(lessThan(uv.xy,vec2(.02)))||any(greaterThan(uv.xy,vec2(.98))))return 1.;
  // Two taps at graded radii (the high tier renders at DPR 2, so each tap is costly);
  // walls look outward along their face, ground looks along two fixed diagonals.
  vec2 face=n.xz;bool wall=abs(n.y)<.5;
  vec2 d0=wall?normalize(face+vec2(.35,-.35)):vec2(.71,.71),d1=wall?normalize(face-vec2(.35,-.35)):vec2(-.71,-.71);
  float far0=unpackRGBAToDepth(texture2D(envTop,uv.xy+d0*1.5/envTopInfo.x));
  float far1=unpackRGBAToDepth(texture2D(envTop,uv.xy+d1*3.0/envTopInfo.x));
  // Columns less than 0.6 m higher (the next voxel step, neighbouring leaves) do not count.
  // Lower columns (or empty sky, depth 1) must not count; a negative rise would flip the ratio.
  float rise0=max(0.,(uv.z-far0)*envTopInfo.y-.6),rise1=max(0.,(uv.z-far1)*envTopInfo.y-.6);
  float occlusion=rise0/(rise0+1.65)+rise1/(rise1+3.3);
  // envAO is a 0–1 weight: the occlusion fades out towards the edge of its region size.
  return 1.-.35*occlusion*envAO;
}
float snowGrain(vec2 cell){
  vec3 q=fract(cell.xyx*vec3(.1031,.0973,.1099));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float snowPatch(vec2 point){
  vec2 cell=floor(point),f=fract(point);
  f=f*f*(3.-2.*f);
  return mix(mix(snowGrain(cell),snowGrain(cell+vec2(1.,0.)),f.x),
             mix(snowGrain(cell+vec2(0.,1.)),snowGrain(cell+1.),f.x),f.y);
}
// Snow lying on roofs (critique 9 #5: under snow the ground whitened while every roof stayed
// bare). Roofs are colder than the ground and hold snow from the first flakes: the upward faces
// of buildings and landmarks take a cover that thins with slope (flat and gently pitched roofs
// fill, glazed tile sheds it from ~55°, walls never hold it), broken into drifts and bare patches
// while the fall is light and closing up as it gets heavy. n = the face normal (not the bump
// normal); q = metres in the roof plane. 0 without snow or on the plain map.
float roofSnow(vec3 n,vec2 q){
  float fall=envWeather.z;
  if(fall<=0. || envPhysical<.5)return 0.;
  float hold=smoothstep(.52,.84,n.y);
  if(hold<=0.)return 0.;
  // A light fall is an even frosting with 20-40 cm flecks of bare roof (averaged out where a pixel
  // spans more than ~0.4 m), thinning a little in broad 8 m patches; heavy snow closes it up.
  float px=length(fwidth(q)),flecks=1.-smoothstep(.12,.45,px);
  float fine=mix(.5,snowPatch(q*2.3)*.5+snowPatch(q*5.7+3.)*.5,flecks);
  float cover=smoothstep(0.,.45,fall)*(.80+.20*snowPatch(q*.13))-(1.-fine)*(1.-smoothstep(.3,.85,fall))*.55;
  return hold*clamp(cover,0.,1.);
}
const vec3 ROOF_SNOW=vec3(.86,.87,.89);
// Ground detail shared by terrain, paving and path shaders. Every pattern fades with the
// pixel footprint (metres per pixel) so distant views keep a calm, unshimmering tone.
float grainNoise(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float softNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(grainNoise(i),grainNoise(i+vec2(1.,0.)),f.x),mix(grainNoise(i+vec2(0.,1.)),grainNoise(i+1.),f.x),f.y);}
// The low tier keeps one cheap grain octave per surface; broad variation needs the
// smooth octaves, which only the medium and high tiers evaluate.
// Each octave is evaluated only while its fade weight is non-zero, so wide views (where
// the terrain covers most of the screen) skip the hashing entirely.
// One smooth value-noise octave (−.5….5) faded by its own footprint: fully on at ≥ 5.5 px per
// period, gone below ~3, so it never breaks into per-pixel speckle. Per-cell hashes (grain,
// aggregate, speck) stay only while a cell spans ≥ ~2 px: at 3–15 cm pixels (street-level desktop
// zooms) they had turned lawns and paving into pixel noise.
float detailOctave(vec2 p,float freq,float px){
  float w=1.-smoothstep(.18,.36,px*freq);
  return w>0.?(softNoise(p*freq)-.5)*w:0.;
}
vec3 asphaltDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.012,.03,px),broad=1.-smoothstep(.3,2.5,px);
  if(broad<=0.)return base;
  float aggregate=fine>0.?(grainNoise(floor(p*22.))-.5)*.07*fine:0.;
  if(envTier<.5)return base*(1.+aggregate);
  // Stone and binder at 20 cm, ravelled and patched wear at 0.8 m.
  aggregate+=detailOctave(p+4.,5.,px)*.08+detailOctave(p.yx+1.3,1.3,px)*.09;
  float patches=(softNoise(p*.21)-.5)*.10+(grainNoise(floor(p*.047))-.5)*.05;
  return base*(1.+aggregate+patches*broad);
}
vec3 slabDetail(vec3 base,vec2 p,vec2 size,float joint,float px,float bond){
  // Map swatches are paler than granite and brick paving in sun (#9C9A94, #747373).
  base*=.80;
  float fine=1.-smoothstep(.03,.22,px),broad=1.-smoothstep(.2,1.2,px);
  if(broad<=0.)return base;
  vec2 cell=p/size;cell.x+=bond*mod(floor(cell.y),2.);
  vec2 id=floor(cell),f=fract(cell);
  float tone=(grainNoise(id)-.5)*.12+(grainNoise(id+31.)-.5)*.05;
  if(fine<=0.)return base*(1.+tone*broad);
  vec2 edge=min(f,1.-f)*size;
  // A 1 cm joint under a 5–12 cm pixel was point-sampled: foreshortened walks aliased into hard
  // stripes (the "pylons" either side of 清华西门 at 25° pitch). Widen it to the footprint and fade
  // it by the share of the pixel it really covers.
  float w=max(joint,px*.8);
  float seam=(1.-smoothstep(w*.5,w*1.6,min(edge.x,edge.y)))*min(1.,joint*1.6/w);
  float speck=(grainNoise(floor(p*40.))-.5)*.05*(1.-smoothstep(.007,.018,px));
  vec3 colour=base*(1.+tone*broad+speck);
  return colour*(1.-.26*seam*fine);
}
// Flat roofs (critique 8 #1: large modern roofs read as blank grey or khaki planes from the
// search frames). membrane is the roof's grey; q the roof-plane coordinates in metres (world
// xz for voxel buildings, the landmark's own frame for rebuilt ones, so seams follow the
// building); px the pixel footprint. Layers, each fading with the footprint: dust and ponding
// stains over 2-10 m, 1 m roll seams with staggered laps, gravel grain. Hashes and value noise
// only, no texture fetch; stains and seams on medium/high only.
// The painted roof plant of rounds 8-38 (condenser boxes with flat shadows, skylights, vents on a
// 7 m lattice) is gone: flat swatches on a flat roof read as dark and pale mosaic squares, not
// as equipment (critique 38, 清芬园 / 主楼 / the blocks across 海淀路). Real roof plant is geometry.
// Weathering only (dust and ponding stains), for roofs that already carry a membrane texture.
vec3 roofStains(vec3 c,vec2 q,float px,float salt){
  float broad=1.-smoothstep(.8,3.,px);
  if(envTier<.5 || broad<=0.)return c;
  float stain=softNoise(q*.11+salt)*.65+softNoise(q*.37+salt*1.7)*.35;
  return c*(1.+(stain-.5)*.26*broad);
}
vec3 roofDetail(vec3 membrane,vec2 q,float px,float salt){
  float fine=1.-smoothstep(.04,.16,px),broad=1.-smoothstep(.8,3.,px);
  vec3 c=membrane;
  if(fine>0.)c*=1.+(grainNoise(floor(q*14.)+salt)-.5)*.10*fine;
  if(envTier<.5 || broad<=0.)return c;
  c=roofStains(c,q,px,salt);
  // Roll seams every metre across z, laps every ~6.5 m along x staggered by row. Each family is
  // antialiased and faded by the footprint across its own lines (fwidth per axis): the isotropic
  // footprint of a foreshortened roof widened the 1 m seams into soft streaks a metre apart that
  // ran down every gently pitched roof (critique 38, 28楼). A family fades out once its spacing
  // spans fewer than ~8 px, so it never beats into moiré.
  vec2 fw=max(fwidth(q),vec2(1e-4));
  float lapFade=1.-smoothstep(.45,.85,fw.x),rollFade=1.-smoothstep(.07,.13,fw.y);
  if(lapFade+rollFade>0.){
    vec2 cell=vec2(q.x/6.5+.37*floor(q.y),q.y);
    vec2 e=(.5-abs(fract(cell)-.5))*vec2(6.5,1.);
    float lap=(1.-smoothstep(.02,.02+fw.x,e.x))*lapFade,roll=(1.-smoothstep(.02,.02+fw.y,e.y))*rollFade;
    c*=1.+.06*max(lap,roll);
  }
  return c;
}
// Pedestrian plazas and forecourts (critique 8 #10): sawn granite slabs on a 0.6 m grid with a
// 3.6 m band of darker stone every sixth course, a slight pink-grey to grey tone per slab
// (photographed THU / PKU forecourts), and fine speck. q in metres; fades with the footprint.
vec3 plazaDetail(vec3 base,vec2 q,float px){
  float fine=1.-smoothstep(.03,.16,px),broad=1.-smoothstep(.15,1.,px);
  if(broad<=0.)return base;
  vec2 cell=floor(q/.6),f=fract(q/.6)*.6;
  float tone=grainNoise(cell)-.5;
  vec3 slab=base*(1.+tone*.06*broad)*mix(vec3(1.),vec3(1.04,.99,.97),step(.62,grainNoise(cell+7.)));
  // Banding: every sixth course in both directions is a darker grey granite strip.
  vec2 band=step(mod(cell,6.),vec2(.5));
  slab*=1.-.07*max(band.x,band.y)*broad;
  if(fine<=0.)return slab;
  float w=max(.008,px*.8),e=min(min(f.x,.6-f.x),min(f.y,.6-f.y));
  float joint=(1.-smoothstep(w*.5,w*1.6,e))*min(1.,.012*1.6/w);
  slab*=1.+(grainNoise(floor(q*45.))-.5)*.05*fine;
  return slab*(1.-.24*joint*fine);
}
// Lawns are continuous turf: every octave is smooth value noise (per-cell tints at 1.8 m read
// as a two-tone chessboard, critique 6 #2), from 3.5 cm blades to 20 m swales of lusher, bluer
// and drier, yellower grass, worn patches and, on some lawns, faint 1.6 m mowing stripes.
// Between the blades and the swales, sunlit turf seen from a few metres is mottled: tufts of
// 10–30 cm with dark gaps between them and 0.5–2 m patches of greener and yellower grass (the
// lawn read as flat lime plastic at street-level zooms). Each octave fades by its own footprint
// (detailOctave), and the dark side is weighted more than the light side, as shadowed blade
// bases are in photos.
vec3 grassDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.006,.024,px),mid=1.-smoothstep(.12,.7,px),broad=1.-smoothstep(.5,3.,px);
  // Campus lawns are a deeper, cooler green than the flat map swatch: sunlit turf in
  // photos sits near #566826, so the swatch is pulled down toward it (lighter, for a map).
  base*=vec3(.64,.72,.58);
  if(broad<=0.)return base;
  float blades=fine>0.?(grainNoise(floor(p*28.))-.5)*.12:0.;
  if(envTier<.5)return base*(1.+blades*fine);
  // Tufts (9 cm, 26 cm) and patches (0.9 m, 1.9 m, 4.8 m), rotated against each other so no grid shows.
  vec2 r=mat2(.8,.6,-.6,.8)*p;
  float tufts=detailOctave(p+3.,11.,px)*.55+detailOctave(r+9.,3.8,px)*.45;
  float patches=detailOctave(r*1.3+5.,1.1,px)*.5+detailOctave(p+1.7,.52,px)*.35+detailOctave(r+8.3,.21,px)*.45;
  float shade=tufts<0.?tufts*1.5:tufts*.8;
  float swale=softNoise(p*.05+11.),patchy=softNoise(p*.13+2.);
  vec3 colour=base*(1.+blades*fine+shade*.36+patches*.20);
  // Greener (bluer, deeper) and yellower patches of different grass, independent of brightness.
  colour*=1.+detailOctave(r*.9+2.,1.6,px)*vec3(.14,-.02,-.20);
  // Lush (deeper, bluer) to dry (paler, yellower) turf over tens of metres.
  colour*=mix(vec3(1.05,1.04,.90),vec3(.91,.97,.97),smoothstep(.2,.8,swale)*broad+.5*(1.-broad));
  float stripes=mid*smoothstep(.55,.75,swale)*(smoothstep(-.35,.35,sin(p.x*1.96))-.5)*.05;
  colour*=1.+stripes;
  float worn=smoothstep(.62,.9,patchy)*.14;
  return mix(colour,colour*vec3(1.08,.98,.82),worn*broad);
}
// Highlight shoulder above .86, applied to the brightest channel and scaled through the others
// so a lit surface keeps its hue: under the near-white noon sun this is the old per-channel
// roll-off, but a golden-hour key on white render or pale stone stays cream-amber instead of
// clipping each channel to the same white.
vec3 shoulder(vec3 c){
  float m=max(c.r,max(c.g,c.b));
  return m>.86?c*((.86+(m-.86)/(1.+(m-.86)*5.))/m):c;
}
// Aerial perspective: distance and weather haze toward the haze colour, plus (golden hour
// only, envGlow > 0) warm light scattered toward the viewer on the side of the low sun.
vec3 airLight(vec3 color,vec3 p){
  float away=clamp(.30+dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  // No span-driven aerial haze: it whitened the overview (up to 23 % toward envHaze) and made
  // every colour shift with zoom. Weather haze below remains.
  float aerial=0.;
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
  color=mix(color,envHaze,envWeather.w*(.08+.30*away+.42*depth*depth)+aerial);
  if(envGlow.r>0.){
    float toward=.5+.5*dot(normalize(envEye.xz+vec2(1e-4)),normalize(envSun.xz+vec2(1e-4)));
    color+=envGlow*(.30+.70*toward*toward)*(.35+.65*depth);
  }
  return color;
}
// Golden hour: the half of the sky around the low sun is bright and amber, the far half blue.
// Up-facing surfaces see both (a warm-neutral fill on lawns and roofs); walls turned to the
// sunset see the warm half, walls turned away keep the blue fill. Zero when envGlow is.
vec3 warmSky(vec3 n){
  float facing=dot(n.xz,normalize(envSun.xz+vec2(1e-4)));
  return envGlow*(.65*max(0.,n.y)+1.4*max(0.,facing));
}
// Low tier: the original single-hemisphere model (sky + sun, four shadow taps, snow, wet
// darkening, lamps, haze) — no occlusion, specular, sheen or tone curve.
vec3 lowTierLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools){
  float slope=clamp(normal.y,0.,1.);
  if(envWeather.z>0. && snowCover>0.){
    float shelter=.74*snowPatch(p.xz*.069)+.26*snowPatch(p.xz*.23);
    float dust=envWeather.z*snowCover*smoothstep(.25,.9,slope)*smoothstep(.25,.83,shelter);
    float packed=smoothstep(.58,1.,envWeather.z)*smoothstep(.07,.68,slope)*snowCover;
    dust=max(dust,packed*(.82+.18*shelter));
    ink=mix(ink,vec3(.80,.82,.85),clamp(dust,0.,1.));
  }
  float soak=smoothstep(0.,.62,envWeather.y)*wet*(.18+.36*slope);
  ink*=1.-soak;
  float sun=max(0.,dot(normal,envSun));
  vec3 illumination=envSky*(.80+.20*slope)+warmSky(normal)+envBeam*sun*(sun>0.?lightAt(p+shadowLift(normal)):1.);
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    color+=(vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
  }
  color=shoulder(color);
  return airLight(color,p);
}
// Physically motivated surface response in display space: hemisphere ambient with ground
// bounce, sun with soft shadows, roughness-driven specular and a Fresnel sky sheen.
vec3 surfaceLightFill(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools,float rough,float f0,float fill,bool rich){
  if(envPhysical<.5)return ink;
  if(envTier<.5)return lowTierLight(ink,p,normal,snowCover,wet,pools);
  float slope=clamp(normal.y,0.,1.);
  if(envWeather.z>0. && snowCover>0.){
    // Broad, continuous patches follow the surface in world space as the camera moves.
    float shelter=.74*snowPatch(p.xz*.069)+.26*snowPatch(p.xz*.23);
    float dust=envWeather.z*snowCover*smoothstep(.25,.9,slope)*smoothstep(.25,.83,shelter);
    float packed=smoothstep(.58,1.,envWeather.z)*smoothstep(.07,.68,slope)*snowCover;
    dust=max(dust,packed*(.82+.18*shelter));
    dust=clamp(dust,0.,1.);
    // Snow albedo is ~0.9, but under the bright overcast skylight a display value near
    // 0.8 keeps drifts, tracks and eaves readable instead of clipping to white.
    ink=mix(ink,vec3(.80,.82,.85),dust);
    rough=mix(rough,.92,dust);f0=mix(f0,.02,dust);
  }
  // Rain: wet paving and asphalt go dark and a little more saturated (water fills the pores;
  // photographed wet granite holds ≈ 0.55 of its dry value), walls less so, and the flat
  // surfaces then mirror the bright overcast sky as a soft sheen — that sheen, not grey, is
  // what reads as "wet" from above.
  // Any steady rain soaks the ground within minutes: drizzle already darkens it most of the way
  // (light rain at .45 used to leave the paving almost dry-looking on desktop, critique 7 #10).
  float wetness=smoothstep(0.,.62,envWeather.y)*wet;
  float soak=wetness*(.24+.46*slope);
  ink=mix(ink,ink*ink*2.1,soak*.35);
  ink*=1.-soak;
  // Puddles gather in the low spots of paving and asphalt (medium/high tier): a broad
  // world-space noise picks them, and they mirror the sky almost fully below.
  // Only hard surfaces hold puddles (paving and roads pass wet ≥ .8; lawns, roofs and water
  // less or more): turf soaks them up, and on the lawns they read as patches of snow.
  float puddle=0.;
  // The noise is only evaluated where puddles can show (a footprint under 1.6 m, steady rain):
  // overviews in rain paid for both octaves on every paved pixel and kept none of it.
  if(rich && envTier>.5 && envWeather.y>.5 && slope>.9 && wet>.75 && wet<.95){
    float px=length(dFdx(p.xz))+length(dFdy(p.xz));
    if(px<1.6)puddle=smoothstep(.74,.86,softNoise(p.xz*.23)+.25*softNoise(p.xz*1.1))*smoothstep(.5,1.,envWeather.y)*(1.-smoothstep(.4,1.6,px));
  }
  rough=mix(rough,.22,wetness*.8);f0=mix(f0,.04,wetness*.7);
  vec3 view=-envEye;
  float nDotL=dot(normal,envSun),nDotV=clamp(dot(normal,view),0.,1.);
  // The shadow only scales the sun terms (diffuse and specular), both zero facing away from the
  // sun: those pixels skip the map taps (same output, a third of the walls in most views).
  float shadow=nDotL>0.?shadowTaps(p+shadowLift(normal),rich):1.,ao=rich?skyOcclusion(p,normal):1.;
  // Masonry walls also see the sunlit ground and neighbouring facades; display-space photos
  // of shaded 青砖 and brick hold ~0.6 of the sunlit value, so vertical faces get extra fill.
  // Foliage passes fill 0: its shaded flanks should stay deep.
  vec3 ambient=mix(envGround,envSky,.5+.5*normal.y)*ao*(1.+fill*(1.-abs(normal.y))*(1.-envDark))+warmSky(normal)*ao;
  vec3 illumination=ambient+envBeam*max(0.,nDotL)*shadow;
  // Horizon glow: within an hour of sunrise/sunset the sky around the sun is bright and warm,
  // and vertical faces turned towards it pick that up even where a building further along
  // blocks the disc itself (六教 at 18:05 sat in the shadow of the blocks west of it and went a
  // flat blue-grey while 45甲, with open ground to its west, glowed; photos show both warm).
  // Falls off by ~14° altitude; no term when the sun is down.
  float horizon=(1.-smoothstep(.02,.25,envSun.y))*smoothstep(-.02,.0,envSun.y);
  if(horizon>0.){
    vec2 towards=normalize(envSun.xz+vec2(1e-4));
    illumination+=envBeam*.28*horizon*max(0.,dot(normalize(normal.xz+vec2(1e-4)),towards))*(1.-abs(normal.y))*ao;
  }
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*ao*vec3(.074,.093,.122);
  float gloss=1.-rough;
  // The low tier keeps the diffuse terms only.
  if(rich && envTier>.5 && nDotL>0. && gloss>.02){
    vec3 halfVec=normalize(envSun+view);
    float nDotH=max(0.,dot(normal,halfVec)),vDotH=max(0.,dot(view,halfVec));
    float power=exp2(1.+9.*gloss);
    float fresnel=f0+(1.-f0)*pow(1.-vDotH,5.);
    color+=envBeam*shadow*fresnel*(power+2.)*.125*pow(nDotH,power)*min(1.,nDotL*4.);
  }
  if(rich && envTier>.5){
    float sheen=(f0+(1.-f0)*pow(1.-nDotV,5.))*gloss*gloss;
    color+=mix(envGround,envSky,.5+.5*normal.y)*sheen*ao*(1.-.6*envDark);
  }
  // Sky mirrored in the film of water on near-horizontal surfaces (Fresnel grows as the
  // view grazes), plus the wave pass's puddle glints at night from the lamps.
  float film=wetness*smoothstep(.55,1.,slope);
  color+=envSky*film*(.06+.22*pow(1.-nDotV,3.))*ao*(1.-.5*envDark);
  // Wet paving and asphalt (critique 9 #14: dry-looking grey roads in heavy rain): the water film
  // is a glossy sky mirror, uneven in long smears along the view (one value noise, hard surfaces
  // only, medium/high tier). It lifts the darkened stone toward the sky colour, more as the view
  // grazes, so a rainy street reads wet and not just dark.
  if(rich && envTier>.5 && film>0. && wet>.75 && wet<.95){
    vec2 look=normalize(envEye.xz+vec2(1e-4));
    float smear=.55+.45*softNoise(vec2(dot(p.xz,vec2(-look.y,look.x))*.9,dot(p.xz,look)*.12));
    color=mix(color,envSky*ao*vec3(.90,.96,1.03)*(1.-.6*envDark),film*smear*(.16+.34*pow(1.-nDotV,2.)));
  }
  // A puddle seen from 25–60° above mirrors only a few per cent of the sky (water's Fresnel
  // there is .03–.10) over the dark wet ground below it: a darker, glossy, slightly sky-tinted
  // patch, brighter only toward grazing views, never the white sky itself.
  if(puddle>0.){
    float mirror=.18+.62*pow(1.-nDotV,3.);
    vec3 water=mix(color*.62,envSky*ao*vec3(.92,.97,1.04)*.82*(1.-.5*envDark),mirror);
    color=mix(color,water,puddle*.80);
  }
  color+=vec3(.030,.040,.050)*wetness*(.25+.75*slope)*(1.-film);
  if(envDark>.01 && pools>0.){
    // The lamp map is mipmapped: from the overview a 3–5 m pool averages into a pixel and its
    // peak falls away; the eye still sees each lamp's glow there, so wide views lift it.
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    vec3 artificial=vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light;
    // Wet ground throws the lamp light back as a streak toward the viewer.
    artificial*=1.+film*1.2;
    color+=artificial*envDark*pools*(.72+.28*wet);
  }
  // Roll bright paint, glints and road markings into a smooth highlight shoulder, then a
  // gentle contrast curve: real photographs of the campus hold deeper shade than flat shading.
  color=shoulder(color);
  // The curve steepens mid-tones only: shade on walls keeps its brick and window detail
  // (photos of shaded 青砖 sit near #4A4A46, not black).
  color=mix(color,color*color*(3.-2.*color),.18*smoothstep(.12,.42,color));
  color=mix(vec3(dot(color,vec3(.3,.59,.11))),color,1.10);
  return airLight(color,p);
}
vec3 surfaceLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools,float rough,float f0){
  return surfaceLightFill(ink,p,normal,snowCover,wet,pools,rough,f0,.30,true);
}
vec3 sceneLight(vec3 ink,vec3 p,vec3 normal,float snowCover,float wet,float pools){
  // Foliage, signs and landmark parts: matte, no occlusion taps (leaf cards overdraw a lot).
  return surfaceLightFill(ink,p,normal,snowCover,wet,pools,.86,.02,0.,false);
}
// The city around the modelled campuses, shaded once for every layer that draws it (the
// backdrop plane, the terrain outside the campus detail, municipal street meshes fading out):
// with separate lighting the terrain's lobed outline and the street ends showed as hard tonal
// steps wherever weather, snow or night pulled the layers apart (critique 8 #3).
// Lit as level ground, whatever normal the caller passes: beyond the campus survey the terrain
// grids are surface models (buildings and tree crowns in the heights), and a low sun picked
// their 100–300 m humps out as soft grey-and-cream "cloud" blotches over the Tsinghua-side city
// while the flat backdrop beside it stayed even (haze31).
vec3 cityGround(vec3 c,vec3 p,vec3 n,bool roads){
  vec3 ink=cityInk(c,roads),lit=sceneLight(ink,p,vec3(0.,1.,0.),.35,.65,0.);
  // The plane stands in for blocks it does not model. Under a low sun the street canyons fall
  // into shade (less open sky) and the walls turned to the sun catch the warm beam: a flat
  // plane under that light came out a neutral mauve-grey at 17:16 where photos of the city
  // read warm. Zero from ~33° up (noon unchanged) and once the disc is down (blue hour, night).
  float low=(1.-smoothstep(.15,.55,envSun.y))*smoothstep(-.02,.04,envSun.y)*(1.-envDark);
  if(low>0.)lit+=ink*low*(envBeam*.15-envSky*.17*(1.-envWeather.x));
  // Streets outside the campus lamp map: a sodium-white glow along the road ink at night.
  if(envDark>.01 && envPhysical>.5)lit+=envDark*(roads?c.r:0.)*(.50+.50*c.g)*vec3(.30,.21,.12)*(.55+.45*smoothstep(400.,1600.,envSpan));
  return lit;
}
vec3 leafColor(vec3 ink,float form,float variant){
  bool evergreen=form>.5 && form<2.5;
  if(evergreen)return mix(ink,vec3(.23,.38,.30),.35+.16*(1.-envPhenology.x));
  vec3 spring=mix(vec3(.60,.74,.39),vec3(.86,.72,.73),step(4.5,form));
  vec3 fall=mix(vec3(.70,.48,.25),vec3(.83,.67,.33),variant);
  if(form>2.5 && form<3.5)fall=vec3(.66,.63,.30);
  if(form>3.5 && form<4.5)fall=vec3(.86,.72,.31);
  float shade=clamp(dot(ink,vec3(.3,.59,.11))*2.,.60,1.18);
  return mix(mix(ink,spring*shade,envPhenology.y*.76),fall*shade,envPhenology.z);
}
`;function f0($,X,Q){let H=new j2.Scene,D=new j2.Camera,J=new j2.Frustum,A=new j2.Matrix4,B=X.map(([_,q])=>new j2.Box3(new j2.Vector3(_,-12,q),new j2.Vector3(_+64,20,q+64))),G=matchMedia("(prefers-reduced-motion: reduce)"),N={...I1,frame:{value:null},crop:{value:new j2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new j2.Matrix4},upUV:{value:new j2.Vector2}},V=new j2.Vector4,Y=new j2.ShaderMaterial({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;
      uniform mat4 toWorld;uniform vec4 crop;uniform float waves;
      uniform float seconds,envDark,envTier;uniform vec2 upUV;
      uniform vec3 envEye,envSun,envBeam,envWind,envSky;
      uniform vec4 envWeather;
      varying vec2 uvMap;
      float h21(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      // Value noise with its analytic gradient: xy = gradient, z = value (0–1).
      vec3 noised(vec2 p){
        vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),du=6.*f*(1.-f);
        float a=h21(i),b=h21(i+vec2(1.,0.)),c=h21(i+vec2(0.,1.)),d=h21(i+1.);
        return vec3(du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx),a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y);
      }
      void main(){
        vec4 base=texture2D(frame,uvMap*crop.xy+crop.zw);
        if(waves<=0. || base.a>.64 || base.a<.12){gl_FragColor=vec4(base.rgb,1.);return;}
        vec3 nearPoint=(toWorld*vec4(uvMap*2.-1.,-1.,1.)).xyz;
        bool channel=base.a>.38;
        float level=(base.a-.16-(channel?.40:0.))/.002;
        vec2 p=nearPoint.xz+envEye.xz*((level-nearPoint.y)/envEye.y);
        float scale=length(dFdx(nearPoint.xz))+length(dFdy(nearPoint.xz));

        // Calm-lake ripples (critique 8 #6: three fixed sinusoids drew a repeating white
        // "fish-scale" hatch). Four octaves of gradient value noise, each turned a little off the
        // wind and stretched along the crests, drift downwind at their own speeds, so the field
        // never tiles; slow catspaw patches decide where the breeze roughens the water and where
        // it lies glassy and mirrors the sky and the bank. No crest whitening: ripples only tilt
        // the mirrored sky (lighter and darker by a few per cent) and break up the reflections.
        float t=seconds*(.35+min(envWind.z,12.)*.06+.25*envWeather.y);
        vec2 dir=channel?vec2(.35,.94):normalize(envWind.xy+vec2(1e-4));
        vec2 side=vec2(-dir.y,dir.x);
        vec2 v=vec2(dot(p,dir),dot(p,side));
        float fine=1.-smoothstep(.25,1.6,scale);
        vec2 grad=vec2(0.);
        float wl=6.5,amp=1.;
        for(int k=0;k<4;k++){
          float fade=k<2?1.:fine;
          if(fade<=0.)break;
          float a=.31*float(k)-.4;
          mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
          vec2 q=turn*v;
          // Crests run across the wind: stretched 2.2× along them.
          vec3 n=noised(vec2(q.x,q.y*.45)/wl+vec2(-t*(.55-.08*float(k)),float(k)*17.3));
          grad+=amp*fade*(transpose(turn)*vec2(n.x,n.y*.45));
          wl*=.43;amp*=.62;
        }
        // Catspaws: 25–60 m patches of ruffled water drifting slowly downwind; rain roughens all.
        float patchField=noised(v*vec2(.026,.040)-vec2(t*.05,0.)).z*.7+noised(v*vec2(.07,.11)+vec2(3.1-t*.09,5.7)).z*.3;
        float breeze=clamp(.15+min(envWind.z,10.)*.06,0.,.8);
        float rough=mix(.22,1.,smoothstep(.62-breeze*.5,.95-breeze*.4,patchField));
        rough=min(1.,rough+.8*envWeather.y);
        vec2 slope2=grad*rough*.06;
        vec3 normal=normalize(vec3(-(slope2.x*dir.x+slope2.y*side.x),1.,-(slope2.x*dir.y+slope2.y*side.y)));
        // Signed tilt toward the viewer: facets turned to the camera mirror higher (deeper) sky.
        vec2 look=normalize(envEye.xz+vec2(1e-4));
        float slope=dot(normal.xz,look)*9.;
        float sparkle=pow(max(dot(normal,normalize(envSun-envEye)),0.),300.)*rough*rough;
        float light=-.018*slope*(1.-smoothstep(1.6,5.,scale));
        vec3 color=base.rgb*(1.+light);
        color+=vec3(1.,.92,.74)*sparkle*length(envBeam)*.18;
        float crest=smoothstep(.15,.6,-slope)*rough;
        // Fresnel sky reflection: the lake mirrors more sky where the view grazes the surface.
        float facing=clamp(dot(normal,-envEye),0.,1.);
        float fresnel=.02+.98*pow(1.-facing,5.);
        color=mix(color,envSky*(.62+.38*facing),fresnel*.5*(1.-envDark));
        if(envTier>.5 && envDark<.85){
          // Screen-space planar mirror (medium/high tier). With an orthographic camera a
          // point h metres above the water mirrors into the pixel 2h metres (screen-up)
          // below it, whatever its distance from the bank. Upright surfaces wrote their
          // world height into the frame's alpha (frameAlpha in orbit-shadow.js), so the ray
          // is marched up the screen in growing steps until the surface there stands at
          // least as high as the ray, then refined; the colour at that pixel is the mirror
          // image. Trees at the bank mirror at the shore, 博雅塔 right across 未名湖.
          vec2 frameUV=uvMap*crop.xy+crop.zw,stepUV=upUV*crop.xy;
          // Height above this water of the surface in frame pixel a (frameAlpha encoding);
          // water (≤ .64), ground (.97) and unmarked pixels (1) decode below the lake.
          #define STANDS(a) ((a)>.655?(.96-(a))/.30*80.-12.-level:-1e3)
          float lo=0.,hi=0.;
          for(int i=1;i<=12;i++){
            float h=float(i)*float(i)*.36;
            if(STANDS(texture2D(frame,frameUV+stepUV*2.*h).a)>=h){hi=h;break;}
            lo=h;
          }
          if(hi>0.){
            for(int i=0;i<4;i++){
              float mid=(lo+hi)*.5;
              if(STANDS(texture2D(frame,frameUV+stepUV*2.*mid).a)>=mid)hi=mid;else lo=mid;
            }
            // Ripples shear the image more the taller the reflection; it dims with height
            // (chop breaks a tower's image up, a bank of willows stays solid) and at night
            // gives way to the lamp-lit water.
            vec2 shear=vec2(dot(normal.xz,vec2(1.,0.))*4.+.04*rough*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(2.2,.25+hi*.12);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*2.*hi+shear);
            if(STANDS(mirrored.a)>-11.){
              // Calm water mirrors a tall tower almost as clearly as the bank (pku_lake_ref.jpg:
              // 博雅塔's image is dark and whole); the old fall-off left it faint at 未名湖's frame.
              float strength=(.76-.12*smoothstep(10.,50.,hi))*(1.-smoothstep(.45,.85,envDark));
              vec3 seen=mirrored.rgb*vec3(.82,.88,.92);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),M=new j2.Mesh(new j2.PlaneGeometry(2,2),Y);M.frustumCulled=!1,H.add(M);let W,U;function P(){clearTimeout(W),cancelAnimationFrame(U)}function E(){if(document.hidden||!N.frame.value)return;if(N.seconds.value=performance.now()/1000,$.render(H,D),N.waves.value>0&&!G.matches)W=setTimeout(()=>{U=requestAnimationFrame(E)},40)}function j(_){return _.updateMatrixWorld(),J.setFromProjectionMatrix(A.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),B.some((q)=>J.intersectsBox(q))}function L(){if(P(),!document.hidden)Q()}return G.addEventListener("change",L),document.addEventListener("visibilitychange",L),{eligible(_){return!G.matches&&!document.hidden&&j(_)},present(_,q,F){P(),N.frame.value=q.texture,N.crop.value.copy(q.crop),N.waves.value=F,N.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),V.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),N.upUV.value.set(V.x*0.5,V.y*0.5),E()},stop:P,release(){P(),N.frame.value=null}}}var _8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",I6={gate:_8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:_8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:_8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:_8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:_8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:_8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:_8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:_8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:_8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:_8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:_8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:_8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:_8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},A6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function _6($="",X=""){for(let Q of[$,X])for(let[H,D]of A6)if(D.test(Q))return H;return"pin"}function y0($,X){return I6[_6($,X)]}function h0($,X,Q){let[H,D,J,A]=u0.bounds,B=360,G=X.getAzimuthalAngle(),N=X.getPolarAngle(),V=Math.sin(G),Y=Math.cos(G),M=Math.max(0.1,Math.cos(N)),W=Math.sin(N)/M,U=($.right-$.left)/($.top-$.bottom),P=U*Math.abs(Y)+Math.abs(V)/M,E=U*Math.abs(V)+Math.abs(Y)/M,j=Math.min((J-H-720)/P,(A-D-720)/E),L=Math.min(($.top-$.bottom)/$.zoom,j),_=X.target,q=(a,p,C)=>Math.max(p,Math.min(C,a));_.y=q(_.y,-10,100);let F=L*P/2,z=L*E/2,T=_.y*W*V,x=_.y*W*Y;_.x=q(_.x,Math.max(Q[0],H+360+F+T),Math.min(Q[2],J-360-F+T)),_.z=q(_.z,Math.max(Q[1],D+360+z+x),Math.min(Q[3],A-360-z+x));let s=L*0.65*W+500,$1=Math.max(3600,s+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar($1).add(_);let J1=($.top-$.bottom)/L,o=$1+s+400;if(Math.abs($.zoom-J1)>0.0000000001||Math.abs($.far-o)>0.001)$.zoom=J1,$.far=o,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as Q8 from"three";function p0($){let X=new Q8.OrthographicCamera,Q=new Q8.Matrix4,H=new Q8.Matrix4,D=new Q8.Vector2,J=new Q8.Vector4,A={texture:null,crop:J,drawn:!1},B=new Map,G=null,N="",V=!1,Y=!1,M=[0,0,0,0],W=[],U=new Q8.Vector3;function P(j,L){let _=1/0,q=1/0,F=-1/0,z=-1/0;for(let T of W)for(let x=0;x<8;x++){U.set(x&1?T.max.x:T.min.x,x&2?T.max.y:T.min.y,x&4?T.max.z:T.min.z).applyMatrix4(H);let s=(U.x+1)/2*j,$1=(U.y+1)/2*L;_=Math.min(_,s),q=Math.min(q,$1),F=Math.max(F,s),z=Math.max(z,$1)}return _=Math.max(M[0],Math.floor(_)-2),q=Math.max(M[1],Math.floor(q)-2),F=Math.min(M[2],Math.ceil(F)+2),z=Math.min(M[3],Math.ceil(z)+2),F>_&&z>q?[_,q,F-_,z-q]:null}function E(j){Q.copy(H).multiply(j.matrixWorld).multiply(j.projectionMatrixInverse);let L=Q.elements;J.set(L[0],L[5],(1+L[12]-L[0])/2,(1+L[13]-L[5])/2)}return{invalidate(){V=!1,W.length=0},damage(j){if(!V)return;for(let L of j)W.push(L.clone())},get scissored(){return M[2]-M[0]<(G?.width||0)||M[3]-M[1]<(G?.height||0)},release(){for(let j of B.values())j.dispose();B.clear(),G=null,N="",A.texture=null,V=!1},capture(j,L,_=1,q=4,F=!1){if(j.updateMatrixWorld(),$.getDrawingBufferSize(D),_<1)D.set(Math.max(1,Math.round(D.x*_)),Math.max(1,Math.round(D.y*_)));q=Math.min(q,$.capabilities.maxSamples);let z=_+"/"+q;if(z!==N)N=z,V=!1,G=B.get(N)||null;A.drawn=!1;let T=0.87,x=D.x+2*Math.ceil(D.x*(1/T-1)/2),s=D.y+2*Math.ceil(D.y*(1/T-1)/2);if(!G){G=new Q8.WebGLRenderTarget(x,s,{minFilter:Q8.LinearFilter,magFilter:Q8.LinearFilter,generateMipmaps:!1,samples:q}),B.set(N,G);for(let[Q1,t]of B)if(B.size>2&&t!==G)t.dispose(),B.delete(Q1)}else if(G.width!==x||G.height!==s)G.setSize(x,s),V=!1;if(V)E(j);if(V)J.z=Math.round(J.z*x)/x,J.w=Math.round(J.w*s)/s;let $1=J.z*x,J1=J.w*s,o=$1+J.x*x,a=F?s:J1+J.y*s,p=16,C=!V||X.quaternion.angleTo(j.quaternion)>0.000001||Math.abs(J.x*x/D.x-1)>0.00001||Math.abs(J.y*s/D.y-1)>0.00001;if(C||$1<M[0]+(F&&M[0]>0?p:0)-0.001||J1<M[1]-0.001||o>M[2]-(F&&M[2]<x?p:0)+0.001||a>M[3]+0.001){X.copy(j),X.left*=x/D.x,X.right*=x/D.x,X.top*=s/D.y,X.bottom*=s/D.y,X.updateProjectionMatrix(),X.updateMatrixWorld(),H.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse);let Q1=(x-D.x)/2,t=(s-D.y)/2,X1=Y&&C;if(X1)M.splice(0,4,Math.max(0,Q1-(F?p:0)),t,Math.min(x,Q1+D.x+(F?p:0)),F?s:t+D.y);else M.splice(0,4,0,0,x,s);let G1=$.getRenderTarget();G.scissor.set(M[0],M[1],M[2]-M[0],M[3]-M[1]),G.scissorTest=X1,$.setRenderTarget(G);try{L(X)}finally{G.scissorTest=!1,G.scissor.set(0,0,x,s),$.setRenderTarget(G1)}V=!0,A.drawn=!0,W.length=0,E(j),Y=!0}else if(W.length){let Q1=P(x,s);if(W.length=0,Q1){let t=$.getRenderTarget();G.scissor.set(...Q1),G.scissorTest=!0,$.setRenderTarget(G);try{L(X)}finally{G.scissorTest=!1,G.scissor.set(0,0,x,s),$.setRenderTarget(t)}A.drawn=!0}Y=!1}else Y=!1;return A.texture=G.texture,A}}}import*as b2 from"three";import*as c0 from"three";var m0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"3f1eba0f8886b699",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function e2($,X){let Q=globalThis.campusEarly,H=Q?.get($);if(H)return Q.delete($),H;return fetch($,X)}function i3($){let X=m0[$]?.revision;return X?$+"?v="+X:$}function B3($){let X=i3($);return globalThis.campusEarly?.has(X)?X:null}function O3(){let $;return{promise:new Promise((Q)=>{$=Q}),open:$}}var d0=O3(),l0=O3(),n0=O3(),C3=d0.promise,w8=l0.promise,E6=n0.promise;function o0(){l0.open()}var t8=w8.then(()=>n8()),i0=O3(),M3=i0.promise.then(()=>n8());function s0(){i0.open()}function r0(){d0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function a0(){n0.open()}var n8=()=>E6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function P6($,X=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...X&&{imageOrientation:"flipY"}})}catch{}let Q=URL.createObjectURL($);try{let H=new Image;return H.src=Q,await H.decode(),H}finally{URL.revokeObjectURL(Q)}}async function i2($,{priority:X,cache:Q,flipY:H=!1}={}){let D={...X&&{priority:X},...Q&&{cache:Q}},J=await(X||Q?fetch($,D):e2($));if(!J.ok)throw Error($+" "+J.status);let A=await P6(await J.blob(),H),B=new c0.Texture(A);return B.flipY=H&&!(globalThis.ImageBitmap&&A instanceof ImageBitmap),B.needsUpdate=!0,B}import*as N8 from"three";function R3($,X,Q,H){let D=Q.reduce((U,P)=>U+P.position.length/3,0),J=Object.fromEntries(Object.entries(H).map(([U,P])=>[U,new Float32Array(D*P)])),A=Object.fromEntries(Object.entries(J).map(([U,P])=>[U,new N8.BufferAttribute(P,H[U])])),B=()=>{let U=new N8.BufferGeometry;for(let[P,E]of Object.entries(A))U.setAttribute(P,E);return U},G=[],N=J.position,V=new N8.Vector3,Y=0;for(let U of Q){let P=U.position.length/3;for(let[_,q]of Object.entries(J))q.set(U[_],Y*H[_]);let E=B();E.setDrawRange(Y,P);let j=E.boundingBox=new N8.Box3;for(let _=Y;_<Y+P;_++)j.expandByPoint(V.fromArray(N,_*3));E.boundingSphere=j.getBoundingSphere(new N8.Sphere);let L=new N8.Mesh(E,X);$.add(L),G.push(L),Y+=P}let M=B();M.boundingBox=G.reduce((U,P)=>U.union(P.geometry.boundingBox),new N8.Box3),M.boundingSphere=M.boundingBox.getBoundingSphere(new N8.Sphere);let W=new N8.Mesh(M,X);return W.visible=!1,$.add(W),{setWide(U){if(W.visible===U)return;W.visible=U;for(let P of G)P.visible=!U}}}var s3=null;function t0($){s3=$}function x8($,X){if(!s3){X();return}let Q=!1,H=()=>{if(!Q)Q=!0,X()};s3($).then(H,H)}var f8=-1,q3=-0.5,e0=2.5;var $5="art/tsinghua/";async function _3($){return z2($5+$+".json",{options:{cache:"no-cache"},fetcher:e2})}async function J5(){await w8;let[$,X,Q]=await Promise.all([z2($5+"street-mesh.bin.gz",{read:"blob"}),_3("field-lines"),_3("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:X,directions:Q}}function Z5($,X,Q,H){let D=new b2.Group,J=new Map,A=null,B=!1,G=()=>new b2.BufferGeometry().setAttribute("position",new b2.Float32BufferAttribute([],3)),N=new b2.Mesh(G(),new b2.MeshBasicMaterial({color:14737102,side:b2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),V=new b2.Mesh(G(),new b2.MeshBasicMaterial({color:16772013,side:b2.DoubleSide}));V.visible=!1,D.add(V),$.add(D,N),Promise.all([Q,n8()]).then(([M])=>Y(M)).catch((M)=>console.error("Regional streets",M));function Y({packed:M,lines:W,directions:U}){let P=new b2.ShaderMaterial({uniforms:X.thematic,side:b2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${o2}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);float inCampus=smoothstep(.05,.98,city.g);
        if(envPhysical>.5)c=mix(campusInk(city,true),c,inCampus);
        vec3 lit=sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.);
        // Streets leaving the campus fade into the city plane's own shading (cityGround).
        if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,vec3(0.,1.,0.),true),lit,inCampus);
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let L=0;L<M.length;L+=7){let _=M[L+6],q=Math.floor(M[L]/24000)+","+Math.floor(M[L+1]/24000);if(!J.has(q))J.set(q,{pos:[],kind:[]});let F=J.get(q);for(let z=0;z<3;z++){let T=M[L+z*2]/100,x=M[L+z*2+1]/100,s=_===1?0.19:_===2?0.11:_===3?0.13:0.23+(_-4)*0.035;F.pos.push(T,X.height(T,x)+s,x),F.kind.push(_)}}if(J.size)A=R3(D,P,[...J.values()].map((L)=>({position:L.pos,roadType:L.kind})),{position:3,roadType:1}),A.setWide(B),D.traverse((L)=>{if(L.isMesh)L.renderOrder=q3});let E=[];for(let L of W)for(let _=1;_<L.length;_++){let $1=function(J1,o){let a=q[0]+(F[0]-q[0])*J1+T*o,p=q[1]+(F[1]-q[1])*J1+x*o;return[a,X.height(a,p)+0.06,p]},q=L[_-1],F=L[_],z=Math.hypot(F[0]-q[0],F[1]-q[1]);if(z<0.01)continue;let T=(F[1]-q[1])*0.09/z,x=(q[0]-F[0])*0.09/z,s=Math.ceil(z/3);for(let J1=0;J1<s;J1++){let o=J1/s,a=(J1+1)/s;for(let p of[$1(o,-1),$1(a,-1),$1(a,1),$1(o,-1),$1(a,1),$1(o,1)])E.push(...p)}}N.geometry.dispose(),N.geometry=new b2.BufferGeometry,N.geometry.setAttribute("position",new b2.Float32BufferAttribute(E,3));let j=[];for(let[L,_,q,F]of U)for(let[z,T]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let x=L+z*q-T*F,s=_+z*F+T*q;j.push(x,X.height(x,s)+0.53,s)}V.geometry.dispose(),V.geometry=new b2.BufferGeometry,V.geometry.setAttribute("position",new b2.Float32BufferAttribute(j,3)),H()}return{roads:D,sports:N,guide:V,setWide(M){B=M,A?.setWide(M)}}}import*as x1 from"three";function F6($,X,Q,H,D){let J=document.createElement("canvas");J.width=J.height=$*2;let A=J.getContext("2d");if(!A)return"none";A.scale(2,2),A.lineCap="round";let B=Q==="rain"||Q==="mixed"||Q==="hail",G=B?X?14800:10500:X?22500:16500,N=Math.round($*$*H/G),V=Math.ceil(Math.sqrt(N)),Y=Math.ceil(N/V);for(let M=0;M<N;M++){let W=(M%V+0.09+Math.random()*0.82)*$/V,U=(Math.floor(M/V)+0.12+Math.random()*0.7)*$/Y,P=0.65+Math.random()*0.35;if(A.globalAlpha=P,A.beginPath(),Q==="rain"||B&&M%3!==0){let E=(X?10:6)*P;A.moveTo(W,U),A.lineTo(W+E*0.16,U+E),A.lineWidth=X?1.1:0.9,A.strokeStyle=X?"#eaf3f986":D?"#bdd6e85c":"#cbdce672",A.stroke()}else A.arc(W,U,(Q==="grains"||Q==="hail"?1.1:X?1.9:1.25)*P,0,2*Math.PI),A.fillStyle=X?"#fffef0ec":"#dfecf5bb",A.fill()}return"url("+J.toDataURL()+")"}function X5($,X){let Q=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),D=new Map,J="clear",A=!1,B=!1,G=!0;function N(){let{particles:V,rain:Y,snow:M}=e8[J],W=G&&!A&&!document.hidden&&!H.matches&&V&&$.isConnected;if(W){let U=J+(B?"-night":"");if(X.dataset.tile!==U){if(!D.has(U))D.set(U,[331,463].map((j,L)=>F6(j,L===1,V,(V==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,M*M),B)));let[P,E]=D.get(U);X.style.setProperty("--far-particles",P),X.style.setProperty("--near-particles",E),X.dataset.tile=U,X.dataset.weather=["rain","hail"].includes(V)?"rain":"snow",X.dataset.heavy=String(M>0.8)}}X.hidden=!W}return document.addEventListener("visibilitychange",N),H.addEventListener("change",N),{update(V,Y,M,W){J=V,B=Y<0.35,G=W,Q.hidden=!W;let U=e8[V],P=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25,E=(q,F,z)=>{return q=Math.min(1,Math.max(0,(q-F)/(z-F))),q*q*(3-2*q)},j=1-E(M,4,16),L=1-E(M,-4,0.5),_=1-E(M,-9,-4);Q.dataset.tone=P&&!B?U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":"cloud":"sky";for(let[q,F]of[["--golden",j],["--blue",L],["--night",P?1:_]])Q.style.setProperty(q,F.toFixed(3));N()},suspend(){A=!0,N()},resume(){A=!1,N()}}}var U2=x1.MathUtils.smoothstep,O6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},C6=new x1.Vector3;function Q5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let X=Date.parse($+"T12:00:00Z");return Number.isFinite(X)&&new Date(X).toISOString().slice(0,10)===$}function K5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var J3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function R6($){let X=o3($),{alt:Q}=$,H=1+0.6*(1-U2(Q,2,12))*(1-U2(-Q,1.5,7));if(H>1){for(let M of["sky","ground"])X[M]=X[M].map((W)=>W*H);X.beam=X.beam.map((M)=>M*(1+(H-1)*0.5))}let D=U2(Q,3,14);if(D<=0)return Y5(X,$);let J=o3({...$,alt:Math.max(Q,55),daylight:1}),A=J3(X.beam),B=J3(J.beam);if(A>0.0001&&B>0.0001)X.beam=X.beam.map((M,W)=>M+(J.beam[W]*A/B-M)*0.85*D);let G=(M)=>J3(M.beam)*Math.max(0,Math.sin(Q*Math.PI/180))+J3(M.sky),N=Math.max(0,Math.sin(55*Math.PI/180)),V=J3(J.beam)*N+J3(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(V/Math.max(0.05,G(X)))))-1)*D;for(let M of["beam","sky","ground"])X[M]=X[M].map((W)=>W*Y);return Y5(X,$)}var H3=($,X,Q)=>$.map((H,D)=>H+(X[D]-H)*Q);function Y5($,{alt:X,cloud:Q,rain:H,snow:D,haze:J}){let A=Math.max(0,1-Q*1.6)*Math.max(0,1-H*2)*Math.max(0,1-D*2)*(1-0.5*J),B=U2(X,-8,-3.5)*(1-U2(X,9,22))*A;if(B<=0)return $;let G=Math.min(1,Math.max(0,(X-0.5)/14)),N=[1,0.56+0.35*G,0.27+0.5*G**1.3],V=J3(N),Y=(1+0.32*U2(X,0,8))*U2(X,-1,3)*(1-Q*0.94),M=N.map((P)=>P/V*Y),W=H3(H3([0.32,0.42,0.64],[0.44,0.46,0.55],U2(X,-2.5,0.5)),[0.36,0.41,0.52],U2(X,1,6)),U=W.map((P,E)=>P*[0.66,0.63,0.55][E]+M[E]*0.2*[1,0.93,0.8][E]);return{beam:H3($.beam,M,B),sky:H3($.sky,W,B),ground:H3($.ground,U,B)}}function q6({alt:$,cloud:X,rain:Q,snow:H,haze:D}){let J=Math.max(0,1-X*1.6)*Math.max(0,1-Q*2)*Math.max(0,1-H*2),A=U2($,-3.5,0.5)*(1-U2($,7,18))*J*(1+0.6*D);return H3([1,0.55,0.3],[1,0.78,0.52],U2($,-2,10)).map((B)=>B*A*(0.1+0.06*(1-U2($,2,9))))}function M5($,X,Q,H,D,J,A,B,G){let N=X5(B("view"),B("precipitation")),V=L3(),Y=V.date,M=V.minutes,W="clear",U=!0,P=!0,E=!0,j=null,L,_=null,q=0,F=!0,z=0,T=null,x=!1,s="campus-weather-beijing-v2";try{let Z1=JSON.parse(localStorage.getItem(s));if(Z1)T=a3(Z1)}catch{}let $1=39.992,J1=116.304,o="",a,p,C="",Q1=-1,t=new x1.Color,X1=new x1.Color(2898514),G1=new x1.Color(15197654),L1=new x1.Color(11197178),V1=new x1.Color(14411241),y1=new x1.Color(13547952),w1=new x1.Color(14861988),E1=new x1.Color(4874902),l1=new x1.Color,d1=()=>Math.min(P2().shadowSize,X.capabilities.maxTextureSize),s1=d1(),m=new x1.WebGLRenderTarget(s1,s1,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1}),i=new x1.OrthographicCamera;i.layers.set(2);let K=new x1.MeshDepthMaterial({depthPacking:x1.RGBADepthPacking,side:x1.DoubleSide}),R=x0(X,I1,K);s2(()=>{E=!0,J()});let n=new x1.Color(16777215),k=new x1.Vector3(760,0,-900),b=new x1.DataTexture(new Uint8Array([255,255,255,255]),1,1);b.needsUpdate=!0;let u=B("view").querySelector(".sky-wash"),w,e=[],A1=[],D1=0,S1=1,z1=!1,u1="",S,c=new x1.Vector3;for(let Z1 of[H.bounds[0],H.bounds[2]])for(let U1 of[H.bounds[1],H.bounds[3]])for(let n1 of[-20,150])e.push(new x1.Vector3(Z1,n1,U1));I1.envShadow.value=m.texture,I1.envMapSize.value=s1,I1.envShadowNear.value=b;let g=new x1.OrthographicCamera;g.layers.set(2);let f=()=>P2().shadowSize>=2048?Math.min(P2().shadowSize,X.capabilities.maxTextureSize):0,v=null,K1="",Y1=0,_1=!1,j1=[];if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({near:K1,region:u1,texel:I1.envShadowTexel.value,fade:I1.envNearInfo.value.w});let F1=new x1.Vector3,h=new x1.Vector3,B1=new x1.Vector3,O1=new x1.Vector3;s2(()=>{let Z1=f();if(v&&v.width!==Z1)v.dispose(),v=null,K1="",I1.envNearInfo.value.z=0,I1.envShadowNear.value=b,J();let U1=d1();if(U1===m.width)return;m.setSize(U1,U1),I1.envMapSize.value=U1,E=!0,J()});let P1=null;function k1(){P1??=w8.then(()=>i2("art/environment/lamps.webp")).then((Z1)=>{Z1.format=x1.RedFormat,I1.envLampMap.value=Z1,J()},(Z1)=>{P1=null,console.warn("Lamp map",Z1)})}let[D2,i1,r1,I2]=H.bounds;I1.envLampBounds.value.set(D2,i1,r1-D2,I2-i1);let g1=new x1.BufferGeometry;g1.setAttribute("position",new x1.Float32BufferAttribute(H.lamps.flatMap(([Z1,U1])=>[Z1,D(Z1,U1)+5.2,U1]),3));let w2=new x1.Points(g1,new x1.ShaderMaterial({uniforms:I1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(w2);function B2(){p=r3(Y,M,$1,J1);let Z1=Y+" "+$1.toFixed(3)+" "+J1.toFixed(3);if(Z1!==o)o=Z1,a=B5(Y,$1,J1),B("env-transit").textContent="太阳正午 "+$3(a[2])+"　高度 "+r3(Y,a[2],$1,J1).apparent.toFixed(1)+"°";let U1=p.apparent,n1=U2(U1,-8,5),o1=1-U2(U1,1,29),Q2=e8[W],t1=_??Q2.cloud,H2=Q2.rain,a1=Q2.snow,T2=Q2.haze;if(j){let I=U2(performance.now()-j.start,0,6000);if(t1=x1.MathUtils.lerp(j.from.x,t1,I),H2=x1.MathUtils.lerp(j.from.y,H2,I),a1=x1.MathUtils.lerp(j.from.z,a1,I),T2=x1.MathUtils.lerp(j.from.w,T2,I),clearTimeout(L),I<1&&G()&&!document.hidden)L=setTimeout(B2,450);else j=null}if(F&&Number.isFinite(T?.bearing)&&Number.isFinite(T.wind)){let I=T.bearing*Math.PI/180;I1.envWind.value.set(-Math.sin(I),Math.cos(I),T.wind)}else I1.envWind.value.set(0.86,0.51,2.5);let h2=U2(U1,4,35),Y8=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,P8=Y8>=355||Y8<=46;I1.envIce.value=Number(P8||!F&&W==="heavySnow");let R8=R6({alt:U1,cloud:t1,rain:H2,snow:a1,haze:T2,day:Y8,twilight:n1,daylight:h2});I1.envSun.value.fromArray(p.direction),I1.envBeam.value.fromArray(R8.beam),I1.envSky.value.fromArray(R8.sky),I1.envGround.value.fromArray(R8.ground),I1.envGlow.value.fromArray(q6({alt:U1,cloud:t1,rain:H2,snow:a1,haze:T2}));let S2=U2(U1,-6,-1.5)*(1-U2(U1,2,9))*(1-t1*0.82)*(1-T2*0.6);if(I1.envSky.value.x+=0.045*S2,I1.envSky.value.y+=0.012*S2,I1.envDark.value=1-U2(U1,-6,-0.5),I1.envDark.value>0.01)k1();let U8=1-U2(U1,-9,-2);if(U8>0)for(let[I,y]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])I1[I].value.set(...I1[I].value.toArray().map((l,M1)=>l*(1-(1-y[M1])*U8)));N.update(W,n1,U1,P),B("view").parentElement.classList.toggle("night-ui",P&&U1<-1.5),I1.envWeather.value.set(t1,H2,a1,T2);let f2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,V8=U2(f2,68,114)*(1-U2(f2,285,325)),u8=U2(f2,64,90)*(1-U2(f2,99,135)),s8=U2(f2,245,295)*(1-U2(f2,306,331));I1.envPhenology.value.set(V8,u8,s8,1-V8),Q.season(V8,f2),t.copy(X1).lerp(L1,n1).lerp(y1,S2*0.53).lerp(V1,t1*0.8*n1);let q8=Math.max(0,1-t1*1.6)*Math.max(0,1-H2*2)*Math.max(0,1-a1*2)*(1-0.5*T2);if(q8>0)l1.copy(X1).lerp(E1,U2(U1,-9,-4)).lerp(w1,U2(U1,-4,0.5)).lerp(L1,U2(U1,8,22)).lerp(V1,t1*0.8*n1),t.lerp(l1,q8);$.background=P?t:G1,I1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),w2.visible=P&&I1.envDark.value>0.04,B("env-date-value").textContent=Y,B("env-time-value").textContent=$3(M),B("env-date").value=Y,B("env-time").value=$3(M),B("env-slider").value=M,B("env-weather").value=F?"auto":W;for(let I of document.querySelectorAll("#env-weather-chips button"))I.setAttribute("aria-pressed",String(I.dataset.value===(F?"auto":W)));B("env-slider").style.setProperty("--progress",M/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(U)),B("env-sun").textContent="太阳高度 "+p.apparent.toFixed(1)+"°　方位 "+p.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+$3(a[0])+"　日落 "+$3(a[1]),B("env-shadow-length").textContent=U1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(U1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let I8=P?Math.min(1,0.6+0.4*n1):1;if(Q1!==I8)Q1=I8,$.traverse((I)=>{if(I.material?.isMeshBasicMaterial)I.material.userData.dayColor??=I.material.color.clone(),I.material.color.copy(I.material.userData.dayColor).multiplyScalar(I8**2)});let r8=[Y,M,Math.round(J1*10),Math.round($1*10),V8,P].join("/");E=E||r8!==C,C=r8,J()}function O2(){let Z1=P&&p.apparent>0;I1.envShadowOn.value=Z1?1:0;let U1=P&&P2().ambientOcclusion&&A1.length>0&&D1<=1280;if(I1.envAO.value=U1&&z1?S1:0,Z1&&Q.version!==Y1)if(Y1=Q.version,I1.envNearInfo.value.z>0)K1="";else _1=!0;if((E||_1)&&(Z1||U1)){let n1=E;if(E=!1,_1=!1,U1&&n1)R.render($,A1,1024),z1=!0,I1.envAO.value=S1;if(Z1)x2(),K1=""}if(Z1)d2();else I1.envNearInfo.value.z=0}function A2(Z1,U1){let{background:n1,overrideMaterial:o1}=$,Q2=X.getRenderTarget();$.background=n,$.overrideMaterial=K;let t1=Q.group;if(t1)t1.visible=!1;if(X.setRenderTarget(Z1),X.render($,U1),t1)t1.visible=!0;$.overrideMaterial=o1;let H2=I1.envShadow.value,a1=I1.envShadowNear.value;I1.envShadow.value=b,I1.envShadowNear.value=b,Q.renderShadow?.(X,$,U1),I1.envShadow.value=H2,I1.envShadowNear.value=a1,X.setRenderTarget(Q2),$.background=n1}function d2(){let Z1=f(),U1=1/0,n1=-1/0,o1=1/0,Q2=-1/0;for(let P8 of j1)F1.copy(P8).applyMatrix4(i.matrixWorldInverse),U1=Math.min(U1,F1.x),n1=Math.max(n1,F1.x),o1=Math.min(o1,F1.y),Q2=Math.max(Q2,F1.y);let t1=j1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(n1-U1,Q2-o1)))):1/0,H2=Z1>0?t1/Z1/I1.envShadowTexel.value:1;if(H2>=0.75){I1.envNearInfo.value.z=0;return}I1.envNearInfo.value.w=U2(Math.log(0.75/H2),0,Math.log(1.875));let a1=t1/8,T2=Math.round((U1+n1)/2/a1)*a1,h2=Math.round((o1+Q2)/2/a1)*a1,Y8=t1+"/"+T2+"/"+h2;if(Y8!==K1||!v){if(!v)v=new x1.WebGLRenderTarget(Z1,Z1,{minFilter:x1.NearestFilter,magFilter:x1.NearestFilter,generateMipmaps:!1});K1=Y8,g.position.copy(i.position),g.quaternion.copy(i.quaternion),g.updateMatrixWorld(),Object.assign(g,{left:T2-t1/2,right:T2+t1/2,bottom:h2-t1/2,top:h2+t1/2,near:i.near,far:i.far}),g.updateProjectionMatrix(),I1.envNearMatrix.value.multiplyMatrices(g.projectionMatrix,g.matrixWorldInverse),I1.envShadowNear.value=b,I1.envNearInfo.value.z=0,A2(v,g),I1.envShadowNear.value=v.texture,I1.envNearInfo.value.x=Z1}I1.envNearInfo.value.z=1}function x2(){c.copy(I1.envSun.value),i.position.copy(k).addScaledVector(I1.envSun.value,6200),i.lookAt(k),i.updateMatrixWorld();let Z1=new x1.Box3().setFromPoints((A1.length?A1:e).map((Q2)=>Q2.clone().applyMatrix4(i.matrixWorldInverse))),U1=Math.max(Z1.max.x-Z1.min.x,Z1.max.y-Z1.min.y,1)*1.01/m.width+4/m.width,n1=Math.floor((Z1.min.x-2)/U1)*U1,o1=Math.floor((Z1.min.y-2)/U1)*U1;Object.assign(i,{left:n1,right:n1+U1*m.width,bottom:o1,top:o1+U1*m.height,near:Math.max(0.1,-Z1.max.z-5),far:-Z1.min.z+5}),i.updateProjectionMatrix(),I1.envShadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),I1.envShadowTexel.value=(i.right-i.left)/m.width,A2(m,i)}function $8(){clearTimeout(L),j=null,q++,x=!1,_=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function M2(){U=!1,B2(),A()}B("env-date").onchange=(Z1)=>{if(Q5(Z1.target.value))Y=Z1.target.value;M2()},B("env-time").onchange=(Z1)=>{let U1=K5(Z1.target.value);if(U1!==null)M=U1;M2()},B("env-slider").oninput=(Z1)=>{M=Number(Z1.target.value),M2()},B("env-weather").onchange=(Z1)=>{if($8(),F=Z1.target.value==="auto",F)z=0,J8();else W=Z1.target.value;B2(),A()},B("env-presets").onchange=(Z1)=>{if(Z1.target.value)Y=Y.slice(0,4)+"-"+O6[Z1.target.value],Z1.target.value="",M2()},B("env-live").onclick=()=>{if(U=!U,U)({date:Y,minutes:M}=L3());B2(),A()},B("env-noon").onclick=()=>{M=a[2],M2()},B("env-night").onclick=()=>{M=1260,M2()};function e1(Z1=""){let U1=B("env-report");if(!T){U1.textContent=Z1;return}W=T.key,_=T.cloud,B("weather-readings").replaceChildren(...T.measurements.flatMap(([Q2,t1,H2])=>{let a1=document.createElement("dt"),T2=document.createElement("dd");return a1.textContent=Q2,T2.textContent=t1+H2,[a1,T2]})),B("weather-details").hidden=!1;let o1=document.createElement("a");o1.href="https://open-meteo.com/en/docs",o1.target="_blank",o1.rel="noreferrer",o1.textContent="Open-Meteo",U1.replaceChildren(o1," · 校园网格 "+T.time.replace("T"," ")+" · "+T.label+" · "+T.temperature+" °C"+(Z1?" · "+Z1:""))}async function J8(){if(!F||!G()||document.hidden||x||Date.now()<z)return;x=!0;let Z1=++q;e1(T?"更新中":"正在读取校园网格天气…");try{let U1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),n1=await fetch("https://api.open-meteo.com/v1/forecast?"+U1,{signal:AbortSignal.timeout(9000)});if(!n1.ok)throw Error("weather");let{current:o1}=await n1.json();if(Z1!==q)return;let Q2=a3(o1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(Q2.key!==W||Math.abs(Q2.cloud-(_??e8[W].cloud))>0.03))j={from:I1.envWeather.value.clone(),start:performance.now()};T=Q2;try{localStorage.setItem(s,JSON.stringify(o1))}catch{}z=Date.now()+900000,e1(),B2()}catch{if(Z1!==q)return;z=Date.now()+120000,e1(T?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(Z1===q)x=!1}}B("env-grid").onclick=()=>{$8(),F=!0,z=0,J8(),B2(),A()};let v2=B("env-button"),r2=B("env-panel");function X2(Z1){S3(r2,v2,Z1)}v2.onclick=()=>X2(v2.getAttribute("aria-expanded")!=="true"),v2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")X2(!1)}),B("view").parentElement.addEventListener("pointerdown",(Z1)=>{if(!r2.hidden&&!r2.contains(Z1.target)&&!v2.contains(Z1.target)&&!(T3()&&Z1.target.closest("#orbit-canvas,#pins"))&&!Z1.target.closest(".zoom,.orientation"))X2(!1)}),r2.addEventListener("keydown",(Z1)=>{if(Z1.key==="Escape")X2(!1),v2.focus()});let k2=()=>{if(!G()||document.hidden)return;if(J8(),!U)return;let Z1=L3();if(Z1.date!==Y||Z1.minutes!==M)({date:Y,minutes:M}=Z1),B2()};return setInterval(k2,1e4),document.addEventListener("visibilitychange",k2),B2(),{renderShadow:O2,suspend(){N.suspend(),clearTimeout(L),j=null},resume(){N.resume()},invalidate(){E=!0,Q1=-1,B2()},focus(Z1,U1){if(u.dataset.tone==="sky"&&p.apparent<16&&p.apparent>-9){let S2=Math.atan2(U1.position.x-Z1.x,U1.position.z-Z1.z),U8=Math.cos(S2)*I1.envSun.value.x-Math.sin(S2)*I1.envSun.value.z,f2=Math.round(50+U8*64);if(f2!==w)w=f2,u.style.setProperty("--sun-side",f2+"%")}let n1=(U1.right-U1.left)/U1.zoom,o1=(U1.top-U1.bottom)/U1.zoom;if(I1.envSpan.value=o1,j1.length=0,U1.matrixWorld.extractBasis(h,B1,O1),O1.negate(),O1.y<-0.05)for(let S2 of[U1.left,U1.right])for(let U8 of[U1.top,U1.bottom])for(let f2 of[-4,30]){let V8=F1.copy(U1.position).addScaledVector(h,S2/U1.zoom).addScaledVector(B1,U8/U1.zoom);j1.push(V8.clone().addScaledVector(O1,(Z1.y+f2-V8.y)/O1.y))}let Q2=1/Math.max(0.33,(U1.position.y-Z1.y)/U1.position.distanceTo(Z1)),t1=Math.max(n1,o1*Q2)+Math.min(1100,150/Math.max(0.07,I1.envSun.value.y)),H2=[320,640,1280,2560].find((S2)=>S2>=t1),a1=Math.min(1,Math.max(0,Math.log(t1/400)/Math.log(3.2)));S1=1-a1*a1*(3-2*a1);let T2=H2?Math.round(Z1.x/(H2*0.75))*H2*0.75:0,h2=H2?Math.round(Z1.z/(H2*0.75))*H2*0.75:0,Y8=[H2,T2,h2].join("/");if(Y8!==u1){if(u1=Y8,E=!0,z1=!1,A1.length=0,D1=H2||0,H2)for(let S2 of[-H2,H2])for(let U8 of[-H2,H2])for(let f2 of[-20,150])A1.push(new x1.Vector3(T2+S2,f2,h2+U8))}I1.envFocus.value.copy(Z1),I1.envEye.value.copy(C6.subVectors(Z1,U1.position).normalize());let P8=39.992-Z1.z/111034.48,R8=116.304+Z1.x/85403.82;if(Math.max(Math.abs(P8-$1),Math.abs(R8-J1))>=0.0001)$1=P8,J1=R8,B2(),clearTimeout(S),S=setTimeout(()=>{if(P&&p.apparent>0&&c.angleTo(I1.envSun.value)>0.0004)E=!0,J()},180)},physical(Z1){P=Z1,I1.envPhysical.value=Number(Z1),E=!0,B2()},write(Z1){if(!U)Z1.set("date",Y),Z1.set("time",$3(M));if(!F)Z1.set("weather",W);if(!F&&_!==null)Z1.set("cloud",_)},restore(Z1){let U1=F;$8();let n1=Number(Z1.get("cloud"));if(Z1.has("cloud")&&Number.isFinite(n1)&&n1>=0&&n1<=1)_=n1;let o1=K5(Z1.get("time")),Q2=Q5(Z1.get("date"))?Z1.get("date"):null;if(U=o1===null&&!Q2,{date:Y,minutes:M}=L3(),Q2)Y=Q2;if(o1!==null)M=o1;if(F=!Object.hasOwn(e8,Z1.get("weather")),W=F?T?.key||"clear":Z1.get("weather"),F){if(_=T?.cloud??null,!U1)z=0;e1(T?"":Date.now()<z?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),J8()}B2()}}}import*as c1 from"three";import*as t3 from"three";var H5=new Map;function j3($){let X=H5.get($);if(!X||X.retryAt&&Date.now()>=X.retryAt)X={retryAt:0},X.promise=i2("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((Q)=>{return Q.anisotropy=8,Q}).catch((Q)=>{throw X.retryAt=Date.now()+30000,Q}),H5.set($,X);return X.promise}var e3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function N5(){I1.envTier.value=P2().surfaceDetail?N3.indexOf(u2.tier):0}N5();s2(N5);function V5($=P2()){let X=$.textureSize>=1024;return{albedo:X?"materials-1k":"materials-preview",normal:X?"materials-normal-1k":null}}var T6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],S6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],W5={materialInfo:{value:T6.map(($)=>new t3.Vector4(...$))},materialMean:{value:S6.map(($)=>new t3.Vector4(...$))}},G5=`
uniform sampler2D palette,paletteNormal;uniform float paletteDetail;
uniform vec4 materialInfo[16],materialMean[16];
struct MaterialSample{vec3 albedo;vec3 normal;float rough;float f0;float detail;};
// Callers lower this where another source (the overview facade atlas) already draws the detail.
float materialDamp=1.;
// Planar projection per dominant axis with a tangent frame. Roof tile rows run down the
// fall line of each pitch; detail fades with the pixel footprint so far views stay calm.
MaterialSample sampleMaterial(float sw,vec3 world,vec3 n,vec3 base){
  int i=int(sw);vec4 info=materialInfo[i],meanInfo=materialMean[i];
  // Low tier: voxel colour and the material's roughness only — no projection, no fetches.
  if(envTier<.5){MaterialSample q;q.albedo=base;q.normal=n;q.rough=info.y;q.f0=info.z;q.detail=0.;return q;}
  vec3 a=abs(n);
  vec2 uv;vec3 tangent,bitangent;
  if(a.y>max(a.x,a.z)){
    uv=world.xz;tangent=vec3(1.,0.,0.);bitangent=vec3(0.,0.,1.);
    if(sw>=4. && sw<=6.){
      float down=n.z;
      if(a.x>a.z){uv=vec2(world.z,world.x);tangent=vec3(0.,0.,1.);bitangent=vec3(1.,0.,0.);down=n.x;}
      if(down<0.){uv.y=-uv.y;bitangent=-bitangent;}
    }
  }else if(a.x>a.z){uv=vec2(world.z,-world.y);tangent=vec3(0.,0.,1.);bitangent=vec3(0.,-1.,0.);}
  else{uv=vec2(world.x,-world.y);tangent=vec3(1.,0.,0.);bitangent=vec3(0.,-1.,0.);}
  vec2 coords=uv/info.x;
  vec2 tile=vec2(mod(sw,4.),3.-floor(sw/4.));
  vec2 atlasUV=(tile+.004+.992*fract(coords))*.25;
  vec2 dx=dFdx(coords)*.248,dy=dFdy(coords)*.248;
  float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
  // Atlas detail stops once a metre spans fewer than ~3 px; the fetches are skipped beyond it.
  float detail=(1.-smoothstep(.07,.36,footprint))*materialDamp;
  // Courses narrower than ~3 px read as moiré stripes: soften the pattern toward its mean.
  float fine=1.-.7*smoothstep(meanInfo.w*.35,meanInfo.w*.8,footprint);
  // Relief needs its finest feature (tile rib, brick course) ≥ 4 px: normal-map ribs between
  // 2 and 4 px wide alias into bright moiré lines under the sun's specular lobe.
  float relief=(1.-smoothstep(meanInfo.w*.25,meanInfo.w*.5,footprint))*materialDamp;
  MaterialSample m;
  m.normal=n;m.rough=info.y;m.f0=info.z;m.detail=detail;
  // Far surfaces keep the voxel colour exactly; skip both atlas fetches.
  if(detail<=0.){m.albedo=base;return m;}
  vec3 tex=textureGrad(palette,atlasUV,dx,dy).rgb;
  vec3 mean=meanInfo.rgb;
  vec3 scaled=base*tex/mean;
  float luma=dot(base,vec3(.3,.59,.11))/dot(mean,vec3(.3,.59,.11));
  m.albedo=mix(base,mix(scaled,tex*luma,info.w),detail*.62*fine);
  // paletteDetail: 0 until the normal atlas arrives, then fades to 1 (orbit-scene.js fadeIn).
  if(paletteDetail>0. && relief>.01){
    vec3 bump=textureGrad(paletteNormal,atlasUV,dx,dy).rgb;
    vec2 slope=(bump.xy*2.-1.)*relief*paletteDetail;
    m.normal=normalize(n+tangent*slope.x-bitangent*slope.y);
    m.rough=mix(m.rough,bump.z,detail*paletteDetail);
  }
  return m;
}
`;import*as h1 from"three";async function $0($="art/3d/"){let X=(m,i)=>z2($+m,{read:i,fetcher:e2}),Q=new h1.TextureLoader,H=["geography","sinolc"].map((m)=>B3($+m+"-first.webp")||$+m+".webp"),D=(m)=>L8((i)=>i2(m,i?{cache:"reload"}:void 0)),[J,A,B,G,N,V,Y]=await Promise.all([X("geography.json","json"),z2(i3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:e2}),...H.map(D),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((m)=>D($+m))]),M=new h1.DataTexture(new Uint8Array([0,0,0,255]),1,1);M.needsUpdate=!0;let W=()=>{},U=new Set;function P(m,i,K=!1){if(U.has(m))return;U.add(m),Q.load($+i,(R)=>{if(R.flipY=!1,R.generateMipmaps=!1,R.minFilter=h1.NearestFilter,R.magFilter=h1.NearestFilter,K)R.format=h1.RedFormat;R.needsUpdate=!0,a[m].value=R,W()},void 0,()=>U.delete(m))}let E=new Int16Array(A);if(E.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let m=1;m<J.cols;m++)E[m]+=E[m-1];for(let m=1,i=J.cols;m<J.rows;m++)for(let K=0;K<J.cols;K++,i++)E[i]+=E[i-J.cols]+(K?E[i-1]-E[i-J.cols-1]:0);let[j,L,_,q]=J.bounds,F=J.step;function z(m,i){let K=h1.MathUtils.clamp((m-j)/F,0,J.cols-1.00001),R=h1.MathUtils.clamp((i-L)/F,0,J.rows-1.00001),n=Math.floor(K),k=Math.floor(R),b=k*J.cols+n,u=K-n,w=R-k;if(u+w<=1)return(E[b]+(E[b+1]-E[b])*u+(E[b+J.cols]-E[b])*w)/100;let e=b+J.cols+1;return(E[e]+(E[e-1]-E[e])*(1-u)+(E[e-J.cols]-E[e])*(1-w))/100}let T=new Float32Array(E.length*3);for(let m=0;m<J.rows;m++)for(let i=0;i<J.cols;i++){let K=m*J.cols+i;T[3*K]=j+F*i,T[3*K+1]=E[K]/100,T[3*K+2]=L+F*m}let x=new h1.BufferAttribute(T,3),s=new Int16Array(E.length*3);for(let m=0;m<J.rows;m++)for(let i=0;i<J.cols;i++){let K=m*J.cols+i,R=i>0?K-1:K,n=i<J.cols-1?K+1:K,k=m>0?K-J.cols:K,b=m<J.rows-1?K+J.cols:K,u=(E[R]-E[n])/(100*F*(n-R||1)),w=(E[k]-E[b])/(100*F*((b-k)/J.cols||1)),e=Math.hypot(u,1,w);s[3*K]=Math.round(u/e*32767),s[3*K+1]=Math.round(32767/e),s[3*K+2]=Math.round(w/e*32767)}let $1=new h1.BufferAttribute(s,3,!0);for(let m of[G,N,V,Y])m.format=h1.RedFormat;for(let m of[B,G,N,V,Y])m.flipY=!1,m.generateMipmaps=!1,m.minFilter=h1.NearestFilter,m.magFilter=h1.NearestFilter,m.needsUpdate=!0;if(H.some((m)=>m.includes("-first.webp")))t8.then(()=>Promise.all(["geography","sinolc"].map((m)=>D($+m+".webp")))).then(([m,i])=>{i.format=h1.RedFormat;for(let K of[m,i])K.flipY=!1,K.generateMipmaps=!1,K.minFilter=h1.NearestFilter,K.magFilter=h1.NearestFilter,K.needsUpdate=!0;a.cover.value.dispose(),a.sino.value.dispose(),a.cover.value=m,a.sino.value=i,W()},(m)=>console.warn("Full class rasters",$,m));let J1=!1,o=!1,a={...I1,lawnField:{value:M},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:M},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:M},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new h1.Vector3(1,1,1))},sceneClass:{value:V},sino:{value:G},evidence:{value:N},compareWater:{value:!1},satellite:{value:M},baseline:{value:0},outlines:{value:!0},cover:{value:B},chm:{value:M},bounds:{value:new h1.Vector4(j,L,_-j,q-L)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},p=$==="art/tsinghua/"?{REGIONAL:1}:{},C=new h1.ShaderMaterial({uniforms:a,defines:p,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${o2}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground,smoothNormal;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      #ifndef SOLID
      if(layers.a<1.)discard;
      #endif
      // Close up, the 1 m class grid reads as stair-steps along lawn, path and shore edges.
      // Re-pick the class by kind (water, lawn, sports, other): the kind with the largest
      // quadratic B-spline share over the 3 × 3 cells around the pixel wins. That share is C1, so
      // its 1/2 iso-line runs as smooth curves and straight diagonals along the photographed
      // edges; the former 2 × 2 bilinear share still left 1 m scallops and kinked diagonals, and
      // cells alone shrink to soft dots. Straight cell-aligned edges stay where they were.
      // The 2 × 2 nearest cells hold ≥ 0.77 of the B-spline weight, so where they agree the pick
      // is theirs and the ring of five more fetches is skipped. Medium/high tier, ≤ 0.9 m/pixel.
      if(envTier>.5 && baseline==0 && !contours && length(fwidth(ground.xz))<.9){
        ivec2 size=textureSize(cover,0);
        vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
        ivec2 at=ivec2(c0),side=ivec2(t.x<0.?-1:1,t.y<0.?-1:1);
        // Kinds: water 2, lawn 1, sports grounds 3, other 0.
        #define KIND(k) (k.g>0.?2.:k.r==0.&&k.b>=4.?3.:k.b>0.&&k.b<4.&&k.r==0.?1.:0.)
        #define CELL(o) floor(texelFetch(cover,clamp(at+(o),ivec2(0),size-1),0)*255.+.5)
        vec4 k0=CELL(ivec2(0)),k1=CELL(ivec2(side.x,0)),k2=CELL(ivec2(0,side.y)),k3=CELL(side);
        float kind0=KIND(k0);
        if(KIND(k1)!=kind0 || KIND(k2)!=kind0 || KIND(k3)!=kind0){
          vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
               wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
          float share[4];share[0]=share[1]=share[2]=share[3]=0.;   // per kind 0..3
          vec4 pick[4];pick[0]=pick[1]=pick[2]=pick[3]=k0;
          float nearest[4];nearest[0]=nearest[1]=nearest[2]=nearest[3]=9.;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++){
            ivec2 o=ivec2(i-1,j-1);
            vec4 k=CELL(o);
            int kind=int(KIND(k));
            float wgt=wx[i]*wy[j];
            share[kind]+=wgt;
            // Each kind keeps its cell nearest to the pixel (its own colour and sub-class).
            float d=dot(vec2(o)-t,vec2(o)-t);
            if(k.a>=1. && d<nearest[kind]){nearest[kind]=d;pick[kind]=k;}
          }
          int best=0;
          for(int k=1;k<4;k++)if(share[k]>share[best])best=k;
          // Lawn against plain ground: cut the smooth lawn edge field (tools/detail/lawn_edges.py)
          // at ½ instead. The B-spline share still steps along shallow diagonals of the class grid;
          // the field runs straight and curved at any zoom. A faint noise frays the turf line.
          if(lawnReady>.5 && best<2 && share[2]+share[3]<.25 && nearest[1]<9. && nearest[0]<9.){
            float edge=texture2D(lawnField,mapUV).r+(softNoise(ground.xz*1.7)-.5)*.06;
            best=edge>.5?1:0;
          }
          if(pick[best].a>=1.)layers=pick[best];
        }else if(k0.a>=1.)layers=k0;
      }
      float r=layers.r,w=layers.g,g=layers.b;
      float lc=floor(texture2D(sino,mapUV).r*255.+.5);
      float scl=floor(texture2D(sceneClass,mapUV).r*255.+.5);
      float hydro=floor(texture2D(evidence,mapUV).r*255.+.5);
      // Unclassified campus ground is hard landscaping (granite, brick, compacted paths). Sun and
      // sky lift a horizontal swatch ~1.33×: this one lights to ≈ #A29E96, the photographed
      // granite/brick paving (#9C9A94), not the former cream (#E8DEC1).
      float near=groundNear();
      // Far off it is a light warm concrete: the former sandy cream (.77,.75,.67) ringed the campus
      // with a beige halo where the detail fades out, browning under the rain's wet darkening.
      vec3 tint=mix(vec3(.80,.79,.75),vec3(.475,.47,.455),near);
      // Lawn evidence from the 4 m Sentinel scene classes: close up, threshold its quadratic
      // B-spline indicator (3 × 3 cells) at 1/2 instead of taking the nearest cell, so lawn edges
      // run as smooth curves rather than 4 m stair-steps or the saw-tooth diagonals a bilinear
      // indicator leaves (medium/high tier, candidate pixels only; the 2 × 2 nearest cells decide
      // alone where they agree, as for the cover classes above).
      float pixelSize=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
      bool lawnScl=scl==4.;
      if(envTier>.5 && envSpan<400. && pixelSize<.9 && green && g==0. && w==0. && r==0. && (lc==2. || lc==3. || lc==4.)){
        ivec2 size=textureSize(sceneClass,0);
        vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
        ivec2 at=ivec2(c0),side=ivec2(t.x<0.?-1:1,t.y<0.?-1:1);
        #define LAWN(o) (floor(texelFetch(sceneClass,clamp(at+(o),ivec2(0),size-1),0).r*255.+.5)==4.?1.:0.)
        float l0=LAWN(ivec2(0)),l1=LAWN(ivec2(side.x,0)),l2=LAWN(ivec2(0,side.y)),l3=LAWN(side);
        if(l0+l1+l2+l3==0. || l0+l1+l2+l3==4.)lawnScl=l0>.5;
        else{
          vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
               wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
          float share=0.;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++)share+=wx[i]*wy[j]*LAWN(ivec2(i-1,j-1));
          // A noise-shifted threshold bends the 4 m cell curves into irregular turf outlines.
          lawnScl=share>.5+(softNoise(ground.xz*.31+7.)-.5)*.34;
        }
      }
      if(g==4.)tint=vec3(.46,.58,.41);
      if(g==5.)tint=vec3(.55,.27,.21);
      if(g==6.)tint=vec3(.42,.56,.49);
      if(g==7.)tint=vec3(.60,.54,.44);
      if(green && g>0. && g<4.) tint=g==2.?vec3(.46,.56,.37):g==3.?vec3(.61,.67,.48):vec3(.65,.70,.49);
      // Map new vegetation only where independent land-cover products agree.
      if(green && g==0. && w==0. && r==0. && lawnScl){
        // The mapped lawns' tone (g 1/3), a shade deeper under the tree-cover class: the former
        // darker swatch met them along 4 m cell edges as a two-tone patchwork.
        if(lc==2.)tint=vec3(.57,.645,.45);
        if(lc==3. || lc==4.)tint=vec3(.62,.68,.48);
      }
      float pattern=sin(ground.x*.28+ground.z*.19)*sin(ground.z*.21)*.009;
      float pixel=max(length(dFdx(ground.xz)),length(dFdy(ground.xz)));
      bool naturalPitch=false;
      if(baseline==0 && w==0. && r==0. && g>=4.){
        int sport=int(texture2D(sportCover,mapUV).r*255.+.5);
        if(envTier>.5 && pixel<.9){
          // 2 m class cells: pick the class with the largest quadratic B-spline share over the
          // 3 × 3 cells around the pixel. Its 1/2 iso-line runs smoothly along court and track
          // edges (the 2 × 2 bilinear share still left 2 m scallops on curves and diagonals).
          ivec2 size=textureSize(sportCover,0);
          vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
          vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
               wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
          float cls[9],wt[9];bool mixed=false;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++){
            ivec2 at=clamp(ivec2(c0)+ivec2(i-1,j-1),ivec2(0),size-1);
            cls[j*3+i]=floor(texelFetch(sportCover,at,0).r*255.+.5);wt[j*3+i]=wx[i]*wy[j];
            mixed=mixed || cls[j*3+i]!=cls[0];
          }
          if(mixed){
            float top=-1.;
            for(int a=0;a<9;a++){
              float share=0.;
              for(int b=0;b<9;b++)share+=cls[b]==cls[a]?wt[b]:0.;
              if(share>top){top=share;sport=int(cls[a]);}
            }
          }else sport=int(cls[0]);
        }
        // Surfaces as photographed in sun ÷ ~1.33 (the light lifts a flat swatch): tracks are a
        // brick-red polyurethane (~#8C4234 in shade, #A9473A lit); acrylic courts are worn green
        // (#3E7A5A) or blue (#3D6A8C) with white lines; the imagery's 'pink' class is faded red
        // acrylic. Former swatches were up to 30 % more saturated (pink #EDB2CB, blue #68A5CC).
        // Critique 4 (2026-12): still the loudest colours on the map. Recalibrated (lit ≈ 1.33 ×
        // these) between the ESRI winter aerial (THU 东大操场 track #B68B6C, 紫荆 turf #578346,
        // basketball blue #516E8D, dusty pink court #AB878E, tennis olive-khaki #78765D–#A3A486)
        // and low-sun photos of 五四操场 (track #814B30, court #85876A): browner tracks,
        // greyer green courts, pink not salmon, pools less cyan.
        // Critique 5: 东操场's artificial turf still read as a saturated flat green beside the
        // lawns; the two 一体 pitches are a dustier, slightly bluer green in the aerial.
        // 11: the grey asphalt apron between a track and its stands (东大操场 aerial ≈ #85827A lit).
        const vec3 colors[11]=vec3[11](vec3(124,82,62),vec3(72,94,122),vec3(68,96,64),
          vec3(82,98,80),vec3(116,78,66),vec3(64,88,112),vec3(126,98,100),
          vec3(150,137,110),vec3(74,128,138),vec3(176,164,136),vec3(100,98,92));
        if(sport>0 && sport<=11)tint=colors[sport-1]/255.;
        if(sport==11)tint=asphaltDetail(tint,ground.xz,pixel);
        // Green sports land with no painted surface (school grounds, 紫荆学生区 between the
        // courts) is grass and lawn in the aerial: it takes the lawns' seasons below.
        naturalPitch=sport==0 && (g==4. || g==6.);
        if(envPhysical>.5){
          // Artificial turf does not go straw, but dust and the low sun dull it in winter.
          if(sport==3)tint=mix(tint,vec3(.42,.45,.36),envPhenology.w*.40);
          // Outdoor pools are open about June–August (here: leaves out, spring flush over, autumn
          // not begun ≈ 15 May – 2 Sep); otherwise drained: a pale, dusty painted basin.
          float open=step(.99,envPhenology.x)*step(envPhenology.y,.05)*step(envPhenology.z,.05);
          if(sport==9)tint=mix(vec3(.49,.53,.54),tint,open);
        }
        if(sportReady>.5 && sport>=1 && sport<=3 && pixel<.15){
          bool turf=sport==3;
          vec2 q=ground.xz/(turf?.62:.32);
          vec2 atlas=vec2((fract(q.x)*.99+.005+float(turf))*.5,fract(q.y)*.99+.005);
          vec3 grain=textureGrad(sportGrain,atlas,dFdx(q)*vec2(.495,.99),dFdy(q)*vec2(.495,.99)).rgb;
          float luma=dot(grain,vec3(.299,.587,.114));
          pattern+=(luma-(turf?.33:.36))*.70*(1.-smoothstep(.04,.15,pixel));
        }
      }
      if(water && (w>0. || hydro==4.)){
        tint=w==2.?vec3(.38,.54,.51):vec3(.32,.51,.50);
        // Faint, non-repeating ripple tone (the former 1 m sine stripes tiled visibly where the
        // animated wave pass is off: low tier, wide views, reduced motion).
        pattern=(softNoise(vec2(ground.x*.9+ground.z*.4,ground.z*2.6-ground.x*.3))-.5)*.022*(1.-smoothstep(.1,.9,pixel));
      }
      bool drawRoads=roads;
      #ifdef REGIONAL
      // Pavement in the core is drawn as metre-coordinate vector geometry.
      if(layers.a>=254. && baseline==0 && !contours)drawRoads=false;
      #endif
      if(drawRoads && r>0. && (w==0. || !water || r==5.)){
        tint=mix(r==1.?vec3(.48,.49,.46):r==4.?vec3(.76,.73,.66):vec3(.69,.66,.58),
                 r==1.?vec3(.42,.43,.41):r==4.?vec3(.61,.60,.57):vec3(.595,.59,.57),near);
        tint=r==1.?asphaltDetail(tint,ground.xz,pixel):slabDetail(tint,ground.xz,vec2(.60,.30),.012,pixel,.5);
      }
      if(canopyHeights){
        float m=texture2D(chm,mapUV).r*255.;
        if(m>=2.)tint=mix(tint,mix(vec3(.68,.82,.35),vec3(.04,.31,.23),smoothstep(2.,24.,m)),.82);
      }
      if(green && (g>0. && g<4. || (lc==2. || lc==3.) && lawnScl) && w==0. && r==0.)tint=grassDetail(tint,ground.xz,pixel);
      tint+=pattern;
      vec3 n=normalize(smoothNormal);
      if(envPhysical>.5 && green && (g>0. && g<4. || naturalPitch || (lc==2. || lc==3.) && lawnScl) && r==0. && w==0.){
        vec3 meadow=tint*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
        meadow=mix(meadow,tint*vec3(1.19,.99,.79),envPhenology.z);
        tint=mix(meadow,vec3(.68,.64,.50)*(.82+.20*tint.g),envPhenology.w*.72);
      }
      if(baseline==1)tint=texture2D(satellite,mapUV).rgb;
      if(baseline==2){
        tint=vec3(.77,.75,.68);
        if(lc==1.)tint=vec3(.65,.35,.28);
        if(lc==2.)tint=vec3(.21,.43,.29);
        if(lc==3.)tint=vec3(.53,.64,.32);
        if(lc==4. || lc==5.)tint=vec3(.71,.78,.51);
        if(lc==6.)tint=vec3(.67,.65,.60);
        if(lc==9.)tint=vec3(.28,.54,.67);
        if(lc==10.)tint=vec3(.33,.67,.61);
      }
      if(baseline==3){
        tint=scl==4.?vec3(.26,.54,.32):scl==6.?vec3(.25,.51,.68):
             scl==5.?vec3(.75,.64,.49):vec3(.64,.64,.64);
      }
      if(compareWater){
        if(hydro==1.)tint=mix(tint,vec3(.12,.55,.62),.73);
        if(hydro==2.)tint=mix(tint,vec3(.98,.64,.21),.86);
        if(hydro>=3.)tint=mix(tint,vec3(.58,.37,.79),.82);
      }
      if(baseline!=0 && outlines){
        vec2 d=max(fwidth(mapUV)*.9,vec2(.00028,.00042));
        vec2 a=texture2D(cover,mapUV+vec2(d.x,0.)).rg;
        vec2 b=texture2D(cover,mapUV-vec2(d.x,0.)).rg;
        vec2 c=texture2D(cover,mapUV+vec2(0.,d.y)).rg;
        vec2 e=texture2D(cover,mapUV-vec2(0.,d.y)).rg;
        vec2 edges=(max(max(a,b),max(c,e))-min(min(a,b),min(c,e)))*255.;
        if(roads && edges.x>.5)tint=mix(tint,vec3(.96,.78,.41),.78);
        if(water && edges.y>.5)tint=vec3(.38,.87,.98);
      }
      if(contours && w==0.){
        float elev=ground.y+base,d=abs(elev-interval*floor(elev/interval+.5));
        float aa=fwidth(elev);
        float major=1.-step(.1,abs(mod(interval*floor(elev/interval+.5)+2.5,5.)-2.5));
        float t=clamp((floor(elev/interval)*interval-42.)/12.,0.,1.);
        vec3 band=t<.5?mix(vec3(.40,.66,.60),vec3(.91,.85,.53),t*2.):mix(vec3(.91,.85,.53),vec3(.68,.34,.25),(t-.5)*2.);
        tint=mix(tint,band,.83);
        float building=texture2D(districtTex,mapUV).b;
        tint=mix(tint,vec3(.43,.40,.33),building*.24);
        float line=aa>.00005?1.-smoothstep(aa*.45,aa*(1.55+.85*major),d):0.;
        tint=mix(tint,mix(vec3(.40,.32,.24),vec3(.21,.15,.11),major),line*.96);
      }
      if(districtView){
        vec2 zone=texture2D(districtTex,mapUV).rg;int id=int(zone.r*255.+.5);
        if(id>0){
          float alpha=activeZone==0 || activeZone==id?.71:.22;
          tint=mix(tint,zoneColors[id-1],alpha*(w>0.?.35:1.));
          if(zone.g>.5)tint=mix(tint,vec3(.24,.22,.19),.82);
        }
      }
      // Outside the campus detail the terrain is the city plane: it takes the backdrop's own
      // shading (cityGround) below, so its lobed outline never shows against the backdrop.
      float detail=1.;vec3 city=vec3(0.);
      if(baseline==0 && !contours && !districtView && !canopyHeights && !compareWater){
        city=citySample(ground);
        // The survey edge: Tsinghua's cover alpha ramps out over ~350 m (a ≈ .85 about 25 m and
        // .78 about 40 m outside the full-alpha line). Blending the whole ramp left a wide grey band
        // around both campuses in the overview; the campus ground now ends within ≈ 15–40 m of
        // the data edge, at every zoom (PKU's cover alpha is binary and unaffected).
        // The class raster is sampled nearest; its alpha is read bilinearly here (4 texels) so the
        // short band follows a smooth curve instead of 1.5 m stair-steps close up.
        ivec2 coverSize=textureSize(cover,0);
        vec2 cq=mapUV*vec2(coverSize)-.5,cf=fract(cq);ivec2 c0=ivec2(floor(cq));
        #define COVER_A(o) texelFetch(cover,clamp(c0+(o),ivec2(0),coverSize-1),0).a
        float coverA=mix(mix(COVER_A(ivec2(0,0)),COVER_A(ivec2(1,0)),cf.x),mix(COVER_A(ivec2(0,1)),COVER_A(ivec2(1,1)),cf.x),cf.y);
        #undef COVER_A
        float survey=smoothstep(.78,.95,coverA);
        detail=smoothstep(.05,.98,city.g)*survey;
        vec3 ink=mix(cityInk(city,roads),campusInk(city,roads),survey);
        tint=mix(ink,tint,detail);
      }
      bool openWater=water && r!=5. && (w>0. || (hydro==4. && r==0.));
      bool frozen=openWater && envPhysical>.5 && envIce>.5;
      if(frozen){
        vec2 stepUV=vec2(2.8)/bounds.zw;
        float edge=min(min(texture2D(cover,mapUV+vec2(stepUV.x,0.)).g,texture2D(cover,mapUV-vec2(stepUV.x,0.)).g),
                       min(texture2D(cover,mapUV+vec2(0.,stepUV.y)).g,texture2D(cover,mapUV-vec2(0.,stepUV.y)).g));
        float frost=snowPatch(ground.xz*.105)+.35*snowPatch(ground.xz*.027);
        float vein=abs(sin(ground.x*.19+ground.z*.33+4.*snowPatch(ground.xz*.17)));
        float seam=(1.-smoothstep(.008,.035+pixel*.18,vein))*(1.-smoothstep(.15,1.,pixel));
        tint=mix(vec3(.65,.77,.79),vec3(.86,.90,.91),smoothstep(.15,1.25,frost+(edge<.001?.25:0.)));
        tint-=vec3(.10,.09,.07)*seam;
      }
      vec3 lit;
      if(detail<=0. && !openWater && envPhysical>.5)lit=cityGround(city,ground,n,roads);
      else{
        // Relief only where the ground is surveyed: in the fade toward the city plane the grid is
        // a surface model (blocks and crowns in the heights), lit as level ground like the city.
        vec3 relief=detail<1. && envPhysical>.5?normalize(mix(vec3(0.,1.,0.),n,detail*detail)):n;
        #ifdef REGIONAL
        // Tsinghua's 12 m grid is a filtered 30 m surface model, not a survey: its 2–4 m humps are
        // smoothed blocks, and a low sun lit them as cream and grey smudges across a campus that is
        // level in fact. A third of the tilt keeps the gentle fall of the land.
        if(envPhysical>.5 && !openWater)relief=normalize(vec3(relief.x*.3,relief.y,relief.z*.3));
        #endif
        lit=surfaceLight(tint,ground,relief,openWater?0.:r>0.?.2:.78,openWater?1.:.65,1.,openWater?.92:r==1.?.90:.80,openWater?0.:.02);
        if(detail<1. && !openWater && envPhysical>.5)lit=mix(cityGround(city,ground,n,roads),lit,detail);
      }
      if(openWater && !frozen && envPhysical>.5){
        // Still, slightly turbid lake water: a dark olive body colour seen through the
        // surface plus the sky dome it mirrors. Wind ripples tilt facets toward grazing
        // angles, so the mean reflectance sits well above flat-water Fresnel (~6 % at the
        // usual 34° pitch). Clear skies turn the lake blue, overcast grey-green (#757775).
        // The orthographic view would spread a mirrored sun over the whole lake, so the
        // diffuse call above carries no specular; the wave pass adds the rippled glitter.
        // Colour (critique 7 #14, refs/pku-boya-lake/秋季的未名湖和博雅塔.jpg, Weiming_Lake_
        // Panoramic_View.jpg, thu-misc/The_lotus_pond_in_Tsinghua_University.jpg): under a
        // clear Beijing sky the open lake is a greyed green-blue (#4a6a72–#5d7a7c), the shaded
        // and weedy parts olive (#4c5e48), never the saturated teal the old mix gave; the
        // mirrored sky is desaturated by the turbid water (haze and silt), so its blue is
        // damped and the body tint carries green over blue.
        // Critique 9 #9 (pku_lake_ref.jpg, clear October morning): the open lake is a sky mirror,
        // mid blue near the viewer and paler toward the far bank where the view grazes; the bank
        // margins are shallow and show the lighter, greener bed. The orthographic view has a
        // single angle, so the grazing gradient follows depth into the frame (as the haze does):
        // farther water mirrors more sky. Clear skies keep more of their blue, cloud greys it.
        float facing=clamp(-envEye.y,0.,1.);
        float away=clamp(.45+dot(ground-envFocus,envEye)/max(90.,envSpan*.8),0.,1.);
        float reflectance=.44+.46*pow(1.-facing,5.)+.26*away*away;
        // Near water mirrors the high sky (a deeper blue than the hemisphere's mean), far water the
        // pale sky over the horizon.
        // Under cloud the dome is one grey (#757775 on overcast photos): no deep zenith blue.
        vec3 zenith=mix(envSky*vec3(.66,.86,1.20),envSky*vec3(.80,.84,.86),envWeather.x);
        vec3 dome=mix(zenith,envSky*vec3(1.02,1.07,1.12),away*away*(1.-.5*envWeather.x));
        dome=mix(dome,vec3(dot(dome,vec3(.3,.59,.11))),.10+.75*envWeather.x);
        // Shallow margins: water share of eight cover taps 4 and 9 m around (medium/high tier).
        float shallow=0.;
        if(envTier>.5 && pixel<1.5){
          vec2 r1=vec2(4.)/bounds.zw,r2=vec2(9.)/bounds.zw;
          float wet=0.;
          #define WATERTAP(o) step(.5,texture2D(cover,mapUV+(o)).g*255.)
          wet+=WATERTAP(vec2(r1.x,0.))+WATERTAP(vec2(-r1.x,0.))+WATERTAP(vec2(0.,r1.y))+WATERTAP(vec2(0.,-r1.y));
          wet+=WATERTAP(r2*.7)+WATERTAP(-r2*.7)+WATERTAP(vec2(r2.x,-r2.y)*.7)+WATERTAP(vec2(-r2.x,r2.y)*.7);
          shallow=(1.-wet/8.)*(1.-smoothstep(.6,1.5,pixel));
        }
        vec3 body=lit*mix(vec3(.32,.42,.46),vec3(.66,.74,.60),shallow);
        vec3 lake=mix(body,dome,reflectance*(1.-.45*shallow));
        lit=mix(lit,lake,1.-envDark);
      }
      if(openWater && !frozen && envPhysical>.5 && envDark>.01){
        // Sample the existing shore-light map along the view direction. Reflections
        // break up across world-space ripples and fade away from mapped lamps.
        vec2 look=envEye.xz/max(length(envEye.xz),.01);
        float shore=0.;
        for(int i=1;i<=5;i++){
          float distance=float(i)*3.4;
          shore+=lampPool(ground+vec3(look.x,0.,look.y)*distance)*(1.-float(i)*.12);
        }
        float phase=ground.z*2.8+ground.x*.33+sin(ground.x*.51);
        float ripple=.55+.45*sin(phase)*(1.-smoothstep(.4,2.8,fwidth(phase)));
        float chop=(ripple-.55)*.11+.038*sin(ground.x*.18+ground.z*.31+sin(ground.z*.07));
        float horizon=pow(clamp(1.+envEye.y+chop,0.,1.),2.);
        vec3 skyReflection=mix(vec3(.12,.22,.31),vec3(.30,.44,.54),horizon);
        vec3 lake=mix(lit,skyReflection,.52);
        lake+=vec3(.40,.26,.12)*min(1.,shore*.55)*ripple;
        lit=mix(lit,lake,envDark);
      }
      // The cached frame uses alpha to identify visible water after depth testing, and marks
      // dry ground .97 so the water pass mirrors only upright things (trees, buildings).
      float mask=!waterMask?1.:openWater && !frozen ? .16+clamp(ground.y,-12.,20.)*.002+(w==2.?.40:0.) : .97;
      gl_FragColor=vec4(lit,mask);
    }`}),Q1=new h1.Group,t=72,X1=[],G1=new Uint32Array((J.cols-1)*(J.rows-1)*6),L1=0,V1=new h1.BufferAttribute(G1,1);for(let m=0;m<J.rows-1;m+=t)for(let i=0;i<J.cols-1;i+=t){let K=Math.min(i+t,J.cols-1),R=Math.min(m+t,J.rows-1),n=L1,k=1/0,b=-1/0;for(let e=m;e<=R;e++)for(let A1=i;A1<=K;A1++){let D1=e*J.cols+A1;if(k=Math.min(k,E[D1]),b=Math.max(b,E[D1]),e===R||A1===K)continue;G1[L1++]=D1,G1[L1++]=D1+J.cols,G1[L1++]=D1+1,G1[L1++]=D1+J.cols,G1[L1++]=D1+J.cols+1,G1[L1++]=D1+1}let u=new h1.BufferGeometry;u.setAttribute("position",x),u.setAttribute("normal",$1),u.setIndex(V1),u.setDrawRange(n,L1-n),u.boundingBox=new h1.Box3(new h1.Vector3(j+i*F,k/100,L+m*F),new h1.Vector3(j+K*F,b/100,L+R*F)),u.boundingSphere=u.boundingBox.getBoundingSphere(new h1.Sphere);let w=new h1.Mesh(u,C);X1.push(w),Q1.add(w)}let y1=new h1.ShaderMaterial({uniforms:a,defines:{...p,SOLID:1},vertexShader:C.vertexShader,fragmentShader:C.fragmentShader}),w1=[];for(let m=0;m<J.rows-1;m+=t)for(let i=0;i<J.cols-1;i+=t)w1.push([i,m,Math.min(i+t,J.cols-1),Math.min(m+t,J.rows-1)]);w8.then(()=>j6(B.image)).then((m)=>{if(!m)return;let i=w1.map(([R,n,k,b])=>{let u=Math.max(0,Math.floor(R/(J.cols-1)*m.width)-1),w=Math.min(m.width-1,Math.ceil(k/(J.cols-1)*m.width)+1),e=Math.max(0,Math.floor(n/(J.rows-1)*m.height)-1),A1=Math.min(m.height-1,Math.ceil(b/(J.rows-1)*m.height)+1);for(let D1=e>>4;D1<=A1>>4;D1++)for(let S1=u>>4;S1<=w>>4;S1++)if(!m.full[D1*m.cols+S1])return!1;return!0});if(!i.some(Boolean))return;let K=new h1.Mesh(new h1.BufferGeometry,y1);K.geometry.setAttribute("position",new h1.Float32BufferAttribute(new Float32Array(9),3)),K.geometry.setAttribute("normal",new h1.Float32BufferAttribute(new Float32Array(9),3)),K.frustumCulled=!1,x8(K,()=>{K.geometry.dispose(),X1.forEach((R,n)=>{if(i[n])R.material=y1}),W()})}).catch((m)=>console.warn("Ground coverage",m));let E1=new h1.BufferGeometry;E1.setAttribute("position",x),E1.setAttribute("normal",$1),E1.setIndex(V1),E1.boundingBox=X1.reduce((m,i)=>m.union(i.geometry.boundingBox),new h1.Box3),E1.boundingSphere=E1.boundingBox.getBoundingSphere(new h1.Sphere);let l1=new h1.Mesh(E1,C);l1.visible=!1,Q1.add(l1);let d1=new Map;function s1(m){if(d1.has(m))return d1.get(m);let i=Math.ceil((J.cols-1)/m),K=Math.ceil((J.rows-1)/m),R=new Uint32Array(i*K*6),n=0;for(let b=0;b<J.rows-1;b+=m)for(let u=0;u<J.cols-1;u+=m){let w=Math.min(u+m,J.cols-1),e=Math.min(b+m,J.rows-1),A1=b*J.cols+u,D1=b*J.cols+w,S1=e*J.cols+u,z1=e*J.cols+w;R[n++]=A1,R[n++]=S1,R[n++]=D1,R[n++]=S1,R[n++]=z1,R[n++]=D1}let k=new h1.BufferAttribute(R.subarray(0,n),1);return d1.set(m,k),k}return{mesh:Q1,height:z,info:J,thematic:a,merge(m,i=1){let K=i===!0?2:i||1,R=K>1?s1(K):V1;if(E1.index!==R)E1.setIndex(R);if(l1.visible===m)return;l1.visible=m;for(let n of X1)n.visible=!m},detail(m,i,K){if(m<0.6&&!o)o=!0,L8(()=>i2($+"lawn-field.webp",{priority:"low"})).then((R)=>{R.format=h1.RedFormat,R.generateMipmaps=!1,R.minFilter=h1.LinearFilter,R.magFilter=h1.LinearFilter,R.needsUpdate=!0,a.lawnField.value=R,a.lawnReady.value=1,W()}).catch(()=>{o=!1});if(m>=0.16||a.sportReady.value||J1)return;if(!J.sportsBounds?.some(([R,n,k,b])=>i.x+K>=R&&i.x-K<=k&&i.z+K>=n&&i.z-K<=b))return;J1=!0,j3("athletics-grain").then((R)=>{a.sportGrain.value=R,a.sportReady.value=1,W()}).catch(()=>{}).finally(()=>{J1=!1})},onChange(m){W=m},set(m,i){if(m==="baseline"&&i===1)P("satellite","sentinel-rgb.webp");if(m==="canopyHeights"&&i)P("chm","canopy.png",!0);if((m==="contours"||m==="districtView")&&i)P("districtTex","districts.png");a[m].value=i}}}async function j6($){let X=$?.width,Q=$?.height;if(!X||!Q||typeof OffscreenCanvas!=="function")return null;let H=Math.ceil(X/16),D=Math.ceil(Q/16),J=new Uint8Array(H*D).fill(1),A=128,B=new OffscreenCanvas(X,A),G=B.getContext("2d",{willReadFrequently:!0});if(!G)return null;for(let N=0;N<Q;N+=A){let V=Math.min(A,Q-N);G.clearRect(0,0,X,A),G.drawImage($,0,N,X,V,0,0,X,V);let Y=G.getImageData(0,0,X,V).data;for(let M=0;M<V;M++){let W=(N+M>>4)*H,U=M*X*4;for(let P=0;P<X;P++)if(Y[U+P*4+3]<1)J[W+(P>>4)]=0}await new Promise((M)=>setTimeout(M,0))}return{width:X,height:Q,cols:H,full:J}}import*as C2 from"three";function D5($,X){let{band:Q,stroke:H,crossing:D,polygon:J,guideArrow:A}=X;for(let B of $){let E=function(L,_,q){if(!P.has(L))P.set(L,{type:_,points:[]});P.get(L).points.push(q)},j=function(L=new Set){for(let[_,q]of P)if(!L.has(_)){if(q.points.length>=2)H(q.type,q.points);P.delete(_)}},G=B.sections,N=B.axis==="x",V=B.name==="成府路",Y=(L,_)=>N?[L,_]:[_,L],M=(L)=>B.openings.some(([_,q])=>L>=_&&L<=q),W=(L,_,q)=>{let[F,z,T,x,s]=L;return Y(F,_<0?z+(T-z)*q:x+(s-x)*q)};for(let L of B.links){let _=L.kind==="footway",q=L.kind==="cycleway";X.link(L.points,_?2.2:q?3.3:L.kind==="service"?4.2:6,_?"#b9b2a2":q?"#93958d":"#777a76",_?2:1)}let U=(L,_)=>B.shoulderOpenings[L].some(([q,F])=>_>=q&&_<=F),P=new Map;for(let L=0;L<G.length;L++){let s=function($1,J1,o){x.add($1),E($1,J1,o)},[_,q,F,z,T]=G[L];if(L){let[$1,J1,o,a,p]=G[L-1],C=(_+$1)/2,Q1=(t,X1,G1,L1,V1,y1,w1)=>Q(Y($1,t),Y($1,X1),Y(_,G1),Y(_,L1),V1,y1,w1);Q1(J1,p,T,q,"#757775",0.09,1);{if(!M(C)&&(a-o>0.45||z-F>0.45))Q1(o,a,z,F,V?"#b5b2a5":"#9caa82",0.115,V?2:1);if(!N&&!U(1,C)){let t=(X1)=>X1<135?1.15+0.8*Math.max(0,(X1+460)/595):2.1;Q1(p,p+t($1),T+t(_),T,"#b8ad9c",0.074,2)}else if(V)for(let t of[-1,1]){if(U(t<0?0:1,C))continue;let X1=t<0?J1:p,G1=t<0?q:T;Q1(X1,X1+t*1.5,G1+t*1.5,G1,"#a4a58a",0.092,1),Q1(X1+t*1.5,X1+t*4.7,G1+t*4.7,G1+t*1.5,"#999a93",0.087,1)}}}if(M(_)){j();continue}let x=new Set;if(z-F<0.45)s("center","opposing",Y(_,(z+F)/2));for(let $1 of[-1,1]){let J1=$1<0?q:T;if(!U($1<0?0:1,_))s("edge"+$1,"edge",Y(_,J1-$1*0.28));if(B.dividedRuns.some(([a,p,C])=>a===$1&&_>=p&&_<=C)){let a=B.dividedLanes;for(let p=1;p<a;p++)s($1+"lane"+p,"lane",W(G[L],$1,p/a))}else if(N)s("cycle"+$1,"edge",Y(_,J1-$1*2.65));if(L%22===12){let a=(N?1:-1)*$1;A(W(G[L],$1,0.5),N?[a,0]:[0,a])}}j(x)}j();for(let L of B.crossingStations){let _=G.findIndex((s)=>s[0]>=L);if(_<=0)continue;let q=G[_-1],F=G[_],z=(L-q[0])/(F[0]-q[0]),T=(s)=>q[s]+z*(F[s]-q[s]),x=T(3)-T(2)>1?[[T(1),T(2)],[T(3),T(4)]]:[[T(1),T(4)]];for(let[s,$1]of x)D([Y(L,s+0.25),Y(L,$1-0.25)],4);for(let s of[-1,1]){let $1=(N?1:-1)*s,J1=L-$1*4.1,o=s<0?T(1):T(3),a=s<0?T(2):T(4);H("stop",[Y(J1,o+0.25),Y(J1,a-0.25)])}}if(!N){let L=G.find((T)=>T[0]>=144),_=G.find((T)=>T[0]>=168),q=(L[2]+L[3])/2,F=(_[2]+_[3])/2,z=(T)=>Y(L[0]+(_[0]-L[0])*T,q+(F-q)*T);for(let T=1;T<11;T++){let x=T/11,[s,$1]=z(x),J1=x*1.75;J([[s-J1,$1+0.85],[s+J1,$1-0.85],[s+J1,$1-0.55],[s-J1,$1+1.15]],"#e2decd",0.158)}}}}function U5($,X){let{stroke:Q,polygon:H,profile:D,atDistance:J,flat:A,quad:B,beam:G}=X;for(let N of $.edges)Q("seam",N);for(let N of $.observedEdges)Q("curbJoint",N);for(let N of $.parking)H(N.ring,"#96948b",0.074);for(let N of $.bikes)H(N.ring,"#b2aa9b",0.074);for(let N of $.parking)for(let V of N.rows)Q("parking",V);for(let N of $.bikes)for(let[V,Y]of N.rows){let M=A(...V,0.73),W=A(...Y,0.73);G(A(...V,0.07),M,0.052,"#827e72"),G(M,W,0.052,"#a29e92"),G(W,A(...Y,0.07),0.052,"#827e72")}for(let N of $.stairs){let V=D(N.points,1.25),Y=V.at(-1).d,M=N.count||Math.max(2,Math.round(Y/0.43)),W=(E,j)=>[-1,1].map((L)=>A(E.x+L*E.nx*N.width/2,E.z+L*E.nz*N.width/2,j)),U=W(V[0],0.085),P;for(let E=1;E<=M;E++){let j=W(J(V,E*Y/M),0.085),L=Math.max(...[...U,...j].map((q)=>q[1])),_=([q,,F],z)=>[q,z,F];if(B(_(U[0],L),_(U[1],L),_(j[1],L),_(j[0],L),E%2?"#b1aa97":"#b9b19e"),P!==void 0)B(_(U[0],P),_(U[1],P),_(U[1],L),_(U[0],L),"#948d7c");P=L,U=j}}for(let N of $.fixtures){let[V,Y]=N.p;if(N.type==="bollard"){G(A(V,Y,0.04),A(V,Y,0.85),0.18,"#787971");continue}let[M,W]=N.dir,U=(P,E,j)=>A(V+P*M-E*W,Y+P*W+E*M,j);if(G(U(-1.4,0,0),U(-1.4,0,2.4),0.08,"#827f73"),G(U(-1.4,0,1.8),U(-1.4,0,2.35),0.34,"#78968c"),N.bench)G(U(-0.8,0,0.48),U(0.8,0,0.48),0.31,"#928978");if(N.shelter){for(let P of[-1.6,1.6])G(U(P,0.5,0),U(P,0.5,2.35),0.09,"#83887f");B(U(-2,-0.8,2.38),U(2,-0.8,2.38),U(2,0.8,2.48),U(-2,0.8,2.48),"#9caca6")}}}var z3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function I5($,X,Q=z3.crosswalk.depth,H){let{bar:D,gap:J}=z3.crosswalk,A=$.at(-1).d,B=Math.floor((A+J)/(D+J)),G=(A-(B-1)*(D+J))/2,N=[];for(let V=0;V<B;V++){let Y=X($,G+V*(D+J)),[M,W]=H||[Y.nx,Y.nz],U=Q/(2*Math.hypot(M,W));N.push([[-1,1].map((P)=>[Y.x+P*M*U,Y.z+P*W*U]),D])}return N}var z6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function J0({center:$,direction:X,length:Q,movement:H}){let D=Math.hypot(...X),J=X[0]/D,A=X[1]/D;return z6[H].map(([B,G])=>[$[0]+Q*(G*J+B*A),$[1]+Q*(G*A-B*J)])}var o8="#eee9d9",k3="#c7c6b6",Z0=new Map;function E8($){if(!Z0.has($))Z0.set($,[1,3,5].map((X)=>parseInt($.slice(X,X+2),16)/255));return Z0.get($)}var A5="#6b6d6a",k6="#999791";async function _5(){let $=B3("art/environment/city-first.webp"),[X,Q,H]=await Promise.all([z2("art/3d/surfaces.json",{fetcher:e2}),z2("data/zhongguancun-avenue.json",{fetcher:e2}),L8((A)=>i2($||"art/environment/city-preview.webp?v=16200",A?{cache:"reload"}:void 0))]);H.anisotropy=4,I1.envCityMap.value=H,H.userData.standIn=Boolean($);let D=(A)=>z2(A,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=w8.then(()=>Promise.all([D("art/3d/paving.bin.gz"),D("art/3d/bridge-decks.bin.gz")])).then(([A,B])=>({packed:A,deckBuffer:B}));return{data:X,avenue:Q,context:H,heavy:J}}function L5($,X,Q,H,{data:D,avenue:J,context:A,heavy:B}){let G=A,{height:N}=X,V=new C2.Group,Y=new C2.Group,M=new C2.Group,W=new Map;$.add(V,Y),M.visible=!1,V.add(M);let[U,P,E,j]=d8,L=new C2.PlaneGeometry(E-U,j-P,180,150);L.rotateX(-Math.PI/2),L.translate((E+U)/2,0,(P+j)/2);let _=L.attributes.position;for(let p=0;p<_.count;p++)_.setY(p,H(_.getX(p),_.getZ(p))-0.7);let q=new C2.ShaderMaterial({uniforms:X.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${o2}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),F=new C2.Mesh(L,q);F.renderOrder=e0,$.add(F);let z=!1,T=0;if(G.userData.standIn)t8.then(()=>L8(()=>i2("art/environment/city-preview.webp?v=16200"))).then((p)=>{if(p.anisotropy=4,I1.envCityMap.value===G)I1.envCityMap.value=p,Q();G.dispose(),G=p},(p)=>console.warn("City map",p));function x(p){let C=P2().textureSize>=1024?6:3;if(z||p>C||Date.now()<T)return;z=!0,M3.then(()=>i2("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Q1)=>{Q1.anisotropy=4,I1.envCityMap.value=Q1,G.dispose(),Q()},()=>{z=!1,T=Date.now()+30000})}let s=[],$1=!1,o={data:D,roads:V,sports:Y,outer:F,guide:M,detail:x,setWide:(p)=>{$1=p;for(let C of s)C.setWide(p)}};Promise.all([B,n8()]).then(([p])=>a(p)).catch((p)=>console.error("Campus surfaces",p));function a({packed:p,deckBuffer:C}){function Q1(S,c,g,f,v,K1=0){let Y1=S.id+":"+Math.floor(c[0]/175)+","+Math.floor(c[2]/175),_1=W.get(Y1);if(!_1)_1={group:S,p:[],c:[],k:[]},W.set(Y1,_1);_1.p.push(...c,...g,...f),_1.c.push(...v,...v,...v),_1.k.push(K1,K1,K1)}function t(S,c,g){return[S,N(S,c)+g,c]}function X1(S,c,g,f,v,K1,Y1=0){Q1(S,c,g,f,K1,Y1),Q1(S,c,f,v,K1,Y1)}let G1=new C2.ShaderMaterial({side:C2.DoubleSide,uniforms:X.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${o2}
    varying vec3 ink,p;varying float k;
    uniform bool contours,districtView,waterMask;uniform sampler2D districtTex;uniform vec4 bounds;uniform vec3 zoneColors[12];uniform int activeZone;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec3 color=ink;
      float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
      bool asphalt=k>.5 && k<1.5;
      // Granite/asphalt tones are close-range; overviews keep the former light map swatches.
      if(k>.5 && k<4.5)color*=mix(asphalt?vec3(1.11):vec3(1.20,1.17,1.10),vec3(1.),groundNear());
      if(asphalt)color=asphaltDetail(color,p.xz,px);
      else if(k>1.5 && k<4.5)color=slabDetail(color,p.xz,vec2(.60,.30),.012,px,.5);
      if(contours && k>.5)discard;
      if(districtView){vec2 uv=(p.xz-bounds.xy)/bounds.zw;
        if(all(greaterThanEqual(uv,vec2(0.))) && all(lessThanEqual(uv,vec2(1.)))){
          int i=int(texture2D(districtTex,uv).r*255.+.5);
          if(i>0 && k>.5)color=mix(color,zoneColors[i-1],activeZone==0 || activeZone==i?.5:.15);
        }}
      vec3 city=citySample(p);
      float inCampus=smoothstep(.05,.98,city.g);
      if(envPhysical>.5)color=mix(campusInk(city,true),color,inCampus);
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      vec3 lit=surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02);
      // Streets running out of the campus fade into the city plane's own shading (cityGround).
      if(envPhysical>.5 && inCampus<1.)lit=mix(cityGround(city,p,n,true),lit,inCampus);
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(lit,waterMask && k>.5 && k<4.5?.97:1.);
    }`});function L1(S,c=2.4){let g=[],f=0;for(let v=1;v<S.length;v++){let[K1,Y1]=S[v-1],[_1,j1]=S[v],F1=_1-K1,h=j1-Y1,B1=Math.hypot(F1,h);if(B1<0.003)continue;let O1=Math.ceil(B1/c);for(let P1=0;P1<O1;P1++)g.push([K1+F1*P1/O1,Y1+h*P1/O1,f+B1*P1/O1]);f+=B1}if(f)g.push([...S.at(-1),f]);return g.map(([v,K1,Y1],_1)=>{let j1=g[Math.max(0,_1-1)],F1=g[Math.min(g.length-1,_1+1)],h=F1[0]-j1[0],B1=F1[1]-j1[1],O1=Math.hypot(h,B1)||1;return{x:v,z:K1,d:Y1,nx:-B1/O1,nz:h/O1}})}function V1(S,c,g){let f=S.x+c*S.nx,v=S.z+c*S.nz;return[f,g===null?N(f,v):g,v]}function y1(S,c,g){let f={};for(let v of["x","z","nx","nz","d"])f[v]=S[v]+(c[v]-S[v])*g;return f}function w1(S,c,g,f,v,K1,Y1=0,_1=null){let j1=E8(v);for(let F1=1;F1<c.length;F1++){let h=c[F1-1],B1=c[F1];if(B1.d<=h.d)continue;for(let O1=h.d;O1<B1.d-0.00001;){let P1=_1?_1[0]+_1[1]:1,k1=O1-Math.floor((O1+0.0000001)/P1)*P1,D2=!_1||k1<_1[0]-0.0000001,i1=_1?Math.min(B1.d,O1-k1+(D2?_1[0]:P1)):B1.d;if(D2){let r1=y1(h,B1,(O1-h.d)/(B1.d-h.d)),I2=y1(h,B1,(i1-h.d)/(B1.d-h.d)),g1=[[r1,-1],[r1,1],[I2,1],[I2,-1]].map(([w2,B2])=>{let O2=V1(w2,g+B2*f/2,null);return O2[1]+=K1,O2});X1(S,...g1,j1,Y1)}O1=i1}}}function E1(S,c,g,f,v){let K1=new C2.Vector3(...c),Y1=new C2.Vector3(...g),_1=Y1.clone().sub(K1).normalize(),j1=new C2.Vector3().crossVectors(_1,Math.abs(_1.y)>0.9?new C2.Vector3(1,0,0):new C2.Vector3(0,1,0)).normalize().multiplyScalar(f/2),F1=new C2.Vector3().crossVectors(_1,j1).normalize().multiplyScalar(f/2),h=(k1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([D2,i1])=>k1.clone().addScaledVector(j1,D2).addScaledVector(F1,i1).toArray()),B1=h(K1),O1=h(Y1),P1=E8(v);for(let k1=0;k1<4;k1++)X1(S,B1[k1],B1[(k1+1)%4],O1[(k1+1)%4],O1[k1],P1);X1(S,...O1,P1)}let l1=new DataView(p);for(let S=0;S<l1.byteLength;S+=14){let c=l1.getUint16(S+12,!0),g=[0,4,8].map((f)=>t(l1.getInt16(S+f,!0)/16,l1.getInt16(S+f+2,!0)/16,0.032));Q1(V,...g,E8(c===1?A5:c===4?"#a09b90":k6),c)}let d1=new DataView(C);for(let S=0;S<d1.byteLength;S+=40){if(d1.getUint8(S+39))continue;let c=[0,12,24].map((g)=>[0,4,8].map((f)=>d1.getFloat32(S+g+f,!0)));Q1(V,...c,[36,37,38].map((g)=>d1.getUint8(S+g)/255))}function s1(S,c){let g=1;while(g<S.length-1&&S[g].d<c)g++;let f=S[g-1],v=S[g];return y1(f,v,C2.MathUtils.clamp((c-f.d)/(v.d-f.d),0,1))}function m(S,c,g=0){let f=z3[S];w1(V,c,g,f.width,f.color||o8,f.lift??0.158,0,f.pattern)}function i(S,c,g){for(let[f,v]of I5(L1(S,1),s1,c,g))w1(V,L1(f,1),0,v,"#dedbcc",0.162)}function K(S,c,g){let f=C2.ShapeUtils.triangulateShape(S.map(([v,K1])=>new C2.Vector2(v,K1)),[]);for(let v of f)Q1(V,...v.map((K1)=>t(...S[K1],g)),E8(c))}let R=J.sections,n=(S)=>J.openings.some(([c,g])=>S>=c&&S<=g);function k(S,c,g){return t(S,c,g)}function b(S,c){if(c<R[0][0]||c>R.at(-1)[0])return!1;let g=Math.min(R.length-1,Math.round((c-R[0][0])/2));return S>=R[g][1]-0.45&&S<=R[g][3]+0.45}function u(S,c){let g=S.findIndex((Y1)=>Y1[0]>=c);if(g<=0)return g===0?S[0]:S.at(-1);let f=S[g-1],v=S[g],K1=(c-f[0])/(v[0]-f[0]);return f.map((Y1,_1)=>Y1+(v[_1]-Y1)*K1)}let w=J.junction.verges;for(let S=1;S<R.length;S++){let[c,g,,f]=R[S-1],[v,K1,,Y1]=R[S];if(c<w[0][0]||v>w.at(-1)[0]||n((c+v)/2))continue;let[,_1,j1]=u(w,c),[,F1,h]=u(w,v);for(let[B1,O1,P1,k1]of[[_1,g,K1,F1],[f,j1,h,Y1]])X1(V,t(B1,c,0.052),t(O1,c,0.052),t(P1,v,0.052),t(k1,v,0.052),E8("#9a958b"),2)}for(let S of J.sides){let c=L1(S.points,1.7),g=S.kind==="footway",f=S.kind==="cycleway";w1(V,c,0,g?2.45:f?3.1:4.4,g?"#9c968c":f?"#878883":A5,0.067,g?2:1)}for(let S=1;S<R.length;S++){let[c,g,f,v]=R[S-1],[K1,Y1,_1,j1]=R[S],F1=(h,B1,O1,P1,k1,D2,i1)=>{let r1=Math.max(1,Math.ceil(Math.max(Math.abs(B1-h),Math.abs(O1-P1))/2));for(let I2=0;I2<r1;I2++){let g1=I2/r1,w2=(I2+1)/r1;X1(V,k(h+(B1-h)*g1,c,k1),k(h+(B1-h)*w2,c,k1),k(P1+(O1-P1)*w2,K1,k1),k(P1+(O1-P1)*g1,K1,k1),E8(D2),i1)}};if(F1(g,f,_1,Y1,0.09,"#767875",1),F1(f,v,j1,_1,0.09,"#777975",1),!n((c+K1)/2))F1(f-0.22,f+0.22,_1+0.22,_1-0.22,0.16,"#c2baa1",0),F1(g-0.16,g+0.1,Y1+0.1,Y1-0.16,0.12,"#a8a596",0),F1(v-0.1,v+0.16,j1+0.16,j1-0.1,0.12,"#a8a596",0);if(S%28===0&&!n(c))for(let[h,B1]of[[(g+f)/2,1],[(f+v)/2,-1]]){let O1=(k1,D2)=>t(h+D2,c+B1*k1,0.18),P1=E8("#afd6d9");X1(M,O1(-1.9,-0.18),O1(-1.9,0.18),O1(0.3,0.18),O1(0.3,-0.18),P1),Q1(M,O1(0.3,-0.72),O1(0.3,0.72),O1(2,0),P1)}}for(let S of J.markings)if(S.type==="crosswalk")i(S.points,S.depth,S.axis);else if(S.type==="arrow")K(J0(S),o8,0.16);else m(S.type,L1(S.points,1.4));let e={profile:L1,atDistance:s1,flat:t,crossing:i,polygon:K,link:(S,c,g,f)=>w1(V,L1(S,1.8),0,c,g,0.068,f),stroke:(S,c)=>m(S,L1(c,1.4)),beam:(S,c,g,f)=>E1(V,S,c,g,f),quad:(S,c,g,f,v)=>X1(V,S,c,g,f,E8(v)),band:(S,c,g,f,v,K1,Y1)=>{let _1=Math.max(1,Math.ceil(Math.max(Math.hypot(c[0]-S[0],c[1]-S[1]),Math.hypot(g[0]-f[0],g[1]-f[1]))/2)),j1=(F1,h,B1)=>t(F1[0]+(h[0]-F1[0])*B1/_1,F1[1]+(h[1]-F1[1])*B1/_1,K1);for(let F1=0;F1<_1;F1++)X1(V,j1(S,c,F1),j1(S,c,F1+1),j1(f,g,F1+1),j1(f,g,F1),E8(v),Y1)},guideArrow:(S,c)=>{let g=J0({center:S,direction:c,length:3.6,movement:"through"}),f=C2.ShapeUtils.triangulateShape(g.map(([v,K1])=>new C2.Vector2(v,K1)),[]);for(let v of f)Q1(M,...v.map((K1)=>t(...g[K1],0.18)),E8("#afd6d9"))}};D5(D.citySections,e),U5(D.campusStreets,e);function A1(S,c){return D.citySections.some((g)=>{let[f,v]=g.axis==="x"?[S,c]:[c,S];if(f<g.sections[0][0]||f>g.sections.at(-1)[0])return!1;let[,K1,,,Y1]=u(g.sections,f);return v>=K1-1&&v<=Y1+1&&g.crossingStations.some((_1)=>Math.abs(_1-f)<9)})}for(let{p:S,axis:c,width:g}of D.crossings){let[f,v]=S,[K1,Y1]=c,_1=-Y1,j1=K1;if(b(f,v)||A1(f,v))continue;i([[f-_1*g/2,v-j1*g/2],[f+_1*g/2,v+j1*g/2]],3.3)}for(let S of D.imagePaint.filter((c)=>!b(...c.points[0])))w1(V,L1(S.points),0,S.width,S.color,0.121);for(let[,S]of D.curbs){let c=L1(S,1);for(let g=1;g<c.length;g++){let f=c[g-1],v=c[g];E1(V,[f.x,N(f.x,f.z)+0.12,f.z],[v.x,N(v.x,v.z)+0.12,v.z],0.145,"#bab6a6")}}let D1=[];for(let{p:S,axis:c,width:g}of D.signals){if(D1.some((F1)=>Math.hypot(F1[0]-S[0],F1[1]-S[1])<9))continue;D1.push(S);let[f,v]=c,K1=S[1]+f*(g/2+0.8),Y1=S[0]-v*(g/2+0.8);if(b(...S)){let[,F1,,h]=u(R,K1);Y1=v>0?F1-0.7:h+0.7}let _1=N(Y1,K1);E1(V,[Y1,_1,K1],[Y1,_1+4.5,K1],0.14,k3);let j1=[Y1+v*2.8,_1+4.35,K1-f*2.8];E1(V,[Y1,_1+4.35,K1],j1,0.13,k3),E1(V,[j1[0],j1[1]-0.72,j1[2]],j1,0.3,"#404845");for(let F1=0;F1<3;F1++){let h=[j1[0]-f*0.17,j1[1]-0.13-0.23*F1,j1[2]-v*0.17];E1(V,h,[h[0]-f*0.05,h[1],h[2]-v*0.05],0.13,["#ad7465","#a79764","#688b75"][F1])}}let S1=new Map,z1=(S)=>S.join(",");for(let S of D.bridges.filter((c)=>c.part==="span")){let c=Math.max(...S.points.map(([g,f])=>N(g,f)))+5.15;for(let g of S.points)S1.set(z1(g),c)}for(let S of D.bridges){let c=S.part==="stairs",g=S.points,f=L1(g,c?0.38:1.4);if(!f.length)continue;let v=f.at(-1).d,K1=S1.get(z1(g[0]))??N(...g[0])+5.15,Y1=N(...g.at(-1))+0.1,_1=Math.max(1,Math.round((K1-Y1)/0.155)),j1=(h)=>c?K1+(Y1-K1)*Math.round(h/v*_1)/_1:K1,F1=-10;for(let h=0;h<f.length;h++){let B1=f[h],O1=j1(B1.d);if(h){let P1=f[h-1],k1=j1(P1.d),D2=E8("#aea99b"),i1=S.width/2,r1=V1(P1,-i1,k1),I2=V1(P1,i1,k1),g1=V1(B1,i1,k1),w2=V1(B1,-i1,k1);if(X1(V,r1,I2,g1,w2,D2),c&&k1!==O1)X1(V,w2,g1,V1(B1,i1,O1),V1(B1,-i1,O1),E8("#877f70"));for(let B2 of[-1,1]){let O2=B2*i1;X1(V,V1(P1,O2,k1),V1(B1,O2,k1),V1(B1,O2,O1-0.38),V1(P1,O2,k1-0.38),E8("#837d70"));for(let A2 of[0.52,1.08])E1(V,V1(P1,O2,k1+A2),V1(B1,O2,O1+A2),0.078,k3)}}if(B1.d-F1>=2.05||h===f.length-1){for(let P1 of[-1,1])E1(V,V1(B1,P1*S.width/2,O1),V1(B1,P1*S.width/2,O1+1.08),0.086,k3);F1=B1.d}}if(!c)for(let h of[f[0],f.at(-1)])E1(V,[h.x,N(h.x,h.z),h.z],[h.x,K1-0.38,h.z],0.6,"#959184")}for(let[S,c]of D.sportsPaint)w1(Y,L1(c,1.65),0,S,o8,0.082);for(let[S,c,g,f]of D.goals){let v=N((S[0]+c[0])/2,(S[1]+c[1])/2)+0.055,K1=(Y1,_1,j1=0)=>[Y1[0]-g[0]*j1,v+_1,Y1[1]-g[1]*j1];for(let Y1 of[S,c])E1(Y,K1(Y1,0),K1(Y1,f),0.1,o8),E1(Y,K1(Y1,f),K1(Y1,f*0.77,1.1),0.07,o8),E1(Y,K1(Y1,f*0.77,1.1),K1(Y1,0,1.5),0.07,o8);E1(Y,K1(S,f),K1(c,f),0.1,o8),E1(Y,K1(S,f*0.77,1.1),K1(c,f*0.77,1.1),0.07,o8)}let u1=new Map;for(let S of W.values()){if(!u1.has(S.group))u1.set(S.group,[]);u1.get(S.group).push({position:S.p,tint:S.c,surface:S.k})}for(let[S,c]of u1)s.push(R3(S,G1,c,{position:3,tint:3,surface:1}));for(let S of s)S.setWide($1);for(let S of[V,Y])S.traverse((c)=>{if(c.isMesh)c.renderOrder=q3});W.clear(),Q()}return o}import*as V3 from"three";function E5($,X,Q,H,D,J,A){let B=window.CAMPUS,G=[],N=new V3.Vector3,V=null;function Y(C){if(!A||C.button>0)return;V={id:C.currentTarget.dataset.id,x:C.clientX,y:C.clientY,pointer:C.pointerId},A.dispatchEvent(new PointerEvent("pointerdown",C)),C.preventDefault()}addEventListener("pointerup",(C)=>{if(!V||C.pointerId!==V.pointer)return;let{id:Q1,x:t,y:X1}=V;if(V=null,Q1&&Math.hypot(C.clientX-t,C.clientY-X1)<6)setTimeout(()=>D(Q1))},!0),addEventListener("pointercancel",()=>{V=null});let M=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(C){let Q1=X.get(C.id);if(Q1){let X1=C.campus==="thu"&&C.point;return new V3.Vector3(X1?X1[0]:Q1.origin[0],Q1.bounds[4]+1.3,X1?X1[1]:Q1.origin[2])}let t=C.point;if(!t){let X1=(C.x-B.screenOrigin[0])/2.1213203436,G1=(C.y-B.screenOrigin[1])/1.0606601718;t=[(X1+G1)/2,(G1-X1)/2]}return new V3.Vector3(t[0],H.height(...t)+0.5,t[1])}let U={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},P=Object.fromEntries(Object.entries(U).filter(([,C])=>C)),E=new Map;for(let C of $.values()){let Q1=W(C);if(!Number.isFinite(Q1.x)||!Number.isFinite(Q1.z))continue;let t=M.indexOf(C.district);E.set(C.id,{id:C.id,name:C.name,short:P[C.id],district:C.district,pt:Q1,rank:Q.has(C.id)||C.major?-1:t<0?6:t,known:!["未命名","待核","未核名","地图单体"].some((X1)=>C.name.includes(X1)),source:C.source,title:[C.name,...C.aliases||[]].join(" · ")})}let j=new Map,L=new Map,_=(C,Q1)=>Math.floor(C/30)+","+Math.floor(Q1/30);for(let C of E.values()){let Q1=_(C.pt.x,C.pt.z);if(!L.has(Q1))L.set(Q1,[]);L.get(Q1).push(C)}for(let C of E.values()){let Q1=Math.floor(C.pt.x/30),t=Math.floor(C.pt.z/30);for(let X1=-1;X1<=1;X1++)for(let G1=-1;G1<=1;G1++)for(let L1 of L.get(Q1+X1+","+(t+G1))||[]){if(L1===C||C.name.length<2||L1.name.length<2||!(C.name.includes(L1.name)||L1.name.includes(C.name)))continue;if((C.pt.x-L1.pt.x)**2+(C.pt.z-L1.pt.z)**2>900)continue;if(!j.has(C.id))j.set(C.id,[]);j.get(C.id).push(L1.id)}}let q=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],F=[...E.values()].sort((C,Q1)=>C.rank-Q1.rank),z=q.map(([C,Q1])=>E.has(C)?{...E.get(C),name:Q1||E.get(C).name,priority:!0}:null).filter(Boolean),T=new Set(z.map((C)=>C.id)),x=F.filter((C)=>$.get(C.id)?.major&&!T.has(C.id)),s=420,$1={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},J1=[...E.values()].filter((C)=>C.known&&((C.id in U)||(C.district in $1))&&!T.has(C.id)&&C.name.length>=2&&C.name.length<=12).map((C)=>({...C,weight:C.id in U?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(C.name)?0.8:$1[C.district]})),o=H.info.labels.map(([C,Q1,t])=>({pt:new V3.Vector3(C,t-H.info.datum+0.12,Q1),n:t,name:t+" m"})),a=H.info.laser.map(([C,Q1,t,X1,G1,L1,V1])=>({pt:new V3.Vector3(C,H.height(C,Q1)+0.3,Q1),name:t.toFixed(2)+" m · "+X1,title:G1+" · "+L1+" · "+V1}));function p(C,Q1,t,X1,G1){let{clientWidth:L1,clientHeight:V1}=Q1,y1=G1.density==="major",w1=[],E1=new Set,l1=new Set,d1=0,s1=L1<600,m=L1<600?12:28,i=L1<600?42:55;function K(w,e,A1=!1){if(!w)return;if(N.copy(w.pt),G1.flat&&e==="name")N.y=H.height(N.x,N.z)+0.5;if(N.project(C),N.z<-1||N.z>1||Math.abs(N.x)>1||N.y<-1||!A1&&N.y>1)return;let D1=e==="minor";if(D1)e="name";let S1=D1?s1?10:12:e==="name"?s1?10.5:13:e==="zone"?12:6.5,z1=e==="name"?A1?18:6:16,u1=(N.x+1)*L1/2,S=A1?Math.max(40,(1-N.y)*V1/2):(1-N.y)*V1/2,c=(w.name.length*S1+z1)/2;if(u1<c||u1>L1-c||S<23||S>V1-8)return;if(!A1&&y1&&e==="name"&&(S<Math.min(80,V1*0.16)||S>V1-Math.min(95,V1*0.12)))return;let g=D1?6:y1?m:4,f=D1?26:y1?i:25;if(!A1&&(E1.has(w.name)||j.get(w.id)?.some((F1)=>l1.has(F1))||w1.some(([F1,h,B1])=>Math.abs(F1-u1)<B1+c+g&&Math.abs(h-S)<f)))return;let v=G[d1];if(!v)v=document.createElement("button"),v.type="button",v.onpointerdown=Y,v.onclick=(F1)=>{if((!A||F1.detail===0)&&v.dataset.id)D(v.dataset.id)},G.push(v),J.append(v);if(d1++,v.hidden)v.hidden=!1;let K1=e==="name"?"marker"+(w.id===X1?" selected":D1?" minor":""):"height-label "+e;if(v.className!==K1)v.className=K1;if(v.textContent!==w.name)v.textContent=w.name;let Y1=w.title||w.name,_1=w.id||"",j1=e==="name"?0:-1;if(v.title!==Y1)v.title=Y1;if(v.dataset.id!==_1)v.dataset.id=_1;if(v.tabIndex!==j1)v.tabIndex=j1;if(v.style.translate=Math.round(u1)+"px "+Math.round(S)+"px",w1.push([u1,S,c]),e==="name"){if(E1.add(w.name),w.id)l1.add(w.id)}}let R=G1.density!=="none";if(R&&G1.zones)for(let w of G1.zones)K(w,"zone");if(R){let w=E.get(X1),e=G1.focusPin?.id===X1?G1.focusPin.pt:null,A1=w&&G1.top?.(X1);K(w&&e?{...w,pt:e}:w&&A1>w.pt.y-1.3?{...w,pt:w.pt.clone().setY(A1+1.3)}:w,"name",!0)}if(G1.laser)for(let w of a)K(w,"laser");if(G1.contours){for(let w of o)if(w.n%G1.interval===0)K(w,"contour")}let n=X.get(X1)?.bounds||$.get(X1)?.bounds,k=n?(w)=>w.x>n[0]-4&&w.x<n[3]+4&&w.z>n[2]-4&&w.z<n[5]+4:()=>!1,b=F;if(G1.density==="major"){for(let w of x)N.copy(w.pt).project(C),w.distance=N.x**2+N.y**2;b=[...z,...x.sort((w,e)=>w.distance-e.distance)]}let u=Math.max(4,Math.min(10,Math.round(L1*V1/60000)+1));if(R)for(let w of b){if(G1.density==="major"&&E1.size>=u)break;if(!w.known||w.id===X1||k(w.pt)||!w.priority&&(t>680&&w.rank>4||t>350&&w.rank>7))continue;K(w,"name")}if(R&&G1.density==="major"&&t<s){let w=t*1.3,e=G1.center?.x??0,A1=G1.center?.z??0,D1=[];for(let u1 of J1){if(t>260&&u1.weight>0.3||Math.abs(u1.pt.x-e)>w||Math.abs(u1.pt.z-A1)>w||l1.has(u1.id)||u1.id===X1||k(u1.pt))continue;if(N.copy(u1.pt).project(C),Math.abs(N.x)>0.92||Math.abs(N.y)>0.92)continue;D1.push([u1.weight+Math.hypot(N.x,N.y*0.8),u1])}D1.sort((u1,S)=>u1[0]-S[0]);let S1=L1<600?5:9,z1=0;for(let[,u1]of D1){if(z1>=S1)break;let S=d1;if(K(u1.short?{...u1,name:u1.short}:u1,"minor"),d1>S)z1++}}for(let w=d1;w<G.length;w++)if(!G[w].hidden)G[w].hidden=!0}return{render:p,anchor:W}}import{Controls as w6,MOUSE as G3,Quaternion as P5,Spherical as F5,TOUCH as W3,Vector2 as g8,Vector3 as y8,Plane as g6,Ray as b6,MathUtils as v6}from"three";var O5={type:"change"},Q0={type:"start"},R5={type:"end"},w3=new b6,C5=new g6,x6=Math.cos(70*v6.DEG2RAD),c2=new y8,G8=2*Math.PI,R2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},X0=0.000001;class K0 extends w6{constructor($,X=null){super($,X);if(this.state=R2.NONE,this.enabled=!0,this.target=new y8,this.cursor=new y8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:G3.ROTATE,MIDDLE:G3.DOLLY,RIGHT:G3.PAN},this.touches={ONE:W3.ROTATE,TWO:W3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new y8,this._lastQuaternion=new P5,this._lastTargetPosition=new y8,this._quat=new P5().setFromUnitVectors($.up,new y8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new F5,this._sphericalDelta=new F5,this._scale=1,this._panOffset=new y8,this._rotateStart=new g8,this._rotateEnd=new g8,this._rotateDelta=new g8,this._panStart=new g8,this._panEnd=new g8,this._panDelta=new g8,this._dollyStart=new g8,this._dollyEnd=new g8,this._dollyDelta=new g8,this._dollyDirection=new y8,this._mouse=new g8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=y6.bind(this),this._onPointerDown=f6.bind(this),this._onPointerUp=u6.bind(this),this._onContextMenu=n6.bind(this),this._onMouseWheel=m6.bind(this),this._onKeyDown=c6.bind(this),this._onTouchStart=d6.bind(this),this._onTouchMove=l6.bind(this),this._onMouseDown=h6.bind(this),this._onMouseMove=p6.bind(this),this._interceptControlDown=o6.bind(this),this._interceptControlUp=i6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(O5),this.update(),this.state=R2.NONE}update($=null){let X=this.object.position;if(c2.copy(X).sub(this.target),c2.applyQuaternion(this._quat),this._spherical.setFromVector3(c2),this.autoRotate&&this.state===R2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let Q=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(Q)&&isFinite(H)){if(Q<-Math.PI)Q+=G8;else if(Q>Math.PI)Q-=G8;if(H<-Math.PI)H+=G8;else if(H>Math.PI)H-=G8;if(Q<=H)this._spherical.theta=Math.max(Q,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(Q+H)/2?Math.max(Q,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let D=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),D=J!=this._spherical.radius}if(c2.setFromSpherical(this._spherical),c2.applyQuaternion(this._quatInverse),X.copy(this.target).add(c2),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let A=c2.length();J=this._clampDistance(A*this._scale);let B=A-J;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),D=!!B}else if(this.object.isOrthographicCamera){let A=new y8(this._mouse.x,this._mouse.y,0);A.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),D=B!==this.object.zoom;let G=new y8(this._mouse.x,this._mouse.y,0);G.unproject(this.object),this.object.position.sub(G).add(A),this.object.updateMatrixWorld(),J=c2.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(w3.origin.copy(this.object.position),w3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(w3.direction))<x6)this.object.lookAt(this.target);else C5.setFromNormalAndCoplanarPoint(this.object.up,this.target),w3.intersectPlane(C5,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),D=!0}if(this._scale=1,this._performCursorZoom=!1,D||this._lastPosition.distanceToSquared(this.object.position)>X0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>X0||this._lastTargetPosition.distanceToSquared(this.target)>X0)return this.dispatchEvent(O5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return G8/60*this.autoRotateSpeed*$;else return G8/60/60*this.autoRotateSpeed}_getZoomScale($){let X=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*X)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,X){c2.setFromMatrixColumn(X,0),c2.multiplyScalar(-$),this._panOffset.add(c2)}_panUp($,X){if(this.screenSpacePanning===!0)c2.setFromMatrixColumn(X,1);else c2.setFromMatrixColumn(X,0),c2.crossVectors(this.object.up,c2);c2.multiplyScalar($),this._panOffset.add(c2)}_pan($,X){let Q=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;c2.copy(H).sub(this.target);let D=c2.length();D*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*D/Q.clientHeight,this.object.matrix),this._panUp(2*X*D/Q.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/Q.clientWidth,this.object.matrix),this._panUp(X*(this.object.top-this.object.bottom)/this.object.zoom/Q.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,X){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let Q=this.domElement.getBoundingClientRect(),H=$-Q.left,D=X-Q.top,J=Q.width,A=Q.height;this._mouse.x=H/J*2-1,this._mouse.y=-(D/A)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(G8*this._rotateDelta.x/X.clientHeight),this._rotateUp(G8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let X=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);X=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);X=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);X=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-G8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);X=!0;break}if(X)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),H=0.5*($.pageY+X.y);this._rotateStart.set(Q,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),H=0.5*($.pageY+X.y);this._panStart.set(Q,H)}}_handleTouchStartDolly($){let X=this._getSecondPointerPosition($),Q=$.pageX-X.x,H=$.pageY-X.y,D=Math.sqrt(Q*Q+H*H);this._dollyStart.set(0,D)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let Q=this._getSecondPointerPosition($),H=0.5*($.pageX+Q.x),D=0.5*($.pageY+Q.y);this._rotateEnd.set(H,D)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let X=this.domElement;this._rotateLeft(G8*this._rotateDelta.x/X.clientHeight),this._rotateUp(G8*this._rotateDelta.y/X.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),Q=0.5*($.pageX+X.x),H=0.5*($.pageY+X.y);this._panEnd.set(Q,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let X=this._getSecondPointerPosition($),Q=$.pageX-X.x,H=$.pageY-X.y,D=Math.sqrt(Q*Q+H*H);this._dollyEnd.set(0,D),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+X.x)*0.5,A=($.pageY+X.y)*0.5;this._updateZoomParameters(J,A)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId){this._pointers.splice(X,1);return}}_isTrackingPointer($){for(let X=0;X<this._pointers.length;X++)if(this._pointers[X]==$.pointerId)return!0;return!1}_trackPointer($){let X=this._pointerPositions[$.pointerId];if(X===void 0)X=new g8,this._pointerPositions[$.pointerId]=X;X.set($.pageX,$.pageY)}_getSecondPointerPosition($){let X=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[X]}_customWheelEvent($){let X=$.deltaMode,Q={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(X){case 1:Q.deltaY*=16;break;case 2:Q.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)Q.deltaY*=10;return Q}}function f6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function y6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function u6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(R5),this.state=R2.NONE;break;case 1:let X=this._pointers[0],Q=this._pointerPositions[X];this._onTouchStart({pointerId:X,pageX:Q.x,pageY:Q.y});break}}function h6($){let X;switch($.button){case 0:X=this.mouseButtons.LEFT;break;case 1:X=this.mouseButtons.MIDDLE;break;case 2:X=this.mouseButtons.RIGHT;break;default:X=-1}switch(X){case G3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=R2.DOLLY;break;case G3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=R2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=R2.ROTATE}break;case G3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=R2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=R2.PAN}break;default:this.state=R2.NONE}if(this.state!==R2.NONE)this.dispatchEvent(Q0)}function p6($){switch(this.state){case R2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case R2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case R2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function m6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==R2.NONE)return;$.preventDefault(),this.dispatchEvent(Q0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(R5)}function c6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function d6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case W3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=R2.TOUCH_ROTATE;break;case W3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=R2.TOUCH_PAN;break;default:this.state=R2.NONE}break;case 2:switch(this.touches.TWO){case W3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=R2.TOUCH_DOLLY_PAN;break;case W3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=R2.TOUCH_DOLLY_ROTATE;break;default:this.state=R2.NONE}break;default:this.state=R2.NONE}if(this.state!==R2.NONE)this.dispatchEvent(Q0)}function l6($){switch(this._trackPointer($),this.state){case R2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case R2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case R2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case R2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=R2.NONE}}function n6($){if(this.enabled===!1)return;$.preventDefault()}function o6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function i6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as N1 from"three";import*as K8 from"three";function q5($,X,Q,H,D){let J=!1,A=null,B=0,G=new K8.Box3;for(let N of X.models)if(N.signs)G.expandByPoint(new K8.Vector3(...N.bounds.slice(0,3))),G.expandByPoint(new K8.Vector3(...N.bounds.slice(3)));return function(V){let Y=X.signTexture;if(!Y||A||J||Date.now()<B||!V.intersectsBox(G))return;J=!0,i2(Q+Y.file+"?v="+X.geometryRevision,{priority:"low"}).then((M)=>{M.anisotropy=8;let W=[],U=[];for(let j of X.models){let L=j.signs;if(!L)continue;for(let _=0;_<L.length;_+=5){for(let q=0;q<3;q++)W.push(j.origin[q]+L[_+q]/64);U.push(L[_+3]/(16*Y.size[0]),L[_+4]/(16*Y.size[1]))}}let P=new K8.BufferGeometry;P.setAttribute("position",new K8.Float32BufferAttribute(W,3)),P.setAttribute("uv",new K8.Float32BufferAttribute(U,2));let E=new K8.ShaderMaterial({uniforms:{...H,lettering:{value:M}},side:K8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${o2}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});A=new K8.Mesh(P,E),x8(A,()=>{$.add(A),D()})},()=>{J=!1,B=Date.now()+5000})}}function T5($,X,Q,H,D){let J=null,A=null,B=null,G,N=[],V=new Map;function Y(U){for(let P of U)H(P)}function M(){clearTimeout(G),B?.terminate(),B=null,Y(N),N=[]}function W(U){if(U!==null&&Date.now()<(V.get(U)||0))U=null;if(U===A)return;if(M(),A=U,J)Y(J.meshes),J=null;if(U===null)return;G=setTimeout(()=>{let P=$[U],E=P.parts,j=0;B=new Worker("orbit-worker.js");let L=()=>{V.set(U,Date.now()+30000),M(),A=null,D()};function _(){let[q,F]=E[j];B.postMessage({key:U,url:"art/3d/parts/"+P.file+"-"+q+".bin.gz"+X,roofs:!0,groups:[[{index:U,origin:P.origin,offset:0,count:F,retint:P.retint}]]})}B.onerror=L,B.onmessage=({data:q})=>{if(q.error){L();return}if(q.batch){let F=Q(q.batch);F.visible=!1,N.push(F)}if(q.done&&++j===E.length){J={index:U,meshes:N},N=[],B.terminate(),B=null;for(let F of J.meshes)F.visible=!0;D()}else if(q.done)_()},_()},180)}return{update:W,showing:(U)=>J?.index===U,requested:()=>A,meshes:()=>J?.meshes||[]}}import*as O8 from"three";var S5={},Y0=6,j5=14;function g3(){return 0}function B0($){let X=(Q)=>{let H=g3(Q)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};X(u2.tier),s2(X)}function s6($,X){let Q=S5[X.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*Y0*4);for(let[J,A]of $.entries()){let B=Q[A.id];if(!B)continue;let G=J*Y0*4,N=B.ent||[],V=N[0]||[0,0,-1,0],Y=N[1]||[0,0,-1,0];H.set([A.bounds[1],B.fh,B.g,B.st],G),H.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],G+4),H.set([B.w[0],B.w[1],B.w[2],B.w[3]],G+8),H.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],G+12),H.set([B.pz,V[0],V[1],V[2]*8+V[3]],G+16);let M=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;H.set([Y[0],Y[1],Y[2]*8+Y[3],M],G+20)}let D=new O8.DataTexture(H,Y0,$.length,O8.RGBAFormat,O8.FloatType);return D.needsUpdate=!0,D}function z5($,X){let Q={facadeTex:{value:s6($,X)},facadeLevel:{value:g3(u2.tier)}};return s2((H)=>{Q.facadeLevel.value=g3(H)}),Q}var k5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,w5=`
flat varying float fOwner;
uniform sampler2D facadeTex;
uniform float facadeLevel;
vec4 fA,fB,fC,fD,fE,fF;
float facadeHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// Antialiased box coverage: 1 inside the rectangle, soft edges one footprint wide.
float facadeBox(vec2 d,vec2 hs,float aa){
  vec2 c=smoothstep(hs+aa,hs-aa,abs(d));
  return c.x*c.y;
}
struct Facade{vec3 rgb;float glass;float lit;float door;};
// paint = original voxel colour, rgb = colour after grain/micro detail.
Facade facadeShade(vec3 paint,vec3 rgb,vec3 world,vec3 n,float sw,float footprint){
  Facade f;f.rgb=rgb;f.glass=0.;f.lit=-1.;f.door=0.;
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${j5}.)return f;
  int row=int(fOwner+.5);
  fA=texelFetch(facadeTex,ivec2(0,row),0);
  if(fA.w<.5)return f;
  fB=texelFetch(facadeTex,ivec2(1,row),0);fC=texelFetch(facadeTex,ivec2(2,row),0);
  fD=texelFetch(facadeTex,ivec2(3,row),0);fE=texelFetch(facadeTex,ivec2(4,row),0);
  fF=texelFetch(facadeTex,ivec2(5,row),0);
  vec3 a=abs(n);
  bool xFace=a.x>a.z;
  float u=xFace?world.z:world.x;
  float phase=xFace?fE.x:fD.w;
  float v=world.y-fA.x;
  float ground=fA.z,storeyH=fA.y,storeys=fA.w;
  float bay=fC.x,winW=fC.y,winH=fC.z,sill=fC.w;
  int style=int(mod(fB.w+.5,16.));
  // Flat repaint keeps half the material grain so rendered walls do not look quilted.
  vec3 wall=fB.rgb+(rgb-paint)*.5;
  bool flatWall=fB.w>=16.||sw==12.||sw==13.;
  if(!flatWall)wall=rgb;
  if(style==5)wall=mix(wall,fB.rgb,.5);
  if(fF.w>0.){
    float packed=floor(fF.w/4.),baseStoreys=fF.w-packed*4.;
    vec3 baseRGB=vec3(floor(packed/1024.),floor(mod(packed,1024.)/32.),mod(packed,32.))/31.;
    if(v<fA.z+(baseStoreys-1.)*fA.y-.02)wall=baseRGB+(rgb-paint)*.5;
  }
  // Grid fade: once the window is a couple of pixels wide draw the average instead.
  float fade=1.-smoothstep(winW*.18,winW*.55,footprint);
  if(fade<=0.){
    float cover=winW*min(winH,storeyH-.6)/(bay*storeyH);
    f.rgb=mix(wall,fB.rgb*.55,cover*.9);f.glass=cover*.6;return f;
  }
  float aa=max(footprint*.8,.01);
  // Storey index: a taller ground storey, then regular floors, parapet above the last.
  float fi=v<ground?0.:1.+floor((v-ground)/storeyH);
  float sBase=fi<.5?0.:ground+(fi-1.)*storeyH;
  float sH=fi<.5?ground:storeyH;
  float dv=v-sBase;
  float ci=floor((u-phase)/bay+.5);
  float du=u-phase-ci*bay;
  bool parapet=fi>=storeys-.5 && v>sBase+sH-.05 || v>ground+storeyH*(storeys-1.)+.02;
  // Entrances: a door replaces the ground-floor window on the matching wall.
  float dir=xFace?(n.x>0.?0.:1.):(n.z>0.?3.:4.);
  float doorMask=0.,doorHalf=0.,doorU=0.;
  for(int k=0;k<2;k++){
    vec4 e=k==0?vec4(fE.yzw,0.):vec4(fF.xyz,0.);
    float code=e.z;if(code<0.)continue;
    float edir=floor(code/8.),ew=code-edir*8.;
    if(abs(edir-dir)>.5)continue;
    float eu=xFace?e.y:e.x;
    float m=facadeBox(vec2(u-eu,v-1.4),vec2(ew*.5,1.4),aa);
    if(m>doorMask){doorMask=m;doorHalf=ew*.5;doorU=eu;}
    float beside=facadeBox(vec2(u-eu,v-1.6),vec2(ew*.5+.9,1.8),aa);
    if(beside>0.&&fi<.5)du=99.;      // no window right beside the door
  }
  vec3 frame=fD.rgb;
  vec3 col=wall;
  // Ground-floor base course: stone plinth or darker band under the first windows.
  if(v<.55 && style!=1)col=mix(col,col*vec3(.78,.78,.80),facadeBox(vec2(0.,v-.275),vec2(99.,.275),aa));
  if(!parapet){
    float wH=fi<.5?min(winH*1.25,sH-sill-.5):min(winH,sH-sill-.3);
    float wW=winW;
    if(style==5){wW=bay-.28;}                  // curtain wall: glazing band between slim piers
    vec2 d=vec2(du,dv-sill-wH*.5);
    vec2 hs=vec2(wW*.5,wH*.5);
    float opening=facadeBox(d,hs,aa);
    if(opening>0.){
      // Window surround / sill: white or red reveal for the brick styles.
      float surround=facadeBox(d,hs+.13,aa)-opening;
      float inner=facadeBox(d,hs-.07,aa);
      vec3 glassBase=mix(vec3(.30,.36,.40),vec3(.40,.46,.50),facadeHash(vec2(ci,fi)+fA.xy));
      float h=facadeHash(vec2(ci*3.1,fi*7.7)+fB.xy);
      vec3 room=glassBase;
      if(facadeLevel>1.5){
        // Curtains and blinds behind some of the glass.
        float curtain=step(.80,h);
        float blind=step(.93,h);
        float drop=smoothstep(-.1,.1,(d.y+hs.y)-(wH*(.35+.5*fract(h*13.))));
        room=mix(room,vec3(.62,.58,.52),curtain*(1.-drop)*.6);
        // Slats only while they resolve; further out a blind is a flat pale panel.
        float slats=mix(.5,.5+.5*sin(d.y*62.),1.-smoothstep(.02,.05,footprint));
        room=mix(room,mix(vec3(.56,.55,.52),vec3(.70,.69,.66),slats),blind*.7);
        // Mullions: a centre post on paired leaves, a transom on tall openings.
        float mull=0.;
        if(wW>1.15)mull=max(mull,facadeBox(vec2(d.x,0.),vec2(.035,99.),aa));
        if(style==5)mull=max(mull,facadeBox(vec2(fract(d.x/1.4+.5)-.5,0.)*vec2(1.4,1.),vec2(.03,99.),aa));
        if(wH>(style==1?1.45:1.7))mull=max(mull,facadeBox(vec2(0.,d.y-hs.y*.3),vec2(99.,.035),aa));
        room=mix(room,frame,mull*inner);
      }
      vec3 win=mix(frame,room,inner);
      col=mix(col,win,opening);
      f.glass=inner*(1.-((facadeLevel>1.5&&h>.93)?.6:0.));
      f.lit=step(.42,facadeHash(vec2(ci*5.3,fi*2.9)+fB.zw));
      if(facadeLevel>1.5&&(style==1||style==2||style==6))col=mix(col,frame*(style==1?.85:1.),surround*.9);
    }
    // Sill ledge with its shadow line, and storey bands; the low tier skips both.
    if(facadeLevel>1.5){
      float ledge=facadeBox(vec2(du,dv-sill+.06),vec2(wW*.5+.12,.06),aa);
      float ledgeShade=facadeBox(vec2(du,dv-sill-.08),vec2(wW*.5+.12,.05),aa);
      if(style!=5){col=mix(col,mix(frame,wall,.45)*1.04,ledge*.65);col=mix(col,col*.88,ledgeShade*(1.-opening));}
      // Storey bands for 1990s tile and office blocks.
      if((style==4||style==7)&&fi>.5)col=mix(col,col*.90,facadeBox(vec2(0.,dv-.12),vec2(99.,.12),aa));
    }
  }
  if(doorMask>0.){
    float dframe=facadeBox(vec2(u-doorU,v-1.4),vec2(doorHalf-.09,1.33),aa);
    vec3 leaf=style==1||style==3?vec3(.36,.24,.16):vec3(.25,.29,.32);
    vec3 door=mix(frame*.8,leaf,dframe);
    if(facadeLevel>1.5 && doorHalf>1.3)door=mix(door,frame*.8,facadeBox(vec2(u-doorU,0.),vec2(.03,99.),aa)*dframe);
    col=mix(col,door,doorMask);
    f.glass=max(f.glass,dframe*doorMask*(style==1||style==3?0.:.9));
    f.door=doorMask;f.lit=max(f.lit,doorMask);
  }
  f.rgb=mix(wall,col,fade);
  f.glass*=fade;
  return f;
}
// Glass after lighting: sky reflection by Fresnel, a sun glint, and warm rooms at night.
vec3 facadeGlass(vec3 lit,vec3 world,vec3 n,Facade f,vec3 sky,vec3 beam,vec3 sun,float dark,float physical){
  if(f.glass<=0.001)return lit;
  vec3 view=normalize(cameraPosition-world);
  float fres=.05+.40*pow(1.-max(dot(n,view),0.),3.);
  vec3 reflection=sky*(.55+.45*max(0.,n.y+.4))*(1.-dark*.8);
  vec3 halfVec=normalize(sun+view);
  reflection+=beam*pow(max(0.,dot(n,halfVec)),40.)*.6*(1.-dark);
  vec3 colour=mix(lit,reflection,fres*f.glass*physical);
  if(dark>0.&&f.lit>=0.){
    vec3 warm=mix(vec3(.66,.44,.22),vec3(.56,.52,.40),facadeHash(world.xz));
    colour+=f.glass*dark*(f.lit*.9+.08)*warm;
  }
  return colour;
}`;function g5($,X,Q){let D=(S5[Q.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!D||!D.ent||g3(u2.tier)===0)return null;let J=[],A=[],B=[0.8,0.79,0.76],G=[0.7,0.69,0.66];function N(Y,M,W,U,P,E,j){let L=[[Y,M,W],[U,M,W],[U,P,W],[Y,P,W],[Y,M,E],[U,M,E],[U,P,E],[Y,P,E]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[q,F,z,T]of _)for(let x of[q,F,z,q,z,T])J.push(...L[x]),A.push(j[0]*255,j[1]*255,j[2]*255,j5)}for(let[Y,M,W,U]of D.ent){let T=function(x,s,$1,J1,o,a,p){let C=[Y+j*x+P*$1,Y+j*s+P*$1,Y+j*s+P*J1,Y+j*x+P*J1],Q1=[M+L*x+E*$1,M+L*s+E*$1,M+L*s+E*J1,M+L*x+E*J1];N(Math.min(...C),o,Math.min(...Q1),Math.max(...C),a,Math.max(...Q1),p)},P=W===0?1:W===1?-1:0,E=W===3?1:W===4?-1:0,j=E,L=-P,_=$.bounds[1],q=U/2+0.7,F=U>3?2.2:1.6,z=Math.min(D.g-0.25,3.05);if(T(-q,q,-0.4,F,_+z-0.22,_+z,B),U>3)T(-q+0.15,-q+0.4,F-0.35,F-0.1,_,_+z-0.22,G),T(q-0.4,q-0.15,F-0.35,F-0.1,_,_+z-0.22,G);for(let x=0;x<3;x++)T(-q+0.2-x*0.12,q-0.2+x*0.12,-0.3,0.5+(x+1)*0.32,_-0.02,_+0.38-x*0.12,G)}let V=new O8.BufferGeometry;return V.setAttribute("position",new O8.BufferAttribute(new Float32Array(J),3)),V.setAttribute("tint",new O8.BufferAttribute(new Uint8Array(A),4,!0)),V.setAttribute("owner",new O8.BufferAttribute(new Uint16Array(J.length/3).fill(X),1)),V.computeBoundingSphere(),V.computeBoundingBox(),V}import*as C8 from"three";function b5($,X){let Q=1/0,H=1/0,D=1/0,J=-1/0,A=-1/0,B=-1/0;for(let G=0;G<X.length;G+=3){let N=X[G],V=X[G+1],Y=X[G+2];if(N<Q)Q=N;if(N>J)J=N;if(V<H)H=V;if(V>A)A=V;if(Y<D)D=Y;if(Y>B)B=Y}if(!(Q<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new C8.Box3(new C8.Vector3(Q,H,D),new C8.Vector3(J,A,B)),$.boundingSphere=new C8.Sphere(new C8.Vector3((Q+J)/2,(H+A)/2,(D+B)/2),Math.hypot(J-Q,A-H,B-D)/2)}function v5($){let X=1/0,Q=1/0,H=1/0,D=-1/0,J=-1/0,A=-1/0;for(let B=0;B<$.length;B+=3){let G=$[B],N=$[B+1],V=$[B+2];if(G<X)X=G;if(G>D)D=G;if(N<Q)Q=N;if(N>J)J=N;if(V<H)H=V;if(V>A)A=V}return X<=D?new C8.Box3(new C8.Vector3(X,Q,H),new C8.Vector3(D,J,A)):new C8.Box3}import*as p1 from"three";var x5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as v1 from"three";var a6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],t6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],e6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],$7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class M0 extends Error{}var E3=null;function J7(){if(E3)return E3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};E3=class{constructor(Q){this.real=Q,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let X=E3.prototype;for(let Q of e6)if(Q in $)X[Q]=function(...H){this.ops.push(1,Q,H)};for(let Q of a6)if(Q in $)X[Q]=function(...H){if(this.ops.push(1,Q,H),this.mirror[Q](...H),Q==="save")this.stack.push({...this.state});else if(Q==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let Q of t6)if(Q in $)X[Q]=function(...H){return this.real[Q](...H)};for(let Q of $7)if(Q in $)Object.defineProperty(X,Q,{get(){return Q in this.state?this.state[Q]:this.real[Q]},set(H){this.state[Q]=H,this.ops.push(0,Q,H)}});for(let Q of Object.getOwnPropertyNames($))if(!(Q in X)&&typeof Object.getOwnPropertyDescriptor($,Q).value==="function")X[Q]=()=>{throw new M0(Q)};return E3}var b3=null;function f5($,X,Q){let H=J7();if(!b3){let J=document.createElement("canvas");J.width=J.height=1,b3=J.getContext("2d")}b3.setTransform($.getTransform());let D=new H($);D.mirror=b3;try{X(D,...Q)}catch(J){if(J instanceof M0)return null;throw J}return D.ops}function y5($,X,Q,H){let D=Q;while(D<X.length){let J=Math.min(X.length,D+1536);for(;D<J;D+=3)if(X[D]===0)$[X[D+1]]=X[D+2];else $[X[D+1]](...X[D+2]);if(performance.now()>=H)break}return D}var X3=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-sf2ccrvj.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-p3y53xcv.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-7p44wkhd.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-3bh8vqyc.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-tfsw0eb7.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-cv3y03m0.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-z7j7z06b.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-y0y0yecw.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-q75h152h.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-148t5kf6.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-d0v01s9r.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-cp9dty0c.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-4gvxs4t7.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-2j6yw9sg.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-4qbc32rf.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-1vx2tna0.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-d8g8ccg1.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-xymxtsz2.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-ftdmf5kx.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-2c5gwqfs.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-ra1fpxd0.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-453mk0t1.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-q1g080wd.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-78qa7zt9.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-d6r96p2y.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-k6mjtpgy.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-09x893wt.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-88z76v0j.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-nsp93q0e.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-h744zp48.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-r2dcd0ty.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-wtr62acr.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-wxdw4td9.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-681hxpgp.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-6v30xsjp.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-z9vt3n54.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-v6m4vxpv.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-r9sbdx7v.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-raexwqv9.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-gc3z81qg.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-s3s2v9ze.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-nd62mkmw.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-sqp91fyc.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x1bhpn4r.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-vm9nw4dp.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],H0=[8000,20000,40000],h5=[[453.4,134.8,7]];function V0($){let X=X3.find((Q)=>Q.view&&(Q.replaces.includes($)||Q.place===$||Q.clip?.model===$));return X?{tilt:25,...X.view}:null}function u5($={}){let X={...I1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new v1.Vector3(...m5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new v1.Vector2(0,1)},flood:{value:new v1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},Q={};if($.flat)Q.FLAT=1;if($.batch)Q.BATCH=1;if($.vine)Q.VINE=1;if($.lawn)Q.LAWN=1;if($.roofTiles)Q.ROOF_TILES=1;return new v1.ShaderMaterial({uniforms:X,vertexColors:!0,side:$.side??v1.FrontSide,defines:Q,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide;
      #endif
      void main(){
        #ifdef BATCH
        // 1: the entry is shown up close (culled); between 0 and 1 it is cross-fading (dither).
        vHide=texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r;
        if(vHide>.998){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${o2}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;
      #ifdef BATCH
      varying float vHide;
      #endif
      // Ordered 4 × 4 dither rank (the voxel buildings' near/far fade uses the same pattern).
      float fadeRank(){return fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);}
      void main(){
        // The fade decides here but discards at the end: flat normals come from screen-space
        // derivatives, which are undefined beside fragments that already discarded (the shaded
        // half of the dither then rendered black).
        #ifdef BATCH
        bool fadeCut=vHide>.002 && fadeRank()<vHide;
        #else
        bool fadeCut=(landmarkFade.x>0. || landmarkFade.y<1.) && (fadeRank()<landmarkFade.x || fadeRank()>=landmarkFade.y);
        #endif
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifndef BATCH
        // Untextured glass parts (dark blue-grey vertex colour: classical GLASS #394a52, 学堂 #30363a)
        // light up like painted glass; neutral grey brick and stone never match.
        float glassy=hasMap<.5?smoothstep(.015,.04,ink.b-ink.r)*(1.-smoothstep(.28,.38,dot(ink,vec3(.3,.59,.11)))):0.;
        #endif
        #ifndef ROOF_TILES
        if(hasMap>.5){vec4 t=texture2D(map,vUv);if(alphaCut>0. && t.a<alphaCut)discard;ink*=t.rgb;lit=1.-t.a;}
        #endif
        #ifdef LAWN
        // Turf and earth mounds (opts.lawn): green parts take the campus lawns' seasons
        // (orbit-geography.js meadow tint): lime in spring, warm in autumn, dry straw in winter.
        if(envPhysical>.5 && ink.g>ink.r+.04 && ink.g>ink.b+.04){
          vec3 meadow=ink*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
          meadow=mix(meadow,ink*vec3(1.19,.99,.79),envPhenology.z);
          ink=mix(meadow,vec3(.68,.64,.50)*(.82+.20*ink.g),envPhenology.w*.72);
        }
        #endif
        #ifdef VINE
        // Deciduous climbers (opts.vine): leaf-green parts (g clearly above r and b) and wisteria
        // purple parts (b above g, r above g) follow the shared phenology. Bloom when the leaf-out
        // is nearly done while the spring flush is still on: ≈ 20 Apr – 10 May in Beijing.
        // Leaves May–Oct, yellow in autumn; bare otherwise. Other colours (posts, trellis) stay.
        {
          float x=envPhenology.x,bloom=smoothstep(.85,.97,x)*smoothstep(.12,.25,envPhenology.y),leaf=envPhenology.z>.05?smoothstep(.40,.50,x):smoothstep(.93,.99,x);   // autumn: hold until ≈ 1 Nov
          bool green=ink.g>ink.r+.04 && ink.g>ink.b+.04,purple=ink.b>ink.g+.04 && ink.r>ink.g;
          if(purple && bloom<.5){
            if(leaf<.5 || dot(ink,vec3(.3,.59,.11))>.6)discard;   // racemes (pale) go with the bloom
            ink=vec3(.36,.50,.23);green=true;
          }
          if(green){if(leaf<.5)discard;ink=mix(ink,vec3(.60,.55,.29),.85*envPhenology.z);}
        }
        #endif
        #ifdef FLAT
        // The derivative normal's sign follows the triangle's screen orientation, not the face; a
        // visible face always looks at the camera, so point it against the view direction (六教's
        // walls lit as if facing away: critique 6 #12).
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));if(dot(n,envEye)>0.)n=-n;
        #else
        vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
        #endif
        #ifdef ROOF_TILES
        // Grey 筒瓦 roofs (opts.roofTiles; uv = tile pitches across, v = map units of 4 courses up
        // from the eave, see timber.roof). The map gives the 瓦当/滴水 eave course and the roof's own
        // tone; the courses above are drawn here so they run unbroken from eave to ridge (repeating
        // the map put a dark eave band across the slope every fourth course), as rounded barrels
        // whose normals turn with the sun, dark 板瓦 troughs between them and a faint lap shadow
        // per tile. The relief fades out while a barrel pitch still spans ~2 px; rain streaks down
        // the slope, sooty lower courses and per-tile tone keep a far roof from reading as one
        // flat grey sheet (photographed 燕园 / 工字厅 roofs).
        {
          float rows=vUv.y*4.;
          vec2 g1=dFdx(vUv),g2=dFdy(vUv);
          float fu=length(vec2(g1.x,g2.x)),fv=length(vec2(g1.y,g2.y))*4.;
          vec3 mean=textureLod(map,vec2(.5),12.).rgb,eave=texture2D(map,vec2(vUv.x,1.-vUv.y)).rgb;
          // Screen derivatives outside the branches (undefined in non-uniform control flow).
          vec3 dp1=dFdx(world),dp2=dFdy(world);
          if(rows<.5){
            ink*=eave;
          }else{
            float k=1.-smoothstep(.30,.55,fu),kv=1.-smoothstep(.25,.5,fv);
            float x=fract(vUv.x),course=rows-.5,rowf=fract(course);
            bool barrel=x<.72;
            float s=clamp(x/.72*2.-1.,-1.,1.),t=(x-.72)/.28*2.-1.;
            float tilt=barrel?s*.85:-t*.35;
            float ao=barrel?1.-.30*s*s*s*s:.70+.10*(1.-t*t);
            float lap=barrel?smoothstep(.84,.97,rowf)*.24*kv:0.;
            float relief=mix(1.,(barrel?1.12:.76)*ao*(1.-lap),k);
            float kTile=1.-smoothstep(.45,.9,max(fu,fv*.6));
            float tone=(grainNoise(vec2(floor(vUv.x),floor(course))+fract(groundLevel*.37)*50.)-.5)*.10*kTile;
            float streak=softNoise(vec2(vUv.x*.45,course*.035)+fract(groundLevel*.37)*50.)*.65+softNoise(vec2(vUv.x*.13,course*.012)+3.)*.35;
            float patchy=softNoise(world.xz*.11+7.);
            float grime=.12*exp(-course*.16);
            ink*=mean*relief*(1.+tone+(streak-.5)*.30+(patchy-.5)*.08)*(1.-grime);
            ink*=mix(vec3(1.),vec3(1.03,1.,.93),smoothstep(.58,.85,streak)*.7);
            if(k>0.){
              vec3 p2=cross(dp2,n),p1=cross(n,dp1);
              vec3 gu=(p2*g1.x+p1*g2.x)*sign(dot(dp1,p2));
              if(dot(gu,gu)>1e-12)n=normalize(n+normalize(gu)*tilt*k);
            }
          }
        }
        #endif
        #ifndef BATCH
        // Plain (untextured) grey flat parts: roofs above the base take the shared membrane, parts at
        // the base the granite plaza grid, in the landmark's own frame
        // (orbit-shadow.js roofDetail / plazaDetail; critique 8 #1, #10).
        // Membrane decks already textured by lib/roof.js take the stains only.
        if(hasMap>.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3 && world.y-groundLevel>2.5)
          ink=roofStains(ink,vLocal.xz,max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),fract(groundLevel*.37)*50.);
        if(hasMap<.5 && glassy<.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3){
          float chroma=max(max(ink.r,ink.g),ink.b)-min(min(ink.r,ink.g),ink.b),l=dot(ink,vec3(.3,.59,.11));
          float px=max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),above=world.y-groundLevel;
          if(above>2.5 && chroma<.045 && l>.2 && l<.86)ink=roofDetail(ink,vLocal.xz,px,fract(groundLevel*.37)*50.);
          else if(above>-1. && above<.9 && chroma<.16 && l>.25 && l<.92)ink=plazaDetail(ink,vLocal.xz,px);
        }
        #endif
        // Snow on roofs, eaves and ledges above the base (orbit-shadow.js roofSnow); the far batch
        // (no base level) takes it on every upward face, which from there are roofs.
        if(envWeather.z>0. && (groundLevel<-1e3 || world.y-groundLevel>.6)){
          float lid=roofSnow(n,world.xz);
          #ifndef BATCH
          lid*=1.-glassy*.6;
          #endif
          ink=mix(ink,ROOF_SNOW,lid);
        }
        // sceneLight() with the material's own fill term; normal + sunward offset against self-shadow acne.
        vec3 c=surfaceLightFill(ink,world+n*.14+envSun*.4,n,snowCover,wetness,.12,.86,.02,fillAmount,false);
        #ifndef BATCH
        // Night: the same rooms-on-a-hash window light as the voxel buildings (orbit-scene.js),
        // on painted glass (map alpha < 1, scaled by the module's glow) and untextured glass.
        float pane=max(sqrt(glow)*smoothstep(.04,.30,lit),glassy*(hasMap<.5?1.:0.));
        if(envDark>0. && pane>.001 && abs(n.y)<.4){
          vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
          float occupied=step(.42,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
          float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
          vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
          c+=pane*envDark*mix(occupied,.30,smoothstep(180.,850.,envSpan))*windowLight;
        }
        // Floodlit gates: warm light from ground lamps washes up the walls and columns.
        if(flood.x>0. && envDark>0.){
          float rise=max(0.,world.y-flood.y);
          c+=flood.x*envDark*ink*vec3(1.,.70,.40)*exp(-rise/flood.z)*(abs(n.y)<.5?1.:.35);
        }
        #endif
        c+=vGlow*envDark*vec3(.80,.56,.28);
        if(fadeCut)discard;
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var N0=new WeakMap;function p5($){if(N0.has($))return N0.get($);let X=$.image,Q=Math.max(8,Math.min(256,X?.width||0,X?.height||0)),H=()=>[1,1,1,1];try{let D=document.createElement("canvas");D.width=D.height=Q;let J=D.getContext("2d",{willReadFrequently:!0});J.drawImage(X,0,0,Q,Q);let A=J.getImageData(0,0,Q,Q).data,B=new Float64Array((Q+1)*(Q+1)*4);for(let V=0;V<Q;V++)for(let Y=0;Y<Q;Y++)for(let M=0;M<4;M++){let W=((V+1)*(Q+1)+Y+1)*4+M;B[W]=A[(V*Q+Y)*4+M]/255+B[W-4]+B[W-(Q+1)*4]-B[W-(Q+1)*4-4]}let G=(V,Y,M,W,U)=>{let P=(M-V)*(W-Y);for(let E=0;E<4;E++)U[E]+=B[(W*(Q+1)+M)*4+E]-B[(Y*(Q+1)+M)*4+E]-B[(W*(Q+1)+V)*4+E]+B[(Y*(Q+1)+V)*4+E];return P},N=(V,Y)=>{if(Y-V>=1)return[[0,Q]];let M=V-Math.floor(V),W=M+(Y-V),U=Math.floor(M*Q),P=Math.max(U+1,Math.ceil(W*Q));return P<=Q?[[U,P]]:[[U,Q],[0,P-Q]]};H=(V,Y,M,W)=>{let U=[0,0,0,0],P=0;if($.flipY){let E=1-W;W=1-Y,Y=E}for(let[E,j]of N(V,M))for(let[L,_]of N(Y,W))P+=G(E,L,j,_,U);return U.map((E)=>E/Math.max(1,P))}}catch{}return N0.set($,H),H}function Z7($,X){let Q=[],H=[],D=[],J=[];$.updateMatrixWorld(!0);let A=new v1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let G=B.geometry.index?B.geometry.toNonIndexed():B.geometry,N=B.material.uniforms||{},V=G.attributes.position,Y=G.attributes.color,M=G.attributes.uv,W=N.hasMap?.value>0.5?N.map.value:null,U=W?p5(W):null,P=N.tintColor?.value||{x:1,y:1,z:1},E=N.glow?.value||0,j=N.flood?.value;for(let L=0;L+2<V.count;L+=3){let _=[1,1,1,1];if(U&&M){let q=[M.getX(L),M.getX(L+1),M.getX(L+2)],F=[M.getY(L),M.getY(L+1),M.getY(L+2)];_=U(Math.min(...q),Math.min(...F),Math.max(...q)+0.0001,Math.max(...F)+0.0001)}for(let q=L;q<L+3;q++){A.fromBufferAttribute(V,q).applyMatrix4(B.matrixWorld),Q.push(A.x,A.y,A.z);let F=Y?Y.getX(q):1,z=Y?Y.getY(q):1,T=Y?Y.getZ(q):1;H.push(F*P.x*_[0],z*P.y*_[1],T*P.z*_[2]);let x=j?.x>0?j.x*Math.exp(-Math.max(0,A.y-j.y)/j.z)*(0.3*F*P.x*_[0]+0.59*z*P.y*_[1]+0.11*T*P.z*_[2])*1.1:0;D.push(E*(1-_[3])+x),J.push(X)}}}),{pos:Q,col:H,glow:D,slots:J}}function m5($){let X=typeof $==="string"?parseInt($.slice(1),16):$;return[(X>>16&255)/255,(X>>8&255)/255,(X&255)/255]}function X7($,X){let Q=[],H=0;for(let Y of $){let M=Y.geometry;if(M.index)M=M.toNonIndexed();if(Y.matrix)M=M.clone().applyMatrix4(Y.matrix);if(!M.attributes.normal)M.computeVertexNormals();let W=M.attributes.position.array,U=M.attributes.normal.array,P=M.attributes.uv?.array,E=W.length/3;if(Y.uv){let[j,L,_,q]=Y.uv,F=new Float32Array(E*2);for(let z=0;z<E;z++){let T=P?Math.min(1,Math.max(0,P[2*z])):0.5,x=P?Math.min(1,Math.max(0,P[2*z+1])):0.5;F[2*z]=j+T*_,F[2*z+1]=L+(1-x)*q}P=F}Q.push({part:Y,p:W,n:U,uv:P,count:E}),H+=E}let D=new Float32Array(H*3),J=new Float32Array(H*3),A=new Float32Array(H*3),B=new Float32Array(H*2),G=0;for(let{part:Y,p:M,n:W,uv:U,count:P}of Q){if(D.set(M,G*3),J.set(W.length===M.length?W:W.subarray(0,M.length),G*3),Y.colors)A.set(Y.colors.length>P*3?Y.colors.slice(0,P*3):Y.colors,G*3);else{let[E,j,L]=m5(Y.color??16777215);for(let _=G*3,q=(G+P)*3;_<q;_+=3)A[_]=E,A[_+1]=j,A[_+2]=L}if(U)B.set(U.length>P*2?U.subarray(0,P*2):U,G*2);G+=P}let N=new v1.BufferGeometry;N.setAttribute("position",new v1.BufferAttribute(D,3)),N.setAttribute("normal",new v1.BufferAttribute(J,3)),N.setAttribute("color",new v1.BufferAttribute(A,3)),N.setAttribute("uv",new v1.BufferAttribute(B,2)),N.computeBoundingSphere(),N.computeBoundingBox();let V=new v1.Mesh(N,X);return V.layers.enable(2),V}function Q7($){let X=0;return $.traverse((Q)=>{if(Q.isMesh){let H=Q.geometry;X+=(H.index?H.index.count:H.attributes.position.count)/3}}),X}function Z3($){$.traverse((X)=>{if(X.geometry)X.geometry.dispose();let Q=Array.isArray(X.material)?X.material:X.material?[X.material]:[];for(let H of Q){for(let D of Object.keys(H.uniforms||{}))if(D==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function c5($,X,Q,H,D=()=>{}){let J=0,A=()=>{clearTimeout(J),J=setTimeout(D,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let B=new v1.Group;B.name="landmarks",$.add(B);let G=new v1.Frustum,N=new v1.Matrix4,V=[];for(let K of X3){if(!K.load)continue;let R=X.find((e)=>e.campus===K.campus);if(!R)continue;let n=K.replaces.map((e)=>R.models.find((A1)=>A1.id===e)).filter(Boolean);if(K.replaces.length&&!n.length)continue;let k=K.clip&&R.models.find((e)=>e.id===K.clip.model);if(K.clip&&!k)continue;if(k&&!n.length)n.push(k);let b=new v1.Box3;if(n.length&&!K.at)for(let e of n)b.expandByPoint(new v1.Vector3(...e.bounds.slice(0,3))),b.expandByPoint(new v1.Vector3(...e.bounds.slice(3)));else{let[e,A1]=K.at,D1=Q(e,A1),S1=K.radius;b.set(new v1.Vector3(e-S1,D1-1,A1-S1),new v1.Vector3(e+S1,D1+S1*1.5,A1+S1))}let u=n[0],w=u?{origin:u.origin,bounds:u.bounds,ground:u.bounds[1],center:{x:(u.bounds[0]+u.bounds[3])/2,z:(u.bounds[2]+u.bounds[5])/2},size:{x:u.bounds[3]-u.bounds[0],y:u.bounds[4]-u.bounds[1],z:u.bounds[5]-u.bounds[2]}}:{origin:[K.at[0],Q(...K.at),K.at[1]],bounds:b.min.toArray().concat(b.max.toArray()),ground:Q(...K.at),center:{x:K.at[0],z:K.at[1]},size:{x:K.radius*2,y:K.radius*1.5,z:K.radius*2}};V.push({spec:K,region:R,anchor:w,box:b,size:b.getSize(new v1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:V.length,baked:null})}let Y=Math.max(1,V.length),M=new Uint8Array(Y).fill(255),W=new v1.DataTexture(M,Y,1,v1.RedFormat,v1.UnsignedByteType);W.needsUpdate=!0;let U=u5({batch:!0,flat:!0,side:v1.DoubleSide,snow:0.8,wet:0.4,hidden:W,hiddenCount:Y}),P=new Map,E=!1;function j(K,R){return L(K,R?1:0)}function L(K,R){let n=Math.round(R*255);if(M[K.slot]===n)return!1;return M[K.slot]=n,W.needsUpdate=!0,!0}function _(){for(let K of V)if(K.target==="far"&&K.shown!=="far"&&K.shown!==null&&T(K))$1(K,"far")}let q=260,F=new Set,z=0,T=(K)=>{let R=P.get(K.spec.campus);return Boolean(K.baked&&R?.mesh&&!R.dirty&&R.mesh.parent)};function x(K){let R=F.delete(K);K.fade=null;for(let[n,k]of K.built){let b=n===K.shown,u=k.userData.fade?.value;if(k.visible!==b||u&&(u.x!==0||u.y!==1))R=!0;k.visible=b,u?.set(0,1)}return j(K,K.shown!=="far")||R}function s(K){z=0;for(let R of F){let n=R.fade,k=Math.min(1,(K-n.start)/q);if(k>=1){x(R);continue}let b=n.to==="far"?1-k:k;for(let[u,w]of R.built){let e=u===n.to?!0:u===n.from?!1:null;if(w.visible=e!==null,e!==null)w.userData.fade?.value.set(...e===(n.to!=="far")?[0,b]:[b,1])}if(n.to==="far"||n.from==="far")L(R,b);else j(R,!0)}if(H(),F.size)z=requestAnimationFrame(s)}function $1(K,R){let n=K.fade?K.fade.to:K.shown,k=K.fade?x(K):!1,b=R==="far"?T(K):K.built.has(R),u=n!==null&&(n==="far"?T(K):K.built.has(n));if(R==="far"&&!b&&u){if(k)H();return}if(K.shown=R,n===R||!b||!u){if(x(K)||k)H();return}if(K.fade={from:n,to:R,start:performance.now()},F.add(K),!z)z=requestAnimationFrame(s)}function J1(){E=!1;for(let[K,R]of P){if(!R.dirty)continue;R.dirty=!1;let n=V.filter((z1)=>z1.spec.campus===K&&z1.baked),k=n.reduce((z1,u1)=>z1+u1.baked.slots.length,0),b=new Float32Array(k*3),u=new Float32Array(k*3),w=new Float32Array(k),e=new Float32Array(k),A1=0;for(let z1 of n)b.set(z1.baked.pos,A1*3),u.set(z1.baked.col,A1*3),w.set(z1.baked.glow,A1),e.set(z1.baked.slots,A1),A1+=z1.baked.slots.length;let D1=new v1.BufferGeometry;D1.setAttribute("position",new v1.BufferAttribute(b,3)),D1.setAttribute("color",new v1.BufferAttribute(u,3)),D1.setAttribute("glowAmount",new v1.BufferAttribute(w,1)),D1.setAttribute("slot",new v1.BufferAttribute(e,1)),D1.setAttribute("normal",new v1.BufferAttribute(new Float32Array(k*3),3)),D1.setAttribute("uv",new v1.BufferAttribute(new Float32Array(k*2),2));let S1=new v1.Box3;for(let z1 of n)S1.union(z1.baked.box);if(D1.boundingBox=S1,D1.boundingSphere=S1.isEmpty()?new v1.Sphere:S1.getBoundingSphere(new v1.Sphere),R.mesh)R.mesh.geometry.dispose(),R.mesh.geometry=D1;else{R.mesh=new v1.Mesh(D1,U),R.mesh.renderOrder=f8,R.mesh.layers.enable(2),R.mesh.userData.batch=K,R.mesh.frustumCulled=!0;let z1=R.mesh;x8(z1,()=>{B.add(z1),_(),A(),H()})}}_(),A(),H()}function o(K,R){K.baked=Z7(R,K.slot),K.baked.box=v5(K.baked.pos),K.baked.textureSize=P2().textureSize,Z3(R);let n=P.get(K.spec.campus)||{mesh:null,dirty:!1};if(P.set(K.spec.campus,n),n.dirty=!0,!E)E=!0,setTimeout(J1,120)}function a(K,R,n=!1){let b=P2().textureSize,u=[];return u.fade={value:new v1.Vector2(0,1)},{THREE:v1,detail:R,budget:H0[R],anchor:K.anchor,ground:Q,textureSize:b,paints:u,material:(w)=>u5({fade:u.fade,ground:K.anchor.ground,planSide:Math.min(K.anchor.size.x,K.anchor.size.z),...K.spec.floodlit?{flood:{strength:K.spec.floodlit,base:K.anchor.ground,reach:K.spec.floodReach}}:{},...w}),merge:X7,dispose:Z3,canvas(w,e,A1){let D1=Math.min(1,b/Math.max(w,e)),S1=document.createElement("canvas");S1.width=Math.max(1,Math.round(w*D1)),S1.height=Math.max(1,Math.round(e*D1));let z1=S1.getContext("2d",n?{willReadFrequently:!0}:void 0);z1.scale(D1,D1);for(let S of[A1].flat())u.push({c:z1,draw:S,args:[w,e]});let u1=new v1.CanvasTexture(S1);return u.textures=[...u.textures||[],u1],u1.flipY=!1,u1.anisotropy=4,u1.wrapS=u1.wrapT=v1.RepeatWrapping,u1}}}let p=null;function C(K,R,n=!1){let k=n?"far":R,b=P2().textureSize,u=K.prebuilt.get(k);if(u){if(K.prebuilt.delete(k),u.textureSize===b)return u.object;Z3(u.object)}if(p)return null;try{let w=a(K,R,n),e=K.module.build(w);e.userData.fade=w.paints.fade;let A1=Q7(e);if(A1>H0[R])console.warn("Landmark",K.spec.id,"detail",R,"uses",A1,"triangles (budget",H0[R]+")");let D1=[...w.paints];if(n)for(let S1 of w.paints.textures||[])D1.push(()=>p5(S1));if(!D1.length)return e;return p={entry:K,key:k,object:e,steps:D1,textures:w.paints.textures||[],textureSize:b,bake:n},null}catch(w){return console.error("Landmark",K.spec.id,w),K.failed=Date.now()+60000,null}}function Q1(){let K=p,R=performance.now(),n=R+8;try{do{if(K.ops){if(K.at=y5(K.ops.c,K.ops.list,K.at,n),K.at<K.ops.list.length)break;K.ops=null;continue}if(performance.now()>R+3)break;let k=K.steps.shift();if(typeof k==="function"){k();continue}let b=f5(k.c,k.draw,k.args);if(b)K.ops={c:k.c,list:b},K.at=0;else k.draw(k.c,...k.args)}while((K.steps.length||K.ops)&&performance.now()<n)}catch(k){return console.error("Landmark",K.entry.spec.id,k),K.entry.failed=Date.now()+60000,p=null,Z3(K.object),!0}if(K.steps.length||K.ops)return!1;for(let k of K.textures)k.needsUpdate=!0;return p=null,K.entry.prebuilt.set(K.key,{object:K.object,textureSize:K.textureSize}),!0}let t=(K,R,n)=>{let k=P2().textureSize;if(n)return K.baked?.textureSize===k;return(K.pending.get(R)||K.built.get(R))?.userData.textureSize===k};function X1(K,R,n){let k=n?"far":R;if(K.target=k,K.shown===k&&t(K,R,n))return;if(n){if(!t(K,0,!0)){let b=C(K,0,!0);if(!b)return;o(K,b)}$1(K,"far")}else if(!t(K,R,!1)){let b=P2().textureSize,u=C(K,R);if(!u)return;if(u.userData.textureSize=b,u.name=K.spec.id,u.traverse((w)=>{if(w.isMesh){if(!w.userData.noShadow)w.layers.enable(2);if(w.userData.landmark=K,!w.material.transparent)w.renderOrder=f8}}),K.pending.set(R,u),x8(u,()=>{if(K.pending.get(R)!==u){Z3(u);return}K.pending.delete(R);let w=K.built.get(R);if(w){if(K.fade)x(K);B.remove(w),Z3(w)}if(K.built.set(R,u),u.visible=!1,B.add(u),K.target===R){if(w&&K.shown===R)K.shown=null;$1(K,R),G1(K)}A(),H()}),K.shown===null&&!K.baked)return;if(K.shown===null)$1(K,"far")}else $1(K,R);G1(K)}function G1(K){if(K.hidden||K.shown===null)return;K.hidden=!0;for(let R of K.spec.replaces)K.region.architecture.replace(R,!0);if(K.spec.clip){let R=K.anchor.ground;K.clipBoxes??=K.spec.clip.boxes.map(([n,k,b,u,w,e])=>[n,k+R,b,u,w+R,e]),K.region.architecture.clip(K.spec.clip.model,K.clipBoxes,!0)}A()}let L1=new Map,V1=0,y1=!1,w1=globalThis.requestIdleCallback?(K)=>requestIdleCallback(K,{timeout:250}):(K)=>setTimeout(K,30);function E1(){if(V1=0,p){if(Q1()){if(s1)m(...s1)}if(p||L1.size)V1=w1(E1);return}let K=null;for(let[R,n]of L1)if(!K||n.priority>K[1].priority)K=[R,n];if(!K)return;if(y1&&!K[0].prebuilt.has(K[1].far?"far":K[1].detail)&&!t(K[0],K[1].detail,K[1].far)){V1=setTimeout(E1,200);return}if(L1.delete(K[0]),X1(K[0],K[1].detail,K[1].far),L1.size||p)V1=w1(E1)}function l1(K,R,n,k){if(t(K,R,n)){L1.delete(K),X1(K,R,n);return}if(L1.set(K,{detail:R,far:n,priority:k}),!V1)V1=w1(E1)}function d1(K){if(K.shown===null)return;K.target=null;let R=F.delete(K);K.fade=null;for(let n of K.built.values())R||=n.visible,n.visible=!1,n.userData.fade?.value.set(0,1);if(K.baked)R=j(K,!1)||R;if(K.shown=null,R)H()}let s1=null;function m(K,R,n){s1=[K,R,n],N.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),G.setFromProjectionMatrix(N);let k=P2();for(let b of V){if(!G.intersectsBox(b.box)){L1.delete(b),d1(b);continue}let u=b.size*R.clientHeight/n,w=b.target??b.shown,e=w!==null&&w!=="far",A1=u<=(e?110:140),D1=Math.min(k.landmarkDetail,u>(w===2?440:520)?2:u>(e?110:140)?1:0);if(b.module){l1(b,D1,A1,u);continue}if(b.loading||Date.now()<b.failed)continue;b.loading=!0,b.spec.load().then((S1)=>{if(b.module=S1.default,b.loading=!1,s1)m(...s1)}).catch((S1)=>{b.loading=!1,b.failed=Date.now()+30000,console.warn("Landmark module",b.spec.id,S1)})}}s2(()=>{let K=P2();for(let R of V){for(let[n,k]of R.built)if(n>K.landmarkDetail){if(B.remove(k),Z3(k),R.built.delete(n),R.shown===n)R.shown=null}for(let n of R.pending.keys())if(n>K.landmarkDetail)R.pending.delete(n)}if(s1)m(...s1)});let i=new WeakMap;return{update:m,motion(K){y1=K},state(){let K=s1;if(!K)return[];return V.filter((R)=>G.intersectsBox(R.box)).map((R)=>({id:R.spec.id,shown:R.shown,pixels:Math.round(R.size*K[1].clientHeight/K[2]),queued:L1.has(R),built:[...R.built.keys()],painting:p?.entry===R}))},top(K){let R=V.find((k)=>k.spec.place===K||k.spec.replaces.includes(K)||k.spec.clip?.model===K),n=R&&[...R.built.values()].find((k)=>k.visible);if(!n)return null;if(!i.has(n))i.set(n,new v1.Box3().setFromObject(n).max.y);return i.get(n)},pick(K){let R=K.intersectObjects(B.children.filter((n)=>n.visible),!0);for(let n of R){let k=n.object.userData.landmark;if(n.object.userData.batch){if(k=V[n.object.geometry.attributes.slot.getX(n.face.a)],!k||M[k.slot])continue}if(!k)continue;let b=k.spec.place||k.spec.replaces[0]||k.spec.clip?.model;if(b)return{id:b,distance:n.distance}}},group:B}}var W0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],D3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],d5=800,v3=f8+0.25,l5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),D8={...I1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},x3=1.3,n5=Math.log(1.15),G0=`
attribute float kind,drop,ao;attribute vec3 treeInfo;
#ifdef INSTANCED
#define TREE_MATRIX (modelMatrix*instanceMatrix)
#else
#define TREE_MATRIX modelMatrix
#endif
uniform float treeDay,treeDepth,envSpan,treeShadowSpan,treeForce;uniform vec4 treeBark[7];varying vec2 vDither;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;
// Beijing phenology by species (day of year, non-leap): a = leaf-out start, leaf full, colour
// start; b = colour full, drop start, drop end. Calibrated to the Beijing Botanical Garden record
// (植物生态学报 42(9) 2018: fastest leaf fall in the pentads ≈ Oct 30–Nov 24, 92.6 % of 120
// deciduous species bare by ≈ Nov 24; 旱柳 first to leaf, 国槐 among the last), ginkgo peak
// early–mid Nov with lawns under fallen leaves by Nov 12 (2025/2026 Beijing reports), willows keeping
// yellow leaves into early December and 法桐 holding brown leaves longest. Per-species dates
// are estimates within those bounds (SOURCES.md).
void season(float s,out float leaf,out float spring,out float autumn,out float flower,out float bud){
  vec3 a,b;bud=0.;flower=0.;
  if(s<.5){a=vec3(105.,125.,290.);b=vec3(312.,306.,326.);}       // 国槐: leaves late April, yellow early Nov, bare ≈ Nov 22
  else if(s<1.5){a=vec3(88.,108.,286.);b=vec3(308.,300.,322.);   // 毛白杨: catkins March before the leaves
    bud=smoothstep(60.,68.,treeDay)*(1.-smoothstep(88.,98.,treeDay));}
  else if(s<2.5){a=vec3(95.,115.,292.);b=vec3(308.,310.,328.);}  // 银杏: gold ≈ Nov 1–10, bare by ≈ Nov 24
  else if(s<3.5){a=vec3(92.,112.,280.);b=vec3(302.,298.,320.);}  // 元宝枫: red late Oct, first to drop
  else if(s<4.5){a=vec3(68.,92.,296.);b=vec3(326.,318.,346.);    // 垂柳: yellow-green buds from early March, last to drop
    bud=smoothstep(55.,68.,treeDay)*(1.-smoothstep(68.,80.,treeDay));}
  else if(s<8.5){leaf=1.;spring=0.;autumn=0.;return;}            // conifers
  else if(s<9.5){a=vec3(90.,108.,288.);b=vec3(310.,302.,322.);   // 玉兰 (late Mar, before leaves) then 海棠 (mid Apr)
    flower=smoothstep(80.,88.,treeDay)*(1.-smoothstep(110.,118.,treeDay));bud=1.-smoothstep(96.,104.,treeDay);}
  else{a=vec3(104.,124.,296.);b=vec3(318.,312.,350.);}           // 法桐: brown leaves hang on into December
  leaf=smoothstep(a.x,a.y,treeDay)*(1.-smoothstep(b.y,b.z,treeDay));
  spring=smoothstep(a.x,a.y,treeDay)*(1.-smoothstep(a.y+6.,a.y+30.,treeDay));
  autumn=smoothstep(a.z,b.x,treeDay);
}
void main(){
  // treeInfo.x = species + 16 when the trunk is lime-washed (avenue trees).
  // treeInfo.z: card share (0–1, no fade); 2 + c + share for a fading card crown; −c for the hull
  // of a crown that is fading (c = span in metres where the fade to cards completes).
  float species=mod(treeInfo.x,16.),code=treeInfo.z,detail=code<0.?1.:code>=2.?fract(code):code;
  vDither=vec2(1.);
  if(code>=2. || code<0.){
    float c=code<0.?-code:floor(code)-2.,span=treeDepth>.5?treeShadowSpan:envSpan;
    float cards=treeForce<0.?1.-smoothstep(c,c*${x3},span):treeForce;
    if(code<0.?cards>.999:cards<.001){gl_Position=vec4(0.,0.,2.,1.);return;}
    vDither=vec2(cards,code<0.?-1.:1.);
  }
  float leaf,spring,autumn,flower,bud;season(species,leaf,spring,autumn,flower,bud);
  // The shadow pass thins cards and twigs to half: the dappled shadow reads the same at a
  // fraction of the alpha-tested fill.
  // Conifers (油松, 白皮松, 桧柏, 雪松) are dense evergreen masses: thinned to the medium/low share of
  // cards they turned into a red trunk in a grey-green haze. They keep ≈ 45 % more cards.
  if(species>4.5&&species<8.5)detail=min(1.,detail*1.45);
  float order=drop/255.,visible=1.;detail*=1.-.5*treeDepth;
  if(kind>.5&&kind<1.5)visible=step(order+.002,detail*leaf);
  else if(kind>1.5&&kind<2.5)visible=step(.3,leaf);
  else if(kind>2.5&&kind<3.5)visible=step(order,detail)*step(.08,flower);
  else if(kind>8.5)visible=0.;
  else if(kind>4.5)visible=1.-step(.55,leaf);
  else if(kind>3.5)visible=(1.-step(.55,leaf))*step(order,max(detail,.999*step(drop,.5)));
  if(visible<.5){gl_Position=vec4(0.,0.,2.,1.);return;}
  mat4 m=TREE_MATRIX;vec4 p=m*vec4(position,1.);
  vWorld=p.xyz;vNormal=normalize(mat3(m)*normal);
  bool bark=kind<.5||kind>4.5;
#ifdef INSTANCED
  vBase=treeInfo.x>15.5?position.y*length(m[1].xyz):99.;
#else
  vBase=99.;
#endif
  vUv=uv;vKind=bark?0.:kind;vAo=ao/255.;vSeed=treeInfo.y;vSpecies=species;vSpring=spring;vAutumn=autumn;vLeaf=leaf;vBud=bud;
  if(bark){vec4 cell=treeBark[int(ao+.5)];vUv=cell.xy+fract(uv*16.)*cell.zw;}
  gl_Position=projectionMatrix*viewMatrix*p;
}`,D0=`
${o2}
// Card crowns draw twice: TREE_PREPASS lays down the alpha-tested depth with a bare shader, then
// TREE_EQUAL shades only the front fragment of each pixel (depth equal and no depth writes, so the
// early depth test holds despite the alpha cut, which stays: a cut-away texel of a crossing card
// at the same depth must not win). Same pixels as one pass, without shading hidden leaf cards.
#define DISCARD(c) if(c)discard;
uniform sampler2D treeAtlas;uniform float treeDepth,treeClumps;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;varying vec2 vDither;
float leafHash(vec3 c){return fract(sin(dot(c,vec3(127.1,311.7,74.7)))*43758.5453);}
float leafNoise(vec3 p){
  vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(leafHash(i),leafHash(i+vec3(1.,0.,0.)),f.x),mix(leafHash(i+vec3(0.,1.,0.)),leafHash(i+vec3(1.,1.,0.)),f.x),f.y),
             mix(mix(leafHash(i+vec3(0.,0.,1.)),leafHash(i+vec3(1.,0.,1.)),f.x),mix(leafHash(i+vec3(0.,1.,1.)),leafHash(i+1.),f.x),f.y),f.z);
}
// Lit autumn colour (research/trees.md photo samples) and how far the last leaves brown
// before they drop: ginkgo falls still gold, 法桐 hangs on brown.
vec4 autumnTint(float s){
  if(s<.5)return vec4(.84,.74,.32,.45);
  if(s<1.5)return vec4(.86,.74,.30,.35);
  if(s<2.5)return vec4(1.,.78,.14,0.);
  if(s<3.5)return vec4(.88,.36,.12,.3);
  if(s<4.5)return vec4(.84,.80,.38,.1);
  if(s>9.5)return vec4(.80,.54,.26,.75);
  return vec4(.84,.58,.22,.4);
}
void main(){
  // Cross-fade: the card crown keeps the 4 × 4 ranks below its share, its hull the rest. Decided
  // here, discarded at the end (derivatives below need the whole quad).
  float rank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
  bool fadeCut=vDither.y>0.?rank>=vDither.x:rank<vDither.x;
  vec4 t=texture2D(treeAtlas,vUv);
  // Twig cards are thin lines: as they shrink, their mip alpha falls below one half and an
  // ordinary cut leaves isolated dots. Lower the cut with the texel footprint so a far bare
  // crown keeps a continuous, soft-edged silhouette instead of speckles.
  vec2 texel=vUv*vec2(1024.,1536.);
  float footprint=max(length(dFdx(texel)),length(dFdy(texel)));
  float cut=vKind>3.5?mix(.5,.3,clamp(log2(max(footprint,1.))*.5,0.,1.)):.5;
  // Night willows: the ropes' soft leaf margins count as leaf, so the curtain closes into a mass
  // instead of thin strands over the dark ground (critique 9 #14).
  if(vKind>.5&&vKind<1.5&&vSpecies>3.5&&vSpecies<4.5)cut-=.26*envDark;
  DISCARD(vKind>.5&&vKind!=2.&&t.a<cut)
#ifndef TREE_EQUAL
  if(vKind>1.5&&vKind<2.5){
    // Far hull: a crown is a cluster of leaf clumps, not a ball. World-space cells of ≈0.6 m carve
    // its rim — the silhouette frays into clumps with sky between them — and in the depth pass two
    // fifths of the cells are left out everywhere, so a canopy shadow comes dappled and lighter than
    // a wall's. The rim cut fades where a pixel spans more than a metre (overview) to avoid speckle.
    float cell=fract(sin(dot(floor(vWorld*1.6)+vSeed*17.,vec3(12.9898,78.233,37.719)))*43758.5453);
    if(treeDepth>.5){if(cell<.4)discard;}
    else{
      vec3 toCamera=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
      float rim=1.-abs(dot(normalize(vNormal),toCamera)),metre=length(fwidth(vWorld));
      if(cell<rim*rim*rim*.85*(1.-smoothstep(.5,1.5,metre)))discard;
    }
  }
#endif
#ifdef TREE_PREPASS
  DISCARD(fadeCut)
  gl_FragColor=vec4(0.);return;
#endif
  if(treeDepth>.5){DISCARD(fadeCut)gl_FragColor=packDepthToRGBA(gl_FragCoord.z);return;}
  vec3 ink=t.rgb;
  // Golden hour (envGlow > 0 only for a clear low sun, orbit-environment.js sunGlow): 1 below
  // ≈ 12°, 0 by ≈ 18° and at noon/night, so the softening below never touches the day look.
  float golden=smoothstep(0.,.06,envGlow.r);
  // Close up (a pixel under ~12 cm) the hull's atlas cell stretched over metre-wide facets into a
  // camouflage pattern (critique 9 #4: 二校门's foreground crown, 清华学堂, 28楼). There the hull is
  // shaded as packed leaf clusters: ≈0.5 m clumps around jittered 3D cell points, each rounded
  // toward the sun with its own tint, dark creases where clumps meet (light passing into the
  // crown) and a leaf-scale speckle; the colour is the atlas cell's local mean, so season and
  // species tints still apply below. Only those pixels pay for the eight cell hashes.
  vec3 clumpN=vec3(0.);float clumpOn=0.;
  if(treeClumps>.5&&vKind>1.5&&vKind<2.5){
    // The pixel's size across the view (the smaller axis: facets seen edge-on stretch the other).
    float metre=min(length(dFdx(vWorld)),length(dFdy(vWorld)));
    clumpOn=1.-smoothstep(.06,.14,metre);
    if(clumpOn>0.){
      vec3 q=vWorld*1.25+vSeed*31.,base=floor(q-.5);
      float f1=9.,f2=9.,id=0.;vec3 nearest=vec3(0.);
      for(int k=0;k<8;k++){
        vec3 c=base+vec3(float(k&1),float((k>>1)&1),float(k>>2));
        vec3 h=fract(sin(vec3(dot(c,vec3(127.1,311.7,74.7)),dot(c,vec3(269.5,183.3,246.1)),dot(c,vec3(113.5,271.9,124.6))))*43758.5453);
        vec3 d=c+.15+.7*h-q;float r=dot(d,d);
        if(r<f1){f2=f1;f1=r;id=h.x;nearest=d;}else if(r<f2)f2=r;
      }
      float inner=smoothstep(0.,.55,sqrt(f2)-sqrt(f1));
      clumpN=normalize(-nearest+normalize(vNormal)*.5);
      // A low sun grazes every clump at a different angle: halve the per-clump lobe and gap
      // contrast then, or sunlit crowns turn into high-frequency speckle.
      float lobe=.66+.34*(1.-.45*golden)*max(0.,dot(clumpN,envSun))+.08*golden;
      // Leaves: two octaves of value noise; low values open gaps into the dark crown, more of
      // them toward a clump's edge, so outlines fray instead of drawing cells.
      float leaf=leafNoise(vWorld*7.)*.6+leafNoise(vWorld*17.+5.)*.4;
      float gap=smoothstep(.30,.52,leaf+.22*inner-.10);
      vec3 mean=textureLod(treeAtlas,vUv,5.).rgb;
      // Floor .48 (was .36): creases between clumps stay readable but the crown no longer goes
      // near-black inside — photos (未名湖 autumn, 博雅塔) show light reaching well into the mass.
      vec3 leafy=mean*(.84+.30*(1.-.5*golden)*id+.075*golden)*lobe*mix(.48+.20*golden,1.06-.06*golden,gap)*(.86+.28*(1.-.5*golden)*leaf+.07*golden);
      ink=mix(ink,leafy,clumpOn);
    }
  }
  // 石灰涂白: avenue trunks are lime-washed to about 1.1 m, with a slightly ragged edge.
  if(vKind<.5&&vBase<1.1+.08*sin(vWorld.x*9.+vWorld.z*7.))ink=vec3(.84,.84,.80)*(.9+.1*t.g);
  bool foliage=vKind>.5&&vKind<2.5;
  // Bare season: 毛白杨 catkins hang purple-grey on the twigs in March; willow whips turn
  // yellow-green a fortnight before the leaves; 玉兰 opens white before 海棠's pink.
  if(vKind>3.5&&vSpecies<4.5)ink=mix(ink,vSpecies<1.5?vec3(.46,.36,.36):vec3(.62,.70,.30),vBud*.6);
  if(vKind>2.5&&vKind<3.5)ink=mix(ink,vec3(.95,.93,.90)*(.8+.2*t.g),vBud);
  if(foliage){
    float lum=dot(ink,vec3(.3,.59,.11));
    // Fresh spring flush (willow buds #A8C44F, young ginkgo #B9D668), then the species'
    // autumn colour over the texture's own shading, browning as the last leaves hang on.
    ink=mix(ink,vec3(.70,.85,.34)*(lum*1.1+.55),vSpring*.85);
    vec4 fall=autumnTint(vSpecies);
    ink=mix(ink,fall.rgb*(lum*1.5+.13),vAutumn);
    ink=mix(ink,vec3(.56,.40,.22)*(lum*1.5+.13),vAutumn*fall.a*(1.-smoothstep(.2,.9,vLeaf)));
    ink*=.86+.28*fract(vSeed*7.31);
    // Crown occlusion floor .60 (was .52): inner foliage in the photos is mid green, not black.
    ink*=mix(.60,1.,vAo);
    ink.g*=1.+.08*(fract(vSeed*3.17)-.5);
  }
  vec3 n=normalize(vNormal);
  if(vKind<.5&&!gl_FrontFacing)n=-n;
  if(clumpOn>0.)n=normalize(mix(n,clumpN,.6*clumpOn*(1.-.4*golden)));
  if(foliage && envDark>0.){
    // Night: without the sun and the light through the leaves, card-to-card normal and occlusion
    // steps were all that showed, and a willow's hanging curtain read as vertical stripes
    // (critique 9 #14). Under the sky and the lamps a crown reads as one soft mass: the normal
    // turns toward the sky and the occlusion contrast halves (most for willows).
    float soften=envDark*(vSpecies>3.5&&vSpecies<4.5?.85:.55);
    n=normalize(mix(n,vec3(0.,1.,0.),soften*.75));
    ink=mix(ink,ink/mix(.60,1.,vAo)*mix(.80,1.,vAo),soften);
    // The leaf texture's own light-dark banding along each hanging rope evens out toward its
    // local mean (mip 4), so strands melt into one mass instead of striping.
    vec3 lum=vec3(.3,.59,.11);
    float even=clamp(dot(textureLod(treeAtlas,vUv,4.).rgb,lum)/max(dot(t.rgb,lum),.03),.5,2.);
    ink*=mix(1.,even,soften);
  }
  float snow=foliage?(vSpecies>4.5&&vSpecies<8.5?1.:.6):.5;
  vec3 color=sceneLight(ink,vWorld,n,snow,.18,.14);
  if(foliage){
    // Thin leaves pass sunlight: brighten cards whose shading normal faces away from the sun.
    // Sun behind the crowns (looking toward the sun across the map; envEye = camera → focus,
    // compared on the ground plane since the camera looks down): the thin outer leaves glow along
    // each silhouette as in back-lit photos; nothing when the sun is behind the viewer.
    float facing=max(0.,dot(normalize(envEye.xz+1e-4),normalize(envSun.xz+1e-4)))*smoothstep(0.,.15,envSun.y);
    // The shadow at the leaf itself is only read by these terms: back-lit cards, the rim glow and
    // the golden-hour sun side. A card facing the sun with the sun behind the viewer skips its taps.
    float nl=dot(n,envSun);
    float lit=nl<0. || facing>0. || golden>0. && nl>0.?lightAt(vWorld):0.,back=max(0.,-nl)*lit;
    float rim=1.-abs(dot(n,envEye));
    // In the golden hour the light through and around the leaves is a warm olive-amber, not the
    // beam's colour on green ink (that summed to neon lime), and a little weaker.
    vec3 lum3=vec3(.3,.59,.11);
    vec3 through=mix(envBeam,vec3(dot(envBeam,lum3))*vec3(.88,.70,.36),golden)*(1.-.35*golden);
    color+=ink*through*(back*.28*vAo+facing*rim*rim*.34*lit);
    // Skylight bounced up from the lawn and paving lifts the undersides (and a little the sides).
    color+=ink*envSky*(max(0.,-n.y)*.16+.05*(1.-abs(n.y)));
    if(golden>0.){
      // Keep chroma in check: deep green in the shade, a warm olive/golden cast only where the
      // low sun reaches (sun-facing edges), never saturated yellow-green.
      float L=dot(color,lum3),sun=clamp(dot(n,envSun)*2.,0.,1.)*lit;
      vec3 calm=(vec3(L)+(color-vec3(L))*.80)*vec3(.92,.97,1.);
      vec3 olive=L*vec3(1.02,1.,.50)*.78;
      color=mix(color,mix(calm,olive,sun*.42),golden);
    }
  }
  // A fading hull leans toward its card crown's mean (measured at the fade spans: the hull renders
  // ≈ 7 % redder and bluer, i.e. paler), in step with the card share, so the dissolve keeps the tone.
  if(vDither.y<0. && foliage)color*=mix(vec3(1.),vec3(.93,.98,.92),vDither.x);
  DISCARD(fadeCut)
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function K7($){let X=await z2("art/3d/"+$,{read:"blob"});return new Response(X.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function Y7($,X,Q){let H=X.templates[Q],J=H.vertexCount,A=H.vertexOffset*16,B=new DataView($),G=new Float32Array(J*3),N=new Int8Array(J*3),V=new Uint16Array(J*2),Y=new Uint8Array(J),M=new Uint8Array(J),W=new Uint8Array(J);for(let P=0;P<J;P++){let E=A+P*16;for(let j=0;j<3;j++)G[3*P+j]=B.getInt16(E+2*j,!0)/64,N[3*P+j]=B.getInt8(E+6+j);Y[P]=B.getUint8(E+9),V[2*P]=B.getUint16(E+10,!0),V[2*P+1]=B.getUint16(E+12,!0),M[P]=B.getUint8(E+14),W[P]=B.getUint8(E+15)}let U=new p1.BufferGeometry;return U.setAttribute("position",new p1.BufferAttribute(G,3)),U.setAttribute("normal",new p1.BufferAttribute(N,3,!0)),U.setAttribute("uv",new p1.BufferAttribute(V,2,!0)),U.setAttribute("kind",new p1.BufferAttribute(Y,1)),U.setAttribute("drop",new p1.BufferAttribute(M,1)),U.setAttribute("ao",new p1.BufferAttribute(W,1)),U.setIndex(new p1.BufferAttribute(new Uint16Array($,X.vertexBytes+H.indexOffset*2,H.indexCount),1)),U}function B7($){let X=$.attributes.kind.array,Q=$.attributes.position.array,H=$.index.array,D=[],J=[];for(let W=0;W<X.length;W++)if(X[W]===2)J.push(W);for(let W=0;W<H.length;W+=3)if(X[H[W]]===4)D.push(H[W],H[W+1],H[W+2]);if(J.length<8)return null;let A=0,B=0,G=J[0],N=J[0];for(let W of J){if(A+=Q[W*3],B+=Q[W*3+2],Q[W*3+1]>Q[G*3+1])G=W;if(Q[W*3+1]<Q[N*3+1])N=W}A/=J.length,B/=J.length;let V=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let W of J){if(W===G||W===N)continue;let U=Q[W*3]-A,P=Q[W*3+2]-B,E=U*U+P*P,j=Math.floor((Math.atan2(P,U)/Math.PI+1)*3)%6;if(E>Y[j])Y[j]=E,V[j]=W}let M=V.filter((W)=>W>=0);if(M.length<3)return null;for(let W=0;W<M.length;W++){let U=M[W],P=M[(W+1)%M.length];D.push(G,U,P,N,P,U)}return D}function M7($,X,Q){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],A=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],G=[0.5,0.75,0.5,0.6666666666666666],N=[],V=[],Y=[],M=[],W=[],U=[],P=[],E=[];for(let _ of $){let q=0,F=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let z=0;z<_.length;z++){let[T,x]=_[z],[s,$1]=_[Math.max(0,z-1)],[J1,o]=_[Math.min(_.length-1,z+1)],a=J1-s,p=o-$1,C=Math.hypot(a,p)||1;if(a/=C,p/=C,z)q+=Math.hypot(T-s,x-$1);let Q1=p,t=-a,X1=X(T,x),G1=G[0]+(G[1]-G[0])*Math.abs(q/4%2-1),L1=N.length/3;if(J.forEach(([V1,y1],w1)=>{N.push(T+Q1*V1,X1+y1,x+t*V1),V.push(Math.round(Q1*A[w1][0]*127),Math.round(A[w1][1]*127),Math.round(t*A[w1][0]*127)),Y.push(Math.round(G1*65535),Math.round((G[2]+(G[3]-G[2])*w1/5)*65535)),M.push(2),W.push(0),U.push(B[w1]),P.push(6,F,1)}),z)for(let V1=0;V1<5;V1++){let y1=L1-6+V1,w1=L1+V1;E.push(y1,w1,y1+1,y1+1,w1,w1+1)}}}let j=new p1.BufferGeometry;j.setAttribute("position",new p1.BufferAttribute(new Float32Array(N),3)),j.setAttribute("normal",new p1.BufferAttribute(new Int8Array(V),3,!0)),j.setAttribute("uv",new p1.BufferAttribute(new Uint16Array(Y),2,!0)),j.setAttribute("kind",new p1.BufferAttribute(new Uint8Array(M),1)),j.setAttribute("drop",new p1.BufferAttribute(new Uint8Array(W),1)),j.setAttribute("ao",new p1.BufferAttribute(new Uint8Array(U),1)),j.setAttribute("treeInfo",new p1.BufferAttribute(new Float32Array(P),3)),j.setIndex(new p1.BufferAttribute(new Uint32Array(E),1)),j.computeBoundingSphere();let L=new p1.Mesh(j,Q);return L.renderOrder=v3,L.layers.enable(3),L}function U0($,X,Q,H,D,J,A=new Set,B=[]){let G=new p1.Group;$.add(G);let N=new Set(x5.map(([k,b])=>k+","+b)),V=(k)=>h5.some(([b,u,w])=>(k[1]-b)**2+(k[2]-u)**2<w*w),Y=[],M=[];X.forEach((k,b)=>{if(!N.has(k[1]+","+k[2])&&!V(k)&&!A.has(k))Y.push(k),M.push(Number(D[b])||0)});let W=new Uint8Array(Y.length),U=new Uint8Array(Y.length),P=new p1.ShaderMaterial({uniforms:D8,vertexShader:G0,fragmentShader:D0,side:p1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:p1.EqualDepth,depthWrite:!1}),E=new p1.ShaderMaterial({uniforms:D8,vertexShader:G0,fragmentShader:D0,side:p1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new p1.ShaderMaterial({uniforms:D8,vertexShader:G0,fragmentShader:D0,side:p1.DoubleSide}),L=new p1.Object3D,_=new Map,q=new Map,F=!1,z,T=D3[P2().treeDetail]||D3[2],x=[],s=!1,$1=null,J1=0,o=null,a=!1,p=()=>!P2().treeDetail;D8.treeClumps.value=p()?0:1;let C=new Set,Q1=0,t=0,X1=new Map,G1=new Float32Array(Y.length),L1=(k)=>Math.abs(Math.round(k[1]*7+k[2]*13))%2,V1=(k)=>Math.abs(Math.sin(k[1]*12.9898+k[2]*78.233)*43758.5453)%1,y1=(k)=>{let[,b,u,w]=k;return L.position.set(b,H(b,u),u),L.rotation.set(0,Math.abs(b*19+u*37)%6.28,0),L.scale.setScalar(w),L.updateMatrix(),L.matrix};function w1(k){let b=M[k];return b===1?5:b===2?7:b===3?4:b===4?2:b===5?9:0}let E1=w8.then(()=>Promise.all([K7("trees-species.bin.gz"),z2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((k)=>k.ok?k.json():null).catch(()=>null),L8(()=>i2("art/3d/tree-atlas.webp")),n8()])).then(([k,b,u,w])=>{w.flipY=!1,w.anisotropy=4,w.generateMipmaps=!0,w.minFilter=p1.LinearMipmapLinearFilter,D8.treeAtlas.value=w,D8.treeBark.value=b.barkCells.map((g)=>new p1.Vector4(...g));let e=new Map;X.forEach((g,f)=>e.set(g,f)),Y.forEach((g,f)=>{let v=u?.species?.[e.get(g)];W[f]=v===void 0?w1(f):parseInt(v,36),U[f]=u?.paint?.[e.get(g)]==="1"?16:0;let K1=u?.scale?.[e.get(g)];if(K1)Y[f]=[g[0],g[1],g[2],K1]});let A1=Y.map((g)=>g[3]).sort((g,f)=>g-f),D1=A1[A1.length>>1]||1;Y.forEach((g,f)=>{let v=Math.abs(Math.sin(g[1]*39.3468+g[2]*11.135)*24634.6345)%1;G1[f]=Math.min(1.1,Math.max(0.93,Math.sqrt(g[3]/D1)))*(0.97+0.15*v)});let S1=new Map,z1=(g)=>{if(!S1.has(g))S1.set(g,Y7(k,b,g));return S1.get(g)},u1=(g,f)=>{let v=0,K1=0,Y1=0,_1=g.map((A2)=>{let d2=z1(W0[W[A2]]+(f?"-farlow-":"-far-")+L1(Y[A2]));return v+=d2.attributes.position.count,K1+=d2.index.count,d2.userData.coarse??=B7(d2)||Array.from(d2.index.array),Y1+=d2.userData.coarse.length,d2}),j1=new Float32Array(v*3),F1=new Int8Array(v*3),h=new Uint16Array(v*2),B1=new Uint8Array(v),O1=new Uint8Array(v),P1=new Uint8Array(v),k1=new Float32Array(v*3),D2=new Uint32Array(K1),i1=new Uint32Array(Y1),r1=new Map,I2=0,g1=0,w2=0;g.forEach((A2,d2)=>{let x2=_1[d2],$8=x2.attributes.position.count,M2=y1(Y[A2]).elements,e1=x2.attributes.position.array,J8=x2.attributes.normal.array,v2=W[A2],r2=V1(Y[A2]);for(let X2=0,k2=3*I2;X2<$8;X2++,k2+=3){let Z1=e1[3*X2],U1=e1[3*X2+1],n1=e1[3*X2+2];j1[k2]=M2[0]*Z1+M2[4]*U1+M2[8]*n1+M2[12],j1[k2+1]=M2[1]*Z1+M2[5]*U1+M2[9]*n1+M2[13],j1[k2+2]=M2[2]*Z1+M2[6]*U1+M2[10]*n1+M2[14];let o1=J8[3*X2],Q2=J8[3*X2+1],t1=J8[3*X2+2],H2=M2[0]*o1+M2[4]*Q2+M2[8]*t1,a1=M2[1]*o1+M2[5]*Q2+M2[9]*t1,T2=M2[2]*o1+M2[6]*Q2+M2[10]*t1,h2=127/(Math.hypot(H2,a1,T2)||1);F1[k2]=Math.round(H2*h2),F1[k2+1]=Math.round(a1*h2),F1[k2+2]=Math.round(T2*h2),k1[k2]=v2,k1[k2+1]=r2,k1[k2+2]=1}h.set(x2.attributes.uv.array,I2*2),B1.set(x2.attributes.kind.array,I2),O1.set(x2.attributes.drop.array,I2),P1.set(x2.attributes.ao.array,I2);for(let X2=0;X2<x2.index.count;X2++)D2[g1+X2]=x2.index.array[X2]+I2;for(let X2 of x2.userData.coarse)i1[w2++]=X2+I2;r1.set(A2,{start:I2,count:$8,template:x2}),I2+=$8,g1+=x2.index.count});let B2=new p1.BufferGeometry;B2.setAttribute("position",new p1.BufferAttribute(j1,3)),B2.setAttribute("normal",new p1.BufferAttribute(F1,3,!0)),B2.setAttribute("uv",new p1.BufferAttribute(h,2,!0)),B2.setAttribute("kind",new p1.BufferAttribute(B1,1)),B2.setAttribute("drop",new p1.BufferAttribute(O1,1)),B2.setAttribute("ao",new p1.BufferAttribute(P1,1)),B2.setAttribute("treeInfo",new p1.BufferAttribute(k1,3)),B2.setIndex(new p1.BufferAttribute(D2,1));let O2=new p1.Mesh(B2,j);O2.renderOrder=v3,O2.layers.enable(3),O2.userData.full=B2.index,O2.userData.coarse=new p1.BufferAttribute(i1,1),B2.computeBoundingSphere();for(let A2 of r1.values())A2.mesh=O2;return{mesh:O2,refs:r1}},S=()=>{let g=new Map;return Y.forEach((f,v)=>{let K1=[Math.floor(f[1]/d5),Math.floor(f[2]/d5)].join("/");if(!g.has(K1))g.set(K1,[]);g.get(K1).push(v)}),[...g.values()]},c=(g,f)=>{for(let v of x)G.remove(v),v.geometry.dispose();x=[],_.clear(),s=f,$1=null;for(let{mesh:v,refs:K1}of g){if(a)v.geometry.setIndex(v.userData.coarse);G.add(v),x.push(v);for(let[Y1,_1]of K1)_.set(Y1,_1)}for(let v of s1)l1(v,!1);for(let v of C)if(X1.has(v))R(v,X1.get(v));else l1(v,!1)};if(o=(g,f=!1)=>{let v=++J1,K1=S();if(!f){c(K1.map((j1)=>u1(j1,g)),g);return}let Y1=[];$1=g;let _1=()=>{if(v!==J1){for(let j1 of Y1)j1.mesh.geometry.dispose();return}if(Y1.push(u1(K1[Y1.length],g)),Y1.length<K1.length){l5(_1);return}c(Y1,g),Q()};l5(_1)},o(p()),B.length)G.add(M7(B,H,j));for(let g of W0)for(let f of[0,1]){let v=g+"-near-"+f,K1=z1(v).clone();K1.setAttribute("treeInfo",new p1.InstancedBufferAttribute(new Float32Array(Math.max(3*D3[2].count,T.count)*3),3));let Y1=new p1.InstancedMesh(K1,P,Math.max(3*D3[2].count,T.count));Y1.renderOrder=v3,Y1.layers.enable(3),Y1.count=0,Y1.frustumCulled=!1;let _1=new p1.InstancedMesh(K1,E,Y1.instanceMatrix.count);_1.instanceMatrix=Y1.instanceMatrix,_1.renderOrder=v3-0.01,_1.layers.enable(3),_1.count=0,_1.visible=!1,_1.frustumCulled=!1,Y1.userData.pre=_1,G.add(_1,Y1),q.set(v,Y1)}if(F=!0,Q(),J?.(),d1)i(d1);if(z)n(...z)}).catch((k)=>console.warn("Trees",k));function l1(k,b){let{mesh:u,start:w,count:e}=_.get(k),A1=u.geometry.attributes.kind,D1=_.get(k).kinds??=A1.array.slice(w,w+e);if(b)A1.array.set(D1,w);else A1.array.fill(9,w,w+e);A1.addUpdateRange(w,e),A1.needsUpdate=!0}let d1=null,s1=new Set,m=(k)=>{let b=k[1]-d1.x,u=k[2]-d1.z,w=b*d1.dx+u*d1.dz;return w>-(d1.back??d1.r)&&w<d1.length&&Math.abs(b*d1.dz-u*d1.dx)<d1.r+3.4*k[3]};function i(k){if(d1=k,!F)return;for(let b of s1)if(!C.has(b))l1(b,!0);if(s1=new Set,d1)Y.forEach((b,u)=>{if(m(b)){if(s1.add(u),!C.has(u))l1(u,!1)}});if(Q1=0,z)n(...z);Q()}let K=(k)=>Math.max(1,Math.round(T.span*G1[k]));function R(k,b){let{mesh:u,start:w,count:e}=_.get(k),A1=u.geometry.attributes.treeInfo,D1=b?-b:1;for(let S1=w;S1<w+e;S1++)A1.array[3*S1+2]=D1;A1.addUpdateRange(3*w,3*e),A1.needsUpdate=!0}function n(k,b,u=z?.[2]){if(z=[k.clone(),b,u],!F)return;let{flat:w,radius:e}=T,A1=u?Math.sin(u.azimuth):0,D1=u?Math.cos(u.azimuth):0,S1=u?Math.sin(u.pitch):1,z1=u?Math.cos(u.pitch):0,u1=u&&!w?(h)=>{let B1=h[1]-k.x,O1=h[2]-k.z;return Math.hypot(B1*D1-O1*A1,(B1*A1+O1*D1)*S1-5.5*h[3]*z1)}:(h)=>Math.hypot(h[1]-k.x,h[2]-k.z),S=12+0.2*b,c=b*(u?.aspect||1)/2,g=b/2,f=u&&!w?(h)=>{let B1=h[1]-k.x,O1=h[2]-k.z;return Math.max(0,Math.abs(B1*D1-O1*A1)-c,Math.abs((B1*A1+O1*D1)*S1-5.5*h[3]*z1)-g)}:()=>0,v=(h)=>b<K(h)*x3?1:0,K1=w?()=>b<=T.span:(h)=>b<K(h)*x3*(C.has(h)?1.5:1.25),Y1=Y.map((h,B1)=>[u1(h),B1,f(h)]).filter(([h,B1,O1])=>!s1.has(B1)&&K1(B1)&&(!w||h<e)&&O1<(C.has(B1)?2*S:S)).sort((h,B1)=>C.has(B1[1])-C.has(h[1])||(w?0:v(B1[1])-v(h[1]))||h[0]-B1[0]).slice(0,3*T.count),_1=(h)=>(h[1]-k.x)*A1+(h[2]-k.z)*D1;Y1.sort(u&&!w?(h,B1)=>_1(Y[B1[1]])-_1(Y[h[1]]):(h,B1)=>h[0]-B1[0]);let j1=new Set(Y1.map(([,h])=>h));if(!w){let h=Math.exp(Math.round(Math.log(b)/n5)*n5),B1=D8.treeShadowSpan.value;if(h!==B1){let O1=(P1)=>[...X1.values()].some((k1)=>P1>k1&&P1<k1*x3);if(D8.treeShadowSpan.value=h,O1(B1)||O1(h))t++,Q()}}if(Math.abs(b-Q1)<Q1*0.12&&j1.size===C.size&&[...j1].every((h)=>C.has(h)))return;for(let h of C)if(!j1.has(h)){if(X1.has(h))R(h,0),X1.delete(h);l1(h,!s1.has(h))}for(let h of q.values())h.count=0,h.visible=!1;let F1=new Set;for(let[h,B1]of Y1){let O1=Y[B1],P1=q.get(W0[W[B1]]+"-near-"+L1(O1)),k1=P1.geometry.attributes.treeInfo;if(P1.count>=P1.instanceMatrix.count)continue;let D2=T.detail;if(w){if(!C.has(B1))l1(B1,!1)}else{let i1=K(B1);if(X1.get(B1)!==i1)R(B1,i1),X1.set(B1,i1);D2+=2+i1}P1.visible=!0,F1.add(B1),k1.setXYZ(P1.count,W[B1]+U[B1],V1(O1),D2),k1.needsUpdate=!0,P1.setMatrixAt(P1.count++,y1(O1)),P1.instanceMatrix.needsUpdate=!0}for(let h of C)if(!F1.has(h)&&j1.has(h)){if(X1.has(h))R(h,0),X1.delete(h);l1(h,!0)}for(let h of q.values())h.userData.pre.count=h.count,h.userData.pre.visible=h.visible;C=F1,Q1=b,t++,Q()}if(s2((k,b)=>{T=D3[b.treeDetail]||D3[2],Q1=0,D8.treeClumps.value=b.treeDetail>0?1:0;let u=!b.treeDetail;if(o){if(u===s)J1++,$1=null;else if(u!==$1)o(u,!0)}if(z)n(...z)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:D8,stats:()=>({kept:Y.length,shown:C.size,fading:X1.size,shadowSpan:D8.treeShadowSpan.value,c:[...X1.values()].sort((k,b)=>k-b)})};return{group:G,update:n,get version(){return t},loaded:E1.then(()=>{},()=>{}),coarse(k){if(k===a)return;a=k;for(let b of x)b.geometry.setIndex(k?b.userData.coarse:b.userData.full)},cut(k){if(k!==d1&&(k||d1))i(k)},season(k,b){if(b!==void 0)D8.treeDay.value=b},renderShadow(k,b,u){if(!F)return;let w=u.layers.mask,e=b.background,A1=k.autoClear;D8.treeDepth.value=1,u.layers.set(3),b.background=null,k.autoClear=!1,k.render(b,u),D8.treeDepth.value=0,u.layers.mask=w,b.background=e,k.autoClear=A1}}}var o5=()=>u2.tier!=="low",H7="2",f3=new Map;function N7($,X){if(!f3.has($))f3.set($,z2($+"facade-layout.json"+i5(X),{tries:3}).catch((Q)=>{throw f3.delete($),Q}));return f3.get($)}var i5=($)=>($?$+"&":"?")+"atlas="+H7;async function I0($,X,Q,H){let[D,...J]=await Promise.all([N7($,X),...["colour","mask"].map((A)=>L8(()=>i2($+"facade-"+A+Q+".webp"+i5(X),{priority:H}),{tries:3}))]);for(let A of J)A.anisotropy=4;return{textures:J,layout:D}}var s5="orbit-worker.js?v=overview11";async function A0($,X){let Q=globalThis.campusWorkers?.pop()||null;if(!Q&&typeof Worker==="function")Q=new Worker(s5),Q.onerror=(Y)=>{Y.preventDefault?.(),Q.failed=!0};let H=await X,D=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",J=$+"campus.bin.gz"+D,A=()=>z2(J,{read:"blob",options:{cache:"reload"},tries:3}),B=B3($+"campus-first.bin.gz"),G=z2(B||J,{read:"blob",fetcher:e2}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:H,geometry:G,appearance:()=>I0($,D,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>I0($,D,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:D,reload:A,full:B?()=>z2(J,{read:"blob",tries:3}):null,worker:Q}}function V7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function _0($,X,Q,H,D,J,A,B,G=()=>""){let{catalog:N,revision:V}=X,Y=N.models,M=q5($,N,A,J,Q),W=new Uint8Array(Y.length),U=new N1.DataTexture(W,Y.length,1,N1.RedFormat,N1.UnsignedByteType);U.needsUpdate=!0;let P=new N1.TextureLoader,E=()=>u2.tier==="low"?1:4,j=P.load("art/3d/materials-preview.webp",Q);j.anisotropy=E();let L=new N1.DataTexture(Uint8Array.from(Y.flatMap((I)=>[e3[I.id]||0,Math.round(255*V7(G(I.id)))])),Y.length,1,N1.RGFormat);L.needsUpdate=!0;let _=(I)=>Y.flatMap((y)=>y[I]?[...y[I].map((l)=>Math.min(255,Math.round(l*128))),255]:[0,0,0,0]),q=new N1.DataTexture(Uint8Array.from([..._("tone"),..._("roofTone")]),Y.length,2,N1.RGBAFormat);q.needsUpdate=!0;let F=!1,z=!1,T=Y.some((I)=>e3[I.id]),x={...J,...W5,...z5(Y,A),finishes:{value:L},tones:{value:q},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:U},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new N1.Vector3)},clipHi:{value:Array.from({length:8},()=>new N1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},s=new Float32Array(Y.length*8);for(let[I,y]of Y.entries())s.set(y.bounds.slice(0,3),I*8),s.set(y.bounds.slice(3).map((l,M1)=>Math.max(0.01,l-y.bounds[M1])),I*8+4);let $1=new N1.DataTexture(s,2,Y.length,N1.RGBAFormat,N1.FloatType);$1.needsUpdate=!0,Object.assign(x,{boxTexture:{value:$1},facadeCrisp:{value:o5()},faceColour:{value:j},faceMask:{value:j},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new N1.Vector2(1,1)}});let J1=new Map;s2(()=>{x.facadeCrisp.value=o5(),J1.clear(),j.anisotropy=E(),j.needsUpdate=!0,Q()});function o(I,y,l){if(Date.now()<(J1.get(I)||0))return;J1.set(I,1/0),i2(y,{priority:"low",flipY:!0}).then((M1)=>{if(P1){M1.dispose();return}M1.anisotropy=E(),l(M1),Q()},()=>J1.set(I,Date.now()+30000))}let a=!1,p=0;function C(I){if(I.value>0)return;let y=performance.now();I.value=0.001;let l=(M1)=>{if(P1)return;let q1=Math.min(1,(M1-y)/450);if(I.value=Math.max(0.001,1-(1-q1)*(1-q1)*(1-q1)),Q(),q1<1)requestAnimationFrame(l)};requestAnimationFrame(l)}function Q1({textures:[I,y],layout:l}){if(x.faceReady.value)x.faceColour.value.dispose(),x.faceMask.value.dispose();if(x.faceRects.value===j){let M1=new Map(l.ids.map((b1,J2)=>[b1,J2])),q1=new Float32Array(Y.length*20);for(let[b1,J2]of Y.entries()){let m1=M1.get(J2.id);if(m1!==void 0)q1.set(l.rects.slice(m1*20,m1*20+20),b1*20)}let f1=new N1.DataTexture(q1,5,Y.length,N1.RGBAFormat,N1.FloatType);f1.needsUpdate=!0,x.faceRects.value=f1,x.faceAtlas.value.set(...l.size),x.faceGutter.value=l.gutter}x.faceColour.value=I,x.faceMask.value=y,C(x.faceReady)}function t(I,y=!1){let l=I?A.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(y)l.SOLID=1;return new N1.ShaderMaterial({side:N1.DoubleSide,uniforms:x,defines:l,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${k5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
          wallTone=texture2D(tones,vec2((owner+.5)/count,.25))*vec4(vec3(255./128.),1.);
          roofTone=texture2D(tones,vec2((owner+.5)/count,.75))*vec4(vec3(255./128.),1.);
          aboveBase=position.y-texture2D(boxTexture,vec2(.25,(owner+.5)/count)).y;
          #ifdef OVERVIEW
            if(nearWeight>=1.){gl_Position=vec4(3.,3.,3.,1.);return;}
            vec3 low=texture2D(boxTexture,vec2(.25,(owner+.5)/count)).xyz;
            boxSize=texture2D(boxTexture,vec2(.75,(owner+.5)/count)).xyz;
            localBox=(position-low)/boxSize;
          #else
            vRoof=roofNormal;
            if(nearWeight<=0.){gl_Position=vec4(3.,3.,3.,1.);return;}
          #endif
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          #ifndef OVERVIEW
          // Panes and frames often share the plane of a decimated wall (about half the glass of
          // the library's wings) or of each other. Equal depths went to whichever rounded nearer,
          // so windows turned from glass to blind wall and back with the zoom, and between the
          // whole model and its close-up parts. Glass (12) sits 2 cm and frames, doors and trims
          // (8, 9, 10, 15) 4 cm toward the camera in depth only: walls < glass < mullions, as
          // photographed, at every zoom. Voxel walls are whole 10 cm cells: nothing else moves
          // through. Orthographic camera: projectionMatrix[2][2] is depth per metre.
          float joinery=floor(tint.a*255.+.5);
          float bias=joinery==12.?.02:(joinery==8.||joinery==9.||joinery==10.||joinery==15.?.04:0.);
          gl_Position.z-=bias*abs(projectionMatrix[2][2])*gl_Position.w;
          #endif
        }`,fragmentShader:`
        ${o2}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${G5}
        #ifdef FACADES
        ${w5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;varying vec4 wallTone,roofTone;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
        #endif
        uniform bool districtView;uniform int activeZone;uniform vec4 bounds;uniform vec3 zoneColors[12];
        void main(){
          bool clipCut=false;
          #ifndef SOLID
          for(int i=0;i<8;i++){
            if(i>=clipCount)break;
            if(abs(vOwner-clipOwner[i])<.5 && all(greaterThan(world,clipLo[i])) && all(lessThan(world,clipHi[i])))clipCut=true;
          }
          #endif
          vec3 n=normalize(cross(dFdx(world),dFdy(world)));
          // Shadow lookups on a smoothed roof step off the stairs (10 cm voxel steps otherwise
          // shadow each other); sceneLight adds the texel-sized normal offset for every surface.
          float lift=0.,tiled=0.;
          #ifndef OVERVIEW
          // Stepped voxel roofs shade and texture by their roof plane, not by tread and riser.
          if(vRoof.w>.5 && dot(vRoof.xyz,vRoof.xyz)>.25){
            vec3 plane=normalize(vRoof.xyz);
            if(plane.y>.25 && n.y>-.5){n=plane;lift=.15;tiled=1.;}
          }
          #endif
          float sw=floor(paint.a*255.+.5);
          // Tile grooves shadow part of every course (the stepped facets used to darken it); in
          // sun the smoothed voxel roofs then match the photographed 办公楼 tiles (~#5C5F5A).
          vec3 rgb=paint.rgb*(1.-.28*tiled);
          float glass=sw==12.?1.:0.;
          vec3 a=abs(n);
          // Near/far dither fade: decided here, discarded at the end. Texture gradients and footprints
          // below use screen-space derivatives, which are undefined beside fragments that already
          // discarded (wrong mip levels and dark speckle in the fading half).
          bool fadeCut=false;
          #ifndef SOLID
          if(nearWeight>0. && nearWeight<1.){
            float sampleRank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
            #ifdef OVERVIEW
            fadeCut=sampleRank<nearWeight;
            #else
            fadeCut=sampleRank>=nearWeight;
            #endif
          }
          #endif
          #ifdef OVERVIEW
          // Tile roofs darken by the groove shade of the smoothed near roofs, so a roof keeps its
          // tone when the detailed model takes over. The atlas has the near colours baked in
          // (tools/detail/near_tints.mjs); this is for the voxel paint where it does not match.
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.;
          if(faceReady>0.){
            float side,depth,reach;vec2 coord;
            if(a.y>max(a.x,a.z)){
              side=2.;coord=localBox.xz;depth=localBox.y;reach=boxSize.y;
            }else if(a.x>a.z){
              side=n.x>0.?0.:1.;coord=localBox.zy;depth=n.x>0.?localBox.x:1.-localBox.x;reach=boxSize.x;
            }else{
              side=n.z>0.?3.:4.;coord=localBox.xy;depth=n.z>0.?localBox.z:1.-localBox.z;reach=boxSize.z;
            }
            // Texel rectangle of this face in the full-size atlas (facade-layout.json, same layout
            // for the half-size previews): x, y, width, height, with a gutter of faceGutter texels.
            vec4 rect=texelFetch(faceRects,ivec2(int(side+.5),int(vOwner+.5)),0);
            vec2 inner=(rect.zw-2.*faceGutter)/faceAtlas;
            vec2 sampleUV=(rect.xy+faceGutter)/faceAtlas+inner*clamp(coord,0.,1.);
            // Derive gradients before the tile offset; adjacent buildings occupy unrelated atlas cells.
            vec2 dx=dFdx(coord)*inner,dy=dFdy(coord)*inner;
            // Close up, one atlas texel (≈ 0.8 m of wall) spans several pixels and bilinear filtering
            // smears the model's windows into blobs. Sample it 'sharp-bilinear' instead: nearest texel
            // inside, a one-pixel blend across texel borders. Windows, mullions and glass then keep the
            // detailed model's rectangles, and the swap to it is no longer a jump from blur to crisp.
            // Same fetch count; every tier but low (the lean switch keeps it).
            #ifndef PANES
            // The blend weight follows the texel's pixel size, so the windows sharpen continuously
            // with the zoom (a gate at 260 m switched them). Beyond ~500 m a texel is under 1.5 px
            // on any screen and the weight is 0: the gate there only skips the work.
            if(facadeCrisp>.5 && envSpan<520.){
              vec2 texSize=vec2(textureSize(faceColour,0)),texel=sampleUV*texSize-.5;
              float crisp=1.-smoothstep(.30,.65,max(length(dx*texSize),length(dy*texSize)));
              vec2 cell=floor(texel),f=clamp((texel-cell-.5)/max((abs(dx)+abs(dy))*texSize,vec2(1e-3))+.5,0.,1.);
              sampleUV=mix(sampleUV,(cell+f+.5)/texSize,crisp);
            }
            #endif
            vec3 mask=textureGrad(faceMask,sampleUV,dx,dy).rgb;
            float gap=(mask.r-depth)*reach,tolerance=max(gap>0.?3.5:1.6,reach*.07);
            float match=mask.b*(1.-smoothstep(tolerance,tolerance*2.,abs(gap)))*step(.5,rect.z);
            // Walls hidden behind another part of the building in this side's projection (a
            // courtyard's far wing, a set-back storey) have no texels of their own, and the
            // decimated paint there is a patchwork of merged triangles (red and white wedges on
            // 老生物楼) that turned into windowed walls when the detailed model took over. They
            // borrow the front wall's texels instead: same storeys, same window rows.
            if(gap>0. && a.y<.3)match=max(match,mask.b*smoothstep(tolerance,tolerance*2.,gap)*step(.5,rect.z));
            vec3 face=textureGrad(faceColour,sampleUV,dx,dy).rgb;
            float pane=mask.g;
            #ifdef PANES
            // The atlas (≈ 0.85 m a texel) blurs the 2.2 × 1.9 m panes into grey-brown smudges.
            // Its glass coverage is box-filtered, so its ½ level traces the pane edges: threshold it
            // (antialiased) while a pane (2–3 texels) spans ≥ 2 px, and split the texel colour back
            // into plain wall and pane glass (#677A80). Farther out the filtered blend stays.
            if(facadeCrisp>.5){
              vec2 texSize=vec2(textureSize(faceMask,0));
              float sharp=1.-smoothstep(.8,1.4,max(length(dx*texSize),length(dy*texSize)));
              vec3 paneColour=vec3(103.,122.,128.)/255.;
              vec3 wall=mask.g<.85?clamp((face-mask.g*paneColour)/(1.-mask.g),0.,1.):paint.rgb;
              pane=mix(mask.g,clamp((mask.g-.5)/max(fwidth(mask.g),1e-3)+.5,0.,1.),sharp);
              face=mix(wall,paneColour,pane);
            }
            #endif
            match*=faceReady;
            rgb=mix(rgb,face,match);
            glass=mix(glass,pane,match);atlasGlass=pane;atlasMatch=match;
            // The atlas already carries the wall's own pattern; the material grid must not fight it.
            materialDamp=1.-.8*match;
          }
          #endif
          // Flat roofs of the voxel buildings (concrete 11, membrane 7, render 2 and panel 13 tops
          // above the ground floor) take a grey membrane with roll seams and weathering instead of
          // the pale wall colour: from the air a roof is never the brightest surface (critique 5
          // #1; aerials ≈ #6a6a66–#8b8a84). Detail from roofDetail() (no texture fetch), fading
          // with distance. Dark roofs (l < .3) already read right and keep their colour.
          // Flat lids in the tile class 6 (Tsinghua's footprint models, PKU's city blocks such as
          // 方正大厦 and 物理学院楼) carry the orthophoto's sunlit roof mean (≈ #C3BCAD) and read as
          // blank cream boxes beside the landmarks (critique 7 #6): grey ones take the membrane too;
          // coloured glazed tile (chroma) keeps its hue.
          // Measured roof colour (catalog roofTone, orthophoto median): up-facing faces at their own
          // luminance, before the flat-lid membrane below, near and far alike.
          if(n.y>.5 && roofTone.a>.5 && !districtView)rgb=roofTone.rgb*dot(rgb,vec3(.2126,.7152,.0722));
          float roofChroma=max(max(rgb.r,rgb.g),rgb.b)-min(min(rgb.r,rgb.g),rgb.b),surfaceSw=sw;
          bool lid=n.y>.9 && (sw==11.||sw==7.||sw==2.||sw==13.||sw==6. && roofChroma<.13);
          #ifdef OVERVIEW
          // Edge collapse leans flat lids (n.y down to ~.6) and relabels much of them: most
          // overview lids carry class 3 (paint a greenish cream, chroma ≈ .15) or 15 where the detailed
          // model has concrete, render or grey tile (6), and the atlas paints a cream-green top that failed the chroma test.
          // Those lids stayed pale cream while the detailed model's are membrane, so roofs changed
          // tone when it took over (燕东园, 28楼 blocks). Chroma is read from the voxel paint here,
          // as on the detailed model; tile classes keep the strict test (their pitches are real).
          float paintChroma=max(max(paint.r,paint.g),paint.b)-min(min(paint.r,paint.g),paint.b);
          // Class 3 lids judge by the atlas top, which carries the detailed model's colours: the
          // cream-green tops (chroma ≈ .15) are membrane up close, orange and tan ones are not.
          // Grey 'glass' lids (12) are decimation labels too; their sky sheen read pale cyan.
          // Bluish or pinkish pale tops (light-blue roofs) keep their hue.
          bool plain=sw==11.||sw==7.||sw==2.||sw==13.||sw==15. && paintChroma<.13||(sw==3.||sw==12.) && roofChroma<.2 && paintChroma<.22 && rgb.b<rgb.g+.02 && rgb.r<rgb.g+.06;
          lid=n.y>.9 && (plain || sw==6. && paintChroma<.13) || n.y>.6 && plain;
          #endif
          if(lid && aboveBase>3.5){
            // A membrane lid of the tile class samples the concrete swatch, not the barrel tiles:
            // up close the tile atlas turned those roofs pink-brown with ribs (critique 38, 清芬园).
            if(sw==6. || sw==3. || sw==15. || sw==12.)surfaceSw=11.;
            glass=0.;
            float l=dot(rgb,vec3(.3,.59,.11));
            float fp=max(length(dFdx(world.xz)),length(dFdy(world.xz)));
            vec3 membrane=vec3(.43,.43,.42)*(.80+.30*min(l,1.));
            // Stains, seams and gravel (orbit-shadow.js roofDetail).
            membrane=roofDetail(membrane,world.xz,fp,mod(vOwner,97.));
            rgb=mix(rgb,membrane,smoothstep(.30,.45,l));
          }
          vec3 baseColour=rgb;
          vec2 uv=a.y>max(a.x,a.z)?world.xz:(a.x>a.z?vec2(world.z,-world.y):vec2(world.x,-world.y));
          float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
          // Atlas albedo keeps the voxel colour as its base; the normal map adds brick, tile
          // and panel relief to the lighting at close range (see orbit-materials.js).
          MaterialSample m=sampleMaterial(surfaceSw,world,n,rgb);
          rgb=m.albedo;
          #ifdef OVERVIEW
          // The decimated overview labels whole wall strips as glass (material 12, mirror-like);
          // where the atlas matches, its window mask decides how glossy the wall is instead.
          // Otherwise sky sheen turns those walls into pale translucent-looking shells.
          m.rough=mix(m.rough,mix(.76,materialInfo[12].y,atlasGlass),atlasMatch);
          m.f0=mix(m.f0,mix(.02,materialInfo[12].z,atlasGlass),atlasMatch);
          #endif
          if(masonryReady>0. && finish>.5 && a.y<.35 && (sw==2. || sw==15.)){
            bool brick=finish<1.5 ? paint.r>paint.g*1.14 :
              (max(max(paint.r,paint.g),paint.b)<.70 && abs(paint.r-paint.b)<.15);
            if(brick){
              vec2 plane=vec2(dot(world.xz,normalize(vec2(n.z,-n.x))),world.y)/vec2(.92,.82);
              vec2 tileUV=fract(plane)*.992+.004;
              vec2 atlas=vec2((tileUV.x+step(1.5,finish))*.5,tileUV.y);
              vec3 grain=textureGrad(masonry,atlas,dFdx(plane)*vec2(.496,.992),dFdy(plane)*vec2(.496,.992)).rgb;
              float value=dot(grain,vec3(.299,.587,.114));
              float centre=finish<1.5?.30:.36;
              rgb=mix(rgb,baseColour+clamp(value-centre,-.20,.20)*.45,(1.-smoothstep(.065,.20,footprint))*masonryReady);
            }
          }
          if(districtView){
            int zone=int(texture2D(districtTex,(world.xz-bounds.xy)/bounds.zw).r*255.+.5);
            if(zone>0)rgb=mix(rgb,zoneColors[zone-1],activeZone==0 || zone==activeZone?.55:.13);
          }
          #ifdef FACADES
          Facade fac=facadeShade(baseColour,rgb,world,n,sw,footprint);
          rgb=fac.rgb;glass=max(glass,fac.glass);
          #endif
          // Measured wall colour (catalog tone) after any facade repaint: walls only, at their own
          // luminance, so trims and grain stay; clear glass keeps its colour. The far atlas texel is a
          // filtered wall/pane blend (glass = pane coverage, often .3–.6 on a residential wall), so
          // only mostly-glass texels are spared.
          if(abs(n.y)<.5 && wallTone.a>.5 && !districtView)rgb=mix(rgb,wallTone.rgb*dot(rgb,vec3(.2126,.7152,.0722)),1.-smoothstep(.55,.9,glass));
          // Snow on roofs and ledges (orbit-shadow.js roofSnow): it hides the tile relief and gloss.
          float snowLid=aboveBase>.6?roofSnow(n,world.xz):0.;
          if(snowLid>0.){
            rgb=mix(rgb,ROOF_SNOW,snowLid);glass*=1.-snowLid;
            m.rough=mix(m.rough,.92,snowLid);m.f0=mix(m.f0,.02,snowLid);m.normal=normalize(mix(m.normal,n,snowLid*.8));
          }
          // Contact shade along the base of walls stands buildings on the ground.
          float contact=1.-.30*(1.-a.y)*exp(-max(0.,aboveBase)/2.4);
          vec3 outColor=surfaceLight(rgb*contact,world+n*lift,m.normal,.82,.55,.12,m.rough,m.f0);
          #ifdef FACADES
          outColor=facadeGlass(outColor,world,n,fac,envSky,envBeam,envSun,envDark,envPhysical);
          if(fac.lit>=0.)glass=0.;
          #endif
          // Night windows: rooms lit on a hash at the building's evening occupancy (dorms bright,
          // offices sparse). Farther out a pane is under a pixel and the atlas mask averages to
          // little or nothing, so walls take the mean pane share above the ground floor and the
          // occupancy, a touch brighter: the warm speckle of a campus at night from the air.
          float distant=smoothstep(180.,850.,envSpan);
          float paneShare=max(glass,distant*.34*smoothstep(1.,3.,aboveBase));
          if(envPhysical>.5 && envDark>.0 && paneShare>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            // Rooms stay a speckle while one spans ≥ 3 px (well into the overview), then blur to the mean.
            float blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*(1.+2.3*distant)*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let X1=t(!0),G1=t(!1),L1=t(!0,!0),V1=t(!1,!0);B0(G1),B0(V1);let y1=!1,w1=!1,E1=null;function l1(){if(w1||P1)return;w1=!0;let I=new N1.BufferGeometry;I.setAttribute("position",new N1.Float32BufferAttribute(new Float32Array(9),3)),I.setAttribute("tint",new N1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),I.setAttribute("owner",new N1.Float32BufferAttribute(new Float32Array(3),1)),I.setAttribute("roofNormal",new N1.Int8BufferAttribute(new Int8Array(12),4,!0));let y=new N1.Group;y.add(new N1.Mesh(I,V1),new N1.Mesh(I,L1));for(let l of y.children)l.frustumCulled=!1;x8(y,()=>{if(I.dispose(),P1)return;y1=!0,s1(),Q()})}let d1=()=>new Set(r1.map((I)=>I.owner));function s1(){if(!y1)return;let I=d1(),y=new Set;for(let f1 of X2.keys())y.add(f1);let l=(f1,b1)=>{let J2=!y.has(f1)&&W[f1]===255,m1=J2&&!I.has(f1)?V1:J2?K(f1,b1):G1;if(!Array.isArray(m1)&&b1.geometry.groups.length)b1.geometry.clearGroups(),b1.geometry.userData.splitKey=null;if(b1.material!==m1){b1.material=m1;let Z2=Array.isArray(m1)?G1:m1;for(let _2 of b1.children)if(_2.material===G1||_2.material===V1)_2.material=Z2}};for(let[f1,b1]of e)l(f1,b1);let M1=o1?.requested();if(M1!=null&&o1.showing(M1))for(let f1 of o1.meshes())l(M1,f1);let q1=(f1)=>y.has(f1)||I.has(f1);if(E1)for(let[f1,b1]of w.entries())i(b1,E1[f1],q1);if(g1)i(g1,null,q1,y.size+I.size)}let m=[L1,X1];function i(I,y,l,M1){let q1=I.geometry,f1=L1,b1=null,J2=y?y.some(l):M1>0;if(J2&&!A2.size)f1=X1;else if(J2){f1=m,b1=[];let m1=(Z2,_2)=>{let L2=A2.get(Z2);if(!L2||!L2[1])return;let N2=b1.at(-1);if(N2&&N2[2]===_2&&N2[0]+N2[1]===L2[0])N2[1]+=L2[1];else b1.push([L2[0],L2[1],_2])};if(y)for(let Z2 of y)m1(Z2,l(Z2)?1:0);else for(let Z2 of A2.keys())m1(Z2,l(Z2)?1:0)}if(!b1&&!q1.groups.length){I.material=f1;return}if(q1.clearGroups(),b1)for(let[m1,Z2,_2]of b1)q1.addGroup(m1,Z2,_2);I.material=f1}function K(I,y){let l=r1.slice(0,8).filter((b1)=>b1.owner===I).map((b1)=>b1.box),M1=l.map((b1)=>b1.join(",")).join(";"),q1=y.geometry,f1=y.userData.split;if(f1?.key!==M1){let b1=q1.getAttribute("position").array,J2=q1.index?.array,m1=J2?J2.length:q1.getAttribute("position").count,_2=[],L2=-1,N2=0,Z8=(V2)=>{if(L2>=0&&L2<2&&V2>N2)_2.push([N2,V2-N2,L2])};for(let V2=0;V2<m1/3;V2++){let a2=J2?J2[V2*3]*3:V2*9,B8=J2?J2[V2*3+1]*3:V2*9+3,h8=J2?J2[V2*3+2]*3:V2*9+6,S8=!0,p2=!1;for(let W2 of l){let M8=!1,p8=!0;for(let l2=0;l2<3;l2++){let m8=b1[a2+l2],a8=b1[B8+l2],j8=b1[h8+l2];if(m8<W2[l2]-0.01&&a8<W2[l2]-0.01&&j8<W2[l2]-0.01||m8>W2[l2+3]+0.01&&a8>W2[l2+3]+0.01&&j8>W2[l2+3]+0.01)M8=!0;if(!(Math.min(m8,a8,j8)>W2[l2]+0.01&&Math.max(m8,a8,j8)<W2[l2+3]-0.01))p8=!1}if(p8){p2=!0;break}if(!M8)S8=!1}let T1=p2?L2===1?1:2:S8?0:1;if(T1!==L2)Z8(V2*3),L2=T1,N2=V2*3}Z8(m1);let T8=[];for(let V2 of _2){let a2=V2[2]===0&&V2[1]<3000?[V2[0],V2[1],1]:V2,B8=T8.at(-1);if(B8&&B8[2]===a2[2]&&a2[0]-B8[0]-B8[1]<=(a2[2]===1?3000:0))B8[1]=a2[0]+a2[1]-B8[0];else T8.push([...a2])}f1=y.userData.split={key:M1,groups:T8,materials:f1?.materials||[V1,G1]}}if(q1.userData.splitKey!==M1||!q1.groups.length){q1.clearGroups();for(let[b1,J2,m1]of f1.groups)q1.addGroup(b1,J2,m1);q1.userData.splitKey=M1}return f1.materials}let R=new N1.BufferGeometry;R.setAttribute("position",new N1.Float32BufferAttribute(new Float32Array(9),3)),R.setAttribute("tint",new N1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),R.setAttribute("owner",new N1.Float32BufferAttribute(new Float32Array(3),1));let n=new N1.Mesh(R,X1);n.frustumCulled=!1,$.add(n);let k,b=null,u=0,w=[],e=new Map,A1=new Map,D1=new N1.Vector3,S1=new N1.Matrix4,z1=new N1.Frustum,u1=new N1.Frustum,S=new N1.Frustum,c=new N1.Matrix4,g=new N1.Vector3,f=new N1.Vector2,v=Y.map((I)=>new N1.Box3(new N1.Vector3(...I.bounds.slice(0,3)),new N1.Vector3(...I.bounds.slice(3)))),K1=v.map((I)=>I.getSize(new N1.Vector3).length()),Y1=new Map,_1=3,j1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),F1=new Set,h=[],B1=[],O1=new Set,P1=!1,k1=!1,D2=new Float64Array(Y.length),i1=new Set,r1=[];for(let I=0;I<Y.length;I++){let y=Y[I],l=Math.floor(y.origin[0]/180)+","+Math.floor(y.origin[2]/180);if(!A1.has(l))A1.set(l,[]);A1.get(l).push({index:I,origin:y.origin,count:y.count,offset:y.offset,retint:y.retint,bounds:y.bounds})}function I2(I,y){let l=new N1.BufferGeometry;if(l.setAttribute("position",new N1.BufferAttribute(I.position,3)),l.setAttribute("tint",new N1.BufferAttribute(I.tint,4,!0)),l.setAttribute("owner",new N1.BufferAttribute(I.owner,1)),I.roof)l.setAttribute("roofNormal",new N1.BufferAttribute(I.roof,4,!0));if(I.index)l.setIndex(new N1.BufferAttribute(I.index,1));if(I.box&&I.box[0]<=I.box[3]){let q1=I.box;l.boundingBox=new N1.Box3(new N1.Vector3(q1[0],q1[1],q1[2]),new N1.Vector3(q1[3],q1[4],q1[5])),l.boundingSphere=l.boundingBox.getBoundingSphere(new N1.Sphere)}else b5(l,I.position);let M1=new N1.Mesh(l,y);if(M1.renderOrder=f8,y===X1)M1.layers.enable(2),$.add(M1);else x8(M1,()=>{if(!M1.userData.gone)$.add(M1),Q()});return M1}let g1=null,w2=!1;function B2(I,y,l){let M1=new N1.BufferGeometry;M1.setAttribute("position",new N1.BufferAttribute(I.position,3)),M1.setAttribute("tint",new N1.BufferAttribute(I.tint,4,!0)),M1.setAttribute("owner",new N1.BufferAttribute(I.owner,1));let q1=I.position;for(let[b1,[J2,m1]]of y.entries()){let Z2=new N1.BufferGeometry;for(let N2 of["position","tint","owner"])Z2.setAttribute(N2,M1.getAttribute(N2));Z2.setDrawRange(J2,m1);let _2=Z2.boundingBox=new N1.Box3;if(l&&m1)_2.min.fromArray(l,b1*6),_2.max.fromArray(l,b1*6+3);else for(let N2=J2;N2<J2+m1;N2++)_2.expandByPoint(D1.set(q1[N2*3],q1[N2*3+1],q1[N2*3+2]));Z2.boundingSphere=_2.getBoundingSphere(new N1.Sphere);let L2=new N1.Mesh(Z2,X1);L2.renderOrder=f8,L2.layers.enable(2),$.add(L2),w.push(L2)}let f1=[...A1.values()];if(f1.length===y.length)E1=f1.map((b1)=>b1.map((J2)=>J2.index));if(l){M1.boundingBox=new N1.Box3;for(let b1 of w)M1.boundingBox.union(b1.geometry.boundingBox);M1.boundingSphere=M1.boundingBox.getBoundingSphere(new N1.Sphere)}else M1.computeBoundingBox(),M1.computeBoundingSphere();g1=new N1.Mesh(M1,X1),g1.renderOrder=f8,g1.visible=!1,$.add(g1);for(let b1 of i1)$8(b1,!0);for(let b1 of new Set(r1.map((J2)=>J2.owner)))e1(b1)}let O2=new Map,A2=new Map;function d2(I=(y)=>Y[y].count){A2.clear();let y=0;for(let l of A1.values())for(let M1 of l){let q1=I(M1.index);A2.set(M1.index,[y,q1*3]),y+=q1*3}}d2();function x2(I,y){let[l,M1]=A2.get(y);I.addUpdateRange(l*3,M1*3),I.needsUpdate=!0}function $8(I,y){if(!g1)return;let l=g1.geometry.getAttribute("position"),M1=l.array,[q1,f1]=A2.get(I);if(y&&!O2.has(I)){if(!f1)return;O2.set(I,M1.slice(q1*3,(q1+f1)*3));for(let b1=q1+1;b1<q1+f1;b1++)M1.copyWithin(b1*3,q1*3,q1*3+3);x2(l,I)}else if(!y&&O2.has(I))M1.set(O2.get(I),q1*3),O2.delete(I),x2(l,I)}let M2=new Map;function e1(I){if(!g1)return;let y=g1.geometry.getAttribute("position"),l=y.array,M1=M2.get(I);if(M1)M1.idx.forEach((m1,Z2)=>l.set(M1.keep.subarray(Z2*3,Z2*3+3),m1*3)),M2.delete(I);let q1=r1.filter((m1)=>m1.owner===I).map((m1)=>m1.box),f1=[],[b1,J2]=A2.get(I);if(q1.length)for(let m1=b1;m1<b1+J2;m1+=3){let Z2=(l[m1*3]+l[m1*3+3]+l[m1*3+6])/3,_2=(l[m1*3+1]+l[m1*3+4]+l[m1*3+7])/3,L2=(l[m1*3+2]+l[m1*3+5]+l[m1*3+8])/3;if(q1.some((N2)=>Z2>N2[0]&&Z2<N2[3]&&_2>N2[1]&&_2<N2[4]&&L2>N2[2]&&L2<N2[5]))f1.push(m1,m1+1,m1+2)}if(f1.length){let m1=new Float32Array(f1.length*3);f1.forEach((Z2,_2)=>m1.set(l.subarray(Z2*3,Z2*3+3),_2*3));for(let Z2=0;Z2<f1.length;Z2+=3){let _2=f1[Z2]*3;for(let L2 of[f1[Z2+1],f1[Z2+2]])l.set(l.subarray(_2,_2+3),L2*3)}M2.set(I,{idx:f1,keep:m1})}x2(y,I)}let J8=new Set,v2=0,r2=null,X2=new Map,k2=[];function Z1(I){v2=0,k2.length=0,$.updateMatrixWorld();for(let[y,l]of X2){k2.push(v[y].clone().applyMatrix4($.matrixWorld));let M1=Math.min(1,(I-l.start)/200);if(W[y]=Math.round(l.from+(l.to-l.from)*M1),M1===1){if(X2.delete(y),!l.to&&e.has(y))e.get(y).visible=!1}}if(U.needsUpdate=!0,s1(),Q.damage)Q.damage(k2);else Q();if(X2.size)v2=requestAnimationFrame(Z1)}function U1(I,y,l=0){let M1=y?255:0;if(X2.get(I)?.to===M1||!X2.has(I)&&W[I]===M1)return;if(l&&!M1){if(X2.delete(I),W[I]=0,U.needsUpdate=!0,s1(),l>1)Q();return}if(X2.set(I,{from:W[I],to:M1,start:performance.now()}),s1(),!v2)v2=requestAnimationFrame(Z1)}function n1(){s1();for(let I of J8){let y=e.get(I);if(y)y.visible=!o1.showing(I);let l=y||o1.showing(I)?255:0;U1(I,l!==0)}Q()}let o1=T5(Y,V,(I)=>I2(I,G1),(I)=>{I.userData.gone=!0,$.remove(I),I.geometry.dispose()},n1);function Q2(I){let y=e.get(I);if(!y)return;y.userData.gone=!0,$.remove(y),y.geometry.dispose();for(let l of y.children)l.geometry.dispose();e.delete(I),W[I]=0,U.needsUpdate=!0}function t1(){if(!B()||!k1||P1)return;while(F1.size<_1){let I=(M1)=>!e.has(M1)&&!O1.has(M1)&&!F1.has(M1),y=h.find(I)??B1.find(I);if(y===void 0)return;F1.add(y);let l=Y[y];k.postMessage({key:y,url:A+"models/"+l.file+".bin.gz"+V,roofs:!0,glazing:!0,groups:[[{index:y,origin:l.origin,offset:0,count:l.detail,retint:l.retint}]]})}}function H2(I){if(P1||k1)return;if(++u>=3){console.error(A+"campus.bin.gz",I),D();return}X.full=null,console.warn("Retrying overview",A,I),setTimeout(()=>{if(P1)return;X.reload().then((y)=>{b={...b,compressed:y},k.postMessage(b)},(y)=>{console.error(A+"campus.bin.gz",y),D()})},y3(u))}function a1(){if(X.worker?.failed)X.worker.terminate();k=X.worker&&!X.worker.failed?X.worker:new Worker(s5),X.worker=null,k.onmessage=h2,k.onerror=(I)=>{if(I.preventDefault?.(),k.terminate(),P1)return;if(++T2>=3){console.error("Geometry worker",A,I.message),D();return}setTimeout(()=>{if(P1)return;if(a1(),F1.clear(),!k1&&b)k.postMessage(b);else t1();if(Y8&&!P8)t8.then(S2)},y3(T2))}}let T2=0;function h2({data:I}){if(P1)return;if(I.error){if(I.key==="base"){H2(I.error);return}if(I.key==="full"){U8(I.error);return}let y=I.key,l=(Y1.get(y)||0)+1;if(Y1.set(y,l),O1.add(y),F1.delete(y),l<3)setTimeout(()=>{O1.delete(y),t1()},l*1200);t1();return}if(I.batch){if(I.key==="base")$.remove(n),R.dispose();if(I.key==="full"){f2(I);return}if(I.key==="base"&&I.counts)d2((y)=>I.counts[y]);if(I.key==="base"&&I.ranges)B2(I.batch,I.ranges,I.boxes);else if(I.key==="base"){let y=I2(I.batch,X1);w.push(y)}else if(h.includes(I.key)||B1.includes(I.key)){let y=h.includes(I.key),l=I2(I.batch,G1);if(e.set(I.key,l),l.visible=y&&!o1.showing(I.key),y)U1(I.key,!0);let M1=g5(Y[I.key],I.key,A);if(M1){let q1=new N1.Mesh(M1,G1);q1.renderOrder=f8,l.add(q1)}s1()}Q()}if(I.done){if(I.key==="full")return;if(I.key==="base"){if(!k1)k1=!0,H(),l1();if(X.full&&!Y8)Y8=!0,t8.then(S2)}else F1.delete(I.key);t1()}}let Y8=!1,P8=!1,R8=0;function S2(){if(P1)return;X.full().then((I)=>{if(!P1)k.postMessage({key:"full",compressed:I,groups:[...A1.values()],merged:!0})},U8)}function U8(I){if(P1)return;if(++R8<3)setTimeout(S2,y3(R8));else console.warn("Full overview",A,I?.message||I)}function f2({batch:I,ranges:y,boxes:l}){if(P1||!I||P8)return;P8=!0;for(let M1 of w)$.remove(M1),M1.geometry.dispose();if(w.length=0,g1)$.remove(g1),g1.geometry.dispose(),g1=null;O2.clear(),M2.clear(),d2(),B2(I,y,l),g1.visible=w2;for(let M1 of w)M1.visible=!w2;s1(),Q()}a1(),X.geometry.then(({blob:I,error:y})=>{if(y){console.error("Overview geometry",A,y),D();return}b={key:"base",compressed:I,groups:[...A1.values()],merged:!0},k.postMessage(b)});let V8=v.reduce((I,y)=>I.union(y),new N1.Box3),u8=null;function s8(){return u8??=X.appearance().then((I)=>{if(!I||P1)return;if(a){for(let y of I.atlas.textures)y.dispose();return}Q1(I.atlas),a=I.full,Q()}),u8}X.geometry=null;let q8=!1;function I8(){if(q8||!r2||P1)return;q8=!0,queueMicrotask(()=>{if(q8=!1,!P1)r8.update(...r2)})}let r8={inView(I){return I.updateMatrixWorld(),z1.setFromProjectionMatrix(S1.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),z1.intersectsBox(V8)},requestAppearance:s8,surfaces(){return g1?{position:g1.geometry.getAttribute("position").array,owner:g1.geometry.getAttribute("owner").array,models:Y}:null},setWide(I){if(w2=I,!g1||g1.visible===I)return;g1.visible=I;for(let y of w)y.visible=!I},shadowPass(I){if(!g1)return;if(w2){if(I)g1.layers.enable(2);else g1.layers.disable(2);return}g1.visible=I;for(let y of w)y.visible=!I;if(I)g1.layers.enable(2);else g1.layers.disable(2)},update(I,y,l,M1){if(r2=[I,y,l,M1],S1.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),z1.setFromProjectionMatrix(S1),!u8&&z1.intersectsBox(V8))C3.then(s8);let q1=l/Math.max(1,y.clientHeight);if(k1&&q1<1.5)M(z1);if(D1.copy(g).project(I),g.copy(I.position),Math.hypot(D1.x,D1.y)<2)f.set(-D1.x,-D1.y);else f.set(0,0);if(f.lengthSq()>0.000001)f.normalize();c.makeScale(0.5555555555555556,0.5555555555555556,1),c.elements[12]=-f.x*0.35,c.elements[13]=-f.y*0.35,u1.setFromProjectionMatrix(c.multiply(S1));let f1=[],b1=[];for(let T1=0;T1<Y.length;T1++){let W2=Y[T1];if(i1.has(T1)||!u1.intersectsBox(v[T1]))continue;let M8=K1[T1]*y.clientHeight/l,p8=J8.has(T1),l2=W2.id===M1;if(M8<(p8?41:62)&&!l2)continue;D1.fromArray(W2.origin).project(I);let m8=Math.hypot(D1.x,D1.y);if(!z1.intersectsBox(v[T1])){b1.push([M8/(1+0.8*m8)*(1+0.6*Math.max(0,(D1.x*f.x+D1.y*f.y)/Math.max(m8,0.001))),T1]);continue}f1.push([l2?1/0:M8,T1,p8])}f1.sort((T1,W2)=>W2[0]-T1[0]),b1.sort((T1,W2)=>W2[0]-T1[0]);let{triangleBudget:J2,nearModels:m1,textureSize:Z2}=P2(),_2=Z2>=1024;h=[];let L2=0;if(j1)f1.length=b1.length=0;for(let T1 of[!0,!1])for(let[W2,M8,p8]of f1){if(p8!==T1&&W2!==1/0||h.includes(M8))continue;if(h.length&&(L2+Y[M8].detail>J2||h.length>=m1))continue;h.push(M8),L2+=Y[M8].detail}B1=[];let N2=0;for(let[,T1]of b1){if(B1.length>=m1/2||N2+Y[T1].detail>J2*0.5)break;B1.push(T1),N2+=Y[T1].detail}let Z8=new Set(h);if(J8=Z8,_2&&k1&&!a&&Date.now()>=p)p=1/0,M3.then(()=>I0(A,V,"","low")).then((T1)=>{if(P1)return;Q1(T1),a=!0,Q()}).catch(()=>{p=Date.now()+30000});if(k1&&!z)z=!0,M3.then(()=>{if(P1)return;let T1=V5();if(T1.albedo!=="materials-preview")o(T1.albedo,"art/3d/"+T1.albedo+".webp",(W2)=>{x.palette.value=W2});if(T1.normal)o(T1.normal,"art/3d/"+T1.normal+".webp",(W2)=>{x.paletteNormal.value=W2,C(x.paletteDetail)})});if(k1&&T&&!x.masonryReady.value&&!F)F=!0,M3.then(()=>j3("campus-masonry")).then((T1)=>{if(P1)return;x.masonry.value=T1,C(x.masonryReady),Q()}).catch(()=>{}).finally(()=>{F=!1});let T8=null,V2=1/0;if(q1<0.125)for(let T1 of h){if(!Y[T1].parts)continue;D1.fromArray(Y[T1].origin).project(I);let W2=Y[T1].id===M1?0:Math.hypot(D1.x,D1.y)*(o1.showing(T1)?0.8:1);if(W2<0.9&&W2<V2)V2=W2,T8=T1}o1.update(T8);let a2=performance.now(),B8=new Set(B1);for(let T1 of h)D2[T1]=a2;let h8=[...e.keys()].filter((T1)=>!Z8.has(T1)&&!X2.has(T1)).sort((T1,W2)=>B8.has(W2)-B8.has(T1)||D2[W2]-D2[T1]),S8=0,p2=J2*(u2.tier==="low"?0.6:1);for(let T1 of h8)if((S8+=Y[T1].detail)>p2)Q2(T1);c.makeScale(0.7407407407407407,0.7407407407407407,1),S.setFromProjectionMatrix(c.multiply(S1));for(let[T1,W2]of e){let M8=Z8.has(T1)||z1.intersectsBox(v[T1])?0:S.intersectsBox(v[T1])?2:1;U1(T1,Z8.has(T1),M8),W2.visible=(Z8.has(T1)||W[T1]>0)&&!o1.showing(T1)}t1()},inspect(I){let y=Y.findIndex((l)=>l.id===I);return{index:y,replaced:i1.has(y),mask:W[y],near:e.has(y),nearVisible:e.get(y)?.visible,parts:o1.showing(y),partMeshes:o1.meshes().length,desired:h.includes(y),ahead:B1.includes(y),pending:[...F1]}},streaming(){let I=(y)=>[...y].map((l)=>Y[l].id);return{desired:I(h),ahead:I(B1),near:I(e.keys()),pending:I(F1),failed:I(O1),triangles:h.reduce((y,l)=>y+Y[l].detail,0),inView:Y.map((y,l)=>[y.id,u1.intersectsBox(v[l]),z1.intersectsBox(v[l]),Math.round(K1[l]*r2[1].clientHeight/r2[2]),y.detail,W[l],i1.has(l),y.file,y.bounds.map((M1)=>Math.round(M1))]).filter((y)=>y[2]).map((y)=>y.join("|"))}},replace(I,y){let l=Y.findIndex((M1)=>M1.id===I);if(l<0)return!1;if(y){if(i1.add(l),X2.delete(l),h=h.filter((M1)=>M1!==l),J8.delete(l),Q2(l),W[l]=255,o1.showing(l)||o1.requested()===l)o1.update(null);$8(l,!0)}else i1.delete(l),W[l]=0,$8(l,!1);return U.needsUpdate=!0,s1(),Q(),I8(),!0},clip(I,y,l){let M1=Y.findIndex((q1)=>q1.id===I);if(M1<0)return!1;if(r1=r1.filter((q1)=>q1.owner!==M1||!y.includes(q1.box)),l)for(let q1 of y)r1.push({owner:M1,box:q1});if(r1.length>8)console.warn("Too many clip boxes",r1.length);return r1.slice(0,8).forEach((q1,f1)=>{x.clipLo.value[f1].fromArray(q1.box,0),x.clipHi.value[f1].fromArray(q1.box,3),x.clipOwner.value[f1]=q1.owner}),x.clipCount.value=Math.min(8,r1.length),e1(M1),s1(),Q(),!0},pick(I){let y=I.intersectObjects([...e.values()].filter((l)=>l.visible).concat(o1.meshes(),w),!1);for(let l of y){let M1=l.object.geometry.getAttribute("owner").getX(l.face.a);if((l.object===g1||w.includes(l.object))&&W[M1])continue;return{id:Y[M1].id,distance:l.distance}}}};return r8}function r5($,X,Q,H,D){let J=Math.ceil(2*H/1.5),A=X-H,B=Q-H,G=new Float32Array(J*J).fill(-1e4),N=new Float32Array(J*J).fill(-1e4),V=new Float32Array(J*J).fill(1e4),Y=(W,U)=>[Math.floor((W-A)/1.5),Math.floor((U-B)/1.5)],M=(W,U,P,E,j,L)=>{let[_,q]=Y(W,U),[F,z]=Y(P,E);for(let T=Math.max(0,q);T<=Math.min(J-1,z);T++)for(let x=Math.max(0,_);x<=Math.min(J-1,F);x++){if(L&&!L(A+(x+0.5)*1.5,B+(T+0.5)*1.5))continue;let s=T*J+x;if(j>G[s])G[s]=j}};for(let{position:W,owner:U,models:P}of $.meshes){let E=new Uint8Array(P.length);P.forEach((j,L)=>{if(D.has(j.id))E[L]=1});for(let j=0;j+8<W.length;j+=9){let L=W[j],_=W[j+2],q=W[j+3],F=W[j+5],z=W[j+6],T=W[j+8],x=Math.min(L,q,z),s=Math.max(L,q,z),$1=Math.min(_,F,T),J1=Math.max(_,F,T);if(s<A||x>A+J*1.5||J1<B||$1>B+J*1.5)continue;if(E[U[j/3]])continue;let o=(q-L)*(T-_)-(z-L)*(F-_);if(Math.abs(o)<0.0001)continue;let a=Math.max(W[j+1],W[j+4],W[j+7]);if(s-x<1.5&&J1-$1<1.5){M(x,$1,s,J1,a);continue}let p=Math.sign(o);M(x,$1,s,J1,a,(C,Q1)=>p*((q-L)*(Q1-_)-(C-L)*(F-_))>=-0.6&&p*((z-q)*(Q1-F)-(C-q)*(T-F))>=-0.6&&p*((L-z)*(Q1-T)-(C-z)*(_-T))>=-0.6)}}for(let{id:W,bounds:U}of $.boxes||[]){if(D.has(W))continue;let P=(U[3]-U[0])*0.08,E=(U[5]-U[2])*0.08;M(U[0]+P,U[2]+E,U[3]-P,U[5]-E,U[4])}for(let[W,U,P,E,j]of $.trees||[]){if(Math.abs(W-X)>H+j||Math.abs(U-Q)>H+j)continue;let[L,_]=Y(W-j,U-j),[q,F]=Y(W+j,U+j);for(let z=Math.max(0,_);z<=Math.min(J-1,F);z++)for(let T=Math.max(0,L);T<=Math.min(J-1,q);T++){let x=A+(T+0.5)*1.5-W,s=B+(z+0.5)*1.5-U;if(x*x+s*s>j*j)continue;let $1=z*J+T;N[$1]=Math.max(N[$1],P),V[$1]=Math.min(V[$1],E)}}return{n:J,x0:A,z0:B,solid:G,crown:N,crownLow:V}}function U3($,X,Q,H,D=!0,J=null){let A=Math.PI/180,B=Math.cos(H*A),G=[Math.sin(Q*A)*B,Math.sin(H*A),Math.cos(Q*A)*B],[N,V,Y,M,W,U]=X,P=Math.max(1,W-V),E=[],j=(o,a,p,C,Q1,t)=>{let X1=o*G[0]+a*G[2];if(X1<0.12)return;for(let G1=0;G1<5;G1++)for(let[L1,V1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let y1=(G1+0.5)/5,w1=Math.min(1.5,P*0.3);E.push([p+(Q1-p)*y1+o*0.6,V+w1+(P-w1)*L1*0.9,C+(t-C)*y1+a*0.6,X1*V1])}};j(0,1,N,U,M,U),j(0,-1,N,Y,M,Y),j(1,0,M,Y,M,U),j(-1,0,N,Y,N,U);for(let o=0;o<3;o++)for(let a=0;a<3;a++)E.push([N+(M-N)*(o+0.5)/3,W+0.3,Y+(U-Y)*(a+0.5)/3,0.35]);if(J)for(let o of[-3,0,3])for(let a of[1.2,3.5,Math.min(P,8)]){let p=J[0]+G[2]*o+G[0]*0.8,C=J[1]-G[0]*o+G[2]*0.8;E.push([p,V+a,C,3])}let{n:L,x0:_,z0:q,solid:F,crown:z,crownLow:T}=$,x=-1e4;for(let o=0;o<F.length;o++){if(F[o]>x)x=F[o];if(z[o]>x)x=z[o]}let s=1.0499999999999998/Math.max(0.2,Math.hypot(G[0],G[2])),$1=0,J1=0;for(let[o,a,p,C]of E){let Q1=0;for(let t=s;;t+=s){let X1=o+G[0]*t,G1=a+G[1]*t,L1=p+G[2]*t;if(G1>x)break;let V1=Math.floor((X1-_)/1.5),y1=Math.floor((L1-q)/1.5);if(V1<0||y1<0||V1>=L||y1>=L)break;let w1=y1*L+V1;if(G1<F[w1]+2){Q1=1;break}if(D&&G1<z[w1]&&G1>T[w1]){if(Q1+=0.3,Q1>=1){Q1=1;break}}}$1+=Q1*C,J1+=C}return J1?$1/J1:0}var u3=35,h3=20,L0=14,E0=24;function a5($,X,Q,H,{turn:D=!0,maxPitch:J=u3,turnLimit:A=45,trees:B=!0,entrance:G=null}={}){let N=D?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((M)=>Math.abs(M)<=A):[0],V=[H];for(let M=Math.ceil((H+1)/5)*5;M<=J;M+=5)V.push(M);let Y={azimuth:Q,pitch:H,hidden:U3($,X,Q,H,B,G),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let M of N)for(let W of V){if(!M&&W===H)continue;let U=U3($,X,Q+M,W,B,G),P=U+0.0045*Math.abs(M)+0.006*(W-H);if(P<Y.cost)Y={azimuth:Q+M,pitch:W,hidden:U,cost:P}}return Y}function t5($,X,Q,{entrance:H=null,aspect:D=1,free:J=1,shift:A=0,low:B=0.22,extent:G=0,least:N=22,wall:V=0,roof:Y=1,over:M=Y}={}){let W=X*Math.PI/180,U=Q*Math.PI/180,P=Math.sin(W),E=Math.cos(W),j=Math.cos(W),L=-Math.sin(W),_=($[0]+$[3])/2,q=($[2]+$[5])/2,F=($[3]-$[0])/2,z=($[5]-$[2])/2,T=_,x=q;if(H)[T,x]=H;else if(Math.max(F,z)>10.5){let l1=0.92*Math.min(Math.abs(P)>0.001?F/Math.abs(P):1e9,Math.abs(E)>0.001?z/Math.abs(E):1e9);T=_+P*l1,x=q+E*l1}let s=0,$1=0,J1=0;for(let l1 of[$[0],$[3]])for(let d1 of[$[2],$[5]])for(let s1 of[$[1],$[4]]){let m=l1-T,i=d1-x,K=m*j+i*L;s=Math.min(s,K),$1=Math.max($1,K),J1=Math.max(J1,-(m*P+i*E)*Math.sin(U)+(s1-$[1])*Math.cos(U))}let a=1.08*Math.min($1-s,H?90:1e9)/Math.max(D,0.8),p=J1/((0.47+B)*J),C=G||Math.max(N,a,Math.min(p,1.5*Math.max(a,40)*Math.max(1,0.75/J))),Q1=(V||$[4]-$[1])*Math.cos(U),t=Math.max(0,J1-Q1),X1=A-B*J,G1=(l1)=>Math.max(0,(0.5-X1)*l1-Q1)/l1,V1=[((l1)=>Math.min(t/l1,G1(l1)))(C),G1(C)];if(V1[0]>M){if(C=Math.max(N,Math.min(C,Q1/Math.max(0.05,0.5-X1-Y))),G1(C)>Y)X1=Math.min(A+0.08,0.5-Y-Q1/C)}let y1=C*D,w1=Math.max(-y1/6,Math.min(y1/6,(s+$1)/2)),E1=-X1*C/Math.max(0.2,Math.sin(U));return{target:[T-P*E1+j*w1,$[1],x-E*E1+L*w1],extent:C,entrance:[T,x],width:$1-s,roof:[...V1,G1(C)]}}import*as F2 from"three";var e5={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},I3=48,i8=0.9,p3=1.12,W7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],$6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],G7=[0.25,0.2,0.06,0.24,0.28,0.1],P0={...I1,bikeExtras:{value:1},bikeScale:{value:0.05}},D7=`
attribute vec4 iPose;attribute vec4 iColor;attribute float part;
uniform float bikeExtras,bikeScale;
varying vec2 vUv;varying vec3 vWorld,vNormal,vColor;varying float vPart,vAlong;
void main(){
  // part: 0 card, 1 handlebar, 2 saddle top, 3 basket (iColor.a flags a basket).
  if((part>.5&&bikeExtras<.5)||(part>2.5&&iColor.a<.5)){gl_Position=vec4(0.,0.,2.,1.);return;}
  float c=cos(iPose.w),s=sin(iPose.w);
  // Away from close-ups a card seen nearly edge-on is a vertical stick, and a row along the
  // view axis stacks into a black comb. Once a bike is under ~60 px long such cards turn to
  // the camera at front-view width (handlebar ≈ 0.6 m): a row parked nose to the wall then
  // reads as a continuous low band of wheels and frames.
  vec3 forward=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);
  float facing=abs(dot(vec3(-s,0.,c),forward));
  // Looking along a row (cards face-on, the camera not overhead): see the fragment shader.
  vAlong=smoothstep(.72,.9,facing)*smoothstep(.8,.55,abs(forward.y))*smoothstep(.006,.012,bikeScale);
  if(part<.5 && bikeScale>.03 && facing<.4){
    vec2 right=normalize(vec2(viewMatrix[0][0],viewMatrix[2][0]));
    vec3 p=vec3(right.x*position.x*.34,position.y,right.y*position.x*.34)+iPose.xyz;
    vNormal=normalize(vec3(forward.x,0.,forward.z));
    vUv=uv;vWorld=p;vColor=iColor.rgb;vPart=part;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);return;
  }
  vec3 p=vec3(c*position.x-s*position.z,position.y,s*position.x+c*position.z)+iPose.xyz;
  vNormal=vec3(c*normal.x-s*normal.z,normal.y,s*normal.x+c*normal.z);
  vUv=uv;vWorld=p;vColor=iColor.rgb;vPart=part;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,U7=`
${o2}
varying vec2 vUv;varying vec3 vWorld,vNormal,vColor;varying float vPart,vAlong;
float seg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));}
void main(){
  vec3 ink;
  if(vPart<.5){
    vec2 q=vUv;
    // Lines never get thinner than ~0.9 px: far rows keep a silhouette instead of shimmering away.
    float px=max(length(dFdx(q)),length(dFdy(q)));
    // Mid zoom (a bike 15–45 px long): thick 0.9 px strokes turned every bike into black
    // spikes. Draw the averaged look instead: wheels as soft grey discs (tyre, spokes and the
    // ground seen through them), the frame in its colour, with no minimum stroke width.
    // A row seen along its length overlaps its bikes ≈ 4 deep on screen: drawn as wire wheels it
    // became a ladder of circles, a "tower" floating over the plaza (critique 4). Real wheels
    // behind the first ones blur into a dense mass: use the averaged look for those rows.
    float far=max(smoothstep(.035,.06,px),step(.5,vAlong));
    float grow=max(0.,px*.9-.03)*(1.-far);
    vec2 rear=vec2(-.525,.33),front=vec2(.525,.33),bb=vec2(-.03,.29),seat=vec2(-.2,.84),head=vec2(.39,.86),fork=vec2(.43,.68),bar=vec2(.31,1.01);
    float tyre=min(abs(length(q-rear)-.305),abs(length(q-front)-.305))-.028;
    float hub=min(length(q-rear),length(q-front))-.035;
    float spoke=min(abs(length(q-rear)-.2),abs(length(q-front)-.2))-.004;
    float frame=min(min(seg(q,rear,bb),seg(q,bb,seat)),min(seg(q,rear,seat+vec2(.02,-.06)),seg(q,bb,fork)));
    frame=min(frame,min(seg(q,fork,front),seg(q,fork,head)));
    frame=min(frame,seg(q,head,bar))-.026;
    float saddle=seg(q,vec2(-.29,.9),vec2(-.13,.92))-.035;
    float d=min(min(tyre,hub),min(frame,saddle));
    // Spokes only when they resolve; they read as a faint disc otherwise.
    if(px<.012)d=min(d,spoke);
    float disc=min(length(q-rear),length(q-front))-.32;
    if(far>.5){
      // Averaged: a disc per wheel at ~40 % tyre density, the frame strokes at their width.
      if(min(disc,frame+.01)>0.)discard;
      // Along a row the wheels behind blur with the ground seen through the spokes: lighter.
      ink=frame<=disc+.04?mix(vColor,vec3(.32,.32,.31),.25):mix(vec3(.34,.34,.33),vec3(.47,.47,.45),step(.5,vAlong));
    }else{
      if(d>grow)discard;
      ink=frame<=min(tyre,saddle)?vColor:vec3(.07,.07,.075);
      if(px>.05)ink=mix(ink,vColor,.35);   // distant rows keep their colour mix
    }
  }else if(vPart<1.5)ink=vec3(.12,.12,.13);
  else if(vPart<2.5)ink=vec3(.08,.08,.085);
  else ink=mix(vColor,vec3(.12),.55);
  vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
  gl_FragColor=vec4(sceneLight(ink,vWorld,n,.25,.4,.6),1.);
}`;function I7(){let $=[],X=[],Q=[],H=[];function D(W,U,P,E,j,L,_){let q=[W,U,P,E];for(let F of[0,1,2,0,2,3])$.push(...q[F]),X.push(...j),H.push(L),Q.push(..._?_[F]:[0,0])}D([-i8,0,0],[i8,0,0],[i8,p3,0],[-i8,p3,0],[0,0,1],0,[[-i8,0],[i8,0],[i8,p3],[-i8,p3]]);let J=0.31,A=1.01;D([J-0.02,A,-0.28],[J+0.02,A,-0.28],[J+0.02,A,0.28],[J-0.02,A,0.28],[0,1,0],1),D([J+0.02,A-0.025,-0.28],[J+0.02,A-0.025,0.28],[J+0.02,A+0.005,0.28],[J+0.02,A+0.005,-0.28],[1,0,0],1),D([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,G=0.79,N=0.8,V=0.99,Y=0.17;D([B,N,-Y],[G,N,-Y],[G,V,-Y],[B,V,-Y],[0,0,-1],3),D([G,N,Y],[B,N,Y],[B,V,Y],[G,V,Y],[0,0,1],3),D([G,N,-Y],[G,N,Y],[G,V,Y],[G,V,-Y],[1,0,0],3),D([B,N,Y],[B,N,-Y],[B,V,-Y],[B,V,Y],[-1,0,0],3),D([B,N,-Y],[B,N,Y],[G,N,Y],[G,N,-Y],[0,1,0],3);let M=new F2.InstancedBufferGeometry;return M.setAttribute("position",new F2.Float32BufferAttribute($,3)),M.setAttribute("normal",new F2.Float32BufferAttribute(X,3)),M.setAttribute("uv",new F2.Float32BufferAttribute(Q,2)),M.setAttribute("part",new F2.Float32BufferAttribute(H,1)),M}function A7($,X){let Q=[],H=[],D=[],J=[0.3,0.72,0.74],A=[0.17,0.55,0.47];for(let[G,N,V,Y,M,W]of $){let U=-Y,P=V,E=X(G,N),_=(J1,o,a)=>[G+V*J1+U*o,E+a,N+Y*J1+P*o],q=(J1)=>2.3+0.55*Math.cos(Math.PI*J1/W),F=(J1,o,a,p)=>{let C=[o[0]-J1[0],o[1]-J1[1],o[2]-J1[2]],Q1=[a[0]-J1[0],a[1]-J1[1],a[2]-J1[2]],t=[C[1]*Q1[2]-C[2]*Q1[1],C[2]*Q1[0]-C[0]*Q1[2],C[0]*Q1[1]-C[1]*Q1[0]],X1=Math.hypot(...t)||1;if(t[1]<0)t.forEach((G1,L1)=>t[L1]=-t[L1]);for(let G1 of[J1,o,a])Q.push(...G1),H.push(...p),D.push(t[0]/X1,t[1]/X1,t[2]/X1)},z=(J1,o,a,p,C)=>{F(J1,o,a,C),F(J1,a,p,C)},T=M/2,x=6,s=[...Array(7)].map((J1,o)=>-W/2+W*o/6);for(let J1=0;J1<6;J1++){let[o,a]=[s[J1],s[J1+1]];z(_(-T,o,q(o)),_(T,o,q(o)),_(T,a,q(a)),_(-T,a,q(a)),J)}let $1=Math.max(2,Math.round(M/3.6));for(let J1=0;J1<=$1;J1++){let o=-T+0.15+(M-0.3)*J1/$1;for(let a of[-1,1]){let p=a*(W/2-0.25);z(_(o-0.045,p,0),_(o+0.045,p,0),_(o+0.045,p,q(p)),_(o-0.045,p,q(p)),A),z(_(o,p-0.045,0),_(o,p+0.045,0),_(o,p+0.045,q(p)),_(o,p-0.045,q(p)),A)}for(let a=0;a<6;a++){let[p,C]=[s[a],s[a+1]];z(_(o-0.04,p,q(p)-0.12),_(o+0.04,p,q(p)-0.12),_(o+0.04,C,q(C)-0.12),_(o-0.04,C,q(C)-0.12),A)}}for(let J1 of[-1,1]){let o=J1*(W/2-0.25);z(_(-T,o,q(o)-0.2),_(T,o,q(o)-0.2),_(T,o,q(o)-0.02),_(-T,o,q(o)-0.02),A)}}let B=new F2.BufferGeometry;return B.setAttribute("position",new F2.Float32BufferAttribute(Q,3)),B.setAttribute("color",new F2.Float32BufferAttribute(H,3)),B.setAttribute("normal",new F2.Float32BufferAttribute(D,3)),B.computeBoundingSphere(),B}var _7=()=>new F2.ShaderMaterial({uniforms:I1,vertexColors:!0,side:F2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${o2}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function m3($){let X=Math.sin($*12.9898)*43758.5453;return X-Math.floor(X)}function J6($,X,Q,H){let D=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new F2.Group;J.name="street-life",$.add(J);let A=null,B=!1,G=null,N=null,V=null,Y=null,M=!1,W=null,U="",P=()=>D?null:e5[u2.tier];function E(){if(B||A||!P())return;B=!0,fetch("art/environment/street-life.json").then((F)=>{if(!F.ok)throw Error("street-life");return F.json()}).then((F)=>{if(A=F,j(),W)q(...W)}).catch((F)=>{B=!1,console.warn("Street life",F)})}function j(){let F=[],z=[],T=[],x=[],s=[];for(let[p,C,Q1,t,X1,G1,L1,V1,y1]of A.rows){let w1=G7[G1]??0.25;for(let E1=0;E1<X1;E1++){let l1=m3(V1*31.7+E1*7.13+p*0.01);if(l1>L1)continue;let d1=m3(l1*91.3+E1),s1=m3(d1*57.1+V1),m=p+Q1*E1*A.pitch+(s1-0.5)*0.08,i=C+t*E1*A.pitch,K=y1+(d1-0.5)*0.32+(s1<0.08?Math.PI:0),R=(d1-0.5)*0.24,n=m+Math.cos(y1)*R,k=i+Math.sin(y1)*R;F.push(n),z.push(k),T.push(Q(n,k)),x.push(K);let b=m3(V1*3.1+Math.floor(E1/6)*17.7),u=b<w1,w=u?W7[Math.floor(b/w1*3)%3]:$6[Math.floor(d1*$6.length*0.999)];s.push(Math.round(w[0]*255),Math.round(w[1]*255),Math.round(w[2]*255),u||d1>0.62?255:0)}}G={px:Float32Array.from(F),pz:Float32Array.from(z),py:Float32Array.from(T),yaw:Float32Array.from(x),colour:Uint8Array.from(s),count:F.length},N=new Map;for(let p=0;p<G.count;p++){let C=Math.floor(G.px[p]/I3)+","+Math.floor(G.pz[p]/I3);if(!N.has(C))N.set(C,[]);N.get(C).push(p)}let $1=I7(),J1=e5.high.count,o=new F2.InstancedBufferAttribute(new Float32Array(J1*4),4),a=new F2.InstancedBufferAttribute(new Uint8Array(J1*4),4,!0);if(o.setUsage(F2.DynamicDrawUsage),a.setUsage(F2.DynamicDrawUsage),$1.setAttribute("iPose",o),$1.setAttribute("iColor",a),$1.instanceCount=0,V=new F2.Mesh($1,new F2.ShaderMaterial({uniforms:P0,vertexShader:D7,fragmentShader:U7,side:F2.DoubleSide})),V.frustumCulled=!1,V.visible=!1,J.add(V),A.sheds.length)Y=new F2.Mesh(A7(A.sheds,Q),_7()),Y.layers.enable(2),J.add(Y);_()}function L(F){if(!A||M===F)return;M=F;for(let z of A.hide)for(let T of X)if(T.architecture?.replace(z,F))break}function _(){let F=P();if(Y)Y.visible=!!F;if(L(!!F),!F&&V)V.visible=!1;U="",H()}function q(F,z){W=[F.clone(),z];let T=P();if(!T){if(V?.visible)V.visible=!1,H();return}if(!A){E();return}let x=z/Math.max(320,innerHeight);if(P0.bikeScale.value=x,z>T.span||x>0.12){if(V.visible)V.visible=!1,H();return}P0.bikeExtras.value=T.extras&&z<260?1:0;let s=z*1.35+20,$1=s*0.2,J1=[Math.round(F.x/$1),Math.round(F.z/$1),Math.round(Math.log2(z)*4),T.count].join("/");if(J1===U){if(!V.visible)V.visible=!0,H();return}U=J1;let o=[],a=Math.floor((F.x-s)/I3),p=Math.floor((F.x+s)/I3),C=Math.floor((F.z-s)/I3),Q1=Math.floor((F.z+s)/I3);for(let V1=a;V1<=p;V1++)for(let y1=C;y1<=Q1;y1++){let w1=N.get(V1+","+y1);if(!w1)continue;for(let E1 of w1){let l1=Math.hypot(G.px[E1]-F.x,G.pz[E1]-F.z);if(l1<s)o.push(l1,E1)}}let t=[];for(let V1=0;V1<o.length;V1+=2)t.push(V1);if(t.length>T.count)t=t.sort((V1,y1)=>o[V1]-o[y1]).slice(0,T.count);let X1=V.geometry,G1=X1.attributes.iPose,L1=X1.attributes.iColor;t.forEach((V1,y1)=>{let w1=o[V1+1];G1.array.set([G.px[w1],G.py[w1],G.pz[w1],G.yaw[w1]],y1*4),L1.array.set(G.colour.subarray(w1*4,w1*4+4),y1*4)}),X1.instanceCount=t.length,G1.clearUpdateRanges(),L1.clearUpdateRanges(),G1.addUpdateRange(0,t.length*4),L1.addUpdateRange(0,t.length*4),G1.needsUpdate=L1.needsUpdate=!0,V.visible=t.length>0,H()}return s2(()=>{if(A)_();else E();if(W)q(...W)}),E(),{group:J,update:q,stats:()=>({loaded:!!A,bikes:G?.count||0,shown:V?.visible?V.geometry.instanceCount:0,sheds:A?.sheds.length||0})}}async function w9($,X,Q,H){let D=()=>$.isConnected,J=(Z)=>$.querySelector("#"+Z),A=J("orbit-status"),B=J("view"),G=J("view")?.querySelector(".sky-wash"),N=J("orbit-canvas"),V=J("place"),Y=c1.MathUtils.clamp,M=c1.MathUtils.degToRad,W=c1.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function P(){U.clientWidth=B.clientWidth,U.clientHeight=B.clientHeight}P();let E=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,L=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),_=new c1.Raycaster,q=new c1.Vector2,F;function z(Z){Q?.(!1,Z)}let T=(Z)=>L8(Z,{tries:2,onRetry:(O,d)=>console.warn("Retrying map data",d,O?.message||O)}),x=z2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:e2}),s=[A0("art/3d/",x),T(()=>$0()),z2("data/heritage-trees.json",{fetcher:e2}),z2("data/map-names.json",{fetcher:e2}),T(()=>$0("art/tsinghua/")),A0("art/tsinghua/",_3("catalog")),_3("places"),z2("art/environment/scene.json?v=20261203s",{fetcher:e2}),z2("art/environment/water-tiles.json",{fetcher:e2}),T(()=>_5())],$1=0,[J1,o,a,p,C,Q1,t,X1,G1,L1]=await Promise.all(s.map((Z)=>Z.then((O)=>{return H?.(30+Math.round(36*++$1/s.length),"正在载入地形与道路"),O})));Promise.all([J1.geometry,Q1.geometry]).then(r0);let V1=J1.catalog,y1=Q1.catalog,w1=(Z,O)=>Z>=o.info.bounds[0]&&O>=o.info.bounds[1]&&Z<=o.info.bounds[2]&&O<=o.info.bounds[3],E1={...o,info:{...o.info,labels:[...o.info.labels,...C.info.labels]},height:(Z,O)=>w1(Z,O)?o.height(Z,O):C.height(Z,O),set:(Z,O)=>{o.set(Z,O),C.set(Z,O)}};for(let Z of t)if(!L.has(Z.id))L.set(Z.id,{...Z,campus:"thu"});for(let Z of p){let O=L.get(Z.id);L.set(Z.id,{...O,...Z,name:Z.guide?Z.name:O?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,O?.name].filter(Boolean))]})}M6(L),L.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let l1={...B6,...Y6(V1)};V1.models=V1.models.filter((Z)=>!l1[Z.id]);for(let Z of Object.keys(l1))L.delete(Z);for(let[Z,O]of[[V1,o],[y1,C]])for(let d of Z.models){let H1=O.info.offsets[d.id]??O.height(d.origin[0],d.origin[2]);d.origin[1]+=H1,d.bounds[1]+=H1,d.bounds[4]+=H1}try{F=await L8(()=>new c1.WebGLRenderer({canvas:N,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}Q6(F.getContext());let d1=E&&new URLSearchParams(location.search).get("bake")==="1";if(d1)for(let Z of N3)Object.assign(P2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(d1)c3("high","override");F.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let s1=new c1.WebGLRenderTarget(1,1);t0((Z)=>{let O=F.getRenderTarget();F.setRenderTarget(s1);try{return F.compileAsync(Z,i,m)}finally{F.setRenderTarget(O)}});let m=new c1.Scene;m.background=new c1.Color(15197654);let i=new c1.OrthographicCamera(-100,100,100,-100,0.1,1e4),K=new K0(i,N);function R(Z){K.mouseButtons.LEFT=Z?c1.MOUSE.ROTATE:c1.MOUSE.PAN,K.mouseButtons.RIGHT=c1.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!Z)),J("rotate-mode").setAttribute("aria-pressed",String(Z));let O=E?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",d=E?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(E?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?d:O+"。滚轮缩放。")),$.querySelector(".hint").textContent=O+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>R(!1),J("rotate-mode").onclick=()=>R(!0),R(!1),K.minPolarAngle=M(25),K.maxPolarAngle=M(70),K.screenSpacePanning=!1,K.enableDamping=!1,K.rotateSpeed=0.65,K.zoomSpeed=1.05,K.zoomToCursor=!0;let n=new Map([...V1.models,...y1.models].map((Z)=>[Z.id,Z]));for(let Z of L.values()){let O=Z.members?.map((d)=>n.get(d)).filter(Boolean);if(O?.length)Z.bounds=[0,1,2].map((d)=>Math.min(...O.map((H1)=>H1.bounds[d]))).concat([3,4,5].map((d)=>Math.max(...O.map((H1)=>H1.bounds[d]))))}for(let Z of V1.models)if(!L.has(Z.id))L.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let k=new Intl.Collator("zh-CN",{numeric:!0}),b=new Set(j.places.map((Z)=>Z.id)),u=new Map;for(let Z of[...L.values()].sort((O,d)=>k.compare(O.name,d.name))){let O=b.has(Z.id)?"校园地标":Z.district||"建筑";if(!u.has(O)){let d=document.createElement("optgroup");d.label=O,u.set(O,d)}u.get(O).append(new Option(Z.name,Z.id))}if(u.has("校园地标"))V.append(u.get("校园地标"));for(let[Z,O]of u)if(Z!=="校园地标")V.append(O);let w=!1,e=null,A1=0,D1,S1,z1="",u1=!1,S,c,g,f,v,K1,Y1=J("place-card"),_1=(Z,O)=>[39.992-O/111034.48,116.304+Z/85403.82];function j1(Z){let O=L.get(Z),d=n.get(Z);if(d)return[d.origin[0],d.origin[2]];if(O?.bounds)return[(O.bounds[0]+O.bounds[3])/2,(O.bounds[2]+O.bounds[5])/2];if(O?.point)return O.point;let H1=I2.anchor(O);return[H1.x,H1.z]}function F1(Z){let O=L.get(Z);if(!O){Y1.hidden=!0;return}let d=O.campus==="thu"||(O.district||"").startsWith("清华")?"清华大学":"北京大学",H1=b.has(O.id)?"校园地标":O.district||"建筑";J("place-kicker").textContent=H1.includes("清华")||H1.includes("北大")||H1==="校园地标"?H1+" · "+d:d+" · "+H1,J("place-name").textContent=O.name;let W1=N6(O.name,O.aliases),C1=O.heightNote?"高度 "+O.heightNote:W1.length?"又称 "+W1.join(" · "):"",R1=J("place-note");R1.textContent=C1,R1.hidden=!C1;let[E2,q2]=_1(...j1(Z));Y1.dataset.coords=E2.toFixed(5)+", "+q2.toFixed(5);let K2=J("place-copy");K2.lastChild.textContent="复制坐标",K2.title=Y1.dataset.coords,Y1.hidden=!1}function h(Z){if(Z===z1&&Y1.hidden===!Z)return;if(z1=Z,V.value=Z,F1(Z),Z)O1(Z)}function B1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((O)=>typeof O==="string"):[]}catch{return[]}}function O1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...B1().filter((O)=>O!==Z)].slice(0,5)))}catch{}}J("place-close").onclick=()=>{h(""),Z1(),e1(),clearTimeout(S1),S1=setTimeout(k2,100)},J("place-locate").onclick=()=>{if(z1)S2(z1)},J("place-sun").onclick=()=>{let Z=J("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},J("place-copy").onclick=async()=>{let Z=J("place-copy"),O=Z.lastChild;try{await navigator.clipboard.writeText(Y1.dataset.coords),O.textContent="已复制"}catch{O.textContent=Y1.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{O.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(Y1.hidden?0:Y1.offsetHeight)+"px")}).observe(Y1);let P1=new c1.Group;m.add(P1);let k1=p0(F),D2=U0(m,[...o.info.trees,...C.info.trees,...X1.extraTrees||[],...X1.streetTrees||[],...X1.avenueTrees||[]],e1,E1.height,X1.forms,()=>i1.invalidate(),u2.tier==="low"?new Set(X1.streetTrees||[]):new Set,X1.hedges||[]),i1=M5(m,F,D2,X1,E1.height,e1,()=>{clearTimeout(S1),S1=setTimeout(k2,180)},J,D),r1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>f?.top(Z)},I2=E5(L,n,b,E1,S2,J("pins"),N),g1=()=>200/i.zoom,w2=f0(F,G1,e1),B2=K6({onLost(){if(delete N.dataset.ready,cancelAnimationFrame(A1),A1=0,w2.stop(),u2.source!=="override"){let Z=N3.indexOf(u2.tier);if(Z>0)c3(N3[Z-1],"recovery")}z("context")},onRestored(){delete N.dataset.ready,k1.invalidate(),i1.invalidate(),e1()},onGiveUp:()=>z("graphics")});if(d1)window.__bake={look:(Z,O,d)=>n1(new c1.Vector3(Z,0,O),45,30,d),ready:()=>u1&&Boolean(N.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:F,scene:m,camera:i,controls:K,env:i1,frames:k1,drawScene:(Z)=>O2(Z),render:()=>J8(),motion:(Z)=>{v2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>k1.invalidate(),!0);function O2(Z){let O=g1(),d=O>900,{farDetail:H1}=P2(),W1=d&&(H1===0||O>1500&&H1<2),C1=!W1?1:H1===0&&O>1500?4:2;o.merge(d,C1),C.merge(d,C1),D2.coarse(W1),g?.setWide(d),K1?.setWide(d),S?.setWide(d),c?.setWide(d),i1.focus(K.target,i);let R1=O>=350;if(R1)S?.shadowPass(!0),c?.shadowPass(!0);try{i1.renderShadow()}finally{if(R1)S?.shadowPass(!1),c?.shadowPass(!1)}F.render(m,Z)}function A2(){if(u1&&w&&D()&&!A1)A1=requestAnimationFrame(J8)}let d2=0,x2=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],$8=new Uint8Array(4096);function M2(){let Z=F.getContext();if(!Z||F.getRenderTarget())return;let O=N.getBoundingClientRect(),d=F.getPixelRatio();for(let H1 of x2){let W1=H1.getBoundingClientRect();if(!W1.width||W1.bottom<O.top||W1.top>O.bottom||W1.right<O.left||W1.left>O.right)continue;let C1=Math.min(32,Math.max(1,Math.round(W1.width*d))),R1=Math.min(32,Math.max(1,Math.round(W1.height*d))),E2=Math.round((W1.left-O.left+W1.width/2)*d-C1/2),q2=Math.round((O.bottom-W1.bottom+W1.height/2)*d-R1/2);try{Z.readPixels(Math.max(0,E2),Math.max(0,q2),C1,R1,Z.RGBA,Z.UNSIGNED_BYTE,$8)}catch{return}let K2=0,Y2=0,$2=0;for(let X8=0;X8<C1*R1*4;X8+=16){let z8=($8[X8]*0.299+$8[X8+1]*0.587+$8[X8+2]*0.114)/255;K2+=z8,Y2+=z8*z8,$2++}let m2=K2/$2,n2=Math.sqrt(Math.max(0,Y2/$2-m2*m2)),y2=m2<0.64&&(m2>0.1||n2>0.06);if(window.__orbit)(window.__orbit.chrome??={})[H1.className.split(" ")[0]]={mean:+m2.toFixed(3),sd:+n2.toFixed(3),dense:y2};if(H1.dataset.backdrop==="dense"!==y2)if(y2)H1.dataset.backdrop="dense";else delete H1.dataset.backdrop}}function e1(){k1.invalidate(),A2()}e1.damage=(Z)=>{k1.damage(Z),A2()};function J8(){if(A1=0,!D())return;if(!B2.canDraw(F.getContext()))return;let Z=o.thematic,O=P2(),d=u1&&!d1&&u2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&g1()<850&&w2.eligible(i)?1-c1.MathUtils.smoothstep(g1(),600,850):0,H1=k1.capture(i,(K2)=>{E1.set("waterMask",!0),I1.envHeightMask.value=1;try{O2(K2)}finally{E1.set("waterMask",!1),I1.envHeightMask.value=0}},1,O.msaa,d>0),W1=performance.now();if(w2.present(i,H1,d),r1.center=K.target,I2.render(i,B,g1(),z1,r1),!v2&&W1-d2>280)d2=W1,M2();if(!N.dataset.ready)N.dataset.ready="true",A.textContent="",Q?.(!0),a0();if(r1.coordinates){let{x:K2,z:Y2}=K.target,[$2,m2,n2,y2]=C.info.bounds,X8=K2>=$2&&K2<=n2&&Y2>=m2&&Y2<=y2;J("ground-readout").textContent=(116.304+K2/85403.82).toFixed(5)+"° E　"+(39.992-Y2/111034.48).toFixed(5)+"° N"+(X8?"　地形约 "+(E1.height(K2,Y2)+E1.info.datum).toFixed(1)+" m":"")}let C1=W(K.getAzimuthalAngle()),R1=90-W(K.getPolarAngle()),E2=W(Math.atan2(Math.sin(M(C1)),Math.sin(M(R1))*Math.cos(M(C1))));J("north").style.transform="rotate("+E2+"deg)";{let K2=J("angle"),Y2=Math.round(R1)+"°";if(K2.value!==Y2)K2.value=Y2,K2.setAttribute("aria-label","俯角 "+Y2),K2.title="俯角 "+Y2+"（视线与地面的夹角）"}let q2=E?"":(0.12+0.88*c1.MathUtils.smoothstep(g1(),220,1500)).toFixed(2);if(G&&G.style.opacity!==q2)G.style.opacity=q2;N.dataset.azimuth=C1.toFixed(2),N.dataset.pitch=R1.toFixed(2),N.dataset.span=g1().toFixed(2)}let v2=!1,r2;function X2(){if(!u1||!w||!D()||D1)return;D1=setTimeout(()=>{if(D1=0,!D())return;i.updateMatrixWorld();let Z=g1()/Math.max(1,U.clientHeight),O=(U.clientWidth+U.clientHeight)*Z;for(let d of[o,C])d.detail(Z,K.target,O);g?.detail(Z),S?.update(i,U,g1(),z1),c?.update(i,U,g1(),z1),f?.update(i,U,g1()),D2.update(K.target,g1(),{azimuth:K.getAzimuthalAngle(),pitch:Math.PI/2-K.getPolarAngle(),aspect:i.right/i.top}),v?.update(K.target,g1())},v2?150:85)}function k2(){if(!D())return;let Z=new URLSearchParams;if(i1.write(Z),z1)Z.set("place",z1);if(u2.source==="override")Z.set("quality",u2.tier);Z.set("at",[K.target.x,K.target.y,K.target.z].map((d)=>d.toFixed(1)).join(",")),Z.set("orbit",[W(K.getAzimuthalAngle()),90-W(K.getPolarAngle()),g1()].map((d)=>d.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),X?.();let O=J("pixel-link");if(O.setAttribute("data-camera-link",""),O.href="index.html?pixel=1#"+Z,J("atlas-link").href="pixel.html#"+Z,E)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function Z1(){if(e)e=null,D2.cut(null)}function U1(){if(e&&(z1!==e.id||g1()>320||Math.hypot(K.target.x-e.tx,K.target.z-e.tz)>45))Z1();h0(i,K,C.info.bounds),A2(),X2(),clearTimeout(S1),S1=setTimeout(k2,220)}K.addEventListener("change",U1);function n1(Z,O,d,H1,W1=20){K.maxPolarAngle=M(90-W1);let C1=M(E?45:O),R1=M(E?30:Y(d,W1,65)),E2=3600;K.target.copy(Z),i.position.set(Z.x+E2*Math.sin(C1)*Math.cos(R1),Z.y+E2*Math.sin(R1),Z.z+E2*Math.cos(C1)*Math.cos(R1)),i.zoom=Y(200/H1,K.minZoom,K.maxZoom),i.updateProjectionMatrix(),K.update(),U1()}let o1=new c1.Vector2;function Q2(){if(!D())return;let{clientWidth:Z,clientHeight:O}=U,d=Z/O;i.left=-100*d,i.right=100*d,i.top=100,i.bottom=-100,K.minZoom=200/Math.max(5700,6000/d),K.maxZoom=50;let H1=P2(),W1=E?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,H1.maxDpr,Math.sqrt(H1.pixelBudget/(Z*O)));N.style.imageRendering=E?"pixelated":"auto";let C1=F.getSize(o1);if(F.getPixelRatio()!==W1||C1.x!==Z||C1.y!==O)F.setPixelRatio(W1),F.setSize(Z,O,!1);k1.invalidate(),i.updateProjectionMatrix(),U1()}K.addEventListener("start",()=>{if(clearTimeout(r2),v2)return;v2=!0,$.classList.add("manipulating"),f?.motion(!0)}),K.addEventListener("end",()=>{clearTimeout(r2),r2=setTimeout(()=>{if(v2=!1,$.classList.remove("manipulating"),f?.motion(!1),!D())return;X2(),A2()},360)});let t1=null,H2=null,a1=null,T2=()=>{return t1??=[...o.info.trees,...C.info.trees,...X1.extraTrees||[],...X1.streetTrees||[],...X1.avenueTrees||[]].map(([,Z,O,d])=>{let H1=E1.height(Z,O);return[Z,O,H1+8.3*d,H1+2.6*d,3.4*d]}),H2??=X3.flatMap((Z)=>Z.replaces.map((O)=>n.get(O)).filter(Boolean).map((O)=>({id:O.id,bounds:O.bounds}))),{boxes:H2,trees:t1}},h2=null,Y8=null;function P8(Z){if(h2)return h2[Z]||null;Y8??=z2("data/building-fronts.json").then((O)=>{if(h2=O,a1&&z1===a1.id&&a1.view?.equals(i.position)&&i.zoom===a1.zoom)S2(a1.id)},()=>{h2={}});return}function R8(Z,O,d){if(!O||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return d<=E0+1?{roof:0.25,over:0.2}:{}}function S2(Z){if(Z==="thu/avenue"){I("avenue");return}let O=L.get(Z),d=O?.bounds?O.members.map((H8)=>n.get(H8)).filter(Boolean):null,H1=n.get(Z)||(d?{bounds:O.bounds}:null);if(!O)return;h(Z),a1=null,Z1();let W1=X3.find((H8)=>H8.place===Z&&H8.at),C1,R1;if(H1)R1=H1.bounds,C1=d?new c1.Vector3((R1[0]+R1[3])/2,R1[1],(R1[2]+R1[5])/2):new c1.Vector3(...H1.origin);else if(W1){let[H8,F8]=W1.at,b8=E1.height(H8,F8),W8=W1.radius;C1=new c1.Vector3(H8,b8+1,F8),R1=[H8-W8*0.7,b8,F8-W8*0.7,H8+W8*0.7,b8+Math.max(3,Math.min(10,W8*0.6)),F8+W8*0.7]}else C1=I2.anchor(O),R1=[C1.x-3,C1.y-0.5,C1.z-3,C1.x+3,C1.y+3,C1.z+3];let E2=Math.max(0.95,B.clientWidth/B.clientHeight),q2=Math.hypot(R1[3]-R1[0],R1[5]-R1[2]),K2=R1[4]-R1[1],Y2=Math.max(22,1.24*q2/E2,1.2*(q2*0.48+K2*0.85));if(!H1&&!W1)Y2=Z==="relation/21716245"?320:135;let $2=V0(Z)||(d?.length?V0(d[0].id):null);if($2?.phone&&B.clientWidth<B.clientHeight)$2={...$2,...$2.phone};let m2=!$2&&H1&&!d?P8(Z):null,n2=$2?$2.azimuth:m2?m2[2]:H1||W1?0:W(K.getAzimuthalAngle()),y2=$2?$2.tilt:H1||W1?E0:Math.min(45,90-W(K.getPolarAngle())),X8=$2?.look||$2?.front||(m2?m2.slice(0,2):null);if($2)Y2=Math.max(Y2,30);if($2?.extent)Y2=$2.extent;let z8=C1;if((H1||W1)&&!E){let H8=[S?.surfaces(),c?.surfaces()].filter(Boolean);a1=H8.length<2||m2===void 0?{id:Z}:null;let F8=r5({meshes:H8,...T2()},(R1[0]+R1[3])/2,(R1[2]+R1[5])/2,Math.min(260,Math.max(90,Y2*1.6)),new Set([Z,...(d||[]).map((v8)=>v8.id)])),b8=!!($2||m2);if(!b8&&H1)n2=(R1[3]-R1[0]>=R1[5]-R1[2]?[0,180]:[-90,90]).map((k8)=>[k8,U3(F8,R1,k8,y2,!1)+(k8===0||k8===-90?0:0.04)]).sort((k8,Y3)=>k8[1]-Y3[1])[0][0];let W8=$2?.tilt<h3,c8=W8?{azimuth:n2,pitch:Math.max(L0,y2)}:a5(F8,R1,n2,Y(y2,h3,u3),{turn:!0,maxPitch:u3,turnLimit:$2?30:b8?45:90,trees:!b8,entrance:X8});if(Math.abs(c8.azimuth-n2)>20)X8=null;n2=c8.azimuth,y2=c8.pitch;let A8=s8(),t2=t5(R1,n2,y2,{entrance:X8,aspect:B.clientWidth/B.clientHeight,free:A8.free,shift:(A8.bottom-A8.top)/2/A8.height,extent:$2?.extent||0,least:$2?30:22,low:$2?.low,wall:$2?.wall,...R8($2,H1&&!d,y2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:n2,pitch:y2,...t2};Y2=t2.extent,z8=new c1.Vector3(...t2.target);let K3=$2?.look?$2.front:t2.entrance;r1.focusPin=$2?.front?{id:Z,pt:new c1.Vector3(K3[0],R1[4]+1.3,K3[1])}:null;let A3=U3(F8,R1,n2,y2,!0,t2.entrance);if(W8||A3-U3(F8,R1,n2,y2,!1,t2.entrance)>0.05){let v8=M(n2);e={id:Z,x:t2.entrance[0],z:t2.entrance[1],dx:Math.sin(v8),dz:Math.cos(v8),r:W8?Y(0.45*t2.extent*B.clientWidth/B.clientHeight,4,40):Y(0.3*t2.width,4,14),tx:t2.target[0],tz:t2.target[2],...W8?{back:6}:{},length:Y((W8?20:16)/Math.tan(M(y2)),25,W8?80:60)},D2.cut(e)}}if(n1(z8,n2,y2,Y2,Math.min(h3,y2)),a1)a1.view=i.position.clone(),a1.zoom=i.zoom}let U8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],f2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],V8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],u8=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function s8(){let Z=B.getBoundingClientRect(),O=0,d=0;for(let H1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let W1=H1.getBoundingClientRect();if(!W1.height||W1.bottom<Z.top||W1.top>Z.bottom)continue;if((W1.top+W1.bottom)/2-Z.top<Z.height/2){if(!H1.matches(".location")||u8()&&W1.width>0.35*Z.width)O=Math.max(O,W1.bottom-Z.top)}else d=Math.max(d,Z.bottom-W1.top)}if(!Y1.hidden){let H1=Y1.getBoundingClientRect(),W1=parseFloat(getComputedStyle(Y1).translate.split(" ")[1])||0;if(H1.height&&H1.width>0.5*Z.width)d=Math.max(d,Z.bottom-(H1.top-W1)+10)}return{height:Z.height,top:O,bottom:d,free:Y((Z.height-O-d)/Z.height,0.45,1)}}function q8(Z,{pitch:O,from:d,to:H1,prefer:W1,side:C1,cost:R1,depth:E2=1.06}){let q2=B.clientWidth/B.clientHeight,K2=M(O),Y2=null,{height:$2,top:m2,bottom:n2,free:y2}=s8();for(let c8=d;c8<=H1;c8+=5){let A8=M(c8),t2=[Math.sin(A8)*Math.cos(K2),Math.sin(K2),Math.cos(A8)*Math.cos(K2)],K3=[Math.cos(A8),-Math.sin(A8)],A3=[t2[1]*-Math.sin(A8),t2[2]*Math.cos(A8)-t2[0]*-Math.sin(A8),-t2[1]*Math.cos(A8)],v8=1/0,k8=-1/0,Y3=1/0,F3=-1/0;for(let[S0,j0]of Z){let z0=S0*K3[0]+j0*K3[1],k0=S0*A3[0]+j0*A3[2];v8=Math.min(v8,z0),k8=Math.max(k8,z0),Y3=Math.min(Y3,k0),F3=Math.max(F3,k0)}let q0=Math.max((F3-Y3)*E2/y2,(k8-v8)*C1/q2),T0=q0*(1+R1*Math.abs(c8-W1));if(!Y2||T0<Y2.cost)Y2={a:c8,cost:T0,extent:q0,cx:(v8+k8)/2,cy:(Y3+F3)/2,xs:K3,up:A3}}let{xs:X8,up:z8,cx:H8}=Y2,F8=Y2.cy+(m2-n2)/2/$2*Y2.extent,b8=X8[0]*z8[2]-X8[1]*z8[0],W8=new c1.Vector3((H8*z8[2]-X8[1]*F8)/b8,0,(X8[0]*F8-H8*z8[0])/b8);n1(W8,Y2.a,O,Y2.extent)}function I8(){if(h(""),u8()){q8([...f2,...V8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;q8(U8,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function r8(){let Z=new URLSearchParams(location.hash.slice(1)),O=l1[Z.get("place")]||Z.get("place"),d=X6(location.hash);if(d)c3(d,"override"),u2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")Z6(Z.get("detail")==="lean");i1.restore(Z);let H1=Z.get("at")?.split(",").map(Number),W1=Z.get("orbit")?.split(",").map(Number);if(H1?.length===3&&W1?.length===3&&[...H1,...W1].every(Number.isFinite)&&W1[2]>0){h(L.has(O)?O:""),n1(new c1.Vector3(Y(H1[0],C.info.bounds[0],C.info.bounds[2]),Y(H1[1],-10,100),Y(H1[2],C.info.bounds[1],C.info.bounds[3])),W1[0],W1[1],W1[2],Y(W1[1],L0,20));return}if(Z.get("view")==="avenue"){I("avenue");return}if(Z.get("view")==="thu"){I("thu");return}if(Z.get("view")==="pku"){I("pku");return}if(Z.get("view")==="all"){I8();return}if(L.has(O)){S2(O);return}I8()}function I(Z){if(h(""),Z==="all"){I8();return}if(Z==="avenue"){n1(new c1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(u8()){let O=B.clientWidth<B.clientHeight;if(Z==="thu")q8(V8,{pitch:55,from:-25,to:25,prefer:10,side:O?0.92:1.06,cost:0.002});else q8(f2,{pitch:O?60:55,from:-10,to:40,prefer:20,side:O?0.8:1.1,cost:0.002});return}if(Z==="thu")n1(new c1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else n1(new c1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}J("campus-view").onchange=(Z)=>{I(Z.target.value),Z.target.value=""},o.onChange(e1),C.onChange(e1),m.add(o.mesh,C.mesh);let y=0;function l(){if(y++,H?.(y===2?96:85,y===2?"正在绘制首帧":"正在组装校园建筑"),y===2){if(i1.invalidate(),u1=!0,a1&&z1===a1.id&&a1.view?.equals(i.position)&&i.zoom===a1.zoom)S2(a1.id)}X2(),e1()}if(S=_0(P1,J1,e1,l,z,o.thematic,"art/3d/",D,(Z)=>L.get(Z)?.name),c=_0(P1,Q1,e1,l,z,C.thematic,"art/tsinghua/",D,(Z)=>L.get(Z)?.name),f=c5(P1,[{campus:"pku",models:V1.models,architecture:S},{campus:"thu",models:y1.models,architecture:c}],E1.height,e1,()=>i1.invalidate()),v=J6(m,[{campus:"pku",architecture:S},{campus:"thu",architecture:c}],E1.height,e1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:S,thuArchitecture:c,landmarks:f,streetLife:v,scene:m,camera:i};g=L5(m,o,e1,E1.height,L1);let M1=J5();K1=Z5(m,C,M1,e1),Promise.allSettled([L1.heavy,M1,D2.loaded]).then(s0);let q1,f1=new Promise((Z)=>{q1=Z});Promise.all([C3,f1]).then(()=>{let Z=[S,c].filter((O)=>O.inView(i)).map((O)=>O.requestAppearance());return Promise.allSettled(Z)}).then(o0),H?.(74,"正在组装校园建筑");{let Z=new c1.WebGLRenderTarget(1,1);F.setRenderTarget(Z),F.compileAsync(m,i).catch(()=>{}).finally(()=>Z.dispose()),F.setRenderTarget(null)}let b1=J("zone-legend"),J2=J("zone-list"),m1=[[o,g.data.districts],[C,C.info.districts]].flatMap(([Z,O])=>O.map((d,H1)=>{let W1=[1,3,5].map((R1)=>parseInt(d.color.slice(R1,R1+2),16)/255);Z.thematic.zoneColors.value[H1].set(...W1);let C1=document.createElement("button");return C1.type="button",C1.textContent=d.name,C1.style.setProperty("--zone",d.color),J2.append(C1),C1.setAttribute("aria-pressed","false"),C1.onclick=()=>{J2.querySelectorAll("button").forEach(($2)=>$2.setAttribute("aria-pressed",String($2===C1))),o.set("activeZone",-1),C.set("activeZone",-1),Z.set("activeZone",H1+1),h("");let[R1,E2,q2,K2]=d.bounds,Y2=new c1.Vector3((R1+q2)/2,E1.height(...d.center),(E2+K2)/2);n1(Y2,0,64,Math.max((q2-R1)*B.clientHeight/B.clientWidth,K2-E2)*1.28+35)},{name:d.name,pt:new c1.Vector3(d.center[0],E1.height(...d.center)+2,d.center[1])}}));function Z2(){E1.set("activeZone",0),J2.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),I8()}J("drive-arrows").onchange=(Z)=>{g.guide.visible=Z.target.checked,K1.guide.visible=Z.target.checked,e1()},J("zone-all").onclick=Z2,J("districts").onchange=(Z)=>{let O=Z.target.checked;if(b1.hidden=!O,E1.set("districtView",O),r1.zones=O?m1:null,O)Z2();S8(),e1()};let _2=new c1.BufferGeometry,L2=[];for(let[Z,O]of a.points)L2.push(Z,E1.height(Z,O)+0.15,O);_2.setAttribute("position",new c1.Float32BufferAttribute(L2,3));let N2=new c1.Points(_2,new c1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));N2.visible=!1,N2.renderOrder=3,m.add(N2),new ResizeObserver(()=>{P(),Q2()}).observe(B),s2(()=>{Q2(),X2(),e1()});function Z8(Z,O=0){n1(K.target.clone(),W(K.getAzimuthalAngle())+Z,90-W(K.getPolarAngle())+O,g1(),90-W(K.maxPolarAngle))}function T8(Z){i.zoom=Y(i.zoom*Z,K.minZoom,K.maxZoom),i.updateProjectionMatrix(),K.update(),U1()}V.onchange=()=>{let Z=V.value;if(J("find-place").value)J("find-place").value="",Q3();Z?S2(Z):I8()},J("fit").onclick=I8,J("north").onclick=()=>Z8(-W(K.getAzimuthalAngle())),J("plus").onclick=()=>T8(1.35),J("minus").onclick=()=>T8(0.7407407407407407),J("turn-left").onclick=()=>Z8(-45),J("turn-right").onclick=()=>Z8(45);let V2=J("map-layers"),a2=J("layers-button"),B8;function h8(Z){if(S3(V2,a2,Z),!Z)return;let O=L.get(z1),d=J("place-evidence");if(d.replaceChildren(),!O?.source)return;B8??=fetch("data/appearance-references.json").then((H1)=>{if(!H1.ok)throw Error(H1.status);return H1.json()}).catch(()=>{return B8=null,{}}),B8.then((H1)=>{let W1=H1[O.id];if(!W1||z1!==O.id||V2.hidden||!d.isConnected)return;let C1=document.createElement("p");if(C1.textContent=W1.note+" ",W1.url){let R1=document.createElement("a");R1.href=W1.url,R1.target="_blank",R1.rel="noreferrer",R1.textContent="复核资料",C1.append(R1)}d.querySelector("[data-appearance]")?.remove(),C1.dataset.appearance="",d.append(C1)}),d.append(document.createTextNode(O.name+(O.heightNote?" · "+O.heightNote:"")+"。"+(O.formNote||"")+" "));for(let[H1,W1]of[[O.source,"位置来源"],[O.guide,O.heightNote?"标高依据":"校方导览"],[O.formSource,"立面资料"]]){if(!H1||!/^https?:/.test(H1))continue;let C1=document.createElement("a");C1.href=H1,C1.target="_blank",C1.rel="noreferrer",C1.textContent=W1,d.append(C1," ")}}a2.onclick=()=>h8(a2.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!V2.hidden&&!V2.contains(Z.target)&&!a2.contains(Z.target)&&!(T3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))h8(!1)}),a2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")h8(!1)}),V2.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")h8(!1),a2.focus()});function S8(){let Z=Number(J("basemap").value),O=Z===0,d=O&&!r1.contours;J("terrain-note").hidden=!r1.contours,r1.flat=!d,i1.physical(d&&!J("districts").checked&&!V2.querySelector("[data-layer=canopyHeights]").checked&&!V2.querySelector("[data-layer=compareWater]").checked),E1.set("baseline",Z),P1.visible=d;let H1=V2.querySelector("[data-layer=roads]").checked;if(g.roads.visible=O&&H1,K1.roads.visible=d&&H1,g.sports.visible=O,K1.sports.visible=d,D2.group.visible=d&&J("trees").checked,J("trees").disabled=!d,J("outline-control").hidden=O,J("baseline-credit").hidden=O,J("raster-credit").hidden=O,J("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";e1()}J("source-photo").addEventListener("click",()=>{let{x:Z,z:O}=K.target,d=Math.max(55,Math.min(650,g1()*0.54)),H1=[116.304+(Z-d)/85403.82,39.992-(O+d)/111034.48,116.304+(Z+d)/85403.82,39.992-(O-d)/111034.48],W1=new URLSearchParams({bbox:H1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+W1}),J("imagery-link").addEventListener("click",()=>{let{x:Z,z:O}=K.target,d=new URL("https://www.arcgis.com/apps/mapviewer/index.html");d.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-O/111034.48].map((H1)=>H1.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=d.href}),J("basemap").onchange=S8,J("outlines").onchange=(Z)=>{E1.set("outlines",Z.target.checked),e1()},J("trees").onchange=S8,J("name-density").onchange=(Z)=>{r1.density=Z.target.value,e1()},J("history-trees").onchange=(Z)=>{N2.visible=Z.target.checked,J("history-legend").hidden=!N2.visible,e1()},J("coordinates").onchange=(Z)=>{r1.coordinates=Z.target.checked,J("ground-readout").hidden=!Z.target.checked,J("map-centre").hidden=!Z.target.checked,e1()},J("laser-points").onchange=(Z)=>{r1.laser=Z.target.checked,e1()};for(let Z of V2.querySelectorAll("[data-layer]"))Z.onchange=()=>{let O=Z.dataset.layer;if(E1.set(O,Z.checked),O==="roads")g.roads.visible=Z.checked&&Number(J("basemap").value)===0,K1.roads.visible=g.roads.visible&&!r1.contours;if(O==="contours")r1.contours=Z.checked,J("height-legend").hidden=!Z.checked,S8();if(O==="canopyHeights"||O==="compareWater")S8();if(O==="canopyHeights")J("canopy-legend").hidden=!Z.checked;if(O==="compareWater")J("water-legend").hidden=!Z.checked;e1()};J("contour-step").onchange=(Z)=>{r1.interval=Number(Z.target.value),E1.set("interval",r1.interval),V2.querySelector("[data-layer=contours]").checked=!0,E1.set("contours",!0),r1.contours=!0,J("height-legend").hidden=!1,S8(),e1()};let p2=J("find-place"),T1=[...V.options].filter((Z)=>Z.value),W2=new Map(T1.map((Z)=>[Z.value,Z])),M8=(Z)=>!!X3.find((O)=>O.place===Z||O.replaces.includes(Z)||O.clip?.model===Z)||!!L.get(Z)?.members?.some((O)=>X3.some((d)=>d.replaces.includes(O))),p8=H6(T1.map((Z)=>L.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:M8,featured:(Z)=>b.has(Z.id)||!!Z.major,locate:(Z)=>{let O=n.get(Z.id),d=O?O.origin:I2.anchor(Z);return O?[d[0],d[2]]:[d.x,d.z]}}),l2=(Z,O,d)=>{let H1=!1;for(let W1=0,C1=Z.length-1;W1<Z.length;C1=W1++){let[R1,E2]=Z[W1],[q2,K2]=Z[C1];if(E2>d!==K2>d&&O<(q2-R1)*(d-E2)/(K2-E2)+R1)H1=!H1}return H1},m8=()=>{let{x:Z,z:O}=K.target;return{campus:l2(V8,Z,O)?"thu":"pku",at:[Z,O]}},a8={thu:"清华",pku:"北大"},j8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),g2=J("place-matches"),d3=new Map(T1.map((Z)=>[Z,Z.parentElement])),P3=!1;function F0(Z){if(!Z)return;if(p2.value="",g2.hidden=!0,Q3(),S2(Z.value),p2.blur(),g2.contains(document.activeElement))B.focus({preventScroll:!0})}function Q3(){let Z=p2.value.trim().toLowerCase(),O=m8(),d=Z?p8(Z,O).map((W1)=>W2.get(W1.id)):T1,H1=Z?[]:B1().map((W1)=>W2.get(W1)).filter(Boolean);if(!g2.hidden)g2.hidden=!Z&&!H1.length;if((Z||H1.length)&&document.activeElement===p2){g2.replaceChildren();let W1=new Map;if(!Z)W1.set("最近",H1);for(let C1 of Z?d.slice(0,8):[]){let R1=L.get(C1.value)?.campus==="thu"?"thu":"pku",E2=d3.get(C1).label,q2=R1===O.campus||E2.includes(a8[R1])?E2:E2+" · "+a8[R1];if(!W1.has(q2))W1.set(q2,[]);W1.get(q2).push(C1)}for(let[C1,R1]of W1){let E2=document.createElement("div");E2.className="match-section",E2.setAttribute("role","presentation"),E2.textContent=C1,g2.append(E2);for(let q2 of R1){let K2=document.createElement("button");K2.type="button",K2.title=q2.textContent,K2.setAttribute("aria-label",q2.textContent+"，"+C1);let Y2=document.createElement("i"),$2=document.createElement("span"),m2=document.createElement("b");Y2.className="match-glyph",Y2.setAttribute("aria-hidden","true"),Y2.innerHTML=y0(q2.textContent,d3.get(q2).label),m2.textContent=q2.textContent,$2.append(m2),K2.append(Y2,$2),K2.onclick=()=>F0(q2),g2.append(K2)}}if(Z&&!d.length){let C1=document.createElement("p");C1.textContent="没有匹配的地点",g2.append(C1)}if(!j8.matches){let C1=p2.closest(".location");g2.style.top=C1.offsetTop+C1.offsetHeight+8+"px",g2.style.left=C1.offsetLeft+"px",g2.style.width=Math.max(C1.offsetWidth,340)+"px"}g2.hidden=!1}if(!j8.matches||P3){if(Z||P3){for(let W1 of u.values())W1.replaceChildren();for(let W1 of j8.matches?T1:d)d3.get(W1).append(W1)}P3=!!Z&&!j8.matches,V.options[0].textContent=Z&&!d.length?"没有匹配的地点":"浏览校园",V.value=P3?"":z1}return d[0]}function O0(){if(j8.matches&&document.activeElement===p2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",O0),p2.onfocus=()=>{O0(),Q3()},p2.oninput=Q3,p2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")F0(Q3()),Z.preventDefault();if(Z.key==="ArrowDown"&&!g2.hidden)Z.preventDefault(),g2.querySelector("button")?.focus();if(Z.key==="Escape")g2.hidden=!0,p2.blur()};let C0=(Z)=>{if(!g2.contains(Z.relatedTarget)&&Z.relatedTarget!==p2)g2.hidden=!0};p2.addEventListener("focusout",C0),g2.addEventListener("focusout",C0),g2.onkeydown=(Z)=>{if(Z.key==="Escape"){p2.focus(),g2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let O=[...g2.querySelectorAll("button")],d=O.indexOf(Z.target);(Z.key==="ArrowDown"?O[d+1]:O[d-1]||p2)?.focus()}},j8.addEventListener("change",()=>{g2.hidden=!0,Q3()});let l8=null;N.addEventListener("pointerdown",(Z)=>{l8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),N.addEventListener("pointercancel",()=>l8=null),N.addEventListener("pointermove",(Z)=>{if(l8&&Math.hypot(l8[0]-Z.clientX,l8[1]-Z.clientY)>4)l8=null});function R0(Z,O){if(!u1||!P1.visible)return;let d=N.getBoundingClientRect();q.set((Z-d.left)/d.width*2-1,1-(O-d.top)/d.height*2),_.setFromCamera(q,i);let H1=[S.pick(_),c.pick(_),f.pick(_)].filter(Boolean).sort((W1,C1)=>W1.distance-C1.distance)[0];if(H1)S2(H1.id)}N.addEventListener("pointerup",(Z)=>{if(l8)R0(Z.clientX,Z.clientY);l8=null});let V6=b0(N,{read:()=>({x:K.target.x,z:K.target.z,heading:W(K.getAzimuthalAngle()),pitch:90-W(K.getPolarAngle()),span:g1()}),apply:(Z)=>n1(new c1.Vector3(Z.x,K.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/K.maxZoom,max:200/K.minZoom}),fixed:()=>E,start:()=>K.dispatchEvent({type:"start"}),end:()=>K.dispatchEvent({type:"end"}),pick:R0});return window.addEventListener("keydown",(Z)=>{if(!D()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":Z8(-10);break;case"ArrowRight":Z8(10);break;case"ArrowUp":Z8(0,5);break;case"ArrowDown":Z8(0,-5);break;case"+":case"=":T8(1.25);break;case"-":T8(0.8);break;case"Home":I8();break;default:return}Z.preventDefault()}),N.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),B2.lose()}),N.addEventListener("webglcontextrestored",()=>B2.restore()),{resume(Z){let O=new URLSearchParams(location.search).get("pixel")==="1",d=O&&new URLSearchParams(location.search).get("panel")==="weather"&&(!w||Z);E=O,K.enableRotate=!E,$.classList.toggle("fixed-projection",E),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",E);for(let W1 of $.querySelectorAll("nav a"))if(W1.dataset.resume===(E?"pixel":"orbit"))W1.setAttribute("aria-current","page");else W1.removeAttribute("aria-current");if(E)R(!1);else R(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=E,E)document.title="云上校园 · 等距模式";if(i1.resume(),P(),Q2(),!w)n1(new c1.Vector3,40,34,320),w=!0,Z=!0;if(Z)r8();if(q1(),d&&J("env-panel").hidden)J("env-button").click();k2(),X2(),e1()},suspend(){if(V6.cancel(),i1.suspend(),k1.release(),w2.release(),clearTimeout(r2),v2=!1,$.classList.remove("manipulating"),f?.motion(!1),clearTimeout(S1),clearTimeout(D1),D1=0,cancelAnimationFrame(A1),A1=0,h8(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:k2}}export{w9 as mountOrbit};
