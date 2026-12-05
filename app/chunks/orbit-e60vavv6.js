import{a as D8,b as C0,c as p7,d as m7,e as c7,f as d7}from"./app-6mgany4q.js";import{ia as L3,ja as p1,ka as W1,la as u7}from"./app-rb5y9gem.js";import{ma as b3,na as c0,oa as K3,pa as q8,qa as T8,ra as x3}from"./app-sc0rb8x6.js";import{Fa as G3,Ga as Q8,Ha as r2,Ia as J1,Ja as k8,Ka as o8,La as q1,Ma as y7,Na as h7,Oa as Y0,Qa as M3}from"./app-a0errz8k.js";import{gc as s}from"./app-38ckpc1z.js";function F0($,Z,X,W,I){let J=X.heading*Math.PI/180,G=X.span/I,Q=($-W/2)*G,D=(Z-I/2)*G/Math.sin(X.pitch*Math.PI/180);return[Q*Math.cos(J)+D*Math.sin(J),D*Math.cos(J)-Q*Math.sin(J)]}function P0([$,Z]){let X=Z.x-$.x,W=Z.y-$.y;return{x:($.x+Z.x)/2,y:($.y+Z.y)/2,distance:Math.max(1,Math.hypot(X,W)),angle:Math.atan2(W,X)}}function o7($,Z,X){if(X)return"transform";let[W,I]=Z.map((Q,D)=>({x:Q.x-$[D].x,y:Q.y-$[D].y})),J=Math.hypot(W.x+I.x,W.y+I.y)/2,G=Math.hypot(W.x-I.x,W.y-I.y)/2;if(J>=5&&J>G*1.4&&W.x*I.x+W.y*I.y>0)return"orbit";if(G>=5)return"transform";return null}function i7($,Z,X,W,I,J,G,Q){let D={...$},H=Z[0],N=X[0];if(X.length===2){if(H=P0(Z),N=P0(X),W==="orbit")return D.heading-=(N.x-H.x)*0.3,D.pitch=Math.max(20,Math.min(65,$.pitch-(N.y-H.y)*0.22)),D;D.span=Math.min(Q.max,Math.max(Q.min,$.span*H.distance/N.distance));let V=N.angle-H.angle;if(!I)D.heading+=Math.atan2(Math.sin(V),Math.cos(V))*180/Math.PI}let Y=F0(H.x,H.y,$,J,G),B=F0(N.x,N.y,D,J,G);return D.x+=Y[0]-B[0],D.z+=Y[1]-B[1],D}function A0($,{read:Z,apply:X,limits:W,fixed:I,start:J,end:G,pick:Q}){let D=new Map,H=[],N=[],Y=null,B=null,V=0,U=()=>Array.from(D.values());function A(){if(cancelAnimationFrame(V),V=0,!D.size||D.size>2)return;let S=U();if(S.every((q,Y2)=>q.x===H[Y2].x&&q.y===H[Y2].y))return;if(S.length===2){let q=o7(N,S,I());if(q)Y=q,N=S;if(!Y)return}if(S.length===1&&B)return;X(i7(Z(),H,S,Y,I(),$.clientWidth,$.clientHeight,W())),H=S}function P(){H=U(),N=H,Y=null}function j(S){let q=$.getBoundingClientRect();return{x:S.clientX-q.left,y:S.clientY-q.top}}function F(S){if(S.pointerType!=="touch")return;S.stopImmediatePropagation(),A();let q=j(S);if(B=D.size===0?q:null,!D.size)J();D.set(S.pointerId,q),$.setPointerCapture(S.pointerId),P()}function _(S){if(!D.has(S.pointerId))return;S.stopImmediatePropagation();let q=j(S);if(B&&Math.hypot(B.x-q.x,B.y-q.y)>4)B=null;if(D.set(S.pointerId,q),!V)V=requestAnimationFrame(A)}function E(S){if(!D.has(S.pointerId))return;if(S.stopImmediatePropagation(),S.type==="pointerup")_(S);else B=null;if(A(),D.delete(S.pointerId),P(),!D.size){if(G(),B)Q(S.clientX,S.clientY)}B=null}function O(){cancelAnimationFrame(V),V=0,B=null;let S=[...D.keys()];D.clear(),P();for(let q of S)if($.hasPointerCapture(q))$.releasePointerCapture(q);if(S.length)G()}for(let[S,q]of Object.entries({pointerdown:F,pointermove:_,pointerup:E,pointercancel:E,lostpointercapture:E}))$.addEventListener(S,q,!0);return window.addEventListener("blur",O),{cancel:O}}import*as H1 from"three";import*as $1 from"three";var L2={envSun:{value:new $1.Vector3(0,1,0)},envBeam:{value:new $1.Vector3(1,1,1)},envSky:{value:new $1.Vector3(0.7,0.7,0.7)},envGround:{value:new $1.Vector3(0.45,0.43,0.38)},envShadow:{value:null},envShadowMatrix:{value:new $1.Matrix4},envMapSize:{value:2048},envCityMap:{value:null},envLampMap:{value:null},envLampBounds:{value:new $1.Vector4(-1704,-3168,5124,4512)},envWind:{value:new $1.Vector3(0.86,0.51,2.5)},envIce:{value:0},envWeather:{value:new $1.Vector4},envPhenology:{value:new $1.Vector4(1,0,0,0)},envDark:{value:0},envHaze:{value:new $1.Vector3},envFocus:{value:new $1.Vector3},envEye:{value:new $1.Vector3(0,0,1)},envSpan:{value:320},envShadowOn:{value:0},envPhysical:{value:1},envShadowTexel:{value:1},envTier:{value:2},envAO:{value:0},envTop:{value:null},envTopMatrix:{value:new $1.Matrix4},envTopInfo:{value:new $1.Vector4(640,200,0,0)},envHeightMask:{value:0}},s7=[0.085,0.16,0.33],r7=[0.05,0.06,0.07];function z3($,Z){let X=Math.max($,-3),W=1/(Math.sin(X*Math.PI/180)+0.15*Math.pow(X+3.885,-1.253));return s7.map((I,J)=>Math.exp(-(I+r7[J]*(1+4*Z))*W))}var E0=($,Z,X)=>{return $=Math.min(1,Math.max(0,($-Z)/(X-Z))),$*$*(3-2*$)},k3=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function w3({alt:$,cloud:Z,rain:X,snow:W,haze:I,day:J,twilight:G,daylight:Q}){let D=(p,h)=>Math.exp(-(((J-p)/h)**2)),H=D(205,60),N=D(15,50)+D(365,50),Y=0.08+0.1*H-0.03*N+0.6*I+0.15*X,B=z3(60,Y),V=z3(Math.max($,-1),Y).map((p,h)=>(p/B[h])**0.6),U=z3(Math.max($,6),Y).map((p,h)=>(p/B[h])**0.6),A=k3(U),P=[1.42,0.88,0.47],j=1-E0($,-1,7),F=U.map((p,h)=>p/A*(1-j)+P[h]*j),_=E0($,-1,0.6),E=Math.max(k3(V),0.6*Math.sqrt(Math.min(1,Math.max(0,($+1)/9)))),O=0.92+0.06*Q,S=F.map((p)=>O*p*E*_*(1-Z*0.94)),q=Z*G*(0.3+0.08*Q-0.07*X+0.06*W),Y2=(0.72-0.14*Q*(1-Z))*(1-Z)+Z,K2=[(0.46+0.1*G+0.3*Q)*Y2+q,(0.55+0.09*G+0.255*Q)*Y2+q*0.97,(0.69+0.03*G+0.22*Q)*Y2+q*0.9],e=k3(K2),$2=Math.min(1,Y*0.9+I*0.6);K2=K2.map((p,h)=>p*(1-$2)+e*[1.03,1,0.96][h]*$2);let b=K2.map((p,h)=>p*[0.7,0.66,0.56][h]+S[h]*0.16*[1,0.96,0.88][h]);return{beam:S,sky:K2,ground:b}}function O0($,Z,X){let W=null,I=0,J=new $1.OrthographicCamera;J.layers.set(2);let G=new $1.Color(16777215);return{render(Q,D,H){if(I!==H)W?.dispose(),W=new $1.WebGLRenderTarget(H,H,{minFilter:$1.NearestFilter,magFilter:$1.NearestFilter,generateMipmaps:!1}),I=H;let N=new $1.Box3().setFromPoints(D),Y=N.getCenter(new $1.Vector3);J.position.set(Y.x,N.max.y+10,Y.z),J.up.set(0,0,-1),J.lookAt(Y.x,N.min.y,Y.z),J.updateMatrixWorld();let B=Math.max(N.max.x-N.min.x,N.max.z-N.min.z);Object.assign(J,{left:-B/2,right:B/2,top:B/2,bottom:-B/2,near:1,far:N.max.y-N.min.y+20}),J.updateProjectionMatrix(),Z.envTopMatrix.value.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),Z.envTopInfo.value.set(B,J.far-J.near,0,0);let{background:V,overrideMaterial:U}=Q,A=$.getRenderTarget();Q.background=G,Q.overrideMaterial=X,$.setRenderTarget(W),$.render(Q,J),$.setRenderTarget(A),Q.overrideMaterial=U,Q.background=V,Z.envTop.value=W.texture},dispose(){W?.dispose(),Z.envTop.value=null}}}var R1=`
#include <packing>
uniform sampler2D envShadow,envLampMap,envCityMap,envTop;
vec3 citySample(vec3 p){return texture2D(envCityMap,(p.xz-vec2(${D8[0]}.0,${D8[1]}.0))/vec2(${D8[2]-D8[0]}.0,${D8[3]-D8[1]}.0)).rgb;}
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
  if(rich && envTier>.5 && wetness>.05 && slope>.9 && wet>.75 && wet<.95){
    float px=length(dFdx(p.xz))+length(dFdy(p.xz));
    puddle=smoothstep(.74,.86,softNoise(p.xz*.23)+.25*softNoise(p.xz*1.1))*smoothstep(.5,1.,envWeather.y)*(1.-smoothstep(.4,1.6,px));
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
`;function L0($,Z,X){let W=new H1.Scene,I=new H1.Camera,J=new H1.Frustum,G=new H1.Matrix4,Q=Z.map(([_,E])=>new H1.Box3(new H1.Vector3(_,-12,E),new H1.Vector3(_+64,20,E+64))),D=matchMedia("(prefers-reduced-motion: reduce)"),H={...L2,frame:{value:null},crop:{value:new H1.Vector4},waves:{value:0},seconds:{value:0},toWorld:{value:new H1.Matrix4},upUV:{value:new H1.Vector2}},N=new H1.Vector4,Y=new H1.ShaderMaterial({uniforms:H,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 uvMap;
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
      }`}),B=new H1.Mesh(new H1.PlaneGeometry(2,2),Y);B.frustumCulled=!1,W.add(B);let V,U;function A(){clearTimeout(V),cancelAnimationFrame(U)}function P(){if(document.hidden||!H.frame.value)return;if(H.seconds.value=performance.now()/1000,$.render(W,I),H.waves.value>0&&!D.matches)V=setTimeout(()=>{U=requestAnimationFrame(P)},40)}function j(_){return _.updateMatrixWorld(),J.setFromProjectionMatrix(G.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse)),Q.some((E)=>J.intersectsBox(E))}function F(){if(A(),!document.hidden)X()}return D.addEventListener("change",F),document.addEventListener("visibilitychange",F),{eligible(_){return!D.matches&&!document.hidden&&j(_)},present(_,E,O){A(),H.frame.value=E.texture,H.crop.value.copy(E.crop),H.waves.value=O,H.toWorld.value.multiplyMatrices(_.matrixWorld,_.projectionMatrixInverse),N.set(0,1,0,0).applyMatrix4(_.matrixWorldInverse).applyMatrix4(_.projectionMatrix),H.upUV.value.set(N.x*0.5,N.y*0.5),P()},stop:A,release(){A(),H.frame.value=null}}}function R0($,Z,X){let[W,I,J,G]=C0.bounds,Q=360,D=Z.getAzimuthalAngle(),H=Z.getPolarAngle(),N=Math.sin(D),Y=Math.cos(D),B=Math.max(0.1,Math.cos(H)),V=Math.sin(H)/B,U=($.right-$.left)/($.top-$.bottom),A=U*Math.abs(Y)+Math.abs(N)/B,P=U*Math.abs(N)+Math.abs(Y)/B,j=Math.min((J-W-720)/A,(G-I-720)/P),F=Math.min(($.top-$.bottom)/$.zoom,j),_=Z.target,E=(p,h,C)=>Math.max(h,Math.min(C,p));_.y=E(_.y,-10,100);let O=F*A/2,S=F*P/2,q=_.y*V*N,Y2=_.y*V*Y;_.x=E(_.x,Math.max(X[0],W+360+O+q),Math.min(X[2],J-360-O+q)),_.z=E(_.z,Math.max(X[1],I+360+S+Y2),Math.min(X[3],G-360-S+Y2));let K2=F*0.65*V+500,e=Math.max(3600,K2+250);$.position.set(0,0,1).applyQuaternion($.quaternion).multiplyScalar(e).add(_);let $2=($.top-$.bottom)/F,b=e+K2+400;if(Math.abs($.zoom-$2)>0.0000000001||Math.abs($.far-b)>0.001)$.zoom=$2,$.far=b,$.updateProjectionMatrix();$.updateMatrixWorld()}import*as f1 from"three";function T0($){let Z=new f1.OrthographicCamera,X=new f1.Matrix4,W=new f1.Matrix4,I=new f1.Vector2,J=new f1.Vector4,G={texture:null,crop:J,drawn:!1},Q=new Map,D=null,H="",N=!1;function Y(B){X.copy(W).multiply(B.matrixWorld).multiply(B.projectionMatrixInverse);let V=X.elements;J.set(V[0],V[5],(1+V[12]-V[0])/2,(1+V[13]-V[5])/2)}return{invalidate(){N=!1},release(){for(let B of Q.values())B.dispose();Q.clear(),D=null,H="",G.texture=null,N=!1},capture(B,V,U=1,A=4){if(B.updateMatrixWorld(),$.getDrawingBufferSize(I),U<1)I.set(Math.max(1,Math.round(I.x*U)),Math.max(1,Math.round(I.y*U)));A=Math.min(A,$.capabilities.maxSamples);let P=U+"/"+A;if(P!==H)H=P,N=!1,D=Q.get(H)||null;G.drawn=!1;let j=0.87,F=I.x+2*Math.ceil(I.x*(1/j-1)/2),_=I.y+2*Math.ceil(I.y*(1/j-1)/2);if(!D){D=new f1.WebGLRenderTarget(F,_,{minFilter:f1.LinearFilter,magFilter:f1.LinearFilter,generateMipmaps:!1,samples:A}),Q.set(H,D);for(let[E,O]of Q)if(Q.size>2&&O!==D)O.dispose(),Q.delete(E)}else if(D.width!==F||D.height!==_)D.setSize(F,_),N=!1;if(N)Y(B);if(!N||Z.quaternion.angleTo(B.quaternion)>0.000001||Math.abs(Math.log(J.x/j))>0.065||J.z<0||J.w<0||J.x+J.z>1||J.y+J.w>1){Z.copy(B),Z.left*=F/I.x,Z.right*=F/I.x,Z.top*=_/I.y,Z.bottom*=_/I.y,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),W.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse);let E=$.getRenderTarget();$.setRenderTarget(D);try{V(Z)}finally{$.setRenderTarget(E)}N=!0,G.drawn=!0,Y(B)}return G.texture=D.texture,G}}}import*as D1 from"three";import*as S0 from"three";var q0={"art/3d/campus-first.bin.gz":{revision:"fef7eb6003a85723",scale:0.06,sha:"95240db68e39c2dd",source:"art/3d/catalog.json",triangles:29177},"art/3d/geography-first.webp":{revision:"196b61d0c6010a53",sha:"5616a4f74312468a",source:"art/3d/geography.webp",stride:4},"art/3d/sinolc-first.webp":{revision:"eea088df6dbe413e",sha:"0cc3fa6020fd0118",source:"art/3d/sinolc.webp",stride:4},"art/3d/terrain-delta.dat":{revision:"728b6ab0cd5db4f4",sha:"aa4312e76a170ebc",source:"art/3d/terrain.dat"},"art/environment/city-first.webp":{quality:80,revision:"310bc7d392904d13",scale:0.5,sha:"0e58471ea849cd57",source:"art/environment/city-preview.webp"},"art/tsinghua/geography-first.webp":{revision:"333e2278e7405dc2",sha:"0cb1b29662bbbfe5",source:"art/tsinghua/geography.webp",stride:4},"art/tsinghua/sinolc-first.webp":{revision:"583a8f3609a0c6dd",sha:"657f6b511a7fb25b",source:"art/tsinghua/sinolc.webp",stride:4},"art/tsinghua/terrain-delta.dat":{revision:"efbaf5ba8fd248d2",sha:"f39c41cf124ed50b",source:"art/tsinghua/terrain.dat"}};function S1($,Z){let X=globalThis.campusEarly,W=X?.get($);if(W)return X.delete($),W;return fetch($,Z)}function g3($){let Z=q0[$]?.revision;return Z?$+"?v="+Z:$}function h8($){let Z=g3($);return globalThis.campusEarly?.has(Z)?Z:null}function V3(){let $;return{promise:new Promise((X)=>{$=X}),open:$}}var j0=V3(),z0=V3(),k0=V3(),D3=j0.promise,r1=z0.promise,t7=k0.promise;function w0(){z0.open()}var R8=r1.then(()=>F8()),g0=V3(),J3=g0.promise.then(()=>F8());function b0(){g0.open()}function x0(){j0.open(),setTimeout(()=>{for(let $ of globalThis.campusEarly?.keys()||[])console.warn("Unused early download",$)},20000)}function f0(){k0.open()}var F8=()=>t7.then(()=>new Promise(($)=>{if(globalThis.requestIdleCallback)requestIdleCallback(()=>$(),{timeout:400});else setTimeout($,60)}));async function e7($,Z=!1){if(typeof createImageBitmap==="function")try{return await createImageBitmap($,{premultiplyAlpha:"none",colorSpaceConversion:"none",...Z&&{imageOrientation:"flipY"}})}catch{}let X=URL.createObjectURL($);try{let W=new Image;return W.src=X,await W.decode(),W}finally{URL.revokeObjectURL(X)}}async function T1($,{priority:Z,cache:X,flipY:W=!1}={}){let I={...Z&&{priority:Z},...X&&{cache:X}},J=await(Z||X?fetch($,I):S1($));if(!J.ok)throw Error($+" "+J.status);let G=await e7(await J.blob(),W),Q=new S0.Texture(G);return Q.flipY=W&&!(globalThis.ImageBitmap&&G instanceof ImageBitmap),Q.needsUpdate=!0,Q}import*as g1 from"three";function U3($,Z,X,W){let I=X.reduce((U,A)=>U+A.position.length/3,0),J=Object.fromEntries(Object.entries(W).map(([U,A])=>[U,new Float32Array(I*A)])),G=Object.fromEntries(Object.entries(J).map(([U,A])=>[U,new g1.BufferAttribute(A,W[U])])),Q=()=>{let U=new g1.BufferGeometry;for(let[A,P]of Object.entries(G))U.setAttribute(A,P);return U},D=[],H=J.position,N=new g1.Vector3,Y=0;for(let U of X){let A=U.position.length/3;for(let[_,E]of Object.entries(J))E.set(U[_],Y*W[_]);let P=Q();P.setDrawRange(Y,A);let j=P.boundingBox=new g1.Box3;for(let _=Y;_<Y+A;_++)j.expandByPoint(N.fromArray(H,_*3));P.boundingSphere=j.getBoundingSphere(new g1.Sphere);let F=new g1.Mesh(P,Z);$.add(F),D.push(F),Y+=A}let B=Q();B.boundingBox=D.reduce((U,A)=>U.union(A.geometry.boundingBox),new g1.Box3),B.boundingSphere=B.boundingBox.getBoundingSphere(new g1.Sphere);let V=new g1.Mesh(B,Z);return V.visible=!1,$.add(V),{setWide(U){if(V.visible===U)return;V.visible=U;for(let A of D)A.visible=!U}}}var v0="art/tsinghua/";async function Z3($){return W1(v0+$+".json",{options:{cache:"no-cache"},fetcher:S1})}async function y0(){await r1;let[$,Z,X]=await Promise.all([W1(v0+"street-mesh.bin.gz",{read:"blob"}),Z3("field-lines"),Z3("oneway")]),W=new Int32Array(await new Response($.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());if(W.length%7)throw Error("Incomplete regional pavement mesh");return{packed:W,lines:Z,directions:X}}function h0($,Z,X,W){let I=new D1.Group,J=new Map,G=null,Q=!1,D=()=>new D1.BufferGeometry().setAttribute("position",new D1.Float32BufferAttribute([],3)),H=new D1.Mesh(D(),new D1.MeshBasicMaterial({color:14737102,side:D1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1})),N=new D1.Mesh(D(),new D1.MeshBasicMaterial({color:16772013,side:D1.DoubleSide}));N.visible=!1,I.add(N),$.add(I,H),Promise.all([X,F8()]).then(([B])=>Y(B)).catch((B)=>console.error("Regional streets",B));function Y({packed:B,lines:V,directions:U}){let A=new D1.ShaderMaterial({uniforms:Z.thematic,side:D1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,vertexShader:"attribute float roadType;varying float kind;varying vec3 p;void main(){kind=roadType;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`${R1}
      varying float kind;varying vec3 p;uniform bool waterMask;
      void main(){float near=groundNear();vec3 c=mix(vec3(.48,.49,.46),vec3(.42,.43,.41),near);
        // Paths and plazas: granite grey slabs (lit ≈ #A29E96), steps a shade darker.
        float px=max(length(dFdx(p.xz)),length(dFdy(p.xz)));
        if(kind==2.)c=near>0.?mix(vec3(.69,.66,.59),slabDetail(vec3(.595,.59,.57),p.xz,vec2(.60,.30),.012,px,.5),near):vec3(.69,.66,.59);
        if(kind==3.)c=mix(vec3(.62,.60,.54),vec3(.50,.49,.47),near);
        if(kind==4.)c=vec3(.45,.46,.44);if(kind==5.)c=vec3(.69,.68,.60);
        if(kind==6.)c=vec3(.89,.88,.81);if(kind==7.)c=vec3(.83,.75,.51);
        vec3 city=citySample(p);if(envPhysical>.5)c=mix(campusInk(city,true),c,smoothstep(.05,.98,city.g));
        gl_FragColor=vec4(sceneLight(c,p,vec3(0.,1.,0.),.42,.82,1.),waterMask?.97:1.);}`});for(let F=0;F<B.length;F+=7){let _=B[F+6],E=Math.floor(B[F]/24000)+","+Math.floor(B[F+1]/24000);if(!J.has(E))J.set(E,{pos:[],kind:[]});let O=J.get(E);for(let S=0;S<3;S++){let q=B[F+S*2]/100,Y2=B[F+S*2+1]/100,K2=_===1?0.19:_===2?0.11:_===3?0.13:0.23+(_-4)*0.035;O.pos.push(q,Z.height(q,Y2)+K2,Y2),O.kind.push(_)}}if(J.size)G=U3(I,A,[...J.values()].map((F)=>({position:F.pos,roadType:F.kind})),{position:3,roadType:1}),G.setWide(Q);let P=[];for(let F of V)for(let _=1;_<F.length;_++){let e=function($2,b){let p=E[0]+(O[0]-E[0])*$2+q*b,h=E[1]+(O[1]-E[1])*$2+Y2*b;return[p,Z.height(p,h)+0.06,h]},E=F[_-1],O=F[_],S=Math.hypot(O[0]-E[0],O[1]-E[1]);if(S<0.01)continue;let q=(O[1]-E[1])*0.09/S,Y2=(E[0]-O[0])*0.09/S,K2=Math.ceil(S/3);for(let $2=0;$2<K2;$2++){let b=$2/K2,p=($2+1)/K2;for(let h of[e(b,-1),e(p,-1),e(p,1),e(b,-1),e(p,1),e(b,1)])P.push(...h)}}H.geometry.dispose(),H.geometry=new D1.BufferGeometry,H.geometry.setAttribute("position",new D1.Float32BufferAttribute(P,3));let j=[];for(let[F,_,E,O]of U)for(let[S,q]of[[3.7,0],[-1.8,-1.15],[-1.8,1.15]]){let Y2=F+S*E-q*O,K2=_+S*O+q*E;j.push(Y2,Z.height(Y2,K2)+0.53,K2)}N.geometry.dispose(),N.geometry=new D1.BufferGeometry,N.geometry.setAttribute("position",new D1.Float32BufferAttribute(j,3)),W()}return{roads:I,sports:H,guide:N,setWide(B){Q=B,G?.setWide(B)}}}import*as u2 from"three";function $6($,Z,X,W,I){let J=document.createElement("canvas");J.width=J.height=$*2;let G=J.getContext("2d");if(!G)return"none";G.scale(2,2),G.lineCap="round";let Q=X==="rain"||X==="mixed"||X==="hail",D=Q?Z?14800:10500:Z?22500:16500,H=Math.round($*$*W/D),N=Math.ceil(Math.sqrt(H)),Y=Math.ceil(H/N);for(let B=0;B<H;B++){let V=(B%N+0.09+Math.random()*0.82)*$/N,U=(Math.floor(B/N)+0.12+Math.random()*0.7)*$/Y,A=0.65+Math.random()*0.35;if(G.globalAlpha=A,G.beginPath(),X==="rain"||Q&&B%3!==0){let P=(Z?10:6)*A;G.moveTo(V,U),G.lineTo(V+P*0.16,U+P),G.lineWidth=Z?1.1:0.9,G.strokeStyle=Z?"#eaf3f986":I?"#bdd6e85c":"#cbdce672",G.stroke()}else G.arc(V,U,(X==="grains"||X==="hail"?1.1:Z?1.9:1.25)*A,0,2*Math.PI),G.fillStyle=Z?"#fffef0ec":"#dfecf5bb",G.fill()}return"url("+J.toDataURL()+")"}function u0($,Z){let X=$.querySelector(".sky-wash"),W=matchMedia("(prefers-reduced-motion: reduce)"),I=new Map,J="clear",G=!1,Q=!1,D=!0;function H(){let{particles:N,rain:Y,snow:B}=T8[J],V=D&&!G&&!document.hidden&&!W.matches&&N&&$.isConnected;if(V){let U=J+(Q?"-night":"");if(Z.dataset.tile!==U){if(!I.has(U))I.set(U,[331,463].map((j,F)=>$6(j,F===1,N,(N==="rain"?0.75:0.45)+3.6*Math.max(Y*Y,B*B),Q)));let[A,P]=I.get(U);Z.style.setProperty("--far-particles",A),Z.style.setProperty("--near-particles",P),Z.dataset.tile=U,Z.dataset.weather=["rain","hail"].includes(N)?"rain":"snow",Z.dataset.heavy=String(B>0.8)}}Z.hidden=!V}return document.addEventListener("visibilitychange",H),W.addEventListener("change",H),{update(N,Y,B,V){J=N,Q=Y<0.35,D=V,X.hidden=!V;let U=T8[N],A=U.cloud>0.3||U.haze>0.7||U.snow>0.15||U.rain>0.25;X.dataset.tone=Q?"night":B<-1.5&&!A?"blue":B<8&&!A?"dusk":U.snow>0.15?"snow":U.haze>0.7?"fog":U.rain>0.25?"rain":U.cloud>0.3?"cloud":"clear",H()},suspend(){G=!0,H()},resume(){G=!1,H()}}}var j1=u2.MathUtils.smoothstep,J6={spring:"04-10",summer:"06-21",autumn:"10-25",winter:"12-22"},Z6=new u2.Vector3;function p0($){if(!/^\d{4}-\d\d-\d\d$/.test($))return!1;let Z=Date.parse($+"T12:00:00Z");return Number.isFinite(Z)&&new Date(Z).toISOString().slice(0,10)===$}function m0($){if(!/^([01]\d|2[0-3]):[0-5]\d$/.test($))return null;return Number($.slice(0,2))*60+Number($.slice(3,5))}var u8=($)=>$[0]*0.3+$[1]*0.59+$[2]*0.11;function K6($){let Z=w3($),{alt:X}=$,W=1+0.6*(1-j1(X,2,12))*(1-j1(-X,1.5,7));if(W>1){for(let B of["sky","ground"])Z[B]=Z[B].map((V)=>V*W);Z.beam=Z.beam.map((B)=>B*(1+(W-1)*0.5))}let I=j1(X,3,14);if(I<=0)return Z;let J=w3({...$,alt:Math.max(X,55),daylight:1}),G=u8(Z.beam),Q=u8(J.beam);if(G>0.0001&&Q>0.0001)Z.beam=Z.beam.map((B,V)=>B+(J.beam[V]*G/Q-B)*0.85*I);let D=(B)=>u8(B.beam)*Math.max(0,Math.sin(X*Math.PI/180))+u8(B.sky),H=Math.max(0,Math.sin(55*Math.PI/180)),N=u8(J.beam)*H+u8(J.sky),Y=1+(Math.min(1.25,Math.max(1,Math.sqrt(N/Math.max(0.05,D(Z)))))-1)*I;for(let B of["beam","sky","ground"])Z[B]=Z[B].map((V)=>V*Y);return Z}function d0($,Z,X,W,I,J,G,Q,D){let H=u0(Q("view"),Q("precipitation")),N=K3(),Y=N.date,B=N.minutes,V="clear",U=!0,A=!0,P=!0,j=null,F,_=null,E=0,O=!0,S=0,q=null,Y2=!1,K2="campus-weather-beijing-v2";try{let x=JSON.parse(localStorage.getItem(K2));if(x)q=x3(x)}catch{}let e=39.992,$2=116.304,b="",p,h,C="",t=-1,X2=new u2.Color,B2=new u2.Color(2898514),M=new u2.Color(15197654),k=new u2.Color(11197178),f=new u2.Color(14411241),J2=new u2.Color(13547952),Z2=()=>Math.min(J1().shadowSize,Z.capabilities.maxTextureSize),o=Z2(),d=new u2.WebGLRenderTarget(o,o,{minFilter:u2.NearestFilter,magFilter:u2.NearestFilter,generateMipmaps:!1}),l=new u2.OrthographicCamera;l.layers.set(2);let E2=new u2.MeshDepthMaterial({depthPacking:u2.RGBADepthPacking,side:u2.DoubleSide}),R=O0(Z,L2,E2);q1(()=>{P=!0,J()});let m=new u2.Color(16777215),n=new u2.Vector3(760,0,-900),a=new u2.DataTexture(new Uint8Array([255,255,255,255]),1,1);a.needsUpdate=!0;let F2=Q("view").querySelector(".sky-wash"),_2,D2=[],z=[],C2="",R2,p2=new u2.Vector3;for(let x of[W.bounds[0],W.bounds[2]])for(let V2 of[W.bounds[1],W.bounds[3]])for(let v2 of[-20,150])D2.push(new u2.Vector3(x,v2,V2));L2.envShadow.value=d.texture,L2.envMapSize.value=o,q1(()=>{let x=Z2();if(x===d.width)return;d.setSize(x,x),L2.envMapSize.value=x,P=!0,J()});let m2=null;function o2(){m2??=r1.then(()=>T1("art/environment/lamps.webp")).then((x)=>{x.format=u2.RedFormat,L2.envLampMap.value=x,J()},(x)=>{m2=null,console.warn("Lamp map",x)})}let[l2,K1,T,w]=W.bounds;L2.envLampBounds.value.set(l2,K1,T-l2,w-K1);let c=new u2.BufferGeometry;c.setAttribute("position",new u2.Float32BufferAttribute(W.lamps.flatMap(([x,V2])=>[x,I(x,V2)+5.2,V2]),3));let v=new u2.Points(c,new u2.ShaderMaterial({uniforms:L2,transparent:!0,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(2.5+projectionMatrix[1][1]*220.,2.5,9.);}",fragmentShader:"uniform float envDark,envSpan;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;float core=1.-smoothstep(.035,.21,d);float glow=1.-smoothstep(.1,.5,d);gl_FragColor=vec4(mix(vec3(1.,.72,.44),vec3(1.,.94,.79),core),envDark*(1.-.72*smoothstep(350.,1800.,envSpan))*(.70*core+.26*glow));}"}));$.add(v);function r(){h=b3(Y,B,e,$2);let x=Y+" "+e.toFixed(3)+" "+$2.toFixed(3);if(x!==b)b=x,p=c0(Y,e,$2),Q("env-transit").textContent="太阳正午 "+q8(p[2])+"　高度 "+b3(Y,p[2],e,$2).apparent.toFixed(1)+"°";let V2=h.apparent,v2=j1(V2,-8,5),y2=1-j1(V2,1,29),c2=T8[V],e2=_??c2.cloud,j2=c2.rain,B1=c2.snow,x2=c2.haze;if(j){let d2=j1(performance.now()-j.start,0,6000);if(e2=u2.MathUtils.lerp(j.from.x,e2,d2),j2=u2.MathUtils.lerp(j.from.y,j2,d2),B1=u2.MathUtils.lerp(j.from.z,B1,d2),x2=u2.MathUtils.lerp(j.from.w,x2,d2),clearTimeout(F),d2<1&&D()&&!document.hidden)F=setTimeout(r,450);else j=null}if(O&&Number.isFinite(q?.bearing)&&Number.isFinite(q.wind)){let d2=q.bearing*Math.PI/180;L2.envWind.value.set(-Math.sin(d2),Math.cos(d2),q.wind)}else L2.envWind.value.set(0.86,0.51,2.5);let M1=j1(V2,4,35),P1=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,y1=P1>=355||P1<=46;L2.envIce.value=Number(y1||!O&&V==="heavySnow");let A1=K6({alt:V2,cloud:e2,rain:j2,snow:B1,haze:x2,day:P1,twilight:v2,daylight:M1});L2.envSun.value.fromArray(h.direction),L2.envBeam.value.fromArray(A1.beam),L2.envSky.value.fromArray(A1.sky),L2.envGround.value.fromArray(A1.ground);let N1=j1(V2,-6,-1.5)*(1-j1(V2,2,9))*(1-e2*0.82)*(1-x2*0.6);if(L2.envSky.value.x+=0.045*N1,L2.envSky.value.y+=0.012*N1,L2.envDark.value=1-j1(V2,-6,-0.5),L2.envDark.value>0.01)o2();let b1=1-j1(V2,-9,-2);if(b1>0)for(let[d2,g8]of[["envSky",[0.6,0.62,0.66]],["envGround",[0.58,0.58,0.6]]])L2[d2].value.set(...L2[d2].value.toArray().map((t1,b8)=>t1*(1-(1-g8[b8])*b1)));H.update(V,v2,V2,A),Q("view").parentElement.classList.toggle("night-ui",A&&V2<-1.5),L2.envWeather.value.set(e2,j2,B1,x2);let E1=(Date.parse(Y+"T12:00Z")-Date.parse(Y.slice(0,4)+"-01-01T12:00Z"))/86400000+1,O1=j1(E1,68,114)*(1-j1(E1,285,325)),w8=j1(E1,64,90)*(1-j1(E1,99,135)),U8=j1(E1,245,295)*(1-j1(E1,306,331));L2.envPhenology.value.set(O1,w8,U8,1-O1),X.season(O1,E1),X2.copy(B2).lerp(k,v2).lerp(J2,N1*0.53).lerp(f,e2*0.8*v2),$.background=A?X2:M,L2.envHaze.value.setFromColor($.background.clone().convertLinearToSRGB()),v.visible=A&&L2.envDark.value>0.04,Q("env-date-value").textContent=Y,Q("env-time-value").textContent=q8(B),Q("env-date").value=Y,Q("env-time").value=q8(B),Q("env-slider").value=B,Q("env-weather").value=O?"auto":V;for(let d2 of document.querySelectorAll("#env-weather-chips button"))d2.setAttribute("aria-pressed",String(d2.dataset.value===(O?"auto":V)));Q("env-slider").style.setProperty("--progress",B/1439*100+"%"),Q("env-live").setAttribute("aria-pressed",String(U)),Q("env-sun").textContent="太阳高度 "+h.apparent.toFixed(1)+"°　方位 "+h.azimuth.toFixed(1)+"°",Q("env-events").textContent="日出 "+q8(p[0])+"　日落 "+q8(p[1]),Q("env-shadow-length").textContent=V2>0?"平地上 10 米立杆影长约 "+(10/Math.tan(V2*Math.PI/180)).toFixed(1)+" 米":"太阳在地平线以下";let G8=A?Math.min(1,0.6+0.4*v2):1;if(t!==G8)t=G8,$.traverse((d2)=>{if(d2.material?.isMeshBasicMaterial)d2.material.userData.dayColor??=d2.material.color.clone(),d2.material.color.copy(d2.material.userData.dayColor).multiplyScalar(G8**2)});let H8=[Y,B,Math.round($2*10),Math.round(e*10),O1,A].join("/");P=P||H8!==C,C=H8,J()}function N2(){let x=A&&h.apparent>0;L2.envShadowOn.value=x?1:0;let V2=A&&J1().ambientOcclusion&&z.length>0;if(!V2)L2.envAO.value=0;if(!P||!x&&!V2)return;if(P=!1,V2)R.render($,z,1024),L2.envAO.value=1;if(!x)return;p2.copy(L2.envSun.value),l.position.copy(n).addScaledVector(L2.envSun.value,6200),l.lookAt(n),l.updateMatrixWorld();let v2=new u2.Box3().setFromPoints((z.length?z:D2).map((B1)=>B1.clone().applyMatrix4(l.matrixWorldInverse)));Object.assign(l,{left:v2.min.x-2,right:v2.max.x+2,top:v2.max.y+2,bottom:v2.min.y-2,near:Math.max(0.1,-v2.max.z-5),far:-v2.min.z+5}),l.updateProjectionMatrix(),L2.envShadowMatrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),L2.envShadowTexel.value=(l.right-l.left)/d.width;let{background:y2,overrideMaterial:c2}=$,e2=Z.getRenderTarget();$.background=m,$.overrideMaterial=E2;let j2=X.group;if(j2)j2.visible=!1;if(Z.setRenderTarget(d),Z.render($,l),j2)j2.visible=!0;$.overrideMaterial=c2,L2.envShadow.value=a,X.renderShadow?.(Z,$,l),L2.envShadow.value=d.texture,Z.setRenderTarget(e2),$.background=y2}function G2(){clearTimeout(F),j=null,E++,Y2=!1,_=null,Q("env-report").replaceChildren(),Q("weather-details").hidden=!0}function M2(){U=!1,r(),G()}Q("env-date").onchange=(x)=>{if(p0(x.target.value))Y=x.target.value;M2()},Q("env-time").onchange=(x)=>{let V2=m0(x.target.value);if(V2!==null)B=V2;M2()},Q("env-slider").oninput=(x)=>{B=Number(x.target.value),M2()},Q("env-weather").onchange=(x)=>{if(G2(),O=x.target.value==="auto",O)S=0,q2();else V=x.target.value;r(),G()},Q("env-presets").onchange=(x)=>{if(x.target.value)Y=Y.slice(0,4)+"-"+J6[x.target.value],x.target.value="",M2()},Q("env-live").onclick=()=>{if(U=!U,U)({date:Y,minutes:B}=K3());r(),G()},Q("env-noon").onclick=()=>{B=p[2],M2()},Q("env-night").onclick=()=>{B=1260,M2()};function I2(x=""){let V2=Q("env-report");if(!q){V2.textContent=x;return}V=q.key,_=q.cloud,Q("weather-readings").replaceChildren(...q.measurements.flatMap(([c2,e2,j2])=>{let B1=document.createElement("dt"),x2=document.createElement("dd");return B1.textContent=c2,x2.textContent=e2+j2,[B1,x2]})),Q("weather-details").hidden=!1;let y2=document.createElement("a");y2.href="https://open-meteo.com/en/docs",y2.target="_blank",y2.rel="noreferrer",y2.textContent="Open-Meteo",V2.replaceChildren(y2," · 校园网格 "+q.time.replace("T"," ")+" · "+q.label+" · "+q.temperature+" °C"+(x?" · "+x:""))}async function q2(){if(!O||!D()||document.hidden||Y2||Date.now()<S)return;Y2=!0;let x=++E;I2(q?"更新中":"正在读取校园网格天气…");try{let V2=new URLSearchParams({latitude:"40.00",longitude:"116.31",timezone:"Asia/Shanghai",wind_speed_unit:"ms",current:"temperature_2m,weather_code,cloud_cover,rain,showers,snowfall,relative_humidity_2m,visibility,wind_speed_10m,wind_direction_10m,wind_gusts_10m,precipitation"}),v2=await fetch("https://api.open-meteo.com/v1/forecast?"+V2,{signal:AbortSignal.timeout(9000)});if(!v2.ok)throw Error("weather");let{current:y2}=await v2.json();if(x!==E)return;let c2=x3(y2);if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&(c2.key!==V||Math.abs(c2.cloud-(_??T8[V].cloud))>0.03))j={from:L2.envWeather.value.clone(),start:performance.now()};q=c2;try{localStorage.setItem(K2,JSON.stringify(y2))}catch{}S=Date.now()+900000,I2(),r()}catch{if(x!==E)return;S=Date.now()+120000,I2(q?"更新失败，显示上次网格数据":"天气暂不可用，显示示意天空。稍后自动重试。")}finally{if(x===E)Y2=!1}}Q("env-grid").onclick=()=>{G2(),O=!0,S=0,q2(),r(),G()};let Q2=Q("env-button"),P2=Q("env-panel");function O2(x){M3(P2,Q2,x)}Q2.onclick=()=>O2(Q2.getAttribute("aria-expanded")!=="true"),Q2.addEventListener("keydown",(x)=>{if(x.key==="Escape")O2(!1)}),Q("view").parentElement.addEventListener("pointerdown",(x)=>{if(!P2.hidden&&!P2.contains(x.target)&&!Q2.contains(x.target)&&!(G3()&&x.target.closest("#orbit-canvas,#pins"))&&!x.target.closest(".zoom,.orientation"))O2(!1)}),P2.addEventListener("keydown",(x)=>{if(x.key==="Escape")O2(!1),Q2.focus()});let S2=()=>{if(!D()||document.hidden)return;if(q2(),!U)return;let x=K3();if(x.date!==Y||x.minutes!==B)({date:Y,minutes:B}=x),r()};return setInterval(S2,1e4),document.addEventListener("visibilitychange",S2),r(),{renderShadow:N2,suspend(){H.suspend(),clearTimeout(F),j=null},resume(){H.resume()},invalidate(){P=!0,t=-1,r()},focus(x,V2){if(F2.dataset.tone==="dusk"){let A1=Math.atan2(V2.position.x-x.x,V2.position.z-x.z),N1=Math.cos(A1)*L2.envSun.value.x-Math.sin(A1)*L2.envSun.value.z,b1=Math.round(50+N1*64);if(b1!==_2)_2=b1,F2.style.setProperty("--sun-side",b1+"%")}let v2=(V2.right-V2.left)/V2.zoom,y2=(V2.top-V2.bottom)/V2.zoom;L2.envSpan.value=y2;let c2=1/Math.max(0.33,(V2.position.y-x.y)/V2.position.distanceTo(x)),e2=Math.max(v2,y2*c2)+Math.min(1100,150/Math.max(0.07,L2.envSun.value.y)),j2=[320,640,1280].find((A1)=>A1>=e2),B1=j2?Math.round(x.x/(j2*0.75))*j2*0.75:0,x2=j2?Math.round(x.z/(j2*0.75))*j2*0.75:0,M1=[j2,B1,x2].join("/");if(M1!==C2){if(C2=M1,P=!0,z.length=0,j2)for(let A1 of[-j2,j2])for(let N1 of[-j2,j2])for(let b1 of[-20,150])z.push(new u2.Vector3(B1+A1,b1,x2+N1))}L2.envFocus.value.copy(x),L2.envEye.value.copy(Z6.subVectors(x,V2.position).normalize());let P1=39.992-x.z/111034.48,y1=116.304+x.x/85403.82;if(Math.max(Math.abs(P1-e),Math.abs(y1-$2))>=0.0001)e=P1,$2=y1,r(),clearTimeout(R2),R2=setTimeout(()=>{if(A&&h.apparent>0&&p2.angleTo(L2.envSun.value)>0.0004)P=!0,J()},180)},physical(x){A=x,L2.envPhysical.value=Number(x),P=!0,r()},write(x){if(!U)x.set("date",Y),x.set("time",q8(B));if(!O)x.set("weather",V);if(!O&&_!==null)x.set("cloud",_)},restore(x){let V2=O;G2();let v2=Number(x.get("cloud"));if(x.has("cloud")&&Number.isFinite(v2)&&v2>=0&&v2<=1)_=v2;let y2=m0(x.get("time")),c2=p0(x.get("date"))?x.get("date"):null;if(U=y2===null&&!c2,{date:Y,minutes:B}=K3(),c2)Y=c2;if(y2!==null)B=y2;if(O=!Object.hasOwn(T8,x.get("weather")),V=O?q?.key||"clear":x.get("weather"),O){if(_=q?.cloud??null,!V2)S=0;I2(q?"":Date.now()<S?"天气暂不可用，稍后自动重试。":"正在读取校园网格天气…"),q2()}r()}}}import*as h2 from"three";import*as f3 from"three";var l0=new Map;function I3($){let Z=l0.get($);if(!Z||Z.retryAt&&Date.now()>=Z.retryAt)Z={retryAt:0},Z.promise=T1("art/3d/"+$+".webp",{priority:"low",flipY:!0}).then((X)=>{return X.anisotropy=8,X}).catch((X)=>{throw Z.retryAt=Date.now()+30000,X}),l0.set($,Z);return Z.promise}var v3={"way/544328791":1,"way/33457842":1,"way/83805067":2,"way/444894329":2,"way/993282841":2};function n0(){L2.envTier.value=J1().surfaceDetail?Q8.indexOf(r2.tier):0}n0();q1(n0);function o0($=J1()){let Z=$.textureSize>=1024;return{albedo:Z?"materials-1k":"materials-preview",normal:Z?"materials-normal-1k":null}}var X6=[[1.32,0.82,0.02,0.15],[1.32,0.82,0.02,0.45],[2.4,0.86,0.02,0],[1.8,0.8,0.02,0.1],[1.05,0.78,0.025,0.2],[1.05,0.3,0.05,0.5],[1.05,0.74,0.02,0.4],[2.8,0.86,0.02,0.1],[1.55,0.52,0.03,0.5],[1.8,0.32,0.045,0.5],[1.8,0.66,0.025,0.3],[1.45,0.9,0.02,0],[4.2,0.06,0.06,0.1],[2.2,0.62,0.02,0],[2,0.42,0.22,0.2],[1.8,0.76,0.02,0.1]],Y6=[[0.557,0.562,0.548,0.053],[0.644,0.433,0.368,0.053],[0.799,0.769,0.699,0.3],[0.667,0.631,0.553,0.45],[0.403,0.415,0.415,0.21],[0.183,0.4,0.298,0.21],[0.565,0.357,0.257,0.21],[0.301,0.301,0.301,0.9],[0.367,0.421,0.366,0.31],[0.557,0.172,0.121,0.4],[0.407,0.31,0.212,0.3],[0.627,0.616,0.576,0.5],[0.433,0.527,0.583,1.05],[0.842,0.832,0.792,1.1],[0.495,0.505,0.495,0.4],[0.585,0.585,0.566,0.3]],i0={materialInfo:{value:X6.map(($)=>new f3.Vector4(...$))},materialMean:{value:Y6.map(($)=>new f3.Vector4(...$))}},s0=`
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
`;import*as b2 from"three";var y3=null;function r0($){y3=$}function B8($,Z){if(!y3){Z();return}let X=!1,W=()=>{if(!X)X=!0,Z()};y3($).then(W,W)}var n1=-1;async function h3($="art/3d/"){let Z=(R,m)=>W1($+R,{read:m,fetcher:S1}),X=new b2.TextureLoader,W=["geography","sinolc"].map((R)=>h8($+R+"-first.webp")||$+R+".webp"),I=(R)=>p1((m)=>T1(R,m?{cache:"reload"}:void 0)),[J,G,Q,D,H,N,Y]=await Promise.all([Z("geography.json","json"),W1(g3($+"terrain-delta.dat"),{read:"arrayBuffer",fetcher:S1}),...W.map(I),...["water-evidence.webp","sentinel-scl.png","sports-cover.png"].map((R)=>I($+R))]),B=new b2.DataTexture(new Uint8Array([0,0,0,255]),1,1);B.needsUpdate=!0;let V=()=>{},U=new Set;function A(R,m,n=!1){if(U.has(R))return;U.add(R),X.load($+m,(a)=>{if(a.flipY=!1,a.generateMipmaps=!1,a.minFilter=b2.NearestFilter,a.magFilter=b2.NearestFilter,n)a.format=b2.RedFormat;a.needsUpdate=!0,p[R].value=a,V()},void 0,()=>U.delete(R))}let P=new Int16Array(G);if(P.length!==J.cols*J.rows)throw Error("Terrain dimensions");for(let R=1;R<J.cols;R++)P[R]+=P[R-1];for(let R=1,m=J.cols;R<J.rows;R++)for(let n=0;n<J.cols;n++,m++)P[m]+=P[m-J.cols]+(n?P[m-1]-P[m-J.cols-1]:0);let[j,F,_,E]=J.bounds,O=J.step;function S(R,m){let n=b2.MathUtils.clamp((R-j)/O,0,J.cols-1.00001),a=b2.MathUtils.clamp((m-F)/O,0,J.rows-1.00001),F2=Math.floor(n),_2=Math.floor(a),D2=_2*J.cols+F2,z=n-F2,C2=a-_2;if(z+C2<=1)return(P[D2]+(P[D2+1]-P[D2])*z+(P[D2+J.cols]-P[D2])*C2)/100;let R2=D2+J.cols+1;return(P[R2]+(P[R2-1]-P[R2])*(1-z)+(P[R2-J.cols]-P[R2])*(1-C2))/100}let q=new Float32Array(P.length*3);for(let R=0;R<J.rows;R++)for(let m=0;m<J.cols;m++){let n=R*J.cols+m;q[3*n]=j+O*m,q[3*n+1]=P[n]/100,q[3*n+2]=F+O*R}let Y2=new b2.BufferAttribute(q,3),K2=new Int16Array(P.length*3);for(let R=0;R<J.rows;R++)for(let m=0;m<J.cols;m++){let n=R*J.cols+m,a=m>0?n-1:n,F2=m<J.cols-1?n+1:n,_2=R>0?n-J.cols:n,D2=R<J.rows-1?n+J.cols:n,z=(P[a]-P[F2])/(100*O*(F2-a||1)),C2=(P[_2]-P[D2])/(100*O*((D2-_2)/J.cols||1)),R2=Math.hypot(z,1,C2);K2[3*n]=Math.round(z/R2*32767),K2[3*n+1]=Math.round(32767/R2),K2[3*n+2]=Math.round(C2/R2*32767)}let e=new b2.BufferAttribute(K2,3,!0);for(let R of[D,H,N,Y])R.format=b2.RedFormat;for(let R of[Q,D,H,N,Y])R.flipY=!1,R.generateMipmaps=!1,R.minFilter=b2.NearestFilter,R.magFilter=b2.NearestFilter,R.needsUpdate=!0;if(W.some((R)=>R.includes("-first.webp")))R8.then(()=>Promise.all(["geography","sinolc"].map((R)=>I($+R+".webp")))).then(([R,m])=>{m.format=b2.RedFormat;for(let n of[R,m])n.flipY=!1,n.generateMipmaps=!1,n.minFilter=b2.NearestFilter,n.magFilter=b2.NearestFilter,n.needsUpdate=!0;p.cover.value.dispose(),p.sino.value.dispose(),p.cover.value=R,p.sino.value=m,V()},(R)=>console.warn("Full class rasters",$,R));let $2=!1,b=!1,p={...L2,lawnField:{value:B},lawnReady:{value:0},sportCover:{value:Y},sportGrain:{value:B},sportReady:{value:0},waterMask:{value:!1},districtTex:{value:B},districtView:{value:!1},activeZone:{value:0},zoneColors:{value:Array.from({length:12},()=>new b2.Vector3(1,1,1))},sceneClass:{value:N},sino:{value:D},evidence:{value:H},compareWater:{value:!1},satellite:{value:B},baseline:{value:0},outlines:{value:!0},cover:{value:Q},chm:{value:B},bounds:{value:new b2.Vector4(j,F,_-j,E-F)},base:{value:J.datum},roads:{value:!0},water:{value:!0},green:{value:!0},canopyHeights:{value:!1},contours:{value:!1},interval:{value:1}},h=$==="art/tsinghua/"?{REGIONAL:1}:{},C=new b2.ShaderMaterial({uniforms:p,defines:h,vertexShader:`
    uniform vec4 bounds;varying vec3 ground,smoothNormal;varying vec2 mapUV;
    void main(){ground=position;smoothNormal=normal;mapUV=(position.xz-bounds.xy)/bounds.zw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
    ${R1}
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
      float cityGlow=0.;
      if(baseline==0 && !contours && !districtView && !canopyHeights && !compareWater){
        vec3 city=citySample(ground);
        float detail=smoothstep(.05,.98,city.g)*smoothstep(0.,.85,layers.a/255.);
        // Streets of the city map outside the modelled campus (no lamp map there): their lighting
        // as a sodium-white glow along the road ink at night.
        cityGlow=(roads?city.r:0.)*(.50+.50*city.g)*(1.-detail);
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
      if(envDark>.01 && envPhysical>.5 && cityGlow>.01)lit+=envDark*cityGlow*vec3(.30,.21,.12)*(.55+.45*smoothstep(400.,1600.,envSpan));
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
        float facing=clamp(-envEye.y,0.,1.);
        float reflectance=.30+.58*pow(1.-facing,5.);
        vec3 dome=envSky*vec3(.90,.97,1.02);
        dome=mix(dome,vec3(dot(dome,vec3(.3,.59,.11))),.38+.30*envWeather.x);
        vec3 body=lit*vec3(.38,.43,.38);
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
    }`}),t=new b2.Group,X2=72,B2=[],M=new Uint32Array((J.cols-1)*(J.rows-1)*6),k=0,f=new b2.BufferAttribute(M,1);for(let R=0;R<J.rows-1;R+=X2)for(let m=0;m<J.cols-1;m+=X2){let n=Math.min(m+X2,J.cols-1),a=Math.min(R+X2,J.rows-1),F2=k,_2=1/0,D2=-1/0;for(let R2=R;R2<=a;R2++)for(let p2=m;p2<=n;p2++){let m2=R2*J.cols+p2;if(_2=Math.min(_2,P[m2]),D2=Math.max(D2,P[m2]),R2===a||p2===n)continue;M[k++]=m2,M[k++]=m2+J.cols,M[k++]=m2+1,M[k++]=m2+J.cols,M[k++]=m2+J.cols+1,M[k++]=m2+1}let z=new b2.BufferGeometry;z.setAttribute("position",Y2),z.setAttribute("normal",e),z.setIndex(f),z.setDrawRange(F2,k-F2),z.boundingBox=new b2.Box3(new b2.Vector3(j+m*O,_2/100,F+R*O),new b2.Vector3(j+n*O,D2/100,F+a*O)),z.boundingSphere=z.boundingBox.getBoundingSphere(new b2.Sphere);let C2=new b2.Mesh(z,C);B2.push(C2),t.add(C2)}let J2=new b2.ShaderMaterial({uniforms:p,defines:{...h,SOLID:1},vertexShader:C.vertexShader,fragmentShader:C.fragmentShader}),Z2=[];for(let R=0;R<J.rows-1;R+=X2)for(let m=0;m<J.cols-1;m+=X2)Z2.push([m,R,Math.min(m+X2,J.cols-1),Math.min(R+X2,J.rows-1)]);r1.then(()=>Q6(Q.image)).then((R)=>{if(!R)return;let m=Z2.map(([a,F2,_2,D2])=>{let z=Math.max(0,Math.floor(a/(J.cols-1)*R.width)-1),C2=Math.min(R.width-1,Math.ceil(_2/(J.cols-1)*R.width)+1),R2=Math.max(0,Math.floor(F2/(J.rows-1)*R.height)-1),p2=Math.min(R.height-1,Math.ceil(D2/(J.rows-1)*R.height)+1);for(let m2=R2>>4;m2<=p2>>4;m2++)for(let o2=z>>4;o2<=C2>>4;o2++)if(!R.full[m2*R.cols+o2])return!1;return!0});if(!m.some(Boolean))return;let n=new b2.Mesh(new b2.BufferGeometry,J2);n.geometry.setAttribute("position",new b2.Float32BufferAttribute(new Float32Array(9),3)),n.geometry.setAttribute("normal",new b2.Float32BufferAttribute(new Float32Array(9),3)),n.frustumCulled=!1,B8(n,()=>{n.geometry.dispose(),B2.forEach((a,F2)=>{if(m[F2])a.material=J2}),V()})}).catch((R)=>console.warn("Ground coverage",R));let o=new b2.BufferGeometry;o.setAttribute("position",Y2),o.setAttribute("normal",e),o.setIndex(f),o.boundingBox=B2.reduce((R,m)=>R.union(m.geometry.boundingBox),new b2.Box3),o.boundingSphere=o.boundingBox.getBoundingSphere(new b2.Sphere);let d=new b2.Mesh(o,C);d.visible=!1,t.add(d);let l=new Map;function E2(R){if(l.has(R))return l.get(R);let m=Math.ceil((J.cols-1)/R),n=Math.ceil((J.rows-1)/R),a=new Uint32Array(m*n*6),F2=0;for(let D2=0;D2<J.rows-1;D2+=R)for(let z=0;z<J.cols-1;z+=R){let C2=Math.min(z+R,J.cols-1),R2=Math.min(D2+R,J.rows-1),p2=D2*J.cols+z,m2=D2*J.cols+C2,o2=R2*J.cols+z,l2=R2*J.cols+C2;a[F2++]=p2,a[F2++]=o2,a[F2++]=m2,a[F2++]=o2,a[F2++]=l2,a[F2++]=m2}let _2=new b2.BufferAttribute(a.subarray(0,F2),1);return l.set(R,_2),_2}return{mesh:t,height:S,info:J,thematic:p,merge(R,m=1){let n=m===!0?2:m||1,a=n>1?E2(n):f;if(o.index!==a)o.setIndex(a);if(d.visible===R)return;d.visible=R;for(let F2 of B2)F2.visible=!R},detail(R,m,n){if(R<0.6&&!b)b=!0,p1(()=>T1($+"lawn-field.webp",{priority:"low"})).then((a)=>{a.format=b2.RedFormat,a.generateMipmaps=!1,a.minFilter=b2.LinearFilter,a.magFilter=b2.LinearFilter,a.needsUpdate=!0,p.lawnField.value=a,p.lawnReady.value=1,V()}).catch(()=>{b=!1});if(R>=0.16||p.sportReady.value||$2)return;if(!J.sportsBounds?.some(([a,F2,_2,D2])=>m.x+n>=a&&m.x-n<=_2&&m.z+n>=F2&&m.z-n<=D2))return;$2=!0,I3("athletics-grain").then((a)=>{p.sportGrain.value=a,p.sportReady.value=1,V()}).catch(()=>{}).finally(()=>{$2=!1})},onChange(R){V=R},set(R,m){if(R==="baseline"&&m===1)A("satellite","sentinel-rgb.webp");if(R==="canopyHeights"&&m)A("chm","canopy.png",!0);if((R==="contours"||R==="districtView")&&m)A("districtTex","districts.png");p[R].value=m}}}async function Q6($){let Z=$?.width,X=$?.height;if(!Z||!X||typeof OffscreenCanvas!=="function")return null;let W=Math.ceil(Z/16),I=Math.ceil(X/16),J=new Uint8Array(W*I).fill(1),G=128,Q=new OffscreenCanvas(Z,G),D=Q.getContext("2d",{willReadFrequently:!0});if(!D)return null;for(let H=0;H<X;H+=G){let N=Math.min(G,X-H);D.clearRect(0,0,Z,G),D.drawImage($,0,H,Z,N,0,0,Z,N);let Y=D.getImageData(0,0,Z,N).data;for(let B=0;B<N;B++){let V=(H+B>>4)*W,U=B*Z*4;for(let A=0;A<Z;A++)if(Y[U+A*4+3]<1)J[V+(A>>4)]=0}await new Promise((B)=>setTimeout(B,0))}return{width:Z,height:X,cols:W,full:J}}import*as X1 from"three";function a0($,Z){let{band:X,stroke:W,crossing:I,polygon:J,guideArrow:G}=Z;for(let Q of $){let P=function(F,_,E){if(!A.has(F))A.set(F,{type:_,points:[]});A.get(F).points.push(E)},j=function(F=new Set){for(let[_,E]of A)if(!F.has(_)){if(E.points.length>=2)W(E.type,E.points);A.delete(_)}},D=Q.sections,H=Q.axis==="x",N=Q.name==="成府路",Y=(F,_)=>H?[F,_]:[_,F],B=(F)=>Q.openings.some(([_,E])=>F>=_&&F<=E),V=(F,_,E)=>{let[O,S,q,Y2,K2]=F;return Y(O,_<0?S+(q-S)*E:Y2+(K2-Y2)*E)};for(let F of Q.links){let _=F.kind==="footway",E=F.kind==="cycleway";Z.link(F.points,_?2.2:E?3.3:F.kind==="service"?4.2:6,_?"#b9b2a2":E?"#93958d":"#777a76",_?2:1)}let U=(F,_)=>Q.shoulderOpenings[F].some(([E,O])=>_>=E&&_<=O),A=new Map;for(let F=0;F<D.length;F++){let K2=function(e,$2,b){Y2.add(e),P(e,$2,b)},[_,E,O,S,q]=D[F];if(F){let[e,$2,b,p,h]=D[F-1],C=(_+e)/2,t=(X2,B2,M,k,f,J2,Z2)=>X(Y(e,X2),Y(e,B2),Y(_,M),Y(_,k),f,J2,Z2);t($2,h,q,E,"#757775",0.09,1);{if(!B(C)&&(p-b>0.45||S-O>0.45))t(b,p,S,O,N?"#b5b2a5":"#9caa82",0.115,N?2:1);if(!H&&!U(1,C)){let X2=(B2)=>B2<135?1.15+0.8*Math.max(0,(B2+460)/595):2.1;t(h,h+X2(e),q+X2(_),q,"#b8ad9c",0.074,2)}else if(N)for(let X2 of[-1,1]){if(U(X2<0?0:1,C))continue;let B2=X2<0?$2:h,M=X2<0?E:q;t(B2,B2+X2*1.5,M+X2*1.5,M,"#a4a58a",0.092,1),t(B2+X2*1.5,B2+X2*4.7,M+X2*4.7,M+X2*1.5,"#999a93",0.087,1)}}}if(B(_)){j();continue}let Y2=new Set;if(S-O<0.45)K2("center","opposing",Y(_,(S+O)/2));for(let e of[-1,1]){let $2=e<0?E:q;if(!U(e<0?0:1,_))K2("edge"+e,"edge",Y(_,$2-e*0.28));if(Q.dividedRuns.some(([p,h,C])=>p===e&&_>=h&&_<=C)){let p=Q.dividedLanes;for(let h=1;h<p;h++)K2(e+"lane"+h,"lane",V(D[F],e,h/p))}else if(H)K2("cycle"+e,"edge",Y(_,$2-e*2.65));if(F%22===12){let p=(H?1:-1)*e;G(V(D[F],e,0.5),H?[p,0]:[0,p])}}j(Y2)}j();for(let F of Q.crossingStations){let _=D.findIndex((K2)=>K2[0]>=F);if(_<=0)continue;let E=D[_-1],O=D[_],S=(F-E[0])/(O[0]-E[0]),q=(K2)=>E[K2]+S*(O[K2]-E[K2]),Y2=q(3)-q(2)>1?[[q(1),q(2)],[q(3),q(4)]]:[[q(1),q(4)]];for(let[K2,e]of Y2)I([Y(F,K2+0.25),Y(F,e-0.25)],4);for(let K2 of[-1,1]){let e=(H?1:-1)*K2,$2=F-e*4.1,b=K2<0?q(1):q(3),p=K2<0?q(2):q(4);W("stop",[Y($2,b+0.25),Y($2,p-0.25)])}}if(!H){let F=D.find((q)=>q[0]>=144),_=D.find((q)=>q[0]>=168),E=(F[2]+F[3])/2,O=(_[2]+_[3])/2,S=(q)=>Y(F[0]+(_[0]-F[0])*q,E+(O-E)*q);for(let q=1;q<11;q++){let Y2=q/11,[K2,e]=S(Y2),$2=Y2*1.75;J([[K2-$2,e+0.85],[K2+$2,e-0.85],[K2+$2,e-0.55],[K2-$2,e+1.15]],"#e2decd",0.158)}}}}function t0($,Z){let{stroke:X,polygon:W,profile:I,atDistance:J,flat:G,quad:Q,beam:D}=Z;for(let H of $.edges)X("seam",H);for(let H of $.observedEdges)X("curbJoint",H);for(let H of $.parking)W(H.ring,"#96948b",0.074);for(let H of $.bikes)W(H.ring,"#b2aa9b",0.074);for(let H of $.parking)for(let N of H.rows)X("parking",N);for(let H of $.bikes)for(let[N,Y]of H.rows){let B=G(...N,0.73),V=G(...Y,0.73);D(G(...N,0.07),B,0.052,"#827e72"),D(B,V,0.052,"#a29e92"),D(V,G(...Y,0.07),0.052,"#827e72")}for(let H of $.stairs){let N=I(H.points,1.25),Y=N.at(-1).d,B=H.count||Math.max(2,Math.round(Y/0.43)),V=(P,j)=>[-1,1].map((F)=>G(P.x+F*P.nx*H.width/2,P.z+F*P.nz*H.width/2,j)),U=V(N[0],0.085),A;for(let P=1;P<=B;P++){let j=V(J(N,P*Y/B),0.085),F=Math.max(...[...U,...j].map((E)=>E[1])),_=([E,,O],S)=>[E,S,O];if(Q(_(U[0],F),_(U[1],F),_(j[1],F),_(j[0],F),P%2?"#b1aa97":"#b9b19e"),A!==void 0)Q(_(U[0],A),_(U[1],A),_(U[1],F),_(U[0],F),"#948d7c");A=F,U=j}}for(let H of $.fixtures){let[N,Y]=H.p;if(H.type==="bollard"){D(G(N,Y,0.04),G(N,Y,0.85),0.18,"#787971");continue}let[B,V]=H.dir,U=(A,P,j)=>G(N+A*B-P*V,Y+A*V+P*B,j);if(D(U(-1.4,0,0),U(-1.4,0,2.4),0.08,"#827f73"),D(U(-1.4,0,1.8),U(-1.4,0,2.35),0.34,"#78968c"),H.bench)D(U(-0.8,0,0.48),U(0.8,0,0.48),0.31,"#928978");if(H.shelter){for(let A of[-1.6,1.6])D(U(A,0.5,0),U(A,0.5,2.35),0.09,"#83887f");Q(U(-2,-0.8,2.38),U(2,-0.8,2.38),U(2,0.8,2.48),U(-2,0.8,2.48),"#9caca6")}}}var _3={lane:{width:0.15,pattern:[6,9]},approach:{width:0.15},edge:{width:0.2},stop:{width:0.4},opposing:{width:0.15,color:"#d5be78"},parking:{width:0.11,color:"#dfddd1"},seam:{width:0.11,color:"#888980",lift:0.048},curbJoint:{width:0.15,color:"#aba99a",lift:0.063},crosswalk:{bar:0.4,gap:0.6,depth:5}};function e0($,Z,X=_3.crosswalk.depth,W){let{bar:I,gap:J}=_3.crosswalk,G=$.at(-1).d,Q=Math.floor((G+J)/(I+J)),D=(G-(Q-1)*(I+J))/2,H=[];for(let N=0;N<Q;N++){let Y=Z($,D+N*(I+J)),[B,V]=W||[Y.nx,Y.nz],U=X/(2*Math.hypot(B,V));H.push([[-1,1].map((A)=>[Y.x+A*B*U,Y.z+A*V*U]),I])}return H}var B6={through:[[-0.045,-0.5],[0.045,-0.5],[0.045,0.15],[0.155,0.06],[0,0.5],[-0.155,0.06],[-0.045,0.15]],left:[[-0.045,-0.5],[0.045,-0.5],[0.045,-0.05],[0.16,0.09],[0.16,-0.02],[0.34,0.24],[0.14,0.36],[0.15,0.25],[-0.045,0.04]]};function u3({center:$,direction:Z,length:X,movement:W}){let I=Math.hypot(...Z),J=Z[0]/I,G=Z[1]/I;return B6[W].map(([Q,D])=>[$[0]+X*(D*J+Q*G),$[1]+X*(D*G-Q*J)])}var P8="#eee9d9",F3="#c7c6b6",p3=new Map;function m1($){if(!p3.has($))p3.set($,[1,3,5].map((Z)=>parseInt($.slice(Z,Z+2),16)/255));return p3.get($)}var $7="#6b6d6a",N6="#999791";async function J7(){let $=h8("art/environment/city-first.webp"),[Z,X,W]=await Promise.all([W1("art/3d/surfaces.json",{fetcher:S1}),W1("data/zhongguancun-avenue.json",{fetcher:S1}),p1((G)=>T1($||"art/environment/city-preview.webp?v=16200",G?{cache:"reload"}:void 0))]);W.anisotropy=4,L2.envCityMap.value=W,W.userData.standIn=Boolean($);let I=(G)=>W1(G,{read:"blob"}).then((Q)=>new Response(Q.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),J=r1.then(()=>Promise.all([I("art/3d/paving.bin.gz"),I("art/3d/bridge-decks.bin.gz")])).then(([G,Q])=>({packed:G,deckBuffer:Q}));return{data:Z,avenue:X,context:W,heavy:J}}function Z7($,Z,X,W,{data:I,avenue:J,context:G,heavy:Q}){let D=G,{height:H}=Z,N=new X1.Group,Y=new X1.Group,B=new X1.Group,V=new Map;$.add(N,Y),B.visible=!1,N.add(B);let[U,A,P,j]=D8,F=new X1.PlaneGeometry(P-U,j-A,180,150);F.rotateX(-Math.PI/2),F.translate((P+U)/2,0,(A+j)/2);let _=F.attributes.position;for(let h=0;h<_.count;h++)_.setY(h,W(_.getX(h),_.getZ(h))-0.7);let E=new X1.ShaderMaterial({uniforms:Z.thematic,depthWrite:!1,vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`${R1}
      uniform bool roads,waterMask;varying vec3 p;
      void main(){vec3 c=citySample(p);
        vec3 ink=sceneLight(cityInk(c,roads),p,vec3(0.,1.,0.),.35,.5,0.);
        gl_FragColor=vec4(mix(envHaze,ink,c.b),waterMask?.97:1.);}`}),O=new X1.Mesh(F,E);O.renderOrder=-2,$.add(O);let S=!1,q=0;if(D.userData.standIn)R8.then(()=>p1(()=>T1("art/environment/city-preview.webp?v=16200"))).then((h)=>{if(h.anisotropy=4,L2.envCityMap.value===D)L2.envCityMap.value=h,X();D.dispose(),D=h},(h)=>console.warn("City map",h));function Y2(h){let C=J1().textureSize>=1024?6:3;if(S||h>C||Date.now()<q)return;S=!0,J3.then(()=>T1("art/environment/city-roads.webp?v=16200",{priority:"low"})).then((t)=>{t.anisotropy=4,L2.envCityMap.value=t,D.dispose(),X()},()=>{S=!1,q=Date.now()+30000})}let K2=[],e=!1,b={data:I,roads:N,sports:Y,outer:O,guide:B,detail:Y2,setWide:(h)=>{e=h;for(let C of K2)C.setWide(h)}};Promise.all([Q,F8()]).then(([h])=>p(h)).catch((h)=>console.error("Campus surfaces",h));function p({packed:h,deckBuffer:C}){function t(T,w,c,v,r,N2=0){let G2=T.id+":"+Math.floor(w[0]/175)+","+Math.floor(w[2]/175),M2=V.get(G2);if(!M2)M2={group:T,p:[],c:[],k:[]},V.set(G2,M2);M2.p.push(...w,...c,...v),M2.c.push(...r,...r,...r),M2.k.push(N2,N2,N2)}function X2(T,w,c){return[T,H(T,w)+c,w]}function B2(T,w,c,v,r,N2,G2=0){t(T,w,c,v,N2,G2),t(T,w,v,r,N2,G2)}let M=new X1.ShaderMaterial({side:X1.DoubleSide,uniforms:Z.thematic,vertexShader:`
    attribute vec3 tint;attribute float surface;varying vec3 ink,p;varying float k;
    void main(){p=position;ink=tint;k=surface;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:`
    ${R1}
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
    }`});function k(T,w=2.4){let c=[],v=0;for(let r=1;r<T.length;r++){let[N2,G2]=T[r-1],[M2,I2]=T[r],q2=M2-N2,Q2=I2-G2,P2=Math.hypot(q2,Q2);if(P2<0.003)continue;let O2=Math.ceil(P2/w);for(let S2=0;S2<O2;S2++)c.push([N2+q2*S2/O2,G2+Q2*S2/O2,v+P2*S2/O2]);v+=P2}if(v)c.push([...T.at(-1),v]);return c.map(([r,N2,G2],M2)=>{let I2=c[Math.max(0,M2-1)],q2=c[Math.min(c.length-1,M2+1)],Q2=q2[0]-I2[0],P2=q2[1]-I2[1],O2=Math.hypot(Q2,P2)||1;return{x:r,z:N2,d:G2,nx:-P2/O2,nz:Q2/O2}})}function f(T,w,c){let v=T.x+w*T.nx,r=T.z+w*T.nz;return[v,c===null?H(v,r):c,r]}function J2(T,w,c){let v={};for(let r of["x","z","nx","nz","d"])v[r]=T[r]+(w[r]-T[r])*c;return v}function Z2(T,w,c,v,r,N2,G2=0,M2=null){let I2=m1(r);for(let q2=1;q2<w.length;q2++){let Q2=w[q2-1],P2=w[q2];if(P2.d<=Q2.d)continue;for(let O2=Q2.d;O2<P2.d-0.00001;){let S2=M2?M2[0]+M2[1]:1,x=O2-Math.floor((O2+0.0000001)/S2)*S2,V2=!M2||x<M2[0]-0.0000001,v2=M2?Math.min(P2.d,O2-x+(V2?M2[0]:S2)):P2.d;if(V2){let y2=J2(Q2,P2,(O2-Q2.d)/(P2.d-Q2.d)),c2=J2(Q2,P2,(v2-Q2.d)/(P2.d-Q2.d)),e2=[[y2,-1],[y2,1],[c2,1],[c2,-1]].map(([j2,B1])=>{let x2=f(j2,c+B1*v/2,null);return x2[1]+=N2,x2});B2(T,...e2,I2,G2)}O2=v2}}}function o(T,w,c,v,r){let N2=new X1.Vector3(...w),G2=new X1.Vector3(...c),M2=G2.clone().sub(N2).normalize(),I2=new X1.Vector3().crossVectors(M2,Math.abs(M2.y)>0.9?new X1.Vector3(1,0,0):new X1.Vector3(0,1,0)).normalize().multiplyScalar(v/2),q2=new X1.Vector3().crossVectors(M2,I2).normalize().multiplyScalar(v/2),Q2=(x)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([V2,v2])=>x.clone().addScaledVector(I2,V2).addScaledVector(q2,v2).toArray()),P2=Q2(N2),O2=Q2(G2),S2=m1(r);for(let x=0;x<4;x++)B2(T,P2[x],P2[(x+1)%4],O2[(x+1)%4],O2[x],S2);B2(T,...O2,S2)}let d=new DataView(h);for(let T=0;T<d.byteLength;T+=14){let w=d.getUint16(T+12,!0),c=[0,4,8].map((v)=>X2(d.getInt16(T+v,!0)/16,d.getInt16(T+v+2,!0)/16,0.032));t(N,...c,m1(w===1?$7:w===4?"#a09b90":N6),w)}let l=new DataView(C);for(let T=0;T<l.byteLength;T+=40){if(l.getUint8(T+39))continue;let w=[0,12,24].map((c)=>[0,4,8].map((v)=>l.getFloat32(T+c+v,!0)));t(N,...w,[36,37,38].map((c)=>l.getUint8(T+c)/255))}function E2(T,w){let c=1;while(c<T.length-1&&T[c].d<w)c++;let v=T[c-1],r=T[c];return J2(v,r,X1.MathUtils.clamp((w-v.d)/(r.d-v.d),0,1))}function R(T,w,c=0){let v=_3[T];Z2(N,w,c,v.width,v.color||P8,v.lift??0.158,0,v.pattern)}function m(T,w,c){for(let[v,r]of e0(k(T,1),E2,w,c))Z2(N,k(v,1),0,r,"#dedbcc",0.162)}function n(T,w,c){let v=X1.ShapeUtils.triangulateShape(T.map(([r,N2])=>new X1.Vector2(r,N2)),[]);for(let r of v)t(N,...r.map((N2)=>X2(...T[N2],c)),m1(w))}let a=J.sections,F2=(T)=>J.openings.some(([w,c])=>T>=w&&T<=c);function _2(T,w,c){return X2(T,w,c)}function D2(T,w){if(w<a[0][0]||w>a.at(-1)[0])return!1;let c=Math.min(a.length-1,Math.round((w-a[0][0])/2));return T>=a[c][1]-0.45&&T<=a[c][3]+0.45}function z(T,w){let c=T.findIndex((G2)=>G2[0]>=w);if(c<=0)return c===0?T[0]:T.at(-1);let v=T[c-1],r=T[c],N2=(w-v[0])/(r[0]-v[0]);return v.map((G2,M2)=>G2+(r[M2]-G2)*N2)}let C2=J.junction.verges;for(let T=1;T<a.length;T++){let[w,c,,v]=a[T-1],[r,N2,,G2]=a[T];if(w<C2[0][0]||r>C2.at(-1)[0]||F2((w+r)/2))continue;let[,M2,I2]=z(C2,w),[,q2,Q2]=z(C2,r);for(let[P2,O2,S2,x]of[[M2,c,N2,q2],[v,I2,Q2,G2]])B2(N,X2(P2,w,0.052),X2(O2,w,0.052),X2(S2,r,0.052),X2(x,r,0.052),m1("#9a958b"),2)}for(let T of J.sides){let w=k(T.points,1.7),c=T.kind==="footway",v=T.kind==="cycleway";Z2(N,w,0,c?2.45:v?3.1:4.4,c?"#9c968c":v?"#878883":$7,0.067,c?2:1)}for(let T=1;T<a.length;T++){let[w,c,v,r]=a[T-1],[N2,G2,M2,I2]=a[T],q2=(Q2,P2,O2,S2,x,V2,v2)=>{let y2=Math.max(1,Math.ceil(Math.max(Math.abs(P2-Q2),Math.abs(O2-S2))/2));for(let c2=0;c2<y2;c2++){let e2=c2/y2,j2=(c2+1)/y2;B2(N,_2(Q2+(P2-Q2)*e2,w,x),_2(Q2+(P2-Q2)*j2,w,x),_2(S2+(O2-S2)*j2,N2,x),_2(S2+(O2-S2)*e2,N2,x),m1(V2),v2)}};if(q2(c,v,M2,G2,0.09,"#767875",1),q2(v,r,I2,M2,0.09,"#777975",1),!F2((w+N2)/2))q2(v-0.22,v+0.22,M2+0.22,M2-0.22,0.16,"#c2baa1",0),q2(c-0.16,c+0.1,G2+0.1,G2-0.16,0.12,"#a8a596",0),q2(r-0.1,r+0.16,I2+0.16,I2-0.1,0.12,"#a8a596",0);if(T%28===0&&!F2(w))for(let[Q2,P2]of[[(c+v)/2,1],[(v+r)/2,-1]]){let O2=(x,V2)=>X2(Q2+V2,w+P2*x,0.18),S2=m1("#afd6d9");B2(B,O2(-1.9,-0.18),O2(-1.9,0.18),O2(0.3,0.18),O2(0.3,-0.18),S2),t(B,O2(0.3,-0.72),O2(0.3,0.72),O2(2,0),S2)}}for(let T of J.markings)if(T.type==="crosswalk")m(T.points,T.depth,T.axis);else if(T.type==="arrow")n(u3(T),P8,0.16);else R(T.type,k(T.points,1.4));let R2={profile:k,atDistance:E2,flat:X2,crossing:m,polygon:n,link:(T,w,c,v)=>Z2(N,k(T,1.8),0,w,c,0.068,v),stroke:(T,w)=>R(T,k(w,1.4)),beam:(T,w,c,v)=>o(N,T,w,c,v),quad:(T,w,c,v,r)=>B2(N,T,w,c,v,m1(r)),band:(T,w,c,v,r,N2,G2)=>{let M2=Math.max(1,Math.ceil(Math.max(Math.hypot(w[0]-T[0],w[1]-T[1]),Math.hypot(c[0]-v[0],c[1]-v[1]))/2)),I2=(q2,Q2,P2)=>X2(q2[0]+(Q2[0]-q2[0])*P2/M2,q2[1]+(Q2[1]-q2[1])*P2/M2,N2);for(let q2=0;q2<M2;q2++)B2(N,I2(T,w,q2),I2(T,w,q2+1),I2(v,c,q2+1),I2(v,c,q2),m1(r),G2)},guideArrow:(T,w)=>{let c=u3({center:T,direction:w,length:3.6,movement:"through"}),v=X1.ShapeUtils.triangulateShape(c.map(([r,N2])=>new X1.Vector2(r,N2)),[]);for(let r of v)t(B,...r.map((N2)=>X2(...c[N2],0.18)),m1("#afd6d9"))}};a0(I.citySections,R2),t0(I.campusStreets,R2);function p2(T,w){return I.citySections.some((c)=>{let[v,r]=c.axis==="x"?[T,w]:[w,T];if(v<c.sections[0][0]||v>c.sections.at(-1)[0])return!1;let[,N2,,,G2]=z(c.sections,v);return r>=N2-1&&r<=G2+1&&c.crossingStations.some((M2)=>Math.abs(M2-v)<9)})}for(let{p:T,axis:w,width:c}of I.crossings){let[v,r]=T,[N2,G2]=w,M2=-G2,I2=N2;if(D2(v,r)||p2(v,r))continue;m([[v-M2*c/2,r-I2*c/2],[v+M2*c/2,r+I2*c/2]],3.3)}for(let T of I.imagePaint.filter((w)=>!D2(...w.points[0])))Z2(N,k(T.points),0,T.width,T.color,0.121);for(let[,T]of I.curbs){let w=k(T,1);for(let c=1;c<w.length;c++){let v=w[c-1],r=w[c];o(N,[v.x,H(v.x,v.z)+0.12,v.z],[r.x,H(r.x,r.z)+0.12,r.z],0.145,"#bab6a6")}}let m2=[];for(let{p:T,axis:w,width:c}of I.signals){if(m2.some((q2)=>Math.hypot(q2[0]-T[0],q2[1]-T[1])<9))continue;m2.push(T);let[v,r]=w,N2=T[1]+v*(c/2+0.8),G2=T[0]-r*(c/2+0.8);if(D2(...T)){let[,q2,,Q2]=z(a,N2);G2=r>0?q2-0.7:Q2+0.7}let M2=H(G2,N2);o(N,[G2,M2,N2],[G2,M2+4.5,N2],0.14,F3);let I2=[G2+r*2.8,M2+4.35,N2-v*2.8];o(N,[G2,M2+4.35,N2],I2,0.13,F3),o(N,[I2[0],I2[1]-0.72,I2[2]],I2,0.3,"#404845");for(let q2=0;q2<3;q2++){let Q2=[I2[0]-v*0.17,I2[1]-0.13-0.23*q2,I2[2]-r*0.17];o(N,Q2,[Q2[0]-v*0.05,Q2[1],Q2[2]-r*0.05],0.13,["#ad7465","#a79764","#688b75"][q2])}}let o2=new Map,l2=(T)=>T.join(",");for(let T of I.bridges.filter((w)=>w.part==="span")){let w=Math.max(...T.points.map(([c,v])=>H(c,v)))+5.15;for(let c of T.points)o2.set(l2(c),w)}for(let T of I.bridges){let w=T.part==="stairs",c=T.points,v=k(c,w?0.38:1.4);if(!v.length)continue;let r=v.at(-1).d,N2=o2.get(l2(c[0]))??H(...c[0])+5.15,G2=H(...c.at(-1))+0.1,M2=Math.max(1,Math.round((N2-G2)/0.155)),I2=(Q2)=>w?N2+(G2-N2)*Math.round(Q2/r*M2)/M2:N2,q2=-10;for(let Q2=0;Q2<v.length;Q2++){let P2=v[Q2],O2=I2(P2.d);if(Q2){let S2=v[Q2-1],x=I2(S2.d),V2=m1("#aea99b"),v2=T.width/2,y2=f(S2,-v2,x),c2=f(S2,v2,x),e2=f(P2,v2,x),j2=f(P2,-v2,x);if(B2(N,y2,c2,e2,j2,V2),w&&x!==O2)B2(N,j2,e2,f(P2,v2,O2),f(P2,-v2,O2),m1("#877f70"));for(let B1 of[-1,1]){let x2=B1*v2;B2(N,f(S2,x2,x),f(P2,x2,x),f(P2,x2,O2-0.38),f(S2,x2,x-0.38),m1("#837d70"));for(let M1 of[0.52,1.08])o(N,f(S2,x2,x+M1),f(P2,x2,O2+M1),0.078,F3)}}if(P2.d-q2>=2.05||Q2===v.length-1){for(let S2 of[-1,1])o(N,f(P2,S2*T.width/2,O2),f(P2,S2*T.width/2,O2+1.08),0.086,F3);q2=P2.d}}if(!w)for(let Q2 of[v[0],v.at(-1)])o(N,[Q2.x,H(Q2.x,Q2.z),Q2.z],[Q2.x,N2-0.38,Q2.z],0.6,"#959184")}for(let[T,w]of I.sportsPaint)Z2(Y,k(w,1.65),0,T,P8,0.082);for(let[T,w,c,v]of I.goals){let r=H((T[0]+w[0])/2,(T[1]+w[1])/2)+0.055,N2=(G2,M2,I2=0)=>[G2[0]-c[0]*I2,r+M2,G2[1]-c[1]*I2];for(let G2 of[T,w])o(Y,N2(G2,0),N2(G2,v),0.1,P8),o(Y,N2(G2,v),N2(G2,v*0.77,1.1),0.07,P8),o(Y,N2(G2,v*0.77,1.1),N2(G2,0,1.5),0.07,P8);o(Y,N2(T,v),N2(w,v),0.1,P8),o(Y,N2(T,v*0.77,1.1),N2(w,v*0.77,1.1),0.07,P8)}let K1=new Map;for(let T of V.values()){if(!K1.has(T.group))K1.set(T.group,[]);K1.get(T.group).push({position:T.p,tint:T.c,surface:T.k})}for(let[T,w]of K1)K2.push(U3(T,M,w,{position:3,tint:3,surface:1}));for(let T of K2)T.setWide(e);V.clear(),X()}return b}import*as p8 from"three";function K7($,Z,X,W,I,J,G){let Q=window.CAMPUS,D=[],H=new p8.Vector3,N=null;function Y(C){if(!G||C.button>0)return;N={id:C.currentTarget.dataset.id,x:C.clientX,y:C.clientY,pointer:C.pointerId},G.dispatchEvent(new PointerEvent("pointerdown",C)),C.preventDefault()}addEventListener("pointerup",(C)=>{if(!N||C.pointerId!==N.pointer)return;let{id:t,x:X2,y:B2}=N;if(N=null,t&&Math.hypot(C.clientX-X2,C.clientY-B2)<6)setTimeout(()=>I(t))},!0),addEventListener("pointercancel",()=>{N=null});let B=["园区","水系","自然景观","出入口","文物景点","道路交通","建筑","体育园林","公共设施","机构","生活服务"];function V(C){let t=Z.get(C.id);if(t){let B2=C.campus==="thu"&&C.point;return new p8.Vector3(B2?B2[0]:t.origin[0],t.bounds[4]+1.3,B2?B2[1]:t.origin[2])}let X2=C.point;if(!X2){let B2=(C.x-Q.screenOrigin[0])/2.1213203436,M=(C.y-Q.screenOrigin[1])/1.0606601718;X2=[(B2+M)/2,(M-B2)/2]}return new p8.Vector3(X2[0],W.height(...X2)+0.5,X2[1])}let U={"heritage/bell-pavilion":null,"way/272349094":"石舫","precinct/531":"湖心岛","heritage/temple-gate":"花神庙","node/9706378262":null,"way/272353675":null,"node/8134204428":null,"node/6362765128":null,"node/2773008893":null,"node/2773008902":null,"node/14285776653":null,"node/4754165059":null,"heritage/lake-flat-bridge":"湖心岛桥","node/941370303":null,"way/80716156":null,"node/2354348604":"水木清华","node/9756407865":"荷塘月色亭","node/7988878983":null,"node/7988927186":null,"node/2354019862":null,"node/2354348603":null,"way/856849934":null},A=Object.fromEntries(Object.entries(U).filter(([,C])=>C)),P=new Map;for(let C of $.values()){let t=V(C);if(!Number.isFinite(t.x)||!Number.isFinite(t.z))continue;let X2=B.indexOf(C.district);P.set(C.id,{id:C.id,name:C.name,short:A[C.id],district:C.district,pt:t,rank:X.has(C.id)||C.major?-1:X2<0?6:X2,known:!["未命名","待核","未核名","地图单体"].some((B2)=>C.name.includes(B2)),source:C.source,title:[C.name,...C.aliases||[]].join(" · ")})}let j=new Map,F=new Map,_=(C,t)=>Math.floor(C/30)+","+Math.floor(t/30);for(let C of P.values()){let t=_(C.pt.x,C.pt.z);if(!F.has(t))F.set(t,[]);F.get(t).push(C)}for(let C of P.values()){let t=Math.floor(C.pt.x/30),X2=Math.floor(C.pt.z/30);for(let B2=-1;B2<=1;B2++)for(let M=-1;M<=1;M++)for(let k of F.get(t+B2+","+(X2+M))||[]){if(k===C||C.name.length<2||k.name.length<2||!(C.name.includes(k.name)||k.name.includes(C.name)))continue;if((C.pt.x-k.pt.x)**2+(C.pt.z-k.pt.z)**2>900)continue;if(!j.has(C.id))j.set(C.id,[]);j.get(C.id).push(k.id)}}let E=[["relation/21716245"],["way/33457842"],["way/240825562"],["way/79699845","主楼"],["relation/3249649","北大图书馆"],["way/993282841"],["way/188711087"],["way/83805067"],["way/226703926","北大西门"],["way/1369111543"],["node/2748949454","北大东门"],["relation/1260420","荷塘"],["node/380722026","北大南门"],["node/1363454895"],["way/240832216","办公楼"],["way/1382339978","紫荆公寓"],["way/226703004"],["way/659826161"],["way/33457546","邱德拔"],["way/158112141"],["relation/20442151"],["relation/20779765","清华图书馆"],["way/240832226"],["way/83799756"],["way/531129099"],["node/7959888855","清华南门"],["way/444991872","理教"],["way/659826163"]],O=[...P.values()].sort((C,t)=>C.rank-t.rank),S=E.map(([C,t])=>P.has(C)?{...P.get(C),name:t||P.get(C).name,priority:!0}:null).filter(Boolean),q=new Set(S.map((C)=>C.id)),Y2=O.filter((C)=>$.get(C.id)?.major&&!q.has(C.id)),K2=420,e={"文物景点":0,"清华地点":0,"自然景观":0,"水系":0.1,"园区":0.3,"出入口":0.3,"体育园林":0.5,"建筑":0.7,"清华建筑":0.7},$2=[...P.values()].filter((C)=>C.known&&((C.id in U)||(C.district in e))&&!q.has(C.id)&&C.name.length>=2&&C.name.length<=12).map((C)=>({...C,weight:C.id in U?-1:/[柏松槐柳杨榆]$|银杏|古树/.test(C.name)?0.8:e[C.district]})),b=W.info.labels.map(([C,t,X2])=>({pt:new p8.Vector3(C,X2-W.info.datum+0.12,t),n:X2,name:X2+" m"})),p=W.info.laser.map(([C,t,X2,B2,M,k,f])=>({pt:new p8.Vector3(C,W.height(C,t)+0.3,t),name:X2.toFixed(2)+" m · "+B2,title:M+" · "+k+" · "+f}));function h(C,t,X2,B2,M){let{clientWidth:k,clientHeight:f}=t,J2=M.density==="major",Z2=[],o=new Set,d=new Set,l=0,E2=k<600?12:28,R=k<600?42:55;function m(z,C2,R2=!1){if(!z)return;if(H.copy(z.pt),M.flat&&C2==="name")H.y=W.height(H.x,H.z)+0.5;if(H.project(C),H.z<-1||H.z>1||Math.abs(H.x)>1||H.y<-1||!R2&&H.y>1)return;let p2=C2==="minor";if(p2)C2="name";let m2=(H.x+1)*k/2,o2=R2?Math.max(40,(1-H.y)*f/2):(1-H.y)*f/2,l2=(z.name.length*(p2?10.5:C2==="name"||C2==="zone"?12:6.5)+(p2?12:16))/2;if(m2<l2||m2>k-l2||o2<23||o2>f-8)return;if(!R2&&J2&&C2==="name"&&(o2<Math.min(80,f*0.16)||o2>f-Math.min(95,f*0.12)))return;let K1=p2?6:J2?E2:4,T=p2?26:J2?R:25;if(!R2&&(o.has(z.name)||j.get(z.id)?.some((G2)=>d.has(G2))||Z2.some(([G2,M2,I2])=>Math.abs(G2-m2)<I2+l2+K1&&Math.abs(M2-o2)<T)))return;let w=D[l];if(!w)w=document.createElement("button"),w.type="button",w.onpointerdown=Y,w.onclick=(G2)=>{if((!G||G2.detail===0)&&w.dataset.id)I(w.dataset.id)},D.push(w),J.append(w);if(l++,w.hidden)w.hidden=!1;let c=C2==="name"?"marker"+(z.id===B2?" selected":p2?" minor":""):"height-label "+C2;if(w.className!==c)w.className=c;if(w.textContent!==z.name)w.textContent=z.name;let v=z.title||z.name,r=z.id||"",N2=C2==="name"?0:-1;if(w.title!==v)w.title=v;if(w.dataset.id!==r)w.dataset.id=r;if(w.tabIndex!==N2)w.tabIndex=N2;if(w.style.translate=Math.round(m2)+"px "+Math.round(o2)+"px",Z2.push([m2,o2,l2]),C2==="name"){if(o.add(z.name),z.id)d.add(z.id)}}let n=M.density!=="none";if(n&&M.zones)for(let z of M.zones)m(z,"zone");if(n){let z=P.get(B2),C2=M.focusPin?.id===B2?M.focusPin.pt:null,R2=z&&M.top?.(B2);m(z&&C2?{...z,pt:C2}:z&&R2>z.pt.y-1.3?{...z,pt:z.pt.clone().setY(R2+1.3)}:z,"name",!0)}if(M.laser)for(let z of p)m(z,"laser");if(M.contours){for(let z of b)if(z.n%M.interval===0)m(z,"contour")}let a=Z.get(B2)?.bounds||$.get(B2)?.bounds,F2=a?(z)=>z.x>a[0]-4&&z.x<a[3]+4&&z.z>a[2]-4&&z.z<a[5]+4:()=>!1,_2=O;if(M.density==="major"){for(let z of Y2)H.copy(z.pt).project(C),z.distance=H.x**2+H.y**2;_2=[...S,...Y2.sort((z,C2)=>z.distance-C2.distance)]}let D2=Math.max(4,Math.min(10,Math.round(k*f/60000)+1));if(n)for(let z of _2){if(M.density==="major"&&o.size>=D2)break;if(!z.known||z.id===B2||F2(z.pt)||!z.priority&&(X2>680&&z.rank>4||X2>350&&z.rank>7))continue;m(z,"name")}if(n&&M.density==="major"&&X2<K2){let z=X2*1.3,C2=M.center?.x??0,R2=M.center?.z??0,p2=[];for(let l2 of $2){if(X2>260&&l2.weight>0.3||Math.abs(l2.pt.x-C2)>z||Math.abs(l2.pt.z-R2)>z||d.has(l2.id)||l2.id===B2||F2(l2.pt))continue;if(H.copy(l2.pt).project(C),Math.abs(H.x)>0.92||Math.abs(H.y)>0.92)continue;p2.push([l2.weight+Math.hypot(H.x,H.y*0.8),l2])}p2.sort((l2,K1)=>l2[0]-K1[0]);let m2=k<600?5:9,o2=0;for(let[,l2]of p2){if(o2>=m2)break;let K1=l;if(m(l2.short?{...l2,name:l2.short}:l2,"minor"),l>K1)o2++}}for(let z=l;z<D.length;z++)if(!D[z].hidden)D[z].hidden=!0}return{render:h,anchor:V}}import{Controls as H6,MOUSE as c8,Quaternion as X7,Spherical as Y7,TOUCH as m8,Vector2 as a1,Vector3 as N8,Plane as W6,Ray as V6,MathUtils as D6}from"three";var Q7={type:"change"},c3={type:"start"},N7={type:"end"},P3=new V6,B7=new W6,U6=Math.cos(70*D6.DEG2RAD),F1=new N8,v1=2*Math.PI,Y1={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},m3=0.000001;class d3 extends H6{constructor($,Z=null){super($,Z);if(this.state=Y1.NONE,this.enabled=!0,this.target=new N8,this.cursor=new N8,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:c8.ROTATE,MIDDLE:c8.DOLLY,RIGHT:c8.PAN},this.touches={ONE:m8.ROTATE,TWO:m8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N8,this._lastQuaternion=new X7,this._lastTargetPosition=new N8,this._quat=new X7().setFromUnitVectors($.up,new N8(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Y7,this._sphericalDelta=new Y7,this._scale=1,this._panOffset=new N8,this._rotateStart=new a1,this._rotateEnd=new a1,this._rotateDelta=new a1,this._panStart=new a1,this._panEnd=new a1,this._panDelta=new a1,this._dollyStart=new a1,this._dollyEnd=new a1,this._dollyDelta=new a1,this._dollyDirection=new N8,this._mouse=new a1,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M6.bind(this),this._onPointerDown=G6.bind(this),this._onPointerUp=I6.bind(this),this._onContextMenu=L6.bind(this),this._onMouseWheel=P6.bind(this),this._onKeyDown=A6.bind(this),this._onTouchStart=E6.bind(this),this._onTouchMove=O6.bind(this),this._onMouseDown=_6.bind(this),this._onMouseMove=F6.bind(this),this._interceptControlDown=C6.bind(this),this._interceptControlUp=R6.bind(this),this.domElement!==null)this.connect();this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents($){$.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=$}stopListenToKeyEvents(){if(this._domElementKeyEvents!==null)this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Q7),this.update(),this.state=Y1.NONE}update($=null){let Z=this.object.position;if(F1.copy(Z).sub(this.target),F1.applyQuaternion(this._quat),this._spherical.setFromVector3(F1),this.autoRotate&&this.state===Y1.NONE)this._rotateLeft(this._getAutoRotationAngle($));if(this.enableDamping)this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor;else this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi;let X=this.minAzimuthAngle,W=this.maxAzimuthAngle;if(isFinite(X)&&isFinite(W)){if(X<-Math.PI)X+=v1;else if(X>Math.PI)X-=v1;if(W<-Math.PI)W+=v1;else if(W>Math.PI)W-=v1;if(X<=W)this._spherical.theta=Math.max(X,Math.min(W,this._spherical.theta));else this._spherical.theta=this._spherical.theta>(X+W)/2?Math.max(X,this._spherical.theta):Math.min(W,this._spherical.theta)}if(this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0)this.target.addScaledVector(this._panOffset,this.dampingFactor);else this.target.add(this._panOffset);this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let I=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let J=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),I=J!=this._spherical.radius}if(F1.setFromSpherical(this._spherical),F1.applyQuaternion(this._quatInverse),Z.copy(this.target).add(F1),this.object.lookAt(this.target),this.enableDamping===!0)this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor);else this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0);if(this.zoomToCursor&&this._performCursorZoom){let J=null;if(this.object.isPerspectiveCamera){let G=F1.length();J=this._clampDistance(G*this._scale);let Q=G-J;this.object.position.addScaledVector(this._dollyDirection,Q),this.object.updateMatrixWorld(),I=!!Q}else if(this.object.isOrthographicCamera){let G=new N8(this._mouse.x,this._mouse.y,0);G.unproject(this.object);let Q=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),I=Q!==this.object.zoom;let D=new N8(this._mouse.x,this._mouse.y,0);D.unproject(this.object),this.object.position.sub(D).add(G),this.object.updateMatrixWorld(),J=F1.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;if(J!==null)if(this.screenSpacePanning)this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(J).add(this.object.position);else if(P3.origin.copy(this.object.position),P3.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(P3.direction))<U6)this.object.lookAt(this.target);else B7.setFromNormalAndCoplanarPoint(this.object.up,this.target),P3.intersectPlane(B7,this.target)}else if(this.object.isOrthographicCamera){let J=this.object.zoom;if(this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),J!==this.object.zoom)this.object.updateProjectionMatrix(),I=!0}if(this._scale=1,this._performCursorZoom=!1,I||this._lastPosition.distanceToSquared(this.object.position)>m3||8*(1-this._lastQuaternion.dot(this.object.quaternion))>m3||this._lastTargetPosition.distanceToSquared(this.target)>m3)return this.dispatchEvent(Q7),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0;return!1}_getAutoRotationAngle($){if($!==null)return v1/60*this.autoRotateSpeed*$;else return v1/60/60*this.autoRotateSpeed}_getZoomScale($){let Z=Math.abs($*0.01);return Math.pow(0.95,this.zoomSpeed*Z)}_rotateLeft($){this._sphericalDelta.theta-=$}_rotateUp($){this._sphericalDelta.phi-=$}_panLeft($,Z){F1.setFromMatrixColumn(Z,0),F1.multiplyScalar(-$),this._panOffset.add(F1)}_panUp($,Z){if(this.screenSpacePanning===!0)F1.setFromMatrixColumn(Z,1);else F1.setFromMatrixColumn(Z,0),F1.crossVectors(this.object.up,F1);F1.multiplyScalar($),this._panOffset.add(F1)}_pan($,Z){let X=this.domElement;if(this.object.isPerspectiveCamera){let W=this.object.position;F1.copy(W).sub(this.target);let I=F1.length();I*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*$*I/X.clientHeight,this.object.matrix),this._panUp(2*Z*I/X.clientHeight,this.object.matrix)}else if(this.object.isOrthographicCamera)this._panLeft($*(this.object.right-this.object.left)/this.object.zoom/X.clientWidth,this.object.matrix),this._panUp(Z*(this.object.top-this.object.bottom)/this.object.zoom/X.clientHeight,this.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1}_dollyOut($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale/=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_dollyIn($){if(this.object.isPerspectiveCamera||this.object.isOrthographicCamera)this._scale*=$;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1}_updateZoomParameters($,Z){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let X=this.domElement.getBoundingClientRect(),W=$-X.left,I=Z-X.top,J=X.width,G=X.height;this._mouse.x=W/J*2-1,this._mouse.y=-(I/G)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance($){return Math.max(this.minDistance,Math.min(this.maxDistance,$))}_handleMouseDownRotate($){this._rotateStart.set($.clientX,$.clientY)}_handleMouseDownDolly($){this._updateZoomParameters($.clientX,$.clientX),this._dollyStart.set($.clientX,$.clientY)}_handleMouseDownPan($){this._panStart.set($.clientX,$.clientY)}_handleMouseMoveRotate($){this._rotateEnd.set($.clientX,$.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(v1*this._rotateDelta.x/Z.clientHeight),this._rotateUp(v1*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly($){if(this._dollyEnd.set($.clientX,$.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0)this._dollyOut(this._getZoomScale(this._dollyDelta.y));else if(this._dollyDelta.y<0)this._dollyIn(this._getZoomScale(this._dollyDelta.y));this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan($){this._panEnd.set($.clientX,$.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel($){if(this._updateZoomParameters($.clientX,$.clientY),$.deltaY<0)this._dollyIn(this._getZoomScale($.deltaY));else if($.deltaY>0)this._dollyOut(this._getZoomScale($.deltaY));this.update()}_handleKeyDown($){let Z=!1;switch($.code){case this.keys.UP:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(v1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,this.keyPanSpeed);Z=!0;break;case this.keys.BOTTOM:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateUp(-v1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(0,-this.keyPanSpeed);Z=!0;break;case this.keys.LEFT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(v1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(this.keyPanSpeed,0);Z=!0;break;case this.keys.RIGHT:if($.ctrlKey||$.metaKey||$.shiftKey)this._rotateLeft(-v1*this.rotateSpeed/this.domElement.clientHeight);else this._pan(-this.keyPanSpeed,0);Z=!0;break}if(Z)$.preventDefault(),this.update()}_handleTouchStartRotate($){if(this._pointers.length===1)this._rotateStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),W=0.5*($.pageY+Z.y);this._rotateStart.set(X,W)}}_handleTouchStartPan($){if(this._pointers.length===1)this._panStart.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),W=0.5*($.pageY+Z.y);this._panStart.set(X,W)}}_handleTouchStartDolly($){let Z=this._getSecondPointerPosition($),X=$.pageX-Z.x,W=$.pageY-Z.y,I=Math.sqrt(X*X+W*W);this._dollyStart.set(0,I)}_handleTouchStartDollyPan($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enablePan)this._handleTouchStartPan($)}_handleTouchStartDollyRotate($){if(this.enableZoom)this._handleTouchStartDolly($);if(this.enableRotate)this._handleTouchStartRotate($)}_handleTouchMoveRotate($){if(this._pointers.length==1)this._rotateEnd.set($.pageX,$.pageY);else{let X=this._getSecondPointerPosition($),W=0.5*($.pageX+X.x),I=0.5*($.pageY+X.y);this._rotateEnd.set(W,I)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let Z=this.domElement;this._rotateLeft(v1*this._rotateDelta.x/Z.clientHeight),this._rotateUp(v1*this._rotateDelta.y/Z.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan($){if(this._pointers.length===1)this._panEnd.set($.pageX,$.pageY);else{let Z=this._getSecondPointerPosition($),X=0.5*($.pageX+Z.x),W=0.5*($.pageY+Z.y);this._panEnd.set(X,W)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly($){let Z=this._getSecondPointerPosition($),X=$.pageX-Z.x,W=$.pageY-Z.y,I=Math.sqrt(X*X+W*W);this._dollyEnd.set(0,I),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let J=($.pageX+Z.x)*0.5,G=($.pageY+Z.y)*0.5;this._updateZoomParameters(J,G)}_handleTouchMoveDollyPan($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enablePan)this._handleTouchMovePan($)}_handleTouchMoveDollyRotate($){if(this.enableZoom)this._handleTouchMoveDolly($);if(this.enableRotate)this._handleTouchMoveRotate($)}_addPointer($){this._pointers.push($.pointerId)}_removePointer($){delete this._pointerPositions[$.pointerId];for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId){this._pointers.splice(Z,1);return}}_isTrackingPointer($){for(let Z=0;Z<this._pointers.length;Z++)if(this._pointers[Z]==$.pointerId)return!0;return!1}_trackPointer($){let Z=this._pointerPositions[$.pointerId];if(Z===void 0)Z=new a1,this._pointerPositions[$.pointerId]=Z;Z.set($.pageX,$.pageY)}_getSecondPointerPosition($){let Z=$.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[Z]}_customWheelEvent($){let Z=$.deltaMode,X={clientX:$.clientX,clientY:$.clientY,deltaY:$.deltaY};switch(Z){case 1:X.deltaY*=16;break;case 2:X.deltaY*=100;break}if($.ctrlKey&&!this._controlActive)X.deltaY*=10;return X}}function G6($){if(this.enabled===!1)return;if(this._pointers.length===0)this.domElement.setPointerCapture($.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp);if(this._isTrackingPointer($))return;if(this._addPointer($),$.pointerType==="touch")this._onTouchStart($);else this._onMouseDown($)}function M6($){if(this.enabled===!1)return;if($.pointerType==="touch")this._onTouchMove($);else this._onMouseMove($)}function I6($){switch(this._removePointer($),this._pointers.length){case 0:this.domElement.releasePointerCapture($.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(N7),this.state=Y1.NONE;break;case 1:let Z=this._pointers[0],X=this._pointerPositions[Z];this._onTouchStart({pointerId:Z,pageX:X.x,pageY:X.y});break}}function _6($){let Z;switch($.button){case 0:Z=this.mouseButtons.LEFT;break;case 1:Z=this.mouseButtons.MIDDLE;break;case 2:Z=this.mouseButtons.RIGHT;break;default:Z=-1}switch(Z){case c8.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly($),this.state=Y1.DOLLY;break;case c8.ROTATE:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=Y1.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=Y1.ROTATE}break;case c8.PAN:if($.ctrlKey||$.metaKey||$.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate($),this.state=Y1.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan($),this.state=Y1.PAN}break;default:this.state=Y1.NONE}if(this.state!==Y1.NONE)this.dispatchEvent(c3)}function F6($){switch(this.state){case Y1.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate($);break;case Y1.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly($);break;case Y1.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan($);break}}function P6($){if(this.enabled===!1||this.enableZoom===!1||this.state!==Y1.NONE)return;$.preventDefault(),this.dispatchEvent(c3),this._handleMouseWheel(this._customWheelEvent($)),this.dispatchEvent(N7)}function A6($){if(this.enabled===!1||this.enablePan===!1)return;this._handleKeyDown($)}function E6($){switch(this._trackPointer($),this._pointers.length){case 1:switch(this.touches.ONE){case m8.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate($),this.state=Y1.TOUCH_ROTATE;break;case m8.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan($),this.state=Y1.TOUCH_PAN;break;default:this.state=Y1.NONE}break;case 2:switch(this.touches.TWO){case m8.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan($),this.state=Y1.TOUCH_DOLLY_PAN;break;case m8.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate($),this.state=Y1.TOUCH_DOLLY_ROTATE;break;default:this.state=Y1.NONE}break;default:this.state=Y1.NONE}if(this.state!==Y1.NONE)this.dispatchEvent(c3)}function O6($){switch(this._trackPointer($),this.state){case Y1.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate($),this.update();break;case Y1.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan($),this.update();break;case Y1.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan($),this.update();break;case Y1.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate($),this.update();break;default:this.state=Y1.NONE}}function L6($){if(this.enabled===!1)return;$.preventDefault()}function C6($){if($.key==="Control")this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}function R6($){if($.key==="Control")this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0})}import*as W2 from"three";import*as k1 from"three";function H7($,Z,X,W,I){let J=!1,G=null,Q=0,D=new k1.Box3;for(let H of Z.models)if(H.signs)D.expandByPoint(new k1.Vector3(...H.bounds.slice(0,3))),D.expandByPoint(new k1.Vector3(...H.bounds.slice(3)));return function(N){let Y=Z.signTexture;if(!Y||G||J||Date.now()<Q||!N.intersectsBox(D))return;J=!0,T1(X+Y.file+"?v="+Z.geometryRevision,{priority:"low"}).then((B)=>{B.anisotropy=8;let V=[],U=[];for(let j of Z.models){let F=j.signs;if(!F)continue;for(let _=0;_<F.length;_+=5){for(let E=0;E<3;E++)V.push(j.origin[E]+F[_+E]/64);U.push(F[_+3]/(16*Y.size[0]),F[_+4]/(16*Y.size[1]))}}let A=new k1.BufferGeometry;A.setAttribute("position",new k1.Float32BufferAttribute(V,3)),A.setAttribute("uv",new k1.Float32BufferAttribute(U,2));let P=new k1.ShaderMaterial({uniforms:{...W,lettering:{value:B}},side:k1.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
          varying vec2 coord; varying vec3 world;
          void main(){coord=uv;world=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
        `,fragmentShader:`
          ${R1}
          varying vec2 coord; varying vec3 world; uniform sampler2D lettering;
          void main(){
            vec4 ink=texture2D(lettering,coord);
            if(ink.a<.38)discard;
            vec3 normal=normalize(cross(dFdx(world),dFdy(world)));
            gl_FragColor=vec4(sceneLight(ink.rgb,world,normal,.0,.55,.12),1.);
          }
        `});G=new k1.Mesh(A,P),B8(G,()=>{$.add(G),I()})},()=>{J=!1,Q=Date.now()+5000})}}function W7($,Z,X,W,I){let J=null,G=null,Q=null,D,H=[],N=new Map;function Y(U){for(let A of U)W(A)}function B(){clearTimeout(D),Q?.terminate(),Q=null,Y(H),H=[]}function V(U){if(U!==null&&Date.now()<(N.get(U)||0))U=null;if(U===G)return;if(B(),G=U,J)Y(J.meshes),J=null;if(U===null)return;D=setTimeout(()=>{let A=$[U],P=A.parts,j=0;Q=new Worker("orbit-worker.js");let F=()=>{N.set(U,Date.now()+30000),B(),G=null,I()};function _(){let[E,O]=P[j];Q.postMessage({key:U,url:"art/3d/parts/"+A.file+"-"+E+".bin.gz"+Z,groups:[[{index:U,origin:A.origin,offset:0,count:O,retint:A.retint}]]})}Q.onerror=F,Q.onmessage=({data:E})=>{if(E.error){F();return}if(E.batch){let O=X(E.batch);O.visible=!1,H.push(O)}if(E.done&&++j===P.length){J={index:U,meshes:H},H=[],Q.terminate(),Q=null;for(let O of J.meshes)O.visible=!0;I()}else if(E.done)_()},_()},180)}return{update:V,showing:(U)=>J?.index===U,requested:()=>G,meshes:()=>J?.meshes||[]}}import*as o1 from"three";var V7={},l3=6,D7=14;function A3(){return 0}function n3($){let Z=(X)=>{let W=A3(X)>0;if(W==="FACADES"in $.defines)return;if(W)$.defines.FACADES=1;else delete $.defines.FACADES;$.needsUpdate=!0};Z(r2.tier),q1(Z)}function T6($,Z){let X=V7[Z.includes("tsinghua")?"thu":"pku"]||{},W=new Float32Array($.length*l3*4);for(let[J,G]of $.entries()){let Q=X[G.id];if(!Q)continue;let D=J*l3*4,H=Q.ent||[],N=H[0]||[0,0,-1,0],Y=H[1]||[0,0,-1,0];W.set([G.bounds[1],Q.fh,Q.g,Q.st],D),W.set([Q.wall[0]/255,Q.wall[1]/255,Q.wall[2]/255,Q.sty+16*(Q.flat||0)],D+4),W.set([Q.w[0],Q.w[1],Q.w[2],Q.w[3]],D+8),W.set([Q.frame[0]/255,Q.frame[1]/255,Q.frame[2]/255,Q.px],D+12),W.set([Q.pz,N[0],N[1],N[2]*8+N[3]],D+16);let B=Q.base?(Q.base[0]>>3<<10|Q.base[1]>>3<<5|Q.base[2]>>3)*4+(Q.bs||1):0;W.set([Y[0],Y[1],Y[2]*8+Y[3],B],D+20)}let I=new o1.DataTexture(W,l3,$.length,o1.RGBAFormat,o1.FloatType);return I.needsUpdate=!0,I}function U7($,Z){let X={facadeTex:{value:T6($,Z)},facadeLevel:{value:A3(r2.tier)}};return q1((W)=>{X.facadeLevel.value=A3(W)}),X}var G7=`
flat varying float fOwner;
void facadeFetch(float owner,float count){fOwner=owner;}`,M7=`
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
  if(facadeLevel<.5 || abs(n.y)>.5 || sw==${D7}.)return f;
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
}`;function I7($,Z,X){let I=(V7[X.includes("tsinghua")?"thu":"pku"]||{})[$.id];if(!I||!I.ent||A3(r2.tier)===0)return null;let J=[],G=[],Q=[0.8,0.79,0.76],D=[0.7,0.69,0.66];function H(Y,B,V,U,A,P,j){let F=[[Y,B,V],[U,B,V],[U,A,V],[Y,A,V],[Y,B,P],[U,B,P],[U,A,P],[Y,A,P]],_=[[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]];for(let[E,O,S,q]of _)for(let Y2 of[E,O,S,E,S,q])J.push(...F[Y2]),G.push(j[0]*255,j[1]*255,j[2]*255,D7)}for(let[Y,B,V,U]of I.ent){let q=function(Y2,K2,e,$2,b,p,h){let C=[Y+j*Y2+A*e,Y+j*K2+A*e,Y+j*K2+A*$2,Y+j*Y2+A*$2],t=[B+F*Y2+P*e,B+F*K2+P*e,B+F*K2+P*$2,B+F*Y2+P*$2];H(Math.min(...C),b,Math.min(...t),Math.max(...C),p,Math.max(...t),h)},A=V===0?1:V===1?-1:0,P=V===3?1:V===4?-1:0,j=P,F=-A,_=$.bounds[1],E=U/2+0.7,O=U>3?2.2:1.6,S=Math.min(I.g-0.25,3.05);if(q(-E,E,-0.4,O,_+S-0.22,_+S,Q),U>3)q(-E+0.15,-E+0.4,O-0.35,O-0.1,_,_+S-0.22,D),q(E-0.4,E-0.15,O-0.35,O-0.1,_,_+S-0.22,D);for(let Y2=0;Y2<3;Y2++)q(-E+0.2-Y2*0.12,E-0.2+Y2*0.12,-0.3,0.5+(Y2+1)*0.32,_-0.02,_+0.38-Y2*0.12,D)}let N=new o1.BufferGeometry;return N.setAttribute("position",new o1.BufferAttribute(new Float32Array(J),3)),N.setAttribute("tint",new o1.BufferAttribute(new Uint8Array(G),4,!0)),N.setAttribute("owner",new o1.BufferAttribute(new Uint16Array(J.length/3).fill(Z),1)),N.computeBoundingSphere(),N.computeBoundingBox(),N}import*as i1 from"three";function _7($,Z){let X=1/0,W=1/0,I=1/0,J=-1/0,G=-1/0,Q=-1/0;for(let D=0;D<Z.length;D+=3){let H=Z[D],N=Z[D+1],Y=Z[D+2];if(H<X)X=H;if(H>J)J=H;if(N<W)W=N;if(N>G)G=N;if(Y<I)I=Y;if(Y>Q)Q=Y}if(!(X<=J)){$.computeBoundingBox(),$.computeBoundingSphere();return}$.boundingBox=new i1.Box3(new i1.Vector3(X,W,I),new i1.Vector3(J,G,Q)),$.boundingSphere=new i1.Sphere(new i1.Vector3((X+J)/2,(W+G)/2,(I+Q)/2),Math.hypot(J-X,G-W,Q-I)/2)}function F7($){let Z=1/0,X=1/0,W=1/0,I=-1/0,J=-1/0,G=-1/0;for(let Q=0;Q<$.length;Q+=3){let D=$[Q],H=$[Q+1],N=$[Q+2];if(D<Z)Z=D;if(D>I)I=D;if(H<X)X=H;if(H>J)J=H;if(N<W)W=N;if(N>G)G=N}return Z<=I?new i1.Box3(new i1.Vector3(Z,X,W),new i1.Vector3(I,J,G)):new i1.Box3}import*as w2 from"three";var P7=[[-891.67,67.67],[-869.67,-74.33],[-802.33,-193],[-773.67,-57],[-767.67,-71.67],[-767,-373],[-686.33,-418.33],[-655,-419.67],[-622.33,-279],[-605.67,-97.67],[-585.67,-221],[-573,-168],[-514.33,83],[-509.67,-224.33],[-486.33,-207.67],[-485.67,-189],[-481.67,-167],[-479.67,-332.33],[-479,-296.33],[-478.33,-351],[-475.67,-190.33],[-475,-281],[-474.33,34.33],[-465,-421],[-457,47],[-455,97.67],[-453,-285],[-452.33,121],[-451.67,89],[-449.67,144.33],[-448.33,162.33],[-445.67,-12.33],[-443.67,200.33],[-442.33,223],[-440.33,241.67],[-433.67,262.33],[-430.33,313],[-429.67,322.33],[-423,346.33],[-423,357.67],[-419.67,373],[-417,396.33],[-416.33,403],[-414.33,419],[-412.33,439],[-409,460.33],[-407.67,476.33],[-398.33,554.33],[-395.67,576.33],[-391.67,609.67],[-390.33,-100.33],[-389.67,617],[-369,82.33],[-358.33,-67],[-321,-259.67],[-319.67,-198.33],[-308.33,-327],[-305.67,495],[-291,-90.33],[-289.67,-265.67],[-283,-159.67],[-276.33,445],[-267,-7.67],[-247.67,-6.33],[-247,-73.67],[-223.06,-156.73],[-221,-313],[-217.67,427],[-215,-49],[-215,305.67],[-211.67,-138.33],[-205,-433],[-197.67,-525.67],[-197,147],[-173,-281],[-168.99,-168.51],[-164.33,-205],[-154.33,-172.33],[-153.67,647],[-153,-333],[-141,-181.67],[-134.33,337.67],[-133.67,455.67],[-131,289],[-131,347.67],[-115,259.67],[-107.67,-77],[-102.33,-200.33],[-85,-145],[-81,167],[-77.67,131.67],[-75.67,185],[-67.67,-246.33],[-63,357],[-63,396.33],[-61.67,0.33],[-57,-65],[-55,263.67],[-53.67,228.33],[-51,240.33],[-29,-297],[-26.33,-653.67],[-21,515.67],[-20.33,524.33],[-19,550.33],[-17.67,-177],[-13,-77],[27,-487],[53,223],[57.03,-627.89],[63,-365],[69.67,-260.33],[99.14,-617.44],[108.33,655],[119,-694.33],[131.67,-551.67],[188.33,-521],[189,-514.33],[199,247.67],[203,-422.33],[205.67,-404.33],[241.67,357.67],[252.33,357],[345,-266.33],[351,-289],[413,-15],[420.33,-371],[423,-331],[423,-305],[424.33,-425],[425.67,-413],[426.33,-293],[427,-51.67],[428.33,-256.33],[429,-285],[430.33,-108.33],[433,-229.67],[436.33,-159],[437,-251.67],[439,-208.33],[439.67,-173],[442.33,-115],[445,-140.33],[458.33,-407],[459,-383.67],[461.2,-1281.8],[465,-433],[468.8,-1301.2],[471,637.67],[475.67,250.33],[476.2,-726.8],[477,-145.67],[478.33,-270.33],[478.33,-126.33],[481,-203],[518.33,401],[527.67,510.33],[530.33,585],[531.8,-921.8],[555.8,-725.2],[573.67,-337.67],[578.2,-726.8],[588.8,-603.8],[589,531.67],[591.8,-1349.2],[594.8,-567.8],[621.8,-1076.2],[626.2,-986.2],[629.67,-445.67],[663,-453.67],[669.67,133.67],[677.2,-1131.8],[691.67,131.67],[692.2,-732.8],[716.2,-734.2],[717.8,-893.2],[717.8,-867.8],[721,131],[722.2,-836.2],[729.67,203.67],[730.33,-455.67],[737.67,-336.33],[743,-457],[744.8,-1116.8],[749.2,-579.8],[751,128.33],[753.8,-672.8],[761.2,-1436.2],[765.8,-1199.2],[767.2,-966.8],[768.8,-1076.2],[786.33,127],[789.8,-1793.2],[791.2,-1781.2],[797.2,-1944.8],[797.2,-836.2],[797.67,127],[807,-379.67],[810.8,-740.2],[813.8,-1943.2],[822.8,-860.2],[825.8,-882.8],[827.2,-536.2],[828.8,-498.8],[833.67,127],[836.2,-1160.2],[836.33,-425.67],[840.8,-741.8],[851.2,-593.2],[863.2,-1101.8],[864.8,-2076.8],[870.8,-2078.2],[872.2,-2066.2],[875.2,-2048.2],[875.2,-785.2],[878.2,-2027.2],[883.67,365],[885.8,-443.2],[885.8,-432.8],[890.2,-1041.8],[891.8,-1331.2],[893.2,-981.8],[896.2,-1344.8],[896.2,-969.8],[900.8,-774.8],[903.8,-1269.8],[905.67,475.67],[909.8,-900.8],[921.8,-1244.2],[923.2,-1014.8],[927.8,-1817.2],[928.33,468.33],[929.2,-380.2],[930.8,-965.2],[930.8,-360.8],[936.8,-599.2],[936.8,-362.2],[942.8,-1958.2],[950.2,-182.2],[950.2,-110.2],[966.8,-752.2],[969.8,-2144.2],[975.8,-246.8],[981,189],[984.8,-929.2],[987.8,-911.2],[987.8,-597.8],[995.2,-903.8],[999.8,-645.8],[1002.8,-2198.2],[1002.8,-1455.8],[1002.8,-1214.2],[1002.8,-603.8],[1005.8,-1184.2],[1007.2,-704.2],[1016.2,-2144.2],[1017.8,-935.2],[1020.8,-1166.2],[1022.2,-362.2],[1023.8,-2156.2],[1023.8,-1154.2],[1023.8,-428.2],[1025.2,-2051.2],[1028.2,-1068.8],[1035.8,-2157.8],[1038.8,-749.2],[1046.2,-249.8],[1049.2,-905.2],[1049.2,-249.8],[1050.8,-159.8],[1052.2,-162.8],[1061.2,-215.2],[1062.8,-1793.2],[1074.8,-1460.2],[1076.2,-939.8],[1077.8,-1479.8],[1077.8,-1196.2],[1077.8,-1106.2],[1077.8,-1103.2],[1080.8,-2280.8],[1083.8,-2202.8],[1083.8,-162.8],[1091.2,-1446.8],[1095.8,-1451.2],[1095.8,-1397.2],[1097.2,-2289.8],[1097.2,-1373.2],[1098.8,-1479.8],[1101.8,-1386.8],[1101.8,-855.8],[1103.2,-657.8],[1116.8,-788.2],[1125.8,-2153.2],[1128.8,-2228.2],[1130.2,-1575.8],[1134.8,-798.8],[1136.2,-1115.2],[1139.2,-173.2],[1145.2,-2225.2],[1145.2,-473.2],[1146.8,-2226.8],[1149.8,-473.2],[1151.2,-2151.8],[1155.8,-2226.8],[1158.8,-816.8],[1160.2,-971.2],[1160.2,-474.8],[1161.8,-818.2],[1163.2,-1871.2],[1163.2,-1766.2],[1167.8,-179.2],[1176.8,-551.2],[1185.8,-408.8],[1187.2,-2337.8],[1191.8,-2207.2],[1197.8,-1022.2],[1199.2,-557.2],[1208.2,-705.8],[1209.8,-488.2],[1212.8,-434.2],[1217.2,-1778.2],[1221.8,-1406.2],[1223.2,-560.2],[1227.8,-2234.2],[1227.8,-2055.8],[1230.8,-275.2],[1238.2,-1737.8],[1239.8,-1548.8],[1241.2,-1751.2],[1247.2,-2208.8],[1248.8,-552.8],[1250.2,-1670.2],[1253.2,-1890.8],[1254.8,-1775.2],[1254.8,-1067.2],[1262.2,-468.8],[1263.8,-1775.2],[1266.8,-1944.8],[1266.8,-1604.2],[1269.8,-1610.2],[1274.2,-399.8],[1277.2,-380.2],[1280.2,-1902.8],[1281.8,-2210.2],[1281.8,-2043.8],[1287.8,-1410.8],[1295.2,-792.8],[1296.8,-1634.2],[1302.8,-1737.8],[1302.8,-1476.8],[1302.8,-591.8],[1304.2,-1572.8],[1304.2,-849.8],[1307.2,-602.2],[1308.8,-1736.2],[1313.2,-1077.8],[1322.2,-248.2],[1323.8,-1845.8],[1329.8,-1550.2],[1332.8,-660.8],[1335.8,-2328.8],[1337.2,-2330.2],[1337.2,-660.8],[1338.8,-995.2],[1338.8,9.8],[1341.8,-1560.8],[1347.8,-2235.8],[1353.8,-1787.2],[1353.8,-1421.2],[1359.8,-1391.2],[1359.8,-875.2],[1364.2,-1361.2],[1368.8,-1173.8],[1370.2,-2442.8],[1373.2,-2213.2],[1374.8,-2448.8],[1376.2,-2450.2],[1377.8,-1382.2],[1383.8,-2460.8],[1385.2,-2208.8],[1386.8,-2117.2],[1391.2,-230.2],[1394.2,-89.2],[1400.2,-1278.8],[1400.2,-207.8],[1403.2,-1152.8],[1404.8,-849.8],[1409.2,-2096.2],[1410.8,-2100.8],[1413.8,-2175.8],[1413.8,-438.8],[1416.8,-2172.8],[1416.8,-1355.2],[1418.2,-2177.2],[1418.2,-308.2],[1419.8,-1356.8],[1422.8,-849.8],[1425.8,-2120.2],[1425.8,-309.8],[1428.8,-2034.8],[1431.8,-2552.2],[1431.8,-1241.2],[1431.8,-806.2],[1433.2,-1700.2],[1434.8,-777.8],[1436.2,-2213.2],[1436.2,-800.2],[1439.2,-2051.2],[1440.8,-2337.8],[1442.2,-2556.8],[1445.2,-2171.2],[1449.8,-995.2],[1449.8,-849.8],[1451.2,-861.8],[1451.2,-492.8],[1455.8,-2067.8],[1455.8,-494.2],[1457.2,-2069.2],[1458.8,-434.2],[1460.2,-1938.8],[1461.8,-2009.2],[1461.8,-1937.2],[1469.2,-1728.8],[1469.2,-410.2],[1472.2,-1676.2],[1473.8,-1646.2],[1475.2,-1622.2],[1476.8,-1595.2],[1479.8,-2477.2],[1479.8,-2378.2],[1479.8,-2334.8],[1479.8,-2214.8],[1482.8,-1554.8],[1482.8,-852.8],[1490.2,-1410.8],[1493.2,-1367.2],[1496.2,-1367.2],[1496.2,-1328.2],[1497.8,-696.8],[1499.2,-2048.2],[1502.2,-1241.2],[1503.8,-1217.2],[1503.8,-1076.2],[1505.2,-1193.2],[1508.2,-1157.2],[1509.8,-534.8],[1511.2,-2196.8],[1511.2,-1002.8],[1514.2,-2198.2],[1515.8,-2003.2],[1527.8,-945.8],[1527.8,-815.2],[1529.2,-795.8],[1529.2,-668.2],[1530.8,-1262.2],[1530.8,-875.2],[1530.8,-687.8],[1532.2,-2001.8],[1532.2,-744.8],[1533.8,-2241.8],[1539.8,-2450.2],[1539.8,-668.2],[1541.2,-656.2],[1541.2,-572.2],[1542.8,-2214.8],[1542.8,-1770.8],[1542.8,-998.2],[1547.2,-552.8],[1551.8,-566.2],[1554.8,-854.2],[1560.8,-2213.2],[1565.2,-1805.2],[1565.2,-1686.8],[1566.8,-854.2],[1566.8,-851.2],[1569.8,-2208.8],[1569.8,-1469.2],[1572.8,-2210.2],[1572.8,-1277.2],[1575.8,-1809.8],[1575.8,-416.2],[1583.2,-864.8],[1583.2,-263.2],[1587.8,-209.2],[1589.2,-194.2],[1590.8,-1935.8],[1590.8,-855.8],[1592.2,-2202.8],[1593.8,-2205.8],[1593.8,-1265.2],[1596.8,-1323.8],[1598.2,-2190.8],[1604.2,-1634.2],[1605.8,-89.2],[1607.2,-68.2],[1608.8,-1430.2],[1608.8,-855.8],[1610.2,-1472.2],[1611.8,-468.8],[1620.8,-2183.2],[1620.8,-1266.8],[1623.8,-2009.2],[1626.8,-857.2],[1628.2,-1322.2],[1628.2,-890.2],[1628.2,-854.2],[1634.2,-470.2],[1646.2,-864.8],[1650.8,-1755.8],[1652.2,-1496.2],[1653.8,-867.8],[1653.8,-864.8],[1658.2,-2186.2],[1658.2,-1331.2],[1659.8,-2204.2],[1662.8,-2057.2],[1662.8,-1289.2],[1662.8,-858.8],[1665.8,-1629.8],[1673.2,-1952.2],[1673.2,-1745.2],[1676.2,-2204.2],[1683.8,-1475.2],[1695.8,-2309.2],[1695.8,-1758.8],[1695.8,-857.2],[1703.2,-1746.8],[1704.8,-2087.2],[1704.8,-2066.2],[1704.8,-1883.2],[1707.8,-135.8],[1713.8,-1271.2],[1722.8,36.8],[1727.2,-1271.2],[1728.8,-1694.2],[1730.2,-1667.2],[1730.2,-1653.8],[1730.2,-1277.2],[1734.8,-1523.2],[1736.2,-1463.2],[1737.8,-861.8],[1737.8,-476.2],[1740.8,-1319.2],[1740.8,-1178.2],[1742.2,-1304.2],[1742.2,-1284.8],[1743.8,-1313.2],[1745.2,-1236.8],[1746.8,-1313.2],[1751.2,-1091.2],[1752.8,-134.2],[1754.2,-1124.2],[1755.8,-1104.8],[1757.2,-972.8],[1761.8,-927.8],[1763.2,-962.2],[1772.2,-2207.2],[1778.2,-2202.8],[1820.2,-2186.2],[1839.8,-2192.2],[1845.8,-593.2],[1847.2,-474.8],[1893.8,-647.2],[1896.8,-500.2],[1899.8,-515.2],[1901.2,-1056.8],[1911.8,-149.2],[1920.8,-446.2],[1922.2,-1131.8],[1934.2,-443.2],[1935.8,-1142.2],[1935.8,-413.2],[1938.8,-755.2],[1940.2,-701.2],[1944.8,-1049.2],[1944.8,-404.2],[1949.2,-740.2],[1965.8,-1199.2],[1986.8,-1199.2],[1986.8,-602.2],[2000.2,-1511.2],[2004.8,-1154.2],[2007.8,-1694.2],[2010.8,-1496.2],[2010.8,-1490.2],[2012.2,-1745.2],[2019.8,-645.8],[2030.2,-1602.8],[2037.8,-1764.8],[2039.2,-1574.2],[2043.8,-1704.8],[2043.8,-600.8],[2048.2,-992.2],[2049.8,-960.8],[2049.8,-951.8],[2051.2,-981.8],[2051.2,-921.8],[2055.8,-1089.8],[2060.2,-503.2],[2061.8,-950.2],[2072.2,-917.2],[2085.8,-1565.2],[2087.2,-989.2],[2154.8,-1040.2],[2156.2,-1137.8],[2232.8,-299.2],[2232.8,-287.2],[2234.2,-249.8],[2240.2,-249.8],[2240.2,-176.2],[2264.2,-1092.8],[2265.8,-956.2],[2541.8,-2276.2],[2547.8,-2393.2],[2550.8,-2033.2],[2664.8,-2316.8],[2697.8,-2394.8],[2708.2,-2192.2],[2735.2,-2114.2]];import*as g2 from"three";var S6=["save","restore","translate","scale","rotate","transform","setTransform","resetTransform"],j6=["createLinearGradient","createRadialGradient","createConicGradient","createPattern"],z6=["fillRect","strokeRect","clearRect","beginPath","closePath","moveTo","lineTo","arc","arcTo","ellipse","rect","roundRect","bezierCurveTo","quadraticCurveTo","fill","stroke","clip","fillText","strokeText","drawImage","setLineDash","putImageData"],k6=["fillStyle","strokeStyle","lineWidth","lineCap","lineJoin","miterLimit","lineDashOffset","font","textAlign","textBaseline","direction","letterSpacing","wordSpacing","fontKerning","globalAlpha","globalCompositeOperation","imageSmoothingEnabled","imageSmoothingQuality","shadowBlur","shadowColor","shadowOffsetX","shadowOffsetY","filter"];class o3 extends Error{}var X3=null;function w6(){if(X3)return X3;let $=globalThis.CanvasRenderingContext2D?.prototype||{};X3=class{constructor(X){this.real=X,this.ops=[],this.state={},this.stack=[],this.mirror=null}get canvas(){return this.real.canvas}getTransform(){return this.mirror.getTransform()}};let Z=X3.prototype;for(let X of z6)if(X in $)Z[X]=function(...W){this.ops.push(1,X,W)};for(let X of S6)if(X in $)Z[X]=function(...W){if(this.ops.push(1,X,W),this.mirror[X](...W),X==="save")this.stack.push({...this.state});else if(X==="restore"&&this.stack.length)this.state=this.stack.pop()};for(let X of j6)if(X in $)Z[X]=function(...W){return this.real[X](...W)};for(let X of k6)if(X in $)Object.defineProperty(Z,X,{get(){return X in this.state?this.state[X]:this.real[X]},set(W){this.state[X]=W,this.ops.push(0,X,W)}});for(let X of Object.getOwnPropertyNames($))if(!(X in Z)&&typeof Object.getOwnPropertyDescriptor($,X).value==="function")Z[X]=()=>{throw new o3(X)};return X3}var E3=null;function A7($,Z,X){let W=w6();if(!E3){let J=document.createElement("canvas");J.width=J.height=1,E3=J.getContext("2d")}E3.setTransform($.getTransform());let I=new W($);I.mirror=E3;try{Z(I,...X)}catch(J){if(J instanceof o3)return null;throw J}return I.ops}function E7($,Z,X,W){let I=X;while(I<Z.length){let J=Math.min(Z.length,I+1536);for(;I<J;I+=3)if(Z[I]===0)$[Z[I+1]]=Z[I+2];else $[Z[I+1]](...Z[I+2]);if(performance.now()>=W)break}return I}var j8=[{id:"pku-west-gate",floodlit:0.55,view:{azimuth:-62},campus:"pku",replaces:["way/226703926"],load:()=>import("./west-gate-0etxjb72.js")},{id:"pku-office",view:{azimuth:-90},campus:"pku",replaces:["way/240832216"],load:()=>import("./office-zhxhj4ep.js")},{id:"pku-boya",floodlit:1,floodReach:45,view:{azimuth:-45},campus:"pku",replaces:["way/240825562"],load:()=>import("./boya-sbxbemg9.js")},{id:"pku-weiming-lake",view:{azimuth:-135,tilt:28},campus:"pku",replaces:[],place:"relation/21716245"},{id:"pku-south-gate",floodlit:0.55,view:{azimuth:0},campus:"pku",replaces:[],place:"node/380722026",at:[124.39,747.26],radius:14,load:()=>import("./south-gate-hq7p9014.js")},{id:"pku-haidian-road",campus:"pku",replaces:[],at:[110,790],radius:235,load:()=>import("./haidian-road-9wzgbbw9.js")},{id:"pku-east-gate",floodlit:0.55,view:{azimuth:125,extent:150},campus:"pku",replaces:[],place:"node/2748949454",at:[453.43,134.83],radius:16,load:()=>import("./east-gate-qwx185hw.js")},{id:"pku-east-forecourt",campus:"pku",replaces:[],at:[438,133],radius:76,load:()=>import("./east-forecourt-yghnebdp.js")},{id:"pku-subway-east-gate",campus:"pku",replaces:[],at:[500,163],radius:100,load:()=>import("./subway-east-gate-pp9yg4hw.js")},{id:"pku-east-street",campus:"pku",replaces:[],at:[520,140],radius:190,load:()=>import("./east-street-0ncnb21d.js")},{id:"pku-alumni-bridge",view:{azimuth:-40},campus:"pku",replaces:["heritage/alumni-bridge"],load:()=>import("./alumni-bridge-9s0fb5pa.js")},{id:"pku-library",view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:"pku",replaces:[],at:[20,152.5],radius:36,clip:{model:"relation/3249649",boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import("./library-bpzd57p1.js")},{id:"pku-centennial-hall",view:{azimuth:47,front:[51.7,390]},campus:"pku",replaces:["way/188711087"],load:()=>import("./centennial-hall-v9qrrrdw.js")},{id:"pku-huabiao",view:{azimuth:-90},campus:"pku",replaces:["node/4754165059","node/8074560691"],load:()=>import("./huabiao-xah9nybg.js")},{id:"pku-qiudeba",view:{azimuth:180},campus:"pku",replaces:[],at:[432.7,515],radius:58,clip:{model:"way/33457546",boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import("./qiudeba-n00p0jjt.js")},{id:"pku-sanjiao",view:{azimuth:-55},campus:"pku",replaces:["way/240825556"],load:()=>import("./sanjiao-6srhqvfk.js")},{id:"pku-jingyuan",campus:"pku",replaces:[],at:[-163,180],radius:78,load:()=>import("./jingyuan-2fgjav63.js")},{id:"pku-jingyuan-court-0",view:{azimuth:90},campus:"pku",replaces:["way/272364819"],load:()=>import("./jingyuan-courts-dh06a892.js").then(($)=>({default:$.COURT[0]}))},{id:"pku-jingyuan-court-1",view:{azimuth:90},campus:"pku",replaces:["way/272364820"],load:()=>import("./jingyuan-courts-dh06a892.js").then(($)=>({default:$.COURT[1]}))},{id:"pku-jingyuan-court-2",view:{azimuth:90},campus:"pku",replaces:["way/272364821"],load:()=>import("./jingyuan-courts-dh06a892.js").then(($)=>({default:$.COURT[2]}))},{id:"pku-jingyuan-court-3",view:{azimuth:-90},campus:"pku",replaces:["way/272364822"],load:()=>import("./jingyuan-courts-dh06a892.js").then(($)=>({default:$.COURT[3]}))},{id:"pku-jingyuan-court-4",view:{azimuth:-90},campus:"pku",replaces:["way/272364823"],load:()=>import("./jingyuan-courts-dh06a892.js").then(($)=>({default:$.COURT[4]}))},{id:"pku-jingyuan-court-5",view:{azimuth:-90},campus:"pku",replaces:["way/272364824"],load:()=>import("./jingyuan-courts-dh06a892.js").then(($)=>({default:$.COURT[5]}))},{id:"pku-lijiao",view:{azimuth:-90,tilt:21,front:[228,193]},campus:"pku",replaces:["way/444991872"],load:()=>import("./lijiao-v0pgp9na.js")},{id:"pku-waiwen",view:{azimuth:0},campus:"pku",replaces:["way/240832215"],load:()=>import("./waiwen-dct4en77.js")},{id:"pku-huaxue-north",view:{azimuth:180},campus:"pku",replaces:["way/226704221"],load:()=>import("./huaxue-north-evx885m2.js")},{id:"pku-minzhu",view:{azimuth:-90},campus:"pku",replaces:["way/240832218"],load:()=>import("./minzhu-8wtwp4sn.js")},{id:"pku-eluo",view:{azimuth:-90},campus:"pku",replaces:["way/272361848"],load:()=>import("./eluo-wpnejv3w.js")},{id:"pku-zhai-0",view:{azimuth:0},campus:"pku",replaces:["way/240832219"],load:()=>import("./zhai-e7mp0k58.js").then(($)=>({default:$.ZHAI[0]}))},{id:"pku-zhai-1",view:{azimuth:0},campus:"pku",replaces:["way/240832220"],load:()=>import("./zhai-e7mp0k58.js").then(($)=>({default:$.ZHAI[1]}))},{id:"pku-zhai-2",view:{azimuth:0},campus:"pku",replaces:["way/240832222"],load:()=>import("./zhai-e7mp0k58.js").then(($)=>({default:$.ZHAI[2]}))},{id:"pku-zhai-3",view:{azimuth:0},campus:"pku",replaces:["way/240832223"],load:()=>import("./zhai-e7mp0k58.js").then(($)=>({default:$.ZHAI[3]}))},{id:"pku-beige",view:{azimuth:0},campus:"pku",replaces:["way/272353673"],load:()=>import("./ge-fneyzhmw.js").then(($)=>({default:$.BEIGE}))},{id:"pku-nange",view:{azimuth:180},campus:"pku",replaces:["way/272353674"],load:()=>import("./ge-fneyzhmw.js").then(($)=>({default:$.NANGE}))},{id:"pku-yiti",view:{azimuth:75},campus:"pku",replaces:["way/240832226"],load:()=>import("./yiti-e9rqazft.js")},{id:"pku-yijiao",view:{azimuth:0},campus:"pku",replaces:["way/226702307"],load:()=>import("./yijiao-d9xyebpw.js")},{id:"pku-zhexue",view:{azimuth:180},campus:"pku",replaces:[],at:[44.2,262.6],radius:36,clip:{model:"way/272362583",boxes:[[11.2,-1,248,79,20,278]]},load:()=>import("./zhexue-rq0s4175.js")},{id:"pku-erjiao",view:{azimuth:-90},campus:"pku",replaces:["way/240825557"],load:()=>import("./erjiao-zk09p55k.js")},{id:"pku-jiayuan",view:{azimuth:0},campus:"pku",replaces:["way/444894329"],load:()=>import("./jiayuan-6w41v5ty.js")},{id:"pku-nongyuan",view:{azimuth:90},campus:"pku",replaces:["relation/21822650"],load:()=>import("./nongyuan-hsackhw2.js")},{id:"pku-xueyi",view:{azimuth:0},campus:"pku",replaces:["way/372945805"],load:()=>import("./xueyi-n9k2rgdr.js")},{id:"pku-yiyuan",view:{azimuth:90},campus:"pku",replaces:["way/188712163"],load:()=>import("./yiyuan-az16av3z.js")},{id:"pku-dorms45",view:{azimuth:0},campus:"pku",replaces:["way/272303341","way/272303337","way/272303338"],load:()=>import("./dorms45-bs0yctkq.js")},{id:"pku-dorms28",view:{azimuth:90,extent:120},campus:"pku",replaces:["way/240832247","way/240832245","way/240832246","way/240825546"],load:()=>import("./dorms28-vv8zn85y.js")},{id:"pku-huashen-shore",campus:"pku",replaces:[],at:[20,-100],radius:26,clip:{model:"heritage/temple-gate",boxes:[[-3.5,-0.5,-119,45,2.6,-90.2],[-3.5,-0.5,-90.2,19.2,2.6,-79],[30.2,-0.5,-90.2,45,2.6,-79]]},load:()=>import("./huashen-shore-gt91sb7e.js")},{id:"pku-stone-boat",view:{azimuth:-20},campus:"pku",replaces:["way/272349094"],load:()=>import("./stone-boat-f3dzsefw.js")},{id:"pku-xintaiyang",view:{azimuth:90},campus:"pku",replaces:["way/445016209"],load:()=>import("./xintaiyang-sgvpq55j.js")},{id:"pku-xuewu",view:{azimuth:0},campus:"pku",replaces:["way/240832243"],load:()=>import("./xuewu-m8zbqwn3.js")},{id:"pku-xuewu-front",campus:"pku",replaces:[],at:[-270.5,506],radius:48,load:()=>import("./canteen-fronts-e4hy2r0w.js").then(($)=>({default:$.XUEWU}))},{id:"pku-xueyi-front",campus:"pku",replaces:[],at:[-195,656],radius:48,load:()=>import("./canteen-fronts-e4hy2r0w.js").then(($)=>({default:$.XUEYI}))},{id:"pku-jiayuan-front",campus:"pku",replaces:[],at:[-193,604],radius:48,load:()=>import("./canteen-fronts-e4hy2r0w.js").then(($)=>({default:$.JIAYUAN}))},{id:"pku-yannan-51",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277593"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[0]}))},{id:"pku-yannan-52",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277594"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[1]}))},{id:"pku-yannan-54",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277599"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[2]}))},{id:"pku-yannan-60",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277595"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[3]}))},{id:"pku-yannan-62",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277604"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[4]}))},{id:"pku-yannan-55",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277606"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[5]}))},{id:"pku-yannan-56",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277600"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[6]}))},{id:"pku-yannan-59",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277597"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[7]}))},{id:"pku-yannan-61",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277605"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[8]}))},{id:"pku-yannan-50",view:{azimuth:0,extent:60},campus:"pku",replaces:["way/866277607"],load:()=>import("./yannan-2gbmk9eq.js").then(($)=>({default:$.HOUSES_SPEC[9]}))},{id:"pku-changchunxin-51",view:{azimuth:0},campus:"pku",replaces:["way/849765898"],load:()=>import("./changchunxin-2vfc0rq6.js").then(($)=>({default:$.BARS_SPEC[0]}))},{id:"pku-changchunxin-52",view:{azimuth:0},campus:"pku",replaces:["way/637244943"],load:()=>import("./changchunxin-2vfc0rq6.js").then(($)=>({default:$.BARS_SPEC[1]}))},{id:"pku-changchunxin-53",view:{azimuth:0},campus:"pku",replaces:["way/849765896"],load:()=>import("./changchunxin-2vfc0rq6.js").then(($)=>({default:$.BARS_SPEC[2]}))},{id:"pku-changchunxin-54",view:{azimuth:0},campus:"pku",replaces:["way/849765897"],load:()=>import("./changchunxin-2vfc0rq6.js").then(($)=>({default:$.BARS_SPEC[3]}))},{id:"pku-changchunxin-55",view:{azimuth:0},campus:"pku",replaces:["way/849765900"],load:()=>import("./changchunxin-2vfc0rq6.js").then(($)=>({default:$.BARS_SPEC[4]}))},{id:"pku-changchunxin-56",view:{azimuth:0},campus:"pku",replaces:["way/849765901"],load:()=>import("./changchunxin-2vfc0rq6.js").then(($)=>({default:$.BARS_SPEC[5]}))},{id:"pku-like-1",view:{azimuth:-45},campus:"pku",replaces:["relation/13059307"],load:()=>import("./like-64n4p0w9.js").then(($)=>({default:$.LIKE_SPEC[0]}))},{id:"pku-like-2",view:{azimuth:90},campus:"pku",replaces:["relation/14962081"],load:()=>import("./like-64n4p0w9.js").then(($)=>({default:$.LIKE_SPEC[1]}))},{id:"pku-like-3",view:{azimuth:-90},campus:"pku",replaces:["relation/11975585"],load:()=>import("./like-64n4p0w9.js").then(($)=>({default:$.LIKE_SPEC[2]}))},{id:"pku-like-5",view:{azimuth:0},campus:"pku",replaces:["relation/3249764"],load:()=>import("./like-64n4p0w9.js").then(($)=>({default:$.LIKE_SPEC[3]}))},{id:"pku-shaoyuan-sign",view:{azimuth:90},campus:"pku",replaces:[],place:"way/240832237",at:[-320.6,322.7],radius:5,load:()=>import("./shaoyuan-sign-eb3e3kgj.js")},{id:"thu-second-gate",floodlit:0.55,view:{azimuth:0},campus:"thu",replaces:["way/993282841","way/937833951","way/937833952"],load:()=>import("./second-gate-be3s1cv2.js")},{id:"thu-auditorium",floodlit:0.75,floodReach:14,view:{azimuth:0},campus:"thu",replaces:["way/33457842"],load:()=>import("./auditorium-85f02zht.js")},{id:"thu-xuetang",view:{azimuth:-35,front:[1273.2,-997]},campus:"thu",replaces:["way/83805067"],load:()=>import("./xuetang-41p4ak0t.js")},{id:"thu-gongzi-hall",view:{azimuth:0},campus:"thu",replaces:["way/659826161"],load:()=>import("./gongzi-hall-de9sp7dt.js")},{id:"thu-gongzi-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/9731738269",at:[1104.8,-1002.4],radius:16,load:()=>import("./gongzi-gate-7snvnsy3.js")},{id:"thu-sundial",view:{azimuth:0},campus:"thu",replaces:[],place:"node/941370303",at:[1231.22,-974.93],radius:3,load:()=>import("./sundial-0tpkg83p.js")},{id:"thu-west-gate",floodlit:0.55,view:{azimuth:-90},campus:"thu",replaces:["way/1369111543"],load:()=>import("./west-gate-ke88q8wz.js")},{id:"thu-west-fuel",campus:"thu",replaces:["way/1058893171"],load:()=>import("./west-fuel-3v8djxfd.js")},{id:"thu-west-street",campus:"thu",replaces:[],at:[400,-745],radius:120,load:()=>import("./west-street-s05cb9bq.js")},{id:"thu-main-building",view:{azimuth:0},campus:"thu",replaces:["way/79699845"],load:()=>import("./main-building-qh3h88kk.js")},{id:"thu-old-library",view:{azimuth:-125,front:[1223,-1297]},campus:"thu",replaces:["relation/20779765"],load:()=>import("./old-library-6p7m94cy.js")},{id:"thu-new-xuetang",view:{azimuth:-90},campus:"thu",replaces:["way/158112141"],load:()=>import("./new-xuetang-0qknah9a.js")},{id:"thu-gongzi-precinct",view:{azimuth:0},campus:"thu",replaces:["way/856849934","way/1059165152","way/1059165153","way/1059165154","way/1059165155","way/1059165156","way/1059165157","way/1059165158","way/1059165159","way/1059165160","way/1059165161","way/1059165162","way/1059165163","way/1059165164","way/1059165165","way/1059165166","way/1059165167"],load:()=>import("./gongzi-precinct-h9hz8xns.js")},{id:"thu-main-wings",view:{azimuth:0},campus:"thu",replaces:["way/79699846","way/84653294","way/79699857","way/79699868","way/743595593","way/84653292","way/743595592","way/79699858"],load:()=>import("./main-wings-g0qghbjg.js")},{id:"thu-zijing",view:{azimuth:20},campus:"thu",replaces:["way/79696972","way/79696973","way/79696974","way/79696964","way/79696965","way/79696966","way/79696968","way/79696969","way/79696955","way/79696956","way/79696957","way/79696958","way/79696959"],load:()=>import("./zijing-6ya35185.js")},{id:"thu-guanchou",view:{azimuth:90},campus:"thu",replaces:["way/33432033"],load:()=>import("./guanchou-hmmsb7kr.js")},{id:"thu-science-hall",view:{azimuth:90},campus:"thu",replaces:["way/79701310"],load:()=>import("./science-hall-0t102g8f.js")},{id:"thu-tongfang",view:{azimuth:-90},campus:"thu",replaces:["way/226633636"],load:()=>import("./tongfang-2vaf0y49.js")},{id:"thu-second-teaching",view:{azimuth:90},campus:"thu",replaces:["way/79701309"],load:()=>import("./second-teaching-0gwfa92x.js")},{id:"thu-west-lecture",view:{azimuth:90},campus:"thu",replaces:["way/80716732"],load:()=>import("./west-lecture-ccvq8ja9.js")},{id:"thu-chemistry",view:{azimuth:0},campus:"thu",replaces:["way/83801034"],load:()=>import("./chemistry-ys6g0w07.js")},{id:"thu-mechanical",view:{azimuth:0},campus:"thu",replaces:["way/83810378"],load:()=>import("./mechanical-8qxvhkx2.js")},{id:"thu-zijingyuan",view:{azimuth:0},campus:"thu",replaces:["way/79696970"],load:()=>import("./c-zijingyuan-y55y24ka.js")},{id:"thu-taoliyuan",view:{azimuth:60},campus:"thu",replaces:["way/79696971"],load:()=>import("./c-taoliyuan-za1951m1.js")},{id:"thu-qingfenyuan",view:{azimuth:-90},campus:"thu",replaces:["way/544328791"],load:()=>import("./c-qingfenyuan-gera8dv7.js")},{id:"thu-guanchou-front",campus:"thu",replaces:[],at:[1079,-1508],radius:52,load:()=>import("./canteen-fronts-phc8v11x.js").then(($)=>({default:$.GUANCHOU}))},{id:"thu-qingfen-front",campus:"thu",replaces:[],at:[1512,-1398],radius:52,load:()=>import("./canteen-fronts-phc8v11x.js").then(($)=>({default:$.QINGFEN}))},{id:"thu-taoli-front",campus:"thu",replaces:[],at:[1396,-1969],radius:52,load:()=>import("./canteen-fronts-phc8v11x.js").then(($)=>({default:$.TAOLI}))},{id:"thu-sixth-teaching",view:{azimuth:0},campus:"thu",replaces:["way/79701106","way/83690464","way/79701107"],load:()=>import("./sixth-teaching-7j6ypzy0.js")},{id:"thu-north-library",view:{azimuth:180},campus:"thu",replaces:["way/852646108"],load:()=>import("./north-library-z3p4febw.js")},{id:"thu-gymnasium",view:{azimuth:0},campus:"thu",replaces:["way/83799756"],load:()=>import("./gymnasium-k2xvkgb9.js")},{id:"thu-art-academy",view:{azimuth:0},campus:"thu",replaces:["relation/19719020"],load:()=>import("./art-academy-4bm4pyb3.js")},{id:"thu-jinchun-island",view:{azimuth:180},campus:"thu",replaces:["way/1059178271","way/1359847314"],load:()=>import("./jinchun-island-nrh098mt.js")},{id:"thu-lotus-hetang",campus:"thu",replaces:[],at:[827,-929],radius:120,load:()=>import("./lotus-h9m3ybwf.js")},{id:"thu-lotus-shuimu",campus:"thu",replaces:[],at:[1064,-1123],radius:66,load:()=>import("./lotus-h9m3ybwf.js")},{id:"thu-ziqing-pavilion",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7988878983",at:[1136.99,-1125.07],radius:5,load:()=>import("./ziqing-pavilion-nex38z88.js")},{id:"thu-south-gate",view:{azimuth:0},campus:"thu",replaces:[],place:"node/7959888855",at:[1436.94,-538.2],radius:14,load:()=>import("./south-gate-da1cyr5m.js")},{id:"thu-teaching-34",view:{azimuth:0},campus:"thu",replaces:["way/79701125","way/79701097","way/79700261"],load:()=>import("./teaching-34-v2npgvnk.js")},{id:"thu-west-gym",view:{azimuth:94},campus:"thu",replaces:["way/226623363"],load:()=>import("./west-gym-vq003x4h.js")},{id:"thu-wen-pavilion",view:{azimuth:0,tilt:28,extent:40},campus:"thu",replaces:[],place:"node/7988927186",at:[1168.21,-1166.87],radius:10,load:()=>import("./wen-pavilion-efn1sdd2.js")},{id:"thu-east-gate",floodlit:0.55,view:{azimuth:0,tilt:22,extent:62},campus:"thu",replaces:["way/1128051495","way/1128051496"],place:"node/1363454895",at:[1931,-350],radius:30,load:()=>import("./east-gate-g5hwhtjc.js")},{id:"thu-first-teaching",view:{azimuth:40,tilt:24,extent:80},campus:"thu",replaces:["way/79701306"],load:()=>import("./first-teaching-8sm1sk65.js")},{id:"thu-new-hydraulics",view:{azimuth:0,tilt:28},campus:"thu",replaces:["way/85379557"],load:()=>import("./new-hydraulics-jbayex76.js")},{id:"thu-science-complex",view:{azimuth:180,tilt:30},campus:"thu",replaces:["relation/20710857"],load:()=>import("./science-complex-hjsknypw.js")},{id:"thu-moonlight-pavilion",view:{azimuth:-135,tilt:24,extent:34},campus:"thu",replaces:[],place:"node/9756407865",at:[854.44,-1001.08],radius:8,load:()=>import("./moonlight-pavilion-zme0yem1.js")},{id:"thu-east-field",view:{azimuth:-90,tilt:26},campus:"thu",replaces:["way/84832395","way/1341534349","way/80716194","way/1341534350"],at:[1890,-1383],radius:95,load:()=>import("./east-field-by2x8w9d.js")},{id:"thu-dianji",view:{azimuth:-90},campus:"thu",replaces:["way/85379553"],load:()=>import("./dianji-03a2a7h1.js")},{id:"thu-tumu",view:{azimuth:180},campus:"thu",replaces:["way/83990426"],load:()=>import("./tumu-a7p67qgf.js")},{id:"thu-lee-shau-kee",view:{azimuth:-45,extent:130},campus:"thu",replaces:["relation/10327870"],load:()=>import("./lee-shau-kee-hpcjg2xv.js")},{id:"thu-yifu-library",view:{azimuth:0},campus:"thu",replaces:["relation/20779764"],load:()=>import("./yifu-library-jgrwhj7j.js")},{id:"thu-architecture-hall",view:{azimuth:0,extent:120},campus:"thu",replaces:["way/80342017"],load:()=>import("./architecture-hall-5tse7656.js")},{id:"thu-zhaolan",view:{azimuth:0},campus:"thu",replaces:["way/1378009826","way/1378009799","way/1378009800","way/1378009813","way/1378009814","way/1378009815","way/1378009823","way/1378009824","way/1378009827","way/1378009828","way/1378009829","way/1378009830"],load:()=>import("./zhaolan-sgzm4f15.js")}],i3=[8000,20000,40000],O7=[[453.4,134.8,7]];function a3($){let Z=j8.find((X)=>X.view&&(X.replaces.includes($)||X.place===$||X.clip?.model===$));return Z?{tilt:25,...Z.view}:null}function s3($={}){let Z={...L2,map:{value:$.map||null},hasMap:{value:$.map?1:0},tintColor:{value:new g2.Vector3(...C7($.color??16777215))},snowCover:{value:$.snow??0.9},wetness:{value:$.wet??0.35},alphaCut:{value:$.alphaTest??0},glow:{value:$.glow??($.alphaTest?0:1)},hiddenTex:{value:$.hidden||null},hiddenCount:{value:$.hiddenCount||1},flood:{value:new g2.Vector3($.flood?.strength??0,$.flood?.base??0,$.flood?.reach??5.5)},fillAmount:{value:$.fill??($.vine||$.lawn?0:0.3)}},X={};if($.flat)X.FLAT=1;if($.batch)X.BATCH=1;if($.vine)X.VINE=1;if($.lawn)X.LAWN=1;return new g2.ShaderMaterial({uniforms:Z,vertexColors:!0,side:$.side??g2.FrontSide,defines:X,vertexShader:`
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
      ${R1}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount;uniform vec3 tintColor;uniform vec3 flood;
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
          c+=flood.x*envDark*ink*vec3(1.,.70,.40)*exp(-rise/flood.z)*(abs(n.y)<.5?1.:.35);
        }
        #endif
        c+=vGlow*envDark*vec3(.80,.56,.28);
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`})}var r3=new WeakMap;function L7($){if(r3.has($))return r3.get($);let Z=$.image,X=Math.max(8,Math.min(256,Z?.width||0,Z?.height||0)),W=()=>[1,1,1,1];try{let I=document.createElement("canvas");I.width=I.height=X;let J=I.getContext("2d",{willReadFrequently:!0});J.drawImage(Z,0,0,X,X);let G=J.getImageData(0,0,X,X).data,Q=new Float64Array((X+1)*(X+1)*4);for(let N=0;N<X;N++)for(let Y=0;Y<X;Y++)for(let B=0;B<4;B++){let V=((N+1)*(X+1)+Y+1)*4+B;Q[V]=G[(N*X+Y)*4+B]/255+Q[V-4]+Q[V-(X+1)*4]-Q[V-(X+1)*4-4]}let D=(N,Y,B,V,U)=>{let A=(B-N)*(V-Y);for(let P=0;P<4;P++)U[P]+=Q[(V*(X+1)+B)*4+P]-Q[(Y*(X+1)+B)*4+P]-Q[(V*(X+1)+N)*4+P]+Q[(Y*(X+1)+N)*4+P];return A},H=(N,Y)=>{if(Y-N>=1)return[[0,X]];let B=N-Math.floor(N),V=B+(Y-N),U=Math.floor(B*X),A=Math.max(U+1,Math.ceil(V*X));return A<=X?[[U,A]]:[[U,X],[0,A-X]]};W=(N,Y,B,V)=>{let U=[0,0,0,0],A=0;if($.flipY){let P=1-V;V=1-Y,Y=P}for(let[P,j]of H(N,B))for(let[F,_]of H(Y,V))A+=D(P,F,j,_,U);return U.map((P)=>P/Math.max(1,A))}}catch{}return r3.set($,W),W}function g6($,Z){let X=[],W=[],I=[],J=[];$.updateMatrixWorld(!0);let G=new g2.Vector3;return $.traverse((Q)=>{if(!Q.isMesh)return;let D=Q.geometry.index?Q.geometry.toNonIndexed():Q.geometry,H=Q.material.uniforms||{},N=D.attributes.position,Y=D.attributes.color,B=D.attributes.uv,V=H.hasMap?.value>0.5?H.map.value:null,U=V?L7(V):null,A=H.tintColor?.value||{x:1,y:1,z:1},P=H.glow?.value||0,j=H.flood?.value;for(let F=0;F+2<N.count;F+=3){let _=[1,1,1,1];if(U&&B){let E=[B.getX(F),B.getX(F+1),B.getX(F+2)],O=[B.getY(F),B.getY(F+1),B.getY(F+2)];_=U(Math.min(...E),Math.min(...O),Math.max(...E)+0.0001,Math.max(...O)+0.0001)}for(let E=F;E<F+3;E++){G.fromBufferAttribute(N,E).applyMatrix4(Q.matrixWorld),X.push(G.x,G.y,G.z);let O=Y?Y.getX(E):1,S=Y?Y.getY(E):1,q=Y?Y.getZ(E):1;W.push(O*A.x*_[0],S*A.y*_[1],q*A.z*_[2]);let Y2=j?.x>0?j.x*Math.exp(-Math.max(0,G.y-j.y)/j.z)*(0.3*O*A.x*_[0]+0.59*S*A.y*_[1]+0.11*q*A.z*_[2])*1.1:0;I.push(P*(1-_[3])+Y2),J.push(Z)}}}),{pos:X,col:W,glow:I,slots:J}}function C7($){let Z=typeof $==="string"?parseInt($.slice(1),16):$;return[(Z>>16&255)/255,(Z>>8&255)/255,(Z&255)/255]}function b6($,Z){let X=[],W=0;for(let Y of $){let B=Y.geometry;if(B.index)B=B.toNonIndexed();if(Y.matrix)B=B.clone().applyMatrix4(Y.matrix);if(!B.attributes.normal)B.computeVertexNormals();let V=B.attributes.position.array,U=B.attributes.normal.array,A=B.attributes.uv?.array,P=V.length/3;if(Y.uv){let[j,F,_,E]=Y.uv,O=new Float32Array(P*2);for(let S=0;S<P;S++){let q=A?Math.min(1,Math.max(0,A[2*S])):0.5,Y2=A?Math.min(1,Math.max(0,A[2*S+1])):0.5;O[2*S]=j+q*_,O[2*S+1]=F+(1-Y2)*E}A=O}X.push({part:Y,p:V,n:U,uv:A,count:P}),W+=P}let I=new Float32Array(W*3),J=new Float32Array(W*3),G=new Float32Array(W*3),Q=new Float32Array(W*2),D=0;for(let{part:Y,p:B,n:V,uv:U,count:A}of X){if(I.set(B,D*3),J.set(V.length===B.length?V:V.subarray(0,B.length),D*3),Y.colors)G.set(Y.colors.length>A*3?Y.colors.slice(0,A*3):Y.colors,D*3);else{let[P,j,F]=C7(Y.color??16777215);for(let _=D*3,E=(D+A)*3;_<E;_+=3)G[_]=P,G[_+1]=j,G[_+2]=F}if(U)Q.set(U.length>A*2?U.subarray(0,A*2):U,D*2);D+=A}let H=new g2.BufferGeometry;H.setAttribute("position",new g2.BufferAttribute(I,3)),H.setAttribute("normal",new g2.BufferAttribute(J,3)),H.setAttribute("color",new g2.BufferAttribute(G,3)),H.setAttribute("uv",new g2.BufferAttribute(Q,2)),H.computeBoundingSphere(),H.computeBoundingBox();let N=new g2.Mesh(H,Z);return N.layers.enable(2),N}function x6($){let Z=0;return $.traverse((X)=>{if(X.isMesh){let W=X.geometry;Z+=(W.index?W.index.count:W.attributes.position.count)/3}}),Z}function S8($){$.traverse((Z)=>{if(Z.geometry)Z.geometry.dispose();let X=Array.isArray(Z.material)?Z.material:Z.material?[Z.material]:[];for(let W of X){for(let I of Object.keys(W.uniforms||{}))if(I==="map"&&W.uniforms.map.value)W.uniforms.map.value.dispose();W.dispose()}})}function R7($,Z,X,W,I=()=>{}){let J=0,G=()=>{clearTimeout(J),J=setTimeout(I,700)};if(new URLSearchParams(location.hash.slice(1)).get("landmarks")==="0")return{update(){},pick(){},top(){return null},dispose(){}};let Q=new g2.Group;Q.name="landmarks",$.add(Q);let D=new g2.Frustum,H=new g2.Matrix4,N=[];for(let M of j8){if(!M.load)continue;let k=Z.find((l)=>l.campus===M.campus);if(!k)continue;let f=M.replaces.map((l)=>k.models.find((E2)=>E2.id===l)).filter(Boolean);if(M.replaces.length&&!f.length)continue;let J2=M.clip&&k.models.find((l)=>l.id===M.clip.model);if(M.clip&&!J2)continue;if(J2&&!f.length)f.push(J2);let Z2=new g2.Box3;if(f.length&&!M.at)for(let l of f)Z2.expandByPoint(new g2.Vector3(...l.bounds.slice(0,3))),Z2.expandByPoint(new g2.Vector3(...l.bounds.slice(3)));else{let[l,E2]=M.at,R=X(l,E2),m=M.radius;Z2.set(new g2.Vector3(l-m,R-1,E2-m),new g2.Vector3(l+m,R+m*1.5,E2+m))}let o=f[0],d=o?{origin:o.origin,bounds:o.bounds,ground:o.bounds[1],center:{x:(o.bounds[0]+o.bounds[3])/2,z:(o.bounds[2]+o.bounds[5])/2},size:{x:o.bounds[3]-o.bounds[0],y:o.bounds[4]-o.bounds[1],z:o.bounds[5]-o.bounds[2]}}:{origin:[M.at[0],X(...M.at),M.at[1]],bounds:Z2.min.toArray().concat(Z2.max.toArray()),ground:X(...M.at),center:{x:M.at[0],z:M.at[1]},size:{x:M.radius*2,y:M.radius*1.5,z:M.radius*2}};N.push({spec:M,region:k,anchor:d,box:Z2,size:Z2.getSize(new g2.Vector3).length(),module:null,loading:!1,failed:0,built:new Map,pending:new Map,prebuilt:new Map,shown:null,hidden:!1,slot:N.length,baked:null})}let Y=Math.max(1,N.length),B=new Uint8Array(Y).fill(255),V=new g2.DataTexture(B,Y,1,g2.RedFormat,g2.UnsignedByteType);V.needsUpdate=!0;let U=s3({batch:!0,flat:!0,side:g2.DoubleSide,snow:0.8,wet:0.4,hidden:V,hiddenCount:Y}),A=new Map,P=!1;function j(M,k){let f=k?255:0;if(B[M.slot]===f)return;B[M.slot]=f,V.needsUpdate=!0}function F(){P=!1;for(let[M,k]of A){if(!k.dirty)continue;k.dirty=!1;let f=N.filter((n)=>n.spec.campus===M&&n.baked),J2=f.reduce((n,a)=>n+a.baked.slots.length,0),Z2=new Float32Array(J2*3),o=new Float32Array(J2*3),d=new Float32Array(J2),l=new Float32Array(J2),E2=0;for(let n of f)Z2.set(n.baked.pos,E2*3),o.set(n.baked.col,E2*3),d.set(n.baked.glow,E2),l.set(n.baked.slots,E2),E2+=n.baked.slots.length;let R=new g2.BufferGeometry;R.setAttribute("position",new g2.BufferAttribute(Z2,3)),R.setAttribute("color",new g2.BufferAttribute(o,3)),R.setAttribute("glowAmount",new g2.BufferAttribute(d,1)),R.setAttribute("slot",new g2.BufferAttribute(l,1)),R.setAttribute("normal",new g2.BufferAttribute(new Float32Array(J2*3),3)),R.setAttribute("uv",new g2.BufferAttribute(new Float32Array(J2*2),2));let m=new g2.Box3;for(let n of f)m.union(n.baked.box);if(R.boundingBox=m,R.boundingSphere=m.isEmpty()?new g2.Sphere:m.getBoundingSphere(new g2.Sphere),k.mesh)k.mesh.geometry.dispose(),k.mesh.geometry=R;else{k.mesh=new g2.Mesh(R,U),k.mesh.renderOrder=n1,k.mesh.layers.enable(2),k.mesh.userData.batch=M,k.mesh.frustumCulled=!0;let n=k.mesh;B8(n,()=>{Q.add(n),G(),W()})}}G(),W()}function _(M,k){M.baked=g6(k,M.slot),M.baked.box=F7(M.baked.pos),M.baked.textureSize=J1().textureSize,S8(k);let f=A.get(M.spec.campus)||{mesh:null,dirty:!1};if(A.set(M.spec.campus,f),f.dirty=!0,!P)P=!0,setTimeout(F,120)}function E(M,k,f=!1){let Z2=J1().textureSize,o=[];return{THREE:g2,detail:k,budget:i3[k],anchor:M.anchor,ground:X,textureSize:Z2,paints:o,material:M.spec.floodlit?(d)=>s3({flood:{strength:M.spec.floodlit,base:M.anchor.ground,reach:M.spec.floodReach},...d}):s3,merge:b6,dispose:S8,canvas(d,l,E2){let R=Math.min(1,Z2/Math.max(d,l)),m=document.createElement("canvas");m.width=Math.max(1,Math.round(d*R)),m.height=Math.max(1,Math.round(l*R));let n=m.getContext("2d",f?{willReadFrequently:!0}:void 0);n.scale(R,R);for(let F2 of[E2].flat())o.push({c:n,draw:F2,args:[d,l]});let a=new g2.CanvasTexture(m);return o.textures=[...o.textures||[],a],a.flipY=!1,a.anisotropy=4,a.wrapS=a.wrapT=g2.RepeatWrapping,a}}}let O=null;function S(M,k,f=!1){let J2=f?"far":k,Z2=J1().textureSize,o=M.prebuilt.get(J2);if(o){if(M.prebuilt.delete(J2),o.textureSize===Z2)return o.object;S8(o.object)}if(O)return null;try{let d=E(M,k,f),l=M.module.build(d),E2=x6(l);if(E2>i3[k])console.warn("Landmark",M.spec.id,"detail",k,"uses",E2,"triangles (budget",i3[k]+")");let R=[...d.paints];if(f)for(let m of d.paints.textures||[])R.push(()=>L7(m));if(!R.length)return l;return O={entry:M,key:J2,object:l,steps:R,textures:d.paints.textures||[],textureSize:Z2,bake:f},null}catch(d){return console.error("Landmark",M.spec.id,d),M.failed=Date.now()+60000,null}}function q(){let M=O,k=performance.now(),f=k+8;try{do{if(M.ops){if(M.at=E7(M.ops.c,M.ops.list,M.at,f),M.at<M.ops.list.length)break;M.ops=null;continue}if(performance.now()>k+3)break;let J2=M.steps.shift();if(typeof J2==="function"){J2();continue}let Z2=A7(J2.c,J2.draw,J2.args);if(Z2)M.ops={c:J2.c,list:Z2},M.at=0;else J2.draw(J2.c,...J2.args)}while((M.steps.length||M.ops)&&performance.now()<f)}catch(J2){return console.error("Landmark",M.entry.spec.id,J2),M.entry.failed=Date.now()+60000,O=null,S8(M.object),!0}if(M.steps.length||M.ops)return!1;for(let J2 of M.textures)J2.needsUpdate=!0;return O=null,M.entry.prebuilt.set(M.key,{object:M.object,textureSize:M.textureSize}),!0}let Y2=(M,k,f)=>{let J2=J1().textureSize;if(f)return M.baked?.textureSize===J2;return(M.pending.get(k)||M.built.get(k))?.userData.textureSize===J2};function K2(M,k,f){let J2=f?"far":k;if(M.shown===J2&&Y2(M,k,f))return;if(f){if(!Y2(M,0,!0)){let Z2=S(M,0,!0);if(!Z2)return;_(M,Z2)}for(let Z2 of M.built.values())Z2.visible=!1;j(M,!1)}else{if(!Y2(M,k,!1)){let Z2=J1().textureSize,o=S(M,k);if(!o)return;o.userData.textureSize=Z2,o.name=M.spec.id,o.traverse((d)=>{if(d.isMesh){if(!d.userData.noShadow)d.layers.enable(2);if(d.userData.landmark=M,!d.material.transparent)d.renderOrder=n1}}),M.pending.set(k,o),B8(o,()=>{if(M.pending.get(k)!==o){S8(o);return}M.pending.delete(k);let d=M.built.get(k);if(d)Q.remove(d),S8(d);M.built.set(k,o),o.visible=M.shown===k,Q.add(o),G(),W()})}for(let[Z2,o]of M.built)o.visible=Z2===k;j(M,!0)}if(M.shown=J2,!M.hidden){M.hidden=!0;for(let Z2 of M.spec.replaces)M.region.architecture.replace(Z2,!0);if(M.spec.clip){let Z2=M.anchor.ground;M.clipBoxes??=M.spec.clip.boxes.map(([o,d,l,E2,R,m])=>[o,d+Z2,l,E2,R+Z2,m]),M.region.architecture.clip(M.spec.clip.model,M.clipBoxes,!0)}G()}W()}let e=new Map,$2=0,b=globalThis.requestIdleCallback?(M)=>requestIdleCallback(M,{timeout:250}):(M)=>setTimeout(M,30);function p(){if($2=0,O){if(q()){if(t)X2(...t)}if(O||e.size)$2=b(p);return}let M=null;for(let[k,f]of e)if(!M||f.priority>M[1].priority)M=[k,f];if(!M)return;if(e.delete(M[0]),K2(M[0],M[1].detail,M[1].far),e.size||O)$2=b(p)}function h(M,k,f,J2){if(Y2(M,k,f)){e.delete(M),K2(M,k,f);return}if(e.set(M,{detail:k,far:f,priority:J2}),!$2)$2=b(p)}function C(M){if(M.shown===null)return;for(let k of M.built.values())k.visible=!1;if(M.baked)j(M,!1);M.shown=null,W()}let t=null;function X2(M,k,f){t=[M,k,f],H.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),D.setFromProjectionMatrix(H);let J2=J1();for(let Z2 of N){if(!D.intersectsBox(Z2.box)){e.delete(Z2),C(Z2);continue}let o=Z2.size*k.clientHeight/f,d=Math.min(J2.landmarkDetail,o>520?2:o>140?1:0),l=o<=140;if(Z2.module){h(Z2,d,l,o);continue}if(Z2.loading||Date.now()<Z2.failed)continue;Z2.loading=!0,Z2.spec.load().then((E2)=>{if(Z2.module=E2.default,Z2.loading=!1,t)X2(...t)}).catch((E2)=>{Z2.loading=!1,Z2.failed=Date.now()+30000,console.warn("Landmark module",Z2.spec.id,E2)})}}q1(()=>{let M=J1();for(let k of N){for(let[f,J2]of k.built)if(f>M.landmarkDetail){if(Q.remove(J2),S8(J2),k.built.delete(f),k.shown===f)k.shown=null}for(let f of k.pending.keys())if(f>M.landmarkDetail)k.pending.delete(f)}if(t)X2(...t)});let B2=new WeakMap;return{update:X2,state(){let M=t;if(!M)return[];return N.filter((k)=>D.intersectsBox(k.box)).map((k)=>({id:k.spec.id,shown:k.shown,pixels:Math.round(k.size*M[1].clientHeight/M[2]),queued:e.has(k),built:[...k.built.keys()],painting:O?.entry===k}))},top(M){let k=N.find((J2)=>J2.spec.place===M||J2.spec.replaces.includes(M)||J2.spec.clip?.model===M),f=k&&[...k.built.values()].find((J2)=>J2.visible);if(!f)return null;if(!B2.has(f))B2.set(f,new g2.Box3().setFromObject(f).max.y);return B2.get(f)},pick(M){let k=M.intersectObjects(Q.children.filter((f)=>f.visible),!0);for(let f of k){let J2=f.object.userData.landmark;if(f.object.userData.batch){if(J2=N[f.object.geometry.attributes.slot.getX(f.face.a)],!J2||B[J2.slot])continue}if(!J2)continue;let Z2=J2.spec.place||J2.spec.replaces[0]||J2.spec.clip?.model;if(Z2)return{id:Z2,distance:f.distance}}},group:Q}}var t3=["sophora","poplar","ginkgo","maple","willow","pine","lacebark","juniper","cedar","blossom","plane"],d8=[{count:12,span:130,radius:64,detail:0.5},{count:32,span:220,radius:100,detail:0.65},{count:56,span:300,radius:130,detail:0.78},{count:8000,span:400,radius:420,detail:0.78,flat:!0}],T7=800,z8={...L2,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]}},q7=`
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
}`,S7=`
${R1}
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
}`;async function f6($){let Z=await W1("art/3d/"+$,{read:"blob"});return new Response(Z.stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}function v6($,Z,X){let W=Z.templates[X],J=W.vertexCount,G=W.vertexOffset*16,Q=new DataView($),D=new Float32Array(J*3),H=new Int8Array(J*3),N=new Uint16Array(J*2),Y=new Uint8Array(J),B=new Uint8Array(J),V=new Uint8Array(J);for(let A=0;A<J;A++){let P=G+A*16;for(let j=0;j<3;j++)D[3*A+j]=Q.getInt16(P+2*j,!0)/64,H[3*A+j]=Q.getInt8(P+6+j);Y[A]=Q.getUint8(P+9),N[2*A]=Q.getUint16(P+10,!0),N[2*A+1]=Q.getUint16(P+12,!0),B[A]=Q.getUint8(P+14),V[A]=Q.getUint8(P+15)}let U=new w2.BufferGeometry;return U.setAttribute("position",new w2.BufferAttribute(D,3)),U.setAttribute("normal",new w2.BufferAttribute(H,3,!0)),U.setAttribute("uv",new w2.BufferAttribute(N,2,!0)),U.setAttribute("kind",new w2.BufferAttribute(Y,1)),U.setAttribute("drop",new w2.BufferAttribute(B,1)),U.setAttribute("ao",new w2.BufferAttribute(V,1)),U.setIndex(new w2.BufferAttribute(new Uint16Array($,Z.vertexBytes+W.indexOffset*2,W.indexCount),1)),U}function y6($){let Z=$.attributes.kind.array,X=$.attributes.position.array,W=$.index.array,I=[],J=[];for(let V=0;V<Z.length;V++)if(Z[V]===2)J.push(V);for(let V=0;V<W.length;V+=3)if(Z[W[V]]===4)I.push(W[V],W[V+1],W[V+2]);if(J.length<8)return null;let G=0,Q=0,D=J[0],H=J[0];for(let V of J){if(G+=X[V*3],Q+=X[V*3+2],X[V*3+1]>X[D*3+1])D=V;if(X[V*3+1]<X[H*3+1])H=V}G/=J.length,Q/=J.length;let N=[,,,,,,].fill(-1),Y=[,,,,,,].fill(-1);for(let V of J){if(V===D||V===H)continue;let U=X[V*3]-G,A=X[V*3+2]-Q,P=U*U+A*A,j=Math.floor((Math.atan2(A,U)/Math.PI+1)*3)%6;if(P>Y[j])Y[j]=P,N[j]=V}let B=N.filter((V)=>V>=0);if(B.length<3)return null;for(let V=0;V<B.length;V++){let U=B[V],A=B[(V+1)%B.length];I.push(D,U,A,H,A,U)}return I}function h6($,Z,X){let J=[[-0.35,0,0],[-0.35,0.6375,0],[-0.21,0.75,0],[0.21,0.75,0],[0.35,0.6375,0],[0.35,0,0]],G=[[-1,0],[-0.9,0.45],[-0.3,0.95],[0.3,0.95],[0.9,0.45],[1,0]],Q=[150,170,230,230,170,150],D=[0.5,0.75,0.5,0.6666666666666666],H=[],N=[],Y=[],B=[],V=[],U=[],A=[],P=[];for(let _ of $){let E=0,O=Math.abs(Math.sin(_[0][0]*12.9898+_[0][1]*78.233)*43758.5453)%1;for(let S=0;S<_.length;S++){let[q,Y2]=_[S],[K2,e]=_[Math.max(0,S-1)],[$2,b]=_[Math.min(_.length-1,S+1)],p=$2-K2,h=b-e,C=Math.hypot(p,h)||1;if(p/=C,h/=C,S)E+=Math.hypot(q-K2,Y2-e);let t=h,X2=-p,B2=Z(q,Y2),M=D[0]+(D[1]-D[0])*Math.abs(E/4%2-1),k=H.length/3;if(J.forEach(([f,J2],Z2)=>{H.push(q+t*f,B2+J2,Y2+X2*f),N.push(Math.round(t*G[Z2][0]*127),Math.round(G[Z2][1]*127),Math.round(X2*G[Z2][0]*127)),Y.push(Math.round(M*65535),Math.round((D[2]+(D[3]-D[2])*Z2/5)*65535)),B.push(2),V.push(0),U.push(Q[Z2]),A.push(6,O,1)}),S)for(let f=0;f<5;f++){let J2=k-6+f,Z2=k+f;P.push(J2,Z2,J2+1,J2+1,Z2,Z2+1)}}}let j=new w2.BufferGeometry;j.setAttribute("position",new w2.BufferAttribute(new Float32Array(H),3)),j.setAttribute("normal",new w2.BufferAttribute(new Int8Array(N),3,!0)),j.setAttribute("uv",new w2.BufferAttribute(new Uint16Array(Y),2,!0)),j.setAttribute("kind",new w2.BufferAttribute(new Uint8Array(B),1)),j.setAttribute("drop",new w2.BufferAttribute(new Uint8Array(V),1)),j.setAttribute("ao",new w2.BufferAttribute(new Uint8Array(U),1)),j.setAttribute("treeInfo",new w2.BufferAttribute(new Float32Array(A),3)),j.setIndex(new w2.BufferAttribute(new Uint32Array(P),1)),j.computeBoundingSphere();let F=new w2.Mesh(j,X);return F.renderOrder=n1,F.layers.enable(3),F}function e3($,Z,X,W,I,J,G=new Set,Q=[]){let D=new w2.Group;$.add(D);let H=new Set(P7.map(([d,l])=>d+","+l)),N=(d)=>O7.some(([l,E2,R])=>(d[1]-l)**2+(d[2]-E2)**2<R*R),Y=[],B=[];Z.forEach((d,l)=>{if(!H.has(d[1]+","+d[2])&&!N(d)&&!G.has(d))Y.push(d),B.push(Number(I[l])||0)});let V=new Uint8Array(Y.length),U=new Uint8Array(Y.length),A=new w2.ShaderMaterial({uniforms:z8,vertexShader:q7,fragmentShader:S7,side:w2.DoubleSide,defines:{INSTANCED:1}}),P=new w2.ShaderMaterial({uniforms:z8,vertexShader:q7,fragmentShader:S7,side:w2.DoubleSide}),j=new w2.Object3D,F=new Map,_=new Map,E=!1,O,S=d8[J1().treeDetail]||d8[2],q=[],Y2=!1,K2=null,e=!1,$2=()=>!J1().treeDetail,b=new Set,p=0,h=(d)=>Math.abs(Math.round(d[1]*7+d[2]*13))%2,C=(d)=>Math.abs(Math.sin(d[1]*12.9898+d[2]*78.233)*43758.5453)%1,t=(d)=>{let[,l,E2,R]=d;return j.position.set(l,W(l,E2),E2),j.rotation.set(0,Math.abs(l*19+E2*37)%6.28,0),j.scale.setScalar(R),j.updateMatrix(),j.matrix};function X2(d){let l=B[d];return l===1?5:l===2?7:l===3?4:l===4?2:l===5?9:0}let B2=r1.then(()=>Promise.all([f6("trees-species.bin.gz"),W1("art/3d/trees-species.json"),fetch("art/environment/tree-species.json").then((d)=>d.ok?d.json():null).catch(()=>null),p1(()=>T1("art/3d/tree-atlas.webp")),F8()])).then(([d,l,E2,R])=>{R.flipY=!1,R.anisotropy=4,R.generateMipmaps=!0,R.minFilter=w2.LinearMipmapLinearFilter,z8.treeAtlas.value=R,z8.treeBark.value=l.barkCells.map((F2)=>new w2.Vector4(...F2));let m=new Map;Z.forEach((F2,_2)=>m.set(F2,_2)),Y.forEach((F2,_2)=>{let D2=E2?.species?.[m.get(F2)];V[_2]=D2===void 0?X2(_2):parseInt(D2,36),U[_2]=E2?.paint?.[m.get(F2)]==="1"?16:0;let z=E2?.scale?.[m.get(F2)];if(z)Y[_2]=[F2[0],F2[1],F2[2],z]});let n=new Map,a=(F2)=>{if(!n.has(F2))n.set(F2,v6(d,l,F2));return n.get(F2)};if(K2=(F2)=>{for(let R2 of q)D.remove(R2),R2.geometry.dispose();q=[],F.clear(),Y2=F2;let _2=new Map;Y.forEach((R2,p2)=>{let m2=[Math.floor(R2[1]/T7),Math.floor(R2[2]/T7)].join("/");if(!_2.has(m2))_2.set(m2,[]);_2.get(m2).push(p2)});let D2=new w2.Vector3,z=new w2.Vector3,C2=new w2.Matrix3;for(let R2 of _2.values()){let p2=0,m2=0,o2=0,l2=R2.map((S2)=>{let x=a(t3[V[S2]]+(F2?"-farlow-":"-far-")+h(Y[S2]));return p2+=x.attributes.position.count,m2+=x.index.count,x.userData.coarse??=y6(x)||Array.from(x.index.array),o2+=x.userData.coarse.length,x}),K1=new Float32Array(p2*3),T=new Int8Array(p2*3),w=new Uint16Array(p2*2),c=new Uint8Array(p2),v=new Uint8Array(p2),r=new Uint8Array(p2),N2=new Float32Array(p2*3),G2=new Uint32Array(m2),M2=new Uint32Array(o2),I2=0,q2=0,Q2=0;R2.forEach((S2,x)=>{let V2=l2[x],v2=V2.attributes.position.count,y2=t(Y[S2]).clone();C2.getNormalMatrix(y2);let c2=V2.attributes.position,e2=V2.attributes.normal;for(let j2=0;j2<v2;j2++)D2.fromBufferAttribute(c2,j2).applyMatrix4(y2).toArray(K1,3*(I2+j2)),z.set(e2.getX(j2),e2.getY(j2),e2.getZ(j2)).applyMatrix3(C2).normalize(),T[3*(I2+j2)]=Math.round(z.x*127),T[3*(I2+j2)+1]=Math.round(z.y*127),T[3*(I2+j2)+2]=Math.round(z.z*127),N2[3*(I2+j2)]=V[S2],N2[3*(I2+j2)+1]=C(Y[S2]),N2[3*(I2+j2)+2]=1;w.set(V2.attributes.uv.array,I2*2),c.set(V2.attributes.kind.array,I2),v.set(V2.attributes.drop.array,I2),r.set(V2.attributes.ao.array,I2);for(let j2=0;j2<V2.index.count;j2++)G2[q2+j2]=V2.index.array[j2]+I2;for(let j2 of V2.userData.coarse)M2[Q2++]=j2+I2;F.set(S2,{start:I2,count:v2,template:V2}),I2+=v2,q2+=V2.index.count});let P2=new w2.BufferGeometry;P2.setAttribute("position",new w2.BufferAttribute(K1,3)),P2.setAttribute("normal",new w2.BufferAttribute(T,3,!0)),P2.setAttribute("uv",new w2.BufferAttribute(w,2,!0)),P2.setAttribute("kind",new w2.BufferAttribute(c,1)),P2.setAttribute("drop",new w2.BufferAttribute(v,1)),P2.setAttribute("ao",new w2.BufferAttribute(r,1)),P2.setAttribute("treeInfo",new w2.BufferAttribute(N2,3)),P2.setIndex(new w2.BufferAttribute(G2,1));let O2=new w2.Mesh(P2,P);if(O2.renderOrder=n1,O2.layers.enable(3),O2.userData.full=P2.index,O2.userData.coarse=new w2.BufferAttribute(M2,1),e)P2.setIndex(O2.userData.coarse);O2.geometry.computeBoundingSphere(),D.add(O2),q.push(O2);for(let S2 of R2)F.get(S2).mesh=O2}for(let R2 of new Set([...b,...f]))M(R2,!1)},K2($2()),Q.length)D.add(h6(Q,W,P));for(let F2 of t3)for(let _2 of[0,1]){let D2=F2+"-near-"+_2,z=a(D2).clone();z.setAttribute("treeInfo",new w2.InstancedBufferAttribute(new Float32Array(Math.max(d8[2].count,S.count)*3),3));let C2=new w2.InstancedMesh(z,A,Math.max(d8[2].count,S.count));C2.renderOrder=n1,C2.layers.enable(3),C2.count=0,C2.frustumCulled=!1,D.add(C2),_.set(D2,C2)}if(E=!0,X(),J?.(),k)Z2(k);if(O)o(...O)}).catch((d)=>console.warn("Trees",d));function M(d,l){let{mesh:E2,start:R,count:m}=F.get(d),n=E2.geometry.attributes.kind,a=F.get(d).kinds??=n.array.slice(R,R+m);if(l)n.array.set(a,R);else n.array.fill(9,R,R+m);n.addUpdateRange(R,m),n.needsUpdate=!0}let k=null,f=new Set,J2=(d)=>{let l=d[1]-k.x,E2=d[2]-k.z,R=l*k.dx+E2*k.dz;return R>-k.r&&R<k.length&&Math.abs(l*k.dz-E2*k.dx)<k.r+3.4*d[3]};function Z2(d){if(k=d,!E)return;for(let l of f)if(!b.has(l))M(l,!0);if(f=new Set,k)Y.forEach((l,E2)=>{if(J2(l)){if(f.add(E2),!b.has(E2))M(E2,!1)}});if(p=0,O)o(...O);X()}function o(d,l){if(O=[d.clone(),l],!E)return;let E2=S.flat?S.radius:Math.min(S.radius,l*1.1+26),R=l<=S.span*(b.size?1.15:1)?Y.map((n,a)=>[Math.hypot(n[1]-d.x,n[2]-d.z),a]).filter(([n,a])=>n<E2&&!f.has(a)).sort((n,a)=>n[0]-a[0]).slice(0,S.count):[],m=new Set(R.map(([,n])=>n));if(Math.abs(l-p)<p*0.12&&m.size===b.size&&[...m].every((n)=>b.has(n)))return;for(let n of b)if(!m.has(n))M(n,!f.has(n));for(let n of _.values())n.count=0,n.visible=!1;for(let[n,a]of R){let F2=Y[a],_2=_.get(t3[V[a]]+"-near-"+h(F2)),D2=_2.geometry.attributes.treeInfo;if(_2.count>=_2.instanceMatrix.count)continue;if(!b.has(a))M(a,!1);_2.visible=!0;let z=S.flat?0:w2.MathUtils.smoothstep(n,E2*0.35,E2);D2.setXYZ(_2.count,V[a]+U[a],C(F2),S.detail*(1-0.7*z)),D2.needsUpdate=!0,_2.setMatrixAt(_2.count++,t(F2)),_2.instanceMatrix.needsUpdate=!0}b=m,p=l,X()}return q1((d,l)=>{if(S=d8[l.treeDetail]||d8[2],p=0,K2&&Y2!==!l.treeDetail)K2(!l.treeDetail),X();if(O)o(...O)}),{group:D,update:o,loaded:B2.then(()=>{},()=>{}),coarse(d){if(d===e)return;e=d;for(let l of q)l.geometry.setIndex(d?l.userData.coarse:l.userData.full)},cut(d){if(d!==k&&(d||k))Z2(d)},season(d,l){if(l!==void 0)z8.treeDay.value=l},renderShadow(d,l,E2){if(!E)return;let R=E2.layers.mask,m=l.background,n=d.autoClear;z8.treeDepth.value=1,E2.layers.set(3),l.background=null,d.autoClear=!1,d.render(l,E2),z8.treeDepth.value=0,E2.layers.mask=R,l.background=m,d.autoClear=n}}}var j7=()=>r2.tier!=="low",u6="2",O3=new Map;function p6($,Z){if(!O3.has($))O3.set($,W1($+"facade-layout.json"+z7(Z),{tries:3}).catch((X)=>{throw O3.delete($),X}));return O3.get($)}var z7=($)=>($?$+"&":"?")+"atlas="+u6;async function $0($,Z,X,W){let[I,...J]=await Promise.all([p6($,Z),...["colour","mask"].map((G)=>p1(()=>T1($+"facade-"+G+X+".webp"+z7(Z),{priority:W}),{tries:3}))]);for(let G of J)G.anisotropy=4;return{textures:J,layout:I}}var k7="orbit-worker.js?v=overview10";async function J0($,Z){let X=globalThis.campusWorkers?.pop()||null;if(!X&&typeof Worker==="function")X=new Worker(k7),X.onerror=(Y)=>{Y.preventDefault?.(),X.failed=!0};let W=await Z,I=W.geometryRevision?"?v="+encodeURIComponent(W.geometryRevision):"",J=$+"campus.bin.gz"+I,G=()=>W1(J,{read:"blob",options:{cache:"reload"},tries:3}),Q=h8($+"campus-first.bin.gz"),D=W1(Q||J,{read:"blob",fetcher:S1}).then((Y)=>({blob:Y}),(Y)=>({error:Y}));return{catalog:W,geometry:D,appearance:()=>$0($,I,"-preview").then((Y)=>({atlas:Y,full:!1}),()=>$0($,I,"").then((Y)=>({atlas:Y,full:!0}))).catch((Y)=>{return console.warn("Building appearance",$,Y),null}),revision:I,reload:G,full:Q?()=>W1(J,{read:"blob",tries:3}):null,worker:X}}function m6($=""){if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test($))return 0.72;if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test($))return 0.55;if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test($))return 0.42;if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test($))return 0.12;return 0.3}function Z0($,Z,X,W,I,J,G,Q,D=()=>""){let{catalog:H,revision:N}=Z,Y=H.models,B=H7($,H,G,J,X),V=new Uint8Array(Y.length),U=new W2.DataTexture(V,Y.length,1,W2.RedFormat,W2.UnsignedByteType);U.needsUpdate=!0;let A=new W2.TextureLoader,P=()=>r2.tier==="low"?1:4,j=A.load("art/3d/materials-preview.webp",X);j.anisotropy=P();let F=new W2.DataTexture(Uint8Array.from(Y.flatMap((L)=>[v3[L.id]||0,Math.round(255*m6(D(L.id)))])),Y.length,1,W2.RGFormat);F.needsUpdate=!0;let _=!1,E={...J,...i0,...U7(Y,G),finishes:{value:F},masonry:{value:j},masonryReady:{value:0},palette:{value:j},paletteNormal:{value:j},paletteDetail:{value:0},visibility:{value:U},count:{value:Y.length},clipLo:{value:Array.from({length:8},()=>new W2.Vector3)},clipHi:{value:Array.from({length:8},()=>new W2.Vector3)},clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}},O=new Float32Array(Y.length*8);for(let[L,y]of Y.entries())O.set(y.bounds.slice(0,3),L*8),O.set(y.bounds.slice(3).map((u,U2)=>Math.max(0.01,u-y.bounds[U2])),L*8+4);let S=new W2.DataTexture(O,2,Y.length,W2.RGBAFormat,W2.FloatType);S.needsUpdate=!0,Object.assign(E,{boxTexture:{value:S},facadeCrisp:{value:j7()},faceColour:{value:j},faceMask:{value:j},faceReady:{value:0},faceRects:{value:j},faceGutter:{value:2},faceAtlas:{value:new W2.Vector2(1,1)}});let q=new Map;q1(()=>{E.facadeCrisp.value=j7(),q.clear(),j.anisotropy=P(),j.needsUpdate=!0,X()});function Y2(L,y,u){if(Date.now()<(q.get(L)||0))return;q.set(L,1/0),T1(y,{priority:"low",flipY:!0}).then((U2)=>{if(r){U2.dispose();return}U2.anisotropy=P(),u(U2),X()},()=>q.set(L,Date.now()+30000))}let K2=!1,e=0;function $2({textures:[L,y],layout:u}){if(E.faceReady.value)E.faceColour.value.dispose(),E.faceMask.value.dispose();if(E.faceRects.value===j){let U2=new Map(u.ids.map((a2,I1)=>[a2,I1])),z2=new Float32Array(Y.length*20);for(let[a2,I1]of Y.entries()){let i2=U2.get(I1.id);if(i2!==void 0)z2.set(u.rects.slice(i2*20,i2*20+20),a2*20)}let n2=new W2.DataTexture(z2,5,Y.length,W2.RGBAFormat,W2.FloatType);n2.needsUpdate=!0,E.faceRects.value=n2,E.faceAtlas.value.set(...u.size),E.faceGutter.value=u.gutter}E.faceColour.value=L,E.faceMask.value=y,E.faceReady.value=1}function b(L,y=!1){let u=L?G.includes("tsinghua")?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}:{};if(y)u.SOLID=1;return new W2.ShaderMaterial({side:W2.DoubleSide,uniforms:E,defines:u,vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${G7}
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
        ${R1}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${s0}
        #ifdef FACADES
        ${M7}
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
          // #1; aerials ≈ #6a6a66–#8b8a84). A hash and a fract, no texture fetch; the grain fades
          // with distance. Dark roofs (l < .3) already read right and keep their colour.
          // Flat lids in the tile class 6 (Tsinghua's footprint models, PKU's city blocks such as
          // 方正大厦 and 物理学院楼) carry the orthophoto's sunlit roof mean (≈ #C3BCAD) and read as
          // blank cream boxes beside the landmarks (critique 7 #6): grey ones take the membrane too;
          // coloured glazed tile (chroma) keeps its hue.
          float roofChroma=max(max(rgb.r,rgb.g),rgb.b)-min(min(rgb.r,rgb.g),rgb.b);
          if(n.y>.9 && aboveBase>3.5 && (sw==11.||sw==7.||sw==2.||sw==13.||sw==6. && roofChroma<.13)){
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
        }`})}let p=b(!0),h=b(!1),C=b(!0,!0),t=b(!1,!0);n3(h),n3(t);let X2=!1,B2=!1,M=null;function k(){if(B2||r)return;B2=!0;let L=new W2.BufferGeometry;L.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),L.setAttribute("tint",new W2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),L.setAttribute("owner",new W2.Float32BufferAttribute(new Float32Array(3),1)),L.setAttribute("roofNormal",new W2.Int8BufferAttribute(new Int8Array(12),4,!0));let y=new W2.Group;y.add(new W2.Mesh(L,t),new W2.Mesh(L,C));for(let u of y.children)u.frustumCulled=!1;B8(y,()=>{if(L.dispose(),r)return;X2=!0,J2(),X()})}let f=()=>new Set(I2.map((L)=>L.owner));function J2(){if(!X2)return;let L=f(),y=new Set;for(let u of M1.keys())y.add(u);for(let[u,U2]of m){let z2=!y.has(u)&&V[u]===255&&!L.has(u)?t:h;if(U2.material!==z2){U2.material=z2;for(let n2 of U2.children)if(n2.material===h||n2.material===t)n2.material=z2}}if(M)for(let[u,U2]of R.entries()){let z2=M[u],n2=!0;if(z2){for(let a2 of z2)if(y.has(a2)||L.has(a2)){n2=!1;break}}U2.material=z2&&n2?C:p}if(Q2)Q2.material=!y.size&&!L.size?C:p}let Z2=new W2.BufferGeometry;Z2.setAttribute("position",new W2.Float32BufferAttribute(new Float32Array(9),3)),Z2.setAttribute("tint",new W2.Uint8BufferAttribute(new Uint8Array(12),4,!0)),Z2.setAttribute("owner",new W2.Float32BufferAttribute(new Float32Array(3),1));let o=new W2.Mesh(Z2,p);o.frustumCulled=!1,$.add(o);let d,l=null,E2=0,R=[],m=new Map,n=new Map,a=new W2.Vector3,F2=new W2.Matrix4,_2=new W2.Frustum,D2=new W2.Frustum,z=new W2.Matrix4,C2=new W2.Vector3,R2=new W2.Vector2,p2=Y.map((L)=>new W2.Box3(new W2.Vector3(...L.bounds.slice(0,3)),new W2.Vector3(...L.bounds.slice(3)))),m2=p2.map((L)=>L.getSize(new W2.Vector3).length()),o2=new Map,l2=3,K1=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||""),T=new Set,w=[],c=[],v=new Set,r=!1,N2=!1,G2=new Float64Array(Y.length),M2=new Set,I2=[];for(let L=0;L<Y.length;L++){let y=Y[L],u=Math.floor(y.origin[0]/180)+","+Math.floor(y.origin[2]/180);if(!n.has(u))n.set(u,[]);n.get(u).push({index:L,origin:y.origin,count:y.count,offset:y.offset,retint:y.retint,bounds:y.bounds})}function q2(L,y){let u=new W2.BufferGeometry;if(u.setAttribute("position",new W2.BufferAttribute(L.position,3)),u.setAttribute("tint",new W2.BufferAttribute(L.tint,4,!0)),u.setAttribute("owner",new W2.BufferAttribute(L.owner,1)),L.roof)u.setAttribute("roofNormal",new W2.BufferAttribute(L.roof,4,!0));if(L.box&&L.box[0]<=L.box[3]){let z2=L.box;u.boundingBox=new W2.Box3(new W2.Vector3(z2[0],z2[1],z2[2]),new W2.Vector3(z2[3],z2[4],z2[5])),u.boundingSphere=u.boundingBox.getBoundingSphere(new W2.Sphere)}else _7(u,L.position);let U2=new W2.Mesh(u,y);if(U2.renderOrder=n1,y===p)U2.layers.enable(2),$.add(U2);else B8(U2,()=>{if(!U2.userData.gone)$.add(U2),X()});return U2}let Q2=null,P2=!1;function O2(L,y,u){let U2=new W2.BufferGeometry;U2.setAttribute("position",new W2.BufferAttribute(L.position,3)),U2.setAttribute("tint",new W2.BufferAttribute(L.tint,4,!0)),U2.setAttribute("owner",new W2.BufferAttribute(L.owner,1));let z2=L.position;for(let[a2,[I1,i2]]of y.entries()){let V1=new W2.BufferGeometry;for(let U1 of["position","tint","owner"])V1.setAttribute(U1,U2.getAttribute(U1));V1.setDrawRange(I1,i2);let L1=V1.boundingBox=new W2.Box3;if(u&&i2)L1.min.fromArray(u,a2*6),L1.max.fromArray(u,a2*6+3);else for(let U1=I1;U1<I1+i2;U1++)L1.expandByPoint(a.set(z2[U1*3],z2[U1*3+1],z2[U1*3+2]));V1.boundingSphere=L1.getBoundingSphere(new W2.Sphere);let x1=new W2.Mesh(V1,p);x1.renderOrder=n1,x1.layers.enable(2),$.add(x1),R.push(x1)}let n2=[...n.values()];if(n2.length===y.length)M=n2.map((a2)=>a2.map((I1)=>I1.index));if(u){U2.boundingBox=new W2.Box3;for(let a2 of R)U2.boundingBox.union(a2.geometry.boundingBox);U2.boundingSphere=U2.boundingBox.getBoundingSphere(new W2.Sphere)}else U2.computeBoundingBox(),U2.computeBoundingSphere();Q2=new W2.Mesh(U2,p),Q2.renderOrder=n1,Q2.visible=!1,$.add(Q2);for(let a2 of M2)y2(a2,!0);for(let a2 of new Set(I2.map((I1)=>I1.owner)))e2(a2)}let S2=new Map,x=new Map;function V2(L=(y)=>Y[y].count){x.clear();let y=0;for(let u of n.values())for(let U2 of u){let z2=L(U2.index);x.set(U2.index,[y,z2*3]),y+=z2*3}}V2();function v2(L,y){let[u,U2]=x.get(y);L.addUpdateRange(u*3,U2*3),L.needsUpdate=!0}function y2(L,y){if(!Q2)return;let u=Q2.geometry.getAttribute("position"),U2=u.array,[z2,n2]=x.get(L);if(y&&!S2.has(L)){if(!n2)return;S2.set(L,U2.slice(z2*3,(z2+n2)*3));for(let a2=z2+1;a2<z2+n2;a2++)U2.copyWithin(a2*3,z2*3,z2*3+3);v2(u,L)}else if(!y&&S2.has(L))U2.set(S2.get(L),z2*3),S2.delete(L),v2(u,L)}let c2=new Map;function e2(L){if(!Q2)return;let y=Q2.geometry.getAttribute("position"),u=y.array,U2=c2.get(L);if(U2)U2.idx.forEach((i2,V1)=>u.set(U2.keep.subarray(V1*3,V1*3+3),i2*3)),c2.delete(L);let z2=I2.filter((i2)=>i2.owner===L).map((i2)=>i2.box),n2=[],[a2,I1]=x.get(L);if(z2.length)for(let i2=a2;i2<a2+I1;i2+=3){let V1=(u[i2*3]+u[i2*3+3]+u[i2*3+6])/3,L1=(u[i2*3+1]+u[i2*3+4]+u[i2*3+7])/3,x1=(u[i2*3+2]+u[i2*3+5]+u[i2*3+8])/3;if(z2.some((U1)=>V1>U1[0]&&V1<U1[3]&&L1>U1[1]&&L1<U1[4]&&x1>U1[2]&&x1<U1[5]))n2.push(i2,i2+1,i2+2)}if(n2.length){let i2=new Float32Array(n2.length*3);n2.forEach((V1,L1)=>i2.set(u.subarray(V1*3,V1*3+3),L1*3));for(let V1=0;V1<n2.length;V1+=3){let L1=n2[V1]*3;for(let x1 of[n2[V1+1],n2[V1+2]])u.set(u.subarray(L1,L1+3),x1*3)}c2.set(L,{idx:n2,keep:i2})}v2(y,L)}let j2=new Set,B1=0,x2=null,M1=new Map;function P1(L){B1=0;for(let[y,u]of M1){let U2=Math.min(1,(L-u.start)/200);if(V[y]=Math.round(u.from+(u.to-u.from)*U2),U2===1){if(M1.delete(y),!u.to&&m.has(y))m.get(y).visible=!1}}if(U.needsUpdate=!0,J2(),X(),M1.size)B1=requestAnimationFrame(P1)}function y1(L,y){let u=y?255:0;if(M1.get(L)?.to===u||!M1.has(L)&&V[L]===u)return;if(M1.set(L,{from:V[L],to:u,start:performance.now()}),J2(),!B1)B1=requestAnimationFrame(P1)}function A1(){for(let L of j2){let y=m.get(L);if(y)y.visible=!N1.showing(L);let u=y||N1.showing(L)?255:0;y1(L,u!==0)}X()}let N1=W7(Y,N,(L)=>q2(L,h),(L)=>{L.userData.gone=!0,$.remove(L),L.geometry.dispose()},A1);function b1(L){let y=m.get(L);if(!y)return;y.userData.gone=!0,$.remove(y),y.geometry.dispose();for(let u of y.children)u.geometry.dispose();m.delete(L),V[L]=0,U.needsUpdate=!0}function E1(){if(!Q()||!N2||r)return;while(T.size<l2){let L=(U2)=>!m.has(U2)&&!v.has(U2)&&!T.has(U2),y=w.find(L)??c.find(L);if(y===void 0)return;T.add(y);let u=Y[y];d.postMessage({key:y,url:G+"models/"+u.file+".bin.gz"+N,roofs:!0,groups:[[{index:y,origin:u.origin,offset:0,count:u.detail,retint:u.retint}]]})}}function O1(L){if(r||N2)return;if(++E2>=3){console.error(G+"campus.bin.gz",L),I();return}Z.full=null,console.warn("Retrying overview",G,L),setTimeout(()=>{if(r)return;Z.reload().then((y)=>{l={...l,compressed:y},d.postMessage(l)},(y)=>{console.error(G+"campus.bin.gz",y),I()})},L3(E2))}function w8(){if(Z.worker?.failed)Z.worker.terminate();d=Z.worker&&!Z.worker.failed?Z.worker:new Worker(k7),Z.worker=null,d.onmessage=G8,d.onerror=(L)=>{if(L.preventDefault?.(),d.terminate(),r)return;if(++U8>=3){console.error("Geometry worker",G,L.message),I();return}setTimeout(()=>{if(r)return;if(w8(),T.clear(),!N2&&l)d.postMessage(l);else E1();if(H8&&!d2)R8.then(t1)},L3(U8))}}let U8=0;function G8({data:L}){if(r)return;if(L.error){if(L.key==="base"){O1(L.error);return}if(L.key==="full"){b8(L.error);return}let y=L.key,u=(o2.get(y)||0)+1;if(o2.set(y,u),v.add(y),T.delete(y),u<3)setTimeout(()=>{v.delete(y),E1()},u*1200);E1();return}if(L.batch){if(L.key==="base")$.remove(o),Z2.dispose();if(L.key==="full"){q3(L);return}if(L.key==="base"&&L.counts)V2((y)=>L.counts[y]);if(L.key==="base"&&L.ranges)O2(L.batch,L.ranges,L.boxes);else if(L.key==="base"){let y=q2(L.batch,p);R.push(y)}else if(w.includes(L.key)||c.includes(L.key)){let y=w.includes(L.key),u=q2(L.batch,h);if(m.set(L.key,u),u.visible=y&&!N1.showing(L.key),y)y1(L.key,!0);let U2=I7(Y[L.key],L.key,G);if(U2){let z2=new W2.Mesh(U2,h);z2.renderOrder=n1,u.add(z2)}J2()}X()}if(L.done){if(L.key==="full")return;if(L.key==="base"){if(!N2)N2=!0,W(),k();if(Z.full&&!H8)H8=!0,R8.then(t1)}else T.delete(L.key);E1()}}let H8=!1,d2=!1,g8=0;function t1(){if(r)return;Z.full().then((L)=>{if(!r)d.postMessage({key:"full",compressed:L,groups:[...n.values()],merged:!0})},b8)}function b8(L){if(r)return;if(++g8<3)setTimeout(t1,L3(g8));else console.warn("Full overview",G,L?.message||L)}function q3({batch:L,ranges:y,boxes:u}){if(r||!L||d2)return;d2=!0;for(let U2 of R)$.remove(U2),U2.geometry.dispose();if(R.length=0,Q2)$.remove(Q2),Q2.geometry.dispose(),Q2=null;S2.clear(),c2.clear(),V2(),O2(L,y,u),Q2.visible=P2;for(let U2 of R)U2.visible=!P2;J2(),X()}w8(),Z.geometry.then(({blob:L,error:y})=>{if(y){console.error("Overview geometry",G,y),I();return}l={key:"base",compressed:L,groups:[...n.values()],merged:!0},d.postMessage(l)});let e1=p2.reduce((L,y)=>L.union(y),new W2.Box3),i8=null;function s8(){return i8??=Z.appearance().then((L)=>{if(!L||r)return;if(K2){for(let y of L.atlas.textures)y.dispose();return}$2(L.atlas),K2=L.full,X()}),i8}Z.geometry=null;let E8=!1;function r8(){if(E8||!x2||r)return;E8=!0,queueMicrotask(()=>{if(E8=!1,!r)a8.update(...x2)})}let a8={inView(L){return L.updateMatrixWorld(),_2.setFromProjectionMatrix(F2.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),_2.intersectsBox(e1)},requestAppearance:s8,surfaces(){return Q2?{position:Q2.geometry.getAttribute("position").array,owner:Q2.geometry.getAttribute("owner").array,models:Y}:null},setWide(L){if(P2=L,!Q2||Q2.visible===L)return;Q2.visible=L;for(let y of R)y.visible=!L},shadowPass(L){if(!Q2||P2)return;Q2.visible=L;for(let y of R)y.visible=!L;if(L)Q2.layers.enable(2);else Q2.layers.disable(2)},update(L,y,u,U2){if(x2=[L,y,u,U2],F2.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),_2.setFromProjectionMatrix(F2),!i8&&_2.intersectsBox(e1))D3.then(s8);let z2=u/Math.max(1,y.clientHeight);if(N2&&z2<1.5)B(_2);if(a.copy(C2).project(L),C2.copy(L.position),Math.hypot(a.x,a.y)<2)R2.set(-a.x,-a.y);else R2.set(0,0);if(R2.lengthSq()>0.000001)R2.normalize();z.makeScale(0.5555555555555556,0.5555555555555556,1),z.elements[12]=-R2.x*0.35,z.elements[13]=-R2.y*0.35,D2.setFromProjectionMatrix(z.multiply(F2));let n2=[],a2=[];for(let A2=0;A2<Y.length;A2++){let s2=Y[A2];if(M2.has(A2)||!D2.intersectsBox(p2[A2]))continue;let W8=m2[A2]*y.clientHeight/u,Y3=j2.has(A2),Q3=s2.id===U2;if(W8<(Y3?41:62)&&!Q3)continue;a.fromArray(s2.origin).project(L);let e8=Math.hypot(a.x,a.y);if(!_2.intersectsBox(p2[A2])){a2.push([W8/(1+0.8*e8)*(1+0.6*Math.max(0,(a.x*R2.x+a.y*R2.y)/Math.max(e8,0.001))),A2]);continue}let j3=W8*(Y3?1.32:1)/(1+0.8*e8);n2.push([Q3?1/0:j3,A2])}n2.sort((A2,s2)=>s2[0]-A2[0]),a2.sort((A2,s2)=>s2[0]-A2[0]);let{triangleBudget:I1,nearModels:i2,textureSize:V1}=J1(),L1=V1>=1024;w=[];let x1=0;if(K1)n2.length=a2.length=0;for(let[,A2]of n2){if(w.length&&(x1+Y[A2].detail>I1||w.length>=i2))continue;w.push(A2),x1+=Y[A2].detail}c=[];let U1=0;for(let[,A2]of a2){if(c.length>=i2/2||U1+Y[A2].detail>I1*0.5)break;c.push(A2),U1+=Y[A2].detail}let O8=new Set(w);if(j2=O8,L1&&N2&&(w.length||K1)&&z2<2&&!K2&&Date.now()>=e)e=1/0,J3.then(()=>$0(G,N,"","low")).then((A2)=>{if(r)return;$2(A2),K2=!0,X()}).catch(()=>{e=Date.now()+30000});if(z2<0.5&&w.length)J3.then(()=>{let A2=o0();if(A2.albedo!=="materials-preview")Y2(A2.albedo,"art/3d/"+A2.albedo+".webp",(s2)=>{E.palette.value=s2});if(A2.normal)Y2(A2.normal,"art/3d/"+A2.normal+".webp",(s2)=>{E.paletteNormal.value=s2,E.paletteDetail.value=1})});if(z2<0.2&&w.some((A2)=>{return a.fromArray(Y[A2].origin).project(L),m2[A2]/z2>140&&(Y[A2].id===U2||Math.hypot(a.x,a.y)<1)})&&!E.masonryReady.value&&!_&&w.some((A2)=>v3[Y[A2].id]))_=!0,I3("campus-masonry").then((A2)=>{E.masonry.value=A2,E.masonryReady.value=1,X()}).catch(()=>{}).finally(()=>{_=!1});let M8=null,$8=1/0;if(z2<0.125)for(let A2 of w){if(!Y[A2].parts)continue;a.fromArray(Y[A2].origin).project(L);let s2=Y[A2].id===U2?0:Math.hypot(a.x,a.y)*(N1.showing(A2)?0.8:1);if(s2<0.9&&s2<$8)$8=s2,M8=A2}N1.update(M8);let x8=performance.now(),h1=new Set(c);for(let A2 of w)G2[A2]=x8;let I8=[...m.keys()].filter((A2)=>!O8.has(A2)&&!M1.has(A2)).sort((A2,s2)=>h1.has(s2)-h1.has(A2)||G2[s2]-G2[A2]),t8=0,L8=I1*(r2.tier==="low"?0.6:1);for(let A2 of I8)if((t8+=Y[A2].detail)>L8)b1(A2);for(let[A2,s2]of m)y1(A2,O8.has(A2)),s2.visible=(O8.has(A2)||V[A2]>0)&&!N1.showing(A2);E1()},inspect(L){let y=Y.findIndex((u)=>u.id===L);return{index:y,replaced:M2.has(y),mask:V[y],near:m.has(y),nearVisible:m.get(y)?.visible,parts:N1.showing(y),partMeshes:N1.meshes().length,desired:w.includes(y),ahead:c.includes(y),pending:[...T]}},streaming(){let L=(y)=>[...y].map((u)=>Y[u].id);return{desired:L(w),ahead:L(c),near:L(m.keys()),pending:L(T),failed:L(v),triangles:w.reduce((y,u)=>y+Y[u].detail,0),inView:Y.map((y,u)=>[y.id,D2.intersectsBox(p2[u]),_2.intersectsBox(p2[u]),Math.round(m2[u]*x2[1].clientHeight/x2[2]),y.detail,V[u],M2.has(u),y.file,y.bounds.map((U2)=>Math.round(U2))]).filter((y)=>y[2]).map((y)=>y.join("|"))}},replace(L,y){let u=Y.findIndex((U2)=>U2.id===L);if(u<0)return!1;if(y){if(M2.add(u),M1.delete(u),w=w.filter((U2)=>U2!==u),j2.delete(u),b1(u),V[u]=255,N1.showing(u)||N1.requested()===u)N1.update(null);y2(u,!0)}else M2.delete(u),V[u]=0,y2(u,!1);return U.needsUpdate=!0,J2(),X(),r8(),!0},clip(L,y,u){let U2=Y.findIndex((z2)=>z2.id===L);if(U2<0)return!1;if(I2=I2.filter((z2)=>z2.owner!==U2||!y.includes(z2.box)),u)for(let z2 of y)I2.push({owner:U2,box:z2});if(I2.length>8)console.warn("Too many clip boxes",I2.length);return I2.slice(0,8).forEach((z2,n2)=>{E.clipLo.value[n2].fromArray(z2.box,0),E.clipHi.value[n2].fromArray(z2.box,3),E.clipOwner.value[n2]=z2.owner}),E.clipCount.value=Math.min(8,I2.length),e2(U2),J2(),X(),!0},pick(L){let y=L.intersectObjects([...m.values()].filter((u)=>u.visible).concat(N1.meshes(),R),!1);for(let u of y){let U2=u.object.geometry.getAttribute("owner").getX(u.face.a);if((u.object.material===p||u.object.material===C)&&V[U2])continue;return{id:Y[U2].id,distance:u.distance}}}};return a8}function w7($,Z,X,W,I){let J=Math.ceil(2*W/1.5),G=Z-W,Q=X-W,D=new Float32Array(J*J).fill(-1e4),H=new Float32Array(J*J).fill(-1e4),N=new Float32Array(J*J).fill(1e4),Y=(V,U)=>[Math.floor((V-G)/1.5),Math.floor((U-Q)/1.5)],B=(V,U,A,P,j,F)=>{let[_,E]=Y(V,U),[O,S]=Y(A,P);for(let q=Math.max(0,E);q<=Math.min(J-1,S);q++)for(let Y2=Math.max(0,_);Y2<=Math.min(J-1,O);Y2++){if(F&&!F(G+(Y2+0.5)*1.5,Q+(q+0.5)*1.5))continue;let K2=q*J+Y2;if(j>D[K2])D[K2]=j}};for(let{position:V,owner:U,models:A}of $.meshes){let P=new Uint8Array(A.length);A.forEach((j,F)=>{if(I.has(j.id))P[F]=1});for(let j=0;j+8<V.length;j+=9){let F=V[j],_=V[j+2],E=V[j+3],O=V[j+5],S=V[j+6],q=V[j+8],Y2=Math.min(F,E,S),K2=Math.max(F,E,S),e=Math.min(_,O,q),$2=Math.max(_,O,q);if(K2<G||Y2>G+J*1.5||$2<Q||e>Q+J*1.5)continue;if(P[U[j/3]])continue;let b=(E-F)*(q-_)-(S-F)*(O-_);if(Math.abs(b)<0.0001)continue;let p=Math.max(V[j+1],V[j+4],V[j+7]);if(K2-Y2<1.5&&$2-e<1.5){B(Y2,e,K2,$2,p);continue}let h=Math.sign(b);B(Y2,e,K2,$2,p,(C,t)=>h*((E-F)*(t-_)-(C-F)*(O-_))>=-0.6&&h*((S-E)*(t-O)-(C-E)*(q-O))>=-0.6&&h*((F-S)*(t-q)-(C-S)*(_-q))>=-0.6)}}for(let{id:V,bounds:U}of $.boxes||[]){if(I.has(V))continue;let A=(U[3]-U[0])*0.08,P=(U[5]-U[2])*0.08;B(U[0]+A,U[2]+P,U[3]-A,U[5]-P,U[4])}for(let[V,U,A,P,j]of $.trees||[]){if(Math.abs(V-Z)>W+j||Math.abs(U-X)>W+j)continue;let[F,_]=Y(V-j,U-j),[E,O]=Y(V+j,U+j);for(let S=Math.max(0,_);S<=Math.min(J-1,O);S++)for(let q=Math.max(0,F);q<=Math.min(J-1,E);q++){let Y2=G+(q+0.5)*1.5-V,K2=Q+(S+0.5)*1.5-U;if(Y2*Y2+K2*K2>j*j)continue;let e=S*J+q;H[e]=Math.max(H[e],A),N[e]=Math.min(N[e],P)}}return{n:J,x0:G,z0:Q,solid:D,crown:H,crownLow:N}}function l8($,Z,X,W,I=!0,J=null){let G=Math.PI/180,Q=Math.cos(W*G),D=[Math.sin(X*G)*Q,Math.sin(W*G),Math.cos(X*G)*Q],[H,N,Y,B,V,U]=Z,A=Math.max(1,V-N),P=[],j=(b,p,h,C,t,X2)=>{let B2=b*D[0]+p*D[2];if(B2<0.12)return;for(let M=0;M<5;M++)for(let[k,f]of[[0,2],[0.3,1.2],[0.65,0.7]]){let J2=(M+0.5)/5,Z2=Math.min(1.5,A*0.3);P.push([h+(t-h)*J2+b*0.6,N+Z2+(A-Z2)*k*0.9,C+(X2-C)*J2+p*0.6,B2*f])}};j(0,1,H,U,B,U),j(0,-1,H,Y,B,Y),j(1,0,B,Y,B,U),j(-1,0,H,Y,H,U);for(let b=0;b<3;b++)for(let p=0;p<3;p++)P.push([H+(B-H)*(b+0.5)/3,V+0.3,Y+(U-Y)*(p+0.5)/3,0.35]);if(J)for(let b of[-3,0,3])for(let p of[1.2,3.5,Math.min(A,8)]){let h=J[0]+D[2]*b+D[0]*0.8,C=J[1]-D[0]*b+D[2]*0.8;P.push([h,N+p,C,3])}let{n:F,x0:_,z0:E,solid:O,crown:S,crownLow:q}=$,Y2=-1e4;for(let b=0;b<O.length;b++){if(O[b]>Y2)Y2=O[b];if(S[b]>Y2)Y2=S[b]}let K2=1.0499999999999998/Math.max(0.2,Math.hypot(D[0],D[2])),e=0,$2=0;for(let[b,p,h,C]of P){let t=0;for(let X2=K2;;X2+=K2){let B2=b+D[0]*X2,M=p+D[1]*X2,k=h+D[2]*X2;if(M>Y2)break;let f=Math.floor((B2-_)/1.5),J2=Math.floor((k-E)/1.5);if(f<0||J2<0||f>=F||J2>=F)break;let Z2=J2*F+f;if(M<O[Z2]+2){t=1;break}if(I&&M<S[Z2]&&M>q[Z2]){if(t+=0.3,t>=1){t=1;break}}}e+=t*C,$2+=C}return $2?e/$2:0}var C3=35,K0=24;function g7($,Z,X,W,{turn:I=!0,maxPitch:J=C3,turnLimit:G=45,trees:Q=!0,entrance:D=null}={}){let H=I?[0,-15,15,-30,30,-45,45,-60,60,-75,75,-90,90,-120,120,-150,150,180].filter((B)=>Math.abs(B)<=G):[0],N=[W];for(let B=Math.ceil((W+1)/5)*5;B<=J;B+=5)N.push(B);let Y={azimuth:X,pitch:W,hidden:l8($,Z,X,W,Q,D),cost:0};if(Y.cost=Y.hidden,Y.hidden<0.08)return Y;for(let B of H)for(let V of N){if(!B&&V===W)continue;let U=l8($,Z,X+B,V,Q,D),A=U+0.0045*Math.abs(B)+0.006*(V-W);if(A<Y.cost)Y={azimuth:X+B,pitch:V,hidden:U,cost:A}}return Y}function b7($,Z,X,{entrance:W=null,aspect:I=1,free:J=1,shift:G=0,low:Q=0.22,extent:D=0,least:H=22}={}){let N=Z*Math.PI/180,Y=X*Math.PI/180,B=Math.sin(N),V=Math.cos(N),U=Math.cos(N),A=-Math.sin(N),P=($[0]+$[3])/2,j=($[2]+$[5])/2,F=($[3]-$[0])/2,_=($[5]-$[2])/2,E=P,O=j;if(W)[E,O]=W;else if(Math.max(F,_)>10.5){let t=0.92*Math.min(Math.abs(B)>0.001?F/Math.abs(B):1e9,Math.abs(V)>0.001?_/Math.abs(V):1e9);E=P+B*t,O=j+V*t}let S=0,q=0,Y2=0;for(let t of[$[0],$[3]])for(let X2 of[$[2],$[5]])for(let B2 of[$[1],$[4]]){let M=t-E,k=X2-O,f=M*U+k*A;S=Math.min(S,f),q=Math.max(q,f),Y2=Math.max(Y2,-(M*B+k*V)*Math.sin(Y)+(B2-$[1])*Math.cos(Y))}let e=1.08*Math.min(q-S,W?90:1e9)/Math.max(I,0.8),$2=Y2/((0.47+Q)*J),b=D||Math.max(H,e,Math.min($2,1.5*Math.max(e,40))),p=b*I,h=Math.max(-p/6,Math.min(p/6,(S+q)/2)),C=(Q*J-G)*b/Math.max(0.2,Math.sin(Y));return{target:[E-B*C+U*h,$[1],O-V*C+A*h],extent:b,entrance:[E,O],width:q-S}}import*as Z1 from"three";var x7={low:null,medium:{count:2600,span:300,extras:1},high:{count:7000,span:520,extras:1}},n8=48,A8=0.9,R3=1.12,c6=[[0.9,0.7,0.14],[0.42,0.64,0.36],[0.22,0.44,0.74]],f7=[[0.09,0.09,0.1],[0.09,0.09,0.1],[0.12,0.12,0.13],[0.2,0.21,0.23],[0.28,0.29,0.31],[0.7,0.7,0.68],[0.52,0.54,0.56],[0.42,0.14,0.13],[0.17,0.23,0.38],[0.3,0.22,0.26]],d6=[0.25,0.2,0.06,0.24,0.28,0.1],X0={...L2,bikeExtras:{value:1},bikeScale:{value:0.05}},l6=`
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
}`,n6=`
${R1}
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
}`;function o6(){let $=[],Z=[],X=[],W=[];function I(V,U,A,P,j,F,_){let E=[V,U,A,P];for(let O of[0,1,2,0,2,3])$.push(...E[O]),Z.push(...j),W.push(F),X.push(..._?_[O]:[0,0])}I([-A8,0,0],[A8,0,0],[A8,R3,0],[-A8,R3,0],[0,0,1],0,[[-A8,0],[A8,0],[A8,R3],[-A8,R3]]);let J=0.31,G=1.01;I([J-0.02,G,-0.28],[J+0.02,G,-0.28],[J+0.02,G,0.28],[J-0.02,G,0.28],[0,1,0],1),I([J+0.02,G-0.025,-0.28],[J+0.02,G-0.025,0.28],[J+0.02,G+0.005,0.28],[J+0.02,G+0.005,-0.28],[1,0,0],1),I([-0.3,0.935,-0.08],[-0.12,0.935,-0.05],[-0.12,0.935,0.05],[-0.3,0.935,0.08],[0,1,0],2);let Q=0.47,D=0.79,H=0.8,N=0.99,Y=0.17;I([Q,H,-Y],[D,H,-Y],[D,N,-Y],[Q,N,-Y],[0,0,-1],3),I([D,H,Y],[Q,H,Y],[Q,N,Y],[D,N,Y],[0,0,1],3),I([D,H,-Y],[D,H,Y],[D,N,Y],[D,N,-Y],[1,0,0],3),I([Q,H,Y],[Q,H,-Y],[Q,N,-Y],[Q,N,Y],[-1,0,0],3),I([Q,H,-Y],[Q,H,Y],[D,H,Y],[D,H,-Y],[0,1,0],3);let B=new Z1.InstancedBufferGeometry;return B.setAttribute("position",new Z1.Float32BufferAttribute($,3)),B.setAttribute("normal",new Z1.Float32BufferAttribute(Z,3)),B.setAttribute("uv",new Z1.Float32BufferAttribute(X,2)),B.setAttribute("part",new Z1.Float32BufferAttribute(W,1)),B}function i6($,Z){let X=[],W=[],I=[],J=[0.3,0.72,0.74],G=[0.17,0.55,0.47];for(let[D,H,N,Y,B,V]of $){let U=-Y,A=N,P=Z(D,H),_=($2,b,p)=>[D+N*$2+U*b,P+p,H+Y*$2+A*b],E=($2)=>2.3+0.55*Math.cos(Math.PI*$2/V),O=($2,b,p,h)=>{let C=[b[0]-$2[0],b[1]-$2[1],b[2]-$2[2]],t=[p[0]-$2[0],p[1]-$2[1],p[2]-$2[2]],X2=[C[1]*t[2]-C[2]*t[1],C[2]*t[0]-C[0]*t[2],C[0]*t[1]-C[1]*t[0]],B2=Math.hypot(...X2)||1;if(X2[1]<0)X2.forEach((M,k)=>X2[k]=-X2[k]);for(let M of[$2,b,p])X.push(...M),W.push(...h),I.push(X2[0]/B2,X2[1]/B2,X2[2]/B2)},S=($2,b,p,h,C)=>{O($2,b,p,C),O($2,p,h,C)},q=B/2,Y2=6,K2=[...Array(7)].map(($2,b)=>-V/2+V*b/6);for(let $2=0;$2<6;$2++){let[b,p]=[K2[$2],K2[$2+1]];S(_(-q,b,E(b)),_(q,b,E(b)),_(q,p,E(p)),_(-q,p,E(p)),J)}let e=Math.max(2,Math.round(B/3.6));for(let $2=0;$2<=e;$2++){let b=-q+0.15+(B-0.3)*$2/e;for(let p of[-1,1]){let h=p*(V/2-0.25);S(_(b-0.045,h,0),_(b+0.045,h,0),_(b+0.045,h,E(h)),_(b-0.045,h,E(h)),G),S(_(b,h-0.045,0),_(b,h+0.045,0),_(b,h+0.045,E(h)),_(b,h-0.045,E(h)),G)}for(let p=0;p<6;p++){let[h,C]=[K2[p],K2[p+1]];S(_(b-0.04,h,E(h)-0.12),_(b+0.04,h,E(h)-0.12),_(b+0.04,C,E(C)-0.12),_(b-0.04,C,E(C)-0.12),G)}}for(let $2 of[-1,1]){let b=$2*(V/2-0.25);S(_(-q,b,E(b)-0.2),_(q,b,E(b)-0.2),_(q,b,E(b)-0.02),_(-q,b,E(b)-0.02),G)}}let Q=new Z1.BufferGeometry;return Q.setAttribute("position",new Z1.Float32BufferAttribute(X,3)),Q.setAttribute("color",new Z1.Float32BufferAttribute(W,3)),Q.setAttribute("normal",new Z1.Float32BufferAttribute(I,3)),Q.computeBoundingSphere(),Q}var s6=()=>new Z1.ShaderMaterial({uniforms:L2,vertexColors:!0,side:Z1.DoubleSide,vertexShader:"varying vec3 vWorld,vNormal,vColor;void main(){vec4 p=modelMatrix*vec4(position,1.);vWorld=p.xyz;vNormal=normal;vColor=color;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`${R1}
  varying vec3 vWorld,vNormal,vColor;
  void main(){vec3 n=normalize(vNormal);if(!gl_FrontFacing)n=-n;
    vec3 c=sceneLight(vColor,vWorld,n,.9,.5,.4);
    // The polycarbonate roof glows a little from below: sky light passes through it.
    if(vColor.b>.6&&n.y<0.)c+=vColor*envSky*.18;
    gl_FragColor=vec4(c,1.);}`});function T3($){let Z=Math.sin($*12.9898)*43758.5453;return Z-Math.floor(Z)}function v7($,Z,X,W){let I=new URLSearchParams(location.hash.slice(1)).get("streetlife")==="0",J=new Z1.Group;J.name="street-life",$.add(J);let G=null,Q=!1,D=null,H=null,N=null,Y=null,B=!1,V=null,U="",A=()=>I?null:x7[r2.tier];function P(){if(Q||G||!A())return;Q=!0,fetch("art/environment/street-life.json").then((O)=>{if(!O.ok)throw Error("street-life");return O.json()}).then((O)=>{if(G=O,j(),V)E(...V)}).catch((O)=>{Q=!1,console.warn("Street life",O)})}function j(){let O=[],S=[],q=[],Y2=[],K2=[];for(let[h,C,t,X2,B2,M,k,f,J2]of G.rows){let Z2=d6[M]??0.25;for(let o=0;o<B2;o++){let d=T3(f*31.7+o*7.13+h*0.01);if(d>k)continue;let l=T3(d*91.3+o),E2=T3(l*57.1+f),R=h+t*o*G.pitch+(E2-0.5)*0.08,m=C+X2*o*G.pitch,n=J2+(l-0.5)*0.32+(E2<0.08?Math.PI:0),a=(l-0.5)*0.24,F2=R+Math.cos(J2)*a,_2=m+Math.sin(J2)*a;O.push(F2),S.push(_2),q.push(X(F2,_2)),Y2.push(n);let D2=T3(f*3.1+Math.floor(o/6)*17.7),z=D2<Z2,C2=z?c6[Math.floor(D2/Z2*3)%3]:f7[Math.floor(l*f7.length*0.999)];K2.push(Math.round(C2[0]*255),Math.round(C2[1]*255),Math.round(C2[2]*255),z||l>0.62?255:0)}}D={px:Float32Array.from(O),pz:Float32Array.from(S),py:Float32Array.from(q),yaw:Float32Array.from(Y2),colour:Uint8Array.from(K2),count:O.length},H=new Map;for(let h=0;h<D.count;h++){let C=Math.floor(D.px[h]/n8)+","+Math.floor(D.pz[h]/n8);if(!H.has(C))H.set(C,[]);H.get(C).push(h)}let e=o6(),$2=x7.high.count,b=new Z1.InstancedBufferAttribute(new Float32Array($2*4),4),p=new Z1.InstancedBufferAttribute(new Uint8Array($2*4),4,!0);if(b.setUsage(Z1.DynamicDrawUsage),p.setUsage(Z1.DynamicDrawUsage),e.setAttribute("iPose",b),e.setAttribute("iColor",p),e.instanceCount=0,N=new Z1.Mesh(e,new Z1.ShaderMaterial({uniforms:X0,vertexShader:l6,fragmentShader:n6,side:Z1.DoubleSide})),N.frustumCulled=!1,N.visible=!1,J.add(N),G.sheds.length)Y=new Z1.Mesh(i6(G.sheds,X),s6()),Y.layers.enable(2),J.add(Y);_()}function F(O){if(!G||B===O)return;B=O;for(let S of G.hide)for(let q of Z)if(q.architecture?.replace(S,O))break}function _(){let O=A();if(Y)Y.visible=!!O;if(F(!!O),!O&&N)N.visible=!1;U="",W()}function E(O,S){V=[O.clone(),S];let q=A();if(!q){if(N?.visible)N.visible=!1,W();return}if(!G){P();return}let Y2=S/Math.max(320,innerHeight);if(X0.bikeScale.value=Y2,S>q.span||Y2>0.12){if(N.visible)N.visible=!1,W();return}X0.bikeExtras.value=q.extras&&S<260?1:0;let K2=S*1.35+20,e=K2*0.2,$2=[Math.round(O.x/e),Math.round(O.z/e),Math.round(Math.log2(S)*4),q.count].join("/");if($2===U){if(!N.visible)N.visible=!0,W();return}U=$2;let b=[],p=Math.floor((O.x-K2)/n8),h=Math.floor((O.x+K2)/n8),C=Math.floor((O.z-K2)/n8),t=Math.floor((O.z+K2)/n8);for(let f=p;f<=h;f++)for(let J2=C;J2<=t;J2++){let Z2=H.get(f+","+J2);if(!Z2)continue;for(let o of Z2){let d=Math.hypot(D.px[o]-O.x,D.pz[o]-O.z);if(d<K2)b.push(d,o)}}let X2=[];for(let f=0;f<b.length;f+=2)X2.push(f);if(X2.length>q.count)X2=X2.sort((f,J2)=>b[f]-b[J2]).slice(0,q.count);let B2=N.geometry,M=B2.attributes.iPose,k=B2.attributes.iColor;X2.forEach((f,J2)=>{let Z2=b[f+1];M.array.set([D.px[Z2],D.py[Z2],D.pz[Z2],D.yaw[Z2]],J2*4),k.array.set(D.colour.subarray(Z2*4,Z2*4+4),J2*4)}),B2.instanceCount=X2.length,M.clearUpdateRanges(),k.clearUpdateRanges(),M.addUpdateRange(0,X2.length*4),k.addUpdateRange(0,X2.length*4),M.needsUpdate=k.needsUpdate=!0,N.visible=X2.length>0,W()}return q1(()=>{if(G)_();else P();if(V)E(...V)}),P(),{group:J,update:E,stats:()=>({loaded:!!G,bikes:D?.count||0,shown:N?.visible?N.geometry.instanceCount:0,sheds:G?.sheds.length||0})}}async function Y9($,Z,X,W){let I=()=>$.isConnected,J=(K)=>$.querySelector("#"+K),G=J("orbit-status"),Q=J("view"),D=J("view")?.querySelector(".sky-wash"),H=J("orbit-canvas"),N=J("place"),Y=h2.MathUtils.clamp,B=h2.MathUtils.degToRad,V=h2.MathUtils.radToDeg,U={clientWidth:0,clientHeight:0};function A(){U.clientWidth=Q.clientWidth,U.clientHeight=Q.clientHeight}A();let P=new URLSearchParams(location.search).get("pixel")==="1",j=window.CAMPUS,F=new Map([...window.PKU_BUILDINGS,...j.landscapes,...j.places].map((K)=>[K.id,K])),_=new h2.Raycaster,E=new h2.Vector2,O;function S(K){X?.(!1,K)}let q=(K)=>p1(K,{tries:2,onRetry:(g,i)=>console.warn("Retrying map data",i,g?.message||g)}),Y2=W1("art/3d/catalog.json",{options:{cache:"no-cache"},fetcher:S1}),K2=[J0("art/3d/",Y2),q(()=>h3()),W1("data/heritage-trees.json",{fetcher:S1}),W1("data/map-names.json",{fetcher:S1}),q(()=>h3("art/tsinghua/")),J0("art/tsinghua/",Z3("catalog")),Z3("places"),W1("art/environment/scene.json?v=20261203s",{fetcher:S1}),W1("art/environment/water-tiles.json",{fetcher:S1}),q(()=>J7())],e=0,[$2,b,p,h,C,t,X2,B2,M,k]=await Promise.all(K2.map((K)=>K.then((g)=>{return W?.(30+Math.round(36*++e/K2.length),"正在载入地形与道路"),g})));Promise.all([$2.geometry,t.geometry]).then(x0);let f=$2.catalog,J2=t.catalog,Z2=(K,g)=>K>=b.info.bounds[0]&&g>=b.info.bounds[1]&&K<=b.info.bounds[2]&&g<=b.info.bounds[3],o={...b,info:{...b.info,labels:[...b.info.labels,...C.info.labels]},height:(K,g)=>Z2(K,g)?b.height(K,g):C.height(K,g),set:(K,g)=>{b.set(K,g),C.set(K,g)}};for(let K of X2)if(!F.has(K.id))F.set(K.id,{...K,campus:"thu"});for(let K of h){let g=F.get(K.id);F.set(K.id,{...g,...K,name:K.guide?K.name:g?.name||K.name,aliases:[...new Set([...K.aliases||[],K.name,g?.name].filter(Boolean))]})}c7(F),F.set("thu/avenue",{id:"thu/avenue",name:"中关村北大街全段",point:[585,-950],district:"道路交通",aliases:["北四环至厢白旗桥","圆明园东路"],source:"https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html"});let d={...m7,...p7(f)};f.models=f.models.filter((K)=>!d[K.id]);for(let K of Object.keys(d))F.delete(K);for(let[K,g]of[[f,b],[J2,C]])for(let i of K.models){let H2=g.info.offsets[i.id]??g.height(i.origin[0],i.origin[2]);i.origin[1]+=H2,i.bounds[1]+=H2,i.bounds[4]+=H2}try{O=await p1(()=>new h2.WebGLRenderer({canvas:H,antialias:!1,depth:!1,alpha:!1,powerPreference:"high-performance"}),{tries:3,base:600})}catch(K){throw Object.assign(Error("WebGL initialization failed",{cause:K}),{code:"graphics"})}h7(O.getContext());let l=P&&new URLSearchParams(location.search).get("bake")==="1";if(l)for(let K of Q8)Object.assign(J1(K),{nearModels:400,triangleBudget:8000000,treeDetail:3,shadowSize:8192});if(l)o8("high","override");O.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);let E2=new h2.WebGLRenderTarget(1,1);r0((K)=>{let g=O.getRenderTarget();O.setRenderTarget(E2);try{return O.compileAsync(K,D2,_2)}finally{O.setRenderTarget(g)}});let R=Y0({tier:r2.tier,deferClimb:!0,ceiling:r2.device?.mobile?"medium":"high"}),m=Y0({tier:"high",slowMs:25}),n=!1,a=0,F2=!1,_2=new h2.Scene;_2.background=new h2.Color(15197654);let D2=new h2.OrthographicCamera(-100,100,100,-100,0.1,1e4),z=new d3(D2,H);function C2(K){z.mouseButtons.LEFT=K?h2.MOUSE.ROTATE:h2.MOUSE.PAN,z.mouseButtons.RIGHT=h2.MOUSE.ROTATE,J("pan-mode").setAttribute("aria-pressed",String(!K)),J("rotate-mode").setAttribute("aria-pressed",String(K));let g=P?"拖动平移":K?"拖动旋转　/　切换「平移」移动镜头":"拖动平移　/　右键旋转",i=P?"单指平移，双指捏合缩放。":"单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。";Q.setAttribute("aria-label",(P?"等距校园。":"三维校园。")+(matchMedia("(pointer:coarse)").matches?i:g+"。滚轮缩放。")),$.querySelector(".hint").textContent=g+"　/　滚轮缩放　/　点击建筑定位"}J("pan-mode").onclick=()=>C2(!1),J("rotate-mode").onclick=()=>C2(!0),C2(!1),z.minPolarAngle=B(25),z.maxPolarAngle=B(70),z.screenSpacePanning=!1,z.enableDamping=!1,z.rotateSpeed=0.65,z.zoomSpeed=1.05,z.zoomToCursor=!0;let R2=new Map([...f.models,...J2.models].map((K)=>[K.id,K]));for(let K of F.values()){let g=K.members?.map((i)=>R2.get(i)).filter(Boolean);if(g?.length)K.bounds=[0,1,2].map((i)=>Math.min(...g.map((H2)=>H2.bounds[i]))).concat([3,4,5].map((i)=>Math.max(...g.map((H2)=>H2.bounds[i]))))}for(let K of f.models)if(!F.has(K.id))F.set(K.id,{id:K.id,name:"未命名建筑 "+K.id.split("/").pop(),district:"未命名建筑"});let p2=new Intl.Collator("zh-CN",{numeric:!0}),m2=new Set(j.places.map((K)=>K.id)),o2=new Map;for(let K of[...F.values()].sort((g,i)=>p2.compare(g.name,i.name))){let g=m2.has(K.id)?"校园地标":K.district||"建筑";if(!o2.has(g)){let i=document.createElement("optgroup");i.label=g,o2.set(g,i)}o2.get(g).append(new Option(K.name,K.id))}if(o2.has("校园地标"))N.append(o2.get("校园地标"));for(let[K,g]of o2)if(K!=="校园地标")N.append(g);let l2=!1,K1=null,T=0,w,c,v="",r=!1,N2,G2,M2,I2,q2,Q2,P2=new h2.Group;_2.add(P2);let O2=T0(O),S2=e3(_2,[...b.info.trees,...C.info.trees,...B2.extraTrees||[],...B2.streetTrees||[],...B2.avenueTrees||[]],x2,o.height,B2.forms,()=>x.invalidate(),r2.tier==="low"?new Set(B2.streetTrees||[]):new Set,B2.hedges||[]),x=d0(_2,O,S2,B2,o.height,x2,()=>{clearTimeout(c),c=setTimeout(N1,180)},J,I),V2={density:"major",laser:!1,contours:!1,interval:1,coordinates:!1,top:(K)=>I2?.top(K)},v2=K7(F,R2,m2,o,e1,J("pins"),H),y2=()=>200/D2.zoom,c2=L0(O,M,x2),e2=u7({onLost(){if(delete H.dataset.ready,cancelAnimationFrame(T),T=0,c2.stop(),r2.source!=="override"){let K=Q8.indexOf(r2.tier);if(K>0)o8(Q8[K-1],"recovery")}S("context")},onRestored(){delete H.dataset.ready,O2.invalidate(),x.invalidate(),x2()},onGiveUp:()=>S("graphics")});if(l)window.__bake={look:(K,g,i)=>O1(new h2.Vector3(K,0,g),45,30,i),ready:()=>r&&Boolean(H.dataset.ready)};if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer:O,scene:_2,camera:D2,controls:z,env:x,frames:O2,drawScene:(K)=>j2(K),render:()=>M1(),motion:(K)=>{P1=K}};for(let K of["input","change"])$.addEventListener(K,()=>O2.invalidate(),!0);function j2(K){let g=y2(),i=g>900,{farDetail:H2}=J1(),T2=i&&(H2===0||g>1500&&H2<2),f2=!T2?1:H2===0&&g>1500?4:2;b.merge(i,f2),C.merge(i,f2),S2.coarse(T2),M2?.setWide(i),Q2?.setWide(i),N2?.setWide(i),G2?.setWide(i),x.focus(z.target,D2);let k2=g>=350;if(k2)N2?.shadowPass(!0),G2?.shadowPass(!0);try{x.renderShadow()}finally{if(k2)N2?.shadowPass(!1),G2?.shadowPass(!1)}O.render(_2,K)}function B1(){if(r&&l2&&I()&&!T)T=requestAnimationFrame(M1)}function x2(){O2.invalidate(),B1()}function M1(){if(T=0,!I())return;if(!e2.canDraw(O.getContext()))return;let K=b.thematic,g=J1(),i=O2.capture(D2,(Q1)=>{o.set("waterMask",!0),L2.envHeightMask.value=1;try{j2(Q1)}finally{o.set("waterMask",!1),L2.envHeightMask.value=0}},P1&&!P?g.motionScale:1,g.msaa),H2=performance.now();if(P1&&F2&&r2.source!=="override"){let Q1=H2-a;if(!r2.lean&&J1().surfaceDetail&&m.record(Q1)!=="high")k8(!0),m.reset("high"),R.reset(r2.tier);else{let t2=R.record(Q1);if(t2!==r2.tier)if(Q8.indexOf(t2)>Q8.indexOf(r2.tier)&&r2.lean)k8(!1),R.reset(r2.tier);else k8(!1),m.reset("high"),o8(t2,"auto")}}a=H2,F2=i.drawn;let T2=r&&!l&&r2.tier!=="low"&&K.envPhysical.value&&K.water.value&&K.envIce.value<0.5&&y2()<850&&c2.eligible(D2)?1-h2.MathUtils.smoothstep(y2(),600,850):0;if(c2.present(D2,i,T2),V2.center=z.target,v2.render(D2,Q,y2(),v,V2),!H.dataset.ready)H.dataset.ready="true",G.textContent="",X?.(!0),f0();if(V2.coordinates){let{x:Q1,z:t2}=z.target,[G1,J8,u1,d1]=C.info.bounds,Z8=Q1>=G1&&Q1<=u1&&t2>=J8&&t2<=d1;J("ground-readout").textContent=(116.304+Q1/85403.82).toFixed(5)+"° E　"+(39.992-t2/111034.48).toFixed(5)+"° N"+(Z8?"　地形约 "+(o.height(Q1,t2)+o.info.datum).toFixed(1)+" m":"")}let f2=V(z.getAzimuthalAngle()),k2=90-V(z.getPolarAngle()),z1=V(Math.atan2(Math.sin(B(f2)),Math.sin(B(k2))*Math.cos(B(f2))));J("north").style.transform="rotate("+z1+"deg)";{let Q1=J("angle"),t2=Math.round(k2)+"°";if(Q1.value!==t2)Q1.value=t2,Q1.setAttribute("aria-label","俯角 "+t2),Q1.title="俯角 "+t2+"（视线与地面的夹角）"}let c1=P?"":(0.12+0.88*h2.MathUtils.smoothstep(y2(),220,1500)).toFixed(2);if(D&&D.style.opacity!==c1)D.style.opacity=c1;H.dataset.azimuth=f2.toFixed(2),H.dataset.pitch=k2.toFixed(2),H.dataset.span=y2().toFixed(2)}let P1=!1,y1;function A1(){if(!r||!l2||!I()||w)return;w=setTimeout(()=>{if(w=0,!I())return;D2.updateMatrixWorld();let K=y2()/Math.max(1,U.clientHeight),g=(U.clientWidth+U.clientHeight)*K;for(let i of[b,C])i.detail(K,z.target,g);M2?.detail(K),N2?.update(D2,U,y2(),v),G2?.update(D2,U,y2(),v),I2?.update(D2,U,y2()),S2.update(z.target,y2()),q2?.update(z.target,y2())},P1?150:85)}function N1(){if(!I())return;let K=new URLSearchParams;if(x.write(K),v)K.set("place",v);if(r2.source==="override")K.set("quality",r2.tier);K.set("at",[z.target.x,z.target.y,z.target.z].map((i)=>i.toFixed(1)).join(",")),K.set("orbit",[V(z.getAzimuthalAngle()),90-V(z.getPolarAngle()),y2()].map((i)=>i.toFixed(1)).join(",")),history.replaceState(null,"","#"+K),Z?.();let g=J("pixel-link");if(g.setAttribute("data-camera-link",""),g.href="index.html?pixel=1#"+K,J("atlas-link").href="pixel.html#"+K,P)$.querySelector("nav [data-resume=orbit]").href="index.html#"+K}function b1(){if(K1)K1=null,S2.cut(null)}function E1(){if(K1&&(v!==K1.id||y2()>320||Math.hypot(z.target.x-K1.x,z.target.z-K1.z)>45))b1();R0(D2,z,C.info.bounds),B1(),A1(),clearTimeout(c),c=setTimeout(N1,220)}z.addEventListener("change",E1);function O1(K,g,i,H2){let T2=B(P?45:g),f2=B(P?30:Y(i,20,65));z.target.copy(K),D2.position.set(K.x+3600*Math.sin(T2)*Math.cos(f2),K.y+3600*Math.sin(f2),K.z+3600*Math.cos(T2)*Math.cos(f2)),D2.zoom=Y(200/H2,z.minZoom,z.maxZoom),D2.updateProjectionMatrix(),z.update(),E1()}let w8=new h2.Vector2;function U8(){if(!I())return;let{clientWidth:K,clientHeight:g}=U,i=K/g;D2.left=-100*i,D2.right=100*i,D2.top=100,D2.bottom=-100,z.minZoom=200/Math.max(5700,6000/i),z.maxZoom=50;let H2=J1(),T2=P?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,H2.maxDpr,Math.sqrt(H2.pixelBudget/(K*g)));H.style.imageRendering=P?"pixelated":"auto";let f2=O.getSize(w8);if(O.getPixelRatio()!==T2||f2.x!==K||f2.y!==g)O.setPixelRatio(T2),O.setSize(K,g,!1);O2.invalidate(),D2.updateProjectionMatrix(),E1()}z.addEventListener("start",()=>{if(clearTimeout(y1),P1)return;P1=!0,$.classList.add("manipulating")}),z.addEventListener("end",()=>{clearTimeout(y1),y1=setTimeout(()=>{if(P1=!1,$.classList.remove("manipulating"),F2=!1,r2.lean&&!n)k8(!1),m.reset("high");if(r2.source!=="override"){let K=R.settle();if(Q8.indexOf(K)>Q8.indexOf(r2.tier))k8(!1),m.reset("high"),o8(K,"auto")}if(!I())return;if(J1().motionScale<1)O2.invalidate();A1(),B1()},360)});let G8=null,H8=null,d2=null,g8=()=>{return G8??=[...b.info.trees,...C.info.trees,...B2.extraTrees||[],...B2.streetTrees||[],...B2.avenueTrees||[]].map(([,K,g,i])=>{let H2=o.height(K,g);return[K,g,H2+8.3*i,H2+2.6*i,3.4*i]}),H8??=j8.flatMap((K)=>K.replaces.map((g)=>R2.get(g)).filter(Boolean).map((g)=>({id:g.id,bounds:g.bounds}))),{boxes:H8,trees:G8}},t1=null,b8=null;function q3(K){if(t1)return t1[K]||null;b8??=W1("data/building-fronts.json").then((g)=>{if(t1=g,d2&&v===d2.id&&d2.view?.equals(D2.position)&&D2.zoom===d2.zoom)e1(d2.id)},()=>{t1={}});return}function e1(K){if(K==="thu/avenue"){U2("avenue");return}let g=F.get(K),i=g?.bounds?g.members.map((w1)=>R2.get(w1)).filter(Boolean):null,H2=R2.get(K)||(i?{bounds:g.bounds}:null);if(!g)return;v=K,N.value=K,d2=null,b1();let T2=j8.find((w1)=>w1.place===K&&w1.at),f2,k2;if(H2)k2=H2.bounds,f2=i?new h2.Vector3((k2[0]+k2[3])/2,k2[1],(k2[2]+k2[5])/2):new h2.Vector3(...H2.origin);else if(T2){let[w1,l1]=T2.at,K8=o.height(w1,l1),s1=T2.radius;f2=new h2.Vector3(w1,K8+1,l1),k2=[w1-s1*0.7,K8,l1-s1*0.7,w1+s1*0.7,K8+Math.max(3,Math.min(10,s1*0.6)),l1+s1*0.7]}else f2=v2.anchor(g),k2=[f2.x-3,f2.y-0.5,f2.z-3,f2.x+3,f2.y+3,f2.z+3];let z1=Math.max(0.95,Q.clientWidth/Q.clientHeight),c1=Math.hypot(k2[3]-k2[0],k2[5]-k2[2]),Q1=k2[4]-k2[1],t2=Math.max(22,1.24*c1/z1,1.2*(c1*0.48+Q1*0.85));if(!H2&&!T2)t2=K==="relation/21716245"?320:135;let G1=a3(K)||(i?.length?a3(i[0].id):null),J8=!G1&&H2&&!i?q3(K):null,u1=G1?G1.azimuth:J8?J8[2]:H2||T2?0:V(z.getAzimuthalAngle()),d1=G1?G1.tilt:H2||T2?K0:Math.min(45,90-V(z.getPolarAngle())),Z8=G1?.front||(J8?J8.slice(0,2):null);if(G1)t2=Math.max(t2,30);if(G1?.extent)t2=G1.extent;let C8=f2;if((H2||T2)&&!P){let w1=[N2?.surfaces(),G2?.surfaces()].filter(Boolean);d2=w1.length<2||J8===void 0?{id:K}:null;let l1=w7({meshes:w1,...g8()},(k2[0]+k2[3])/2,(k2[2]+k2[5])/2,Math.min(260,Math.max(90,t2*1.6)),new Set([K,...(i||[]).map((V8)=>V8.id)])),K8=!!(G1||J8);if(!K8&&H2)u1=(k2[3]-k2[0]>=k2[5]-k2[2]?[0,180]:[-90,90]).map((Y8)=>[Y8,l8(l1,k2,Y8,d1,!1)+(Y8===0||Y8===-90?0:0.04)]).sort((Y8,y8)=>Y8[1]-y8[1])[0][0];let s1=g7(l1,k2,u1,Y(d1,K0-2,C3),{turn:!0,maxPitch:C3,turnLimit:G1?30:K8?45:90,trees:!K8,entrance:Z8});if(Math.abs(s1.azimuth-u1)>20)Z8=null;u1=s1.azimuth,d1=s1.pitch;let X8=a8(),C1=b7(k2,u1,d1,{entrance:Z8,aspect:Q.clientWidth/Q.clientHeight,free:X8.free,shift:(X8.bottom-X8.top)/2/X8.height,extent:G1?.extent||0,least:G1?30:22});if(t2=C1.extent,C8=new h2.Vector3(...C1.target),V2.focusPin=G1?.front?{id:K,pt:new h2.Vector3(C1.entrance[0],k2[4]+1.3,C1.entrance[1])}:null,l8(l1,k2,u1,d1,!0,C1.entrance)-l8(l1,k2,u1,d1,!1,C1.entrance)>0.05){let V8=B(u1);K1={id:K,x:C1.entrance[0],z:C1.entrance[1],dx:Math.sin(V8),dz:Math.cos(V8),r:Y(0.3*C1.width,4,14),length:Y(16/Math.tan(B(d1)),25,60)},S2.cut(K1)}}if(O1(C8,u1,d1,t2),d2)d2.view=D2.position.clone(),d2.zoom=D2.zoom}let i8=[[-620,-470],[620,-470],[620,760],[-620,760],[440,-2250],[2250,-2250],[2250,-150],[440,-150]],s8=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]],E8=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]],r8=()=>Q.clientWidth<Q.clientHeight||Q.clientHeight<600;function a8(){let K=Q.getBoundingClientRect(),g=0,i=0;for(let H2 of $.querySelectorAll(".brand,.view-switch,.header-actions,.location,.map-credit")){let T2=H2.getBoundingClientRect();if(!T2.height||T2.bottom<K.top||T2.top>K.bottom)continue;if((T2.top+T2.bottom)/2-K.top<K.height/2){if(!H2.matches(".location")||r8()&&T2.width>0.35*K.width)g=Math.max(g,T2.bottom-K.top)}else i=Math.max(i,K.bottom-T2.top)}return{height:K.height,top:g,bottom:i,free:Y((K.height-g-i)/K.height,0.5,1)}}function L(K,{pitch:g,from:i,to:H2,prefer:T2,side:f2,cost:k2,depth:z1=1.06}){let c1=Q.clientWidth/Q.clientHeight,Q1=B(g),t2=null,{height:G1,top:J8,bottom:u1,free:d1}=a8();for(let X8=i;X8<=H2;X8+=5){let C1=B(X8),$3=[Math.sin(C1)*Math.cos(Q1),Math.sin(Q1),Math.cos(C1)*Math.cos(Q1)],V8=[Math.cos(C1),-Math.sin(C1)],Y8=[$3[1]*-Math.sin(C1),$3[2]*Math.cos(C1)-$3[0]*-Math.sin(C1),-$3[1]*Math.cos(C1)],y8=1/0,N3=-1/0,H3=1/0,W3=-1/0;for(let[G0,M0]of K){let I0=G0*V8[0]+M0*V8[1],_0=G0*Y8[0]+M0*Y8[2];y8=Math.min(y8,I0),N3=Math.max(N3,I0),H3=Math.min(H3,_0),W3=Math.max(W3,_0)}let D0=Math.max((W3-H3)*z1/d1,(N3-y8)*f2/c1),U0=D0*(1+k2*Math.abs(X8-T2));if(!t2||U0<t2.cost)t2={a:X8,cost:U0,extent:D0,cx:(y8+N3)/2,cy:(H3+W3)/2,xs:V8,up:Y8}}let{xs:Z8,up:C8,cx:w1}=t2,l1=t2.cy+(J8-u1)/2/G1*t2.extent,K8=Z8[0]*C8[2]-Z8[1]*C8[0],s1=new h2.Vector3((w1*C8[2]-Z8[1]*l1)/K8,0,(Z8[0]*l1-w1*C8[0])/K8);O1(s1,t2.a,g,t2.extent)}function y(){if(v="",N.value="",r8()){L([...s8,...E8],{pitch:59,from:-60,to:50,prefer:10,side:1.1,cost:0.001});return}let K=Q.clientWidth/Q.clientHeight;L(i8,{pitch:59,from:-40,to:50,prefer:10,side:K<1?1.1:1.04,cost:K<1?0.001:0.003})}function u(){let K=new URLSearchParams(location.hash.slice(1)),g=d[K.get("place")]||K.get("place"),i=y7(location.hash);if(i)o8(i,"override"),r2.source="override",R.reset(i);if(K.get("detail")==="lean"||K.get("detail")==="full")n=!0,k8(K.get("detail")==="lean");x.restore(K);let H2=K.get("at")?.split(",").map(Number),T2=K.get("orbit")?.split(",").map(Number);if(H2?.length===3&&T2?.length===3&&[...H2,...T2].every(Number.isFinite)&&T2[2]>0){v=F.has(g)?g:"",N.value=v,O1(new h2.Vector3(Y(H2[0],C.info.bounds[0],C.info.bounds[2]),Y(H2[1],-10,100),Y(H2[2],C.info.bounds[1],C.info.bounds[3])),T2[0],T2[1],T2[2]);return}if(K.get("view")==="avenue"){U2("avenue");return}if(K.get("view")==="thu"){U2("thu");return}if(K.get("view")==="pku"){U2("pku");return}if(K.get("view")==="all"){y();return}if(F.has(g)){e1(g);return}y()}function U2(K){if(v="",N.value="",K==="all"){y();return}if(K==="avenue"){O1(new h2.Vector3(575,0,-950),0,64,Math.max(3470,850*Q.clientHeight/Q.clientWidth));return}if(r8()){if(K==="thu")L(E8,{pitch:55,from:-25,to:25,prefer:10,side:1.06,cost:0.002});else L(s8,{pitch:55,from:-10,to:40,prefer:20,side:1.1,cost:0.002});return}if(K==="thu")O1(new h2.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*Q.clientHeight/Q.clientWidth));else O1(new h2.Vector3(-130,0,0),38,53,Math.max(1680,2540*Q.clientHeight/Q.clientWidth))}J("campus-view").onchange=(K)=>{U2(K.target.value),K.target.value=""},b.onChange(x2),C.onChange(x2),_2.add(b.mesh,C.mesh);let z2=0;function n2(){if(z2++,W?.(z2===2?96:85,z2===2?"正在绘制首帧":"正在组装校园建筑"),z2===2){if(x.invalidate(),r=!0,d2&&v===d2.id&&d2.view?.equals(D2.position)&&D2.zoom===d2.zoom)e1(d2.id)}A1(),x2()}if(N2=Z0(P2,$2,x2,n2,S,b.thematic,"art/3d/",I,(K)=>F.get(K)?.name),G2=Z0(P2,t,x2,n2,S,C.thematic,"art/tsinghua/",I,(K)=>F.get(K)?.name),I2=R7(P2,[{campus:"pku",models:f.models,architecture:N2},{campus:"thu",models:J2.models,architecture:G2}],o.height,x2,()=>x.invalidate()),q2=v7(_2,[{campus:"pku",architecture:N2},{campus:"thu",architecture:G2}],o.height,x2),new URLSearchParams(location.hash.slice(1)).get("debug")==="1")window.__iso={architecture:N2,thuArchitecture:G2,landmarks:I2,streetLife:q2,scene:_2,camera:D2};M2=Z7(_2,b,x2,o.height,k);let a2=y0();Q2=h0(_2,C,a2,x2),Promise.allSettled([k.heavy,a2,S2.loaded]).then(b0);let I1,i2=new Promise((K)=>{I1=K});Promise.all([D3,i2]).then(()=>{let K=[N2,G2].filter((g)=>g.inView(D2)).map((g)=>g.requestAppearance());return Promise.allSettled(K)}).then(w0),W?.(74,"正在组装校园建筑");{let K=new h2.WebGLRenderTarget(1,1);O.setRenderTarget(K),O.compileAsync(_2,D2).catch(()=>{}).finally(()=>K.dispose()),O.setRenderTarget(null)}let V1=J("zone-legend"),L1=J("zone-list"),x1=[[b,M2.data.districts],[C,C.info.districts]].flatMap(([K,g])=>g.map((i,H2)=>{let T2=[1,3,5].map((k2)=>parseInt(i.color.slice(k2,k2+2),16)/255);K.thematic.zoneColors.value[H2].set(...T2);let f2=document.createElement("button");return f2.type="button",f2.textContent=i.name,f2.style.setProperty("--zone",i.color),L1.append(f2),f2.setAttribute("aria-pressed","false"),f2.onclick=()=>{L1.querySelectorAll("button").forEach((G1)=>G1.setAttribute("aria-pressed",String(G1===f2))),b.set("activeZone",-1),C.set("activeZone",-1),K.set("activeZone",H2+1),v="",N.value="";let[k2,z1,c1,Q1]=i.bounds,t2=new h2.Vector3((k2+c1)/2,o.height(...i.center),(z1+Q1)/2);O1(t2,0,64,Math.max((c1-k2)*Q.clientHeight/Q.clientWidth,Q1-z1)*1.28+35)},{name:i.name,pt:new h2.Vector3(i.center[0],o.height(...i.center)+2,i.center[1])}}));function U1(){o.set("activeZone",0),L1.querySelectorAll("button").forEach((K)=>K.setAttribute("aria-pressed","false")),y()}J("drive-arrows").onchange=(K)=>{M2.guide.visible=K.target.checked,Q2.guide.visible=K.target.checked,x2()},J("zone-all").onclick=U1,J("districts").onchange=(K)=>{let g=K.target.checked;if(V1.hidden=!g,o.set("districtView",g),V2.zones=g?x1:null,g)U1();A2(),x2()};let O8=new h2.BufferGeometry,S3=[];for(let[K,g]of p.points)S3.push(K,o.height(K,g)+0.15,g);O8.setAttribute("position",new h2.Float32BufferAttribute(S3,3));let M8=new h2.Points(O8,new h2.ShaderMaterial({depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}",fragmentShader:"void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}"}));M8.visible=!1,M8.renderOrder=3,_2.add(M8),new ResizeObserver(()=>{A(),U8()}).observe(Q),q1(()=>{R.reset(r2.tier),U8(),A1(),x2()});function $8(K,g=0){O1(z.target.clone(),V(z.getAzimuthalAngle())+K,90-V(z.getPolarAngle())+g,y2())}function x8(K){D2.zoom=Y(D2.zoom*K,z.minZoom,z.maxZoom),D2.updateProjectionMatrix(),z.update(),E1()}N.onchange=()=>{let K=N.value;if(J("find-place").value)J("find-place").value="",v8();K?e1(K):y()},J("fit").onclick=y,J("north").onclick=()=>$8(-V(z.getAzimuthalAngle())),J("plus").onclick=()=>x8(1.35),J("minus").onclick=()=>x8(0.7407407407407407),J("turn-left").onclick=()=>$8(-45),J("turn-right").onclick=()=>$8(45);let h1=J("map-layers"),I8=J("layers-button"),t8;function L8(K){if(M3(h1,I8,K),!K)return;let g=F.get(v),i=J("place-evidence");if(i.replaceChildren(),!g?.source)return;t8??=fetch("data/appearance-references.json").then((H2)=>{if(!H2.ok)throw Error(H2.status);return H2.json()}).catch(()=>{return t8=null,{}}),t8.then((H2)=>{let T2=H2[g.id];if(!T2||v!==g.id||h1.hidden||!i.isConnected)return;let f2=document.createElement("p");if(f2.textContent=T2.note+" ",T2.url){let k2=document.createElement("a");k2.href=T2.url,k2.target="_blank",k2.rel="noreferrer",k2.textContent="复核资料",f2.append(k2)}i.querySelector("[data-appearance]")?.remove(),f2.dataset.appearance="",i.append(f2)}),i.append(document.createTextNode(g.name+(g.heightNote?" · "+g.heightNote:"")+"。"+(g.formNote||"")+" "));for(let[H2,T2]of[[g.source,"位置来源"],[g.guide,g.heightNote?"标高依据":"校方导览"],[g.formSource,"立面资料"]]){if(!H2||!/^https?:/.test(H2))continue;let f2=document.createElement("a");f2.href=H2,f2.target="_blank",f2.rel="noreferrer",f2.textContent=T2,i.append(f2," ")}}I8.onclick=()=>L8(I8.getAttribute("aria-expanded")!=="true"),$.addEventListener("pointerdown",(K)=>{if(!h1.hidden&&!h1.contains(K.target)&&!I8.contains(K.target)&&!(G3()&&K.target.closest("#orbit-canvas,#pins"))&&!K.target.closest(".zoom,.orientation"))L8(!1)}),I8.addEventListener("keydown",(K)=>{if(K.key==="Escape")L8(!1)}),h1.addEventListener("keydown",(K)=>{if(K.key==="Escape")L8(!1),I8.focus()});function A2(){let K=Number(J("basemap").value),g=K===0,i=g&&!V2.contours;J("terrain-note").hidden=!V2.contours,V2.flat=!i,x.physical(i&&!J("districts").checked&&!h1.querySelector("[data-layer=canopyHeights]").checked&&!h1.querySelector("[data-layer=compareWater]").checked),o.set("baseline",K),P2.visible=i;let H2=h1.querySelector("[data-layer=roads]").checked;if(M2.roads.visible=g&&H2,Q2.roads.visible=i&&H2,M2.sports.visible=g,Q2.sports.visible=i,S2.group.visible=i&&J("trees").checked,J("trees").disabled=!i,J("outline-control").hidden=g,J("baseline-credit").hidden=g,J("raster-credit").hidden=g,J("raster-credit").textContent=K===2?"SinoLC-1 · 武汉大学":"Contains modified Copernicus Sentinel data 2026",K===3)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。";if(K===1)J("baseline-credit").textContent="Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。";if(K===2)J("baseline-credit").textContent="武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。";x2()}J("source-photo").addEventListener("click",()=>{let{x:K,z:g}=z.target,i=Math.max(55,Math.min(650,y2()*0.54)),H2=[116.304+(K-i)/85403.82,39.992-(g+i)/111034.48,116.304+(K+i)/85403.82,39.992-(g-i)/111034.48],T2=new URLSearchParams({bbox:H2.join(","),bboxSR:"4326",imageSR:"4326",size:"1482,1140",format:"jpg",f:"image"});J("source-photo").href="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?"+T2}),J("imagery-link").addEventListener("click",()=>{let{x:K,z:g}=z.target,i=new URL("https://www.arcgis.com/apps/mapviewer/index.html");i.search=new URLSearchParams({basemap:"satellite",center:[116.304+K/85403.82,39.992-g/111034.48].map((H2)=>H2.toFixed(6)).join(","),level:"18"}),J("imagery-link").href=i.href}),J("basemap").onchange=A2,J("outlines").onchange=(K)=>{o.set("outlines",K.target.checked),x2()},J("trees").onchange=A2,J("name-density").onchange=(K)=>{V2.density=K.target.value,x2()},J("history-trees").onchange=(K)=>{M8.visible=K.target.checked,J("history-legend").hidden=!M8.visible,x2()},J("coordinates").onchange=(K)=>{V2.coordinates=K.target.checked,J("ground-readout").hidden=!K.target.checked,J("map-centre").hidden=!K.target.checked,x2()},J("laser-points").onchange=(K)=>{V2.laser=K.target.checked,x2()};for(let K of h1.querySelectorAll("[data-layer]"))K.onchange=()=>{let g=K.dataset.layer;if(o.set(g,K.checked),g==="roads")M2.roads.visible=K.checked&&Number(J("basemap").value)===0,Q2.roads.visible=M2.roads.visible&&!V2.contours;if(g==="contours")V2.contours=K.checked,J("height-legend").hidden=!K.checked,A2();if(g==="canopyHeights"||g==="compareWater")A2();if(g==="canopyHeights")J("canopy-legend").hidden=!K.checked;if(g==="compareWater")J("water-legend").hidden=!K.checked;x2()};J("contour-step").onchange=(K)=>{V2.interval=Number(K.target.value),o.set("interval",V2.interval),h1.querySelector("[data-layer=contours]").checked=!0,o.set("contours",!0),V2.contours=!0,J("height-legend").hidden=!1,A2(),x2()};let s2=J("find-place"),W8=[...N.options].filter((K)=>K.value),Y3=new Map(W8.map((K)=>[K.value,K])),Q3=(K)=>!!j8.find((g)=>g.place===K||g.replaces.includes(K)||g.clip?.model===K)||!!F.get(K)?.members?.some((g)=>j8.some((i)=>i.replaces.includes(g))),e8=d7(W8.map((K)=>F.get(K.value)||{id:K.value,name:K.textContent}),{landmark:Q3,featured:(K)=>m2.has(K.id)||!!K.major,locate:(K)=>{let g=R2.get(K.id),i=g?g.origin:v2.anchor(K);return g?[i[0],i[2]]:[i.x,i.z]}}),j3=(K,g,i)=>{let H2=!1;for(let T2=0,f2=K.length-1;T2<K.length;f2=T2++){let[k2,z1]=K[T2],[c1,Q1]=K[f2];if(z1>i!==Q1>i&&g<(c1-k2)*(i-z1)/(Q1-z1)+k2)H2=!H2}return H2},l7=()=>{let{x:K,z:g}=z.target;return{campus:j3(E8,K,g)?"thu":"pku",at:[K,g]}},Q0={thu:"清华",pku:"北大"},f8=matchMedia("(max-width:730px) and ((min-height:501px) or (orientation:portrait))"),_1=J("place-matches"),B0=new Map(W8.map((K)=>[K,K.parentElement])),B3=!1;function N0(K){if(!K)return;if(s2.value="",_1.hidden=!0,v8(),e1(K.value),s2.blur(),_1.contains(document.activeElement))Q.focus({preventScroll:!0})}function v8(){let K=s2.value.trim().toLowerCase(),g=l7(),i=K?e8(K,g).map((H2)=>Y3.get(H2.id)):W8;if(!_1.hidden)_1.hidden=!K;if(K&&document.activeElement===s2){_1.replaceChildren();for(let H2 of i.slice(0,8)){let T2=document.createElement("button"),f2=document.createElement("small");T2.type="button",T2.append(H2.textContent);let k2=F.get(H2.value)?.campus==="thu"?"thu":"pku",z1=B0.get(H2).label;f2.textContent=k2===g.campus||z1.includes(Q0[k2])?z1:z1+" · "+Q0[k2],T2.append(f2),T2.onclick=()=>N0(H2),_1.append(T2)}if(!i.length){let H2=document.createElement("p");H2.textContent="没有匹配的地点",_1.append(H2)}if(!f8.matches){let H2=s2.closest(".location");_1.style.top=H2.offsetTop+H2.offsetHeight+8+"px",_1.style.left=H2.offsetLeft+"px",_1.style.width=Math.max(H2.offsetWidth,300)+"px"}_1.hidden=!1}if(!f8.matches||B3){if(K||B3){for(let H2 of o2.values())H2.replaceChildren();for(let H2 of f8.matches?W8:i)B0.get(H2).append(H2)}B3=!!K&&!f8.matches,N.options[0].textContent=K&&!i.length?"没有匹配的地点":"浏览校园",N.value=B3?"":v}return i[0]}function H0(){if(f8.matches&&document.activeElement===s2)$.style.setProperty("--visual-height",(window.visualViewport?.height||innerHeight)+"px")}window.visualViewport?.addEventListener("resize",H0),s2.onfocus=()=>{H0(),v8()},s2.oninput=v8,s2.onkeydown=(K)=>{if(K.isComposing)return;if(K.key==="Enter")N0(v8()),K.preventDefault();if(K.key==="ArrowDown"&&!_1.hidden)K.preventDefault(),_1.querySelector("button")?.focus();if(K.key==="Escape")_1.hidden=!0,s2.blur()};let W0=(K)=>{if(!_1.contains(K.relatedTarget)&&K.relatedTarget!==s2)_1.hidden=!0};s2.addEventListener("focusout",W0),_1.addEventListener("focusout",W0),_1.onkeydown=(K)=>{if(K.key==="Escape"){s2.focus(),_1.hidden=!0;return}if(K.key==="ArrowDown"||K.key==="ArrowUp")K.preventDefault(),(K.key==="ArrowDown"?K.target.nextElementSibling:K.target.previousElementSibling||s2)?.focus()},f8.addEventListener("change",()=>{_1.hidden=!0,v8()});let _8=null;H.addEventListener("pointerdown",(K)=>{_8=K.isPrimary&&K.button===0&&!K.shiftKey?[K.clientX,K.clientY]:null}),H.addEventListener("pointercancel",()=>_8=null),H.addEventListener("pointermove",(K)=>{if(_8&&Math.hypot(_8[0]-K.clientX,_8[1]-K.clientY)>4)_8=null});function V0(K,g){if(!r||!P2.visible)return;let i=H.getBoundingClientRect();E.set((K-i.left)/i.width*2-1,1-(g-i.top)/i.height*2),_.setFromCamera(E,D2);let H2=[N2.pick(_),G2.pick(_),I2.pick(_)].filter(Boolean).sort((T2,f2)=>T2.distance-f2.distance)[0];if(H2)e1(H2.id)}H.addEventListener("pointerup",(K)=>{if(_8)V0(K.clientX,K.clientY);_8=null});let n7=A0(H,{read:()=>({x:z.target.x,z:z.target.z,heading:V(z.getAzimuthalAngle()),pitch:90-V(z.getPolarAngle()),span:y2()}),apply:(K)=>O1(new h2.Vector3(K.x,z.target.y,K.z),K.heading,K.pitch,K.span),limits:()=>({min:200/z.maxZoom,max:200/z.minZoom}),fixed:()=>P,start:()=>z.dispatchEvent({type:"start"}),end:()=>z.dispatchEvent({type:"end"}),pick:V0});return window.addEventListener("keydown",(K)=>{if(!I()||K.target.closest?.("select,input,a,button")||K.ctrlKey||K.metaKey)return;switch(K.key){case"ArrowLeft":$8(-10);break;case"ArrowRight":$8(10);break;case"ArrowUp":$8(0,5);break;case"ArrowDown":$8(0,-5);break;case"+":case"=":x8(1.25);break;case"-":x8(0.8);break;case"Home":y();break;default:return}K.preventDefault()}),H.addEventListener("webglcontextlost",(K)=>{K.preventDefault(),e2.lose()}),H.addEventListener("webglcontextrestored",()=>e2.restore()),{resume(K){let g=new URLSearchParams(location.search).get("pixel")==="1",i=g&&new URLSearchParams(location.search).get("panel")==="weather"&&(!l2||K);P=g,z.enableRotate=!P,$.classList.toggle("fixed-projection",P),$.querySelector("nav [data-resume=orbit]").toggleAttribute("data-camera-link",P);for(let T2 of $.querySelectorAll("nav a"))if(T2.dataset.resume===(P?"pixel":"orbit"))T2.setAttribute("aria-current","page");else T2.removeAttribute("aria-current");if(P)C2(!1);else C2(J("rotate-mode").getAttribute("aria-pressed")==="true");if(J("north").disabled=P,P)document.title="云上校园 · 等距模式";if(x.resume(),A(),U8(),!l2)O1(new h2.Vector3,40,34,320),l2=!0,K=!0;if(K)u();if(I1(),i&&J("env-panel").hidden)J("env-button").click();N1(),A1(),x2()},suspend(){if(n7.cancel(),x.suspend(),O2.release(),c2.release(),clearTimeout(y1),P1=!1,$.classList.remove("manipulating"),clearTimeout(c),clearTimeout(w),w=0,cancelAnimationFrame(T),T=0,L8(!1),J("env-button").getAttribute("aria-expanded")==="true")J("env-button").click()},flush:N1}}export{Y9 as mountOrbit};
