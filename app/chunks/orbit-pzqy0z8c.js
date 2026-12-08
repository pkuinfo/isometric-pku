import{a as t8,b as o0,c as G6,d as U6,e as D6,f as I6,g as L6}from"./app-mnbkwz3q.js";import{la as i3,ma as j8,na as y2,oa as M6}from"./app-hfxnr8w7.js";import{pa as Y0,qa as U5,ra as S3,sa as N3,ua as H3,va as B0}from"./app-3k7vrh9e.js";import{Ja as b3,Ka as L3,La as s2,Ma as T2,Na as N6,Oa as $0,Pa as B8,Qa as W6,Ra as V6,Ta as v3}from"./app-4c34shaw.js";import{rc as s}from"./app-ch9kdhag.js";function u0($,J,X,V,E){let Y=X.heading*Math.PI/180,H=X.span/E,B=($-V/2)*H,D=(J-E/2)*H/Math.sin(X.pitch*Math.PI/180);return[B*Math.cos(Y)+D*Math.sin(Y),D*Math.cos(Y)-B*Math.sin(Y)]}function h0([$,J]){let X=J.x-$.x,V=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,V)),angle:Math.atan2(V,X)}}function _6($,J,X){if(X)return"transform";let[V,E]=J.map((B,D)=>({x:B.x-$[D].x,y:B.y-$[D].y})),Y=Math.hypot(V.x+E.x,V.y+E.y)/2,H=Math.hypot(V.x-E.x,V.y-E.y)/2;if(Y>=5&&Y>H*1.4&&V.x*E.x+V.y*E.y>0)return"orbit";if(H>=5)return"transform";return null}function P6($,J,X,V,E,Y,H,B){let D={...$},M=J[0],L=X[0];if(X.length===2){if(M=h0(J),L=h0(X),V==="orbit")return D.heading-=(L.x-M.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(L.y-M.y)*0.22)),D;D.span=Math.min(B.max,Math.max(B.min,$.span*M.distance/L.distance));let W=L.angle-M.angle;if(!E)D.heading+=Math.atan2(Math.sin(W),Math.cos(W))*180/Math.PI}let Q=u0(M.x,M.y,$,Y,H),N=u0(L.x,L.y,D,Y,H);return D.x+=Q[0]-N[0],D.z+=Q[1]-N[1],D}function p0($,{read:J,apply:X,limits:V,fixed:E,start:Y,end:H,pick:B}){let D=new Map,M=[],L=[],Q=null,N=null,W=0,P=()=>Array.from(D.values());function q(){if(cancelAnimationFrame(W),W=0,!D.size||D.size>2)return;let b=P();if(b.every((w,i)=>w.x===M[i].x&&w.y===M[i].y))return;if(b.length===2){let w=_6(L,b,E());if(w)Q=w,L=b;if(!Q)return}if(b.length===1&&N)return;X(P6(J(),M,b,Q,E(),$.clientWidth,$.clientHeight,V())),M=b}function S(){M=P(),L=M,Q=null}function j(b){let w=$.getBoundingClientRect();return{x:b.clientX-w.left,y:b.clientY-w.top}}function _(b){if(b.pointerType!=="touch")return;b.stopImmediatePropagation(),q();let w=j(b);if(N=D.size===0?w:null,!D.size)Y();D.set(b.pointerId,w),$.setPointerCapture(b.pointerId),S()}function A(b){if(!D.has(b.pointerId))return;b.stopImmediatePropagation();let w=j(b);if(N&&Math.hypot(N.x-w.x,N.y-w.y)>4)N=null;if(D.set(b.pointerId,w),!W)W=requestAnimationFrame(q)}function z(b){if(!D.has(b.pointerId))return;if(b.stopImmediatePropagation(),b.type==="pointerup")A(b);else N=null;if(q(),D.delete(b.pointerId),S(),!D.size){if(H(),N)B(b.clientX,b.clientY)}N=null}function k(){cancelAnimationFrame(W),W=0,N=null;let b=[...D.keys()];D.clear(),S();for(let w of b)if($.hasPointerCapture(w))$.releasePointerCapture(w);if(b.length)H()}for(let[b,w]of Object.entries({pointerdown:_,pointermove:A,pointerup:z,pointercancel:z,lostpointercapture:z}))$.addEventListener(b,w,!0);return window.addEventListener("blur",k),{cancel:k}}import*as f2 from"three";import*as O2 from"three";var L1={envSun:{value:new O2.Vector3(0,1,0)},envBeam:{value:new O2.Vector3(1,1,1)},envSky:{value:new O2.Vector3(0.7,0.7,0.7)},envGround:{value:new O2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new O2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new O2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new O2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new O2.Vector4},envPhenology:{value:new O2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new O2.Vector3},envGlow:{value:new O2.Vector3},envFocus:{value:new O2.Vector3},envEye:{value:new O2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envShadowNear:{value:null},envNearMatrix:{value:new O2.Matrix4},envNearInfo:{value:new O2.Vector4(1,0,0,0)},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new O2.Matrix4},envTopInfo:{value:new O2.Vector4(640,200,0,0)},envHeightMask:{value:0}},A6=[0.085,0.16,0.33],E6=[0.05,0.06,0.07];function J0($,J){let X=Math.max($,-3),V=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return A6.map((E,Y)=>Math.exp(-(E+E6[Y]*(1+4*J))*V))}var m0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},Z0=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function X0({alt:$,cloud:J,rain:X,snow:V,haze:E,day:Y,twilight:H,daylight:B}){let D=(l,c)=>Math.exp(-(((Y-l)/c)**2)),M=D(205,60),L=D(15,50)+D(365,50),Q=0.08+0.1*M-0.03*L+0.6*E+0.15*X,N=J0(60,Q),W=J0(Math.max($,-1),Q).map((l,c)=>(l/N[c])**0.6),P=J0(Math.max($,6),Q).map((l,c)=>(l/N[c])**0.6),q=Z0(P),S=[1.42,0.88,0.47],j=1-m0($,-1,7),_=P.map((l,c)=>l/q*(1-j)+S[c]*j),A=m0($,-1,0.6),z=Math.max(Z0(W),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),k=0.92+0.06*B,b=_.map((l)=>k*l*z*A*(1-J*0.94)),w=J*H*(0.3+0.08*B-0.07*X+0.06*V),i=(0.72-0.14*B*(1-J))*(1-J)+J,u=[(0.46+0.1*H+0.3*B)*i+w,(0.55+0.09*H+0.255*B)*i+w*0.97,(0.69+0.03*H+0.22*B)*i+w*0.9],a=Z0(u),t=Math.min(1,Q*0.9+E*0.6);u=u.map((l,c)=>l*(1-t)+a*[1.03,1,0.96][c]*t);let p=u.map((l,c)=>l*[0.7,0.66,0.56][c]+b[c]*0.16*[1,0.96,0.88][c]);return{beam:b,sky:u,ground:p}}function c0($,J,X){let V=null,E=0,Y=new O2.OrthographicCamera;Y.layers.set(2);let H=new O2.Color(16777215);return{render(B,D,M,L){if(E!==M)V?.dispose(),V=new O2.WebGLRenderTarget(M,M,{minFilter:O2.NearestFilter,magFilter:O2.NearestFilter,generateMipmaps:!1}),E=M;let Q=new O2.Box3().setFromPoints(D),N=Q.getCenter(new O2.Vector3);Y.position.set(N.x,Q.max.y+10,N.z),Y.up.set(0,0,-1),Y.lookAt(N.x,Q.min.y,N.z),Y.updateMatrixWorld();let W=Math.max(Q.max.x-Q.min.x,Q.max.z-Q.min.z);Object.assign(Y,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Q.max.y-Q.min.y+20}),Y.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),J.envTopInfo.value.set(W,Y.far-Y.near,0,0);let{background:P,overrideMaterial:q}=B,S=$.getRenderTarget();B.background=H,B.overrideMaterial=X;let j=(_)=>{$.setRenderTarget(_),$.render(B,Y)};if(L)L(V,j);else j(V);$.setRenderTarget(S),B.overrideMaterial=q,B.background=P,J.envTop.value=V.texture},dispose(){V?.dispose(),J.envTop.value=null}}}var K8=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
// City map (4 m texels close up): cubic B-spline in four bilinear taps. Read bilinearly, its road,
// campus and land masks drew 45° chamfered stair steps one texel wide wherever a mask edge runs
// across the grid (燕东园 at 60 m and 315 m, r60); the B-spline gives smooth, round contours.
// Mip selection keeps the plain derivatives of uv, so far views read the same.
vec3 citySample(vec3 p){
  vec2 uv=(p.xz-vec2(${t8[0]}.0,${t8[1]}.0))/vec2(${t8[2]-t8[0]}.0,${t8[3]-t8[1]}.0);
  vec2 size=vec2(textureSize(envCityMap,0)),st=uv*size-.5,i=floor(st),f=st-i,f2=f*f,f3=f2*f;
  vec2 w0=(1.-3.*f+3.*f2-f3)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.;
  vec2 g0=w0+w1,g1=w2+w3,h0=(i-.5+w1/g0)/size,h1=(i+1.5+w3/g1)/size;
  vec2 dx=dFdx(uv),dy=dFdy(uv);
  return g0.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h0.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h0.y),dx,dy).rgb)
        +g1.y*(g0.x*textureGrad(envCityMap,vec2(h0.x,h1.y),dx,dy).rgb+g1.x*textureGrad(envCityMap,vec2(h1.x,h1.y),dx,dy).rgb);
}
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
  // Joints per axis, each antialiased by its own footprint and faded out while the 0.6 m pitch
  // still spans ≈ 12 px (≥ 24 px in full): 1-px joints every 8 px read as a fine grid laid over the
  // plaza at 60 m (critique c59 #9). The speck (2.2 cm cells) fades by its own footprint.
  vec2 fw=max(fwidth(q),vec2(1e-4)),e=min(f,.6-f),w=max(vec2(.008),fw*.8);
  vec2 joints=(1.-smoothstep(w*.5,w*1.6,e))*min(vec2(1.),.012*1.6/w)*(1.-smoothstep(vec2(.025),vec2(.05),fw));
  slab*=1.+(grainNoise(floor(q*45.))-.5)*.05*(1.-smoothstep(.006,.02,px));
  return slab*(1.-.24*max(joints.x,joints.y));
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
// Overview buildings: sky visibility and sun share of the detailed model's recesses (orbit-scene.js).
float facadeSkyShade=1.,facadeSunShade=1.;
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
  float shadow=nDotL>0.?shadowTaps(p+shadowLift(normal),rich)*facadeSunShade:1.,ao=(rich?skyOcclusion(p,normal):1.)*facadeSkyShade;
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
`;var O6=40;function d0($,J,X){let V=new f2.Scene,E=new f2.Camera,Y=new f2.Frustum,H=new f2.Matrix4,B=J.map(([A,z])=>new f2.Box3(new f2.Vector3(A,-12,z),new f2.Vector3(A+64,20,z+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),M={...L1,frame:{value:null},crop:{value:new f2.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new f2.Matrix4},upUV:{value:new f2.Vector2},ceiling:{value:1},texel:{value:new f2.Vector2(1,1)}},L=new f2.Vector4,Q=new f2.ShaderMaterial({uniforms:M,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;
      uniform mat4 toWorld;uniform vec4 crop;uniform float waves;
      uniform float seconds,envDark,envTier,ceiling;uniform vec2 upUV,texel;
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
      // Height above the water (level) of the upright surface in frame pixel uv (frameAlpha
      // encoding); water (≤ .64), ground (.97) and unmarked pixels (1) decode far below it.
      float stands(vec2 uv,float level){float a=texture2D(frame,uv).a;return a>.655?(.96-a)/.30*80.-12.-level:-1e3;}
      // A surface at uv stands at least h above the water. Anti-aliased edges against the water
      // (MSAA resolve, bilinear taps) blend the water's low alpha in and decode as phantom towers:
      // the shore line read 40 m tall and every march step that landed on it drew a dark line
      // across the lake, a different one at each zoom. A real surface is also there one texel
      // further up the screen; a phantom edge has the bank (or nothing that tall) above it.
      bool hits(vec2 uv,float h,float level,vec2 nudge){
        return uv.y<ceiling-1.5*texel.y && stands(uv,level)>=h && stands(uv+nudge,level)>=h;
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
          // One texel up the screen, for the phantom-edge test.
          vec2 nudge=stepUV/max(length(stepUV),1e-9)*1.5*texel.y;
          float lo=0.,hi=0.;
          for(int i=1;i<=12;i++){
            float h=float(i)*float(i)*.36;
            vec2 at=frameUV+stepUV*2.*h;
            // Past the rows drawn above the viewport (orbit-gesture.js draws a fixed world height
            // there) the capture holds nothing: stop, rather than clamp the edge row into streaks.
            if(at.y>=ceiling-1.5*texel.y)break;
            if(hits(at,h,level,nudge)){hi=h;break;}
            lo=h;
          }
          if(hi>0.){
            // Refine to a capture pixel, not a fixed four halvings: those left up to half a metre
            // of height (12 px at 60 m span), so a run of lake rows repeated one bank pixel as a
            // vertical smear that grew with every zoom step in.
            float pxPerMetre=2.*length(stepUV)/texel.y;
            for(int i=0;i<10;i++){
              if((hi-lo)*pxPerMetre<.75)break;
              float mid=(lo+hi)*.5;
              if(hits(frameUV+stepUV*2.*mid,mid,level,nudge))hi=mid;else lo=mid;
            }
            // Ripples shear the image more the taller the reflection; it dims with height
            // (chop breaks a tower's image up, a bank of willows stays solid) and at night
            // gives way to the lamp-lit water.
            vec2 shear=vec2(dot(normal.xz,vec2(1.,0.))*4.+.04*rough*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(2.2,.25+hi*.12);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*2.*hi+shear);
            if((mirrored.a>.655?(.96-mirrored.a)/.30*80.-12.-level:-1e3)>-11.){
              // Calm water mirrors a tall tower almost as clearly as the bank (pku_lake_ref.jpg:
              // 博雅塔's image is dark and whole); the old fall-off left it faint at 未名湖's frame.
              float strength=(.76-.12*smoothstep(10.,50.,hi))*(1.-smoothstep(.45,.85,envDark));
              // Only an object taller than the drawn rows allow (very close zoom) reaches the
              // ceiling: its image fades out there instead of ending in a hard edge.
              strength*=1.-smoothstep(ceiling-40.*texel.y,ceiling-2.*texel.y,frameUV.y+stepUV.y*2.*hi);
              vec3 seen=mirrored.rgb*vec3(.82,.88,.92);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),N=new f2.Mesh(new f2.PlaneGeometry(2,2),Q);N.frustumCulled=!1,V.add(N);let W,P;function q(){clearTimeout(W),cancelAnimationFrame(P)}function S(){if(document.hidden||!M.frame.value)return;if(M.seconds.value=performance.now()/1000,$.render(V,E),M.waves.value>0&&!D.matches)W=setTimeout(()=>{P=requestAnimationFrame(S)},40)}function j(A){return A.updateMatrixWorld(),Y.setFromProjectionMatrix(H.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse)),B.some((z)=>Y.intersectsBox(z))}function _(){if(q(),!document.hidden)X()}return D.addEventListener("change",_),document.addEventListener("visibilitychange",_),{reach(A){return A.updateMatrixWorld(),L.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse),2*O6*Math.abs(L.y)},eligible(A){return!D.matches&&!document.hidden&&j(A)},present(A,z,k){q(),M.frame.value=z.texture,M.crop.value.copy(z.crop),M.ceiling.value=z.ceiling??1;let b=z.texture.image;if(b?.width)M.texel.value.set(1/b.width,1/b.height);M.waves.value=k,M.toWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),L.set(0,1,0,0).applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix),M.upUV.value.set(L.x*0.5,L.y*0.5),S()},stop:q,release(){q(),M.frame.value=null}}}var S8=($)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+$+"</svg>",F6={gate:S8('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),library:S8('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),water:S8('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),food:S8('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),sport:S8('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),home:S8('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),monument:S8('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),garden:S8('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),hall:S8('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),station:S8('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),building:S8('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),road:S8('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),pin:S8('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>')},C6=[["station",/站|地铁|出口/],["road",/路$|街$|大道|道路|胡同/],["gate",/[东西南北]门|校门|门$/],["library",/图书馆|书馆|档案馆|书店/],["water",/湖|池|河|塘|泉|溪|水/],["food",/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],["sport",/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],["home",/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],["monument",/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],["garden",/园$|花园|林|山|岛|草坪/],["hall",/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],["building",/楼|馆|院|中心|所|厅|堂|室|部|系/]];function q6($="",J=""){for(let X of[$,J])for(let[V,E]of C6)if(E.test(X))return V;return"pin"}function l0($,J){return F6[q6($,J)]}function n0($,J,X){let[V,E,Y,H]=o0.bounds,B=360,D=J.getAzimuthalAngle(),M=J.getPolarAngle(),L=Math.sin(D),Q=Math.cos(D),N=Math.max(0.1,Math.cos(M)),W=Math.sin(M)/N,P=($.right-$.left)/($.top-$.bottom),q=P*Math.abs(Q)+Math.abs(L)/N,S=P*Math.abs(L)+Math.abs(Q)/N,j=Math.min((Y-V-720)/q,(H-E-720)/S),_=Math.min(($.top-$.bottom)/$.zoom,j),A=J.target,z=(l,c,F)=>Math.max(c,Math.min(F,l));A.y=z(A.y,-10,100);let k=_*q/2,b=_*S/2,w=A.y*W*L,i=A.y*W*Q;A.x=z(A.x,Math.max(X[0],V+360+k+w),Math.min(X[2],Y-360-k+w)),A.z=z(A.z,Math.max(X[1],E+360+b+i),Math.min(X[3],H-360-b+i));let u=_*0.65*W+500,a=Math.max(3600,u+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(a).add(A);let t=($.top-$.bottom)/_,p=a+u+400;if(Math.abs($.zoom-t)>0.0000000001||Math.abs($.far-p)>0.001)$.zoom=t,$.far=p,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as U8 from"three";function s0($){let J=new U8.OrthographicCamera,X=new U8.Matrix4,V=new U8.Matrix4,E=new U8.Vector2,Y=new U8.Vector4,H={texture:null,crop:Y,drawn:!1,ceiling:1},B=new Map,D=null,M="",L=!1,Q=!1,N=[0,0,0,0],W=[],P=new U8.Vector3;function q(j,_){let A=1/0,z=1/0,k=-1/0,b=-1/0;for(let w of W)for(let i=0;i<8;i++){P.set(i&1?w.max.x:w.min.x,i&2?w.max.y:w.min.y,i&4?w.max.z:w.min.z).applyMatrix4(V);let u=(P.x+1)/2*j,a=(P.y+1)/2*_;A=Math.min(A,u),z=Math.min(z,a),k=Math.max(k,u),b=Math.max(b,a)}return A=Math.max(N[0],Math.floor(A)-2),z=Math.max(N[1],Math.floor(z)-2),k=Math.min(N[2],Math.ceil(k)+2),b=Math.min(N[3],Math.ceil(b)+2),k>A&&b>z?[A,z,k-A,b-z]:null}function S(j){X.copy(V).multiply(j.matrixWorld).multiply(j.projectionMatrixInverse);let _=X.elements;Y.set(_[0],_[5],(1+_[12]-_[0])/2,(1+_[13]-_[5])/2)}return{get damageDraw(){return Boolean(H.damageDraw)},invalidate(){L=!1,W.length=0},damage(j){if(!L)return;for(let _ of j)W.push(_.clone())},get scissored(){return N[2]-N[0]<(D?.width||0)||N[3]-N[1]<(D?.height||0)},release(){for(let j of B.values())j.dispose();B.clear(),D=null,M="",H.texture=null,L=!1},capture(j,_,A=1,z=4,k=0){if(j.updateMatrixWorld(),$.getDrawingBufferSize(E),A<1)E.set(Math.max(1,Math.round(E.x*A)),Math.max(1,Math.round(E.y*A)));z=Math.min(z,$.capabilities.maxSamples);let b=A+"/"+z;if(b!==M)M=b,L=!1,D=B.get(M)||null;H.drawn=!1;let w=0.87,i=Math.ceil(E.y*(1/w-1)/2),u=k?Math.ceil(E.y*0.75):0,a=(j.top-j.bottom)/j.zoom/E.y,t=k?Math.min(i+u,Math.max(i,Math.ceil(k/a))):0,p=E.x+2*Math.ceil(E.x*(1/w-1)/2),l=E.y+2*i+u;if(!D){D=new U8.WebGLRenderTarget(p,l,{minFilter:U8.LinearFilter,magFilter:U8.LinearFilter,generateMipmaps:!1,samples:z}),B.set(M,D);for(let[B1,Y1]of B)if(B.size>2&&Y1!==D)Y1.dispose(),B.delete(B1)}else if(D.width!==p||D.height!==l)D.setSize(p,l),L=!1;if(L)S(j);if(L)Y.z=Math.round(Y.z*p)/p,Y.w=Math.round(Y.w*l)/l;let c=Y.z*p,F=Y.w*l,X1=c+Y.x*p,Q1=Math.min(l,F+Y.y*l+t),K1=16,_1=!L||J.quaternion.angleTo(j.quaternion)>0.000001||Math.abs(Y.x*p/E.x-1)>0.00001||Math.abs(Y.y*l/E.y-1)>0.00001;if(_1||c<N[0]+(k&&N[0]>0?K1:0)-0.001||F<N[1]-0.001||X1>N[2]-(k&&N[2]<p?K1:0)+0.001||Q1>N[3]+0.001||F+Y.y*l>N[3]+0.001){J.copy(j),J.left*=p/E.x,J.right*=p/E.x;let B1=j.top+j.bottom+u*(j.top-j.bottom)/E.y/j.zoom,Y1=(j.top-j.bottom)*(E.y+2*i+u)/E.y/2;J.top=B1/2+Y1,J.bottom=B1/2-Y1,J.updateProjectionMatrix(),J.updateMatrixWorld(),V.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let x1=(p-E.x)/2,F1=Q&&_1,R1=k?Math.min(l,2*i+E.y+t):l;if(F1)N.splice(0,4,Math.max(0,x1-(k?K1:0)),i,Math.min(p,x1+E.x+(k?K1:0)),k?R1:i+E.y);else N.splice(0,4,0,0,p,R1);let $2=$.getRenderTarget();D.scissor.set(N[0],N[1],N[2]-N[0],N[3]-N[1]),D.scissorTest=F1,$.setRenderTarget(D);try{_(J)}finally{D.scissorTest=!1,D.scissor.set(0,0,p,l),$.setRenderTarget($2)}L=!0,H.drawn=!0,W.length=0,S(j),Q=!0}else if(W.length){let B1=q(p,l);if(W.length=0,B1){let Y1=$.getRenderTarget();D.scissor.set(...B1),D.scissorTest=!0,$.setRenderTarget(D),H.damageDraw=!0;try{_(J)}finally{H.damageDraw=!1,D.scissorTest=!1,D.scissor.set(0,0,p,l),$.setRenderTarget(Y1)}H.drawn=!0}Q=!1}else Q=!1;return H.texture=D.texture,H.ceiling=N[3]/l,H}}}import*as m2 from"three";import*as r0 from"three";var i0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"cb7c6726fcf81b6b",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function V8($,J){let X=globalThis.campusEarly,V=X?.get($);if(V)return X.delete($),V;return fetch($,J)}function Q0($){let J=i0[$]?.revision;return J?$+"?v="+J:$}function U3($){let J=Q0($);return globalThis.campusEarly?.has(J)?J:null}function k3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var a0=k3(),t0=k3(),e0=k3(),w3=a0.promise,y8=t0.promise,T6=e0.promise;function $5(){t0.open()}var B3=y8.then(()=>Z3()),J5=k3(),D3=J5.promise.then(()=>Z3());function Z5(){J5.open()}function X5(){a0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function Q5(){e0.open()}var Z3=()=>T6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function S6($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let V=new Image;return V.src=X,await V.decode(),V}finally{URL.revokeObjectURL(X)}}async function Y8($,{priority:J,cache:X,flipY:V=!1}={}){let E={...J&&{priority:J},...X&&{cache:X}},Y=await(J||X?fetch($,E):V8($));if(!Y.ok)throw Error($+" "+Y.status);let H=await S6(await Y.blob(),V),B=new r0.Texture(H);return B.flipY=V&&!(globalThis.ImageBitmap&&H instanceof ImageBitmap),B.needsUpdate=!0,B}import*as L8 from"three";function g3($,J,X,V){let E=X.reduce((P,q)=>P+q.position.length/3,0),Y=Object.fromEntries(Object.entries(V).map(([P,q])=>[P,new Float32Array(E*q)])),H=Object.fromEntries(Object.entries(Y).map(([P,q])=>[P,new L8.BufferAttribute(q,V[P])])),B=()=>{let P=new L8.BufferGeometry;for(let[q,S]of Object.entries(H))P.setAttribute(q,S);return P},D=[],M=Y.position,L=new L8.Vector3,Q=0;for(let P of X){let q=P.position.length/3;for(let[A,z]of Object.entries(Y))z.set(P[A],Q*V[A]);let S=B();S.setDrawRange(Q,q);let j=S.boundingBox=new L8.Box3;for(let A=Q;A<Q+q;A++)j.expandByPoint(L.fromArray(M,A*3));S.boundingSphere=j.getBoundingSphere(new L8.Sphere);let _=new L8.Mesh(S,J);$.add(_),D.push(_),Q+=q}let N=B();N.boundingBox=D.reduce((P,q)=>P.union(q.geometry.boundingBox),new L8.Box3),N.boundingSphere=N.boundingBox.getBoundingSphere(new L8.Sphere);let W=new L8.Mesh(N,J);return W.visible=!1,$.add(W),{setWide(P){if(W.visible===P)return;W.visible=P;for(let q of D)q.visible=!P}}}var K0=null;function K5($){K0=$}function l8($,J){if(!K0){J();return}let X=!1,V=()=>{if(!X)X=!0,J()};K0($).then(V,V)}var o8=-1,x3=-0.5,Y5=2.5;var B5="art/tsinghua/";async function T3($){return y2(B5+$+".json",{options:{cache:"no-cache"},fetcher:V8})}async function H5(){await y8;let[$,J,X]=await Promise.all([y2(B5+"street-mesh.bin.gz",{read:"blob"}),T3("field-lines"),T3("oneway")]),V=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(V.length%7)throw Error("Incomplete regional pavement mesh");return{packed:V,lines:J,directions:X}}function N5($,J,X,V){let E=new m2.Group,Y=new Map,H=null,B=!1,D=()=>new m2.BufferGeometry().setAttribute("position",new m2.Float32BufferAttribute([],3)),M=new m2.Mesh(D(),new m2.MeshBasicMaterial({color:14737102,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),L=new m2.Mesh(D(),new m2.MeshBasicMaterial({color:16772013,side:m2.DoubleSide}));L.visible=!1,E.add(L),$.add(E,M),Promise.all([X,Z3()]).then(([N])=>Q(N)).catch((N)=>console.error("Regional streets",N));function Q({packed:N,lines:W,directions:P}){let q=new m2.ShaderMaterial({uniforms:J.thematic,side:m2.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${K8}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let _=0;_<N.length;_+=7){let A=N[_+6],z=Math.floor(N[_]/24000)+","+Math.floor(N[_+1]/24000);if(!Y.has(z))Y.set(z,{pos:[],kind:[]});let k=Y.get(z);for(let b=0;b<3;b++){let w=N[_+b*2]/100,i=N[_+b*2+1]/100,u=A===1?0.19:A===2?0.11:A===3?0.13:0.23+(A-4)*0.035;k.pos.push(w,J.height(w,i)+u,i),k.kind.push(A)}}if(Y.size)H=g3(E,q,[...Y.values()].map((_)=>({position:_.pos,roadType:_.kind})),{position:3,roadType:1}),H.setWide(B),E.traverse((_)=>{if(_.isMesh)_.renderOrder=x3});let S=[];for(let _ of W)for(let A=1;A<_.length;A++){let a=function(t,p){let l=z[0]+(k[0]-z[0])*t+w*p,c=z[1]+(k[1]-z[1])*t+i*p;return[l,J.height(l,c)+0.06,c]},z=_[A-1],k=_[A],b=Math.hypot(k[0]-z[0],k[1]-z[1]);if(b<0.01)continue;let w=(k[1]-z[1])*0.09/b,i=(z[0]-k[0])*0.09/b,u=Math.ceil(b/3);for(let t=0;t<u;t++){let p=t/u,l=(t+1)/u;for(let c of[a(p,-1),a(l,-1),a(l,1),a(p,-1),a(l,1),a(p,1)])S.push(...c)}}M.geometry.dispose(),M.geometry=new m2.BufferGeometry,M.geometry.setAttribute("position",new m2.Float32BufferAttribute(S,3));let j=[];for(let[_,A,z,k]of P)for(let[b,w]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let i=_+b*z-w*k,u=A+b*k+w*z;j.push(i,J.height(i,u)+0.53,u)}L.geometry.dispose(),L.geometry=new m2.BufferGeometry,L.geometry.setAttribute("position",new m2.Float32BufferAttribute(j,3)),V()}return{roads:E,sports:M,guide:L,setWide(N){B=N,H?.setWide(N)}}}import*as g1 from"three";function j6($,J,X,V,E){let Y=document.createElement("canvas");Y.width=Y.height=$*2;let H=Y.getContext("2d");if(!H)return"none";H.scale(2,2),H.lineCap="round";let B=X==="rain"||X==="mixed"||X==="hail",D=B?J?14800:10500:J?22500:16500,M=Math.round($*$*V/D),L=Math.ceil(Math.sqrt(M)),Q=Math.ceil(M/L);for(let N=0;N<M;N++){let W=(N%L+0.09+Math.random()*0.82)*$/L,P=(Math.floor(N/L)+0.12+Math.random()*0.7)*$/Q,q=0.65+Math.random()*0.35;if(H.globalAlpha=q,H.beginPath(),X==="rain"||B&&N%3!==0){let S=(J?10:6)*q;H.moveTo(W,P),H.lineTo(W+S*0.16,P+S),H.lineWidth=J?1.1:0.9,H.strokeStyle=J?"#eaf3f986":E?"#bdd6e85c":"#cbdce672",H.stroke()}else H.arc(W,P,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*q,0,2*Math.PI),H.fillStyle=J?"#fffef0ec":"#dfecf5bb",H.fill()}return"url("+Y.toDataURL()+")"}function W5($,J){let X=$.querySelector(".sky-wash"),V=matchMedia("(prefers-reduced-motion: reduce)"),E=new Map,Y="clear",H=!1,B=!1,D=!0;function M(){let{particles:L,rain:Q,snow:N}=H3[Y],W=D&&!H&&!document.hidden&&!V.matches&&L&&$.isConnected;if(W){let P=Y+(B?"-night":"");if(J.dataset.tile!==P){if(!E.has(P))E.set(P,[331,463].map((j,_)=>j6(j,_===1,L,(L==="rain"?0.75:0.45)+3.6*Math.max(Q*Q,N*N),B)));let[q,S]=E.get(P);J.style.setProperty("--far-particles",q),J.style.setProperty("--near-particles",S),J.dataset.tile=P,J.dataset.weather=["rain","hail"].includes(L)?"rain":"snow",J.dataset.heavy=String(N>0.8)}}J.hidden=!W}return document.addEventListener("visibilitychange",M),V.addEventListener("change",M),{update(L,Q,N,W){Y=L,B=Q<0.35,D=W,X.hidden=!W;let P=H3[L],q=P.cloud>0.3||P.haze>0.7||P.snow>0.15||P.rain>0.25,S=(z,k,b)=>{return z=Math.min(1,Math.max(0,(z-k)/(b-k))),z*z*(3-2*z)},j=1-S(N,4,16),_=1-S(N,-4,0.5),A=1-S(N,-9,-4);X.dataset.tone=q&&!B?P.snow>0.15?"snow":P.haze>0.7?"fog":P.rain>0.25?"rain":"cloud":"sky";for(let[z,k]of[["--golden",j],["--blue",_],["--night",q?1:A]])X.style.setProperty(z,k.toFixed(3));M()},suspend(){H=!0,M()},resume(){H=!1,M()}}}var F2=g1.MathUtils.smoothstep,z6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},k6=new g1.Vector3;function V5($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function M5($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var W3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function w6($){let J=X0($),{alt:X}=$,V=1+0.6*(1-F2(X,2,12))*(1-F2(-X,1.5,7));if(V>1){for(let N of["sky","ground"])J[N]=J[N].map((W)=>W*V);J.beam=J.beam.map((N)=>N*(1+(V-1)*0.5))}let E=F2(X,3,14);if(E<=0)return G5(J,$);let Y=X0({...$,alt:Math.max(X,55),daylight:1}),H=W3(J.beam),B=W3(Y.beam);if(H>0.0001&&B>0.0001)J.beam=J.beam.map((N,W)=>N+(Y.beam[W]*H/B-N)*0.85*E);let D=(N)=>W3(N.beam)*Math.max(0,Math.sin(X*Math.PI/180))+W3(N.sky),M=Math.max(0,Math.sin(55*Math.PI/180)),L=W3(Y.beam)*M+W3(Y.sky),Q=1+(Math.min(1.25,Math.max(1,Math.sqrt(L/Math.max(0.05,D(J)))))-1)*E;for(let N of["beam","sky","ground"])J[N]=J[N].map((W)=>W*Q);return G5(J,$)}var I3=($,J,X)=>$.map((V,E)=>V+(J[E]-V)*X);function G5($,{alt:J,cloud:X,rain:V,snow:E,haze:Y}){let H=Math.max(0,1-X*1.6)*Math.max(0,1-V*2)*Math.max(0,1-E*2)*(1-0.5*Y),B=F2(J,-8,-3.5)*(1-F2(J,9,22))*H;if(B<=0)return $;let D=Math.min(1,Math.max(0,(J-0.5)/14)),M=[1,0.56+0.35*D,0.27+0.5*D**1.3],L=W3(M),Q=(1+0.32*F2(J,0,8))*F2(J,-1,3)*(1-X*0.94),N=M.map((q)=>q/L*Q),W=I3(I3([0.32,0.42,0.64],[0.44,0.46,0.55],F2(J,-2.5,0.5)),[0.36,0.41,0.52],F2(J,1,6)),P=W.map((q,S)=>q*[0.66,0.63,0.55][S]+N[S]*0.2*[1,0.93,0.8][S]);return{beam:I3($.beam,N,B),sky:I3($.sky,W,B),ground:I3($.ground,P,B)}}function g6({alt:$,cloud:J,rain:X,snow:V,haze:E}){let Y=Math.max(0,1-J*1.6)*Math.max(0,1-X*2)*Math.max(0,1-V*2),H=F2($,-3.5,0.5)*(1-F2($,7,18))*Y*(1+0.6*E);return I3([1,0.55,0.3],[1,0.78,0.52],F2($,-2,10)).map((B)=>B*H*(0.1+0.06*(1-F2($,2,9))))}function D5($,J,X,V,E,Y,H,B,D){let M=W5(B("view"),B("precipitation")),L=S3(),Q=L.date,N=L.minutes,W="clear",P=!0,q=!0,S=!0,j=null,_,A=null,z=0,k=!0,b=0,w=null,i=!1,u="campus-weather-beijing-v2";try{let r=JSON.parse(localStorage.getItem(u));if(r)w=B0(r)}catch{}let a=39.992,t=116.304,p="",l,c,F="",X1=-1,Q1=new g1.Color,K1=new g1.Color(2898514),_1=new g1.Color(15197654),B1=new g1.Color(11197178),Y1=new g1.Color(14411241),x1=new g1.Color(13547952),F1=new g1.Color(14861988),R1=new g1.Color(4874902),$2=new g1.Color,r1=()=>Math.min(T2().shadowSize,J.capabilities.maxTextureSize),q2=r1(),e1=new g1.WebGLRenderTarget(q2,q2,{minFilter:g1.NearestFilter,magFilter:g1.NearestFilter,generateMipmaps:!1}),H1=new g1.OrthographicCamera;H1.layers.set(2);let g=new g1.MeshDepthMaterial({depthPacking:g1.RGBADepthPacking,side:g1.DoubleSide}),$1=c0(J,L1,g);B8(()=>{S=!0,Y()});let D1=new g1.Color(16777215),T1=new g1.Vector3(760,0,-900),c1=new g1.DataTexture(new Uint8Array([255,255,255,255]),1,1);c1.needsUpdate=!0;let o1=B("view").querySelector(".sky-wash"),e,S1=[],f1=[],K=0,R=1,f=!1,d="",U,C=new g1.Vector3;for(let r of[V.bounds[0],V.bounds[2]])for(let Z1 of[V.bounds[1],V.bounds[3]])for(let n1 of[-20,150])S1.push(new g1.Vector3(r,n1,Z1));L1.envShadow.value=e1.texture,L1.envMapSize.value=q2,L1.envShadowNear.value=c1;let G=new g1.OrthographicCamera;G.layers.set(2);let O=()=>T2().shadowSize>=2048?Math.min(T2().shadowSize,J.capabilities.maxTextureSize):0,x=null,h="",o=0,J1=!1,A1=[],q1=250,G1=[],E1=!1,j1=!1,p1=!1,V1=0,k1="",P1=new g1.Scene,h1=new g1.OrthographicCamera(-1,1,1,-1,0,1),J2=new g1.ShaderMaterial({uniforms:{source:{value:null},level:{value:0}},depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D source;uniform float level;
      const float bayer[16]=float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
      void main(){ivec2 at=ivec2(gl_FragCoord.xy);if((bayer[(at.y&3)*4+(at.x&3)]+.5)/16.>level)discard;gl_FragColor=texelFetch(source,at,0);}`});P1.add(new g1.Mesh(new g1.PlaneGeometry(2,2),J2)),P1.children[0].frustumCulled=!1;function i1(r,Z1){if(!E1){for(let l1=G1.length-1;l1>=0;l1--)if(G1[l1].into===r)G1[l1].staging.dispose(),G1.splice(l1,1);Z1(r);return}let n1=G1.find((l1)=>l1.into===r);if(!n1)n1={into:r,staging:new g1.WebGLRenderTarget(r.width,r.height,{minFilter:g1.NearestFilter,magFilter:g1.NearestFilter,generateMipmaps:!1})},G1.push(n1);n1.elapsed=0,n1.last=void 0,Z1(n1.staging)}function N2(){if(!G1.length)return;let r=performance.now(),Z1=J.getRenderTarget(),n1=J.autoClear;J.autoClear=!1;for(let l1=G1.length-1;l1>=0;l1--){let a1=G1[l1];a1.elapsed=(a1.elapsed||0)+(a1.last===void 0?0:Math.min(50,Math.max(0,r-a1.last))),a1.last=r;let X2=Math.min(1,a1.elapsed/q1);if(J2.uniforms.source.value=a1.staging.texture,J2.uniforms.level.value=X2,J.setRenderTarget(a1.into),J.render(P1,h1),X2>=1)a1.staging.dispose(),G1.splice(l1,1)}if(J.setRenderTarget(Z1),J.autoClear=n1,G1.length&&!V1)V1=requestAnimationFrame(()=>{V1=0,Y()})}if(location.hash.includes("debug=1"))globalThis.__shadow=()=>({soft:G1.length,near:h,region:d,texel:L1.envShadowTexel.value,fade:L1.envNearInfo.value.w});let B2=new g1.Vector3,b2=new g1.Vector3,i2=new g1.Vector3,Z2=new g1.Vector3;B8(()=>{let r=O();if(x&&x.width!==r)x.dispose(),x=null,h="",L1.envNearInfo.value.z=0,L1.envShadowNear.value=c1,Y();let Z1=r1();if(Z1===e1.width)return;e1.setSize(Z1,Z1),L1.envMapSize.value=Z1,S=!0,Y()});let H8=null;function r2(){H8??=y8.then(()=>Y8("art/environment/lamps.webp")).then((r)=>{r.format=g1.RedFormat,L1.envLampMap.value=r,Y()},(r)=>{H8=null,console.warn("Lamp map",r)})}let[I1,U1,L2,W2]=V.bounds;L1.envLampBounds.value.set(I1,U1,L2-I1,W2-U1);let h2=new g1.BufferGeometry;h2.setAttribute("position",new g1.Float32BufferAttribute(V.lamps.flatMap(([r,Z1])=>[r,E(r,Z1)+5.2,Z1]),3));let Z8=new g1.Points(h2,new g1.ShaderMaterial({uniforms:L1,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(Z8);function V2(){c=Y0(Q,N,a,t);let r=Q+" "+a.toFixed(3)+" "+t.toFixed(3);if(r!==p)p=r,l=U5(Q,a,t),B("env-transit").textContent="太阳正午 "+N3(l[2])+"　高度 "+Y0(Q,l[2],a,t).apparent.toFixed(1)+"°";let Z1=c.apparent,n1=F2(Z1,-8,5),l1=1-F2(Z1,1,29),a1=H3[W],X2=A??a1.cloud,M2=a1.rain,C2=a1.snow,P2=a1.haze;if(j){let y=F2(performance.now()-j.start,0,6000);if(X2=g1.MathUtils.lerp(j.from.x,X2,y),M2=g1.MathUtils.lerp(j.from.y,M2,y),C2=g1.MathUtils.lerp(j.from.z,C2,y),P2=g1.MathUtils.lerp(j.from.w,P2,y),clearTimeout(_),y<1&&D()&&!document.hidden)_=setTimeout(V2,450);else j=null}if(k&&Number.isFinite(w?.bearing)&&Number.isFinite(w.wind)){let y=w.bearing*Math.PI/180;L1.envWind.value.set(-Math.sin(y),Math.cos(y),w.wind)}else L1.envWind.value.set(0.86,0.51,2.5);let X8=F2(Z1,4,35),a2=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,N8=a2>=355||a2<=46;L1.envIce.value=Number(N8||!k&&W==="heavySnow");let P8=w6({alt:Z1,cloud:X2,rain:M2,snow:C2,haze:P2,day:a2,twilight:n1,daylight:X8});L1.envSun.value.fromArray(c.direction),L1.envBeam.value.fromArray(P8.beam),L1.envSky.value.fromArray(P8.sky),L1.envGround.value.fromArray(P8.ground),L1.envGlow.value.fromArray(g6({alt:Z1,cloud:X2,rain:M2,snow:C2,haze:P2}));let t2=F2(Z1,-6,-1.5)*(1-F2(Z1,2,9))*(1-X2*0.82)*(1-P2*0.6);if(L1.envSky.value.x+=0.045*t2,L1.envSky.value.y+=0.012*t2,L1.envDark.value=1-F2(Z1,-6,-0.5),L1.envDark.value>0.01)r2();let A8=1-F2(Z1,-9,-2);if(A8>0)for(let[y,n]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])L1[y].value.set(...L1[y].value.toArray().map((C1,O1)=>C1*(1-(1-n[O1])*A8)));M.update(W,n1,Z1,q),B("view").parentElement.classList.toggle("night-ui",q&&Z1<-1.5),L1.envWeather.value.set(X2,M2,C2,P2);let c2=(Date.parse(Q+"T12:00Z")-Date.parse(Q.slice(0,4)+"-01-01T12:00Z"))/86400000+1,k8=F2(c2,68,114)*(1-F2(c2,285,325)),i8=F2(c2,64,90)*(1-F2(c2,99,135)),K3=F2(c2,245,295)*(1-F2(c2,306,331));L1.envPhenology.value.set(k8,i8,K3,1-k8),X.season(k8,c2),Q1.copy(K1).lerp(B1,n1).lerp(x1,t2*0.53).lerp(Y1,X2*0.8*n1);let r8=Math.max(0,1-X2*1.6)*Math.max(0,1-M2*2)*Math.max(0,1-C2*2)*(1-0.5*P2);if(r8>0)$2.copy(K1).lerp(R1,F2(Z1,-9,-4)).lerp(F1,F2(Z1,-4,0.5)).lerp(B1,F2(Z1,8,22)).lerp(Y1,X2*0.8*n1),Q1.lerp($2,r8);$.background=q?Q1:_1,L1.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),Z8.visible=q&&L1.envDark.value>0.04,B("env-date-value").textContent=Q,B("env-time-value").textContent=N3(N),B("env-date").value=Q,B("env-time").value=N3(N),B("env-slider").value=N,B("env-weather").value=k?"auto":W;for(let y of document.querySelectorAll("#env-weather-chips button"))y.setAttribute("aria-pressed",String(y.dataset.value===(k?"auto":W)));B("env-slider").style.setProperty("--progress",N/1439*100+"%"),B("env-live").setAttribute("aria-pressed",String(P)),B("env-sun").textContent="太阳高度 "+c.apparent.toFixed(1)+"°　方位 "+c.azimuth.toFixed(1)+"°",B("env-events").textContent="日出 "+N3(l[0])+"　日落 "+N3(l[1]),B("env-shadow-length").textContent=Z1>0?"平地上 10 米立杆影长约 "+(10/Math.tan(Z1*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let I=q?Math.min(1,0.6+0.4*n1):1;if(X1!==I)X1=I,$.traverse((y)=>{if(y.material?.isMeshBasicMaterial)y.material.userData.dayColor??=y.material.color.clone(),y.material.color.copy(y.material.userData.dayColor).multiplyScalar(I**2)});let v=[Q,N,Math.round(t*10),Math.round(a*10),k8,q].join("/");S=S||v!==F,F=v,Y()}function p2(r=!1){let Z1=q&&c.apparent>0;if(r){if(S||J1||j1||G1.length||Z1&&X.version!==o)Y();return}L1.envShadowOn.value=Z1?1:0;let n1=q&&T2().ambientOcclusion&&f1.length>0&&K<=1280;if(L1.envAO.value=n1&&f?R:0,E1=!1,Z1&&X.version!==o)if(o=X.version,E1=!p1,L1.envNearInfo.value.z>0)h="";else J1=!0;if(j1&&!S)j1=!1,E1=!p1,S=J1=!0;else if(S)j1=!1;if((S||J1)&&(Z1||n1)){let l1=S;if(S=!1,J1=!1,n1&&l1){let a1=E1&&f;$1.render($,f1,1024,a1?i1:void 0),f=!0,L1.envAO.value=R}if(Z1)I2(),h=""}if(Z1)H2();else L1.envNearInfo.value.z=0;E1=!1,N2()}function k2(r,Z1){let{background:n1,overrideMaterial:l1}=$,a1=J.getRenderTarget();$.background=D1,$.overrideMaterial=g;let X2=X.group;if(X2)X2.visible=!1;if(J.setRenderTarget(r),J.render($,Z1),X2)X2.visible=!0;$.overrideMaterial=l1;let M2=L1.envShadow.value,C2=L1.envShadowNear.value;L1.envShadow.value=c1,L1.envShadowNear.value=c1,X.renderShadow?.(J,$,Z1),L1.envShadow.value=M2,L1.envShadowNear.value=C2,J.setRenderTarget(a1),$.background=n1}function H2(){let r=O(),Z1=1/0,n1=-1/0,l1=1/0,a1=-1/0;for(let N8 of A1)B2.copy(N8).applyMatrix4(H1.matrixWorldInverse),Z1=Math.min(Z1,B2.x),n1=Math.max(n1,B2.x),l1=Math.min(l1,B2.y),a1=Math.max(a1,B2.y);let X2=A1.length?Math.max(192,Math.SQRT2**Math.ceil(2*Math.log2(1.8*Math.max(n1-Z1,a1-l1)))):1/0,M2=r>0?X2/r/L1.envShadowTexel.value:1;if(M2>=0.75){L1.envNearInfo.value.z=0;return}L1.envNearInfo.value.w=F2(Math.log(0.75/M2),0,Math.log(1.875));let C2=X2/8,P2=Math.round((Z1+n1)/2/C2)*C2,X8=Math.round((l1+a1)/2/C2)*C2,a2=X2+"/"+P2+"/"+X8;if(a2!==h||!x){let N8=a2===k1&&x;if(!x)x=new g1.WebGLRenderTarget(r,r,{minFilter:g1.NearestFilter,magFilter:g1.NearestFilter,generateMipmaps:!1});h=k1=a2,G.position.copy(H1.position),G.quaternion.copy(H1.quaternion),G.updateMatrixWorld(),Object.assign(G,{left:P2-X2/2,right:P2+X2/2,bottom:X8-X2/2,top:X8+X2/2,near:H1.near,far:H1.far}),G.updateProjectionMatrix(),L1.envNearMatrix.value.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),L1.envShadowNear.value=c1,L1.envNearInfo.value.z=0;let P8=E1;E1=E1&&Boolean(N8),i1(x,(t2)=>k2(t2,G)),E1=P8,L1.envShadowNear.value=x.texture,L1.envNearInfo.value.x=r}L1.envNearInfo.value.z=1}function I2(){C.copy(L1.envSun.value),H1.position.copy(T1).addScaledVector(L1.envSun.value,6200),H1.lookAt(T1),H1.updateMatrixWorld();let r=new g1.Box3().setFromPoints((f1.length?f1:S1).map((a1)=>a1.clone().applyMatrix4(H1.matrixWorldInverse))),Z1=Math.max(r.max.x-r.min.x,r.max.y-r.min.y,1)*1.01/e1.width+4/e1.width,n1=Math.floor((r.min.x-2)/Z1)*Z1,l1=Math.floor((r.min.y-2)/Z1)*Z1;Object.assign(H1,{left:n1,right:n1+Z1*e1.width,bottom:l1,top:l1+Z1*e1.height,near:Math.max(0.1,-r.max.z-5),far:-r.min.z+5}),H1.updateProjectionMatrix(),L1.envShadowMatrix.value.multiplyMatrices(H1.projectionMatrix,H1.matrixWorldInverse),L1.envShadowTexel.value=(H1.right-H1.left)/e1.width,i1(e1,(a1)=>k2(a1,H1))}function d2(){clearTimeout(_),j=null,z++,i=!1,A=null,B("env-report").replaceChildren(),B("weather-details").hidden=!0}function D2(){P=!1,V2(),H()}B("env-date").onchange=(r)=>{if(V5(r.target.value))Q=r.target.value;D2()},B("env-time").onchange=(r)=>{let Z1=M5(r.target.value);if(Z1!==null)N=Z1;D2()},B("env-slider").oninput=(r)=>{N=Number(r.target.value),D2()},B("env-weather").onchange=(r)=>{if(d2(),k=r.target.value==="auto",k)b=0,w2();else W=r.target.value;V2(),H()},B("env-presets").onchange=(r)=>{if(r.target.value)Q=Q.slice(0,4)+"-"+z6[r.target.value],r.target.value="",D2()},B("env-live").onclick=()=>{if(P=!P,P)({date:Q,minutes:N}=S3());V2(),H()},B("env-noon").onclick=()=>{N=l[2],D2()},B("env-night").onclick=()=>{N=1260,D2()};function q8(r=""){let Z1=B("env-report");if(!w){Z1.textContent=r;return}W=w.key,A=w.cloud,B("weather-readings").replaceChildren(...w.measurements.flatMap(([a1,X2,M2])=>{let C2=document.createElement("dt"),P2=document.createElement("dd");return C2.textContent=a1,P2.textContent=X2+M2,[C2,P2]})),B("weather-details").hidden=!1;let l1=document.createElement("a");l1.href="https://open-meteo.com/en/docs",l1.target="_blank",l1.rel="noreferrer",l1.textContent="Open-Meteo",Z1.replaceChildren(l1," · 校园网格 "+w.time.replace("T"," ")+" · "+w.label+" · "+w.temperature+" °C"+(r?" · "+r:""))}async function w2(){if(!k||!D()||document.hidden||i||Date.now()<b)return;i=!0;let r=++z;q8(w?"更新中":"正在读取校园网格天气…");try{let Z1=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),n1=await fetch("https://api.open-meteo.com/v1/forecast?"+Z1,{signal:AbortSignal.timeout(9000)});if(!n1.ok)throw Error("weather");let{current:l1}=await n1.json();if(r!==z)return;let a1=B0(l1);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(a1.key!==W||Math.abs(a1.cloud-(A??H3[W].cloud))>0.03))j={from:L1.envWeather.value.clone(),start:performance.now()};w=a1;try{localStorage.setItem(u,JSON.stringify(l1))}catch{}b=Date.now()+900000,q8(),V2()}catch{if(r!==z)return;b=Date.now()+120000,q8(w?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(r===z)i=!1}}B("env-grid").onclick=()=>{d2(),k=!0,b=0,w2(),V2(),H()};let _8=B("env-button"),R8=B("env-panel");function v2(r){v3(R8,_8,r)}_8.onclick=()=>v2(_8.getAttribute("aria-expanded")!=="true"),_8.addEventListener("keydown",(r)=>{if(r.key==="Escape")v2(!1)}),B("view").parentElement.addEventListener("pointerdown",(r)=>{if(!R8.hidden&&!R8.contains(r.target)&&!_8.contains(r.target)&&!(b3()&&r.target.closest("#orbit-canvas,#pins"))&&!r.target.closest(".zoom,.orientation"))v2(!1)}),R8.addEventListener("keydown",(r)=>{if(r.key==="Escape")v2(!1),_8.focus()});let l2=()=>{if(!D()||document.hidden)return;if(w2(),!P)return;let r=S3();if(r.date!==Q||r.minutes!==N)({date:Q,minutes:N}=r),V2()};return setInterval(l2,1e4),document.addEventListener("visibilitychange",l2),V2(),{renderShadow:p2,suspend(){M.suspend(),clearTimeout(_),j=null},resume(){M.resume()},invalidate(){S=!0,X1=-1,V2()},recast(){j1=!0,X1=-1,V2()},motion(r){p1=r},focus(r,Z1){if(o1.dataset.tone==="sky"&&c.apparent<16&&c.apparent>-9){let t2=Math.atan2(Z1.position.x-r.x,Z1.position.z-r.z),A8=Math.cos(t2)*L1.envSun.value.x-Math.sin(t2)*L1.envSun.value.z,c2=Math.round(50+A8*64);if(c2!==e)e=c2,o1.style.setProperty("--sun-side",c2+"%")}let n1=(Z1.right-Z1.left)/Z1.zoom,l1=(Z1.top-Z1.bottom)/Z1.zoom;if(L1.envSpan.value=l1,A1.length=0,Z1.matrixWorld.extractBasis(b2,i2,Z2),Z2.negate(),Z2.y<-0.05)for(let t2 of[Z1.left,Z1.right])for(let A8 of[Z1.top,Z1.bottom])for(let c2 of[-4,30]){let k8=B2.copy(Z1.position).addScaledVector(b2,t2/Z1.zoom).addScaledVector(i2,A8/Z1.zoom);A1.push(k8.clone().addScaledVector(Z2,(r.y+c2-k8.y)/Z2.y))}let a1=1/Math.max(0.33,(Z1.position.y-r.y)/Z1.position.distanceTo(r)),X2=Math.max(n1,l1*a1)+Math.min(1100,150/Math.max(0.07,L1.envSun.value.y)),M2=[320,640,1280,2560].find((t2)=>t2>=X2),C2=Math.min(1,Math.max(0,Math.log(X2/400)/Math.log(3.2)));R=1-C2*C2*(3-2*C2);let P2=M2?Math.round(r.x/(M2*0.75))*M2*0.75:0,X8=M2?Math.round(r.z/(M2*0.75))*M2*0.75:0,a2=[M2,P2,X8].join("/");if(a2!==d){if(d=a2,S=!0,f=!1,f1.length=0,K=M2||0,M2)for(let t2 of[-M2,M2])for(let A8 of[-M2,M2])for(let c2 of[-20,150])f1.push(new g1.Vector3(P2+t2,c2,X8+A8))}L1.envFocus.value.copy(r),L1.envEye.value.copy(k6.subVectors(r,Z1.position).normalize());let N8=39.992-r.z/111034.48,P8=116.304+r.x/85403.82;if(Math.max(Math.abs(N8-a),Math.abs(P8-t))>=0.0001)a=N8,t=P8,V2(),clearTimeout(U),U=setTimeout(()=>{if(q&&c.apparent>0&&C.angleTo(L1.envSun.value)>0.0004)S=!0,Y()},180)},physical(r){q=r,L1.envPhysical.value=Number(r),S=!0,V2()},write(r){if(!P)r.set("date",Q),r.set("time",N3(N));if(!k)r.set("weather",W);if(!k&&A!==null)r.set("cloud",A)},restore(r){let Z1=k;d2();let n1=Number(r.get("cloud"));if(r.has("cloud")&&Number.isFinite(n1)&&n1>=0&&n1<=1)A=n1;let l1=M5(r.get("time")),a1=V5(r.get("date"))?r.get("date"):null;if(P=l1===null&&!a1,{date:Q,minutes:N}=S3(),a1)Q=a1;if(l1!==null)N=l1;if(k=!Object.hasOwn(H3,r.get("weather")),W=k?w?.key||"clear":r.get("weather"),k){if(A=w?.cloud??null,!Z1)b=0;q8(w?"":Date.now()<b?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),w2()}V2()}}}import*as s1 from"three";import*as H0 from"three";var I5=new Map;function f3($){let J=I5.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=Y8("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),I5.set($,J);return J.promise}var N0={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function L5(){L1.envTier.value=T2().surfaceDetail?L3.indexOf(s2.tier):0}L5();B8(L5);function _5($=T2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var x6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],b6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],P5={materialInfo:{value:x6.map(($)=>new H0.Vector4(...$))},materialMean:{value:b6.map(($)=>new H0.Vector4(...$))}},A5=`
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
`;import*as m1 from"three";async function W0($="art/3d/"){let J=(g,$1)=>y2($+g,{read:$1,fetcher:V8}),X=new m1.TextureLoader,V=["geography","sinolc"].map((g)=>U3($+g+"-first.webp")||$+g+".webp"),E=(g)=>j8(($1)=>Y8(g,$1?{cache:"reload"}:void 0)),Y=$==="art/tsinghua/",[H,B,D,M,L,Q,N,W]=await Promise.all([J("geography.json","json"),y2(Q0($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:V8}),...V.map(E),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((g)=>E($+g)),Y?E($+"ground-extent.png"):null]),P=new m1.DataTexture(new Uint8Array([0,0,0,255]),1,1);if(P.needsUpdate=!0,W)W.format=m1.RedFormat,W.flipY=!1,W.generateMipmaps=!1,W.minFilter=m1.LinearFilter,W.magFilter=m1.LinearFilter,W.needsUpdate=!0;let q=()=>{},S=new Set;function j(g,$1,D1=!1){if(S.has(g))return;S.add(g),X.load($+$1,(T1)=>{if(T1.flipY=!1,T1.generateMipmaps=!1,T1.minFilter=m1.NearestFilter,T1.magFilter=m1.NearestFilter,D1)T1.format=m1.RedFormat;T1.needsUpdate=!0,F[g].value=T1,q()},void 0,()=>S.delete(g))}let _=new Int16Array(B);if(_.length!==H.cols*H.rows)throw Error("Terrain dimensions");for(let g=1;g<H.cols;g++)_[g]+=_[g-1];for(let g=1,$1=H.cols;g<H.rows;g++)for(let D1=0;D1<H.cols;D1++,$1++)_[$1]+=_[$1-H.cols]+(D1?_[$1-1]-_[$1-H.cols-1]:0);let[A,z,k,b]=H.bounds,w=H.step;function i(g,$1){let D1=m1.MathUtils.clamp((g-A)/w,0,H.cols-1.00001),T1=m1.MathUtils.clamp(($1-z)/w,0,H.rows-1.00001),c1=Math.floor(D1),o1=Math.floor(T1),e=o1*H.cols+c1,S1=D1-c1,f1=T1-o1;if(S1+f1<=1)return(_[e]+(_[e+1]-_[e])*S1+(_[e+H.cols]-_[e])*f1)/100;let K=e+H.cols+1;return(_[K]+(_[K-1]-_[K])*(1-S1)+(_[K-H.cols]-_[K])*(1-f1))/100}let u=new Float32Array(_.length*3);for(let g=0;g<H.rows;g++)for(let $1=0;$1<H.cols;$1++){let D1=g*H.cols+$1;u[3*D1]=A+w*$1,u[3*D1+1]=_[D1]/100,u[3*D1+2]=z+w*g}let a=new m1.BufferAttribute(u,3),t=new Int16Array(_.length*3);for(let g=0;g<H.rows;g++)for(let $1=0;$1<H.cols;$1++){let D1=g*H.cols+$1,T1=$1>0?D1-1:D1,c1=$1<H.cols-1?D1+1:D1,o1=g>0?D1-H.cols:D1,e=g<H.rows-1?D1+H.cols:D1,S1=(_[T1]-_[c1])/(100*w*(c1-T1||1)),f1=(_[o1]-_[e])/(100*w*((e-o1)/H.cols||1)),K=Math.hypot(S1,1,f1);t[3*D1]=Math.round(S1/K*32767),t[3*D1+1]=Math.round(32767/K),t[3*D1+2]=Math.round(f1/K*32767)}let p=new m1.BufferAttribute(t,3,!0);for(let g of[M,L,Q,N])g.format=m1.RedFormat;for(let g of[D,M,L,Q,N])g.flipY=!1,g.generateMipmaps=!1,g.minFilter=m1.NearestFilter,g.magFilter=m1.NearestFilter,g.needsUpdate=!0;if(V.some((g)=>g.includes("-first.webp")))B3.then(()=>Promise.all(["geography","sinolc"].map((g)=>E($+g+".webp")))).then(([g,$1])=>{$1.format=m1.RedFormat;for(let D1 of[g,$1])D1.flipY=!1,D1.generateMipmaps=!1,D1.minFilter=m1.NearestFilter,D1.magFilter=m1.NearestFilter,D1.needsUpdate=!0;F.cover.value.dispose(),F.sino.value.dispose(),F.cover.value=g,F.sino.value=$1,q()},(g)=>console.warn("Full class rasters",$,g));let l=!1,c=!1,F={...L1,lawnField:{value:P},lawnReady:{value:0},sportCover:{value:N},sportGrain:{value:P},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:P},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new m1.Vector3(1,1,1))},sceneClass:{value:Q},sino:{value:M},evidence:{value:L},compareWater:{value:!1},satellite:{value:P},baseline:{value:0},outlines:{value:!0},cover:{value:D},chm:{value:P},bounds:{value:new m1.Vector4(A,z,k-A,b-z)},base:{value:H.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1},groundExtent:{value:W||P}},X1=$==="art/tsinghua/"?{REGIONAL:1}:{},Q1=new m1.ShaderMaterial({uniforms:F,defines:X1,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${K8}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass,groundExtent;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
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
      #ifdef REGIONAL
      // Past the full-alpha survey (燕东园) streets come from this 1.5 m class raster, not the
      // street mesh, and the kind re-pick above counts them as plain ground: their edges were
      // 1.5 m stair-steps. Close up, a street is where the quadratic B-spline share of street
      // cells over the 3 × 3 cells passes 1/2 (smooth edges, as for the other kinds).
      if(envTier>.5 && baseline==0 && !contours && layers.a<254. && length(fwidth(ground.xz))<.9){
        ivec2 size=textureSize(cover,0);
        vec2 q=mapUV*vec2(size)-.5,c0=floor(q+.5),t=q-c0;
        vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
             wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
        float share=0.,heaviest=0.,street=0.;
        for(int j=0;j<3;j++)for(int i=0;i<3;i++){
          float kind=floor(texelFetch(cover,clamp(ivec2(c0)+ivec2(i-1,j-1),ivec2(0),size-1),0).r*255.+.5);
          float weight=wx[i]*wy[j];
          if(kind>0.){share+=weight;if(weight>heaviest){heaviest=weight;street=kind;}}
        }
        // The 1.5 m raster's street edges still ran in 3–5 m bevels and steps (the plaza edge in
        // 燕东园): where the 5 × 5 cells hold a broad street body (> 8 street cells; thin paths keep
        // the 3 × 3 pick above) the edge is the 1/2 iso-line of a Gaussian (σ 1.4 cells) share.
        {
          float gs=0.,gw=0.,count=0.;
          for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
            float kind=floor(texelFetch(cover,clamp(ivec2(c0)+ivec2(i,j),ivec2(0),size-1),0).r*255.+.5);
            vec2 dv=vec2(float(i),float(j))-t;float w=exp(-dot(dv,dv)/3.92);
            gw+=w;if(kind>0.){gs+=w;count+=1.;}
          }
          if(count>8.)share=gs/gw;
        }
        r=share>.5?(r>0.?r:street):0.;
      }
      #endif
      float lc=floor(texture2D(sino,mapUV).r*255.+.5);
      // The land-cover raster (lawn classes 2–4 against paving) is read nearest: where its lawn
      // cells meet paving the lawn tint ended in rectangular, stair-stepped patches (燕东园's plaza).
      // Close up, take the class by the quadratic B-spline share of lawn cells over 3 × 3 cells
      // (> 1/2 → the nearest lawn cell's class, else the nearest other cell's), as for the cover classes.
      if(envTier>.5 && baseline==0 && !contours && length(fwidth(ground.xz))<.9){
        ivec2 lsize=textureSize(sino,0);
        vec2 lq=mapUV*vec2(lsize)-.5,lc0=floor(lq+.5),lt=lq-lc0;
        #define LCELL(o) floor(texelFetch(sino,clamp(ivec2(lc0)+(o),ivec2(0),lsize-1),0).r*255.+.5)
        #define ISLAWN(v) ((v)>=2. && (v)<=4.)
        ivec2 lside=ivec2(lt.x<0.?-1:1,lt.y<0.?-1:1);
        float v0=LCELL(ivec2(0)),v1=LCELL(ivec2(lside.x,0)),v2=LCELL(ivec2(0,lside.y)),v3=LCELL(lside);
        float n4=(ISLAWN(v0)?1.:0.)+(ISLAWN(v1)?1.:0.)+(ISLAWN(v2)?1.:0.)+(ISLAWN(v3)?1.:0.);
        if(n4>0. && n4<4.){
          vec3 lwx=vec3(.5*(.5-lt.x)*(.5-lt.x),.75-lt.x*lt.x,.5*(.5+lt.x)*(.5+lt.x)),
               lwy=vec3(.5*(.5-lt.y)*(.5-lt.y),.75-lt.y*lt.y,.5*(.5+lt.y)*(.5+lt.y));
          float lshare=0.,dLawn=9.,dOther=9.,cLawn=lc,cOther=lc;
          for(int j=0;j<3;j++)for(int i=0;i<3;i++){
            ivec2 o=ivec2(i-1,j-1);float v=LCELL(o);vec2 dv=vec2(o)-lt;float d=dot(dv,dv);
            if(ISLAWN(v)){lshare+=lwx[i]*lwy[j];if(d<dLawn){dLawn=d;cLawn=v;}}
            else if(d<dOther){dOther=d;cOther=v;}
          }
          lc=lshare>.5?cLawn:cOther;
        }
        #undef LCELL
        #undef ISLAWN
      }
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
        // …in the mapped lawns' tone and grain: the sports-land swatch (a pale mint, lit) framed
        // 紫荆's courts and pitches as hard-edged rectangles beside the lawns.
        if(naturalPitch && green)tint=vec3(.62,.68,.48);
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
      if(green && (g>0. && g<4. || naturalPitch || (lc==2. || lc==3.) && lawnScl) && w==0. && r==0.)tint=grassDetail(tint,ground.xz,pixel);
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
        #ifdef REGIONAL
        // Where buildings and the edge streets stand, the ground is campus ground even past the
        // survey's full alpha (燕东园 between the surveys) and the city map's soft 13.5 m campus
        // mask (紫荆's fields read washed out): ground-extent.png, a signed distance to that
        // built-up edge (4 units per metre around 128), ends it over the last 10 m outside.
        float built=smoothstep(-10.,0.,(texture2D(groundExtent,mapUV).r*255.-128.)*.25);
        survey=max(survey,built);detail=max(detail,built);
        #endif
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
    }`}),K1=new m1.Group,_1=72,B1=[],Y1=new Uint32Array((H.cols-1)*(H.rows-1)*6),x1=0,F1=new m1.BufferAttribute(Y1,1);for(let g=0;g<H.rows-1;g+=_1)for(let $1=0;$1<H.cols-1;$1+=_1){let D1=Math.min($1+_1,H.cols-1),T1=Math.min(g+_1,H.rows-1),c1=x1,o1=1/0,e=-1/0;for(let K=g;K<=T1;K++)for(let R=$1;R<=D1;R++){let f=K*H.cols+R;if(o1=Math.min(o1,_[f]),e=Math.max(e,_[f]),K===T1||R===D1)continue;Y1[x1++]=f,Y1[x1++]=f+H.cols,Y1[x1++]=f+1,Y1[x1++]=f+H.cols,Y1[x1++]=f+H.cols+1,Y1[x1++]=f+1}let S1=new m1.BufferGeometry;S1.setAttribute("position",a),S1.setAttribute("normal",p),S1.setIndex(F1),S1.setDrawRange(c1,x1-c1),S1.boundingBox=new m1.Box3(new m1.Vector3(A+$1*w,o1/100,z+g*w),new m1.Vector3(A+D1*w,e/100,z+T1*w)),S1.boundingSphere=S1.boundingBox.getBoundingSphere(new m1.Sphere);let f1=new m1.Mesh(S1,Q1);B1.push(f1),K1.add(f1)}let R1=new m1.ShaderMaterial({uniforms:F,defines:{...X1,SOLID:1},vertexShader:Q1.vertexShader,fragmentShader:Q1.fragmentShader}),$2=[];for(let g=0;g<H.rows-1;g+=_1)for(let $1=0;$1<H.cols-1;$1+=_1)$2.push([$1,g,Math.min($1+_1,H.cols-1),Math.min(g+_1,H.rows-1)]);y8.then(()=>v6(D.image)).then((g)=>{if(!g)return;let $1=$2.map(([T1,c1,o1,e])=>{let S1=Math.max(0,Math.floor(T1/(H.cols-1)*g.width)-1),f1=Math.min(g.width-1,Math.ceil(o1/(H.cols-1)*g.width)+1),K=Math.max(0,Math.floor(c1/(H.rows-1)*g.height)-1),R=Math.min(g.height-1,Math.ceil(e/(H.rows-1)*g.height)+1);for(let f=K>>4;f<=R>>4;f++)for(let d=S1>>4;d<=f1>>4;d++)if(!g.full[f*g.cols+d])return!1;return!0});if(!$1.some(Boolean))return;let D1=new m1.Mesh(new m1.BufferGeometry,R1);D1.geometry.setAttribute("position",new m1.Float32BufferAttribute(new Float32Array(9),3)),D1.geometry.setAttribute("normal",new m1.Float32BufferAttribute(new Float32Array(9),3)),D1.frustumCulled=!1,l8(D1,()=>{D1.geometry.dispose(),B1.forEach((T1,c1)=>{if($1[c1])T1.material=R1}),q()})}).catch((g)=>console.warn("Ground coverage",g));let r1=new m1.BufferGeometry;r1.setAttribute("position",a),r1.setAttribute("normal",p),r1.setIndex(F1),r1.boundingBox=B1.reduce((g,$1)=>g.union($1.geometry.boundingBox),new m1.Box3),r1.boundingSphere=r1.boundingBox.getBoundingSphere(new m1.Sphere);let q2=new m1.Mesh(r1,Q1);q2.visible=!1,K1.add(q2);let e1=new Map;function H1(g){if(e1.has(g))return e1.get(g);let $1=Math.ceil((H.cols-1)/g),D1=Math.ceil((H.rows-1)/g),T1=new Uint32Array($1*D1*6),c1=0;for(let e=0;e<H.rows-1;e+=g)for(let S1=0;S1<H.cols-1;S1+=g){let f1=Math.min(S1+g,H.cols-1),K=Math.min(e+g,H.rows-1),R=e*H.cols+S1,f=e*H.cols+f1,d=K*H.cols+S1,U=K*H.cols+f1;T1[c1++]=R,T1[c1++]=d,T1[c1++]=f,T1[c1++]=d,T1[c1++]=U,T1[c1++]=f}let o1=new m1.BufferAttribute(T1.subarray(0,c1),1);return e1.set(g,o1),o1}return{mesh:K1,height:i,info:H,thematic:F,merge(g,$1=1){let D1=$1===!0?2:$1||1,T1=D1>1?H1(D1):F1;if(r1.index!==T1)r1.setIndex(T1);if(q2.visible===g)return;q2.visible=g;for(let c1 of B1)c1.visible=!g},detail(g,$1,D1){if(g<0.6&&!c)c=!0,j8(()=>Y8($+"lawn-field.webp",{priority:"low"})).then((T1)=>{T1.format=m1.RedFormat,T1.generateMipmaps=!1,T1.minFilter=m1.LinearFilter,T1.magFilter=m1.LinearFilter,T1.needsUpdate=!0,F.lawnField.value=T1,F.lawnReady.value=1,q()}).catch(()=>{c=!1});if(g>=0.16||F.sportReady.value||l)return;if(!H.sportsBounds?.some(([T1,c1,o1,e])=>$1.x+D1>=T1&&$1.x-D1<=o1&&$1.z+D1>=c1&&$1.z-D1<=e))return;l=!0,f3("athletics-grain").then((T1)=>{F.sportGrain.value=T1,F.sportReady.value=1,q()}).catch(()=>{}).finally(()=>{l=!1})},onChange(g){q=g},set(g,$1){if(g==="baseline"&&$1===1)j("satellite","sentinel-rgb.webp");if(g==="canopyHeights"&&$1)j("chm","canopy.png",!0);if((g==="contours"||g==="districtView")&&$1)j("districtTex","districts.png");F[g].value=$1}}}async function v6($){let J=$?.width,X=$?.height;if(!J||!X||typeof OffscreenCanvas!=="function")return null;let V=Math.ceil(J/16),E=Math.ceil(X/16),Y=new Uint8Array(V*E).fill(1),H=128,B=new OffscreenCanvas(J,H),D=B.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let M=0;M<X;M+=H){let L=Math.min(H,X-M);D.clearRect(0,0,J,H),D.drawImage($,0,M,J,L,0,0,J,L);let Q=D.getImageData(0,0,J,L).data;for(let N=0;N<L;N++){let W=(M+N>>4)*V,P=N*J*4;for(let q=0;q<J;q++)if(Q[P+q*4+3]<1)Y[W+(q>>4)]=0}await new Promise((N)=>setTimeout(N,0))}return{width:J,height:X,cols:V,full:Y}}import*as j2 from"three";function E5($,J){let{band:X,stroke:V,crossing:E,polygon:Y,guideArrow:H}=J;for(let B of $){let S=function(_,A,z){if(!q.has(_))q.set(_,{type:A,points:[]});q.get(_).points.push(z)},j=function(_=new Set){for(let[A,z]of q)if(!_.has(A)){if(z.points.length>=2)V(z.type,z.points);q.delete(A)}},D=B.sections,M=B.axis==="x",L=B.name==="成府路",Q=(_,A)=>M?[_,A]:[A,_],N=(_)=>B.openings.some(([A,z])=>_>=A&&_<=z),W=(_,A,z)=>{let[k,b,w,i,u]=_;return Q(k,A<0?b+(w-b)*z:i+(u-i)*z)};for(let _ of B.links){let A=_.kind==="footway",z=_.kind==="cycleway";J.link(_.points,A?2.2:z?3.3:_.kind==="service"?4.2:6,A?"#b9b2a2":z?"#93958d":"#777a76",A?2:1)}let P=(_,A)=>B.shoulderOpenings[_].some(([z,k])=>A>=z&&A<=k),q=new Map;for(let _=0;_<D.length;_++){let u=function(a,t,p){i.add(a),S(a,t,p)},[A,z,k,b,w]=D[_];if(_){let[a,t,p,l,c]=D[_-1],F=(A+a)/2,X1=(Q1,K1,_1,B1,Y1,x1,F1)=>X(Q(a,Q1),Q(a,K1),Q(A,_1),Q(A,B1),Y1,x1,F1);X1(t,c,w,z,"#757775",0.09,1);{if(!N(F)&&(l-p>0.45||b-k>0.45))X1(p,l,b,k,L?"#b5b2a5":"#9caa82",0.115,L?2:1);if(!M&&!P(1,F)){let Q1=(K1)=>K1<135?1.15+0.8*Math.max(0,(K1+460)/595):2.1;X1(c,c+Q1(a),w+Q1(A),w,"#b8ad9c",0.074,2)}else if(L)for(let Q1 of[-1,1]){if(P(Q1<0?0:1,F))continue;let K1=Q1<0?t:c,_1=Q1<0?z:w;X1(K1,K1+Q1*1.5,_1+Q1*1.5,_1,"#a4a58a",0.092,1),X1(K1+Q1*1.5,K1+Q1*4.7,_1+Q1*4.7,_1+Q1*1.5,"#999a93",0.087,1)}}}if(N(A)){j();continue}let i=new Set;if(b-k<0.45)u("center","opposing",Q(A,(b+k)/2));for(let a of[-1,1]){let t=a<0?z:w;if(!P(a<0?0:1,A))u("edge"+a,"edge",Q(A,t-a*0.28));if(B.dividedRuns.some(([l,c,F])=>l===a&&A>=c&&A<=F)){let l=B.dividedLanes;for(let c=1;c<l;c++)u(a+"lane"+c,"lane",W(D[_],a,c/l))}else if(M)u("cycle"+a,"edge",Q(A,t-a*2.65));if(_%22===12){let l=(M?1:-1)*a;H(W(D[_],a,0.5),M?[l,0]:[0,l])}}j(i)}j();for(let _ of B.crossingStations){let A=D.findIndex((u)=>u[0]>=_);if(A<=0)continue;let z=D[A-1],k=D[A],b=(_-z[0])/(k[0]-z[0]),w=(u)=>z[u]+b*(k[u]-z[u]),i=w(3)-w(2)>1?[[w(1),w(2)],[w(3),w(4)]]:[[w(1),w(4)]];for(let[u,a]of i)E([Q(_,u+0.25),Q(_,a-0.25)],4);for(let u of[-1,1]){let a=(M?1:-1)*u,t=_-a*4.1,p=u<0?w(1):w(3),l=u<0?w(2):w(4);V("stop",[Q(t,p+0.25),Q(t,l-0.25)])}}if(!M){let _=D.find((w)=>w[0]>=144),A=D.find((w)=>w[0]>=168),z=(_[2]+_[3])/2,k=(A[2]+A[3])/2,b=(w)=>Q(_[0]+(A[0]-_[0])*w,z+(k-z)*w);for(let w=1;w<11;w++){let i=w/11,[u,a]=b(i),t=i*1.75;Y([[u-t,a+0.85],[u+t,a-0.85],[u+t,a-0.55],[u-t,a+1.15]],"#e2decd",0.158)}}}}function O5($,J){let{stroke:X,polygon:V,profile:E,atDistance:Y,flat:H,quad:B,beam:D}=J;for(let M of $.edges)X("seam",M);for(let M of $.observedEdges)X("curbJoint",M);for(let M of $.parking)V(M.ring,"#96948b",0.074);for(let M of $.bikes)V(M.ring,"#b2aa9b",0.074);for(let M of $.parking)for(let L of M.rows)X("parking",L);for(let M of $.bikes)for(let[L,Q]of M.rows){let N=H(...L,0.73),W=H(...Q,0.73);D(H(...L,0.07),N,0.052,"#827e72"),D(N,W,0.052,"#a29e92"),D(W,H(...Q,0.07),0.052,"#827e72")}for(let M of $.stairs){let L=E(M.points,1.25),Q=L.at(-1).d,N=M.count||Math.max(2,Math.round(Q/0.43)),W=(S,j)=>[-1,1].map((_)=>H(S.x+_*S.nx*M.width/2,S.z+_*S.nz*M.width/2,j)),P=W(L[0],0.085),q;for(let S=1;S<=N;S++){let j=W(Y(L,S*Q/N),0.085),_=Math.max(...[...P,...j].map((z)=>z[1])),A=([z,,k],b)=>[z,b,k];if(B(A(P[0],_),A(P[1],_),A(j[1],_),A(j[0],_),S%2?"#b1aa97":"#b9b19e"),q!==void 0)B(A(P[0],q),A(P[1],q),A(P[1],_),A(P[0],_),"#948d7c");q=_,P=j}}for(let M of $.fixtures){let[L,Q]=M.p;if(M.type==="bollard"){D(H(L,Q,0.04),H(L,Q,0.85),0.18,"#787971");continue}let[N,W]=M.dir,P=(q,S,j)=>H(L+q*N-S*W,Q+q*W+S*N,j);if(D(P(-1.4,0,0),P(-1.4,0,2.4),0.08,"#827f73"),D(P(-1.4,0,1.8),P(-1.4,0,2.35),0.34,"#78968c"),M.bench)D(P(-0.8,0,0.48),P(0.8,0,0.48),0.31,"#928978");if(M.shelter){for(let q of[-1.6,1.6])D(P(q,0.5,0),P(q,0.5,2.35),0.09,"#83887f");B(P(-2,-0.8,2.38),P(2,-0.8,2.38),P(2,0.8,2.48),P(-2,0.8,2.48),"#9caca6")}}}var y3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function F5($,J,X=y3.crosswalk.depth,V){let{bar:E,gap:Y}=y3.crosswalk,H=$.at(-1).d,B=Math.floor((H+Y)/(E+Y)),D=(H-(B-1)*(E+Y))/2,M=[];for(let L=0;L<B;L++){let Q=J($,D+L*(E+Y)),[N,W]=V||[Q.nx,Q.nz],P=X/(2*Math.hypot(N,W));M.push([[-1,1].map((q)=>[Q.x+q*N*P,Q.z+q*W*P]),E])}return M}var f6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function V0({center:$,direction:J,length:X,movement:V}){let E=Math.hypot(...J),Y=J[0]/E,H=J[1]/E;return f6[V].map(([B,D])=>[$[0]+X*(D*Y+B*H),$[1]+X*(D*H-B*Y)])}var X3="#eee9d9",u3="#c7c6b6",M0=new Map;function z8($){if(!M0.has($))M0.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return M0.get($)}var C5="#6b6d6a",y6="#999791";async function q5(){let $=U3("art/environment/city-first.webp"),[J,X,V]=await Promise.all([y2("art/3d/surfaces.json",{fetcher:V8}),y2("data/zhongguancun-avenue.json",{fetcher:V8}),j8((H)=>Y8($||"art/environment/city-preview.webp?v=16200",H?{cache:"reload"}:void 0))]);V.anisotropy=4,L1.envCityMap.value=V,V.userData.standIn=Boolean($);let E=(H)=>y2(H,{read:"blob"}).then((B)=>new Response(B.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Y=y8.then(()=>Promise.all([E("art/3d/paving.bin.gz"),E("art/3d/bridge-decks.bin.gz")])).then(([H,B])=>({packed:H,deckBuffer:B}));return{data:J,avenue:X,context:V,heavy:Y}}function R5($,J,X,V,{data:E,avenue:Y,context:H,heavy:B}){let D=H,{height:M}=J,L=new j2.Group,Q=new j2.Group,N=new j2.Group,W=new Map;$.add(L,Q),N.visible=!1,L.add(N);let[P,q,S,j]=t8,_=new j2.PlaneGeometry(S-P,j-q,180,150);_.rotateX(-Math.PI/2),_.translate((S+P)/2,0,(q+j)/2);let A=_.attributes.position;for(let c=0;c<A.count;c++)A.setY(c,V(A.getX(c),A.getZ(c))-0.7);let z=new j2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${K8}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),k=new j2.Mesh(_,z);k.renderOrder=Y5,$.add(k);let b=!1,w=0;if(D.userData.standIn)B3.then(()=>j8(()=>Y8("art/environment/city-preview.webp?v=16200"))).then((c)=>{if(c.anisotropy=4,L1.envCityMap.value===D)L1.envCityMap.value=c,X();D.dispose(),D=c},(c)=>console.warn("City map",c));function i(c){let F=T2().textureSize>=1024?6:3;if(b||c>F||Date.now()<w)return;b=!0,D3.then(()=>Y8("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((X1)=>{X1.anisotropy=4,L1.envCityMap.value=X1,D.dispose(),X()},()=>{b=!1,w=Date.now()+30000})}let u=[],a=!1,p={data:E,roads:L,sports:Q,outer:k,guide:N,detail:i,setWide:(c)=>{a=c;for(let F of u)F.setWide(c)}};Promise.all([B,Z3()]).then(([c])=>l(c)).catch((c)=>console.error("Campus surfaces",c));function l({packed:c,deckBuffer:F}){function X1(U,C,G,O,x,h=0){let o=U.id+":"+Math.floor(C[0]/175)+","+Math.floor(C[2]/175),J1=W.get(o);if(!J1)J1={group:U,p:[],c:[],k:[]},W.set(o,J1);J1.p.push(...C,...G,...O),J1.c.push(...x,...x,...x),J1.k.push(h,h,h)}function Q1(U,C,G){return[U,M(U,C)+G,C]}function K1(U,C,G,O,x,h,o=0){X1(U,C,G,O,h,o),X1(U,C,O,x,h,o)}let _1=new j2.ShaderMaterial({side:j2.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${K8}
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
    }`});function B1(U,C=2.4){let G=[],O=0;for(let x=1;x<U.length;x++){let[h,o]=U[x-1],[J1,A1]=U[x],q1=J1-h,G1=A1-o,E1=Math.hypot(q1,G1);if(E1<0.003)continue;let j1=Math.ceil(E1/C);for(let p1=0;p1<j1;p1++)G.push([h+q1*p1/j1,o+G1*p1/j1,O+E1*p1/j1]);O+=E1}if(O)G.push([...U.at(-1),O]);return G.map(([x,h,o],J1)=>{let A1=G[Math.max(0,J1-1)],q1=G[Math.min(G.length-1,J1+1)],G1=q1[0]-A1[0],E1=q1[1]-A1[1],j1=Math.hypot(G1,E1)||1;return{x,z:h,d:o,nx:-E1/j1,nz:G1/j1}})}function Y1(U,C,G){let O=U.x+C*U.nx,x=U.z+C*U.nz;return[O,G===null?M(O,x):G,x]}function x1(U,C,G){let O={};for(let x of["x","z","nx","nz","d"])O[x]=U[x]+(C[x]-U[x])*G;return O}function F1(U,C,G,O,x,h,o=0,J1=null){let A1=z8(x);for(let q1=1;q1<C.length;q1++){let G1=C[q1-1],E1=C[q1];if(E1.d<=G1.d)continue;for(let j1=G1.d;j1<E1.d-0.00001;){let p1=J1?J1[0]+J1[1]:1,V1=j1-Math.floor((j1+0.0000001)/p1)*p1,k1=!J1||V1<J1[0]-0.0000001,P1=J1?Math.min(E1.d,j1-V1+(k1?J1[0]:p1)):E1.d;if(k1){let h1=x1(G1,E1,(j1-G1.d)/(E1.d-G1.d)),J2=x1(G1,E1,(P1-G1.d)/(E1.d-G1.d)),i1=[[h1,-1],[h1,1],[J2,1],[J2,-1]].map(([N2,B2])=>{let b2=Y1(N2,G+B2*O/2,null);return b2[1]+=h,b2});K1(U,...i1,A1,o)}j1=P1}}}function R1(U,C,G,O,x){let h=new j2.Vector3(...C),o=new j2.Vector3(...G),J1=o.clone().sub(h).normalize(),A1=new j2.Vector3().crossVectors(J1,Math.abs(J1.y)>0.9?new j2.Vector3(1,0,0):new j2.Vector3(0,1,0)).normalize().multiplyScalar(O/2),q1=new j2.Vector3().crossVectors(J1,A1).normalize().multiplyScalar(O/2),G1=(V1)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([k1,P1])=>V1.clone().addScaledVector(A1,k1).addScaledVector(q1,P1).toArray()),E1=G1(h),j1=G1(o),p1=z8(x);for(let V1=0;V1<4;V1++)K1(U,E1[V1],E1[(V1+1)%4],j1[(V1+1)%4],j1[V1],p1);K1(U,...j1,p1)}let $2=new DataView(c);for(let U=0;U<$2.byteLength;U+=14){let C=$2.getUint16(U+12,!0),G=[0,4,8].map((O)=>Q1($2.getInt16(U+O,!0)/16,$2.getInt16(U+O+2,!0)/16,0.032));X1(L,...G,z8(C===1?C5:C===4?"#a09b90":y6),C)}let r1=new DataView(F);for(let U=0;U<r1.byteLength;U+=40){if(r1.getUint8(U+39))continue;let C=[0,12,24].map((G)=>[0,4,8].map((O)=>r1.getFloat32(U+G+O,!0)));X1(L,...C,[36,37,38].map((G)=>r1.getUint8(U+G)/255))}function q2(U,C){let G=1;while(G<U.length-1&&U[G].d<C)G++;let O=U[G-1],x=U[G];return x1(O,x,j2.MathUtils.clamp((C-O.d)/(x.d-O.d),0,1))}function e1(U,C,G=0){let O=y3[U];F1(L,C,G,O.width,O.color||X3,O.lift??0.158,0,O.pattern)}function H1(U,C,G){for(let[O,x]of F5(B1(U,1),q2,C,G))F1(L,B1(O,1),0,x,"#dedbcc",0.162)}function g(U,C,G){let O=j2.ShapeUtils.triangulateShape(U.map(([x,h])=>new j2.Vector2(x,h)),[]);for(let x of O)X1(L,...x.map((h)=>Q1(...U[h],G)),z8(C))}let $1=Y.sections,D1=(U)=>Y.openings.some(([C,G])=>U>=C&&U<=G);function T1(U,C,G){return Q1(U,C,G)}function c1(U,C){if(C<$1[0][0]||C>$1.at(-1)[0])return!1;let G=Math.min($1.length-1,Math.round((C-$1[0][0])/2));return U>=$1[G][1]-0.45&&U<=$1[G][3]+0.45}function o1(U,C){let G=U.findIndex((o)=>o[0]>=C);if(G<=0)return G===0?U[0]:U.at(-1);let O=U[G-1],x=U[G],h=(C-O[0])/(x[0]-O[0]);return O.map((o,J1)=>o+(x[J1]-o)*h)}let e=Y.junction.verges;for(let U=1;U<$1.length;U++){let[C,G,,O]=$1[U-1],[x,h,,o]=$1[U];if(C<e[0][0]||x>e.at(-1)[0]||D1((C+x)/2))continue;let[,J1,A1]=o1(e,C),[,q1,G1]=o1(e,x);for(let[E1,j1,p1,V1]of[[J1,G,h,q1],[O,A1,G1,o]])K1(L,Q1(E1,C,0.052),Q1(j1,C,0.052),Q1(p1,x,0.052),Q1(V1,x,0.052),z8("#9a958b"),2)}for(let U of Y.sides){let C=B1(U.points,1.7),G=U.kind==="footway",O=U.kind==="cycleway";F1(L,C,0,G?2.45:O?3.1:4.4,G?"#9c968c":O?"#878883":C5,0.067,G?2:1)}for(let U=1;U<$1.length;U++){let[C,G,O,x]=$1[U-1],[h,o,J1,A1]=$1[U],q1=(G1,E1,j1,p1,V1,k1,P1)=>{let h1=Math.max(1,Math.ceil(Math.max(Math.abs(E1-G1),Math.abs(j1-p1))/2));for(let J2=0;J2<h1;J2++){let i1=J2/h1,N2=(J2+1)/h1;K1(L,T1(G1+(E1-G1)*i1,C,V1),T1(G1+(E1-G1)*N2,C,V1),T1(p1+(j1-p1)*N2,h,V1),T1(p1+(j1-p1)*i1,h,V1),z8(k1),P1)}};if(q1(G,O,J1,o,0.09,"#767875",1),q1(O,x,A1,J1,0.09,"#777975",1),!D1((C+h)/2))q1(O-0.22,O+0.22,J1+0.22,J1-0.22,0.16,"#c2baa1",0),q1(G-0.16,G+0.1,o+0.1,o-0.16,0.12,"#a8a596",0),q1(x-0.1,x+0.16,A1+0.16,A1-0.1,0.12,"#a8a596",0);if(U%28===0&&!D1(C))for(let[G1,E1]of[[(G+O)/2,1],[(O+x)/2,-1]]){let j1=(V1,k1)=>Q1(G1+k1,C+E1*V1,0.18),p1=z8("#afd6d9");K1(N,j1(-1.9,-0.18),j1(-1.9,0.18),j1(0.3,0.18),j1(0.3,-0.18),p1),X1(N,j1(0.3,-0.72),j1(0.3,0.72),j1(2,0),p1)}}for(let U of Y.markings)if(U.type==="crosswalk")H1(U.points,U.depth,U.axis);else if(U.type==="arrow")g(V0(U),X3,0.16);else e1(U.type,B1(U.points,1.4));let S1={profile:B1,atDistance:q2,flat:Q1,crossing:H1,polygon:g,link:(U,C,G,O)=>F1(L,B1(U,1.8),0,C,G,0.068,O),stroke:(U,C)=>e1(U,B1(C,1.4)),beam:(U,C,G,O)=>R1(L,U,C,G,O),quad:(U,C,G,O,x)=>K1(L,U,C,G,O,z8(x)),band:(U,C,G,O,x,h,o)=>{let J1=Math.max(1,Math.ceil(Math.max(Math.hypot(C[0]-U[0],C[1]-U[1]),Math.hypot(G[0]-O[0],G[1]-O[1]))/2)),A1=(q1,G1,E1)=>Q1(q1[0]+(G1[0]-q1[0])*E1/J1,q1[1]+(G1[1]-q1[1])*E1/J1,h);for(let q1=0;q1<J1;q1++)K1(L,A1(U,C,q1),A1(U,C,q1+1),A1(O,G,q1+1),A1(O,G,q1),z8(x),o)},guideArrow:(U,C)=>{let G=V0({center:U,direction:C,length:3.6,movement:"through"}),O=j2.ShapeUtils.triangulateShape(G.map(([x,h])=>new j2.Vector2(x,h)),[]);for(let x of O)X1(N,...x.map((h)=>Q1(...G[h],0.18)),z8("#afd6d9"))}};E5(E.citySections,S1),O5(E.campusStreets,S1);function f1(U,C){return E.citySections.some((G)=>{let[O,x]=G.axis==="x"?[U,C]:[C,U];if(O<G.sections[0][0]||O>G.sections.at(-1)[0])return!1;let[,h,,,o]=o1(G.sections,O);return x>=h-1&&x<=o+1&&G.crossingStations.some((J1)=>Math.abs(J1-O)<9)})}for(let{p:U,axis:C,width:G}of E.crossings){let[O,x]=U,[h,o]=C,J1=-o,A1=h;if(c1(O,x)||f1(O,x))continue;H1([[O-J1*G/2,x-A1*G/2],[O+J1*G/2,x+A1*G/2]],3.3)}for(let U of E.imagePaint.filter((C)=>!c1(...C.points[0])))F1(L,B1(U.points),0,U.width,U.color,0.121);for(let[,U]of E.curbs){let C=B1(U,1);for(let G=1;G<C.length;G++){let O=C[G-1],x=C[G];R1(L,[O.x,M(O.x,O.z)+0.12,O.z],[x.x,M(x.x,x.z)+0.12,x.z],0.145,"#bab6a6")}}let K=[];for(let{p:U,axis:C,width:G}of E.signals){if(K.some((q1)=>Math.hypot(q1[0]-U[0],q1[1]-U[1])<9))continue;K.push(U);let[O,x]=C,h=U[1]+O*(G/2+0.8),o=U[0]-x*(G/2+0.8);if(c1(...U)){let[,q1,,G1]=o1($1,h);o=x>0?q1-0.7:G1+0.7}let J1=M(o,h);R1(L,[o,J1,h],[o,J1+4.5,h],0.14,u3);let A1=[o+x*2.8,J1+4.35,h-O*2.8];R1(L,[o,J1+4.35,h],A1,0.13,u3),R1(L,[A1[0],A1[1]-0.72,A1[2]],A1,0.3,"#404845");for(let q1=0;q1<3;q1++){let G1=[A1[0]-O*0.17,A1[1]-0.13-0.23*q1,A1[2]-x*0.17];R1(L,G1,[G1[0]-O*0.05,G1[1],G1[2]-x*0.05],0.13,["#ad7465","#a79764","#688b75"][q1])}}let R=new Map,f=(U)=>U.join(",");for(let U of E.bridges.filter((C)=>C.part==="span")){let C=Math.max(...U.points.map(([G,O])=>M(G,O)))+5.15;for(let G of U.points)R.set(f(G),C)}for(let U of E.bridges){let C=U.part==="stairs",G=U.points,O=B1(G,C?0.38:1.4);if(!O.length)continue;let x=O.at(-1).d,h=R.get(f(G[0]))??M(...G[0])+5.15,o=M(...G.at(-1))+0.1,J1=Math.max(1,Math.round((h-o)/0.155)),A1=(G1)=>C?h+(o-h)*Math.round(G1/x*J1)/J1:h,q1=-10;for(let G1=0;G1<O.length;G1++){let E1=O[G1],j1=A1(E1.d);if(G1){let p1=O[G1-1],V1=A1(p1.d),k1=z8("#aea99b"),P1=U.width/2,h1=Y1(p1,-P1,V1),J2=Y1(p1,P1,V1),i1=Y1(E1,P1,V1),N2=Y1(E1,-P1,V1);if(K1(L,h1,J2,i1,N2,k1),C&&V1!==j1)K1(L,N2,i1,Y1(E1,P1,j1),Y1(E1,-P1,j1),z8("#877f70"));for(let B2 of[-1,1]){let b2=B2*P1;K1(L,Y1(p1,b2,V1),Y1(E1,b2,V1),Y1(E1,b2,j1-0.38),Y1(p1,b2,V1-0.38),z8("#837d70"));for(let i2 of[0.52,1.08])R1(L,Y1(p1,b2,V1+i2),Y1(E1,b2,j1+i2),0.078,u3)}}if(E1.d-q1>=2.05||G1===O.length-1){for(let p1 of[-1,1])R1(L,Y1(E1,p1*U.width/2,j1),Y1(E1,p1*U.width/2,j1+1.08),0.086,u3);q1=E1.d}}if(!C)for(let G1 of[O[0],O.at(-1)])R1(L,[G1.x,M(G1.x,G1.z),G1.z],[G1.x,h-0.38,G1.z],0.6,"#959184")}for(let[U,C]of E.sportsPaint)F1(Q,B1(C,1.65),0,U,X3,0.082);for(let[U,C,G,O]of E.goals){let x=M((U[0]+C[0])/2,(U[1]+C[1])/2)+0.055,h=(o,J1,A1=0)=>[o[0]-G[0]*A1,x+J1,o[1]-G[1]*A1];for(let o of[U,C])R1(Q,h(o,0),h(o,O),0.1,X3),R1(Q,h(o,O),h(o,O*0.77,1.1),0.07,X3),R1(Q,h(o,O*0.77,1.1),h(o,0,1.5),0.07,X3);R1(Q,h(U,O),h(C,O),0.1,X3),R1(Q,h(U,O*0.77,1.1),h(C,O*0.77,1.1),0.07,X3)}let d=new Map;for(let U of W.values()){if(!d.has(U.group))d.set(U.group,[]);d.get(U.group).push({position:U.p,tint:U.c,surface:U.k})}for(let[U,C]of d)u.push(g3(U,_1,C,{position:3,tint:3,surface:1}));for(let U of u)U.setWide(a);for(let U of[L,Q])U.traverse((C)=>{if(C.isMesh)C.renderOrder=x3});W.clear(),X()}return p}import*as _3 from"three";function T5($,J,X,V,E,Y,H){let B=window.CAMPUS,D=[],M=new _3.Vector3,L=null;function Q(F){if(!H||F.button>0)return;L={id:F.currentTarget.dataset.id,x:F.clientX,y:F.clientY,pointer:F.pointerId},H.dispatchEvent(new PointerEvent("pointerdown",F)),F.preventDefault()}addEventListener("pointerup",(F)=>{if(!L||F.pointerId!==L.pointer)return;let{id:X1,x:Q1,y:K1}=L;if(L=null,X1&&Math.hypot(F.clientX-Q1,F.clientY-K1)<6)setTimeout(()=>E(X1))},!0),addEventListener("pointercancel",()=>{L=null});let N=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function W(F){let X1=J.get(F.id);if(X1){let K1=F.campus==="thu"&&F.point;return new _3.Vector3(K1?K1[0]:X1.origin[0],X1.bounds[4]+1.3,K1?K1[1]:X1.origin[2])}let Q1=F.point;if(!Q1){let K1=(F.x-B.screenOrigin[0])/2.1213203436,_1=(F.y-B.screenOrigin[1])/1.0606601718;Q1=[(K1+_1)/2,(_1-K1)/2]}return new _3.Vector3(Q1[0],V.height(...Q1)+0.5,Q1[1])}let P={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},q=Object.fromEntries(Object.entries(P).filter(([,F])=>F)),S=new Map;for(let F of $.values()){let X1=W(F);if(!Number.isFinite(X1.x)||!Number.isFinite(X1.z))continue;let Q1=N.indexOf(F.district);S.set(F.id,{id:F.id,name:F.name,short:q[F.id],district:F.district,pt:X1,rank:X.has(F.id)||F.major?-1:Q1<0?6:Q1,known:!["未命名","待核","未核名","地图单体"].some((K1)=>F.name.includes(K1)),source:F.source,title:[F.name,...F.aliases||[]].join(" · ")})}let j=new Map,_=new Map,A=(F,X1)=>Math.floor(F/30)+","+Math.floor(X1/30);for(let F of S.values()){let X1=A(F.pt.x,F.pt.z);if(!_.has(X1))_.set(X1,[]);_.get(X1).push(F)}for(let F of S.values()){let X1=Math.floor(F.pt.x/30),Q1=Math.floor(F.pt.z/30);for(let K1=-1;K1<=1;K1++)for(let _1=-1;_1<=1;_1++)for(let B1 of _.get(X1+K1+","+(Q1+_1))||[]){if(B1===F||F.name.length<2||B1.name.length<2||!(F.name.includes(B1.name)||B1.name.includes(F.name)))continue;if((F.pt.x-B1.pt.x)**2+(F.pt.z-B1.pt.z)**2>900)continue;if(!j.has(F.id))j.set(F.id,[]);j.get(F.id).push(B1.id)}}let z=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],k=[...S.values()].sort((F,X1)=>F.rank-X1.rank),b=z.map(([F,X1])=>S.has(F)?{...S.get(F),name:X1||S.get(F).name,priority:!0}:null).filter(Boolean),w=new Set(b.map((F)=>F.id)),i=k.filter((F)=>$.get(F.id)?.major&&!w.has(F.id)),u=420,a={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},t=[...S.values()].filter((F)=>F.known&&((F.id in P)||(F.district in a))&&!w.has(F.id)&&F.name.length>=2&&F.name.length<=12).map((F)=>({...F,weight:F.id in P?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(F.name)?0.8:a[F.district]})),p=V.info.labels.map(([F,X1,Q1])=>({pt:new _3.Vector3(F,Q1-V.info.datum+0.12,X1),n:Q1,name:Q1+" m"})),l=V.info.laser.map(([F,X1,Q1,K1,_1,B1,Y1])=>({pt:new _3.Vector3(F,V.height(F,X1)+0.3,X1),name:Q1.toFixed(2)+" m · "+K1,title:_1+" · "+B1+" · "+Y1}));function c(F,X1,Q1,K1,_1){let{clientWidth:B1,clientHeight:Y1}=X1,x1=_1.density==="major",F1=[],R1=new Set,$2=new Set,r1=0,q2=B1<600,e1=B1<600?12:28,H1=B1<600?42:55;function g(e,S1,f1=!1){if(!e)return;if(M.copy(e.pt),_1.flat&&S1==="name")M.y=V.height(M.x,M.z)+0.5;if(M.project(F),M.z<-1||M.z>1||Math.abs(M.x)>1||M.y<-1||!f1&&M.y>1)return;let K=S1==="minor";if(K)S1="name";let R=K?q2?10:12:S1==="name"?q2?10.5:13:S1==="zone"?12:6.5,f=S1==="name"?f1?18:6:16,d=(M.x+1)*B1/2,U=f1?Math.max(40,(1-M.y)*Y1/2):(1-M.y)*Y1/2,C=(e.name.length*R+f)/2;if(d<C||d>B1-C||U<23||U>Y1-8)return;if(!f1&&x1&&S1==="name"&&(U<Math.min(80,Y1*0.16)||U>Y1-Math.min(95,Y1*0.12)))return;let G=K?6:x1?e1:4,O=K?26:x1?H1:25;if(!f1&&(R1.has(e.name)||j.get(e.id)?.some((q1)=>$2.has(q1))||F1.some(([q1,G1,E1])=>Math.abs(q1-d)<E1+C+G&&Math.abs(G1-U)<O)))return;let x=D[r1];if(!x)x=document.createElement("button"),x.type="button",x.onpointerdown=Q,x.onclick=(q1)=>{if((!H||q1.detail===0)&&x.dataset.id)E(x.dataset.id)},D.push(x),Y.append(x);if(r1++,x.hidden)x.hidden=!1;let h=S1==="name"?"marker"+(e.id===K1?" selected":K?" minor":""):"height-label "+S1;if(x.className!==h)x.className=h;if(x.textContent!==e.name)x.textContent=e.name;let o=e.title||e.name,J1=e.id||"",A1=S1==="name"?0:-1;if(x.title!==o)x.title=o;if(x.dataset.id!==J1)x.dataset.id=J1;if(x.tabIndex!==A1)x.tabIndex=A1;if(x.style.translate=Math.round(d)+"px "+Math.round(U)+"px",F1.push([d,U,C]),S1==="name"){if(R1.add(e.name),e.id)$2.add(e.id)}}let $1=_1.density!=="none";if($1&&_1.zones)for(let e of _1.zones)g(e,"zone");if($1){let e=S.get(K1),S1=_1.focusPin?.id===K1?_1.focusPin.pt:null,f1=e&&_1.top?.(K1);g(e&&S1?{...e,pt:S1}:e&&f1>e.pt.y-1.3?{...e,pt:e.pt.clone().setY(f1+1.3)}:e,"name",!0)}if(_1.laser)for(let e of l)g(e,"laser");if(_1.contours){for(let e of p)if(e.n%_1.interval===0)g(e,"contour")}let D1=J.get(K1)?.bounds||$.get(K1)?.bounds,T1=D1?(e)=>e.x>D1[0]-4&&e.x<D1[3]+4&&e.z>D1[2]-4&&e.z<D1[5]+4:()=>!1,c1=k;if(_1.density==="major"){for(let e of i)M.copy(e.pt).project(F),e.distance=M.x**2+M.y**2;c1=[...b,...i.sort((e,S1)=>e.distance-S1.distance)]}let o1=Math.max(4,Math.min(10,Math.round(B1*Y1/60000)+1));if($1)for(let e of c1){if(_1.density==="major"&&R1.size>=o1)break;if(!e.known||e.id===K1||T1(e.pt)||!e.priority&&(Q1>680&&e.rank>4||Q1>350&&e.rank>7))continue;g(e,"name")}if($1&&_1.density==="major"&&Q1<u){let e=Q1*1.3,S1=_1.center?.x??0,f1=_1.center?.z??0,K=[];for(let d of t){if(Q1>260&&d.weight>0.3||Math.abs(d.pt.x-S1)>e||Math.abs(d.pt.z-f1)>e||$2.has(d.id)||d.id===K1||T1(d.pt))continue;if(M.copy(d.pt).project(F),Math.abs(M.x)>0.92||Math.abs(M.y)>0.92)continue;K.push([d.weight+Math.hypot(M.x,M.y*0.8),d])}K.sort((d,U)=>d[0]-U[0]);let R=B1<600?5:9,f=0;for(let[,d]of K){if(f>=R)break;let U=r1;if(g(d.short?{...d,name:d.short}:d,"minor"),r1>U)f++}}for(let e=r1;e<D.length;e++)if(!D[e].hidden)D[e].hidden=!0}return{render:c,anchor:W}}import{Controls as u6,MOUSE as A3,Quaternion as S5,Spherical as j5,TOUCH as P3,Vector2 as u8,Vector3 as n8,Plane as h6,Ray as p6,MathUtils as m6}from"three";var z5={type:"change"},U0={type:"start"},w5={type:"end"},h3=new p6,k5=new h6,c6=Math.cos(70*m6.DEG2RAD),J8=new n8,F8=2*Math.PI,z2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},G0=0.000001;class D0 extends u6{constructor($,J=null){super($,J);if(this.state=z2.NONE,this.enabled=!0,this.target=new n8,this.cursor=new n8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:A3.ROTATE,MIDDLE:A3.DOLLY,RIGHT:A3.PAN},this.touches={ONE:P3.ROTATE,TWO:P3.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new n8,this._lastQuaternion=new S5,this._lastTargetPosition=new n8,this._quat=new S5().setFromUnitVectors($.up,new n8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new j5,this._sphericalDelta=new j5,this._scale=1,this._panOffset=new n8,this._rotateStart=new u8,this._rotateEnd=new u8,this._rotateDelta=new u8,this._panStart=new u8,this._panEnd=new u8,this._panDelta=new u8,this._dollyStart=new u8,this._dollyEnd=new u8,this._dollyDelta=new u8,this._dollyDirection=new n8,this._mouse=new u8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=l6.bind(this),this._onPointerDown=d6.bind(this),this._onPointerUp=o6.bind(this),this._onContextMenu=e6.bind(this),this._onMouseWheel=i6.bind(this),this._onKeyDown=r6.bind(this),this._onTouchStart=a6.bind(this),this._onTouchMove=t6.bind(this),this._onMouseDown=n6.bind(this),this._onMouseMove=s6.bind(this),this._interceptControlDown=$7.bind(this),this._interceptControlUp=J7.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(z5),this.update(),this.state=z2.NONE}update($=null){let J=this.object.position;if(J8.copy(J).sub(this.target),J8.applyQuaternion(this._quat),this._spherical.setFromVector3(J8),this.autoRotate&&this.state===z2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,V=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(V)){if(X<-Math.PI)X+=F8;else if(X>Math.PI)X-=F8;if(V<-Math.PI)V+=F8;else if(V>Math.PI)V-=F8;if(X<=V)this._spherical.theta=Math.max(X,Math.min(V,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+V)/2?Math.max(X,this._spherical.theta):Math.min(V,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let E=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Y=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),E=Y!=this._spherical.radius}if(J8.setFromSpherical(this._spherical),J8.applyQuaternion(this._quatInverse),J.copy(this.target).add(J8),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Y=null;if(this.object.isPerspectiveCamera){let H=J8.length();Y=this._clampDistance(H*this._scale);let B=H-Y;this.object.position.addScaledVector(this._dollyDirection,B),this.object.updateMatrixWorld(),E=!!B}else if(this.object.isOrthographicCamera){let H=new n8(this._mouse.x,this._mouse.y,0);H.unproject(this.object);let B=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),E=B!==this.object.zoom;let D=new n8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(H),this.object.updateMatrixWorld(),Y=J8.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Y!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Y).add(this.object.position);else if(h3.origin.copy(this.object.position),h3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(h3.direction))<c6)this.object.lookAt(this.target);else k5.setFromNormalAndCoplanarPoint(this.object.up,this.target),h3.intersectPlane(k5,this.target)}else if(this.object.isOrthographicCamera){let Y=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Y!==this.object.zoom)this.object.updateProjectionMatrix(),E=!0}if(this._scale=1,this._performCursorZoom=!1,E||this._lastPosition.distanceToSquared(this.object.position)>G0||8*(1-this._lastQuaternion.dot(this.object.quaternion))>G0||this._lastTargetPosition.distanceToSquared(this.target)>G0)return this.dispatchEvent(z5),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return F8/60*this.autoRotateSpeed*$;else return F8/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){J8.setFromMatrixColumn(J,0),J8.multiplyScalar(-$),this._panOffset.add(J8)}_panUp($,J){if(this.screenSpacePanning===!0)J8.setFromMatrixColumn(J,1);else J8.setFromMatrixColumn(J,0),J8.crossVectors(this.object.up,J8);J8.multiplyScalar($),this._panOffset.add(J8)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let V=this.object.position;J8.copy(V).sub(this.target);let E=J8.length();E*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*E/X.clientHeight,this.object.matrix),this._panUp(2*J*E/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),V=$-X.left,E=J-X.top,Y=X.width,H=X.height;this._mouse.x=V/Y*2-1,this._mouse.y=-(E/H)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(F8*this._rotateDelta.x/J.clientHeight),this._rotateUp(F8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-F8*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),V=0.5*($.pageY+J.y);this._rotateStart.set(X,V)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),V=0.5*($.pageY+J.y);this._panStart.set(X,V)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,V=$.pageY-J.y,E=Math.sqrt(X*X+V*V);this._dollyStart.set(0,E)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),V=0.5*($.pageX+X.x),E=0.5*($.pageY+X.y);this._rotateEnd.set(V,E)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(F8*this._rotateDelta.x/J.clientHeight),this._rotateUp(F8*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),V=0.5*($.pageY+J.y);this._panEnd.set(X,V)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,V=$.pageY-J.y,E=Math.sqrt(X*X+V*V);this._dollyEnd.set(0,E),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Y=($.pageX+J.x)*0.5,H=($.pageY+J.y)*0.5;this._updateZoomParameters(Y,H)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new u8,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function d6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function l6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function o6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(w5),this.state=z2.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function n6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case A3.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=z2.DOLLY;break;case A3.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}break;case A3.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=z2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=z2.PAN}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(U0)}function s6($){switch(this.state){case z2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case z2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case z2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function i6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==z2.NONE)return;$.preventDefault(),this.dispatchEvent(U0),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(w5)}function r6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function a6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case P3.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=z2.TOUCH_ROTATE;break;case P3.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=z2.TOUCH_PAN;break;default:this.state=z2.NONE}break;case 2:switch(this.touches.TWO){case P3.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=z2.TOUCH_DOLLY_PAN;break;case P3.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=z2.TOUCH_DOLLY_ROTATE;break;default:this.state=z2.NONE}break;default:this.state=z2.NONE}if(this.state!==z2.NONE)this.dispatchEvent(U0)}function t6($){switch(this._trackPointer($),this.state){case z2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case z2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case z2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case z2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=z2.NONE}}function e6($){if(this.enabled===!1)return;$.preventDefault()}function $7($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function J7($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as W1 from"three";import*as D8 from"three";function g5($,J,X,V,E){let Y=!1,H=null,B=0,D=new D8.Box3;for(let M of J.models)if(M.signs)D.expandByPoint(new D8.Vector3(...M.bounds.slice(0,3))),D.expandByPoint(new D8.Vector3(...M.bounds.slice(3)));return function(L){let Q=J.signTexture;if(!Q||H||Y||Date.now()<B||!L.intersectsBox(D))return;Y=!0,Y8(X+Q.file+"?v="+J.geometryRevision,{priority:"low"}).then((N)=>{N.anisotropy=8;let W=[],P=[];for(let j of J.models){let _=j.signs;if(!_)continue;for(let A=0;A<_.length;A+=5){for(let z=0;z<3;z++)W.push(j.origin[z]+_[A+z]/64);P.push(_[A+3]/(16*Q.size[0]),_[A+4]/(16*Q.size[1]))}}let q=new D8.BufferGeometry;q.setAttribute("position",new D8.Float32BufferAttribute(W,3)),q.setAttribute("uv",new D8.Float32BufferAttribute(P,2));let S=new D8.ShaderMaterial({uniforms:{...V,lettering:{value:N}},side:D8.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${K8}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});H=new D8.Mesh(q,S),l8(H,()=>{$.add(H),E()})},()=>{Y=!1,B=Date.now()+5000})}}function x5($,J,X,V,E){let Y=null,H=null,B=null,D,M=[],L=new Map;function Q(P){for(let q of P)V(q)}function N(){clearTimeout(D),B?.terminate(),B=null,Q(M),M=[]}function W(P){if(P!==null&&Date.now()<(L.get(P)||0))P=null;if(P===H)return;if(N(),H=P,Y)Q(Y.meshes),Y=null;if(P===null)return;D=setTimeout(()=>{let q=$[P],S=q.parts,j=0;B=new Worker("orbit-worker.js");let _=()=>{L.set(P,Date.now()+30000),N(),H=null,E()};function A(){let[z,k]=S[j];B.postMessage({key:P,url:"art/3d/parts/"+q.file+"-"+z+".bin.gz"+J,roofs:!0,groups:[[{index:P,origin:q.origin,offset:0,count:k,retint:q.retint}]]})}B.onerror=_,B.onmessage=({data:z})=>{if(z.error){_();return}if(z.batch){let k=X(z.batch);k.visible=!1,M.push(k)}if(z.done&&++j===S.length){Y={index:P,meshes:M},M=[],B.terminate(),B=null;for(let k of Y.meshes)k.visible=!0;E()}else if(z.done)A()},A()},180)}return{update:W,showing:(P)=>Y?.index===P,requested:()=>H,meshes:()=>Y?.meshes||[]}}import*as x8 from"three";var b5={},I0=6,v5=14;function p3(){return 0}function L0($){let J=(X)=>{let V=p3(X)>0;if(V==="FACADES"in $.defines)return;if(V)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(s2.tier),B8(J)}function Z7($,J){let X=b5[J.includes("tsinghua")?"thu":"pku"]||{},V=new Float32Array($.length*I0*4);for(let[Y,H]of $.entries()){let B=X[H.id];if(!B)continue;let D=Y*I0*4,M=B.ent||[],L=M[0]||[0,0,-1,0],Q=M[1]||[0,0,-1,0];V.set([H.bounds[1],B.fh,B.g,B.st],D),V.set([B.wall[0]/255,B.wall[1]/255,B.wall[2]/255,B.sty+16*(B.flat||0)],D+4),V.set([B.w[0],B.w[1],B.w[2],B.w[3]],D+8),V.set([B.frame[0]/255,B.frame[1]/255,B.frame[2]/255,B.px],D+12),V.set([B.pz,L[0],L[1],L[2]*8+L[3]],D+16);let N=B.base?(B.base[0]>>3<<10|B.base[1]>>3<<5|B.base[2]>>3)*4+(B.bs||1):0;V.set([Q[0],Q[1],Q[2]*8+Q[3],N],D+20)}let E=new x8.DataTexture(V,I0,$.length,x8.RGBAFormat,x8.FloatType);return E.needsUpdate=!0,E}function f5($,J){let X={facadeTex:{value:Z7($,J)},facadeLevel:{value:p3(s2.tier)}};return B8((V)=>{X.facadeLevel.value=p3(V)}),X}var y5=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,u5=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${v5}.)return f;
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
}`;function h5($,J,X){let E=(b5[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!E||!E.ent||p3(s2.tier)===0)return null;let Y=[],H=[],B=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function M(Q,N,W,P,q,S,j){let _=[[Q,N,W],[P,N,W],[P,q,W],[Q,q,W],[Q,N,S],[P,N,S],[P,q,S],[Q,q,S]],A=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[z,k,b,w]of A)for(let i of[z,k,b,z,b,w])Y.push(..._[i]),H.push(j[0]*255,j[1]*255,j[2]*255,v5)}for(let[Q,N,W,P]of E.ent){let w=function(i,u,a,t,p,l,c){let F=[Q+j*i+q*a,Q+j*u+q*a,Q+j*u+q*t,Q+j*i+q*t],X1=[N+_*i+S*a,N+_*u+S*a,N+_*u+S*t,N+_*i+S*t];M(Math.min(...F),p,Math.min(...X1),Math.max(...F),l,Math.max(...X1),c)},q=W===0?1:W===1?-1:0,S=W===3?1:W===4?-1:0,j=S,_=-q,A=$.bounds[1],z=P/2+0.7,k=P>3?2.2:1.6,b=Math.min(E.g-0.25,3.05);if(w(-z,z,-0.4,k,A+b-0.22,A+b,B),P>3)w(-z+0.15,-z+0.4,k-0.35,k-0.1,A,A+b-0.22,D),w(z-0.4,z-0.15,k-0.35,k-0.1,A,A+b-0.22,D);for(let i=0;i<3;i++)w(-z+0.2-i*0.12,z-0.2+i*0.12,-0.3,0.5+(i+1)*0.32,A-0.02,A+0.38-i*0.12,D)}let L=new x8.BufferGeometry;return L.setAttribute("position",new x8.BufferAttribute(new Float32Array(Y),3)),L.setAttribute("tint",new x8.BufferAttribute(new Uint8Array(H),4,!0)),L.setAttribute("owner",new x8.BufferAttribute(new Uint16Array(Y.length/3).fill(J),1)),L.computeBoundingSphere(),L.computeBoundingBox(),L}import*as b8 from"three";function p5($,J){let X=1/0,V=1/0,E=1/0,Y=-1/0,H=-1/0,B=-1/0;for(let D=0;D<J.length;D+=3){let M=J[D],L=J[D+1],Q=J[D+2];if(M<X)X=M;if(M>Y)Y=M;if(L<V)V=L;if(L>H)H=L;if(Q<E)E=Q;if(Q>B)B=Q}if(!(X<=Y)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new b8.Box3(new b8.Vector3(X,V,E),new b8.Vector3(Y,H,B)),$.boundingSphere=new b8.Sphere(new b8.Vector3((X+Y)/2,(V+H)/2,(E+B)/2),Math.hypot(Y-X,H-V,B-E)/2)}function m5($){let J=1/0,X=1/0,V=1/0,E=-1/0,Y=-1/0,H=-1/0;for(let B=0;B<$.length;B+=3){let D=$[B],M=$[B+1],L=$[B+2];if(D<J)J=D;if(D>E)E=D;if(M<X)X=M;if(M>Y)Y=M;if(L<V)V=L;if(L>H)H=L}return J<=E?new b8.Box3(new b8.Vector3(J,X,V),new b8.Vector3(E,Y,H)):new b8.Box3}var m3=new Set;function c3($,J){let X={area:$,drain:J};return m3.add(X),()=>m3.delete(X)}function X7(){let $=0;for(let J of m3)$+=J.area();return $}function E3($){let J=X7();return J===0||J+$<=1e5}var _0=!1;function d3(){if(_0)return;_0=!0,queueMicrotask(()=>{_0=!1;for(let $ of m3)$.drain()})}var l3=($)=>0.35*$*$;import*as u1 from"three";var Q7=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],K7=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],Y7=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],B7=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class P0 extends Error{}var j3=null;function H7(){if(j3)return j3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};j3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=j3.prototype;for(let X of Y7)if(X in $)J[X]=function(...V){this.ops.push(1,X,V)};for(let X of Q7)if(X in $)J[X]=function(...V){if(this.ops.push(1,X,V),this.mirror[X](...V),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of K7)if(X in $)J[X]=function(...V){return this.real[X](...V)};for(let X of B7)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(V){this.state[X]=V,this.ops.push(0,X,V)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new P0(X)};return j3}var o3=null;function c5($,J,X){let V=H7();if(!o3){let Y=document.createElement("canvas");Y.width=Y.height=1,o3=Y.getContext("2d")}o3.setTransform($.getTransform());let E=new V($);E.mirror=o3;try{J(E,...X)}catch(Y){if(Y instanceof P0)return null;throw Y}return E.ops}function d5($,J,X,V){let E=X;while(E<J.length){let Y=Math.min(J.length,E+1536);for(;E<Y;E+=3)if(J[E]===0)$[J[E+1]]=J[E+2];else $[J[E+1]](...J[E+2]);if(performance.now()>=V)break}return E}var e8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62,phone:{extent:50,low:0.3}},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-xkxmn6vg.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-yqvtsezy.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04,phone:{extent:124}},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-n3nmqw6z.js")},{id:"pku-wusi",view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:"pku",replaces:[],place:"relation/20442151",at:[264.4,632.3],radius:60},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:36,low:0.32,phone:{extent:36,low:0.08}},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-96fvzf35.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-caa3r8m7.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:118,tilt:21,extent:44,low:0.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:0.35,look:[454.3,127]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-aywcmeym.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-vgafjnt2.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-wmbs6ta9.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-h0dv8c0q.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-xmecfg8x.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-91j68rg2.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-nfzdcb74.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-8w7vhk6h.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-f8k38kna.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-r6sdncex.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:32,phone:{extent:36,low:0.32}},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-k3dbsty2.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-f46ce4aj.js")},{id:"pku-jingyuan-lawn",view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:"pku",replaces:[],place:"way/226703004",at:[-163.6,176],radius:60},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-wq5rz6a6.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-100,tilt:14,low:0.05,phone:{azimuth:-90,tilt:20,extent:80,low:0.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-1sfsxtzx.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-qv4jg5dm.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-q62m398r.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-2f2mg2hy.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-9t66bk9m.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-477p3jf6.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-kk7gs9ga.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-cyz8heq9.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-rt7a526d.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-k5qhh3nz.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-xwyye3vp.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-07hdebnt.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:16,extent:30,low:0.3,front:[212,457],phone:{tilt:22,extent:75,low:0.35}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-0h32y2es.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-zyb54d4k.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-xg5djzz0.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-9c1gbsd7.js")},{id:"pku-dorms28",view:{azimuth:90,tilt:16,extent:50,low:0.3,phone:{azimuth:65,tilt:24,extent:66,low:0.28,look:[19.7,542.4]}},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-606ycfty.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-42f7y8za.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-qda7ztdz.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sh5tcp8w.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-4bxag0ph.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-s2qh4e53.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-canteen",view:{azimuth:90,tilt:18,extent:30,low:0.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:0.35}},campus:"pku",replaces:[],at:[11.6,307.2],radius:24,clip:{model:"way/446944417",boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import("./yannan-canteen-4q84cq81.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-x94k4j5m.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-23wvsb9h.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-n9a3hx1f.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",view:{azimuth:50,tilt:28,extent:45,low:0.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:0.1,look:[276,-314]}},campus:"pku",replaces:["way/240825567"],at:[300,-300],radius:60,load:()=>import("./guanghua-bmqt16f4.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-mxtjmtbg.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-2mmmh2bh.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-mqcq13h6.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:0.32}},campus:"thu",replaces:["way/83805067","way/1337329588"],load:()=>import("./xuetang-18zc65mp.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-bc6pbftk.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xqfha6jf.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-zmafgw3c.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90,phone:{extent:60,low:0.2}},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-zzm8yn7f.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-vy8ddsrz.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-p8vrp0g3.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-dh1h2brj.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:14,extent:60,low:0.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:0.25}},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-db3nwr8d.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:14,extent:64,low:0.35,front:[1613.5,-926],wall:17,roof:0.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:0.12,roof:0}},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-xvezrqp5.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-kws5vkpm.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-jwf7zdv9.js")},{id:"thu-zijing",view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:0.35,look:[1515.6,-1935.8]}},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-9qffk8x8.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25,phone:{azimuth:45,extent:58,low:0.2}},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-6jac0qyg.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-99yr7vtw.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-3r96gy1d.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-92yrr9h5.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ypjbwrfn.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-w0qdfpad.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-vg4yfbk1.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-agcz4fnm.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-87zbvdrf.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,tilt:25,extent:36,low:0.08,front:[1518.6,-1410],wall:15.4,roof:0.25,phone:{extent:85,low:0.25,roof:0}},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-eg5gwkrk.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bnzceayh.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:-40,tilt:22,extent:75,low:0.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:0.35}},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-53h5k58y.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-dz290sbv.js")},{id:"thu-zijing-field",view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:0.3,look:[1640,-1940]}},campus:"thu",replaces:[],place:"way/32954864",at:[1651.4,-1851.1],radius:60},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-zrr5xvae.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4rqhfppk.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-s6kg9239.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-d4e1yhq0.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-erc9cscn.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-cqma8dta.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-2gasf9kj.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-xeg6xrbh.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-zfn6dsp0.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-qdmetapp.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36,phone:{extent:60,low:0.3}},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-535sbghx.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-p9r8gy4e.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-sn3ba42k.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-1veb9ypk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-g6pwczhn.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-jkwn9dqq.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-depsps8v.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-7ddr9y68.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-8vct54f8.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-x5gw9qh9.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-15x2dq89.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-kaprnsea.js")}],A0=[8000,20000,40000],o5=[[453.4,134.8,7]];function O0($){let J=e8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function l5($={}){let J={...L1,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new u1.Vector3(...s5($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},landmarkFade:$.fade||{value:new u1.Vector2(0,1)},flood:{value:new u1.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0},fineTo:{value:new u1.Vector4(...$.fine?.to||[1,1,1],$.fine?.width||0.1)}},X={};if($.fine)X.FINE=1;if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;if($.roofTiles)X.ROOF_TILES=1;return new u1.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??u1.FrontSide,defines:X,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide;
      #endif
      void main(){
        #ifdef BATCH
        // 255: the entry is shown up close (culled); 0–127: it keeps the dither ranks ≥ v/127,
        // 128–254 the ranks < (v−128)/126 (cross-fades, see setBatchFade / setBatchLow).
        vHide=floor(texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r*255.+.5);
        if(vHide>254.5){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${K8}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;uniform vec4 fineTo;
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
        bool fadeCut=vHide<127.5?vHide>.5 && fadeRank()<vHide/127.:fadeRank()>=(vHide-128.)/126.;
        #else
        bool fadeCut=(landmarkFade.x>0. || landmarkFade.y<1.) && (fadeRank()<landmarkFade.x || fadeRank()>=landmarkFade.y);
        #endif
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifdef FINE
        {float px=max(length(dFdx(world)),length(dFdy(world)));ink=mix(fineTo.rgb*tintColor,ink,1.-smoothstep(fineTo.w*.6,fineTo.w*2.5,px));}
        #endif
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
            // Relief in full only while a barrel pitch spans ≥ 8 px, gone by ≈ 3.5 px (it faded from
            // 3.3 px to 1.8 px and beat into moiré stripes across the 图书馆 roof, critique c59 #9).
            float k=1.-smoothstep(.12,.28,fu),kv=1.-smoothstep(.12,.3,fv);
            float x=fract(vUv.x),course=rows-.5,rowf=fract(course);
            bool barrel=x<.72;
            float s=clamp(x/.72*2.-1.,-1.,1.),t=(x-.72)/.28*2.-1.;
            float tilt=barrel?s*.85:-t*.35;
            float ao=barrel?1.-.30*s*s*s*s:.70+.10*(1.-t*t);
            float lap=barrel?smoothstep(.84,.97,rowf)*.24*kv:0.;
            // Over its mean (≈ .90: barrels 72 % at ≈ 1.05 less laps, troughs at ≈ .58), so the roof
            // keeps its tone as the relief fades instead of brightening by a tenth while zooming out.
            float relief=mix(1.,(barrel?1.12:.76)*ao*(1.-lap)/.90,k);
            float kTile=1.-smoothstep(.2,.45,max(fu,fv*.6));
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
      }`})}var E0=new WeakMap;function n5($){if(E0.has($))return E0.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),V=()=>[1,1,1,1];try{let E=document.createElement("canvas");E.width=E.height=X;let Y=E.getContext("2d",{willReadFrequently:!0});Y.drawImage(J,0,0,X,X);let H=Y.getImageData(0,0,X,X).data,B=new Float64Array((X+1)*(X+1)*4);for(let L=0;L<X;L++)for(let Q=0;Q<X;Q++)for(let N=0;N<4;N++){let W=((L+1)*(X+1)+Q+1)*4+N;B[W]=H[(L*X+Q)*4+N]/255+B[W-4]+B[W-(X+1)*4]-B[W-(X+1)*4-4]}let D=(L,Q,N,W,P)=>{let q=(N-L)*(W-Q);for(let S=0;S<4;S++)P[S]+=B[(W*(X+1)+N)*4+S]-B[(Q*(X+1)+N)*4+S]-B[(W*(X+1)+L)*4+S]+B[(Q*(X+1)+L)*4+S];return q},M=(L,Q)=>{if(Q-L>=1)return[[0,X]];let N=L-Math.floor(L),W=N+(Q-L),P=Math.floor(N*X),q=Math.max(P+1,Math.ceil(W*X));return q<=X?[[P,q]]:[[P,X],[0,q-X]]};V=(L,Q,N,W)=>{let P=[0,0,0,0],q=0;if($.flipY){let S=1-W;W=1-Q,Q=S}for(let[S,j]of M(L,N))for(let[_,A]of M(Q,W))q+=D(S,_,j,A,P);return P.map((S)=>S/Math.max(1,q))}}catch{}return E0.set($,V),V}function N7($,J){let X=[],V=[],E=[],Y=[];$.updateMatrixWorld(!0);let H=new u1.Vector3;return $.traverse((B)=>{if(!B.isMesh)return;let D=B.geometry.index?B.geometry.toNonIndexed():B.geometry,M=B.material.uniforms||{},L=D.attributes.position,Q=D.attributes.color,N=D.attributes.uv,W=M.hasMap?.value>0.5?M.map.value:null,P=W?n5(W):null,q=M.tintColor?.value||{x:1,y:1,z:1},S=M.glow?.value||0,j=M.flood?.value;for(let _=0;_+2<L.count;_+=3){let A=[1,1,1,1];if(P&&N){let z=[N.getX(_),N.getX(_+1),N.getX(_+2)],k=[N.getY(_),N.getY(_+1),N.getY(_+2)];A=P(Math.min(...z),Math.min(...k),Math.max(...z)+0.0001,Math.max(...k)+0.0001)}for(let z=_;z<_+3;z++){H.fromBufferAttribute(L,z).applyMatrix4(B.matrixWorld),X.push(H.x,H.y,H.z);let k=Q?Q.getX(z):1,b=Q?Q.getY(z):1,w=Q?Q.getZ(z):1;V.push(k*q.x*A[0],b*q.y*A[1],w*q.z*A[2]);let i=j?.x>0?j.x*Math.exp(-Math.max(0,H.y-j.y)/j.z)*(0.3*k*q.x*A[0]+0.59*b*q.y*A[1]+0.11*w*q.z*A[2])*1.1:0;E.push(S*(1-A[3])+i),Y.push(J)}}}),{pos:X,col:V,glow:E,slots:Y}}function s5($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function W7($,J){let X=[],V=0;for(let Q of $){let N=Q.geometry;if(N.index)N=N.toNonIndexed();if(Q.matrix)N=N.clone().applyMatrix4(Q.matrix);if(!N.attributes.normal)N.computeVertexNormals();let W=N.attributes.position.array,P=N.attributes.normal.array,q=N.attributes.uv?.array,S=W.length/3;if(Q.uv){let[j,_,A,z]=Q.uv,k=new Float32Array(S*2);for(let b=0;b<S;b++){let w=q?Math.min(1,Math.max(0,q[2*b])):0.5,i=q?Math.min(1,Math.max(0,q[2*b+1])):0.5;k[2*b]=j+w*A,k[2*b+1]=_+(1-i)*z}q=k}X.push({part:Q,p:W,n:P,uv:q,count:S}),V+=S}let E=new Float32Array(V*3),Y=new Float32Array(V*3),H=new Float32Array(V*3),B=new Float32Array(V*2),D=0;for(let{part:Q,p:N,n:W,uv:P,count:q}of X){if(E.set(N,D*3),Y.set(W.length===N.length?W:W.subarray(0,N.length),D*3),Q.colors)H.set(Q.colors.length>q*3?Q.colors.slice(0,q*3):Q.colors,D*3);else{let[S,j,_]=s5(Q.color??16777215);for(let A=D*3,z=(D+q)*3;A<z;A+=3)H[A]=S,H[A+1]=j,H[A+2]=_}if(P)B.set(P.length>q*2?P.subarray(0,q*2):P,D*2);D+=q}let M=new u1.BufferGeometry;M.setAttribute("position",new u1.BufferAttribute(E,3)),M.setAttribute("normal",new u1.BufferAttribute(Y,3)),M.setAttribute("color",new u1.BufferAttribute(H,3)),M.setAttribute("uv",new u1.BufferAttribute(B,2)),M.computeBoundingSphere(),M.computeBoundingBox();let L=new u1.Mesh(M,J);return L.layers.enable(2),L}function V7($){let J=0;return $.traverse((X)=>{if(X.isMesh){let V=X.geometry;J+=(V.index?V.index.count:V.attributes.position.count)/3}}),J}function s8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let V of X){for(let E of Object.keys(V.uniforms||{}))if(E==="map"&&V.uniforms.map.value)V.uniforms.map.value.dispose();V.dispose()}})}function i5($,J,X,V,E=()=>{}){let Y=0,H=!1,B=()=>{if(clearTimeout(Y),$1){H=!0;return}Y=setTimeout(E,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let D=new u1.Group;D.name="landmarks",$.add(D);let M=new u1.Frustum,L=new u1.Matrix4,Q=[];for(let K of e8){if(!K.load)continue;let R=J.find((O)=>O.campus===K.campus);if(!R)continue;let f=K.replaces.map((O)=>R.models.find((x)=>x.id===O)).filter(Boolean);if(K.replaces.length&&!f.length)continue;let d=K.clip&&R.models.find((O)=>O.id===K.clip.model);if(K.clip&&!d)continue;if(d&&!f.length)f.push(d);let U=new u1.Box3;if(f.length&&!K.at)for(let O of f)U.expandByPoint(new u1.Vector3(...O.bounds.slice(0,3))),U.expandByPoint(new u1.Vector3(...O.bounds.slice(3)));else{let[O,x]=K.at,h=X(O,x),o=K.radius;U.set(new u1.Vector3(O-o,h-1,x-o),new u1.Vector3(O+o,h+o*1.5,x+o))}let C=f[0],G=C?{origin:C.origin,bounds:C.bounds,ground:C.bounds[1],center:{x:(C.bounds[0]+C.bounds[3])/2,z:(C.bounds[2]+C.bounds[5])/2},size:{x:C.bounds[3]-C.bounds[0],y:C.bounds[4]-C.bounds[1],z:C.bounds[5]-C.bounds[2]}}:{origin:[K.at[0],X(...K.at),K.at[1]],bounds:U.min.toArray().concat(U.max.toArray()),ground:X(...K.at),center:{x:K.at[0],z:K.at[1]},size:{x:K.radius*2,y:K.radius*1.5,z:K.radius*2}};Q.push({spec:K,region:R,anchor:G,box:U,size:U.getSize(new u1.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Q.length,baked:null})}let N=Math.max(1,Q.length),W=new Uint8Array(N).fill(255),P=new u1.DataTexture(W,N,1,u1.RedFormat,u1.UnsignedByteType);P.needsUpdate=!0;let q=l5({batch:!0,flat:!0,side:u1.DoubleSide,snow:0.8,wet:0.4,hidden:P,hiddenCount:N}),S=new Map,j=!1;function _(K,R){return A(K,R?1:0)}function A(K,R){return k(K,R>=1?255:Math.round(Math.max(0,R)*127))}function z(K,R){return k(K,R<=0?255:R>=1?0:128+Math.round(R*126))}function k(K,R){if(W[K.slot]===R)return!1;return W[K.slot]=R,P.needsUpdate=!0,!0}function b(){for(let K of Q)if(K.target==="far"&&K.shown!=="far"&&(K.shown!==null||!K.hidden)&&F(K))K1(K,"far")}let w=260,i=1200,u=new Set,a=new Map,t=0,p=(K)=>l3(e?K.size*e[1].clientHeight/e[2]:0),l=()=>{let K=0;for(let R of u)K+=p(R);return K};function c(){for(let[K,R]of a){if(!$1&&!E3(p(K)))continue;if(a.delete(K),K.target===R)K1(K,R)}}c3(l,c);let F=(K)=>{let R=S.get(K.spec.campus);return Boolean(K.baked&&R?.mesh&&!R.dirty&&R.mesh.parent)};function X1(K){let R=u.delete(K);K.fade=null;let f=K.built.get("prev");if(f&&K.shown!=="prev")K.built.delete("prev"),D.remove(f),s8(f),R=!0;for(let[d,U]of K.built){let C=d===K.shown,G=U.userData.fade?.value;if(U.visible!==C||G&&(G.x!==0||G.y!==1))R=!0;U.visible=C,G?.set(0,1)}if(R=_(K,K.shown!=="far")||R,R)B();return R}function Q1(K){t=0;for(let R of u){let f=R.fade;f.elapsed=(f.elapsed||0)+(f.last===void 0?0:Math.min(50,Math.max(0,K-f.last))),f.last=K;let d=Math.min(1,f.elapsed/f.duration);if(d>=1){if(X1(R),d3(),R.clipAfter)R.clipAfter=!1,e1(R);if(f.voxels)B();continue}if(f.voxels){let C=f.voxels!=="near";for(let[G,O]of R.built)if(O.visible=G===f.to,G===f.to)O.userData.fade?.value.set(...C?[0,d]:[1-d,1]);if(f.to!=="far")_(R,!0);else if(C)z(R,d);else A(R,1-d);continue}let U=f.to==="far"?1-d:d;for(let[C,G]of R.built){let O=C===f.to?!0:C===f.from?!1:null;if(G.visible=O!==null,O!==null)G.userData.fade?.value.set(...O===(f.to!=="far")?[0,U]:[U,1])}if(f.to==="far"||f.from==="far")A(R,U);else _(R,!0)}if(V(),u.size)t=requestAnimationFrame(Q1)}function K1(K,R){if(K.fade?.to===R)return;if(!$1&&!K.fade&&!E3(p(K))){a.set(K,R);return}a.delete(K);let f=K.fade?K.fade.to:K.shown;if(f===null&&K.hidden&&W[K.slot]===0&&F(K))f="far";let d=K.fade?X1(K):!1,U=R==="far"?F(K):K.built.has(R),C=f!==null&&(f==="far"?F(K):K.built.has(f));if(R==="far"&&!U&&C){if(d)V();return}if(R==="far"&&!U&&f===null&&!K.hidden){if(d)V();return}if(f===null&&U&&_1(K,R))return;if(K.shown=R,f===R||!U||!C){if(X1(K)||d)V();return}if(K.fade={from:f,to:R,start:performance.now(),duration:$1?w:i},u.add(K),!t)t=requestAnimationFrame(Q1)}function _1(K,R){if(K.hidden&&(K.spec.replaces.length||K.spec.clip))return!1;let f=K.region.architecture,d=new Set(K.spec.replaces.map((G)=>f.level(G))),U=!K.spec.replaces.length||K.spec.clip?"none":d.size===1?[...d][0]:null;if(!U){if(K.voxelTries=(K.voxelTries||0)+1,K.voxelTries>4)return!1;for(let G of K.spec.replaces)if(f.level(G)==="near")f.yieldTo(G);return clearTimeout(K.voxelTimer),K.voxelTimer=setTimeout(()=>{if(K.shown===null&&K.target===R&&!K.fade)K1(K,R)},i+80),!0}K.voxelTries=0;let C=$1?w:i;if(K.spec.clip)K.clipAfter=!0;else{for(let G of K.spec.replaces)f.replace(G,!0,C);K.hidden=!0}if(K.shown=R,K.fade={from:null,to:R,start:performance.now(),duration:C,voxels:U},u.add(K),!t)t=requestAnimationFrame(Q1);return B(),!0}function B1(){j=!1;for(let[K,R]of S){if(!R.dirty)continue;R.dirty=!1;let f=Q.filter((J1)=>J1.spec.campus===K&&J1.baked),d=f.reduce((J1,A1)=>J1+A1.baked.slots.length,0),U=new Float32Array(d*3),C=new Float32Array(d*3),G=new Float32Array(d),O=new Float32Array(d),x=0;for(let J1 of f)U.set(J1.baked.pos,x*3),C.set(J1.baked.col,x*3),G.set(J1.baked.glow,x),O.set(J1.baked.slots,x),x+=J1.baked.slots.length;let h=new u1.BufferGeometry;h.setAttribute("position",new u1.BufferAttribute(U,3)),h.setAttribute("color",new u1.BufferAttribute(C,3)),h.setAttribute("glowAmount",new u1.BufferAttribute(G,1)),h.setAttribute("slot",new u1.BufferAttribute(O,1)),h.setAttribute("normal",new u1.BufferAttribute(new Float32Array(d*3),3)),h.setAttribute("uv",new u1.BufferAttribute(new Float32Array(d*2),2));let o=new u1.Box3;for(let J1 of f)o.union(J1.baked.box);if(h.boundingBox=o,h.boundingSphere=o.isEmpty()?new u1.Sphere:o.getBoundingSphere(new u1.Sphere),R.mesh)R.mesh.geometry.dispose(),R.mesh.geometry=h;else{R.mesh=new u1.Mesh(h,q),R.mesh.renderOrder=o8,R.mesh.layers.enable(2),R.mesh.userData.batch=K,R.mesh.frustumCulled=!0;let J1=R.mesh;l8(J1,()=>{D.add(J1),b(),B(),V()})}}b(),B(),V()}function Y1(K,R){K.baked=N7(R,K.slot),K.baked.box=m5(K.baked.pos),K.baked.textureSize=T2().textureSize,s8(R);let f=S.get(K.spec.campus)||{mesh:null,dirty:!1};if(S.set(K.spec.campus,f),f.dirty=!0,!j)j=!0,setTimeout(B1,120)}function x1(K,R,f=!1){let U=T2().textureSize,C=[];return C.fade={value:new u1.Vector2(0,1)},{THREE:u1,detail:R,budget:A0[R],anchor:K.anchor,ground:X,textureSize:U,paints:C,material:(G)=>l5({fade:C.fade,ground:K.anchor.ground,planSide:Math.min(K.anchor.size.x,K.anchor.size.z),...K.spec.floodlit?{flood:{strength:K.spec.floodlit,base:K.anchor.ground,reach:K.spec.floodReach}}:{},...G}),merge:W7,dispose:s8,canvas(G,O,x){let h=Math.min(1,U/Math.max(G,O)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(G*h)),o.height=Math.max(1,Math.round(O*h));let J1=o.getContext("2d",f?{willReadFrequently:!0}:void 0);J1.scale(h,h);for(let q1 of[x].flat())C.push({c:J1,draw:q1,args:[G,O]});let A1=new u1.CanvasTexture(o);return C.textures=[...C.textures||[],A1],A1.flipY=!1,A1.anisotropy=4,A1.wrapS=A1.wrapT=u1.RepeatWrapping,A1}}}let F1=null;function R1(K,R,f=!1){let d=f?"far":R,U=T2().textureSize,C=K.prebuilt.get(d);if(C){if(K.prebuilt.delete(d),C.textureSize===U)return C.object;s8(C.object)}if(F1)return null;try{let G=x1(K,R,f),O=K.module.build(G);O.userData.fade=G.paints.fade;let x=V7(O);if(x>A0[R])console.warn("Landmark",K.spec.id,"detail",R,"uses",x,"triangles (budget",A0[R]+")");let h=[...G.paints];if(f)for(let o of G.paints.textures||[])h.push(()=>n5(o));if(!h.length)return O;return F1={entry:K,key:d,object:O,steps:h,textures:G.paints.textures||[],textureSize:U,bake:f},null}catch(G){return console.error("Landmark",K.spec.id,G),K.failed=Date.now()+60000,null}}function $2(){let K=F1,R=performance.now(),f=R+8;try{do{if(K.ops){if(K.at=d5(K.ops.c,K.ops.list,K.at,f),K.at<K.ops.list.length)break;K.ops=null;continue}if(performance.now()>R+3)break;let d=K.steps.shift();if(typeof d==="function"){d();continue}let U=c5(d.c,d.draw,d.args);if(U)K.ops={c:d.c,list:U},K.at=0;else d.draw(d.c,...d.args)}while((K.steps.length||K.ops)&&performance.now()<f)}catch(d){return console.error("Landmark",K.entry.spec.id,d),K.entry.failed=Date.now()+60000,F1=null,s8(K.object),!0}if(K.steps.length||K.ops)return!1;for(let d of K.textures)d.needsUpdate=!0;return F1=null,K.entry.prebuilt.set(K.key,{object:K.object,textureSize:K.textureSize}),!0}let r1=(K,R,f)=>{let d=T2().textureSize;if(f)return K.baked?.textureSize===d;return(K.pending.get(R)||K.built.get(R))?.userData.textureSize===d};function q2(K,R,f){let d=f?"far":R;if(K.target=d,K.shown===d&&r1(K,R,f))return;if(f){if(!r1(K,0,!0)){let U=R1(K,0,!0);if(!U)return;Y1(K,U)}K1(K,"far")}else if(!r1(K,R,!1)){let U=T2().textureSize,C=R1(K,R);if(!C)return;if(C.userData.textureSize=U,C.name=K.spec.id,C.traverse((G)=>{if(G.isMesh){if(!G.userData.noShadow)G.layers.enable(2);if(G.userData.landmark=K,!G.material.transparent)G.renderOrder=o8}}),K.pending.set(R,C),l8(C,()=>{if(K.pending.get(R)!==C){s8(C);return}K.pending.delete(R);let G=K.built.get(R);if(G&&K.target!==R&&(K.shown===R||K.fade?.from===R||K.fade?.to===R)){s8(C);return}if(G){if(K.fade)X1(K);if(K.shown===R&&K.target===R){let O=K.built.get("prev");if(O)D.remove(O),s8(O);K.built.set("prev",G),K.shown="prev"}else D.remove(G),s8(G)}if(K.built.set(R,C),C.visible=!1,D.add(C),K.target===R){if(G&&K.shown===R)K.shown=null;K1(K,R),e1(K)}B(),V()}),K.shown===null&&!K.baked)return;if(K.shown===null)K1(K,"far")}else K1(K,R);e1(K)}function e1(K){if(K.hidden||K.shown===null||K.clipAfter)return;K.hidden=!0;for(let R of K.spec.replaces)K.region.architecture.replace(R,!0);if(K.spec.clip){let R=K.anchor.ground;K.clipBoxes??=K.spec.clip.boxes.map(([f,d,U,C,G,O])=>[f,d+R,U,C,G+R,O]),K.region.architecture.clip(K.spec.clip.model,K.clipBoxes,!0)}B()}let H1=new Map,g=0,$1=!1,D1=globalThis.requestIdleCallback?(K)=>requestIdleCallback(K,{timeout:250}):(K)=>setTimeout(K,30);function T1(){if(g=0,F1){if($2()){if(e)S1(...e)}if(F1||H1.size)g=D1(T1);return}let K=null;for(let[R,f]of H1)if(!K||f.priority>K[1].priority)K=[R,f];if(!K)return;if($1&&!K[0].prebuilt.has(K[1].far?"far":K[1].detail)&&!r1(K[0],K[1].detail,K[1].far)){g=setTimeout(T1,200);return}if(H1.delete(K[0]),q2(K[0],K[1].detail,K[1].far),H1.size||F1)g=D1(T1)}function c1(K,R,f,d){if(r1(K,R,f)){H1.delete(K),q2(K,R,f);return}if(K.shown===null&&K.hidden&&!K.fade){let U=[...K.built.keys()].filter((G)=>G!=="prev").sort((G,O)=>Math.abs(G-R)-Math.abs(O-R)),C=f&&F(K)?"far":U.length?U[0]:F(K)?"far":null;if(C!==null)K.target=C,K1(K,C)}if(H1.set(K,{detail:R,far:f,priority:d}),!g)g=D1(T1)}function o1(K){if(a.delete(K),K.shown===null)return;K.target=null;let R=u.delete(K);K.fade=null;for(let f of K.built.values())R||=f.visible,f.visible=!1,f.userData.fade?.value.set(0,1);if(K.baked)R=_(K,!1)||R;if(K.shown=null,R)V(),B()}let e=null;function S1(K,R,f){e=[K,R,f],L.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),M.setFromProjectionMatrix(L);let d=T2();for(let U of Q){if(!M.intersectsBox(U.box)){H1.delete(U),o1(U);continue}let C=U.size*R.clientHeight/f,G=$1?U.target??U.shown:null,O=G!==null&&G!=="far",x=C<=(O?110:140),h=Math.min(d.landmarkDetail,C>(G===2?440:520)?2:C>(O?110:140)?1:0);if(U.module){c1(U,h,x,C);continue}if(U.loading||Date.now()<U.failed)continue;U.loading=!0,U.spec.load().then((o)=>{if(U.module=o.default,U.loading=!1,e)S1(...e)}).catch((o)=>{U.loading=!1,U.failed=Date.now()+30000,console.warn("Landmark module",U.spec.id,o)})}if(a.size)queueMicrotask(c)}B8(()=>{let K=T2();for(let R of Q){for(let[f,d]of R.built)if(f>K.landmarkDetail){if(D.remove(d),s8(d),R.built.delete(f),R.shown===f)R.shown=null}for(let f of R.pending.keys())if(f>K.landmarkDetail)R.pending.delete(f)}if(e)S1(...e)});let f1=new WeakMap;return{update:S1,motion(K){if($1=K,K)c();if(!K&&H)H=!1,B()},state(){let K=e;if(!K)return[];return Q.filter((R)=>M.intersectsBox(R.box)).map((R)=>({id:R.spec.id,shown:R.shown,pixels:Math.round(R.size*K[1].clientHeight/K[2]),queued:H1.has(R),built:[...R.built.keys()],painting:F1?.entry===R,hidden:R.hidden,batch:W[R.slot],fade:R.fade&&[R.fade.from,R.fade.to,R.fade.voxels||""].join(">"),levels:R.spec.replaces.map((f)=>R.region.architecture.level?.(f)).join(","),target:R.target,deferred:a.get(R)}))},top(K){let R=Q.find((d)=>d.spec.place===K||d.spec.replaces.includes(K)||d.spec.clip?.model===K),f=R&&[...R.built.values()].find((d)=>d.visible);if(!f)return null;if(!f1.has(f))f1.set(f,new u1.Box3().setFromObject(f).max.y);return f1.get(f)},pick(K){let R=K.intersectObjects(D.children.filter((f)=>f.visible),!0);for(let f of R){let d=f.object.userData.landmark;if(f.object.userData.batch){if(d=Q[f.object.geometry.attributes.slot.getX(f.face.a)],!d||W[d.slot])continue}if(!d)continue;let U=d.spec.place||d.spec.replaces[0]||d.spec.clip?.model;if(U)return{id:U,distance:f.distance}}},group:D}}import*as d1 from"three";var r5=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];var F0=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],O3=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],a5=800,n3=o8+0.25,t5=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),C8={...L1,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},treeShadowSpan:{value:320},treeForce:{value:-1}},F3=1.3,e5=Math.log(1.15),C0=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${F3},span):treeForce;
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
}`,q0=`
${K8}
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
// Card mean / hull mean per species (display values, both lit at 10:00 in late September).
vec3 hullTint(float s){
  if(s<.5)return vec3(.97,1.01,1.);      // 国槐
  if(s<1.5)return vec3(1.04,.98,1.19);   // 毛白杨
  if(s<2.5)return vec3(1.21,1.14,1.05);  // 银杏
  if(s<3.5)return vec3(.96,.98,.91);     // 元宝枫
  if(s<4.5)return vec3(1.36,1.34,1.30);  // 旱柳
  if(s<5.5)return vec3(1.06,1.07,.94);   // 油松
  if(s<6.5)return vec3(1.29,1.24,1.43);  // 白皮松
  if(s<7.5)return vec3(1.);              // 桧柏
  if(s<8.5)return vec3(1.47,1.30,1.70);  // 雪松
  if(s<9.5)return vec3(.96,.93,.95);     // 玉兰 / 海棠
  return vec3(1.);                       // 法桐 (not in the measured frames)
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
  // Hulls take their card crown's mean tone at every span, per species (measured at the fade
  // spans with both looks forced, r64: 旱柳 cards ≈ 37 % brighter than their hull, 雪松 and 白皮松
  // paler and bluer), so neither the dissolve nor a crown joining the card set changes its colour.
  if(vKind>1.5&&vKind<2.5)color*=hullTint(vSpecies);
  DISCARD(fadeCut)
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function G7($){let J=await y2("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function U7($,J,X){let V=J.templates[X],Y=V.vertexCount,H=V.vertexOffset*16,B=new DataView($),D=new Float32Array(Y*3),M=new Int8Array(Y*3),L=new Uint16Array(Y*2),Q=new Uint8Array(Y),N=new Uint8Array(Y),W=new Uint8Array(Y);for(let q=0;q<Y;q++){let S=H+q*16;for(let j=0;j<3;j++)D[3*q+j]=B.getInt16(S+2*j,!0)/64,M[3*q+j]=B.getInt8(S+6+j);Q[q]=B.getUint8(S+9),L[2*q]=B.getUint16(S+10,!0),L[2*q+1]=B.getUint16(S+12,!0),N[q]=B.getUint8(S+14),W[q]=B.getUint8(S+15)}let P=new d1.BufferGeometry;return P.setAttribute("position",new d1.BufferAttribute(D,3)),P.setAttribute("normal",new d1.BufferAttribute(M,3,!0)),P.setAttribute("uv",new d1.BufferAttribute(L,2,!0)),P.setAttribute("kind",new d1.BufferAttribute(Q,1)),P.setAttribute("drop",new d1.BufferAttribute(N,1)),P.setAttribute("ao",new d1.BufferAttribute(W,1)),P.setIndex(new d1.BufferAttribute(new Uint16Array($,J.vertexBytes+V.indexOffset*2,V.indexCount),1)),P}function D7($){let J=$.attributes.kind.array,X=$.attributes.position.array,V=$.index.array,E=[],Y=[];for(let W=0;W<J.length;W++)if(J[W]===2)Y.push(W);for(let W=0;W<V.length;W+=3)if(J[V[W]]===4)E.push(V[W],V[W+1],V[W+2]);if(Y.length<8)return null;let H=0,B=0,D=Y[0],M=Y[0];for(let W of Y){if(H+=X[W*3],B+=X[W*3+2],X[W*3+1]>X[D*3+1])D=W;if(X[W*3+1]<X[M*3+1])M=W}H/=Y.length,B/=Y.length;let L=[,,,,,,].fill(-1),Q=[,,,,,,].fill(-1);for(let W of Y){if(W===D||W===M)continue;let P=X[W*3]-H,q=X[W*3+2]-B,S=P*P+q*q,j=Math.floor((Math.atan2(q,P)/Math.PI+1)*3)%6;if(S>Q[j])Q[j]=S,L[j]=W}let N=L.filter((W)=>W>=0);if(N.length<3)return null;for(let W=0;W<N.length;W++){let P=N[W],q=N[(W+1)%N.length];E.push(D,P,q,M,q,P)}return E}function I7($,J,X){let Y=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],H=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],B=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],M=[],L=[],Q=[],N=[],W=[],P=[],q=[],S=[];for(let A of $){let z=0,k=Math.abs(Math.sin(A[0][0]*12.9898+A[0][1]*78.233)*43758.5453)%1;for(let b=0;b<A.length;b++){let[w,i]=A[b],[u,a]=A[Math.max(0,b-1)],[t,p]=A[Math.min(A.length-1,b+1)],l=t-u,c=p-a,F=Math.hypot(l,c)||1;if(l/=F,c/=F,b)z+=Math.hypot(w-u,i-a);let X1=c,Q1=-l,K1=J(w,i),_1=D[0]+(D[1]-D[0])*Math.abs(z/4%2-1),B1=M.length/3;if(Y.forEach(([Y1,x1],F1)=>{M.push(w+X1*Y1,K1+x1,i+Q1*Y1),L.push(Math.round(X1*H[F1][0]*127),Math.round(H[F1][1]*127),Math.round(Q1*H[F1][0]*127)),Q.push(Math.round(_1*65535),Math.round((D[2]+(D[3]-D[2])*F1/5)*65535)),N.push(2),W.push(0),P.push(B[F1]),q.push(6,k,1)}),b)for(let Y1=0;Y1<5;Y1++){let x1=B1-6+Y1,F1=B1+Y1;S.push(x1,F1,x1+1,x1+1,F1,F1+1)}}}let j=new d1.BufferGeometry;j.setAttribute("position",new d1.BufferAttribute(new Float32Array(M),3)),j.setAttribute("normal",new d1.BufferAttribute(new Int8Array(L),3,!0)),j.setAttribute("uv",new d1.BufferAttribute(new Uint16Array(Q),2,!0)),j.setAttribute("kind",new d1.BufferAttribute(new Uint8Array(N),1)),j.setAttribute("drop",new d1.BufferAttribute(new Uint8Array(W),1)),j.setAttribute("ao",new d1.BufferAttribute(new Uint8Array(P),1)),j.setAttribute("treeInfo",new d1.BufferAttribute(new Float32Array(q),3)),j.setIndex(new d1.BufferAttribute(new Uint32Array(S),1)),j.computeBoundingSphere();let _=new d1.Mesh(j,X);return _.renderOrder=n3,_.layers.enable(3),_}function R0($,J,X,V,E,Y,H=new Set,B=[]){let D=new d1.Group;$.add(D);let M=new Set(r5.map(([G,O])=>G+","+O)),L=(G)=>o5.some(([O,x,h])=>(G[1]-O)**2+(G[2]-x)**2<h*h),Q=[],N=[];J.forEach((G,O)=>{if(!M.has(G[1]+","+G[2])&&!L(G)&&!H.has(G))Q.push(G),N.push(Number(E[O])||0)});let W=new Uint8Array(Q.length),P=new Uint8Array(Q.length),q=new d1.ShaderMaterial({uniforms:C8,vertexShader:C0,fragmentShader:q0,side:d1.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:d1.EqualDepth,depthWrite:!1}),S=new d1.ShaderMaterial({uniforms:C8,vertexShader:C0,fragmentShader:q0,side:d1.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:!1}),j=new d1.ShaderMaterial({uniforms:C8,vertexShader:C0,fragmentShader:q0,side:d1.DoubleSide}),_=new d1.Object3D,A=new Map,z=new Map,k=!1,b,w=O3[T2().treeDetail]||O3[2],i=[],u=!1,a=null,t=0,p=null,l=!1,c=()=>!T2().treeDetail;C8.treeClumps.value=c()?0:1;let F=new Set,X1=0,Q1=0,K1=0,_1=0,B1=new Map,Y1=new Set,x1=0,F1=!1,R1=new Float32Array(Q.length),$2=(G)=>Math.abs(Math.round(G[1]*7+G[2]*13))%2,r1=(G)=>Math.abs(Math.sin(G[1]*12.9898+G[2]*78.233)*43758.5453)%1,q2=(G)=>{let[,O,x,h]=G;return _.position.set(O,V(O,x),x),_.rotation.set(0,Math.abs(O*19+x*37)%6.28,0),_.scale.setScalar(h),_.updateMatrix(),_.matrix};function e1(G){let O=N[G];return O===1?5:O===2?7:O===3?4:O===4?2:O===5?9:0}let H1=y8.then(()=>Promise.all([G7("trees-species.bin.gz"),y2("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((G)=>G.ok?G.json():null).catch(()=>null),j8(()=>Y8("art/3d/tree-atlas.webp")),Z3()])).then(([G,O,x,h])=>{h.flipY=!1,h.anisotropy=4,h.generateMipmaps=!0,h.minFilter=d1.LinearMipmapLinearFilter,C8.treeAtlas.value=h,C8.treeBark.value=O.barkCells.map((V1)=>new d1.Vector4(...V1));let o=new Map;J.forEach((V1,k1)=>o.set(V1,k1)),Q.forEach((V1,k1)=>{let P1=x?.species?.[o.get(V1)];W[k1]=P1===void 0?e1(k1):parseInt(P1,36),P[k1]=x?.paint?.[o.get(V1)]==="1"?16:0;let h1=x?.scale?.[o.get(V1)];if(h1)Q[k1]=[V1[0],V1[1],V1[2],h1]});let J1=Q.map((V1)=>V1[3]).sort((V1,k1)=>V1-k1),A1=J1[J1.length>>1]||1;Q.forEach((V1,k1)=>{let P1=Math.abs(Math.sin(V1[1]*39.3468+V1[2]*11.135)*24634.6345)%1;R1[k1]=Math.min(1.1,Math.max(0.93,Math.sqrt(V1[3]/A1)))*(0.97+0.15*P1)});let q1=new Map,G1=(V1)=>{if(!q1.has(V1))q1.set(V1,U7(G,O,V1));return q1.get(V1)},E1=(V1,k1)=>{let P1=0,h1=0,J2=0,i1=V1.map((k2)=>{let H2=G1(F0[W[k2]]+(k1?"-farlow-":"-far-")+$2(Q[k2]));return P1+=H2.attributes.position.count,h1+=H2.index.count,H2.userData.coarse??=D7(H2)||Array.from(H2.index.array),J2+=H2.userData.coarse.length,H2}),N2=new Float32Array(P1*3),B2=new Int8Array(P1*3),b2=new Uint16Array(P1*2),i2=new Uint8Array(P1),Z2=new Uint8Array(P1),H8=new Uint8Array(P1),r2=new Float32Array(P1*3),I1=new Uint32Array(h1),U1=new Uint32Array(J2),L2=new Map,W2=0,h2=0,Z8=0;V1.forEach((k2,H2)=>{let I2=i1[H2],d2=I2.attributes.position.count,D2=q2(Q[k2]).elements,q8=I2.attributes.position.array,w2=I2.attributes.normal.array,_8=W[k2],R8=r1(Q[k2]);for(let v2=0,l2=3*W2;v2<d2;v2++,l2+=3){let r=q8[3*v2],Z1=q8[3*v2+1],n1=q8[3*v2+2];N2[l2]=D2[0]*r+D2[4]*Z1+D2[8]*n1+D2[12],N2[l2+1]=D2[1]*r+D2[5]*Z1+D2[9]*n1+D2[13],N2[l2+2]=D2[2]*r+D2[6]*Z1+D2[10]*n1+D2[14];let l1=w2[3*v2],a1=w2[3*v2+1],X2=w2[3*v2+2],M2=D2[0]*l1+D2[4]*a1+D2[8]*X2,C2=D2[1]*l1+D2[5]*a1+D2[9]*X2,P2=D2[2]*l1+D2[6]*a1+D2[10]*X2,X8=127/(Math.hypot(M2,C2,P2)||1);B2[l2]=Math.round(M2*X8),B2[l2+1]=Math.round(C2*X8),B2[l2+2]=Math.round(P2*X8),r2[l2]=_8,r2[l2+1]=R8,r2[l2+2]=1}b2.set(I2.attributes.uv.array,W2*2),i2.set(I2.attributes.kind.array,W2),Z2.set(I2.attributes.drop.array,W2),H8.set(I2.attributes.ao.array,W2);for(let v2=0;v2<I2.index.count;v2++)I1[h2+v2]=I2.index.array[v2]+W2;for(let v2 of I2.userData.coarse)U1[Z8++]=v2+W2;L2.set(k2,{start:W2,count:d2,template:I2}),W2+=d2,h2+=I2.index.count});let V2=new d1.BufferGeometry;V2.setAttribute("position",new d1.BufferAttribute(N2,3)),V2.setAttribute("normal",new d1.BufferAttribute(B2,3,!0)),V2.setAttribute("uv",new d1.BufferAttribute(b2,2,!0)),V2.setAttribute("kind",new d1.BufferAttribute(i2,1)),V2.setAttribute("drop",new d1.BufferAttribute(Z2,1)),V2.setAttribute("ao",new d1.BufferAttribute(H8,1)),V2.setAttribute("treeInfo",new d1.BufferAttribute(r2,3)),V2.setIndex(new d1.BufferAttribute(I1,1));let p2=new d1.Mesh(V2,j);p2.renderOrder=n3,p2.layers.enable(3),p2.userData.full=V2.index,p2.userData.coarse=new d1.BufferAttribute(U1,1),V2.computeBoundingSphere();for(let k2 of L2.values())k2.mesh=p2;return{mesh:p2,refs:L2}},j1=()=>{let V1=new Map;return Q.forEach((k1,P1)=>{let h1=[Math.floor(k1[1]/a5),Math.floor(k1[2]/a5)].join("/");if(!V1.has(h1))V1.set(h1,[]);V1.get(h1).push(P1)}),[...V1.values()]},p1=(V1,k1)=>{for(let P1 of i)D.remove(P1),P1.geometry.dispose();i=[],A.clear(),u=k1,a=null;for(let{mesh:P1,refs:h1}of V1){if(l)P1.geometry.setIndex(P1.userData.coarse);D.add(P1),i.push(P1);for(let[J2,i1]of h1)A.set(J2,i1)}for(let P1 of D1)g(P1,!1);for(let P1 of F)if(B1.has(P1))S1(P1,B1.get(P1));else g(P1,!1)};if(p=(V1,k1=!1)=>{let P1=++t,h1=j1();if(!k1){p1(h1.map((N2)=>E1(N2,V1)),V1);return}let J2=[];a=V1;let i1=()=>{if(P1!==t){for(let N2 of J2)N2.mesh.geometry.dispose();return}if(J2.push(E1(h1[J2.length],V1)),J2.length<h1.length){t5(i1);return}p1(J2,V1),X()};t5(i1)},p(c()),B.length)D.add(I7(B,V,j));for(let V1 of F0)for(let k1 of[0,1]){let P1=V1+"-near-"+k1,h1=G1(P1).clone();h1.setAttribute("treeInfo",new d1.InstancedBufferAttribute(new Float32Array(Math.max(3*O3[2].count,w.count)*3),3));let J2=new d1.InstancedMesh(h1,q,Math.max(3*O3[2].count,w.count));J2.renderOrder=n3,J2.layers.enable(3),J2.count=0,J2.frustumCulled=!1;let i1=new d1.InstancedMesh(h1,S,J2.instanceMatrix.count);i1.instanceMatrix=J2.instanceMatrix,i1.renderOrder=n3-0.01,i1.layers.enable(3),i1.count=0,i1.visible=!1,i1.frustumCulled=!1,J2.userData.pre=i1,D.add(i1,J2),z.set(P1,J2)}if(k=!0,X(),Y?.(),$1)c1($1);if(b)f1(...b)}).catch((G)=>console.warn("Trees",G));function g(G,O){let{mesh:x,start:h,count:o}=A.get(G),J1=x.geometry.attributes.kind,A1=A.get(G).kinds??=J1.array.slice(h,h+o);if(O)J1.array.set(A1,h);else J1.array.fill(9,h,h+o);J1.addUpdateRange(h,o),J1.needsUpdate=!0}let $1=null,D1=new Set,T1=(G)=>{let O=G[1]-$1.x,x=G[2]-$1.z,h=O*$1.dx+x*$1.dz;return h>-($1.back??$1.r)&&h<$1.length&&Math.abs(O*$1.dz-x*$1.dx)<$1.r+3.4*G[3]};function c1(G){if($1=G,!k)return;for(let O of D1)if(!F.has(O))g(O,!0);if(D1=new Set,$1)Q.forEach((O,x)=>{if(T1(O)){if(D1.add(x),!F.has(x))g(x,!1)}});if(X1=0,b)f1(...b);X()}let o1=(G)=>Math.max(1,Math.round(w.span*R1[G])),e=1.24;function S1(G,O){let{mesh:x,start:h,count:o}=A.get(G),J1=x.geometry.attributes.treeInfo,A1=O?-O:1;for(let q1=h;q1<h+o;q1++)J1.array[3*q1+2]=A1;J1.addUpdateRange(3*h,3*o),J1.needsUpdate=!0}function f1(G,O,x=b?.[2]){if(b=[G.clone(),O,x],!k)return;let{flat:h,radius:o}=w,J1=x?Math.sin(x.azimuth):0,A1=x?Math.cos(x.azimuth):0,q1=x?Math.sin(x.pitch):1,G1=x?Math.cos(x.pitch):0,E1=x&&!h?(I1)=>{let U1=I1[1]-G.x,L2=I1[2]-G.z;return Math.hypot(U1*A1-L2*J1,(U1*J1+L2*A1)*q1-5.5*I1[3]*G1)}:(I1)=>Math.hypot(I1[1]-G.x,I1[2]-G.z),j1=12+0.2*O,p1=O*(x?.aspect||1)/2,V1=O/2,k1=x&&!h?(I1)=>{let U1=I1[1]-G.x,L2=I1[2]-G.z;return Math.max(0,Math.abs(U1*A1-L2*J1)-p1,Math.abs((U1*J1+L2*A1)*q1-5.5*I1[3]*G1)-V1)}:()=>0,P1=w.span*e*F3,h1=(I1)=>F1&&F.has(I1),J2=h?()=>O<=w.span:(I1)=>O<P1*(h1(I1)?1.5:1.25),i1=x?.aspect||1,N2=x&&!h?(I1)=>{let U1=I1[1]-G.x,L2=I1[2]-G.z;return Math.max(Math.abs(U1*A1-L2*J1)/i1,Math.abs((U1*J1+L2*A1)*q1-5.5*I1[3]*G1))}:E1,B2=Q.map((I1,U1)=>[h?E1(I1):N2(I1),U1,k1(I1)]).filter(([I1,U1,L2])=>!D1.has(U1)&&J2(U1)&&(!h||I1<o)&&L2<(h1(U1)?2*j1:j1)).sort((I1,U1)=>h1(U1[1])-h1(I1[1])||I1[0]-U1[0]),b2=B2.filter((I1)=>I1[2]===0);K1=b2.length;let i2=B2.splice(3*w.count);if(Y1.clear(),!F1&&!h)for(let I1 of i2){let U1=I1[1],L2=B1.get(U1);if(F.has(U1)&&L2!==void 0&&O<L2*F3)B2.push(I1),Y1.add(U1),R.delete(U1)}let Z2=(I1)=>(I1[1]-G.x)*J1+(I1[2]-G.z)*A1;B2.sort(x&&!h?(I1,U1)=>Z2(Q[U1[1]])-Z2(Q[I1[1]]):(I1,U1)=>I1[0]-U1[0]);let H8=new Set(B2.map(([,I1])=>I1));if(!h){let I1=Math.exp(Math.round(Math.log(O)/e5)*e5),U1=C8.treeShadowSpan.value;if(I1!==U1){let L2=(W2)=>[...B1.values()].some((h2)=>W2>h2&&W2<h2*F3);if(C8.treeShadowSpan.value=I1,L2(U1)||L2(I1))Q1++,X()}}if(Math.abs(O-X1)<X1*0.12&&H8.size===F.size&&[...H8].every((I1)=>F.has(I1)))return;for(let I1 of F)if(!H8.has(I1)){if(B1.has(I1))S1(I1,0),B1.delete(I1);g(I1,!D1.has(I1))}for(let I1 of z.values())I1.count=0,I1.visible=!1;let r2=new Set;for(let[I1,U1]of B2){let L2=Q[U1],W2=z.get(F0[W[U1]]+"-near-"+$2(L2)),h2=W2.geometry.attributes.treeInfo;if(W2.count>=W2.instanceMatrix.count)continue;let Z8=w.detail;if(h){if(!F.has(U1))g(U1,!1)}else{let V2=o1(U1),p2=F.has(U1)?B1.get(U1):void 0,k2=Math.max(1,Math.floor(O/F3)),H2=p2??V2;if(p2===void 0&&k2<V2&&X1>0)H2=k2,R.add(U1);if(B1.get(U1)!==H2)S1(U1,H2),B1.set(U1,H2);Z8+=2+H2,f.set(U1,[W2,W2.count])}W2.visible=!0,r2.add(U1),h2.setXYZ(W2.count,W[U1]+P[U1],r1(L2),Z8),h2.needsUpdate=!0,W2.setMatrixAt(W2.count++,q2(L2)),W2.instanceMatrix.needsUpdate=!0}for(let I1 of F)if(!r2.has(I1)&&H8.has(I1)){if(B1.has(I1))S1(I1,0),B1.delete(I1);g(I1,!0)}for(let I1 of z.values())I1.userData.pre.count=I1.count,I1.userData.pre.visible=I1.visible;if(_1=b2.filter((I1)=>!r2.has(I1[1])).length,F=r2,X1=O,Q1++,X(),R.size&&!U)U=setTimeout(C,d);if(Y1.size&&!x1)x1=setTimeout(K,d)}function K(){x1=0;let G=b?.[1];if(F1){for(let x of Y1)if(F.has(x))R.add(x);if(Y1.clear(),R.size&&!U)U=setTimeout(C,d);return}let O=!0;for(let x of Y1){let h=f.get(x);if(!F.has(x)||!h||!G)continue;let o=B1.get(x),J1=Math.max(1,Math.floor(G/F3)),A1=Math.max(J1,Math.min(o-1,Math.round(o/1.04)));if(A1>J1)O=!1;S1(x,A1),B1.set(x,A1);let[q1,G1]=h,E1=q1.geometry.attributes.treeInfo;E1.setZ(G1,w.detail+2+A1),E1.needsUpdate=!0}if(X(),!O){x1=setTimeout(K,d);return}if(Y1.clear(),Q1++,b)f1(...b)}let R=new Set,f=new Map,d=60,U=0;function C(){U=0;let G=b?.[1];for(let O of R){let x=f.get(O);if(!F.has(O)||!x||!G){R.delete(O);continue}let h=o1(O),o=B1.get(O)??h,J1=o>=G?h:Math.min(h,Math.max(o+1,Math.round(o*1.04)));if(J1>=h)J1=h,R.delete(O);S1(O,J1),B1.set(O,J1);let[A1,q1]=x,G1=A1.geometry.attributes.treeInfo;G1.setZ(q1,w.detail+2+J1),G1.needsUpdate=!0}if(R.size)U=setTimeout(C,d);else Q1++;X()}if(B8((G,O)=>{w=O3[O.treeDetail]||O3[2],X1=0,C8.treeClumps.value=O.treeDetail>0?1:0;let x=!O.treeDetail;if(p){if(x===u)t++,a=null;else if(x!==a)p(x,!0)}if(b)f1(...b)}),/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms:C8,stats:()=>({kept:Q.length,shown:F.size,wanted:K1,hullIn:_1,rising:R.size,fading:B1.size,shadowSpan:C8.treeShadowSpan.value,c:[...B1.values()].sort((G,O)=>G-O)})};return{group:D,update:f1,motion(G){F1=G},get version(){return Q1},loaded:H1.then(()=>{},()=>{}),coarse(G){if(G===l)return;l=G;for(let O of i)O.geometry.setIndex(G?O.userData.coarse:O.userData.full)},cut(G){if(G!==$1&&(G||$1))c1(G)},season(G,O){if(O!==void 0)C8.treeDay.value=O},renderShadow(G,O,x){if(!k)return;let h=x.layers.mask,o=O.background,J1=G.autoClear;C8.treeDepth.value=1,x.layers.set(3),O.background=null,G.autoClear=!1,G.render(O,x),C8.treeDepth.value=0,x.layers.mask=h,O.background=o,G.autoClear=J1}}}var $6=()=>s2.tier!=="low",L7="2",s3=new Map;function _7($,J){if(!s3.has($))s3.set($,y2($+"facade-layout.json"+J6(J),{tries:3}).catch((X)=>{throw s3.delete($),X}));return s3.get($)}var J6=($)=>($?$+"&":"?")+"atlas="+L7;async function T0($,J,X,V){let E=["colour"+X,"mask"+X,...$.includes("tsinghua")?[]:["sky"]],[Y,...H]=await Promise.all([_7($,J),...E.map((B)=>j8(()=>Y8($+"facade-"+B+".webp"+J6(J),{priority:V}),{tries:3}))]);for(let B of H)B.anisotropy=4;return{textures:H,layout:Y}}var Z6="orbit-worker.js?v=overview11";async function S0($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(Z6),X.onerror=(Q)=>{Q.preventDefault?.(),X.failed=!0};let V=await J,E=V.geometryRevision?"?v="+encodeURIComponent(V.geometryRevision):"",Y=$+"campus.bin.gz"+E,H=()=>y2(Y,{read:"blob",options:{cache:"reload"},tries:3}),B=U3($+"campus-first.bin.gz"),D=y2(B||Y,{read:"blob",fetcher:V8}).then((Q)=>({blob:Q}),(Q)=>({error:Q}));return{catalog:V,geometry:D,appearance:()=>T0($,E,"-preview").then((Q)=>({atlas:Q,full:!1}),()=>T0($,E,"").then((Q)=>({atlas:Q,full:!0}))).catch((Q)=>{return console.warn("Building appearance",$,Q),null}),revision:E,reload:H,full:B?()=>y2(Y,{read:"blob",tries:3}):null,worker:X}}function P7($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function j0($,J,X,V,E,Y,H,B,D=()=>""){let{catalog:M,revision:L}=J,Q=M.models,N=g5($,M,H,Y,X),W=new Uint8Array(Q.length),P=new W1.DataTexture(W,Q.length,1,W1.RedFormat,W1.UnsignedByteType);P.needsUpdate=!0;let q=new W1.TextureLoader,S=()=>s2.tier==="low"?1:4,j=q.load("art/3d/materials-preview.webp",X);j.anisotropy=S();let _=new W1.DataTexture(Uint8Array.from(Q.flatMap((I)=>[N0[I.id]||0,Math.round(255*P7(D(I.id)))])),Q.length,1,W1.RGFormat);_.needsUpdate=!0;let A=(I)=>Q.flatMap((v)=>v[I]?[...v[I].map((y)=>Math.min(255,Math.round(y*128))),255]:[0,0,0,0]),z=Q.flatMap((I)=>I.roofSw!==void 0?[I.roofSw,0,0,255]:[0,0,0,0]),k=new W1.DataTexture(Uint8Array.from([...A("tone"),...A("roofTone"),...z]),Q.length,3,W1.RGBAFormat);k.needsUpdate=!0;let b=!1,w=!1,i=Q.some((I)=>N0[I.id]),u={...Y,...P5,...f5(Q,H),finishes:{value:_},tones:{value:k},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:P},count:{value:Q.length},clipLo:{value:Array.from({length:8},()=>new W1.Vector3)},clipHi:{value:Array.from({length:8},()=>new W1.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},a=new Float32Array(Q.length*8),t=new Set(e8.flatMap((I)=>I.replaces||[]));for(let[I,v]of Q.entries())a.set(v.bounds.slice(0,3),I*8),a[I*8+3]=t.has(v.id)?1:0,a.set(v.bounds.slice(3).map((y,n)=>Math.max(0.01,y-v.bounds[n])),I*8+4);let p=new W1.DataTexture(a,2,Q.length,W1.RGBAFormat,W1.FloatType);p.needsUpdate=!0,Object.assign(u,{boxTexture:{value:p},facadeCrisp:{value:$6()},faceColour:{value:j},faceMask:{value:j},faceSky:{value:j},faceColourPrev:{value:j},faceMaskPrev:{value:j},faceSwap:{value:1},faceSkyWeight:{value:new W1.Vector2(0,0)},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new W1.Vector2(1,1)}});let l=new Map;B8(()=>{u.facadeCrisp.value=$6(),l.clear(),j.anisotropy=S(),j.needsUpdate=!0,X()});function c(I,v,y){if(Date.now()<(l.get(I)||0))return;l.set(I,1/0),Y8(v,{priority:"low",flipY:!0}).then((n)=>{if(k1){n.dispose();return}n.anisotropy=S(),y(n),X()},()=>l.set(I,Date.now()+30000))}let F=!1,X1=0;function Q1(I){if(I.value>0)return;let v=performance.now();I.value=0.001;let y=(n)=>{if(k1)return;let C1=Math.min(1,Math.max(0,(n-v)/450));if(I.value=Math.max(0.001,1-(1-C1)*(1-C1)*(1-C1)),X(),C1<1)requestAnimationFrame(y)};requestAnimationFrame(y)}function K1({textures:[I,v,y],layout:n}){if(u.faceReady.value){if(u.faceColourPrev.value!==j)u.faceColourPrev.value.dispose(),u.faceMaskPrev.value.dispose();if(u.faceColourPrev.value=u.faceColour.value,u.faceMaskPrev.value=u.faceMask.value,u.faceSky.value!==j)u.faceSky.value.dispose();let C1=performance.now(),O1=[u.faceColour.value,u.faceMask.value];u.faceSwap.value=0;let b1=(K2)=>{if(k1)return;let y1=Math.min(1,Math.max(0,(K2-C1)/450));if(u.faceSwap.value=1-(1-y1)*(1-y1)*(1-y1),X(),y1<1)return requestAnimationFrame(b1);if(u.faceColourPrev.value===O1[0]){for(let t1 of O1)t1.dispose();u.faceColourPrev.value=u.faceMaskPrev.value=j}};requestAnimationFrame(b1)}if(u.faceRects.value===j){let C1=new Map(n.ids.map((K2,y1)=>[K2,y1])),O1=new Float32Array(Q.length*20);for(let[K2,y1]of Q.entries()){let t1=C1.get(y1.id);if(t1!==void 0)O1.set(n.rects.slice(t1*20,t1*20+20),K2*20)}let b1=new W1.DataTexture(O1,5,Q.length,W1.RGBAFormat,W1.FloatType);b1.needsUpdate=!0,u.faceRects.value=b1,u.faceAtlas.value.set(...n.size),u.faceGutter.value=n.gutter}u.faceColour.value=I,u.faceMask.value=v,u.faceSky.value=y||j,Q1(u.faceReady)}function _1(I,v=!1){let y=I?H.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(v)y.SOLID=1;return new W1.ShaderMaterial({side:W1.DoubleSide,uniforms:u,defines:y,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${y5}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
          wallTone=texture2D(tones,vec2((owner+.5)/count,1./6.))*vec4(vec3(255./128.),1.);
          roofTone=texture2D(tones,vec2((owner+.5)/count,.5))*vec4(vec3(255./128.),1.);
          #ifdef OVERVIEW
          vec4 roofRow=texture2D(tones,vec2((owner+.5)/count,5./6.));
          roofSw=roofRow.a>.5?floor(roofRow.r*255.+.5):-1.;
          #endif
          aboveBase=position.y-texture2D(boxTexture,vec2(.25,(owner+.5)/count)).y;
          #ifdef OVERVIEW
            if(nearWeight>=1.){gl_Position=vec4(3.,3.,3.,1.);return;}
            vec4 lowRow=texture2D(boxTexture,vec2(.25,(owner+.5)/count));
            vec3 low=lowRow.xyz;landmarked=lowRow.w;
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
        ${K8}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${A5}
        #ifdef FACADES
        ${u5}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;varying vec4 wallTone,roofTone;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceSky,faceRects,faceColourPrev,faceMaskPrev;uniform float faceReady,faceGutter,faceSwap;uniform vec2 faceSkyWeight;uniform vec2 faceAtlas;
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
          #ifdef OVERVIEW
          // Decimation relabels roofs: glass (12, mirroring the sky pale blue) or tile (4-6) where
          // the detailed model has membrane or metal, so the roof changed when it took over (the
          // glass building south-east of the library: pale blue-grey tiles, then grey membrane).
          // Where the detailed roof is mostly membrane, concrete or panel (roofSw), the overview's
          // glass- and tile-labelled roof faces take that material. Tile roofs keep their labels
          // (relabelling glass to tile ribbed flat roofs), real glass roofs stay glass.
          if(roofSw>=0. && (roofSw<3.5 || roofSw>6.5) && n.y>.25 && aboveBase>3.5 && (sw==12. || sw>3.5 && sw<6.5))sw=roofSw;
          // A detailed roof of grey flat tile (6) whose overview lids carry glass, class 3 or tile
          // labels: their pale bluish tops kept their hue (the light-blue-roof exception below),
          // then turned grey membrane up close (燕东园, 614 -> 492 m). Those faces take the tile
          // class and the detailed model's own lid test (measured roof colour chroma < .13).
          bool tileLid=roofSw==6. && (sw==12. || sw==3. || sw==6.) && n.y>.6 && aboveBase>3.5;
          if(tileLid)sw=6.;
          #endif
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
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95 && !tileLid)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.,atlasSlope=1.;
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
            if(faceSwap<1.)mask=mix(textureGrad(faceMaskPrev,sampleUV,dx,dy).rgb,mask,faceSwap);
            float gap=(mask.r-depth)*reach,tolerance=max(gap>0.?3.5:1.6,reach*.07);
            float match=mask.b*(1.-smoothstep(tolerance,tolerance*2.,abs(gap)))*step(.5,rect.z);
            // Walls hidden behind another part of the building in this side's projection (a
            // courtyard's far wing, a set-back storey) have no texels of their own, and the
            // decimated paint there is a patchwork of merged triangles (red and white wedges on
            // 老生物楼) that turned into windowed walls when the detailed model took over. They
            // borrow the front wall's texels instead: same storeys, same window rows.
            if(gap>0. && a.y<.3)match=max(match,mask.b*smoothstep(tolerance,tolerance*2.,gap)*step(.5,rect.z));
            vec3 face=textureGrad(faceColour,sampleUV,dx,dy).rgb;
            if(faceSwap<1.)face=mix(textureGrad(faceColourPrev,sampleUV,dx,dy).rgb,face,faceSwap);
            float pane=mask.g;
            // Roof slope of the detailed model under this roof texel: the top side's depth is its
            // height, so a central difference 1.6 m apart gives the gradient (n.y = atlasSlope).
            if(side==2. && n.y>.6 && n.y<.97 && mask.b>.5){
              vec2 ex=vec2(.8/boxSize.x,0.),ez=vec2(0.,.8/boxSize.z),o=(rect.xy+faceGutter)/faceAtlas;
              vec4 h=vec4(textureGrad(faceMask,o+inner*clamp(coord+ex,0.,1.),dx,dy).r,textureGrad(faceMask,o+inner*clamp(coord-ex,0.,1.),dx,dy).r,
                          textureGrad(faceMask,o+inner*clamp(coord+ez,0.,1.),dx,dy).r,textureGrad(faceMask,o+inner*clamp(coord-ez,0.,1.),dx,dy).r)*reach;
              vec2 grad=vec2(h.x-h.y,h.z-h.w)/1.6;
              atlasSlope=inversesqrt(1.+dot(grad,grad));
            }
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
            // Sky visibility of the detailed surface under this texel (tools/detail/appearance_faces.py):
            // the overview's flush shell faces the whole sky where the detailed model has recessed
            // glass, reveals, balconies, overhangs and light wells, which its renderer shades. It dims
            // ambient light and sky sheen, and as an open cone (V = sin² of its half-angle) blocks
            // the sun past that angle from the face normal. Then a promoted building keeps its tone.
            // faceSkyWeight (ambient, sun) is 0: same camera it cut the overview-vs-detailed error at
            // 393–614 m (library 2.38 -> 1.53 at 614 m with .6/.3), but every PKU zoom sweep got worse
            // (worst step 492 -> 393, library 5.26 -> 5.29 at .3/.15, 5.37 at .6/.3; 28楼 4.59 -> 4.66
            // / 4.82), on zoom-in steps only. Not the atlas level (full both ways), mips or landmarks.
            #ifndef PANES
            // Both weights 0 (every campus today): the shades stay exactly 1, so skip the fetch.
            if(faceSkyWeight.x>0. || faceSkyWeight.y>0.){
              float skyOpen=textureGrad(faceSky,sampleUV,dx,dy).r;
              float coneCos=sqrt(max(0.,1.-skyOpen)),sunCone=smoothstep(coneCos-.18,coneCos+.18,dot(n,envSun));
              facadeSkyShade=mix(1.,skyOpen,match*faceSkyWeight.x*(1.-landmarked));
              facadeSunShade=1.-.86*(1.-sunCone)*smoothstep(0.,.12,1.-skyOpen)*match*faceSkyWeight.y*(1.-landmarked);
            }
            #endif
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
          // Real slopes stay unmembraned, as on the detailed model (its lid test needs n.y > .9):
          // the 28楼 blocks' pale hipped ends turned mid-grey far out (201 -> 161 m).
          if(atlasSlope<.9 && atlasMatch>.5)lid=false;
          if(tileLid)lid=roofChroma<.13;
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
        }`})}let B1=_1(!0),Y1=_1(!1),x1=_1(!0,!0),F1=_1(!1,!0);L0(Y1),L0(F1);let R1=!1,$2=!1,r1=null;function q2(){if($2||k1)return;$2=!0;let I=new W1.BufferGeometry;I.setAttribute("position",new W1.Float32BufferAttribute(new Float32Array(9),3)),I.setAttribute("tint",new W1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),I.setAttribute("owner",new W1.Float32BufferAttribute(new Float32Array(3),1)),I.setAttribute("roofNormal",new W1.Int8BufferAttribute(new Int8Array(12),4,!0));let v=new W1.Group;v.add(new W1.Mesh(I,F1),new W1.Mesh(I,x1));for(let y of v.children)y.frustumCulled=!1;l8(v,()=>{if(I.dispose(),k1)return;R1=!0,H1(),X()})}let e1=()=>new Set(B2.map((I)=>I.owner));function H1(){if(!R1)return;let I=e1(),v=new Set;for(let O1 of I2.keys())v.add(O1);let y=(O1,b1)=>{let K2=!v.has(O1)&&W[O1]===255,y1=K2&&!I.has(O1)?F1:K2?D1(O1,b1):Y1;if(!Array.isArray(y1)&&b1.geometry.groups.length)b1.geometry.clearGroups(),b1.geometry.userData.splitKey=null;if(b1.material!==y1){b1.material=y1;let t1=Array.isArray(y1)?Y1:y1;for(let Q2 of b1.children)if(Q2.material===Y1||Q2.material===F1)Q2.material=t1}};for(let[O1,b1]of K)y(O1,b1);let n=Z1?.requested();if(n!=null&&Z1.showing(n))for(let O1 of Z1.meshes())y(n,O1);let C1=(O1)=>v.has(O1)||I.has(O1);if(r1)for(let[O1,b1]of f1.entries())$1(b1,r1[O1],C1);if(Z2)$1(Z2,null,C1,v.size+I.size)}let g=[x1,B1];function $1(I,v,y,n){let C1=I.geometry,O1=x1,b1=null,K2=v?v.some(y):n>0;if(K2&&!U1.size)O1=B1;else if(K2){O1=g,b1=[];let y1=(t1,Q2)=>{let A2=U1.get(t1);if(!A2||!A2[1])return;let E2=b1.at(-1);if(E2&&E2[2]===Q2&&E2[0]+E2[1]===A2[0])E2[1]+=A2[1];else b1.push([A2[0],A2[1],Q2])};if(v)for(let t1 of v)y1(t1,y(t1)?1:0);else for(let t1 of U1.keys())y1(t1,y(t1)?1:0)}if(!b1&&!C1.groups.length){I.material=O1;return}if(C1.clearGroups(),b1)for(let[y1,t1,Q2]of b1)C1.addGroup(y1,t1,Q2);I.material=O1}function D1(I,v){let y=B2.slice(0,8).filter((b1)=>b1.owner===I).map((b1)=>b1.box),n=y.map((b1)=>b1.join(",")).join(";"),C1=v.geometry,O1=v.userData.split;if(O1?.key!==n){let b1=C1.getAttribute("position").array,K2=C1.index?.array,y1=K2?K2.length:C1.getAttribute("position").count,Q2=[],A2=-1,E2=0,h8=(u2)=>{if(A2>=0&&A2<2&&u2>E2)Q2.push([E2,u2-E2,A2])};for(let u2=0;u2<y1/3;u2++){let w8=K2?K2[u2*3]*3:u2*9,E8=K2?K2[u2*3+1]*3:u2*9+3,p8=K2?K2[u2*3+2]*3:u2*9+6,g2=!0,J3=!1;for(let _2 of y){let o2=!1,m8=!0;for(let e2=0;e2<3;e2++){let M8=b1[w8+e2],Y3=b1[E8+e2],V3=b1[p8+e2];if(M8<_2[e2]-0.01&&Y3<_2[e2]-0.01&&V3<_2[e2]-0.01||M8>_2[e2+3]+0.01&&Y3>_2[e2+3]+0.01&&V3>_2[e2+3]+0.01)o2=!0;if(!(Math.min(M8,Y3,V3)>_2[e2]+0.01&&Math.max(M8,Y3,V3)<_2[e2+3]-0.01))m8=!1}if(m8){J3=!0;break}if(!o2)g2=!1}let v1=J3?A2===1?1:2:g2?0:1;if(v1!==A2)h8(u2*3),A2=v1,E2=u2*3}h8(y1);let $3=[];for(let u2 of Q2){let w8=u2[2]===0&&u2[1]<3000?[u2[0],u2[1],1]:u2,E8=$3.at(-1);if(E8&&E8[2]===w8[2]&&w8[0]-E8[0]-E8[1]<=(w8[2]===1?3000:0))E8[1]=w8[0]+w8[1]-E8[0];else $3.push([...w8])}O1=v.userData.split={key:n,groups:$3,materials:O1?.materials||[F1,Y1]}}if(C1.userData.splitKey!==n||!C1.groups.length){C1.clearGroups();for(let[b1,K2,y1]of O1.groups)C1.addGroup(b1,K2,y1);C1.userData.splitKey=n}return O1.materials}let T1=new W1.BufferGeometry;T1.setAttribute("position",new W1.Float32BufferAttribute(new Float32Array(9),3)),T1.setAttribute("tint",new W1.Uint8BufferAttribute(new Uint8Array(12),4,!0)),T1.setAttribute("owner",new W1.Float32BufferAttribute(new Float32Array(3),1));let c1=new W1.Mesh(T1,B1);c1.frustumCulled=!1,$.add(c1);let o1,e=null,S1=0,f1=[],K=new Map,R=new Map,f=new W1.Vector3,d=new W1.Matrix4,U=new W1.Frustum,C=new W1.Frustum,G=new W1.Frustum,O=new W1.Matrix4,x=new W1.Vector3,h=new W1.Vector2,o=Q.map((I)=>new W1.Box3(new W1.Vector3(...I.bounds.slice(0,3)),new W1.Vector3(...I.bounds.slice(3)))),J1=o.map((I)=>I.getSize(new W1.Vector3).length()),A1=new Map,q1=3,G1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),E1=new Set,j1=[],p1=[],V1=new Set,k1=!1,P1=!1,h1=!1,J2=1200,i1=new Float64Array(Q.length),N2=new Set,B2=[],b2=new Set;for(let I=0;I<Q.length;I++){let v=Q[I],y=Math.floor(v.origin[0]/180)+","+Math.floor(v.origin[2]/180);if(!R.has(y))R.set(y,[]);R.get(y).push({index:I,origin:v.origin,count:v.count,offset:v.offset,retint:v.retint,bounds:v.bounds})}function i2(I,v){let y=new W1.BufferGeometry;if(y.setAttribute("position",new W1.BufferAttribute(I.position,3)),y.setAttribute("tint",new W1.BufferAttribute(I.tint,4,!0)),y.setAttribute("owner",new W1.BufferAttribute(I.owner,1)),I.roof)y.setAttribute("roofNormal",new W1.BufferAttribute(I.roof,4,!0));if(I.index)y.setIndex(new W1.BufferAttribute(I.index,1));if(I.box&&I.box[0]<=I.box[3]){let C1=I.box;y.boundingBox=new W1.Box3(new W1.Vector3(C1[0],C1[1],C1[2]),new W1.Vector3(C1[3],C1[4],C1[5])),y.boundingSphere=y.boundingBox.getBoundingSphere(new W1.Sphere)}else p5(y,I.position);let n=new W1.Mesh(y,v);if(n.renderOrder=o8,v===B1)n.layers.enable(2),$.add(n);else l8(n,()=>{if(!n.userData.gone)$.add(n),X()});return n}let Z2=null,H8=!1;function r2(I,v,y){let n=new W1.BufferGeometry;n.setAttribute("position",new W1.BufferAttribute(I.position,3)),n.setAttribute("tint",new W1.BufferAttribute(I.tint,4,!0)),n.setAttribute("owner",new W1.BufferAttribute(I.owner,1));let C1=I.position;for(let[b1,[K2,y1]]of v.entries()){let t1=new W1.BufferGeometry;for(let E2 of["position","tint","owner"])t1.setAttribute(E2,n.getAttribute(E2));t1.setDrawRange(K2,y1);let Q2=t1.boundingBox=new W1.Box3;if(y&&y1)Q2.min.fromArray(y,b1*6),Q2.max.fromArray(y,b1*6+3);else for(let E2=K2;E2<K2+y1;E2++)Q2.expandByPoint(f.set(C1[E2*3],C1[E2*3+1],C1[E2*3+2]));t1.boundingSphere=Q2.getBoundingSphere(new W1.Sphere);let A2=new W1.Mesh(t1,B1);A2.renderOrder=o8,A2.layers.enable(2),$.add(A2),f1.push(A2)}let O1=[...R.values()];if(O1.length===v.length)r1=O1.map((b1)=>b1.map((K2)=>K2.index));if(y){n.boundingBox=new W1.Box3;for(let b1 of f1)n.boundingBox.union(b1.geometry.boundingBox);n.boundingSphere=n.boundingBox.getBoundingSphere(new W1.Sphere)}else n.computeBoundingBox(),n.computeBoundingSphere();Z2=new W1.Mesh(n,B1),Z2.renderOrder=o8,Z2.visible=!1,$.add(Z2);for(let b1 of N2)h2(b1,!0);for(let b1 of new Set(B2.map((K2)=>K2.owner)))V2(b1)}let I1=new Map,U1=new Map;function L2(I=(v)=>Q[v].count){U1.clear();let v=0;for(let y of R.values())for(let n of y){let C1=I(n.index);U1.set(n.index,[v,C1*3]),v+=C1*3}}L2();function W2(I,v){let[y,n]=U1.get(v);I.addUpdateRange(y*3,n*3),I.needsUpdate=!0}function h2(I,v){if(!Z2)return;let y=Z2.geometry.getAttribute("position"),n=y.array,[C1,O1]=U1.get(I);if(v&&!I1.has(I)){if(!O1)return;I1.set(I,n.slice(C1*3,(C1+O1)*3));for(let b1=C1+1;b1<C1+O1;b1++)n.copyWithin(b1*3,C1*3,C1*3+3);W2(y,I)}else if(!v&&I1.has(I))n.set(I1.get(I),C1*3),I1.delete(I),W2(y,I)}let Z8=new Map;function V2(I){if(!Z2)return;let v=Z2.geometry.getAttribute("position"),y=v.array,n=Z8.get(I);if(n)n.idx.forEach((y1,t1)=>y.set(n.keep.subarray(t1*3,t1*3+3),y1*3)),Z8.delete(I);let C1=B2.filter((y1)=>y1.owner===I).map((y1)=>y1.box),O1=[],[b1,K2]=U1.get(I);if(C1.length)for(let y1=b1;y1<b1+K2;y1+=3){let t1=(y[y1*3]+y[y1*3+3]+y[y1*3+6])/3,Q2=(y[y1*3+1]+y[y1*3+4]+y[y1*3+7])/3,A2=(y[y1*3+2]+y[y1*3+5]+y[y1*3+8])/3;if(C1.some((E2)=>t1>E2[0]&&t1<E2[3]&&Q2>E2[1]&&Q2<E2[4]&&A2>E2[2]&&A2<E2[5]))O1.push(y1,y1+1,y1+2)}if(O1.length){let y1=new Float32Array(O1.length*3);O1.forEach((t1,Q2)=>y1.set(y.subarray(t1*3,t1*3+3),Q2*3));for(let t1=0;t1<O1.length;t1+=3){let Q2=O1[t1]*3;for(let A2 of[O1[t1+1],O1[t1+2]])y.set(y.subarray(Q2,Q2+3),A2*3)}Z8.set(I,{idx:O1,keep:y1})}W2(v,I)}let p2=new Set,k2=0,H2=null,I2=new Map,d2=new Map,D2=(I)=>H2?l3(J1[I]*H2[1].clientHeight/H2[2]):0,q8=()=>{let I=0;for(let v of I2.keys())I+=D2(v);return I};function w2(){for(let[I,v]of d2)if(h1||E3(D2(I)))d2.delete(I),l2(I,v===255)}c3(q8,w2);let _8=[];function R8(I,v){return I.elapsed=(I.elapsed||0)+(I.last===void 0?0:Math.min(50,Math.max(0,v-I.last))),I.last=v,I.elapsed}function v2(I){k2=0,_8.length=0,$.updateMatrixWorld();for(let[v,y]of I2){_8.push(o[v].clone().applyMatrix4($.matrixWorld));let n=Math.min(1,R8(y,I)/(y.duration||200));if(W[v]=Math.round(y.from+(y.to-y.from)*n),n===1){if(I2.delete(v),!y.to&&K.has(v))K.get(v).visible=!1;y.done?.(),d3()}}if(P.needsUpdate=!0,H1(),X.damage)X.damage(_8);else X();if(I2.size)k2=requestAnimationFrame(v2)}function l2(I,v,y=0){let n=v?255:0;if(I2.get(I)?.to===n||!I2.has(I)&&W[I]===n){d2.delete(I);return}if(!h1&&!y&&!I2.has(I)&&!E3(D2(I))){d2.set(I,n);return}if(d2.delete(I),y&&!n){if(I2.delete(I),W[I]=0,P.needsUpdate=!0,H1(),y>1)X();return}if(I2.set(I,{from:W[I],to:n,start:performance.now(),duration:h1?200:J2}),H1(),!k2)k2=requestAnimationFrame(v2)}function r(){H1();for(let I of p2){let v=K.get(I);if(v)v.visible=!Z1.showing(I);let y=v||Z1.showing(I)?255:0;l2(I,y!==0)}X()}let Z1=x5(Q,L,(I)=>i2(I,Y1),(I)=>{I.userData.gone=!0,$.remove(I),I.geometry.dispose()},r);function n1(I){let v=K.get(I);if(!v)return;v.userData.gone=!0,$.remove(v),v.geometry.dispose();for(let y of v.children)y.geometry.dispose();K.delete(I),d2.delete(I),W[I]=0,P.needsUpdate=!0}function l1(){if(!B()||!P1||k1)return;while(E1.size<q1){let I=(n)=>!K.has(n)&&!V1.has(n)&&!E1.has(n),v=j1.find(I)??p1.find(I);if(v===void 0)return;E1.add(v);let y=Q[v];o1.postMessage({key:v,url:H+"models/"+y.file+".bin.gz"+L,roofs:!0,glazing:!0,groups:[[{index:v,origin:y.origin,offset:0,count:y.detail,retint:y.retint}]]})}}function a1(I){if(k1||P1)return;if(++S1>=3){console.error(H+"campus.bin.gz",I),E();return}J.full=null,console.warn("Retrying overview",H,I),setTimeout(()=>{if(k1)return;J.reload().then((v)=>{e={...e,compressed:v},o1.postMessage(e)},(v)=>{console.error(H+"campus.bin.gz",v),E()})},i3(S1))}function X2(){if(J.worker?.failed)J.worker.terminate();o1=J.worker&&!J.worker.failed?J.worker:new Worker(Z6),J.worker=null,o1.onmessage=C2,o1.onerror=(I)=>{if(I.preventDefault?.(),o1.terminate(),k1)return;if(++M2>=3){console.error("Geometry worker",H,I.message),E();return}setTimeout(()=>{if(k1)return;if(X2(),E1.clear(),!P1&&e)o1.postMessage(e);else l1();if(P2&&!X8)B3.then(N8)},i3(M2))}}let M2=0;function C2({data:I}){if(k1)return;if(I.error){if(I.key==="base"){a1(I.error);return}if(I.key==="full"){P8(I.error);return}let v=I.key,y=(A1.get(v)||0)+1;if(A1.set(v,y),V1.add(v),E1.delete(v),y<3)setTimeout(()=>{V1.delete(v),l1()},y*1200);l1();return}if(I.batch){if(I.key==="base")$.remove(c1),T1.dispose();if(I.key==="full"){t2(I);return}if(I.key==="base"&&I.counts)L2((v)=>I.counts[v]);if(I.key==="base"&&I.ranges)r2(I.batch,I.ranges,I.boxes);else if(I.key==="base"){let v=i2(I.batch,B1);f1.push(v)}else if(j1.includes(I.key)||p1.includes(I.key)){let v=j1.includes(I.key),y=i2(I.batch,Y1);if(K.set(I.key,y),y.visible=v&&!Z1.showing(I.key),v)l2(I.key,!0);let n=h5(Q[I.key],I.key,H);if(n){let C1=new W1.Mesh(n,Y1);C1.renderOrder=o8,y.add(C1)}H1()}X()}if(I.done){if(I.key==="full")return;if(I.key==="base"){if(!P1)P1=!0,V(),q2();if(J.full&&!P2)P2=!0,B3.then(N8)}else E1.delete(I.key);l1()}}let P2=!1,X8=!1,a2=0;function N8(){if(k1)return;J.full().then((I)=>{if(!k1)o1.postMessage({key:"full",compressed:I,groups:[...R.values()],merged:!0})},P8)}function P8(I){if(k1)return;if(++a2<3)setTimeout(N8,i3(a2));else console.warn("Full overview",H,I?.message||I)}function t2({batch:I,ranges:v,boxes:y}){if(k1||!I||X8)return;X8=!0;for(let n of f1)$.remove(n),n.geometry.dispose();if(f1.length=0,Z2)$.remove(Z2),Z2.geometry.dispose(),Z2=null;I1.clear(),Z8.clear(),L2(),r2(I,v,y),Z2.visible=H8;for(let n of f1)n.visible=!H8;H1(),X()}X2(),J.geometry.then(({blob:I,error:v})=>{if(v){console.error("Overview geometry",H,v),E();return}e={key:"base",compressed:I,groups:[...R.values()],merged:!0},o1.postMessage(e)});let A8=o.reduce((I,v)=>I.union(v),new W1.Box3),c2=null;function k8(){return c2??=J.appearance().then((I)=>{if(!I||k1)return;if(F){for(let v of I.atlas.textures)v.dispose();return}K1(I.atlas),F=I.full,X()}),c2}J.geometry=null;let i8=!1;function K3(){if(i8||!H2||k1)return;i8=!0,queueMicrotask(()=>{if(i8=!1,!k1)r8.update(...H2)})}let r8={inView(I){return I.updateMatrixWorld(),U.setFromProjectionMatrix(d.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse)),U.intersectsBox(A8)},requestAppearance:k8,surfaces(){return Z2?{position:Z2.geometry.getAttribute("position").array,owner:Z2.geometry.getAttribute("owner").array,models:Q}:null},setWide(I){if(H8=I,!Z2||Z2.visible===I)return;Z2.visible=I;for(let v of f1)v.visible=!I},shadowPass(I){if(!Z2)return;if(H8){if(I)Z2.layers.enable(2);else Z2.layers.disable(2);return}Z2.visible=I;for(let v of f1)v.visible=!I;if(I)Z2.layers.enable(2);else Z2.layers.disable(2)},update(I,v,y,n){if(H2=[I,v,y,n],d.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),U.setFromProjectionMatrix(d),!c2&&U.intersectsBox(A8))w3.then(k8);let C1=y/Math.max(1,v.clientHeight);if(P1&&C1<1.5)N(U);if(f.copy(x).project(I),x.copy(I.position),Math.hypot(f.x,f.y)<2)h.set(-f.x,-f.y);else h.set(0,0);if(h.lengthSq()>0.000001)h.normalize();O.makeScale(0.5555555555555556,0.5555555555555556,1),O.elements[12]=-h.x*0.35,O.elements[13]=-h.y*0.35,C.setFromProjectionMatrix(O.multiply(d));let O1=[],b1=[];for(let v1=0;v1<Q.length;v1++){let _2=Q[v1];if(N2.has(v1)||b2.has(v1)||!C.intersectsBox(o[v1]))continue;let o2=J1[v1]*v.clientHeight/y,m8=h1&&p2.has(v1),e2=_2.id===n;if(o2<(m8?41:62)&&!e2)continue;f.fromArray(_2.origin).project(I);let M8=Math.hypot(f.x,f.y);if(!U.intersectsBox(o[v1])){b1.push([o2/(1+0.8*M8)*(1+0.6*Math.max(0,(f.x*h.x+f.y*h.y)/Math.max(M8,0.001))),v1]);continue}O1.push([e2?1/0:o2,v1,m8])}O1.sort((v1,_2)=>_2[0]-v1[0]),b1.sort((v1,_2)=>_2[0]-v1[0]);let{triangleBudget:K2,nearModels:y1,textureSize:t1}=T2(),Q2=t1>=1024;j1=[];let A2=0;if(G1)O1.length=b1.length=0;for(let v1 of[!0,!1])for(let[_2,o2,m8]of O1){if(m8!==v1&&_2!==1/0||j1.includes(o2))continue;if(j1.length&&(A2+Q[o2].detail>K2||j1.length>=y1))continue;j1.push(o2),A2+=Q[o2].detail}p1=[];let E2=0;for(let[,v1]of b1){if(p1.length>=y1/2||E2+Q[v1].detail>K2*0.5)break;p1.push(v1),E2+=Q[v1].detail}let h8=new Set(j1);if(p2=h8,Q2&&P1&&!F&&Date.now()>=X1)X1=1/0,D3.then(()=>T0(H,L,"","low")).then((v1)=>{if(k1)return;K1(v1),F=!0,X()}).catch(()=>{X1=Date.now()+30000});if(P1&&!w)w=!0,D3.then(()=>{if(k1)return;let v1=_5();if(v1.albedo!=="materials-preview")c(v1.albedo,"art/3d/"+v1.albedo+".webp",(_2)=>{u.palette.value=_2});if(v1.normal)c(v1.normal,"art/3d/"+v1.normal+".webp",(_2)=>{u.paletteNormal.value=_2,Q1(u.paletteDetail)})});if(P1&&i&&!u.masonryReady.value&&!b)b=!0,D3.then(()=>f3("campus-masonry")).then((v1)=>{if(k1)return;u.masonry.value=v1,Q1(u.masonryReady),X()}).catch(()=>{}).finally(()=>{b=!1});let $3=null,u2=1/0;if(C1<0.125)for(let v1 of j1){if(!Q[v1].parts)continue;f.fromArray(Q[v1].origin).project(I);let _2=Q[v1].id===n?0:Math.hypot(f.x,f.y)*(h1&&Z1.showing(v1)?0.8:1);if(_2<0.9&&_2<u2)u2=_2,$3=v1}Z1.update($3);let w8=performance.now(),E8=new Set(p1);for(let v1 of j1)i1[v1]=w8;let p8=[...K.keys()].filter((v1)=>!h8.has(v1)&&!I2.has(v1)).sort((v1,_2)=>E8.has(_2)-E8.has(v1)||i1[_2]-i1[v1]),g2=0,J3=K2*(s2.tier==="low"?0.6:1);for(let v1 of p8)if((g2+=Q[v1].detail)>J3)n1(v1);O.makeScale(0.7407407407407407,0.7407407407407407,1),G.setFromProjectionMatrix(O.multiply(d));for(let[v1,_2]of K){let o2=h8.has(v1)||U.intersectsBox(o[v1])?0:G.intersectsBox(o[v1])?2:1;l2(v1,h8.has(v1),o2),_2.visible=(h8.has(v1)||W[v1]>0)&&!Z1.showing(v1)}l1()},motion(I){if(h1=I,I)w2()},inspect(I){let v=Q.findIndex((y)=>y.id===I);return{index:v,replaced:N2.has(v),mask:W[v],near:K.has(v),nearVisible:K.get(v)?.visible,parts:Z1.showing(v),partMeshes:Z1.meshes().length,desired:j1.includes(v),ahead:p1.includes(v),pending:[...E1]}},debugLevel(I){for(let[v,y]of K)W[v]=I===null?p2.has(v)?255:0:I,y.visible=W[v]>0&&!Z1.showing(v);I2.clear(),d2.clear(),P.needsUpdate=!0,H1(),X()},streaming(){let I=(v)=>[...v].map((y)=>Q[y].id);return{atlas:F?"full":u.faceReady.value>0?"preview":"none",desired:I(j1),ahead:I(p1),near:I(K.keys()),pending:I(E1),deferred:I(d2.keys()),failed:I(V1),triangles:j1.reduce((v,y)=>v+Q[y].detail,0),inView:Q.map((v,y)=>[v.id,C.intersectsBox(o[y]),U.intersectsBox(o[y]),Math.round(J1[y]*H2[1].clientHeight/H2[2]),v.detail,W[y],N2.has(y),v.file,v.bounds.map((n)=>Math.round(n))]).filter((v)=>v[2]).map((v)=>v.join("|"))}},level(I){let v=Q.findIndex((y)=>y.id===I);if(v<0||N2.has(v)||I2.has(v)||Z1.showing(v)||Z1.requested()===v)return null;return W[v]===255&&K.get(v)?.visible?"near":W[v]===0?"far":null},yieldTo(I){let v=Q.findIndex((y)=>y.id===I);if(v<0||b2.has(v))return;b2.add(v),K3()},replace(I,v,y=0){let n=Q.findIndex((O1)=>O1.id===I);if(n<0)return!1;b2.delete(n);let C1=v&&y?r8.level(I):null;if(C1){if(N2.add(n),j1=j1.filter((O1)=>O1!==n),p2.delete(n),C1==="near")h2(n,!0),I2.set(n,{from:255,to:0,start:performance.now(),duration:y,done:()=>{if(N2.has(n))n1(n),W[n]=255,P.needsUpdate=!0,H1()}});else I2.set(n,{from:0,to:255,start:performance.now(),duration:y,done:()=>{if(N2.has(n))h2(n,!0),H1()}});if(H1(),!k2)k2=requestAnimationFrame(v2);return X(),K3(),!0}if(v){if(N2.add(n),I2.delete(n),j1=j1.filter((O1)=>O1!==n),p2.delete(n),n1(n),W[n]=255,Z1.showing(n)||Z1.requested()===n)Z1.update(null);h2(n,!0)}else N2.delete(n),I2.delete(n),W[n]=0,h2(n,!1);return P.needsUpdate=!0,H1(),X(),K3(),!0},clip(I,v,y){let n=Q.findIndex((C1)=>C1.id===I);if(n<0)return!1;if(B2=B2.filter((C1)=>C1.owner!==n||!v.includes(C1.box)),y)for(let C1 of v)B2.push({owner:n,box:C1});if(B2.length>8)console.warn("Too many clip boxes",B2.length);return B2.slice(0,8).forEach((C1,O1)=>{u.clipLo.value[O1].fromArray(C1.box,0),u.clipHi.value[O1].fromArray(C1.box,3),u.clipOwner.value[O1]=C1.owner}),u.clipCount.value=Math.min(8,B2.length),V2(n),H1(),X(),!0},pick(I){let v=I.intersectObjects([...K.values()].filter((y)=>y.visible).concat(Z1.meshes(),f1),!1);for(let y of v){let n=y.object.geometry.getAttribute("owner").getX(y.face.a);if((y.object===Z2||f1.includes(y.object))&&W[n])continue;return{id:Q[n].id,distance:y.distance}}}};return r8}function X6($,J,X,V,E){let Y=Math.ceil(2*V/1.5),H=J-V,B=X-V,D=new Float32Array(Y*Y).fill(-1e4),M=new Float32Array(Y*Y).fill(-1e4),L=new Float32Array(Y*Y).fill(1e4),Q=(W,P)=>[Math.floor((W-H)/1.5),Math.floor((P-B)/1.5)],N=(W,P,q,S,j,_)=>{let[A,z]=Q(W,P),[k,b]=Q(q,S);for(let w=Math.max(0,z);w<=Math.min(Y-1,b);w++)for(let i=Math.max(0,A);i<=Math.min(Y-1,k);i++){if(_&&!_(H+(i+0.5)*1.5,B+(w+0.5)*1.5))continue;let u=w*Y+i;if(j>D[u])D[u]=j}};for(let{position:W,owner:P,models:q}of $.meshes){let S=new Uint8Array(q.length);q.forEach((j,_)=>{if(E.has(j.id))S[_]=1});for(let j=0;j+8<W.length;j+=9){let _=W[j],A=W[j+2],z=W[j+3],k=W[j+5],b=W[j+6],w=W[j+8],i=Math.min(_,z,b),u=Math.max(_,z,b),a=Math.min(A,k,w),t=Math.max(A,k,w);if(u<H||i>H+Y*1.5||t<B||a>B+Y*1.5)continue;if(S[P[j/3]])continue;let p=(z-_)*(w-A)-(b-_)*(k-A);if(Math.abs(p)<0.0001)continue;let l=Math.max(W[j+1],W[j+4],W[j+7]);if(u-i<1.5&&t-a<1.5){N(i,a,u,t,l);continue}let c=Math.sign(p);N(i,a,u,t,l,(F,X1)=>c*((z-_)*(X1-A)-(F-_)*(k-A))>=-0.6&&c*((b-z)*(X1-k)-(F-z)*(w-k))>=-0.6&&c*((_-b)*(X1-w)-(F-b)*(A-w))>=-0.6)}}for(let{id:W,bounds:P}of $.boxes||[]){if(E.has(W))continue;let q=(P[3]-P[0])*0.08,S=(P[5]-P[2])*0.08;N(P[0]+q,P[2]+S,P[3]-q,P[5]-S,P[4])}for(let[W,P,q,S,j]of $.trees||[]){if(Math.abs(W-J)>V+j||Math.abs(P-X)>V+j)continue;let[_,A]=Q(W-j,P-j),[z,k]=Q(W+j,P+j);for(let b=Math.max(0,A);b<=Math.min(Y-1,k);b++)for(let w=Math.max(0,_);w<=Math.min(Y-1,z);w++){let i=H+(w+0.5)*1.5-W,u=B+(b+0.5)*1.5-P;if(i*i+u*u>j*j)continue;let a=b*Y+w;M[a]=Math.max(M[a],q),L[a]=Math.min(L[a],S)}}return{n:Y,x0:H,z0:B,solid:D,crown:M,crownLow:L}}function C3($,J,X,V,E=!0,Y=null){let H=Math.PI/180,B=Math.cos(V*H),D=[Math.sin(X*H)*B,Math.sin(V*H),Math.cos(X*H)*B],[M,L,Q,N,W,P]=J,q=Math.max(1,W-L),S=[],j=(p,l,c,F,X1,Q1)=>{let K1=p*D[0]+l*D[2];if(K1<0.12)return;for(let _1=0;_1<5;_1++)for(let[B1,Y1]of[[0,2],[0.3,1.2],[0.65,0.7]]){let x1=(_1+0.5)/5,F1=Math.min(1.5,q*0.3);S.push([c+(X1-c)*x1+p*0.6,L+F1+(q-F1)*B1*0.9,F+(Q1-F)*x1+l*0.6,K1*Y1])}};j(0,1,M,P,N,P),j(0,-1,M,Q,N,Q),j(1,0,N,Q,N,P),j(-1,0,M,Q,M,P);for(let p=0;p<3;p++)for(let l=0;l<3;l++)S.push([M+(N-M)*(p+0.5)/3,W+0.3,Q+(P-Q)*(l+0.5)/3,0.35]);if(Y)for(let p of[-3,0,3])for(let l of[1.2,3.5,Math.min(q,8)]){let c=Y[0]+D[2]*p+D[0]*0.8,F=Y[1]-D[0]*p+D[2]*0.8;S.push([c,L+l,F,3])}let{n:_,x0:A,z0:z,solid:k,crown:b,crownLow:w}=$,i=-1e4;for(let p=0;p<k.length;p++){if(k[p]>i)i=k[p];if(b[p]>i)i=b[p]}let u=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),a=0,t=0;for(let[p,l,c,F]of S){let X1=0;for(let Q1=u;;Q1+=u){let K1=p+D[0]*Q1,_1=l+D[1]*Q1,B1=c+D[2]*Q1;if(_1>i)break;let Y1=Math.floor((K1-A)/1.5),x1=Math.floor((B1-z)/1.5);if(Y1<0||x1<0||Y1>=_||x1>=_)break;let F1=x1*_+Y1;if(_1<k[F1]+2){X1=1;break}if(E&&_1<b[F1]&&_1>w[F1]){if(X1+=0.3,X1>=1){X1=1;break}}}a+=X1*F,t+=F}return t?a/t:0}var r3=35,a3=20,z0=14,k0=24;function Q6($,J,X,V,{turn:E=!0,maxPitch:Y=r3,turnLimit:H=45,trees:B=!0,entrance:D=null}={}){let M=E?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((N)=>Math.abs(N)<=H):[0],L=[V];for(let N=Math.ceil((V+1)/5)*5;N<=Y;N+=5)L.push(N);let Q={azimuth:X,pitch:V,hidden:C3($,J,X,V,B,D),cost:0};if(Q.cost=Q.hidden,Q.hidden<0.08)return Q;for(let N of M)for(let W of L){if(!N&&W===V)continue;let P=C3($,J,X+N,W,B,D),q=P+0.0045*Math.abs(N)+0.006*(W-V);if(q<Q.cost)Q={azimuth:X+N,pitch:W,hidden:P,cost:q}}return Q}function K6($,J,X,{entrance:V=null,aspect:E=1,free:Y=1,shift:H=0,low:B=0.22,extent:D=0,least:M=22,wall:L=0,roof:Q=1,over:N=Q}={}){let W=J*Math.PI/180,P=X*Math.PI/180,q=Math.sin(W),S=Math.cos(W),j=Math.cos(W),_=-Math.sin(W),A=($[0]+$[3])/2,z=($[2]+$[5])/2,k=($[3]-$[0])/2,b=($[5]-$[2])/2,w=A,i=z;if(V)[w,i]=V;else if(Math.max(k,b)>10.5){let $2=0.92*Math.min(Math.abs(q)>0.001?k/Math.abs(q):1e9,Math.abs(S)>0.001?b/Math.abs(S):1e9);w=A+q*$2,i=z+S*$2}let u=0,a=0,t=0;for(let $2 of[$[0],$[3]])for(let r1 of[$[2],$[5]])for(let q2 of[$[1],$[4]]){let e1=$2-w,H1=r1-i,g=e1*j+H1*_;u=Math.min(u,g),a=Math.max(a,g),t=Math.max(t,-(e1*q+H1*S)*Math.sin(P)+(q2-$[1])*Math.cos(P))}let l=1.08*Math.min(a-u,V?90:1e9)/Math.max(E,0.8),c=t/((0.47+B)*Y),F=D||Math.max(M,l,Math.min(c,1.5*Math.max(l,40)*Math.max(1,0.75/Y))),X1=(L||$[4]-$[1])*Math.cos(P),Q1=Math.max(0,t-X1),K1=H-B*Y,_1=($2)=>Math.max(0,(0.5-K1)*$2-X1)/$2,Y1=[(($2)=>Math.min(Q1/$2,_1($2)))(F),_1(F)];if(Y1[0]>N){if(F=Math.max(M,Math.min(F,X1/Math.max(0.05,0.5-K1-Q))),_1(F)>Q)K1=Math.min(H+0.08,0.5-Q-X1/F)}let x1=F*E,F1=Math.max(-x1/6,Math.min(x1/6,(u+a)/2)),R1=-K1*F/Math.max(0.2,Math.sin(P));return{target:[w-q*R1+j*F1,$[1],i-S*R1+_*F1],extent:F,entrance:[w,i],width:a-u,roof:[...Y1,_1(F)]}}import*as S2 from"three";var Y6={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},q3=48,Q3=0.9,t3=1.12,A7=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],B6=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],E7=[0.25,0.2,0.06,0.24,0.28,0.1],w0={...L1,bikeExtras:{value:1},bikeScale:{value:0.05}},O7=`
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
}`,F7=`
${K8}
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
}`;function C7(){let $=[],J=[],X=[],V=[];function E(W,P,q,S,j,_,A){let z=[W,P,q,S];for(let k of[0,1,2,0,2,3])$.push(...z[k]),J.push(...j),V.push(_),X.push(...A?A[k]:[0,0])}E([-Q3,0,0],[Q3,0,0],[Q3,t3,0],[-Q3,t3,0],[0,0,1],0,[[-Q3,0],[Q3,0],[Q3,t3],[-Q3,t3]]);let Y=0.31,H=1.01;E([Y-0.02,H,-0.28],[Y+0.02,H,-0.28],[Y+0.02,H,0.28],[Y-0.02,H,0.28],[0,1,0],1),E([Y+0.02,H-0.025,-0.28],[Y+0.02,H-0.025,0.28],[Y+0.02,H+0.005,0.28],[Y+0.02,H+0.005,-0.28],[1,0,0],1),E([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let B=0.47,D=0.79,M=0.8,L=0.99,Q=0.17;E([B,M,-Q],[D,M,-Q],[D,L,-Q],[B,L,-Q],[0,0,-1],3),E([D,M,Q],[B,M,Q],[B,L,Q],[D,L,Q],[0,0,1],3),E([D,M,-Q],[D,M,Q],[D,L,Q],[D,L,-Q],[1,0,0],3),E([B,M,Q],[B,M,-Q],[B,L,-Q],[B,L,Q],[-1,0,0],3),E([B,M,-Q],[B,M,Q],[D,M,Q],[D,M,-Q],[0,1,0],3);let N=new S2.InstancedBufferGeometry;return N.setAttribute("position",new S2.Float32BufferAttribute($,3)),N.setAttribute("normal",new S2.Float32BufferAttribute(J,3)),N.setAttribute("uv",new S2.Float32BufferAttribute(X,2)),N.setAttribute("part",new S2.Float32BufferAttribute(V,1)),N}function q7($,J){let X=[],V=[],E=[],Y=[0.3,0.72,0.74],H=[0.17,0.55,0.47];for(let[D,M,L,Q,N,W]of $){let P=-Q,q=L,S=J(D,M),A=(t,p,l)=>[D+L*t+P*p,S+l,M+Q*t+q*p],z=(t)=>2.3+0.55*Math.cos(Math.PI*t/W),k=(t,p,l,c)=>{let F=[p[0]-t[0],p[1]-t[1],p[2]-t[2]],X1=[l[0]-t[0],l[1]-t[1],l[2]-t[2]],Q1=[F[1]*X1[2]-F[2]*X1[1],F[2]*X1[0]-F[0]*X1[2],F[0]*X1[1]-F[1]*X1[0]],K1=Math.hypot(...Q1)||1;if(Q1[1]<0)Q1.forEach((_1,B1)=>Q1[B1]=-Q1[B1]);for(let _1 of[t,p,l])X.push(..._1),V.push(...c),E.push(Q1[0]/K1,Q1[1]/K1,Q1[2]/K1)},b=(t,p,l,c,F)=>{k(t,p,l,F),k(t,l,c,F)},w=N/2,i=6,u=[...Array(7)].map((t,p)=>-W/2+W*p/6);for(let t=0;t<6;t++){let[p,l]=[u[t],u[t+1]];b(A(-w,p,z(p)),A(w,p,z(p)),A(w,l,z(l)),A(-w,l,z(l)),Y)}let a=Math.max(2,Math.round(N/3.6));for(let t=0;t<=a;t++){let p=-w+0.15+(N-0.3)*t/a;for(let l of[-1,1]){let c=l*(W/2-0.25);b(A(p-0.045,c,0),A(p+0.045,c,0),A(p+0.045,c,z(c)),A(p-0.045,c,z(c)),H),b(A(p,c-0.045,0),A(p,c+0.045,0),A(p,c+0.045,z(c)),A(p,c-0.045,z(c)),H)}for(let l=0;l<6;l++){let[c,F]=[u[l],u[l+1]];b(A(p-0.04,c,z(c)-0.12),A(p+0.04,c,z(c)-0.12),A(p+0.04,F,z(F)-0.12),A(p-0.04,F,z(F)-0.12),H)}}for(let t of[-1,1]){let p=t*(W/2-0.25);b(A(-w,p,z(p)-0.2),A(w,p,z(p)-0.2),A(w,p,z(p)-0.02),A(-w,p,z(p)-0.02),H)}}let B=new S2.BufferGeometry;return B.setAttribute("position",new S2.Float32BufferAttribute(X,3)),B.setAttribute("color",new S2.Float32BufferAttribute(V,3)),B.setAttribute("normal",new S2.Float32BufferAttribute(E,3)),B.computeBoundingSphere(),B}var R7=()=>new S2.ShaderMaterial({uniforms:L1,vertexColors:!0,side:S2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${K8}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function e3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function H6($,J,X,V){let E=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Y=new S2.Group;Y.name="street-life",$.add(Y);let H=null,B=!1,D=null,M=null,L=null,Q=null,N=!1,W=null,P="",q=()=>E?null:Y6[s2.tier];function S(){if(B||H||!q())return;B=!0,fetch("art/environment/street-life.json").then((k)=>{if(!k.ok)throw Error("street-life");return k.json()}).then((k)=>{if(H=k,j(),W)z(...W)}).catch((k)=>{B=!1,console.warn("Street life",k)})}function j(){let k=[],b=[],w=[],i=[],u=[];for(let[c,F,X1,Q1,K1,_1,B1,Y1,x1]of H.rows){let F1=E7[_1]??0.25;for(let R1=0;R1<K1;R1++){let $2=e3(Y1*31.7+R1*7.13+c*0.01);if($2>B1)continue;let r1=e3($2*91.3+R1),q2=e3(r1*57.1+Y1),e1=c+X1*R1*H.pitch+(q2-0.5)*0.08,H1=F+Q1*R1*H.pitch,g=x1+(r1-0.5)*0.32+(q2<0.08?Math.PI:0),$1=(r1-0.5)*0.24,D1=e1+Math.cos(x1)*$1,T1=H1+Math.sin(x1)*$1;k.push(D1),b.push(T1),w.push(X(D1,T1)),i.push(g);let c1=e3(Y1*3.1+Math.floor(R1/6)*17.7),o1=c1<F1,e=o1?A7[Math.floor(c1/F1*3)%3]:B6[Math.floor(r1*B6.length*0.999)];u.push(Math.round(e[0]*255),Math.round(e[1]*255),Math.round(e[2]*255),o1||r1>0.62?255:0)}}D={px:Float32Array.from(k),pz:Float32Array.from(b),py:Float32Array.from(w),yaw:Float32Array.from(i),colour:Uint8Array.from(u),count:k.length},M=new Map;for(let c=0;c<D.count;c++){let F=Math.floor(D.px[c]/q3)+","+Math.floor(D.pz[c]/q3);if(!M.has(F))M.set(F,[]);M.get(F).push(c)}let a=C7(),t=Y6.high.count,p=new S2.InstancedBufferAttribute(new Float32Array(t*4),4),l=new S2.InstancedBufferAttribute(new Uint8Array(t*4),4,!0);if(p.setUsage(S2.DynamicDrawUsage),l.setUsage(S2.DynamicDrawUsage),a.setAttribute("iPose",p),a.setAttribute("iColor",l),a.instanceCount=0,L=new S2.Mesh(a,new S2.ShaderMaterial({uniforms:w0,vertexShader:O7,fragmentShader:F7,side:S2.DoubleSide})),L.frustumCulled=!1,L.visible=!1,Y.add(L),H.sheds.length)Q=new S2.Mesh(q7(H.sheds,X),R7()),Q.layers.enable(2),Y.add(Q);A()}function _(k){if(!H||N===k)return;N=k;for(let b of H.hide)for(let w of J)if(w.architecture?.replace(b,k))break}function A(){let k=q();if(Q)Q.visible=!!k;if(_(!!k),!k&&L)L.visible=!1;P="",V()}function z(k,b){W=[k.clone(),b];let w=q();if(!w){if(L?.visible)L.visible=!1,V();return}if(!H){S();return}let i=b/Math.max(320,innerHeight);if(w0.bikeScale.value=i,b>w.span||i>0.12){if(L.visible)L.visible=!1,V();return}w0.bikeExtras.value=w.extras&&b<260?1:0;let u=b*1.35+20,a=u*0.2,t=[Math.round(k.x/a),Math.round(k.z/a),Math.round(Math.log2(b)*4),w.count].join("/");if(t===P){if(!L.visible)L.visible=!0,V();return}P=t;let p=[],l=Math.floor((k.x-u)/q3),c=Math.floor((k.x+u)/q3),F=Math.floor((k.z-u)/q3),X1=Math.floor((k.z+u)/q3);for(let Y1=l;Y1<=c;Y1++)for(let x1=F;x1<=X1;x1++){let F1=M.get(Y1+","+x1);if(!F1)continue;for(let R1 of F1){let $2=Math.hypot(D.px[R1]-k.x,D.pz[R1]-k.z);if($2<u)p.push($2,R1)}}let Q1=[];for(let Y1=0;Y1<p.length;Y1+=2)Q1.push(Y1);if(Q1.length>w.count)Q1=Q1.sort((Y1,x1)=>p[Y1]-p[x1]).slice(0,w.count);let K1=L.geometry,_1=K1.attributes.iPose,B1=K1.attributes.iColor;Q1.forEach((Y1,x1)=>{let F1=p[Y1+1];_1.array.set([D.px[F1],D.py[F1],D.pz[F1],D.yaw[F1]],x1*4),B1.array.set(D.colour.subarray(F1*4,F1*4+4),x1*4)}),K1.instanceCount=Q1.length,_1.clearUpdateRanges(),B1.clearUpdateRanges(),_1.addUpdateRange(0,Q1.length*4),B1.addUpdateRange(0,Q1.length*4),_1.needsUpdate=B1.needsUpdate=!0,L.visible=Q1.length>0,V()}return B8(()=>{if(H)A();else S();if(W)z(...W)}),S(),{group:Y,update:z,stats:()=>({loaded:!!H,bikes:D?.count||0,shown:L?.visible?L.geometry.instanceCount:0,sheds:H?.sheds.length||0})}}async function d9($,J,X,V){let E=()=>$.isConnected,Y=(Z)=>$.querySelector("#"+Z),H=Y("orbit-status"),B=Y("view"),D=Y("view")?.querySelector(".sky-wash"),M=Y("orbit-canvas"),L=Y("place"),Q=s1.MathUtils.clamp,N=s1.MathUtils.degToRad,W=s1.MathUtils.radToDeg,P={clientWidth:0,clientHeight:0};function q(){P.clientWidth=B.clientWidth,P.clientHeight=B.clientHeight}q();let S=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,_=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((Z)=>[Z.id,Z])),A=new s1.Raycaster,z=new s1.Vector2,k;function b(Z){X?.(!1,Z)}let w=(Z)=>j8(Z,{tries:2,onRetry:(T,m)=>console.warn("Retrying map data",m,T?.message||T)}),i=y2("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:V8}),u=[S0("art/3d/",i),w(()=>W0()),y2("data/heritage-trees.json",{fetcher:V8}),y2("data/map-names.json",{fetcher:V8}),w(()=>W0("art/tsinghua/")),S0("art/tsinghua/",T3("catalog")),T3("places"),y2("art/environment/scene.json?v=20261203s",{fetcher:V8}),y2("art/environment/water-tiles.json",{fetcher:V8}),w(()=>q5())],a=0,[t,p,l,c,F,X1,Q1,K1,_1,B1]=await Promise.all(u.map((Z)=>Z.then((T)=>{return V?.(30+Math.round(36*++a/u.length),"正在载入地形与道路"),T})));Promise.all([t.geometry,X1.geometry]).then(X5);let Y1=t.catalog,x1=X1.catalog,F1=(Z,T)=>Z>=p.info.bounds[0]&&T>=p.info.bounds[1]&&Z<=p.info.bounds[2]&&T<=p.info.bounds[3],R1={...p,info:{...p.info,labels:[...p.info.labels,...F.info.labels]},height:(Z,T)=>F1(Z,T)?p.height(Z,T):F.height(Z,T),set:(Z,T)=>{p.set(Z,T),F.set(Z,T)}};for(let Z of Q1)if(!_.has(Z.id))_.set(Z.id,{...Z,campus:"thu"});for(let Z of c){let T=_.get(Z.id);_.set(Z.id,{...T,...Z,name:Z.guide?Z.name:T?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,T?.name].filter(Boolean))]})}D6(_),_.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let $2={...U6,...G6(Y1)};Y1.models=Y1.models.filter((Z)=>!$2[Z.id]);for(let Z of Object.keys($2))_.delete(Z);for(let[Z,T]of[[Y1,p],[x1,F]])for(let m of Z.models){let N1=T.info.offsets[m.id]??T.height(m.origin[0],m.origin[2]);m.origin[1]+=N1,m.bounds[1]+=N1,m.bounds[4]+=N1}try{k=await j8(()=>new s1.WebGLRenderer({canvas:M,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}V6(k.getContext());let r1=S&&new URLSearchParams(location.search).get("bake")==="1";if(r1)for(let Z of L3)Object.assign(T2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(r1)$0("high","override");k.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let q2=new s1.WebGLRenderTarget(1,1);K5((Z)=>{let T=k.getRenderTarget();k.setRenderTarget(q2);try{return k.compileAsync(Z,H1,e1)}finally{k.setRenderTarget(T)}});let e1=new s1.Scene;e1.background=new s1.Color(15197654);let H1=new s1.OrthographicCamera(-100,100,100,-100,0.1,1e4),g=new D0(H1,M);function $1(Z){g.mouseButtons.LEFT=Z?s1.MOUSE.ROTATE:s1.MOUSE.PAN,g.mouseButtons.RIGHT=s1.MOUSE.ROTATE,Y("pan-mode").setAttribute("aria-pressed",String(!Z)),Y("rotate-mode").setAttribute("aria-pressed",String(Z));let T=S?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",m=S?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";B.setAttribute("aria-label",(S?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?m:T+"。滚轮缩放。")),$.querySelector(".hint").textContent=T+"　/　滚轮缩放　/　点击建筑定位"}Y("pan-mode").onclick=()=>$1(!1),Y("rotate-mode").onclick=()=>$1(!0),$1(!1),g.minPolarAngle=N(25),g.maxPolarAngle=N(70),g.screenSpacePanning=!1,g.enableDamping=!1,g.rotateSpeed=0.65,g.zoomSpeed=1.05,g.zoomToCursor=!0;let D1=new Map([...Y1.models,...x1.models].map((Z)=>[Z.id,Z]));for(let Z of _.values()){let T=Z.members?.map((m)=>D1.get(m)).filter(Boolean);if(T?.length)Z.bounds=[0,1,2].map((m)=>Math.min(...T.map((N1)=>N1.bounds[m]))).concat([3,4,5].map((m)=>Math.max(...T.map((N1)=>N1.bounds[m]))))}for(let Z of Y1.models)if(!_.has(Z.id))_.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let T1=new Intl.Collator("zh-CN",{numeric:!0}),c1=new Set(j.places.map((Z)=>Z.id)),o1=new Map;for(let Z of[..._.values()].sort((T,m)=>T1.compare(T.name,m.name))){let T=c1.has(Z.id)?"校园地标":Z.district||"建筑";if(!o1.has(T)){let m=document.createElement("optgroup");m.label=T,o1.set(T,m)}o1.get(T).append(new Option(Z.name,Z.id))}if(o1.has("校园地标"))L.append(o1.get("校园地标"));for(let[Z,T]of o1)if(Z!=="校园地标")L.append(T);let e=!1,S1=null,f1=0,K,R,f="",d=!1,U,C,G,O,x,h,o=Y("place-card"),J1=(Z,T)=>[39.992-T/111034.48,116.304+Z/85403.82];function A1(Z){let T=_.get(Z),m=D1.get(Z);if(m)return[m.origin[0],m.origin[2]];if(T?.bounds)return[(T.bounds[0]+T.bounds[3])/2,(T.bounds[2]+T.bounds[5])/2];if(T?.point)return T.point;let N1=J2.anchor(T);return[N1.x,N1.z]}function q1(Z){let T=_.get(Z);if(!T){o.hidden=!0;return}let m=T.campus==="thu"||(T.district||"").startsWith("清华")?"清华大学":"北京大学",N1=c1.has(T.id)?"校园地标":T.district||"建筑";Y("place-kicker").textContent=N1.includes("清华")||N1.includes("北大")||N1==="校园地标"?N1+" · "+m:m+" · "+N1,Y("place-name").textContent=T.name;let M1=L6(T.name,T.aliases),z1=T.heightNote?"高度 "+T.heightNote:M1.length?"又称 "+M1.join(" · "):"",w1=Y("place-note");w1.textContent=z1,w1.hidden=!z1;let[R2,x2]=J1(...A1(Z));o.dataset.coords=R2.toFixed(5)+", "+x2.toFixed(5);let G2=Y("place-copy");G2.lastChild.textContent="复制坐标",G2.title=o.dataset.coords,o.hidden=!1}function G1(Z){if(Z===f&&o.hidden===!Z)return;if(f=Z,L.value=Z,q1(Z),Z)j1(Z)}function E1(){try{let Z=JSON.parse(localStorage.getItem("campus-recent-places-v1")||"[]");return Array.isArray(Z)?Z.filter((T)=>typeof T==="string"):[]}catch{return[]}}function j1(Z){try{localStorage.setItem("campus-recent-places-v1",JSON.stringify([Z,...E1().filter((T)=>T!==Z)].slice(0,5)))}catch{}}Y("place-close").onclick=()=>{G1(""),p2(),U1(),clearTimeout(R),R=setTimeout(V2,100)},Y("place-locate").onclick=()=>{if(f)Z1(f)},Y("place-sun").onclick=()=>{let Z=Y("env-button");if(Z.getAttribute("aria-expanded")!=="true")Z.click()},Y("place-copy").onclick=async()=>{let Z=Y("place-copy"),T=Z.lastChild;try{await navigator.clipboard.writeText(o.dataset.coords),T.textContent="已复制"}catch{T.textContent=o.dataset.coords}clearTimeout(Z._reset),Z._reset=setTimeout(()=>{T.textContent="复制坐标"},1800)},new ResizeObserver(()=>{$.style.setProperty("--place-card-h",(o.hidden?0:o.offsetHeight)+"px")}).observe(o);let p1=new s1.Group;e1.add(p1);let V1=s0(k),k1=R0(e1,[...p.info.trees,...F.info.trees,...K1.extraTrees||[],...K1.streetTrees||[],...K1.avenueTrees||[]],U1,R1.height,K1.forms,()=>P1.invalidate(),s2.tier==="low"?new Set(K1.streetTrees||[]):new Set,K1.hedges||[]),P1=D5(e1,k,k1,K1,R1.height,U1,()=>{clearTimeout(R),R=setTimeout(V2,180)},Y,E),h1={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>O?.top(Z)},J2=T5(_,D1,c1,R1,Z1,Y("pins"),M),i1=()=>200/H1.zoom,N2=d0(k,_1,U1),B2=M6({onLost(){if(delete M.dataset.ready,cancelAnimationFrame(f1),f1=0,N2.stop(),s2.source!=="override"){let Z=L3.indexOf(s2.tier);if(Z>0)$0(L3[Z-1],"recovery")}b("context")},onRestored(){delete M.dataset.ready,V1.invalidate(),P1.invalidate(),U1()},onGiveUp:()=>b("graphics")});if(r1)window.__bake={look:(Z,T,m)=>H2(new s1.Vector3(Z,0,T),45,30,m),ready:()=>d&&Boolean(M.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:k,scene:e1,camera:H1,controls:g,env:P1,frames:V1,drawScene:(Z)=>b2(Z),render:()=>L2(),motion:(Z)=>{W2=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>V1.invalidate(),!0);function b2(Z){let T=i1(),m=T>900,{farDetail:N1}=T2(),M1=m&&(N1===0||T>1500&&N1<2),z1=!M1?1:N1===0&&T>1500?4:2;p.merge(m,z1),F.merge(m,z1),k1.coarse(M1),G?.setWide(m),h?.setWide(m),U?.setWide(m),C?.setWide(m),P1.focus(g.target,H1);let w1=T>=350;if(w1)U?.shadowPass(!0),C?.shadowPass(!0);try{P1.renderShadow(V1.damageDraw)}finally{if(w1)U?.shadowPass(!1),C?.shadowPass(!1)}k.render(e1,Z)}function i2(){if(d&&e&&E()&&!f1)f1=requestAnimationFrame(L2)}let Z2=0,H8=[...$.querySelectorAll(".brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card")],r2=new Uint8Array(4096);function I1(){let Z=k.getContext();if(!Z||k.getRenderTarget())return;let T=M.getBoundingClientRect(),m=k.getPixelRatio();for(let N1 of H8){let M1=N1.getBoundingClientRect();if(!M1.width||M1.bottom<T.top||M1.top>T.bottom||M1.right<T.left||M1.left>T.right)continue;let z1=Math.min(32,Math.max(1,Math.round(M1.width*m))),w1=Math.min(32,Math.max(1,Math.round(M1.height*m))),R2=Math.round((M1.left-T.left+M1.width/2)*m-z1/2),x2=Math.round((T.bottom-M1.bottom+M1.height/2)*m-w1/2);try{Z.readPixels(Math.max(0,R2),Math.max(0,x2),z1,w1,Z.RGBA,Z.UNSIGNED_BYTE,r2)}catch{return}let G2=0,U2=0,Y2=0;for(let G8=0;G8<z1*w1*4;G8+=16){let v8=(r2[G8]*0.299+r2[G8+1]*0.587+r2[G8+2]*0.114)/255;G2+=v8,U2+=v8*v8,Y2++}let $8=G2/Y2,Q8=Math.sqrt(Math.max(0,U2/Y2-$8*$8)),n2=$8<0.64&&($8>0.1||Q8>0.06);if(window.__orbit)(window.__orbit.chrome??={})[N1.className.split(" ")[0]]={mean:+$8.toFixed(3),sd:+Q8.toFixed(3),dense:n2};if(N1.dataset.backdrop==="dense"!==n2)if(n2)N1.dataset.backdrop="dense";else delete N1.dataset.backdrop}}function U1(){V1.invalidate(),i2()}U1.damage=(Z)=>{V1.damage(Z),i2()};function L2(){if(f1=0,!E())return;if(!B2.canDraw(k.getContext()))return;let Z=p.thematic,T=T2(),m=d&&!r1&&s2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&i1()<850&&N2.eligible(H1)?1-s1.MathUtils.smoothstep(i1(),600,850):0,N1=V1.capture(H1,(G2)=>{R1.set("waterMask",!0),L1.envHeightMask.value=1;try{b2(G2)}finally{R1.set("waterMask",!1),L1.envHeightMask.value=0}},1,T.msaa,m>0?N2.reach(H1):0),M1=performance.now();if(N2.present(H1,N1,m),h1.center=g.target,J2.render(H1,B,i1(),f,h1),!W2&&M1-Z2>280)Z2=M1,I1();if(!M.dataset.ready)M.dataset.ready="true",H.textContent="",X?.(!0),Q5();if(h1.coordinates){let{x:G2,z:U2}=g.target,[Y2,$8,Q8,n2]=F.info.bounds,G8=G2>=Y2&&G2<=Q8&&U2>=$8&&U2<=n2;Y("ground-readout").textContent=(116.304+G2/85403.82).toFixed(5)+"° E　"+(39.992-U2/111034.48).toFixed(5)+"° N"+(G8?"　地形约 "+(R1.height(G2,U2)+R1.info.datum).toFixed(1)+" m":"")}let z1=W(g.getAzimuthalAngle()),w1=90-W(g.getPolarAngle()),R2=W(Math.atan2(Math.sin(N(z1)),Math.sin(N(w1))*Math.cos(N(z1))));Y("north").style.transform="rotate("+R2+"deg)";{let G2=Y("angle"),U2=Math.round(w1)+"°";if(G2.value!==U2)G2.value=U2,G2.setAttribute("aria-label","俯角 "+U2),G2.title="俯角 "+U2+"（视线与地面的夹角）"}let x2=S?"":(0.12+0.88*s1.MathUtils.smoothstep(i1(),220,1500)).toFixed(2);if(D&&D.style.opacity!==x2)D.style.opacity=x2;M.dataset.azimuth=z1.toFixed(2),M.dataset.pitch=w1.toFixed(2),M.dataset.span=i1().toFixed(2)}let W2=!1,h2;function Z8(){if(!d||!e||!E()||K)return;K=setTimeout(()=>{if(K=0,!E())return;H1.updateMatrixWorld();let Z=i1()/Math.max(1,P.clientHeight),T=(P.clientWidth+P.clientHeight)*Z;for(let m of[p,F])m.detail(Z,g.target,T);G?.detail(Z),U?.update(H1,P,i1(),f),C?.update(H1,P,i1(),f),O?.update(H1,P,i1()),k1.update(g.target,i1(),{azimuth:g.getAzimuthalAngle(),pitch:Math.PI/2-g.getPolarAngle(),aspect:H1.right/H1.top}),x?.update(g.target,i1())},W2?150:85)}function V2(){if(!E())return;let Z=new URLSearchParams;if(P1.write(Z),f)Z.set("place",f);if(s2.source==="override")Z.set("quality",s2.tier);Z.set("at",[g.target.x,g.target.y,g.target.z].map((m)=>m.toFixed(1)).join(",")),Z.set("orbit",[W(g.getAzimuthalAngle()),90-W(g.getPolarAngle()),i1()].map((m)=>m.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let T=Y("pixel-link");if(T.setAttribute("data-camera-link",""),T.href="index.html?pixel=1#"+Z,Y("atlas-link").href="pixel.html#"+Z,S)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function p2(){if(S1)S1=null,k1.cut(null)}function k2(){if(S1&&(f!==S1.id||i1()>320||Math.hypot(g.target.x-S1.tx,g.target.z-S1.tz)>45))p2();n0(H1,g,F.info.bounds),i2(),Z8(),clearTimeout(R),R=setTimeout(V2,220)}g.addEventListener("change",k2);function H2(Z,T,m,N1,M1=20){g.maxPolarAngle=N(90-M1);let z1=N(S?45:T),w1=N(S?30:Q(m,M1,65)),R2=3600;g.target.copy(Z),H1.position.set(Z.x+R2*Math.sin(z1)*Math.cos(w1),Z.y+R2*Math.sin(w1),Z.z+R2*Math.cos(z1)*Math.cos(w1)),H1.zoom=Q(200/N1,g.minZoom,g.maxZoom),H1.updateProjectionMatrix(),g.update(),k2()}let I2=new s1.Vector2;function d2(){if(!E())return;let{clientWidth:Z,clientHeight:T}=P,m=Z/T;H1.left=-100*m,H1.right=100*m,H1.top=100,H1.bottom=-100,g.minZoom=200/Math.max(5700,6000/m),g.maxZoom=50;let N1=T2(),M1=S?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,N1.maxDpr,Math.sqrt(N1.pixelBudget/(Z*T)));M.style.imageRendering=S?"pixelated":"auto";let z1=k.getSize(I2);if(k.getPixelRatio()!==M1||z1.x!==Z||z1.y!==T)k.setPixelRatio(M1),k.setSize(Z,T,!1);V1.invalidate(),H1.updateProjectionMatrix(),k2()}g.addEventListener("start",()=>{if(clearTimeout(h2),W2)return;W2=!0,$.classList.add("manipulating"),O?.motion(!0),U?.motion(!0),C?.motion(!0),k1.motion?.(!0),P1.motion(!0)}),g.addEventListener("end",()=>{clearTimeout(h2),h2=setTimeout(()=>{if(W2=!1,$.classList.remove("manipulating"),O?.motion(!1),U?.motion(!1),C?.motion(!1),k1.motion?.(!1),P1.motion(!1),!E())return;Z8(),i2()},360)});let D2=null,q8=null,w2=null,_8=()=>{return D2??=[...p.info.trees,...F.info.trees,...K1.extraTrees||[],...K1.streetTrees||[],...K1.avenueTrees||[]].map(([,Z,T,m])=>{let N1=R1.height(Z,T);return[Z,T,N1+8.3*m,N1+2.6*m,3.4*m]}),q8??=e8.flatMap((Z)=>Z.replaces.map((T)=>D1.get(T)).filter(Boolean).map((T)=>({id:T.id,bounds:T.bounds}))),{boxes:q8,trees:D2}},R8=null,v2=null;function l2(Z){if(R8)return R8[Z]||null;v2??=y2("data/building-fronts.json").then((T)=>{if(R8=T,w2&&f===w2.id&&w2.view?.equals(H1.position)&&H1.zoom===w2.zoom)Z1(w2.id)},()=>{R8={}});return}function r(Z,T,m){if(!T||B.clientWidth>=B.clientHeight)return{};if(Z)return Z.roof?{roof:Z.roof,over:0,...Z.near?{least:Z.near}:{}}:{};return m<=k0+1?{roof:0.25,over:0.2}:{}}function Z1(Z){if(Z==="thu/avenue"){a2("avenue");return}let T=_.get(Z),m=T?.bounds?T.members.map((I8)=>D1.get(I8)).filter(Boolean):null,N1=D1.get(Z)||(m?{bounds:T.bounds}:null);if(!T)return;G1(Z),w2=null,p2();let M1=e8.find((I8)=>I8.place===Z&&I8.at),z1,w1;if(N1)w1=N1.bounds,z1=m?new s1.Vector3((w1[0]+w1[3])/2,w1[1],(w1[2]+w1[5])/2):new s1.Vector3(...N1.origin);else if(M1){let[I8,g8]=M1.at,c8=R1.height(I8,g8),O8=M1.radius;z1=new s1.Vector3(I8,c8+1,g8),w1=[I8-O8*0.7,c8,g8-O8*0.7,I8+O8*0.7,c8+Math.max(3,Math.min(10,O8*0.6)),g8+O8*0.7]}else z1=J2.anchor(T),w1=[z1.x-3,z1.y-0.5,z1.z-3,z1.x+3,z1.y+3,z1.z+3];let R2=Math.max(0.95,B.clientWidth/B.clientHeight),x2=Math.hypot(w1[3]-w1[0],w1[5]-w1[2]),G2=w1[4]-w1[1],U2=Math.max(22,1.24*x2/R2,1.2*(x2*0.48+G2*0.85));if(!N1&&!M1)U2=Z==="relation/21716245"?320:135;let Y2=O0(Z)||(m?.length?O0(m[0].id):null);if(Y2?.phone&&B.clientWidth<B.clientHeight)Y2={...Y2,...Y2.phone};let $8=!Y2&&N1&&!m?l2(Z):null,Q8=Y2?Y2.azimuth:$8?$8[2]:N1||M1?0:W(g.getAzimuthalAngle()),n2=Y2?Y2.tilt:N1||M1?k0:Math.min(45,90-W(g.getPolarAngle())),G8=Y2?.look||Y2?.front||($8?$8.slice(0,2):null);if(Y2)U2=Math.max(U2,30);if(Y2?.extent)U2=Y2.extent;let v8=z1;if((N1||M1)&&!S){let I8=[U?.surfaces(),C?.surfaces()].filter(Boolean);w2=I8.length<2||$8===void 0?{id:Z}:null;let g8=X6({meshes:I8,..._8()},(w1[0]+w1[3])/2,(w1[2]+w1[5])/2,Math.min(260,Math.max(90,U2*1.6)),new Set([Z,...(m||[]).map((d8)=>d8.id)])),c8=!!(Y2||$8);if(!c8&&N1)Q8=(w1[3]-w1[0]>=w1[5]-w1[2]?[0,180]:[-90,90]).map((f8)=>[f8,C3(g8,w1,f8,n2,!1)+(f8===0||f8===-90?0:0.04)]).sort((f8,G3)=>f8[1]-G3[1])[0][0];let O8=Y2?.tilt<a3,a8=O8?{azimuth:Q8,pitch:Math.max(z0,n2)}:Q6(g8,w1,Q8,Q(n2,a3,r3),{turn:!0,maxPitch:r3,turnLimit:Y2?30:c8?45:90,trees:!c8,entrance:G8});if(Math.abs(a8.azimuth-Q8)>20)G8=null;Q8=a8.azimuth,n2=a8.pitch;let T8=M2(),W8=K6(w1,Q8,n2,{entrance:G8,aspect:B.clientWidth/B.clientHeight,free:T8.free,shift:(T8.bottom-T8.top)/2/T8.height,extent:Y2?.extent||0,least:Y2?30:22,low:Y2?.low,wall:Y2?.wall,...r(Y2,N1&&!m,n2)});if(window.__orbit)window.__orbit.focus={id:Z,azimuth:Q8,pitch:n2,...W8};U2=W8.extent,v8=new s1.Vector3(...W8.target);let M3=Y2?.look?Y2.front:W8.entrance;h1.focusPin=Y2?.front?{id:Z,pt:new s1.Vector3(M3[0],w1[4]+1.3,M3[1])}:null;let R3=C3(g8,w1,Q8,n2,!0,W8.entrance);if(O8||R3-C3(g8,w1,Q8,n2,!1,W8.entrance)>0.05){let d8=N(Q8);S1={id:Z,x:W8.entrance[0],z:W8.entrance[1],dx:Math.sin(d8),dz:Math.cos(d8),r:O8?Q(0.45*W8.extent*B.clientWidth/B.clientHeight,4,40):Q(0.3*W8.width,4,14),tx:W8.target[0],tz:W8.target[2],...O8?{back:6}:{},length:Q((O8?20:16)/Math.tan(N(n2)),25,O8?80:60)},k1.cut(S1)}}if(H2(v8,Q8,n2,U2,Math.min(a3,n2)),w2)w2.view=H1.position.clone(),w2.zoom=H1.zoom}let n1=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],l1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],a1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],X2=()=>B.clientWidth<B.clientHeight||B.clientHeight<600;function M2(){let Z=B.getBoundingClientRect(),T=0,m=0;for(let N1 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let M1=N1.getBoundingClientRect();if(!M1.height||M1.bottom<Z.top||M1.top>Z.bottom)continue;if((M1.top+M1.bottom)/2-Z.top<Z.height/2){if(!N1.matches(".location")||X2()&&M1.width>0.35*Z.width)T=Math.max(T,M1.bottom-Z.top)}else m=Math.max(m,Z.bottom-M1.top)}if(!o.hidden){let N1=o.getBoundingClientRect(),M1=parseFloat(getComputedStyle(o).translate.split(" ")[1])||0;if(N1.height&&N1.width>0.5*Z.width)m=Math.max(m,Z.bottom-(N1.top-M1)+10)}return{height:Z.height,top:T,bottom:m,free:Q((Z.height-T-m)/Z.height,0.45,1)}}function C2(Z,{pitch:T,from:m,to:N1,prefer:M1,side:z1,cost:w1,depth:R2=1.06}){let x2=B.clientWidth/B.clientHeight,G2=N(T),U2=null,{height:Y2,top:$8,bottom:Q8,free:n2}=M2();for(let a8=m;a8<=N1;a8+=5){let T8=N(a8),W8=[Math.sin(T8)*Math.cos(G2),Math.sin(G2),Math.cos(T8)*Math.cos(G2)],M3=[Math.cos(T8),-Math.sin(T8)],R3=[W8[1]*-Math.sin(T8),W8[2]*Math.cos(T8)-W8[0]*-Math.sin(T8),-W8[1]*Math.cos(T8)],d8=1/0,f8=-1/0,G3=1/0,z3=-1/0;for(let[b0,v0]of Z){let f0=b0*M3[0]+v0*M3[1],y0=b0*R3[0]+v0*R3[2];d8=Math.min(d8,f0),f8=Math.max(f8,f0),G3=Math.min(G3,y0),z3=Math.max(z3,y0)}let g0=Math.max((z3-G3)*R2/n2,(f8-d8)*z1/x2),x0=g0*(1+w1*Math.abs(a8-M1));if(!U2||x0<U2.cost)U2={a:a8,cost:x0,extent:g0,cx:(d8+f8)/2,cy:(G3+z3)/2,xs:M3,up:R3}}let{xs:G8,up:v8,cx:I8}=U2,g8=U2.cy+($8-Q8)/2/Y2*U2.extent,c8=G8[0]*v8[2]-G8[1]*v8[0],O8=new s1.Vector3((I8*v8[2]-G8[1]*g8)/c8,0,(G8[0]*g8-I8*v8[0])/c8);H2(O8,U2.a,T,U2.extent)}function P2(){if(G1(""),X2()){C2([...l1,...a1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=B.clientWidth/B.clientHeight;C2(n1,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function X8(){let Z=new URLSearchParams(location.hash.slice(1)),T=$2[Z.get("place")]||Z.get("place"),m=W6(location.hash);if(m)$0(m,"override"),s2.source="override";if(Z.get("detail")==="lean"||Z.get("detail")==="full")N6(Z.get("detail")==="lean");P1.restore(Z);let N1=Z.get("at")?.split(",").map(Number),M1=Z.get("orbit")?.split(",").map(Number);if(N1?.length===3&&M1?.length===3&&[...N1,...M1].every(Number.isFinite)&&M1[2]>0){G1(_.has(T)?T:""),H2(new s1.Vector3(Q(N1[0],F.info.bounds[0],F.info.bounds[2]),Q(N1[1],-10,100),Q(N1[2],F.info.bounds[1],F.info.bounds[3])),M1[0],M1[1],M1[2],Q(M1[1],z0,20));return}if(Z.get("view")==="avenue"){a2("avenue");return}if(Z.get("view")==="thu"){a2("thu");return}if(Z.get("view")==="pku"){a2("pku");return}if(Z.get("view")==="all"){P2();return}if(_.has(T)){Z1(T);return}P2()}function a2(Z){if(G1(""),Z==="all"){P2();return}if(Z==="avenue"){H2(new s1.Vector3(575,0,-950),0,64,Math.max(3470,850*B.clientHeight/B.clientWidth));return}if(X2()){let T=B.clientWidth<B.clientHeight;if(Z==="thu")C2(a1,{pitch:55,from:-25,to:25,prefer:10,side:T?0.92:1.06,cost:0.002});else C2(l1,{pitch:T?60:55,from:-10,to:40,prefer:20,side:T?0.8:1.1,cost:0.002});return}if(Z==="thu")H2(new s1.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*B.clientHeight/B.clientWidth));else H2(new s1.Vector3(-130,0,0),38,53,Math.max(1680,2540*B.clientHeight/B.clientWidth))}Y("campus-view").onchange=(Z)=>{a2(Z.target.value),Z.target.value=""},p.onChange(U1),F.onChange(U1),e1.add(p.mesh,F.mesh);let N8=0;function P8(){if(N8++,V?.(N8===2?96:85,N8===2?"正在绘制首帧":"正在组装校园建筑"),N8===2){if(P1.invalidate(),d=!0,w2&&f===w2.id&&w2.view?.equals(H1.position)&&H1.zoom===w2.zoom)Z1(w2.id)}Z8(),U1()}if(U=j0(p1,t,U1,P8,b,p.thematic,"art/3d/",E,(Z)=>_.get(Z)?.name),C=j0(p1,X1,U1,P8,b,F.thematic,"art/tsinghua/",E,(Z)=>_.get(Z)?.name),O=i5(p1,[{campus:"pku",models:Y1.models,architecture:U},{campus:"thu",models:x1.models,architecture:C}],R1.height,U1,()=>P1.recast()),x=H6(e1,[{campus:"pku",architecture:U},{campus:"thu",architecture:C}],R1.height,U1),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:U,thuArchitecture:C,landmarks:O,streetLife:x,scene:e1,camera:H1};G=R5(e1,p,U1,R1.height,B1);let t2=H5();h=N5(e1,F,t2,U1),Promise.allSettled([B1.heavy,t2,k1.loaded]).then(Z5);let A8,c2=new Promise((Z)=>{A8=Z});Promise.all([w3,c2]).then(()=>{let Z=[U,C].filter((T)=>T.inView(H1)).map((T)=>T.requestAppearance());return Promise.allSettled(Z)}).then($5),V?.(74,"正在组装校园建筑");{let Z=new s1.WebGLRenderTarget(1,1);k.setRenderTarget(Z),k.compileAsync(e1,H1).catch(()=>{}).finally(()=>Z.dispose()),k.setRenderTarget(null)}let k8=Y("zone-legend"),i8=Y("zone-list"),K3=[[p,G.data.districts],[F,F.info.districts]].flatMap(([Z,T])=>T.map((m,N1)=>{let M1=[1,3,5].map((w1)=>parseInt(m.color.slice(w1,w1+2),16)/255);Z.thematic.zoneColors.value[N1].set(...M1);let z1=document.createElement("button");return z1.type="button",z1.textContent=m.name,z1.style.setProperty("--zone",m.color),i8.append(z1),z1.setAttribute("aria-pressed","false"),z1.onclick=()=>{i8.querySelectorAll("button").forEach((Y2)=>Y2.setAttribute("aria-pressed",String(Y2===z1))),p.set("activeZone",-1),F.set("activeZone",-1),Z.set("activeZone",N1+1),G1("");let[w1,R2,x2,G2]=m.bounds,U2=new s1.Vector3((w1+x2)/2,R1.height(...m.center),(R2+G2)/2);H2(U2,0,64,Math.max((x2-w1)*B.clientHeight/B.clientWidth,G2-R2)*1.28+35)},{name:m.name,pt:new s1.Vector3(m.center[0],R1.height(...m.center)+2,m.center[1])}}));function r8(){R1.set("activeZone",0),i8.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),P2()}Y("drive-arrows").onchange=(Z)=>{G.guide.visible=Z.target.checked,h.guide.visible=Z.target.checked,U1()},Y("zone-all").onclick=r8,Y("districts").onchange=(Z)=>{let T=Z.target.checked;if(k8.hidden=!T,R1.set("districtView",T),h1.zones=T?K3:null,T)r8();t1(),U1()};let I=new s1.BufferGeometry,v=[];for(let[Z,T]of l.points)v.push(Z,R1.height(Z,T)+0.15,T);I.setAttribute("position",new s1.Float32BufferAttribute(v,3));let y=new s1.Points(I,new s1.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));y.visible=!1,y.renderOrder=3,e1.add(y),new ResizeObserver(()=>{q(),d2()}).observe(B),B8(()=>{d2(),Z8(),U1()});function n(Z,T=0){H2(g.target.clone(),W(g.getAzimuthalAngle())+Z,90-W(g.getPolarAngle())+T,i1(),90-W(g.maxPolarAngle))}function C1(Z){H1.zoom=Q(H1.zoom*Z,g.minZoom,g.maxZoom),H1.updateProjectionMatrix(),g.update(),k2()}L.onchange=()=>{let Z=L.value;if(Y("find-place").value)Y("find-place").value="",o2();Z?Z1(Z):P2()},Y("fit").onclick=P2,Y("north").onclick=()=>n(-W(g.getAzimuthalAngle())),Y("plus").onclick=()=>C1(1.35),Y("minus").onclick=()=>C1(0.7407407407407407),Y("turn-left").onclick=()=>n(-45),Y("turn-right").onclick=()=>n(45);let O1=Y("map-layers"),b1=Y("layers-button"),K2;function y1(Z){if(v3(O1,b1,Z),!Z)return;let T=_.get(f),m=Y("place-evidence");if(m.replaceChildren(),!T?.source)return;K2??=fetch("data/appearance-references.json").then((N1)=>{if(!N1.ok)throw Error(N1.status);return N1.json()}).catch(()=>{return K2=null,{}}),K2.then((N1)=>{let M1=N1[T.id];if(!M1||f!==T.id||O1.hidden||!m.isConnected)return;let z1=document.createElement("p");if(z1.textContent=M1.note+" ",M1.url){let w1=document.createElement("a");w1.href=M1.url,w1.target="_blank",w1.rel="noreferrer",w1.textContent="复核资料",z1.append(w1)}m.querySelector("[data-appearance]")?.remove(),z1.dataset.appearance="",m.append(z1)}),m.append(document.createTextNode(T.name+(T.heightNote?" · "+T.heightNote:"")+"。"+(T.formNote||"")+" "));for(let[N1,M1]of[[T.source,"位置来源"],[T.guide,T.heightNote?"标高依据":"校方导览"],[T.formSource,"立面资料"]]){if(!N1||!/^https?:/.test(N1))continue;let z1=document.createElement("a");z1.href=N1,z1.target="_blank",z1.rel="noreferrer",z1.textContent=M1,m.append(z1," ")}}b1.onclick=()=>y1(b1.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!O1.hidden&&!O1.contains(Z.target)&&!b1.contains(Z.target)&&!(b3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))y1(!1)}),b1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")y1(!1)}),O1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")y1(!1),b1.focus()});function t1(){let Z=Number(Y("basemap").value),T=Z===0,m=T&&!h1.contours;Y("terrain-note").hidden=!h1.contours,h1.flat=!m,P1.physical(m&&!Y("districts").checked&&!O1.querySelector("[data-layer=canopyHeights]").checked&&!O1.querySelector("[data-layer=compareWater]").checked),R1.set("baseline",Z),p1.visible=m;let N1=O1.querySelector("[data-layer=roads]").checked;if(G.roads.visible=T&&N1,h.roads.visible=m&&N1,G.sports.visible=T,h.sports.visible=m,k1.group.visible=m&&Y("trees").checked,Y("trees").disabled=!m,Y("outline-control").hidden=T,Y("baseline-credit").hidden=T,Y("raster-credit").hidden=T,Y("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)Y("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)Y("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";U1()}Y("source-photo").addEventListener("click",()=>{let{x:Z,z:T}=g.target,m=Math.max(55,Math.min(650,i1()*0.54)),N1=[116.304+(Z-m)/85403.82,39.992-(T+m)/111034.48,116.304+(Z+m)/85403.82,39.992-(T-m)/111034.48],M1=new URLSearchParams({bbox:N1.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Y("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+M1}),Y("imagery-link").addEventListener("click",()=>{let{x:Z,z:T}=g.target,m=new URL("https://www.arcgis.com/apps/mapviewer/index.html");m.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-T/111034.48].map((N1)=>N1.toFixed(6)).join(","),level:"18"}),Y("imagery-link").href=m.href}),Y("basemap").onchange=t1,Y("outlines").onchange=(Z)=>{R1.set("outlines",Z.target.checked),U1()},Y("trees").onchange=t1,Y("name-density").onchange=(Z)=>{h1.density=Z.target.value,U1()},Y("history-trees").onchange=(Z)=>{y.visible=Z.target.checked,Y("history-legend").hidden=!y.visible,U1()},Y("coordinates").onchange=(Z)=>{h1.coordinates=Z.target.checked,Y("ground-readout").hidden=!Z.target.checked,Y("map-centre").hidden=!Z.target.checked,U1()},Y("laser-points").onchange=(Z)=>{h1.laser=Z.target.checked,U1()};for(let Z of O1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let T=Z.dataset.layer;if(R1.set(T,Z.checked),T==="roads")G.roads.visible=Z.checked&&Number(Y("basemap").value)===0,h.roads.visible=G.roads.visible&&!h1.contours;if(T==="contours")h1.contours=Z.checked,Y("height-legend").hidden=!Z.checked,t1();if(T==="canopyHeights"||T==="compareWater")t1();if(T==="canopyHeights")Y("canopy-legend").hidden=!Z.checked;if(T==="compareWater")Y("water-legend").hidden=!Z.checked;U1()};Y("contour-step").onchange=(Z)=>{h1.interval=Number(Z.target.value),R1.set("interval",h1.interval),O1.querySelector("[data-layer=contours]").checked=!0,R1.set("contours",!0),h1.contours=!0,Y("height-legend").hidden=!1,t1(),U1()};let Q2=Y("find-place"),A2=[...L.options].filter((Z)=>Z.value),E2=new Map(A2.map((Z)=>[Z.value,Z])),h8=(Z)=>!!e8.find((T)=>T.place===Z||T.replaces.includes(Z)||T.clip?.model===Z)||!!_.get(Z)?.members?.some((T)=>e8.some((m)=>m.replaces.includes(T))),$3=I6(A2.map((Z)=>_.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:h8,featured:(Z)=>c1.has(Z.id)||!!Z.major,locate:(Z)=>{let T=D1.get(Z.id),m=T?T.origin:J2.anchor(Z);return T?[m[0],m[2]]:[m.x,m.z]}}),u2=(Z,T,m)=>{let N1=!1;for(let M1=0,z1=Z.length-1;M1<Z.length;z1=M1++){let[w1,R2]=Z[M1],[x2,G2]=Z[z1];if(R2>m!==G2>m&&T<(x2-w1)*(m-R2)/(G2-R2)+w1)N1=!N1}return N1},w8=()=>{let{x:Z,z:T}=g.target;return{campus:u2(a1,Z,T)?"thu":"pku",at:[Z,T]}},E8={thu:"清华",pku:"北大"},p8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),g2=Y("place-matches"),J3=new Map(A2.map((Z)=>[Z,Z.parentElement])),v1=!1;function _2(Z){if(!Z)return;if(Q2.value="",g2.hidden=!0,o2(),Z1(Z.value),Q2.blur(),g2.contains(document.activeElement))B.focus({preventScroll:!0})}function o2(){let Z=Q2.value.trim().toLowerCase(),T=w8(),m=Z?$3(Z,T).map((M1)=>E2.get(M1.id)):A2,N1=Z?[]:E1().map((M1)=>E2.get(M1)).filter(Boolean);if(!g2.hidden)g2.hidden=!Z&&!N1.length;if((Z||N1.length)&&document.activeElement===Q2){g2.replaceChildren();let M1=new Map;if(!Z)M1.set("最近",N1);for(let z1 of Z?m.slice(0,8):[]){let w1=_.get(z1.value)?.campus==="thu"?"thu":"pku",R2=J3.get(z1).label,x2=w1===T.campus||R2.includes(E8[w1])?R2:R2+" · "+E8[w1];if(!M1.has(x2))M1.set(x2,[]);M1.get(x2).push(z1)}for(let[z1,w1]of M1){let R2=document.createElement("div");R2.className="match-section",R2.setAttribute("role","presentation"),R2.textContent=z1,g2.append(R2);for(let x2 of w1){let G2=document.createElement("button");G2.type="button",G2.title=x2.textContent,G2.setAttribute("aria-label",x2.textContent+"，"+z1);let U2=document.createElement("i"),Y2=document.createElement("span"),$8=document.createElement("b");U2.className="match-glyph",U2.setAttribute("aria-hidden","true"),U2.innerHTML=l0(x2.textContent,J3.get(x2).label),$8.textContent=x2.textContent,Y2.append($8),G2.append(U2,Y2),G2.onclick=()=>_2(x2),g2.append(G2)}}if(Z&&!m.length){let z1=document.createElement("p");z1.textContent="没有匹配的地点",g2.append(z1)}if(!p8.matches){let z1=Q2.closest(".location");g2.style.top=z1.offsetTop+z1.offsetHeight+8+"px",g2.style.left=z1.offsetLeft+"px",g2.style.width=Math.max(z1.offsetWidth,340)+"px"}g2.hidden=!1}if(!p8.matches||v1){if(Z||v1){for(let M1 of o1.values())M1.replaceChildren();for(let M1 of p8.matches?A2:m)J3.get(M1).append(M1)}v1=!!Z&&!p8.matches,L.options[0].textContent=Z&&!m.length?"没有匹配的地点":"浏览校园",L.value=v1?"":f}return m[0]}function m8(){if(p8.matches&&document.activeElement===Q2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",m8),Q2.onfocus=()=>{m8(),o2()},Q2.oninput=o2,Q2.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")_2(o2()),Z.preventDefault();if(Z.key==="ArrowDown"&&!g2.hidden)Z.preventDefault(),g2.querySelector("button")?.focus();if(Z.key==="Escape")g2.hidden=!0,Q2.blur()};let e2=(Z)=>{if(!g2.contains(Z.relatedTarget)&&Z.relatedTarget!==Q2)g2.hidden=!0};Q2.addEventListener("focusout",e2),g2.addEventListener("focusout",e2),g2.onkeydown=(Z)=>{if(Z.key==="Escape"){Q2.focus(),g2.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp"){Z.preventDefault();let T=[...g2.querySelectorAll("button")],m=T.indexOf(Z.target);(Z.key==="ArrowDown"?T[m+1]:T[m-1]||Q2)?.focus()}},p8.addEventListener("change",()=>{g2.hidden=!0,o2()});let M8=null;M.addEventListener("pointerdown",(Z)=>{M8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),M.addEventListener("pointercancel",()=>M8=null),M.addEventListener("pointermove",(Z)=>{if(M8&&Math.hypot(M8[0]-Z.clientX,M8[1]-Z.clientY)>4)M8=null});function Y3(Z,T){if(!d||!p1.visible)return;let m=M.getBoundingClientRect();z.set((Z-m.left)/m.width*2-1,1-(T-m.top)/m.height*2),A.setFromCamera(z,H1);let N1=[U.pick(A),C.pick(A),O.pick(A)].filter(Boolean).sort((M1,z1)=>M1.distance-z1.distance)[0];if(N1)Z1(N1.id)}M.addEventListener("pointerup",(Z)=>{if(M8)Y3(Z.clientX,Z.clientY);M8=null});let V3=p0(M,{read:()=>({x:g.target.x,z:g.target.z,heading:W(g.getAzimuthalAngle()),pitch:90-W(g.getPolarAngle()),span:i1()}),apply:(Z)=>H2(new s1.Vector3(Z.x,g.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/g.maxZoom,max:200/g.minZoom}),fixed:()=>S,start:()=>g.dispatchEvent({type:"start"}),end:()=>g.dispatchEvent({type:"end"}),pick:Y3});return window.addEventListener("keydown",(Z)=>{if(!E()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":n(-10);break;case"ArrowRight":n(10);break;case"ArrowUp":n(0,5);break;case"ArrowDown":n(0,-5);break;case"+":case"=":C1(1.25);break;case"-":C1(0.8);break;case"Home":P2();break;default:return}Z.preventDefault()}),M.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),B2.lose()}),M.addEventListener("webglcontextrestored",()=>B2.restore()),{resume(Z){let T=new URLSearchParams(location.search).get("pixel")==="1",m=T&&new URLSearchParams(location.search).get("panel")==="weather"&&(!e||Z);S=T,g.enableRotate=!S,$.classList.toggle("fixed-projection",S),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",S);for(let M1 of $.querySelectorAll("nav a"))if(M1.dataset.resume===(S?"pixel":"orbit"))M1.setAttribute("aria-current","page");else M1.removeAttribute("aria-current");if(S)$1(!1);else $1(Y("rotate-mode").getAttribute("aria-pressed")==="true");if(Y("north").disabled=S,S)document.title="云上校园 · 等距模式";if(P1.resume(),q(),d2(),!e)H2(new s1.Vector3,40,34,320),e=!0,Z=!0;if(Z)X8();if(A8(),m&&Y("env-panel").hidden)Y("env-button").click();V2(),Z8(),U1()},suspend(){if(V3.cancel(),P1.suspend(),V1.release(),N2.release(),clearTimeout(h2),W2=!1,$.classList.remove("manipulating"),O?.motion(!1),U?.motion(!1),C?.motion(!1),k1.motion?.(!1),P1.motion(!1),clearTimeout(R),clearTimeout(K),K=0,cancelAnimationFrame(f1),f1=0,y1(!1),Y("env-button").getAttribute("aria-expanded")==="true")Y("env-button").click()},flush:V2}}export{d9 as mountOrbit};
