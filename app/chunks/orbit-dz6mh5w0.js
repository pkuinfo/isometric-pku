import{a as M8,b as R0,c as l7,d as n7,e as o7,f as i7}from"./app-6mgany4q.js";import{ja as R3,ka as m1,la as D1,ma as d7}from"./app-50n7113s.js";import{na as v3,oa as l0,pa as Z3,qa as z8,ra as j8,sa as f3}from"./app-aj2bmdny.js";import{Ga as M3,Ha as V8,Ia as a2,Ja as Y1,Ka as g8,La as s8,Ma as j1,Na as m7,Oa as c7,Pa as Y0,Ra as I3}from"./app-d7fz11ar.js";import{pc as n}from"./app-rm4gx6y2.js";function F0($,Z,X,N,I){let J=X.heading*Math.PI/180,G=X.span/I,Q=($-N/2)*G,D=(Z-I/2)*G/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-Q*Math.sin(J)]}function A0([$,Z]){let X=Z.x-$.x,N=Z.y-$.y;return{x:($.x+Z.x)/2,y:($.y+Z.y)/2,distance:Math.max(1,Math.hypot(X,N)),angle:Math.atan2(N,X)}}function t7($,Z,X){if(X)return"transform";let[N,I]=Z.map((Q,D)=>({x:Q.x-$[D].x,y:Q.y-$[D].y})),J=Math.hypot(N.x+I.x,N.y+I.y)/2,G=Math.hypot(N.x-I.x,N.y-I.y)/2;if(J>=5&&J>G*1.4&&N.x*I.x+N.y*I.y>0)return"orbit";if(G>=5)return"transform";return null}function e7($,Z,X,N,I,J,G,Q){let D={...$},H=Z[0],W=X[0];if(X.length===2){if(H=A0(Z),W=A0(X),N==="orbit")return D.heading-=(W.x-H.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(W.y-H.y)*0.22)),D;D.span=Math.min(Q.max,Math.max(Q.min,$.span*H.distance/W.distance));let V=W.angle-H.angle;if(!I)D.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Y=F0(H.x,H.y,$,J,G),B=F0(W.x,W.y,D,J,G);return D.x+=Y[0]-B[0],D.z+=Y[1]-B[1],D}function E0($,{read:Z,apply:X,limits:N,fixed:I,start:J,end:G,pick:Q}){let D=new Map,H=[],W=[],Y=null,B=null,V=0,U=()=>Array.from(D.values());function E(){if(cancelAnimationFrame(V),V=0,!D.size||D.size>2)return;let j=U();if(j.every((q,J2)=>q.x===H[J2].x&&q.y===H[J2].y))return;if(j.length===2){let q=t7(W,j,I());if(q)Y=q,W=j;if(!Y)return}if(j.length===1&&B)return;X(e7(Z(),H,j,Y,I(),$.clientWidth,$.clientHeight,N())),H=j}function A(){H=U(),W=H,Y=null}function S(j){let q=$.getBoundingClientRect();return{x:j.clientX-q.left,y:j.clientY-q.top}}function F(j){if(j.pointerType!=="touch")return;j.stopImmediatePropagation(),E();let q=S(j);if(B=D.size===0?q:null,!D.size)J();D.set(j.pointerId,q),$.setPointerCapture(j.pointerId),A()}function _(j){if(!D.has(j.pointerId))return;j.stopImmediatePropagation();let q=S(j);if(B&&Math.hypot(B.x-q.x,B.y-q.y)>4)B=null;if(D.set(j.pointerId,q),!V)V=requestAnimationFrame(E)}function L(j){if(!D.has(j.pointerId))return;if(j.stopImmediatePropagation(),j.type==="pointerup")_(j);else B=null;if(E(),D.delete(j.pointerId),A(),!D.size){if(G(),B)Q(j.clientX,j.clientY)}B=null}function O(){cancelAnimationFrame(V),V=0,B=null;let j=[...D.keys()];D.clear(),A();for(let q of j)if($.hasPointerCapture(q))$.releasePointerCapture(q);if(j.length)G()}for(let[j,q]of Object.entries({pointerdown:F,pointermove:_,pointerup:L,pointercancel:L,lostpointercapture:L}))$.addEventListener(j,q,!0);return window.addEventListener("blur",O),{cancel:O}}import*as V1 from"three";import*as X1 from"three";var O2={envSun:{value:new X1.Vector3(0,1,0)},envBeam:{value:new X1.Vector3(1,1,1)},envSky:{value:new X1.Vector3(0.7,0.7,0.7)},envGround:{value:new X1.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new X1.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new X1.Vector4(-1704,-3168,5124,4512)},envWind:{value:new X1.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new X1.Vector4},envPhenology:{value:new X1.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new X1.Vector3},envFocus:{value:new X1.Vector3},envEye:{value:new X1.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new X1.Matrix4},envTopInfo:{value:new X1.Vector4(640,200,0,0)},envHeightMask:{value:0}},$6=[0.085,0.16,0.33],J6=[0.05,0.06,0.07];function k3($,Z){let X=Math.max($,-3),N=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return $6.map((I,J)=>Math.exp(-(I+J6[J]*(1+4*Z))*N))}var P0=($,Z,X)=>{return $=Math.min(1,Math.max(0,($-Z)/(X-Z))),$*$*(3-2*$)},w3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function g3({alt:$,cloud:Z,rain:X,snow:N,haze:I,day:J,twilight:G,daylight:Q}){let D=(c,v)=>Math.exp(-(((J-c)/v)**2)),H=D(205,60),W=D(15,50)+D(365,50),Y=0.08+0.1*H-0.03*W+0.6*I+0.15*X,B=k3(60,Y),V=k3(Math.max($,-1),Y).map((c,v)=>(c/B[v])**0.6),U=k3(Math.max($,6),Y).map((c,v)=>(c/B[v])**0.6),E=w3(U),A=[1.42,0.88,0.47],S=1-P0($,-1,7),F=U.map((c,v)=>c/E*(1-S)+A[v]*S),_=P0($,-1,0.6),L=Math.max(w3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),O=0.92+0.06*Q,j=F.map((c)=>O*c*L*_*(1-Z*0.94)),q=Z*G*(0.3+0.08*Q-0.07*X+0.06*N),J2=(0.72-0.14*Q*(1-Z))*(1-Z)+Z,t=[(0.46+0.1*G+0.3*Q)*J2+q,(0.55+0.09*G+0.255*Q)*J2+q*0.97,(0.69+0.03*G+0.22*Q)*J2+q*0.9],e=w3(t),a=Math.min(1,Y*0.9+I*0.6);t=t.map((c,v)=>c*(1-a)+e*[1.03,1,0.96][v]*a);let f=t.map((c,v)=>c*[0.7,0.66,0.56][v]+j[v]*0.16*[1,0.96,0.88][v]);return{beam:j,sky:t,ground:f}}function L0($,Z,X){let N=null,I=0,J=new X1.OrthographicCamera;J.layers.set(2);let G=new X1.Color(16777215);return{render(Q,D,H){if(I!==H)N?.dispose(),N=new X1.WebGLRenderTarget(H,H,{minFilter:X1.NearestFilter,magFilter:X1.NearestFilter,generateMipmaps:!1}),I=H;let W=new X1.Box3().setFromPoints(D),Y=W.getCenter(new X1.Vector3);J.position.set(Y.x,W.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,W.min.y,Y.z),J.updateMatrixWorld();let B=Math.max(W.max.x-W.min.x,W.max.z-W.min.z);Object.assign(J,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:W.max.y-W.min.y+20}),J.updateProjectionMatrix(),Z.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.envTopInfo.value.set(B,J.far-J.near,0,0);let{background:V,overrideMaterial:U}=Q,E=$.getRenderTarget();Q.background=G,Q.overrideMaterial=X,$.setRenderTarget(N),$.render(Q,J),$.setRenderTarget(E),Q.overrideMaterial=U,Q.background=V,Z.envTop.value=N.texture},dispose(){N?.dispose(),Z.envTop.value=null}}}var q1=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${M8[0]}.0,${M8[1]}.0))/vec2(${M8[2]-M8[0]}.0,${M8[3]-M8[1]}.0)).rgb;}
uniform float envSpan;
// Neutral pale grey: the city around the campuses is concrete and asphalt, not sand.
vec3 cityInk(vec3 c,bool roads){return vec3(.90,.90,.885)-vec3(.48,.455,.396)*(roads?c.r:0.)*(.50+.50*c.g)*(1.-.25*smoothstep(550.,2200.,envSpan));}
// Inside the campus the city map's open ground is paving, not the cream city plane: road ink
// over a warm granite grey (lit ≈ #A29E96; photographed paving #9C9A94, dry asphalt #8E8B84).
// The granite tone belongs to close views: from ~250 m extent out to the overview the campus
// returns to the map's light ground (groundNear() → 0), so it never reads darker than the city.
float groundNear(){return 1.-smoothstep(250.,700.,envSpan);}
vec3 campusInk(vec3 c,bool roads){
  return mix(cityInk(c,roads),mix(vec3(.475,.47,.455),vec3(.40,.41,.39),roads?c.r*(.50+.50*c.g):0.),groundNear());
}
uniform mat4 envShadowMatrix,envTopMatrix;
uniform vec4 envWeather,envPhenology,envLampBounds,envTopInfo;
uniform vec3 envSun,envBeam,envSky,envGround,envHaze,envFocus,envEye;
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
float shadowDepthTest(ivec2 at,float z){
  return step(unpackRGBAToDepth(texelFetch(envShadow,clamp(at,ivec2(0),textureSize(envShadow,0)-1),0))+.00015,z);
}
float shadowTaps(vec3 p,bool soft){
  if(envShadowOn<.5)return 1.;
  vec4 q=envShadowMatrix*vec4(p+vec3(0.,.22,0.),1.);
  vec3 uv=q.xyz*.5+.5;
  if(any(lessThan(uv,vec3(0.)))||any(greaterThan(uv,vec3(1.))))return 1.;
  // Filtered depth tests weighted by where the point falls between texel centres. Unweighted
  // taps (four box taps, or eight Poisson taps on the high tier) gave every edge the texel
  // staircase of the map (0.3–1.5 m on the ground) in four or eight grey steps: the stepped,
  // dithered blotches along tree and wall shadows in every close view. Weighted taps run the
  // edge as a smooth line through the texels instead.
  vec2 st=uv.xy*envMapSize-.5;
  float occlusion;
  if(!soft || envTier<1.5){
    // Bilinear: the four nearest texels (same fetch count as the old box taps), a one-texel ramp.
    ivec2 i0=ivec2(floor(st));vec2 f=st-floor(st);
    float a=shadowDepthTest(i0,uv.z),b=shadowDepthTest(i0+ivec2(1,0),uv.z),
          c=shadowDepthTest(i0+ivec2(0,1),uv.z),d=shadowDepthTest(i0+ivec2(1,1),uv.z);
    occlusion=mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
  }else{
    // High tier: quadratic B-spline over 3 × 3 texels, a smooth (C1) two-texel penumbra.
    vec2 c0=floor(st+.5),t=st-c0;
    vec3 wx=vec3(.5*(.5-t.x)*(.5-t.x),.75-t.x*t.x,.5*(.5+t.x)*(.5+t.x)),
         wy=vec3(.5*(.5-t.y)*(.5-t.y),.75-t.y*t.y,.5*(.5+t.y)*(.5+t.y));
    occlusion=0.;
    for(int j=0;j<3;j++)for(int i=0;i<3;i++)occlusion+=wx[i]*wy[j]*shadowDepthTest(ivec2(c0)+ivec2(i-1,j-1),uv.z);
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
  if(envAO<.5)return 1.;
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
  return 1.-.7*occlusion*.5;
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
vec3 asphaltDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.03,.16,px),broad=1.-smoothstep(.3,2.5,px);
  if(broad<=0.)return base;
  float aggregate=fine>0.?(grainNoise(floor(p*22.))-.5)*.07:0.;
  if(envTier<.5)return base*(1.+aggregate*fine);
  if(fine>0.)aggregate+=(softNoise(p*5.)-.5)*.05;
  float patches=(softNoise(p*.21)-.5)*.10+(grainNoise(floor(p*.047))-.5)*.05;
  return base*(1.+aggregate*fine+patches*broad);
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
  float speck=(grainNoise(floor(p*40.))-.5)*.05;
  vec3 colour=base*(1.+tone*broad+speck*fine);
  return colour*(1.-.26*seam*fine);
}
// Flat roofs (critique 8 #1: large modern roofs read as blank grey or khaki planes from the
// search frames). membrane is the roof's grey; q the roof-plane coordinates in metres (world
// xz for voxel buildings, the landmark's own frame for rebuilt ones, so seams follow the
// building); px the pixel footprint. Layers, each fading with the footprint: dust and ponding
// stains over 2-10 m, 1 m roll seams with staggered laps, gravel grain, and painted roof plant on
// a 7 m lattice (condenser and AHU boxes with the shadow they cast toward the sun's azimuth,
// skylights with a pale frame, vent stacks) that averages out to a slightly darker roof from the
// overview. Hashes and value noise only, no texture fetch; plant and stains on medium/high only.
// Sizes and densities are typical of Beijing campus roofs in aerials, not surveyed per building.
// Weathering only (dust and ponding stains), for roofs that already carry a membrane texture.
vec3 roofStains(vec3 c,vec2 q,float px,float salt){
  float broad=1.-smoothstep(.8,3.,px);
  if(envTier<.5 || broad<=0.)return c;
  float stain=softNoise(q*.11+salt)*.65+softNoise(q*.37+salt*1.7)*.35;
  return c*(1.+(stain-.5)*.26*broad);
}
vec3 roofDetail(vec3 membrane,vec2 q,float px,float salt,bool plantOn){
  float fine=1.-smoothstep(.04,.16,px),mid=1.-smoothstep(.18,.9,px),broad=1.-smoothstep(.8,3.,px);
  vec3 c=membrane;
  if(fine>0.)c*=1.+(grainNoise(floor(q*14.)+salt)-.5)*.10*fine;
  if(envTier<.5 || broad<=0.)return c;
  c=roofStains(c,q,px,salt);
  // Roll seams every metre across x, laps every ~6.5 m staggered by row.
  if(mid>0.){
    vec2 cell=vec2(q.x/6.5+.37*floor(q.y),q.y);
    vec2 e=abs(fract(cell)-.5)*vec2(6.5,1.);
    float seam=1.-smoothstep(.0,max(.035,px*.7),min(.5*6.5-e.x,.5-e.y));
    c*=1.+.07*seam*mid;
  }
  // Roof plant on a 7 m lattice, gathered into plant zones (a 25 m noise) as on real roofs:
  // a row of condensers or an AHU yard here, open membrane there, a few skylights and vents.
  vec2 lat=q/7.,id=floor(lat),f=(fract(lat)-.5)*7.;
  float zone=softNoise(id*.28+salt*.7);
  float h=grainNoise(id+salt*3.1),h2=grainNoise(id+salt*3.1+17.);
  h=zone>.6?h*.5:h*2.6+.2;
  float plant=0.;vec3 tone=c;
  if(!plantOn)h=1.;
  if(h<.30){
    // Equipment box: 1.2-3.4 × 0.9-2.2 m, 0.8-1.8 m tall, pale condensers or dark AHUs.
    vec2 size=vec2(.6+1.1*h2,.45+.65*grainNoise(id+salt+5.))*(px<.35?1.:1.15);
    vec2 at=vec2(h2-.5,grainNoise(id+salt+9.)-.5)*(7.-2.*size-1.2);
    vec2 d=abs(f-at)-size;
    float inside=1.-smoothstep(-px*.5,px*.5,max(d.x,d.y));
    float tall=.8+h*3.3;
    vec2 reach=-envSun.xz/max(envSun.y,.25)*tall;
    vec2 ds=abs(f-at-reach*.5)-(size+abs(reach)*.5);
    float shade=(1.-smoothstep(-px*.5,px*.5,max(ds.x,ds.y)))*(1.-inside)*step(.05,envSun.y);
    tone=h2<.55?vec3(.60,.61,.60):vec3(.36,.38,.38);
    c=mix(c,c*.58,shade*.85*mid);
    plant=inside;
  }else if(h>.40 && h<.45){
    // Skylight: glass with a pale aluminium frame.
    vec2 size=vec2(.9+.8*h2,.6+.4*h2),d=abs(f)-size;
    float frame=1.-smoothstep(-px*.5,px*.5,max(d.x,d.y));
    float glass=1.-smoothstep(-px*.5,px*.5,max(d.x,d.y)+.12);
    tone=mix(vec3(.72,.73,.71),vec3(.24,.30,.34),glass);plant=frame;
  }else if(h>.52 && h<.60){
    // Vent stacks and roof drains.
    vec2 at=vec2(h2-.5,grainNoise(id+salt+2.)-.5)*4.;
    float r=length(f-at);plant=1.-smoothstep(.22-px*.5,.22+px*.5,r);tone=vec3(.30,.31,.31);
  }
  // Beyond the plant's own scale the lattice averages to a slightly darker roof, not speckle.
  return mix(c,tone,plant*mid)*(1.-.04*(1.-mid)*broad);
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
vec3 grassDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.012,.06,px),mid=1.-smoothstep(.12,.7,px),broad=1.-smoothstep(.5,3.,px);
  // Campus lawns are a deeper, cooler green than the flat map swatch: sunlit turf in
  // photos sits near #566826, so the swatch is pulled down toward it (lighter, for a map).
  base*=vec3(.64,.72,.58);
  if(broad<=0.)return base;
  float blades=fine>0.?(grainNoise(floor(p*28.))-.5)*.12:0.;
  if(envTier<.5)return base*(1.+blades*fine);
  if(fine>0.)blades+=(softNoise(p*11.+3.)-.5)*.10;
  float clumps=mid>0.?(softNoise(p*1.7)-.5)*.13+(softNoise(p*.42+5.)-.5)*.10:0.;
  float swale=softNoise(p*.05+11.),patchy=softNoise(p*.13+2.);
  vec3 colour=base*(1.+blades*fine+clumps*mid);
  // Lush (deeper, bluer) to dry (paler, yellower) turf over tens of metres.
  colour*=mix(vec3(1.05,1.04,.90),vec3(.91,.97,.97),smoothstep(.2,.8,swale)*broad+.5*(1.-broad));
  float stripes=mid*smoothstep(.55,.75,swale)*(smoothstep(-.35,.35,sin(p.x*1.96))-.5)*.05;
  colour*=1.+stripes;
  float worn=smoothstep(.62,.9,patchy)*.14;
  return mix(colour,colour*vec3(1.08,.98,.82),worn*broad);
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
  vec3 illumination=envSky*(.80+.20*slope)+envBeam*max(0.,dot(normal,envSun))*lightAt(p+shadowLift(normal));
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p),spread=1.+1.3*smoothstep(250.,1200.,envSpan);
    color+=(vec3(.44,.29,.14)*light*spread+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
  }
  vec3 highlight=max(color-.86,0.);
  color=min(color,.86)+highlight/(1.+highlight*5.);
  float away=clamp(.30+dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  float aerial=away*away*smoothstep(150.,1450.,envSpan)*(.13+.10*envWeather.w);
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
  return mix(color,envHaze,envWeather.w*(.08+.30*away+.42*depth*depth)+aerial);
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
  float shadow=shadowTaps(p+shadowLift(normal),rich),ao=rich?skyOcclusion(p,normal):1.;
  vec3 view=-envEye;
  float nDotL=dot(normal,envSun),nDotV=clamp(dot(normal,view),0.,1.);
  // Masonry walls also see the sunlit ground and neighbouring facades; display-space photos
  // of shaded 青砖 and brick hold ~0.6 of the sunlit value, so vertical faces get extra fill.
  // Foliage passes fill 0: its shaded flanks should stay deep.
  vec3 ambient=mix(envGround,envSky,.5+.5*normal.y)*ao*(1.+fill*(1.-abs(normal.y))*(1.-envDark));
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
  vec3 highlight=max(color-.86,0.);
  color=min(color,.86)+highlight/(1.+highlight*5.);
  // The curve steepens mid-tones only: shade on walls keeps its brick and window detail
  // (photos of shaded 青砖 sit near #4A4A46, not black).
  color=mix(color,color*color*(3.-2.*color),.18*smoothstep(.12,.42,color));
  color=mix(vec3(dot(color,vec3(.3,.59,.11))),color,1.10);
  float away=clamp(.30+dot(p-envFocus,envEye)/max(170.,envSpan*1.35),0.,1.);
  float aerial=away*away*smoothstep(150.,1450.,envSpan)*(.13+.10*envWeather.w);
  // Fog and haze thicken with depth even in a close view (the far bank of the moat whitens
  // behind 西门), not only with the map extent.
  float depth=clamp(.40+dot(p-envFocus,envEye)/max(120.,envSpan*.9),0.,1.);
  return mix(color,envHaze,envWeather.w*(.08+.30*away+.42*depth*depth)+aerial);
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
vec3 cityGround(vec3 c,vec3 p,vec3 n,bool roads){
  vec3 lit=sceneLight(cityInk(c,roads),p,n,.35,.65,0.);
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
`;function O0($,Z,X){let N=new V1.Scene,I=new V1.Camera,J=new V1.Frustum,G=new V1.Matrix4,Q=Z.map(([_,L])=>new V1.Box3(new V1.Vector3(_,-12,L),new V1.Vector3(_+64,20,L+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),H={...O2,frame:{value:null},crop:{value:new V1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new V1.Matrix4},upUV:{value:new V1.Vector2}},W=new V1.Vector4,Y=new V1.ShaderMaterial({uniforms:H,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),B=new V1.Mesh(new V1.PlaneGeometry(2,2),Y);B.frustumCulled=!1,N.add(B);let V,U;function E(){clearTimeout(V),cancelAnimationFrame(U)}function A(){if(document.hidden||!H.frame.value)return;if(H.seconds.value=performance.now()/1000,$.render(N,I),H.waves.value>0&&!D.matches)V=setTimeout(()=>{U=requestAnimationFrame(A)},40)}function S(_){return _.updateMatrixWorld(),J.setFromProjectionMatrix(G.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),Q.some((L)=>J.intersectsBox(L))}function F(){if(E(),!document.hidden)X()}return D.addEventListener("change",F),document.addEventListener("visibilitychange",F),{eligible(_){return!D.matches&&!document.hidden&&S(_)},present(_,L,O){E(),H.frame.value=L.texture,H.crop.value.copy(L.crop),H.waves.value=O,H.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),W.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),H.upUV.value.set(W.x*0.5,W.y*0.5),A()},stop:E,release(){E(),H.frame.value=null}}}function C0($,Z,X){let[N,I,J,G]=R0.bounds,Q=360,D=Z.getAzimuthalAngle(),H=Z.getPolarAngle(),W=Math.sin(D),Y=Math.cos(D),B=Math.max(0.1,Math.cos(H)),V=Math.sin(H)/B,U=($.right-$.left)/($.top-$.bottom),E=U*Math.abs(Y)+Math.abs(W)/B,A=U*Math.abs(W)+Math.abs(Y)/B,S=Math.min((J-N-720)/E,(G-I-720)/A),F=Math.min(($.top-$.bottom)/$.zoom,S),_=Z.target,L=(c,v,C)=>Math.max(v,Math.min(C,c));_.y=L(_.y,-10,100);let O=F*E/2,j=F*A/2,q=_.y*V*W,J2=_.y*V*Y;_.x=L(_.x,Math.max(X[0],N+360+O+q),Math.min(X[2],J-360-O+q)),_.z=L(_.z,Math.max(X[1],I+360+j+J2),Math.min(X[3],G-360-j+J2));let t=F*0.65*V+500,e=Math.max(3600,t+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(_);let a=($.top-$.bottom)/F,f=e+t+400;if(Math.abs($.zoom-a)>0.0000000001||Math.abs($.far-f)>0.001)$.zoom=a,$.far=f,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as u1 from"three";function T0($){let Z=new u1.OrthographicCamera,X=new u1.Matrix4,N=new u1.Matrix4,I=new u1.Vector2,J=new u1.Vector4,G={texture:null,crop:J,drawn:!1},Q=new Map,D=null,H="",W=!1;function Y(B){X.copy(N).multiply(B.matrixWorld).multiply(B.projectionMatrixInverse);let V=X.elements;J.set(V[0],V[5],(1+V[12]-V[0])/2,(1+V[13]-V[5])/2)}return{invalidate(){W=!1},release(){for(let B of Q.values())B.dispose();Q.clear(),D=null,H="",G.texture=null,W=!1},capture(B,V,U=1,E=4){if(B.updateMatrixWorld(),$.getDrawingBufferSize(I),U<1)I.set(Math.max(1,Math.round(I.x*U)),Math.max(1,Math.round(I.y*U)));E=Math.min(E,$.capabilities.maxSamples);let A=U+"/"+E;if(A!==H)H=A,W=!1,D=Q.get(H)||null;G.drawn=!1;let S=0.87,F=I.x+2*Math.ceil(I.x*(1/S-1)/2),_=I.y+2*Math.ceil(I.y*(1/S-1)/2);if(!D){D=new u1.WebGLRenderTarget(F,_,{minFilter:u1.LinearFilter,magFilter:u1.LinearFilter,generateMipmaps:!1,samples:E}),Q.set(H,D);for(let[L,O]of Q)if(Q.size>2&&O!==D)O.dispose(),Q.delete(L)}else if(D.width!==F||D.height!==_)D.setSize(F,_),W=!1;if(W)Y(B);if(!W||Z.quaternion.angleTo(B.quaternion)>0.000001||Math.abs(Math.log(J.x/S))>0.065||J.z<0||J.w<0||J.x+J.z>1||J.y+J.w>1){Z.copy(B),Z.left*=F/I.x,Z.right*=F/I.x,Z.top*=_/I.y,Z.bottom*=_/I.y,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),N.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse);let L=$.getRenderTarget();$.setRenderTarget(D);try{V(Z)}finally{$.setRenderTarget(L)}W=!0,G.drawn=!0,Y(B)}return G.texture=D.texture,G}}}import*as A1 from"three";import*as S0 from"three";var q0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"95240db68e39c2dd",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function z1($,Z){let X=globalThis.campusEarly,N=X?.get($);if(N)return X.delete($),N;return fetch($,Z)}function b3($){let Z=q0[$]?.revision;return Z?$+"?v="+Z:$}function p8($){let Z=b3($);return globalThis.campusEarly?.has(Z)?Z:null}function V3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var j0=V3(),z0=V3(),k0=V3(),D3=j0.promise,Z8=z0.promise,K6=k0.promise;function w0(){z0.open()}var S8=Z8.then(()=>P8()),g0=V3(),$3=g0.promise.then(()=>P8());function b0(){g0.open()}function x0(){j0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function v0(){k0.open()}var P8=()=>K6.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function X6($,Z=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...Z&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let N=new Image;return N.src=X,await N.decode(),N}finally{URL.revokeObjectURL(X)}}async function S1($,{priority:Z,cache:X,flipY:N=!1}={}){let I={...Z&&{priority:Z},...X&&{cache:X}},J=await(Z||X?fetch($,I):z1($));if(!J.ok)throw Error($+" "+J.status);let G=await X6(await J.blob(),N),Q=new S0.Texture(G);return Q.flipY=N&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as f1 from"three";function U3($,Z,X,N){let I=X.reduce((U,E)=>U+E.position.length/3,0),J=Object.fromEntries(Object.entries(N).map(([U,E])=>[U,new Float32Array(I*E)])),G=Object.fromEntries(Object.entries(J).map(([U,E])=>[U,new f1.BufferAttribute(E,N[U])])),Q=()=>{let U=new f1.BufferGeometry;for(let[E,A]of Object.entries(G))U.setAttribute(E,A);return U},D=[],H=J.position,W=new f1.Vector3,Y=0;for(let U of X){let E=U.position.length/3;for(let[_,L]of Object.entries(J))L.set(U[_],Y*N[_]);let A=Q();A.setDrawRange(Y,E);let S=A.boundingBox=new f1.Box3;for(let _=Y;_<Y+E;_++)S.expandByPoint(W.fromArray(H,_*3));A.boundingSphere=S.getBoundingSphere(new f1.Sphere);let F=new f1.Mesh(A,Z);$.add(F),D.push(F),Y+=E}let B=Q();B.boundingBox=D.reduce((U,E)=>U.union(E.geometry.boundingBox),new f1.Box3),B.boundingSphere=B.boundingBox.getBoundingSphere(new f1.Sphere);let V=new f1.Mesh(B,Z);return V.visible=!1,$.add(V),{setWide(U){if(V.visible===U)return;V.visible=U;for(let E of D)E.visible=!U}}}var x3=null;function f0($){x3=$}function N8($,Z){if(!x3){Z();return}let X=!1,N=()=>{if(!X)X=!0,Z()};x3($).then(N,N)}var i1=-1,G3=-0.5,y0=2.5;var h0="art/tsinghua/";async function J3($){return D1(h0+$+".json",{options:{cache:"no-cache"},fetcher:z1})}async function u0(){await Z8;let[$,Z,X]=await Promise.all([D1(h0+"street-mesh.bin.gz",{read:"blob"}),J3("field-lines"),J3("oneway")]),N=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(N.length%7)throw Error("Incomplete regional pavement mesh");return{packed:N,lines:Z,directions:X}}function p0($,Z,X,N){let I=new A1.Group,J=new Map,G=null,Q=!1,D=()=>new A1.BufferGeometry().setAttribute("position",new A1.Float32BufferAttribute([],3)),H=new A1.Mesh(D(),new A1.MeshBasicMaterial({color:14737102,side:A1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),W=new A1.Mesh(D(),new A1.MeshBasicMaterial({color:16772013,side:A1.DoubleSide}));W.visible=!1,I.add(W),$.add(I,H),Promise.all([X,P8()]).then(([B])=>Y(B)).catch((B)=>console.error("Regional streets",B));function Y({packed:B,lines:V,directions:U}){let E=new A1.ShaderMaterial({uniforms:Z.thematic,side:A1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${q1}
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
        gl_FragColor=vec4(lit,waterMask?.97:1.);}`});for(let F=0;F<B.length;F+=7){let _=B[F+6],L=Math.floor(B[F]/24000)+","+Math.floor(B[F+1]/24000);if(!J.has(L))J.set(L,{pos:[],kind:[]});let O=J.get(L);for(let j=0;j<3;j++){let q=B[F+j*2]/100,J2=B[F+j*2+1]/100,t=_===1?0.19:_===2?0.11:_===3?0.13:0.23+(_-4)*0.035;O.pos.push(q,Z.height(q,J2)+t,J2),O.kind.push(_)}}if(J.size)G=U3(I,E,[...J.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),G.setWide(Q),I.traverse((F)=>{if(F.isMesh)F.renderOrder=G3});let A=[];for(let F of V)for(let _=1;_<F.length;_++){let e=function(a,f){let c=L[0]+(O[0]-L[0])*a+q*f,v=L[1]+(O[1]-L[1])*a+J2*f;return[c,Z.height(c,v)+0.06,v]},L=F[_-1],O=F[_],j=Math.hypot(O[0]-L[0],O[1]-L[1]);if(j<0.01)continue;let q=(O[1]-L[1])*0.09/j,J2=(L[0]-O[0])*0.09/j,t=Math.ceil(j/3);for(let a=0;a<t;a++){let f=a/t,c=(a+1)/t;for(let v of[e(f,-1),e(c,-1),e(c,1),e(f,-1),e(c,1),e(f,1)])A.push(...v)}}H.geometry.dispose(),H.geometry=new A1.BufferGeometry,H.geometry.setAttribute("position",new A1.Float32BufferAttribute(A,3));let S=[];for(let[F,_,L,O]of U)for(let[j,q]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let J2=F+j*L-q*O,t=_+j*O+q*L;S.push(J2,Z.height(J2,t)+0.53,t)}W.geometry.dispose(),W.geometry=new A1.BufferGeometry,W.geometry.setAttribute("position",new A1.Float32BufferAttribute(S,3)),N()}return{roads:I,sports:H,guide:W,setWide(B){Q=B,G?.setWide(B)}}}import*as d2 from"three";function Y6($,Z,X,N,I){let J=document.createElement("canvas");J.width=J.height=$*2;let G=J.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",D=Q?Z?14800:10500:Z?22500:16500,H=Math.round($*$*N/D),W=Math.ceil(Math.sqrt(H)),Y=Math.ceil(H/W);for(let B=0;B<H;B++){let V=(B%W+0.09+Math.random()*0.82)*$/W,U=(Math.floor(B/W)+0.12+Math.random()*0.7)*$/Y,E=0.65+Math.random()*0.35;if(G.globalAlpha=E,G.beginPath(),X==="rain"||Q&&B%3!==0){let A=(Z?10:6)*E;G.moveTo(V,U),G.lineTo(V+A*0.16,U+A),G.lineWidth=Z?1.1:0.9,G.strokeStyle=Z?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",G.stroke()}else G.arc(V,U,(X==="grains"||X==="hail"?1.1:Z?1.9:1.25)*E,0,2*Math.PI),G.fillStyle=Z?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+J.toDataURL()+")"}function m0($,Z){let X=$.querySelector(".sky-wash"),N=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,J="clear",G=!1,Q=!1,D=!0;function H(){let{particles:W,rain:Y,snow:B}=j8[J],V=D&&!G&&!document.hidden&&!N.matches&&W&&$.isConnected;if(V){let U=J+(Q?"-night":"");if(Z.dataset.tile!==U){if(!I.has(U))I.set(U,[331,463].map((S,F)=>Y6(S,F===1,W,(W==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,B*B),Q)));let[E,A]=I.get(U);Z.style.setProperty("--far-particles",E),Z.style.setProperty("--near-particles",A),Z.dataset.tile=U,Z.dataset.weather=["rain","hail"].includes(W)?"rain":"snow",Z.dataset.heavy=String(B>0.8)}}Z.hidden=!V}return document.addEventListener("visibilitychange",H),N.addEventListener("change",H),{update(W,Y,B,V){J=W,Q=Y<0.35,D=V,X.hidden=!V;let U=j8[W],E=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25;X.dataset.tone=Q?"night":B<-1.5&&!E?"blue":B<8&&!E?"dusk":U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":U.cloud>0.3?"cloud":"clear",H()},suspend(){G=!0,H()},resume(){G=!1,H()}}}var k1=d2.MathUtils.smoothstep,Q6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},B6=new d2.Vector3;function c0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let Z=Date.parse($+"T12:00:00Z");return Number.isFinite(Z)&&new Date(Z).toISOString().slice(0,10)===$}function d0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var m8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function H6($){let Z=g3($),{alt:X}=$,N=1+0.6*(1-k1(X,2,12))*(1-k1(-X,1.5,7));if(N>1){for(let B of["sky","ground"])Z[B]=Z[B].map((V)=>V*N);Z.beam=Z.beam.map((B)=>B*(1+(N-1)*0.5))}let I=k1(X,3,14);if(I<=0)return Z;let J=g3({...$,alt:Math.max(X,55),daylight:1}),G=m8(Z.beam),Q=m8(J.beam);if(G>0.0001&&Q>0.0001)Z.beam=Z.beam.map((B,V)=>B+(J.beam[V]*G/Q-B)*0.85*I);let D=(B)=>m8(B.beam)*Math.max(0,Math.sin(X*Math.PI/180))+m8(B.sky),H=Math.max(0,Math.sin(55*Math.PI/180)),W=m8(J.beam)*H+m8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(W/Math.max(0.05,D(Z)))))-1)*I;for(let B of["beam","sky","ground"])Z[B]=Z[B].map((V)=>V*Y);return Z}function n0($,Z,X,N,I,J,G,Q,D){let H=m0(Q("view"),Q("precipitation")),W=Z3(),Y=W.date,B=W.minutes,V="clear",U=!0,E=!0,A=!0,S=null,F,_=null,L=0,O=!0,j=0,q=null,J2=!1,t="campus-weather-beijing-v2";try{let x=JSON.parse(localStorage.getItem(t));if(x)q=f3(x)}catch{}let e=39.992,a=116.304,f="",c,v,C="",Z2=-1,$2=new d2.Color,Q2=new d2.Color(2898514),M2=new d2.Color(15197654),M=new d2.Color(11197178),w=new d2.Color(14411241),p=new d2.Color(13547952),s=()=>Math.min(Y1().shadowSize,Z.capabilities.maxTextureSize),d=s(),K2=new d2.WebGLRenderTarget(d,d,{minFilter:d2.NearestFilter,magFilter:d2.NearestFilter,generateMipmaps:!1}),N2=new d2.OrthographicCamera;N2.layers.set(2);let X2=new d2.MeshDepthMaterial({depthPacking:d2.RGBADepthPacking,side:d2.DoubleSide}),P=L0(Z,O2,X2);j1(()=>{A=!0,J()});let b=new d2.Color(16777215),i=new d2.Vector3(760,0,-900),o=new d2.DataTexture(new Uint8Array([255,255,255,255]),1,1);o.needsUpdate=!0;let V2=Q("view").querySelector(".sky-wash"),A2,I2=[],z=[],z2="",D2,m2=new d2.Vector3;for(let x of[N.bounds[0],N.bounds[2]])for(let U2 of[N.bounds[1],N.bounds[3]])for(let w2 of[-20,150])I2.push(new d2.Vector3(x,w2,U2));O2.envShadow.value=K2.texture,O2.envMapSize.value=d,j1(()=>{let x=s();if(x===K2.width)return;K2.setSize(x,x),O2.envMapSize.value=x,A=!0,J()});let L2=null;function h2(){L2??=Z8.then(()=>S1("art/environment/lamps.webp")).then((x)=>{x.format=d2.RedFormat,O2.envLampMap.value=x,J()},(x)=>{L2=null,console.warn("Lamp map",x)})}let[x2,t2,T,k]=N.bounds;O2.envLampBounds.value.set(x2,t2,T-x2,k-t2);let m=new d2.BufferGeometry;m.setAttribute("position",new d2.Float32BufferAttribute(N.lamps.flatMap(([x,U2])=>[x,I(x,U2)+5.2,U2]),3));let y=new d2.Points(m,new d2.ShaderMaterial({uniforms:O2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(y);function r(){v=v3(Y,B,e,a);let x=Y+" "+e.toFixed(3)+" "+a.toFixed(3);if(x!==f)f=x,c=l0(Y,e,a),Q("env-transit").textContent="太阳正午 "+z8(c[2])+"　高度 "+v3(Y,c[2],e,a).apparent.toFixed(1)+"°";let U2=v.apparent,w2=k1(U2,-8,5),S2=1-k1(U2,1,29),o2=j8[V],c2=_??o2.cloud,l2=o2.rain,Z1=o2.snow,v2=o2.haze;if(S){let n2=k1(performance.now()-S.start,0,6000);if(c2=d2.MathUtils.lerp(S.from.x,c2,n2),l2=d2.MathUtils.lerp(S.from.y,l2,n2),Z1=d2.MathUtils.lerp(S.from.z,Z1,n2),v2=d2.MathUtils.lerp(S.from.w,v2,n2),clearTimeout(F),n2<1&&D()&&!document.hidden)F=setTimeout(r,450);else S=null}if(O&&Number.isFinite(q?.bearing)&&Number.isFinite(q.wind)){let n2=q.bearing*Math.PI/180;O2.envWind.value.set(-Math.sin(n2),Math.cos(n2),q.wind)}else O2.envWind.value.set(0.86,0.51,2.5);let M1=k1(U2,4,35),r2=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,U1=r2>=355||r2<=46;O2.envIce.value=Number(U1||!O&&V==="heavySnow");let I1=H6({alt:U2,cloud:c2,rain:l2,snow:Z1,haze:v2,day:r2,twilight:w2,daylight:M1});O2.envSun.value.fromArray(v.direction),O2.envBeam.value.fromArray(I1.beam),O2.envSky.value.fromArray(I1.sky),O2.envGround.value.fromArray(I1.ground);let K1=k1(U2,-6,-1.5)*(1-k1(U2,2,9))*(1-c2*0.82)*(1-v2*0.6);if(O2.envSky.value.x+=0.045*K1,O2.envSky.value.y+=0.012*K1,O2.envDark.value=1-k1(U2,-6,-0.5),O2.envDark.value>0.01)h2();let R1=1-k1(U2,-9,-2);if(R1>0)for(let[n2,b8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])O2[n2].value.set(...O2[n2].value.toArray().map((Y8,x8)=>Y8*(1-(1-b8[x8])*R1)));H.update(V,w2,U2,E),Q("view").parentElement.classList.toggle("night-ui",E&&U2<-1.5),O2.envWeather.value.set(c2,l2,Z1,v2);let _1=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,F1=k1(_1,68,114)*(1-k1(_1,285,325)),X8=k1(_1,64,90)*(1-k1(_1,99,135)),a1=k1(_1,245,295)*(1-k1(_1,306,331));O2.envPhenology.value.set(F1,X8,a1,1-F1),X.season(F1,_1),$2.copy(Q2).lerp(M,w2).lerp(p,K1*0.53).lerp(w,c2*0.8*w2),$.background=E?$2:M2,O2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),y.visible=E&&O2.envDark.value>0.04,Q("env-date-value").textContent=Y,Q("env-time-value").textContent=z8(B),Q("env-date").value=Y,Q("env-time").value=z8(B),Q("env-slider").value=B,Q("env-weather").value=O?"auto":V;for(let n2 of document.querySelectorAll("#env-weather-chips button"))n2.setAttribute("aria-pressed",String(n2.dataset.value===(O?"auto":V)));Q("env-slider").style.setProperty("--progress",B/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(U)),Q("env-sun").textContent="太阳高度 "+v.apparent.toFixed(1)+"°　方位 "+v.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+z8(c[0])+"　日落 "+z8(c[1]),Q("env-shadow-length").textContent=U2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(U2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let t1=E?Math.min(1,0.6+0.4*w2):1;if(Z2!==t1)Z2=t1,$.traverse((n2)=>{if(n2.material?.isMeshBasicMaterial)n2.material.userData.dayColor??=n2.material.color.clone(),n2.material.color.copy(n2.material.userData.dayColor).multiplyScalar(t1**2)});let d1=[Y,B,Math.round(a*10),Math.round(e*10),F1,E].join("/");A=A||d1!==C,C=d1,J()}function H2(){let x=E&&v.apparent>0;O2.envShadowOn.value=x?1:0;let U2=E&&Y1().ambientOcclusion&&z.length>0;if(!U2)O2.envAO.value=0;if(!A||!x&&!U2)return;if(A=!1,U2)P.render($,z,1024),O2.envAO.value=1;if(!x)return;m2.copy(O2.envSun.value),N2.position.copy(i).addScaledVector(O2.envSun.value,6200),N2.lookAt(i),N2.updateMatrixWorld();let w2=new d2.Box3().setFromPoints((z.length?z:I2).map((Z1)=>Z1.clone().applyMatrix4(N2.matrixWorldInverse)));Object.assign(N2,{left:w2.min.x-2,right:w2.max.x+2,top:w2.max.y+2,bottom:w2.min.y-2,near:Math.max(0.1,-w2.max.z-5),far:-w2.min.z+5}),N2.updateProjectionMatrix(),O2.envShadowMatrix.value.multiplyMatrices(N2.projectionMatrix,N2.matrixWorldInverse),O2.envShadowTexel.value=(N2.right-N2.left)/K2.width;let{background:S2,overrideMaterial:o2}=$,c2=Z.getRenderTarget();$.background=b,$.overrideMaterial=X2;let l2=X.group;if(l2)l2.visible=!1;if(Z.setRenderTarget(K2),Z.render($,N2),l2)l2.visible=!0;$.overrideMaterial=o2,O2.envShadow.value=o,X.renderShadow?.(Z,$,N2),O2.envShadow.value=K2.texture,Z.setRenderTarget(c2),$.background=S2}function G2(){clearTimeout(F),S=null,L++,J2=!1,_=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function F2(){U=!1,r(),G()}Q("env-date").onchange=(x)=>{if(c0(x.target.value))Y=x.target.value;F2()},Q("env-time").onchange=(x)=>{let U2=d0(x.target.value);if(U2!==null)B=U2;F2()},Q("env-slider").oninput=(x)=>{B=Number(x.target.value),F2()},Q("env-weather").onchange=(x)=>{if(G2(),O=x.target.value==="auto",O)j=0,q2();else V=x.target.value;r(),G()},Q("env-presets").onchange=(x)=>{if(x.target.value)Y=Y.slice(0,4)+"-"+Q6[x.target.value],x.target.value="",F2()},Q("env-live").onclick=()=>{if(U=!U,U)({date:Y,minutes:B}=Z3());r(),G()},Q("env-noon").onclick=()=>{B=c[2],F2()},Q("env-night").onclick=()=>{B=1260,F2()};function E2(x=""){let U2=Q("env-report");if(!q){U2.textContent=x;return}V=q.key,_=q.cloud,Q("weather-readings").replaceChildren(...q.measurements.flatMap(([o2,c2,l2])=>{let Z1=document.createElement("dt"),v2=document.createElement("dd");return Z1.textContent=o2,v2.textContent=c2+l2,[Z1,v2]})),Q("weather-details").hidden=!1;let S2=document.createElement("a");S2.href="https://open-meteo.com/en/docs",S2.target="_blank",S2.rel="noreferrer",S2.textContent="Open-Meteo",U2.replaceChildren(S2," · 校园网格 "+q.time.replace("T"," ")+" · "+q.label+" · "+q.temperature+" °C"+(x?" · "+x:""))}async function q2(){if(!O||!D()||document.hidden||J2||Date.now()<j)return;J2=!0;let x=++L;E2(q?"更新中":"正在读取校园网格天气…");try{let U2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),w2=await fetch("https://api.open-meteo.com/v1/forecast?"+U2,{signal:AbortSignal.timeout(9000)});if(!w2.ok)throw Error("weather");let{current:S2}=await w2.json();if(x!==L)return;let o2=f3(S2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(o2.key!==V||Math.abs(o2.cloud-(_??j8[V].cloud))>0.03))S={from:O2.envWeather.value.clone(),start:performance.now()};q=o2;try{localStorage.setItem(t,JSON.stringify(S2))}catch{}j=Date.now()+900000,E2(),r()}catch{if(x!==L)return;j=Date.now()+120000,E2(q?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(x===L)J2=!1}}Q("env-grid").onclick=()=>{G2(),O=!0,j=0,q2(),r(),G()};let Y2=Q("env-button"),R2=Q("env-panel");function k2(x){I3(R2,Y2,x)}Y2.onclick=()=>k2(Y2.getAttribute("aria-expanded")!=="true"),Y2.addEventListener("keydown",(x)=>{if(x.key==="Escape")k2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(x)=>{if(!R2.hidden&&!R2.contains(x.target)&&!Y2.contains(x.target)&&!(M3()&&x.target.closest("#orbit-canvas,#pins"))&&!x.target.closest(".zoom,.orientation"))k2(!1)}),R2.addEventListener("keydown",(x)=>{if(x.key==="Escape")k2(!1),Y2.focus()});let C2=()=>{if(!D()||document.hidden)return;if(q2(),!U)return;let x=Z3();if(x.date!==Y||x.minutes!==B)({date:Y,minutes:B}=x),r()};return setInterval(C2,1e4),document.addEventListener("visibilitychange",C2),r(),{renderShadow:H2,suspend(){H.suspend(),clearTimeout(F),S=null},resume(){H.resume()},invalidate(){A=!0,Z2=-1,r()},focus(x,U2){if(V2.dataset.tone==="dusk"){let I1=Math.atan2(U2.position.x-x.x,U2.position.z-x.z),K1=Math.cos(I1)*O2.envSun.value.x-Math.sin(I1)*O2.envSun.value.z,R1=Math.round(50+K1*64);if(R1!==A2)A2=R1,V2.style.setProperty("--sun-side",R1+"%")}let w2=(U2.right-U2.left)/U2.zoom,S2=(U2.top-U2.bottom)/U2.zoom;O2.envSpan.value=S2;let o2=1/Math.max(0.33,(U2.position.y-x.y)/U2.position.distanceTo(x)),c2=Math.max(w2,S2*o2)+Math.min(1100,150/Math.max(0.07,O2.envSun.value.y)),l2=[320,640,1280].find((I1)=>I1>=c2),Z1=l2?Math.round(x.x/(l2*0.75))*l2*0.75:0,v2=l2?Math.round(x.z/(l2*0.75))*l2*0.75:0,M1=[l2,Z1,v2].join("/");if(M1!==z2){if(z2=M1,A=!0,z.length=0,l2)for(let I1 of[-l2,l2])for(let K1 of[-l2,l2])for(let R1 of[-20,150])z.push(new d2.Vector3(Z1+I1,R1,v2+K1))}O2.envFocus.value.copy(x),O2.envEye.value.copy(B6.subVectors(x,U2.position).normalize());let r2=39.992-x.z/111034.48,U1=116.304+x.x/85403.82;if(Math.max(Math.abs(r2-e),Math.abs(U1-a))>=0.0001)e=r2,a=U1,r(),clearTimeout(D2),D2=setTimeout(()=>{if(E&&v.apparent>0&&m2.angleTo(O2.envSun.value)>0.0004)A=!0,J()},180)},physical(x){E=x,O2.envPhysical.value=Number(x),A=!0,r()},write(x){if(!U)x.set("date",Y),x.set("time",z8(B));if(!O)x.set("weather",V);if(!O&&_!==null)x.set("cloud",_)},restore(x){let U2=O;G2();let w2=Number(x.get("cloud"));if(x.has("cloud")&&Number.isFinite(w2)&&w2>=0&&w2<=1)_=w2;let S2=d0(x.get("time")),o2=c0(x.get("date"))?x.get("date"):null;if(U=S2===null&&!o2,{date:Y,minutes:B}=Z3(),o2)Y=o2;if(S2!==null)B=S2;if(O=!Object.hasOwn(j8,x.get("weather")),V=O?q?.key||"clear":x.get("weather"),O){if(_=q?.cloud??null,!U2)j=0;E2(q?"":Date.now()<j?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),q2()}r()}}}import*as p2 from"three";import*as y3 from"three";var o0=new Map;function _3($){let Z=o0.get($);if(!Z||Z.retryAt&&Date.now()>=Z.retryAt)Z={retryAt:0},Z.promise=S1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw Z.retryAt=Date.now()+30000,X}),o0.set($,Z);return Z.promise}var h3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function i0(){O2.envTier.value=Y1().surfaceDetail?V8.indexOf(a2.tier):0}i0();j1(i0);function s0($=Y1()){let Z=$.textureSize>=1024;return{albedo:Z?"materials-1k":"materials-preview",normal:Z?"materials-normal-1k":null}}var W6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],N6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],r0={materialInfo:{value:W6.map(($)=>new y3.Vector4(...$))},materialMean:{value:N6.map(($)=>new y3.Vector4(...$))}},a0=`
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
  if(paletteDetail>.5 && relief>.01){
    vec3 bump=textureGrad(paletteNormal,atlasUV,dx,dy).rgb;
    vec2 slope=(bump.xy*2.-1.)*relief;
    m.normal=normalize(n+tangent*slope.x-bitangent*slope.y);
    m.rough=mix(m.rough,bump.z,detail);
  }
  return m;
}
`;import*as f2 from"three";async function u3($="art/3d/"){let Z=(P,b)=>D1($+P,{read:b,fetcher:z1}),X=new f2.TextureLoader,N=["geography","sinolc"].map((P)=>p8($+P+"-first.webp")||$+P+".webp"),I=(P)=>m1((b)=>S1(P,b?{cache:"reload"}:void 0)),[J,G,Q,D,H,W,Y]=await Promise.all([Z("geography.json","json"),D1(b3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:z1}),...N.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((P)=>I($+P))]),B=new f2.DataTexture(new Uint8Array([0,0,0,255]),1,1);B.needsUpdate=!0;let V=()=>{},U=new Set;function E(P,b,i=!1){if(U.has(P))return;U.add(P),X.load($+b,(o)=>{if(o.flipY=!1,o.generateMipmaps=!1,o.minFilter=f2.NearestFilter,o.magFilter=f2.NearestFilter,i)o.format=f2.RedFormat;o.needsUpdate=!0,c[P].value=o,V()},void 0,()=>U.delete(P))}let A=new Int16Array(G);if(A.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let P=1;P<J.cols;P++)A[P]+=A[P-1];for(let P=1,b=J.cols;P<J.rows;P++)for(let i=0;i<J.cols;i++,b++)A[b]+=A[b-J.cols]+(i?A[b-1]-A[b-J.cols-1]:0);let[S,F,_,L]=J.bounds,O=J.step;function j(P,b){let i=f2.MathUtils.clamp((P-S)/O,0,J.cols-1.00001),o=f2.MathUtils.clamp((b-F)/O,0,J.rows-1.00001),V2=Math.floor(i),A2=Math.floor(o),I2=A2*J.cols+V2,z=i-V2,z2=o-A2;if(z+z2<=1)return(A[I2]+(A[I2+1]-A[I2])*z+(A[I2+J.cols]-A[I2])*z2)/100;let D2=I2+J.cols+1;return(A[D2]+(A[D2-1]-A[D2])*(1-z)+(A[D2-J.cols]-A[D2])*(1-z2))/100}let q=new Float32Array(A.length*3);for(let P=0;P<J.rows;P++)for(let b=0;b<J.cols;b++){let i=P*J.cols+b;q[3*i]=S+O*b,q[3*i+1]=A[i]/100,q[3*i+2]=F+O*P}let J2=new f2.BufferAttribute(q,3),t=new Int16Array(A.length*3);for(let P=0;P<J.rows;P++)for(let b=0;b<J.cols;b++){let i=P*J.cols+b,o=b>0?i-1:i,V2=b<J.cols-1?i+1:i,A2=P>0?i-J.cols:i,I2=P<J.rows-1?i+J.cols:i,z=(A[o]-A[V2])/(100*O*(V2-o||1)),z2=(A[A2]-A[I2])/(100*O*((I2-A2)/J.cols||1)),D2=Math.hypot(z,1,z2);t[3*i]=Math.round(z/D2*32767),t[3*i+1]=Math.round(32767/D2),t[3*i+2]=Math.round(z2/D2*32767)}let e=new f2.BufferAttribute(t,3,!0);for(let P of[D,H,W,Y])P.format=f2.RedFormat;for(let P of[Q,D,H,W,Y])P.flipY=!1,P.generateMipmaps=!1,P.minFilter=f2.NearestFilter,P.magFilter=f2.NearestFilter,P.needsUpdate=!0;if(N.some((P)=>P.includes("-first.webp")))S8.then(()=>Promise.all(["geography","sinolc"].map((P)=>I($+P+".webp")))).then(([P,b])=>{b.format=f2.RedFormat;for(let i of[P,b])i.flipY=!1,i.generateMipmaps=!1,i.minFilter=f2.NearestFilter,i.magFilter=f2.NearestFilter,i.needsUpdate=!0;c.cover.value.dispose(),c.sino.value.dispose(),c.cover.value=P,c.sino.value=b,V()},(P)=>console.warn("Full class rasters",$,P));let a=!1,f=!1,c={...O2,lawnField:{value:B},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new f2.Vector3(1,1,1))},sceneClass:{value:W},sino:{value:D},evidence:{value:H},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:Q},chm:{value:B},bounds:{value:new f2.Vector4(S,F,_-S,L-F)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},v=$==="art/tsinghua/"?{REGIONAL:1}:{},C=new f2.ShaderMaterial({uniforms:c,defines:v,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${q1}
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
        detail=smoothstep(.05,.98,city.g)*smoothstep(0.,.85,layers.a/255.);
        vec3 ink=mix(cityInk(city,roads),campusInk(city,roads),smoothstep(.35,.95,layers.a/255.));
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
        lit=surfaceLight(tint,ground,n,openWater?0.:r>0.?.2:.78,openWater?1.:.65,1.,openWater?.92:r==1.?.90:.80,openWater?0.:.02);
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
    }`}),Z2=new f2.Group,$2=72,Q2=[],M2=new Uint32Array((J.cols-1)*(J.rows-1)*6),M=0,w=new f2.BufferAttribute(M2,1);for(let P=0;P<J.rows-1;P+=$2)for(let b=0;b<J.cols-1;b+=$2){let i=Math.min(b+$2,J.cols-1),o=Math.min(P+$2,J.rows-1),V2=M,A2=1/0,I2=-1/0;for(let D2=P;D2<=o;D2++)for(let m2=b;m2<=i;m2++){let L2=D2*J.cols+m2;if(A2=Math.min(A2,A[L2]),I2=Math.max(I2,A[L2]),D2===o||m2===i)continue;M2[M++]=L2,M2[M++]=L2+J.cols,M2[M++]=L2+1,M2[M++]=L2+J.cols,M2[M++]=L2+J.cols+1,M2[M++]=L2+1}let z=new f2.BufferGeometry;z.setAttribute("position",J2),z.setAttribute("normal",e),z.setIndex(w),z.setDrawRange(V2,M-V2),z.boundingBox=new f2.Box3(new f2.Vector3(S+b*O,A2/100,F+P*O),new f2.Vector3(S+i*O,I2/100,F+o*O)),z.boundingSphere=z.boundingBox.getBoundingSphere(new f2.Sphere);let z2=new f2.Mesh(z,C);Q2.push(z2),Z2.add(z2)}let p=new f2.ShaderMaterial({uniforms:c,defines:{...v,SOLID:1},vertexShader:C.vertexShader,fragmentShader:C.fragmentShader}),s=[];for(let P=0;P<J.rows-1;P+=$2)for(let b=0;b<J.cols-1;b+=$2)s.push([b,P,Math.min(b+$2,J.cols-1),Math.min(P+$2,J.rows-1)]);Z8.then(()=>V6(Q.image)).then((P)=>{if(!P)return;let b=s.map(([o,V2,A2,I2])=>{let z=Math.max(0,Math.floor(o/(J.cols-1)*P.width)-1),z2=Math.min(P.width-1,Math.ceil(A2/(J.cols-1)*P.width)+1),D2=Math.max(0,Math.floor(V2/(J.rows-1)*P.height)-1),m2=Math.min(P.height-1,Math.ceil(I2/(J.rows-1)*P.height)+1);for(let L2=D2>>4;L2<=m2>>4;L2++)for(let h2=z>>4;h2<=z2>>4;h2++)if(!P.full[L2*P.cols+h2])return!1;return!0});if(!b.some(Boolean))return;let i=new f2.Mesh(new f2.BufferGeometry,p);i.geometry.setAttribute("position",new f2.Float32BufferAttribute(new Float32Array(9),3)),i.geometry.setAttribute("normal",new f2.Float32BufferAttribute(new Float32Array(9),3)),i.frustumCulled=!1,N8(i,()=>{i.geometry.dispose(),Q2.forEach((o,V2)=>{if(b[V2])o.material=p}),V()})}).catch((P)=>console.warn("Ground coverage",P));let d=new f2.BufferGeometry;d.setAttribute("position",J2),d.setAttribute("normal",e),d.setIndex(w),d.boundingBox=Q2.reduce((P,b)=>P.union(b.geometry.boundingBox),new f2.Box3),d.boundingSphere=d.boundingBox.getBoundingSphere(new f2.Sphere);let K2=new f2.Mesh(d,C);K2.visible=!1,Z2.add(K2);let N2=new Map;function X2(P){if(N2.has(P))return N2.get(P);let b=Math.ceil((J.cols-1)/P),i=Math.ceil((J.rows-1)/P),o=new Uint32Array(b*i*6),V2=0;for(let I2=0;I2<J.rows-1;I2+=P)for(let z=0;z<J.cols-1;z+=P){let z2=Math.min(z+P,J.cols-1),D2=Math.min(I2+P,J.rows-1),m2=I2*J.cols+z,L2=I2*J.cols+z2,h2=D2*J.cols+z,x2=D2*J.cols+z2;o[V2++]=m2,o[V2++]=h2,o[V2++]=L2,o[V2++]=h2,o[V2++]=x2,o[V2++]=L2}let A2=new f2.BufferAttribute(o.subarray(0,V2),1);return N2.set(P,A2),A2}return{mesh:Z2,height:j,info:J,thematic:c,merge(P,b=1){let i=b===!0?2:b||1,o=i>1?X2(i):w;if(d.index!==o)d.setIndex(o);if(K2.visible===P)return;K2.visible=P;for(let V2 of Q2)V2.visible=!P},detail(P,b,i){if(P<0.6&&!f)f=!0,m1(()=>S1($+"lawn-field.webp",{priority:"low"})).then((o)=>{o.format=f2.RedFormat,o.generateMipmaps=!1,o.minFilter=f2.LinearFilter,o.magFilter=f2.LinearFilter,o.needsUpdate=!0,c.lawnField.value=o,c.lawnReady.value=1,V()}).catch(()=>{f=!1});if(P>=0.16||c.sportReady.value||a)return;if(!J.sportsBounds?.some(([o,V2,A2,I2])=>b.x+i>=o&&b.x-i<=A2&&b.z+i>=V2&&b.z-i<=I2))return;a=!0,_3("athletics-grain").then((o)=>{c.sportGrain.value=o,c.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{a=!1})},onChange(P){V=P},set(P,b){if(P==="baseline"&&b===1)E("satellite","sentinel-rgb.webp");if(P==="canopyHeights"&&b)E("chm","canopy.png",!0);if((P==="contours"||P==="districtView")&&b)E("districtTex","districts.png");c[P].value=b}}}async function V6($){let Z=$?.width,X=$?.height;if(!Z||!X||typeof OffscreenCanvas!=="function")return null;let N=Math.ceil(Z/16),I=Math.ceil(X/16),J=new Uint8Array(N*I).fill(1),G=128,Q=new OffscreenCanvas(Z,G),D=Q.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let H=0;H<X;H+=G){let W=Math.min(G,X-H);D.clearRect(0,0,Z,G),D.drawImage($,0,H,Z,W,0,0,Z,W);let Y=D.getImageData(0,0,Z,W).data;for(let B=0;B<W;B++){let V=(H+B>>4)*N,U=B*Z*4;for(let E=0;E<Z;E++)if(Y[U+E*4+3]<1)J[V+(E>>4)]=0}await new Promise((B)=>setTimeout(B,0))}return{width:Z,height:X,cols:N,full:J}}import*as B1 from"three";function t0($,Z){let{band:X,stroke:N,crossing:I,polygon:J,guideArrow:G}=Z;for(let Q of $){let A=function(F,_,L){if(!E.has(F))E.set(F,{type:_,points:[]});E.get(F).points.push(L)},S=function(F=new Set){for(let[_,L]of E)if(!F.has(_)){if(L.points.length>=2)N(L.type,L.points);E.delete(_)}},D=Q.sections,H=Q.axis==="x",W=Q.name==="成府路",Y=(F,_)=>H?[F,_]:[_,F],B=(F)=>Q.openings.some(([_,L])=>F>=_&&F<=L),V=(F,_,L)=>{let[O,j,q,J2,t]=F;return Y(O,_<0?j+(q-j)*L:J2+(t-J2)*L)};for(let F of Q.links){let _=F.kind==="footway",L=F.kind==="cycleway";Z.link(F.points,_?2.2:L?3.3:F.kind==="service"?4.2:6,_?"#b9b2a2":L?"#93958d":"#777a76",_?2:1)}let U=(F,_)=>Q.shoulderOpenings[F].some(([L,O])=>_>=L&&_<=O),E=new Map;for(let F=0;F<D.length;F++){let t=function(e,a,f){J2.add(e),A(e,a,f)},[_,L,O,j,q]=D[F];if(F){let[e,a,f,c,v]=D[F-1],C=(_+e)/2,Z2=($2,Q2,M2,M,w,p,s)=>X(Y(e,$2),Y(e,Q2),Y(_,M2),Y(_,M),w,p,s);Z2(a,v,q,L,"#757775",0.09,1);{if(!B(C)&&(c-f>0.45||j-O>0.45))Z2(f,c,j,O,W?"#b5b2a5":"#9caa82",0.115,W?2:1);if(!H&&!U(1,C)){let $2=(Q2)=>Q2<135?1.15+0.8*Math.max(0,(Q2+460)/595):2.1;Z2(v,v+$2(e),q+$2(_),q,"#b8ad9c",0.074,2)}else if(W)for(let $2 of[-1,1]){if(U($2<0?0:1,C))continue;let Q2=$2<0?a:v,M2=$2<0?L:q;Z2(Q2,Q2+$2*1.5,M2+$2*1.5,M2,"#a4a58a",0.092,1),Z2(Q2+$2*1.5,Q2+$2*4.7,M2+$2*4.7,M2+$2*1.5,"#999a93",0.087,1)}}}if(B(_)){S();continue}let J2=new Set;if(j-O<0.45)t("center","opposing",Y(_,(j+O)/2));for(let e of[-1,1]){let a=e<0?L:q;if(!U(e<0?0:1,_))t("edge"+e,"edge",Y(_,a-e*0.28));if(Q.dividedRuns.some(([c,v,C])=>c===e&&_>=v&&_<=C)){let c=Q.dividedLanes;for(let v=1;v<c;v++)t(e+"lane"+v,"lane",V(D[F],e,v/c))}else if(H)t("cycle"+e,"edge",Y(_,a-e*2.65));if(F%22===12){let c=(H?1:-1)*e;G(V(D[F],e,0.5),H?[c,0]:[0,c])}}S(J2)}S();for(let F of Q.crossingStations){let _=D.findIndex((t)=>t[0]>=F);if(_<=0)continue;let L=D[_-1],O=D[_],j=(F-L[0])/(O[0]-L[0]),q=(t)=>L[t]+j*(O[t]-L[t]),J2=q(3)-q(2)>1?[[q(1),q(2)],[q(3),q(4)]]:[[q(1),q(4)]];for(let[t,e]of J2)I([Y(F,t+0.25),Y(F,e-0.25)],4);for(let t of[-1,1]){let e=(H?1:-1)*t,a=F-e*4.1,f=t<0?q(1):q(3),c=t<0?q(2):q(4);N("stop",[Y(a,f+0.25),Y(a,c-0.25)])}}if(!H){let F=D.find((q)=>q[0]>=144),_=D.find((q)=>q[0]>=168),L=(F[2]+F[3])/2,O=(_[2]+_[3])/2,j=(q)=>Y(F[0]+(_[0]-F[0])*q,L+(O-L)*q);for(let q=1;q<11;q++){let J2=q/11,[t,e]=j(J2),a=J2*1.75;J([[t-a,e+0.85],[t+a,e-0.85],[t+a,e-0.55],[t-a,e+1.15]],"#e2decd",0.158)}}}}function e0($,Z){let{stroke:X,polygon:N,profile:I,atDistance:J,flat:G,quad:Q,beam:D}=Z;for(let H of $.edges)X("seam",H);for(let H of $.observedEdges)X("curbJoint",H);for(let H of $.parking)N(H.ring,"#96948b",0.074);for(let H of $.bikes)N(H.ring,"#b2aa9b",0.074);for(let H of $.parking)for(let W of H.rows)X("parking",W);for(let H of $.bikes)for(let[W,Y]of H.rows){let B=G(...W,0.73),V=G(...Y,0.73);D(G(...W,0.07),B,0.052,"#827e72"),D(B,V,0.052,"#a29e92"),D(V,G(...Y,0.07),0.052,"#827e72")}for(let H of $.stairs){let W=I(H.points,1.25),Y=W.at(-1).d,B=H.count||Math.max(2,Math.round(Y/0.43)),V=(A,S)=>[-1,1].map((F)=>G(A.x+F*A.nx*H.width/2,A.z+F*A.nz*H.width/2,S)),U=V(W[0],0.085),E;for(let A=1;A<=B;A++){let S=V(J(W,A*Y/B),0.085),F=Math.max(...[...U,...S].map((L)=>L[1])),_=([L,,O],j)=>[L,j,O];if(Q(_(U[0],F),_(U[1],F),_(S[1],F),_(S[0],F),A%2?"#b1aa97":"#b9b19e"),E!==void 0)Q(_(U[0],E),_(U[1],E),_(U[1],F),_(U[0],F),"#948d7c");E=F,U=S}}for(let H of $.fixtures){let[W,Y]=H.p;if(H.type==="bollard"){D(G(W,Y,0.04),G(W,Y,0.85),0.18,"#787971");continue}let[B,V]=H.dir,U=(E,A,S)=>G(W+E*B-A*V,Y+E*V+A*B,S);if(D(U(-1.4,0,0),U(-1.4,0,2.4),0.08,"#827f73"),D(U(-1.4,0,1.8),U(-1.4,0,2.35),0.34,"#78968c"),H.bench)D(U(-0.8,0,0.48),U(0.8,0,0.48),0.31,"#928978");if(H.shelter){for(let E of[-1.6,1.6])D(U(E,0.5,0),U(E,0.5,2.35),0.09,"#83887f");Q(U(-2,-0.8,2.38),U(2,-0.8,2.38),U(2,0.8,2.48),U(-2,0.8,2.48),"#9caca6")}}}var F3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function $7($,Z,X=F3.crosswalk.depth,N){let{bar:I,gap:J}=F3.crosswalk,G=$.at(-1).d,Q=Math.floor((G+J)/(I+J)),D=(G-(Q-1)*(I+J))/2,H=[];for(let W=0;W<Q;W++){let Y=Z($,D+W*(I+J)),[B,V]=N||[Y.nx,Y.nz],U=X/(2*Math.hypot(B,V));H.push([[-1,1].map((E)=>[Y.x+E*B*U,Y.z+E*V*U]),I])}return H}var D6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function p3({center:$,direction:Z,length:X,movement:N}){let I=Math.hypot(...Z),J=Z[0]/I,G=Z[1]/I;return D6[N].map(([Q,D])=>[$[0]+X*(D*J+Q*G),$[1]+X*(D*G-Q*J)])}var L8="#eee9d9",A3="#c7c6b6",m3=new Map;function c1($){if(!m3.has($))m3.set($,[1,3,5].map((Z)=>parseInt($.slice(Z,Z+2),16)/255));return m3.get($)}var J7="#6b6d6a",U6="#999791";async function Z7(){let $=p8("art/environment/city-first.webp"),[Z,X,N]=await Promise.all([D1("art/3d/surfaces.json",{fetcher:z1}),D1("data/zhongguancun-avenue.json",{fetcher:z1}),m1((G)=>S1($||"art/environment/city-preview.webp?v=16200",G?{cache:"reload"}:void 0))]);N.anisotropy=4,O2.envCityMap.value=N,N.userData.standIn=Boolean($);let I=(G)=>D1(G,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=Z8.then(()=>Promise.all([I("art/3d/paving.bin.gz"),I("art/3d/bridge-decks.bin.gz")])).then(([G,Q])=>({packed:G,deckBuffer:Q}));return{data:Z,avenue:X,context:N,heavy:J}}function K7($,Z,X,N,{data:I,avenue:J,context:G,heavy:Q}){let D=G,{height:H}=Z,W=new B1.Group,Y=new B1.Group,B=new B1.Group,V=new Map;$.add(W,Y),B.visible=!1,W.add(B);let[U,E,A,S]=M8,F=new B1.PlaneGeometry(A-U,S-E,180,150);F.rotateX(-Math.PI/2),F.translate((A+U)/2,0,(E+S)/2);let _=F.attributes.position;for(let v=0;v<_.count;v++)_.setY(v,N(_.getX(v),_.getZ(v))-0.7);let L=new B1.ShaderMaterial({uniforms:Z.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;vec4 v=modelViewMatrix*vec4(p,1.);v.z-=60.;gl_Position=projectionMatrix*v;}",fragmentShader:`${q1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        gl_FragColor=vec4(mix(envHaze,cityGround(c,p,vec3(0.,1.,0.),roads),c.b),waterMask?.97:1.);}`}),O=new B1.Mesh(F,L);O.renderOrder=y0,$.add(O);let j=!1,q=0;if(D.userData.standIn)S8.then(()=>m1(()=>S1("art/environment/city-preview.webp?v=16200"))).then((v)=>{if(v.anisotropy=4,O2.envCityMap.value===D)O2.envCityMap.value=v,X();D.dispose(),D=v},(v)=>console.warn("City map",v));function J2(v){let C=Y1().textureSize>=1024?6:3;if(j||v>C||Date.now()<q)return;j=!0,$3.then(()=>S1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((Z2)=>{Z2.anisotropy=4,O2.envCityMap.value=Z2,D.dispose(),X()},()=>{j=!1,q=Date.now()+30000})}let t=[],e=!1,f={data:I,roads:W,sports:Y,outer:O,guide:B,detail:J2,setWide:(v)=>{e=v;for(let C of t)C.setWide(v)}};Promise.all([Q,P8()]).then(([v])=>c(v)).catch((v)=>console.error("Campus surfaces",v));function c({packed:v,deckBuffer:C}){function Z2(T,k,m,y,r,H2=0){let G2=T.id+":"+Math.floor(k[0]/175)+","+Math.floor(k[2]/175),F2=V.get(G2);if(!F2)F2={group:T,p:[],c:[],k:[]},V.set(G2,F2);F2.p.push(...k,...m,...y),F2.c.push(...r,...r,...r),F2.k.push(H2,H2,H2)}function $2(T,k,m){return[T,H(T,k)+m,k]}function Q2(T,k,m,y,r,H2,G2=0){Z2(T,k,m,y,H2,G2),Z2(T,k,y,r,H2,G2)}let M2=new B1.ShaderMaterial({side:B1.DoubleSide,uniforms:Z.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${q1}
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
    }`});function M(T,k=2.4){let m=[],y=0;for(let r=1;r<T.length;r++){let[H2,G2]=T[r-1],[F2,E2]=T[r],q2=F2-H2,Y2=E2-G2,R2=Math.hypot(q2,Y2);if(R2<0.003)continue;let k2=Math.ceil(R2/k);for(let C2=0;C2<k2;C2++)m.push([H2+q2*C2/k2,G2+Y2*C2/k2,y+R2*C2/k2]);y+=R2}if(y)m.push([...T.at(-1),y]);return m.map(([r,H2,G2],F2)=>{let E2=m[Math.max(0,F2-1)],q2=m[Math.min(m.length-1,F2+1)],Y2=q2[0]-E2[0],R2=q2[1]-E2[1],k2=Math.hypot(Y2,R2)||1;return{x:r,z:H2,d:G2,nx:-R2/k2,nz:Y2/k2}})}function w(T,k,m){let y=T.x+k*T.nx,r=T.z+k*T.nz;return[y,m===null?H(y,r):m,r]}function p(T,k,m){let y={};for(let r of["x","z","nx","nz","d"])y[r]=T[r]+(k[r]-T[r])*m;return y}function s(T,k,m,y,r,H2,G2=0,F2=null){let E2=c1(r);for(let q2=1;q2<k.length;q2++){let Y2=k[q2-1],R2=k[q2];if(R2.d<=Y2.d)continue;for(let k2=Y2.d;k2<R2.d-0.00001;){let C2=F2?F2[0]+F2[1]:1,x=k2-Math.floor((k2+0.0000001)/C2)*C2,U2=!F2||x<F2[0]-0.0000001,w2=F2?Math.min(R2.d,k2-x+(U2?F2[0]:C2)):R2.d;if(U2){let S2=p(Y2,R2,(k2-Y2.d)/(R2.d-Y2.d)),o2=p(Y2,R2,(w2-Y2.d)/(R2.d-Y2.d)),c2=[[S2,-1],[S2,1],[o2,1],[o2,-1]].map(([l2,Z1])=>{let v2=w(l2,m+Z1*y/2,null);return v2[1]+=H2,v2});Q2(T,...c2,E2,G2)}k2=w2}}}function d(T,k,m,y,r){let H2=new B1.Vector3(...k),G2=new B1.Vector3(...m),F2=G2.clone().sub(H2).normalize(),E2=new B1.Vector3().crossVectors(F2,Math.abs(F2.y)>0.9?new B1.Vector3(1,0,0):new B1.Vector3(0,1,0)).normalize().multiplyScalar(y/2),q2=new B1.Vector3().crossVectors(F2,E2).normalize().multiplyScalar(y/2),Y2=(x)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([U2,w2])=>x.clone().addScaledVector(E2,U2).addScaledVector(q2,w2).toArray()),R2=Y2(H2),k2=Y2(G2),C2=c1(r);for(let x=0;x<4;x++)Q2(T,R2[x],R2[(x+1)%4],k2[(x+1)%4],k2[x],C2);Q2(T,...k2,C2)}let K2=new DataView(v);for(let T=0;T<K2.byteLength;T+=14){let k=K2.getUint16(T+12,!0),m=[0,4,8].map((y)=>$2(K2.getInt16(T+y,!0)/16,K2.getInt16(T+y+2,!0)/16,0.032));Z2(W,...m,c1(k===1?J7:k===4?"#a09b90":U6),k)}let N2=new DataView(C);for(let T=0;T<N2.byteLength;T+=40){if(N2.getUint8(T+39))continue;let k=[0,12,24].map((m)=>[0,4,8].map((y)=>N2.getFloat32(T+m+y,!0)));Z2(W,...k,[36,37,38].map((m)=>N2.getUint8(T+m)/255))}function X2(T,k){let m=1;while(m<T.length-1&&T[m].d<k)m++;let y=T[m-1],r=T[m];return p(y,r,B1.MathUtils.clamp((k-y.d)/(r.d-y.d),0,1))}function P(T,k,m=0){let y=F3[T];s(W,k,m,y.width,y.color||L8,y.lift??0.158,0,y.pattern)}function b(T,k,m){for(let[y,r]of $7(M(T,1),X2,k,m))s(W,M(y,1),0,r,"#dedbcc",0.162)}function i(T,k,m){let y=B1.ShapeUtils.triangulateShape(T.map(([r,H2])=>new B1.Vector2(r,H2)),[]);for(let r of y)Z2(W,...r.map((H2)=>$2(...T[H2],m)),c1(k))}let o=J.sections,V2=(T)=>J.openings.some(([k,m])=>T>=k&&T<=m);function A2(T,k,m){return $2(T,k,m)}function I2(T,k){if(k<o[0][0]||k>o.at(-1)[0])return!1;let m=Math.min(o.length-1,Math.round((k-o[0][0])/2));return T>=o[m][1]-0.45&&T<=o[m][3]+0.45}function z(T,k){let m=T.findIndex((G2)=>G2[0]>=k);if(m<=0)return m===0?T[0]:T.at(-1);let y=T[m-1],r=T[m],H2=(k-y[0])/(r[0]-y[0]);return y.map((G2,F2)=>G2+(r[F2]-G2)*H2)}let z2=J.junction.verges;for(let T=1;T<o.length;T++){let[k,m,,y]=o[T-1],[r,H2,,G2]=o[T];if(k<z2[0][0]||r>z2.at(-1)[0]||V2((k+r)/2))continue;let[,F2,E2]=z(z2,k),[,q2,Y2]=z(z2,r);for(let[R2,k2,C2,x]of[[F2,m,H2,q2],[y,E2,Y2,G2]])Q2(W,$2(R2,k,0.052),$2(k2,k,0.052),$2(C2,r,0.052),$2(x,r,0.052),c1("#9a958b"),2)}for(let T of J.sides){let k=M(T.points,1.7),m=T.kind==="footway",y=T.kind==="cycleway";s(W,k,0,m?2.45:y?3.1:4.4,m?"#9c968c":y?"#878883":J7,0.067,m?2:1)}for(let T=1;T<o.length;T++){let[k,m,y,r]=o[T-1],[H2,G2,F2,E2]=o[T],q2=(Y2,R2,k2,C2,x,U2,w2)=>{let S2=Math.max(1,Math.ceil(Math.max(Math.abs(R2-Y2),Math.abs(k2-C2))/2));for(let o2=0;o2<S2;o2++){let c2=o2/S2,l2=(o2+1)/S2;Q2(W,A2(Y2+(R2-Y2)*c2,k,x),A2(Y2+(R2-Y2)*l2,k,x),A2(C2+(k2-C2)*l2,H2,x),A2(C2+(k2-C2)*c2,H2,x),c1(U2),w2)}};if(q2(m,y,F2,G2,0.09,"#767875",1),q2(y,r,E2,F2,0.09,"#777975",1),!V2((k+H2)/2))q2(y-0.22,y+0.22,F2+0.22,F2-0.22,0.16,"#c2baa1",0),q2(m-0.16,m+0.1,G2+0.1,G2-0.16,0.12,"#a8a596",0),q2(r-0.1,r+0.16,E2+0.16,E2-0.1,0.12,"#a8a596",0);if(T%28===0&&!V2(k))for(let[Y2,R2]of[[(m+y)/2,1],[(y+r)/2,-1]]){let k2=(x,U2)=>$2(Y2+U2,k+R2*x,0.18),C2=c1("#afd6d9");Q2(B,k2(-1.9,-0.18),k2(-1.9,0.18),k2(0.3,0.18),k2(0.3,-0.18),C2),Z2(B,k2(0.3,-0.72),k2(0.3,0.72),k2(2,0),C2)}}for(let T of J.markings)if(T.type==="crosswalk")b(T.points,T.depth,T.axis);else if(T.type==="arrow")i(p3(T),L8,0.16);else P(T.type,M(T.points,1.4));let D2={profile:M,atDistance:X2,flat:$2,crossing:b,polygon:i,link:(T,k,m,y)=>s(W,M(T,1.8),0,k,m,0.068,y),stroke:(T,k)=>P(T,M(k,1.4)),beam:(T,k,m,y)=>d(W,T,k,m,y),quad:(T,k,m,y,r)=>Q2(W,T,k,m,y,c1(r)),band:(T,k,m,y,r,H2,G2)=>{let F2=Math.max(1,Math.ceil(Math.max(Math.hypot(k[0]-T[0],k[1]-T[1]),Math.hypot(m[0]-y[0],m[1]-y[1]))/2)),E2=(q2,Y2,R2)=>$2(q2[0]+(Y2[0]-q2[0])*R2/F2,q2[1]+(Y2[1]-q2[1])*R2/F2,H2);for(let q2=0;q2<F2;q2++)Q2(W,E2(T,k,q2),E2(T,k,q2+1),E2(y,m,q2+1),E2(y,m,q2),c1(r),G2)},guideArrow:(T,k)=>{let m=p3({center:T,direction:k,length:3.6,movement:"through"}),y=B1.ShapeUtils.triangulateShape(m.map(([r,H2])=>new B1.Vector2(r,H2)),[]);for(let r of y)Z2(B,...r.map((H2)=>$2(...m[H2],0.18)),c1("#afd6d9"))}};t0(I.citySections,D2),e0(I.campusStreets,D2);function m2(T,k){return I.citySections.some((m)=>{let[y,r]=m.axis==="x"?[T,k]:[k,T];if(y<m.sections[0][0]||y>m.sections.at(-1)[0])return!1;let[,H2,,,G2]=z(m.sections,y);return r>=H2-1&&r<=G2+1&&m.crossingStations.some((F2)=>Math.abs(F2-y)<9)})}for(let{p:T,axis:k,width:m}of I.crossings){let[y,r]=T,[H2,G2]=k,F2=-G2,E2=H2;if(I2(y,r)||m2(y,r))continue;b([[y-F2*m/2,r-E2*m/2],[y+F2*m/2,r+E2*m/2]],3.3)}for(let T of I.imagePaint.filter((k)=>!I2(...k.points[0])))s(W,M(T.points),0,T.width,T.color,0.121);for(let[,T]of I.curbs){let k=M(T,1);for(let m=1;m<k.length;m++){let y=k[m-1],r=k[m];d(W,[y.x,H(y.x,y.z)+0.12,y.z],[r.x,H(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let L2=[];for(let{p:T,axis:k,width:m}of I.signals){if(L2.some((q2)=>Math.hypot(q2[0]-T[0],q2[1]-T[1])<9))continue;L2.push(T);let[y,r]=k,H2=T[1]+y*(m/2+0.8),G2=T[0]-r*(m/2+0.8);if(I2(...T)){let[,q2,,Y2]=z(o,H2);G2=r>0?q2-0.7:Y2+0.7}let F2=H(G2,H2);d(W,[G2,F2,H2],[G2,F2+4.5,H2],0.14,A3);let E2=[G2+r*2.8,F2+4.35,H2-y*2.8];d(W,[G2,F2+4.35,H2],E2,0.13,A3),d(W,[E2[0],E2[1]-0.72,E2[2]],E2,0.3,"#404845");for(let q2=0;q2<3;q2++){let Y2=[E2[0]-y*0.17,E2[1]-0.13-0.23*q2,E2[2]-r*0.17];d(W,Y2,[Y2[0]-y*0.05,Y2[1],Y2[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][q2])}}let h2=new Map,x2=(T)=>T.join(",");for(let T of I.bridges.filter((k)=>k.part==="span")){let k=Math.max(...T.points.map(([m,y])=>H(m,y)))+5.15;for(let m of T.points)h2.set(x2(m),k)}for(let T of I.bridges){let k=T.part==="stairs",m=T.points,y=M(m,k?0.38:1.4);if(!y.length)continue;let r=y.at(-1).d,H2=h2.get(x2(m[0]))??H(...m[0])+5.15,G2=H(...m.at(-1))+0.1,F2=Math.max(1,Math.round((H2-G2)/0.155)),E2=(Y2)=>k?H2+(G2-H2)*Math.round(Y2/r*F2)/F2:H2,q2=-10;for(let Y2=0;Y2<y.length;Y2++){let R2=y[Y2],k2=E2(R2.d);if(Y2){let C2=y[Y2-1],x=E2(C2.d),U2=c1("#aea99b"),w2=T.width/2,S2=w(C2,-w2,x),o2=w(C2,w2,x),c2=w(R2,w2,x),l2=w(R2,-w2,x);if(Q2(W,S2,o2,c2,l2,U2),k&&x!==k2)Q2(W,l2,c2,w(R2,w2,k2),w(R2,-w2,k2),c1("#877f70"));for(let Z1 of[-1,1]){let v2=Z1*w2;Q2(W,w(C2,v2,x),w(R2,v2,x),w(R2,v2,k2-0.38),w(C2,v2,x-0.38),c1("#837d70"));for(let M1 of[0.52,1.08])d(W,w(C2,v2,x+M1),w(R2,v2,k2+M1),0.078,A3)}}if(R2.d-q2>=2.05||Y2===y.length-1){for(let C2 of[-1,1])d(W,w(R2,C2*T.width/2,k2),w(R2,C2*T.width/2,k2+1.08),0.086,A3);q2=R2.d}}if(!k)for(let Y2 of[y[0],y.at(-1)])d(W,[Y2.x,H(Y2.x,Y2.z),Y2.z],[Y2.x,H2-0.38,Y2.z],0.6,"#959184")}for(let[T,k]of I.sportsPaint)s(Y,M(k,1.65),0,T,L8,0.082);for(let[T,k,m,y]of I.goals){let r=H((T[0]+k[0])/2,(T[1]+k[1])/2)+0.055,H2=(G2,F2,E2=0)=>[G2[0]-m[0]*E2,r+F2,G2[1]-m[1]*E2];for(let G2 of[T,k])d(Y,H2(G2,0),H2(G2,y),0.1,L8),d(Y,H2(G2,y),H2(G2,y*0.77,1.1),0.07,L8),d(Y,H2(G2,y*0.77,1.1),H2(G2,0,1.5),0.07,L8);d(Y,H2(T,y),H2(k,y),0.1,L8),d(Y,H2(T,y*0.77,1.1),H2(k,y*0.77,1.1),0.07,L8)}let t2=new Map;for(let T of V.values()){if(!t2.has(T.group))t2.set(T.group,[]);t2.get(T.group).push({position:T.p,tint:T.c,surface:T.k})}for(let[T,k]of t2)t.push(U3(T,M2,k,{position:3,tint:3,surface:1}));for(let T of t)T.setWide(e);for(let T of[W,Y])T.traverse((k)=>{if(k.isMesh)k.renderOrder=G3});V.clear(),X()}return f}import*as c8 from"three";function X7($,Z,X,N,I,J,G){let Q=window.CAMPUS,D=[],H=new c8.Vector3,W=null;function Y(C){if(!G||C.button>0)return;W={id:C.currentTarget.dataset.id,x:C.clientX,y:C.clientY,pointer:C.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",C)),C.preventDefault()}addEventListener("pointerup",(C)=>{if(!W||C.pointerId!==W.pointer)return;let{id:Z2,x:$2,y:Q2}=W;if(W=null,Z2&&Math.hypot(C.clientX-$2,C.clientY-Q2)<6)setTimeout(()=>I(Z2))},!0),addEventListener("pointercancel",()=>{W=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(C){let Z2=Z.get(C.id);if(Z2){let Q2=C.campus==="thu"&&C.point;return new c8.Vector3(Q2?Q2[0]:Z2.origin[0],Z2.bounds[4]+1.3,Q2?Q2[1]:Z2.origin[2])}let $2=C.point;if(!$2){let Q2=(C.x-Q.screenOrigin[0])/2.1213203436,M2=(C.y-Q.screenOrigin[1])/1.0606601718;$2=[(Q2+M2)/2,(M2-Q2)/2]}return new c8.Vector3($2[0],N.height(...$2)+0.5,$2[1])}let U={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},E=Object.fromEntries(Object.entries(U).filter(([,C])=>C)),A=new Map;for(let C of $.values()){let Z2=V(C);if(!Number.isFinite(Z2.x)||!Number.isFinite(Z2.z))continue;let $2=B.indexOf(C.district);A.set(C.id,{id:C.id,name:C.name,short:E[C.id],district:C.district,pt:Z2,rank:X.has(C.id)||C.major?-1:$2<0?6:$2,known:!["未命名","待核","未核名","地图单体"].some((Q2)=>C.name.includes(Q2)),source:C.source,title:[C.name,...C.aliases||[]].join(" · ")})}let S=new Map,F=new Map,_=(C,Z2)=>Math.floor(C/30)+","+Math.floor(Z2/30);for(let C of A.values()){let Z2=_(C.pt.x,C.pt.z);if(!F.has(Z2))F.set(Z2,[]);F.get(Z2).push(C)}for(let C of A.values()){let Z2=Math.floor(C.pt.x/30),$2=Math.floor(C.pt.z/30);for(let Q2=-1;Q2<=1;Q2++)for(let M2=-1;M2<=1;M2++)for(let M of F.get(Z2+Q2+","+($2+M2))||[]){if(M===C||C.name.length<2||M.name.length<2||!(C.name.includes(M.name)||M.name.includes(C.name)))continue;if((C.pt.x-M.pt.x)**2+(C.pt.z-M.pt.z)**2>900)continue;if(!S.has(C.id))S.set(C.id,[]);S.get(C.id).push(M.id)}}let L=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],O=[...A.values()].sort((C,Z2)=>C.rank-Z2.rank),j=L.map(([C,Z2])=>A.has(C)?{...A.get(C),name:Z2||A.get(C).name,priority:!0}:null).filter(Boolean),q=new Set(j.map((C)=>C.id)),J2=O.filter((C)=>$.get(C.id)?.major&&!q.has(C.id)),t=420,e={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},a=[...A.values()].filter((C)=>C.known&&((C.id in U)||(C.district in e))&&!q.has(C.id)&&C.name.length>=2&&C.name.length<=12).map((C)=>({...C,weight:C.id in U?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(C.name)?0.8:e[C.district]})),f=N.info.labels.map(([C,Z2,$2])=>({pt:new c8.Vector3(C,$2-N.info.datum+0.12,Z2),n:$2,name:$2+" m"})),c=N.info.laser.map(([C,Z2,$2,Q2,M2,M,w])=>({pt:new c8.Vector3(C,N.height(C,Z2)+0.3,Z2),name:$2.toFixed(2)+" m · "+Q2,title:M2+" · "+M+" · "+w}));function v(C,Z2,$2,Q2,M2){let{clientWidth:M,clientHeight:w}=Z2,p=M2.density==="major",s=[],d=new Set,K2=new Set,N2=0,X2=M<600?12:28,P=M<600?42:55;function b(z,z2,D2=!1){if(!z)return;if(H.copy(z.pt),M2.flat&&z2==="name")H.y=N.height(H.x,H.z)+0.5;if(H.project(C),H.z<-1||H.z>1||Math.abs(H.x)>1||H.y<-1||!D2&&H.y>1)return;let m2=z2==="minor";if(m2)z2="name";let L2=(H.x+1)*M/2,h2=D2?Math.max(40,(1-H.y)*w/2):(1-H.y)*w/2,x2=(z.name.length*(m2?10.5:z2==="name"||z2==="zone"?12:6.5)+(m2?12:16))/2;if(L2<x2||L2>M-x2||h2<23||h2>w-8)return;if(!D2&&p&&z2==="name"&&(h2<Math.min(80,w*0.16)||h2>w-Math.min(95,w*0.12)))return;let t2=m2?6:p?X2:4,T=m2?26:p?P:25;if(!D2&&(d.has(z.name)||S.get(z.id)?.some((G2)=>K2.has(G2))||s.some(([G2,F2,E2])=>Math.abs(G2-L2)<E2+x2+t2&&Math.abs(F2-h2)<T)))return;let k=D[N2];if(!k)k=document.createElement("button"),k.type="button",k.onpointerdown=Y,k.onclick=(G2)=>{if((!G||G2.detail===0)&&k.dataset.id)I(k.dataset.id)},D.push(k),J.append(k);if(N2++,k.hidden)k.hidden=!1;let m=z2==="name"?"marker"+(z.id===Q2?" selected":m2?" minor":""):"height-label "+z2;if(k.className!==m)k.className=m;if(k.textContent!==z.name)k.textContent=z.name;let y=z.title||z.name,r=z.id||"",H2=z2==="name"?0:-1;if(k.title!==y)k.title=y;if(k.dataset.id!==r)k.dataset.id=r;if(k.tabIndex!==H2)k.tabIndex=H2;if(k.style.translate=Math.round(L2)+"px "+Math.round(h2)+"px",s.push([L2,h2,x2]),z2==="name"){if(d.add(z.name),z.id)K2.add(z.id)}}let i=M2.density!=="none";if(i&&M2.zones)for(let z of M2.zones)b(z,"zone");if(i){let z=A.get(Q2),z2=M2.focusPin?.id===Q2?M2.focusPin.pt:null,D2=z&&M2.top?.(Q2);b(z&&z2?{...z,pt:z2}:z&&D2>z.pt.y-1.3?{...z,pt:z.pt.clone().setY(D2+1.3)}:z,"name",!0)}if(M2.laser)for(let z of c)b(z,"laser");if(M2.contours){for(let z of f)if(z.n%M2.interval===0)b(z,"contour")}let o=Z.get(Q2)?.bounds||$.get(Q2)?.bounds,V2=o?(z)=>z.x>o[0]-4&&z.x<o[3]+4&&z.z>o[2]-4&&z.z<o[5]+4:()=>!1,A2=O;if(M2.density==="major"){for(let z of J2)H.copy(z.pt).project(C),z.distance=H.x**2+H.y**2;A2=[...j,...J2.sort((z,z2)=>z.distance-z2.distance)]}let I2=Math.max(4,Math.min(10,Math.round(M*w/60000)+1));if(i)for(let z of A2){if(M2.density==="major"&&d.size>=I2)break;if(!z.known||z.id===Q2||V2(z.pt)||!z.priority&&($2>680&&z.rank>4||$2>350&&z.rank>7))continue;b(z,"name")}if(i&&M2.density==="major"&&$2<t){let z=$2*1.3,z2=M2.center?.x??0,D2=M2.center?.z??0,m2=[];for(let x2 of a){if($2>260&&x2.weight>0.3||Math.abs(x2.pt.x-z2)>z||Math.abs(x2.pt.z-D2)>z||K2.has(x2.id)||x2.id===Q2||V2(x2.pt))continue;if(H.copy(x2.pt).project(C),Math.abs(H.x)>0.92||Math.abs(H.y)>0.92)continue;m2.push([x2.weight+Math.hypot(H.x,H.y*0.8),x2])}m2.sort((x2,t2)=>x2[0]-t2[0]);let L2=M<600?5:9,h2=0;for(let[,x2]of m2){if(h2>=L2)break;let t2=N2;if(b(x2.short?{...x2,name:x2.short}:x2,"minor"),N2>t2)h2++}}for(let z=N2;z<D.length;z++)if(!D[z].hidden)D[z].hidden=!0}return{render:v,anchor:V}}import{Controls as G6,MOUSE as l8,Quaternion as Y7,Spherical as Q7,TOUCH as d8,Vector2 as K8,Vector3 as D8,Plane as M6,Ray as I6,MathUtils as _6}from"three";var B7={type:"change"},d3={type:"start"},W7={type:"end"},E3=new I6,H7=new M6,F6=Math.cos(70*_6.DEG2RAD),O1=new D8,p1=2*Math.PI,H1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},c3=0.000001;class l3 extends G6{constructor($,Z=null){super($,Z);if(this.state=H1.NONE,this.enabled=!0,this.target=new D8,this.cursor=new D8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:l8.ROTATE,MIDDLE:l8.DOLLY,RIGHT:l8.PAN},this.touches={ONE:d8.ROTATE,TWO:d8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D8,this._lastQuaternion=new Y7,this._lastTargetPosition=new D8,this._quat=new Y7().setFromUnitVectors($.up,new D8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Q7,this._sphericalDelta=new Q7,this._scale=1,this._panOffset=new D8,this._rotateStart=new K8,this._rotateEnd=new K8,this._rotateDelta=new K8,this._panStart=new K8,this._panEnd=new K8,this._panDelta=new K8,this._dollyStart=new K8,this._dollyEnd=new K8,this._dollyDelta=new K8,this._dollyDirection=new D8,this._mouse=new K8,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=E6.bind(this),this._onPointerDown=A6.bind(this),this._onPointerUp=P6.bind(this),this._onContextMenu=S6.bind(this),this._onMouseWheel=R6.bind(this),this._onKeyDown=C6.bind(this),this._onTouchStart=T6.bind(this),this._onTouchMove=q6.bind(this),this._onMouseDown=L6.bind(this),this._onMouseMove=O6.bind(this),this._interceptControlDown=j6.bind(this),this._interceptControlUp=z6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(B7),this.update(),this.state=H1.NONE}update($=null){let Z=this.object.position;if(O1.copy(Z).sub(this.target),O1.applyQuaternion(this._quat),this._spherical.setFromVector3(O1),this.autoRotate&&this.state===H1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,N=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(N)){if(X<-Math.PI)X+=p1;else if(X>Math.PI)X-=p1;if(N<-Math.PI)N+=p1;else if(N>Math.PI)N-=p1;if(X<=N)this._spherical.theta=Math.max(X,Math.min(N,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+N)/2?Math.max(X,this._spherical.theta):Math.min(N,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=J!=this._spherical.radius}if(O1.setFromSpherical(this._spherical),O1.applyQuaternion(this._quatInverse),Z.copy(this.target).add(O1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let G=O1.length();J=this._clampDistance(G*this._scale);let Q=G-J;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),I=!!Q}else if(this.object.isOrthographicCamera){let G=new D8(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Q!==this.object.zoom;let D=new D8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(G),this.object.updateMatrixWorld(),J=O1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(E3.origin.copy(this.object.position),E3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(E3.direction))<F6)this.object.lookAt(this.target);else H7.setFromNormalAndCoplanarPoint(this.object.up,this.target),E3.intersectPlane(H7,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>c3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>c3||this._lastTargetPosition.distanceToSquared(this.target)>c3)return this.dispatchEvent(B7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return p1/60*this.autoRotateSpeed*$;else return p1/60/60*this.autoRotateSpeed}_getZoomScale($){let Z=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*Z)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,Z){O1.setFromMatrixColumn(Z,0),O1.multiplyScalar(-$),this._panOffset.add(O1)}_panUp($,Z){if(this.screenSpacePanning===!0)O1.setFromMatrixColumn(Z,1);else O1.setFromMatrixColumn(Z,0),O1.crossVectors(this.object.up,O1);O1.multiplyScalar($),this._panOffset.add(O1)}_pan($,Z){let X=this.domElement;if(this.object.isPerspectiveCamera){let N=this.object.position;O1.copy(N).sub(this.target);let I=O1.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/X.clientHeight,this.object.matrix),this._panUp(2*Z*I/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(Z*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,Z){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),N=$-X.left,I=Z-X.top,J=X.width,G=X.height;this._mouse.x=N/J*2-1,this._mouse.y=-(I/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(p1*this._rotateDelta.x/Z.clientHeight),this._rotateUp(p1*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let Z=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(p1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);Z=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-p1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);Z=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(p1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);Z=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-p1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);Z=!0;break}if(Z)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),N=0.5*($.pageY+Z.y);this._rotateStart.set(X,N)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),N=0.5*($.pageY+Z.y);this._panStart.set(X,N)}}_handleTouchStartDolly($){let Z=this._getSecondPointerPosition($),X=$.pageX-Z.x,N=$.pageY-Z.y,I=Math.sqrt(X*X+N*N);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),N=0.5*($.pageX+X.x),I=0.5*($.pageY+X.y);this._rotateEnd.set(N,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(p1*this._rotateDelta.x/Z.clientHeight),this._rotateUp(p1*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),N=0.5*($.pageY+Z.y);this._panEnd.set(X,N)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let Z=this._getSecondPointerPosition($),X=$.pageX-Z.x,N=$.pageY-Z.y,I=Math.sqrt(X*X+N*N);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+Z.x)*0.5,G=($.pageY+Z.y)*0.5;this._updateZoomParameters(J,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId){this._pointers.splice(Z,1);return}}_isTrackingPointer($){for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId)return!0;return!1}_trackPointer($){let Z=this._pointerPositions[$.pointerId];if(Z===void 0)Z=new K8,this._pointerPositions[$.pointerId]=Z;Z.set($.pageX,$.pageY)}_getSecondPointerPosition($){let Z=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Z]}_customWheelEvent($){let Z=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(Z){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function A6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function E6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function P6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(W7),this.state=H1.NONE;break;case 1:let Z=this._pointers[0],X=this._pointerPositions[Z];this._onTouchStart({pointerId:Z,pageX:X.x,pageY:X.y});break}}function L6($){let Z;switch($.button){case 0:Z=this.mouseButtons.LEFT;break;case 1:Z=this.mouseButtons.MIDDLE;break;case 2:Z=this.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case l8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=H1.DOLLY;break;case l8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}break;case l8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=H1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=H1.PAN}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(d3)}function O6($){switch(this.state){case H1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case H1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case H1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function R6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==H1.NONE)return;$.preventDefault(),this.dispatchEvent(d3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(W7)}function C6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function T6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case d8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=H1.TOUCH_ROTATE;break;case d8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=H1.TOUCH_PAN;break;default:this.state=H1.NONE}break;case 2:switch(this.touches.TWO){case d8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=H1.TOUCH_DOLLY_PAN;break;case d8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=H1.TOUCH_DOLLY_ROTATE;break;default:this.state=H1.NONE}break;default:this.state=H1.NONE}if(this.state!==H1.NONE)this.dispatchEvent(d3)}function q6($){switch(this._trackPointer($),this.state){case H1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case H1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case H1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case H1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=H1.NONE}}function S6($){if(this.enabled===!1)return;$.preventDefault()}function j6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function z6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as W2 from"three";import*as x1 from"three";function N7($,Z,X,N,I){let J=!1,G=null,Q=0,D=new x1.Box3;for(let H of Z.models)if(H.signs)D.expandByPoint(new x1.Vector3(...H.bounds.slice(0,3))),D.expandByPoint(new x1.Vector3(...H.bounds.slice(3)));return function(W){let Y=Z.signTexture;if(!Y||G||J||Date.now()<Q||!W.intersectsBox(D))return;J=!0,S1(X+Y.file+"?v="+Z.geometryRevision,{priority:"low"}).then((B)=>{B.anisotropy=8;let V=[],U=[];for(let S of Z.models){let F=S.signs;if(!F)continue;for(let _=0;_<F.length;_+=5){for(let L=0;L<3;L++)V.push(S.origin[L]+F[_+L]/64);U.push(F[_+3]/(16*Y.size[0]),F[_+4]/(16*Y.size[1]))}}let E=new x1.BufferGeometry;E.setAttribute("position",new x1.Float32BufferAttribute(V,3)),E.setAttribute("uv",new x1.Float32BufferAttribute(U,2));let A=new x1.ShaderMaterial({uniforms:{...N,lettering:{value:B}},side:x1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${q1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});G=new x1.Mesh(E,A),N8(G,()=>{$.add(G),I()})},()=>{J=!1,Q=Date.now()+5000})}}function V7($,Z,X,N,I){let J=null,G=null,Q=null,D,H=[],W=new Map;function Y(U){for(let E of U)N(E)}function B(){clearTimeout(D),Q?.terminate(),Q=null,Y(H),H=[]}function V(U){if(U!==null&&Date.now()<(W.get(U)||0))U=null;if(U===G)return;if(B(),G=U,J)Y(J.meshes),J=null;if(U===null)return;D=setTimeout(()=>{let E=$[U],A=E.parts,S=0;Q=new Worker("orbit-worker.js");let F=()=>{W.set(U,Date.now()+30000),B(),G=null,I()};function _(){let[L,O]=A[S];Q.postMessage({key:U,url:"art/3d/parts/"+E.file+"-"+L+".bin.gz"+Z,groups:[[{index:U,origin:E.origin,offset:0,count:O,retint:E.retint}]]})}Q.onerror=F,Q.onmessage=({data:L})=>{if(L.error){F();return}if(L.batch){let O=X(L.batch);O.visible=!1,H.push(O)}if(L.done&&++S===A.length){J={index:U,meshes:H},H=[],Q.terminate(),Q=null;for(let O of J.meshes)O.visible=!0;I()}else if(L.done)_()},_()},180)}return{update:V,showing:(U)=>J?.index===U,requested:()=>G,meshes:()=>J?.meshes||[]}}import*as s1 from"three";var D7={},n3=6,U7=14;function P3(){return 0}function o3($){let Z=(X)=>{let N=P3(X)>0;if(N==="FACADES"in $.defines)return;if(N)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};Z(a2.tier),j1(Z)}function k6($,Z){let X=D7[Z.includes("tsinghua")?"thu":"pku"]||{},N=new Float32Array($.length*n3*4);for(let[J,G]of $.entries()){let Q=X[G.id];if(!Q)continue;let D=J*n3*4,H=Q.ent||[],W=H[0]||[0,0,-1,0],Y=H[1]||[0,0,-1,0];N.set([G.bounds[1],Q.fh,Q.g,Q.st],D),N.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],D+4),N.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],D+8),N.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],D+12),N.set([Q.pz,W[0],W[1],W[2]*8+W[3]],D+16);let B=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;N.set([Y[0],Y[1],Y[2]*8+Y[3],B],D+20)}let I=new s1.DataTexture(N,n3,$.length,s1.RGBAFormat,s1.FloatType);return I.needsUpdate=!0,I}function G7($,Z){let X={facadeTex:{value:k6($,Z)},facadeLevel:{value:P3(a2.tier)}};return j1((N)=>{X.facadeLevel.value=P3(N)}),X}var M7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,I7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${U7}.)return f;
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
}`;function _7($,Z,X){let I=(D7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||P3(a2.tier)===0)return null;let J=[],G=[],Q=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function H(Y,B,V,U,E,A,S){let F=[[Y,B,V],[U,B,V],[U,E,V],[Y,E,V],[Y,B,A],[U,B,A],[U,E,A],[Y,E,A]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[L,O,j,q]of _)for(let J2 of[L,O,j,L,j,q])J.push(...F[J2]),G.push(S[0]*255,S[1]*255,S[2]*255,U7)}for(let[Y,B,V,U]of I.ent){let q=function(J2,t,e,a,f,c,v){let C=[Y+S*J2+E*e,Y+S*t+E*e,Y+S*t+E*a,Y+S*J2+E*a],Z2=[B+F*J2+A*e,B+F*t+A*e,B+F*t+A*a,B+F*J2+A*a];H(Math.min(...C),f,Math.min(...Z2),Math.max(...C),c,Math.max(...Z2),v)},E=V===0?1:V===1?-1:0,A=V===3?1:V===4?-1:0,S=A,F=-E,_=$.bounds[1],L=U/2+0.7,O=U>3?2.2:1.6,j=Math.min(I.g-0.25,3.05);if(q(-L,L,-0.4,O,_+j-0.22,_+j,Q),U>3)q(-L+0.15,-L+0.4,O-0.35,O-0.1,_,_+j-0.22,D),q(L-0.4,L-0.15,O-0.35,O-0.1,_,_+j-0.22,D);for(let J2=0;J2<3;J2++)q(-L+0.2-J2*0.12,L-0.2+J2*0.12,-0.3,0.5+(J2+1)*0.32,_-0.02,_+0.38-J2*0.12,D)}let W=new s1.BufferGeometry;return W.setAttribute("position",new s1.BufferAttribute(new Float32Array(J),3)),W.setAttribute("tint",new s1.BufferAttribute(new Uint8Array(G),4,!0)),W.setAttribute("owner",new s1.BufferAttribute(new Uint16Array(J.length/3).fill(Z),1)),W.computeBoundingSphere(),W.computeBoundingBox(),W}import*as r1 from"three";function F7($,Z){let X=1/0,N=1/0,I=1/0,J=-1/0,G=-1/0,Q=-1/0;for(let D=0;D<Z.length;D+=3){let H=Z[D],W=Z[D+1],Y=Z[D+2];if(H<X)X=H;if(H>J)J=H;if(W<N)N=W;if(W>G)G=W;if(Y<I)I=Y;if(Y>Q)Q=Y}if(!(X<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new r1.Box3(new r1.Vector3(X,N,I),new r1.Vector3(J,G,Q)),$.boundingSphere=new r1.Sphere(new r1.Vector3((X+J)/2,(N+G)/2,(I+Q)/2),Math.hypot(J-X,G-N,Q-I)/2)}function A7($){let Z=1/0,X=1/0,N=1/0,I=-1/0,J=-1/0,G=-1/0;for(let Q=0;Q<$.length;Q+=3){let D=$[Q],H=$[Q+1],W=$[Q+2];if(D<Z)Z=D;if(D>I)I=D;if(H<X)X=H;if(H>J)J=H;if(W<N)N=W;if(W>G)G=W}return Z<=I?new r1.Box3(new r1.Vector3(Z,X,N),new r1.Vector3(I,J,G)):new r1.Box3}import*as u2 from"three";var E7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as b2 from"three";var g6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],b6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],x6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],v6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class i3 extends Error{}var K3=null;function f6(){if(K3)return K3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};K3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let Z=K3.prototype;for(let X of x6)if(X in $)Z[X]=function(...N){this.ops.push(1,X,N)};for(let X of g6)if(X in $)Z[X]=function(...N){if(this.ops.push(1,X,N),this.mirror[X](...N),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of b6)if(X in $)Z[X]=function(...N){return this.real[X](...N)};for(let X of v6)if(X in $)Object.defineProperty(Z,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(N){this.state[X]=N,this.ops.push(0,X,N)}});for(let X of Object.getOwnPropertyNames($))if(!(X in Z)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")Z[X]=()=>{throw new i3(X)};return K3}var L3=null;function P7($,Z,X){let N=f6();if(!L3){let J=document.createElement("canvas");J.width=J.height=1,L3=J.getContext("2d")}L3.setTransform($.getTransform());let I=new N($);I.mirror=L3;try{Z(I,...X)}catch(J){if(J instanceof i3)return null;throw J}return I.ops}function L7($,Z,X,N){let I=X;while(I<Z.length){let J=Math.min(Z.length,I+1536);for(;I<J;I+=3)if(Z[I]===0)$[Z[I+1]]=Z[I+2];else $[Z[I+1]](...Z[I+2]);if(performance.now()>=N)break}return I}var w8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-pwdrv7a6.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-p80443gx.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:0.04},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-5ymxe2f6.js")},{id:"pku-weiming-lake",view:{azimuth:-111,tilt:28,extent:220},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0,extent:48,low:0.02},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-54qwxwt3.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-9t0bw5qp.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:100,tilt:21,extent:70,look:[454.3,126],phone:{azimuth:158,extent:56,low:0.2,look:[456.9,98.4]}},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-2cwc31fh.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-zbqv9ybp.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-g0yfsx0g.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-7y6g2b04.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-wfycakge.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-mtmgxqb3.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-r0cxa2td.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-wwq0svtq.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-yntesg33.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-gm56qdxx.js")},{id:"pku-sanjiaodi",view:{azimuth:-30,extent:80},campus:"pku",replaces:[],place:"way/1100981978",at:[30.2,444.6],radius:16,load:()=>import("./sanjiaodi-j0bgkz10.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-k3r7bfgk.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-c2eqjbcd.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-c2eqjbcd.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-c2eqjbcd.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-c2eqjbcd.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-c2eqjbcd.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-c2eqjbcd.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90,tilt:20,extent:56,front:[228,178],wall:22.5,roof:0.25},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-wv4d9dhb.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-wrtsxcea.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-v481yjgg.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-p2c1b9qd.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-nyhdt2z3.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-yjm3c54r.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-yjm3c54r.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-yjm3c54r.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-yjm3c54r.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-gxbe2vdq.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-gxbe2vdq.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e2xy6wvs.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-zyn1vz5q.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-y7awbfwa.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-q87kv73b.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-ng8d2cga.js")},{id:"pku-nongyuan",view:{azimuth:135,tilt:22,front:[212,457],phone:{extent:48,low:0.3}},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-a2memfze.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-rake1fjq.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-yc19a8gn.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-j6jdqbsa.js")},{id:"pku-dorms28",view:{azimuth:90,extent:120},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-3c1vx2vf.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-jngpzv85.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-denghfxt.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-20msey7m.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-a12t9tna.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-j4hd9fnd.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-kv2grab0.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-de43j03y.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-de43j03y.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-de43j03y.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-de43j03y.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-de43j03y.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-de43j03y.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-qrgvd35h.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-qrgvd35h.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-qrgvd35h.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-qrgvd35h.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-guanghua",campus:"pku",replaces:[],at:[300,-300],radius:60,load:()=>import("./guanghua-tbj7qw26.js")},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-dxnjn2w0.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-a174wgdg.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-1nfhvr6n.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-ft6x93t3.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-9rmv4t2f.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-xr7jg4y9.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-v3vezmyg.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-ym7pagdt.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-yqk0m6sg.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-yq8ppe73.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-w0k1arj9.js")},{id:"thu-old-library",view:{azimuth:-35,tilt:21,extent:150,low:-0.08,front:[1280,-1274]},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-4b94f23n.js")},{id:"thu-new-xuetang",view:{azimuth:-90,tilt:20,extent:78,front:[1613.5,-926],wall:17,roof:0.3,near:45},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-y6vjxvte.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-xann7n2n.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-xyc2b9v8.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-wpzwbr6v.js")},{id:"thu-guanchou",view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:0.25},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-9qerawsa.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-wfky61bk.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-bbtc89cn.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-02amnax0.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-gwx3x68e.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-7j1gebgz.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-tj5wk0ze.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-3w1dgtpd.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-daj4qdvc.js")},{id:"thu-qingfenyuan",view:{azimuth:-90,front:[1518.6,-1410],wall:15.4,roof:0.25},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-17md6cpp.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-bm2r9r53.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:135,tilt:20,extent:72,front:[1719,-1100],roof:0.25},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-vbstj6wz.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-1sywd40q.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-kks7zmfw.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-6rghx7ny.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-vj7nyxrf.js")},{id:"thu-lingling-pavilion",view:{azimuth:0},campus:"thu",replaces:["way/1070554929"],load:()=>import("./lingling-pavilion-03f2x9x4.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-37w43nef.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-37w43nef.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-gc5htpax.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-kpmp61eg.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-48sv9f06.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-htn2dwn5.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-vpezksvt.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:0.36},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-b26gzdz6.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-mb1dfh12.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-wmkf8vwc.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-s01cmrwk.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-7naf0ed4.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-gntnjt84.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-z2x9qg6d.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-n96mgdm0.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-5yd01psa.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-8rckwwrh.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-qrj2b778.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-mcb8xt26.js")}],s3=[8000,20000,40000],R7=[[453.4,134.8,7]];function a3($){let Z=w8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return Z?{tilt:25,...Z.view}:null}function O7($={}){let Z={...O2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new b2.Vector3(...T7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new b2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)},groundLevel:{value:$.ground??-1e4},planSide:{value:$.planSide??0}},X={};if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;return new b2.ShaderMaterial({uniforms:Z,vertexColors:!0,side:$.side??b2.FrontSide,defines:X,vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute float glowAmount,slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      #endif
      void main(){
        #ifdef BATCH
        if(texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r>.5){gl_Position=vec4(3.,3.,3.,1.);return;}
        vGlow=glowAmount;
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${q1}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      void main(){
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifndef BATCH
        // Untextured glass parts (dark blue-grey vertex colour: classical GLASS #394a52, 学堂 #30363a)
        // light up like painted glass; neutral grey brick and stone never match.
        float glassy=hasMap<.5?smoothstep(.015,.04,ink.b-ink.r)*(1.-smoothstep(.28,.38,dot(ink,vec3(.3,.59,.11)))):0.;
        #endif
        if(hasMap>.5){vec4 t=texture2D(map,vUv);if(alphaCut>0. && t.a<alphaCut)discard;ink*=t.rgb;lit=1.-t.a;}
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
        #ifndef BATCH
        // Plain (untextured) grey flat parts: roofs above the base take the shared membrane, plant
        // and skylights, parts at the base the granite plaza grid, in the landmark's own frame
        // (orbit-shadow.js roofDetail / plazaDetail; critique 8 #1, #10).
        // Membrane decks already textured by lib/roof.js take the stains only.
        if(hasMap>.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3 && world.y-groundLevel>2.5)
          ink=roofStains(ink,vLocal.xz,max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),fract(groundLevel*.37)*50.);
        if(hasMap<.5 && glassy<.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3){
          float chroma=max(max(ink.r,ink.g),ink.b)-min(min(ink.r,ink.g),ink.b),l=dot(ink,vec3(.3,.59,.11));
          float px=max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),above=world.y-groundLevel;
          if(above>2.5 && chroma<.045 && l>.2 && l<.86)ink=roofDetail(ink,vLocal.xz,px,fract(groundLevel*.37)*50.,planSide>=16.);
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
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var r3=new WeakMap;function C7($){if(r3.has($))return r3.get($);let Z=$.image,X=Math.max(8,Math.min(256,Z?.width||0,Z?.height||0)),N=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=X;let J=I.getContext("2d",{willReadFrequently:!0});J.drawImage(Z,0,0,X,X);let G=J.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let W=0;W<X;W++)for(let Y=0;Y<X;Y++)for(let B=0;B<4;B++){let V=((W+1)*(X+1)+Y+1)*4+B;Q[V]=G[(W*X+Y)*4+B]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let D=(W,Y,B,V,U)=>{let E=(B-W)*(V-Y);for(let A=0;A<4;A++)U[A]+=Q[(V*(X+1)+B)*4+A]-Q[(Y*(X+1)+B)*4+A]-Q[(V*(X+1)+W)*4+A]+Q[(Y*(X+1)+W)*4+A];return E},H=(W,Y)=>{if(Y-W>=1)return[[0,X]];let B=W-Math.floor(W),V=B+(Y-W),U=Math.floor(B*X),E=Math.max(U+1,Math.ceil(V*X));return E<=X?[[U,E]]:[[U,X],[0,E-X]]};N=(W,Y,B,V)=>{let U=[0,0,0,0],E=0;if($.flipY){let A=1-V;V=1-Y,Y=A}for(let[A,S]of H(W,B))for(let[F,_]of H(Y,V))E+=D(A,F,S,_,U);return U.map((A)=>A/Math.max(1,E))}}catch{}return r3.set($,N),N}function y6($,Z){let X=[],N=[],I=[],J=[];$.updateMatrixWorld(!0);let G=new b2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let D=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,H=Q.material.uniforms||{},W=D.attributes.position,Y=D.attributes.color,B=D.attributes.uv,V=H.hasMap?.value>0.5?H.map.value:null,U=V?C7(V):null,E=H.tintColor?.value||{x:1,y:1,z:1},A=H.glow?.value||0,S=H.flood?.value;for(let F=0;F+2<W.count;F+=3){let _=[1,1,1,1];if(U&&B){let L=[B.getX(F),B.getX(F+1),B.getX(F+2)],O=[B.getY(F),B.getY(F+1),B.getY(F+2)];_=U(Math.min(...L),Math.min(...O),Math.max(...L)+0.0001,Math.max(...O)+0.0001)}for(let L=F;L<F+3;L++){G.fromBufferAttribute(W,L).applyMatrix4(Q.matrixWorld),X.push(G.x,G.y,G.z);let O=Y?Y.getX(L):1,j=Y?Y.getY(L):1,q=Y?Y.getZ(L):1;N.push(O*E.x*_[0],j*E.y*_[1],q*E.z*_[2]);let J2=S?.x>0?S.x*Math.exp(-Math.max(0,G.y-S.y)/S.z)*(0.3*O*E.x*_[0]+0.59*j*E.y*_[1]+0.11*q*E.z*_[2])*1.1:0;I.push(A*(1-_[3])+J2),J.push(Z)}}}),{pos:X,col:N,glow:I,slots:J}}function T7($){let Z=typeof $==="string"?parseInt($.slice(1),16):$;return[(Z>>16&255)/255,(Z>>8&255)/255,(Z&255)/255]}function h6($,Z){let X=[],N=0;for(let Y of $){let B=Y.geometry;if(B.index)B=B.toNonIndexed();if(Y.matrix)B=B.clone().applyMatrix4(Y.matrix);if(!B.attributes.normal)B.computeVertexNormals();let V=B.attributes.position.array,U=B.attributes.normal.array,E=B.attributes.uv?.array,A=V.length/3;if(Y.uv){let[S,F,_,L]=Y.uv,O=new Float32Array(A*2);for(let j=0;j<A;j++){let q=E?Math.min(1,Math.max(0,E[2*j])):0.5,J2=E?Math.min(1,Math.max(0,E[2*j+1])):0.5;O[2*j]=S+q*_,O[2*j+1]=F+(1-J2)*L}E=O}X.push({part:Y,p:V,n:U,uv:E,count:A}),N+=A}let I=new Float32Array(N*3),J=new Float32Array(N*3),G=new Float32Array(N*3),Q=new Float32Array(N*2),D=0;for(let{part:Y,p:B,n:V,uv:U,count:E}of X){if(I.set(B,D*3),J.set(V.length===B.length?V:V.subarray(0,B.length),D*3),Y.colors)G.set(Y.colors.length>E*3?Y.colors.slice(0,E*3):Y.colors,D*3);else{let[A,S,F]=T7(Y.color??16777215);for(let _=D*3,L=(D+E)*3;_<L;_+=3)G[_]=A,G[_+1]=S,G[_+2]=F}if(U)Q.set(U.length>E*2?U.subarray(0,E*2):U,D*2);D+=E}let H=new b2.BufferGeometry;H.setAttribute("position",new b2.BufferAttribute(I,3)),H.setAttribute("normal",new b2.BufferAttribute(J,3)),H.setAttribute("color",new b2.BufferAttribute(G,3)),H.setAttribute("uv",new b2.BufferAttribute(Q,2)),H.computeBoundingSphere(),H.computeBoundingBox();let W=new b2.Mesh(H,Z);return W.layers.enable(2),W}function u6($){let Z=0;return $.traverse((X)=>{if(X.isMesh){let N=X.geometry;Z+=(N.index?N.index.count:N.attributes.position.count)/3}}),Z}function k8($){$.traverse((Z)=>{if(Z.geometry)Z.geometry.dispose();let X=Array.isArray(Z.material)?Z.material:Z.material?[Z.material]:[];for(let N of X){for(let I of Object.keys(N.uniforms||{}))if(I==="map"&&N.uniforms.map.value)N.uniforms.map.value.dispose();N.dispose()}})}function q7($,Z,X,N,I=()=>{}){let J=0,G=()=>{clearTimeout(J),J=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},motion(){},pick(){},top(){return null},dispose(){}};let Q=new b2.Group;Q.name="landmarks",$.add(Q);let D=new b2.Frustum,H=new b2.Matrix4,W=[];for(let M of w8){if(!M.load)continue;let w=Z.find((X2)=>X2.campus===M.campus);if(!w)continue;let p=M.replaces.map((X2)=>w.models.find((P)=>P.id===X2)).filter(Boolean);if(M.replaces.length&&!p.length)continue;let s=M.clip&&w.models.find((X2)=>X2.id===M.clip.model);if(M.clip&&!s)continue;if(s&&!p.length)p.push(s);let d=new b2.Box3;if(p.length&&!M.at)for(let X2 of p)d.expandByPoint(new b2.Vector3(...X2.bounds.slice(0,3))),d.expandByPoint(new b2.Vector3(...X2.bounds.slice(3)));else{let[X2,P]=M.at,b=X(X2,P),i=M.radius;d.set(new b2.Vector3(X2-i,b-1,P-i),new b2.Vector3(X2+i,b+i*1.5,P+i))}let K2=p[0],N2=K2?{origin:K2.origin,bounds:K2.bounds,ground:K2.bounds[1],center:{x:(K2.bounds[0]+K2.bounds[3])/2,z:(K2.bounds[2]+K2.bounds[5])/2},size:{x:K2.bounds[3]-K2.bounds[0],y:K2.bounds[4]-K2.bounds[1],z:K2.bounds[5]-K2.bounds[2]}}:{origin:[M.at[0],X(...M.at),M.at[1]],bounds:d.min.toArray().concat(d.max.toArray()),ground:X(...M.at),center:{x:M.at[0],z:M.at[1]},size:{x:M.radius*2,y:M.radius*1.5,z:M.radius*2}};W.push({spec:M,region:w,anchor:N2,box:d,size:d.getSize(new b2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:W.length,baked:null})}let Y=Math.max(1,W.length),B=new Uint8Array(Y).fill(255),V=new b2.DataTexture(B,Y,1,b2.RedFormat,b2.UnsignedByteType);V.needsUpdate=!0;let U=O7({batch:!0,flat:!0,side:b2.DoubleSide,snow:0.8,wet:0.4,hidden:V,hiddenCount:Y}),E=new Map,A=!1;function S(M,w){let p=w?255:0;if(B[M.slot]===p)return;B[M.slot]=p,V.needsUpdate=!0}function F(){A=!1;for(let[M,w]of E){if(!w.dirty)continue;w.dirty=!1;let p=W.filter((o)=>o.spec.campus===M&&o.baked),s=p.reduce((o,V2)=>o+V2.baked.slots.length,0),d=new Float32Array(s*3),K2=new Float32Array(s*3),N2=new Float32Array(s),X2=new Float32Array(s),P=0;for(let o of p)d.set(o.baked.pos,P*3),K2.set(o.baked.col,P*3),N2.set(o.baked.glow,P),X2.set(o.baked.slots,P),P+=o.baked.slots.length;let b=new b2.BufferGeometry;b.setAttribute("position",new b2.BufferAttribute(d,3)),b.setAttribute("color",new b2.BufferAttribute(K2,3)),b.setAttribute("glowAmount",new b2.BufferAttribute(N2,1)),b.setAttribute("slot",new b2.BufferAttribute(X2,1)),b.setAttribute("normal",new b2.BufferAttribute(new Float32Array(s*3),3)),b.setAttribute("uv",new b2.BufferAttribute(new Float32Array(s*2),2));let i=new b2.Box3;for(let o of p)i.union(o.baked.box);if(b.boundingBox=i,b.boundingSphere=i.isEmpty()?new b2.Sphere:i.getBoundingSphere(new b2.Sphere),w.mesh)w.mesh.geometry.dispose(),w.mesh.geometry=b;else{w.mesh=new b2.Mesh(b,U),w.mesh.renderOrder=i1,w.mesh.layers.enable(2),w.mesh.userData.batch=M,w.mesh.frustumCulled=!0;let o=w.mesh;N8(o,()=>{Q.add(o),G(),N()})}}G(),N()}function _(M,w){M.baked=y6(w,M.slot),M.baked.box=A7(M.baked.pos),M.baked.textureSize=Y1().textureSize,k8(w);let p=E.get(M.spec.campus)||{mesh:null,dirty:!1};if(E.set(M.spec.campus,p),p.dirty=!0,!A)A=!0,setTimeout(F,120)}function L(M,w,p=!1){let d=Y1().textureSize,K2=[];return{THREE:b2,detail:w,budget:s3[w],anchor:M.anchor,ground:X,textureSize:d,paints:K2,material:(N2)=>O7({ground:M.anchor.ground,planSide:Math.min(M.anchor.size.x,M.anchor.size.z),...M.spec.floodlit?{flood:{strength:M.spec.floodlit,base:M.anchor.ground,reach:M.spec.floodReach}}:{},...N2}),merge:h6,dispose:k8,canvas(N2,X2,P){let b=Math.min(1,d/Math.max(N2,X2)),i=document.createElement("canvas");i.width=Math.max(1,Math.round(N2*b)),i.height=Math.max(1,Math.round(X2*b));let o=i.getContext("2d",p?{willReadFrequently:!0}:void 0);o.scale(b,b);for(let A2 of[P].flat())K2.push({c:o,draw:A2,args:[N2,X2]});let V2=new b2.CanvasTexture(i);return K2.textures=[...K2.textures||[],V2],V2.flipY=!1,V2.anisotropy=4,V2.wrapS=V2.wrapT=b2.RepeatWrapping,V2}}}let O=null;function j(M,w,p=!1){let s=p?"far":w,d=Y1().textureSize,K2=M.prebuilt.get(s);if(K2){if(M.prebuilt.delete(s),K2.textureSize===d)return K2.object;k8(K2.object)}if(O)return null;try{let N2=L(M,w,p),X2=M.module.build(N2),P=u6(X2);if(P>s3[w])console.warn("Landmark",M.spec.id,"detail",w,"uses",P,"triangles (budget",s3[w]+")");let b=[...N2.paints];if(p)for(let i of N2.paints.textures||[])b.push(()=>C7(i));if(!b.length)return X2;return O={entry:M,key:s,object:X2,steps:b,textures:N2.paints.textures||[],textureSize:d,bake:p},null}catch(N2){return console.error("Landmark",M.spec.id,N2),M.failed=Date.now()+60000,null}}function q(){let M=O,w=performance.now(),p=w+8;try{do{if(M.ops){if(M.at=L7(M.ops.c,M.ops.list,M.at,p),M.at<M.ops.list.length)break;M.ops=null;continue}if(performance.now()>w+3)break;let s=M.steps.shift();if(typeof s==="function"){s();continue}let d=P7(s.c,s.draw,s.args);if(d)M.ops={c:s.c,list:d},M.at=0;else s.draw(s.c,...s.args)}while((M.steps.length||M.ops)&&performance.now()<p)}catch(s){return console.error("Landmark",M.entry.spec.id,s),M.entry.failed=Date.now()+60000,O=null,k8(M.object),!0}if(M.steps.length||M.ops)return!1;for(let s of M.textures)s.needsUpdate=!0;return O=null,M.entry.prebuilt.set(M.key,{object:M.object,textureSize:M.textureSize}),!0}let J2=(M,w,p)=>{let s=Y1().textureSize;if(p)return M.baked?.textureSize===s;return(M.pending.get(w)||M.built.get(w))?.userData.textureSize===s};function t(M,w,p){let s=p?"far":w;if(M.shown===s&&J2(M,w,p))return;if(p){if(!J2(M,0,!0)){let d=j(M,0,!0);if(!d)return;_(M,d)}for(let d of M.built.values())d.visible=!1;S(M,!1)}else{if(!J2(M,w,!1)){let d=Y1().textureSize,K2=j(M,w);if(!K2)return;K2.userData.textureSize=d,K2.name=M.spec.id,K2.traverse((N2)=>{if(N2.isMesh){if(!N2.userData.noShadow)N2.layers.enable(2);if(N2.userData.landmark=M,!N2.material.transparent)N2.renderOrder=i1}}),M.pending.set(w,K2),N8(K2,()=>{if(M.pending.get(w)!==K2){k8(K2);return}M.pending.delete(w);let N2=M.built.get(w);if(N2)Q.remove(N2),k8(N2);M.built.set(w,K2),K2.visible=M.shown===w,Q.add(K2),G(),N()})}for(let[d,K2]of M.built)K2.visible=d===w;S(M,!0)}if(M.shown=s,!M.hidden){M.hidden=!0;for(let d of M.spec.replaces)M.region.architecture.replace(d,!0);if(M.spec.clip){let d=M.anchor.ground;M.clipBoxes??=M.spec.clip.boxes.map(([K2,N2,X2,P,b,i])=>[K2,N2+d,X2,P,b+d,i]),M.region.architecture.clip(M.spec.clip.model,M.clipBoxes,!0)}G()}N()}let e=new Map,a=0,f=!1,c=globalThis.requestIdleCallback?(M)=>requestIdleCallback(M,{timeout:250}):(M)=>setTimeout(M,30);function v(){if(a=0,O){if(q()){if($2)Q2(...$2)}if(O||e.size)a=c(v);return}let M=null;for(let[w,p]of e)if(!M||p.priority>M[1].priority)M=[w,p];if(!M)return;if(f&&!M[0].prebuilt.has(M[1].far?"far":M[1].detail)&&!J2(M[0],M[1].detail,M[1].far)){a=setTimeout(v,200);return}if(e.delete(M[0]),t(M[0],M[1].detail,M[1].far),e.size||O)a=c(v)}function C(M,w,p,s){if(J2(M,w,p)){e.delete(M),t(M,w,p);return}if(e.set(M,{detail:w,far:p,priority:s}),!a)a=c(v)}function Z2(M){if(M.shown===null)return;for(let w of M.built.values())w.visible=!1;if(M.baked)S(M,!1);M.shown=null,N()}let $2=null;function Q2(M,w,p){$2=[M,w,p],H.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),D.setFromProjectionMatrix(H);let s=Y1();for(let d of W){if(!D.intersectsBox(d.box)){e.delete(d),Z2(d);continue}let K2=d.size*w.clientHeight/p,N2=Math.min(s.landmarkDetail,K2>520?2:K2>140?1:0),X2=K2<=140;if(d.module){C(d,N2,X2,K2);continue}if(d.loading||Date.now()<d.failed)continue;d.loading=!0,d.spec.load().then((P)=>{if(d.module=P.default,d.loading=!1,$2)Q2(...$2)}).catch((P)=>{d.loading=!1,d.failed=Date.now()+30000,console.warn("Landmark module",d.spec.id,P)})}}j1(()=>{let M=Y1();for(let w of W){for(let[p,s]of w.built)if(p>M.landmarkDetail){if(Q.remove(s),k8(s),w.built.delete(p),w.shown===p)w.shown=null}for(let p of w.pending.keys())if(p>M.landmarkDetail)w.pending.delete(p)}if($2)Q2(...$2)});let M2=new WeakMap;return{update:Q2,motion(M){f=M},state(){let M=$2;if(!M)return[];return W.filter((w)=>D.intersectsBox(w.box)).map((w)=>({id:w.spec.id,shown:w.shown,pixels:Math.round(w.size*M[1].clientHeight/M[2]),queued:e.has(w),built:[...w.built.keys()],painting:O?.entry===w}))},top(M){let w=W.find((s)=>s.spec.place===M||s.spec.replaces.includes(M)||s.spec.clip?.model===M),p=w&&[...w.built.values()].find((s)=>s.visible);if(!p)return null;if(!M2.has(p))M2.set(p,new b2.Box3().setFromObject(p).max.y);return M2.get(p)},pick(M){let w=M.intersectObjects(Q.children.filter((p)=>p.visible),!0);for(let p of w){let s=p.object.userData.landmark;if(p.object.userData.batch){if(s=W[p.object.geometry.attributes.slot.getX(p.face.a)],!s||B[s.slot])continue}if(!s)continue;let d=s.spec.place||s.spec.replaces[0]||s.spec.clip?.model;if(d)return{id:d,distance:p.distance}}},group:Q}}var t3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],n8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],S7=800,j7=globalThis.requestIdleCallback?($)=>requestIdleCallback($,{timeout:200}):($)=>setTimeout($,16),I8={...O2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1}},z7=`
attribute float kind,drop,ao;attribute vec3 treeInfo;
#ifdef INSTANCED
#define TREE_MATRIX (modelMatrix*instanceMatrix)
#else
#define TREE_MATRIX modelMatrix
#endif
uniform float treeDay,treeDepth;uniform vec4 treeBark[7];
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
  float species=mod(treeInfo.x,16.),detail=treeInfo.z;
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
}`,k7=`
${q1}
uniform sampler2D treeAtlas;uniform float treeDepth,treeClumps;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;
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
  if(vKind>.5&&vKind!=2.&&t.a<cut)discard;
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
  if(treeDepth>.5){gl_FragColor=packDepthToRGBA(gl_FragCoord.z);return;}
  vec3 ink=t.rgb;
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
      float lobe=.66+.34*max(0.,dot(clumpN,envSun));
      // Leaves: two octaves of value noise; low values open gaps into the dark crown, more of
      // them toward a clump's edge, so outlines fray instead of drawing cells.
      float leaf=leafNoise(vWorld*7.)*.6+leafNoise(vWorld*17.+5.)*.4;
      float gap=smoothstep(.30,.52,leaf+.22*inner-.10);
      vec3 mean=textureLod(treeAtlas,vUv,5.).rgb;
      vec3 leafy=mean*(.84+.30*id)*lobe*mix(.36,1.06,gap)*(.86+.28*leaf);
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
    ink*=mix(.52,1.,vAo);
    ink.g*=1.+.08*(fract(vSeed*3.17)-.5);
  }
  vec3 n=normalize(vNormal);
  if(vKind<.5&&!gl_FrontFacing)n=-n;
  if(clumpOn>0.)n=normalize(mix(n,clumpN,.6*clumpOn));
  if(foliage && envDark>0.){
    // Night: without the sun and the light through the leaves, card-to-card normal and occlusion
    // steps were all that showed, and a willow's hanging curtain read as vertical stripes
    // (critique 9 #14). Under the sky and the lamps a crown reads as one soft mass: the normal
    // turns toward the sky and the occlusion contrast halves (most for willows).
    float soften=envDark*(vSpecies>3.5&&vSpecies<4.5?.85:.55);
    n=normalize(mix(n,vec3(0.,1.,0.),soften*.75));
    ink=mix(ink,ink/mix(.52,1.,vAo)*mix(.80,1.,vAo),soften);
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
    float back=max(0.,-dot(n,envSun))*lightAt(vWorld);
    color+=ink*envBeam*back*.28*vAo;
  }
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function p6($){let Z=await D1("art/3d/"+$,{read:"blob"});return new Response(Z.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function m6($,Z,X){let N=Z.templates[X],J=N.vertexCount,G=N.vertexOffset*16,Q=new DataView($),D=new Float32Array(J*3),H=new Int8Array(J*3),W=new Uint16Array(J*2),Y=new Uint8Array(J),B=new Uint8Array(J),V=new Uint8Array(J);for(let E=0;E<J;E++){let A=G+E*16;for(let S=0;S<3;S++)D[3*E+S]=Q.getInt16(A+2*S,!0)/64,H[3*E+S]=Q.getInt8(A+6+S);Y[E]=Q.getUint8(A+9),W[2*E]=Q.getUint16(A+10,!0),W[2*E+1]=Q.getUint16(A+12,!0),B[E]=Q.getUint8(A+14),V[E]=Q.getUint8(A+15)}let U=new u2.BufferGeometry;return U.setAttribute("position",new u2.BufferAttribute(D,3)),U.setAttribute("normal",new u2.BufferAttribute(H,3,!0)),U.setAttribute("uv",new u2.BufferAttribute(W,2,!0)),U.setAttribute("kind",new u2.BufferAttribute(Y,1)),U.setAttribute("drop",new u2.BufferAttribute(B,1)),U.setAttribute("ao",new u2.BufferAttribute(V,1)),U.setIndex(new u2.BufferAttribute(new Uint16Array($,Z.vertexBytes+N.indexOffset*2,N.indexCount),1)),U}function c6($){let Z=$.attributes.kind.array,X=$.attributes.position.array,N=$.index.array,I=[],J=[];for(let V=0;V<Z.length;V++)if(Z[V]===2)J.push(V);for(let V=0;V<N.length;V+=3)if(Z[N[V]]===4)I.push(N[V],N[V+1],N[V+2]);if(J.length<8)return null;let G=0,Q=0,D=J[0],H=J[0];for(let V of J){if(G+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[D*3+1])D=V;if(X[V*3+1]<X[H*3+1])H=V}G/=J.length,Q/=J.length;let W=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let V of J){if(V===D||V===H)continue;let U=X[V*3]-G,E=X[V*3+2]-Q,A=U*U+E*E,S=Math.floor((Math.atan2(E,U)/Math.PI+1)*3)%6;if(A>Y[S])Y[S]=A,W[S]=V}let B=W.filter((V)=>V>=0);if(B.length<3)return null;for(let V=0;V<B.length;V++){let U=B[V],E=B[(V+1)%B.length];I.push(D,U,E,H,E,U)}return I}function d6($,Z,X){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],G=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],H=[],W=[],Y=[],B=[],V=[],U=[],E=[],A=[];for(let _ of $){let L=0,O=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let j=0;j<_.length;j++){let[q,J2]=_[j],[t,e]=_[Math.max(0,j-1)],[a,f]=_[Math.min(_.length-1,j+1)],c=a-t,v=f-e,C=Math.hypot(c,v)||1;if(c/=C,v/=C,j)L+=Math.hypot(q-t,J2-e);let Z2=v,$2=-c,Q2=Z(q,J2),M2=D[0]+(D[1]-D[0])*Math.abs(L/4%2-1),M=H.length/3;if(J.forEach(([w,p],s)=>{H.push(q+Z2*w,Q2+p,J2+$2*w),W.push(Math.round(Z2*G[s][0]*127),Math.round(G[s][1]*127),Math.round($2*G[s][0]*127)),Y.push(Math.round(M2*65535),Math.round((D[2]+(D[3]-D[2])*s/5)*65535)),B.push(2),V.push(0),U.push(Q[s]),E.push(6,O,1)}),j)for(let w=0;w<5;w++){let p=M-6+w,s=M+w;A.push(p,s,p+1,p+1,s,s+1)}}}let S=new u2.BufferGeometry;S.setAttribute("position",new u2.BufferAttribute(new Float32Array(H),3)),S.setAttribute("normal",new u2.BufferAttribute(new Int8Array(W),3,!0)),S.setAttribute("uv",new u2.BufferAttribute(new Uint16Array(Y),2,!0)),S.setAttribute("kind",new u2.BufferAttribute(new Uint8Array(B),1)),S.setAttribute("drop",new u2.BufferAttribute(new Uint8Array(V),1)),S.setAttribute("ao",new u2.BufferAttribute(new Uint8Array(U),1)),S.setAttribute("treeInfo",new u2.BufferAttribute(new Float32Array(E),3)),S.setIndex(new u2.BufferAttribute(new Uint32Array(A),1)),S.computeBoundingSphere();let F=new u2.Mesh(S,X);return F.renderOrder=i1,F.layers.enable(3),F}function e3($,Z,X,N,I,J,G=new Set,Q=[]){let D=new u2.Group;$.add(D);let H=new Set(E7.map(([X2,P])=>X2+","+P)),W=(X2)=>R7.some(([P,b,i])=>(X2[1]-P)**2+(X2[2]-b)**2<i*i),Y=[],B=[];Z.forEach((X2,P)=>{if(!H.has(X2[1]+","+X2[2])&&!W(X2)&&!G.has(X2))Y.push(X2),B.push(Number(I[P])||0)});let V=new Uint8Array(Y.length),U=new Uint8Array(Y.length),E=new u2.ShaderMaterial({uniforms:I8,vertexShader:z7,fragmentShader:k7,side:u2.DoubleSide,defines:{INSTANCED:1}}),A=new u2.ShaderMaterial({uniforms:I8,vertexShader:z7,fragmentShader:k7,side:u2.DoubleSide}),S=new u2.Object3D,F=new Map,_=new Map,L=!1,O,j=n8[Y1().treeDetail]||n8[2],q=[],J2=!1,t=null,e=0,a=null,f=!1,c=()=>!Y1().treeDetail;I8.treeClumps.value=c()?0:1;let v=new Set,C=0,Z2=(X2)=>Math.abs(Math.round(X2[1]*7+X2[2]*13))%2,$2=(X2)=>Math.abs(Math.sin(X2[1]*12.9898+X2[2]*78.233)*43758.5453)%1,Q2=(X2)=>{let[,P,b,i]=X2;return S.position.set(P,N(P,b),b),S.rotation.set(0,Math.abs(P*19+b*37)%6.28,0),S.scale.setScalar(i),S.updateMatrix(),S.matrix};function M2(X2){let P=B[X2];return P===1?5:P===2?7:P===3?4:P===4?2:P===5?9:0}let M=Z8.then(()=>Promise.all([p6("trees-species.bin.gz"),D1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((X2)=>X2.ok?X2.json():null).catch(()=>null),m1(()=>S1("art/3d/tree-atlas.webp")),P8()])).then(([X2,P,b,i])=>{i.flipY=!1,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=u2.LinearMipmapLinearFilter,I8.treeAtlas.value=i,I8.treeBark.value=P.barkCells.map((D2)=>new u2.Vector4(...D2));let o=new Map;Z.forEach((D2,m2)=>o.set(D2,m2)),Y.forEach((D2,m2)=>{let L2=b?.species?.[o.get(D2)];V[m2]=L2===void 0?M2(m2):parseInt(L2,36),U[m2]=b?.paint?.[o.get(D2)]==="1"?16:0;let h2=b?.scale?.[o.get(D2)];if(h2)Y[m2]=[D2[0],D2[1],D2[2],h2]});let V2=new Map,A2=(D2)=>{if(!V2.has(D2))V2.set(D2,m6(X2,P,D2));return V2.get(D2)},I2=(D2,m2)=>{let L2=0,h2=0,x2=0,t2=D2.map((U2)=>{let w2=A2(t3[V[U2]]+(m2?"-farlow-":"-far-")+Z2(Y[U2]));return L2+=w2.attributes.position.count,h2+=w2.index.count,w2.userData.coarse??=c6(w2)||Array.from(w2.index.array),x2+=w2.userData.coarse.length,w2}),T=new Float32Array(L2*3),k=new Int8Array(L2*3),m=new Uint16Array(L2*2),y=new Uint8Array(L2),r=new Uint8Array(L2),H2=new Uint8Array(L2),G2=new Float32Array(L2*3),F2=new Uint32Array(h2),E2=new Uint32Array(x2),q2=new Map,Y2=0,R2=0,k2=0;D2.forEach((U2,w2)=>{let S2=t2[w2],o2=S2.attributes.position.count,c2=Q2(Y[U2]).elements,l2=S2.attributes.position.array,Z1=S2.attributes.normal.array,v2=V[U2],M1=$2(Y[U2]);for(let r2=0,U1=3*Y2;r2<o2;r2++,U1+=3){let I1=l2[3*r2],K1=l2[3*r2+1],R1=l2[3*r2+2];T[U1]=c2[0]*I1+c2[4]*K1+c2[8]*R1+c2[12],T[U1+1]=c2[1]*I1+c2[5]*K1+c2[9]*R1+c2[13],T[U1+2]=c2[2]*I1+c2[6]*K1+c2[10]*R1+c2[14];let _1=Z1[3*r2],F1=Z1[3*r2+1],X8=Z1[3*r2+2],a1=c2[0]*_1+c2[4]*F1+c2[8]*X8,t1=c2[1]*_1+c2[5]*F1+c2[9]*X8,d1=c2[2]*_1+c2[6]*F1+c2[10]*X8,n2=127/(Math.hypot(a1,t1,d1)||1);k[U1]=Math.round(a1*n2),k[U1+1]=Math.round(t1*n2),k[U1+2]=Math.round(d1*n2),G2[U1]=v2,G2[U1+1]=M1,G2[U1+2]=1}m.set(S2.attributes.uv.array,Y2*2),y.set(S2.attributes.kind.array,Y2),r.set(S2.attributes.drop.array,Y2),H2.set(S2.attributes.ao.array,Y2);for(let r2=0;r2<S2.index.count;r2++)F2[R2+r2]=S2.index.array[r2]+Y2;for(let r2 of S2.userData.coarse)E2[k2++]=r2+Y2;q2.set(U2,{start:Y2,count:o2,template:S2}),Y2+=o2,R2+=S2.index.count});let C2=new u2.BufferGeometry;C2.setAttribute("position",new u2.BufferAttribute(T,3)),C2.setAttribute("normal",new u2.BufferAttribute(k,3,!0)),C2.setAttribute("uv",new u2.BufferAttribute(m,2,!0)),C2.setAttribute("kind",new u2.BufferAttribute(y,1)),C2.setAttribute("drop",new u2.BufferAttribute(r,1)),C2.setAttribute("ao",new u2.BufferAttribute(H2,1)),C2.setAttribute("treeInfo",new u2.BufferAttribute(G2,3)),C2.setIndex(new u2.BufferAttribute(F2,1));let x=new u2.Mesh(C2,A);x.renderOrder=i1,x.layers.enable(3),x.userData.full=C2.index,x.userData.coarse=new u2.BufferAttribute(E2,1),C2.computeBoundingSphere();for(let U2 of q2.values())U2.mesh=x;return{mesh:x,refs:q2}},z=()=>{let D2=new Map;return Y.forEach((m2,L2)=>{let h2=[Math.floor(m2[1]/S7),Math.floor(m2[2]/S7)].join("/");if(!D2.has(h2))D2.set(h2,[]);D2.get(h2).push(L2)}),[...D2.values()]},z2=(D2,m2)=>{for(let L2 of q)D.remove(L2),L2.geometry.dispose();q=[],F.clear(),J2=m2,t=null;for(let{mesh:L2,refs:h2}of D2){if(f)L2.geometry.setIndex(L2.userData.coarse);D.add(L2),q.push(L2);for(let[x2,t2]of h2)F.set(x2,t2)}for(let L2 of new Set([...v,...s]))w(L2,!1)};if(a=(D2,m2=!1)=>{let L2=++e,h2=z();if(!m2){z2(h2.map((T)=>I2(T,D2)),D2);return}let x2=[];t=D2;let t2=()=>{if(L2!==e){for(let T of x2)T.mesh.geometry.dispose();return}if(x2.push(I2(h2[x2.length],D2)),x2.length<h2.length){j7(t2);return}z2(x2,D2),X()};j7(t2)},a(c()),Q.length)D.add(d6(Q,N,A));for(let D2 of t3)for(let m2 of[0,1]){let L2=D2+"-near-"+m2,h2=A2(L2).clone();h2.setAttribute("treeInfo",new u2.InstancedBufferAttribute(new Float32Array(Math.max(n8[2].count,j.count)*3),3));let x2=new u2.InstancedMesh(h2,E,Math.max(n8[2].count,j.count));x2.renderOrder=i1,x2.layers.enable(3),x2.count=0,x2.frustumCulled=!1,D.add(x2),_.set(L2,x2)}if(L=!0,X(),J?.(),p)K2(p);if(O)N2(...O)}).catch((X2)=>console.warn("Trees",X2));function w(X2,P){let{mesh:b,start:i,count:o}=F.get(X2),V2=b.geometry.attributes.kind,A2=F.get(X2).kinds??=V2.array.slice(i,i+o);if(P)V2.array.set(A2,i);else V2.array.fill(9,i,i+o);V2.addUpdateRange(i,o),V2.needsUpdate=!0}let p=null,s=new Set,d=(X2)=>{let P=X2[1]-p.x,b=X2[2]-p.z,i=P*p.dx+b*p.dz;return i>-p.r&&i<p.length&&Math.abs(P*p.dz-b*p.dx)<p.r+3.4*X2[3]};function K2(X2){if(p=X2,!L)return;for(let P of s)if(!v.has(P))w(P,!0);if(s=new Set,p)Y.forEach((P,b)=>{if(d(P)){if(s.add(b),!v.has(b))w(b,!1)}});if(C=0,O)N2(...O);X()}function N2(X2,P){if(O=[X2.clone(),P],!L)return;let b=j.flat?j.radius:Math.min(j.radius,P*1.1+26),i=P<=j.span*(v.size?1.15:1)?Y.map((V2,A2)=>[Math.hypot(V2[1]-X2.x,V2[2]-X2.z),A2]).filter(([V2,A2])=>V2<b&&!s.has(A2)).sort((V2,A2)=>V2[0]-A2[0]).slice(0,j.count):[],o=new Set(i.map(([,V2])=>V2));if(Math.abs(P-C)<C*0.12&&o.size===v.size&&[...o].every((V2)=>v.has(V2)))return;for(let V2 of v)if(!o.has(V2))w(V2,!s.has(V2));for(let V2 of _.values())V2.count=0,V2.visible=!1;for(let[V2,A2]of i){let I2=Y[A2],z=_.get(t3[V[A2]]+"-near-"+Z2(I2)),z2=z.geometry.attributes.treeInfo;if(z.count>=z.instanceMatrix.count)continue;if(!v.has(A2))w(A2,!1);z.visible=!0;let D2=j.flat?0:u2.MathUtils.smoothstep(V2,b*0.35,b);z2.setXYZ(z.count,V[A2]+U[A2],$2(I2),j.detail*(1-0.7*D2)),z2.needsUpdate=!0,z.setMatrixAt(z.count++,Q2(I2)),z.instanceMatrix.needsUpdate=!0}v=o,C=P,X()}return j1((X2,P)=>{j=n8[P.treeDetail]||n8[2],C=0,I8.treeClumps.value=P.treeDetail>0?1:0;let b=!P.treeDetail;if(a){if(b===J2)e++,t=null;else if(b!==t)a(b,!0)}if(O)N2(...O)}),{group:D,update:N2,loaded:M.then(()=>{},()=>{}),coarse(X2){if(X2===f)return;f=X2;for(let P of q)P.geometry.setIndex(X2?P.userData.coarse:P.userData.full)},cut(X2){if(X2!==p&&(X2||p))K2(X2)},season(X2,P){if(P!==void 0)I8.treeDay.value=P},renderShadow(X2,P,b){if(!L)return;let i=b.layers.mask,o=P.background,V2=X2.autoClear;I8.treeDepth.value=1,b.layers.set(3),P.background=null,X2.autoClear=!1,X2.render(P,b),I8.treeDepth.value=0,b.layers.mask=i,P.background=o,X2.autoClear=V2}}}var w7=()=>a2.tier!=="low",l6="2",O3=new Map;function n6($,Z){if(!O3.has($))O3.set($,D1($+"facade-layout.json"+g7(Z),{tries:3}).catch((X)=>{throw O3.delete($),X}));return O3.get($)}var g7=($)=>($?$+"&":"?")+"atlas="+l6;async function $0($,Z,X,N){let[I,...J]=await Promise.all([n6($,Z),...["colour","mask"].map((G)=>m1(()=>S1($+"facade-"+G+X+".webp"+g7(Z),{priority:N}),{tries:3}))]);for(let G of J)G.anisotropy=4;return{textures:J,layout:I}}var b7="orbit-worker.js?v=overview10";async function J0($,Z){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(b7),X.onerror=(Y)=>{Y.preventDefault?.(),X.failed=!0};let N=await Z,I=N.geometryRevision?"?v="+encodeURIComponent(N.geometryRevision):"",J=$+"campus.bin.gz"+I,G=()=>D1(J,{read:"blob",options:{cache:"reload"},tries:3}),Q=p8($+"campus-first.bin.gz"),D=D1(Q||J,{read:"blob",fetcher:z1}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:N,geometry:D,appearance:()=>$0($,I,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>$0($,I,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:I,reload:G,full:Q?()=>D1(J,{read:"blob",tries:3}):null,worker:X}}function o6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function Z0($,Z,X,N,I,J,G,Q,D=()=>""){let{catalog:H,revision:W}=Z,Y=H.models,B=N7($,H,G,J,X),V=new Uint8Array(Y.length),U=new W2.DataTexture(V,Y.length,1,W2.RedFormat,W2.UnsignedByteType);U.needsUpdate=!0;let E=new W2.TextureLoader,A=()=>a2.tier==="low"?1:4,S=E.load("art/3d/materials-preview.webp",X);S.anisotropy=A();let F=new W2.DataTexture(Uint8Array.from(Y.flatMap((R)=>[h3[R.id]||0,Math.round(255*o6(D(R.id)))])),Y.length,1,W2.RGFormat);F.needsUpdate=!0;let _=!1,L={...J,...r0,...G7(Y,G),finishes:{value:F},masonry:{value:S},masonryReady:{value:0},palette:{value:S},paletteNormal:{value:S},paletteDetail:{value:0},visibility:{value:U},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new W2.Vector3)},clipHi:{value:Array.from({length:8},()=>new W2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},O=new Float32Array(Y.length*8);for(let[R,u]of Y.entries())O.set(u.bounds.slice(0,3),R*8),O.set(u.bounds.slice(3).map((h,_2)=>Math.max(0.01,h-u.bounds[_2])),R*8+4);let j=new W2.DataTexture(O,2,Y.length,W2.RGBAFormat,W2.FloatType);j.needsUpdate=!0,Object.assign(L,{boxTexture:{value:j},facadeCrisp:{value:w7()},faceColour:{value:S},faceMask:{value:S},faceReady:{value:0},faceRects:{value:S},faceGutter:{value:2},faceAtlas:{value:new W2.Vector2(1,1)}});let q=new Map;j1(()=>{L.facadeCrisp.value=w7(),q.clear(),S.anisotropy=A(),S.needsUpdate=!0,X()});function J2(R,u,h){if(Date.now()<(q.get(R)||0))return;q.set(R,1/0),S1(u,{priority:"low",flipY:!0}).then((_2)=>{if(r){_2.dispose();return}_2.anisotropy=A(),h(_2),X()},()=>q.set(R,Date.now()+30000))}let t=!1,e=0;function a({textures:[R,u],layout:h}){if(L.faceReady.value)L.faceColour.value.dispose(),L.faceMask.value.dispose();if(L.faceRects.value===S){let _2=new Map(h.ids.map((e2,E1)=>[e2,E1])),j2=new Float32Array(Y.length*20);for(let[e2,E1]of Y.entries()){let s2=_2.get(E1.id);if(s2!==void 0)j2.set(h.rects.slice(s2*20,s2*20+20),e2*20)}let i2=new W2.DataTexture(j2,5,Y.length,W2.RGBAFormat,W2.FloatType);i2.needsUpdate=!0,L.faceRects.value=i2,L.faceAtlas.value.set(...h.size),L.faceGutter.value=h.gutter}L.faceColour.value=R,L.faceMask.value=u,L.faceReady.value=1}function f(R,u=!1){let h=R?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(u)h.SOLID=1;return new W2.ShaderMaterial({side:W2.DoubleSide,uniforms:L,defines:h,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${M7}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec2 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rg;
          finish=finishRow.r*255.;occupancy=finishRow.g;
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
        }`,fragmentShader:`
        ${q1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${a0}
        #ifdef FACADES
        ${I7}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
        #endif
        uniform bool districtView;uniform int activeZone;uniform vec4 bounds;uniform vec3 zoneColors[12];
        void main(){
          #ifndef SOLID
          for(int i=0;i<8;i++){
            if(i>=clipCount)break;
            if(abs(vOwner-clipOwner[i])<.5 && all(greaterThan(world,clipLo[i])) && all(lessThan(world,clipHi[i])))discard;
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
          #ifndef SOLID
          if(nearWeight>0. && nearWeight<1.){
            float sampleRank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
            #ifdef OVERVIEW
            if(sampleRank<nearWeight)discard;
            #else
            if(sampleRank>=nearWeight)discard;
            #endif
          }
          #endif
          #ifdef OVERVIEW
          // Tile roofs darken by the groove shade of the smoothed near roofs, so a roof keeps its
          // tone when the detailed model takes over. The atlas has the near colours baked in
          // (tools/detail/near_tints.mjs); this is for the voxel paint where it does not match.
          if(sw>3.5 && sw<6.5 && n.y>.25 && n.y<.95)rgb*=.72;
          float atlasGlass=0.,atlasMatch=0.;
          if(faceReady>.5){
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
            if(facadeCrisp>.5 && envSpan<260.){
              vec2 texSize=vec2(textureSize(faceColour,0)),texel=sampleUV*texSize-.5;
              float crisp=1.-smoothstep(.30,.65,max(length(dx*texSize),length(dy*texSize)));
              vec2 cell=floor(texel),f=clamp((texel-cell-.5)/max((abs(dx)+abs(dy))*texSize,vec2(1e-3))+.5,0.,1.);
              sampleUV=mix(sampleUV,(cell+f+.5)/texSize,crisp);
            }
            #endif
            vec3 mask=textureGrad(faceMask,sampleUV,dx,dy).rgb;
            float gap=(mask.r-depth)*reach,tolerance=max(gap>0.?3.5:1.6,reach*.07);
            float match=mask.b*(1.-smoothstep(tolerance,tolerance*2.,abs(gap)))*step(.5,rect.z);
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
          float roofChroma=max(max(rgb.r,rgb.g),rgb.b)-min(min(rgb.r,rgb.g),rgb.b);
          if(n.y>.9 && aboveBase>3.5 && (sw==11.||sw==7.||sw==2.||sw==13.||sw==6. && roofChroma<.13)){
            float l=dot(rgb,vec3(.3,.59,.11));
            float fp=max(length(dFdx(world.xz)),length(dFdy(world.xz)));
            vec3 membrane=vec3(.43,.43,.42)*(.80+.30*min(l,1.));
            // Stains, seams, gravel and painted roof plant (orbit-shadow.js roofDetail).
            membrane=roofDetail(membrane,world.xz,fp,mod(vOwner,97.),true);
            rgb=mix(rgb,membrane,smoothstep(.30,.45,l));
          }
          vec3 baseColour=rgb;
          vec2 uv=a.y>max(a.x,a.z)?world.xz:(a.x>a.z?vec2(world.z,-world.y):vec2(world.x,-world.y));
          float footprint=max(length(dFdx(uv)),length(dFdy(uv)));
          // Atlas albedo keeps the voxel colour as its base; the normal map adds brick, tile
          // and panel relief to the lighting at close range (see orbit-materials.js).
          MaterialSample m=sampleMaterial(sw,world,n,rgb);
          rgb=m.albedo;
          #ifdef OVERVIEW
          // The decimated overview labels whole wall strips as glass (material 12, mirror-like);
          // where the atlas matches, its window mask decides how glossy the wall is instead.
          // Otherwise sky sheen turns those walls into pale translucent-looking shells.
          m.rough=mix(m.rough,mix(.76,materialInfo[12].y,atlasGlass),atlasMatch);
          m.f0=mix(m.f0,mix(.02,materialInfo[12].z,atlasGlass),atlasMatch);
          #endif
          if(masonryReady>.5 && finish>.5 && a.y<.35 && (sw==2. || sw==15.)){
            bool brick=finish<1.5 ? paint.r>paint.g*1.14 :
              (max(max(paint.r,paint.g),paint.b)<.70 && abs(paint.r-paint.b)<.15);
            if(brick){
              vec2 plane=vec2(dot(world.xz,normalize(vec2(n.z,-n.x))),world.y)/vec2(.92,.82);
              vec2 tileUV=fract(plane)*.992+.004;
              vec2 atlas=vec2((tileUV.x+step(1.5,finish))*.5,tileUV.y);
              vec3 grain=textureGrad(masonry,atlas,dFdx(plane)*vec2(.496,.992),dFdy(plane)*vec2(.496,.992)).rgb;
              float value=dot(grain,vec3(.299,.587,.114));
              float centre=finish<1.5?.30:.36;
              rgb=mix(rgb,baseColour+clamp(value-centre,-.20,.20)*.45,1.-smoothstep(.065,.20,footprint));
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
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let c=f(!0),v=f(!1),C=f(!0,!0),Z2=f(!1,!0);o3(v),o3(Z2);let $2=!1,Q2=!1,M2=null;function M(){if(Q2||r)return;Q2=!0;let R=new W2.BufferGeometry;R.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),R.setAttribute("tint",new W2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),R.setAttribute("owner",new W2.Float32BufferAttribute(new Float32Array(3),1)),R.setAttribute("roofNormal",new W2.Int8BufferAttribute(new Int8Array(12),4,!0));let u=new W2.Group;u.add(new W2.Mesh(R,Z2),new W2.Mesh(R,C));for(let h of u.children)h.frustumCulled=!1;N8(u,()=>{if(R.dispose(),r)return;$2=!0,p(),X()})}let w=()=>new Set(E2.map((R)=>R.owner));function p(){if(!$2)return;let R=w(),u=new Set;for(let h of M1.keys())u.add(h);for(let[h,_2]of b){let j2=!u.has(h)&&V[h]===255&&!R.has(h)?Z2:v;if(_2.material!==j2){_2.material=j2;for(let i2 of _2.children)if(i2.material===v||i2.material===Z2)i2.material=j2}}if(M2)for(let[h,_2]of P.entries()){let j2=M2[h],i2=!0;if(j2){for(let e2 of j2)if(u.has(e2)||R.has(e2)){i2=!1;break}}_2.material=j2&&i2?C:c}if(Y2)Y2.material=!u.size&&!R.size?C:c}let s=new W2.BufferGeometry;s.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),s.setAttribute("tint",new W2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),s.setAttribute("owner",new W2.Float32BufferAttribute(new Float32Array(3),1));let d=new W2.Mesh(s,c);d.frustumCulled=!1,$.add(d);let K2,N2=null,X2=0,P=[],b=new Map,i=new Map,o=new W2.Vector3,V2=new W2.Matrix4,A2=new W2.Frustum,I2=new W2.Frustum,z=new W2.Matrix4,z2=new W2.Vector3,D2=new W2.Vector2,m2=Y.map((R)=>new W2.Box3(new W2.Vector3(...R.bounds.slice(0,3)),new W2.Vector3(...R.bounds.slice(3)))),L2=m2.map((R)=>R.getSize(new W2.Vector3).length()),h2=new Map,x2=3,t2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),T=new Set,k=[],m=[],y=new Set,r=!1,H2=!1,G2=new Float64Array(Y.length),F2=new Set,E2=[];for(let R=0;R<Y.length;R++){let u=Y[R],h=Math.floor(u.origin[0]/180)+","+Math.floor(u.origin[2]/180);if(!i.has(h))i.set(h,[]);i.get(h).push({index:R,origin:u.origin,count:u.count,offset:u.offset,retint:u.retint,bounds:u.bounds})}function q2(R,u){let h=new W2.BufferGeometry;if(h.setAttribute("position",new W2.BufferAttribute(R.position,3)),h.setAttribute("tint",new W2.BufferAttribute(R.tint,4,!0)),h.setAttribute("owner",new W2.BufferAttribute(R.owner,1)),R.roof)h.setAttribute("roofNormal",new W2.BufferAttribute(R.roof,4,!0));if(R.box&&R.box[0]<=R.box[3]){let j2=R.box;h.boundingBox=new W2.Box3(new W2.Vector3(j2[0],j2[1],j2[2]),new W2.Vector3(j2[3],j2[4],j2[5])),h.boundingSphere=h.boundingBox.getBoundingSphere(new W2.Sphere)}else F7(h,R.position);let _2=new W2.Mesh(h,u);if(_2.renderOrder=i1,u===c)_2.layers.enable(2),$.add(_2);else N8(_2,()=>{if(!_2.userData.gone)$.add(_2),X()});return _2}let Y2=null,R2=!1;function k2(R,u,h){let _2=new W2.BufferGeometry;_2.setAttribute("position",new W2.BufferAttribute(R.position,3)),_2.setAttribute("tint",new W2.BufferAttribute(R.tint,4,!0)),_2.setAttribute("owner",new W2.BufferAttribute(R.owner,1));let j2=R.position;for(let[e2,[E1,s2]]of u.entries()){let G1=new W2.BufferGeometry;for(let P1 of["position","tint","owner"])G1.setAttribute(P1,_2.getAttribute(P1));G1.setDrawRange(E1,s2);let w1=G1.boundingBox=new W2.Box3;if(h&&s2)w1.min.fromArray(h,e2*6),w1.max.fromArray(h,e2*6+3);else for(let P1=E1;P1<E1+s2;P1++)w1.expandByPoint(o.set(j2[P1*3],j2[P1*3+1],j2[P1*3+2]));G1.boundingSphere=w1.getBoundingSphere(new W2.Sphere);let g1=new W2.Mesh(G1,c);g1.renderOrder=i1,g1.layers.enable(2),$.add(g1),P.push(g1)}let i2=[...i.values()];if(i2.length===u.length)M2=i2.map((e2)=>e2.map((E1)=>E1.index));if(h){_2.boundingBox=new W2.Box3;for(let e2 of P)_2.boundingBox.union(e2.geometry.boundingBox);_2.boundingSphere=_2.boundingBox.getBoundingSphere(new W2.Sphere)}else _2.computeBoundingBox(),_2.computeBoundingSphere();Y2=new W2.Mesh(_2,c),Y2.renderOrder=i1,Y2.visible=!1,$.add(Y2);for(let e2 of F2)S2(e2,!0);for(let e2 of new Set(E2.map((E1)=>E1.owner)))c2(e2)}let C2=new Map,x=new Map;function U2(R=(u)=>Y[u].count){x.clear();let u=0;for(let h of i.values())for(let _2 of h){let j2=R(_2.index);x.set(_2.index,[u,j2*3]),u+=j2*3}}U2();function w2(R,u){let[h,_2]=x.get(u);R.addUpdateRange(h*3,_2*3),R.needsUpdate=!0}function S2(R,u){if(!Y2)return;let h=Y2.geometry.getAttribute("position"),_2=h.array,[j2,i2]=x.get(R);if(u&&!C2.has(R)){if(!i2)return;C2.set(R,_2.slice(j2*3,(j2+i2)*3));for(let e2=j2+1;e2<j2+i2;e2++)_2.copyWithin(e2*3,j2*3,j2*3+3);w2(h,R)}else if(!u&&C2.has(R))_2.set(C2.get(R),j2*3),C2.delete(R),w2(h,R)}let o2=new Map;function c2(R){if(!Y2)return;let u=Y2.geometry.getAttribute("position"),h=u.array,_2=o2.get(R);if(_2)_2.idx.forEach((s2,G1)=>h.set(_2.keep.subarray(G1*3,G1*3+3),s2*3)),o2.delete(R);let j2=E2.filter((s2)=>s2.owner===R).map((s2)=>s2.box),i2=[],[e2,E1]=x.get(R);if(j2.length)for(let s2=e2;s2<e2+E1;s2+=3){let G1=(h[s2*3]+h[s2*3+3]+h[s2*3+6])/3,w1=(h[s2*3+1]+h[s2*3+4]+h[s2*3+7])/3,g1=(h[s2*3+2]+h[s2*3+5]+h[s2*3+8])/3;if(j2.some((P1)=>G1>P1[0]&&G1<P1[3]&&w1>P1[1]&&w1<P1[4]&&g1>P1[2]&&g1<P1[5]))i2.push(s2,s2+1,s2+2)}if(i2.length){let s2=new Float32Array(i2.length*3);i2.forEach((G1,w1)=>s2.set(h.subarray(G1*3,G1*3+3),w1*3));for(let G1=0;G1<i2.length;G1+=3){let w1=i2[G1]*3;for(let g1 of[i2[G1+1],i2[G1+2]])h.set(h.subarray(w1,w1+3),g1*3)}o2.set(R,{idx:i2,keep:s2})}w2(u,R)}let l2=new Set,Z1=0,v2=null,M1=new Map;function r2(R){Z1=0;for(let[u,h]of M1){let _2=Math.min(1,(R-h.start)/200);if(V[u]=Math.round(h.from+(h.to-h.from)*_2),_2===1){if(M1.delete(u),!h.to&&b.has(u))b.get(u).visible=!1}}if(U.needsUpdate=!0,p(),X(),M1.size)Z1=requestAnimationFrame(r2)}function U1(R,u){let h=u?255:0;if(M1.get(R)?.to===h||!M1.has(R)&&V[R]===h)return;if(M1.set(R,{from:V[R],to:h,start:performance.now()}),p(),!Z1)Z1=requestAnimationFrame(r2)}function I1(){for(let R of l2){let u=b.get(R);if(u)u.visible=!K1.showing(R);let h=u||K1.showing(R)?255:0;U1(R,h!==0)}X()}let K1=V7(Y,W,(R)=>q2(R,v),(R)=>{R.userData.gone=!0,$.remove(R),R.geometry.dispose()},I1);function R1(R){let u=b.get(R);if(!u)return;u.userData.gone=!0,$.remove(u),u.geometry.dispose();for(let h of u.children)h.geometry.dispose();b.delete(R),V[R]=0,U.needsUpdate=!0}function _1(){if(!Q()||!H2||r)return;while(T.size<x2){let R=(_2)=>!b.has(_2)&&!y.has(_2)&&!T.has(_2),u=k.find(R)??m.find(R);if(u===void 0)return;T.add(u);let h=Y[u];K2.postMessage({key:u,url:G+"models/"+h.file+".bin.gz"+W,roofs:!0,groups:[[{index:u,origin:h.origin,offset:0,count:h.detail,retint:h.retint}]]})}}function F1(R){if(r||H2)return;if(++X2>=3){console.error(G+"campus.bin.gz",R),I();return}Z.full=null,console.warn("Retrying overview",G,R),setTimeout(()=>{if(r)return;Z.reload().then((u)=>{N2={...N2,compressed:u},K2.postMessage(N2)},(u)=>{console.error(G+"campus.bin.gz",u),I()})},R3(X2))}function X8(){if(Z.worker?.failed)Z.worker.terminate();K2=Z.worker&&!Z.worker.failed?Z.worker:new Worker(b7),Z.worker=null,K2.onmessage=t1,K2.onerror=(R)=>{if(R.preventDefault?.(),K2.terminate(),r)return;if(++a1>=3){console.error("Geometry worker",G,R.message),I();return}setTimeout(()=>{if(r)return;if(X8(),T.clear(),!H2&&N2)K2.postMessage(N2);else _1();if(d1&&!n2)S8.then(Y8)},R3(a1))}}let a1=0;function t1({data:R}){if(r)return;if(R.error){if(R.key==="base"){F1(R.error);return}if(R.key==="full"){x8(R.error);return}let u=R.key,h=(h2.get(u)||0)+1;if(h2.set(u,h),y.add(u),T.delete(u),h<3)setTimeout(()=>{y.delete(u),_1()},h*1200);_1();return}if(R.batch){if(R.key==="base")$.remove(d),s.dispose();if(R.key==="full"){S3(R);return}if(R.key==="base"&&R.counts)U2((u)=>R.counts[u]);if(R.key==="base"&&R.ranges)k2(R.batch,R.ranges,R.boxes);else if(R.key==="base"){let u=q2(R.batch,c);P.push(u)}else if(k.includes(R.key)||m.includes(R.key)){let u=k.includes(R.key),h=q2(R.batch,v);if(b.set(R.key,h),h.visible=u&&!K1.showing(R.key),u)U1(R.key,!0);let _2=_7(Y[R.key],R.key,G);if(_2){let j2=new W2.Mesh(_2,v);j2.renderOrder=i1,h.add(j2)}p()}X()}if(R.done){if(R.key==="full")return;if(R.key==="base"){if(!H2)H2=!0,N(),M();if(Z.full&&!d1)d1=!0,S8.then(Y8)}else T.delete(R.key);_1()}}let d1=!1,n2=!1,b8=0;function Y8(){if(r)return;Z.full().then((R)=>{if(!r)K2.postMessage({key:"full",compressed:R,groups:[...i.values()],merged:!0})},x8)}function x8(R){if(r)return;if(++b8<3)setTimeout(Y8,R3(b8));else console.warn("Full overview",G,R?.message||R)}function S3({batch:R,ranges:u,boxes:h}){if(r||!R||n2)return;n2=!0;for(let _2 of P)$.remove(_2),_2.geometry.dispose();if(P.length=0,Y2)$.remove(Y2),Y2.geometry.dispose(),Y2=null;C2.clear(),o2.clear(),U2(),k2(R,u,h),Y2.visible=R2;for(let _2 of P)_2.visible=!R2;p(),X()}X8(),Z.geometry.then(({blob:R,error:u})=>{if(u){console.error("Overview geometry",G,u),I();return}N2={key:"base",compressed:R,groups:[...i.values()],merged:!0},K2.postMessage(N2)});let X3=m2.reduce((R,u)=>R.union(u),new W2.Box3),e1=null;function Y3(){return e1??=Z.appearance().then((R)=>{if(!R||r)return;if(t){for(let u of R.atlas.textures)u.dispose();return}a(R.atlas),t=R.full,X()}),e1}Z.geometry=null;let v8=!1;function r8(){if(v8||!v2||r)return;v8=!0,queueMicrotask(()=>{if(v8=!1,!r)f8.update(...v2)})}let f8={inView(R){return R.updateMatrixWorld(),A2.setFromProjectionMatrix(V2.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse)),A2.intersectsBox(X3)},requestAppearance:Y3,surfaces(){return Y2?{position:Y2.geometry.getAttribute("position").array,owner:Y2.geometry.getAttribute("owner").array,models:Y}:null},setWide(R){if(R2=R,!Y2||Y2.visible===R)return;Y2.visible=R;for(let u of P)u.visible=!R},shadowPass(R){if(!Y2||R2)return;Y2.visible=R;for(let u of P)u.visible=!R;if(R)Y2.layers.enable(2);else Y2.layers.disable(2)},update(R,u,h,_2){if(v2=[R,u,h,_2],V2.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),A2.setFromProjectionMatrix(V2),!e1&&A2.intersectsBox(X3))D3.then(Y3);let j2=h/Math.max(1,u.clientHeight);if(H2&&j2<1.5)B(A2);if(o.copy(z2).project(R),z2.copy(R.position),Math.hypot(o.x,o.y)<2)D2.set(-o.x,-o.y);else D2.set(0,0);if(D2.lengthSq()>0.000001)D2.normalize();z.makeScale(0.5555555555555556,0.5555555555555556,1),z.elements[12]=-D2.x*0.35,z.elements[13]=-D2.y*0.35,I2.setFromProjectionMatrix(z.multiply(V2));let i2=[],e2=[];for(let P2=0;P2<Y.length;P2++){let W1=Y[P2];if(F2.has(P2)||!I2.intersectsBox(m2[P2]))continue;let C1=L2[P2]*u.clientHeight/h,A8=l2.has(P2),Q3=W1.id===_2;if(C1<(A8?41:62)&&!Q3)continue;o.fromArray(W1.origin).project(R);let e8=Math.hypot(o.x,o.y);if(!A2.intersectsBox(m2[P2])){e2.push([C1/(1+0.8*e8)*(1+0.6*Math.max(0,(o.x*D2.x+o.y*D2.y)/Math.max(e8,0.001))),P2]);continue}let z3=C1*(A8?1.32:1)/(1+0.8*e8);i2.push([Q3?1/0:z3,P2])}i2.sort((P2,W1)=>W1[0]-P2[0]),e2.sort((P2,W1)=>W1[0]-P2[0]);let{triangleBudget:E1,nearModels:s2,textureSize:G1}=Y1(),w1=G1>=1024;k=[];let g1=0;if(t2)i2.length=e2.length=0;for(let[,P2]of i2){if(k.length&&(g1+Y[P2].detail>E1||k.length>=s2))continue;k.push(P2),g1+=Y[P2].detail}m=[];let P1=0;for(let[,P2]of e2){if(m.length>=s2/2||P1+Y[P2].detail>E1*0.5)break;m.push(P2),P1+=Y[P2].detail}let R8=new Set(k);if(l2=R8,w1&&H2&&(k.length||t2)&&j2<2&&!t&&Date.now()>=e)e=1/0,$3.then(()=>$0(G,W,"","low")).then((P2)=>{if(r)return;a(P2),t=!0,X()}).catch(()=>{e=Date.now()+30000});if(j2<0.5&&k.length)$3.then(()=>{let P2=s0();if(P2.albedo!=="materials-preview")J2(P2.albedo,"art/3d/"+P2.albedo+".webp",(W1)=>{L.palette.value=W1});if(P2.normal)J2(P2.normal,"art/3d/"+P2.normal+".webp",(W1)=>{L.paletteNormal.value=W1,L.paletteDetail.value=1})});if(j2<0.2&&k.some((P2)=>{return o.fromArray(Y[P2].origin).project(R),L2[P2]/j2>140&&(Y[P2].id===_2||Math.hypot(o.x,o.y)<1)})&&!L.masonryReady.value&&!_&&k.some((P2)=>h3[Y[P2].id]))_=!0,_3("campus-masonry").then((P2)=>{L.masonry.value=P2,L.masonryReady.value=1,X()}).catch(()=>{}).finally(()=>{_=!1});let a8=null,_8=1/0;if(j2<0.125)for(let P2 of k){if(!Y[P2].parts)continue;o.fromArray(Y[P2].origin).project(R);let W1=Y[P2].id===_2?0:Math.hypot(o.x,o.y)*(K1.showing(P2)?0.8:1);if(W1<0.9&&W1<_8)_8=W1,a8=P2}K1.update(a8);let U8=performance.now(),C8=new Set(m);for(let P2 of k)G2[P2]=U8;let l1=[...b.keys()].filter((P2)=>!R8.has(P2)&&!M1.has(P2)).sort((P2,W1)=>C8.has(W1)-C8.has(P2)||G2[W1]-G2[P2]),F8=0,t8=E1*(a2.tier==="low"?0.6:1);for(let P2 of l1)if((F8+=Y[P2].detail)>t8)R1(P2);for(let[P2,W1]of b)U1(P2,R8.has(P2)),W1.visible=(R8.has(P2)||V[P2]>0)&&!K1.showing(P2);_1()},inspect(R){let u=Y.findIndex((h)=>h.id===R);return{index:u,replaced:F2.has(u),mask:V[u],near:b.has(u),nearVisible:b.get(u)?.visible,parts:K1.showing(u),partMeshes:K1.meshes().length,desired:k.includes(u),ahead:m.includes(u),pending:[...T]}},streaming(){let R=(u)=>[...u].map((h)=>Y[h].id);return{desired:R(k),ahead:R(m),near:R(b.keys()),pending:R(T),failed:R(y),triangles:k.reduce((u,h)=>u+Y[h].detail,0),inView:Y.map((u,h)=>[u.id,I2.intersectsBox(m2[h]),A2.intersectsBox(m2[h]),Math.round(L2[h]*v2[1].clientHeight/v2[2]),u.detail,V[h],F2.has(h),u.file,u.bounds.map((_2)=>Math.round(_2))]).filter((u)=>u[2]).map((u)=>u.join("|"))}},replace(R,u){let h=Y.findIndex((_2)=>_2.id===R);if(h<0)return!1;if(u){if(F2.add(h),M1.delete(h),k=k.filter((_2)=>_2!==h),l2.delete(h),R1(h),V[h]=255,K1.showing(h)||K1.requested()===h)K1.update(null);S2(h,!0)}else F2.delete(h),V[h]=0,S2(h,!1);return U.needsUpdate=!0,p(),X(),r8(),!0},clip(R,u,h){let _2=Y.findIndex((j2)=>j2.id===R);if(_2<0)return!1;if(E2=E2.filter((j2)=>j2.owner!==_2||!u.includes(j2.box)),h)for(let j2 of u)E2.push({owner:_2,box:j2});if(E2.length>8)console.warn("Too many clip boxes",E2.length);return E2.slice(0,8).forEach((j2,i2)=>{L.clipLo.value[i2].fromArray(j2.box,0),L.clipHi.value[i2].fromArray(j2.box,3),L.clipOwner.value[i2]=j2.owner}),L.clipCount.value=Math.min(8,E2.length),c2(_2),p(),X(),!0},pick(R){let u=R.intersectObjects([...b.values()].filter((h)=>h.visible).concat(K1.meshes(),P),!1);for(let h of u){let _2=h.object.geometry.getAttribute("owner").getX(h.face.a);if((h.object.material===c||h.object.material===C)&&V[_2])continue;return{id:Y[_2].id,distance:h.distance}}}};return f8}function x7($,Z,X,N,I){let J=Math.ceil(2*N/1.5),G=Z-N,Q=X-N,D=new Float32Array(J*J).fill(-1e4),H=new Float32Array(J*J).fill(-1e4),W=new Float32Array(J*J).fill(1e4),Y=(V,U)=>[Math.floor((V-G)/1.5),Math.floor((U-Q)/1.5)],B=(V,U,E,A,S,F)=>{let[_,L]=Y(V,U),[O,j]=Y(E,A);for(let q=Math.max(0,L);q<=Math.min(J-1,j);q++)for(let J2=Math.max(0,_);J2<=Math.min(J-1,O);J2++){if(F&&!F(G+(J2+0.5)*1.5,Q+(q+0.5)*1.5))continue;let t=q*J+J2;if(S>D[t])D[t]=S}};for(let{position:V,owner:U,models:E}of $.meshes){let A=new Uint8Array(E.length);E.forEach((S,F)=>{if(I.has(S.id))A[F]=1});for(let S=0;S+8<V.length;S+=9){let F=V[S],_=V[S+2],L=V[S+3],O=V[S+5],j=V[S+6],q=V[S+8],J2=Math.min(F,L,j),t=Math.max(F,L,j),e=Math.min(_,O,q),a=Math.max(_,O,q);if(t<G||J2>G+J*1.5||a<Q||e>Q+J*1.5)continue;if(A[U[S/3]])continue;let f=(L-F)*(q-_)-(j-F)*(O-_);if(Math.abs(f)<0.0001)continue;let c=Math.max(V[S+1],V[S+4],V[S+7]);if(t-J2<1.5&&a-e<1.5){B(J2,e,t,a,c);continue}let v=Math.sign(f);B(J2,e,t,a,c,(C,Z2)=>v*((L-F)*(Z2-_)-(C-F)*(O-_))>=-0.6&&v*((j-L)*(Z2-O)-(C-L)*(q-O))>=-0.6&&v*((F-j)*(Z2-q)-(C-j)*(_-q))>=-0.6)}}for(let{id:V,bounds:U}of $.boxes||[]){if(I.has(V))continue;let E=(U[3]-U[0])*0.08,A=(U[5]-U[2])*0.08;B(U[0]+E,U[2]+A,U[3]-E,U[5]-A,U[4])}for(let[V,U,E,A,S]of $.trees||[]){if(Math.abs(V-Z)>N+S||Math.abs(U-X)>N+S)continue;let[F,_]=Y(V-S,U-S),[L,O]=Y(V+S,U+S);for(let j=Math.max(0,_);j<=Math.min(J-1,O);j++)for(let q=Math.max(0,F);q<=Math.min(J-1,L);q++){let J2=G+(q+0.5)*1.5-V,t=Q+(j+0.5)*1.5-U;if(J2*J2+t*t>S*S)continue;let e=j*J+q;H[e]=Math.max(H[e],E),W[e]=Math.min(W[e],A)}}return{n:J,x0:G,z0:Q,solid:D,crown:H,crownLow:W}}function o8($,Z,X,N,I=!0,J=null){let G=Math.PI/180,Q=Math.cos(N*G),D=[Math.sin(X*G)*Q,Math.sin(N*G),Math.cos(X*G)*Q],[H,W,Y,B,V,U]=Z,E=Math.max(1,V-W),A=[],S=(f,c,v,C,Z2,$2)=>{let Q2=f*D[0]+c*D[2];if(Q2<0.12)return;for(let M2=0;M2<5;M2++)for(let[M,w]of[[0,2],[0.3,1.2],[0.65,0.7]]){let p=(M2+0.5)/5,s=Math.min(1.5,E*0.3);A.push([v+(Z2-v)*p+f*0.6,W+s+(E-s)*M*0.9,C+($2-C)*p+c*0.6,Q2*w])}};S(0,1,H,U,B,U),S(0,-1,H,Y,B,Y),S(1,0,B,Y,B,U),S(-1,0,H,Y,H,U);for(let f=0;f<3;f++)for(let c=0;c<3;c++)A.push([H+(B-H)*(f+0.5)/3,V+0.3,Y+(U-Y)*(c+0.5)/3,0.35]);if(J)for(let f of[-3,0,3])for(let c of[1.2,3.5,Math.min(E,8)]){let v=J[0]+D[2]*f+D[0]*0.8,C=J[1]-D[0]*f+D[2]*0.8;A.push([v,W+c,C,3])}let{n:F,x0:_,z0:L,solid:O,crown:j,crownLow:q}=$,J2=-1e4;for(let f=0;f<O.length;f++){if(O[f]>J2)J2=O[f];if(j[f]>J2)J2=j[f]}let t=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),e=0,a=0;for(let[f,c,v,C]of A){let Z2=0;for(let $2=t;;$2+=t){let Q2=f+D[0]*$2,M2=c+D[1]*$2,M=v+D[2]*$2;if(M2>J2)break;let w=Math.floor((Q2-_)/1.5),p=Math.floor((M-L)/1.5);if(w<0||p<0||w>=F||p>=F)break;let s=p*F+w;if(M2<O[s]+2){Z2=1;break}if(I&&M2<j[s]&&M2>q[s]){if(Z2+=0.3,Z2>=1){Z2=1;break}}}e+=Z2*C,a+=C}return a?e/a:0}var C3=35,v7=20,K0=24;function f7($,Z,X,N,{turn:I=!0,maxPitch:J=C3,turnLimit:G=45,trees:Q=!0,entrance:D=null}={}){let H=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((B)=>Math.abs(B)<=G):[0],W=[N];for(let B=Math.ceil((N+1)/5)*5;B<=J;B+=5)W.push(B);let Y={azimuth:X,pitch:N,hidden:o8($,Z,X,N,Q,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let B of H)for(let V of W){if(!B&&V===N)continue;let U=o8($,Z,X+B,V,Q,D),E=U+0.0045*Math.abs(B)+0.006*(V-N);if(E<Y.cost)Y={azimuth:X+B,pitch:V,hidden:U,cost:E}}return Y}function y7($,Z,X,{entrance:N=null,aspect:I=1,free:J=1,shift:G=0,low:Q=0.22,extent:D=0,least:H=22,wall:W=0,roof:Y=1,over:B=Y}={}){let V=Z*Math.PI/180,U=X*Math.PI/180,E=Math.sin(V),A=Math.cos(V),S=Math.cos(V),F=-Math.sin(V),_=($[0]+$[3])/2,L=($[2]+$[5])/2,O=($[3]-$[0])/2,j=($[5]-$[2])/2,q=_,J2=L;if(N)[q,J2]=N;else if(Math.max(O,j)>10.5){let K2=0.92*Math.min(Math.abs(E)>0.001?O/Math.abs(E):1e9,Math.abs(A)>0.001?j/Math.abs(A):1e9);q=_+E*K2,J2=L+A*K2}let t=0,e=0,a=0;for(let K2 of[$[0],$[3]])for(let N2 of[$[2],$[5]])for(let X2 of[$[1],$[4]]){let P=K2-q,b=N2-J2,i=P*S+b*F;t=Math.min(t,i),e=Math.max(e,i),a=Math.max(a,-(P*E+b*A)*Math.sin(U)+(X2-$[1])*Math.cos(U))}let c=1.08*Math.min(e-t,N?90:1e9)/Math.max(I,0.8),v=a/((0.47+Q)*J),C=D||Math.max(H,c,Math.min(v,1.5*Math.max(c,40))),Z2=(W||$[4]-$[1])*Math.cos(U),$2=Math.max(0,a-Z2),Q2=G-Q*J,M2=(K2)=>Math.max(0,(0.5-Q2)*K2-Z2)/K2,w=[((K2)=>Math.min($2/K2,M2(K2)))(C),M2(C)];if(w[0]>B){if(C=Math.max(H,Math.min(C,Z2/Math.max(0.05,0.5-Q2-Y))),M2(C)>Y)Q2=Math.min(G+0.08,0.5-Y-Z2/C)}let p=C*I,s=Math.max(-p/6,Math.min(p/6,(t+e)/2)),d=-Q2*C/Math.max(0.2,Math.sin(U));return{target:[q-E*d+S*s,$[1],J2-A*d+F*s],extent:C,entrance:[q,J2],width:e-t,roof:[...w,M2(C)]}}import*as Q1 from"three";var h7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},i8=48,O8=0.9,T3=1.12,i6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],u7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],s6=[0.25,0.2,0.06,0.24,0.28,0.1],X0={...O2,bikeExtras:{value:1},bikeScale:{value:0.05}},r6=`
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
}`,a6=`
${q1}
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
}`;function t6(){let $=[],Z=[],X=[],N=[];function I(V,U,E,A,S,F,_){let L=[V,U,E,A];for(let O of[0,1,2,0,2,3])$.push(...L[O]),Z.push(...S),N.push(F),X.push(..._?_[O]:[0,0])}I([-O8,0,0],[O8,0,0],[O8,T3,0],[-O8,T3,0],[0,0,1],0,[[-O8,0],[O8,0],[O8,T3],[-O8,T3]]);let J=0.31,G=1.01;I([J-0.02,G,-0.28],[J+0.02,G,-0.28],[J+0.02,G,0.28],[J-0.02,G,0.28],[0,1,0],1),I([J+0.02,G-0.025,-0.28],[J+0.02,G-0.025,0.28],[J+0.02,G+0.005,0.28],[J+0.02,G+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,D=0.79,H=0.8,W=0.99,Y=0.17;I([Q,H,-Y],[D,H,-Y],[D,W,-Y],[Q,W,-Y],[0,0,-1],3),I([D,H,Y],[Q,H,Y],[Q,W,Y],[D,W,Y],[0,0,1],3),I([D,H,-Y],[D,H,Y],[D,W,Y],[D,W,-Y],[1,0,0],3),I([Q,H,Y],[Q,H,-Y],[Q,W,-Y],[Q,W,Y],[-1,0,0],3),I([Q,H,-Y],[Q,H,Y],[D,H,Y],[D,H,-Y],[0,1,0],3);let B=new Q1.InstancedBufferGeometry;return B.setAttribute("position",new Q1.Float32BufferAttribute($,3)),B.setAttribute("normal",new Q1.Float32BufferAttribute(Z,3)),B.setAttribute("uv",new Q1.Float32BufferAttribute(X,2)),B.setAttribute("part",new Q1.Float32BufferAttribute(N,1)),B}function e6($,Z){let X=[],N=[],I=[],J=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[D,H,W,Y,B,V]of $){let U=-Y,E=W,A=Z(D,H),_=(a,f,c)=>[D+W*a+U*f,A+c,H+Y*a+E*f],L=(a)=>2.3+0.55*Math.cos(Math.PI*a/V),O=(a,f,c,v)=>{let C=[f[0]-a[0],f[1]-a[1],f[2]-a[2]],Z2=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],$2=[C[1]*Z2[2]-C[2]*Z2[1],C[2]*Z2[0]-C[0]*Z2[2],C[0]*Z2[1]-C[1]*Z2[0]],Q2=Math.hypot(...$2)||1;if($2[1]<0)$2.forEach((M2,M)=>$2[M]=-$2[M]);for(let M2 of[a,f,c])X.push(...M2),N.push(...v),I.push($2[0]/Q2,$2[1]/Q2,$2[2]/Q2)},j=(a,f,c,v,C)=>{O(a,f,c,C),O(a,c,v,C)},q=B/2,J2=6,t=[...Array(7)].map((a,f)=>-V/2+V*f/6);for(let a=0;a<6;a++){let[f,c]=[t[a],t[a+1]];j(_(-q,f,L(f)),_(q,f,L(f)),_(q,c,L(c)),_(-q,c,L(c)),J)}let e=Math.max(2,Math.round(B/3.6));for(let a=0;a<=e;a++){let f=-q+0.15+(B-0.3)*a/e;for(let c of[-1,1]){let v=c*(V/2-0.25);j(_(f-0.045,v,0),_(f+0.045,v,0),_(f+0.045,v,L(v)),_(f-0.045,v,L(v)),G),j(_(f,v-0.045,0),_(f,v+0.045,0),_(f,v+0.045,L(v)),_(f,v-0.045,L(v)),G)}for(let c=0;c<6;c++){let[v,C]=[t[c],t[c+1]];j(_(f-0.04,v,L(v)-0.12),_(f+0.04,v,L(v)-0.12),_(f+0.04,C,L(C)-0.12),_(f-0.04,C,L(C)-0.12),G)}}for(let a of[-1,1]){let f=a*(V/2-0.25);j(_(-q,f,L(f)-0.2),_(q,f,L(f)-0.2),_(q,f,L(f)-0.02),_(-q,f,L(f)-0.02),G)}}let Q=new Q1.BufferGeometry;return Q.setAttribute("position",new Q1.Float32BufferAttribute(X,3)),Q.setAttribute("color",new Q1.Float32BufferAttribute(N,3)),Q.setAttribute("normal",new Q1.Float32BufferAttribute(I,3)),Q.computeBoundingSphere(),Q}var $4=()=>new Q1.ShaderMaterial({uniforms:O2,vertexColors:!0,side:Q1.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${q1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function q3($){let Z=Math.sin($*12.9898)*43758.5453;return Z-Math.floor(Z)}function p7($,Z,X,N){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new Q1.Group;J.name="street-life",$.add(J);let G=null,Q=!1,D=null,H=null,W=null,Y=null,B=!1,V=null,U="",E=()=>I?null:h7[a2.tier];function A(){if(Q||G||!E())return;Q=!0,fetch("art/environment/street-life.json").then((O)=>{if(!O.ok)throw Error("street-life");return O.json()}).then((O)=>{if(G=O,S(),V)L(...V)}).catch((O)=>{Q=!1,console.warn("Street life",O)})}function S(){let O=[],j=[],q=[],J2=[],t=[];for(let[v,C,Z2,$2,Q2,M2,M,w,p]of G.rows){let s=s6[M2]??0.25;for(let d=0;d<Q2;d++){let K2=q3(w*31.7+d*7.13+v*0.01);if(K2>M)continue;let N2=q3(K2*91.3+d),X2=q3(N2*57.1+w),P=v+Z2*d*G.pitch+(X2-0.5)*0.08,b=C+$2*d*G.pitch,i=p+(N2-0.5)*0.32+(X2<0.08?Math.PI:0),o=(N2-0.5)*0.24,V2=P+Math.cos(p)*o,A2=b+Math.sin(p)*o;O.push(V2),j.push(A2),q.push(X(V2,A2)),J2.push(i);let I2=q3(w*3.1+Math.floor(d/6)*17.7),z=I2<s,z2=z?i6[Math.floor(I2/s*3)%3]:u7[Math.floor(N2*u7.length*0.999)];t.push(Math.round(z2[0]*255),Math.round(z2[1]*255),Math.round(z2[2]*255),z||N2>0.62?255:0)}}D={px:Float32Array.from(O),pz:Float32Array.from(j),py:Float32Array.from(q),yaw:Float32Array.from(J2),colour:Uint8Array.from(t),count:O.length},H=new Map;for(let v=0;v<D.count;v++){let C=Math.floor(D.px[v]/i8)+","+Math.floor(D.pz[v]/i8);if(!H.has(C))H.set(C,[]);H.get(C).push(v)}let e=t6(),a=h7.high.count,f=new Q1.InstancedBufferAttribute(new Float32Array(a*4),4),c=new Q1.InstancedBufferAttribute(new Uint8Array(a*4),4,!0);if(f.setUsage(Q1.DynamicDrawUsage),c.setUsage(Q1.DynamicDrawUsage),e.setAttribute("iPose",f),e.setAttribute("iColor",c),e.instanceCount=0,W=new Q1.Mesh(e,new Q1.ShaderMaterial({uniforms:X0,vertexShader:r6,fragmentShader:a6,side:Q1.DoubleSide})),W.frustumCulled=!1,W.visible=!1,J.add(W),G.sheds.length)Y=new Q1.Mesh(e6(G.sheds,X),$4()),Y.layers.enable(2),J.add(Y);_()}function F(O){if(!G||B===O)return;B=O;for(let j of G.hide)for(let q of Z)if(q.architecture?.replace(j,O))break}function _(){let O=E();if(Y)Y.visible=!!O;if(F(!!O),!O&&W)W.visible=!1;U="",N()}function L(O,j){V=[O.clone(),j];let q=E();if(!q){if(W?.visible)W.visible=!1,N();return}if(!G){A();return}let J2=j/Math.max(320,innerHeight);if(X0.bikeScale.value=J2,j>q.span||J2>0.12){if(W.visible)W.visible=!1,N();return}X0.bikeExtras.value=q.extras&&j<260?1:0;let t=j*1.35+20,e=t*0.2,a=[Math.round(O.x/e),Math.round(O.z/e),Math.round(Math.log2(j)*4),q.count].join("/");if(a===U){if(!W.visible)W.visible=!0,N();return}U=a;let f=[],c=Math.floor((O.x-t)/i8),v=Math.floor((O.x+t)/i8),C=Math.floor((O.z-t)/i8),Z2=Math.floor((O.z+t)/i8);for(let w=c;w<=v;w++)for(let p=C;p<=Z2;p++){let s=H.get(w+","+p);if(!s)continue;for(let d of s){let K2=Math.hypot(D.px[d]-O.x,D.pz[d]-O.z);if(K2<t)f.push(K2,d)}}let $2=[];for(let w=0;w<f.length;w+=2)$2.push(w);if($2.length>q.count)$2=$2.sort((w,p)=>f[w]-f[p]).slice(0,q.count);let Q2=W.geometry,M2=Q2.attributes.iPose,M=Q2.attributes.iColor;$2.forEach((w,p)=>{let s=f[w+1];M2.array.set([D.px[s],D.py[s],D.pz[s],D.yaw[s]],p*4),M.array.set(D.colour.subarray(s*4,s*4+4),p*4)}),Q2.instanceCount=$2.length,M2.clearUpdateRanges(),M.clearUpdateRanges(),M2.addUpdateRange(0,$2.length*4),M.addUpdateRange(0,$2.length*4),M2.needsUpdate=M.needsUpdate=!0,W.visible=$2.length>0,N()}return j1(()=>{if(G)_();else A();if(V)L(...V)}),A(),{group:J,update:L,stats:()=>({loaded:!!G,bikes:D?.count||0,shown:W?.visible?W.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function D9($,Z,X,N){let I=()=>$.isConnected,J=(K)=>$.querySelector("#"+K),G=J("orbit-status"),Q=J("view"),D=J("view")?.querySelector(".sky-wash"),H=J("orbit-canvas"),W=J("place"),Y=p2.MathUtils.clamp,B=p2.MathUtils.degToRad,V=p2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function E(){U.clientWidth=Q.clientWidth,U.clientHeight=Q.clientHeight}E();let A=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,F=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((K)=>[K.id,K])),_=new p2.Raycaster,L=new p2.Vector2,O;function j(K){X?.(!1,K)}let q=(K)=>m1(K,{tries:2,onRetry:(g,l)=>console.warn("Retrying map data",l,g?.message||g)}),J2=D1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:z1}),t=[J0("art/3d/",J2),q(()=>u3()),D1("data/heritage-trees.json",{fetcher:z1}),D1("data/map-names.json",{fetcher:z1}),q(()=>u3("art/tsinghua/")),J0("art/tsinghua/",J3("catalog")),J3("places"),D1("art/environment/scene.json?v=20261203s",{fetcher:z1}),D1("art/environment/water-tiles.json",{fetcher:z1}),q(()=>Z7())],e=0,[a,f,c,v,C,Z2,$2,Q2,M2,M]=await Promise.all(t.map((K)=>K.then((g)=>{return N?.(30+Math.round(36*++e/t.length),"正在载入地形与道路"),g})));Promise.all([a.geometry,Z2.geometry]).then(x0);let w=a.catalog,p=Z2.catalog,s=(K,g)=>K>=f.info.bounds[0]&&g>=f.info.bounds[1]&&K<=f.info.bounds[2]&&g<=f.info.bounds[3],d={...f,info:{...f.info,labels:[...f.info.labels,...C.info.labels]},height:(K,g)=>s(K,g)?f.height(K,g):C.height(K,g),set:(K,g)=>{f.set(K,g),C.set(K,g)}};for(let K of $2)if(!F.has(K.id))F.set(K.id,{...K,campus:"thu"});for(let K of v){let g=F.get(K.id);F.set(K.id,{...g,...K,name:K.guide?K.name:g?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,g?.name].filter(Boolean))]})}o7(F),F.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let K2={...n7,...l7(w)};w.models=w.models.filter((K)=>!K2[K.id]);for(let K of Object.keys(K2))F.delete(K);for(let[K,g]of[[w,f],[p,C]])for(let l of K.models){let B2=g.info.offsets[l.id]??g.height(l.origin[0],l.origin[2]);l.origin[1]+=B2,l.bounds[1]+=B2,l.bounds[4]+=B2}try{O=await m1(()=>new p2.WebGLRenderer({canvas:H,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}c7(O.getContext());let N2=A&&new URLSearchParams(location.search).get("bake")==="1";if(N2)for(let K of V8)Object.assign(Y1(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(N2)s8("high","override");O.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let X2=new p2.WebGLRenderTarget(1,1);f0((K)=>{let g=O.getRenderTarget();O.setRenderTarget(X2);try{return O.compileAsync(K,I2,A2)}finally{O.setRenderTarget(g)}});let P=Y0({tier:a2.tier,deferClimb:!0,ceiling:a2.device?.mobile?"medium":"high"}),b=Y0({tier:"high",slowMs:25}),i=!1,o=0,V2=!1,A2=new p2.Scene;A2.background=new p2.Color(15197654);let I2=new p2.OrthographicCamera(-100,100,100,-100,0.1,1e4),z=new l3(I2,H);function z2(K){z.mouseButtons.LEFT=K?p2.MOUSE.ROTATE:p2.MOUSE.PAN,z.mouseButtons.RIGHT=p2.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!K)),J("rotate-mode").setAttribute("aria-pressed",String(K));let g=A?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",l=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?l:g+"。滚轮缩放。")),$.querySelector(".hint").textContent=g+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>z2(!1),J("rotate-mode").onclick=()=>z2(!0),z2(!1),z.minPolarAngle=B(25),z.maxPolarAngle=B(70),z.screenSpacePanning=!1,z.enableDamping=!1,z.rotateSpeed=0.65,z.zoomSpeed=1.05,z.zoomToCursor=!0;let D2=new Map([...w.models,...p.models].map((K)=>[K.id,K]));for(let K of F.values()){let g=K.members?.map((l)=>D2.get(l)).filter(Boolean);if(g?.length)K.bounds=[0,1,2].map((l)=>Math.min(...g.map((B2)=>B2.bounds[l]))).concat([3,4,5].map((l)=>Math.max(...g.map((B2)=>B2.bounds[l]))))}for(let K of w.models)if(!F.has(K.id))F.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let m2=new Intl.Collator("zh-CN",{numeric:!0}),L2=new Set(S.places.map((K)=>K.id)),h2=new Map;for(let K of[...F.values()].sort((g,l)=>m2.compare(g.name,l.name))){let g=L2.has(K.id)?"校园地标":K.district||"建筑";if(!h2.has(g)){let l=document.createElement("optgroup");l.label=g,h2.set(g,l)}h2.get(g).append(new Option(K.name,K.id))}if(h2.has("校园地标"))W.append(h2.get("校园地标"));for(let[K,g]of h2)if(K!=="校园地标")W.append(g);let x2=!1,t2=null,T=0,k,m,y="",r=!1,H2,G2,F2,E2,q2,Y2,R2=new p2.Group;A2.add(R2);let k2=T0(O),C2=e3(A2,[...f.info.trees,...C.info.trees,...Q2.extraTrees||[],...Q2.streetTrees||[],...Q2.avenueTrees||[]],v2,d.height,Q2.forms,()=>x.invalidate(),a2.tier==="low"?new Set(Q2.streetTrees||[]):new Set,Q2.hedges||[]),x=n0(A2,O,C2,Q2,d.height,v2,()=>{clearTimeout(m),m=setTimeout(K1,180)},J,I),U2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>E2?.top(K)},w2=X7(F,D2,L2,d,e1,J("pins"),H),S2=()=>200/I2.zoom,o2=O0(O,M2,v2),c2=d7({onLost(){if(delete H.dataset.ready,cancelAnimationFrame(T),T=0,o2.stop(),a2.source!=="override"){let K=V8.indexOf(a2.tier);if(K>0)s8(V8[K-1],"recovery")}j("context")},onRestored(){delete H.dataset.ready,k2.invalidate(),x.invalidate(),v2()},onGiveUp:()=>j("graphics")});if(N2)window.__bake={look:(K,g,l)=>F1(new p2.Vector3(K,0,g),45,30,l),ready:()=>r&&Boolean(H.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:O,scene:A2,camera:I2,controls:z,env:x,frames:k2,drawScene:(K)=>l2(K),render:()=>M1(),motion:(K)=>{r2=K}};for(let K of["input","change"])$.addEventListener(K,()=>k2.invalidate(),!0);function l2(K){let g=S2(),l=g>900,{farDetail:B2}=Y1(),T2=l&&(B2===0||g>1500&&B2<2),y2=!T2?1:B2===0&&g>1500?4:2;f.merge(l,y2),C.merge(l,y2),C2.coarse(T2),F2?.setWide(l),Y2?.setWide(l),H2?.setWide(l),G2?.setWide(l),x.focus(z.target,I2);let g2=g>=350;if(g2)H2?.shadowPass(!0),G2?.shadowPass(!0);try{x.renderShadow()}finally{if(g2)H2?.shadowPass(!1),G2?.shadowPass(!1)}O.render(A2,K)}function Z1(){if(r&&x2&&I()&&!T)T=requestAnimationFrame(M1)}function v2(){k2.invalidate(),Z1()}function M1(){if(T=0,!I())return;if(!c2.canDraw(O.getContext()))return;let K=f.thematic,g=Y1(),l=k2.capture(I2,(N1)=>{d.set("waterMask",!0),O2.envHeightMask.value=1;try{l2(N1)}finally{d.set("waterMask",!1),O2.envHeightMask.value=0}},r2&&!A?g.motionScale:1,g.msaa),B2=performance.now();if(r2&&V2&&a2.source!=="override"){let N1=B2-o;if(!a2.lean&&Y1().surfaceDetail&&b.record(N1)!=="high")g8(!0),b.reset("high"),P.reset(a2.tier);else{let $1=P.record(N1);if($1!==a2.tier)if(V8.indexOf($1)>V8.indexOf(a2.tier)&&a2.lean)g8(!1),P.reset(a2.tier);else g8(!1),b.reset("high"),s8($1,"auto")}}o=B2,V2=l.drawn;let T2=r&&!N2&&a2.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&S2()<850&&o2.eligible(I2)?1-p2.MathUtils.smoothstep(S2(),600,850):0;if(o2.present(I2,l,T2),U2.center=z.target,w2.render(I2,Q,S2(),y,U2),!H.dataset.ready)H.dataset.ready="true",G.textContent="",X?.(!0),v0();if(U2.coordinates){let{x:N1,z:$1}=z.target,[J1,Q8,y1,h1]=C.info.bounds,B8=N1>=J1&&N1<=y1&&$1>=Q8&&$1<=h1;J("ground-readout").textContent=(116.304+N1/85403.82).toFixed(5)+"° E　"+(39.992-$1/111034.48).toFixed(5)+"° N"+(B8?"　地形约 "+(d.height(N1,$1)+d.info.datum).toFixed(1)+" m":"")}let y2=V(z.getAzimuthalAngle()),g2=90-V(z.getPolarAngle()),b1=V(Math.atan2(Math.sin(B(y2)),Math.sin(B(g2))*Math.cos(B(y2))));J("north").style.transform="rotate("+b1+"deg)";{let N1=J("angle"),$1=Math.round(g2)+"°";if(N1.value!==$1)N1.value=$1,N1.setAttribute("aria-label","俯角 "+$1),N1.title="俯角 "+$1+"（视线与地面的夹角）"}let n1=A?"":(0.12+0.88*p2.MathUtils.smoothstep(S2(),220,1500)).toFixed(2);if(D&&D.style.opacity!==n1)D.style.opacity=n1;H.dataset.azimuth=y2.toFixed(2),H.dataset.pitch=g2.toFixed(2),H.dataset.span=S2().toFixed(2)}let r2=!1,U1;function I1(){if(!r||!x2||!I()||k)return;k=setTimeout(()=>{if(k=0,!I())return;I2.updateMatrixWorld();let K=S2()/Math.max(1,U.clientHeight),g=(U.clientWidth+U.clientHeight)*K;for(let l of[f,C])l.detail(K,z.target,g);F2?.detail(K),H2?.update(I2,U,S2(),y),G2?.update(I2,U,S2(),y),E2?.update(I2,U,S2()),C2.update(z.target,S2()),q2?.update(z.target,S2())},r2?150:85)}function K1(){if(!I())return;let K=new URLSearchParams;if(x.write(K),y)K.set("place",y);if(a2.source==="override")K.set("quality",a2.tier);K.set("at",[z.target.x,z.target.y,z.target.z].map((l)=>l.toFixed(1)).join(",")),K.set("orbit",[V(z.getAzimuthalAngle()),90-V(z.getPolarAngle()),S2()].map((l)=>l.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),Z?.();let g=J("pixel-link");if(g.setAttribute("data-camera-link",""),g.href="index.html?pixel=1#"+K,J("atlas-link").href="pixel.html#"+K,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function R1(){if(t2)t2=null,C2.cut(null)}function _1(){if(t2&&(y!==t2.id||S2()>320||Math.hypot(z.target.x-t2.x,z.target.z-t2.z)>45))R1();C0(I2,z,C.info.bounds),Z1(),I1(),clearTimeout(m),m=setTimeout(K1,220)}z.addEventListener("change",_1);function F1(K,g,l,B2){let T2=B(A?45:g),y2=B(A?30:Y(l,20,65));z.target.copy(K),I2.position.set(K.x+3600*Math.sin(T2)*Math.cos(y2),K.y+3600*Math.sin(y2),K.z+3600*Math.cos(T2)*Math.cos(y2)),I2.zoom=Y(200/B2,z.minZoom,z.maxZoom),I2.updateProjectionMatrix(),z.update(),_1()}let X8=new p2.Vector2;function a1(){if(!I())return;let{clientWidth:K,clientHeight:g}=U,l=K/g;I2.left=-100*l,I2.right=100*l,I2.top=100,I2.bottom=-100,z.minZoom=200/Math.max(5700,6000/l),z.maxZoom=50;let B2=Y1(),T2=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,B2.maxDpr,Math.sqrt(B2.pixelBudget/(K*g)));H.style.imageRendering=A?"pixelated":"auto";let y2=O.getSize(X8);if(O.getPixelRatio()!==T2||y2.x!==K||y2.y!==g)O.setPixelRatio(T2),O.setSize(K,g,!1);k2.invalidate(),I2.updateProjectionMatrix(),_1()}z.addEventListener("start",()=>{if(clearTimeout(U1),r2)return;r2=!0,$.classList.add("manipulating"),E2?.motion(!0)}),z.addEventListener("end",()=>{clearTimeout(U1),U1=setTimeout(()=>{if(r2=!1,$.classList.remove("manipulating"),V2=!1,E2?.motion(!1),a2.lean&&!i)g8(!1),b.reset("high");if(a2.source!=="override"){let K=P.settle();if(V8.indexOf(K)>V8.indexOf(a2.tier))g8(!1),b.reset("high"),s8(K,"auto")}if(!I())return;if(Y1().motionScale<1)k2.invalidate();I1(),Z1()},360)});let t1=null,d1=null,n2=null,b8=()=>{return t1??=[...f.info.trees,...C.info.trees,...Q2.extraTrees||[],...Q2.streetTrees||[],...Q2.avenueTrees||[]].map(([,K,g,l])=>{let B2=d.height(K,g);return[K,g,B2+8.3*l,B2+2.6*l,3.4*l]}),d1??=w8.flatMap((K)=>K.replaces.map((g)=>D2.get(g)).filter(Boolean).map((g)=>({id:g.id,bounds:g.bounds}))),{boxes:d1,trees:t1}},Y8=null,x8=null;function S3(K){if(Y8)return Y8[K]||null;x8??=D1("data/building-fronts.json").then((g)=>{if(Y8=g,n2&&y===n2.id&&n2.view?.equals(I2.position)&&I2.zoom===n2.zoom)e1(n2.id)},()=>{Y8={}});return}function X3(K,g,l){if(!g||Q.clientWidth>=Q.clientHeight)return{};if(K)return K.roof?{roof:K.roof,over:0,...K.near?{least:K.near}:{}}:{};return l<=K0+1?{roof:0.25,over:0.2}:{}}function e1(K){if(K==="thu/avenue"){j2("avenue");return}let g=F.get(K),l=g?.bounds?g.members.map((v1)=>D2.get(v1)).filter(Boolean):null,B2=D2.get(K)||(l?{bounds:g.bounds}:null);if(!g)return;y=K,W.value=K,n2=null,R1();let T2=w8.find((v1)=>v1.place===K&&v1.at),y2,g2;if(B2)g2=B2.bounds,y2=l?new p2.Vector3((g2[0]+g2[3])/2,g2[1],(g2[2]+g2[5])/2):new p2.Vector3(...B2.origin);else if(T2){let[v1,o1]=T2.at,H8=d.height(v1,o1),$8=T2.radius;y2=new p2.Vector3(v1,H8+1,o1),g2=[v1-$8*0.7,H8,o1-$8*0.7,v1+$8*0.7,H8+Math.max(3,Math.min(10,$8*0.6)),o1+$8*0.7]}else y2=w2.anchor(g),g2=[y2.x-3,y2.y-0.5,y2.z-3,y2.x+3,y2.y+3,y2.z+3];let b1=Math.max(0.95,Q.clientWidth/Q.clientHeight),n1=Math.hypot(g2[3]-g2[0],g2[5]-g2[2]),N1=g2[4]-g2[1],$1=Math.max(22,1.24*n1/b1,1.2*(n1*0.48+N1*0.85));if(!B2&&!T2)$1=K==="relation/21716245"?320:135;let J1=a3(K)||(l?.length?a3(l[0].id):null);if(J1?.phone&&Q.clientWidth<Q.clientHeight)J1={...J1,...J1.phone};let Q8=!J1&&B2&&!l?S3(K):null,y1=J1?J1.azimuth:Q8?Q8[2]:B2||T2?0:V(z.getAzimuthalAngle()),h1=J1?J1.tilt:B2||T2?K0:Math.min(45,90-V(z.getPolarAngle())),B8=J1?.look||J1?.front||(Q8?Q8.slice(0,2):null);if(J1)$1=Math.max($1,30);if(J1?.extent)$1=J1.extent;let T8=y2;if((B2||T2)&&!A){let v1=[H2?.surfaces(),G2?.surfaces()].filter(Boolean);n2=v1.length<2||Q8===void 0?{id:K}:null;let o1=x7({meshes:v1,...b8()},(g2[0]+g2[3])/2,(g2[2]+g2[5])/2,Math.min(260,Math.max(90,$1*1.6)),new Set([K,...(l||[]).map((G8)=>G8.id)])),H8=!!(J1||Q8);if(!H8&&B2)y1=(g2[3]-g2[0]>=g2[5]-g2[2]?[0,180]:[-90,90]).map((J8)=>[J8,o8(o1,g2,J8,h1,!1)+(J8===0||J8===-90?0:0.04)]).sort((J8,u8)=>J8[1]-u8[1])[0][0];let $8=f7(o1,g2,y1,Y(h1,v7,C3),{turn:!0,maxPitch:C3,turnLimit:J1?30:H8?45:90,trees:!H8,entrance:B8});if(Math.abs($8.azimuth-y1)>20)B8=null;y1=$8.azimuth,h1=$8.pitch;let W8=R(),T1=y7(g2,y1,h1,{entrance:B8,aspect:Q.clientWidth/Q.clientHeight,free:W8.free,shift:(W8.bottom-W8.top)/2/W8.height,extent:J1?.extent||0,least:J1?30:22,low:J1?.low,wall:J1?.wall,...X3(J1,B2&&!l,h1)});if(window.__orbit)window.__orbit.focus={id:K,azimuth:y1,pitch:h1,...T1};$1=T1.extent,T8=new p2.Vector3(...T1.target);let q8=J1?.look?J1.front:T1.entrance;if(U2.focusPin=J1?.front?{id:K,pt:new p2.Vector3(q8[0],g2[4]+1.3,q8[1])}:null,o8(o1,g2,y1,h1,!0,T1.entrance)-o8(o1,g2,y1,h1,!1,T1.entrance)>0.05){let G8=B(y1);t2={id:K,x:T1.entrance[0],z:T1.entrance[1],dx:Math.sin(G8),dz:Math.cos(G8),r:Y(0.3*T1.width,4,14),length:Y(16/Math.tan(B(h1)),25,60)},C2.cut(t2)}}if(F1(T8,y1,h1,$1),n2)n2.view=I2.position.clone(),n2.zoom=I2.zoom}let Y3=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],v8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],r8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],f8=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function R(){let K=Q.getBoundingClientRect(),g=0,l=0;for(let B2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let T2=B2.getBoundingClientRect();if(!T2.height||T2.bottom<K.top||T2.top>K.bottom)continue;if((T2.top+T2.bottom)/2-K.top<K.height/2){if(!B2.matches(".location")||f8()&&T2.width>0.35*K.width)g=Math.max(g,T2.bottom-K.top)}else l=Math.max(l,K.bottom-T2.top)}return{height:K.height,top:g,bottom:l,free:Y((K.height-g-l)/K.height,0.5,1)}}function u(K,{pitch:g,from:l,to:B2,prefer:T2,side:y2,cost:g2,depth:b1=1.06}){let n1=Q.clientWidth/Q.clientHeight,N1=B(g),$1=null,{height:J1,top:Q8,bottom:y1,free:h1}=R();for(let W8=l;W8<=B2;W8+=5){let T1=B(W8),q8=[Math.sin(T1)*Math.cos(N1),Math.sin(N1),Math.cos(T1)*Math.cos(N1)],H3=[Math.cos(T1),-Math.sin(T1)],G8=[q8[1]*-Math.sin(T1),q8[2]*Math.cos(T1)-q8[0]*-Math.sin(T1),-q8[1]*Math.cos(T1)],J8=1/0,u8=-1/0,W3=1/0,N3=-1/0;for(let[G0,M0]of K){let I0=G0*H3[0]+M0*H3[1],_0=G0*G8[0]+M0*G8[2];J8=Math.min(J8,I0),u8=Math.max(u8,I0),W3=Math.min(W3,_0),N3=Math.max(N3,_0)}let D0=Math.max((N3-W3)*b1/h1,(u8-J8)*y2/n1),U0=D0*(1+g2*Math.abs(W8-T2));if(!$1||U0<$1.cost)$1={a:W8,cost:U0,extent:D0,cx:(J8+u8)/2,cy:(W3+N3)/2,xs:H3,up:G8}}let{xs:B8,up:T8,cx:v1}=$1,o1=$1.cy+(Q8-y1)/2/J1*$1.extent,H8=B8[0]*T8[2]-B8[1]*T8[0],$8=new p2.Vector3((v1*T8[2]-B8[1]*o1)/H8,0,(B8[0]*o1-v1*T8[0])/H8);F1($8,$1.a,g,$1.extent)}function h(){if(y="",W.value="",f8()){u([...v8,...r8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;u(Y3,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function _2(){let K=new URLSearchParams(location.hash.slice(1)),g=K2[K.get("place")]||K.get("place"),l=m7(location.hash);if(l)s8(l,"override"),a2.source="override",P.reset(l);if(K.get("detail")==="lean"||K.get("detail")==="full")i=!0,g8(K.get("detail")==="lean");x.restore(K);let B2=K.get("at")?.split(",").map(Number),T2=K.get("orbit")?.split(",").map(Number);if(B2?.length===3&&T2?.length===3&&[...B2,...T2].every(Number.isFinite)&&T2[2]>0){y=F.has(g)?g:"",W.value=y,F1(new p2.Vector3(Y(B2[0],C.info.bounds[0],C.info.bounds[2]),Y(B2[1],-10,100),Y(B2[2],C.info.bounds[1],C.info.bounds[3])),T2[0],T2[1],T2[2]);return}if(K.get("view")==="avenue"){j2("avenue");return}if(K.get("view")==="thu"){j2("thu");return}if(K.get("view")==="pku"){j2("pku");return}if(K.get("view")==="all"){h();return}if(F.has(g)){e1(g);return}h()}function j2(K){if(y="",W.value="",K==="all"){h();return}if(K==="avenue"){F1(new p2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(f8()){if(K==="thu")u(r8,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else u(v8,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(K==="thu")F1(new p2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else F1(new p2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}J("campus-view").onchange=(K)=>{j2(K.target.value),K.target.value=""},f.onChange(v2),C.onChange(v2),A2.add(f.mesh,C.mesh);let i2=0;function e2(){if(i2++,N?.(i2===2?96:85,i2===2?"正在绘制首帧":"正在组装校园建筑"),i2===2){if(x.invalidate(),r=!0,n2&&y===n2.id&&n2.view?.equals(I2.position)&&I2.zoom===n2.zoom)e1(n2.id)}I1(),v2()}if(H2=Z0(R2,a,v2,e2,j,f.thematic,"art/3d/",I,(K)=>F.get(K)?.name),G2=Z0(R2,Z2,v2,e2,j,C.thematic,"art/tsinghua/",I,(K)=>F.get(K)?.name),E2=q7(R2,[{campus:"pku",models:w.models,architecture:H2},{campus:"thu",models:p.models,architecture:G2}],d.height,v2,()=>x.invalidate()),q2=p7(A2,[{campus:"pku",architecture:H2},{campus:"thu",architecture:G2}],d.height,v2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:H2,thuArchitecture:G2,landmarks:E2,streetLife:q2,scene:A2,camera:I2};F2=K7(A2,f,v2,d.height,M);let E1=u0();Y2=p0(A2,C,E1,v2),Promise.allSettled([M.heavy,E1,C2.loaded]).then(b0);let s2,G1=new Promise((K)=>{s2=K});Promise.all([D3,G1]).then(()=>{let K=[H2,G2].filter((g)=>g.inView(I2)).map((g)=>g.requestAppearance());return Promise.allSettled(K)}).then(w0),N?.(74,"正在组装校园建筑");{let K=new p2.WebGLRenderTarget(1,1);O.setRenderTarget(K),O.compileAsync(A2,I2).catch(()=>{}).finally(()=>K.dispose()),O.setRenderTarget(null)}let w1=J("zone-legend"),g1=J("zone-list"),P1=[[f,F2.data.districts],[C,C.info.districts]].flatMap(([K,g])=>g.map((l,B2)=>{let T2=[1,3,5].map((g2)=>parseInt(l.color.slice(g2,g2+2),16)/255);K.thematic.zoneColors.value[B2].set(...T2);let y2=document.createElement("button");return y2.type="button",y2.textContent=l.name,y2.style.setProperty("--zone",l.color),g1.append(y2),y2.setAttribute("aria-pressed","false"),y2.onclick=()=>{g1.querySelectorAll("button").forEach((J1)=>J1.setAttribute("aria-pressed",String(J1===y2))),f.set("activeZone",-1),C.set("activeZone",-1),K.set("activeZone",B2+1),y="",W.value="";let[g2,b1,n1,N1]=l.bounds,$1=new p2.Vector3((g2+n1)/2,d.height(...l.center),(b1+N1)/2);F1($1,0,64,Math.max((n1-g2)*Q.clientHeight/Q.clientWidth,N1-b1)*1.28+35)},{name:l.name,pt:new p2.Vector3(l.center[0],d.height(...l.center)+2,l.center[1])}}));function R8(){d.set("activeZone",0),g1.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),h()}J("drive-arrows").onchange=(K)=>{F2.guide.visible=K.target.checked,Y2.guide.visible=K.target.checked,v2()},J("zone-all").onclick=R8,J("districts").onchange=(K)=>{let g=K.target.checked;if(w1.hidden=!g,d.set("districtView",g),U2.zones=g?P1:null,g)R8();W1(),v2()};let j3=new p2.BufferGeometry,a8=[];for(let[K,g]of c.points)a8.push(K,d.height(K,g)+0.15,g);j3.setAttribute("position",new p2.Float32BufferAttribute(a8,3));let _8=new p2.Points(j3,new p2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));_8.visible=!1,_8.renderOrder=3,A2.add(_8),new ResizeObserver(()=>{E(),a1()}).observe(Q),j1(()=>{P.reset(a2.tier),a1(),I1(),v2()});function U8(K,g=0){F1(z.target.clone(),V(z.getAzimuthalAngle())+K,90-V(z.getPolarAngle())+g,S2())}function C8(K){I2.zoom=Y(I2.zoom*K,z.minZoom,z.maxZoom),I2.updateProjectionMatrix(),z.update(),_1()}W.onchange=()=>{let K=W.value;if(J("find-place").value)J("find-place").value="",h8();K?e1(K):h()},J("fit").onclick=h,J("north").onclick=()=>U8(-V(z.getAzimuthalAngle())),J("plus").onclick=()=>C8(1.35),J("minus").onclick=()=>C8(0.7407407407407407),J("turn-left").onclick=()=>U8(-45),J("turn-right").onclick=()=>U8(45);let l1=J("map-layers"),F8=J("layers-button"),t8;function P2(K){if(I3(l1,F8,K),!K)return;let g=F.get(y),l=J("place-evidence");if(l.replaceChildren(),!g?.source)return;t8??=fetch("data/appearance-references.json").then((B2)=>{if(!B2.ok)throw Error(B2.status);return B2.json()}).catch(()=>{return t8=null,{}}),t8.then((B2)=>{let T2=B2[g.id];if(!T2||y!==g.id||l1.hidden||!l.isConnected)return;let y2=document.createElement("p");if(y2.textContent=T2.note+" ",T2.url){let g2=document.createElement("a");g2.href=T2.url,g2.target="_blank",g2.rel="noreferrer",g2.textContent="复核资料",y2.append(g2)}l.querySelector("[data-appearance]")?.remove(),y2.dataset.appearance="",l.append(y2)}),l.append(document.createTextNode(g.name+(g.heightNote?" · "+g.heightNote:"")+"。"+(g.formNote||"")+" "));for(let[B2,T2]of[[g.source,"位置来源"],[g.guide,g.heightNote?"标高依据":"校方导览"],[g.formSource,"立面资料"]]){if(!B2||!/^https?:/.test(B2))continue;let y2=document.createElement("a");y2.href=B2,y2.target="_blank",y2.rel="noreferrer",y2.textContent=T2,l.append(y2," ")}}F8.onclick=()=>P2(F8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!l1.hidden&&!l1.contains(K.target)&&!F8.contains(K.target)&&!(M3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))P2(!1)}),F8.addEventListener("keydown",(K)=>{if(K.key==="Escape")P2(!1)}),l1.addEventListener("keydown",(K)=>{if(K.key==="Escape")P2(!1),F8.focus()});function W1(){let K=Number(J("basemap").value),g=K===0,l=g&&!U2.contours;J("terrain-note").hidden=!U2.contours,U2.flat=!l,x.physical(l&&!J("districts").checked&&!l1.querySelector("[data-layer=canopyHeights]").checked&&!l1.querySelector("[data-layer=compareWater]").checked),d.set("baseline",K),R2.visible=l;let B2=l1.querySelector("[data-layer=roads]").checked;if(F2.roads.visible=g&&B2,Y2.roads.visible=l&&B2,F2.sports.visible=g,Y2.sports.visible=l,C2.group.visible=l&&J("trees").checked,J("trees").disabled=!l,J("outline-control").hidden=g,J("baseline-credit").hidden=g,J("raster-credit").hidden=g,J("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";v2()}J("source-photo").addEventListener("click",()=>{let{x:K,z:g}=z.target,l=Math.max(55,Math.min(650,S2()*0.54)),B2=[116.304+(K-l)/85403.82,39.992-(g+l)/111034.48,116.304+(K+l)/85403.82,39.992-(g-l)/111034.48],T2=new URLSearchParams({bbox:B2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+T2}),J("imagery-link").addEventListener("click",()=>{let{x:K,z:g}=z.target,l=new URL("https://www.arcgis.com/apps/mapviewer/index.html");l.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-g/111034.48].map((B2)=>B2.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=l.href}),J("basemap").onchange=W1,J("outlines").onchange=(K)=>{d.set("outlines",K.target.checked),v2()},J("trees").onchange=W1,J("name-density").onchange=(K)=>{U2.density=K.target.value,v2()},J("history-trees").onchange=(K)=>{_8.visible=K.target.checked,J("history-legend").hidden=!_8.visible,v2()},J("coordinates").onchange=(K)=>{U2.coordinates=K.target.checked,J("ground-readout").hidden=!K.target.checked,J("map-centre").hidden=!K.target.checked,v2()},J("laser-points").onchange=(K)=>{U2.laser=K.target.checked,v2()};for(let K of l1.querySelectorAll("[data-layer]"))K.onchange=()=>{let g=K.dataset.layer;if(d.set(g,K.checked),g==="roads")F2.roads.visible=K.checked&&Number(J("basemap").value)===0,Y2.roads.visible=F2.roads.visible&&!U2.contours;if(g==="contours")U2.contours=K.checked,J("height-legend").hidden=!K.checked,W1();if(g==="canopyHeights"||g==="compareWater")W1();if(g==="canopyHeights")J("canopy-legend").hidden=!K.checked;if(g==="compareWater")J("water-legend").hidden=!K.checked;v2()};J("contour-step").onchange=(K)=>{U2.interval=Number(K.target.value),d.set("interval",U2.interval),l1.querySelector("[data-layer=contours]").checked=!0,d.set("contours",!0),U2.contours=!0,J("height-legend").hidden=!1,W1(),v2()};let C1=J("find-place"),A8=[...W.options].filter((K)=>K.value),Q3=new Map(A8.map((K)=>[K.value,K])),e8=(K)=>!!w8.find((g)=>g.place===K||g.replaces.includes(K)||g.clip?.model===K)||!!F.get(K)?.members?.some((g)=>w8.some((l)=>l.replaces.includes(g))),z3=i7(A8.map((K)=>F.get(K.value)||{id:K.value,name:K.textContent}),{landmark:e8,featured:(K)=>L2.has(K.id)||!!K.major,locate:(K)=>{let g=D2.get(K.id),l=g?g.origin:w2.anchor(K);return g?[l[0],l[2]]:[l.x,l.z]}}),s7=(K,g,l)=>{let B2=!1;for(let T2=0,y2=K.length-1;T2<K.length;y2=T2++){let[g2,b1]=K[T2],[n1,N1]=K[y2];if(b1>l!==N1>l&&g<(n1-g2)*(l-b1)/(N1-b1)+g2)B2=!B2}return B2},r7=()=>{let{x:K,z:g}=z.target;return{campus:s7(r8,K,g)?"thu":"pku",at:[K,g]}},Q0={thu:"清华",pku:"北大"},y8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),L1=J("place-matches"),B0=new Map(A8.map((K)=>[K,K.parentElement])),B3=!1;function H0(K){if(!K)return;if(C1.value="",L1.hidden=!0,h8(),e1(K.value),C1.blur(),L1.contains(document.activeElement))Q.focus({preventScroll:!0})}function h8(){let K=C1.value.trim().toLowerCase(),g=r7(),l=K?z3(K,g).map((B2)=>Q3.get(B2.id)):A8;if(!L1.hidden)L1.hidden=!K;if(K&&document.activeElement===C1){L1.replaceChildren();for(let B2 of l.slice(0,8)){let T2=document.createElement("button"),y2=document.createElement("small");T2.type="button",T2.append(B2.textContent);let g2=F.get(B2.value)?.campus==="thu"?"thu":"pku",b1=B0.get(B2).label;y2.textContent=g2===g.campus||b1.includes(Q0[g2])?b1:b1+" · "+Q0[g2],T2.append(y2),T2.onclick=()=>H0(B2),L1.append(T2)}if(!l.length){let B2=document.createElement("p");B2.textContent="没有匹配的地点",L1.append(B2)}if(!y8.matches){let B2=C1.closest(".location");L1.style.top=B2.offsetTop+B2.offsetHeight+8+"px",L1.style.left=B2.offsetLeft+"px",L1.style.width=Math.max(B2.offsetWidth,300)+"px"}L1.hidden=!1}if(!y8.matches||B3){if(K||B3){for(let B2 of h2.values())B2.replaceChildren();for(let B2 of y8.matches?A8:l)B0.get(B2).append(B2)}B3=!!K&&!y8.matches,W.options[0].textContent=K&&!l.length?"没有匹配的地点":"浏览校园",W.value=B3?"":y}return l[0]}function W0(){if(y8.matches&&document.activeElement===C1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",W0),C1.onfocus=()=>{W0(),h8()},C1.oninput=h8,C1.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")H0(h8()),K.preventDefault();if(K.key==="ArrowDown"&&!L1.hidden)K.preventDefault(),L1.querySelector("button")?.focus();if(K.key==="Escape")L1.hidden=!0,C1.blur()};let N0=(K)=>{if(!L1.contains(K.relatedTarget)&&K.relatedTarget!==C1)L1.hidden=!0};C1.addEventListener("focusout",N0),L1.addEventListener("focusout",N0),L1.onkeydown=(K)=>{if(K.key==="Escape"){C1.focus(),L1.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp")K.preventDefault(),(K.key==="ArrowDown"?K.target.nextElementSibling:K.target.previousElementSibling||C1)?.focus()},y8.addEventListener("change",()=>{L1.hidden=!0,h8()});let E8=null;H.addEventListener("pointerdown",(K)=>{E8=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),H.addEventListener("pointercancel",()=>E8=null),H.addEventListener("pointermove",(K)=>{if(E8&&Math.hypot(E8[0]-K.clientX,E8[1]-K.clientY)>4)E8=null});function V0(K,g){if(!r||!R2.visible)return;let l=H.getBoundingClientRect();L.set((K-l.left)/l.width*2-1,1-(g-l.top)/l.height*2),_.setFromCamera(L,I2);let B2=[H2.pick(_),G2.pick(_),E2.pick(_)].filter(Boolean).sort((T2,y2)=>T2.distance-y2.distance)[0];if(B2)e1(B2.id)}H.addEventListener("pointerup",(K)=>{if(E8)V0(K.clientX,K.clientY);E8=null});let a7=E0(H,{read:()=>({x:z.target.x,z:z.target.z,heading:V(z.getAzimuthalAngle()),pitch:90-V(z.getPolarAngle()),span:S2()}),apply:(K)=>F1(new p2.Vector3(K.x,z.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/z.maxZoom,max:200/z.minZoom}),fixed:()=>A,start:()=>z.dispatchEvent({type:"start"}),end:()=>z.dispatchEvent({type:"end"}),pick:V0});return window.addEventListener("keydown",(K)=>{if(!I()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":U8(-10);break;case"ArrowRight":U8(10);break;case"ArrowUp":U8(0,5);break;case"ArrowDown":U8(0,-5);break;case"+":case"=":C8(1.25);break;case"-":C8(0.8);break;case"Home":h();break;default:return}K.preventDefault()}),H.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),c2.lose()}),H.addEventListener("webglcontextrestored",()=>c2.restore()),{resume(K){let g=new URLSearchParams(location.search).get("pixel")==="1",l=g&&new URLSearchParams(location.search).get("panel")==="weather"&&(!x2||K);A=g,z.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let T2 of $.querySelectorAll("nav a"))if(T2.dataset.resume===(A?"pixel":"orbit"))T2.setAttribute("aria-current","page");else T2.removeAttribute("aria-current");if(A)z2(!1);else z2(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=A,A)document.title="云上校园 · 等距模式";if(x.resume(),E(),a1(),!x2)F1(new p2.Vector3,40,34,320),x2=!0,K=!0;if(K)_2();if(s2(),l&&J("env-panel").hidden)J("env-button").click();K1(),I1(),v2()},suspend(){if(a7.cancel(),x.suspend(),k2.release(),o2.release(),clearTimeout(U1),r2=!1,$.classList.remove("manipulating"),E2?.motion(!1),clearTimeout(m),clearTimeout(k),k=0,cancelAnimationFrame(T),T=0,P2(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:K1}}export{D9 as mountOrbit};
