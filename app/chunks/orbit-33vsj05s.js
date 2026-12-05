import{a as r1,b as H0,c as C7,d as T7,e as q7,f as S7}from"./app-446gnjqa.js";import{ta as h3,ua as p1,va as W1,wa as R7}from"./app-tjp4s7qw.js";import{Aa as D8,Ba as V8,Ca as P3,xa as A3,ya as S0,za as h8}from"./app-g8rkwkwh.js";import{$a as J3,Qa as $3,Ra as l1,Sa as d2,Ta as s2,Ua as F8,Va as j8,Wa as _1,Xa as E7,Ya as L7,Za as d3}from"./app-tfttadk6.js";import{Wb as n}from"./app-31d609tq.js";function X0($,J,K,Q,I){let X=K.heading*Math.PI/180,G=K.span/I,Y=($-Q/2)*G,D=(J-I/2)*G/Math.sin(K.pitch*Math.PI/180);return[Y*Math.cos(X)+D*Math.sin(X),D*Math.cos(X)-Y*Math.sin(X)]}function Y0([$,J]){let K=J.x-$.x,Q=J.y-$.y;return{x:($.x+J.x)/2,y:($.y+J.y)/2,distance:Math.max(1,Math.hypot(K,Q)),angle:Math.atan2(Q,K)}}function x7($,J,K){if(K)return"transform";let[Q,I]=J.map((Y,D)=>({x:Y.x-$[D].x,y:Y.y-$[D].y})),X=Math.hypot(Q.x+I.x,Q.y+I.y)/2,G=Math.hypot(Q.x-I.x,Q.y-I.y)/2;if(X>=5&&X>G*1.4&&Q.x*I.x+Q.y*I.y>0)return"orbit";if(G>=5)return"transform";return null}function b7($,J,K,Q,I,X,G,Y){let D={...$},N=J[0],B=K[0];if(K.length===2){if(N=Y0(J),B=Y0(K),Q==="orbit")return D.heading-=(B.x-N.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(B.y-N.y)*0.22)),D;D.span=Math.min(Y.max,Math.max(Y.min,$.span*N.distance/B.distance));let M=B.angle-N.angle;if(!I)D.heading+=Math.atan2(Math.sin(M),Math.cos(M))*180/Math.PI}let V=X0(N.x,N.y,$,X,G),W=X0(B.x,B.y,D,X,G);return D.x+=V[0]-W[0],D.z+=V[1]-W[1],D}function Q0($,{read:J,apply:K,limits:Q,fixed:I,start:X,end:G,pick:Y}){let D=new Map,N=[],B=[],V=null,W=null,M=0,U=()=>Array.from(D.values());function _(){if(cancelAnimationFrame(M),M=0,!D.size||D.size>2)return;let w=U();if(w.every((j,t)=>j.x===N[t].x&&j.y===N[t].y))return;if(w.length===2){let j=x7(B,w,I());if(j)V=j,B=w;if(!V)return}if(w.length===1&&W)return;K(b7(J(),N,w,V,I(),$.clientWidth,$.clientHeight,Q())),N=w}function A(){N=U(),B=N,V=null}function x(w){let j=$.getBoundingClientRect();return{x:w.clientX-j.left,y:w.clientY-j.top}}function P(w){if(w.pointerType!=="touch")return;w.stopImmediatePropagation(),_();let j=x(w);if(W=D.size===0?j:null,!D.size)X();D.set(w.pointerId,j),$.setPointerCapture(w.pointerId),A()}function H(w){if(!D.has(w.pointerId))return;w.stopImmediatePropagation();let j=x(w);if(W&&Math.hypot(W.x-j.x,W.y-j.y)>4)W=null;if(D.set(w.pointerId,j),!M)M=requestAnimationFrame(_)}function E(w){if(!D.has(w.pointerId))return;if(w.stopImmediatePropagation(),w.type==="pointerup")H(w);else W=null;if(_(),D.delete(w.pointerId),A(),!D.size){if(G(),W)Y(w.clientX,w.clientY)}W=null}function T(){cancelAnimationFrame(M),M=0,W=null;let w=[...D.keys()];D.clear(),A();for(let j of w)if($.hasPointerCapture(j))$.releasePointerCapture(j);if(w.length)G()}for(let[w,j]of Object.entries({pointerdown:P,pointermove:H,pointerup:E,pointercancel:E,lostpointercapture:E}))$.addEventListener(w,j,!0);return window.addEventListener("blur",T),{cancel:T}}import*as Z1 from"three";import*as i2 from"three";var T2={envSun:{value:new i2.Vector3(0,1,0)},envBeam:{value:new i2.Vector3(1,1,1)},envSky:{value:new i2.Vector3(0.7,0.7,0.7)},envGround:{value:new i2.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new i2.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new i2.Vector4(-1704,-3168,5124,4512)},envWind:{value:new i2.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new i2.Vector4},envPhenology:{value:new i2.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new i2.Vector3},envFocus:{value:new i2.Vector3},envEye:{value:new i2.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new i2.Matrix4},envTopInfo:{value:new i2.Vector4(640,200,0,0)},envHeightMask:{value:0}},f7=[0.085,0.16,0.33],v7=[0.05,0.06,0.07];function F3($,J){let K=Math.max($,-3),Q=1/(Math.sin(K*Math.PI/180)+0.15*Math.pow(K+3.885,-1.253));return f7.map((I,X)=>Math.exp(-(I+v7[X]*(1+4*J))*Q))}var B0=($,J,K)=>{return $=Math.min(1,Math.max(0,($-J)/(K-J))),$*$*(3-2*$)},_3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function O3({alt:$,cloud:J,rain:K,snow:Q,haze:I,day:X,twilight:G,daylight:Y}){let D=(f,h)=>Math.exp(-(((X-f)/h)**2)),N=D(205,60),B=D(15,50)+D(365,50),V=0.08+0.1*N-0.03*B+0.6*I+0.15*K,W=F3(60,V),M=F3(Math.max($,-1),V).map((f,h)=>(f/W[h])**0.6),U=F3(Math.max($,6),V).map((f,h)=>(f/W[h])**0.6),_=_3(U),A=[1.42,0.88,0.47],x=1-B0($,-1,7),P=U.map((f,h)=>f/_*(1-x)+A[h]*x),H=B0($,-1,0.6),E=Math.max(_3(M),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),T=0.92+0.06*Y,w=P.map((f)=>T*f*E*H*(1-J*0.94)),j=J*G*(0.3+0.08*Y-0.07*K+0.06*Q),t=(0.72-0.14*Y*(1-J))*(1-J)+J,$2=[(0.46+0.1*G+0.3*Y)*t+j,(0.55+0.09*G+0.255*Y)*t+j*0.97,(0.69+0.03*G+0.22*Y)*t+j*0.9],q=_3($2),z=Math.min(1,V*0.9+I*0.6);$2=$2.map((f,h)=>f*(1-z)+q*[1.03,1,0.96][h]*z);let b=$2.map((f,h)=>f*[0.7,0.66,0.56][h]+w[h]*0.16*[1,0.96,0.88][h]);return{beam:w,sky:$2,ground:b}}function N0($,J,K){let Q=null,I=0,X=new i2.OrthographicCamera;X.layers.set(2);let G=new i2.Color(16777215);return{render(Y,D,N){if(I!==N)Q?.dispose(),Q=new i2.WebGLRenderTarget(N,N,{minFilter:i2.NearestFilter,magFilter:i2.NearestFilter,generateMipmaps:!1}),I=N;let B=new i2.Box3().setFromPoints(D),V=B.getCenter(new i2.Vector3);X.position.set(V.x,B.max.y+10,V.z),X.up.set(0,0,-1),X.lookAt(V.x,B.min.y,V.z),X.updateMatrixWorld();let W=Math.max(B.max.x-B.min.x,B.max.z-B.min.z);Object.assign(X,{left:-W/2,right:W/2,top:W/2,bottom:-W/2,near:1,far:B.max.y-B.min.y+20}),X.updateProjectionMatrix(),J.envTopMatrix.value.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),J.envTopInfo.value.set(W,X.far-X.near,0,0);let{background:M,overrideMaterial:U}=Y,_=$.getRenderTarget();Y.background=G,Y.overrideMaterial=K,$.setRenderTarget(Q),$.render(Y,X),$.setRenderTarget(_),Y.overrideMaterial=U,Y.background=M,J.envTop.value=Q.texture},dispose(){Q?.dispose(),J.envTop.value=null}}}var F1=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${r1[0]}.0,${r1[1]}.0))/vec2(${r1[2]-r1[0]}.0,${r1[3]-r1[1]}.0)).rgb;}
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
  float seam=1.-smoothstep(joint*.5,joint*1.6,min(edge.x,edge.y));
  float speck=(grainNoise(floor(p*40.))-.5)*.05;
  vec3 colour=base*(1.+tone*broad+speck*fine);
  return colour*(1.-.26*seam*fine);
}
vec3 grassDetail(vec3 base,vec2 p,float px){
  float fine=1.-smoothstep(.012,.06,px),mid=1.-smoothstep(.12,.7,px),broad=1.-smoothstep(.5,3.,px);
  // Campus lawns are a deeper, cooler green than the flat map swatch: sunlit turf in
  // photos sits near #566826, so the swatch is pulled down toward it (lighter, for a map).
  base*=vec3(.64,.72,.58);
  if(broad<=0.)return base;
  float blades=fine>0.?(grainNoise(floor(p*28.))-.5)*.12:0.;
  if(envTier<.5)return base*(1.+blades*fine);
  if(fine>0.)blades+=(grainNoise(floor(p*11.+3.))-.5)*.10;
  float clumps=mid>0.?(softNoise(p*1.7)-.5)*.16+(grainNoise(floor(p*.55))-.5)*.10:0.;
  float worn=smoothstep(.62,.9,softNoise(p*.13+2.))*.14;
  vec3 colour=base*(1.+blades*fine+clumps*mid);
  colour=mix(colour,colour*vec3(1.08,.98,.82),worn*broad);
  return colour;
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
`;function W0($,J,K){let Q=new Z1.Scene,I=new Z1.Camera,X=new Z1.Frustum,G=new Z1.Matrix4,Y=J.map(([H,E])=>new Z1.Box3(new Z1.Vector3(H,-12,E),new Z1.Vector3(H+64,20,E+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),N={...T2,frame:{value:null},crop:{value:new Z1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new Z1.Matrix4},upUV:{value:new Z1.Vector2}},B=new Z1.Vector4,V=new Z1.ShaderMaterial({uniforms:N,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),W=new Z1.Mesh(new Z1.PlaneGeometry(2,2),V);W.frustumCulled=!1,Q.add(W);let M,U;function _(){clearTimeout(M),cancelAnimationFrame(U)}function A(){if(document.hidden||!N.frame.value)return;if(N.seconds.value=performance.now()/1000,$.render(Q,I),N.waves.value>0&&!D.matches)M=setTimeout(()=>{U=requestAnimationFrame(A)},40)}function x(H){return H.updateMatrixWorld(),X.setFromProjectionMatrix(G.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse)),Y.some((E)=>X.intersectsBox(E))}function P(){if(_(),!document.hidden)K()}return D.addEventListener("change",P),document.addEventListener("visibilitychange",P),{eligible(H){return!D.matches&&!document.hidden&&x(H)},present(H,E,T){_(),N.frame.value=E.texture,N.crop.value.copy(E.crop),N.waves.value=T,N.toWorld.value.multiplyMatrices(H.matrixWorld,H.projectionMatrixInverse),B.set(0,1,0,0).applyMatrix4(H.matrixWorldInverse).applyMatrix4(H.projectionMatrix),N.upUV.value.set(B.x*0.5,B.y*0.5),A()},stop:_,release(){_(),N.frame.value=null}}}function V0($,J,K){let[Q,I,X,G]=H0.bounds,Y=360,D=J.getAzimuthalAngle(),N=J.getPolarAngle(),B=Math.sin(D),V=Math.cos(D),W=Math.max(0.1,Math.cos(N)),M=Math.sin(N)/W,U=($.right-$.left)/($.top-$.bottom),_=U*Math.abs(V)+Math.abs(B)/W,A=U*Math.abs(B)+Math.abs(V)/W,x=Math.min((X-Q-720)/_,(G-I-720)/A),P=Math.min(($.top-$.bottom)/$.zoom,x),H=J.target,E=(f,h,s)=>Math.max(h,Math.min(s,f));H.y=E(H.y,-10,100);let T=P*_/2,w=P*A/2,j=H.y*M*B,t=H.y*M*V;H.x=E(H.x,Math.max(K[0],Q+360+T+j),Math.min(K[2],X-360-T+j)),H.z=E(H.z,Math.max(K[1],I+360+w+t),Math.min(K[3],G-360-w+t));let $2=P*0.65*M+500,q=Math.max(3600,$2+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(q).add(H);let z=($.top-$.bottom)/P,b=q+$2+400;if(Math.abs($.zoom-z)>0.0000000001||Math.abs($.far-b)>0.001)$.zoom=z,$.far=b,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as j1 from"three";function D0($){let J=new j1.OrthographicCamera,K=new j1.Matrix4,Q=new j1.Matrix4,I=new j1.Vector2,X=new j1.Vector4,G={texture:null,crop:X,drawn:!1},Y=new Map,D=null,N="",B=!1;function V(W){K.copy(Q).multiply(W.matrixWorld).multiply(W.projectionMatrixInverse);let M=K.elements;X.set(M[0],M[5],(1+M[12]-M[0])/2,(1+M[13]-M[5])/2)}return{invalidate(){B=!1},release(){for(let W of Y.values())W.dispose();Y.clear(),D=null,N="",G.texture=null,B=!1},capture(W,M,U=1,_=4){if(W.updateMatrixWorld(),$.getDrawingBufferSize(I),U<1)I.set(Math.max(1,Math.round(I.x*U)),Math.max(1,Math.round(I.y*U)));_=Math.min(_,$.capabilities.maxSamples);let A=U+"/"+_;if(A!==N)N=A,B=!1,D=Y.get(N)||null;G.drawn=!1;let x=0.87,P=I.x+2*Math.ceil(I.x*(1/x-1)/2),H=I.y+2*Math.ceil(I.y*(1/x-1)/2);if(!D){D=new j1.WebGLRenderTarget(P,H,{minFilter:j1.LinearFilter,magFilter:j1.LinearFilter,generateMipmaps:!1,samples:_}),Y.set(N,D);for(let[E,T]of Y)if(Y.size>2&&T!==D)T.dispose(),Y.delete(E)}else if(D.width!==P||D.height!==H)D.setSize(P,H),B=!1;if(B)V(W);if(!B||J.quaternion.angleTo(W.quaternion)>0.000001||Math.abs(Math.log(X.x/x))>0.065||X.z<0||X.w<0||X.x+X.z>1||X.y+X.w>1){J.copy(W),J.left*=P/I.x,J.right*=P/I.x,J.top*=H/I.y,J.bottom*=H/I.y,J.updateProjectionMatrix(),J.updateMatrixWorld(),Q.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse);let E=$.getRenderTarget();$.setRenderTarget(D);try{M(J)}finally{$.setRenderTarget(E)}B=!0,G.drawn=!0,V(W)}return G.texture=D.texture,G}}}import*as N1 from"three";import*as U0 from"three";function a1($,J){let K=globalThis.campusEarly,Q=K?.get($);if(Q)return K.delete($),Q;return fetch($,J)}function a8(){let $;return{promise:new Promise((K)=>{$=K}),open:$}}var M0=a8(),G0=a8(),I0=a8(),t8=M0.promise,X8=G0.promise,y7=I0.promise;function F0(){G0.open()}var _0=a8(),v8=_0.promise.then(()=>H8());function O0(){_0.open()}function A0(){M0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function P0(){I0.open()}var H8=()=>y7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function h7($,J=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...J&&{imageOrientation:"flipY"}})}catch{}let K=URL.createObjectURL($);try{let Q=new Image;return Q.src=K,await Q.decode(),Q}finally{URL.revokeObjectURL(K)}}async function L1($,{priority:J,cache:K,flipY:Q=!1}={}){let I={...J&&{priority:J},...K&&{cache:K}},X=await(J||K?fetch($,I):a1($));if(!X.ok)throw Error($+" "+X.status);let G=await h7(await X.blob(),Q),Y=new U0.Texture(G);return Y.flipY=Q&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Y.needsUpdate=!0,Y}import*as q1 from"three";function e8($,J,K,Q){let I=K.reduce((U,_)=>U+_.position.length/3,0),X=Object.fromEntries(Object.entries(Q).map(([U,_])=>[U,new Float32Array(I*_)])),G=Object.fromEntries(Object.entries(X).map(([U,_])=>[U,new q1.BufferAttribute(_,Q[U])])),Y=()=>{let U=new q1.BufferGeometry;for(let[_,A]of Object.entries(G))U.setAttribute(_,A);return U},D=[],N=X.position,B=new q1.Vector3,V=0;for(let U of K){let _=U.position.length/3;for(let[H,E]of Object.entries(X))E.set(U[H],V*Q[H]);let A=Y();A.setDrawRange(V,_);let x=A.boundingBox=new q1.Box3;for(let H=V;H<V+_;H++)x.expandByPoint(B.fromArray(N,H*3));A.boundingSphere=x.getBoundingSphere(new q1.Sphere);let P=new q1.Mesh(A,J);$.add(P),D.push(P),V+=_}let W=Y();W.boundingBox=D.reduce((U,_)=>U.union(_.geometry.boundingBox),new q1.Box3),W.boundingSphere=W.boundingBox.getBoundingSphere(new q1.Sphere);let M=new q1.Mesh(W,J);return M.visible=!1,$.add(M),{setWide(U){if(M.visible===U)return;M.visible=U;for(let _ of D)_.visible=!U}}}var E0="art/tsinghua/";async function y8($){return W1(E0+$+".json",{options:{cache:"no-cache"},fetcher:a1})}async function L0(){await X8;let[$,J,K]=await Promise.all([W1(E0+"street-mesh.bin.gz",{read:"blob"}),y8("field-lines"),y8("oneway")]),Q=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(Q.length%7)throw Error("Incomplete regional pavement mesh");return{packed:Q,lines:J,directions:K}}function R0($,J,K,Q){let I=new N1.Group,X=new Map,G=null,Y=!1,D=()=>new N1.BufferGeometry().setAttribute("position",new N1.Float32BufferAttribute([],3)),N=new N1.Mesh(D(),new N1.MeshBasicMaterial({color:14737102,side:N1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),B=new N1.Mesh(D(),new N1.MeshBasicMaterial({color:16772013,side:N1.DoubleSide}));B.visible=!1,I.add(B),$.add(I,N),Promise.all([K,H8()]).then(([W])=>V(W)).catch((W)=>console.error("Regional streets",W));function V({packed:W,lines:M,directions:U}){let _=new N1.ShaderMaterial({uniforms:J.thematic,side:N1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${F1}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);if(envPhysical>.5)c=mix(campusInk(city,true),c,smoothstep(.05,.98,city.g));
        gl_FragColor=vec4(sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.),waterMask?.97:1.);}`});for(let P=0;P<W.length;P+=7){let H=W[P+6],E=Math.floor(W[P]/24000)+","+Math.floor(W[P+1]/24000);if(!X.has(E))X.set(E,{pos:[],kind:[]});let T=X.get(E);for(let w=0;w<3;w++){let j=W[P+w*2]/100,t=W[P+w*2+1]/100,$2=H===1?0.19:H===2?0.11:H===3?0.13:0.23+(H-4)*0.035;T.pos.push(j,J.height(j,t)+$2,t),T.kind.push(H)}}if(X.size)G=e8(I,_,[...X.values()].map((P)=>({position:P.pos,roadType:P.kind})),{position:3,roadType:1}),G.setWide(Y);let A=[];for(let P of M)for(let H=1;H<P.length;H++){let q=function(z,b){let f=E[0]+(T[0]-E[0])*z+j*b,h=E[1]+(T[1]-E[1])*z+t*b;return[f,J.height(f,h)+0.06,h]},E=P[H-1],T=P[H],w=Math.hypot(T[0]-E[0],T[1]-E[1]);if(w<0.01)continue;let j=(T[1]-E[1])*0.09/w,t=(E[0]-T[0])*0.09/w,$2=Math.ceil(w/3);for(let z=0;z<$2;z++){let b=z/$2,f=(z+1)/$2;for(let h of[q(b,-1),q(f,-1),q(f,1),q(b,-1),q(f,1),q(b,1)])A.push(...h)}}N.geometry.dispose(),N.geometry=new N1.BufferGeometry,N.geometry.setAttribute("position",new N1.Float32BufferAttribute(A,3));let x=[];for(let[P,H,E,T]of U)for(let[w,j]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let t=P+w*E-j*T,$2=H+w*T+j*E;x.push(t,J.height(t,$2)+0.53,$2)}B.geometry.dispose(),B.geometry=new N1.BufferGeometry,B.geometry.setAttribute("position",new N1.Float32BufferAttribute(x,3)),Q()}return{roads:I,sports:N,guide:B,setWide(W){Y=W,G?.setWide(W)}}}import*as x2 from"three";function u7($,J,K,Q,I){let X=document.createElement("canvas");X.width=X.height=$*2;let G=X.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Y=K==="rain"||K==="mixed"||K==="hail",D=Y?J?14800:10500:J?22500:16500,N=Math.round($*$*Q/D),B=Math.ceil(Math.sqrt(N)),V=Math.ceil(N/B);for(let W=0;W<N;W++){let M=(W%B+0.09+Math.random()*0.82)*$/B,U=(Math.floor(W/B)+0.12+Math.random()*0.7)*$/V,_=0.65+Math.random()*0.35;if(G.globalAlpha=_,G.beginPath(),K==="rain"||Y&&W%3!==0){let A=(J?8:4)*_;G.moveTo(M,U),G.lineTo(M+A*0.16,U+A),G.lineWidth=J?1:0.75,G.strokeStyle=J?"#e4eff870":I?"#b7d2e748":"#c2d6e05a",G.stroke()}else G.arc(M,U,(K==="grains"||K==="hail"?1.1:J?1.9:1.25)*_,0,2*Math.PI),G.fillStyle=J?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+X.toDataURL()+")"}function C0($,J){let K=$.querySelector(".sky-wash"),Q=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,X="clear",G=!1,Y=!1,D=!0;function N(){let{particles:B,rain:V,snow:W}=V8[X],M=D&&!G&&!document.hidden&&!Q.matches&&B&&$.isConnected;if(M){let U=X+(Y?"-night":"");if(J.dataset.tile!==U){if(!I.has(U))I.set(U,[331,463].map((x,P)=>u7(x,P===1,B,0.45+3.6*Math.max(V*V,W*W),Y)));let[_,A]=I.get(U);J.style.setProperty("--far-particles",_),J.style.setProperty("--near-particles",A),J.dataset.tile=U,J.dataset.weather=["rain","hail"].includes(B)?"rain":"snow",J.dataset.heavy=String(W>0.8)}}J.hidden=!M}return document.addEventListener("visibilitychange",N),Q.addEventListener("change",N),{update(B,V,W,M){X=B,Y=V<0.35,D=M,K.hidden=!M;let U=V8[B],_=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25;K.dataset.tone=Y?"night":W<-1.5&&!_?"blue":W<8&&!_?"dusk":U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":U.cloud>0.3?"cloud":"clear",N()},suspend(){G=!0,N()},resume(){G=!1,N()}}}var R1=x2.MathUtils.smoothstep,p7={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},m7=new x2.Vector3;function T0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let J=Date.parse($+"T12:00:00Z");return Number.isFinite(J)&&new Date(J).toISOString().slice(0,10)===$}function q0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var L8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function c7($){let J=O3($),{alt:K}=$,Q=1+0.6*(1-R1(K,2,12))*(1-R1(-K,1.5,7));if(Q>1){for(let W of["sky","ground"])J[W]=J[W].map((M)=>M*Q);J.beam=J.beam.map((W)=>W*(1+(Q-1)*0.5))}let I=R1(K,3,14);if(I<=0)return J;let X=O3({...$,alt:Math.max(K,55),daylight:1}),G=L8(J.beam),Y=L8(X.beam);if(G>0.0001&&Y>0.0001)J.beam=J.beam.map((W,M)=>W+(X.beam[M]*G/Y-W)*0.85*I);let D=(W)=>L8(W.beam)*Math.max(0,Math.sin(K*Math.PI/180))+L8(W.sky),N=Math.max(0,Math.sin(55*Math.PI/180)),B=L8(X.beam)*N+L8(X.sky),V=1+(Math.min(1.25,Math.max(1,Math.sqrt(B/Math.max(0.05,D(J)))))-1)*I;for(let W of["beam","sky","ground"])J[W]=J[W].map((M)=>M*V);return J}function j0($,J,K,Q,I,X,G,Y,D){let N=C0(Y("view"),Y("precipitation")),B=h8(),V=B.date,W=B.minutes,M="clear",U=!0,_=!0,A=!0,x=null,P,H=null,E=0,T=!0,w=0,j=null,t=!1,$2="campus-weather-beijing-v2";try{let l=JSON.parse(localStorage.getItem($2));if(l)j=P3(l)}catch{}let q=39.992,z=116.304,b="",f,h,s="",K2=-1,Y2=new x2.Color,F2=new x2.Color(5269121),F=new x2.Color(15197654),O=new x2.Color(11197178),g=new x2.Color(14411241),v=new x2.Color(13547952),L=()=>Math.min(s2().shadowSize,J.capabilities.maxTextureSize),S=L(),e=new x2.WebGLRenderTarget(S,S,{minFilter:x2.NearestFilter,magFilter:x2.NearestFilter,generateMipmaps:!1}),i=new x2.OrthographicCamera;i.layers.set(2);let D2=new x2.MeshDepthMaterial({depthPacking:x2.RGBADepthPacking,side:x2.DoubleSide}),J2=N0(J,T2,D2);_1(()=>{A=!0,X()});let H2=new x2.Color(16777215),u=new x2.Vector3(760,0,-900),V2=new x2.DataTexture(new Uint8Array([255,255,255,255]),1,1);V2.needsUpdate=!0;let m2=Y("view").querySelector(".sky-wash"),w2,G2=[],r=[],q2="",$1,J1=new x2.Vector3;for(let l of[Q.bounds[0],Q.bounds[2]])for(let Q2 of[Q.bounds[1],Q.bounds[3]])for(let h2 of[-20,150])G2.push(new x2.Vector3(l,h2,Q2));T2.envShadow.value=e.texture,T2.envMapSize.value=S,_1(()=>{let l=L();if(l===e.width)return;e.setSize(l,l),T2.envMapSize.value=l,A=!0,X()});let Q1=null;function B1(){Q1??=X8.then(()=>L1("art/environment/lamps.webp")).then((l)=>{l.format=x2.RedFormat,T2.envLampMap.value=l,X()},(l)=>{Q1=null,console.warn("Lamp map",l)})}let[l2,R,p,y]=Q.bounds;T2.envLampBounds.value.set(l2,R,p-l2,y-R);let d=new x2.BufferGeometry;d.setAttribute("position",new x2.Float32BufferAttribute(Q.lamps.flatMap(([l,Q2])=>[l,I(l,Q2)+5.2,Q2]),3));let a=new x2.Points(d,new x2.ShaderMaterial({uniforms:T2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(a);function Z2(){h=A3(V,W,q,z);let l=V+" "+q.toFixed(3)+" "+z.toFixed(3);if(l!==b)b=l,f=S0(V,q,z),Y("env-transit").textContent="太阳正午 "+D8(f[2])+"　高度 "+A3(V,f[2],q,z).apparent.toFixed(1)+"°";let Q2=h.apparent,h2=R1(Q2,-8,5),E2=1-R1(Q2,1,29),z2=V8[M],o2=H??z2.cloud,c2=z2.rain,n2=z2.snow,y2=z2.haze;if(x){let L2=R1(performance.now()-x.start,0,6000);if(o2=x2.MathUtils.lerp(x.from.x,o2,L2),c2=x2.MathUtils.lerp(x.from.y,c2,L2),n2=x2.MathUtils.lerp(x.from.z,n2,L2),y2=x2.MathUtils.lerp(x.from.w,y2,L2),clearTimeout(P),L2<1&&D()&&!document.hidden)P=setTimeout(Z2,450);else x=null}if(T&&Number.isFinite(j?.bearing)&&Number.isFinite(j.wind)){let L2=j.bearing*Math.PI/180;T2.envWind.value.set(-Math.sin(L2),Math.cos(L2),j.wind)}else T2.envWind.value.set(0.86,0.51,2.5);let n1=R1(Q2,4,35),M1=(Date.parse(V+"T12:00Z")-Date.parse(V.slice(0,4)+"-01-01T12:00Z"))/86400000+1,k1=M1>=355||M1<=46;T2.envIce.value=Number(k1||!T&&M==="heavySnow");let D1=c7({alt:Q2,cloud:o2,rain:c2,snow:n2,haze:y2,day:M1,twilight:h2,daylight:n1});T2.envSun.value.fromArray(h.direction),T2.envBeam.value.fromArray(D1.beam),T2.envSky.value.fromArray(D1.sky),T2.envGround.value.fromArray(D1.ground);let P1=R1(Q2,-6,-1.5)*(1-R1(Q2,2,9))*(1-o2*0.82)*(1-y2*0.6);if(T2.envSky.value.x+=0.045*P1,T2.envSky.value.y+=0.012*P1,T2.envDark.value=1-R1(Q2,-6,-0.5),T2.envDark.value>0.01)B1();N.update(M,h2,Q2,_),Y("view").parentElement.classList.toggle("night-ui",_&&Q2<-1.5),T2.envWeather.value.set(o2,c2,n2,y2);let G1=(Date.parse(V+"T12:00Z")-Date.parse(V.slice(0,4)+"-01-01T12:00Z"))/86400000+1,b1=R1(G1,68,114)*(1-R1(G1,285,325)),C=R1(G1,64,90)*(1-R1(G1,99,135)),o=R1(G1,245,295)*(1-R1(G1,306,331));T2.envPhenology.value.set(b1,C,o,1-b1),K.season(b1,G1),Y2.copy(F2).lerp(O,h2).lerp(v,P1*0.53).lerp(g,o2*0.8*h2),$.background=_?Y2:F,T2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),a.visible=_&&T2.envDark.value>0.04,Y("env-date-value").textContent=V,Y("env-time-value").textContent=D8(W),Y("env-date").value=V,Y("env-time").value=D8(W),Y("env-slider").value=W,Y("env-weather").value=T?"auto":M,Y("env-slider").style.setProperty("--progress",W/1439*100+"%"),Y("env-live").setAttribute("aria-pressed",String(U)),Y("env-sun").textContent="太阳高度 "+h.apparent.toFixed(1)+"°　方位 "+h.azimuth.toFixed(1)+"°",Y("env-events").textContent="日出 "+D8(f[0])+"　日落 "+D8(f[1]),Y("env-shadow-length").textContent=Q2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(Q2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let m=_?Math.min(1,0.6+0.4*h2):1;if(K2!==m)K2=m,$.traverse((L2)=>{if(L2.material?.isMeshBasicMaterial)L2.material.userData.dayColor??=L2.material.color.clone(),L2.material.color.copy(L2.material.userData.dayColor).multiplyScalar(m**2)});let M2=[V,W,Math.round(z*10),Math.round(q*10),b1,_].join("/");A=A||M2!==s,s=M2,X()}function W2(){let l=_&&h.apparent>0;T2.envShadowOn.value=l?1:0;let Q2=_&&s2().ambientOcclusion&&r.length>0;if(!Q2)T2.envAO.value=0;if(!A||!l&&!Q2)return;if(A=!1,Q2)J2.render($,r,1024),T2.envAO.value=1;if(!l)return;J1.copy(T2.envSun.value),i.position.copy(u).addScaledVector(T2.envSun.value,6200),i.lookAt(u),i.updateMatrixWorld();let h2=new x2.Box3().setFromPoints((r.length?r:G2).map((n2)=>n2.clone().applyMatrix4(i.matrixWorldInverse)));Object.assign(i,{left:h2.min.x-2,right:h2.max.x+2,top:h2.max.y+2,bottom:h2.min.y-2,near:Math.max(0.1,-h2.max.z-5),far:-h2.min.z+5}),i.updateProjectionMatrix(),T2.envShadowMatrix.value.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),T2.envShadowTexel.value=(i.right-i.left)/e.width;let{background:E2,overrideMaterial:z2}=$,o2=J.getRenderTarget();$.background=H2,$.overrideMaterial=D2;let c2=K.group;if(c2)c2.visible=!1;if(J.setRenderTarget(e),J.render($,i),c2)c2.visible=!0;$.overrideMaterial=z2,T2.envShadow.value=V2,K.renderShadow?.(J,$,i),T2.envShadow.value=e.texture,J.setRenderTarget(o2),$.background=E2}function X2(){clearTimeout(P),x=null,E++,t=!1,H=null,Y("env-report").replaceChildren(),Y("weather-details").hidden=!0}function R2(){U=!1,Z2(),G()}Y("env-date").onchange=(l)=>{if(T0(l.target.value))V=l.target.value;R2()},Y("env-time").onchange=(l)=>{let Q2=q0(l.target.value);if(Q2!==null)W=Q2;R2()},Y("env-slider").oninput=(l)=>{W=Number(l.target.value),R2()},Y("env-weather").onchange=(l)=>{if(X2(),T=l.target.value==="auto",T)w=0,N2();else M=l.target.value;Z2(),G()},Y("env-presets").onchange=(l)=>{if(l.target.value)V=V.slice(0,4)+"-"+p7[l.target.value],l.target.value="",R2()},Y("env-live").onclick=()=>{if(U=!U,U)({date:V,minutes:W}=h8());Z2(),G()},Y("env-noon").onclick=()=>{W=f[2],R2()},Y("env-night").onclick=()=>{W=1260,R2()};function C2(l=""){let Q2=Y("env-report");if(!j){Q2.textContent=l;return}M=j.key,H=j.cloud,Y("weather-readings").replaceChildren(...j.measurements.flatMap(([z2,o2,c2])=>{let n2=document.createElement("dt"),y2=document.createElement("dd");return n2.textContent=z2,y2.textContent=o2+c2,[n2,y2]})),Y("weather-details").hidden=!1;let E2=document.createElement("a");E2.href="https://open-meteo.com/en/docs",E2.target="_blank",E2.rel="noreferrer",E2.textContent="Open-Meteo",Q2.replaceChildren(E2," · 校园网格 "+j.time.replace("T"," ")+" · "+j.label+" · "+j.temperature+" °C"+(l?" · "+l:""))}async function N2(){if(!T||!D()||document.hidden||t||Date.now()<w)return;t=!0;let l=++E;C2(j?"更新中":"正在读取校园网格天气…");try{let Q2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),h2=await fetch("https://api.open-meteo.com/v1/forecast?"+Q2,{signal:AbortSignal.timeout(9000)});if(!h2.ok)throw Error("weather");let{current:E2}=await h2.json();if(l!==E)return;let z2=P3(E2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(z2.key!==M||Math.abs(z2.cloud-(H??V8[M].cloud))>0.03))x={from:T2.envWeather.value.clone(),start:performance.now()};j=z2;try{localStorage.setItem($2,JSON.stringify(E2))}catch{}w=Date.now()+900000,C2(),Z2()}catch{if(l!==E)return;w=Date.now()+120000,C2(j?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(l===E)t=!1}}Y("env-grid").onclick=()=>{X2(),T=!0,w=0,N2(),Z2(),G()};let U2=Y("env-button"),_2=Y("env-panel");function A2(l){J3(_2,U2,l)}U2.onclick=()=>A2(U2.getAttribute("aria-expanded")!=="true"),U2.addEventListener("keydown",(l)=>{if(l.key==="Escape")A2(!1)}),Y("view").parentElement.addEventListener("pointerdown",(l)=>{if(!_2.hidden&&!_2.contains(l.target)&&!U2.contains(l.target)&&!($3()&&l.target.closest("#orbit-canvas,#pins"))&&!l.target.closest(".zoom,.orientation"))A2(!1)}),_2.addEventListener("keydown",(l)=>{if(l.key==="Escape")A2(!1),U2.focus()});let P2=()=>{if(!D()||document.hidden)return;if(N2(),!U)return;let l=h8();if(l.date!==V||l.minutes!==W)({date:V,minutes:W}=l),Z2()};return setInterval(P2,1e4),document.addEventListener("visibilitychange",P2),Z2(),{renderShadow:W2,suspend(){N.suspend(),clearTimeout(P),x=null},resume(){N.resume()},invalidate(){A=!0,K2=-1,Z2()},focus(l,Q2){if(m2.dataset.tone==="dusk"){let D1=Math.atan2(Q2.position.x-l.x,Q2.position.z-l.z),P1=Math.cos(D1)*T2.envSun.value.x-Math.sin(D1)*T2.envSun.value.z,G1=Math.round(50+P1*64);if(G1!==w2)w2=G1,m2.style.setProperty("--sun-side",G1+"%")}let h2=(Q2.right-Q2.left)/Q2.zoom,E2=(Q2.top-Q2.bottom)/Q2.zoom;T2.envSpan.value=E2;let z2=1/Math.max(0.33,(Q2.position.y-l.y)/Q2.position.distanceTo(l)),o2=Math.max(h2,E2*z2)+Math.min(1100,150/Math.max(0.07,T2.envSun.value.y)),c2=[320,640,1280].find((D1)=>D1>=o2),n2=c2?Math.round(l.x/(c2*0.75))*c2*0.75:0,y2=c2?Math.round(l.z/(c2*0.75))*c2*0.75:0,n1=[c2,n2,y2].join("/");if(n1!==q2){if(q2=n1,A=!0,r.length=0,c2)for(let D1 of[-c2,c2])for(let P1 of[-c2,c2])for(let G1 of[-20,150])r.push(new x2.Vector3(n2+D1,G1,y2+P1))}T2.envFocus.value.copy(l),T2.envEye.value.copy(m7.subVectors(l,Q2.position).normalize());let M1=39.992-l.z/111034.48,k1=116.304+l.x/85403.82;if(Math.max(Math.abs(M1-q),Math.abs(k1-z))>=0.0001)q=M1,z=k1,Z2(),clearTimeout($1),$1=setTimeout(()=>{if(_&&h.apparent>0&&J1.angleTo(T2.envSun.value)>0.0004)A=!0,X()},180)},physical(l){_=l,T2.envPhysical.value=Number(l),A=!0,Z2()},write(l){if(!U)l.set("date",V),l.set("time",D8(W));if(!T)l.set("weather",M);if(!T&&H!==null)l.set("cloud",H)},restore(l){let Q2=T;X2();let h2=Number(l.get("cloud"));if(l.has("cloud")&&Number.isFinite(h2)&&h2>=0&&h2<=1)H=h2;let E2=q0(l.get("time")),z2=T0(l.get("date"))?l.get("date"):null;if(U=E2===null&&!z2,{date:V,minutes:W}=h8(),z2)V=z2;if(E2!==null)W=E2;if(T=!Object.hasOwn(V8,l.get("weather")),M=T?j?.key||"clear":l.get("weather"),T){if(H=j?.cloud??null,!Q2)w=0;C2(j?"":Date.now()<w?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),N2()}Z2()}}}import*as k2 from"three";import*as E3 from"three";var z0=new Map;function Z3($){let J=z0.get($);if(!J||J.retryAt&&Date.now()>=J.retryAt)J={retryAt:0},J.promise=L1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((K)=>{return K.anisotropy=8,K}).catch((K)=>{throw J.retryAt=Date.now()+30000,K}),z0.set($,J);return J.promise}var L3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function k0(){T2.envTier.value=s2().surfaceDetail?l1.indexOf(d2.tier):0}k0();_1(k0);function w0($=s2()){let J=$.textureSize>=1024;return{albedo:J?"materials-1k":"materials-preview",normal:J?"materials-normal-1k":null}}var d7=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],l7=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],g0={materialInfo:{value:d7.map(($)=>new E3.Vector4(...$))},materialMean:{value:l7.map(($)=>new E3.Vector4(...$))}},x0=`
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
`;import*as u2 from"three";async function R3($="art/3d/"){let J=(O,g)=>W1($+O,{read:g,fetcher:a1}),K=new u2.TextureLoader,[Q,I,X,G,Y,D,N]=await Promise.all([J("geography.json","json"),J("terrain.dat","arrayBuffer"),...["geography.webp","sinolc.webp","water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((O)=>p1((g)=>L1($+O,g?{cache:"reload"}:void 0)))]),B=new u2.DataTexture(new Uint8Array([0,0,0,255]),1,1);B.needsUpdate=!0;let V=()=>{},W=new Set;function M(O,g,v=!1){if(W.has(O))return;W.add(O),K.load($+g,(L)=>{if(L.flipY=!1,L.generateMipmaps=!1,L.minFilter=u2.NearestFilter,L.magFilter=u2.NearestFilter,v)L.format=u2.RedFormat;L.needsUpdate=!0,t[O].value=L,V()},void 0,()=>W.delete(O))}let U=new Int16Array(I);if(U.length!==Q.cols*Q.rows)throw Error("Terrain dimensions");let[_,A,x,P]=Q.bounds,H=Q.step;function E(O,g){let v=u2.MathUtils.clamp((O-_)/H,0,Q.cols-1.00001),L=u2.MathUtils.clamp((g-A)/H,0,Q.rows-1.00001),S=Math.floor(v),e=Math.floor(L),i=e*Q.cols+S,D2=v-S,J2=L-e;if(D2+J2<=1)return(U[i]+(U[i+1]-U[i])*D2+(U[i+Q.cols]-U[i])*J2)/100;let H2=i+Q.cols+1;return(U[H2]+(U[H2-1]-U[H2])*(1-D2)+(U[H2-Q.cols]-U[H2])*(1-J2))/100}let T=new Float32Array(U.length*3);for(let O=0;O<Q.rows;O++)for(let g=0;g<Q.cols;g++){let v=O*Q.cols+g;T[3*v]=_+H*g,T[3*v+1]=U[v]/100,T[3*v+2]=A+H*O}let w=new u2.BufferAttribute(T,3);for(let O of[G,Y,D,N])O.format=u2.RedFormat;for(let O of[X,G,Y,D,N])O.flipY=!1,O.generateMipmaps=!1,O.minFilter=u2.NearestFilter,O.magFilter=u2.NearestFilter,O.needsUpdate=!0;let j=!1,t={...T2,sportCover:{value:N},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new u2.Vector3(1,1,1))},sceneClass:{value:D},sino:{value:G},evidence:{value:Y},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:X},chm:{value:B},bounds:{value:new u2.Vector4(_,A,x-_,P-A)},base:{value:Q.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},$2=new u2.ShaderMaterial({uniforms:t,defines:$==="art/tsinghua/"?{REGIONAL:1}:{},vertexShader:`
    uniform vec4 bounds;varying vec3 ground;varying vec2 mapUV;
    void main(){ground=position;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${F1}
    uniform float sportReady;uniform sampler2D sportCover,sportGrain;uniform vec4 bounds;uniform sampler2D cover,chm,satellite,sino,evidence,sceneClass;uniform bool compareWater;uniform float base,interval;uniform int baseline;uniform bool outlines;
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
          lawnScl=share>.5;
        }
      }
      if(g==4.)tint=vec3(.46,.58,.41);
      if(g==5.)tint=vec3(.55,.27,.21);
      if(g==6.)tint=vec3(.42,.56,.49);
      if(g==7.)tint=vec3(.60,.54,.44);
      if(green && g>0. && g<4.) tint=g==2.?vec3(.46,.56,.37):g==3.?vec3(.61,.67,.48):vec3(.65,.70,.49);
      // Map new vegetation only where independent land-cover products agree.
      if(green && g==0. && w==0. && r==0. && lawnScl){
        if(lc==2.)tint=vec3(.49,.59,.39);
        if(lc==3. || lc==4.)tint=vec3(.62,.70,.49);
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
        const vec3 colors[10]=vec3[10](vec3(124,82,62),vec3(72,94,122),vec3(68,96,64),
          vec3(82,98,80),vec3(116,78,66),vec3(64,88,112),vec3(126,98,100),
          vec3(150,137,110),vec3(74,128,138),vec3(176,164,136));
        if(sport>0 && sport<=10)tint=colors[sport-1]/255.;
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
    }`}),q=new u2.Group,z=72,b=[],f=new Uint32Array((Q.cols-1)*(Q.rows-1)*6),h=0,s=new u2.BufferAttribute(f,1);for(let O=0;O<Q.rows-1;O+=z)for(let g=0;g<Q.cols-1;g+=z){let v=Math.min(g+z,Q.cols-1),L=Math.min(O+z,Q.rows-1),S=h,e=1/0,i=-1/0;for(let H2=O;H2<=L;H2++)for(let u=g;u<=v;u++){let V2=H2*Q.cols+u;if(e=Math.min(e,U[V2]),i=Math.max(i,U[V2]),H2===L||u===v)continue;f[h++]=V2,f[h++]=V2+Q.cols,f[h++]=V2+1,f[h++]=V2+Q.cols,f[h++]=V2+Q.cols+1,f[h++]=V2+1}let D2=new u2.BufferGeometry;D2.setAttribute("position",w),D2.setIndex(s),D2.setDrawRange(S,h-S),D2.boundingBox=new u2.Box3(new u2.Vector3(_+g*H,e/100,A+O*H),new u2.Vector3(_+v*H,i/100,A+L*H)),D2.boundingSphere=D2.boundingBox.getBoundingSphere(new u2.Sphere);let J2=new u2.Mesh(D2,$2);b.push(J2),q.add(J2)}let K2=new u2.BufferGeometry;K2.setAttribute("position",w),K2.setIndex(s),K2.boundingBox=b.reduce((O,g)=>O.union(g.geometry.boundingBox),new u2.Box3),K2.boundingSphere=K2.boundingBox.getBoundingSphere(new u2.Sphere);let Y2=new u2.Mesh(K2,$2);Y2.visible=!1,q.add(Y2);let F2=new Map;function F(O){if(F2.has(O))return F2.get(O);let g=Math.ceil((Q.cols-1)/O),v=Math.ceil((Q.rows-1)/O),L=new Uint32Array(g*v*6),S=0;for(let i=0;i<Q.rows-1;i+=O)for(let D2=0;D2<Q.cols-1;D2+=O){let J2=Math.min(D2+O,Q.cols-1),H2=Math.min(i+O,Q.rows-1),u=i*Q.cols+D2,V2=i*Q.cols+J2,m2=H2*Q.cols+D2,w2=H2*Q.cols+J2;L[S++]=u,L[S++]=m2,L[S++]=V2,L[S++]=m2,L[S++]=w2,L[S++]=V2}let e=new u2.BufferAttribute(L.subarray(0,S),1);return F2.set(O,e),e}return{mesh:q,height:E,info:Q,thematic:t,merge(O,g=1){let v=g===!0?2:g||1,L=v>1?F(v):s;if(K2.index!==L)K2.setIndex(L);if(Y2.visible===O)return;Y2.visible=O;for(let S of b)S.visible=!O},detail(O,g,v){if(O>=0.16||t.sportReady.value||j)return;if(!Q.sportsBounds?.some(([L,S,e,i])=>g.x+v>=L&&g.x-v<=e&&g.z+v>=S&&g.z-v<=i))return;j=!0,Z3("athletics-grain").then((L)=>{t.sportGrain.value=L,t.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{j=!1})},onChange(O){V=O},set(O,g){if(O==="baseline"&&g===1)M("satellite","sentinel-rgb.webp");if(O==="canopyHeights"&&g)M("chm","canopy.png",!0);if((O==="contours"||O==="districtView")&&g)M("districtTex","districts.png");t[O].value=g}}}import*as a2 from"three";function b0($,J){let{band:K,stroke:Q,crossing:I,polygon:X,guideArrow:G}=J;for(let Y of $){let A=function(P,H,E){if(!_.has(P))_.set(P,{type:H,points:[]});_.get(P).points.push(E)},x=function(P=new Set){for(let[H,E]of _)if(!P.has(H)){if(E.points.length>=2)Q(E.type,E.points);_.delete(H)}},D=Y.sections,N=Y.axis==="x",B=Y.name==="成府路",V=(P,H)=>N?[P,H]:[H,P],W=(P)=>Y.openings.some(([H,E])=>P>=H&&P<=E),M=(P,H,E)=>{let[T,w,j,t,$2]=P;return V(T,H<0?w+(j-w)*E:t+($2-t)*E)};for(let P of Y.links){let H=P.kind==="footway",E=P.kind==="cycleway";J.link(P.points,H?2.2:E?3.3:P.kind==="service"?4.2:6,H?"#b9b2a2":E?"#93958d":"#777a76",H?2:1)}let U=(P,H)=>Y.shoulderOpenings[P].some(([E,T])=>H>=E&&H<=T),_=new Map;for(let P=0;P<D.length;P++){let $2=function(q,z,b){t.add(q),A(q,z,b)},[H,E,T,w,j]=D[P];if(P){let[q,z,b,f,h]=D[P-1],s=(H+q)/2,K2=(Y2,F2,F,O,g,v,L)=>K(V(q,Y2),V(q,F2),V(H,F),V(H,O),g,v,L);K2(z,h,j,E,"#757775",0.09,1);{if(!W(s)&&(f-b>0.45||w-T>0.45))K2(b,f,w,T,B?"#b5b2a5":"#9caa82",0.115,B?2:1);if(!N&&!U(1,s)){let Y2=(F2)=>F2<135?1.15+0.8*Math.max(0,(F2+460)/595):2.1;K2(h,h+Y2(q),j+Y2(H),j,"#b8ad9c",0.074,2)}else if(B)for(let Y2 of[-1,1]){if(U(Y2<0?0:1,s))continue;let F2=Y2<0?z:h,F=Y2<0?E:j;K2(F2,F2+Y2*1.5,F+Y2*1.5,F,"#a4a58a",0.092,1),K2(F2+Y2*1.5,F2+Y2*4.7,F+Y2*4.7,F+Y2*1.5,"#999a93",0.087,1)}}}if(W(H)){x();continue}let t=new Set;if(w-T<0.45)$2("center","opposing",V(H,(w+T)/2));for(let q of[-1,1]){let z=q<0?E:j;if(!U(q<0?0:1,H))$2("edge"+q,"edge",V(H,z-q*0.28));if(Y.dividedRuns.some(([f,h,s])=>f===q&&H>=h&&H<=s)){let f=Y.dividedLanes;for(let h=1;h<f;h++)$2(q+"lane"+h,"lane",M(D[P],q,h/f))}else if(N)$2("cycle"+q,"edge",V(H,z-q*2.65));if(P%22===12){let f=(N?1:-1)*q;G(M(D[P],q,0.5),N?[f,0]:[0,f])}}x(t)}x();for(let P of Y.crossingStations){let H=D.findIndex(($2)=>$2[0]>=P);if(H<=0)continue;let E=D[H-1],T=D[H],w=(P-E[0])/(T[0]-E[0]),j=($2)=>E[$2]+w*(T[$2]-E[$2]),t=j(3)-j(2)>1?[[j(1),j(2)],[j(3),j(4)]]:[[j(1),j(4)]];for(let[$2,q]of t)I([V(P,$2+0.25),V(P,q-0.25)],4);for(let $2 of[-1,1]){let q=(N?1:-1)*$2,z=P-q*4.1,b=$2<0?j(1):j(3),f=$2<0?j(2):j(4);Q("stop",[V(z,b+0.25),V(z,f-0.25)])}}if(!N){let P=D.find((j)=>j[0]>=144),H=D.find((j)=>j[0]>=168),E=(P[2]+P[3])/2,T=(H[2]+H[3])/2,w=(j)=>V(P[0]+(H[0]-P[0])*j,E+(T-E)*j);for(let j=1;j<11;j++){let t=j/11,[$2,q]=w(t),z=t*1.75;X([[$2-z,q+0.85],[$2+z,q-0.85],[$2+z,q-0.55],[$2-z,q+1.15]],"#e2decd",0.158)}}}}function f0($,J){let{stroke:K,polygon:Q,profile:I,atDistance:X,flat:G,quad:Y,beam:D}=J;for(let N of $.edges)K("seam",N);for(let N of $.observedEdges)K("curbJoint",N);for(let N of $.parking)Q(N.ring,"#96948b",0.074);for(let N of $.bikes)Q(N.ring,"#b2aa9b",0.074);for(let N of $.parking)for(let B of N.rows)K("parking",B);for(let N of $.bikes)for(let[B,V]of N.rows){let W=G(...B,0.73),M=G(...V,0.73);D(G(...B,0.07),W,0.052,"#827e72"),D(W,M,0.052,"#a29e92"),D(M,G(...V,0.07),0.052,"#827e72")}for(let N of $.stairs){let B=I(N.points,1.25),V=B.at(-1).d,W=N.count||Math.max(2,Math.round(V/0.43)),M=(A,x)=>[-1,1].map((P)=>G(A.x+P*A.nx*N.width/2,A.z+P*A.nz*N.width/2,x)),U=M(B[0],0.085),_;for(let A=1;A<=W;A++){let x=M(X(B,A*V/W),0.085),P=Math.max(...[...U,...x].map((E)=>E[1])),H=([E,,T],w)=>[E,w,T];if(Y(H(U[0],P),H(U[1],P),H(x[1],P),H(x[0],P),A%2?"#b1aa97":"#b9b19e"),_!==void 0)Y(H(U[0],_),H(U[1],_),H(U[1],P),H(U[0],P),"#948d7c");_=P,U=x}}for(let N of $.fixtures){let[B,V]=N.p;if(N.type==="bollard"){D(G(B,V,0.04),G(B,V,0.85),0.18,"#787971");continue}let[W,M]=N.dir,U=(_,A,x)=>G(B+_*W-A*M,V+_*M+A*W,x);if(D(U(-1.4,0,0),U(-1.4,0,2.4),0.08,"#827f73"),D(U(-1.4,0,1.8),U(-1.4,0,2.35),0.34,"#78968c"),N.bench)D(U(-0.8,0,0.48),U(0.8,0,0.48),0.31,"#928978");if(N.shelter){for(let _ of[-1.6,1.6])D(U(_,0.5,0),U(_,0.5,2.35),0.09,"#83887f");Y(U(-2,-0.8,2.38),U(2,-0.8,2.38),U(2,0.8,2.48),U(-2,0.8,2.48),"#9caca6")}}}var K3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function v0($,J,K=K3.crosswalk.depth,Q){let{bar:I,gap:X}=K3.crosswalk,G=$.at(-1).d,Y=Math.floor((G+X)/(I+X)),D=(G-(Y-1)*(I+X))/2,N=[];for(let B=0;B<Y;B++){let V=J($,D+B*(I+X)),[W,M]=Q||[V.nx,V.nz],U=K/(2*Math.hypot(W,M));N.push([[-1,1].map((_)=>[V.x+_*W*U,V.z+_*M*U]),I])}return N}var o7={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function C3({center:$,direction:J,length:K,movement:Q}){let I=Math.hypot(...J),X=J[0]/I,G=J[1]/I;return o7[Q].map(([Y,D])=>[$[0]+K*(D*X+Y*G),$[1]+K*(D*G-Y*X)])}var Y8="#eee9d9",X3="#c7c6b6",T3=new Map;function x1($){if(!T3.has($))T3.set($,[1,3,5].map((J)=>parseInt($.slice(J,J+2),16)/255));return T3.get($)}var y0="#6b6d6a",n7="#999791";async function h0(){let[$,J,K]=await Promise.all([W1("art/3d/surfaces.json"),W1("data/zhongguancun-avenue.json"),p1((X)=>L1("art/environment/city-preview.webp?v=16200",X?{cache:"reload"}:void 0))]);K.anisotropy=4,T2.envCityMap.value=K;let Q=(X)=>W1(X,{read:"blob"}).then((G)=>new Response(G.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),I=X8.then(()=>Promise.all([Q("art/3d/paving.bin.gz"),Q("art/3d/bridge-decks.bin.gz")])).then(([X,G])=>({packed:X,deckBuffer:G}));return{data:$,avenue:J,context:K,heavy:I}}function u0($,J,K,Q,{data:I,avenue:X,context:G,heavy:Y}){let{height:D}=J,N=new a2.Group,B=new a2.Group,V=new a2.Group,W=new Map;$.add(N,B),V.visible=!1,N.add(V);let[M,U,_,A]=r1,x=new a2.PlaneGeometry(_-M,A-U,180,150);x.rotateX(-Math.PI/2),x.translate((_+M)/2,0,(U+A)/2);let P=x.attributes.position;for(let f=0;f<P.count;f++)P.setY(f,Q(P.getX(f),P.getZ(f))-0.7);let H=new a2.ShaderMaterial({uniforms:J.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`${F1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        vec3 ink=sceneLight(cityInk(c,roads),p,vec3(0.,1.,0.),.35,.5,0.);
        gl_FragColor=vec4(mix(envHaze,ink,c.b),waterMask?.97:1.);}`}),E=new a2.Mesh(x,H);E.renderOrder=-2,$.add(E);let T=!1,w=0;function j(f){let h=s2().textureSize>=1024?6:3;if(T||f>h||Date.now()<w)return;T=!0,v8.then(()=>L1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((s)=>{s.anisotropy=4,T2.envCityMap.value=s,G.dispose(),K()},()=>{T=!1,w=Date.now()+30000})}let t=[],$2=!1,z={data:I,roads:N,sports:B,outer:E,guide:V,detail:j,setWide:(f)=>{$2=f;for(let h of t)h.setWide(f)}};Promise.all([Y,H8()]).then(([f])=>b(f)).catch((f)=>console.error("Campus surfaces",f));function b({packed:f,deckBuffer:h}){function s(R,p,y,d,a,Z2=0){let W2=R.id+":"+Math.floor(p[0]/175)+","+Math.floor(p[2]/175),X2=W.get(W2);if(!X2)X2={group:R,p:[],c:[],k:[]},W.set(W2,X2);X2.p.push(...p,...y,...d),X2.c.push(...a,...a,...a),X2.k.push(Z2,Z2,Z2)}function K2(R,p,y){return[R,D(R,p)+y,p]}function Y2(R,p,y,d,a,Z2,W2=0){s(R,p,y,d,Z2,W2),s(R,p,d,a,Z2,W2)}let F2=new a2.ShaderMaterial({side:a2.DoubleSide,uniforms:J.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${F1}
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
    }`});function F(R,p=2.4){let y=[],d=0;for(let a=1;a<R.length;a++){let[Z2,W2]=R[a-1],[X2,R2]=R[a],C2=X2-Z2,N2=R2-W2,U2=Math.hypot(C2,N2);if(U2<0.003)continue;let _2=Math.ceil(U2/p);for(let A2=0;A2<_2;A2++)y.push([Z2+C2*A2/_2,W2+N2*A2/_2,d+U2*A2/_2]);d+=U2}if(d)y.push([...R.at(-1),d]);return y.map(([a,Z2,W2],X2)=>{let R2=y[Math.max(0,X2-1)],C2=y[Math.min(y.length-1,X2+1)],N2=C2[0]-R2[0],U2=C2[1]-R2[1],_2=Math.hypot(N2,U2)||1;return{x:a,z:Z2,d:W2,nx:-U2/_2,nz:N2/_2}})}function O(R,p,y){let d=R.x+p*R.nx,a=R.z+p*R.nz;return[d,y===null?D(d,a):y,a]}function g(R,p,y){let d={};for(let a of["x","z","nx","nz","d"])d[a]=R[a]+(p[a]-R[a])*y;return d}function v(R,p,y,d,a,Z2,W2=0,X2=null){let R2=x1(a);for(let C2=1;C2<p.length;C2++){let N2=p[C2-1],U2=p[C2];if(U2.d<=N2.d)continue;for(let _2=N2.d;_2<U2.d-0.00001;){let A2=X2?X2[0]+X2[1]:1,P2=_2-Math.floor((_2+0.0000001)/A2)*A2,l=!X2||P2<X2[0]-0.0000001,Q2=X2?Math.min(U2.d,_2-P2+(l?X2[0]:A2)):U2.d;if(l){let h2=g(N2,U2,(_2-N2.d)/(U2.d-N2.d)),E2=g(N2,U2,(Q2-N2.d)/(U2.d-N2.d)),z2=[[h2,-1],[h2,1],[E2,1],[E2,-1]].map(([o2,c2])=>{let n2=O(o2,y+c2*d/2,null);return n2[1]+=Z2,n2});Y2(R,...z2,R2,W2)}_2=Q2}}}function L(R,p,y,d,a){let Z2=new a2.Vector3(...p),W2=new a2.Vector3(...y),X2=W2.clone().sub(Z2).normalize(),R2=new a2.Vector3().crossVectors(X2,Math.abs(X2.y)>0.9?new a2.Vector3(1,0,0):new a2.Vector3(0,1,0)).normalize().multiplyScalar(d/2),C2=new a2.Vector3().crossVectors(X2,R2).normalize().multiplyScalar(d/2),N2=(P2)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([l,Q2])=>P2.clone().addScaledVector(R2,l).addScaledVector(C2,Q2).toArray()),U2=N2(Z2),_2=N2(W2),A2=x1(a);for(let P2=0;P2<4;P2++)Y2(R,U2[P2],U2[(P2+1)%4],_2[(P2+1)%4],_2[P2],A2);Y2(R,..._2,A2)}let S=new DataView(f);for(let R=0;R<S.byteLength;R+=14){let p=S.getUint16(R+12,!0),y=[0,4,8].map((d)=>K2(S.getInt16(R+d,!0)/16,S.getInt16(R+d+2,!0)/16,0.032));s(N,...y,x1(p===1?y0:p===4?"#a09b90":n7),p)}let e=new DataView(h);for(let R=0;R<e.byteLength;R+=40){if(e.getUint8(R+39))continue;let p=[0,12,24].map((y)=>[0,4,8].map((d)=>e.getFloat32(R+y+d,!0)));s(N,...p,[36,37,38].map((y)=>e.getUint8(R+y)/255))}function i(R,p){let y=1;while(y<R.length-1&&R[y].d<p)y++;let d=R[y-1],a=R[y];return g(d,a,a2.MathUtils.clamp((p-d.d)/(a.d-d.d),0,1))}function D2(R,p,y=0){let d=K3[R];v(N,p,y,d.width,d.color||Y8,d.lift??0.158,0,d.pattern)}function J2(R,p,y){for(let[d,a]of v0(F(R,1),i,p,y))v(N,F(d,1),0,a,"#dedbcc",0.162)}function H2(R,p,y){let d=a2.ShapeUtils.triangulateShape(R.map(([a,Z2])=>new a2.Vector2(a,Z2)),[]);for(let a of d)s(N,...a.map((Z2)=>K2(...R[Z2],y)),x1(p))}let u=X.sections,V2=(R)=>X.openings.some(([p,y])=>R>=p&&R<=y);function m2(R,p,y){return K2(R,p,y)}function w2(R,p){if(p<u[0][0]||p>u.at(-1)[0])return!1;let y=Math.min(u.length-1,Math.round((p-u[0][0])/2));return R>=u[y][1]-0.45&&R<=u[y][3]+0.45}function G2(R,p){let y=R.findIndex((W2)=>W2[0]>=p);if(y<=0)return y===0?R[0]:R.at(-1);let d=R[y-1],a=R[y],Z2=(p-d[0])/(a[0]-d[0]);return d.map((W2,X2)=>W2+(a[X2]-W2)*Z2)}let r=X.junction.verges;for(let R=1;R<u.length;R++){let[p,y,,d]=u[R-1],[a,Z2,,W2]=u[R];if(p<r[0][0]||a>r.at(-1)[0]||V2((p+a)/2))continue;let[,X2,R2]=G2(r,p),[,C2,N2]=G2(r,a);for(let[U2,_2,A2,P2]of[[X2,y,Z2,C2],[d,R2,N2,W2]])Y2(N,K2(U2,p,0.052),K2(_2,p,0.052),K2(A2,a,0.052),K2(P2,a,0.052),x1("#9a958b"),2)}for(let R of X.sides){let p=F(R.points,1.7),y=R.kind==="footway",d=R.kind==="cycleway";v(N,p,0,y?2.45:d?3.1:4.4,y?"#9c968c":d?"#878883":y0,0.067,y?2:1)}for(let R=1;R<u.length;R++){let[p,y,d,a]=u[R-1],[Z2,W2,X2,R2]=u[R],C2=(N2,U2,_2,A2,P2,l,Q2)=>{let h2=Math.max(1,Math.ceil(Math.max(Math.abs(U2-N2),Math.abs(_2-A2))/2));for(let E2=0;E2<h2;E2++){let z2=E2/h2,o2=(E2+1)/h2;Y2(N,m2(N2+(U2-N2)*z2,p,P2),m2(N2+(U2-N2)*o2,p,P2),m2(A2+(_2-A2)*o2,Z2,P2),m2(A2+(_2-A2)*z2,Z2,P2),x1(l),Q2)}};if(C2(y,d,X2,W2,0.09,"#767875",1),C2(d,a,R2,X2,0.09,"#777975",1),!V2((p+Z2)/2))C2(d-0.22,d+0.22,X2+0.22,X2-0.22,0.16,"#c2baa1",0),C2(y-0.16,y+0.1,W2+0.1,W2-0.16,0.12,"#a8a596",0),C2(a-0.1,a+0.16,R2+0.16,R2-0.1,0.12,"#a8a596",0);if(R%28===0&&!V2(p))for(let[N2,U2]of[[(y+d)/2,1],[(d+a)/2,-1]]){let _2=(P2,l)=>K2(N2+l,p+U2*P2,0.18),A2=x1("#afd6d9");Y2(V,_2(-1.9,-0.18),_2(-1.9,0.18),_2(0.3,0.18),_2(0.3,-0.18),A2),s(V,_2(0.3,-0.72),_2(0.3,0.72),_2(2,0),A2)}}for(let R of X.markings)if(R.type==="crosswalk")J2(R.points,R.depth,R.axis);else if(R.type==="arrow")H2(C3(R),Y8,0.16);else D2(R.type,F(R.points,1.4));let q2={profile:F,atDistance:i,flat:K2,crossing:J2,polygon:H2,link:(R,p,y,d)=>v(N,F(R,1.8),0,p,y,0.068,d),stroke:(R,p)=>D2(R,F(p,1.4)),beam:(R,p,y,d)=>L(N,R,p,y,d),quad:(R,p,y,d,a)=>Y2(N,R,p,y,d,x1(a)),band:(R,p,y,d,a,Z2,W2)=>{let X2=Math.max(1,Math.ceil(Math.max(Math.hypot(p[0]-R[0],p[1]-R[1]),Math.hypot(y[0]-d[0],y[1]-d[1]))/2)),R2=(C2,N2,U2)=>K2(C2[0]+(N2[0]-C2[0])*U2/X2,C2[1]+(N2[1]-C2[1])*U2/X2,Z2);for(let C2=0;C2<X2;C2++)Y2(N,R2(R,p,C2),R2(R,p,C2+1),R2(d,y,C2+1),R2(d,y,C2),x1(a),W2)},guideArrow:(R,p)=>{let y=C3({center:R,direction:p,length:3.6,movement:"through"}),d=a2.ShapeUtils.triangulateShape(y.map(([a,Z2])=>new a2.Vector2(a,Z2)),[]);for(let a of d)s(V,...a.map((Z2)=>K2(...y[Z2],0.18)),x1("#afd6d9"))}};b0(I.citySections,q2),f0(I.campusStreets,q2);function $1(R,p){return I.citySections.some((y)=>{let[d,a]=y.axis==="x"?[R,p]:[p,R];if(d<y.sections[0][0]||d>y.sections.at(-1)[0])return!1;let[,Z2,,,W2]=G2(y.sections,d);return a>=Z2-1&&a<=W2+1&&y.crossingStations.some((X2)=>Math.abs(X2-d)<9)})}for(let{p:R,axis:p,width:y}of I.crossings){let[d,a]=R,[Z2,W2]=p,X2=-W2,R2=Z2;if(w2(d,a)||$1(d,a))continue;J2([[d-X2*y/2,a-R2*y/2],[d+X2*y/2,a+R2*y/2]],3.3)}for(let R of I.imagePaint.filter((p)=>!w2(...p.points[0])))v(N,F(R.points),0,R.width,R.color,0.121);for(let[,R]of I.curbs){let p=F(R,1);for(let y=1;y<p.length;y++){let d=p[y-1],a=p[y];L(N,[d.x,D(d.x,d.z)+0.12,d.z],[a.x,D(a.x,a.z)+0.12,a.z],0.145,"#bab6a6")}}let J1=[];for(let{p:R,axis:p,width:y}of I.signals){if(J1.some((C2)=>Math.hypot(C2[0]-R[0],C2[1]-R[1])<9))continue;J1.push(R);let[d,a]=p,Z2=R[1]+d*(y/2+0.8),W2=R[0]-a*(y/2+0.8);if(w2(...R)){let[,C2,,N2]=G2(u,Z2);W2=a>0?C2-0.7:N2+0.7}let X2=D(W2,Z2);L(N,[W2,X2,Z2],[W2,X2+4.5,Z2],0.14,X3);let R2=[W2+a*2.8,X2+4.35,Z2-d*2.8];L(N,[W2,X2+4.35,Z2],R2,0.13,X3),L(N,[R2[0],R2[1]-0.72,R2[2]],R2,0.3,"#404845");for(let C2=0;C2<3;C2++){let N2=[R2[0]-d*0.17,R2[1]-0.13-0.23*C2,R2[2]-a*0.17];L(N,N2,[N2[0]-d*0.05,N2[1],N2[2]-a*0.05],0.13,["#ad7465","#a79764","#688b75"][C2])}}let Q1=new Map,B1=(R)=>R.join(",");for(let R of I.bridges.filter((p)=>p.part==="span")){let p=Math.max(...R.points.map(([y,d])=>D(y,d)))+5.15;for(let y of R.points)Q1.set(B1(y),p)}for(let R of I.bridges){let p=R.part==="stairs",y=R.points,d=F(y,p?0.38:1.4);if(!d.length)continue;let a=d.at(-1).d,Z2=Q1.get(B1(y[0]))??D(...y[0])+5.15,W2=D(...y.at(-1))+0.1,X2=Math.max(1,Math.round((Z2-W2)/0.155)),R2=(N2)=>p?Z2+(W2-Z2)*Math.round(N2/a*X2)/X2:Z2,C2=-10;for(let N2=0;N2<d.length;N2++){let U2=d[N2],_2=R2(U2.d);if(N2){let A2=d[N2-1],P2=R2(A2.d),l=x1("#aea99b"),Q2=R.width/2,h2=O(A2,-Q2,P2),E2=O(A2,Q2,P2),z2=O(U2,Q2,P2),o2=O(U2,-Q2,P2);if(Y2(N,h2,E2,z2,o2,l),p&&P2!==_2)Y2(N,o2,z2,O(U2,Q2,_2),O(U2,-Q2,_2),x1("#877f70"));for(let c2 of[-1,1]){let n2=c2*Q2;Y2(N,O(A2,n2,P2),O(U2,n2,P2),O(U2,n2,_2-0.38),O(A2,n2,P2-0.38),x1("#837d70"));for(let y2 of[0.52,1.08])L(N,O(A2,n2,P2+y2),O(U2,n2,_2+y2),0.078,X3)}}if(U2.d-C2>=2.05||N2===d.length-1){for(let A2 of[-1,1])L(N,O(U2,A2*R.width/2,_2),O(U2,A2*R.width/2,_2+1.08),0.086,X3);C2=U2.d}}if(!p)for(let N2 of[d[0],d.at(-1)])L(N,[N2.x,D(N2.x,N2.z),N2.z],[N2.x,Z2-0.38,N2.z],0.6,"#959184")}for(let[R,p]of I.sportsPaint)v(B,F(p,1.65),0,R,Y8,0.082);for(let[R,p,y,d]of I.goals){let a=D((R[0]+p[0])/2,(R[1]+p[1])/2)+0.055,Z2=(W2,X2,R2=0)=>[W2[0]-y[0]*R2,a+X2,W2[1]-y[1]*R2];for(let W2 of[R,p])L(B,Z2(W2,0),Z2(W2,d),0.1,Y8),L(B,Z2(W2,d),Z2(W2,d*0.77,1.1),0.07,Y8),L(B,Z2(W2,d*0.77,1.1),Z2(W2,0,1.5),0.07,Y8);L(B,Z2(R,d),Z2(p,d),0.1,Y8),L(B,Z2(R,d*0.77,1.1),Z2(p,d*0.77,1.1),0.07,Y8)}let l2=new Map;for(let R of W.values()){if(!l2.has(R.group))l2.set(R.group,[]);l2.get(R.group).push({position:R.p,tint:R.c,surface:R.k})}for(let[R,p]of l2)t.push(e8(R,F2,p,{position:3,tint:3,surface:1}));for(let R of t)R.setWide($2);W.clear(),K()}return z}import*as R8 from"three";function p0($,J,K,Q,I,X,G){let Y=window.CAMPUS,D=[],N=new R8.Vector3,B=null;function V(q){if(!G||q.button>0)return;B={id:q.currentTarget.dataset.id,x:q.clientX,y:q.clientY,pointer:q.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",q)),q.preventDefault()}addEventListener("pointerup",(q)=>{if(!B||q.pointerId!==B.pointer)return;let{id:z,x:b,y:f}=B;if(B=null,z&&Math.hypot(q.clientX-b,q.clientY-f)<6)setTimeout(()=>I(z))},!0),addEventListener("pointercancel",()=>{B=null});let W=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function M(q){let z=J.get(q.id);if(z){let f=q.campus==="thu"&&q.point;return new R8.Vector3(f?f[0]:z.origin[0],z.bounds[4]+1.3,f?f[1]:z.origin[2])}let b=q.point;if(!b){let f=(q.x-Y.screenOrigin[0])/2.1213203436,h=(q.y-Y.screenOrigin[1])/1.0606601718;b=[(f+h)/2,(h-f)/2]}return new R8.Vector3(b[0],Q.height(...b)+0.5,b[1])}let U=new Map;for(let q of $.values()){let z=M(q);if(!Number.isFinite(z.x)||!Number.isFinite(z.z))continue;let b=W.indexOf(q.district);U.set(q.id,{id:q.id,name:q.name,pt:z,rank:K.has(q.id)||q.major?-1:b<0?6:b,known:!["未命名","待核","未核名","地图单体"].some((f)=>q.name.includes(f)),source:q.source,title:[q.name,...q.aliases||[]].join(" · ")})}let _=new Map,A=new Map,x=(q,z)=>Math.floor(q/30)+","+Math.floor(z/30);for(let q of U.values()){let z=x(q.pt.x,q.pt.z);if(!A.has(z))A.set(z,[]);A.get(z).push(q)}for(let q of U.values()){let z=Math.floor(q.pt.x/30),b=Math.floor(q.pt.z/30);for(let f=-1;f<=1;f++)for(let h=-1;h<=1;h++)for(let s of A.get(z+f+","+(b+h))||[]){if(s===q||q.name.length<2||s.name.length<2||!(q.name.includes(s.name)||s.name.includes(q.name)))continue;if((q.pt.x-s.pt.x)**2+(q.pt.z-s.pt.z)**2>900)continue;if(!_.has(q.id))_.set(q.id,[]);_.get(q.id).push(s.id)}}let P=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],H=[...U.values()].sort((q,z)=>q.rank-z.rank),E=P.map(([q,z])=>U.has(q)?{...U.get(q),name:z||U.get(q).name,priority:!0}:null).filter(Boolean),T=new Set(E.map((q)=>q.id)),w=H.filter((q)=>$.get(q.id)?.major&&!T.has(q.id)),j=Q.info.labels.map(([q,z,b])=>({pt:new R8.Vector3(q,b-Q.info.datum+0.12,z),n:b,name:b+" m"})),t=Q.info.laser.map(([q,z,b,f,h,s,K2])=>({pt:new R8.Vector3(q,Q.height(q,z)+0.3,z),name:b.toFixed(2)+" m · "+f,title:h+" · "+s+" · "+K2}));function $2(q,z,b,f,h){let{clientWidth:s,clientHeight:K2}=z,Y2=h.density==="major",F2=[],F=new Set,O=new Set,g=0,v=s<600?12:28,L=s<600?42:55;function S(u,V2,m2=!1){if(!u)return;if(N.copy(u.pt),h.flat&&V2==="name")N.y=Q.height(N.x,N.z)+0.5;if(N.project(q),N.z<-1||N.z>1||Math.abs(N.x)>1||N.y<-1||!m2&&N.y>1)return;let w2=(N.x+1)*s/2,G2=m2?Math.max(40,(1-N.y)*K2/2):(1-N.y)*K2/2,r=(u.name.length*(V2==="name"||V2==="zone"?12:6.5)+16)/2;if(w2<r||w2>s-r||G2<23||G2>K2-8)return;if(!m2&&Y2&&V2==="name"&&(G2<Math.min(80,K2*0.16)||G2>K2-Math.min(95,K2*0.12)))return;if(!m2&&(F.has(u.name)||_.get(u.id)?.some((l2)=>O.has(l2))||F2.some(([l2,R,p])=>Math.abs(l2-w2)<p+r+(Y2?v:4)&&Math.abs(R-G2)<(Y2?L:25))))return;let q2=D[g];if(!q2)q2=document.createElement("button"),q2.type="button",q2.onpointerdown=V,q2.onclick=(l2)=>{if((!G||l2.detail===0)&&q2.dataset.id)I(q2.dataset.id)},D.push(q2),X.append(q2);if(g++,q2.hidden)q2.hidden=!1;let $1=V2==="name"?"marker"+(u.id===f?" selected":""):"height-label "+V2;if(q2.className!==$1)q2.className=$1;if(q2.textContent!==u.name)q2.textContent=u.name;let J1=u.title||u.name,Q1=u.id||"",B1=V2==="name"?0:-1;if(q2.title!==J1)q2.title=J1;if(q2.dataset.id!==Q1)q2.dataset.id=Q1;if(q2.tabIndex!==B1)q2.tabIndex=B1;if(q2.style.translate=Math.round(w2)+"px "+Math.round(G2)+"px",F2.push([w2,G2,r]),V2==="name"){if(F.add(u.name),u.id)O.add(u.id)}}let e=h.density!=="none";if(e&&h.zones)for(let u of h.zones)S(u,"zone");if(e){let u=U.get(f),V2=u&&h.top?.(f);S(u&&V2>u.pt.y-1.3?{...u,pt:u.pt.clone().setY(V2+1.3)}:u,"name",!0)}if(h.laser)for(let u of t)S(u,"laser");if(h.contours){for(let u of j)if(u.n%h.interval===0)S(u,"contour")}let i=J.get(f)?.bounds||$.get(f)?.bounds,D2=i?(u)=>u.x>i[0]-4&&u.x<i[3]+4&&u.z>i[2]-4&&u.z<i[5]+4:()=>!1,J2=H;if(h.density==="major"){for(let u of w)N.copy(u.pt).project(q),u.distance=N.x**2+N.y**2;J2=[...E,...w.sort((u,V2)=>u.distance-V2.distance)]}let H2=Math.max(4,Math.min(10,Math.round(s*K2/60000)+1));if(e)for(let u of J2){if(h.density==="major"&&F.size>=H2)break;if(!u.known||u.id===f||D2(u.pt)||!u.priority&&(b>680&&u.rank>4||b>350&&u.rank>7))continue;S(u,"name")}for(let u=g;u<D.length;u++)if(!D[u].hidden)D[u].hidden=!0}return{render:$2,anchor:M}}import{Controls as i7,MOUSE as T8,Quaternion as m0,Spherical as c0,TOUCH as C8,Vector2 as m1,Vector3 as o1,Plane as s7,Ray as r7,MathUtils as a7}from"three";var d0={type:"change"},S3={type:"start"},o0={type:"end"},Y3=new r7,l0=new s7,t7=Math.cos(70*a7.DEG2RAD),U1=new o1,z1=2*Math.PI,t2={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},q3=0.000001;class j3 extends i7{constructor($,J=null){super($,J);if(this.state=t2.NONE,this.enabled=!0,this.target=new o1,this.cursor=new o1,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:T8.ROTATE,MIDDLE:T8.DOLLY,RIGHT:T8.PAN},this.touches={ONE:C8.ROTATE,TWO:C8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new o1,this._lastQuaternion=new m0,this._lastTargetPosition=new o1,this._quat=new m0().setFromUnitVectors($.up,new o1(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new c0,this._sphericalDelta=new c0,this._scale=1,this._panOffset=new o1,this._rotateStart=new m1,this._rotateEnd=new m1,this._rotateDelta=new m1,this._panStart=new m1,this._panEnd=new m1,this._panDelta=new m1,this._dollyStart=new m1,this._dollyEnd=new m1,this._dollyDelta=new m1,this._dollyDirection=new o1,this._mouse=new m1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=$6.bind(this),this._onPointerDown=e7.bind(this),this._onPointerUp=J6.bind(this),this._onContextMenu=N6.bind(this),this._onMouseWheel=X6.bind(this),this._onKeyDown=Y6.bind(this),this._onTouchStart=Q6.bind(this),this._onTouchMove=B6.bind(this),this._onMouseDown=Z6.bind(this),this._onMouseMove=K6.bind(this),this._interceptControlDown=W6.bind(this),this._interceptControlUp=H6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(d0),this.update(),this.state=t2.NONE}update($=null){let J=this.object.position;if(U1.copy(J).sub(this.target),U1.applyQuaternion(this._quat),this._spherical.setFromVector3(U1),this.autoRotate&&this.state===t2.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let K=this.minAzimuthAngle,Q=this.maxAzimuthAngle;if(isFinite(K)&&isFinite(Q)){if(K<-Math.PI)K+=z1;else if(K>Math.PI)K-=z1;if(Q<-Math.PI)Q+=z1;else if(Q>Math.PI)Q-=z1;if(K<=Q)this._spherical.theta=Math.max(K,Math.min(Q,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(K+Q)/2?Math.max(K,this._spherical.theta):Math.min(Q,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let X=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=X!=this._spherical.radius}if(U1.setFromSpherical(this._spherical),U1.applyQuaternion(this._quatInverse),J.copy(this.target).add(U1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let X=null;if(this.object.isPerspectiveCamera){let G=U1.length();X=this._clampDistance(G*this._scale);let Y=G-X;this.object.position.addScaledVector(this._dollyDirection,Y),this.object.updateMatrixWorld(),I=!!Y}else if(this.object.isOrthographicCamera){let G=new o1(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Y=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Y!==this.object.zoom;let D=new o1(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(G),this.object.updateMatrixWorld(),X=U1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(X!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(X).add(this.object.position);else if(Y3.origin.copy(this.object.position),Y3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Y3.direction))<t7)this.object.lookAt(this.target);else l0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Y3.intersectPlane(l0,this.target)}else if(this.object.isOrthographicCamera){let X=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),X!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>q3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>q3||this._lastTargetPosition.distanceToSquared(this.target)>q3)return this.dispatchEvent(d0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return z1/60*this.autoRotateSpeed*$;else return z1/60/60*this.autoRotateSpeed}_getZoomScale($){let J=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*J)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,J){U1.setFromMatrixColumn(J,0),U1.multiplyScalar(-$),this._panOffset.add(U1)}_panUp($,J){if(this.screenSpacePanning===!0)U1.setFromMatrixColumn(J,1);else U1.setFromMatrixColumn(J,0),U1.crossVectors(this.object.up,U1);U1.multiplyScalar($),this._panOffset.add(U1)}_pan($,J){let K=this.domElement;if(this.object.isPerspectiveCamera){let Q=this.object.position;U1.copy(Q).sub(this.target);let I=U1.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/K.clientHeight,this.object.matrix),this._panUp(2*J*I/K.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/K.clientWidth,this.object.matrix),this._panUp(J*(this.object.top-this.object.bottom)/this.object.zoom/K.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,J){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let K=this.domElement.getBoundingClientRect(),Q=$-K.left,I=J-K.top,X=K.width,G=K.height;this._mouse.x=Q/X*2-1,this._mouse.y=-(I/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z1*this._rotateDelta.x/J.clientHeight),this._rotateUp(z1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let J=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);J=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);J=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);J=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-z1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);J=!0;break}if(J)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._rotateStart.set(K,Q)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panStart.set(K,Q)}}_handleTouchStartDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,Q=$.pageY-J.y,I=Math.sqrt(K*K+Q*Q);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let K=this._getSecondPointerPosition($),Q=0.5*($.pageX+K.x),I=0.5*($.pageY+K.y);this._rotateEnd.set(Q,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let J=this.domElement;this._rotateLeft(z1*this._rotateDelta.x/J.clientHeight),this._rotateUp(z1*this._rotateDelta.y/J.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let J=this._getSecondPointerPosition($),K=0.5*($.pageX+J.x),Q=0.5*($.pageY+J.y);this._panEnd.set(K,Q)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let J=this._getSecondPointerPosition($),K=$.pageX-J.x,Q=$.pageY-J.y,I=Math.sqrt(K*K+Q*Q);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let X=($.pageX+J.x)*0.5,G=($.pageY+J.y)*0.5;this._updateZoomParameters(X,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId){this._pointers.splice(J,1);return}}_isTrackingPointer($){for(let J=0;J<this._pointers.length;J++)if(this._pointers[J]==$.pointerId)return!0;return!1}_trackPointer($){let J=this._pointerPositions[$.pointerId];if(J===void 0)J=new m1,this._pointerPositions[$.pointerId]=J;J.set($.pageX,$.pageY)}_getSecondPointerPosition($){let J=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[J]}_customWheelEvent($){let J=$.deltaMode,K={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(J){case 1:K.deltaY*=16;break;case 2:K.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)K.deltaY*=10;return K}}function e7($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function $6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function J6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(o0),this.state=t2.NONE;break;case 1:let J=this._pointers[0],K=this._pointerPositions[J];this._onTouchStart({pointerId:J,pageX:K.x,pageY:K.y});break}}function Z6($){let J;switch($.button){case 0:J=this.mouseButtons.LEFT;break;case 1:J=this.mouseButtons.MIDDLE;break;case 2:J=this.mouseButtons.RIGHT;break;default:J=-1}switch(J){case T8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=t2.DOLLY;break;case T8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=t2.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=t2.ROTATE}break;case T8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=t2.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=t2.PAN}break;default:this.state=t2.NONE}if(this.state!==t2.NONE)this.dispatchEvent(S3)}function K6($){switch(this.state){case t2.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case t2.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case t2.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function X6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==t2.NONE)return;$.preventDefault(),this.dispatchEvent(S3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(o0)}function Y6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function Q6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case C8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=t2.TOUCH_ROTATE;break;case C8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=t2.TOUCH_PAN;break;default:this.state=t2.NONE}break;case 2:switch(this.touches.TWO){case C8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=t2.TOUCH_DOLLY_PAN;break;case C8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=t2.TOUCH_DOLLY_ROTATE;break;default:this.state=t2.NONE}break;default:this.state=t2.NONE}if(this.state!==t2.NONE)this.dispatchEvent(S3)}function B6($){switch(this._trackPointer($),this.state){case t2.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case t2.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case t2.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case t2.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=t2.NONE}}function N6($){if(this.enabled===!1)return;$.preventDefault()}function W6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function H6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as B2 from"three";import*as C1 from"three";var z3=null;function n0($){z3=$}function U8($,J){if(!z3){J();return}let K=!1,Q=()=>{if(!K)K=!0,J()};z3($).then(Q,Q)}var c1=-1;function i0($,J,K,Q,I){let X=!1,G=null,Y=0,D=new C1.Box3;for(let N of J.models)if(N.signs)D.expandByPoint(new C1.Vector3(...N.bounds.slice(0,3))),D.expandByPoint(new C1.Vector3(...N.bounds.slice(3)));return function(B){let V=J.signTexture;if(!V||G||X||Date.now()<Y||!B.intersectsBox(D))return;X=!0,L1(K+V.file+"?v="+J.geometryRevision,{priority:"low"}).then((W)=>{W.anisotropy=8;let M=[],U=[];for(let x of J.models){let P=x.signs;if(!P)continue;for(let H=0;H<P.length;H+=5){for(let E=0;E<3;E++)M.push(x.origin[E]+P[H+E]/64);U.push(P[H+3]/(16*V.size[0]),P[H+4]/(16*V.size[1]))}}let _=new C1.BufferGeometry;_.setAttribute("position",new C1.Float32BufferAttribute(M,3)),_.setAttribute("uv",new C1.Float32BufferAttribute(U,2));let A=new C1.ShaderMaterial({uniforms:{...Q,lettering:{value:W}},side:C1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${F1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});G=new C1.Mesh(_,A),U8(G,()=>{$.add(G),I()})},()=>{X=!1,Y=Date.now()+5000})}}function s0($,J,K,Q,I){let X=null,G=null,Y=null,D,N=[],B=new Map;function V(U){for(let _ of U)Q(_)}function W(){clearTimeout(D),Y?.terminate(),Y=null,V(N),N=[]}function M(U){if(U!==null&&Date.now()<(B.get(U)||0))U=null;if(U===G)return;if(W(),G=U,X)V(X.meshes),X=null;if(U===null)return;D=setTimeout(()=>{let _=$[U],A=_.parts,x=0;Y=new Worker("orbit-worker.js");let P=()=>{B.set(U,Date.now()+30000),W(),G=null,I()};function H(){let[E,T]=A[x];Y.postMessage({key:U,url:"art/3d/parts/"+_.file+"-"+E+".bin.gz"+J,groups:[[{index:U,origin:_.origin,offset:0,count:T,retint:_.retint}]]})}Y.onerror=P,Y.onmessage=({data:E})=>{if(E.error){P();return}if(E.batch){let T=K(E.batch);T.visible=!1,N.push(T)}if(E.done&&++x===A.length){X={index:U,meshes:N},N=[],Y.terminate(),Y=null;for(let T of X.meshes)T.visible=!0;I()}else if(E.done)H()},H()},180)}return{update:M,showing:(U)=>X?.index===U,requested:()=>G,meshes:()=>X?.meshes||[]}}import*as v1 from"three";var r0={},k3=6,a0=14;function Q3(){return 0}function t0($){let J=(K)=>{let Q=Q3(K)>0;if(Q==="FACADES"in $.defines)return;if(Q)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};J(d2.tier),_1(J)}function V6($,J){let K=r0[J.includes("tsinghua")?"thu":"pku"]||{},Q=new Float32Array($.length*k3*4);for(let[X,G]of $.entries()){let Y=K[G.id];if(!Y)continue;let D=X*k3*4,N=Y.ent||[],B=N[0]||[0,0,-1,0],V=N[1]||[0,0,-1,0];Q.set([G.bounds[1],Y.fh,Y.g,Y.st],D),Q.set([Y.wall[0]/255,Y.wall[1]/255,Y.wall[2]/255,Y.sty+16*(Y.flat||0)],D+4),Q.set([Y.w[0],Y.w[1],Y.w[2],Y.w[3]],D+8),Q.set([Y.frame[0]/255,Y.frame[1]/255,Y.frame[2]/255,Y.px],D+12),Q.set([Y.pz,B[0],B[1],B[2]*8+B[3]],D+16);let W=Y.base?(Y.base[0]>>3<<10|Y.base[1]>>3<<5|Y.base[2]>>3)*4+(Y.bs||1):0;Q.set([V[0],V[1],V[2]*8+V[3],W],D+20)}let I=new v1.DataTexture(Q,k3,$.length,v1.RGBAFormat,v1.FloatType);return I.needsUpdate=!0,I}function e0($,J){let K={facadeTex:{value:V6($,J)},facadeLevel:{value:Q3(d2.tier)}};return _1((Q)=>{K.facadeLevel.value=Q3(Q)}),K}var $7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,J7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${a0}.)return f;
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
}`;function Z7($,J,K){let I=(r0[K.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||Q3(d2.tier)===0)return null;let X=[],G=[],Y=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function N(V,W,M,U,_,A,x){let P=[[V,W,M],[U,W,M],[U,_,M],[V,_,M],[V,W,A],[U,W,A],[U,_,A],[V,_,A]],H=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[E,T,w,j]of H)for(let t of[E,T,w,E,w,j])X.push(...P[t]),G.push(x[0]*255,x[1]*255,x[2]*255,a0)}for(let[V,W,M,U]of I.ent){let j=function(t,$2,q,z,b,f,h){let s=[V+x*t+_*q,V+x*$2+_*q,V+x*$2+_*z,V+x*t+_*z],K2=[W+P*t+A*q,W+P*$2+A*q,W+P*$2+A*z,W+P*t+A*z];N(Math.min(...s),b,Math.min(...K2),Math.max(...s),f,Math.max(...K2),h)},_=M===0?1:M===1?-1:0,A=M===3?1:M===4?-1:0,x=A,P=-_,H=$.bounds[1],E=U/2+0.7,T=U>3?2.2:1.6,w=Math.min(I.g-0.25,3.05);if(j(-E,E,-0.4,T,H+w-0.22,H+w,Y),U>3)j(-E+0.15,-E+0.4,T-0.35,T-0.1,H,H+w-0.22,D),j(E-0.4,E-0.15,T-0.35,T-0.1,H,H+w-0.22,D);for(let t=0;t<3;t++)j(-E+0.2-t*0.12,E-0.2+t*0.12,-0.3,0.5+(t+1)*0.32,H-0.02,H+0.38-t*0.12,D)}let B=new v1.BufferGeometry;return B.setAttribute("position",new v1.BufferAttribute(new Float32Array(X),3)),B.setAttribute("tint",new v1.BufferAttribute(new Uint8Array(G),4,!0)),B.setAttribute("owner",new v1.BufferAttribute(new Uint16Array(X.length/3).fill(J),1)),B.computeBoundingSphere(),B.computeBoundingBox(),B}import*as y1 from"three";function K7($,J){let K=1/0,Q=1/0,I=1/0,X=-1/0,G=-1/0,Y=-1/0;for(let D=0;D<J.length;D+=3){let N=J[D],B=J[D+1],V=J[D+2];if(N<K)K=N;if(N>X)X=N;if(B<Q)Q=B;if(B>G)G=B;if(V<I)I=V;if(V>Y)Y=V}if(!(K<=X)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new y1.Box3(new y1.Vector3(K,Q,I),new y1.Vector3(X,G,Y)),$.boundingSphere=new y1.Sphere(new y1.Vector3((K+X)/2,(Q+G)/2,(I+Y)/2),Math.hypot(X-K,G-Q,Y-I)/2)}function X7($){let J=1/0,K=1/0,Q=1/0,I=-1/0,X=-1/0,G=-1/0;for(let Y=0;Y<$.length;Y+=3){let D=$[Y],N=$[Y+1],B=$[Y+2];if(D<J)J=D;if(D>I)I=D;if(N<K)K=N;if(N>X)X=N;if(B<Q)Q=B;if(B>G)G=B}return J<=I?new y1.Box3(new y1.Vector3(J,K,Q),new y1.Vector3(I,X,G)):new y1.Box3}import*as b2 from"three";var Y7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as S2 from"three";var U6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],M6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],G6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],I6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class w3 extends Error{}var u8=null;function F6(){if(u8)return u8;let $=globalThis.CanvasRenderingContext2D?.prototype||{};u8=class{constructor(K){this.real=K,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let J=u8.prototype;for(let K of G6)if(K in $)J[K]=function(...Q){this.ops.push(1,K,Q)};for(let K of U6)if(K in $)J[K]=function(...Q){if(this.ops.push(1,K,Q),this.mirror[K](...Q),K==="save")this.stack.push({...this.state});else if(K==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let K of M6)if(K in $)J[K]=function(...Q){return this.real[K](...Q)};for(let K of I6)if(K in $)Object.defineProperty(J,K,{get(){return K in this.state?this.state[K]:this.real[K]},set(Q){this.state[K]=Q,this.ops.push(0,K,Q)}});for(let K of Object.getOwnPropertyNames($))if(!(K in J)&&typeof Object.getOwnPropertyDescriptor($,K).value==="function")J[K]=()=>{throw new w3(K)};return u8}var B3=null;function Q7($,J,K){let Q=F6();if(!B3){let X=document.createElement("canvas");X.width=X.height=1,B3=X.getContext("2d")}B3.setTransform($.getTransform());let I=new Q($);I.mirror=B3;try{J(I,...K)}catch(X){if(X instanceof w3)return null;throw X}return I.ops}function B7($,J,K,Q){let I=K;while(I<J.length){let X=Math.min(J.length,I+1536);for(;I<X;I+=3)if(J[I]===0)$[J[I+1]]=J[I+2];else $[J[I+1]](...J[I+2]);if(performance.now()>=Q)break}return I}var G8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-dwxwprr6.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-k9ty6f8z.js")},{id:"pku-boya",view:{azimuth:-45},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-q118qpg4.js")},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-bypprc96.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[74,762],radius:212,load:()=>import("./haidian-road-z9je4nmm.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:90},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-w52kg3pr.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-qtm6fcg6.js")},{id:"pku-alumni-bridge",view:{azimuth:-90},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-mb60c1ae.js")},{id:"pku-library",view:{azimuth:90},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-hxdtghan.js")},{id:"pku-centennial-hall",view:{azimuth:47},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-0tg24s7a.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-kz817psg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-rnw6z624.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-6g9gre83.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-hy69x60x.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-rnya988c.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-f95y094k.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-rhtnndcg.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-4gxf2wf4.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-17hg2awf.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-xagmgxmt.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-fnhkjs9q.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-j8hjyjd9.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-j8hjyjd9.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-vr2ndde3.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-8gvchjgw.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-aye7mcj8.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-c6d2x7fy.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-j72yvev3.js")},{id:"pku-nongyuan",view:{azimuth:90},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-8tgxj8mn.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-4n6rkfxd.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-qrye6ede.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-kxwnw0rz.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-ds59k39t.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-8atvm8jq.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-5wnwhqwx.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-sfvkbj5z.js")},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-j2a5t7at.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-fygd5nf3.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-0n690xnd.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-va39fck2.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-vxjzq8eg.js")},{id:"thu-auditorium",view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-qtw4jq50.js")},{id:"thu-xuetang",view:{azimuth:-60},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-7znv7jb0.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-vv1fsyp1.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-1zgtwrs3.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-0b64nhew.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-tbq2wr74.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-hyt1a32e.js")},{id:"thu-old-library",campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-bt1cyd1f.js")},{id:"thu-new-xuetang",view:{azimuth:-90},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-9pxqdc0v.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-brh2444b.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-cd2n4d0f.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-jn7wh1n2.js")},{id:"thu-guanchou",view:{azimuth:90},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-yzshfvdm.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-7tmcbksp.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-qqsq26z2.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-2e6enreg.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-3t1a7ya5.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-06wk7ytt.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-y8v699n3.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-08kjx7vs.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-h17t1v6h.js")},{id:"thu-qingfenyuan",view:{azimuth:-90},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-573x29cp.js")},{id:"thu-sixth-teaching",view:{azimuth:0},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-67m3s8mc.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-12p9pbt4.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-cc9srt3g.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-d3j3cbkf.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-6fdd74rg.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-08qqnm7d.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-08qqnm7d.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-t2ed0mqs.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-j1ez9a1m.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-nxkkagn6.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-wzbkxz6h.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-re2r5be5.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:62},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-acstg2bp.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-ks3zkn0m.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-j86yvabk.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-jwcg90xg.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-nt0ve8ar.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-pcjwnmp4.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-aq61rygx.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-1y4f0mm2.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-c21z3cty.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-53qsjsrw.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-6xtwgkaz.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-fjsg3stv.js")}],g3=[8000,20000,40000],N7=[[453.4,134.8,7]];function f3($){let J=G8.find((K)=>K.view&&(K.replaces.includes($)||K.place===$||K.clip?.model===$));return J?{tilt:25,...J.view}:null}function x3($={}){let J={...T2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new S2.Vector3(...H7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new S2.Vector2($.flood?.strength??0,$.flood?.base??0)},fillAmount:{value:$.fill??0}},K={};if($.flat)K.FLAT=1;if($.batch)K.BATCH=1;if($.vine)K.VINE=1;if($.lawn)K.LAWN=1;return new S2.ShaderMaterial({uniforms:J,vertexColors:!0,side:$.side??S2.FrontSide,defines:K,vertexShader:`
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
      ${F1}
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
        vec3 n=normalize(cross(dFdx(world),dFdy(world)));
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
      }`})}var b3=new WeakMap;function W7($){if(b3.has($))return b3.get($);let J=$.image,K=Math.max(8,Math.min(256,J?.width||0,J?.height||0)),Q=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=K;let X=I.getContext("2d",{willReadFrequently:!0});X.drawImage(J,0,0,K,K);let G=X.getImageData(0,0,K,K).data,Y=new Float64Array((K+1)*(K+1)*4);for(let B=0;B<K;B++)for(let V=0;V<K;V++)for(let W=0;W<4;W++){let M=((B+1)*(K+1)+V+1)*4+W;Y[M]=G[(B*K+V)*4+W]/255+Y[M-4]+Y[M-(K+1)*4]-Y[M-(K+1)*4-4]}let D=(B,V,W,M,U)=>{let _=(W-B)*(M-V);for(let A=0;A<4;A++)U[A]+=Y[(M*(K+1)+W)*4+A]-Y[(V*(K+1)+W)*4+A]-Y[(M*(K+1)+B)*4+A]+Y[(V*(K+1)+B)*4+A];return _},N=(B,V)=>{if(V-B>=1)return[[0,K]];let W=B-Math.floor(B),M=W+(V-B),U=Math.floor(W*K),_=Math.max(U+1,Math.ceil(M*K));return _<=K?[[U,_]]:[[U,K],[0,_-K]]};Q=(B,V,W,M)=>{let U=[0,0,0,0],_=0;if($.flipY){let A=1-M;M=1-V,V=A}for(let[A,x]of N(B,W))for(let[P,H]of N(V,M))_+=D(A,P,x,H,U);return U.map((A)=>A/Math.max(1,_))}}catch{}return b3.set($,Q),Q}function _6($,J){let K=[],Q=[],I=[],X=[];$.updateMatrixWorld(!0);let G=new S2.Vector3;return $.traverse((Y)=>{if(!Y.isMesh)return;let D=Y.geometry.index?Y.geometry.toNonIndexed():Y.geometry,N=Y.material.uniforms||{},B=D.attributes.position,V=D.attributes.color,W=D.attributes.uv,M=N.hasMap?.value>0.5?N.map.value:null,U=M?W7(M):null,_=N.tintColor?.value||{x:1,y:1,z:1},A=N.glow?.value||0;for(let x=0;x+2<B.count;x+=3){let P=[1,1,1,1];if(U&&W){let H=[W.getX(x),W.getX(x+1),W.getX(x+2)],E=[W.getY(x),W.getY(x+1),W.getY(x+2)];P=U(Math.min(...H),Math.min(...E),Math.max(...H)+0.0001,Math.max(...E)+0.0001)}for(let H=x;H<x+3;H++){G.fromBufferAttribute(B,H).applyMatrix4(Y.matrixWorld),K.push(G.x,G.y,G.z);let E=V?V.getX(H):1,T=V?V.getY(H):1,w=V?V.getZ(H):1;Q.push(E*_.x*P[0],T*_.y*P[1],w*_.z*P[2]),I.push(A*(1-P[3])),X.push(J)}}}),{pos:K,col:Q,glow:I,slots:X}}function H7($){let J=typeof $==="string"?parseInt($.slice(1),16):$;return[(J>>16&255)/255,(J>>8&255)/255,(J&255)/255]}function O6($,J){let K=[],Q=0;for(let V of $){let W=V.geometry;if(W.index)W=W.toNonIndexed();if(V.matrix)W=W.clone().applyMatrix4(V.matrix);if(!W.attributes.normal)W.computeVertexNormals();let M=W.attributes.position.array,U=W.attributes.normal.array,_=W.attributes.uv?.array,A=M.length/3;if(V.uv){let[x,P,H,E]=V.uv,T=new Float32Array(A*2);for(let w=0;w<A;w++){let j=_?Math.min(1,Math.max(0,_[2*w])):0.5,t=_?Math.min(1,Math.max(0,_[2*w+1])):0.5;T[2*w]=x+j*H,T[2*w+1]=P+(1-t)*E}_=T}K.push({part:V,p:M,n:U,uv:_,count:A}),Q+=A}let I=new Float32Array(Q*3),X=new Float32Array(Q*3),G=new Float32Array(Q*3),Y=new Float32Array(Q*2),D=0;for(let{part:V,p:W,n:M,uv:U,count:_}of K){if(I.set(W,D*3),X.set(M.length===W.length?M:M.subarray(0,W.length),D*3),V.colors)G.set(V.colors.length>_*3?V.colors.slice(0,_*3):V.colors,D*3);else{let[A,x,P]=H7(V.color??16777215);for(let H=D*3,E=(D+_)*3;H<E;H+=3)G[H]=A,G[H+1]=x,G[H+2]=P}if(U)Y.set(U.length>_*2?U.subarray(0,_*2):U,D*2);D+=_}let N=new S2.BufferGeometry;N.setAttribute("position",new S2.BufferAttribute(I,3)),N.setAttribute("normal",new S2.BufferAttribute(X,3)),N.setAttribute("color",new S2.BufferAttribute(G,3)),N.setAttribute("uv",new S2.BufferAttribute(Y,2)),N.computeBoundingSphere(),N.computeBoundingBox();let B=new S2.Mesh(N,J);return B.layers.enable(2),B}function A6($){let J=0;return $.traverse((K)=>{if(K.isMesh){let Q=K.geometry;J+=(Q.index?Q.index.count:Q.attributes.position.count)/3}}),J}function M8($){$.traverse((J)=>{if(J.geometry)J.geometry.dispose();let K=Array.isArray(J.material)?J.material:J.material?[J.material]:[];for(let Q of K){for(let I of Object.keys(Q.uniforms||{}))if(I==="map"&&Q.uniforms.map.value)Q.uniforms.map.value.dispose();Q.dispose()}})}function V7($,J,K,Q,I=()=>{}){let X=0,G=()=>{clearTimeout(X),X=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},pick(){},top(){return null},dispose(){}};let Y=new S2.Group;Y.name="landmarks",$.add(Y);let D=new S2.Frustum,N=new S2.Matrix4,B=[];for(let F of G8){let O=J.find((i)=>i.campus===F.campus);if(!O)continue;let g=F.replaces.map((i)=>O.models.find((D2)=>D2.id===i)).filter(Boolean);if(F.replaces.length&&!g.length)continue;let v=F.clip&&O.models.find((i)=>i.id===F.clip.model);if(F.clip&&!v)continue;if(v&&!g.length)g.push(v);let L=new S2.Box3;if(g.length&&!F.at)for(let i of g)L.expandByPoint(new S2.Vector3(...i.bounds.slice(0,3))),L.expandByPoint(new S2.Vector3(...i.bounds.slice(3)));else{let[i,D2]=F.at,J2=K(i,D2),H2=F.radius;L.set(new S2.Vector3(i-H2,J2-1,D2-H2),new S2.Vector3(i+H2,J2+H2*1.5,D2+H2))}let S=g[0],e=S?{origin:S.origin,bounds:S.bounds,ground:S.bounds[1],center:{x:(S.bounds[0]+S.bounds[3])/2,z:(S.bounds[2]+S.bounds[5])/2},size:{x:S.bounds[3]-S.bounds[0],y:S.bounds[4]-S.bounds[1],z:S.bounds[5]-S.bounds[2]}}:{origin:[F.at[0],K(...F.at),F.at[1]],bounds:L.min.toArray().concat(L.max.toArray()),ground:K(...F.at),center:{x:F.at[0],z:F.at[1]},size:{x:F.radius*2,y:F.radius*1.5,z:F.radius*2}};B.push({spec:F,region:O,anchor:e,box:L,size:L.getSize(new S2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:B.length,baked:null})}let V=Math.max(1,B.length),W=new Uint8Array(V).fill(255),M=new S2.DataTexture(W,V,1,S2.RedFormat,S2.UnsignedByteType);M.needsUpdate=!0;let U=x3({batch:!0,flat:!0,side:S2.DoubleSide,snow:0.8,wet:0.4,hidden:M,hiddenCount:V}),_=new Map,A=!1;function x(F,O){let g=O?255:0;if(W[F.slot]===g)return;W[F.slot]=g,M.needsUpdate=!0}function P(){A=!1;for(let[F,O]of _){if(!O.dirty)continue;O.dirty=!1;let g=B.filter((u)=>u.spec.campus===F&&u.baked),v=g.reduce((u,V2)=>u+V2.baked.slots.length,0),L=new Float32Array(v*3),S=new Float32Array(v*3),e=new Float32Array(v),i=new Float32Array(v),D2=0;for(let u of g)L.set(u.baked.pos,D2*3),S.set(u.baked.col,D2*3),e.set(u.baked.glow,D2),i.set(u.baked.slots,D2),D2+=u.baked.slots.length;let J2=new S2.BufferGeometry;J2.setAttribute("position",new S2.BufferAttribute(L,3)),J2.setAttribute("color",new S2.BufferAttribute(S,3)),J2.setAttribute("glowAmount",new S2.BufferAttribute(e,1)),J2.setAttribute("slot",new S2.BufferAttribute(i,1)),J2.setAttribute("normal",new S2.BufferAttribute(new Float32Array(v*3),3)),J2.setAttribute("uv",new S2.BufferAttribute(new Float32Array(v*2),2));let H2=new S2.Box3;for(let u of g)H2.union(u.baked.box);if(J2.boundingBox=H2,J2.boundingSphere=H2.isEmpty()?new S2.Sphere:H2.getBoundingSphere(new S2.Sphere),O.mesh)O.mesh.geometry.dispose(),O.mesh.geometry=J2;else{O.mesh=new S2.Mesh(J2,U),O.mesh.renderOrder=c1,O.mesh.layers.enable(2),O.mesh.userData.batch=F,O.mesh.frustumCulled=!0;let u=O.mesh;U8(u,()=>{Y.add(u),G(),Q()})}}G(),Q()}function H(F,O){F.baked=_6(O,F.slot),F.baked.box=X7(F.baked.pos),F.baked.textureSize=s2().textureSize,M8(O);let g=_.get(F.spec.campus)||{mesh:null,dirty:!1};if(_.set(F.spec.campus,g),g.dirty=!0,!A)A=!0,setTimeout(P,120)}function E(F,O,g=!1){let L=s2().textureSize,S=[];return{THREE:S2,detail:O,budget:g3[O],anchor:F.anchor,ground:K,textureSize:L,paints:S,material:F.spec.floodlit?(e)=>x3({flood:{strength:F.spec.floodlit,base:F.anchor.ground},...e}):x3,merge:O6,dispose:M8,canvas(e,i,D2){let J2=Math.min(1,L/Math.max(e,i)),H2=document.createElement("canvas");H2.width=Math.max(1,Math.round(e*J2)),H2.height=Math.max(1,Math.round(i*J2));let u=H2.getContext("2d",g?{willReadFrequently:!0}:void 0);u.scale(J2,J2);for(let m2 of[D2].flat())S.push({c:u,draw:m2,args:[e,i]});let V2=new S2.CanvasTexture(H2);return S.textures=[...S.textures||[],V2],V2.flipY=!1,V2.anisotropy=4,V2.wrapS=V2.wrapT=S2.RepeatWrapping,V2}}}let T=null;function w(F,O,g=!1){let v=g?"far":O,L=s2().textureSize,S=F.prebuilt.get(v);if(S){if(F.prebuilt.delete(v),S.textureSize===L)return S.object;M8(S.object)}if(T)return null;try{let e=E(F,O,g),i=F.module.build(e),D2=A6(i);if(D2>g3[O])console.warn("Landmark",F.spec.id,"detail",O,"uses",D2,"triangles (budget",g3[O]+")");let J2=[...e.paints];if(g)for(let H2 of e.paints.textures||[])J2.push(()=>W7(H2));if(!J2.length)return i;return T={entry:F,key:v,object:i,steps:J2,textures:e.paints.textures||[],textureSize:L,bake:g},null}catch(e){return console.error("Landmark",F.spec.id,e),F.failed=Date.now()+60000,null}}function j(){let F=T,O=performance.now(),g=O+8;try{do{if(F.ops){if(F.at=B7(F.ops.c,F.ops.list,F.at,g),F.at<F.ops.list.length)break;F.ops=null;continue}if(performance.now()>O+3)break;let v=F.steps.shift();if(typeof v==="function"){v();continue}let L=Q7(v.c,v.draw,v.args);if(L)F.ops={c:v.c,list:L},F.at=0;else v.draw(v.c,...v.args)}while((F.steps.length||F.ops)&&performance.now()<g)}catch(v){return console.error("Landmark",F.entry.spec.id,v),F.entry.failed=Date.now()+60000,T=null,M8(F.object),!0}if(F.steps.length||F.ops)return!1;for(let v of F.textures)v.needsUpdate=!0;return T=null,F.entry.prebuilt.set(F.key,{object:F.object,textureSize:F.textureSize}),!0}let t=(F,O,g)=>{let v=s2().textureSize;if(g)return F.baked?.textureSize===v;return(F.pending.get(O)||F.built.get(O))?.userData.textureSize===v};function $2(F,O,g){let v=g?"far":O;if(F.shown===v&&t(F,O,g))return;if(g){if(!t(F,0,!0)){let L=w(F,0,!0);if(!L)return;H(F,L)}for(let L of F.built.values())L.visible=!1;x(F,!1)}else{if(!t(F,O,!1)){let L=s2().textureSize,S=w(F,O);if(!S)return;S.userData.textureSize=L,S.traverse((e)=>{if(e.isMesh){if(!e.userData.noShadow)e.layers.enable(2);if(e.userData.landmark=F,!e.material.transparent)e.renderOrder=c1}}),F.pending.set(O,S),U8(S,()=>{if(F.pending.get(O)!==S){M8(S);return}F.pending.delete(O);let e=F.built.get(O);if(e)Y.remove(e),M8(e);F.built.set(O,S),S.visible=F.shown===O,Y.add(S),G(),Q()})}for(let[L,S]of F.built)S.visible=L===O;x(F,!0)}if(F.shown=v,!F.hidden){F.hidden=!0;for(let L of F.spec.replaces)F.region.architecture.replace(L,!0);if(F.spec.clip){let L=F.anchor.ground;F.clipBoxes??=F.spec.clip.boxes.map(([S,e,i,D2,J2,H2])=>[S,e+L,i,D2,J2+L,H2]),F.region.architecture.clip(F.spec.clip.model,F.clipBoxes,!0)}G()}Q()}let q=new Map,z=0,b=globalThis.requestIdleCallback?(F)=>requestIdleCallback(F,{timeout:250}):(F)=>setTimeout(F,30);function f(){if(z=0,T){if(j()){if(K2)Y2(...K2)}if(T||q.size)z=b(f);return}let F=null;for(let[O,g]of q)if(!F||g.priority>F[1].priority)F=[O,g];if(!F)return;if(q.delete(F[0]),$2(F[0],F[1].detail,F[1].far),q.size||T)z=b(f)}function h(F,O,g,v){if(t(F,O,g)){q.delete(F),$2(F,O,g);return}if(q.set(F,{detail:O,far:g,priority:v}),!z)z=b(f)}function s(F){if(F.shown===null)return;for(let O of F.built.values())O.visible=!1;if(F.baked)x(F,!1);F.shown=null,Q()}let K2=null;function Y2(F,O,g){K2=[F,O,g],N.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),D.setFromProjectionMatrix(N);let v=s2();for(let L of B){if(!D.intersectsBox(L.box)){q.delete(L),s(L);continue}let S=L.size*O.clientHeight/g,e=Math.min(v.landmarkDetail,S>520?2:S>140?1:0),i=S<=140;if(L.module){h(L,e,i,S);continue}if(L.loading||Date.now()<L.failed)continue;L.loading=!0,L.spec.load().then((D2)=>{if(L.module=D2.default,L.loading=!1,K2)Y2(...K2)}).catch((D2)=>{L.loading=!1,L.failed=Date.now()+30000,console.warn("Landmark module",L.spec.id,D2)})}}_1(()=>{let F=s2();for(let O of B){for(let[g,v]of O.built)if(g>F.landmarkDetail){if(Y.remove(v),M8(v),O.built.delete(g),O.shown===g)O.shown=null}for(let g of O.pending.keys())if(g>F.landmarkDetail)O.pending.delete(g)}if(K2)Y2(...K2)});let F2=new WeakMap;return{update:Y2,state(){let F=K2;if(!F)return[];return B.filter((O)=>D.intersectsBox(O.box)).map((O)=>({id:O.spec.id,shown:O.shown,pixels:Math.round(O.size*F[1].clientHeight/F[2]),queued:q.has(O),built:[...O.built.keys()],painting:T?.entry===O}))},top(F){let O=B.find((v)=>v.spec.place===F||v.spec.replaces.includes(F)||v.spec.clip?.model===F),g=O&&[...O.built.values()].find((v)=>v.visible);if(!g)return null;if(!F2.has(g))F2.set(g,new S2.Box3().setFromObject(g).max.y);return F2.get(g)},pick(F){let O=F.intersectObjects(Y.children.filter((g)=>g.visible),!0);for(let g of O){let v=g.object.userData.landmark;if(g.object.userData.batch){if(v=B[g.object.geometry.attributes.slot.getX(g.face.a)],!v||W[v.slot])continue}if(!v)continue;let L=v.spec.place||v.spec.replaces[0]||v.spec.clip?.model;if(L)return{id:L,distance:g.distance}}},group:Y}}var v3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],q8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],D7=800,I8={...T2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]}},U7=`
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
}`,M7=`
${F1}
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
}`;async function P6($){let J=await W1("art/3d/"+$,{read:"blob"});return new Response(J.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function E6($,J,K){let Q=J.templates[K],X=Q.vertexCount,G=Q.vertexOffset*16,Y=new DataView($),D=new Float32Array(X*3),N=new Int8Array(X*3),B=new Uint16Array(X*2),V=new Uint8Array(X),W=new Uint8Array(X),M=new Uint8Array(X);for(let _=0;_<X;_++){let A=G+_*16;for(let x=0;x<3;x++)D[3*_+x]=Y.getInt16(A+2*x,!0)/64,N[3*_+x]=Y.getInt8(A+6+x);V[_]=Y.getUint8(A+9),B[2*_]=Y.getUint16(A+10,!0),B[2*_+1]=Y.getUint16(A+12,!0),W[_]=Y.getUint8(A+14),M[_]=Y.getUint8(A+15)}let U=new b2.BufferGeometry;return U.setAttribute("position",new b2.BufferAttribute(D,3)),U.setAttribute("normal",new b2.BufferAttribute(N,3,!0)),U.setAttribute("uv",new b2.BufferAttribute(B,2,!0)),U.setAttribute("kind",new b2.BufferAttribute(V,1)),U.setAttribute("drop",new b2.BufferAttribute(W,1)),U.setAttribute("ao",new b2.BufferAttribute(M,1)),U.setIndex(new b2.BufferAttribute(new Uint16Array($,J.vertexBytes+Q.indexOffset*2,Q.indexCount),1)),U}function L6($){let J=$.attributes.kind.array,K=$.attributes.position.array,Q=$.index.array,I=[],X=[];for(let M=0;M<J.length;M++)if(J[M]===2)X.push(M);for(let M=0;M<Q.length;M+=3)if(J[Q[M]]===4)I.push(Q[M],Q[M+1],Q[M+2]);if(X.length<8)return null;let G=0,Y=0,D=X[0],N=X[0];for(let M of X){if(G+=K[M*3],Y+=K[M*3+2],K[M*3+1]>K[D*3+1])D=M;if(K[M*3+1]<K[N*3+1])N=M}G/=X.length,Y/=X.length;let B=[,,,,,,].fill(-1),V=[,,,,,,].fill(-1);for(let M of X){if(M===D||M===N)continue;let U=K[M*3]-G,_=K[M*3+2]-Y,A=U*U+_*_,x=Math.floor((Math.atan2(_,U)/Math.PI+1)*3)%6;if(A>V[x])V[x]=A,B[x]=M}let W=B.filter((M)=>M>=0);if(W.length<3)return null;for(let M=0;M<W.length;M++){let U=W[M],_=W[(M+1)%W.length];I.push(D,U,_,N,_,U)}return I}function y3($,J,K,Q,I,X){let G=new b2.Group;$.add(G);let Y=new Set(Y7.map(([L,S])=>L+","+S)),D=(L)=>N7.some(([S,e,i])=>(L[1]-S)**2+(L[2]-e)**2<i*i),N=[],B=[];J.forEach((L,S)=>{if(!Y.has(L[1]+","+L[2])&&!D(L))N.push(L),B.push(Number(I[S])||0)});let V=new Uint8Array(N.length),W=new Uint8Array(N.length),M=new b2.ShaderMaterial({uniforms:I8,vertexShader:U7,fragmentShader:M7,side:b2.DoubleSide,defines:{INSTANCED:1}}),U=new b2.ShaderMaterial({uniforms:I8,vertexShader:U7,fragmentShader:M7,side:b2.DoubleSide}),_=new b2.Object3D,A=new Map,x=new Map,P=!1,H,E=q8[s2().treeDetail]||q8[2],T=[],w=!1,j=null,t=!1,$2=()=>!s2().treeDetail,q=new Set,z=0,b=(L)=>Math.abs(Math.round(L[1]*7+L[2]*13))%2,f=(L)=>Math.abs(Math.sin(L[1]*12.9898+L[2]*78.233)*43758.5453)%1,h=(L)=>{let[,S,e,i]=L;return _.position.set(S,Q(S,e),e),_.rotation.set(0,Math.abs(S*19+e*37)%6.28,0),_.scale.setScalar(i),_.updateMatrix(),_.matrix};function s(L){let S=B[L];return S===1?5:S===2?7:S===3?4:S===4?2:S===5?9:0}let K2=X8.then(()=>Promise.all([P6("trees-species.bin.gz"),W1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((L)=>L.ok?L.json():null).catch(()=>null),p1(()=>L1("art/3d/tree-atlas.webp")),H8()])).then(([L,S,e,i])=>{i.flipY=!1,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=b2.LinearMipmapLinearFilter,I8.treeAtlas.value=i,I8.treeBark.value=S.barkCells.map((u)=>new b2.Vector4(...u));let D2=new Map;J.forEach((u,V2)=>D2.set(u,V2)),N.forEach((u,V2)=>{let m2=e?.species?.[D2.get(u)];V[V2]=m2===void 0?s(V2):parseInt(m2,36),W[V2]=e?.paint?.[D2.get(u)]==="1"?16:0;let w2=e?.scale?.[D2.get(u)];if(w2)N[V2]=[u[0],u[1],u[2],w2]});let J2=new Map,H2=(u)=>{if(!J2.has(u))J2.set(u,E6(L,S,u));return J2.get(u)};j=(u)=>{for(let r of T)G.remove(r),r.geometry.dispose();T=[],A.clear(),w=u;let V2=new Map;N.forEach((r,q2)=>{let $1=[Math.floor(r[1]/D7),Math.floor(r[2]/D7)].join("/");if(!V2.has($1))V2.set($1,[]);V2.get($1).push(q2)});let m2=new b2.Vector3,w2=new b2.Vector3,G2=new b2.Matrix3;for(let r of V2.values()){let q2=0,$1=0,J1=0,Q1=r.map((_2)=>{let A2=H2(v3[V[_2]]+(u?"-farlow-":"-far-")+b(N[_2]));return q2+=A2.attributes.position.count,$1+=A2.index.count,A2.userData.coarse??=L6(A2)||Array.from(A2.index.array),J1+=A2.userData.coarse.length,A2}),B1=new Float32Array(q2*3),l2=new Int8Array(q2*3),R=new Uint16Array(q2*2),p=new Uint8Array(q2),y=new Uint8Array(q2),d=new Uint8Array(q2),a=new Float32Array(q2*3),Z2=new Uint32Array($1),W2=new Uint32Array(J1),X2=0,R2=0,C2=0;r.forEach((_2,A2)=>{let P2=Q1[A2],l=P2.attributes.position.count,Q2=h(N[_2]).clone();G2.getNormalMatrix(Q2);let h2=P2.attributes.position,E2=P2.attributes.normal;for(let z2=0;z2<l;z2++)m2.fromBufferAttribute(h2,z2).applyMatrix4(Q2).toArray(B1,3*(X2+z2)),w2.set(E2.getX(z2),E2.getY(z2),E2.getZ(z2)).applyMatrix3(G2).normalize(),l2[3*(X2+z2)]=Math.round(w2.x*127),l2[3*(X2+z2)+1]=Math.round(w2.y*127),l2[3*(X2+z2)+2]=Math.round(w2.z*127),a[3*(X2+z2)]=V[_2],a[3*(X2+z2)+1]=f(N[_2]),a[3*(X2+z2)+2]=1;R.set(P2.attributes.uv.array,X2*2),p.set(P2.attributes.kind.array,X2),y.set(P2.attributes.drop.array,X2),d.set(P2.attributes.ao.array,X2);for(let z2=0;z2<P2.index.count;z2++)Z2[R2+z2]=P2.index.array[z2]+X2;for(let z2 of P2.userData.coarse)W2[C2++]=z2+X2;A.set(_2,{start:X2,count:l,template:P2}),X2+=l,R2+=P2.index.count});let N2=new b2.BufferGeometry;N2.setAttribute("position",new b2.BufferAttribute(B1,3)),N2.setAttribute("normal",new b2.BufferAttribute(l2,3,!0)),N2.setAttribute("uv",new b2.BufferAttribute(R,2,!0)),N2.setAttribute("kind",new b2.BufferAttribute(p,1)),N2.setAttribute("drop",new b2.BufferAttribute(y,1)),N2.setAttribute("ao",new b2.BufferAttribute(d,1)),N2.setAttribute("treeInfo",new b2.BufferAttribute(a,3)),N2.setIndex(new b2.BufferAttribute(Z2,1));let U2=new b2.Mesh(N2,U);if(U2.renderOrder=c1,U2.layers.enable(3),U2.userData.full=N2.index,U2.userData.coarse=new b2.BufferAttribute(W2,1),t)N2.setIndex(U2.userData.coarse);U2.geometry.computeBoundingSphere(),G.add(U2),T.push(U2);for(let _2 of r)A.get(_2).mesh=U2}for(let r of new Set([...q,...F]))Y2(r,!1)},j($2());for(let u of v3)for(let V2 of[0,1]){let m2=u+"-near-"+V2,w2=H2(m2).clone();w2.setAttribute("treeInfo",new b2.InstancedBufferAttribute(new Float32Array(Math.max(q8[2].count,E.count)*3),3));let G2=new b2.InstancedMesh(w2,M,Math.max(q8[2].count,E.count));G2.renderOrder=c1,G2.layers.enable(3),G2.count=0,G2.frustumCulled=!1,G.add(G2),x.set(m2,G2)}if(P=!0,K(),X?.(),F2)g(F2);if(H)v(...H)}).catch((L)=>console.warn("Trees",L));function Y2(L,S){let{mesh:e,start:i,count:D2}=A.get(L),J2=e.geometry.attributes.kind,H2=A.get(L).kinds??=J2.array.slice(i,i+D2);if(S)J2.array.set(H2,i);else J2.array.fill(9,i,i+D2);J2.addUpdateRange(i,D2),J2.needsUpdate=!0}let F2=null,F=new Set,O=(L)=>{let S=L[1]-F2.x,e=L[2]-F2.z,i=S*F2.dx+e*F2.dz;return i>-F2.r&&i<F2.length&&Math.abs(S*F2.dz-e*F2.dx)<F2.r+3.4*L[3]};function g(L){if(F2=L,!P)return;for(let S of F)if(!q.has(S))Y2(S,!0);if(F=new Set,F2)N.forEach((S,e)=>{if(O(S)){if(F.add(e),!q.has(e))Y2(e,!1)}});if(z=0,H)v(...H);K()}function v(L,S){if(H=[L.clone(),S],!P)return;let e=E.flat?E.radius:Math.min(E.radius,S*1.1+26),i=S<=E.span*(q.size?1.15:1)?N.map((J2,H2)=>[Math.hypot(J2[1]-L.x,J2[2]-L.z),H2]).filter(([J2,H2])=>J2<e&&!F.has(H2)).sort((J2,H2)=>J2[0]-H2[0]).slice(0,E.count):[],D2=new Set(i.map(([,J2])=>J2));if(Math.abs(S-z)<z*0.12&&D2.size===q.size&&[...D2].every((J2)=>q.has(J2)))return;for(let J2 of q)if(!D2.has(J2))Y2(J2,!F.has(J2));for(let J2 of x.values())J2.count=0,J2.visible=!1;for(let[J2,H2]of i){let u=N[H2],V2=x.get(v3[V[H2]]+"-near-"+b(u)),m2=V2.geometry.attributes.treeInfo;if(V2.count>=V2.instanceMatrix.count)continue;if(!q.has(H2))Y2(H2,!1);V2.visible=!0;let w2=E.flat?0:b2.MathUtils.smoothstep(J2,e*0.35,e);m2.setXYZ(V2.count,V[H2]+W[H2],f(u),E.detail*(1-0.7*w2)),m2.needsUpdate=!0,V2.setMatrixAt(V2.count++,h(u)),V2.instanceMatrix.needsUpdate=!0}q=D2,z=S,K()}return _1((L,S)=>{if(E=q8[S.treeDetail]||q8[2],z=0,j&&w!==!S.treeDetail)j(!S.treeDetail),K();if(H)v(...H)}),{group:G,update:v,loaded:K2.then(()=>{},()=>{}),coarse(L){if(L===t)return;t=L;for(let S of T)S.geometry.setIndex(L?S.userData.coarse:S.userData.full)},cut(L){if(L!==F2&&(L||F2))g(L)},season(L,S){if(S!==void 0)I8.treeDay.value=S},renderShadow(L,S,e){if(!P)return;let i=e.layers.mask,D2=S.background,J2=L.autoClear;I8.treeDepth.value=1,e.layers.set(3),S.background=null,L.autoClear=!1,L.render(S,e),I8.treeDepth.value=0,e.layers.mask=i,S.background=D2,L.autoClear=J2}}}var G7=()=>d2.tier!=="low",R6="2",N3=new Map;function C6($,J){if(!N3.has($))N3.set($,W1($+"facade-layout.json"+I7(J),{tries:3}).catch((K)=>{throw N3.delete($),K}));return N3.get($)}var I7=($)=>($?$+"&":"?")+"atlas="+R6;async function u3($,J,K,Q){let[I,...X]=await Promise.all([C6($,J),...["colour","mask"].map((G)=>p1(()=>L1($+"facade-"+G+K+".webp"+I7(J),{priority:Q}),{tries:3}))]);for(let G of X)G.anisotropy=4;return{textures:X,layout:I}}async function p3($,J){let K=await J,Q=K.geometryRevision?"?v="+encodeURIComponent(K.geometryRevision):"",I=$+"campus.bin.gz"+Q,X=()=>W1(I,{read:"blob",options:{cache:"reload"},tries:3}),G=W1(I,{read:"blob",fetcher:a1}).then((D)=>({blob:D}),(D)=>({error:D}));return{catalog:K,geometry:G,appearance:()=>u3($,Q,"-preview").then((D)=>({atlas:D,full:!1}),()=>u3($,Q,"").then((D)=>({atlas:D,full:!0}))).catch((D)=>{return console.warn("Building appearance",$,D),null}),revision:Q,reload:X}}function m3($,J,K,Q,I,X,G,Y){let{catalog:D,revision:N}=J,B=D.models,V=i0($,D,G,X,K),W=new Uint8Array(B.length),M=new B2.DataTexture(W,B.length,1,B2.RedFormat,B2.UnsignedByteType);M.needsUpdate=!0;let U=new B2.TextureLoader,_=()=>d2.tier==="low"?1:4,A=U.load("art/3d/materials-preview.webp",K);A.anisotropy=_();let x=new B2.DataTexture(Uint8Array.from(B,(C)=>L3[C.id]||0),B.length,1,B2.RedFormat);x.needsUpdate=!0;let P=!1,H={...X,...g0,...e0(B,G),finishes:{value:x},masonry:{value:A},masonryReady:{value:0},palette:{value:A},paletteNormal:{value:A},paletteDetail:{value:0},visibility:{value:M},count:{value:B.length},clipLo:{value:Array.from({length:8},()=>new B2.Vector3)},clipHi:{value:Array.from({length:8},()=>new B2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},E=new Float32Array(B.length*8);for(let[C,o]of B.entries())E.set(o.bounds.slice(0,3),C*8),E.set(o.bounds.slice(3).map((m,M2)=>Math.max(0.01,m-o.bounds[M2])),C*8+4);let T=new B2.DataTexture(E,2,B.length,B2.RGBAFormat,B2.FloatType);T.needsUpdate=!0,Object.assign(H,{boxTexture:{value:T},facadeCrisp:{value:G7()},faceColour:{value:A},faceMask:{value:A},faceReady:{value:0},faceRects:{value:A},faceGutter:{value:2},faceAtlas:{value:new B2.Vector2(1,1)}});let w=new Map;_1(()=>{H.facadeCrisp.value=G7(),w.clear(),A.anisotropy=_(),A.needsUpdate=!0,K()});function j(C,o,m){if(Date.now()<(w.get(C)||0))return;w.set(C,1/0),L1(o,{priority:"low",flipY:!0}).then((M2)=>{if(J1){M2.dispose();return}M2.anisotropy=_(),m(M2),K()},()=>w.set(C,Date.now()+30000))}let t=!1,$2=0;function q({textures:[C,o],layout:m}){if(H.faceReady.value)H.faceColour.value.dispose(),H.faceMask.value.dispose();if(H.faceRects.value===A){let M2=new Map(m.ids.map((X1,H1)=>[X1,H1])),L2=new Float32Array(B.length*20);for(let[X1,H1]of B.entries()){let p2=M2.get(H1.id);if(p2!==void 0)L2.set(m.rects.slice(p2*20,p2*20+20),X1*20)}let v2=new B2.DataTexture(L2,5,B.length,B2.RGBAFormat,B2.FloatType);v2.needsUpdate=!0,H.faceRects.value=v2,H.faceAtlas.value.set(...m.size),H.faceGutter.value=m.gutter}H.faceColour.value=C,H.faceMask.value=o,H.faceReady.value=1}function z(C){let o=C?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};return new B2.ShaderMaterial({side:B2.DoubleSide,uniforms:H,defines:o,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${$7}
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
        ${F1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${x0}
        #ifdef FACADES
        ${J7}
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
        }`})}let b=z(!0),f=z(!1);t0(f);let h=new B2.BufferGeometry;h.setAttribute("position",new B2.Float32BufferAttribute(new Float32Array(9),3)),h.setAttribute("tint",new B2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),h.setAttribute("owner",new B2.Float32BufferAttribute(new Float32Array(3),1));let s=new B2.Mesh(h,b);s.frustumCulled=!1,$.add(s);let K2,Y2=null,F2=0,F=[],O=new Map,g=new Map,v=new B2.Vector3,L=new B2.Matrix4,S=new B2.Frustum,e=new B2.Frustum,i=new B2.Matrix4,D2=new B2.Vector3,J2=new B2.Vector2,H2=B.map((C)=>new B2.Box3(new B2.Vector3(...C.bounds.slice(0,3)),new B2.Vector3(...C.bounds.slice(3)))),u=H2.map((C)=>C.getSize(new B2.Vector3).length()),V2=new Map,m2=3,w2=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),G2=new Set,r=[],q2=[],$1=new Set,J1=!1,Q1=!1,B1=new Float64Array(B.length),l2=new Set,R=[];for(let C=0;C<B.length;C++){let o=B[C],m=Math.floor(o.origin[0]/180)+","+Math.floor(o.origin[2]/180);if(!g.has(m))g.set(m,[]);g.get(m).push({index:C,origin:o.origin,count:o.count,offset:o.offset,retint:o.retint,bounds:o.bounds})}function p(C,o){let m=new B2.BufferGeometry;if(m.setAttribute("position",new B2.BufferAttribute(C.position,3)),m.setAttribute("tint",new B2.BufferAttribute(C.tint,4,!0)),m.setAttribute("owner",new B2.BufferAttribute(C.owner,1)),C.roof)m.setAttribute("roofNormal",new B2.BufferAttribute(C.roof,4,!0));if(C.box&&C.box[0]<=C.box[3]){let L2=C.box;m.boundingBox=new B2.Box3(new B2.Vector3(L2[0],L2[1],L2[2]),new B2.Vector3(L2[3],L2[4],L2[5])),m.boundingSphere=m.boundingBox.getBoundingSphere(new B2.Sphere)}else K7(m,C.position);let M2=new B2.Mesh(m,o);if(M2.renderOrder=c1,o===b)M2.layers.enable(2),$.add(M2);else U8(M2,()=>{if(!M2.userData.gone)$.add(M2),K()});return M2}let y=null,d=!1;function a(C,o,m){let M2=new B2.BufferGeometry;M2.setAttribute("position",new B2.BufferAttribute(C.position,3)),M2.setAttribute("tint",new B2.BufferAttribute(C.tint,4,!0)),M2.setAttribute("owner",new B2.BufferAttribute(C.owner,1));let L2=C.position;for(let[v2,[X1,H1]]of o.entries()){let p2=new B2.BufferGeometry;for(let V1 of["position","tint","owner"])p2.setAttribute(V1,M2.getAttribute(V1));p2.setDrawRange(X1,H1);let K1=p2.boundingBox=new B2.Box3;if(m&&H1)K1.min.fromArray(m,v2*6),K1.max.fromArray(m,v2*6+3);else for(let V1=X1;V1<X1+H1;V1++)K1.expandByPoint(v.set(L2[V1*3],L2[V1*3+1],L2[V1*3+2]));p2.boundingSphere=K1.getBoundingSphere(new B2.Sphere);let O1=new B2.Mesh(p2,b);O1.renderOrder=c1,O1.layers.enable(2),$.add(O1),F.push(O1)}if(m){M2.boundingBox=new B2.Box3;for(let v2 of F)M2.boundingBox.union(v2.geometry.boundingBox);M2.boundingSphere=M2.boundingBox.getBoundingSphere(new B2.Sphere)}else M2.computeBoundingBox(),M2.computeBoundingSphere();y=new B2.Mesh(M2,b),y.renderOrder=c1,y.visible=!1,$.add(y);for(let v2 of l2)R2(v2,!0);for(let v2 of new Set(R.map((X1)=>X1.owner)))N2(v2)}let Z2=new Map,W2=new Map;{let C=0;for(let o of g.values())for(let m of o)W2.set(m.index,[C,m.count*3]),C+=m.count*3}function X2(C,o){let[m,M2]=W2.get(o);C.addUpdateRange(m*3,M2*3),C.needsUpdate=!0}function R2(C,o){if(!y)return;let m=y.geometry.getAttribute("position"),M2=m.array,[L2,v2]=W2.get(C);if(o&&!Z2.has(C)){if(!v2)return;Z2.set(C,M2.slice(L2*3,(L2+v2)*3));for(let X1=L2+1;X1<L2+v2;X1++)M2.copyWithin(X1*3,L2*3,L2*3+3);X2(m,C)}else if(!o&&Z2.has(C))M2.set(Z2.get(C),L2*3),Z2.delete(C),X2(m,C)}let C2=new Map;function N2(C){if(!y)return;let o=y.geometry.getAttribute("position"),m=o.array,M2=C2.get(C);if(M2)M2.idx.forEach((p2,K1)=>m.set(M2.keep.subarray(K1*3,K1*3+3),p2*3)),C2.delete(C);let L2=R.filter((p2)=>p2.owner===C).map((p2)=>p2.box),v2=[],[X1,H1]=W2.get(C);if(L2.length)for(let p2=X1;p2<X1+H1;p2+=3){let K1=(m[p2*3]+m[p2*3+3]+m[p2*3+6])/3,O1=(m[p2*3+1]+m[p2*3+4]+m[p2*3+7])/3,V1=(m[p2*3+2]+m[p2*3+5]+m[p2*3+8])/3;if(L2.some((h1)=>K1>h1[0]&&K1<h1[3]&&O1>h1[1]&&O1<h1[4]&&V1>h1[2]&&V1<h1[5]))v2.push(p2,p2+1,p2+2)}if(v2.length){let p2=new Float32Array(v2.length*3);v2.forEach((K1,O1)=>p2.set(m.subarray(K1*3,K1*3+3),O1*3));for(let K1=0;K1<v2.length;K1+=3){let O1=v2[K1]*3;for(let V1 of[v2[K1+1],v2[K1+2]])m.set(m.subarray(O1,O1+3),V1*3)}C2.set(C,{idx:v2,keep:p2})}X2(o,C)}let U2=new Set,_2=0,A2=null,P2=new Map;function l(C){_2=0;for(let[o,m]of P2){let M2=Math.min(1,(C-m.start)/200);if(W[o]=Math.round(m.from+(m.to-m.from)*M2),M2===1){if(P2.delete(o),!m.to&&O.has(o))O.get(o).visible=!1}}if(M.needsUpdate=!0,K(),P2.size)_2=requestAnimationFrame(l)}function Q2(C,o){let m=o?255:0;if(P2.get(C)?.to===m||!P2.has(C)&&W[C]===m)return;if(P2.set(C,{from:W[C],to:m,start:performance.now()}),!_2)_2=requestAnimationFrame(l)}function h2(){for(let C of U2){let o=O.get(C);if(o)o.visible=!E2.showing(C);let m=o||E2.showing(C)?255:0;Q2(C,m!==0)}K()}let E2=s0(B,N,(C)=>p(C,f),(C)=>{C.userData.gone=!0,$.remove(C),C.geometry.dispose()},h2);function z2(C){let o=O.get(C);if(!o)return;o.userData.gone=!0,$.remove(o),o.geometry.dispose();for(let m of o.children)m.geometry.dispose();O.delete(C),W[C]=0,M.needsUpdate=!0}function o2(){if(!Y()||!Q1||J1)return;while(G2.size<m2){let C=(M2)=>!O.has(M2)&&!$1.has(M2)&&!G2.has(M2),o=r.find(C)??q2.find(C);if(o===void 0)return;G2.add(o);let m=B[o];K2.postMessage({key:o,url:G+"models/"+m.file+".bin.gz"+N,roofs:!0,groups:[[{index:o,origin:m.origin,offset:0,count:m.detail,retint:m.retint}]]})}}function c2(C){if(J1||Q1)return;if(++F2>=3){console.error(G+"campus.bin.gz",C),I();return}console.warn("Retrying overview",G,C),setTimeout(()=>{if(J1)return;J.reload().then((o)=>{Y2={...Y2,compressed:o},K2.postMessage(Y2)},(o)=>{console.error(G+"campus.bin.gz",o),I()})},h3(F2))}function n2(){K2=new Worker("orbit-worker.js?v=overview9"),K2.onmessage=n1,K2.onerror=(C)=>{if(C.preventDefault?.(),K2.terminate(),J1)return;if(++y2>=3){console.error("Geometry worker",G,C.message),I();return}setTimeout(()=>{if(J1)return;if(n2(),G2.clear(),!Q1&&Y2)K2.postMessage(Y2);else o2()},h3(y2))}}let y2=0;function n1({data:C}){if(J1)return;if(C.error){if(C.key==="base"){c2(C.error);return}let o=C.key,m=(V2.get(o)||0)+1;if(V2.set(o,m),$1.add(o),G2.delete(o),m<3)setTimeout(()=>{$1.delete(o),o2()},m*1200);o2();return}if(C.batch){if(C.key==="base")$.remove(s),h.dispose();if(C.key==="base"&&C.ranges)a(C.batch,C.ranges,C.boxes);else if(C.key==="base"){let o=p(C.batch,b);F.push(o)}else if(r.includes(C.key)||q2.includes(C.key)){let o=r.includes(C.key),m=p(C.batch,f);if(O.set(C.key,m),m.visible=o&&!E2.showing(C.key),o)Q2(C.key,!0);let M2=Z7(B[C.key],C.key,G);if(M2){let L2=new B2.Mesh(M2,f);L2.renderOrder=c1,m.add(L2)}}K()}if(C.done){if(C.key==="base"){if(!Q1)Q1=!0,Q()}else G2.delete(C.key);o2()}}n2(),J.geometry.then(({blob:C,error:o})=>{if(o){console.error("Overview geometry",G,o),I();return}Y2={key:"base",compressed:C,groups:[...g.values()],merged:!0},K2.postMessage(Y2)});let M1=H2.reduce((C,o)=>C.union(o),new B2.Box3),k1=null;function D1(){return k1??=J.appearance().then((C)=>{if(!C||J1)return;if(t){for(let o of C.atlas.textures)o.dispose();return}q(C.atlas),t=C.full,K()}),k1}J.geometry=null;let P1=!1;function G1(){if(P1||!A2||J1)return;P1=!0,queueMicrotask(()=>{if(P1=!1,!J1)b1.update(...A2)})}let b1={inView(C){return C.updateMatrixWorld(),S.setFromProjectionMatrix(L.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse)),S.intersectsBox(M1)},requestAppearance:D1,surfaces(){return y?{position:y.geometry.getAttribute("position").array,owner:y.geometry.getAttribute("owner").array,models:B}:null},setWide(C){if(d=C,!y||y.visible===C)return;y.visible=C;for(let o of F)o.visible=!C},shadowPass(C){if(!y||d)return;y.visible=C;for(let o of F)o.visible=!C;if(C)y.layers.enable(2);else y.layers.disable(2)},update(C,o,m,M2){if(A2=[C,o,m,M2],L.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),S.setFromProjectionMatrix(L),!k1&&S.intersectsBox(M1))t8.then(D1);let L2=m/Math.max(1,o.clientHeight);if(Q1&&L2<1.5)V(S);if(v.copy(D2).project(C),D2.copy(C.position),Math.hypot(v.x,v.y)<2)J2.set(-v.x,-v.y);else J2.set(0,0);if(J2.lengthSq()>0.000001)J2.normalize();i.makeScale(0.5555555555555556,0.5555555555555556,1),i.elements[12]=-J2.x*0.35,i.elements[13]=-J2.y*0.35,e.setFromProjectionMatrix(i.multiply(L));let v2=[],X1=[];for(let O2=0;O2<B.length;O2++){let Y1=B[O2];if(l2.has(O2)||!e.intersectsBox(H2[O2]))continue;let k8=u[O2]*o.clientHeight/m,w8=U2.has(O2),g8=Y1.id===M2;if(k8<(w8?41:62)&&!g8)continue;v.fromArray(Y1.origin).project(C);let O8=Math.hypot(v.x,v.y);if(!S.intersectsBox(H2[O2])){X1.push([k8/(1+0.8*O8)*(1+0.6*Math.max(0,(v.x*J2.x+v.y*J2.y)/Math.max(O8,0.001))),O2]);continue}let B8=k8*(w8?1.32:1)/(1+0.8*O8);v2.push([g8?1/0:B8,O2])}v2.sort((O2,Y1)=>Y1[0]-O2[0]),X1.sort((O2,Y1)=>Y1[0]-O2[0]);let{triangleBudget:H1,nearModels:p2,textureSize:K1}=s2(),O1=K1>=1024;r=[];let V1=0;if(w2)v2.length=X1.length=0;for(let[,O2]of v2){if(r.length&&(V1+B[O2].detail>H1||r.length>=p2))continue;r.push(O2),V1+=B[O2].detail}q2=[];let h1=0;for(let[,O2]of X1){if(q2.length>=p2/2||h1+B[O2].detail>H1*0.5)break;q2.push(O2),h1+=B[O2].detail}let i1=new Set(r);if(U2=i1,O1&&Q1&&(r.length||w2)&&L2<2&&!t&&Date.now()>=$2)$2=1/0,v8.then(()=>u3(G,N,"","low")).then((O2)=>{if(J1)return;q(O2),t=!0,K()}).catch(()=>{$2=Date.now()+30000});if(L2<0.5&&r.length)v8.then(()=>{let O2=w0();if(O2.albedo!=="materials-preview")j(O2.albedo,"art/3d/"+O2.albedo+".webp",(Y1)=>{H.palette.value=Y1});if(O2.normal)j(O2.normal,"art/3d/"+O2.normal+".webp",(Y1)=>{H.paletteNormal.value=Y1,H.paletteDetail.value=1})});if(L2<0.2&&r.some((O2)=>{return v.fromArray(B[O2].origin).project(C),u[O2]/L2>140&&(B[O2].id===M2||Math.hypot(v.x,v.y)<1)})&&!H.masonryReady.value&&!P&&r.some((O2)=>L3[B[O2].id]))P=!0,Z3("campus-masonry").then((O2)=>{H.masonry.value=O2,H.masonryReady.value=1,K()}).catch(()=>{}).finally(()=>{P=!1});let p8=null,e1=1/0;if(L2<0.125)for(let O2 of r){if(!B[O2].parts)continue;v.fromArray(B[O2].origin).project(C);let Y1=B[O2].id===M2?0:Math.hypot(v.x,v.y)*(E2.showing(O2)?0.8:1);if(Y1<0.9&&Y1<e1)e1=Y1,p8=O2}E2.update(p8);let _8=performance.now(),z8=new Set(q2);for(let O2 of r)B1[O2]=_8;let m8=[...O.keys()].filter((O2)=>!i1.has(O2)&&!P2.has(O2)).sort((O2,Y1)=>z8.has(Y1)-z8.has(O2)||B1[Y1]-B1[O2]),c8=0,U3=H1*(d2.tier==="low"?0.6:1);for(let O2 of m8)if((c8+=B[O2].detail)>U3)z2(O2);for(let[O2,Y1]of O)Q2(O2,i1.has(O2)),Y1.visible=(i1.has(O2)||W[O2]>0)&&!E2.showing(O2);o2()},inspect(C){let o=B.findIndex((m)=>m.id===C);return{index:o,replaced:l2.has(o),mask:W[o],near:O.has(o),nearVisible:O.get(o)?.visible,parts:E2.showing(o),partMeshes:E2.meshes().length,desired:r.includes(o),ahead:q2.includes(o),pending:[...G2]}},streaming(){let C=(o)=>[...o].map((m)=>B[m].id);return{desired:C(r),ahead:C(q2),near:C(O.keys()),pending:C(G2),failed:C($1),triangles:r.reduce((o,m)=>o+B[m].detail,0),inView:B.map((o,m)=>[o.id,e.intersectsBox(H2[m]),S.intersectsBox(H2[m]),Math.round(u[m]*A2[1].clientHeight/A2[2]),o.detail,W[m],l2.has(m),o.file,o.bounds.map((M2)=>Math.round(M2))]).filter((o)=>o[2]).map((o)=>o.join("|"))}},replace(C,o){let m=B.findIndex((M2)=>M2.id===C);if(m<0)return!1;if(o){if(l2.add(m),P2.delete(m),r=r.filter((M2)=>M2!==m),U2.delete(m),z2(m),W[m]=255,E2.showing(m)||E2.requested()===m)E2.update(null);R2(m,!0)}else l2.delete(m),W[m]=0,R2(m,!1);return M.needsUpdate=!0,K(),G1(),!0},clip(C,o,m){let M2=B.findIndex((L2)=>L2.id===C);if(M2<0)return!1;if(R=R.filter((L2)=>L2.owner!==M2||!o.includes(L2.box)),m)for(let L2 of o)R.push({owner:M2,box:L2});if(R.length>8)console.warn("Too many clip boxes",R.length);return R.slice(0,8).forEach((L2,v2)=>{H.clipLo.value[v2].fromArray(L2.box,0),H.clipHi.value[v2].fromArray(L2.box,3),H.clipOwner.value[v2]=L2.owner}),H.clipCount.value=Math.min(8,R.length),N2(M2),K(),!0},pick(C){let o=C.intersectObjects([...O.values()].filter((m)=>m.visible).concat(E2.meshes(),F),!1);for(let m of o){let M2=m.object.geometry.getAttribute("owner").getX(m.face.a);if(m.object.material===b&&W[M2])continue;return{id:B[M2].id,distance:m.distance}}}};return b1}function F7($,J,K,Q,I){let X=Math.ceil(2*Q/1.5),G=J-Q,Y=K-Q,D=new Float32Array(X*X).fill(-1e4),N=new Float32Array(X*X).fill(-1e4),B=new Float32Array(X*X).fill(1e4),V=(M,U)=>[Math.floor((M-G)/1.5),Math.floor((U-Y)/1.5)],W=(M,U,_,A,x,P)=>{let[H,E]=V(M,U),[T,w]=V(_,A);for(let j=Math.max(0,E);j<=Math.min(X-1,w);j++)for(let t=Math.max(0,H);t<=Math.min(X-1,T);t++){if(P&&!P(G+(t+0.5)*1.5,Y+(j+0.5)*1.5))continue;let $2=j*X+t;if(x>D[$2])D[$2]=x}};for(let{position:M,owner:U,models:_}of $.meshes){let A=new Uint8Array(_.length);_.forEach((x,P)=>{if(I.has(x.id))A[P]=1});for(let x=0;x+8<M.length;x+=9){let P=M[x],H=M[x+2],E=M[x+3],T=M[x+5],w=M[x+6],j=M[x+8],t=Math.min(P,E,w),$2=Math.max(P,E,w),q=Math.min(H,T,j),z=Math.max(H,T,j);if($2<G||t>G+X*1.5||z<Y||q>Y+X*1.5)continue;if(A[U[x/3]])continue;let b=(E-P)*(j-H)-(w-P)*(T-H);if(Math.abs(b)<0.0001)continue;let f=Math.max(M[x+1],M[x+4],M[x+7]);if($2-t<1.5&&z-q<1.5){W(t,q,$2,z,f);continue}let h=Math.sign(b);W(t,q,$2,z,f,(s,K2)=>h*((E-P)*(K2-H)-(s-P)*(T-H))>=-0.6&&h*((w-E)*(K2-T)-(s-E)*(j-T))>=-0.6&&h*((P-w)*(K2-j)-(s-w)*(H-j))>=-0.6)}}for(let{id:M,bounds:U}of $.boxes||[]){if(I.has(M))continue;let _=(U[3]-U[0])*0.08,A=(U[5]-U[2])*0.08;W(U[0]+_,U[2]+A,U[3]-_,U[5]-A,U[4])}for(let[M,U,_,A,x]of $.trees||[]){if(Math.abs(M-J)>Q+x||Math.abs(U-K)>Q+x)continue;let[P,H]=V(M-x,U-x),[E,T]=V(M+x,U+x);for(let w=Math.max(0,H);w<=Math.min(X-1,T);w++)for(let j=Math.max(0,P);j<=Math.min(X-1,E);j++){let t=G+(j+0.5)*1.5-M,$2=Y+(w+0.5)*1.5-U;if(t*t+$2*$2>x*x)continue;let q=w*X+j;N[q]=Math.max(N[q],_),B[q]=Math.min(B[q],A)}}return{n:X,x0:G,z0:Y,solid:D,crown:N,crownLow:B}}function W3($,J,K,Q,I=!0){let X=Math.PI/180,G=Math.cos(Q*X),Y=[Math.sin(K*X)*G,Math.sin(Q*X),Math.cos(K*X)*G],[D,N,B,V,W,M]=J,U=Math.max(1,W-N),_=[],A=(z,b,f,h,s,K2)=>{let Y2=z*Y[0]+b*Y[2];if(Y2<0.12)return;for(let F2=0;F2<5;F2++)for(let[F,O]of[[0,2],[0.3,1.2],[0.65,0.7]]){let g=(F2+0.5)/5,v=Math.min(1.5,U*0.3);_.push([f+(s-f)*g+z*0.6,N+v+(U-v)*F*0.9,h+(K2-h)*g+b*0.6,Y2*O])}};A(0,1,D,M,V,M),A(0,-1,D,B,V,B),A(1,0,V,B,V,M),A(-1,0,D,B,D,M);for(let z=0;z<3;z++)for(let b=0;b<3;b++)_.push([D+(V-D)*(z+0.5)/3,W+0.3,B+(M-B)*(b+0.5)/3,0.35]);let{n:x,x0:P,z0:H,solid:E,crown:T,crownLow:w}=$,j=-1e4;for(let z=0;z<E.length;z++){if(E[z]>j)j=E[z];if(T[z]>j)j=T[z]}let t=1.0499999999999998/Math.max(0.2,Math.hypot(Y[0],Y[2])),$2=0,q=0;for(let[z,b,f,h]of _){let s=0;for(let K2=t;;K2+=t){let Y2=z+Y[0]*K2,F2=b+Y[1]*K2,F=f+Y[2]*K2;if(F2>j)break;let O=Math.floor((Y2-P)/1.5),g=Math.floor((F-H)/1.5);if(O<0||g<0||O>=x||g>=x)break;let v=g*x+O;if(F2<E[v]+2){s=1;break}if(I&&F2<T[v]&&F2>w[v]){if(s+=0.3,s>=1){s=1;break}}}$2+=s*h,q+=h}return q?$2/q:0}var H3=35;function _7($,J,K,Q,{turn:I=!0,maxPitch:X=H3,turnLimit:G=45}={}){let Y=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((B)=>Math.abs(B)<=G):[0],D=[Q];for(let B=Math.ceil((Q+1)/5)*5;B<=X;B+=5)D.push(B);let N={azimuth:K,pitch:Q,hidden:W3($,J,K,Q),cost:0};if(N.cost=N.hidden,N.hidden<0.08)return N;for(let B of Y)for(let V of D){if(!B&&V===Q)continue;let W=W3($,J,K+B,V),M=W+0.0045*Math.abs(B)+0.006*(V-Q);if(M<N.cost)N={azimuth:K+B,pitch:V,hidden:W,cost:M}}return N}import*as r2 from"three";var O7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},S8=48,Q8=0.9,V3=1.12,T6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],A7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],q6=[0.25,0.2,0.06,0.24,0.28,0.1],c3={...T2,bikeExtras:{value:1},bikeScale:{value:0.05}},S6=`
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
}`,j6=`
${F1}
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
}`;function z6(){let $=[],J=[],K=[],Q=[];function I(M,U,_,A,x,P,H){let E=[M,U,_,A];for(let T of[0,1,2,0,2,3])$.push(...E[T]),J.push(...x),Q.push(P),K.push(...H?H[T]:[0,0])}I([-Q8,0,0],[Q8,0,0],[Q8,V3,0],[-Q8,V3,0],[0,0,1],0,[[-Q8,0],[Q8,0],[Q8,V3],[-Q8,V3]]);let X=0.31,G=1.01;I([X-0.02,G,-0.28],[X+0.02,G,-0.28],[X+0.02,G,0.28],[X-0.02,G,0.28],[0,1,0],1),I([X+0.02,G-0.025,-0.28],[X+0.02,G-0.025,0.28],[X+0.02,G+0.005,0.28],[X+0.02,G+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Y=0.47,D=0.79,N=0.8,B=0.99,V=0.17;I([Y,N,-V],[D,N,-V],[D,B,-V],[Y,B,-V],[0,0,-1],3),I([D,N,V],[Y,N,V],[Y,B,V],[D,B,V],[0,0,1],3),I([D,N,-V],[D,N,V],[D,B,V],[D,B,-V],[1,0,0],3),I([Y,N,V],[Y,N,-V],[Y,B,-V],[Y,B,V],[-1,0,0],3),I([Y,N,-V],[Y,N,V],[D,N,V],[D,N,-V],[0,1,0],3);let W=new r2.InstancedBufferGeometry;return W.setAttribute("position",new r2.Float32BufferAttribute($,3)),W.setAttribute("normal",new r2.Float32BufferAttribute(J,3)),W.setAttribute("uv",new r2.Float32BufferAttribute(K,2)),W.setAttribute("part",new r2.Float32BufferAttribute(Q,1)),W}function k6($,J){let K=[],Q=[],I=[],X=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[D,N,B,V,W,M]of $){let U=-V,_=B,A=J(D,N),H=(z,b,f)=>[D+B*z+U*b,A+f,N+V*z+_*b],E=(z)=>2.3+0.55*Math.cos(Math.PI*z/M),T=(z,b,f,h)=>{let s=[b[0]-z[0],b[1]-z[1],b[2]-z[2]],K2=[f[0]-z[0],f[1]-z[1],f[2]-z[2]],Y2=[s[1]*K2[2]-s[2]*K2[1],s[2]*K2[0]-s[0]*K2[2],s[0]*K2[1]-s[1]*K2[0]],F2=Math.hypot(...Y2)||1;if(Y2[1]<0)Y2.forEach((F,O)=>Y2[O]=-Y2[O]);for(let F of[z,b,f])K.push(...F),Q.push(...h),I.push(Y2[0]/F2,Y2[1]/F2,Y2[2]/F2)},w=(z,b,f,h,s)=>{T(z,b,f,s),T(z,f,h,s)},j=W/2,t=6,$2=[...Array(7)].map((z,b)=>-M/2+M*b/6);for(let z=0;z<6;z++){let[b,f]=[$2[z],$2[z+1]];w(H(-j,b,E(b)),H(j,b,E(b)),H(j,f,E(f)),H(-j,f,E(f)),X)}let q=Math.max(2,Math.round(W/3.6));for(let z=0;z<=q;z++){let b=-j+0.15+(W-0.3)*z/q;for(let f of[-1,1]){let h=f*(M/2-0.25);w(H(b-0.045,h,0),H(b+0.045,h,0),H(b+0.045,h,E(h)),H(b-0.045,h,E(h)),G),w(H(b,h-0.045,0),H(b,h+0.045,0),H(b,h+0.045,E(h)),H(b,h-0.045,E(h)),G)}for(let f=0;f<6;f++){let[h,s]=[$2[f],$2[f+1]];w(H(b-0.04,h,E(h)-0.12),H(b+0.04,h,E(h)-0.12),H(b+0.04,s,E(s)-0.12),H(b-0.04,s,E(s)-0.12),G)}}for(let z of[-1,1]){let b=z*(M/2-0.25);w(H(-j,b,E(b)-0.2),H(j,b,E(b)-0.2),H(j,b,E(b)-0.02),H(-j,b,E(b)-0.02),G)}}let Y=new r2.BufferGeometry;return Y.setAttribute("position",new r2.Float32BufferAttribute(K,3)),Y.setAttribute("color",new r2.Float32BufferAttribute(Q,3)),Y.setAttribute("normal",new r2.Float32BufferAttribute(I,3)),Y.computeBoundingSphere(),Y}var w6=()=>new r2.ShaderMaterial({uniforms:T2,vertexColors:!0,side:r2.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${F1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function D3($){let J=Math.sin($*12.9898)*43758.5453;return J-Math.floor(J)}function P7($,J,K,Q){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",X=new r2.Group;X.name="street-life",$.add(X);let G=null,Y=!1,D=null,N=null,B=null,V=null,W=!1,M=null,U="",_=()=>I?null:O7[d2.tier];function A(){if(Y||G||!_())return;Y=!0,fetch("art/environment/street-life.json").then((T)=>{if(!T.ok)throw Error("street-life");return T.json()}).then((T)=>{if(G=T,x(),M)E(...M)}).catch((T)=>{Y=!1,console.warn("Street life",T)})}function x(){let T=[],w=[],j=[],t=[],$2=[];for(let[h,s,K2,Y2,F2,F,O,g,v]of G.rows){let L=q6[F]??0.25;for(let S=0;S<F2;S++){let e=D3(g*31.7+S*7.13+h*0.01);if(e>O)continue;let i=D3(e*91.3+S),D2=D3(i*57.1+g),J2=h+K2*S*G.pitch+(D2-0.5)*0.08,H2=s+Y2*S*G.pitch,u=v+(i-0.5)*0.32+(D2<0.08?Math.PI:0),V2=(i-0.5)*0.24,m2=J2+Math.cos(v)*V2,w2=H2+Math.sin(v)*V2;T.push(m2),w.push(w2),j.push(K(m2,w2)),t.push(u);let G2=D3(g*3.1+Math.floor(S/6)*17.7),r=G2<L,q2=r?T6[Math.floor(G2/L*3)%3]:A7[Math.floor(i*A7.length*0.999)];$2.push(Math.round(q2[0]*255),Math.round(q2[1]*255),Math.round(q2[2]*255),r||i>0.62?255:0)}}D={px:Float32Array.from(T),pz:Float32Array.from(w),py:Float32Array.from(j),yaw:Float32Array.from(t),colour:Uint8Array.from($2),count:T.length},N=new Map;for(let h=0;h<D.count;h++){let s=Math.floor(D.px[h]/S8)+","+Math.floor(D.pz[h]/S8);if(!N.has(s))N.set(s,[]);N.get(s).push(h)}let q=z6(),z=O7.high.count,b=new r2.InstancedBufferAttribute(new Float32Array(z*4),4),f=new r2.InstancedBufferAttribute(new Uint8Array(z*4),4,!0);if(b.setUsage(r2.DynamicDrawUsage),f.setUsage(r2.DynamicDrawUsage),q.setAttribute("iPose",b),q.setAttribute("iColor",f),q.instanceCount=0,B=new r2.Mesh(q,new r2.ShaderMaterial({uniforms:c3,vertexShader:S6,fragmentShader:j6,side:r2.DoubleSide})),B.frustumCulled=!1,B.visible=!1,X.add(B),G.sheds.length)V=new r2.Mesh(k6(G.sheds,K),w6()),V.layers.enable(2),X.add(V);H()}function P(T){if(!G||W===T)return;W=T;for(let w of G.hide)for(let j of J)if(j.architecture?.replace(w,T))break}function H(){let T=_();if(V)V.visible=!!T;if(P(!!T),!T&&B)B.visible=!1;U="",Q()}function E(T,w){M=[T.clone(),w];let j=_();if(!j){if(B?.visible)B.visible=!1,Q();return}if(!G){A();return}let t=w/Math.max(320,innerHeight);if(c3.bikeScale.value=t,w>j.span||t>0.12){if(B.visible)B.visible=!1,Q();return}c3.bikeExtras.value=j.extras&&w<260?1:0;let $2=w*1.35+20,q=$2*0.2,z=[Math.round(T.x/q),Math.round(T.z/q),Math.round(Math.log2(w)*4),j.count].join("/");if(z===U){if(!B.visible)B.visible=!0,Q();return}U=z;let b=[],f=Math.floor((T.x-$2)/S8),h=Math.floor((T.x+$2)/S8),s=Math.floor((T.z-$2)/S8),K2=Math.floor((T.z+$2)/S8);for(let g=f;g<=h;g++)for(let v=s;v<=K2;v++){let L=N.get(g+","+v);if(!L)continue;for(let S of L){let e=Math.hypot(D.px[S]-T.x,D.pz[S]-T.z);if(e<$2)b.push(e,S)}}let Y2=[];for(let g=0;g<b.length;g+=2)Y2.push(g);if(Y2.length>j.count)Y2=Y2.sort((g,v)=>b[g]-b[v]).slice(0,j.count);let F2=B.geometry,F=F2.attributes.iPose,O=F2.attributes.iColor;Y2.forEach((g,v)=>{let L=b[g+1];F.array.set([D.px[L],D.py[L],D.pz[L],D.yaw[L]],v*4),O.array.set(D.colour.subarray(L*4,L*4+4),v*4)}),F2.instanceCount=Y2.length,F.clearUpdateRanges(),O.clearUpdateRanges(),F.addUpdateRange(0,Y2.length*4),O.addUpdateRange(0,Y2.length*4),F.needsUpdate=O.needsUpdate=!0,B.visible=Y2.length>0,Q()}return _1(()=>{if(G)H();else A();if(M)E(...M)}),A(),{group:X,update:E,stats:()=>({loaded:!!G,bikes:D?.count||0,shown:B?.visible?B.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function h5($,J,K,Q){let I=()=>$.isConnected,X=(Z)=>$.querySelector("#"+Z),G=X("orbit-status"),Y=X("view"),D=X("view")?.querySelector(".sky-wash"),N=X("orbit-canvas"),B=X("place"),V=k2.MathUtils.clamp,W=k2.MathUtils.degToRad,M=k2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function _(){U.clientWidth=Y.clientWidth,U.clientHeight=Y.clientHeight}_();let A=new URLSearchParams(location.search).get("pixel")==="1",x=window.CAMPUS,P=new Map([...window.PKU_BUILDINGS,...x.landscapes,...x.places].map((Z)=>[Z.id,Z])),H=new k2.Raycaster,E=new k2.Vector2,T;function w(Z){K?.(!1,Z)}let j=(Z)=>p1(Z,{tries:2,onRetry:(k,c)=>console.warn("Retrying map data",c,k?.message||k)}),t=W1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:a1}),$2=[p3("art/3d/",t),j(()=>R3()),W1("data/heritage-trees.json"),W1("data/map-names.json"),j(()=>R3("art/tsinghua/")),p3("art/tsinghua/",y8("catalog")),y8("places"),W1("art/environment/scene.json?v=20261203s"),W1("art/environment/water-tiles.json"),j(()=>h0())],q=0,[z,b,f,h,s,K2,Y2,F2,F,O]=await Promise.all($2.map((Z)=>Z.then((k)=>{return Q?.(30+Math.round(36*++q/$2.length),"正在载入地形与道路"),k})));Promise.all([z.geometry,K2.geometry]).then(A0);let g=z.catalog,v=K2.catalog,L=(Z,k)=>Z>=b.info.bounds[0]&&k>=b.info.bounds[1]&&Z<=b.info.bounds[2]&&k<=b.info.bounds[3],S={...b,info:{...b.info,labels:[...b.info.labels,...s.info.labels]},height:(Z,k)=>L(Z,k)?b.height(Z,k):s.height(Z,k),set:(Z,k)=>{b.set(Z,k),s.set(Z,k)}};for(let Z of Y2)if(!P.has(Z.id))P.set(Z.id,{...Z,campus:"thu"});for(let Z of h){let k=P.get(Z.id);P.set(Z.id,{...k,...Z,name:Z.guide?Z.name:k?.name||Z.name,aliases:[...new Set([...Z.aliases||[],Z.name,k?.name].filter(Boolean))]})}q7(P),P.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let e={...T7,...C7(g)};g.models=g.models.filter((Z)=>!e[Z.id]);for(let Z of Object.keys(e))P.delete(Z);for(let[Z,k]of[[g,b],[v,s]])for(let c of Z.models){let I2=k.info.offsets[c.id]??k.height(c.origin[0],c.origin[2]);c.origin[1]+=I2,c.bounds[1]+=I2,c.bounds[4]+=I2}try{T=await p1(()=>new k2.WebGLRenderer({canvas:N,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(Z){throw Object.assign(Error("WebGL initialization failed",{cause:Z}),{code:"graphics"})}L7(T.getContext());let i=A&&new URLSearchParams(location.search).get("bake")==="1";if(i)for(let Z of l1)Object.assign(s2(Z),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(i)j8("high","override");T.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let D2=new k2.WebGLRenderTarget(1,1);n0((Z)=>{let k=T.getRenderTarget();T.setRenderTarget(D2);try{return T.compileAsync(Z,G2,w2)}finally{T.setRenderTarget(k)}});let J2=d3({tier:d2.tier,deferClimb:!0,ceiling:d2.device?.mobile?"medium":"high"}),H2=d3({tier:"high",slowMs:25}),u=!1,V2=0,m2=!1,w2=new k2.Scene;w2.background=new k2.Color(15197654);let G2=new k2.OrthographicCamera(-100,100,100,-100,0.1,1e4),r=new j3(G2,N);function q2(Z){r.mouseButtons.LEFT=Z?k2.MOUSE.ROTATE:k2.MOUSE.PAN,r.mouseButtons.RIGHT=k2.MOUSE.ROTATE,X("pan-mode").setAttribute("aria-pressed",String(!Z)),X("rotate-mode").setAttribute("aria-pressed",String(Z));let k=A?"拖动平移":Z?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",c=A?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Y.setAttribute("aria-label",(A?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?c:k+"。滚轮缩放。")),$.querySelector(".hint").textContent=k+"　/　滚轮缩放　/　点击建筑定位"}X("pan-mode").onclick=()=>q2(!1),X("rotate-mode").onclick=()=>q2(!0),q2(!1),r.minPolarAngle=W(25),r.maxPolarAngle=W(70),r.screenSpacePanning=!1,r.enableDamping=!1,r.rotateSpeed=0.65,r.zoomSpeed=1.05,r.zoomToCursor=!0;let $1=new Map([...g.models,...v.models].map((Z)=>[Z.id,Z]));for(let Z of P.values()){let k=Z.members?.map((c)=>$1.get(c)).filter(Boolean);if(k?.length)Z.bounds=[0,1,2].map((c)=>Math.min(...k.map((I2)=>I2.bounds[c]))).concat([3,4,5].map((c)=>Math.max(...k.map((I2)=>I2.bounds[c]))))}for(let Z of g.models)if(!P.has(Z.id))P.set(Z.id,{id:Z.id,name:"未命名建筑 "+Z.id.split("/").pop(),district:"未命名建筑"});let J1=new Intl.Collator("zh-CN",{numeric:!0}),Q1=new Set(x.places.map((Z)=>Z.id)),B1=new Map;for(let Z of[...P.values()].sort((k,c)=>J1.compare(k.name,c.name))){let k=Q1.has(Z.id)?"校园地标":Z.district||"建筑";if(!B1.has(k)){let c=document.createElement("optgroup");c.label=k,B1.set(k,c)}B1.get(k).append(new Option(Z.name,Z.id))}if(B1.has("校园地标"))B.append(B1.get("校园地标"));for(let[Z,k]of B1)if(Z!=="校园地标")B.append(k);let l2=!1,R=null,p=0,y,d,a="",Z2=!1,W2,X2,R2,C2,N2,U2,_2=new k2.Group;w2.add(_2);let A2=D0(T),P2=y3(w2,[...b.info.trees,...s.info.trees,...F2.extraTrees||[],...d2.tier==="low"?[]:F2.streetTrees||[]],y2,S.height,F2.forms,()=>l.invalidate()),l=j0(w2,T,P2,F2,S.height,y2,()=>{clearTimeout(d),d=setTimeout(P1,180)},X,I),Q2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(Z)=>C2?.top(Z)},h2=p0(P,$1,Q1,S,H1,X("pins"),N),E2=()=>200/G2.zoom,z2=W0(T,F,y2),o2=R7({onLost(){if(delete N.dataset.ready,cancelAnimationFrame(p),p=0,z2.stop(),d2.source!=="override"){let Z=l1.indexOf(d2.tier);if(Z>0)j8(l1[Z-1],"recovery")}w("context")},onRestored(){delete N.dataset.ready,A2.invalidate(),l.invalidate(),y2()},onGiveUp:()=>w("graphics")});if(i)window.__bake={look:(Z,k,c)=>C(new k2.Vector3(Z,0,k),45,30,c),ready:()=>Z2&&Boolean(N.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:T,scene:w2,camera:G2,controls:r,env:l,frames:A2,drawScene:(Z)=>c2(Z),render:()=>n1(),motion:(Z)=>{M1=Z}};for(let Z of["input","change"])$.addEventListener(Z,()=>A2.invalidate(),!0);function c2(Z){let k=E2(),c=k>900,{farDetail:I2}=s2(),j2=c&&(I2===0||k>1500&&I2<2),g2=!j2?1:I2===0&&k>1500?4:2;b.merge(c,g2),s.merge(c,g2),P2.coarse(j2),R2?.setWide(c),U2?.setWide(c),W2?.setWide(c),X2?.setWide(c),l.focus(r.target,G2);let f2=k>=350;if(f2)W2?.shadowPass(!0),X2?.shadowPass(!0);try{l.renderShadow()}finally{if(f2)W2?.shadowPass(!1),X2?.shadowPass(!1)}T.render(w2,Z)}function n2(){if(Z2&&l2&&I()&&!p)p=requestAnimationFrame(n1)}function y2(){A2.invalidate(),n2()}function n1(){if(p=0,!I())return;if(!o2.canDraw(T.getContext()))return;let Z=b.thematic,k=s2(),c=A2.capture(G2,(I1)=>{S.set("waterMask",!0),T2.envHeightMask.value=1;try{c2(I1)}finally{S.set("waterMask",!1),T2.envHeightMask.value=0}},M1&&!A?k.motionScale:1,k.msaa),I2=performance.now();if(M1&&m2&&d2.source!=="override"){let I1=I2-V2;if(!d2.lean&&s2().surfaceDetail&&H2.record(I1)!=="high")F8(!0),H2.reset("high"),J2.reset(d2.tier);else{let e2=J2.record(I1);if(e2!==d2.tier)if(l1.indexOf(e2)>l1.indexOf(d2.tier)&&d2.lean)F8(!1),J2.reset(d2.tier);else F8(!1),H2.reset("high"),j8(e2,"auto")}}V2=I2,m2=c.drawn;let j2=Z2&&!i&&d2.tier!=="low"&&Z.envPhysical.value&&Z.water.value&&Z.envIce.value<0.5&&E2()<850&&z2.eligible(G2)?1-k2.MathUtils.smoothstep(E2(),600,850):0;if(z2.present(G2,c,j2),h2.render(G2,Y,E2(),a,Q2),!N.dataset.ready)N.dataset.ready="true",G.textContent="",K?.(!0),P0();if(Q2.coordinates){let{x:I1,z:e2}=r.target,[T1,s1,Z8,E1]=s.info.bounds,S1=I1>=T1&&I1<=Z8&&e2>=s1&&e2<=E1;X("ground-readout").textContent=(116.304+I1/85403.82).toFixed(5)+"° E　"+(39.992-e2/111034.48).toFixed(5)+"° N"+(S1?"　地形约 "+(S.height(I1,e2)+S.info.datum).toFixed(1)+" m":"")}let g2=M(r.getAzimuthalAngle()),f2=90-M(r.getPolarAngle()),J8=M(Math.atan2(Math.sin(W(g2)),Math.sin(W(f2))*Math.cos(W(g2))));X("north").style.transform="rotate("+J8+"deg)",X("angle").value="俯角 "+Math.round(f2)+"°";let u1=A?"":(0.12+0.88*k2.MathUtils.smoothstep(E2(),220,1500)).toFixed(2);if(D&&D.style.opacity!==u1)D.style.opacity=u1;N.dataset.azimuth=g2.toFixed(2),N.dataset.pitch=f2.toFixed(2),N.dataset.span=E2().toFixed(2)}let M1=!1,k1;function D1(){if(!Z2||!l2||!I()||y)return;y=setTimeout(()=>{if(y=0,!I())return;G2.updateMatrixWorld();let Z=E2()/Math.max(1,U.clientHeight),k=(U.clientWidth+U.clientHeight)*Z;for(let c of[b,s])c.detail(Z,r.target,k);R2?.detail(Z),W2?.update(G2,U,E2(),a),X2?.update(G2,U,E2(),a),C2?.update(G2,U,E2()),P2.update(r.target,E2()),N2?.update(r.target,E2())},M1?150:85)}function P1(){if(!I())return;let Z=new URLSearchParams;if(l.write(Z),a)Z.set("place",a);if(d2.source==="override")Z.set("quality",d2.tier);Z.set("at",[r.target.x,r.target.y,r.target.z].map((c)=>c.toFixed(1)).join(",")),Z.set("orbit",[M(r.getAzimuthalAngle()),90-M(r.getPolarAngle()),E2()].map((c)=>c.toFixed(1)).join(",")),history.replaceState(null,"","#"+Z),J?.();let k=X("pixel-link");if(k.setAttribute("data-camera-link",""),k.href="index.html?pixel=1#"+Z,X("atlas-link").href="pixel.html#"+Z,A)$.querySelector("nav [data-resume=orbit]").href="index.html#"+Z}function G1(){if(R)R=null,P2.cut(null)}function b1(){if(R&&(a!==R.id||E2()>320||Math.hypot(r.target.x-R.x,r.target.z-R.z)>45))G1();V0(G2,r,s.info.bounds),n2(),D1(),clearTimeout(d),d=setTimeout(P1,220)}r.addEventListener("change",b1);function C(Z,k,c,I2){let j2=W(A?45:k),g2=W(A?30:V(c,20,65));r.target.copy(Z),G2.position.set(Z.x+3600*Math.sin(j2)*Math.cos(g2),Z.y+3600*Math.sin(g2),Z.z+3600*Math.cos(j2)*Math.cos(g2)),G2.zoom=V(200/I2,r.minZoom,r.maxZoom),G2.updateProjectionMatrix(),r.update(),b1()}let o=new k2.Vector2;function m(){if(!I())return;let{clientWidth:Z,clientHeight:k}=U,c=Z/k;G2.left=-100*c,G2.right=100*c,G2.top=100,G2.bottom=-100,r.minZoom=200/Math.max(5700,6000/c),r.maxZoom=50;let I2=s2(),j2=A?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,I2.maxDpr,Math.sqrt(I2.pixelBudget/(Z*k)));N.style.imageRendering=A?"pixelated":"auto";let g2=T.getSize(o);if(T.getPixelRatio()!==j2||g2.x!==Z||g2.y!==k)T.setPixelRatio(j2),T.setSize(Z,k,!1);A2.invalidate(),G2.updateProjectionMatrix(),b1()}r.addEventListener("start",()=>{if(clearTimeout(k1),M1)return;M1=!0,$.classList.add("manipulating")}),r.addEventListener("end",()=>{clearTimeout(k1),k1=setTimeout(()=>{if(M1=!1,$.classList.remove("manipulating"),m2=!1,d2.lean&&!u)F8(!1),H2.reset("high");if(d2.source!=="override"){let Z=J2.settle();if(l1.indexOf(Z)>l1.indexOf(d2.tier))F8(!1),H2.reset("high"),j8(Z,"auto")}if(!I())return;if(s2().motionScale<1)A2.invalidate();D1(),n2()},360)});let M2=null,L2=null,v2=null,X1=()=>{return M2??=[...b.info.trees,...s.info.trees,...F2.extraTrees||[],...F2.streetTrees||[]].map(([,Z,k,c])=>{let I2=S.height(Z,k);return[Z,k,I2+8.3*c,I2+2.6*c,3.4*c]}),L2??=G8.flatMap((Z)=>Z.replaces.map((k)=>$1.get(k)).filter(Boolean).map((k)=>({id:k.id,bounds:k.bounds}))),{boxes:L2,trees:M2}};function H1(Z){if(Z==="thu/avenue"){e1("avenue");return}let k=P.get(Z),c=k?.bounds?k.members.map((E1)=>$1.get(E1)).filter(Boolean):null,I2=$1.get(Z)||(c?{bounds:k.bounds}:null);if(!k)return;a=Z,B.value=Z,v2=null,G1();let j2=G8.find((E1)=>E1.place===Z&&E1.at),g2,f2;if(I2)f2=I2.bounds,g2=c?new k2.Vector3((f2[0]+f2[3])/2,f2[1],(f2[2]+f2[5])/2):new k2.Vector3(...I2.origin);else if(j2){let[E1,S1]=j2.at,f1=S.height(E1,S1),g1=j2.radius;g2=new k2.Vector3(E1,f1+1,S1),f2=[E1-g1*0.7,f1,S1-g1*0.7,E1+g1*0.7,f1+Math.max(3,Math.min(10,g1*0.6)),S1+g1*0.7]}else g2=h2.anchor(k),f2=[g2.x-3,g2.y-0.5,g2.z-3,g2.x+3,g2.y+3,g2.z+3];let J8=Math.max(0.95,Y.clientWidth/Y.clientHeight),u1=Math.hypot(f2[3]-f2[0],f2[5]-f2[2]),I1=f2[4]-f2[1],e2=Math.max(22,1.24*u1/J8,1.2*(u1*0.48+I1*0.85));if(!I2&&!j2)e2=Z==="relation/21716245"?320:135;let T1=f3(Z)||(c?.length?f3(c[0].id):null),s1=T1?T1.azimuth:I2||j2?0:M(r.getAzimuthalAngle()),Z8=T1?T1.tilt:I2||j2?30:Math.min(45,90-M(r.getPolarAngle()));if(T1)e2=Math.max(e2,30);if(T1?.extent)e2=T1.extent;if((I2||j2)&&!A){let E1=[W2?.surfaces(),X2?.surfaces()].filter(Boolean);v2=E1.length<2?{id:Z}:null;let S1=F7({meshes:E1,...X1()},(f2[0]+f2[3])/2,(f2[2]+f2[5])/2,Math.min(260,Math.max(90,e2*1.6)),new Set([Z,...(c||[]).map((g1)=>g1.id)])),f1=_7(S1,f2,s1,V(Z8,25,H3),{turn:!0,maxPitch:H3,turnLimit:T1?45:180});if(s1=f1.azimuth,Z8=f1.pitch,f1.hidden-W3(S1,f2,s1,Z8,!1)>0.08){let g1=W(s1);R={id:Z,x:(f2[0]+f2[3])/2,z:(f2[2]+f2[5])/2,dx:Math.sin(g1),dz:Math.cos(g1),r:Math.max(4,0.35*u1),length:45},P2.cut(R)}}if(C(g2,s1,Z8,e2),v2)v2.view=G2.position.clone(),v2.zoom=G2.zoom}let p2=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],K1=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],O1=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],V1=()=>Y.clientWidth<Y.clientHeight||Y.clientHeight<600;function h1(){let Z=Y.getBoundingClientRect(),k=0,c=0;for(let I2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let j2=I2.getBoundingClientRect();if(!j2.height||j2.bottom<Z.top||j2.top>Z.bottom)continue;if((j2.top+j2.bottom)/2-Z.top<Z.height/2){if(!I2.matches(".location")||V1()&&j2.width>0.35*Z.width)k=Math.max(k,j2.bottom-Z.top)}else c=Math.max(c,Z.bottom-j2.top)}return{height:Z.height,top:k,bottom:c,free:V((Z.height-k-c)/Z.height,0.5,1)}}function i1(Z,{pitch:k,from:c,to:I2,prefer:j2,side:g2,cost:f2,depth:J8=1.06}){let u1=Y.clientWidth/Y.clientHeight,I1=W(k),e2=null,{height:T1,top:s1,bottom:Z8,free:E1}=h1();for(let f8=c;f8<=I2;f8+=5){let K8=W(f8),o8=[Math.sin(K8)*Math.cos(I1),Math.sin(I1),Math.cos(K8)*Math.cos(I1)],G3=[Math.cos(K8),-Math.sin(K8)],I3=[o8[1]*-Math.sin(K8),o8[2]*Math.cos(K8)-o8[0]*-Math.sin(K8),-o8[1]*Math.cos(K8)],n8=1/0,i8=-1/0,s8=1/0,r8=-1/0;for(let[$0,J0]of Z){let Z0=$0*G3[0]+J0*G3[1],K0=$0*I3[0]+J0*I3[2];n8=Math.min(n8,Z0),i8=Math.max(i8,Z0),s8=Math.min(s8,K0),r8=Math.max(r8,K0)}let t3=Math.max((r8-s8)*J8/E1,(i8-n8)*g2/u1),e3=t3*(1+f2*Math.abs(f8-j2));if(!e2||e3<e2.cost)e2={a:f8,cost:e3,extent:t3,cx:(n8+i8)/2,cy:(s8+r8)/2,xs:G3,up:I3}}let{xs:S1,up:f1,cx:g1}=e2,r3=e2.cy+(s1-Z8)/2/T1*e2.extent,a3=S1[0]*f1[2]-S1[1]*f1[0],g7=new k2.Vector3((g1*f1[2]-S1[1]*r3)/a3,0,(S1[0]*r3-g1*f1[0])/a3);C(g7,e2.a,k,e2.extent)}function t1(){if(a="",B.value="",V1()){i1([...K1,...O1],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let Z=Y.clientWidth/Y.clientHeight;i1(p2,{pitch:59,from:-40,to:50,prefer:10,side:Z<1?1.1:1.04,cost:Z<1?0.001:0.003})}function p8(){let Z=new URLSearchParams(location.hash.slice(1)),k=e[Z.get("place")]||Z.get("place"),c=E7(location.hash);if(c)j8(c,"override"),d2.source="override",J2.reset(c);if(Z.get("detail")==="lean"||Z.get("detail")==="full")u=!0,F8(Z.get("detail")==="lean");l.restore(Z);let I2=Z.get("at")?.split(",").map(Number),j2=Z.get("orbit")?.split(",").map(Number);if(I2?.length===3&&j2?.length===3&&[...I2,...j2].every(Number.isFinite)&&j2[2]>0){a=P.has(k)?k:"",B.value=a,C(new k2.Vector3(V(I2[0],s.info.bounds[0],s.info.bounds[2]),V(I2[1],-10,100),V(I2[2],s.info.bounds[1],s.info.bounds[3])),j2[0],j2[1],j2[2]);return}if(Z.get("view")==="avenue"){e1("avenue");return}if(Z.get("view")==="thu"){e1("thu");return}if(Z.get("view")==="pku"){e1("pku");return}if(Z.get("view")==="all"){t1();return}if(P.has(k)){H1(k);return}t1()}function e1(Z){if(a="",B.value="",Z==="all"){t1();return}if(Z==="avenue"){C(new k2.Vector3(575,0,-950),0,64,Math.max(3470,850*Y.clientHeight/Y.clientWidth));return}if(V1()){if(Z==="thu")i1(O1,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else i1(K1,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(Z==="thu")C(new k2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Y.clientHeight/Y.clientWidth));else C(new k2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Y.clientHeight/Y.clientWidth))}X("campus-view").onchange=(Z)=>{e1(Z.target.value),Z.target.value=""},b.onChange(y2),s.onChange(y2),w2.add(b.mesh,s.mesh);let _8=0;function z8(){if(_8++,Q?.(_8===2?96:85,_8===2?"正在绘制首帧":"正在组装校园建筑"),_8===2){if(l.invalidate(),Z2=!0,v2&&a===v2.id&&v2.view?.equals(G2.position)&&G2.zoom===v2.zoom)H1(v2.id)}D1(),y2()}if(W2=m3(_2,z,y2,z8,w,b.thematic,"art/3d/",I),X2=m3(_2,K2,y2,z8,w,s.thematic,"art/tsinghua/",I),C2=V7(_2,[{campus:"pku",models:g.models,architecture:W2},{campus:"thu",models:v.models,architecture:X2}],S.height,y2,()=>l.invalidate()),N2=P7(w2,[{campus:"pku",architecture:W2},{campus:"thu",architecture:X2}],S.height,y2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:W2,thuArchitecture:X2,landmarks:C2,streetLife:N2,scene:w2,camera:G2};R2=u0(w2,b,y2,S.height,O);let m8=L0();U2=R0(w2,s,m8,y2),Promise.allSettled([O.heavy,m8,P2.loaded]).then(O0);let c8,U3=new Promise((Z)=>{c8=Z});Promise.all([t8,U3]).then(()=>{let Z=[W2,X2].filter((k)=>k.inView(G2)).map((k)=>k.requestAppearance());return Promise.allSettled(Z)}).then(F0),Q?.(74,"正在组装校园建筑");{let Z=new k2.WebGLRenderTarget(1,1);T.setRenderTarget(Z),T.compileAsync(w2,G2).catch(()=>{}).finally(()=>Z.dispose()),T.setRenderTarget(null)}let O2=X("zone-legend"),Y1=X("zone-list"),k8=[[b,R2.data.districts],[s,s.info.districts]].flatMap(([Z,k])=>k.map((c,I2)=>{let j2=[1,3,5].map((f2)=>parseInt(c.color.slice(f2,f2+2),16)/255);Z.thematic.zoneColors.value[I2].set(...j2);let g2=document.createElement("button");return g2.type="button",g2.textContent=c.name,g2.style.setProperty("--zone",c.color),Y1.append(g2),g2.setAttribute("aria-pressed","false"),g2.onclick=()=>{Y1.querySelectorAll("button").forEach((T1)=>T1.setAttribute("aria-pressed",String(T1===g2))),b.set("activeZone",-1),s.set("activeZone",-1),Z.set("activeZone",I2+1),a="",B.value="";let[f2,J8,u1,I1]=c.bounds,e2=new k2.Vector3((f2+u1)/2,S.height(...c.center),(J8+I1)/2);C(e2,0,64,Math.max((u1-f2)*Y.clientHeight/Y.clientWidth,I1-J8)*1.28+35)},{name:c.name,pt:new k2.Vector3(c.center[0],S.height(...c.center)+2,c.center[1])}}));function w8(){S.set("activeZone",0),Y1.querySelectorAll("button").forEach((Z)=>Z.setAttribute("aria-pressed","false")),t1()}X("drive-arrows").onchange=(Z)=>{R2.guide.visible=Z.target.checked,U2.guide.visible=Z.target.checked,y2()},X("zone-all").onclick=w8,X("districts").onchange=(Z)=>{let k=Z.target.checked;if(O2.hidden=!k,S.set("districtView",k),Q2.zones=k?k8:null,k)w8();P8(),y2()};let g8=new k2.BufferGeometry,O8=[];for(let[Z,k]of f.points)O8.push(Z,S.height(Z,k)+0.15,k);g8.setAttribute("position",new k2.Float32BufferAttribute(O8,3));let B8=new k2.Points(g8,new k2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));B8.visible=!1,B8.renderOrder=3,w2.add(B8),new ResizeObserver(()=>{_(),m()}).observe(Y),_1(()=>{J2.reset(d2.tier),m(),D1(),y2()});function N8(Z,k=0){C(r.target.clone(),M(r.getAzimuthalAngle())+Z,90-M(r.getPolarAngle())+k,E2())}function d8(Z){G2.zoom=V(G2.zoom*Z,r.minZoom,r.maxZoom),G2.updateProjectionMatrix(),r.update(),b1()}B.onchange=()=>{let Z=B.value;if(X("find-place").value)X("find-place").value="",E8();Z?H1(Z):t1()},X("fit").onclick=t1,X("north").onclick=()=>N8(-M(r.getAzimuthalAngle())),X("plus").onclick=()=>d8(1.35),X("minus").onclick=()=>d8(0.7407407407407407),X("turn-left").onclick=()=>N8(-45),X("turn-right").onclick=()=>N8(45);let d1=X("map-layers"),A8=X("layers-button"),M3;function x8(Z){if(J3(d1,A8,Z),!Z)return;let k=P.get(a),c=X("place-evidence");if(c.replaceChildren(),!k?.source)return;M3??=fetch("data/appearance-references.json").then((I2)=>{if(!I2.ok)throw Error(I2.status);return I2.json()}).catch(()=>{return M3=null,{}}),M3.then((I2)=>{let j2=I2[k.id];if(!j2||a!==k.id||d1.hidden||!c.isConnected)return;let g2=document.createElement("p");if(g2.textContent=j2.note+" ",j2.url){let f2=document.createElement("a");f2.href=j2.url,f2.target="_blank",f2.rel="noreferrer",f2.textContent="复核资料",g2.append(f2)}c.querySelector("[data-appearance]")?.remove(),g2.dataset.appearance="",c.append(g2)}),c.append(document.createTextNode(k.name+(k.heightNote?" · "+k.heightNote:"")+"。"+(k.formNote||"")+" "));for(let[I2,j2]of[[k.source,"位置来源"],[k.guide,k.heightNote?"标高依据":"校方导览"],[k.formSource,"立面资料"]]){if(!I2||!/^https?:/.test(I2))continue;let g2=document.createElement("a");g2.href=I2,g2.target="_blank",g2.rel="noreferrer",g2.textContent=j2,c.append(g2," ")}}A8.onclick=()=>x8(A8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(Z)=>{if(!d1.hidden&&!d1.contains(Z.target)&&!A8.contains(Z.target)&&!($3()&&Z.target.closest("#orbit-canvas,#pins"))&&!Z.target.closest(".zoom,.orientation"))x8(!1)}),A8.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")x8(!1)}),d1.addEventListener("keydown",(Z)=>{if(Z.key==="Escape")x8(!1),A8.focus()});function P8(){let Z=Number(X("basemap").value),k=Z===0,c=k&&!Q2.contours;X("terrain-note").hidden=!Q2.contours,Q2.flat=!c,l.physical(c&&!X("districts").checked&&!d1.querySelector("[data-layer=canopyHeights]").checked&&!d1.querySelector("[data-layer=compareWater]").checked),S.set("baseline",Z),_2.visible=c;let I2=d1.querySelector("[data-layer=roads]").checked;if(R2.roads.visible=k&&I2,U2.roads.visible=c&&I2,R2.sports.visible=k,U2.sports.visible=c,P2.group.visible=c&&X("trees").checked,X("trees").disabled=!c,X("outline-control").hidden=k,X("baseline-credit").hidden=k,X("raster-credit").hidden=k,X("raster-credit").textContent=Z===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",Z===3)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(Z===1)X("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(Z===2)X("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";y2()}X("source-photo").addEventListener("click",()=>{let{x:Z,z:k}=r.target,c=Math.max(55,Math.min(650,E2()*0.54)),I2=[116.304+(Z-c)/85403.82,39.992-(k+c)/111034.48,116.304+(Z+c)/85403.82,39.992-(k-c)/111034.48],j2=new URLSearchParams({bbox:I2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});X("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+j2}),X("imagery-link").addEventListener("click",()=>{let{x:Z,z:k}=r.target,c=new URL("https://www.arcgis.com/apps/mapviewer/index.html");c.search=new URLSearchParams({basemap:"satellite",center:[116.304+Z/85403.82,39.992-k/111034.48].map((I2)=>I2.toFixed(6)).join(","),level:"18"}),X("imagery-link").href=c.href}),X("basemap").onchange=P8,X("outlines").onchange=(Z)=>{S.set("outlines",Z.target.checked),y2()},X("trees").onchange=P8,X("name-density").onchange=(Z)=>{Q2.density=Z.target.value,y2()},X("history-trees").onchange=(Z)=>{B8.visible=Z.target.checked,X("history-legend").hidden=!B8.visible,y2()},X("coordinates").onchange=(Z)=>{Q2.coordinates=Z.target.checked,X("ground-readout").hidden=!Z.target.checked,X("map-centre").hidden=!Z.target.checked,y2()},X("laser-points").onchange=(Z)=>{Q2.laser=Z.target.checked,y2()};for(let Z of d1.querySelectorAll("[data-layer]"))Z.onchange=()=>{let k=Z.dataset.layer;if(S.set(k,Z.checked),k==="roads")R2.roads.visible=Z.checked&&Number(X("basemap").value)===0,U2.roads.visible=R2.roads.visible&&!Q2.contours;if(k==="contours")Q2.contours=Z.checked,X("height-legend").hidden=!Z.checked,P8();if(k==="canopyHeights"||k==="compareWater")P8();if(k==="canopyHeights")X("canopy-legend").hidden=!Z.checked;if(k==="compareWater")X("water-legend").hidden=!Z.checked;y2()};X("contour-step").onchange=(Z)=>{Q2.interval=Number(Z.target.value),S.set("interval",Q2.interval),d1.querySelector("[data-layer=contours]").checked=!0,S.set("contours",!0),Q2.contours=!0,X("height-legend").hidden=!1,P8(),y2()};let w1=X("find-place"),b8=[...B.options].filter((Z)=>Z.value),j7=new Map(b8.map((Z)=>[Z.value,Z])),z7=(Z)=>!!G8.find((k)=>k.place===Z||k.replaces.includes(Z)||k.clip?.model===Z)||!!P.get(Z)?.members?.some((k)=>G8.some((c)=>c.replaces.includes(k))),k7=S7(b8.map((Z)=>P.get(Z.value)||{id:Z.value,name:Z.textContent}),{landmark:z7,featured:(Z)=>Q1.has(Z.id)||!!Z.major}),W8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),A1=X("place-matches"),l3=new Map(b8.map((Z)=>[Z,Z.parentElement])),l8=!1;function o3(Z){if(!Z)return;if(w1.value="",A1.hidden=!0,E8(),H1(Z.value),w1.blur(),A1.contains(document.activeElement))Y.focus({preventScroll:!0})}function E8(){let Z=w1.value.trim().toLowerCase(),k=Z?k7(Z).map((c)=>j7.get(c.id)):b8;if(W8.matches&&!A1.hidden)A1.hidden=!Z;if(W8.matches&&Z&&document.activeElement===w1){A1.replaceChildren();for(let c of k.slice(0,8)){let I2=document.createElement("button"),j2=document.createElement("small");I2.type="button",I2.append(c.textContent),j2.textContent=l3.get(c).label,I2.append(j2),I2.onclick=()=>o3(c),A1.append(I2)}if(!k.length){let c=document.createElement("p");c.textContent="没有匹配的地点",A1.append(c)}A1.hidden=!1}if(!W8.matches||l8){if(Z||l8){for(let c of B1.values())c.replaceChildren();for(let c of W8.matches?b8:k)l3.get(c).append(c)}l8=!!Z&&!W8.matches,B.options[0].textContent=Z&&!k.length?"没有匹配的地点":"浏览校园",B.value=l8?"":a}return k[0]}function n3(){if(W8.matches&&document.activeElement===w1)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",n3),w1.onfocus=()=>{n3(),E8()},w1.oninput=E8,w1.onkeydown=(Z)=>{if(Z.isComposing)return;if(Z.key==="Enter")o3(E8()),Z.preventDefault();if(Z.key==="ArrowDown"&&!A1.hidden)Z.preventDefault(),A1.querySelector("button")?.focus();if(Z.key==="Escape")A1.hidden=!0,w1.blur()};let i3=(Z)=>{if(!A1.contains(Z.relatedTarget)&&Z.relatedTarget!==w1)A1.hidden=!0};w1.addEventListener("focusout",i3),A1.addEventListener("focusout",i3),A1.onkeydown=(Z)=>{if(Z.key==="Escape"){w1.focus(),A1.hidden=!0;return}if(Z.key==="ArrowDown"||Z.key==="ArrowUp")Z.preventDefault(),(Z.key==="ArrowDown"?Z.target.nextElementSibling:Z.target.previousElementSibling||w1)?.focus()},W8.addEventListener("change",()=>{A1.hidden=!0,E8()});let $8=null;N.addEventListener("pointerdown",(Z)=>{$8=Z.isPrimary&&Z.button===0&&!Z.shiftKey?[Z.clientX,Z.clientY]:null}),N.addEventListener("pointercancel",()=>$8=null),N.addEventListener("pointermove",(Z)=>{if($8&&Math.hypot($8[0]-Z.clientX,$8[1]-Z.clientY)>4)$8=null});function s3(Z,k){if(!Z2||!_2.visible)return;let c=N.getBoundingClientRect();E.set((Z-c.left)/c.width*2-1,1-(k-c.top)/c.height*2),H.setFromCamera(E,G2);let I2=[W2.pick(H),X2.pick(H),C2.pick(H)].filter(Boolean).sort((j2,g2)=>j2.distance-g2.distance)[0];if(I2)H1(I2.id)}N.addEventListener("pointerup",(Z)=>{if($8)s3(Z.clientX,Z.clientY);$8=null});let w7=Q0(N,{read:()=>({x:r.target.x,z:r.target.z,heading:M(r.getAzimuthalAngle()),pitch:90-M(r.getPolarAngle()),span:E2()}),apply:(Z)=>C(new k2.Vector3(Z.x,r.target.y,Z.z),Z.heading,Z.pitch,Z.span),limits:()=>({min:200/r.maxZoom,max:200/r.minZoom}),fixed:()=>A,start:()=>r.dispatchEvent({type:"start"}),end:()=>r.dispatchEvent({type:"end"}),pick:s3});return window.addEventListener("keydown",(Z)=>{if(!I()||Z.target.closest?.("select,input,a,button")||Z.ctrlKey||Z.metaKey)return;switch(Z.key){case"ArrowLeft":N8(-10);break;case"ArrowRight":N8(10);break;case"ArrowUp":N8(0,5);break;case"ArrowDown":N8(0,-5);break;case"+":case"=":d8(1.25);break;case"-":d8(0.8);break;case"Home":t1();break;default:return}Z.preventDefault()}),N.addEventListener("webglcontextlost",(Z)=>{Z.preventDefault(),o2.lose()}),N.addEventListener("webglcontextrestored",()=>o2.restore()),{resume(Z){let k=new URLSearchParams(location.search).get("pixel")==="1",c=k&&new URLSearchParams(location.search).get("panel")==="weather"&&(!l2||Z);A=k,r.enableRotate=!A,$.classList.toggle("fixed-projection",A),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",A);for(let j2 of $.querySelectorAll("nav a"))if(j2.dataset.resume===(A?"pixel":"orbit"))j2.setAttribute("aria-current","page");else j2.removeAttribute("aria-current");if(A)q2(!1);else q2(X("rotate-mode").getAttribute("aria-pressed")==="true");if(X("north").disabled=A,A)document.title="云上校园 · 等距模式";if(l.resume(),_(),m(),!l2)C(new k2.Vector3,40,34,320),l2=!0,Z=!0;if(Z)p8();if(c8(),c&&X("env-panel").hidden)X("env-button").click();P1(),D1(),y2()},suspend(){if(w7.cancel(),l.suspend(),A2.release(),z2.release(),clearTimeout(k1),M1=!1,$.classList.remove("manipulating"),clearTimeout(d),clearTimeout(y),y=0,cancelAnimationFrame(p),p=0,x8(!1),X("env-button").getAttribute("aria-expanded")==="true")X("env-button").click()},flush:P1}}export{h5 as mountOrbit};
