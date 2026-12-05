import{a as V8,b as P0,c as v7,d as y7,e as h7,f as u7}from"./app-6mgany4q.js";import{Aa as B1,Ba as x7,ya as F3,za as m1}from"./app-g7kavmz7.js";import{Ca as z3,Da as y0,Ea as a8,Fa as L8,Ga as O8,Ha as k3}from"./app-9ym15bhq.js";import{$a as O1,Va as N3,Wa as Q8,Xa as o2,Ya as e2,Za as S8,_a as m8,ab as b7,bb as f7,cb as $0,eb as H3}from"./app-sm6m70fy.js";import{_b as i}from"./app-dcx8yqea.js";function U0($,J,X,H,_){let Z=X.heading*Math.PI/180,I=X.span/_,Q=($-H/2)*I,U=(J-_/2)*I/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(Z)+U*Math.sin(Z),U*Math.cos(Z)-Q*Math.sin(Z)]}function G0([$,J]){let X=J.x-$.x,H=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(X,H)),angle:Math.atan2(H,X)}}function o7($,J,X){if(X)return"transform";let[H,_]=J.map((Q,U)=>({x:Q.x-$[U].x,y:Q.y-$[U].y})),Z=Math.hypot(H.x+_.x,H.y+_.y)/2,I=Math.hypot(H.x-_.x,H.y-_.y)/2;if(Z>=5&&Z>I*1.4&&H.x*_.x+H.y*_.y>0)return"orbit";if(I>=5)return"transform";return null}function i7($,J,X,H,_,Z,I,Q){let U={...$},N=J[0],Y=X[0];if(X.length===2){if(N=G0(J),Y=G0(X),H==="orbit")return U.heading-=(Y.x-N.x)*0.3,U.pitch=Math.max(20,Math.min(65,$.pitch-(Y.y-N.y)*0.22)),U;U.span=Math.min(Q.max,Math.max(Q.min,$.span*N.distance/Y.distance));let V=Y.angle-N.angle;if(!_)U.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let B=U0(N.x,N.y,$,Z,I),W=U0(Y.x,Y.y,U,Z,I);return U.x+=B[0]-W[0],U.z+=B[1]-W[1],U}function M0($,{read:J,apply:X,limits:H,fixed:_,start:Z,end:I,pick:Q}){let U=new Map,N=[],Y=[],B=null,W=null,V=0,M=()=>Array.from(U.values());function A(){if(cancelAnimationFrame(V),V=0,!U.size||U.size>2)return;let T=M();if(T.every((j,J2)=>j.x===N[J2].x&&j.y===N[J2].y))return;if(T.length===2){let j=o7(Y,T,_());if(j)B=j,Y=T;if(!B)return}if(T.length===1&&W)return;X(i7(J(),N,T,B,_(),$.clientWidth,$.clientHeight,H())),N=T}function F(){N=M(),Y=N,B=null}function S(T){let j=$.getBoundingClientRect();return{x:T.clientX-j.left,y:T.clientY-j.top}}function P(T){if(T.pointerType!=="touch")return;T.stopImmediatePropagation(),A();let j=S(T);if(W=U.size===0?j:null,!U.size)Z();U.set(T.pointerId,j),$.setPointerCapture(T.pointerId),F()}function D(T){if(!U.has(T.pointerId))return;T.stopImmediatePropagation();let j=S(T);if(W&&Math.hypot(W.x-j.x,W.y-j.y)>4)W=null;if(U.set(T.pointerId,j),!V)V=requestAnimationFrame(A)}function C(T){if(!U.has(T.pointerId))return;if(T.stopImmediatePropagation(),T.type==="pointerup")D(T);else W=null;if(A(),U.delete(T.pointerId),F(),!U.size){if(I(),W)Q(T.clientX,T.clientY)}W=null}function E(){cancelAnimationFrame(V),V=0,W=null;let T=[...U.keys()];U.clear(),F();for(let j of T)if($.hasPointerCapture(j))$.releasePointerCapture(j);if(T.length)I()}for(let[T,j]of Object.entries({pointerdown:P,pointermove:D,pointerup:C,pointercancel:C,lostpointercapture:C}))$.addEventListener(T,j,!0);return window.addEventListener("blur",E),{cancel:E}}import*as Q1 from"three";import*as t2 from"three";var E2={envSun:{value:new t2.Vector3(0,1,0)},envBeam:{value:new t2.Vector3(1,1,1)},envSky:{value:new t2.Vector3(0.7,0.7,0.7)},envGround:{value:new t2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new t2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new t2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new t2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new t2.Vector4},envPhenology:{value:new t2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new t2.Vector3},envFocus:{value:new t2.Vector3},envEye:{value:new t2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new t2.Matrix4},envTopInfo:{value:new t2.Vector4(640,200,0,0)},envHeightMask:{value:0}},s7=[0.085,0.16,0.33],r7=[0.05,0.06,0.07];function T3($,J){let X=Math.max($,-3),H=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return s7.map((_,Z)=>Math.exp(-(_+r7[Z]*(1+4*J))*H))}var I0=($,J,X)=>{return $=Math.min(1,Math.max(0,($-J)/(X-J))),$*$*(3-2*$)},q3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function S3({alt:$,cloud:J,rain:X,snow:H,haze:_,day:Z,twilight:I,daylight:Q}){let U=(r,p)=>Math.exp(-(((Z-r)/p)**2)),N=U(205,60),Y=U(15,50)+U(365,50),B=0.08+0.1*N-0.03*Y+0.6*_+0.15*X,W=T3(60,B),V=T3(Math.max($,-1),B).map((r,p)=>(r/W[p])**0.6),M=T3(Math.max($,6),B).map((r,p)=>(r/W[p])**0.6),A=q3(M),F=[1.42,0.88,0.47],S=1-I0($,-1,7),P=M.map((r,p)=>r/A*(1-S)+F[p]*S),D=I0($,-1,0.6),C=Math.max(q3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),E=0.92+0.06*Q,T=P.map((r)=>E*r*C*D*(1-J*0.94)),j=J*I*(0.3+0.08*Q-0.07*X+0.06*H),J2=(0.72-0.14*Q*(1-J))*(1-J)+J,$2=[(0.46+0.1*I+0.3*Q)*J2+j,(0.55+0.09*I+0.255*Q)*J2+j*0.97,(0.69+0.03*I+0.22*Q)*J2+j*0.9],t=q3($2),l=Math.min(1,B*0.9+_*0.6);$2=$2.map((r,p)=>r*(1-l)+t*[1.03,1,0.96][p]*l);let h=$2.map((r,p)=>r*[0.7,0.66,0.56][p]+T[p]*0.16*[1,0.96,0.88][p]);return{beam:T,sky:$2,ground:h}}function _0($,J,X){let H=null,_=0,Z=new t2.OrthographicCamera;Z.layers.set(2);let I=new t2.Color(16777215);return{render(Q,U,N){if(_!==N)H?.dispose(),H=new t2.WebGLRenderTarget(N,N,{minFilter:t2.NearestFilter,magFilter:t2.NearestFilter,generateMipmaps:!1}),_=N;let Y=new t2.Box3().setFromPoints(U),B=Y.getCenter(new t2.Vector3);Z.position.set(B.x,Y.max.y+10,B.z),Z.up.set(0,0,-1),Z.lookAt(B.x,Y.min.y,B.z),Z.updateMatrixWorld();let W=Math.max(Y.max.x-Y.min.x,Y.max.z-Y.min.z);Object.assign(Z,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:Y.max.y-Y.min.y+20}),Z.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),J.envTopInfo.value.set(W,Z.far-Z.near,0,0);let{background:V,overrideMaterial:M}=Q,A=$.getRenderTarget();Q.background=I,Q.overrideMaterial=X,$.setRenderTarget(H),$.render(Q,Z),$.setRenderTarget(A),Q.overrideMaterial=M,Q.background=V,J.envTop.value=H.texture},dispose(){H?.dispose(),J.envTop.value=null}}}var A1=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${V8[0]}.0,${V8[1]}.0))/vec2(${V8[2]-V8[0]}.0,${V8[3]-V8[1]}.0)).rgb;}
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
  float soak=envWeather.y*wet*(.14+.32*slope);
  ink*=1.-soak;
  vec3 illumination=envSky*(.80+.20*slope)+envBeam*max(0.,dot(normal,envSun))*lightAt(p+shadowLift(normal));
  illumination+=envSky*envWeather.y*wet*smoothstep(.55,1.,slope)*.16;
  float skyFace=.5+.5*dot(normal,vec3(-.56,.65,.51));
  illumination+=envSky*(skyFace-.45)*(.10*envWeather.x+.28*envDark);
  vec3 color=ink*illumination+envDark*(.22+.78*skyFace)*vec3(.074,.093,.122);
  color+=vec3(.042,.055,.066)*envWeather.y*wet*(.25+.75*slope);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p);
    color+=(vec3(.44,.29,.14)*light+vec3(.39,.34,.22)*light*light)*envDark*pools*(.72+.28*wet);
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
  float wetness=envWeather.y*wet;
  float soak=wetness*(.16+.36*slope);
  ink=mix(ink,ink*ink*2.1,soak*.35);
  ink*=1.-soak;
  // Puddles gather in the low spots of paving and asphalt (medium/high tier): a broad
  // world-space noise picks them, and they mirror the sky almost fully below.
  float puddle=0.;
  if(rich && envTier>.5 && wetness>.05 && slope>.9){
    float px=length(dFdx(p.xz))+length(dFdy(p.xz));
    puddle=smoothstep(.74,.86,softNoise(p.xz*.23)+.25*softNoise(p.xz*1.1))*smoothstep(.72,1.,envWeather.y)*(1.-smoothstep(.4,1.6,px));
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
  if(puddle>0.)color=mix(color,envSky*ao*vec3(1.,1.,1.04)*(1.-.5*envDark)+vec3(.03,.04,.06),puddle*.62);
  color+=vec3(.030,.040,.050)*wetness*(.25+.75*slope)*(1.-film);
  if(envDark>.01 && pools>0.){
    float light=lampPool(p);
    vec3 artificial=vec3(.44,.29,.14)*light+vec3(.39,.34,.22)*light*light;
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
`;function F0($,J,X){let H=new Q1.Scene,_=new Q1.Camera,Z=new Q1.Frustum,I=new Q1.Matrix4,Q=J.map(([D,C])=>new Q1.Box3(new Q1.Vector3(D,-12,C),new Q1.Vector3(D+64,20,C+64))),U=matchMedia("(prefers-reduced-motion: reduce)"),N={...E2,frame:{value:null},crop:{value:new Q1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new Q1.Matrix4},upUV:{value:new Q1.Vector2}},Y=new Q1.Vector4,B=new Q1.ShaderMaterial({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
      void main(){uvMap=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D frame;
      uniform mat4 toWorld;uniform vec4 crop;uniform float waves;
      uniform float seconds,envDark,envTier;uniform vec2 upUV;
      uniform vec3 envEye,envSun,envBeam,envWind,envSky;
      uniform vec4 envWeather;
      varying vec2 uvMap;
      void main(){
        vec4 base=texture2D(frame,uvMap*crop.xy+crop.zw);
        if(waves<=0. || base.a>.64 || base.a<.12){gl_FragColor=vec4(base.rgb,1.);return;}
        vec3 nearPoint=(toWorld*vec4(uvMap*2.-1.,-1.,1.)).xyz;
        bool channel=base.a>.38;
        float level=(base.a-.16-(channel?.40:0.))/.002;
        vec2 p=nearPoint.xz+envEye.xz*((level-nearPoint.y)/envEye.y);
        float scale=length(dFdx(nearPoint.xz))+length(dFdy(nearPoint.xz));

        float t=seconds*(.55+min(envWind.z,12.)*.14+.4*envWeather.y);
        vec2 dir=channel?vec2(.35,.94):envWind.xy;
        vec2 v=vec2(dot(p,dir),dot(p,vec2(-dir.y,dir.x)));
        float a=v.x*.86+1.8*sin(v.y*.18+v.x*.055)-t*1.75;
        float b=v.x*2.3+v.y*.87+sin(v.y*.61-t*.26)-t*3.1;
        float c=v.x*.27-v.y*.14+sin(v.y*.115)-t*.67;
        float fine=1.-smoothstep(.25,1.6,scale);
        float slope=.47*cos(a)+.22*cos(b)*fine+.31*cos(c);
        float crest=smoothstep(.38,.90,slope);
        vec3 normal=normalize(vec3(dir.x*slope*.16,1.,dir.y*slope*.16+.055*cos(b)*fine));
        float packet=.38+.62*smoothstep(-.65,.85,sin(v.y*.33+v.x*.12-t*.21)+.55*cos(v.x*.26-v.y*.16));
        // The orthographic camera sees every point of the lake at the same angle, so a broad
        // lobe would light the whole surface at once; a tight lobe on rippled facets, broken
        // by travelling packets, reads as glitter instead.
        float spec=pow(max(dot(normal,normalize(envSun-envEye)),0.),260.)*packet*packet;
        float light=(.022*slope+.058*crest*packet)*(1.-smoothstep(1.6,5.,scale));
        vec3 color=base.rgb+light*mix(vec3(.70,.96,1.),vec3(.48,.64,.91),envDark);
        color+=vec3(1.,.90,.68)*spec*length(envBeam)*.30;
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
            vec2 shear=vec2(slope*.35+.12*sin(v.y*.9-t*1.3),0.)*length(stepUV)*min(2.2,.25+hi*.12);
            vec4 mirrored=texture2D(frame,frameUV+stepUV*2.*hi+shear);
            if(STANDS(mirrored.a)>-11.){
              float strength=(.62-.26*smoothstep(8.,45.,hi))*(1.-smoothstep(.45,.85,envDark));
              vec3 seen=mirrored.rgb*vec3(.80,.86,.90);
              color=mix(color,seen,strength);
            }
          }
        }
        // Warm shore reflections pulse across travelling wave faces at night.
        color+=vec3(.20,.12,.05)*envDark*crest*clamp((base.r-base.b+.14)*5.,0.,1.);
        gl_FragColor=vec4(mix(base.rgb,color,waves),1.);
      }`}),W=new Q1.Mesh(new Q1.PlaneGeometry(2,2),B);W.frustumCulled=!1,H.add(W);let V,M;function A(){clearTimeout(V),cancelAnimationFrame(M)}function F(){if(document.hidden||!N.frame.value)return;if(N.seconds.value=performance.now()/1000,$.render(H,_),N.waves.value>0&&!U.matches)V=setTimeout(()=>{M=requestAnimationFrame(F)},40)}function S(D){return D.updateMatrixWorld(),Z.setFromProjectionMatrix(I.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse)),Q.some((C)=>Z.intersectsBox(C))}function P(){if(A(),!document.hidden)X()}return U.addEventListener("change",P),document.addEventListener("visibilitychange",P),{eligible(D){return!U.matches&&!document.hidden&&S(D)},present(D,C,E){A(),N.frame.value=C.texture,N.crop.value.copy(C.crop),N.waves.value=E,N.toWorld.value.multiplyMatrices(D.matrixWorld,D.projectionMatrixInverse),Y.set(0,1,0,0).applyMatrix4(D.matrixWorldInverse).applyMatrix4(D.projectionMatrix),N.upUV.value.set(Y.x*0.5,Y.y*0.5),F()},stop:A,release(){A(),N.frame.value=null}}}function A0($,J,X){let[H,_,Z,I]=P0.bounds,Q=360,U=J.getAzimuthalAngle(),N=J.getPolarAngle(),Y=Math.sin(U),B=Math.cos(U),W=Math.max(0.1,Math.cos(N)),V=Math.sin(N)/W,M=($.right-$.left)/($.top-$.bottom),A=M*Math.abs(B)+Math.abs(Y)/W,F=M*Math.abs(Y)+Math.abs(B)/W,S=Math.min((Z-H-720)/A,(I-_-720)/F),P=Math.min(($.top-$.bottom)/$.zoom,S),D=J.target,C=(r,p,R)=>Math.max(p,Math.min(R,r));D.y=C(D.y,-10,100);let E=P*A/2,T=P*F/2,j=D.y*V*Y,J2=D.y*V*B;D.x=C(D.x,Math.max(X[0],H+360+E+j),Math.min(X[2],Z-360-E+j)),D.z=C(D.z,Math.max(X[1],_+360+T+J2),Math.min(X[3],I-360-T+J2));let $2=P*0.65*V+500,t=Math.max(3600,$2+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(t).add(D);let l=($.top-$.bottom)/P,h=t+$2+400;if(Math.abs($.zoom-l)>0.0000000001||Math.abs($.far-h)>0.001)$.zoom=l,$.far=h,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as v1 from"three";function E0($){let J=new v1.OrthographicCamera,X=new v1.Matrix4,H=new v1.Matrix4,_=new v1.Vector2,Z=new v1.Vector4,I={texture:null,crop:Z,drawn:!1},Q=new Map,U=null,N="",Y=!1;function B(W){X.copy(H).multiply(W.matrixWorld).multiply(W.projectionMatrixInverse);let V=X.elements;Z.set(V[0],V[5],(1+V[12]-V[0])/2,(1+V[13]-V[5])/2)}return{invalidate(){Y=!1},release(){for(let W of Q.values())W.dispose();Q.clear(),U=null,N="",I.texture=null,Y=!1},capture(W,V,M=1,A=4){if(W.updateMatrixWorld(),$.getDrawingBufferSize(_),M<1)_.set(Math.max(1,Math.round(_.x*M)),Math.max(1,Math.round(_.y*M)));A=Math.min(A,$.capabilities.maxSamples);let F=M+"/"+A;if(F!==N)N=F,Y=!1,U=Q.get(N)||null;I.drawn=!1;let S=0.87,P=_.x+2*Math.ceil(_.x*(1/S-1)/2),D=_.y+2*Math.ceil(_.y*(1/S-1)/2);if(!U){U=new v1.WebGLRenderTarget(P,D,{minFilter:v1.LinearFilter,magFilter:v1.LinearFilter,generateMipmaps:!1,samples:A}),Q.set(N,U);for(let[C,E]of Q)if(Q.size>2&&E!==U)E.dispose(),Q.delete(C)}else if(U.width!==P||U.height!==D)U.setSize(P,D),Y=!1;if(Y)B(W);if(!Y||J.quaternion.angleTo(W.quaternion)>0.000001||Math.abs(Math.log(Z.x/S))>0.065||Z.z<0||Z.w<0||Z.x+Z.z>1||Z.y+Z.w>1){J.copy(W),J.left*=P/_.x,J.right*=P/_.x,J.top*=D/_.y,J.bottom*=D/_.y,J.updateProjectionMatrix(),J.updateMatrixWorld(),H.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let C=$.getRenderTarget();$.setRenderTarget(U);try{V(J)}finally{$.setRenderTarget(C)}Y=!0,I.drawn=!0,B(W)}return I.texture=U.texture,I}}}import*as D1 from"three";import*as L0 from"three";var O0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"95240db68e39c2dd",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function T1($,J){let X=globalThis.campusEarly,H=X?.get($);if(H)return X.delete($),H;return fetch($,J)}function j3($){let J=O0[$]?.revision;return J?$+"?v="+J:$}function b8($){let J=j3($);return globalThis.campusEarly?.has(J)?J:null}function Q3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var R0=Q3(),C0=Q3(),T0=Q3(),B3=R0.promise,D8=C0.promise,t7=T0.promise;function q0(){C0.open()}var E8=D8.then(()=>I8()),S0=Q3(),s8=S0.promise.then(()=>I8());function j0(){S0.open()}function z0(){R0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function k0(){T0.open()}var I8=()=>t7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function e7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let H=new Image;return H.src=X,await H.decode(),H}finally{URL.revokeObjectURL(X)}}async function E1($,{priority:J,cache:X,flipY:H=!1}={}){let _={...J&&{priority:J},...X&&{cache:X}},Z=await(J||X?fetch($,_):T1($));if(!Z.ok)throw Error($+" "+Z.status);let I=await e7(await Z.blob(),H),Q=new L0.Texture(I);return Q.flipY=H&&!(globalThis.ImageBitmap&&I instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as b1 from"three";function W3($,J,X,H){let _=X.reduce((M,A)=>M+A.position.length/3,0),Z=Object.fromEntries(Object.entries(H).map(([M,A])=>[M,new Float32Array(_*A)])),I=Object.fromEntries(Object.entries(Z).map(([M,A])=>[M,new b1.BufferAttribute(A,H[M])])),Q=()=>{let M=new b1.BufferGeometry;for(let[A,F]of Object.entries(I))M.setAttribute(A,F);return M},U=[],N=Z.position,Y=new b1.Vector3,B=0;for(let M of X){let A=M.position.length/3;for(let[D,C]of Object.entries(Z))C.set(M[D],B*H[D]);let F=Q();F.setDrawRange(B,A);let S=F.boundingBox=new b1.Box3;for(let D=B;D<B+A;D++)S.expandByPoint(Y.fromArray(N,D*3));F.boundingSphere=S.getBoundingSphere(new b1.Sphere);let P=new b1.Mesh(F,J);$.add(P),U.push(P),B+=A}let W=Q();W.boundingBox=U.reduce((M,A)=>M.union(A.geometry.boundingBox),new b1.Box3),W.boundingSphere=W.boundingBox.getBoundingSphere(new b1.Sphere);let V=new b1.Mesh(W,J);return V.visible=!1,$.add(V),{setWide(M){if(V.visible===M)return;V.visible=M;for(let A of U)A.visible=!M}}}var w0="art/tsinghua/";async function r8($){return B1(w0+$+".json",{options:{cache:"no-cache"},fetcher:T1})}async function g0(){await D8;let[$,J,X]=await Promise.all([B1(w0+"street-mesh.bin.gz",{read:"blob"}),r8("field-lines"),r8("oneway")]),H=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(H.length%7)throw Error("Incomplete regional pavement mesh");return{packed:H,lines:J,directions:X}}function b0($,J,X,H){let _=new D1.Group,Z=new Map,I=null,Q=!1,U=()=>new D1.BufferGeometry().setAttribute("position",new D1.Float32BufferAttribute([],3)),N=new D1.Mesh(U(),new D1.MeshBasicMaterial({color:14737102,side:D1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),Y=new D1.Mesh(U(),new D1.MeshBasicMaterial({color:16772013,side:D1.DoubleSide}));Y.visible=!1,_.add(Y),$.add(_,N),Promise.all([X,I8()]).then(([W])=>B(W)).catch((W)=>console.error("Regional streets",W));function B({packed:W,lines:V,directions:M}){let A=new D1.ShaderMaterial({uniforms:J.thematic,side:D1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${A1}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);if(envPhysical>.5)c=mix(campusInk(city,true),c,smoothstep(.05,.98,city.g));
        gl_FragColor=vec4(sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.),waterMask?.97:1.);}`});for(let P=0;P<W.length;P+=7){let D=W[P+6],C=Math.floor(W[P]/24000)+","+Math.floor(W[P+1]/24000);if(!Z.has(C))Z.set(C,{pos:[],kind:[]});let E=Z.get(C);for(let T=0;T<3;T++){let j=W[P+T*2]/100,J2=W[P+T*2+1]/100,$2=D===1?0.19:D===2?0.11:D===3?0.13:0.23+(D-4)*0.035;E.pos.push(j,J.height(j,J2)+$2,J2),E.kind.push(D)}}if(Z.size)I=W3(_,A,[...Z.values()].map((P)=>({position:P.pos,roadType:P.kind})),{position:3,roadType:1}),I.setWide(Q);let F=[];for(let P of V)for(let D=1;D<P.length;D++){let t=function(l,h){let r=C[0]+(E[0]-C[0])*l+j*h,p=C[1]+(E[1]-C[1])*l+J2*h;return[r,J.height(r,p)+0.06,p]},C=P[D-1],E=P[D],T=Math.hypot(E[0]-C[0],E[1]-C[1]);if(T<0.01)continue;let j=(E[1]-C[1])*0.09/T,J2=(C[0]-E[0])*0.09/T,$2=Math.ceil(T/3);for(let l=0;l<$2;l++){let h=l/$2,r=(l+1)/$2;for(let p of[t(h,-1),t(r,-1),t(r,1),t(h,-1),t(r,1),t(h,1)])F.push(...p)}}N.geometry.dispose(),N.geometry=new D1.BufferGeometry,N.geometry.setAttribute("position",new D1.Float32BufferAttribute(F,3));let S=[];for(let[P,D,C,E]of M)for(let[T,j]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let J2=P+T*C-j*E,$2=D+T*E+j*C;S.push(J2,J.height(J2,$2)+0.53,$2)}Y.geometry.dispose(),Y.geometry=new D1.BufferGeometry,Y.geometry.setAttribute("position",new D1.Float32BufferAttribute(S,3)),H()}return{roads:_,sports:N,guide:Y,setWide(W){Q=W,I?.setWide(W)}}}import*as u2 from"three";function $6($,J,X,H,_){let Z=document.createElement("canvas");Z.width=Z.height=$*2;let I=Z.getContext("2d");if(!I)return"none";I.scale(2,2),I.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",U=Q?J?14800:10500:J?22500:16500,N=Math.round($*$*H/U),Y=Math.ceil(Math.sqrt(N)),B=Math.ceil(N/Y);for(let W=0;W<N;W++){let V=(W%Y+0.09+Math.random()*0.82)*$/Y,M=(Math.floor(W/Y)+0.12+Math.random()*0.7)*$/B,A=0.65+Math.random()*0.35;if(I.globalAlpha=A,I.beginPath(),X==="rain"||Q&&W%3!==0){let F=(J?8:4)*A;I.moveTo(V,M),I.lineTo(V+F*0.16,M+F),I.lineWidth=J?1:0.75,I.strokeStyle=J?"#e4eff870":_?"#b7d2e748":"#c2d6e05a",I.stroke()}else I.arc(V,M,(X==="grains"||X==="hail"?1.1:J?1.9:1.25)*A,0,2*Math.PI),I.fillStyle=J?"#fffef0ec":"#dfecf5bb",I.fill()}return"url("+Z.toDataURL()+")"}function f0($,J){let X=$.querySelector(".sky-wash"),H=matchMedia("(prefers-reduced-motion: reduce)"),_=new Map,Z="clear",I=!1,Q=!1,U=!0;function N(){let{particles:Y,rain:B,snow:W}=O8[Z],V=U&&!I&&!document.hidden&&!H.matches&&Y&&$.isConnected;if(V){let M=Z+(Q?"-night":"");if(J.dataset.tile!==M){if(!_.has(M))_.set(M,[331,463].map((S,P)=>$6(S,P===1,Y,0.45+3.6*Math.max(B*B,W*W),Q)));let[A,F]=_.get(M);J.style.setProperty("--far-particles",A),J.style.setProperty("--near-particles",F),J.dataset.tile=M,J.dataset.weather=["rain","hail"].includes(Y)?"rain":"snow",J.dataset.heavy=String(W>0.8)}}J.hidden=!V}return document.addEventListener("visibilitychange",N),H.addEventListener("change",N),{update(Y,B,W,V){Z=Y,Q=B<0.35,U=V,X.hidden=!V;let M=O8[Y],A=M.cloud>0.3||M.haze>0.7||M.snow>0.15||M.rain>0.25;X.dataset.tone=Q?"night":W<-1.5&&!A?"blue":W<8&&!A?"dusk":M.snow>0.15?"snow":M.haze>0.7?"fog":M.rain>0.25?"rain":M.cloud>0.3?"cloud":"clear",N()},suspend(){I=!0,N()},resume(){I=!1,N()}}}var S1=u2.MathUtils.smoothstep,J6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},Z6=new u2.Vector3;function x0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function v0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var f8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function K6($){let J=S3($),{alt:X}=$,H=1+0.6*(1-S1(X,2,12))*(1-S1(-X,1.5,7));if(H>1){for(let W of["sky","ground"])J[W]=J[W].map((V)=>V*H);J.beam=J.beam.map((W)=>W*(1+(H-1)*0.5))}let _=S1(X,3,14);if(_<=0)return J;let Z=S3({...$,alt:Math.max(X,55),daylight:1}),I=f8(J.beam),Q=f8(Z.beam);if(I>0.0001&&Q>0.0001)J.beam=J.beam.map((W,V)=>W+(Z.beam[V]*I/Q-W)*0.85*_);let U=(W)=>f8(W.beam)*Math.max(0,Math.sin(X*Math.PI/180))+f8(W.sky),N=Math.max(0,Math.sin(55*Math.PI/180)),Y=f8(Z.beam)*N+f8(Z.sky),B=1+(Math.min(1.25,Math.max(1,Math.sqrt(Y/Math.max(0.05,U(J)))))-1)*_;for(let W of["beam","sky","ground"])J[W]=J[W].map((V)=>V*B);return J}function h0($,J,X,H,_,Z,I,Q,U){let N=f0(Q("view"),Q("precipitation")),Y=a8(),B=Y.date,W=Y.minutes,V="clear",M=!0,A=!0,F=!0,S=null,P,D=null,C=0,E=!0,T=0,j=null,J2=!1,$2="campus-weather-beijing-v2";try{let y=JSON.parse(localStorage.getItem($2));if(y)j=k3(y)}catch{}let t=39.992,l=116.304,h="",r,p,R="",n=-1,a=new u2.Color,Z2=new u2.Color(5269121),G=new u2.Color(15197654),z=new u2.Color(11197178),x=new u2.Color(14411241),o=new u2.Color(13547952),O=()=>Math.min(e2().shadowSize,J.capabilities.maxTextureSize),g=O(),v=new u2.WebGLRenderTarget(g,g,{minFilter:u2.NearestFilter,magFilter:u2.NearestFilter,generateMipmaps:!1}),f=new u2.OrthographicCamera;f.layers.set(2);let W2=new u2.MeshDepthMaterial({depthPacking:u2.RGBADepthPacking,side:u2.DoubleSide}),Q2=_0(J,E2,W2);O1(()=>{F=!0,Z()});let N2=new u2.Color(16777215),Y2=new u2.Vector3(760,0,-900),P2=new u2.DataTexture(new Uint8Array([255,255,255,255]),1,1);P2.needsUpdate=!0;let q2=Q("view").querySelector(".sky-wash"),C2,D2=[],w=[],k2="",c2,p2=new u2.Vector3;for(let y of[H.bounds[0],H.bounds[2]])for(let B2 of[H.bounds[1],H.bounds[3]])for(let g2 of[-20,150])D2.push(new u2.Vector3(y,g2,B2));E2.envShadow.value=v.texture,E2.envMapSize.value=g,O1(()=>{let y=O();if(y===v.width)return;v.setSize(y,y),E2.envMapSize.value=y,F=!0,Z()});let i2=null;function a2(){i2??=D8.then(()=>E1("art/environment/lamps.webp")).then((y)=>{y.format=u2.RedFormat,E2.envLampMap.value=y,Z()},(y)=>{i2=null,console.warn("Lamp map",y)})}let[m2,n2,q,k]=H.bounds;E2.envLampBounds.value.set(m2,n2,q-m2,k-n2);let m=new u2.BufferGeometry;m.setAttribute("position",new u2.Float32BufferAttribute(H.lamps.flatMap(([y,B2])=>[y,_(y,B2)+5.2,B2]),3));let u=new u2.Points(m,new u2.ShaderMaterial({uniforms:E2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(u);function e(){p=z3(B,W,t,l);let y=B+" "+t.toFixed(3)+" "+l.toFixed(3);if(y!==h)h=y,r=y0(B,t,l),Q("env-transit").textContent="太阳正午 "+L8(r[2])+"　高度 "+z3(B,r[2],t,l).apparent.toFixed(1)+"°";let B2=p.apparent,g2=S1(B2,-8,5),f2=1-S1(B2,1,29),y2=O8[V],r2=D??y2.cloud,R2=y2.rain,N1=y2.snow,x2=y2.haze;if(S){let W1=S1(performance.now()-S.start,0,6000);if(r2=u2.MathUtils.lerp(S.from.x,r2,W1),R2=u2.MathUtils.lerp(S.from.y,R2,W1),N1=u2.MathUtils.lerp(S.from.z,N1,W1),x2=u2.MathUtils.lerp(S.from.w,x2,W1),clearTimeout(P),W1<1&&U()&&!document.hidden)P=setTimeout(e,450);else S=null}if(E&&Number.isFinite(j?.bearing)&&Number.isFinite(j.wind)){let W1=j.bearing*Math.PI/180;E2.envWind.value.set(-Math.sin(W1),Math.cos(W1),j.wind)}else E2.envWind.value.set(0.86,0.51,2.5);let h1=S1(B2,4,35),L1=(Date.parse(B+"T12:00Z")-Date.parse(B.slice(0,4)+"-01-01T12:00Z"))/86400000+1,u1=L1>=355||L1<=46;E2.envIce.value=Number(u1||!E&&V==="heavySnow");let G1=K6({alt:B2,cloud:r2,rain:R2,snow:N1,haze:x2,day:L1,twilight:g2,daylight:h1});E2.envSun.value.fromArray(p.direction),E2.envBeam.value.fromArray(G1.beam),E2.envSky.value.fromArray(G1.sky),E2.envGround.value.fromArray(G1.ground);let z1=S1(B2,-6,-1.5)*(1-S1(B2,2,9))*(1-r2*0.82)*(1-x2*0.6);if(E2.envSky.value.x+=0.045*z1,E2.envSky.value.y+=0.012*z1,E2.envDark.value=1-S1(B2,-6,-0.5),E2.envDark.value>0.01)a2();N.update(V,g2,B2,A),Q("view").parentElement.classList.toggle("night-ui",A&&B2<-1.5),E2.envWeather.value.set(r2,R2,N1,x2);let M1=(Date.parse(B+"T12:00Z")-Date.parse(B.slice(0,4)+"-01-01T12:00Z"))/86400000+1,d1=S1(M1,68,114)*(1-S1(M1,285,325)),k1=S1(M1,64,90)*(1-S1(M1,99,135)),j8=S1(M1,245,295)*(1-S1(M1,306,331));E2.envPhenology.value.set(d1,k1,j8,1-d1),X.season(d1,M1),a.copy(Z2).lerp(z,g2).lerp(o,z1*0.53).lerp(x,r2*0.8*g2),$.background=A?a:G,E2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),u.visible=A&&E2.envDark.value>0.04,Q("env-date-value").textContent=B,Q("env-time-value").textContent=L8(W),Q("env-date").value=B,Q("env-time").value=L8(W),Q("env-slider").value=W,Q("env-weather").value=E?"auto":V;for(let W1 of document.querySelectorAll("#env-weather-chips button"))W1.setAttribute("aria-pressed",String(W1.dataset.value===(E?"auto":V)));Q("env-slider").style.setProperty("--progress",W/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(M)),Q("env-sun").textContent="太阳高度 "+p.apparent.toFixed(1)+"°　方位 "+p.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+L8(r[0])+"　日落 "+L8(r[1]),Q("env-shadow-length").textContent=B2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(B2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let a1=A?Math.min(1,0.6+0.4*g2):1;if(n!==a1)n=a1,$.traverse((W1)=>{if(W1.material?.isMeshBasicMaterial)W1.material.userData.dayColor??=W1.material.color.clone(),W1.material.color.copy(W1.material.userData.dayColor).multiplyScalar(a1**2)});let U8=[B,W,Math.round(l*10),Math.round(t*10),d1,A].join("/");F=F||U8!==R,R=U8,Z()}function X2(){let y=A&&p.apparent>0;E2.envShadowOn.value=y?1:0;let B2=A&&e2().ambientOcclusion&&w.length>0;if(!B2)E2.envAO.value=0;if(!F||!y&&!B2)return;if(F=!1,B2)Q2.render($,w,1024),E2.envAO.value=1;if(!y)return;p2.copy(E2.envSun.value),f.position.copy(Y2).addScaledVector(E2.envSun.value,6200),f.lookAt(Y2),f.updateMatrixWorld();let g2=new u2.Box3().setFromPoints((w.length?w:D2).map((N1)=>N1.clone().applyMatrix4(f.matrixWorldInverse)));Object.assign(f,{left:g2.min.x-2,right:g2.max.x+2,top:g2.max.y+2,bottom:g2.min.y-2,near:Math.max(0.1,-g2.max.z-5),far:-g2.min.z+5}),f.updateProjectionMatrix(),E2.envShadowMatrix.value.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),E2.envShadowTexel.value=(f.right-f.left)/v.width;let{background:f2,overrideMaterial:y2}=$,r2=J.getRenderTarget();$.background=N2,$.overrideMaterial=W2;let R2=X.group;if(R2)R2.visible=!1;if(J.setRenderTarget(v),J.render($,f),R2)R2.visible=!0;$.overrideMaterial=y2,E2.envShadow.value=P2,X.renderShadow?.(J,$,f),E2.envShadow.value=v.texture,J.setRenderTarget(r2),$.background=f2}function V2(){clearTimeout(P),S=null,C++,J2=!1,D=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function G2(){M=!1,e(),I()}Q("env-date").onchange=(y)=>{if(x0(y.target.value))B=y.target.value;G2()},Q("env-time").onchange=(y)=>{let B2=v0(y.target.value);if(B2!==null)W=B2;G2()},Q("env-slider").oninput=(y)=>{W=Number(y.target.value),G2()},Q("env-weather").onchange=(y)=>{if(V2(),E=y.target.value==="auto",E)T=0,L2();else V=y.target.value;e(),I()},Q("env-presets").onchange=(y)=>{if(y.target.value)B=B.slice(0,4)+"-"+J6[y.target.value],y.target.value="",G2()},Q("env-live").onclick=()=>{if(M=!M,M)({date:B,minutes:W}=a8());e(),I()},Q("env-noon").onclick=()=>{W=r[2],G2()},Q("env-night").onclick=()=>{W=1260,G2()};function _2(y=""){let B2=Q("env-report");if(!j){B2.textContent=y;return}V=j.key,D=j.cloud,Q("weather-readings").replaceChildren(...j.measurements.flatMap(([y2,r2,R2])=>{let N1=document.createElement("dt"),x2=document.createElement("dd");return N1.textContent=y2,x2.textContent=r2+R2,[N1,x2]})),Q("weather-details").hidden=!1;let f2=document.createElement("a");f2.href="https://open-meteo.com/en/docs",f2.target="_blank",f2.rel="noreferrer",f2.textContent="Open-Meteo",B2.replaceChildren(f2," · 校园网格 "+j.time.replace("T"," ")+" · "+j.label+" · "+j.temperature+" °C"+(y?" · "+y:""))}async function L2(){if(!E||!U()||document.hidden||J2||Date.now()<T)return;J2=!0;let y=++C;_2(j?"更新中":"正在读取校园网格天气…");try{let B2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),g2=await fetch("https://api.open-meteo.com/v1/forecast?"+B2,{signal:AbortSignal.timeout(9000)});if(!g2.ok)throw Error("weather");let{current:f2}=await g2.json();if(y!==C)return;let y2=k3(f2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(y2.key!==V||Math.abs(y2.cloud-(D??O8[V].cloud))>0.03))S={from:E2.envWeather.value.clone(),start:performance.now()};j=y2;try{localStorage.setItem($2,JSON.stringify(f2))}catch{}T=Date.now()+900000,_2(),e()}catch{if(y!==C)return;T=Date.now()+120000,_2(j?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(y===C)J2=!1}}Q("env-grid").onclick=()=>{V2(),E=!0,T=0,L2(),e(),I()};let M2=Q("env-button"),I2=Q("env-panel");function F2(y){H3(I2,M2,y)}M2.onclick=()=>F2(M2.getAttribute("aria-expanded")!=="true"),M2.addEventListener("keydown",(y)=>{if(y.key==="Escape")F2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(y)=>{if(!I2.hidden&&!I2.contains(y.target)&&!M2.contains(y.target)&&!(N3()&&y.target.closest("#orbit-canvas,#pins"))&&!y.target.closest(".zoom,.orientation"))F2(!1)}),I2.addEventListener("keydown",(y)=>{if(y.key==="Escape")F2(!1),M2.focus()});let T2=()=>{if(!U()||document.hidden)return;if(L2(),!M)return;let y=a8();if(y.date!==B||y.minutes!==W)({date:B,minutes:W}=y),e()};return setInterval(T2,1e4),document.addEventListener("visibilitychange",T2),e(),{renderShadow:X2,suspend(){N.suspend(),clearTimeout(P),S=null},resume(){N.resume()},invalidate(){F=!0,n=-1,e()},focus(y,B2){if(q2.dataset.tone==="dusk"){let G1=Math.atan2(B2.position.x-y.x,B2.position.z-y.z),z1=Math.cos(G1)*E2.envSun.value.x-Math.sin(G1)*E2.envSun.value.z,M1=Math.round(50+z1*64);if(M1!==C2)C2=M1,q2.style.setProperty("--sun-side",M1+"%")}let g2=(B2.right-B2.left)/B2.zoom,f2=(B2.top-B2.bottom)/B2.zoom;E2.envSpan.value=f2;let y2=1/Math.max(0.33,(B2.position.y-y.y)/B2.position.distanceTo(y)),r2=Math.max(g2,f2*y2)+Math.min(1100,150/Math.max(0.07,E2.envSun.value.y)),R2=[320,640,1280].find((G1)=>G1>=r2),N1=R2?Math.round(y.x/(R2*0.75))*R2*0.75:0,x2=R2?Math.round(y.z/(R2*0.75))*R2*0.75:0,h1=[R2,N1,x2].join("/");if(h1!==k2){if(k2=h1,F=!0,w.length=0,R2)for(let G1 of[-R2,R2])for(let z1 of[-R2,R2])for(let M1 of[-20,150])w.push(new u2.Vector3(N1+G1,M1,x2+z1))}E2.envFocus.value.copy(y),E2.envEye.value.copy(Z6.subVectors(y,B2.position).normalize());let L1=39.992-y.z/111034.48,u1=116.304+y.x/85403.82;if(Math.max(Math.abs(L1-t),Math.abs(u1-l))>=0.0001)t=L1,l=u1,e(),clearTimeout(c2),c2=setTimeout(()=>{if(A&&p.apparent>0&&p2.angleTo(E2.envSun.value)>0.0004)F=!0,Z()},180)},physical(y){A=y,E2.envPhysical.value=Number(y),F=!0,e()},write(y){if(!M)y.set("date",B),y.set("time",L8(W));if(!E)y.set("weather",V);if(!E&&D!==null)y.set("cloud",D)},restore(y){let B2=E;V2();let g2=Number(y.get("cloud"));if(y.has("cloud")&&Number.isFinite(g2)&&g2>=0&&g2<=1)D=g2;let f2=v0(y.get("time")),y2=x0(y.get("date"))?y.get("date"):null;if(M=f2===null&&!y2,{date:B,minutes:W}=a8(),y2)B=y2;if(f2!==null)W=f2;if(E=!Object.hasOwn(O8,y.get("weather")),V=E?j?.key||"clear":y.get("weather"),E){if(D=j?.cloud??null,!B2)T=0;_2(j?"":Date.now()<T?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),L2()}e()}}}import*as b2 from"three";import*as w3 from"three";var u0=new Map;function V3($){let J=u0.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=E1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw J.retryAt=Date.now()+30000,X}),u0.set($,J);return J.promise}var g3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function p0(){E2.envTier.value=e2().surfaceDetail?Q8.indexOf(o2.tier):0}p0();O1(p0);function m0($=e2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var X6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],Y6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],c0={materialInfo:{value:X6.map(($)=>new w3.Vector4(...$))},materialMean:{value:Y6.map(($)=>new w3.Vector4(...$))}},d0=`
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
`;import*as h2 from"three";async function b3($="art/3d/"){let J=(O,g)=>B1($+O,{read:g,fetcher:T1}),X=new h2.TextureLoader,H=["geography","sinolc"].map((O)=>b8($+O+"-first.webp")||$+O+".webp"),_=(O)=>m1((g)=>E1(O,g?{cache:"reload"}:void 0)),[Z,I,Q,U,N,Y,B]=await Promise.all([J("geography.json","json"),B1(j3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:T1}),...H.map(_),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((O)=>_($+O))]),W=new h2.DataTexture(new Uint8Array([0,0,0,255]),1,1);W.needsUpdate=!0;let V=()=>{},M=new Set;function A(O,g,v=!1){if(M.has(O))return;M.add(O),X.load($+g,(f)=>{if(f.flipY=!1,f.generateMipmaps=!1,f.minFilter=h2.NearestFilter,f.magFilter=h2.NearestFilter,v)f.format=h2.RedFormat;f.needsUpdate=!0,l[O].value=f,V()},void 0,()=>M.delete(O))}let F=new Int16Array(I);if(F.length!==Z.cols*Z.rows)throw Error("Terrain dimensions");for(let O=1;O<Z.cols;O++)F[O]+=F[O-1];for(let O=1,g=Z.cols;O<Z.rows;O++)for(let v=0;v<Z.cols;v++,g++)F[g]+=F[g-Z.cols]+(v?F[g-1]-F[g-Z.cols-1]:0);let[S,P,D,C]=Z.bounds,E=Z.step;function T(O,g){let v=h2.MathUtils.clamp((O-S)/E,0,Z.cols-1.00001),f=h2.MathUtils.clamp((g-P)/E,0,Z.rows-1.00001),W2=Math.floor(v),Q2=Math.floor(f),N2=Q2*Z.cols+W2,Y2=v-W2,P2=f-Q2;if(Y2+P2<=1)return(F[N2]+(F[N2+1]-F[N2])*Y2+(F[N2+Z.cols]-F[N2])*P2)/100;let q2=N2+Z.cols+1;return(F[q2]+(F[q2-1]-F[q2])*(1-Y2)+(F[q2-Z.cols]-F[q2])*(1-P2))/100}let j=new Float32Array(F.length*3);for(let O=0;O<Z.rows;O++)for(let g=0;g<Z.cols;g++){let v=O*Z.cols+g;j[3*v]=S+E*g,j[3*v+1]=F[v]/100,j[3*v+2]=P+E*O}let J2=new h2.BufferAttribute(j,3);for(let O of[U,N,Y,B])O.format=h2.RedFormat;for(let O of[Q,U,N,Y,B])O.flipY=!1,O.generateMipmaps=!1,O.minFilter=h2.NearestFilter,O.magFilter=h2.NearestFilter,O.needsUpdate=!0;if(H.some((O)=>O.includes("-first.webp")))E8.then(()=>Promise.all(["geography","sinolc"].map((O)=>_($+O+".webp")))).then(([O,g])=>{g.format=h2.RedFormat;for(let v of[O,g])v.flipY=!1,v.generateMipmaps=!1,v.minFilter=h2.NearestFilter,v.magFilter=h2.NearestFilter,v.needsUpdate=!0;l.cover.value.dispose(),l.sino.value.dispose(),l.cover.value=O,l.sino.value=g,V()},(O)=>console.warn("Full class rasters",$,O));let $2=!1,t=!1,l={...E2,lawnField:{value:W},lawnReady:{value:0},sportCover:{value:B},sportGrain:{value:W},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:W},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new h2.Vector3(1,1,1))},sceneClass:{value:Y},sino:{value:U},evidence:{value:N},compareWater:{value:!1},satellite:{value:W},baseline:{value:0},outlines:{value:!0},cover:{value:Q},chm:{value:W},bounds:{value:new h2.Vector4(S,P,D-S,C-P)},base:{value:Z.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},h=new h2.ShaderMaterial({uniforms:l,defines:$==="art/tsinghua/"?{REGIONAL:1}:{},vertexShader:`
    uniform vec4 bounds;varying vec3 ground;varying vec2 mapUV;
    void main(){ground=position;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${A1}
    uniform float sportReady,lawnReady;uniform sampler2D sportCover,sportGrain,lawnField;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
    uniform float envIce;uniform bool roads,water,green,canopyHeights,contours,waterMask;
    varying vec3 ground;varying vec2 mapUV;
    uniform bool districtView;uniform int activeZone;uniform vec3 zoneColors[12];uniform sampler2D districtTex;
    float noise(vec2 xy){vec3 q=fract(vec3(xy.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    void main(){
      vec4 layers=floor(texture2D(cover,mapUV)*255.+.5);
      if(layers.a<1.)discard;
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
      vec3 tint=mix(vec3(.77,.75,.67),vec3(.475,.47,.455),near);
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
        pattern=.032*pow(max(0.,sin(ground.z*6.+sin(ground.x*.6))),5.)*(1.-smoothstep(.1,.9,pixel));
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
      vec3 n=normalize(cross(dFdx(ground),dFdy(ground)));
      n*=n.y<0.?-1.:1.;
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
      if(baseline==0 && !contours && !districtView && !canopyHeights && !compareWater){
        vec3 city=citySample(ground);
        float detail=smoothstep(.05,.98,city.g)*smoothstep(0.,.85,layers.a/255.);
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
      vec3 lit=surfaceLight(tint,ground,n,openWater?0.:r>0.?.2:.78,openWater?1.:.65,1.,openWater?.92:r==1.?.90:.80,openWater?0.:.02);
      if(openWater && !frozen && envPhysical>.5){
        // Still, slightly turbid lake water: a dark olive body colour seen through the
        // surface plus the sky dome it mirrors. Wind ripples tilt facets toward grazing
        // angles, so the mean reflectance sits well above flat-water Fresnel (~6 % at the
        // usual 34° pitch). Clear skies turn the lake blue, overcast grey-green (#757775).
        // The orthographic view would spread a mirrored sun over the whole lake, so the
        // diffuse call above carries no specular; the wave pass adds the rippled glitter.
        float facing=clamp(-envEye.y,0.,1.);
        float reflectance=.30+.62*pow(1.-facing,5.);
        vec3 dome=envSky*vec3(.86,1.02,1.30);
        dome=mix(dome,vec3(dot(dome,vec3(.3,.59,.11))),.35*envWeather.x);
        vec3 body=lit*vec3(.50,.57,.53);
        vec3 lake=mix(body,dome,reflectance);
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
    }`}),r=new h2.Group,p=72,R=[],n=new Uint32Array((Z.cols-1)*(Z.rows-1)*6),a=0,Z2=new h2.BufferAttribute(n,1);for(let O=0;O<Z.rows-1;O+=p)for(let g=0;g<Z.cols-1;g+=p){let v=Math.min(g+p,Z.cols-1),f=Math.min(O+p,Z.rows-1),W2=a,Q2=1/0,N2=-1/0;for(let q2=O;q2<=f;q2++)for(let C2=g;C2<=v;C2++){let D2=q2*Z.cols+C2;if(Q2=Math.min(Q2,F[D2]),N2=Math.max(N2,F[D2]),q2===f||C2===v)continue;n[a++]=D2,n[a++]=D2+Z.cols,n[a++]=D2+1,n[a++]=D2+Z.cols,n[a++]=D2+Z.cols+1,n[a++]=D2+1}let Y2=new h2.BufferGeometry;Y2.setAttribute("position",J2),Y2.setIndex(Z2),Y2.setDrawRange(W2,a-W2),Y2.boundingBox=new h2.Box3(new h2.Vector3(S+g*E,Q2/100,P+O*E),new h2.Vector3(S+v*E,N2/100,P+f*E)),Y2.boundingSphere=Y2.boundingBox.getBoundingSphere(new h2.Sphere);let P2=new h2.Mesh(Y2,h);R.push(P2),r.add(P2)}let G=new h2.BufferGeometry;G.setAttribute("position",J2),G.setIndex(Z2),G.boundingBox=R.reduce((O,g)=>O.union(g.geometry.boundingBox),new h2.Box3),G.boundingSphere=G.boundingBox.getBoundingSphere(new h2.Sphere);let z=new h2.Mesh(G,h);z.visible=!1,r.add(z);let x=new Map;function o(O){if(x.has(O))return x.get(O);let g=Math.ceil((Z.cols-1)/O),v=Math.ceil((Z.rows-1)/O),f=new Uint32Array(g*v*6),W2=0;for(let N2=0;N2<Z.rows-1;N2+=O)for(let Y2=0;Y2<Z.cols-1;Y2+=O){let P2=Math.min(Y2+O,Z.cols-1),q2=Math.min(N2+O,Z.rows-1),C2=N2*Z.cols+Y2,D2=N2*Z.cols+P2,w=q2*Z.cols+Y2,k2=q2*Z.cols+P2;f[W2++]=C2,f[W2++]=w,f[W2++]=D2,f[W2++]=w,f[W2++]=k2,f[W2++]=D2}let Q2=new h2.BufferAttribute(f.subarray(0,W2),1);return x.set(O,Q2),Q2}return{mesh:r,height:T,info:Z,thematic:l,merge(O,g=1){let v=g===!0?2:g||1,f=v>1?o(v):Z2;if(G.index!==f)G.setIndex(f);if(z.visible===O)return;z.visible=O;for(let W2 of R)W2.visible=!O},detail(O,g,v){if(O<0.6&&!t)t=!0,m1(()=>E1($+"lawn-field.webp",{priority:"low"})).then((f)=>{f.format=h2.RedFormat,f.generateMipmaps=!1,f.minFilter=h2.LinearFilter,f.magFilter=h2.LinearFilter,f.needsUpdate=!0,l.lawnField.value=f,l.lawnReady.value=1,V()}).catch(()=>{t=!1});if(O>=0.16||l.sportReady.value||$2)return;if(!Z.sportsBounds?.some(([f,W2,Q2,N2])=>g.x+v>=f&&g.x-v<=Q2&&g.z+v>=W2&&g.z-v<=N2))return;$2=!0,V3("athletics-grain").then((f)=>{l.sportGrain.value=f,l.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{$2=!1})},onChange(O){V=O},set(O,g){if(O==="baseline"&&g===1)A("satellite","sentinel-rgb.webp");if(O==="canopyHeights"&&g)A("chm","canopy.png",!0);if((O==="contours"||O==="districtView")&&g)A("districtTex","districts.png");l[O].value=g}}}import*as J1 from"three";function l0($,J){let{band:X,stroke:H,crossing:_,polygon:Z,guideArrow:I}=J;for(let Q of $){let F=function(P,D,C){if(!A.has(P))A.set(P,{type:D,points:[]});A.get(P).points.push(C)},S=function(P=new Set){for(let[D,C]of A)if(!P.has(D)){if(C.points.length>=2)H(C.type,C.points);A.delete(D)}},U=Q.sections,N=Q.axis==="x",Y=Q.name==="成府路",B=(P,D)=>N?[P,D]:[D,P],W=(P)=>Q.openings.some(([D,C])=>P>=D&&P<=C),V=(P,D,C)=>{let[E,T,j,J2,$2]=P;return B(E,D<0?T+(j-T)*C:J2+($2-J2)*C)};for(let P of Q.links){let D=P.kind==="footway",C=P.kind==="cycleway";J.link(P.points,D?2.2:C?3.3:P.kind==="service"?4.2:6,D?"#b9b2a2":C?"#93958d":"#777a76",D?2:1)}let M=(P,D)=>Q.shoulderOpenings[P].some(([C,E])=>D>=C&&D<=E),A=new Map;for(let P=0;P<U.length;P++){let $2=function(t,l,h){J2.add(t),F(t,l,h)},[D,C,E,T,j]=U[P];if(P){let[t,l,h,r,p]=U[P-1],R=(D+t)/2,n=(a,Z2,G,z,x,o,O)=>X(B(t,a),B(t,Z2),B(D,G),B(D,z),x,o,O);n(l,p,j,C,"#757775",0.09,1);{if(!W(R)&&(r-h>0.45||T-E>0.45))n(h,r,T,E,Y?"#b5b2a5":"#9caa82",0.115,Y?2:1);if(!N&&!M(1,R)){let a=(Z2)=>Z2<135?1.15+0.8*Math.max(0,(Z2+460)/595):2.1;n(p,p+a(t),j+a(D),j,"#b8ad9c",0.074,2)}else if(Y)for(let a of[-1,1]){if(M(a<0?0:1,R))continue;let Z2=a<0?l:p,G=a<0?C:j;n(Z2,Z2+a*1.5,G+a*1.5,G,"#a4a58a",0.092,1),n(Z2+a*1.5,Z2+a*4.7,G+a*4.7,G+a*1.5,"#999a93",0.087,1)}}}if(W(D)){S();continue}let J2=new Set;if(T-E<0.45)$2("center","opposing",B(D,(T+E)/2));for(let t of[-1,1]){let l=t<0?C:j;if(!M(t<0?0:1,D))$2("edge"+t,"edge",B(D,l-t*0.28));if(Q.dividedRuns.some(([r,p,R])=>r===t&&D>=p&&D<=R)){let r=Q.dividedLanes;for(let p=1;p<r;p++)$2(t+"lane"+p,"lane",V(U[P],t,p/r))}else if(N)$2("cycle"+t,"edge",B(D,l-t*2.65));if(P%22===12){let r=(N?1:-1)*t;I(V(U[P],t,0.5),N?[r,0]:[0,r])}}S(J2)}S();for(let P of Q.crossingStations){let D=U.findIndex(($2)=>$2[0]>=P);if(D<=0)continue;let C=U[D-1],E=U[D],T=(P-C[0])/(E[0]-C[0]),j=($2)=>C[$2]+T*(E[$2]-C[$2]),J2=j(3)-j(2)>1?[[j(1),j(2)],[j(3),j(4)]]:[[j(1),j(4)]];for(let[$2,t]of J2)_([B(P,$2+0.25),B(P,t-0.25)],4);for(let $2 of[-1,1]){let t=(N?1:-1)*$2,l=P-t*4.1,h=$2<0?j(1):j(3),r=$2<0?j(2):j(4);H("stop",[B(l,h+0.25),B(l,r-0.25)])}}if(!N){let P=U.find((j)=>j[0]>=144),D=U.find((j)=>j[0]>=168),C=(P[2]+P[3])/2,E=(D[2]+D[3])/2,T=(j)=>B(P[0]+(D[0]-P[0])*j,C+(E-C)*j);for(let j=1;j<11;j++){let J2=j/11,[$2,t]=T(J2),l=J2*1.75;Z([[$2-l,t+0.85],[$2+l,t-0.85],[$2+l,t-0.55],[$2-l,t+1.15]],"#e2decd",0.158)}}}}function n0($,J){let{stroke:X,polygon:H,profile:_,atDistance:Z,flat:I,quad:Q,beam:U}=J;for(let N of $.edges)X("seam",N);for(let N of $.observedEdges)X("curbJoint",N);for(let N of $.parking)H(N.ring,"#96948b",0.074);for(let N of $.bikes)H(N.ring,"#b2aa9b",0.074);for(let N of $.parking)for(let Y of N.rows)X("parking",Y);for(let N of $.bikes)for(let[Y,B]of N.rows){let W=I(...Y,0.73),V=I(...B,0.73);U(I(...Y,0.07),W,0.052,"#827e72"),U(W,V,0.052,"#a29e92"),U(V,I(...B,0.07),0.052,"#827e72")}for(let N of $.stairs){let Y=_(N.points,1.25),B=Y.at(-1).d,W=N.count||Math.max(2,Math.round(B/0.43)),V=(F,S)=>[-1,1].map((P)=>I(F.x+P*F.nx*N.width/2,F.z+P*F.nz*N.width/2,S)),M=V(Y[0],0.085),A;for(let F=1;F<=W;F++){let S=V(Z(Y,F*B/W),0.085),P=Math.max(...[...M,...S].map((C)=>C[1])),D=([C,,E],T)=>[C,T,E];if(Q(D(M[0],P),D(M[1],P),D(S[1],P),D(S[0],P),F%2?"#b1aa97":"#b9b19e"),A!==void 0)Q(D(M[0],A),D(M[1],A),D(M[1],P),D(M[0],P),"#948d7c");A=P,M=S}}for(let N of $.fixtures){let[Y,B]=N.p;if(N.type==="bollard"){U(I(Y,B,0.04),I(Y,B,0.85),0.18,"#787971");continue}let[W,V]=N.dir,M=(A,F,S)=>I(Y+A*W-F*V,B+A*V+F*W,S);if(U(M(-1.4,0,0),M(-1.4,0,2.4),0.08,"#827f73"),U(M(-1.4,0,1.8),M(-1.4,0,2.35),0.34,"#78968c"),N.bench)U(M(-0.8,0,0.48),M(0.8,0,0.48),0.31,"#928978");if(N.shelter){for(let A of[-1.6,1.6])U(M(A,0.5,0),M(A,0.5,2.35),0.09,"#83887f");Q(M(-2,-0.8,2.38),M(2,-0.8,2.38),M(2,0.8,2.48),M(-2,0.8,2.48),"#9caca6")}}}var D3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function o0($,J,X=D3.crosswalk.depth,H){let{bar:_,gap:Z}=D3.crosswalk,I=$.at(-1).d,Q=Math.floor((I+Z)/(_+Z)),U=(I-(Q-1)*(_+Z))/2,N=[];for(let Y=0;Y<Q;Y++){let B=J($,U+Y*(_+Z)),[W,V]=H||[B.nx,B.nz],M=X/(2*Math.hypot(W,V));N.push([[-1,1].map((A)=>[B.x+A*W*M,B.z+A*V*M]),_])}return N}var Q6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function f3({center:$,direction:J,length:X,movement:H}){let _=Math.hypot(...J),Z=J[0]/_,I=J[1]/_;return Q6[H].map(([Q,U])=>[$[0]+X*(U*Z+Q*I),$[1]+X*(U*I-Q*Z)])}var _8="#eee9d9",U3="#c7c6b6",x3=new Map;function c1($){if(!x3.has($))x3.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return x3.get($)}var i0="#6b6d6a",B6="#999791";async function s0(){let $=b8("art/environment/city-first.webp"),[J,X,H]=await Promise.all([B1("art/3d/surfaces.json",{fetcher:T1}),B1("data/zhongguancun-avenue.json",{fetcher:T1}),m1((I)=>E1($||"art/environment/city-preview.webp?v=16200",I?{cache:"reload"}:void 0))]);H.anisotropy=4,E2.envCityMap.value=H,H.userData.standIn=Boolean($);let _=(I)=>B1(I,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),Z=D8.then(()=>Promise.all([_("art/3d/paving.bin.gz"),_("art/3d/bridge-decks.bin.gz")])).then(([I,Q])=>({packed:I,deckBuffer:Q}));return{data:J,avenue:X,context:H,heavy:Z}}function r0($,J,X,H,{data:_,avenue:Z,context:I,heavy:Q}){let U=I,{height:N}=J,Y=new J1.Group,B=new J1.Group,W=new J1.Group,V=new Map;$.add(Y,B),W.visible=!1,Y.add(W);let[M,A,F,S]=V8,P=new J1.PlaneGeometry(F-M,S-A,180,150);P.rotateX(-Math.PI/2),P.translate((F+M)/2,0,(A+S)/2);let D=P.attributes.position;for(let p=0;p<D.count;p++)D.setY(p,H(D.getX(p),D.getZ(p))-0.7);let C=new J1.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`${A1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        vec3 ink=sceneLight(cityInk(c,roads),p,vec3(0.,1.,0.),.35,.5,0.);
        gl_FragColor=vec4(mix(envHaze,ink,c.b),waterMask?.97:1.);}`}),E=new J1.Mesh(P,C);E.renderOrder=-2,$.add(E);let T=!1,j=0;if(U.userData.standIn)E8.then(()=>m1(()=>E1("art/environment/city-preview.webp?v=16200"))).then((p)=>{if(p.anisotropy=4,E2.envCityMap.value===U)E2.envCityMap.value=p,X();U.dispose(),U=p},(p)=>console.warn("City map",p));function J2(p){let R=e2().textureSize>=1024?6:3;if(T||p>R||Date.now()<j)return;T=!0,s8.then(()=>E1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((n)=>{n.anisotropy=4,E2.envCityMap.value=n,U.dispose(),X()},()=>{T=!1,j=Date.now()+30000})}let $2=[],t=!1,h={data:_,roads:Y,sports:B,outer:E,guide:W,detail:J2,setWide:(p)=>{t=p;for(let R of $2)R.setWide(p)}};Promise.all([Q,I8()]).then(([p])=>r(p)).catch((p)=>console.error("Campus surfaces",p));function r({packed:p,deckBuffer:R}){function n(q,k,m,u,e,X2=0){let V2=q.id+":"+Math.floor(k[0]/175)+","+Math.floor(k[2]/175),G2=V.get(V2);if(!G2)G2={group:q,p:[],c:[],k:[]},V.set(V2,G2);G2.p.push(...k,...m,...u),G2.c.push(...e,...e,...e),G2.k.push(X2,X2,X2)}function a(q,k,m){return[q,N(q,k)+m,k]}function Z2(q,k,m,u,e,X2,V2=0){n(q,k,m,u,X2,V2),n(q,k,u,e,X2,V2)}let G=new J1.ShaderMaterial({side:J1.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${A1}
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
      if(envPhysical>.5)color=mix(campusInk(city,true),color,smoothstep(.05,.98,city.g));
      vec3 n=normalize(cross(dFdx(p),dFdy(p)));if(n.y<0.)n=-n;
      // Flat paving is marked .97 in the water capture: water must not mirror it (orbit-water).
      gl_FragColor=vec4(surfaceLight(color,p,n,.42,.82,1.,asphalt?.90:.78,.02),waterMask && k>.5 && k<4.5?.97:1.);
    }`});function z(q,k=2.4){let m=[],u=0;for(let e=1;e<q.length;e++){let[X2,V2]=q[e-1],[G2,_2]=q[e],L2=G2-X2,M2=_2-V2,I2=Math.hypot(L2,M2);if(I2<0.003)continue;let F2=Math.ceil(I2/k);for(let T2=0;T2<F2;T2++)m.push([X2+L2*T2/F2,V2+M2*T2/F2,u+I2*T2/F2]);u+=I2}if(u)m.push([...q.at(-1),u]);return m.map(([e,X2,V2],G2)=>{let _2=m[Math.max(0,G2-1)],L2=m[Math.min(m.length-1,G2+1)],M2=L2[0]-_2[0],I2=L2[1]-_2[1],F2=Math.hypot(M2,I2)||1;return{x:e,z:X2,d:V2,nx:-I2/F2,nz:M2/F2}})}function x(q,k,m){let u=q.x+k*q.nx,e=q.z+k*q.nz;return[u,m===null?N(u,e):m,e]}function o(q,k,m){let u={};for(let e of["x","z","nx","nz","d"])u[e]=q[e]+(k[e]-q[e])*m;return u}function O(q,k,m,u,e,X2,V2=0,G2=null){let _2=c1(e);for(let L2=1;L2<k.length;L2++){let M2=k[L2-1],I2=k[L2];if(I2.d<=M2.d)continue;for(let F2=M2.d;F2<I2.d-0.00001;){let T2=G2?G2[0]+G2[1]:1,y=F2-Math.floor((F2+0.0000001)/T2)*T2,B2=!G2||y<G2[0]-0.0000001,g2=G2?Math.min(I2.d,F2-y+(B2?G2[0]:T2)):I2.d;if(B2){let f2=o(M2,I2,(F2-M2.d)/(I2.d-M2.d)),y2=o(M2,I2,(g2-M2.d)/(I2.d-M2.d)),r2=[[f2,-1],[f2,1],[y2,1],[y2,-1]].map(([R2,N1])=>{let x2=x(R2,m+N1*u/2,null);return x2[1]+=X2,x2});Z2(q,...r2,_2,V2)}F2=g2}}}function g(q,k,m,u,e){let X2=new J1.Vector3(...k),V2=new J1.Vector3(...m),G2=V2.clone().sub(X2).normalize(),_2=new J1.Vector3().crossVectors(G2,Math.abs(G2.y)>0.9?new J1.Vector3(1,0,0):new J1.Vector3(0,1,0)).normalize().multiplyScalar(u/2),L2=new J1.Vector3().crossVectors(G2,_2).normalize().multiplyScalar(u/2),M2=(y)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([B2,g2])=>y.clone().addScaledVector(_2,B2).addScaledVector(L2,g2).toArray()),I2=M2(X2),F2=M2(V2),T2=c1(e);for(let y=0;y<4;y++)Z2(q,I2[y],I2[(y+1)%4],F2[(y+1)%4],F2[y],T2);Z2(q,...F2,T2)}let v=new DataView(p);for(let q=0;q<v.byteLength;q+=14){let k=v.getUint16(q+12,!0),m=[0,4,8].map((u)=>a(v.getInt16(q+u,!0)/16,v.getInt16(q+u+2,!0)/16,0.032));n(Y,...m,c1(k===1?i0:k===4?"#a09b90":B6),k)}let f=new DataView(R);for(let q=0;q<f.byteLength;q+=40){if(f.getUint8(q+39))continue;let k=[0,12,24].map((m)=>[0,4,8].map((u)=>f.getFloat32(q+m+u,!0)));n(Y,...k,[36,37,38].map((m)=>f.getUint8(q+m)/255))}function W2(q,k){let m=1;while(m<q.length-1&&q[m].d<k)m++;let u=q[m-1],e=q[m];return o(u,e,J1.MathUtils.clamp((k-u.d)/(e.d-u.d),0,1))}function Q2(q,k,m=0){let u=D3[q];O(Y,k,m,u.width,u.color||_8,u.lift??0.158,0,u.pattern)}function N2(q,k,m){for(let[u,e]of o0(z(q,1),W2,k,m))O(Y,z(u,1),0,e,"#dedbcc",0.162)}function Y2(q,k,m){let u=J1.ShapeUtils.triangulateShape(q.map(([e,X2])=>new J1.Vector2(e,X2)),[]);for(let e of u)n(Y,...e.map((X2)=>a(...q[X2],m)),c1(k))}let P2=Z.sections,q2=(q)=>Z.openings.some(([k,m])=>q>=k&&q<=m);function C2(q,k,m){return a(q,k,m)}function D2(q,k){if(k<P2[0][0]||k>P2.at(-1)[0])return!1;let m=Math.min(P2.length-1,Math.round((k-P2[0][0])/2));return q>=P2[m][1]-0.45&&q<=P2[m][3]+0.45}function w(q,k){let m=q.findIndex((V2)=>V2[0]>=k);if(m<=0)return m===0?q[0]:q.at(-1);let u=q[m-1],e=q[m],X2=(k-u[0])/(e[0]-u[0]);return u.map((V2,G2)=>V2+(e[G2]-V2)*X2)}let k2=Z.junction.verges;for(let q=1;q<P2.length;q++){let[k,m,,u]=P2[q-1],[e,X2,,V2]=P2[q];if(k<k2[0][0]||e>k2.at(-1)[0]||q2((k+e)/2))continue;let[,G2,_2]=w(k2,k),[,L2,M2]=w(k2,e);for(let[I2,F2,T2,y]of[[G2,m,X2,L2],[u,_2,M2,V2]])Z2(Y,a(I2,k,0.052),a(F2,k,0.052),a(T2,e,0.052),a(y,e,0.052),c1("#9a958b"),2)}for(let q of Z.sides){let k=z(q.points,1.7),m=q.kind==="footway",u=q.kind==="cycleway";O(Y,k,0,m?2.45:u?3.1:4.4,m?"#9c968c":u?"#878883":i0,0.067,m?2:1)}for(let q=1;q<P2.length;q++){let[k,m,u,e]=P2[q-1],[X2,V2,G2,_2]=P2[q],L2=(M2,I2,F2,T2,y,B2,g2)=>{let f2=Math.max(1,Math.ceil(Math.max(Math.abs(I2-M2),Math.abs(F2-T2))/2));for(let y2=0;y2<f2;y2++){let r2=y2/f2,R2=(y2+1)/f2;Z2(Y,C2(M2+(I2-M2)*r2,k,y),C2(M2+(I2-M2)*R2,k,y),C2(T2+(F2-T2)*R2,X2,y),C2(T2+(F2-T2)*r2,X2,y),c1(B2),g2)}};if(L2(m,u,G2,V2,0.09,"#767875",1),L2(u,e,_2,G2,0.09,"#777975",1),!q2((k+X2)/2))L2(u-0.22,u+0.22,G2+0.22,G2-0.22,0.16,"#c2baa1",0),L2(m-0.16,m+0.1,V2+0.1,V2-0.16,0.12,"#a8a596",0),L2(e-0.1,e+0.16,_2+0.16,_2-0.1,0.12,"#a8a596",0);if(q%28===0&&!q2(k))for(let[M2,I2]of[[(m+u)/2,1],[(u+e)/2,-1]]){let F2=(y,B2)=>a(M2+B2,k+I2*y,0.18),T2=c1("#afd6d9");Z2(W,F2(-1.9,-0.18),F2(-1.9,0.18),F2(0.3,0.18),F2(0.3,-0.18),T2),n(W,F2(0.3,-0.72),F2(0.3,0.72),F2(2,0),T2)}}for(let q of Z.markings)if(q.type==="crosswalk")N2(q.points,q.depth,q.axis);else if(q.type==="arrow")Y2(f3(q),_8,0.16);else Q2(q.type,z(q.points,1.4));let c2={profile:z,atDistance:W2,flat:a,crossing:N2,polygon:Y2,link:(q,k,m,u)=>O(Y,z(q,1.8),0,k,m,0.068,u),stroke:(q,k)=>Q2(q,z(k,1.4)),beam:(q,k,m,u)=>g(Y,q,k,m,u),quad:(q,k,m,u,e)=>Z2(Y,q,k,m,u,c1(e)),band:(q,k,m,u,e,X2,V2)=>{let G2=Math.max(1,Math.ceil(Math.max(Math.hypot(k[0]-q[0],k[1]-q[1]),Math.hypot(m[0]-u[0],m[1]-u[1]))/2)),_2=(L2,M2,I2)=>a(L2[0]+(M2[0]-L2[0])*I2/G2,L2[1]+(M2[1]-L2[1])*I2/G2,X2);for(let L2=0;L2<G2;L2++)Z2(Y,_2(q,k,L2),_2(q,k,L2+1),_2(u,m,L2+1),_2(u,m,L2),c1(e),V2)},guideArrow:(q,k)=>{let m=f3({center:q,direction:k,length:3.6,movement:"through"}),u=J1.ShapeUtils.triangulateShape(m.map(([e,X2])=>new J1.Vector2(e,X2)),[]);for(let e of u)n(W,...e.map((X2)=>a(...m[X2],0.18)),c1("#afd6d9"))}};l0(_.citySections,c2),n0(_.campusStreets,c2);function p2(q,k){return _.citySections.some((m)=>{let[u,e]=m.axis==="x"?[q,k]:[k,q];if(u<m.sections[0][0]||u>m.sections.at(-1)[0])return!1;let[,X2,,,V2]=w(m.sections,u);return e>=X2-1&&e<=V2+1&&m.crossingStations.some((G2)=>Math.abs(G2-u)<9)})}for(let{p:q,axis:k,width:m}of _.crossings){let[u,e]=q,[X2,V2]=k,G2=-V2,_2=X2;if(D2(u,e)||p2(u,e))continue;N2([[u-G2*m/2,e-_2*m/2],[u+G2*m/2,e+_2*m/2]],3.3)}for(let q of _.imagePaint.filter((k)=>!D2(...k.points[0])))O(Y,z(q.points),0,q.width,q.color,0.121);for(let[,q]of _.curbs){let k=z(q,1);for(let m=1;m<k.length;m++){let u=k[m-1],e=k[m];g(Y,[u.x,N(u.x,u.z)+0.12,u.z],[e.x,N(e.x,e.z)+0.12,e.z],0.145,"#bab6a6")}}let i2=[];for(let{p:q,axis:k,width:m}of _.signals){if(i2.some((L2)=>Math.hypot(L2[0]-q[0],L2[1]-q[1])<9))continue;i2.push(q);let[u,e]=k,X2=q[1]+u*(m/2+0.8),V2=q[0]-e*(m/2+0.8);if(D2(...q)){let[,L2,,M2]=w(P2,X2);V2=e>0?L2-0.7:M2+0.7}let G2=N(V2,X2);g(Y,[V2,G2,X2],[V2,G2+4.5,X2],0.14,U3);let _2=[V2+e*2.8,G2+4.35,X2-u*2.8];g(Y,[V2,G2+4.35,X2],_2,0.13,U3),g(Y,[_2[0],_2[1]-0.72,_2[2]],_2,0.3,"#404845");for(let L2=0;L2<3;L2++){let M2=[_2[0]-u*0.17,_2[1]-0.13-0.23*L2,_2[2]-e*0.17];g(Y,M2,[M2[0]-u*0.05,M2[1],M2[2]-e*0.05],0.13,["#ad7465","#a79764","#688b75"][L2])}}let a2=new Map,m2=(q)=>q.join(",");for(let q of _.bridges.filter((k)=>k.part==="span")){let k=Math.max(...q.points.map(([m,u])=>N(m,u)))+5.15;for(let m of q.points)a2.set(m2(m),k)}for(let q of _.bridges){let k=q.part==="stairs",m=q.points,u=z(m,k?0.38:1.4);if(!u.length)continue;let e=u.at(-1).d,X2=a2.get(m2(m[0]))??N(...m[0])+5.15,V2=N(...m.at(-1))+0.1,G2=Math.max(1,Math.round((X2-V2)/0.155)),_2=(M2)=>k?X2+(V2-X2)*Math.round(M2/e*G2)/G2:X2,L2=-10;for(let M2=0;M2<u.length;M2++){let I2=u[M2],F2=_2(I2.d);if(M2){let T2=u[M2-1],y=_2(T2.d),B2=c1("#aea99b"),g2=q.width/2,f2=x(T2,-g2,y),y2=x(T2,g2,y),r2=x(I2,g2,y),R2=x(I2,-g2,y);if(Z2(Y,f2,y2,r2,R2,B2),k&&y!==F2)Z2(Y,R2,r2,x(I2,g2,F2),x(I2,-g2,F2),c1("#877f70"));for(let N1 of[-1,1]){let x2=N1*g2;Z2(Y,x(T2,x2,y),x(I2,x2,y),x(I2,x2,F2-0.38),x(T2,x2,y-0.38),c1("#837d70"));for(let h1 of[0.52,1.08])g(Y,x(T2,x2,y+h1),x(I2,x2,F2+h1),0.078,U3)}}if(I2.d-L2>=2.05||M2===u.length-1){for(let T2 of[-1,1])g(Y,x(I2,T2*q.width/2,F2),x(I2,T2*q.width/2,F2+1.08),0.086,U3);L2=I2.d}}if(!k)for(let M2 of[u[0],u.at(-1)])g(Y,[M2.x,N(M2.x,M2.z),M2.z],[M2.x,X2-0.38,M2.z],0.6,"#959184")}for(let[q,k]of _.sportsPaint)O(B,z(k,1.65),0,q,_8,0.082);for(let[q,k,m,u]of _.goals){let e=N((q[0]+k[0])/2,(q[1]+k[1])/2)+0.055,X2=(V2,G2,_2=0)=>[V2[0]-m[0]*_2,e+G2,V2[1]-m[1]*_2];for(let V2 of[q,k])g(B,X2(V2,0),X2(V2,u),0.1,_8),g(B,X2(V2,u),X2(V2,u*0.77,1.1),0.07,_8),g(B,X2(V2,u*0.77,1.1),X2(V2,0,1.5),0.07,_8);g(B,X2(q,u),X2(k,u),0.1,_8),g(B,X2(q,u*0.77,1.1),X2(k,u*0.77,1.1),0.07,_8)}let n2=new Map;for(let q of V.values()){if(!n2.has(q.group))n2.set(q.group,[]);n2.get(q.group).push({position:q.p,tint:q.c,surface:q.k})}for(let[q,k]of n2)$2.push(W3(q,G,k,{position:3,tint:3,surface:1}));for(let q of $2)q.setWide(t);V.clear(),X()}return h}import*as x8 from"three";function a0($,J,X,H,_,Z,I){let Q=window.CAMPUS,U=[],N=new x8.Vector3,Y=null;function B(R){if(!I||R.button>0)return;Y={id:R.currentTarget.dataset.id,x:R.clientX,y:R.clientY,pointer:R.pointerId},I.dispatchEvent(new PointerEvent("pointerdown",R)),R.preventDefault()}addEventListener("pointerup",(R)=>{if(!Y||R.pointerId!==Y.pointer)return;let{id:n,x:a,y:Z2}=Y;if(Y=null,n&&Math.hypot(R.clientX-a,R.clientY-Z2)<6)setTimeout(()=>_(n))},!0),addEventListener("pointercancel",()=>{Y=null});let W=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(R){let n=J.get(R.id);if(n){let Z2=R.campus==="thu"&&R.point;return new x8.Vector3(Z2?Z2[0]:n.origin[0],n.bounds[4]+1.3,Z2?Z2[1]:n.origin[2])}let a=R.point;if(!a){let Z2=(R.x-Q.screenOrigin[0])/2.1213203436,G=(R.y-Q.screenOrigin[1])/1.0606601718;a=[(Z2+G)/2,(G-Z2)/2]}return new x8.Vector3(a[0],H.height(...a)+0.5,a[1])}let M={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},A=Object.fromEntries(Object.entries(M).filter(([,R])=>R)),F=new Map;for(let R of $.values()){let n=V(R);if(!Number.isFinite(n.x)||!Number.isFinite(n.z))continue;let a=W.indexOf(R.district);F.set(R.id,{id:R.id,name:R.name,short:A[R.id],district:R.district,pt:n,rank:X.has(R.id)||R.major?-1:a<0?6:a,known:!["未命名","待核","未核名","地图单体"].some((Z2)=>R.name.includes(Z2)),source:R.source,title:[R.name,...R.aliases||[]].join(" · ")})}let S=new Map,P=new Map,D=(R,n)=>Math.floor(R/30)+","+Math.floor(n/30);for(let R of F.values()){let n=D(R.pt.x,R.pt.z);if(!P.has(n))P.set(n,[]);P.get(n).push(R)}for(let R of F.values()){let n=Math.floor(R.pt.x/30),a=Math.floor(R.pt.z/30);for(let Z2=-1;Z2<=1;Z2++)for(let G=-1;G<=1;G++)for(let z of P.get(n+Z2+","+(a+G))||[]){if(z===R||R.name.length<2||z.name.length<2||!(R.name.includes(z.name)||z.name.includes(R.name)))continue;if((R.pt.x-z.pt.x)**2+(R.pt.z-z.pt.z)**2>900)continue;if(!S.has(R.id))S.set(R.id,[]);S.get(R.id).push(z.id)}}let C=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],E=[...F.values()].sort((R,n)=>R.rank-n.rank),T=C.map(([R,n])=>F.has(R)?{...F.get(R),name:n||F.get(R).name,priority:!0}:null).filter(Boolean),j=new Set(T.map((R)=>R.id)),J2=E.filter((R)=>$.get(R.id)?.major&&!j.has(R.id)),$2=420,t={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},l=[...F.values()].filter((R)=>R.known&&((R.id in M)||(R.district in t))&&!j.has(R.id)&&R.name.length>=2&&R.name.length<=12).map((R)=>({...R,weight:R.id in M?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(R.name)?0.8:t[R.district]})),h=H.info.labels.map(([R,n,a])=>({pt:new x8.Vector3(R,a-H.info.datum+0.12,n),n:a,name:a+" m"})),r=H.info.laser.map(([R,n,a,Z2,G,z,x])=>({pt:new x8.Vector3(R,H.height(R,n)+0.3,n),name:a.toFixed(2)+" m · "+Z2,title:G+" · "+z+" · "+x}));function p(R,n,a,Z2,G){let{clientWidth:z,clientHeight:x}=n,o=G.density==="major",O=[],g=new Set,v=new Set,f=0,W2=z<600?12:28,Q2=z<600?42:55;function N2(w,k2,c2=!1){if(!w)return;if(N.copy(w.pt),G.flat&&k2==="name")N.y=H.height(N.x,N.z)+0.5;if(N.project(R),N.z<-1||N.z>1||Math.abs(N.x)>1||N.y<-1||!c2&&N.y>1)return;let p2=k2==="minor";if(p2)k2="name";let i2=(N.x+1)*z/2,a2=c2?Math.max(40,(1-N.y)*x/2):(1-N.y)*x/2,m2=(w.name.length*(p2?10.5:k2==="name"||k2==="zone"?12:6.5)+(p2?12:16))/2;if(i2<m2||i2>z-m2||a2<23||a2>x-8)return;if(!c2&&o&&k2==="name"&&(a2<Math.min(80,x*0.16)||a2>x-Math.min(95,x*0.12)))return;let n2=p2?6:o?W2:4,q=p2?26:o?Q2:25;if(!c2&&(g.has(w.name)||S.get(w.id)?.some((V2)=>v.has(V2))||O.some(([V2,G2,_2])=>Math.abs(V2-i2)<_2+m2+n2&&Math.abs(G2-a2)<q)))return;let k=U[f];if(!k)k=document.createElement("button"),k.type="button",k.onpointerdown=B,k.onclick=(V2)=>{if((!I||V2.detail===0)&&k.dataset.id)_(k.dataset.id)},U.push(k),Z.append(k);if(f++,k.hidden)k.hidden=!1;let m=k2==="name"?"marker"+(w.id===Z2?" selected":p2?" minor":""):"height-label "+k2;if(k.className!==m)k.className=m;if(k.textContent!==w.name)k.textContent=w.name;let u=w.title||w.name,e=w.id||"",X2=k2==="name"?0:-1;if(k.title!==u)k.title=u;if(k.dataset.id!==e)k.dataset.id=e;if(k.tabIndex!==X2)k.tabIndex=X2;if(k.style.translate=Math.round(i2)+"px "+Math.round(a2)+"px",O.push([i2,a2,m2]),k2==="name"){if(g.add(w.name),w.id)v.add(w.id)}}let Y2=G.density!=="none";if(Y2&&G.zones)for(let w of G.zones)N2(w,"zone");if(Y2){let w=F.get(Z2),k2=G.focusPin?.id===Z2?G.focusPin.pt:null,c2=w&&G.top?.(Z2);N2(w&&k2?{...w,pt:k2}:w&&c2>w.pt.y-1.3?{...w,pt:w.pt.clone().setY(c2+1.3)}:w,"name",!0)}if(G.laser)for(let w of r)N2(w,"laser");if(G.contours){for(let w of h)if(w.n%G.interval===0)N2(w,"contour")}let P2=J.get(Z2)?.bounds||$.get(Z2)?.bounds,q2=P2?(w)=>w.x>P2[0]-4&&w.x<P2[3]+4&&w.z>P2[2]-4&&w.z<P2[5]+4:()=>!1,C2=E;if(G.density==="major"){for(let w of J2)N.copy(w.pt).project(R),w.distance=N.x**2+N.y**2;C2=[...T,...J2.sort((w,k2)=>w.distance-k2.distance)]}let D2=Math.max(4,Math.min(10,Math.round(z*x/60000)+1));if(Y2)for(let w of C2){if(G.density==="major"&&g.size>=D2)break;if(!w.known||w.id===Z2||q2(w.pt)||!w.priority&&(a>680&&w.rank>4||a>350&&w.rank>7))continue;N2(w,"name")}if(Y2&&G.density==="major"&&a<$2){let w=a*1.3,k2=G.center?.x??0,c2=G.center?.z??0,p2=[];for(let m2 of l){if(a>260&&m2.weight>0.3||Math.abs(m2.pt.x-k2)>w||Math.abs(m2.pt.z-c2)>w||v.has(m2.id)||m2.id===Z2||q2(m2.pt))continue;if(N.copy(m2.pt).project(R),Math.abs(N.x)>0.92||Math.abs(N.y)>0.92)continue;p2.push([m2.weight+Math.hypot(N.x,N.y*0.8),m2])}p2.sort((m2,n2)=>m2[0]-n2[0]);let i2=z<600?5:9,a2=0;for(let[,m2]of p2){if(a2>=i2)break;let n2=f;if(N2(m2.short?{...m2,name:m2.short}:m2,"minor"),f>n2)a2++}}for(let w=f;w<U.length;w++)if(!U[w].hidden)U[w].hidden=!0}return{render:p,anchor:V}}import{Controls as W6,MOUSE as y8,Quaternion as t0,Spherical as e0,TOUCH as v8,Vector2 as e1,Vector3 as B8,Plane as N6,Ray as H6,MathUtils as V6}from"three";var $7={type:"change"},y3={type:"start"},Z7={type:"end"},G3=new H6,J7=new N6,D6=Math.cos(70*V6.DEG2RAD),_1=new B8,y1=2*Math.PI,Z1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},v3=0.000001;class h3 extends W6{constructor($,J=null){super($,J);if(this.state=Z1.NONE,this.enabled=!0,this.target=new B8,this.cursor=new B8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:y8.ROTATE,MIDDLE:y8.DOLLY,RIGHT:y8.PAN},this.touches={ONE:v8.ROTATE,TWO:v8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new B8,this._lastQuaternion=new t0,this._lastTargetPosition=new B8,this._quat=new t0().setFromUnitVectors($.up,new B8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new e0,this._sphericalDelta=new e0,this._scale=1,this._panOffset=new B8,this._rotateStart=new e1,this._rotateEnd=new e1,this._rotateDelta=new e1,this._panStart=new e1,this._panEnd=new e1,this._panDelta=new e1,this._dollyStart=new e1,this._dollyEnd=new e1,this._dollyDelta=new e1,this._dollyDirection=new B8,this._mouse=new e1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=G6.bind(this),this._onPointerDown=U6.bind(this),this._onPointerUp=M6.bind(this),this._onContextMenu=O6.bind(this),this._onMouseWheel=F6.bind(this),this._onKeyDown=P6.bind(this),this._onTouchStart=A6.bind(this),this._onTouchMove=E6.bind(this),this._onMouseDown=I6.bind(this),this._onMouseMove=_6.bind(this),this._interceptControlDown=L6.bind(this),this._interceptControlUp=R6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent($7),this.update(),this.state=Z1.NONE}update($=null){let J=this.object.position;if(_1.copy(J).sub(this.target),_1.applyQuaternion(this._quat),this._spherical.setFromVector3(_1),this.autoRotate&&this.state===Z1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,H=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(H)){if(X<-Math.PI)X+=y1;else if(X>Math.PI)X-=y1;if(H<-Math.PI)H+=y1;else if(H>Math.PI)H-=y1;if(X<=H)this._spherical.theta=Math.max(X,Math.min(H,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+H)/2?Math.max(X,this._spherical.theta):Math.min(H,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let _=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let Z=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),_=Z!=this._spherical.radius}if(_1.setFromSpherical(this._spherical),_1.applyQuaternion(this._quatInverse),J.copy(this.target).add(_1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let Z=null;if(this.object.isPerspectiveCamera){let I=_1.length();Z=this._clampDistance(I*this._scale);let Q=I-Z;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),_=!!Q}else if(this.object.isOrthographicCamera){let I=new B8(this._mouse.x,this._mouse.y,0);I.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),_=Q!==this.object.zoom;let U=new B8(this._mouse.x,this._mouse.y,0);U.unproject(this.object),this.object.position.sub(U).add(I),this.object.updateMatrixWorld(),Z=_1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(Z!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(Z).add(this.object.position);else if(G3.origin.copy(this.object.position),G3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(G3.direction))<D6)this.object.lookAt(this.target);else J7.setFromNormalAndCoplanarPoint(this.object.up,this.target),G3.intersectPlane(J7,this.target)}else if(this.object.isOrthographicCamera){let Z=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),Z!==this.object.zoom)this.object.updateProjectionMatrix(),_=!0}if(this._scale=1,this._performCursorZoom=!1,_||this._lastPosition.distanceToSquared(this.object.position)>v3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>v3||this._lastTargetPosition.distanceToSquared(this.target)>v3)return this.dispatchEvent($7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return y1/60*this.autoRotateSpeed*$;else return y1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){_1.setFromMatrixColumn(J,0),_1.multiplyScalar(-$),this._panOffset.add(_1)}_panUp($,J){if(this.screenSpacePanning===!0)_1.setFromMatrixColumn(J,1);else _1.setFromMatrixColumn(J,0),_1.crossVectors(this.object.up,_1);_1.multiplyScalar($),this._panOffset.add(_1)}_pan($,J){let X=this.domElement;if(this.object.isPerspectiveCamera){let H=this.object.position;_1.copy(H).sub(this.target);let _=_1.length();_*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*_/X.clientHeight,this.object.matrix),this._panUp(2*J*_/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),H=$-X.left,_=J-X.top,Z=X.width,I=X.height;this._mouse.x=H/Z*2-1,this._mouse.y=-(_/I)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(y1*this._rotateDelta.x/J.clientHeight),this._rotateUp(y1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(y1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-y1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(y1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-y1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),H=0.5*($.pageY+J.y);this._rotateStart.set(X,H)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),H=0.5*($.pageY+J.y);this._panStart.set(X,H)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,H=$.pageY-J.y,_=Math.sqrt(X*X+H*H);this._dollyStart.set(0,_)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),H=0.5*($.pageX+X.x),_=0.5*($.pageY+X.y);this._rotateEnd.set(H,_)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(y1*this._rotateDelta.x/J.clientHeight),this._rotateUp(y1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),X=0.5*($.pageX+J.x),H=0.5*($.pageY+J.y);this._panEnd.set(X,H)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),X=$.pageX-J.x,H=$.pageY-J.y,_=Math.sqrt(X*X+H*H);this._dollyEnd.set(0,_),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let Z=($.pageX+J.x)*0.5,I=($.pageY+J.y)*0.5;this._updateZoomParameters(Z,I)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new e1,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function U6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function G6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function M6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Z7),this.state=Z1.NONE;break;case 1:let J=this._pointers[0],X=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:X.x,pageY:X.y});break}}function I6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case y8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=Z1.DOLLY;break;case y8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=Z1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=Z1.ROTATE}break;case y8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=Z1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=Z1.PAN}break;default:this.state=Z1.NONE}if(this.state!==Z1.NONE)this.dispatchEvent(y3)}function _6($){switch(this.state){case Z1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case Z1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case Z1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function F6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==Z1.NONE)return;$.preventDefault(),this.dispatchEvent(y3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(Z7)}function P6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function A6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case v8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=Z1.TOUCH_ROTATE;break;case v8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=Z1.TOUCH_PAN;break;default:this.state=Z1.NONE}break;case 2:switch(this.touches.TWO){case v8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=Z1.TOUCH_DOLLY_PAN;break;case v8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=Z1.TOUCH_DOLLY_ROTATE;break;default:this.state=Z1.NONE}break;default:this.state=Z1.NONE}if(this.state!==Z1.NONE)this.dispatchEvent(y3)}function E6($){switch(this._trackPointer($),this.state){case Z1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case Z1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case Z1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case Z1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=Z1.NONE}}function O6($){if(this.enabled===!1)return;$.preventDefault()}function L6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function R6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as U2 from"three";import*as j1 from"three";var u3=null;function K7($){u3=$}function R8($,J){if(!u3){J();return}let X=!1,H=()=>{if(!X)X=!0,J()};u3($).then(H,H)}var i1=-1;function X7($,J,X,H,_){let Z=!1,I=null,Q=0,U=new j1.Box3;for(let N of J.models)if(N.signs)U.expandByPoint(new j1.Vector3(...N.bounds.slice(0,3))),U.expandByPoint(new j1.Vector3(...N.bounds.slice(3)));return function(Y){let B=J.signTexture;if(!B||I||Z||Date.now()<Q||!Y.intersectsBox(U))return;Z=!0,E1(X+B.file+"?v="+J.geometryRevision,{priority:"low"}).then((W)=>{W.anisotropy=8;let V=[],M=[];for(let S of J.models){let P=S.signs;if(!P)continue;for(let D=0;D<P.length;D+=5){for(let C=0;C<3;C++)V.push(S.origin[C]+P[D+C]/64);M.push(P[D+3]/(16*B.size[0]),P[D+4]/(16*B.size[1]))}}let A=new j1.BufferGeometry;A.setAttribute("position",new j1.Float32BufferAttribute(V,3)),A.setAttribute("uv",new j1.Float32BufferAttribute(M,2));let F=new j1.ShaderMaterial({uniforms:{...H,lettering:{value:W}},side:j1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${A1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});I=new j1.Mesh(A,F),R8(I,()=>{$.add(I),_()})},()=>{Z=!1,Q=Date.now()+5000})}}function Y7($,J,X,H,_){let Z=null,I=null,Q=null,U,N=[],Y=new Map;function B(M){for(let A of M)H(A)}function W(){clearTimeout(U),Q?.terminate(),Q=null,B(N),N=[]}function V(M){if(M!==null&&Date.now()<(Y.get(M)||0))M=null;if(M===I)return;if(W(),I=M,Z)B(Z.meshes),Z=null;if(M===null)return;U=setTimeout(()=>{let A=$[M],F=A.parts,S=0;Q=new Worker("orbit-worker.js");let P=()=>{Y.set(M,Date.now()+30000),W(),I=null,_()};function D(){let[C,E]=F[S];Q.postMessage({key:M,url:"art/3d/parts/"+A.file+"-"+C+".bin.gz"+J,groups:[[{index:M,origin:A.origin,offset:0,count:E,retint:A.retint}]]})}Q.onerror=P,Q.onmessage=({data:C})=>{if(C.error){P();return}if(C.batch){let E=X(C.batch);E.visible=!1,N.push(E)}if(C.done&&++S===F.length){Z={index:M,meshes:N},N=[],Q.terminate(),Q=null;for(let E of Z.meshes)E.visible=!0;_()}else if(C.done)D()},D()},180)}return{update:V,showing:(M)=>Z?.index===M,requested:()=>I,meshes:()=>Z?.meshes||[]}}import*as s1 from"three";var Q7={},p3=6,B7=14;function M3(){return 0}function W7($){let J=(X)=>{let H=M3(X)>0;if(H==="FACADES"in $.defines)return;if(H)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(o2.tier),O1(J)}function C6($,J){let X=Q7[J.includes("tsinghua")?"thu":"pku"]||{},H=new Float32Array($.length*p3*4);for(let[Z,I]of $.entries()){let Q=X[I.id];if(!Q)continue;let U=Z*p3*4,N=Q.ent||[],Y=N[0]||[0,0,-1,0],B=N[1]||[0,0,-1,0];H.set([I.bounds[1],Q.fh,Q.g,Q.st],U),H.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],U+4),H.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],U+8),H.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],U+12),H.set([Q.pz,Y[0],Y[1],Y[2]*8+Y[3]],U+16);let W=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;H.set([B[0],B[1],B[2]*8+B[3],W],U+20)}let _=new s1.DataTexture(H,p3,$.length,s1.RGBAFormat,s1.FloatType);return _.needsUpdate=!0,_}function N7($,J){let X={facadeTex:{value:C6($,J)},facadeLevel:{value:M3(o2.tier)}};return O1((H)=>{X.facadeLevel.value=M3(H)}),X}var H7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,V7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${B7}.)return f;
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
}`;function D7($,J,X){let _=(Q7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!_||!_.ent||M3(o2.tier)===0)return null;let Z=[],I=[],Q=[0.8,0.79,0.76],U=[0.7,0.69,0.66];function N(B,W,V,M,A,F,S){let P=[[B,W,V],[M,W,V],[M,A,V],[B,A,V],[B,W,F],[M,W,F],[M,A,F],[B,A,F]],D=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[C,E,T,j]of D)for(let J2 of[C,E,T,C,T,j])Z.push(...P[J2]),I.push(S[0]*255,S[1]*255,S[2]*255,B7)}for(let[B,W,V,M]of _.ent){let j=function(J2,$2,t,l,h,r,p){let R=[B+S*J2+A*t,B+S*$2+A*t,B+S*$2+A*l,B+S*J2+A*l],n=[W+P*J2+F*t,W+P*$2+F*t,W+P*$2+F*l,W+P*J2+F*l];N(Math.min(...R),h,Math.min(...n),Math.max(...R),r,Math.max(...n),p)},A=V===0?1:V===1?-1:0,F=V===3?1:V===4?-1:0,S=F,P=-A,D=$.bounds[1],C=M/2+0.7,E=M>3?2.2:1.6,T=Math.min(_.g-0.25,3.05);if(j(-C,C,-0.4,E,D+T-0.22,D+T,Q),M>3)j(-C+0.15,-C+0.4,E-0.35,E-0.1,D,D+T-0.22,U),j(C-0.4,C-0.15,E-0.35,E-0.1,D,D+T-0.22,U);for(let J2=0;J2<3;J2++)j(-C+0.2-J2*0.12,C-0.2+J2*0.12,-0.3,0.5+(J2+1)*0.32,D-0.02,D+0.38-J2*0.12,U)}let Y=new s1.BufferGeometry;return Y.setAttribute("position",new s1.BufferAttribute(new Float32Array(Z),3)),Y.setAttribute("tint",new s1.BufferAttribute(new Uint8Array(I),4,!0)),Y.setAttribute("owner",new s1.BufferAttribute(new Uint16Array(Z.length/3).fill(J),1)),Y.computeBoundingSphere(),Y.computeBoundingBox(),Y}import*as r1 from"three";function U7($,J){let X=1/0,H=1/0,_=1/0,Z=-1/0,I=-1/0,Q=-1/0;for(let U=0;U<J.length;U+=3){let N=J[U],Y=J[U+1],B=J[U+2];if(N<X)X=N;if(N>Z)Z=N;if(Y<H)H=Y;if(Y>I)I=Y;if(B<_)_=B;if(B>Q)Q=B}if(!(X<=Z)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new r1.Box3(new r1.Vector3(X,H,_),new r1.Vector3(Z,I,Q)),$.boundingSphere=new r1.Sphere(new r1.Vector3((X+Z)/2,(H+I)/2,(_+Q)/2),Math.hypot(Z-X,I-H,Q-_)/2)}function G7($){let J=1/0,X=1/0,H=1/0,_=-1/0,Z=-1/0,I=-1/0;for(let Q=0;Q<$.length;Q+=3){let U=$[Q],N=$[Q+1],Y=$[Q+2];if(U<J)J=U;if(U>_)_=U;if(N<X)X=N;if(N>Z)Z=N;if(Y<H)H=Y;if(Y>I)I=Y}return J<=_?new r1.Box3(new r1.Vector3(J,X,H),new r1.Vector3(_,Z,I)):new r1.Box3}import*as z2 from"three";var M7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as j2 from"three";var q6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],S6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],j6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],z6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class m3 extends Error{}var t8=null;function k6(){if(t8)return t8;let $=globalThis.CanvasRenderingContext2D?.prototype||{};t8=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=t8.prototype;for(let X of j6)if(X in $)J[X]=function(...H){this.ops.push(1,X,H)};for(let X of q6)if(X in $)J[X]=function(...H){if(this.ops.push(1,X,H),this.mirror[X](...H),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of S6)if(X in $)J[X]=function(...H){return this.real[X](...H)};for(let X of z6)if(X in $)Object.defineProperty(J,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(H){this.state[X]=H,this.ops.push(0,X,H)}});for(let X of Object.getOwnPropertyNames($))if(!(X in J)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")J[X]=()=>{throw new m3(X)};return t8}var I3=null;function I7($,J,X){let H=k6();if(!I3){let Z=document.createElement("canvas");Z.width=Z.height=1,I3=Z.getContext("2d")}I3.setTransform($.getTransform());let _=new H($);_.mirror=I3;try{J(_,...X)}catch(Z){if(Z instanceof m3)return null;throw Z}return _.ops}function _7($,J,X,H){let _=X;while(_<J.length){let Z=Math.min(J.length,_+1536);for(;_<Z;_+=3)if(J[_]===0)$[J[_+1]]=J[_+2];else $[J[_+1]](...J[_+2]);if(performance.now()>=H)break}return _}var T8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-cvjhjrjx.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-wf6v6wc5.js")},{id:"pku-boya",view:{azimuth:-45},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-s168ddar.js")},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-dj4hqk40.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[74,762],radius:212,load:()=>import("./haidian-road-hk2902e9.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:90,extent:150},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-6kbfe573.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-fzbezfs0.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-4v8xhr1v.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-r85950rn.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-fqp3kzmy.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-eqk8jzyz.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-7rqqkn9z.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-2e65zqj0.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-cav9jsqv.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-6ctpzm2p.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-be2jq0jm.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90,tilt:21,front:[228,193]},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-zctws8jc.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-zyq2hekn.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-m6t7ha2d.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-b12nev0k.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-qnf5g167.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-rxc21w61.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-yddct7ck.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-yddct7ck.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-67dyjnbv.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-vy95w0be.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-xav29swb.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-efqj7dp0.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-2ybj7kj7.js")},{id:"pku-nongyuan",view:{azimuth:90},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-8g0mm7b9.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-fd7tvjnc.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-1wnd0sa5.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-7p2rcr3n.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-vs24r755.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-2zhpfa09.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-2vr286zd.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-9be09ebw.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-7875y8wb.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-7875y8wb.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-7875y8wb.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-bvngrkk4.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-80zhtx08.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-f49v3m1m.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-gknzycxk.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-m2ht6479.js")},{id:"thu-auditorium",view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-gahfx0b3.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-jtpgv67q.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-xtyzqtbp.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-yfxjsrpz.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-twqvgync.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-cgzzn9jy.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-h4q1z61n.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-vrsgt2wq.js")},{id:"thu-old-library",view:{azimuth:-125,front:[1223,-1297]},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-9zdbcgtw.js")},{id:"thu-new-xuetang",view:{azimuth:-90},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-h2arnnp9.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-feqftg0t.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-zwe63j4r.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-5k0302zj.js")},{id:"thu-guanchou",view:{azimuth:90},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-cc436v0t.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-1bm0jag9.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-t63d24mh.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-6srv91ds.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-k519h44c.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-4ag1d59q.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-4zns8484.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-43j2qse4.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-14r9wg2r.js")},{id:"thu-qingfenyuan",view:{azimuth:-90},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-55dfrsvt.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-hvx807ms.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-hvx807ms.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-hvx807ms.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:0},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-0qs0vqm7.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-af12q965.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-1wewwqqk.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-m9vcsvxr.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-mzk4rhbj.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-bnq8p5jr.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-bnq8p5jr.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-svypaq67.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-bzssg8ff.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-vwye0e8e.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-ctkpckak.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-s86apf29.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:62},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-5gc7ngwe.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-5xpwc29z.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-rb3g24ac.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-rkh7z5yx.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-36anekdr.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-nt5nztmx.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-wwwphzrh.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-y6wzjndv.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-3n0ntr5q.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-44b21t9n.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-svms0sab.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-gmtkmwz0.js")}],c3=[8000,20000,40000],F7=[[453.4,134.8,7]];function n3($){let J=T8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return J?{tilt:25,...J.view}:null}function d3($={}){let J={...E2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new j2.Vector3(...A7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new j2.Vector2($.flood?.strength??0,$.flood?.base??0)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)}},X={};if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;return new j2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??j2.FrontSide,defines:X,vertexShader:`
      varying vec3 world,vNormal,vColor;varying vec2 vUv;varying float vGlow;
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
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,fragmentShader:`
      ${A1}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount;uniform vec3 tintColor;uniform vec2 flood;
      varying vec3 world,vNormal,vColor;varying vec2 vUv;varying float vGlow;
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
          c+=flood.x*envDark*ink*vec3(1.,.70,.40)*exp(-rise/5.5)*(abs(n.y)<.5?1.:.35);
        }
        #endif
        c+=vGlow*envDark*vec3(.80,.56,.28);
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var l3=new WeakMap;function P7($){if(l3.has($))return l3.get($);let J=$.image,X=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),H=()=>[1,1,1,1];try{let _=document.createElement("canvas");_.width=_.height=X;let Z=_.getContext("2d",{willReadFrequently:!0});Z.drawImage(J,0,0,X,X);let I=Z.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let Y=0;Y<X;Y++)for(let B=0;B<X;B++)for(let W=0;W<4;W++){let V=((Y+1)*(X+1)+B+1)*4+W;Q[V]=I[(Y*X+B)*4+W]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let U=(Y,B,W,V,M)=>{let A=(W-Y)*(V-B);for(let F=0;F<4;F++)M[F]+=Q[(V*(X+1)+W)*4+F]-Q[(B*(X+1)+W)*4+F]-Q[(V*(X+1)+Y)*4+F]+Q[(B*(X+1)+Y)*4+F];return A},N=(Y,B)=>{if(B-Y>=1)return[[0,X]];let W=Y-Math.floor(Y),V=W+(B-Y),M=Math.floor(W*X),A=Math.max(M+1,Math.ceil(V*X));return A<=X?[[M,A]]:[[M,X],[0,A-X]]};H=(Y,B,W,V)=>{let M=[0,0,0,0],A=0;if($.flipY){let F=1-V;V=1-B,B=F}for(let[F,S]of N(Y,W))for(let[P,D]of N(B,V))A+=U(F,P,S,D,M);return M.map((F)=>F/Math.max(1,A))}}catch{}return l3.set($,H),H}function w6($,J){let X=[],H=[],_=[],Z=[];$.updateMatrixWorld(!0);let I=new j2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let U=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,N=Q.material.uniforms||{},Y=U.attributes.position,B=U.attributes.color,W=U.attributes.uv,V=N.hasMap?.value>0.5?N.map.value:null,M=V?P7(V):null,A=N.tintColor?.value||{x:1,y:1,z:1},F=N.glow?.value||0;for(let S=0;S+2<Y.count;S+=3){let P=[1,1,1,1];if(M&&W){let D=[W.getX(S),W.getX(S+1),W.getX(S+2)],C=[W.getY(S),W.getY(S+1),W.getY(S+2)];P=M(Math.min(...D),Math.min(...C),Math.max(...D)+0.0001,Math.max(...C)+0.0001)}for(let D=S;D<S+3;D++){I.fromBufferAttribute(Y,D).applyMatrix4(Q.matrixWorld),X.push(I.x,I.y,I.z);let C=B?B.getX(D):1,E=B?B.getY(D):1,T=B?B.getZ(D):1;H.push(C*A.x*P[0],E*A.y*P[1],T*A.z*P[2]),_.push(F*(1-P[3])),Z.push(J)}}}),{pos:X,col:H,glow:_,slots:Z}}function A7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function g6($,J){let X=[],H=0;for(let B of $){let W=B.geometry;if(W.index)W=W.toNonIndexed();if(B.matrix)W=W.clone().applyMatrix4(B.matrix);if(!W.attributes.normal)W.computeVertexNormals();let V=W.attributes.position.array,M=W.attributes.normal.array,A=W.attributes.uv?.array,F=V.length/3;if(B.uv){let[S,P,D,C]=B.uv,E=new Float32Array(F*2);for(let T=0;T<F;T++){let j=A?Math.min(1,Math.max(0,A[2*T])):0.5,J2=A?Math.min(1,Math.max(0,A[2*T+1])):0.5;E[2*T]=S+j*D,E[2*T+1]=P+(1-J2)*C}A=E}X.push({part:B,p:V,n:M,uv:A,count:F}),H+=F}let _=new Float32Array(H*3),Z=new Float32Array(H*3),I=new Float32Array(H*3),Q=new Float32Array(H*2),U=0;for(let{part:B,p:W,n:V,uv:M,count:A}of X){if(_.set(W,U*3),Z.set(V.length===W.length?V:V.subarray(0,W.length),U*3),B.colors)I.set(B.colors.length>A*3?B.colors.slice(0,A*3):B.colors,U*3);else{let[F,S,P]=A7(B.color??16777215);for(let D=U*3,C=(U+A)*3;D<C;D+=3)I[D]=F,I[D+1]=S,I[D+2]=P}if(M)Q.set(M.length>A*2?M.subarray(0,A*2):M,U*2);U+=A}let N=new j2.BufferGeometry;N.setAttribute("position",new j2.BufferAttribute(_,3)),N.setAttribute("normal",new j2.BufferAttribute(Z,3)),N.setAttribute("color",new j2.BufferAttribute(I,3)),N.setAttribute("uv",new j2.BufferAttribute(Q,2)),N.computeBoundingSphere(),N.computeBoundingBox();let Y=new j2.Mesh(N,J);return Y.layers.enable(2),Y}function b6($){let J=0;return $.traverse((X)=>{if(X.isMesh){let H=X.geometry;J+=(H.index?H.index.count:H.attributes.position.count)/3}}),J}function C8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let X=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let H of X){for(let _ of Object.keys(H.uniforms||{}))if(_==="map"&&H.uniforms.map.value)H.uniforms.map.value.dispose();H.dispose()}})}function E7($,J,X,H,_=()=>{}){let Z=0,I=()=>{clearTimeout(Z),Z=setTimeout(_,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},pick(){},top(){return null},dispose(){}};let Q=new j2.Group;Q.name="landmarks",$.add(Q);let U=new j2.Frustum,N=new j2.Matrix4,Y=[];for(let G of T8){let z=J.find((f)=>f.campus===G.campus);if(!z)continue;let x=G.replaces.map((f)=>z.models.find((W2)=>W2.id===f)).filter(Boolean);if(G.replaces.length&&!x.length)continue;let o=G.clip&&z.models.find((f)=>f.id===G.clip.model);if(G.clip&&!o)continue;if(o&&!x.length)x.push(o);let O=new j2.Box3;if(x.length&&!G.at)for(let f of x)O.expandByPoint(new j2.Vector3(...f.bounds.slice(0,3))),O.expandByPoint(new j2.Vector3(...f.bounds.slice(3)));else{let[f,W2]=G.at,Q2=X(f,W2),N2=G.radius;O.set(new j2.Vector3(f-N2,Q2-1,W2-N2),new j2.Vector3(f+N2,Q2+N2*1.5,W2+N2))}let g=x[0],v=g?{origin:g.origin,bounds:g.bounds,ground:g.bounds[1],center:{x:(g.bounds[0]+g.bounds[3])/2,z:(g.bounds[2]+g.bounds[5])/2},size:{x:g.bounds[3]-g.bounds[0],y:g.bounds[4]-g.bounds[1],z:g.bounds[5]-g.bounds[2]}}:{origin:[G.at[0],X(...G.at),G.at[1]],bounds:O.min.toArray().concat(O.max.toArray()),ground:X(...G.at),center:{x:G.at[0],z:G.at[1]},size:{x:G.radius*2,y:G.radius*1.5,z:G.radius*2}};Y.push({spec:G,region:z,anchor:v,box:O,size:O.getSize(new j2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:Y.length,baked:null})}let B=Math.max(1,Y.length),W=new Uint8Array(B).fill(255),V=new j2.DataTexture(W,B,1,j2.RedFormat,j2.UnsignedByteType);V.needsUpdate=!0;let M=d3({batch:!0,flat:!0,side:j2.DoubleSide,snow:0.8,wet:0.4,hidden:V,hiddenCount:B}),A=new Map,F=!1;function S(G,z){let x=z?255:0;if(W[G.slot]===x)return;W[G.slot]=x,V.needsUpdate=!0}function P(){F=!1;for(let[G,z]of A){if(!z.dirty)continue;z.dirty=!1;let x=Y.filter((Y2)=>Y2.spec.campus===G&&Y2.baked),o=x.reduce((Y2,P2)=>Y2+P2.baked.slots.length,0),O=new Float32Array(o*3),g=new Float32Array(o*3),v=new Float32Array(o),f=new Float32Array(o),W2=0;for(let Y2 of x)O.set(Y2.baked.pos,W2*3),g.set(Y2.baked.col,W2*3),v.set(Y2.baked.glow,W2),f.set(Y2.baked.slots,W2),W2+=Y2.baked.slots.length;let Q2=new j2.BufferGeometry;Q2.setAttribute("position",new j2.BufferAttribute(O,3)),Q2.setAttribute("color",new j2.BufferAttribute(g,3)),Q2.setAttribute("glowAmount",new j2.BufferAttribute(v,1)),Q2.setAttribute("slot",new j2.BufferAttribute(f,1)),Q2.setAttribute("normal",new j2.BufferAttribute(new Float32Array(o*3),3)),Q2.setAttribute("uv",new j2.BufferAttribute(new Float32Array(o*2),2));let N2=new j2.Box3;for(let Y2 of x)N2.union(Y2.baked.box);if(Q2.boundingBox=N2,Q2.boundingSphere=N2.isEmpty()?new j2.Sphere:N2.getBoundingSphere(new j2.Sphere),z.mesh)z.mesh.geometry.dispose(),z.mesh.geometry=Q2;else{z.mesh=new j2.Mesh(Q2,M),z.mesh.renderOrder=i1,z.mesh.layers.enable(2),z.mesh.userData.batch=G,z.mesh.frustumCulled=!0;let Y2=z.mesh;R8(Y2,()=>{Q.add(Y2),I(),H()})}}I(),H()}function D(G,z){G.baked=w6(z,G.slot),G.baked.box=G7(G.baked.pos),G.baked.textureSize=e2().textureSize,C8(z);let x=A.get(G.spec.campus)||{mesh:null,dirty:!1};if(A.set(G.spec.campus,x),x.dirty=!0,!F)F=!0,setTimeout(P,120)}function C(G,z,x=!1){let O=e2().textureSize,g=[];return{THREE:j2,detail:z,budget:c3[z],anchor:G.anchor,ground:X,textureSize:O,paints:g,material:G.spec.floodlit?(v)=>d3({flood:{strength:G.spec.floodlit,base:G.anchor.ground},...v}):d3,merge:g6,dispose:C8,canvas(v,f,W2){let Q2=Math.min(1,O/Math.max(v,f)),N2=document.createElement("canvas");N2.width=Math.max(1,Math.round(v*Q2)),N2.height=Math.max(1,Math.round(f*Q2));let Y2=N2.getContext("2d",x?{willReadFrequently:!0}:void 0);Y2.scale(Q2,Q2);for(let q2 of[W2].flat())g.push({c:Y2,draw:q2,args:[v,f]});let P2=new j2.CanvasTexture(N2);return g.textures=[...g.textures||[],P2],P2.flipY=!1,P2.anisotropy=4,P2.wrapS=P2.wrapT=j2.RepeatWrapping,P2}}}let E=null;function T(G,z,x=!1){let o=x?"far":z,O=e2().textureSize,g=G.prebuilt.get(o);if(g){if(G.prebuilt.delete(o),g.textureSize===O)return g.object;C8(g.object)}if(E)return null;try{let v=C(G,z,x),f=G.module.build(v),W2=b6(f);if(W2>c3[z])console.warn("Landmark",G.spec.id,"detail",z,"uses",W2,"triangles (budget",c3[z]+")");let Q2=[...v.paints];if(x)for(let N2 of v.paints.textures||[])Q2.push(()=>P7(N2));if(!Q2.length)return f;return E={entry:G,key:o,object:f,steps:Q2,textures:v.paints.textures||[],textureSize:O,bake:x},null}catch(v){return console.error("Landmark",G.spec.id,v),G.failed=Date.now()+60000,null}}function j(){let G=E,z=performance.now(),x=z+8;try{do{if(G.ops){if(G.at=_7(G.ops.c,G.ops.list,G.at,x),G.at<G.ops.list.length)break;G.ops=null;continue}if(performance.now()>z+3)break;let o=G.steps.shift();if(typeof o==="function"){o();continue}let O=I7(o.c,o.draw,o.args);if(O)G.ops={c:o.c,list:O},G.at=0;else o.draw(o.c,...o.args)}while((G.steps.length||G.ops)&&performance.now()<x)}catch(o){return console.error("Landmark",G.entry.spec.id,o),G.entry.failed=Date.now()+60000,E=null,C8(G.object),!0}if(G.steps.length||G.ops)return!1;for(let o of G.textures)o.needsUpdate=!0;return E=null,G.entry.prebuilt.set(G.key,{object:G.object,textureSize:G.textureSize}),!0}let J2=(G,z,x)=>{let o=e2().textureSize;if(x)return G.baked?.textureSize===o;return(G.pending.get(z)||G.built.get(z))?.userData.textureSize===o};function $2(G,z,x){let o=x?"far":z;if(G.shown===o&&J2(G,z,x))return;if(x){if(!J2(G,0,!0)){let O=T(G,0,!0);if(!O)return;D(G,O)}for(let O of G.built.values())O.visible=!1;S(G,!1)}else{if(!J2(G,z,!1)){let O=e2().textureSize,g=T(G,z);if(!g)return;g.userData.textureSize=O,g.traverse((v)=>{if(v.isMesh){if(!v.userData.noShadow)v.layers.enable(2);if(v.userData.landmark=G,!v.material.transparent)v.renderOrder=i1}}),G.pending.set(z,g),R8(g,()=>{if(G.pending.get(z)!==g){C8(g);return}G.pending.delete(z);let v=G.built.get(z);if(v)Q.remove(v),C8(v);G.built.set(z,g),g.visible=G.shown===z,Q.add(g),I(),H()})}for(let[O,g]of G.built)g.visible=O===z;S(G,!0)}if(G.shown=o,!G.hidden){G.hidden=!0;for(let O of G.spec.replaces)G.region.architecture.replace(O,!0);if(G.spec.clip){let O=G.anchor.ground;G.clipBoxes??=G.spec.clip.boxes.map(([g,v,f,W2,Q2,N2])=>[g,v+O,f,W2,Q2+O,N2]),G.region.architecture.clip(G.spec.clip.model,G.clipBoxes,!0)}I()}H()}let t=new Map,l=0,h=globalThis.requestIdleCallback?(G)=>requestIdleCallback(G,{timeout:250}):(G)=>setTimeout(G,30);function r(){if(l=0,E){if(j()){if(n)a(...n)}if(E||t.size)l=h(r);return}let G=null;for(let[z,x]of t)if(!G||x.priority>G[1].priority)G=[z,x];if(!G)return;if(t.delete(G[0]),$2(G[0],G[1].detail,G[1].far),t.size||E)l=h(r)}function p(G,z,x,o){if(J2(G,z,x)){t.delete(G),$2(G,z,x);return}if(t.set(G,{detail:z,far:x,priority:o}),!l)l=h(r)}function R(G){if(G.shown===null)return;for(let z of G.built.values())z.visible=!1;if(G.baked)S(G,!1);G.shown=null,H()}let n=null;function a(G,z,x){n=[G,z,x],N.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),U.setFromProjectionMatrix(N);let o=e2();for(let O of Y){if(!U.intersectsBox(O.box)){t.delete(O),R(O);continue}let g=O.size*z.clientHeight/x,v=Math.min(o.landmarkDetail,g>520?2:g>140?1:0),f=g<=140;if(O.module){p(O,v,f,g);continue}if(O.loading||Date.now()<O.failed)continue;O.loading=!0,O.spec.load().then((W2)=>{if(O.module=W2.default,O.loading=!1,n)a(...n)}).catch((W2)=>{O.loading=!1,O.failed=Date.now()+30000,console.warn("Landmark module",O.spec.id,W2)})}}O1(()=>{let G=e2();for(let z of Y){for(let[x,o]of z.built)if(x>G.landmarkDetail){if(Q.remove(o),C8(o),z.built.delete(x),z.shown===x)z.shown=null}for(let x of z.pending.keys())if(x>G.landmarkDetail)z.pending.delete(x)}if(n)a(...n)});let Z2=new WeakMap;return{update:a,state(){let G=n;if(!G)return[];return Y.filter((z)=>U.intersectsBox(z.box)).map((z)=>({id:z.spec.id,shown:z.shown,pixels:Math.round(z.size*G[1].clientHeight/G[2]),queued:t.has(z),built:[...z.built.keys()],painting:E?.entry===z}))},top(G){let z=Y.find((o)=>o.spec.place===G||o.spec.replaces.includes(G)||o.spec.clip?.model===G),x=z&&[...z.built.values()].find((o)=>o.visible);if(!x)return null;if(!Z2.has(x))Z2.set(x,new j2.Box3().setFromObject(x).max.y);return Z2.get(x)},pick(G){let z=G.intersectObjects(Q.children.filter((x)=>x.visible),!0);for(let x of z){let o=x.object.userData.landmark;if(x.object.userData.batch){if(o=Y[x.object.geometry.attributes.slot.getX(x.face.a)],!o||W[o.slot])continue}if(!o)continue;let O=o.spec.place||o.spec.replaces[0]||o.spec.clip?.model;if(O)return{id:O,distance:x.distance}}},group:Q}}var o3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],h8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],O7=800,q8={...E2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]}},L7=`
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
}`,R7=`
${A1}
uniform sampler2D treeAtlas;uniform float treeDepth;
varying vec3 vWorld,vNormal;varying vec2 vUv;varying float vKind,vAo,vSeed,vSpecies,vSpring,vAutumn,vLeaf,vBase,vBud;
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
  float snow=foliage?(vSpecies>4.5&&vSpecies<8.5?1.:.6):.5;
  vec3 color=sceneLight(ink,vWorld,n,snow,.18,.14);
  if(foliage){
    // Thin leaves pass sunlight: brighten cards whose shading normal faces away from the sun.
    float back=max(0.,-dot(n,envSun))*lightAt(vWorld);
    color+=ink*envBeam*back*.28*vAo;
  }
  gl_FragColor=vec4(color,frameAlpha(vWorld.y));
}`;async function f6($){let J=await B1("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function x6($,J,X){let H=J.templates[X],Z=H.vertexCount,I=H.vertexOffset*16,Q=new DataView($),U=new Float32Array(Z*3),N=new Int8Array(Z*3),Y=new Uint16Array(Z*2),B=new Uint8Array(Z),W=new Uint8Array(Z),V=new Uint8Array(Z);for(let A=0;A<Z;A++){let F=I+A*16;for(let S=0;S<3;S++)U[3*A+S]=Q.getInt16(F+2*S,!0)/64,N[3*A+S]=Q.getInt8(F+6+S);B[A]=Q.getUint8(F+9),Y[2*A]=Q.getUint16(F+10,!0),Y[2*A+1]=Q.getUint16(F+12,!0),W[A]=Q.getUint8(F+14),V[A]=Q.getUint8(F+15)}let M=new z2.BufferGeometry;return M.setAttribute("position",new z2.BufferAttribute(U,3)),M.setAttribute("normal",new z2.BufferAttribute(N,3,!0)),M.setAttribute("uv",new z2.BufferAttribute(Y,2,!0)),M.setAttribute("kind",new z2.BufferAttribute(B,1)),M.setAttribute("drop",new z2.BufferAttribute(W,1)),M.setAttribute("ao",new z2.BufferAttribute(V,1)),M.setIndex(new z2.BufferAttribute(new Uint16Array($,J.vertexBytes+H.indexOffset*2,H.indexCount),1)),M}function v6($){let J=$.attributes.kind.array,X=$.attributes.position.array,H=$.index.array,_=[],Z=[];for(let V=0;V<J.length;V++)if(J[V]===2)Z.push(V);for(let V=0;V<H.length;V+=3)if(J[H[V]]===4)_.push(H[V],H[V+1],H[V+2]);if(Z.length<8)return null;let I=0,Q=0,U=Z[0],N=Z[0];for(let V of Z){if(I+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[U*3+1])U=V;if(X[V*3+1]<X[N*3+1])N=V}I/=Z.length,Q/=Z.length;let Y=[,,,,,,].fill(-1),B=[,,,,,,].fill(-1);for(let V of Z){if(V===U||V===N)continue;let M=X[V*3]-I,A=X[V*3+2]-Q,F=M*M+A*A,S=Math.floor((Math.atan2(A,M)/Math.PI+1)*3)%6;if(F>B[S])B[S]=F,Y[S]=V}let W=Y.filter((V)=>V>=0);if(W.length<3)return null;for(let V=0;V<W.length;V++){let M=W[V],A=W[(V+1)%W.length];_.push(U,M,A,N,A,M)}return _}function y6($,J,X){let Z=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],I=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],U=[0.5,0.75,0.5,0.6666666666666666],N=[],Y=[],B=[],W=[],V=[],M=[],A=[],F=[];for(let D of $){let C=0,E=Math.abs(Math.sin(D[0][0]*12.9898+D[0][1]*78.233)*43758.5453)%1;for(let T=0;T<D.length;T++){let[j,J2]=D[T],[$2,t]=D[Math.max(0,T-1)],[l,h]=D[Math.min(D.length-1,T+1)],r=l-$2,p=h-t,R=Math.hypot(r,p)||1;if(r/=R,p/=R,T)C+=Math.hypot(j-$2,J2-t);let n=p,a=-r,Z2=J(j,J2),G=U[0]+(U[1]-U[0])*Math.abs(C/4%2-1),z=N.length/3;if(Z.forEach(([x,o],O)=>{N.push(j+n*x,Z2+o,J2+a*x),Y.push(Math.round(n*I[O][0]*127),Math.round(I[O][1]*127),Math.round(a*I[O][0]*127)),B.push(Math.round(G*65535),Math.round((U[2]+(U[3]-U[2])*O/5)*65535)),W.push(2),V.push(0),M.push(Q[O]),A.push(6,E,1)}),T)for(let x=0;x<5;x++){let o=z-6+x,O=z+x;F.push(o,O,o+1,o+1,O,O+1)}}}let S=new z2.BufferGeometry;S.setAttribute("position",new z2.BufferAttribute(new Float32Array(N),3)),S.setAttribute("normal",new z2.BufferAttribute(new Int8Array(Y),3,!0)),S.setAttribute("uv",new z2.BufferAttribute(new Uint16Array(B),2,!0)),S.setAttribute("kind",new z2.BufferAttribute(new Uint8Array(W),1)),S.setAttribute("drop",new z2.BufferAttribute(new Uint8Array(V),1)),S.setAttribute("ao",new z2.BufferAttribute(new Uint8Array(M),1)),S.setAttribute("treeInfo",new z2.BufferAttribute(new Float32Array(A),3)),S.setIndex(new z2.BufferAttribute(new Uint32Array(F),1)),S.computeBoundingSphere();let P=new z2.Mesh(S,X);return P.renderOrder=i1,P.layers.enable(3),P}function i3($,J,X,H,_,Z,I=new Set,Q=[]){let U=new z2.Group;$.add(U);let N=new Set(M7.map(([v,f])=>v+","+f)),Y=(v)=>F7.some(([f,W2,Q2])=>(v[1]-f)**2+(v[2]-W2)**2<Q2*Q2),B=[],W=[];J.forEach((v,f)=>{if(!N.has(v[1]+","+v[2])&&!Y(v)&&!I.has(v))B.push(v),W.push(Number(_[f])||0)});let V=new Uint8Array(B.length),M=new Uint8Array(B.length),A=new z2.ShaderMaterial({uniforms:q8,vertexShader:L7,fragmentShader:R7,side:z2.DoubleSide,defines:{INSTANCED:1}}),F=new z2.ShaderMaterial({uniforms:q8,vertexShader:L7,fragmentShader:R7,side:z2.DoubleSide}),S=new z2.Object3D,P=new Map,D=new Map,C=!1,E,T=h8[e2().treeDetail]||h8[2],j=[],J2=!1,$2=null,t=!1,l=()=>!e2().treeDetail,h=new Set,r=0,p=(v)=>Math.abs(Math.round(v[1]*7+v[2]*13))%2,R=(v)=>Math.abs(Math.sin(v[1]*12.9898+v[2]*78.233)*43758.5453)%1,n=(v)=>{let[,f,W2,Q2]=v;return S.position.set(f,H(f,W2),W2),S.rotation.set(0,Math.abs(f*19+W2*37)%6.28,0),S.scale.setScalar(Q2),S.updateMatrix(),S.matrix};function a(v){let f=W[v];return f===1?5:f===2?7:f===3?4:f===4?2:f===5?9:0}let Z2=D8.then(()=>Promise.all([f6("trees-species.bin.gz"),B1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((v)=>v.ok?v.json():null).catch(()=>null),m1(()=>E1("art/3d/tree-atlas.webp")),I8()])).then(([v,f,W2,Q2])=>{Q2.flipY=!1,Q2.anisotropy=4,Q2.generateMipmaps=!0,Q2.minFilter=z2.LinearMipmapLinearFilter,q8.treeAtlas.value=Q2,q8.treeBark.value=f.barkCells.map((q2)=>new z2.Vector4(...q2));let N2=new Map;J.forEach((q2,C2)=>N2.set(q2,C2)),B.forEach((q2,C2)=>{let D2=W2?.species?.[N2.get(q2)];V[C2]=D2===void 0?a(C2):parseInt(D2,36),M[C2]=W2?.paint?.[N2.get(q2)]==="1"?16:0;let w=W2?.scale?.[N2.get(q2)];if(w)B[C2]=[q2[0],q2[1],q2[2],w]});let Y2=new Map,P2=(q2)=>{if(!Y2.has(q2))Y2.set(q2,x6(v,f,q2));return Y2.get(q2)};if($2=(q2)=>{for(let c2 of j)U.remove(c2),c2.geometry.dispose();j=[],P.clear(),J2=q2;let C2=new Map;B.forEach((c2,p2)=>{let i2=[Math.floor(c2[1]/O7),Math.floor(c2[2]/O7)].join("/");if(!C2.has(i2))C2.set(i2,[]);C2.get(i2).push(p2)});let D2=new z2.Vector3,w=new z2.Vector3,k2=new z2.Matrix3;for(let c2 of C2.values()){let p2=0,i2=0,a2=0,m2=c2.map((T2)=>{let y=P2(o3[V[T2]]+(q2?"-farlow-":"-far-")+p(B[T2]));return p2+=y.attributes.position.count,i2+=y.index.count,y.userData.coarse??=v6(y)||Array.from(y.index.array),a2+=y.userData.coarse.length,y}),n2=new Float32Array(p2*3),q=new Int8Array(p2*3),k=new Uint16Array(p2*2),m=new Uint8Array(p2),u=new Uint8Array(p2),e=new Uint8Array(p2),X2=new Float32Array(p2*3),V2=new Uint32Array(i2),G2=new Uint32Array(a2),_2=0,L2=0,M2=0;c2.forEach((T2,y)=>{let B2=m2[y],g2=B2.attributes.position.count,f2=n(B[T2]).clone();k2.getNormalMatrix(f2);let y2=B2.attributes.position,r2=B2.attributes.normal;for(let R2=0;R2<g2;R2++)D2.fromBufferAttribute(y2,R2).applyMatrix4(f2).toArray(n2,3*(_2+R2)),w.set(r2.getX(R2),r2.getY(R2),r2.getZ(R2)).applyMatrix3(k2).normalize(),q[3*(_2+R2)]=Math.round(w.x*127),q[3*(_2+R2)+1]=Math.round(w.y*127),q[3*(_2+R2)+2]=Math.round(w.z*127),X2[3*(_2+R2)]=V[T2],X2[3*(_2+R2)+1]=R(B[T2]),X2[3*(_2+R2)+2]=1;k.set(B2.attributes.uv.array,_2*2),m.set(B2.attributes.kind.array,_2),u.set(B2.attributes.drop.array,_2),e.set(B2.attributes.ao.array,_2);for(let R2=0;R2<B2.index.count;R2++)V2[L2+R2]=B2.index.array[R2]+_2;for(let R2 of B2.userData.coarse)G2[M2++]=R2+_2;P.set(T2,{start:_2,count:g2,template:B2}),_2+=g2,L2+=B2.index.count});let I2=new z2.BufferGeometry;I2.setAttribute("position",new z2.BufferAttribute(n2,3)),I2.setAttribute("normal",new z2.BufferAttribute(q,3,!0)),I2.setAttribute("uv",new z2.BufferAttribute(k,2,!0)),I2.setAttribute("kind",new z2.BufferAttribute(m,1)),I2.setAttribute("drop",new z2.BufferAttribute(u,1)),I2.setAttribute("ao",new z2.BufferAttribute(e,1)),I2.setAttribute("treeInfo",new z2.BufferAttribute(X2,3)),I2.setIndex(new z2.BufferAttribute(V2,1));let F2=new z2.Mesh(I2,F);if(F2.renderOrder=i1,F2.layers.enable(3),F2.userData.full=I2.index,F2.userData.coarse=new z2.BufferAttribute(G2,1),t)I2.setIndex(F2.userData.coarse);F2.geometry.computeBoundingSphere(),U.add(F2),j.push(F2);for(let T2 of c2)P.get(T2).mesh=F2}for(let c2 of new Set([...h,...x]))G(c2,!1)},$2(l()),Q.length)U.add(y6(Q,H,F));for(let q2 of o3)for(let C2 of[0,1]){let D2=q2+"-near-"+C2,w=P2(D2).clone();w.setAttribute("treeInfo",new z2.InstancedBufferAttribute(new Float32Array(Math.max(h8[2].count,T.count)*3),3));let k2=new z2.InstancedMesh(w,A,Math.max(h8[2].count,T.count));k2.renderOrder=i1,k2.layers.enable(3),k2.count=0,k2.frustumCulled=!1,U.add(k2),D.set(D2,k2)}if(C=!0,X(),Z?.(),z)O(z);if(E)g(...E)}).catch((v)=>console.warn("Trees",v));function G(v,f){let{mesh:W2,start:Q2,count:N2}=P.get(v),Y2=W2.geometry.attributes.kind,P2=P.get(v).kinds??=Y2.array.slice(Q2,Q2+N2);if(f)Y2.array.set(P2,Q2);else Y2.array.fill(9,Q2,Q2+N2);Y2.addUpdateRange(Q2,N2),Y2.needsUpdate=!0}let z=null,x=new Set,o=(v)=>{let f=v[1]-z.x,W2=v[2]-z.z,Q2=f*z.dx+W2*z.dz;return Q2>-z.r&&Q2<z.length&&Math.abs(f*z.dz-W2*z.dx)<z.r+3.4*v[3]};function O(v){if(z=v,!C)return;for(let f of x)if(!h.has(f))G(f,!0);if(x=new Set,z)B.forEach((f,W2)=>{if(o(f)){if(x.add(W2),!h.has(W2))G(W2,!1)}});if(r=0,E)g(...E);X()}function g(v,f){if(E=[v.clone(),f],!C)return;let W2=T.flat?T.radius:Math.min(T.radius,f*1.1+26),Q2=f<=T.span*(h.size?1.15:1)?B.map((Y2,P2)=>[Math.hypot(Y2[1]-v.x,Y2[2]-v.z),P2]).filter(([Y2,P2])=>Y2<W2&&!x.has(P2)).sort((Y2,P2)=>Y2[0]-P2[0]).slice(0,T.count):[],N2=new Set(Q2.map(([,Y2])=>Y2));if(Math.abs(f-r)<r*0.12&&N2.size===h.size&&[...N2].every((Y2)=>h.has(Y2)))return;for(let Y2 of h)if(!N2.has(Y2))G(Y2,!x.has(Y2));for(let Y2 of D.values())Y2.count=0,Y2.visible=!1;for(let[Y2,P2]of Q2){let q2=B[P2],C2=D.get(o3[V[P2]]+"-near-"+p(q2)),D2=C2.geometry.attributes.treeInfo;if(C2.count>=C2.instanceMatrix.count)continue;if(!h.has(P2))G(P2,!1);C2.visible=!0;let w=T.flat?0:z2.MathUtils.smoothstep(Y2,W2*0.35,W2);D2.setXYZ(C2.count,V[P2]+M[P2],R(q2),T.detail*(1-0.7*w)),D2.needsUpdate=!0,C2.setMatrixAt(C2.count++,n(q2)),C2.instanceMatrix.needsUpdate=!0}h=N2,r=f,X()}return O1((v,f)=>{if(T=h8[f.treeDetail]||h8[2],r=0,$2&&J2!==!f.treeDetail)$2(!f.treeDetail),X();if(E)g(...E)}),{group:U,update:g,loaded:Z2.then(()=>{},()=>{}),coarse(v){if(v===t)return;t=v;for(let f of j)f.geometry.setIndex(v?f.userData.coarse:f.userData.full)},cut(v){if(v!==z&&(v||z))O(v)},season(v,f){if(f!==void 0)q8.treeDay.value=f},renderShadow(v,f,W2){if(!C)return;let Q2=W2.layers.mask,N2=f.background,Y2=v.autoClear;q8.treeDepth.value=1,W2.layers.set(3),f.background=null,v.autoClear=!1,v.render(f,W2),q8.treeDepth.value=0,W2.layers.mask=Q2,f.background=N2,v.autoClear=Y2}}}var C7=()=>o2.tier!=="low",h6="2",_3=new Map;function u6($,J){if(!_3.has($))_3.set($,B1($+"facade-layout.json"+T7(J),{tries:3}).catch((X)=>{throw _3.delete($),X}));return _3.get($)}var T7=($)=>($?$+"&":"?")+"atlas="+h6;async function s3($,J,X,H){let[_,...Z]=await Promise.all([u6($,J),...["colour","mask"].map((I)=>m1(()=>E1($+"facade-"+I+X+".webp"+T7(J),{priority:H}),{tries:3}))]);for(let I of Z)I.anisotropy=4;return{textures:Z,layout:_}}var q7="orbit-worker.js?v=overview10";async function r3($,J){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(q7),X.onerror=(B)=>{B.preventDefault?.(),X.failed=!0};let H=await J,_=H.geometryRevision?"?v="+encodeURIComponent(H.geometryRevision):"",Z=$+"campus.bin.gz"+_,I=()=>B1(Z,{read:"blob",options:{cache:"reload"},tries:3}),Q=b8($+"campus-first.bin.gz"),U=B1(Q||Z,{read:"blob",fetcher:T1}).then((B)=>({blob:B}),(B)=>({error:B}));return{catalog:H,geometry:U,appearance:()=>s3($,_,"-preview").then((B)=>({atlas:B,full:!1}),()=>s3($,_,"").then((B)=>({atlas:B,full:!0}))).catch((B)=>{return console.warn("Building appearance",$,B),null}),revision:_,reload:I,full:Q?()=>B1(Z,{read:"blob",tries:3}):null,worker:X}}function a3($,J,X,H,_,Z,I,Q){let{catalog:U,revision:N}=J,Y=U.models,B=X7($,U,I,Z,X),W=new Uint8Array(Y.length),V=new U2.DataTexture(W,Y.length,1,U2.RedFormat,U2.UnsignedByteType);V.needsUpdate=!0;let M=new U2.TextureLoader,A=()=>o2.tier==="low"?1:4,F=M.load("art/3d/materials-preview.webp",X);F.anisotropy=A();let S=new U2.DataTexture(Uint8Array.from(Y,(L)=>g3[L.id]||0),Y.length,1,U2.RedFormat);S.needsUpdate=!0;let P=!1,D={...Z,...c0,...N7(Y,I),finishes:{value:S},masonry:{value:F},masonryReady:{value:0},palette:{value:F},paletteNormal:{value:F},paletteDetail:{value:0},visibility:{value:V},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new U2.Vector3)},clipHi:{value:Array.from({length:8},()=>new U2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},C=new Float32Array(Y.length*8);for(let[L,d]of Y.entries())C.set(d.bounds.slice(0,3),L*8),C.set(d.bounds.slice(3).map((s,H2)=>Math.max(0.01,s-d.bounds[H2])),L*8+4);let E=new U2.DataTexture(C,2,Y.length,U2.RGBAFormat,U2.FloatType);E.needsUpdate=!0,Object.assign(D,{boxTexture:{value:E},facadeCrisp:{value:C7()},faceColour:{value:F},faceMask:{value:F},faceReady:{value:0},faceRects:{value:F},faceGutter:{value:2},faceAtlas:{value:new U2.Vector2(1,1)}});let T=new Map;O1(()=>{D.facadeCrisp.value=C7(),T.clear(),F.anisotropy=A(),F.needsUpdate=!0,X()});function j(L,d,s){if(Date.now()<(T.get(L)||0))return;T.set(L,1/0),E1(d,{priority:"low",flipY:!0}).then((H2)=>{if(p2){H2.dispose();return}H2.anisotropy=A(),s(H2),X()},()=>T.set(L,Date.now()+30000))}let J2=!1,$2=0;function t({textures:[L,d],layout:s}){if(D.faceReady.value)D.faceColour.value.dispose(),D.faceMask.value.dispose();if(D.faceRects.value===F){let H2=new Map(s.ids.map((Y1,C1)=>[Y1,C1])),v2=new Float32Array(Y.length*20);for(let[Y1,C1]of Y.entries()){let d2=H2.get(C1.id);if(d2!==void 0)v2.set(s.rects.slice(d2*20,d2*20+20),Y1*20)}let l2=new U2.DataTexture(v2,5,Y.length,U2.RGBAFormat,U2.FloatType);l2.needsUpdate=!0,D.faceRects.value=l2,D.faceAtlas.value.set(...s.size),D.faceGutter.value=s.gutter}D.faceColour.value=L,D.faceMask.value=d,D.faceReady.value=1}function l(L){let d=L?I.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};return new U2.ShaderMaterial({side:U2.DoubleSide,uniforms:D,defines:d,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${H7}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          finish=texture2D(finishes,vec2((owner+.5)/count,.5)).r*255.;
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
        ${A1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${d0}
        #ifdef FACADES
        ${V7}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase; uniform sampler2D districtTex,masonry;uniform float masonryReady;
        varying float nearWeight,vOwner;
        uniform vec3 clipLo[8],clipHi[8];uniform float clipOwner[8];uniform int clipCount;
        #ifdef OVERVIEW
        uniform sampler2D faceColour,faceMask,faceRects;uniform float faceReady,faceGutter;uniform vec2 faceAtlas;
        #endif
        uniform bool districtView;uniform int activeZone;uniform vec4 bounds;uniform vec3 zoneColors[12];
        void main(){
          for(int i=0;i<8;i++){
            if(i>=clipCount)break;
            if(abs(vOwner-clipOwner[i])<.5 && all(greaterThan(world,clipLo[i])) && all(lessThan(world,clipHi[i])))discard;
          }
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
          if(nearWeight>0. && nearWeight<1.){
            float sampleRank=fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);
            #ifdef OVERVIEW
            if(sampleRank<nearWeight)discard;
            #else
            if(sampleRank>=nearWeight)discard;
            #endif
          }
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
          // #1; aerials ≈ #6a6a66–#8b8a84). A hash and a fract, no texture fetch; the grain fades
          // with distance. Dark roofs (l < .3) already read right and keep their colour.
          if(n.y>.9 && aboveBase>3.5 && (sw==11.||sw==7.||sw==2.||sw==13.)){
            float l=dot(rgb,vec3(.3,.59,.11));
            float fp=max(length(dFdx(world.xz)),length(dFdy(world.xz)));
            float fade=1.-smoothstep(.3,1.2,fp);
            float grain=fract(sin(dot(floor(world.xz*1.5),vec2(12.9898,78.233)))*43758.5453);
            float stain=fract(sin(dot(floor(world.xz*.15),vec2(39.3467,11.135)))*23421.63);
            vec3 membrane=vec3(.43,.43,.42)*(.80+.30*min(l,1.))*(1.+(grain-.5)*.12*fade+(stain-.5)*.10);
            membrane+=step(.95,fract(world.z))*.05*fade;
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
          // Contact shade along the base of walls stands buildings on the ground.
          float contact=1.-.30*(1.-a.y)*exp(-max(0.,aboveBase)/2.4);
          vec3 outColor=surfaceLight(rgb*contact,world+n*lift,m.normal,.82,.55,.12,m.rough,m.f0);
          #ifdef FACADES
          outColor=facadeGlass(outColor,world,n,fac,envSky,envBeam,envSun,envDark,envPhysical);
          if(fac.lit>=0.)glass=0.;
          #endif
          if(envPhysical>.5 && envDark>.0 && glass>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(.49,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float distant=smoothstep(180.,850.,envSpan);
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            outColor+=glass*envDark*mix(occupied,.30,distant)*windowLight;
          }
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`})}let h=l(!0),r=l(!1);W7(r);let p=new U2.BufferGeometry;p.setAttribute("position",new U2.Float32BufferAttribute(new Float32Array(9),3)),p.setAttribute("tint",new U2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),p.setAttribute("owner",new U2.Float32BufferAttribute(new Float32Array(3),1));let R=new U2.Mesh(p,h);R.frustumCulled=!1,$.add(R);let n,a=null,Z2=0,G=[],z=new Map,x=new Map,o=new U2.Vector3,O=new U2.Matrix4,g=new U2.Frustum,v=new U2.Frustum,f=new U2.Matrix4,W2=new U2.Vector3,Q2=new U2.Vector2,N2=Y.map((L)=>new U2.Box3(new U2.Vector3(...L.bounds.slice(0,3)),new U2.Vector3(...L.bounds.slice(3)))),Y2=N2.map((L)=>L.getSize(new U2.Vector3).length()),P2=new Map,q2=3,C2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),D2=new Set,w=[],k2=[],c2=new Set,p2=!1,i2=!1,a2=new Float64Array(Y.length),m2=new Set,n2=[];for(let L=0;L<Y.length;L++){let d=Y[L],s=Math.floor(d.origin[0]/180)+","+Math.floor(d.origin[2]/180);if(!x.has(s))x.set(s,[]);x.get(s).push({index:L,origin:d.origin,count:d.count,offset:d.offset,retint:d.retint,bounds:d.bounds})}function q(L,d){let s=new U2.BufferGeometry;if(s.setAttribute("position",new U2.BufferAttribute(L.position,3)),s.setAttribute("tint",new U2.BufferAttribute(L.tint,4,!0)),s.setAttribute("owner",new U2.BufferAttribute(L.owner,1)),L.roof)s.setAttribute("roofNormal",new U2.BufferAttribute(L.roof,4,!0));if(L.box&&L.box[0]<=L.box[3]){let v2=L.box;s.boundingBox=new U2.Box3(new U2.Vector3(v2[0],v2[1],v2[2]),new U2.Vector3(v2[3],v2[4],v2[5])),s.boundingSphere=s.boundingBox.getBoundingSphere(new U2.Sphere)}else U7(s,L.position);let H2=new U2.Mesh(s,d);if(H2.renderOrder=i1,d===h)H2.layers.enable(2),$.add(H2);else R8(H2,()=>{if(!H2.userData.gone)$.add(H2),X()});return H2}let k=null,m=!1;function u(L,d,s){let H2=new U2.BufferGeometry;H2.setAttribute("position",new U2.BufferAttribute(L.position,3)),H2.setAttribute("tint",new U2.BufferAttribute(L.tint,4,!0)),H2.setAttribute("owner",new U2.BufferAttribute(L.owner,1));let v2=L.position;for(let[l2,[Y1,C1]]of d.entries()){let d2=new U2.BufferGeometry;for(let F1 of["position","tint","owner"])d2.setAttribute(F1,H2.getAttribute(F1));d2.setDrawRange(Y1,C1);let K1=d2.boundingBox=new U2.Box3;if(s&&C1)K1.min.fromArray(s,l2*6),K1.max.fromArray(s,l2*6+3);else for(let F1=Y1;F1<Y1+C1;F1++)K1.expandByPoint(o.set(v2[F1*3],v2[F1*3+1],v2[F1*3+2]));d2.boundingSphere=K1.getBoundingSphere(new U2.Sphere);let H1=new U2.Mesh(d2,h);H1.renderOrder=i1,H1.layers.enable(2),$.add(H1),G.push(H1)}if(s){H2.boundingBox=new U2.Box3;for(let l2 of G)H2.boundingBox.union(l2.geometry.boundingBox);H2.boundingSphere=H2.boundingBox.getBoundingSphere(new U2.Sphere)}else H2.computeBoundingBox(),H2.computeBoundingSphere();k=new U2.Mesh(H2,h),k.renderOrder=i1,k.visible=!1,$.add(k);for(let l2 of m2)_2(l2,!0);for(let l2 of new Set(n2.map((Y1)=>Y1.owner)))M2(l2)}let e=new Map,X2=new Map;function V2(L=(d)=>Y[d].count){X2.clear();let d=0;for(let s of x.values())for(let H2 of s){let v2=L(H2.index);X2.set(H2.index,[d,v2*3]),d+=v2*3}}V2();function G2(L,d){let[s,H2]=X2.get(d);L.addUpdateRange(s*3,H2*3),L.needsUpdate=!0}function _2(L,d){if(!k)return;let s=k.geometry.getAttribute("position"),H2=s.array,[v2,l2]=X2.get(L);if(d&&!e.has(L)){if(!l2)return;e.set(L,H2.slice(v2*3,(v2+l2)*3));for(let Y1=v2+1;Y1<v2+l2;Y1++)H2.copyWithin(Y1*3,v2*3,v2*3+3);G2(s,L)}else if(!d&&e.has(L))H2.set(e.get(L),v2*3),e.delete(L),G2(s,L)}let L2=new Map;function M2(L){if(!k)return;let d=k.geometry.getAttribute("position"),s=d.array,H2=L2.get(L);if(H2)H2.idx.forEach((d2,K1)=>s.set(H2.keep.subarray(K1*3,K1*3+3),d2*3)),L2.delete(L);let v2=n2.filter((d2)=>d2.owner===L).map((d2)=>d2.box),l2=[],[Y1,C1]=X2.get(L);if(v2.length)for(let d2=Y1;d2<Y1+C1;d2+=3){let K1=(s[d2*3]+s[d2*3+3]+s[d2*3+6])/3,H1=(s[d2*3+1]+s[d2*3+4]+s[d2*3+7])/3,F1=(s[d2*3+2]+s[d2*3+5]+s[d2*3+8])/3;if(v2.some((w1)=>K1>w1[0]&&K1<w1[3]&&H1>w1[1]&&H1<w1[4]&&F1>w1[2]&&F1<w1[5]))l2.push(d2,d2+1,d2+2)}if(l2.length){let d2=new Float32Array(l2.length*3);l2.forEach((K1,H1)=>d2.set(s.subarray(K1*3,K1*3+3),H1*3));for(let K1=0;K1<l2.length;K1+=3){let H1=l2[K1]*3;for(let F1 of[l2[K1+1],l2[K1+2]])s.set(s.subarray(H1,H1+3),F1*3)}L2.set(L,{idx:l2,keep:d2})}G2(d,L)}let I2=new Set,F2=0,T2=null,y=new Map;function B2(L){F2=0;for(let[d,s]of y){let H2=Math.min(1,(L-s.start)/200);if(W[d]=Math.round(s.from+(s.to-s.from)*H2),H2===1){if(y.delete(d),!s.to&&z.has(d))z.get(d).visible=!1}}if(V.needsUpdate=!0,X(),y.size)F2=requestAnimationFrame(B2)}function g2(L,d){let s=d?255:0;if(y.get(L)?.to===s||!y.has(L)&&W[L]===s)return;if(y.set(L,{from:W[L],to:s,start:performance.now()}),!F2)F2=requestAnimationFrame(B2)}function f2(){for(let L of I2){let d=z.get(L);if(d)d.visible=!y2.showing(L);let s=d||y2.showing(L)?255:0;g2(L,s!==0)}X()}let y2=Y7(Y,N,(L)=>q(L,r),(L)=>{L.userData.gone=!0,$.remove(L),L.geometry.dispose()},f2);function r2(L){let d=z.get(L);if(!d)return;d.userData.gone=!0,$.remove(d),d.geometry.dispose();for(let s of d.children)s.geometry.dispose();z.delete(L),W[L]=0,V.needsUpdate=!0}function R2(){if(!Q()||!i2||p2)return;while(D2.size<q2){let L=(H2)=>!z.has(H2)&&!c2.has(H2)&&!D2.has(H2),d=w.find(L)??k2.find(L);if(d===void 0)return;D2.add(d);let s=Y[d];n.postMessage({key:d,url:I+"models/"+s.file+".bin.gz"+N,roofs:!0,groups:[[{index:d,origin:s.origin,offset:0,count:s.detail,retint:s.retint}]]})}}function N1(L){if(p2||i2)return;if(++Z2>=3){console.error(I+"campus.bin.gz",L),_();return}J.full=null,console.warn("Retrying overview",I,L),setTimeout(()=>{if(p2)return;J.reload().then((d)=>{a={...a,compressed:d},n.postMessage(a)},(d)=>{console.error(I+"campus.bin.gz",d),_()})},F3(Z2))}function x2(){if(J.worker?.failed)J.worker.terminate();n=J.worker&&!J.worker.failed?J.worker:new Worker(q7),J.worker=null,n.onmessage=L1,n.onerror=(L)=>{if(L.preventDefault?.(),n.terminate(),p2)return;if(++h1>=3){console.error("Geometry worker",I,L.message),_();return}setTimeout(()=>{if(p2)return;if(x2(),D2.clear(),!i2&&a)n.postMessage(a);else R2();if(u1&&!G1)E8.then(M1)},F3(h1))}}let h1=0;function L1({data:L}){if(p2)return;if(L.error){if(L.key==="base"){N1(L.error);return}if(L.key==="full"){d1(L.error);return}let d=L.key,s=(P2.get(d)||0)+1;if(P2.set(d,s),c2.add(d),D2.delete(d),s<3)setTimeout(()=>{c2.delete(d),R2()},s*1200);R2();return}if(L.batch){if(L.key==="base")$.remove(R),p.dispose();if(L.key==="full"){k1(L);return}if(L.key==="base"&&L.counts)V2((d)=>L.counts[d]);if(L.key==="base"&&L.ranges)u(L.batch,L.ranges,L.boxes);else if(L.key==="base"){let d=q(L.batch,h);G.push(d)}else if(w.includes(L.key)||k2.includes(L.key)){let d=w.includes(L.key),s=q(L.batch,r);if(z.set(L.key,s),s.visible=d&&!y2.showing(L.key),d)g2(L.key,!0);let H2=D7(Y[L.key],L.key,I);if(H2){let v2=new U2.Mesh(H2,r);v2.renderOrder=i1,s.add(v2)}}X()}if(L.done){if(L.key==="full")return;if(L.key==="base"){if(!i2)i2=!0,H();if(J.full&&!u1)u1=!0,E8.then(M1)}else D2.delete(L.key);R2()}}let u1=!1,G1=!1,z1=0;function M1(){if(p2)return;J.full().then((L)=>{if(!p2)n.postMessage({key:"full",compressed:L,groups:[...x.values()],merged:!0})},d1)}function d1(L){if(p2)return;if(++z1<3)setTimeout(M1,F3(z1));else console.warn("Full overview",I,L?.message||L)}function k1({batch:L,ranges:d,boxes:s}){if(p2||!L||G1)return;G1=!0;for(let H2 of G)$.remove(H2),H2.geometry.dispose();if(G.length=0,k)$.remove(k),k.geometry.dispose(),k=null;e.clear(),L2.clear(),V2(),u(L,d,s),k.visible=m;for(let H2 of G)H2.visible=!m;X()}x2(),J.geometry.then(({blob:L,error:d})=>{if(d){console.error("Overview geometry",I,d),_();return}a={key:"base",compressed:L,groups:[...x.values()],merged:!0},n.postMessage(a)});let j8=N2.reduce((L,d)=>L.union(d),new U2.Box3),a1=null;function U8(){return a1??=J.appearance().then((L)=>{if(!L||p2)return;if(J2){for(let d of L.atlas.textures)d.dispose();return}t(L.atlas),J2=L.full,X()}),a1}J.geometry=null;let W1=!1;function R1(){if(W1||!T2||p2)return;W1=!0,queueMicrotask(()=>{if(W1=!1,!p2)e8.update(...T2)})}let e8={inView(L){return L.updateMatrixWorld(),g.setFromProjectionMatrix(O.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),g.intersectsBox(j8)},requestAppearance:U8,surfaces(){return k?{position:k.geometry.getAttribute("position").array,owner:k.geometry.getAttribute("owner").array,models:Y}:null},setWide(L){if(m=L,!k||k.visible===L)return;k.visible=L;for(let d of G)d.visible=!L},shadowPass(L){if(!k||m)return;k.visible=L;for(let d of G)d.visible=!L;if(L)k.layers.enable(2);else k.layers.disable(2)},update(L,d,s,H2){if(T2=[L,d,s,H2],O.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),g.setFromProjectionMatrix(O),!a1&&g.intersectsBox(j8))B3.then(U8);let v2=s/Math.max(1,d.clientHeight);if(i2&&v2<1.5)B(g);if(o.copy(W2).project(L),W2.copy(L.position),Math.hypot(o.x,o.y)<2)Q2.set(-o.x,-o.y);else Q2.set(0,0);if(Q2.lengthSq()>0.000001)Q2.normalize();f.makeScale(0.5555555555555556,0.5555555555555556,1),f.elements[12]=-Q2.x*0.35,f.elements[13]=-Q2.y*0.35,v.setFromProjectionMatrix(f.multiply(O));let l2=[],Y1=[];for(let A2=0;A2<Y.length;A2++){let V1=Y[A2];if(m2.has(A2)||!v.intersectsBox(N2[A2]))continue;let N8=Y2[A2]*d.clientHeight/s,$8=I2.has(A2),P8=V1.id===H2;if(N8<($8?41:62)&&!P8)continue;o.fromArray(V1.origin).project(L);let f1=Math.hypot(o.x,o.y);if(!g.intersectsBox(N2[A2])){Y1.push([N8/(1+0.8*f1)*(1+0.6*Math.max(0,(o.x*Q2.x+o.y*Q2.y)/Math.max(f1,0.001))),A2]);continue}let G8=N8*($8?1.32:1)/(1+0.8*f1);l2.push([P8?1/0:G8,A2])}l2.sort((A2,V1)=>V1[0]-A2[0]),Y1.sort((A2,V1)=>V1[0]-A2[0]);let{triangleBudget:C1,nearModels:d2,textureSize:K1}=e2(),H1=K1>=1024;w=[];let F1=0;if(C2)l2.length=Y1.length=0;for(let[,A2]of l2){if(w.length&&(F1+Y[A2].detail>C1||w.length>=d2))continue;w.push(A2),F1+=Y[A2].detail}k2=[];let w1=0;for(let[,A2]of Y1){if(k2.length>=d2/2||w1+Y[A2].detail>C1*0.5)break;k2.push(A2),w1+=Y[A2].detail}let W8=new Set(w);if(I2=W8,H1&&i2&&(w.length||C2)&&v2<2&&!J2&&Date.now()>=$2)$2=1/0,s8.then(()=>s3(I,N,"","low")).then((A2)=>{if(p2)return;t(A2),J2=!0,X()}).catch(()=>{$2=Date.now()+30000});if(v2<0.5&&w.length)s8.then(()=>{let A2=m0();if(A2.albedo!=="materials-preview")j(A2.albedo,"art/3d/"+A2.albedo+".webp",(V1)=>{D.palette.value=V1});if(A2.normal)j(A2.normal,"art/3d/"+A2.normal+".webp",(V1)=>{D.paletteNormal.value=V1,D.paletteDetail.value=1})});if(v2<0.2&&w.some((A2)=>{return o.fromArray(Y[A2].origin).project(L),Y2[A2]/v2>140&&(Y[A2].id===H2||Math.hypot(o.x,o.y)<1)})&&!D.masonryReady.value&&!P&&w.some((A2)=>g3[Y[A2].id]))P=!0,V3("campus-masonry").then((A2)=>{D.masonry.value=A2,D.masonryReady.value=1,X()}).catch(()=>{}).finally(()=>{P=!1});let c8=null,d8=1/0;if(v2<0.125)for(let A2 of w){if(!Y[A2].parts)continue;o.fromArray(Y[A2].origin).project(L);let V1=Y[A2].id===H2?0:Math.hypot(o.x,o.y)*(y2.showing(A2)?0.8:1);if(V1<0.9&&V1<d8)d8=V1,c8=A2}y2.update(c8);let L3=performance.now(),$3=new Set(k2);for(let A2 of w)a2[A2]=L3;let l8=[...z.keys()].filter((A2)=>!W8.has(A2)&&!y.has(A2)).sort((A2,V1)=>$3.has(V1)-$3.has(A2)||a2[V1]-a2[A2]),R3=0,J3=C1*(o2.tier==="low"?0.6:1);for(let A2 of l8)if((R3+=Y[A2].detail)>J3)r2(A2);for(let[A2,V1]of z)g2(A2,W8.has(A2)),V1.visible=(W8.has(A2)||W[A2]>0)&&!y2.showing(A2);R2()},inspect(L){let d=Y.findIndex((s)=>s.id===L);return{index:d,replaced:m2.has(d),mask:W[d],near:z.has(d),nearVisible:z.get(d)?.visible,parts:y2.showing(d),partMeshes:y2.meshes().length,desired:w.includes(d),ahead:k2.includes(d),pending:[...D2]}},streaming(){let L=(d)=>[...d].map((s)=>Y[s].id);return{desired:L(w),ahead:L(k2),near:L(z.keys()),pending:L(D2),failed:L(c2),triangles:w.reduce((d,s)=>d+Y[s].detail,0),inView:Y.map((d,s)=>[d.id,v.intersectsBox(N2[s]),g.intersectsBox(N2[s]),Math.round(Y2[s]*T2[1].clientHeight/T2[2]),d.detail,W[s],m2.has(s),d.file,d.bounds.map((H2)=>Math.round(H2))]).filter((d)=>d[2]).map((d)=>d.join("|"))}},replace(L,d){let s=Y.findIndex((H2)=>H2.id===L);if(s<0)return!1;if(d){if(m2.add(s),y.delete(s),w=w.filter((H2)=>H2!==s),I2.delete(s),r2(s),W[s]=255,y2.showing(s)||y2.requested()===s)y2.update(null);_2(s,!0)}else m2.delete(s),W[s]=0,_2(s,!1);return V.needsUpdate=!0,X(),R1(),!0},clip(L,d,s){let H2=Y.findIndex((v2)=>v2.id===L);if(H2<0)return!1;if(n2=n2.filter((v2)=>v2.owner!==H2||!d.includes(v2.box)),s)for(let v2 of d)n2.push({owner:H2,box:v2});if(n2.length>8)console.warn("Too many clip boxes",n2.length);return n2.slice(0,8).forEach((v2,l2)=>{D.clipLo.value[l2].fromArray(v2.box,0),D.clipHi.value[l2].fromArray(v2.box,3),D.clipOwner.value[l2]=v2.owner}),D.clipCount.value=Math.min(8,n2.length),M2(H2),X(),!0},pick(L){let d=L.intersectObjects([...z.values()].filter((s)=>s.visible).concat(y2.meshes(),G),!1);for(let s of d){let H2=s.object.geometry.getAttribute("owner").getX(s.face.a);if(s.object.material===h&&W[H2])continue;return{id:Y[H2].id,distance:s.distance}}}};return e8}function S7($,J,X,H,_){let Z=Math.ceil(2*H/1.5),I=J-H,Q=X-H,U=new Float32Array(Z*Z).fill(-1e4),N=new Float32Array(Z*Z).fill(-1e4),Y=new Float32Array(Z*Z).fill(1e4),B=(V,M)=>[Math.floor((V-I)/1.5),Math.floor((M-Q)/1.5)],W=(V,M,A,F,S,P)=>{let[D,C]=B(V,M),[E,T]=B(A,F);for(let j=Math.max(0,C);j<=Math.min(Z-1,T);j++)for(let J2=Math.max(0,D);J2<=Math.min(Z-1,E);J2++){if(P&&!P(I+(J2+0.5)*1.5,Q+(j+0.5)*1.5))continue;let $2=j*Z+J2;if(S>U[$2])U[$2]=S}};for(let{position:V,owner:M,models:A}of $.meshes){let F=new Uint8Array(A.length);A.forEach((S,P)=>{if(_.has(S.id))F[P]=1});for(let S=0;S+8<V.length;S+=9){let P=V[S],D=V[S+2],C=V[S+3],E=V[S+5],T=V[S+6],j=V[S+8],J2=Math.min(P,C,T),$2=Math.max(P,C,T),t=Math.min(D,E,j),l=Math.max(D,E,j);if($2<I||J2>I+Z*1.5||l<Q||t>Q+Z*1.5)continue;if(F[M[S/3]])continue;let h=(C-P)*(j-D)-(T-P)*(E-D);if(Math.abs(h)<0.0001)continue;let r=Math.max(V[S+1],V[S+4],V[S+7]);if($2-J2<1.5&&l-t<1.5){W(J2,t,$2,l,r);continue}let p=Math.sign(h);W(J2,t,$2,l,r,(R,n)=>p*((C-P)*(n-D)-(R-P)*(E-D))>=-0.6&&p*((T-C)*(n-E)-(R-C)*(j-E))>=-0.6&&p*((P-T)*(n-j)-(R-T)*(D-j))>=-0.6)}}for(let{id:V,bounds:M}of $.boxes||[]){if(_.has(V))continue;let A=(M[3]-M[0])*0.08,F=(M[5]-M[2])*0.08;W(M[0]+A,M[2]+F,M[3]-A,M[5]-F,M[4])}for(let[V,M,A,F,S]of $.trees||[]){if(Math.abs(V-J)>H+S||Math.abs(M-X)>H+S)continue;let[P,D]=B(V-S,M-S),[C,E]=B(V+S,M+S);for(let T=Math.max(0,D);T<=Math.min(Z-1,E);T++)for(let j=Math.max(0,P);j<=Math.min(Z-1,C);j++){let J2=I+(j+0.5)*1.5-V,$2=Q+(T+0.5)*1.5-M;if(J2*J2+$2*$2>S*S)continue;let t=T*Z+j;N[t]=Math.max(N[t],A),Y[t]=Math.min(Y[t],F)}}return{n:Z,x0:I,z0:Q,solid:U,crown:N,crownLow:Y}}function u8($,J,X,H,_=!0,Z=null){let I=Math.PI/180,Q=Math.cos(H*I),U=[Math.sin(X*I)*Q,Math.sin(H*I),Math.cos(X*I)*Q],[N,Y,B,W,V,M]=J,A=Math.max(1,V-Y),F=[],S=(h,r,p,R,n,a)=>{let Z2=h*U[0]+r*U[2];if(Z2<0.12)return;for(let G=0;G<5;G++)for(let[z,x]of[[0,2],[0.3,1.2],[0.65,0.7]]){let o=(G+0.5)/5,O=Math.min(1.5,A*0.3);F.push([p+(n-p)*o+h*0.6,Y+O+(A-O)*z*0.9,R+(a-R)*o+r*0.6,Z2*x])}};S(0,1,N,M,W,M),S(0,-1,N,B,W,B),S(1,0,W,B,W,M),S(-1,0,N,B,N,M);for(let h=0;h<3;h++)for(let r=0;r<3;r++)F.push([N+(W-N)*(h+0.5)/3,V+0.3,B+(M-B)*(r+0.5)/3,0.35]);if(Z)for(let h of[-3,0,3])for(let r of[1.2,3.5,Math.min(A,8)]){let p=Z[0]+U[2]*h+U[0]*0.8,R=Z[1]-U[0]*h+U[2]*0.8;F.push([p,Y+r,R,3])}let{n:P,x0:D,z0:C,solid:E,crown:T,crownLow:j}=$,J2=-1e4;for(let h=0;h<E.length;h++){if(E[h]>J2)J2=E[h];if(T[h]>J2)J2=T[h]}let $2=1.0499999999999998/Math.max(0.2,Math.hypot(U[0],U[2])),t=0,l=0;for(let[h,r,p,R]of F){let n=0;for(let a=$2;;a+=$2){let Z2=h+U[0]*a,G=r+U[1]*a,z=p+U[2]*a;if(G>J2)break;let x=Math.floor((Z2-D)/1.5),o=Math.floor((z-C)/1.5);if(x<0||o<0||x>=P||o>=P)break;let O=o*P+x;if(G<E[O]+2){n=1;break}if(_&&G<T[O]&&G>j[O]){if(n+=0.3,n>=1){n=1;break}}}t+=n*R,l+=R}return l?t/l:0}var P3=35,t3=24;function j7($,J,X,H,{turn:_=!0,maxPitch:Z=P3,turnLimit:I=45,trees:Q=!0,entrance:U=null}={}){let N=_?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((W)=>Math.abs(W)<=I):[0],Y=[H];for(let W=Math.ceil((H+1)/5)*5;W<=Z;W+=5)Y.push(W);let B={azimuth:X,pitch:H,hidden:u8($,J,X,H,Q,U),cost:0};if(B.cost=B.hidden,B.hidden<0.08)return B;for(let W of N)for(let V of Y){if(!W&&V===H)continue;let M=u8($,J,X+W,V,Q,U),A=M+0.0045*Math.abs(W)+0.006*(V-H);if(A<B.cost)B={azimuth:X+W,pitch:V,hidden:M,cost:A}}return B}function z7($,J,X,{entrance:H=null,aspect:_=1,free:Z=1,shift:I=0,low:Q=0.22,extent:U=0,least:N=22}={}){let Y=J*Math.PI/180,B=X*Math.PI/180,W=Math.sin(Y),V=Math.cos(Y),M=Math.cos(Y),A=-Math.sin(Y),F=($[0]+$[3])/2,S=($[2]+$[5])/2,P=($[3]-$[0])/2,D=($[5]-$[2])/2,C=F,E=S;if(H)[C,E]=H;else if(Math.max(P,D)>10.5){let n=0.92*Math.min(Math.abs(W)>0.001?P/Math.abs(W):1e9,Math.abs(V)>0.001?D/Math.abs(V):1e9);C=F+W*n,E=S+V*n}let T=0,j=0,J2=0;for(let n of[$[0],$[3]])for(let a of[$[2],$[5]])for(let Z2 of[$[1],$[4]]){let G=n-C,z=a-E,x=G*M+z*A;T=Math.min(T,x),j=Math.max(j,x),J2=Math.max(J2,-(G*W+z*V)*Math.sin(B)+(Z2-$[1])*Math.cos(B))}let t=1.08*Math.min(j-T,H?90:1e9)/Math.max(_,0.8),l=J2/((0.47+Q)*Z),h=U||Math.max(N,t,Math.min(l,1.5*Math.max(t,40))),r=h*_,p=Math.max(-r/6,Math.min(r/6,(T+j)/2)),R=(Q*Z-I)*h/Math.max(0.2,Math.sin(B));return{target:[C-W*R+M*p,$[1],E-V*R+A*p],extent:h,entrance:[C,E],width:j-T}}import*as $1 from"three";var k7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},p8=48,F8=0.9,A3=1.12,p6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],w7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],m6=[0.25,0.2,0.06,0.24,0.28,0.1],e3={...E2,bikeExtras:{value:1},bikeScale:{value:0.05}},c6=`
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
}`,d6=`
${A1}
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
}`;function l6(){let $=[],J=[],X=[],H=[];function _(V,M,A,F,S,P,D){let C=[V,M,A,F];for(let E of[0,1,2,0,2,3])$.push(...C[E]),J.push(...S),H.push(P),X.push(...D?D[E]:[0,0])}_([-F8,0,0],[F8,0,0],[F8,A3,0],[-F8,A3,0],[0,0,1],0,[[-F8,0],[F8,0],[F8,A3],[-F8,A3]]);let Z=0.31,I=1.01;_([Z-0.02,I,-0.28],[Z+0.02,I,-0.28],[Z+0.02,I,0.28],[Z-0.02,I,0.28],[0,1,0],1),_([Z+0.02,I-0.025,-0.28],[Z+0.02,I-0.025,0.28],[Z+0.02,I+0.005,0.28],[Z+0.02,I+0.005,-0.28],[1,0,0],1),_([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,U=0.79,N=0.8,Y=0.99,B=0.17;_([Q,N,-B],[U,N,-B],[U,Y,-B],[Q,Y,-B],[0,0,-1],3),_([U,N,B],[Q,N,B],[Q,Y,B],[U,Y,B],[0,0,1],3),_([U,N,-B],[U,N,B],[U,Y,B],[U,Y,-B],[1,0,0],3),_([Q,N,B],[Q,N,-B],[Q,Y,-B],[Q,Y,B],[-1,0,0],3),_([Q,N,-B],[Q,N,B],[U,N,B],[U,N,-B],[0,1,0],3);let W=new $1.InstancedBufferGeometry;return W.setAttribute("position",new $1.Float32BufferAttribute($,3)),W.setAttribute("normal",new $1.Float32BufferAttribute(J,3)),W.setAttribute("uv",new $1.Float32BufferAttribute(X,2)),W.setAttribute("part",new $1.Float32BufferAttribute(H,1)),W}function n6($,J){let X=[],H=[],_=[],Z=[0.3,0.72,0.74],I=[0.17,0.55,0.47];for(let[U,N,Y,B,W,V]of $){let M=-B,A=Y,F=J(U,N),D=(l,h,r)=>[U+Y*l+M*h,F+r,N+B*l+A*h],C=(l)=>2.3+0.55*Math.cos(Math.PI*l/V),E=(l,h,r,p)=>{let R=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],n=[r[0]-l[0],r[1]-l[1],r[2]-l[2]],a=[R[1]*n[2]-R[2]*n[1],R[2]*n[0]-R[0]*n[2],R[0]*n[1]-R[1]*n[0]],Z2=Math.hypot(...a)||1;if(a[1]<0)a.forEach((G,z)=>a[z]=-a[z]);for(let G of[l,h,r])X.push(...G),H.push(...p),_.push(a[0]/Z2,a[1]/Z2,a[2]/Z2)},T=(l,h,r,p,R)=>{E(l,h,r,R),E(l,r,p,R)},j=W/2,J2=6,$2=[...Array(7)].map((l,h)=>-V/2+V*h/6);for(let l=0;l<6;l++){let[h,r]=[$2[l],$2[l+1]];T(D(-j,h,C(h)),D(j,h,C(h)),D(j,r,C(r)),D(-j,r,C(r)),Z)}let t=Math.max(2,Math.round(W/3.6));for(let l=0;l<=t;l++){let h=-j+0.15+(W-0.3)*l/t;for(let r of[-1,1]){let p=r*(V/2-0.25);T(D(h-0.045,p,0),D(h+0.045,p,0),D(h+0.045,p,C(p)),D(h-0.045,p,C(p)),I),T(D(h,p-0.045,0),D(h,p+0.045,0),D(h,p+0.045,C(p)),D(h,p-0.045,C(p)),I)}for(let r=0;r<6;r++){let[p,R]=[$2[r],$2[r+1]];T(D(h-0.04,p,C(p)-0.12),D(h+0.04,p,C(p)-0.12),D(h+0.04,R,C(R)-0.12),D(h-0.04,R,C(R)-0.12),I)}}for(let l of[-1,1]){let h=l*(V/2-0.25);T(D(-j,h,C(h)-0.2),D(j,h,C(h)-0.2),D(j,h,C(h)-0.02),D(-j,h,C(h)-0.02),I)}}let Q=new $1.BufferGeometry;return Q.setAttribute("position",new $1.Float32BufferAttribute(X,3)),Q.setAttribute("color",new $1.Float32BufferAttribute(H,3)),Q.setAttribute("normal",new $1.Float32BufferAttribute(_,3)),Q.computeBoundingSphere(),Q}var o6=()=>new $1.ShaderMaterial({uniforms:E2,vertexColors:!0,side:$1.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${A1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function E3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function g7($,J,X,H){let _=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",Z=new $1.Group;Z.name="street-life",$.add(Z);let I=null,Q=!1,U=null,N=null,Y=null,B=null,W=!1,V=null,M="",A=()=>_?null:k7[o2.tier];function F(){if(Q||I||!A())return;Q=!0,fetch("art/environment/street-life.json").then((E)=>{if(!E.ok)throw Error("street-life");return E.json()}).then((E)=>{if(I=E,S(),V)C(...V)}).catch((E)=>{Q=!1,console.warn("Street life",E)})}function S(){let E=[],T=[],j=[],J2=[],$2=[];for(let[p,R,n,a,Z2,G,z,x,o]of I.rows){let O=m6[G]??0.25;for(let g=0;g<Z2;g++){let v=E3(x*31.7+g*7.13+p*0.01);if(v>z)continue;let f=E3(v*91.3+g),W2=E3(f*57.1+x),Q2=p+n*g*I.pitch+(W2-0.5)*0.08,N2=R+a*g*I.pitch,Y2=o+(f-0.5)*0.32+(W2<0.08?Math.PI:0),P2=(f-0.5)*0.24,q2=Q2+Math.cos(o)*P2,C2=N2+Math.sin(o)*P2;E.push(q2),T.push(C2),j.push(X(q2,C2)),J2.push(Y2);let D2=E3(x*3.1+Math.floor(g/6)*17.7),w=D2<O,k2=w?p6[Math.floor(D2/O*3)%3]:w7[Math.floor(f*w7.length*0.999)];$2.push(Math.round(k2[0]*255),Math.round(k2[1]*255),Math.round(k2[2]*255),w||f>0.62?255:0)}}U={px:Float32Array.from(E),pz:Float32Array.from(T),py:Float32Array.from(j),yaw:Float32Array.from(J2),colour:Uint8Array.from($2),count:E.length},N=new Map;for(let p=0;p<U.count;p++){let R=Math.floor(U.px[p]/p8)+","+Math.floor(U.pz[p]/p8);if(!N.has(R))N.set(R,[]);N.get(R).push(p)}let t=l6(),l=k7.high.count,h=new $1.InstancedBufferAttribute(new Float32Array(l*4),4),r=new $1.InstancedBufferAttribute(new Uint8Array(l*4),4,!0);if(h.setUsage($1.DynamicDrawUsage),r.setUsage($1.DynamicDrawUsage),t.setAttribute("iPose",h),t.setAttribute("iColor",r),t.instanceCount=0,Y=new $1.Mesh(t,new $1.ShaderMaterial({uniforms:e3,vertexShader:c6,fragmentShader:d6,side:$1.DoubleSide})),Y.frustumCulled=!1,Y.visible=!1,Z.add(Y),I.sheds.length)B=new $1.Mesh(n6(I.sheds,X),o6()),B.layers.enable(2),Z.add(B);D()}function P(E){if(!I||W===E)return;W=E;for(let T of I.hide)for(let j of J)if(j.architecture?.replace(T,E))break}function D(){let E=A();if(B)B.visible=!!E;if(P(!!E),!E&&Y)Y.visible=!1;M="",H()}function C(E,T){V=[E.clone(),T];let j=A();if(!j){if(Y?.visible)Y.visible=!1,H();return}if(!I){F();return}let J2=T/Math.max(320,innerHeight);if(e3.bikeScale.value=J2,T>j.span||J2>0.12){if(Y.visible)Y.visible=!1,H();return}e3.bikeExtras.value=j.extras&&T<260?1:0;let $2=T*1.35+20,t=$2*0.2,l=[Math.round(E.x/t),Math.round(E.z/t),Math.round(Math.log2(T)*4),j.count].join("/");if(l===M){if(!Y.visible)Y.visible=!0,H();return}M=l;let h=[],r=Math.floor((E.x-$2)/p8),p=Math.floor((E.x+$2)/p8),R=Math.floor((E.z-$2)/p8),n=Math.floor((E.z+$2)/p8);for(let x=r;x<=p;x++)for(let o=R;o<=n;o++){let O=N.get(x+","+o);if(!O)continue;for(let g of O){let v=Math.hypot(U.px[g]-E.x,U.pz[g]-E.z);if(v<$2)h.push(v,g)}}let a=[];for(let x=0;x<h.length;x+=2)a.push(x);if(a.length>j.count)a=a.sort((x,o)=>h[x]-h[o]).slice(0,j.count);let Z2=Y.geometry,G=Z2.attributes.iPose,z=Z2.attributes.iColor;a.forEach((x,o)=>{let O=h[x+1];G.array.set([U.px[O],U.py[O],U.pz[O],U.yaw[O]],o*4),z.array.set(U.colour.subarray(O*4,O*4+4),o*4)}),Z2.instanceCount=a.length,G.clearUpdateRanges(),z.clearUpdateRanges(),G.addUpdateRange(0,a.length*4),z.addUpdateRange(0,a.length*4),G.needsUpdate=z.needsUpdate=!0,Y.visible=a.length>0,H()}return O1(()=>{if(I)D();else F();if(V)C(...V)}),F(),{group:Z,update:C,stats:()=>({loaded:!!I,bikes:U?.count||0,shown:Y?.visible?Y.geometry.instanceCount:0,sheds:I?.sheds.length||0})}}async function Z9($,J,X,H){let _=()=>$.isConnected,Z=(K)=>$.querySelector("#"+K),I=Z("orbit-status"),Q=Z("view"),U=Z("view")?.querySelector(".sky-wash"),N=Z("orbit-canvas"),Y=Z("place"),B=b2.MathUtils.clamp,W=b2.MathUtils.degToRad,V=b2.MathUtils.radToDeg,M={clientWidth:0,clientHeight:0};function A(){M.clientWidth=Q.clientWidth,M.clientHeight=Q.clientHeight}A();let F=new URLSearchParams(location.search).get("pixel")==="1",S=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...S.landscapes,...S.places].map((K)=>[K.id,K])),D=new b2.Raycaster,C=new b2.Vector2,E;function T(K){X?.(!1,K)}let j=(K)=>m1(K,{tries:2,onRetry:(b,c)=>console.warn("Retrying map data",c,b?.message||b)}),J2=B1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:T1}),$2=[r3("art/3d/",J2),j(()=>b3()),B1("data/heritage-trees.json",{fetcher:T1}),B1("data/map-names.json",{fetcher:T1}),j(()=>b3("art/tsinghua/")),r3("art/tsinghua/",r8("catalog")),r8("places"),B1("art/environment/scene.json?v=20261203s",{fetcher:T1}),B1("art/environment/water-tiles.json",{fetcher:T1}),j(()=>s0())],t=0,[l,h,r,p,R,n,a,Z2,G,z]=await Promise.all($2.map((K)=>K.then((b)=>{return H?.(30+Math.round(36*++t/$2.length),"正在载入地形与道路"),b})));Promise.all([l.geometry,n.geometry]).then(z0);let x=l.catalog,o=n.catalog,O=(K,b)=>K>=h.info.bounds[0]&&b>=h.info.bounds[1]&&K<=h.info.bounds[2]&&b<=h.info.bounds[3],g={...h,info:{...h.info,labels:[...h.info.labels,...R.info.labels]},height:(K,b)=>O(K,b)?h.height(K,b):R.height(K,b),set:(K,b)=>{h.set(K,b),R.set(K,b)}};for(let K of a)if(!P.has(K.id))P.set(K.id,{...K,campus:"thu"});for(let K of p){let b=P.get(K.id);P.set(K.id,{...b,...K,name:K.guide?K.name:b?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,b?.name].filter(Boolean))]})}h7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let v={...y7,...v7(x)};x.models=x.models.filter((K)=>!v[K.id]);for(let K of Object.keys(v))P.delete(K);for(let[K,b]of[[x,h],[o,R]])for(let c of K.models){let K2=b.info.offsets[c.id]??b.height(c.origin[0],c.origin[2]);c.origin[1]+=K2,c.bounds[1]+=K2,c.bounds[4]+=K2}try{E=await m1(()=>new b2.WebGLRenderer({canvas:N,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}f7(E.getContext());let f=F&&new URLSearchParams(location.search).get("bake")==="1";if(f)for(let K of Q8)Object.assign(e2(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(f)m8("high","override");E.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let W2=new b2.WebGLRenderTarget(1,1);K7((K)=>{let b=E.getRenderTarget();E.setRenderTarget(W2);try{return E.compileAsync(K,D2,C2)}finally{E.setRenderTarget(b)}});let Q2=$0({tier:o2.tier,deferClimb:!0,ceiling:o2.device?.mobile?"medium":"high"}),N2=$0({tier:"high",slowMs:25}),Y2=!1,P2=0,q2=!1,C2=new b2.Scene;C2.background=new b2.Color(15197654);let D2=new b2.OrthographicCamera(-100,100,100,-100,0.1,1e4),w=new h3(D2,N);function k2(K){w.mouseButtons.LEFT=K?b2.MOUSE.ROTATE:b2.MOUSE.PAN,w.mouseButtons.RIGHT=b2.MOUSE.ROTATE,Z("pan-mode").setAttribute("aria-pressed",String(!K)),Z("rotate-mode").setAttribute("aria-pressed",String(K));let b=F?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",c=F?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(F?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?c:b+"。滚轮缩放。")),$.querySelector(".hint").textContent=b+"　/　滚轮缩放　/　点击建筑定位"}Z("pan-mode").onclick=()=>k2(!1),Z("rotate-mode").onclick=()=>k2(!0),k2(!1),w.minPolarAngle=W(25),w.maxPolarAngle=W(70),w.screenSpacePanning=!1,w.enableDamping=!1,w.rotateSpeed=0.65,w.zoomSpeed=1.05,w.zoomToCursor=!0;let c2=new Map([...x.models,...o.models].map((K)=>[K.id,K]));for(let K of P.values()){let b=K.members?.map((c)=>c2.get(c)).filter(Boolean);if(b?.length)K.bounds=[0,1,2].map((c)=>Math.min(...b.map((K2)=>K2.bounds[c]))).concat([3,4,5].map((c)=>Math.max(...b.map((K2)=>K2.bounds[c]))))}for(let K of x.models)if(!P.has(K.id))P.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let p2=new Intl.Collator("zh-CN",{numeric:!0}),i2=new Set(S.places.map((K)=>K.id)),a2=new Map;for(let K of[...P.values()].sort((b,c)=>p2.compare(b.name,c.name))){let b=i2.has(K.id)?"校园地标":K.district||"建筑";if(!a2.has(b)){let c=document.createElement("optgroup");c.label=b,a2.set(b,c)}a2.get(b).append(new Option(K.name,K.id))}if(a2.has("校园地标"))Y.append(a2.get("校园地标"));for(let[K,b]of a2)if(K!=="校园地标")Y.append(b);let m2=!1,n2=null,q=0,k,m,u="",e=!1,X2,V2,G2,_2,L2,M2,I2=new b2.Group;C2.add(I2);let F2=E0(E),T2=i3(C2,[...h.info.trees,...R.info.trees,...Z2.extraTrees||[],...Z2.streetTrees||[],...Z2.avenueTrees||[]],x2,g.height,Z2.forms,()=>y.invalidate(),o2.tier==="low"?new Set(Z2.streetTrees||[]):new Set,Z2.hedges||[]),y=h0(C2,E,T2,Z2,g.height,x2,()=>{clearTimeout(m),m=setTimeout(z1,180)},Z,_),B2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>_2?.top(K)},g2=a0(P,c2,i2,g,H2,Z("pins"),N),f2=()=>200/D2.zoom,y2=F0(E,G,x2),r2=x7({onLost(){if(delete N.dataset.ready,cancelAnimationFrame(q),q=0,y2.stop(),o2.source!=="override"){let K=Q8.indexOf(o2.tier);if(K>0)m8(Q8[K-1],"recovery")}T("context")},onRestored(){delete N.dataset.ready,F2.invalidate(),y.invalidate(),x2()},onGiveUp:()=>T("graphics")});if(f)window.__bake={look:(K,b,c)=>k1(new b2.Vector3(K,0,b),45,30,c),ready:()=>e&&Boolean(N.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:E,scene:C2,camera:D2,controls:w,env:y,frames:F2,drawScene:(K)=>R2(K),render:()=>h1(),motion:(K)=>{L1=K}};for(let K of["input","change"])$.addEventListener(K,()=>F2.invalidate(),!0);function R2(K){let b=f2(),c=b>900,{farDetail:K2}=e2(),O2=c&&(K2===0||b>1500&&K2<2),w2=!O2?1:K2===0&&b>1500?4:2;h.merge(c,w2),R.merge(c,w2),T2.coarse(O2),G2?.setWide(c),M2?.setWide(c),X2?.setWide(c),V2?.setWide(c),y.focus(w.target,D2);let S2=b>=350;if(S2)X2?.shadowPass(!0),V2?.shadowPass(!0);try{y.renderShadow()}finally{if(S2)X2?.shadowPass(!1),V2?.shadowPass(!1)}E.render(C2,K)}function N1(){if(e&&m2&&_()&&!q)q=requestAnimationFrame(h1)}function x2(){F2.invalidate(),N1()}function h1(){if(q=0,!_())return;if(!r2.canDraw(E.getContext()))return;let K=h.thematic,b=e2(),c=F2.capture(D2,(X1)=>{g.set("waterMask",!0),E2.envHeightMask.value=1;try{R2(X1)}finally{g.set("waterMask",!1),E2.envHeightMask.value=0}},L1&&!F?b.motionScale:1,b.msaa),K2=performance.now();if(L1&&q2&&o2.source!=="override"){let X1=K2-P2;if(!o2.lean&&e2().surfaceDetail&&N2.record(X1)!=="high")S8(!0),N2.reset("high"),Q2.reset(o2.tier);else{let s2=Q2.record(X1);if(s2!==o2.tier)if(Q8.indexOf(s2)>Q8.indexOf(o2.tier)&&o2.lean)S8(!1),Q2.reset(o2.tier);else S8(!1),N2.reset("high"),m8(s2,"auto")}}P2=K2,q2=c.drawn;let O2=e&&!f&&o2.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&f2()<850&&y2.eligible(D2)?1-b2.MathUtils.smoothstep(f2(),600,850):0;if(y2.present(D2,c,O2),B2.center=w.target,g2.render(D2,Q,f2(),u,B2),!N.dataset.ready)N.dataset.ready="true",I.textContent="",X?.(!0),k0();if(B2.coordinates){let{x:X1,z:s2}=w.target,[U1,J8,p1,n1]=R.info.bounds,Z8=X1>=U1&&X1<=p1&&s2>=J8&&s2<=n1;Z("ground-readout").textContent=(116.304+X1/85403.82).toFixed(5)+"° E　"+(39.992-s2/111034.48).toFixed(5)+"° N"+(Z8?"　地形约 "+(g.height(X1,s2)+g.info.datum).toFixed(1)+" m":"")}let w2=V(w.getAzimuthalAngle()),S2=90-V(w.getPolarAngle()),q1=V(Math.atan2(Math.sin(W(w2)),Math.sin(W(S2))*Math.cos(W(w2))));Z("north").style.transform="rotate("+q1+"deg)";{let X1=Z("angle"),s2=Math.round(S2)+"°";if(X1.value!==s2)X1.value=s2,X1.setAttribute("aria-label","俯角 "+s2),X1.title="俯角 "+s2+"（视线与地面的夹角）"}let l1=F?"":(0.12+0.88*b2.MathUtils.smoothstep(f2(),220,1500)).toFixed(2);if(U&&U.style.opacity!==l1)U.style.opacity=l1;N.dataset.azimuth=w2.toFixed(2),N.dataset.pitch=S2.toFixed(2),N.dataset.span=f2().toFixed(2)}let L1=!1,u1;function G1(){if(!e||!m2||!_()||k)return;k=setTimeout(()=>{if(k=0,!_())return;D2.updateMatrixWorld();let K=f2()/Math.max(1,M.clientHeight),b=(M.clientWidth+M.clientHeight)*K;for(let c of[h,R])c.detail(K,w.target,b);G2?.detail(K),X2?.update(D2,M,f2(),u),V2?.update(D2,M,f2(),u),_2?.update(D2,M,f2()),T2.update(w.target,f2()),L2?.update(w.target,f2())},L1?150:85)}function z1(){if(!_())return;let K=new URLSearchParams;if(y.write(K),u)K.set("place",u);if(o2.source==="override")K.set("quality",o2.tier);K.set("at",[w.target.x,w.target.y,w.target.z].map((c)=>c.toFixed(1)).join(",")),K.set("orbit",[V(w.getAzimuthalAngle()),90-V(w.getPolarAngle()),f2()].map((c)=>c.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),J?.();let b=Z("pixel-link");if(b.setAttribute("data-camera-link",""),b.href="index.html?pixel=1#"+K,Z("atlas-link").href="pixel.html#"+K,F)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function M1(){if(n2)n2=null,T2.cut(null)}function d1(){if(n2&&(u!==n2.id||f2()>320||Math.hypot(w.target.x-n2.x,w.target.z-n2.z)>45))M1();A0(D2,w,R.info.bounds),N1(),G1(),clearTimeout(m),m=setTimeout(z1,220)}w.addEventListener("change",d1);function k1(K,b,c,K2){let O2=W(F?45:b),w2=W(F?30:B(c,20,65));w.target.copy(K),D2.position.set(K.x+3600*Math.sin(O2)*Math.cos(w2),K.y+3600*Math.sin(w2),K.z+3600*Math.cos(O2)*Math.cos(w2)),D2.zoom=B(200/K2,w.minZoom,w.maxZoom),D2.updateProjectionMatrix(),w.update(),d1()}let j8=new b2.Vector2;function a1(){if(!_())return;let{clientWidth:K,clientHeight:b}=M,c=K/b;D2.left=-100*c,D2.right=100*c,D2.top=100,D2.bottom=-100,w.minZoom=200/Math.max(5700,6000/c),w.maxZoom=50;let K2=e2(),O2=F?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,K2.maxDpr,Math.sqrt(K2.pixelBudget/(K*b)));N.style.imageRendering=F?"pixelated":"auto";let w2=E.getSize(j8);if(E.getPixelRatio()!==O2||w2.x!==K||w2.y!==b)E.setPixelRatio(O2),E.setSize(K,b,!1);F2.invalidate(),D2.updateProjectionMatrix(),d1()}w.addEventListener("start",()=>{if(clearTimeout(u1),L1)return;L1=!0,$.classList.add("manipulating")}),w.addEventListener("end",()=>{clearTimeout(u1),u1=setTimeout(()=>{if(L1=!1,$.classList.remove("manipulating"),q2=!1,o2.lean&&!Y2)S8(!1),N2.reset("high");if(o2.source!=="override"){let K=Q2.settle();if(Q8.indexOf(K)>Q8.indexOf(o2.tier))S8(!1),N2.reset("high"),m8(K,"auto")}if(!_())return;if(e2().motionScale<1)F2.invalidate();G1(),N1()},360)});let U8=null,W1=null,R1=null,e8=()=>{return U8??=[...h.info.trees,...R.info.trees,...Z2.extraTrees||[],...Z2.streetTrees||[],...Z2.avenueTrees||[]].map(([,K,b,c])=>{let K2=g.height(K,b);return[K,b,K2+8.3*c,K2+2.6*c,3.4*c]}),W1??=T8.flatMap((K)=>K.replaces.map((b)=>c2.get(b)).filter(Boolean).map((b)=>({id:b.id,bounds:b.bounds}))),{boxes:W1,trees:U8}},L=null,d=null;function s(K){if(L)return L[K]||null;d??=B1("data/building-fronts.json").then((b)=>{if(L=b,R1&&u===R1.id&&R1.view?.equals(D2.position)&&D2.zoom===R1.zoom)H2(R1.id)},()=>{L={}});return}function H2(K){if(K==="thu/avenue"){w1("avenue");return}let b=P.get(K),c=b?.bounds?b.members.map((g1)=>c2.get(g1)).filter(Boolean):null,K2=c2.get(K)||(c?{bounds:b.bounds}:null);if(!b)return;u=K,Y.value=K,R1=null,M1();let O2=T8.find((g1)=>g1.place===K&&g1.at),w2,S2;if(K2)S2=K2.bounds,w2=c?new b2.Vector3((S2[0]+S2[3])/2,S2[1],(S2[2]+S2[5])/2):new b2.Vector3(...K2.origin);else if(O2){let[g1,o1]=O2.at,K8=g.height(g1,o1),t1=O2.radius;w2=new b2.Vector3(g1,K8+1,o1),S2=[g1-t1*0.7,K8,o1-t1*0.7,g1+t1*0.7,K8+Math.max(3,Math.min(10,t1*0.6)),o1+t1*0.7]}else w2=g2.anchor(b),S2=[w2.x-3,w2.y-0.5,w2.z-3,w2.x+3,w2.y+3,w2.z+3];let q1=Math.max(0.95,Q.clientWidth/Q.clientHeight),l1=Math.hypot(S2[3]-S2[0],S2[5]-S2[2]),X1=S2[4]-S2[1],s2=Math.max(22,1.24*l1/q1,1.2*(l1*0.48+X1*0.85));if(!K2&&!O2)s2=K==="relation/21716245"?320:135;let U1=n3(K)||(c?.length?n3(c[0].id):null),J8=!U1&&K2&&!c?s(K):null,p1=U1?U1.azimuth:J8?J8[2]:K2||O2?0:V(w.getAzimuthalAngle()),n1=U1?U1.tilt:K2||O2?t3:Math.min(45,90-V(w.getPolarAngle())),Z8=U1?.front||(J8?J8.slice(0,2):null);if(U1)s2=Math.max(s2,30);if(U1?.extent)s2=U1.extent;let A8=w2;if((K2||O2)&&!F){let g1=[X2?.surfaces(),V2?.surfaces()].filter(Boolean);R1=g1.length<2||J8===void 0?{id:K}:null;let o1=S7({meshes:g1,...e8()},(S2[0]+S2[3])/2,(S2[2]+S2[5])/2,Math.min(260,Math.max(90,s2*1.6)),new Set([K,...(c||[]).map((H8)=>H8.id)])),K8=!!(U1||J8);if(!K8&&K2)p1=(S2[3]-S2[0]>=S2[5]-S2[2]?[0,180]:[-90,90]).map((Y8)=>[Y8,u8(o1,S2,Y8,n1,!1)+(Y8===0||Y8===-90?0:0.04)]).sort((Y8,g8)=>Y8[1]-g8[1])[0][0];let t1=j7(o1,S2,p1,B(n1,t3-2,P3),{turn:!0,maxPitch:P3,turnLimit:U1?30:K8?45:90,trees:!K8,entrance:Z8});if(Math.abs(t1.azimuth-p1)>20)Z8=null;p1=t1.azimuth,n1=t1.pitch;let X8=d2(),P1=z7(S2,p1,n1,{entrance:Z8,aspect:Q.clientWidth/Q.clientHeight,free:X8.free,shift:(X8.bottom-X8.top)/2/X8.height,extent:U1?.extent||0,least:U1?30:22});if(s2=P1.extent,A8=new b2.Vector3(...P1.target),B2.focusPin=U1?.front?{id:K,pt:new b2.Vector3(P1.entrance[0],S2[4]+1.3,P1.entrance[1])}:null,u8(o1,S2,p1,n1,!0,P1.entrance)-u8(o1,S2,p1,n1,!1,P1.entrance)>0.05){let H8=W(p1);n2={id:K,x:P1.entrance[0],z:P1.entrance[1],dx:Math.sin(H8),dz:Math.cos(H8),r:B(0.3*P1.width,4,14),length:B(16/Math.tan(W(n1)),25,60)},T2.cut(n2)}}if(k1(A8,p1,n1,s2),R1)R1.view=D2.position.clone(),R1.zoom=D2.zoom}let v2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],l2=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],Y1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],C1=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function d2(){let K=Q.getBoundingClientRect(),b=0,c=0;for(let K2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let O2=K2.getBoundingClientRect();if(!O2.height||O2.bottom<K.top||O2.top>K.bottom)continue;if((O2.top+O2.bottom)/2-K.top<K.height/2){if(!K2.matches(".location")||C1()&&O2.width>0.35*K.width)b=Math.max(b,O2.bottom-K.top)}else c=Math.max(c,K.bottom-O2.top)}return{height:K.height,top:b,bottom:c,free:B((K.height-b-c)/K.height,0.5,1)}}function K1(K,{pitch:b,from:c,to:K2,prefer:O2,side:w2,cost:S2,depth:q1=1.06}){let l1=Q.clientWidth/Q.clientHeight,X1=W(b),s2=null,{height:U1,top:J8,bottom:p1,free:n1}=d2();for(let X8=c;X8<=K2;X8+=5){let P1=W(X8),i8=[Math.sin(P1)*Math.cos(X1),Math.sin(X1),Math.cos(P1)*Math.cos(X1)],H8=[Math.cos(P1),-Math.sin(P1)],Y8=[i8[1]*-Math.sin(P1),i8[2]*Math.cos(P1)-i8[0]*-Math.sin(P1),-i8[1]*Math.cos(P1)],g8=1/0,K3=-1/0,X3=1/0,Y3=-1/0;for(let[N0,H0]of K){let V0=N0*H8[0]+H0*H8[1],D0=N0*Y8[0]+H0*Y8[2];g8=Math.min(g8,V0),K3=Math.max(K3,V0),X3=Math.min(X3,D0),Y3=Math.max(Y3,D0)}let B0=Math.max((Y3-X3)*q1/n1,(K3-g8)*w2/l1),W0=B0*(1+S2*Math.abs(X8-O2));if(!s2||W0<s2.cost)s2={a:X8,cost:W0,extent:B0,cx:(g8+K3)/2,cy:(X3+Y3)/2,xs:H8,up:Y8}}let{xs:Z8,up:A8,cx:g1}=s2,o1=s2.cy+(J8-p1)/2/U1*s2.extent,K8=Z8[0]*A8[2]-Z8[1]*A8[0],t1=new b2.Vector3((g1*A8[2]-Z8[1]*o1)/K8,0,(Z8[0]*o1-g1*A8[0])/K8);k1(t1,s2.a,b,s2.extent)}function H1(){if(u="",Y.value="",C1()){K1([...l2,...Y1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;K1(v2,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function F1(){let K=new URLSearchParams(location.hash.slice(1)),b=v[K.get("place")]||K.get("place"),c=b7(location.hash);if(c)m8(c,"override"),o2.source="override",Q2.reset(c);if(K.get("detail")==="lean"||K.get("detail")==="full")Y2=!0,S8(K.get("detail")==="lean");y.restore(K);let K2=K.get("at")?.split(",").map(Number),O2=K.get("orbit")?.split(",").map(Number);if(K2?.length===3&&O2?.length===3&&[...K2,...O2].every(Number.isFinite)&&O2[2]>0){u=P.has(b)?b:"",Y.value=u,k1(new b2.Vector3(B(K2[0],R.info.bounds[0],R.info.bounds[2]),B(K2[1],-10,100),B(K2[2],R.info.bounds[1],R.info.bounds[3])),O2[0],O2[1],O2[2]);return}if(K.get("view")==="avenue"){w1("avenue");return}if(K.get("view")==="thu"){w1("thu");return}if(K.get("view")==="pku"){w1("pku");return}if(K.get("view")==="all"){H1();return}if(P.has(b)){H2(b);return}H1()}function w1(K){if(u="",Y.value="",K==="all"){H1();return}if(K==="avenue"){k1(new b2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(C1()){if(K==="thu")K1(Y1,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else K1(l2,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(K==="thu")k1(new b2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else k1(new b2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}Z("campus-view").onchange=(K)=>{w1(K.target.value),K.target.value=""},h.onChange(x2),R.onChange(x2),C2.add(h.mesh,R.mesh);let W8=0;function O3(){if(W8++,H?.(W8===2?96:85,W8===2?"正在绘制首帧":"正在组装校园建筑"),W8===2){if(y.invalidate(),e=!0,R1&&u===R1.id&&R1.view?.equals(D2.position)&&D2.zoom===R1.zoom)H2(R1.id)}G1(),x2()}if(X2=a3(I2,l,x2,O3,T,h.thematic,"art/3d/",_),V2=a3(I2,n,x2,O3,T,R.thematic,"art/tsinghua/",_),_2=E7(I2,[{campus:"pku",models:x.models,architecture:X2},{campus:"thu",models:o.models,architecture:V2}],g.height,x2,()=>y.invalidate()),L2=g7(C2,[{campus:"pku",architecture:X2},{campus:"thu",architecture:V2}],g.height,x2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:X2,thuArchitecture:V2,landmarks:_2,streetLife:L2,scene:C2,camera:D2};G2=r0(C2,h,x2,g.height,z);let c8=g0();M2=b0(C2,R,c8,x2),Promise.allSettled([z.heavy,c8,T2.loaded]).then(j0);let d8,L3=new Promise((K)=>{d8=K});Promise.all([B3,L3]).then(()=>{let K=[X2,V2].filter((b)=>b.inView(D2)).map((b)=>b.requestAppearance());return Promise.allSettled(K)}).then(q0),H?.(74,"正在组装校园建筑");{let K=new b2.WebGLRenderTarget(1,1);E.setRenderTarget(K),E.compileAsync(C2,D2).catch(()=>{}).finally(()=>K.dispose()),E.setRenderTarget(null)}let $3=Z("zone-legend"),l8=Z("zone-list"),R3=[[h,G2.data.districts],[R,R.info.districts]].flatMap(([K,b])=>b.map((c,K2)=>{let O2=[1,3,5].map((S2)=>parseInt(c.color.slice(S2,S2+2),16)/255);K.thematic.zoneColors.value[K2].set(...O2);let w2=document.createElement("button");return w2.type="button",w2.textContent=c.name,w2.style.setProperty("--zone",c.color),l8.append(w2),w2.setAttribute("aria-pressed","false"),w2.onclick=()=>{l8.querySelectorAll("button").forEach((U1)=>U1.setAttribute("aria-pressed",String(U1===w2))),h.set("activeZone",-1),R.set("activeZone",-1),K.set("activeZone",K2+1),u="",Y.value="";let[S2,q1,l1,X1]=c.bounds,s2=new b2.Vector3((S2+l1)/2,g.height(...c.center),(q1+X1)/2);k1(s2,0,64,Math.max((l1-S2)*Q.clientHeight/Q.clientWidth,X1-q1)*1.28+35)},{name:c.name,pt:new b2.Vector3(c.center[0],g.height(...c.center)+2,c.center[1])}}));function J3(){g.set("activeZone",0),l8.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),H1()}Z("drive-arrows").onchange=(K)=>{G2.guide.visible=K.target.checked,M2.guide.visible=K.target.checked,x2()},Z("zone-all").onclick=J3,Z("districts").onchange=(K)=>{let b=K.target.checked;if($3.hidden=!b,g.set("districtView",b),B2.zones=b?R3:null,b)J3();z8(),x2()};let A2=new b2.BufferGeometry,V1=[];for(let[K,b]of r.points)V1.push(K,g.height(K,b)+0.15,b);A2.setAttribute("position",new b2.Float32BufferAttribute(V1,3));let N8=new b2.Points(A2,new b2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));N8.visible=!1,N8.renderOrder=3,C2.add(N8),new ResizeObserver(()=>{A(),a1()}).observe(Q),O1(()=>{Q2.reset(o2.tier),a1(),G1(),x2()});function $8(K,b=0){k1(w.target.clone(),V(w.getAzimuthalAngle())+K,90-V(w.getPolarAngle())+b,f2())}function P8(K){D2.zoom=B(D2.zoom*K,w.minZoom,w.maxZoom),D2.updateProjectionMatrix(),w.update(),d1()}Y.onchange=()=>{let K=Y.value;if(Z("find-place").value)Z("find-place").value="",w8();K?H2(K):H1()},Z("fit").onclick=H1,Z("north").onclick=()=>$8(-V(w.getAzimuthalAngle())),Z("plus").onclick=()=>P8(1.35),Z("minus").onclick=()=>P8(0.7407407407407407),Z("turn-left").onclick=()=>$8(-45),Z("turn-right").onclick=()=>$8(45);let f1=Z("map-layers"),G8=Z("layers-button"),C3;function n8(K){if(H3(f1,G8,K),!K)return;let b=P.get(u),c=Z("place-evidence");if(c.replaceChildren(),!b?.source)return;C3??=fetch("data/appearance-references.json").then((K2)=>{if(!K2.ok)throw Error(K2.status);return K2.json()}).catch(()=>{return C3=null,{}}),C3.then((K2)=>{let O2=K2[b.id];if(!O2||u!==b.id||f1.hidden||!c.isConnected)return;let w2=document.createElement("p");if(w2.textContent=O2.note+" ",O2.url){let S2=document.createElement("a");S2.href=O2.url,S2.target="_blank",S2.rel="noreferrer",S2.textContent="复核资料",w2.append(S2)}c.querySelector("[data-appearance]")?.remove(),w2.dataset.appearance="",c.append(w2)}),c.append(document.createTextNode(b.name+(b.heightNote?" · "+b.heightNote:"")+"。"+(b.formNote||"")+" "));for(let[K2,O2]of[[b.source,"位置来源"],[b.guide,b.heightNote?"标高依据":"校方导览"],[b.formSource,"立面资料"]]){if(!K2||!/^https?:/.test(K2))continue;let w2=document.createElement("a");w2.href=K2,w2.target="_blank",w2.rel="noreferrer",w2.textContent=O2,c.append(w2," ")}}G8.onclick=()=>n8(G8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!f1.hidden&&!f1.contains(K.target)&&!G8.contains(K.target)&&!(N3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))n8(!1)}),G8.addEventListener("keydown",(K)=>{if(K.key==="Escape")n8(!1)}),f1.addEventListener("keydown",(K)=>{if(K.key==="Escape")n8(!1),G8.focus()});function z8(){let K=Number(Z("basemap").value),b=K===0,c=b&&!B2.contours;Z("terrain-note").hidden=!B2.contours,B2.flat=!c,y.physical(c&&!Z("districts").checked&&!f1.querySelector("[data-layer=canopyHeights]").checked&&!f1.querySelector("[data-layer=compareWater]").checked),g.set("baseline",K),I2.visible=c;let K2=f1.querySelector("[data-layer=roads]").checked;if(G2.roads.visible=b&&K2,M2.roads.visible=c&&K2,G2.sports.visible=b,M2.sports.visible=c,T2.group.visible=c&&Z("trees").checked,Z("trees").disabled=!c,Z("outline-control").hidden=b,Z("baseline-credit").hidden=b,Z("raster-credit").hidden=b,Z("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)Z("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)Z("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)Z("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";x2()}Z("source-photo").addEventListener("click",()=>{let{x:K,z:b}=w.target,c=Math.max(55,Math.min(650,f2()*0.54)),K2=[116.304+(K-c)/85403.82,39.992-(b+c)/111034.48,116.304+(K+c)/85403.82,39.992-(b-c)/111034.48],O2=new URLSearchParams({bbox:K2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});Z("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+O2}),Z("imagery-link").addEventListener("click",()=>{let{x:K,z:b}=w.target,c=new URL("https://www.arcgis.com/apps/mapviewer/index.html");c.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-b/111034.48].map((K2)=>K2.toFixed(6)).join(","),level:"18"}),Z("imagery-link").href=c.href}),Z("basemap").onchange=z8,Z("outlines").onchange=(K)=>{g.set("outlines",K.target.checked),x2()},Z("trees").onchange=z8,Z("name-density").onchange=(K)=>{B2.density=K.target.value,x2()},Z("history-trees").onchange=(K)=>{N8.visible=K.target.checked,Z("history-legend").hidden=!N8.visible,x2()},Z("coordinates").onchange=(K)=>{B2.coordinates=K.target.checked,Z("ground-readout").hidden=!K.target.checked,Z("map-centre").hidden=!K.target.checked,x2()},Z("laser-points").onchange=(K)=>{B2.laser=K.target.checked,x2()};for(let K of f1.querySelectorAll("[data-layer]"))K.onchange=()=>{let b=K.dataset.layer;if(g.set(b,K.checked),b==="roads")G2.roads.visible=K.checked&&Number(Z("basemap").value)===0,M2.roads.visible=G2.roads.visible&&!B2.contours;if(b==="contours")B2.contours=K.checked,Z("height-legend").hidden=!K.checked,z8();if(b==="canopyHeights"||b==="compareWater")z8();if(b==="canopyHeights")Z("canopy-legend").hidden=!K.checked;if(b==="compareWater")Z("water-legend").hidden=!K.checked;x2()};Z("contour-step").onchange=(K)=>{B2.interval=Number(K.target.value),g.set("interval",B2.interval),f1.querySelector("[data-layer=contours]").checked=!0,g.set("contours",!0),B2.contours=!0,Z("height-legend").hidden=!1,z8(),x2()};let x1=Z("find-place"),o8=[...Y.options].filter((K)=>K.value),p7=new Map(o8.map((K)=>[K.value,K])),m7=(K)=>!!T8.find((b)=>b.place===K||b.replaces.includes(K)||b.clip?.model===K)||!!P.get(K)?.members?.some((b)=>T8.some((c)=>c.replaces.includes(b))),c7=u7(o8.map((K)=>P.get(K.value)||{id:K.value,name:K.textContent}),{landmark:m7,featured:(K)=>i2.has(K.id)||!!K.major,locate:(K)=>{let b=c2.get(K.id),c=b?b.origin:g2.anchor(K);return b?[c[0],c[2]]:[c.x,c.z]}}),d7=(K,b,c)=>{let K2=!1;for(let O2=0,w2=K.length-1;O2<K.length;w2=O2++){let[S2,q1]=K[O2],[l1,X1]=K[w2];if(q1>c!==X1>c&&b<(l1-S2)*(c-q1)/(X1-q1)+S2)K2=!K2}return K2},l7=()=>{let{x:K,z:b}=w.target;return{campus:d7(Y1,K,b)?"thu":"pku",at:[K,b]}},J0={thu:"清华",pku:"北大"},k8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),I1=Z("place-matches"),Z0=new Map(o8.map((K)=>[K,K.parentElement])),Z3=!1;function K0(K){if(!K)return;if(x1.value="",I1.hidden=!0,w8(),H2(K.value),x1.blur(),I1.contains(document.activeElement))Q.focus({preventScroll:!0})}function w8(){let K=x1.value.trim().toLowerCase(),b=l7(),c=K?c7(K,b).map((K2)=>p7.get(K2.id)):o8;if(!I1.hidden)I1.hidden=!K;if(K&&document.activeElement===x1){I1.replaceChildren();for(let K2 of c.slice(0,8)){let O2=document.createElement("button"),w2=document.createElement("small");O2.type="button",O2.append(K2.textContent);let S2=P.get(K2.value)?.campus==="thu"?"thu":"pku",q1=Z0.get(K2).label;w2.textContent=S2===b.campus||q1.includes(J0[S2])?q1:q1+" · "+J0[S2],O2.append(w2),O2.onclick=()=>K0(K2),I1.append(O2)}if(!c.length){let K2=document.createElement("p");K2.textContent="没有匹配的地点",I1.append(K2)}if(!k8.matches){let K2=x1.closest(".location");I1.style.top=K2.offsetTop+K2.offsetHeight+8+"px",I1.style.left=K2.offsetLeft+"px",I1.style.width=Math.max(K2.offsetWidth,300)+"px"}I1.hidden=!1}if(!k8.matches||Z3){if(K||Z3){for(let K2 of a2.values())K2.replaceChildren();for(let K2 of k8.matches?o8:c)Z0.get(K2).append(K2)}Z3=!!K&&!k8.matches,Y.options[0].textContent=K&&!c.length?"没有匹配的地点":"浏览校园",Y.value=Z3?"":u}return c[0]}function X0(){if(k8.matches&&document.activeElement===x1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",X0),x1.onfocus=()=>{X0(),w8()},x1.oninput=w8,x1.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")K0(w8()),K.preventDefault();if(K.key==="ArrowDown"&&!I1.hidden)K.preventDefault(),I1.querySelector("button")?.focus();if(K.key==="Escape")I1.hidden=!0,x1.blur()};let Y0=(K)=>{if(!I1.contains(K.relatedTarget)&&K.relatedTarget!==x1)I1.hidden=!0};x1.addEventListener("focusout",Y0),I1.addEventListener("focusout",Y0),I1.onkeydown=(K)=>{if(K.key==="Escape"){x1.focus(),I1.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp")K.preventDefault(),(K.key==="ArrowDown"?K.target.nextElementSibling:K.target.previousElementSibling||x1)?.focus()},k8.addEventListener("change",()=>{I1.hidden=!0,w8()});let M8=null;N.addEventListener("pointerdown",(K)=>{M8=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),N.addEventListener("pointercancel",()=>M8=null),N.addEventListener("pointermove",(K)=>{if(M8&&Math.hypot(M8[0]-K.clientX,M8[1]-K.clientY)>4)M8=null});function Q0(K,b){if(!e||!I2.visible)return;let c=N.getBoundingClientRect();C.set((K-c.left)/c.width*2-1,1-(b-c.top)/c.height*2),D.setFromCamera(C,D2);let K2=[X2.pick(D),V2.pick(D),_2.pick(D)].filter(Boolean).sort((O2,w2)=>O2.distance-w2.distance)[0];if(K2)H2(K2.id)}N.addEventListener("pointerup",(K)=>{if(M8)Q0(K.clientX,K.clientY);M8=null});let n7=M0(N,{read:()=>({x:w.target.x,z:w.target.z,heading:V(w.getAzimuthalAngle()),pitch:90-V(w.getPolarAngle()),span:f2()}),apply:(K)=>k1(new b2.Vector3(K.x,w.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/w.maxZoom,max:200/w.minZoom}),fixed:()=>F,start:()=>w.dispatchEvent({type:"start"}),end:()=>w.dispatchEvent({type:"end"}),pick:Q0});return window.addEventListener("keydown",(K)=>{if(!_()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":$8(-10);break;case"ArrowRight":$8(10);break;case"ArrowUp":$8(0,5);break;case"ArrowDown":$8(0,-5);break;case"+":case"=":P8(1.25);break;case"-":P8(0.8);break;case"Home":H1();break;default:return}K.preventDefault()}),N.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),r2.lose()}),N.addEventListener("webglcontextrestored",()=>r2.restore()),{resume(K){let b=new URLSearchParams(location.search).get("pixel")==="1",c=b&&new URLSearchParams(location.search).get("panel")==="weather"&&(!m2||K);F=b,w.enableRotate=!F,$.classList.toggle("fixed-projection",F),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",F);for(let O2 of $.querySelectorAll("nav a"))if(O2.dataset.resume===(F?"pixel":"orbit"))O2.setAttribute("aria-current","page");else O2.removeAttribute("aria-current");if(F)k2(!1);else k2(Z("rotate-mode").getAttribute("aria-pressed")==="true");if(Z("north").disabled=F,F)document.title="云上校园 · 等距模式";if(y.resume(),A(),a1(),!m2)k1(new b2.Vector3,40,34,320),m2=!0,K=!0;if(K)F1();if(d8(),c&&Z("env-panel").hidden)Z("env-button").click();z1(),G1(),x2()},suspend(){if(n7.cancel(),y.suspend(),F2.release(),y2.release(),clearTimeout(u1),L1=!1,$.classList.remove("manipulating"),clearTimeout(m),clearTimeout(k),k=0,cancelAnimationFrame(q),q=0,n8(!1),Z("env-button").getAttribute("aria-expanded")==="true")Z("env-button").click()},flush:z1}}export{Z9 as mountOrbit};
