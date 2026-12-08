import * as T from 'three';
import {secondary,afterPaint,imageTexture} from './orbit-loading.js';
import {retry,fetchRetry} from './orbit-retry.js';
import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {qualityFlags,onQualityChange} from './orbit-quality.js';
import {OCCLUDERS} from './orbit-warm.js';
import {orbit as treesOnPavement} from '../../data/tree-clearance.json';
import {TREE_HOLDOUTS} from './landmarks/index.js';

// Species-specific trees (tools/detail/tree_species.py). Every tree is drawn as an opaque
// far hull; the trees nearest the camera target swap to a card template with a branch
// skeleton, alpha-cut leaf cards, winter twigs and, for willows, hanging curtains.
// Seasons come from the day of year per species; leaf drop and distance LOD both thin
// the cards by their random `drop` order in the vertex shader, so one geometry serves
// every quality tier. Trees cast shadows through their own alpha-tested depth pass.
const SPECIES=['sophora','poplar','ginkgo','maple','willow','pine','lacebark','juniper','cedar','blossom','plane'];
const NEAR_LIMITS=[{count:12,span:130,radius:64,detail:.5},{count:32,span:220,radius:100,detail:.65},{count:56,span:300,radius:130,detail:.78},
  // Pixel-tile bake only (treeDetail 3, see orbit.js): every crown in the frame at full detail, no fade
  // towards the frame edge, so adjacent frames meet without a seam.
  {count:8000,span:400,radius:420,detail:.78,flat:true}];
const TILE=800;
// Trees draw after the buildings and landmarks (still before the ground): crown fragments behind a
// wall then fail the early depth test instead of running the full leaf shading. Same pixels.
const TREE_ORDER=OCCLUDERS+.25;
const idleSlice=globalThis.requestIdleCallback?fn=>requestIdleCallback(fn,{timeout:200}):fn=>setTimeout(fn,16);
// treeClumps: close-range leaf clusters on the hulls (medium/high tree detail; not toggled by the lean switch).
// treeShadowSpan: the view span the shadow maps' crowns were faded at (stepped, see update());
// treeForce >= 0 pins every fading crown's card share (debug comparisons only).
const uniforms={...environmentUniforms,treeAtlas:{value:null},treeDay:{value:180},treeDepth:{value:0},treeBark:{value:[]},treeClumps:{value:1},
  treeShadowSpan:{value:320},treeForce:{value:-1}};
// Card ↔ hull cross-fade: each crown turns from cards to its hull between its own span c and 1.3 c
// (c from the tier's span, the crown's size and a per-tree jitter), dithered on the 4 × 4 grid
// the buildings fade on, so zooming never swaps all crowns in one frame.
const FADE=1.3,SHADOW_STEP=Math.log(1.15);

const vertexShader=`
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
    float cards=treeForce<0.?1.-smoothstep(c,c*${FADE},span):treeForce;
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
}`;
const fragmentShader=`
${shadowGLSL}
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
}`;

async function compressed(name){
  const blob=await fetchRetry('art/3d/'+name,{read:'blob'});
  return new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
function templateGeometry(buffer,meta,name){
  const t=meta.templates[name],stride=16,count=t.vertexCount,base=t.vertexOffset*stride;
  const view=new DataView(buffer),position=new Float32Array(count*3),normal=new Int8Array(count*3),uv=new Uint16Array(count*2);
  const kind=new Uint8Array(count),drop=new Uint8Array(count),ao=new Uint8Array(count);
  for(let i=0;i<count;i++){
    const o=base+i*stride;
    for(let a=0;a<3;a++){position[3*i+a]=view.getInt16(o+2*a,true)/64;normal[3*i+a]=view.getInt8(o+6+a);}
    kind[i]=view.getUint8(o+9);uv[2*i]=view.getUint16(o+10,true);uv[2*i+1]=view.getUint16(o+12,true);
    drop[i]=view.getUint8(o+14);ao[i]=view.getUint8(o+15);
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(position,3));
  g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
  g.setAttribute('uv',new T.BufferAttribute(uv,2,true));
  g.setAttribute('kind',new T.BufferAttribute(kind,1));
  g.setAttribute('drop',new T.BufferAttribute(drop,1));
  g.setAttribute('ao',new T.BufferAttribute(ao,1));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buffer,meta.vertexBytes+t.indexOffset*2,t.indexCount),1));
  return g;
}

// Overview LOD of a far hull: the crown as a 12-triangle bipyramid on its own top, bottom and six
// outermost ring vertices (so the atlas cells and occlusion stay the template's), plus the winter
// twig cards; the trunk is left out. A tree there spans one or two pixels.
function coarseIndex(g){
  const kind=g.attributes.kind.array,p=g.attributes.position.array,index=g.index.array,keep=[];
  const crown=[];for(let v=0;v<kind.length;v++)if(kind[v]===2)crown.push(v);
  for(let t=0;t<index.length;t+=3)if(kind[index[t]]===4)keep.push(index[t],index[t+1],index[t+2]);
  if(crown.length<8)return null;
  let cx=0,cz=0,top=crown[0],bottom=crown[0];
  for(const v of crown){cx+=p[v*3];cz+=p[v*3+2];if(p[v*3+1]>p[top*3+1])top=v;if(p[v*3+1]<p[bottom*3+1])bottom=v;}
  cx/=crown.length;cz/=crown.length;
  const ring=new Array(6).fill(-1),reach=new Array(6).fill(-1);
  for(const v of crown){
    if(v===top||v===bottom)continue;
    const dx=p[v*3]-cx,dz=p[v*3+2]-cz,r=dx*dx+dz*dz,sector=Math.floor((Math.atan2(dz,dx)/Math.PI+1)*3)%6;
    if(r>reach[sector]){reach[sector]=r;ring[sector]=v;}
  }
  const around=ring.filter(v=>v>=0);
  if(around.length<3)return null;
  for(let i=0;i<around.length;i++){
    const a=around[i],b=around[(i+1)%around.length];
    keep.push(top,a,b,bottom,b,a);
  }
  return keep;
}

// Clipped kerb hedges (art/environment/scene.json `hedges`, tools/detail/avenue_rows.py): 0.75 m
// high, 0.7 m wide strips with a rounded top, one static mesh on the far-hull material (kind 2,
// evergreen species code, hull-broad atlas cell mirrored every 4 m) so they take the tree lighting,
// snow and the dappled shadow pass. ≈10 triangles per 3 m.
function hedgeMesh(runs,height,material){
  const W=.7,H=.75,section=[[-W/2,0,0],[-W/2,H*.85,0],[-W*.3,H,0],[W*.3,H,0],[W/2,H*.85,0],[W/2,0,0]];
  const sideN=[[-1,0],[-.9,.45],[-.3,.95],[.3,.95],[.9,.45],[1,0]],sideAo=[150,170,230,230,170,150];
  const cell=[.5,.75,.5,2/3];// hull-broad cell of tree-atlas.webp (u0,u1,v0,v1)
  const position=[],normal=[],uv=[],kind=[],drop=[],ao=[],info=[],index=[];
  for(const run of runs){
    let d=0;const seed=Math.abs(Math.sin(run[0][0]*12.9898+run[0][1]*78.233)*43758.5453)%1;
    for(let i=0;i<run.length;i++){
      const [x,z]=run[i],[px,pz]=run[Math.max(0,i-1)],[nx,nz]=run[Math.min(run.length-1,i+1)];
      let tx=nx-px,tz=nz-pz;const len=Math.hypot(tx,tz)||1;tx/=len;tz/=len;
      if(i)d+=Math.hypot(x-px,z-pz);
      const rx=tz,rz=-tx,y0=height(x,z),u=cell[0]+(cell[1]-cell[0])*Math.abs((d/4)%2-1),base=position.length/3;
      section.forEach(([sx,sy],k)=>{
        position.push(x+rx*sx,y0+sy,z+rz*sx);normal.push(Math.round(rx*sideN[k][0]*127),Math.round(sideN[k][1]*127),Math.round(rz*sideN[k][0]*127));
        uv.push(Math.round(u*65535),Math.round((cell[2]+(cell[3]-cell[2])*k/5)*65535));kind.push(2);drop.push(0);ao.push(sideAo[k]);info.push(6,seed,1);
      });
      if(i)for(let k=0;k<5;k++){const a=base-6+k,b=base+k;index.push(a,b,a+1,a+1,b,b+1);}
    }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.BufferAttribute(new Float32Array(position),3));
  g.setAttribute('normal',new T.BufferAttribute(new Int8Array(normal),3,true));
  g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(uv),2,true));
  g.setAttribute('kind',new T.BufferAttribute(new Uint8Array(kind),1));
  g.setAttribute('drop',new T.BufferAttribute(new Uint8Array(drop),1));
  g.setAttribute('ao',new T.BufferAttribute(new Uint8Array(ao),1));
  g.setAttribute('treeInfo',new T.BufferAttribute(new Float32Array(info),3));
  g.setIndex(new T.BufferAttribute(new Uint32Array(index),1));g.computeBoundingSphere();
  const mesh=new T.Mesh(g,material);mesh.renderOrder=TREE_ORDER;mesh.layers.enable(3);return mesh;
}

export function addTrees(scene,trees,refresh,height,forms,onReady,omit=new Set(),hedges=[]){
  const group=new T.Group();scene.add(group);
  const excluded=new Set(treesOnPavement.map(([x,z])=>x+','+z));
  const held=t=>TREE_HOLDOUTS.some(([x,z,r])=>(t[1]-x)**2+(t[2]-z)**2<r*r);
  const kept=[],formOf=[];
  trees.forEach((t,i)=>{if(!excluded.has(t[1]+','+t[2]) && !held(t) && !omit.has(t)){kept.push(t);formOf.push(Number(forms[i])||0);}});
  const speciesOf=new Uint8Array(kept.length),paintOf=new Uint8Array(kept.length);
  const material=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,side:T.DoubleSide,defines:{INSTANCED:1,TREE_EQUAL:1},depthFunc:T.EqualDepth,depthWrite:false});
  const prepass=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,side:T.DoubleSide,defines:{INSTANCED:1,TREE_PREPASS:1},colorWrite:false});
  const farMaterial=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,side:T.DoubleSide});
  const pose=new T.Object3D();
  const farRefs=new Map(),near=new Map();let ready=false,last,limits=NEAR_LIMITS[qualityFlags().treeDetail]||NEAR_LIMITS[2];
  let farMeshes=[],farLow=false,farPending=null,farJob=0,buildFar=null,coarseHulls=false;
  const lowTier=()=>!qualityFlags().treeDetail;
  uniforms.treeClumps.value=lowTier()?0:1;
  let shown=new Set(),shownSpan=0,version=0,wantedCount=0,hullIn=0;const fadeC=new Map();
  // moving: camera manipulation in progress (motion()); sinking: crowns fading out at rest (sink()).
  const sinking=new Set();let sinkTimer=0,moving=false;
  const sizeOf=new Float32Array(kept.length);
  const variantOf=t=>Math.abs(Math.round(t[1]*7+t[2]*13))%2;
  const seedOf=t=>Math.abs(Math.sin(t[1]*12.9898+t[2]*78.233)*43758.5453)%1;
  const placeTree=t=>{const [,x,z,s]=t;pose.position.set(x,height(x,z),z);pose.rotation.set(0,Math.abs(x*19+z*37)%6.28,0);pose.scale.setScalar(s);pose.updateMatrix();return pose.matrix;};
  function speciesFallback(i){
    // Without the assignment file, map the seasonal forms straight to species.
    const form=formOf[i];return form===1?5:form===2?7:form===3?4:form===4?2:form===5?9:0;
  }
  // Trees download after the first-frame and building-appearance files and build once that frame is on screen.
  const loaded=secondary.then(()=>Promise.all([compressed('trees-species.bin.gz'),fetchRetry('art/3d/trees-species.json'),
    fetch('art/environment/tree-species.json').then(r=>r.ok?r.json():null).catch(()=>null),
    retry(()=>imageTexture('art/3d/tree-atlas.webp')),afterPaint()
  ])).then(([buffer,meta,assignment,atlas])=>{
    atlas.flipY=false;atlas.anisotropy=4;atlas.generateMipmaps=true;atlas.minFilter=T.LinearMipmapLinearFilter;
    uniforms.treeAtlas.value=atlas;
    uniforms.treeBark.value=meta.barkCells.map(c=>new T.Vector4(...c));
    const originalIndex=new Map();trees.forEach((t,i)=>originalIndex.set(t,i));
    kept.forEach((t,i)=>{
      const code=assignment?.species?.[originalIndex.get(t)];
      speciesOf[i]=code===undefined?speciesFallback(i):parseInt(code,36);
      paintOf[i]=assignment?.paint?.[originalIndex.get(t)]==='1'?16:0;
      // Crowns measured larger in photographs (data/photo-trees.json) than the canopy model.
      const scale=assignment?.scale?.[originalIndex.get(t)];
      if(scale)kept[i]=[t[0],t[1],t[2],scale];
    });
    // Fade span factor: larger crowns keep their cards to wider views (their screen size), with a
    // per-tree jitter so a zoom turns them over one by one. Every crown is fully cards up to 0.9 x the
    // tier span (the approved close views keep their look); the fades spread over 0.9-1.6 x.
    const scales=kept.map(t=>t[3]).sort((a,b)=>a-b),median=scales[scales.length>>1]||1;
    kept.forEach((t,i)=>{const h=Math.abs(Math.sin(t[1]*39.3468+t[2]*11.135)*24634.6345)%1;
      sizeOf[i]=Math.min(1.1,Math.max(.93,Math.sqrt(t[3]/median)))*(.97+.15*h);});
    const geometries=new Map();
    const geometry=name=>{if(!geometries.has(name))geometries.set(name,templateGeometry(buffer,meta,name));return geometries.get(name);};
    // Far hulls: all species of an 800 m tile baked into one static mesh (one draw call per
    // tile). A tree shown as a card template is hidden by collapsing its vertex range. The low
    // tier bakes the 30-triangle hulls instead of the 70-triangle ones.
    // One tile's far mesh. The vertex loop works on the placement matrix's elements directly
    // (rotation about y, uniform scale, translation): through Vector3/Matrix3 helpers a tier
    // change rebaked every tile in one 400 ms task mid-drag (critique 9 jank).
    const bakeTile=(items,low)=>{
      let vertices=0,indices=0,coarseCount=0;
      const parts=items.map(i=>{const g=geometry(SPECIES[speciesOf[i]]+(low?'-farlow-':'-far-')+variantOf(kept[i]));vertices+=g.attributes.position.count;indices+=g.index.count;
        g.userData.coarse??=coarseIndex(g)||Array.from(g.index.array);coarseCount+=g.userData.coarse.length;return g;});
      const position=new Float32Array(vertices*3),normal=new Int8Array(vertices*3),uv=new Uint16Array(vertices*2);
      const kind=new Uint8Array(vertices),drop=new Uint8Array(vertices),ao=new Uint8Array(vertices),info=new Float32Array(vertices*3);
      const index=new Uint32Array(indices),coarse=new Uint32Array(coarseCount),refs=new Map();let vo=0,io=0,co=0;
      items.forEach((i,k)=>{
        const g=parts[k],count=g.attributes.position.count,e=placeTree(kept[i]).elements;
        const p=g.attributes.position.array,n=g.attributes.normal.array,species=speciesOf[i],seed=seedOf(kept[i]);
        for(let j=0,o=3*vo;j<count;j++,o+=3){
          const x=p[3*j],y=p[3*j+1],z=p[3*j+2];
          position[o]=e[0]*x+e[4]*y+e[8]*z+e[12];position[o+1]=e[1]*x+e[5]*y+e[9]*z+e[13];position[o+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
          // Int8 normals; the uniform scale cancels in the normalisation.
          const a=n[3*j],b=n[3*j+1],c=n[3*j+2];
          const nx=e[0]*a+e[4]*b+e[8]*c,ny=e[1]*a+e[5]*b+e[9]*c,nz=e[2]*a+e[6]*b+e[10]*c,l=127/(Math.hypot(nx,ny,nz)||1);
          normal[o]=Math.round(nx*l);normal[o+1]=Math.round(ny*l);normal[o+2]=Math.round(nz*l);
          info[o]=species;info[o+1]=seed;info[o+2]=1;
        }
        uv.set(g.attributes.uv.array,vo*2);kind.set(g.attributes.kind.array,vo);drop.set(g.attributes.drop.array,vo);ao.set(g.attributes.ao.array,vo);
        for(let j=0;j<g.index.count;j++)index[io+j]=g.index.array[j]+vo;
        for(const j of g.userData.coarse)coarse[co++]=j+vo;
        refs.set(i,{start:vo,count,template:g});
        vo+=count;io+=g.index.count;
      });
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(position,3));
      g.setAttribute('normal',new T.BufferAttribute(normal,3,true));
      g.setAttribute('uv',new T.BufferAttribute(uv,2,true));
      g.setAttribute('kind',new T.BufferAttribute(kind,1));
      g.setAttribute('drop',new T.BufferAttribute(drop,1));
      g.setAttribute('ao',new T.BufferAttribute(ao,1));
      g.setAttribute('treeInfo',new T.BufferAttribute(info,3));
      g.setIndex(new T.BufferAttribute(index,1));
      const mesh=new T.Mesh(g,farMaterial);mesh.renderOrder=TREE_ORDER;mesh.layers.enable(3);
      mesh.userData.full=g.index;mesh.userData.coarse=new T.BufferAttribute(coarse,1);
      g.computeBoundingSphere();
      for(const ref of refs.values())ref.mesh=mesh;
      return {mesh,refs};
    };
    const tileGroups=()=>{
      const tiles=new Map();
      kept.forEach((t,i)=>{
        const key=[Math.floor(t[1]/TILE),Math.floor(t[2]/TILE)].join('/');
        if(!tiles.has(key))tiles.set(key,[]);
        tiles.get(key).push(i);
      });
      return [...tiles.values()];
    };
    // The old tiles keep drawing until every new one is baked, then all swap in one go.
    const swapFar=(baked,low)=>{
      for(const mesh of farMeshes){group.remove(mesh);mesh.geometry.dispose();}
      farMeshes=[];farRefs.clear();farLow=low;farPending=null;
      for(const {mesh,refs} of baked){
        if(coarseHulls)mesh.geometry.setIndex(mesh.userData.coarse);
        group.add(mesh);farMeshes.push(mesh);
        for(const [i,ref] of refs)farRefs.set(i,ref);
      }
      for(const i of cutHidden)farVisible(i,false);
      for(const i of shown)if(fadeC.has(i))farFade(i,fadeC.get(i));else farVisible(i,false);
    };
    // Tier changes rebake one tile per idle slice (a few ms each) instead of all at once.

    buildFar=(low,sliced=false)=>{
      const job=++farJob,tiles=tileGroups();
      if(!sliced){swapFar(tiles.map(items=>bakeTile(items,low)),low);return;}
      const baked=[];farPending=low;
      const step=()=>{
        if(job!==farJob){for(const b of baked)b.mesh.geometry.dispose();return;}
        baked.push(bakeTile(tiles[baked.length],low));
        if(baked.length<tiles.length){idleSlice(step);return;}
        swapFar(baked,low);refresh();
      };
      idleSlice(step);
    };
    buildFar(lowTier());
    if(hedges.length)group.add(hedgeMesh(hedges,height,farMaterial));
    for(const species of SPECIES)for(const variant of [0,1]){
      const name=species+'-near-'+variant,g=geometry(name).clone();
      g.setAttribute('treeInfo',new T.InstancedBufferAttribute(new Float32Array(Math.max(3*NEAR_LIMITS[2].count,limits.count)*3),3));
      const mesh=new T.InstancedMesh(g,material,Math.max(3*NEAR_LIMITS[2].count,limits.count));mesh.renderOrder=TREE_ORDER;mesh.layers.enable(3);mesh.count=0;mesh.frustumCulled=false;
      const pre=new T.InstancedMesh(g,prepass,mesh.instanceMatrix.count);pre.instanceMatrix=mesh.instanceMatrix;
      pre.renderOrder=TREE_ORDER-.01;pre.layers.enable(3);pre.count=0;pre.visible=false;pre.frustumCulled=false;mesh.userData.pre=pre;
      group.add(pre,mesh);near.set(name,mesh);
    }
    ready=true;refresh();onReady?.();
    if(cut)setCut(cut);
    if(last)update(...last);
  }).catch(error=>console.warn('Trees',error));
  function farVisible(i,visible){
    const {mesh,start,count}=farRefs.get(i),kind=mesh.geometry.attributes.kind;
    // Collapse the hull by flagging its vertices as an always-hidden kind (9); restore the original kinds.
    const stored=farRefs.get(i).kinds??=kind.array.slice(start,start+count);
    if(visible)kind.array.set(stored,start);else kind.array.fill(9,start,start+count);
    kind.addUpdateRange(start,count);kind.needsUpdate=true;
  }
  // A searched place hidden by crowns: trees standing between it and the camera are left out
  // (cut = {x,z,dx,dz,r,length}: target, unit direction toward the camera on the ground, half
  // width and reach, metres; back: how far behind the target the cut starts, default r) until the view moves on.
  let cut=null,cutHidden=new Set();
  const inCut=t=>{
    const dx=t[1]-cut.x,dz=t[2]-cut.z,along=dx*cut.dx+dz*cut.dz;
    return along>-(cut.back??cut.r) && along<cut.length && Math.abs(dx*cut.dz-dz*cut.dx)<cut.r+3.4*t[3];
  };
  function setCut(next){
    cut=next;if(!ready)return;
    for(const i of cutHidden)if(!shown.has(i))farVisible(i,true);
    cutHidden=new Set();
    if(cut)kept.forEach((t,i)=>{if(inCut(t)){cutHidden.add(i);if(!shown.has(i))farVisible(i,false);}});
    shownSpan=0;if(last)update(...last);refresh();
  }
  // view = {azimuth, pitch} (radians) of the camera, optional. Crowns are ranked by how far from the
  // frame centre they appear, not by ground distance: at a low pitch a big crown 50 m toward the
  // camera stands in the frame's lower corner while ones 30 m to the side are off screen, and as a
  // far hull it read as a faceted camouflage blob (critique 10 #10: 二校门 desktop).
  // Span (metres) where crown i has finished fading to cards on this tier.
  const fadeSpan=i=>Math.max(1,Math.round(limits.span*sizeOf[i]));
  const SIZE_MAX=1.24;   // largest sizeOf (1.1 × (.97 + .15))
  // Hull vertices of crown i fade against its cards (c > 0) or draw plain (c = 0).
  function farFade(i,c){
    const {mesh,start,count}=farRefs.get(i),info=mesh.geometry.attributes.treeInfo,z=c?-c:1;
    for(let j=start;j<start+count;j++)info.array[3*j+2]=z;
    info.addUpdateRange(3*start,3*count);info.needsUpdate=true;
  }
  function update(target,span,view=last?.[2]){
    last=[target.clone(),span,view];
    if(!ready)return;
    const flat=limits.flat;
    // The bake reaches past the frame: at 30° pitch a frame spans twice its height in ground depth.
    const radius=limits.radius;
    const sa=view?Math.sin(view.azimuth):0,ca=view?Math.cos(view.azimuth):0,sp=view?Math.sin(view.pitch):1,cp=view?Math.cos(view.pitch):0;
    // Screen distance: across the view, and up/down (ground depth foreshortened, crown middle ≈ 5.5 s up).
    const away=view && !flat?(t=>{const dx=t[1]-target.x,dz=t[2]-target.z;
      return Math.hypot(dx*ca-dz*sa,(dx*sa+dz*ca)*sp-5.5*t[3]*cp);}):(t=>Math.hypot(t[1]-target.x,t[2]-target.z));
    // Hysteresis, so a pan never swaps a crown inside the frame: a hull becomes a card crown
    // within 12 m (+ a fifth of the span) of the frame edge, and a card crown stays until it is
    // twice that far out. Zooming, a crown joins while its cards are still fully faded out
    // (span < 1.25 × its fade end) and leaves past 1.5 ×, so joining and leaving never show.
    // The cap (three times the tier's count) takes residents first, then the crowns nearest the
    // frame centre. (Crowns already past their fade span used to rank next: at 300–450 m they were
    // the large crowns anywhere in the frame, which then held the slots while zooming in, so small
    // crowns at the centre stayed hulls until 103 → 82 m and swapped there, critique c59 #4.)
    const margin=12+.2*span;
    const halfW=span*(view?.aspect||1)/2,halfH=span/2;
    // Screen-space distance outside the frame (0 inside).
    const across=view && !flat?(t=>{const dx=t[1]-target.x,dz=t[2]-target.z;
      return Math.max(0,Math.abs(dx*ca-dz*sa)-halfW,Math.abs((dx*sa+dz*ca)*sp-5.5*t[3]*cp)-halfH);}):(()=>0);
    // Joining and leaving go by the tier's largest fade span, not each crown's: the set is then
    // the crowns nearest the centre whatever their size (by their own span only the large crowns
    // were wanted at 450–600 m; they filled the cap and kept it all the way in).
    const reach=limits.span*SIZE_MAX*FADE;
    // The hysteresis holds only while the camera moves (motion()): at rest the card set depends
    // on the camera alone, so a view looks the same however it was reached. Settling there, the
    // crowns the cap leaves out fade their cards away (sink()) before they go back to hulls.
    const sticky=i=>moving && shown.has(i);
    const wanted=flat?(()=>span<=limits.span):(i=>span<reach*(sticky(i)?1.5:1.25));
    // Rank by distance from the frame centre in frame units (half heights, the width divided by the
    // aspect; Chebyshev, so the frame's corners rank inside it): zooming about a fixed target scales
    // every crown's rank alike, so the capped card set never changes mid-zoom. Ranked by plain
    // screen distance, crowns above and below the frame outranked in-frame crowns at its sides and,
    // leaving the frame as it shrank, handed their slots to those crowns, which then swapped from
    // hull to fully faded-in cards in one step (critique c59 #4: 清华大礼堂 103 → 82 m).
    const aspect=view?.aspect||1;
    const rank=view && !flat?(t=>{const dx=t[1]-target.x,dz=t[2]-target.z;
      return Math.max(Math.abs(dx*ca-dz*sa)/aspect,Math.abs((dx*sa+dz*ca)*sp-5.5*t[3]*cp));}):away;
    const candidates=kept.map((t,i)=>[flat?away(t):rank(t),i,across(t)])
      .filter(([d,i,o])=>!cutHidden.has(i) && wanted(i) && (!flat || d<radius) && o<(sticky(i)?2*margin:margin))
      .sort((a,b)=>(sticky(b[1])-sticky(a[1]))||a[0]-b[0]);
    const inFrame=candidates.filter(c=>c[2]===0);wantedCount=inFrame.length;
    const dropped=candidates.splice(3*limits.count);
    // At rest, a shown crown the cap now leaves out (it held its slot through the gesture) keeps
    // its slot while its cards fade out; then the next update drops it as a plain hull.
    sinking.clear();
    if(!moving && !flat)for(const c of dropped){
      const i=c[1],fade=fadeC.get(i);
      if(shown.has(i) && fade!==undefined && span<fade*FADE){candidates.push(c);sinking.add(i);rising.delete(i);}
    }
    // Instances front to back (toward the camera on the ground plane first), so nearer crowns lay
    // down depth before the ones they hide are shaded.
    const toward=t=>(t[1]-target.x)*sa+(t[2]-target.z)*ca;
    candidates.sort(view && !flat?(a,b)=>toward(kept[b[1]])-toward(kept[a[1]]):(a,b)=>a[0]-b[0]);
    const next=new Set(candidates.map(([,i])=>i));
    // The shadow maps fade the crowns at a span stepped by 15 %: a step redraws them only while a
    // shown crown is mid-fade at the old or the new step.
    if(!flat){
      const step=Math.exp(Math.round(Math.log(span)/SHADOW_STEP)*SHADOW_STEP),old=uniforms.treeShadowSpan.value;
      if(step!==old){
        const mid=s=>[...fadeC.values()].some(c=>s>c && s<c*FADE);
        uniforms.treeShadowSpan.value=step;
        if(mid(old)||mid(step)){version++;refresh();}
      }
    }
    if(Math.abs(span-shownSpan)<shownSpan*.12&&next.size===shown.size&&[...next].every(i=>shown.has(i)))return;
    for(const i of shown)if(!next.has(i)){
      if(fadeC.has(i)){farFade(i,0);fadeC.delete(i);}
      farVisible(i,!cutHidden.has(i));
    }
    for(const mesh of near.values()){mesh.count=0;mesh.visible=false;}
    const placed=new Set();
    for(const [d,i] of candidates){
      const t=kept[i],mesh=near.get(SPECIES[speciesOf[i]]+'-near-'+variantOf(t)),info=mesh.geometry.attributes.treeInfo;
      // A full species buffer leaves the crown on its far model rather than dropping it.
      if(mesh.count>=mesh.instanceMatrix.count)continue;
      let code=limits.detail;
      if(flat){if(!shown.has(i))farVisible(i,false);}
      else{
        // A crown that joins below its fade span (a slot freed by the cap, see rank above) would
        // swap from hull to finished cards in one step. It joins with its fade span lowered to where
        // its cards are still fully faded out, then dissolves in over ≈ 0.4 s (rise()), as the
        // landmarks cross-fade. The first fill of a view (shownSpan 0) shows them at once.
        const f=fadeSpan(i),prev=shown.has(i)?fadeC.get(i):undefined,late=Math.max(1,Math.floor(span/FADE));
        let c=prev??f;
        if(prev===undefined && late<f && shownSpan>0){c=late;rising.add(i);}
        if(fadeC.get(i)!==c){farFade(i,c);fadeC.set(i,c);}code+=2+c;
        slotOf.set(i,[mesh,mesh.count]);
      }
      mesh.visible=true;placed.add(i);
      // One card share for every crown (the old thinning toward the frame edge redrew each crown
      // as the view panned, and reshuffled its sunflecks at every shadow re-render).
      info.setXYZ(mesh.count,speciesOf[i]+paintOf[i],seedOf(t),code);info.needsUpdate=true;
      mesh.setMatrixAt(mesh.count++,placeTree(t));mesh.instanceMatrix.needsUpdate=true;
    }
    for(const i of shown)if(!placed.has(i) && next.has(i)){if(fadeC.has(i)){farFade(i,0);fadeC.delete(i);}farVisible(i,true);}
    for(const mesh of near.values()){mesh.userData.pre.count=mesh.count;mesh.userData.pre.visible=mesh.visible;}
    hullIn=inFrame.filter(c=>!placed.has(c[1])).length;
    shown=placed;shownSpan=span;version++;refresh();
    if(rising.size && !riseTimer)riseTimer=setTimeout(rise,RISE_MS);
    if(sinking.size && !sinkTimer)sinkTimer=setTimeout(sink,RISE_MS);
  }
  // Crowns leaving the card set at rest (see update): lower each one's fade span ≈ 4 % per tick
  // until its cards are fully faded out at the current span, then select again without them.
  // A gesture that starts meanwhile keeps them (moving: residents first) and raises them back.
  function sink(){
    sinkTimer=0;const span=last?.[1];
    if(moving){for(const i of sinking)if(shown.has(i)){rising.add(i);}sinking.clear();if(rising.size && !riseTimer)riseTimer=setTimeout(rise,RISE_MS);return;}
    let done=true;
    for(const i of sinking){
      const slot=slotOf.get(i);
      if(!shown.has(i) || !slot || !span)continue;
      const now=fadeC.get(i),out=Math.max(1,Math.floor(span/FADE));
      const c=Math.max(out,Math.min(now-1,Math.round(now/1.04)));
      if(c>out)done=false;
      farFade(i,c);fadeC.set(i,c);
      const [mesh,k]=slot,info=mesh.geometry.attributes.treeInfo;
      info.setZ(k,limits.detail+2+c);info.needsUpdate=true;
    }
    refresh();
    if(!done){sinkTimer=setTimeout(sink,RISE_MS);return;}
    sinking.clear();version++;if(last)update(...last);
  }
  // Late-joining crowns (see update): raise each one's fade span ≈ 4 % per tick until the cards
  // are complete at the current span (7 ticks from fully hull), then hand it the tier's fade span,
  // which looks the same from there. The shadow maps redraw once, at the end.
  const rising=new Set(),slotOf=new Map(),RISE_MS=60;let riseTimer=0;
  function rise(){
    riseTimer=0;const span=last?.[1];
    for(const i of rising){
      const slot=slotOf.get(i);
      if(!shown.has(i) || !slot || !span){rising.delete(i);continue;}
      const f=fadeSpan(i),now=fadeC.get(i)??f;
      let c=now>=span?f:Math.min(f,Math.max(now+1,Math.round(now*1.04)));
      if(c>=f){c=f;rising.delete(i);}
      farFade(i,c);fadeC.set(i,c);
      const [mesh,k]=slot,info=mesh.geometry.attributes.treeInfo;
      info.setZ(k,limits.detail+2+c);info.needsUpdate=true;
    }
    if(rising.size)riseTimer=setTimeout(rise,RISE_MS);else version++;
    refresh();
  }
  onQualityChange((tier,flags)=>{
    limits=NEAR_LIMITS[flags.treeDetail]||NEAR_LIMITS[2];shownSpan=0;uniforms.treeClumps.value=flags.treeDetail>0?1:0;
    const want=!flags.treeDetail;
    if(buildFar){if(want===farLow){farJob++;farPending=null;}else if(want!==farPending)buildFar(want,true);}
    if(last)update(...last);
  });
  if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))globalThis.__trees={uniforms,
    stats:()=>({kept:kept.length,shown:shown.size,wanted:wantedCount,hullIn,rising:rising.size,fading:fadeC.size,shadowSpan:uniforms.treeShadowSpan.value,
      c:[...fadeC.values()].sort((a,b)=>a-b)})};
  return {group,update,
    // Camera manipulation in progress (orbit.js controls start/end): the card set's hysteresis.
    motion(on){moving=on;},
    // Bumped whenever the card crowns change, so the shadow maps redraw their casters.
    get version(){return version;},
    loaded:loaded.then(()=>{},()=>{}),
    // Wide views on lower tiers draw every far hull as its overview LOD (coarseIndex).
    coarse(on){
      if(on===coarseHulls)return;
      coarseHulls=on;for(const m of farMeshes)m.geometry.setIndex(on?m.userData.coarse:m.userData.full);
    },
    cut(next){if(next!==cut && (next || cut))setCut(next);},
    season(leaf,dayOfYear){if(dayOfYear!==undefined)uniforms.treeDay.value=dayOfYear;},
    // Alpha-tested depth for the shared shadow map, drawn after the opaque override pass.
    renderShadow(renderer,scene,camera){
      if(!ready)return;
      const layers=camera.layers.mask,background=scene.background,autoClear=renderer.autoClear;
      uniforms.treeDepth.value=1;camera.layers.set(3);scene.background=null;renderer.autoClear=false;
      renderer.render(scene,camera);
      uniforms.treeDepth.value=0;camera.layers.mask=layers;scene.background=background;renderer.autoClear=autoClear;
    }};
}
