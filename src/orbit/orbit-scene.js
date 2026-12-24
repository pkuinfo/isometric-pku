import {detailTexture,wallFinish,materialGLSL,materialUniforms,materialAtlasNames} from './orbit-materials.js';
import {onQualityChange,quality} from './orbit-quality.js';
import * as T from 'three';
import {shadowGLSL,environmentUniforms} from './orbit-shadow.js';
import {buildingSigns} from './orbit-building-signs.js';
import {buildingParts} from './orbit-building-parts.js';
import {facadeUniforms,facadeDefines,facadeVertexGLSL,facadeFragmentGLSL,entranceGeometry} from './orbit-facades.js';
import {qualityFlags} from './orbit-quality.js';
import {warm as attachWhenCompiled,OCCLUDERS} from './orbit-warm.js';
import {fastBounds} from './geometry-bounds.js';
import {fadeClock} from './fade-clock.js';
import {REGISTRY as LANDMARKS} from './landmarks/index.js';

// Crisp window outlines on the overview mesh (see the OVERVIEW block): every tier but low,
// with or without the pinned `detail=lean` A/B switch.
const crispFacades=()=>quality.tier!=='low';
import {early,critical,imageTexture,refinements,standIn,upgrades} from './orbit-loading.js';
import {retry,fetchRetry,backoff} from './orbit-retry.js';

// The atlases and their face layout (tools/detail/appearance_faces.py) change together: one
// version tag beyond the geometry revision keeps a cached old atlas from meeting a new layout.
const ATLAS_LAYOUT='2';
const atlasLayouts=new Map();
function facadeLayout(folder,revision){
  if(!atlasLayouts.has(folder))atlasLayouts.set(folder,fetchRetry(folder+'facade-layout.json'+tag(revision),{tries:3})
    .catch(error=>{atlasLayouts.delete(folder);throw error;}));
  return atlasLayouts.get(folder);
}
const tag=revision=>(revision?revision+'&':'?')+'atlas='+ATLAS_LAYOUT;
async function facadeTextures(folder,revision,suffix,priority){
  // The sky-visibility image is at the previews' resolution and serves both (cached the second time).
  // Tsinghua has none: its near models are the overview shell with panes (no recesses).
  const layers=['colour'+suffix,'mask'+suffix,...folder.includes('tsinghua')?[]:['sky']];
  const [layout,...textures]=await Promise.all([facadeLayout(folder,revision),...layers.map(layer=>
    retry(()=>imageTexture(folder+'facade-'+layer+'.webp'+tag(revision),{priority}),{tries:3}))]);
  for(const texture of textures)texture.anisotropy=4;
  return {textures,layout};
}

// Start both campus overviews as soon as their catalog revision is known (index.html usually
// started them already). A Blob can cross the worker boundary without a second JS byte array.
const WORKER='orbit-worker.js?v=overview11';
export async function loadOverview(folder,catalogRequest){
  // The geometry worker starts with the downloads (index.html starts one per campus): on a slow
  // link its script would otherwise be requested only once the overview had arrived. A script
  // that fails before createArchitecture listens is noted (`failed`); that worker is replaced there.
  let worker=globalThis.campusWorkers?.pop()||null;
  if(!worker && typeof Worker==='function'){
    worker=new Worker(WORKER);worker.onerror=e=>{e.preventDefault?.();worker.failed=true;};
  }
  const catalog=await catalogRequest;
  const revision=catalog.geometryRevision?'?v='+encodeURIComponent(catalog.geometryRevision):'';
  const meshURL=folder+'campus.bin.gz'+revision;
  // A truncated transfer rejects fetch or blob() with TypeError; retries request a fresh copy
  // before failing launch. The first attempt claims the download index.html started (early()).
  const reload=()=>fetchRetry(meshURL,{read:'blob',options:{cache:'reload'},tries:3});
  // A wide start view draws the first frame from a quarter-budget overview (tools/detail/first_frame.py,
  // PKU only: Tsinghua's is small) when index.html started it; the full one replaces it (createArchitecture).
  const first=standIn(folder+'campus-first.bin.gz');
  const geometry=fetchRetry(first||meshURL,{read:'blob',fetcher:early}).then(blob=>({blob}),error=>({error}));
  const full=first?()=>fetchRetry(meshURL,{read:'blob',tries:3}):null;
  // The overview draws without its appearance atlases. They download after the first-frame files,
  // and only once the campus is in view (createArchitecture).
  const appearance=()=>facadeTextures(folder,revision,'-preview')
    .then(atlas=>({atlas,full:false}),()=>facadeTextures(folder,revision,'').then(atlas=>({atlas,full:true})))
    .catch(error=>{console.warn('Building appearance',folder,error);return null;});
  return {catalog,geometry,appearance,revision,reload,full,worker};
}

// Share of rooms lit on an evening (≈ 19–23 h), by what the building is used for: student
// dormitories are mostly lit, teaching buildings and libraries hold evening classes and
// readers, canteens and hospitals fewer, offices and labs sparse, gyms and stores dark.
// Estimates from night photos of both campuses; names are the place catalogue's.
export function eveningOccupancy(name=''){
  if(/宿舍|公寓|^\d+[A-Z]?(、\d+)*号?楼$|^\d+$|[甲乙]楼$|^\d+[甲乙]楼$|斋$|勺园\d|畅春|朗润园\d|燕东园|蓝旗营|双清|紫荆|中关园|^(西|中|东|南|西南|西北|东南)\d+楼?$/.test(name))return .72;
  if(/教学楼|图书馆|教室|学堂|讲堂|书院|学苑|阅览/.test(name))return .55;
  if(/餐厅|食堂|医院|宾馆|大厦|中心|超市|家园/.test(name))return .42;
  if(/体育|游泳|篮球|射击|仓|库|厂|站|浴室|太平间|山门|塔|亭/.test(name))return .12;
  return .30;
}

export function createArchitecture(scene,overview,refresh,onReady,onFailure,thematic,folder,active,nameOf=()=>'') {
  const {catalog,revision}=overview;
  const models=catalog.models;
  const updateSigns=buildingSigns(scene,catalog,folder,thematic,refresh);
  const mask=new Uint8Array(models.length);
  const visibility=new T.DataTexture(mask,models.length,1,T.RedFormat,T.UnsignedByteType);
  visibility.needsUpdate=true;
  const loader=new T.TextureLoader();
  // Anisotropic taps on the material atlas cost most at the grazing 34° pitch; weak tiers
  // trade a softer far-wall texture for fill rate.
  const atlasAnisotropy=()=>(quality.tier==='low'?1:4);
  const palette=loader.load('art/3d/materials-preview.webp',refresh);
  palette.anisotropy=atlasAnisotropy();
  // R: wall finish class, G: evening room occupancy (eveningOccupancy) for the night windows.
  // R: masonry finish, G: evening occupancy, B: luminance of the dominant wall colour (catalog
  // wallLum, tools/detail/building_tones.mjs), one value per building for near and far alike.
  const finishes=new T.DataTexture(Uint8Array.from(models.flatMap(m=>[wallFinish[m.id]||0,Math.round(255*eveningOccupancy(nameOf(m.id))),Math.round(255*(m.wallLum??.5)),255])),models.length,1,T.RGBAFormat);
  finishes.needsUpdate=true;
  // Measured wall colour per model (catalog `tone` = target colour / luminance of the voxel wall,
  // tools/detail/building_tones.mjs from data/building-tones.json; 128 = ×1, alpha 0 = none). Near and far
  // apply it alike, so zooming does not change a building's colour.
  const toneRow=key=>models.flatMap(m=>m[key]?[...m[key].map(g=>Math.min(255,Math.round(g*128))),255]:[0,0,0,0]);
  // Row 0: walls (catalog tone); row 1: roofs (catalog roofTone = orthophoto roof colour / voxel roof luminance);
  // row 2: R = the detailed roof's material for the overview's glass-labelled roof faces (catalog
  // roofSw, tools/detail/roof_glass.mjs), alpha 0 = none (a real glass roof, or no data).
  const roofRow=models.flatMap(m=>m.roofSw!==undefined?[m.roofSw,0,0,255]:[0,0,0,0]);
  const tones=new T.DataTexture(Uint8Array.from([...toneRow('tone'),...toneRow('roofTone'),...roofRow]),models.length,3,T.RGBAFormat);
  tones.needsUpdate=true;
  let masonryPending=false,materialsRequested=false;
  const hasFinish=models.some(m=>wallFinish[m.id]);
  const common={...thematic,...materialUniforms,...facadeUniforms(models,folder),finishes:{value:finishes},tones:{value:tones},masonry:{value:palette},masonryReady:{value:0},palette:{value:palette},paletteNormal:{value:palette},paletteDetail:{value:0},visibility:{value:visibility},count:{value:models.length},
    // Up to 8 world boxes in which one model's voxels are cut away (a landmark rebuilds that part).
    clipLo:{value:Array.from({length:8},()=>new T.Vector3())},clipHi:{value:Array.from({length:8},()=>new T.Vector3())},
    clipOwner:{value:new Float32Array(8).fill(-1)},clipCount:{value:0}};
  const extents=new Float32Array(models.length*8);
  // Models a hand-built landmark replaces up close (landmarks/index.js): box.w = 1. Their overview
  // gives way to the landmark, not to the detailed model, so the sky term below stays off there.
  const landmarked=new Set(LANDMARKS.flatMap(l=>l.replaces||[]));
  for(const [i,m] of models.entries()){
    extents.set(m.bounds.slice(0,3),i*8);extents[i*8+3]=landmarked.has(m.id)?1:0;
    extents.set(m.bounds.slice(3).map((v,k)=>Math.max(.01,v-m.bounds[k])),i*8+4);
  }
  const boxTexture=new T.DataTexture(extents,2,models.length,T.RGBAFormat,T.FloatType);
  boxTexture.needsUpdate=true;
  Object.assign(common,{boxTexture:{value:boxTexture},facadeCrisp:{value:crispFacades()},faceColour:{value:palette},faceMask:{value:palette},faceSky:{value:palette},faceColourPrev:{value:palette},faceMaskPrev:{value:palette},faceSwap:{value:1},faceSkyWeight:{value:new T.Vector2(0,0)},
    faceReady:{value:0},faceRects:{value:palette},faceGutter:{value:2},faceAtlas:{value:new T.Vector2(1,1)}});
  const textureLevels=new Map();
  onQualityChange(()=>{common.facadeCrisp.value=crispFacades();textureLevels.clear();palette.anisotropy=atlasAnisotropy();palette.needsUpdate=true;refresh();});
  function requestTexture(key,url,apply){
    if(Date.now()<(textureLevels.get(key)||0))return;
    textureLevels.set(key,Infinity);
    // Off-main-thread decode (see imageTexture): these atlases arrive while the user pans.
    imageTexture(url,{priority:'low',flipY:true}).then(texture=>{if(disposed){texture.dispose();return;}texture.anisotropy=atlasAnisotropy();apply(texture);refresh();},
      ()=>textureLevels.set(key,Date.now()+30000));
  }
  let fullAtlas=false,atlasRetry=0;
  // Texture arrivals (façade atlas, masonry, material relief) fade in over a short timed ease-out
  // instead of switching on in one frame: the same building never pops to another look.
  function fadeIn(uniform){
    if(uniform.value>0)return;
    const start=performance.now();uniform.value=1e-3;
    const step=now=>{
      if(disposed)return;
      const t=Math.min(1,Math.max(0,(now-start)/450));uniform.value=Math.max(1e-3,1-(1-t)*(1-t)*(1-t));refresh();
      if(t<1)requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function applyFacades({textures:[colour,mask,sky],layout}){
    // The full atlases replace the previews by a timed cross-fade (faceSwap 0 -> 1): the shader
    // blends both while it runs, so the façades sharpen instead of switching in one frame.
    if(common.faceReady.value){
      if(common.faceColourPrev.value!==palette){common.faceColourPrev.value.dispose();common.faceMaskPrev.value.dispose();}
      common.faceColourPrev.value=common.faceColour.value;common.faceMaskPrev.value=common.faceMask.value;
      if(common.faceSky.value!==palette)common.faceSky.value.dispose();
      const start=performance.now(),old=[common.faceColour.value,common.faceMask.value];common.faceSwap.value=0;
      const step=now=>{
        if(disposed)return;
        const t=Math.min(1,Math.max(0,(now-start)/450));common.faceSwap.value=1-(1-t)*(1-t)*(1-t);refresh();
        if(t<1)return requestAnimationFrame(step);
        if(common.faceColourPrev.value===old[0]){for(const t of old)t.dispose();common.faceColourPrev.value=common.faceMaskPrev.value=palette;}
      };
      requestAnimationFrame(step);
    }
    if(common.faceRects.value===palette){
      // One texel per face: [x, y, width, height] in atlas texels, row = model index. The layout
      // lists models by id: the map's model list leaves out search aliases.
      const row=new Map(layout.ids.map((id,k)=>[id,k])),data=new Float32Array(models.length*20);
      for(const [i,m] of models.entries()){const k=row.get(m.id);if(k!==undefined)data.set(layout.rects.slice(k*20,k*20+20),i*20);}
      const rects=new T.DataTexture(data,5,models.length,T.RGBAFormat,T.FloatType);
      rects.needsUpdate=true;common.faceRects.value=rects;
      common.faceAtlas.value.set(...layout.size);common.faceGutter.value=layout.gutter;
    }
    common.faceColour.value=colour;common.faceMask.value=mask;common.faceSky.value=sky||palette;fadeIn(common.faceReady);
  }
  // solid: the same shader without its two discards (clip boxes, near/far dither fade). A shader
  // that can discard loses early depth on many GPUs: every hidden wall behind the front one is then
  // shaded in full (≈ 3–4 ms of a 24 ms frame at 未名湖 on a GTX 750 Ti). Meshes that are neither
  // fading nor clipped draw with it (syncSolid below); the result is the same pixels.
  function material(coarse,solid=false) {
    // Tsinghua's near models are the overview plus one glass colour of panes on plain walls
    // (tools/tsinghua/architecture.py): its overview redraws the atlas panes sharp (PANES below).
    const defines=coarse?(folder.includes('tsinghua')?{OVERVIEW:1,PANES:1}:{OVERVIEW:1}):{};
    if(solid)defines.SOLID=1;
    return new T.ShaderMaterial({side:T.DoubleSide, uniforms:common, defines,
      vertexShader:`
        attribute vec4 tint; attribute float owner;
        uniform sampler2D visibility,finishes,boxTexture,tones; varying float nearWeight; uniform float count; varying float finish,aboveBase,occupancy,wallLum;
        varying vec4 wallTone,roofTone;
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        #else
        attribute vec4 roofNormal;varying vec4 vRoof;
        #endif
        varying vec3 world; varying vec4 paint; varying float vOwner;
        #ifdef FACADES
        ${facadeVertexGLSL}
        #endif
        void main(){
          world=position; paint=tint; vOwner=owner;
          #ifdef FACADES
          facadeFetch(owner,count);
          #endif
          nearWeight=texture2D(visibility,vec2((owner+.5)/count,.5)).r;
          vec3 finishRow=texture2D(finishes,vec2((owner+.5)/count,.5)).rgb;
          finish=finishRow.r*255.;occupancy=finishRow.g;wallLum=finishRow.b;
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
        }`,
      fragmentShader:`
        ${shadowGLSL}
        #ifdef OVERVIEW
        varying vec3 localBox,boxSize;varying float roofSw,landmarked;
        uniform float facadeCrisp;
        #else
        varying vec4 vRoof;
        #endif
        ${materialGLSL}
        #ifdef FACADES
        ${facadeFragmentGLSL}
        #endif
        varying vec3 world; varying vec4 paint;varying float finish,aboveBase,occupancy,wallLum; uniform sampler2D districtTex,masonry;uniform float masonryReady;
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
          }else if(vRoof.w>.2)n=normalize(vRoof.xyz);   // a turned face of a reduced mesh (low tier)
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
          // Panes of pale walls in shade: the sky sheen lifts the glass to about the wall's own
          // shaded tone, so from far out (220–600 m, where a pane is 1–3 px and the overview's
          // filtered pane coverage carries it) the window rows faded into the wall. Glass there is
          // darkened in proportion to its coverage: the near model's sharp panes and the overview's
          // filtered texels get the same mean, and the weight depends only on the building (its
          // wall luminance) and the face's sun angle, never on
          // which model draws it, so the near/far swap shows no jump. Sunlit and dark walls keep
          // their windows as they were. The same at every zoom: ramped in from 40 m to 220 m, it turned
          // 36楼's shaded fronts a seventh darker on the way out.
          if(abs(n.y)<.5 && glass>0.){
            float paneDim=.5*smoothstep(.38,.55,wallLum)*(1.-smoothstep(-.05,.3,dot(n,envSun)))*(1.-envDark);
            outColor*=1.-paneDim*glass;
          }
          // Night windows: rooms lit on a hash at the building's evening occupancy (dorms bright,
          // offices sparse). Farther out a pane is under a pixel and the atlas mask averages to
          // little or nothing, so walls take the mean pane share above the ground floor and the
          // occupancy, a touch brighter: the warm speckle of a campus at night from the air.
          // Calm in the overview (2026-12-18): the walls' mean window light there was .34 of the wall
          // × 2.2, which lit whole campuses as tan slabs brighter than their roofs and hid the
          // building forms; it is .30 × 1.35 now (≈ 54 % of it), a warm tint on a wall that stays a wall.
          // Lit rooms carry the same 1.35 at every zoom (it ramped in with the span: fronts dimmed on the way in).
          float distant=smoothstep(180.,850.,envSpan);
          float paneShare=max(glass,distant*.30*smoothstep(1.,3.,aboveBase));
          if(envPhysical>.5 && envDark>.0 && paneShare>.001 && abs(n.y)<.4){
            vec2 room=floor(vec2(dot(world.xz,vec2(.73,.68))/3.5,world.y/3.2));
            float occupied=step(1.-occupancy,fract(sin(dot(room,vec2(17.13,87.31)))*17319.7));
            float warmth=fract(sin(dot(room,vec2(4.31,29.73)))*1457.);
            vec3 windowLight=mix(vec3(.63,.39,.19),vec3(.52,.46,.33),warmth);
            // Rooms stay a speckle while one spans ≥ 3 px (well into the overview), then blur to the mean.
            float blur=1.-smoothstep(1.5,3.,3.2/max(footprint,1e-3));
            outColor+=paneShare*envDark*mix(occupied,occupancy,blur)*1.35*windowLight;
          }
          if(fadeCut || clipCut)discard;
          gl_FragColor=vec4(outColor,frameAlpha(world.y));
        }`});
  }
  const farMat=material(true), nearMat=material(false), farSolid=material(true,true), nearSolid=material(false,true);
  facadeDefines(nearMat);facadeDefines(nearSolid);
  // The solid programs compile in the background once the overview is up; until then every mesh
  // keeps the discarding shader.
  let solidReady=false,solidWarming=false,farOwners=null;
  function warmSolid(){
    if(solidWarming || disposed)return;solidWarming=true;
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3));
    g.setAttribute('tint',new T.Uint8BufferAttribute(new Uint8Array(12),4,true));
    g.setAttribute('owner',new T.Float32BufferAttribute(new Float32Array(3),1));
    g.setAttribute('roofNormal',new T.Int8BufferAttribute(new Int8Array(12),4,true));
    const probe=new T.Group();probe.add(new T.Mesh(g,nearSolid),new T.Mesh(g,farSolid));
    for(const m of probe.children)m.frustumCulled=false;
    attachWhenCompiled(probe,()=>{g.dispose();if(disposed)return;solidReady=true;syncSolid();refresh();});
  }
  const clipOwners=()=>new Set(clips.map(c=>c.owner));
  // Pick the discarding or the solid shader per mesh: discard is needed only while a model fades
  // between its near and overview meshes, and for models with clip boxes.
  function syncSolid(){
    if(!solidReady)return;
    const clipped=clipOwners(),fading=new Set();
    for(const i of blends.keys())fading.add(i);
    const pick=(i,m)=>{
      const plain=!fading.has(i) && mask[i]===255;
      const mat=plain && !clipped.has(i)?nearSolid:plain?clipSplit(i,m):nearMat;
      // Any single material draws every triangle (the split's groups would skip the inner ones).
      if(!Array.isArray(mat) && m.geometry.groups.length){m.geometry.clearGroups();m.geometry.userData.splitKey=null;}
      if(m.material!==mat){
        m.material=mat;
        const own=Array.isArray(mat)?nearMat:mat;   // entrance props: no clip groups of their own
        for(const child of m.children)if(child.material===nearMat||child.material===nearSolid)child.material=own;
      }
    };
    for(const [i,m] of near)pick(i,m);
    // A focused building's detailed parts (same owner, same shader) follow the same rule.
    const focused=parts?.requested();
    if(focused!=null && parts.showing(focused))for(const m of parts.meshes())pick(focused,m);
    // Overview tiles (and the whole-campus mesh of wide views) hold many models: only the runs of
    // models that fade or are clipped take the discarding shader, as draw groups (before, one
    // fading model turned a whole tile, or at wide views the whole campus, to it for the fade).
    const discard=i=>fading.has(i) || clipped.has(i);
    if(farOwners)for(const [r,m] of farMeshes.entries())overviewSplit(m,farOwners[r],discard);
    if(wholeFar)overviewSplit(wholeFar,null,discard,fading.size+clipped.size);
  }
  const overviewMaterials=[farSolid,farMat];
  // owners: the models in the mesh's range in buffer order (null: every model, `pending` of them
  // discard). Without owner runs (an overview that came without them) a mixed mesh discards whole.
  function overviewSplit(m,owners,discard,pending){
    const g=m.geometry;
    let mat=farSolid,groups=null;
    const mixed=owners ? owners.some(discard) : pending>0;
    if(mixed && !runs.size)mat=farMat;
    else if(mixed){
      mat=overviewMaterials;groups=[];
      const add=(i,k)=>{
        const r=runs.get(i);if(!r || !r[1])return;
        const last=groups.at(-1);
        if(last && last[2]===k && last[0]+last[1]===r[0])last[1]+=r[1];else groups.push([r[0],r[1],k]);
      };
      if(owners)for(const i of owners)add(i,discard(i)?1:0);
      else for(const i of runs.keys())add(i,discard(i)?1:0);
    }
    if(!groups && !g.groups.length){m.material=mat;return;}
    g.clearGroups();
    if(groups)for(const [start,count,index] of groups)g.addGroup(start,count,index);
    m.material=mat;
  }
  // A clipped near model (a landmark rebuilds part of it) needs the discarding shader only where
  // a clip box can cut a triangle. Per clip set its triangles are classed as clear of every box
  // (drawn with the solid shader: early depth, ~6 ms less per frame for 图书馆 at street zoom),
  // possibly crossing a face (discarding shader, as before) or deep inside a box (every fragment
  // would be discarded: not drawn). The classes become draw groups over runs of the original
  // order; the 1 cm margins only ever move a triangle into the discarding class, so every
  // fragment is kept or cut as before. Only coincident faces in different groups can resolve in
  // another order (three sorts draws by material): ~20 pixels of 图书馆 at 200 m, the same at
  // rest and in motion.
  function clipSplit(i,m){
    const live=clips.slice(0,8).filter(c=>c.owner===i).map(c=>c.box);
    const key=live.map(b=>b.join(',')).join(';'),g=m.geometry;
    let split=m.userData.split;
    if(split?.key!==key){
      const p=g.getAttribute('position').array,ix=g.index?.array,n=ix?ix.length:g.getAttribute('position').count,e=.01;
      const runs=[];let kind=-1,first=0;
      const close=end=>{if(kind>=0 && kind<2 && end>first)runs.push([first,end-first,kind]);};
      for(let t=0;t<n/3;t++){
        const u=ix?ix[t*3]*3:t*9,w=ix?ix[t*3+1]*3:t*9+3,x=ix?ix[t*3+2]*3:t*9+6;let clear=true,inside=false;
        for(const b of live){
          let apart=false,within=true;
          for(let k=0;k<3;k++){
            const a=p[u+k],c=p[w+k],d=p[x+k];
            if((a<b[k]-e && c<b[k]-e && d<b[k]-e) || (a>b[k+3]+e && c>b[k+3]+e && d>b[k+3]+e))apart=true;
            if(!(Math.min(a,c,d)>b[k]+e && Math.max(a,c,d)<b[k+3]-e))within=false;
          }
          if(within){inside=true;break;}
          if(!apart)clear=false;
        }
        // Inner triangles draw nothing: skipped, or kept inside a discarding run they interrupt.
        const next=inside?(kind===1?1:2):clear?0:1;
        if(next!==kind){close(t*3);kind=next;first=t*3;}
      }
      close(n);
      // Fewer draws, same pixels: short solid runs draw with the discarding shader, and discarding
      // runs also cover short stretches of inner triangles between them.
      const merged=[];
      for(const run of runs){
        const r=run[2]===0 && run[1]<3000?[run[0],run[1],1]:run,last=merged.at(-1);
        if(last && last[2]===r[2] && r[0]-last[0]-last[1]<=(r[2]===1?3000:0))last[1]=r[0]+r[1]-last[0];else merged.push([...r]);
      }
      split=m.userData.split={key,groups:merged,materials:split?.materials||[nearSolid,nearMat]};
    }
    if(g.userData.splitKey!==key || !g.groups.length){
      g.clearGroups();for(const [start,count,index] of split.groups)g.addGroup(start,count,index);
      g.userData.splitKey=key;
    }
    return split.materials;
  }
  // A degenerate stand-in lets orbit.js compile the overview shader while the meshes decode.
  const warmGeometry=new T.BufferGeometry();
  warmGeometry.setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3));
  warmGeometry.setAttribute('tint',new T.Uint8BufferAttribute(new Uint8Array(12),4,true));
  warmGeometry.setAttribute('owner',new T.Float32BufferAttribute(new Float32Array(3),1));
  const warm=new T.Mesh(warmGeometry,farMat);warm.frustumCulled=false;scene.add(warm);
  let worker,baseTask=null,baseTries=0;
  const farMeshes=[],near=new Map(), groups=new Map();
  const screen=new T.Vector3(), projection=new T.Matrix4(), frustum=new T.Frustum(), wide=new T.Frustum(), capture=new T.Frustum(), widen=new T.Matrix4(), lastEye=new T.Vector3(), lead=new T.Vector2();
  const boxes=models.map(m=>new T.Box3(new T.Vector3(...m.bounds.slice(0,3)),new T.Vector3(...m.bounds.slice(3))));
  const sizes=boxes.map(b=>b.getSize(new T.Vector3()).length());
  const attempts=new Map();
  // Detailed models stream through the worker a few at a time (one fetch per round trip made
  // panning show the coarse overview for seconds). `ahead` lists models just outside the view,
  // fetched into the resident cache once everything in view is there; `used` is the last time a
  // model was wanted on screen (least recently used ones leave the cache first).
  const IN_FLIGHT=3;
  // `&lod=far` (debug A/B): overview mesh only, to compare it with the detailed models.
  const overviewOnly=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||'');
  let pending=new Set(), desired=[], ahead=[], failed=new Set(), disposed=false, overviewReady=false;
  const used=new Float64Array(models.length);
  // Models replaced by a hand-built landmark: never streamed, clipped from the overview.
  const replaced=new Set();let clips=[];
  // Models a landmark is about to replace, fading to the overview first (yieldTo).
  const yielding=new Set();
  for(let i=0;i<models.length;i++){
    const m=models[i],key=Math.floor(m.origin[0]/180)+','+Math.floor(m.origin[2]/180);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push({index:i,origin:m.origin,count:m.count,offset:m.offset,retint:m.retint,bounds:m.bounds});
  }
  function mesh(batch,mat){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(batch.position,3));
    g.setAttribute('tint',new T.BufferAttribute(batch.tint,4,true));
    g.setAttribute('owner',new T.BufferAttribute(batch.owner,1));
    // Near meshes carry smoothed roof-plane normals (orbit-worker.js roofNormals).
    // Without it (low tier, building parts) WebGL's constant (0,0,0,1) keeps the facet normals.
    if(batch.roof)g.setAttribute('roofNormal',new T.BufferAttribute(batch.roof,4,true));
    // Detailed models come indexed (orbit-worker.js indexVertices): triangle t is index 3t..3t+2.
    if(batch.index)g.setIndex(new T.BufferAttribute(batch.index,1));
    if(batch.box && batch.box[0]<=batch.box[3]){
      const b=batch.box;g.boundingBox=new T.Box3(new T.Vector3(b[0],b[1],b[2]),new T.Vector3(b[3],b[4],b[5]));
      g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
    }else fastBounds(g,batch.position);
    const m=new T.Mesh(g,mat);m.renderOrder=OCCLUDERS;if(mat===farMat){m.layers.enable(2);scene.add(m);}
    // Detailed meshes stream in while the camera moves: attach once their shaders are compiled.
    else attachWhenCompiled(m,()=>{if(!m.userData.gone){scene.add(m);refresh();}});
    return m;
  }
  // The overview arrives as one buffer set; 180 m tiles are draw ranges of it so close
  // views cull per tile while wide views draw everything in one call (setWide).
  let wholeFar=null,wideView=false;
  function overviewChunks(batch,ranges,boxes){
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.BufferAttribute(batch.position,3));
    g.setAttribute('tint',new T.BufferAttribute(batch.tint,4,true));
    g.setAttribute('owner',new T.BufferAttribute(batch.owner,1));
    const p=batch.position;
    for(const [r,[start,count]] of ranges.entries()){
      const part=new T.BufferGeometry();
      for(const name of ['position','tint','owner'])part.setAttribute(name,g.getAttribute(name));
      part.setDrawRange(start,count);
      const box=part.boundingBox=new T.Box3();
      if(boxes && count)box.min.fromArray(boxes,r*6),box.max.fromArray(boxes,r*6+3);
      else for(let v=start;v<start+count;v++)box.expandByPoint(screen.set(p[v*3],p[v*3+1],p[v*3+2]));
      part.boundingSphere=box.getBoundingSphere(new T.Sphere());
      const m=new T.Mesh(part,farMat);m.renderOrder=OCCLUDERS;m.layers.enable(2);scene.add(m);farMeshes.push(m);
    }
    // Ranges follow the 180 m groups in order (orbit-worker.js): the models each tile holds.
    const rows=[...groups.values()];
    if(rows.length===ranges.length)farOwners=rows.map(list=>list.map(row=>row.index));
    if(boxes){
      g.boundingBox=new T.Box3();
      for(const m of farMeshes)g.boundingBox.union(m.geometry.boundingBox);
      g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());
    }else{g.computeBoundingBox();g.computeBoundingSphere();}
    wholeFar=new T.Mesh(g,farMat);wholeFar.renderOrder=OCCLUDERS;wholeFar.visible=false;scene.add(wholeFar);
    for(const i of replaced)collapse(i,true);
    for(const i of new Set(clips.map(c=>c.owner)))clipCollapse(i);
  }
  // The visibility mask hides a replaced model in the colour pass, but the shadow pass draws the
  // overview with one override depth material that cannot read it: collapse the model's overview
  // triangles to a point instead (kept for restoring), so the voxels stop casting shadows onto the
  // landmark that replaced them.
  const collapsed=new Map();
  // Each model's overview vertices are one contiguous run of the merged buffer (rows in group order,
  // as orbit-worker.js lays them out): [first vertex, count] per model, so collapsing one for a
  // landmark touches only its own vertices instead of scanning all ~1.8 M owners (≈ 20 ms each).
  // A first-frame overview carries its own triangle count per model (orbit-worker.js firstFrame).
  const runs=new Map();
  function layoutRuns(count=i=>models[i].count){
    runs.clear();let first=0;
    for(const rows of groups.values())for(const row of rows){const n=count(row.index);runs.set(row.index,[first,n*3]);first+=n*3;}
  }
  layoutRuns();
  // Only the model's run is re-uploaded (a whole-buffer upload is ~20 MB).
  function upload(attr,i){const [first,count]=runs.get(i);attr.addUpdateRange(first*3,count*3);attr.needsUpdate=true;}
  function collapse(i,on){
    if(!wholeFar)return;
    const attr=wholeFar.geometry.getAttribute('position'),p=attr.array,[first,count]=runs.get(i);
    if(on && !collapsed.has(i)){
      if(!count)return;
      collapsed.set(i,p.slice(first*3,(first+count)*3));
      for(let v=first+1;v<first+count;v++)p.copyWithin(v*3,first*3,first*3+3);
      upload(attr,i);
    }else if(!on && collapsed.has(i)){
      p.set(collapsed.get(i),first*3);collapsed.delete(i);upload(attr,i);
    }
  }
  // Same for clip boxes: the overview triangles of a clipped model whose centre lies in one of its
  // boxes collapse to a point, so cut-away voxels stop casting shadows too (re-run on every change).
  const clipCollapsed=new Map();
  function clipCollapse(i){
    if(!wholeFar)return;
    const attr=wholeFar.geometry.getAttribute('position'),p=attr.array;
    const prev=clipCollapsed.get(i);
    if(prev){prev.idx.forEach((v,k)=>p.set(prev.keep.subarray(k*3,k*3+3),v*3));clipCollapsed.delete(i);}
    const boxes=clips.filter(c=>c.owner===i).map(c=>c.box),idx=[],[first,count]=runs.get(i);
    if(boxes.length)for(let v=first;v<first+count;v+=3){
      const x=(p[v*3]+p[v*3+3]+p[v*3+6])/3,y=(p[v*3+1]+p[v*3+4]+p[v*3+7])/3,z=(p[v*3+2]+p[v*3+5]+p[v*3+8])/3;
      if(boxes.some(b=>x>b[0]&&x<b[3]&&y>b[1]&&y<b[4]&&z>b[2]&&z<b[5]))idx.push(v,v+1,v+2);
    }
    if(idx.length){
      const keep=new Float32Array(idx.length*3);
      idx.forEach((v,k)=>keep.set(p.subarray(v*3,v*3+3),k*3));
      for(let k=0;k<idx.length;k+=3){const a=idx[k]*3;for(const v of [idx[k+1],idx[k+2]])p.set(p.subarray(a,a+3),v*3);}
      clipCollapsed.set(i,{idx,keep});
    }
    upload(attr,i);
  }
  let visibleNear=new Set(), fadeFrame=0, lastUpdate=null;
  const blends=new Map();
  // A fade changes only the fading models' own pixels: those boxes are redrawn, not the frame.
  const fadeBoxes=[];
  // Fade progress: see fade-clock.js (≤ 50 ms per frame, done within ~1 s of wall time).
  function blendStep(now){
    fadeFrame=0;fadeBoxes.length=0;scene.updateMatrixWorld();
    for(const [i,b] of blends){
      fadeBoxes.push(boxes[i].clone().applyMatrix4(scene.matrixWorld));
      // Clamped below: the frame time can precede a fade started later in the same frame, and a
      // negative t wrapped the Uint8 mask (255 → a value near 0): one frame of the other mesh.
      const t=Math.min(1,fadeClock(b,now,b.duration||200)/(b.duration||200));
      mask[i]=Math.round(b.from+(b.to-b.from)*t);
      if(t===1){blends.delete(i);if(!b.to && near.has(i))near.get(i).visible=false;b.done?.();}
    }
    visibility.needsUpdate=true;syncSolid();
    if(refresh.damage)refresh.damage(fadeBoxes);else refresh();
    if(blends.size)fadeFrame=requestAnimationFrame(blendStep);
  }
  // offscreen: the model lies wholly outside the viewport, so a fade would change no pixel on
  // screen: it switches at once (a 200 ms fade there was a full redraw every frame of a pan).
  // Only the capture's overscan gutter can show it: one redraw then, none beyond it.
  function setLevel(i,on,offscreen=0){
    // A replaced model's level is the landmark's dissolve (replace): a fade here overwrote it, and
    // the voxels stayed drawn under the landmark.
    if(replaced.has(i))return;
    const to=on?255:0;
    if(blends.get(i)?.to===to || (!blends.has(i)&&mask[i]===to))return;
    if(offscreen && !to){
      blends.delete(i);mask[i]=0;visibility.needsUpdate=true;syncSolid();
      if(offscreen>1)refresh();
      return;
    }
    blends.set(i,{from:mask[i],to,start:performance.now(),duration:200});syncSolid();
    if(!fadeFrame)fadeFrame=requestAnimationFrame(blendStep);
  }
  function syncParts(){
    syncSolid();
    for(const i of visibleNear){
      const m=near.get(i);
      if(m)m.visible=!parts.showing(i);
      const flag=m || parts.showing(i)?255:0;
      setLevel(i,flag!==0);
    }
    refresh();
  }
  const parts=buildingParts(models,revision,batch=>mesh(batch,nearMat),m=>{m.userData.gone=true;scene.remove(m);m.geometry.dispose();},syncParts);
  function remove(i){
    const m=near.get(i);
    if(!m)return;
    m.userData.gone=true;scene.remove(m);m.geometry.dispose();for(const child of m.children)child.geometry.dispose();
    near.delete(i);mask[i]=0;visibility.needsUpdate=true;
  }
  // The low tier streams the mid-detail meshes (tools/detail/mid_simplify.mjs) of heavy models, so
  // its triangle budget covers every building of a close view.
  const mid=i=>qualityFlags().midModels && models[i].mid || 0;
  const cost=i=>mid(i) || models[i].detail;
  function pump(){
    if(!active() || !overviewReady || disposed)return;
    while(pending.size<IN_FLIGHT){
      const free=i=>!near.has(i) && !failed.has(i) && !pending.has(i);
      const i=desired.find(free)??ahead.find(free);
      if(i===undefined)return;
      pending.add(i);const row=models[i];
      worker.postMessage({key:i,url:folder+'models/'+row.file+(mid(i)?'.mid.bin.gz?v='+catalog.midRevision:'.bin.gz'+revision),roofs:true,glazing:true,groups:[[{index:i,origin:row.origin,offset:0,count:cost(i),retint:row.retint}]]});
    }
  }
  // The overview decode retries with a freshly downloaded copy; a worker that fails to start
  // (dropped script request) is replaced. Only repeated failures reach the recovery card.
  function retryBase(reason){
    if(disposed || overviewReady)return;
    if(++baseTries>=3){console.error(folder+'campus.bin.gz',reason);onFailure();return;}
    overview.full=null;   // the retry downloads the full overview itself
    console.warn('Retrying overview',folder,reason);
    setTimeout(()=>{
      if(disposed)return;
      overview.reload().then(blob=>{baseTask={...baseTask,compressed:blob};worker.postMessage(baseTask);},
        error=>{console.error(folder+'campus.bin.gz',error);onFailure();});
    },backoff(baseTries));
  }
  function startWorker(){
    if(overview.worker?.failed)overview.worker.terminate();
    worker=overview.worker && !overview.worker.failed?overview.worker:new Worker(WORKER);overview.worker=null;
    worker.onmessage=received;
    worker.onerror=e=>{
      e.preventDefault?.();worker.terminate();
      if(disposed)return;
      if(++workerTries>=3){console.error('Geometry worker',folder,e.message);onFailure();return;}
      setTimeout(()=>{
        if(disposed)return;
        startWorker();pending.clear();
        if(!overviewReady && baseTask)worker.postMessage(baseTask);else pump();
        if(fullRequested && !fullDone)upgrades.then(requestFull);
      },backoff(workerTries));
    };
  }
  let workerTries=0;
  function received({data}){
    if(disposed)return;
    if(data.error){
      if(data.key==='base'){retryBase(data.error);return;}
      if(data.key==='full'){fullFailed(data.error);return;}
      const i=data.key,tries=(attempts.get(i)||0)+1;
      attempts.set(i,tries);failed.add(i);pending.delete(i);
      if(tries<3)setTimeout(()=>{failed.delete(i);pump();},tries*1200);
      pump();return;
    }
    if(data.batch){
      if(data.key==='base'){scene.remove(warm);warmGeometry.dispose();}
      if(data.key==='full'){replaceOverview(data);return;}
      if(data.key==='base' && data.counts)layoutRuns(i=>data.counts[i]);
      if(data.key==='base' && data.ranges)overviewChunks(data.batch,data.ranges,data.boxes);
      else if(data.key==='base'){const m=mesh(data.batch,farMat);farMeshes.push(m);}
      else if(desired.includes(data.key) || ahead.includes(data.key)){
        // A prefetched model (ahead of the view) stays hidden in the cache until it is wanted.
        const want=desired.includes(data.key),m=mesh(data.batch,nearMat);near.set(data.key,m);
        m.visible=want && !parts.showing(data.key);if(want)setLevel(data.key,true);
        const props=entranceGeometry(models[data.key],data.key,folder);
        if(props){const p=new T.Mesh(props,nearMat);p.renderOrder=OCCLUDERS;m.add(p);}
        syncSolid();
      }
      refresh();
    }
    if(data.done){
      if(data.key==='full')return;
      if(data.key==='base'){
        if(!overviewReady){overviewReady=true;onReady();warmSolid();}
        if(overview.full && !fullRequested){fullRequested=true;upgrades.then(requestFull);}
      }
      else pending.delete(data.key);
      pump();
    }
  }
  // The full overview replaces the first-frame one: same tiles, rebuilt from the new buffers.
  let fullRequested=false,fullDone=false,fullTries=0;
  function requestFull(){
    if(disposed)return;
    overview.full().then(blob=>{if(!disposed)worker.postMessage({key:'full',compressed:blob,groups:[...groups.values()],merged:true});},fullFailed);
  }
  function fullFailed(error){
    if(disposed)return;
    if(++fullTries<3)setTimeout(requestFull,backoff(fullTries));
    else console.warn('Full overview',folder,error?.message||error);
  }
  function replaceOverview({batch,ranges,boxes}){
    if(disposed || !batch || fullDone)return;
    fullDone=true;
    for(const m of farMeshes){scene.remove(m);m.geometry.dispose();}
    farMeshes.length=0;
    if(wholeFar){scene.remove(wholeFar);wholeFar.geometry.dispose();wholeFar=null;}
    collapsed.clear();clipCollapsed.clear();
    layoutRuns();
    overviewChunks(batch,ranges,boxes);
    wholeFar.visible=wideView;for(const m of farMeshes)m.visible=!wideView;
    syncSolid();
    refresh();
  }
  startWorker();
  overview.geometry.then(({blob,error})=>{
    if(error){console.error('Overview geometry',folder,error);onFailure();return;}
    baseTask={key:'base',compressed:blob,groups:[...groups.values()],merged:true};
    worker.postMessage(baseTask);
  });
  const campusBox=boxes.reduce((all,box)=>all.union(box),new T.Box3());
  let appearance=null;
  function requestAppearance(){
    appearance??=overview.appearance().then(result=>{
      if(!result || disposed)return;
      // The full atlases may already have replaced the previews (close-up start on a fast link).
      if(fullAtlas){for(const t of result.atlas.textures)t.dispose();return;}
      applyFacades(result.atlas);fullAtlas=result.full;refresh();
    });
    return appearance;
  }
  overview.geometry=null;
  // A landmark (or street-life prop) that takes over a model changes what the near-model budget
  // can hold: select again at once. The last selection still counted the replaced model, and with
  // the camera at rest nothing else re-ran it, so its neighbours stayed on the overview mesh.
  let reselecting=false;
  function reselect(){
    if(reselecting || !lastUpdate || disposed)return;
    reselecting=true;
    queueMicrotask(()=>{reselecting=false;if(!disposed)api.update(...lastUpdate);});
  }
  const api={
    // Appearance atlases of a campus the camera sees (orbit.js starts them after the first-frame files).
    inView(camera){
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      return frustum.intersectsBox(campusBox);
    },
    requestAppearance,
    // Overview triangles (world positions + owner model index) for the search camera's occlusion test.
    surfaces(){return wholeFar?{position:wholeFar.geometry.getAttribute('position').array,owner:wholeFar.geometry.getAttribute('owner').array,models}:null;},
    setWide(on){
      wideView=on;
      if(!wholeFar || wholeFar.visible===on)return;
      wholeFar.visible=on;for(const m of farMeshes)m.visible=!on;
    },
    // From mid zoom the shadow camera covers most of the campus (~210 overview tiles at extent
    // 600): those views draw the shared buffer in one call for the shadow pass. Same triangles, so
    // the same depth map; close views keep per-tile culling, wide views their colour-only whole mesh.
    shadowPass(on){
      if(!wholeFar)return;
      // Wide views already draw the whole mesh; it still has to join the shadow layer for the
      // pass (it was left out, so every building shadow vanished beyond a span of 900 m).
      if(wideView){if(on)wholeFar.layers.enable(2);else wholeFar.layers.disable(2);return;}
      wholeFar.visible=on;for(const m of farMeshes)m.visible=!on;
      if(on)wholeFar.layers.enable(2);else wholeFar.layers.disable(2);
    },
    update(camera,view,span,selected){
      lastUpdate=[camera,view,span,selected];
      projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      frustum.setFromProjectionMatrix(projection);
      if(!appearance && frustum.intersectsBox(campusBox))critical.then(requestAppearance);
      const scale=span/Math.max(1,view.clientHeight);
      if(overviewReady && scale<1.5)updateSigns(frustum);
      // Prefetch ring: the view widened 1.8× and shifted towards where the camera is heading
      // (screen direction of its last move), so models are resident before they scroll in.
      screen.copy(lastEye).project(camera);lastEye.copy(camera.position);
      if(Math.hypot(screen.x,screen.y)<2)lead.set(-screen.x,-screen.y);else lead.set(0,0);
      if(lead.lengthSq()>1e-6)lead.normalize();
      widen.makeScale(1/1.8,1/1.8,1);widen.elements[12]=-lead.x*.35;widen.elements[13]=-lead.y*.35;
      wide.setFromProjectionMatrix(widen.multiply(projection));
      const ranked=[],nearby=[];
      for(let i=0;i<models.length;i++){
        const row=models[i];
        if(replaced.has(i) || yielding.has(i) || !wide.intersectsBox(boxes[i]))continue;
        const pixels=sizes[i]*view.clientHeight/span;
        const resident=visibleNear.has(i), chosen=row.id===selected;
        // Hysteresis only against jitter (a few %): the set at rest must not depend on whether
        // the view was reached by zooming in or out (a 41/62 band left them differing by a dozen).
        if(pixels<(resident?58:62) && !chosen)continue;
        screen.fromArray(row.origin).project(camera);
        const off=Math.hypot(screen.x,screen.y);
        if(!frustum.intersectsBox(boxes[i])){
          // Ahead of the camera ranks above the trailing edge.
          nearby.push([pixels/(1+.8*off)*(1+.6*Math.max(0,(screen.x*lead.x+screen.y*lead.y)/Math.max(off,1e-3))),i]);
          continue;
        }
        // Ranked by size alone: on screen every model scales with the zoom alike, so the order
        // never changes while zooming. (A centre weighting made models drift down the ranking as
        // a zoom-in pushed them outwards: buildings flipped to the overview and back mid-zoom.)
        // (No bonus for models already detailed: it made the set at the budget's edge depend on the
        // path to the view, e.g. 六教 at 492 m zoomed in vs out differed by two buildings.)
        ranked.push([chosen?Infinity:pixels,i,resident]);
      }
      ranked.sort((a,b)=>b[0]-a[0]);nearby.sort((a,b)=>b[0]-a[0]);
      // Near-model streaming follows the device tier (see orbit-quality.js).
      const {triangleBudget,nearModels,textureSize}=qualityFlags();
      // The low tier stays on the ~1k preview atlases: full atlases cost ~150 MB of GPU memory.
      const fullTextures=textureSize>=1024;
      desired=[];let total=0;
      if(overviewOnly)ranked.length=nearby.length=0;
      // Largest first. The set is then a function of the view, not of the path to it: zooming in
      // to a view and zooming out to it end on the same detailed buildings. (Residents used to keep
      // their place outright: a zoom-out kept a dozen buildings the same view zoomed into lacked.)
      // A zoom-in still never swaps a detailed building back (every size scales alike and the
      // in-view set only shrinks); a zoom-out hands slots to larger buildings as they come into view.
      for(const [,i] of ranked){
        if(desired.length && (total+cost(i)>triangleBudget || desired.length>=nearModels))continue;
        desired.push(i);total+=cost(i);
      }
      ahead=[];let extra=0;
      for(const [,i] of nearby){
        if(ahead.length>=nearModels/2 || extra+cost(i)>triangleBudget*.5)break;
        ahead.push(i);extra+=cost(i);
      }
      const wanted=new Set(desired);
      visibleNear=wanted;
      // Every appearance texture the tier draws is requested once the overview is up, whatever
      // the zoom: fetched on reaching a zoom level they swapped in mid-gesture (blocky preview
      // façades turning crisp, walls gaining brick relief). Each fades in once (fadeIn) and then
      // stays, so later zooms only change sharpness through mip filtering, never the look.
      if(fullTextures && overviewReady && !fullAtlas && Date.now()>=atlasRetry){
        atlasRetry=Infinity;
        refinements.then(()=>facadeTextures(folder,revision,'','low')).then(atlas=>{
          if(disposed)return;
          applyFacades(atlas);fullAtlas=true;refresh();
        }).catch(()=>{atlasRetry=Date.now()+30000;});
      }
      if(overviewReady && !materialsRequested){
        materialsRequested=true;
        refinements.then(()=>{
          if(disposed)return;
          const names=materialAtlasNames();
          if(names.albedo!=='materials-preview')requestTexture(names.albedo,'art/3d/'+names.albedo+'.webp',t=>{common.palette.value=t;});
          if(names.normal)requestTexture(names.normal,'art/3d/'+names.normal+'.webp',t=>{common.paletteNormal.value=t;fadeIn(common.paletteDetail);});
        });
      }
      if(overviewReady && hasFinish && !common.masonryReady.value && !masonryPending){
        masonryPending=true;
        refinements.then(()=>detailTexture('campus-masonry')).then(texture=>{
          if(disposed)return;   // shared between the campuses (detailTexture): never disposed here
          common.masonry.value=texture;fadeIn(common.masonryReady);refresh();
        }).catch(()=>{}).finally(()=>{masonryPending=false;});
      }
      let focus=null,best=Infinity;
      if(scale<.125)for(const i of desired){
        if(!models[i].parts)continue;
        screen.fromArray(models[i].origin).project(camera);
        const dist=models[i].id===selected?0:Math.hypot(screen.x,screen.y)*(parts.showing(i)?.8:1);
        if(dist<.9 && dist<best){best=dist;focus=i;}
      }
      parts.update(focus);
      // Resident cache: models off screen stay uploaded (hidden, so they cost no draws) up to about
      // one more triangle budget of GPU memory; models just ahead first, then the most recently
      // wanted. Pans back and forth and reversals then swap instantly instead of refetching.
      const now=performance.now(),soon=new Set(ahead);
      for(const i of desired)used[i]=now;
      const idle=[...near.keys()].filter(i=>!wanted.has(i) && !blends.has(i))
        .sort((a,b)=>(soon.has(b)-soon.has(a)) || used[b]-used[a]);
      let cached=0;const limit=triangleBudget*(quality.tier==='low'?.6:1);
      for(const i of idle)if((cached+=cost(i))>limit)remove(i);
      // The capture overscans the viewport by 1/.87 (orbit-gesture.js), and a pan can leave the
      // viewport at its edge: ≤ 1.3× the view either way. 1.35× covers it.
      widen.makeScale(1/1.35,1/1.35,1);capture.setFromProjectionMatrix(widen.multiply(projection));
      for(const [i,m] of near){
        const out=wanted.has(i) || frustum.intersectsBox(boxes[i])?0:capture.intersectsBox(boxes[i])?2:1;
        setLevel(i,wanted.has(i),out);
        m.visible=(wanted.has(i)||mask[i]>0) && !parts.showing(i);
      }
      pump();
    },
    // Diagnostics for headless checks (window.__iso when the hash has debug=1).
    inspect(id){
      const i=models.findIndex(m=>m.id===id);
      return {index:i,replaced:replaced.has(i),mask:mask[i],near:near.has(i),nearVisible:near.get(i)?.visible,parts:parts.showing(i),partMeshes:parts.meshes().length,desired:desired.includes(i),ahead:ahead.includes(i),pending:[...pending]};
    },
    // Headless overview/detail matching: v=0 shows every resident model on the overview mesh,
    // v=255 on its detailed one (resident only), null restores the streaming's choice. Frames
    // taken both ways at one camera show what a promotion would change (pixels the two differ).
    debugLevel(v){
      for(const [i,m] of near){mask[i]=v===null?(visibleNear.has(i)?255:0):v;m.visible=mask[i]>0 && !parts.showing(i);}
      blends.clear();visibility.needsUpdate=true;syncSolid();refresh();
    },
    streaming(){
      const ids=list=>[...list].map(i=>models[i].id);
      return {atlas:fullAtlas?'full':common.faceReady.value>0?'preview':'none',desired:ids(desired),ahead:ids(ahead),near:ids(near.keys()),pending:ids(pending),failed:ids(failed),
        triangles:desired.reduce((t,i)=>t+cost(i),0),
        inView:models.map((m,i)=>[m.id,wide.intersectsBox(boxes[i]),frustum.intersectsBox(boxes[i]),Math.round(sizes[i]*lastUpdate[1].clientHeight/lastUpdate[2]),cost(i),mask[i],replaced.has(i),m.file,m.bounds.map(v=>Math.round(v))]).filter(r=>r[2]).map(r=>r.join('|'))};
    },
    // How model `id` draws now: 'near' (detailed, no fade), 'far' (overview, no fade) or null.
    level(id){
      const i=models.findIndex(m=>m.id===id);
      if(i<0 || replaced.has(i) || blends.has(i) || parts.showing(i) || parts.requested()===i)return null;
      return mask[i]===255 && near.get(i)?.visible?'near':mask[i]===0?'far':null;
    },
    // dissolve (ms): the model's voxels fade out over that time in the shared ordered dither instead
    // of vanishing (a landmark fading in over them takes the other ranks, see landmarks crossFade):
    // a detailed model keeps ranks below the weight as it falls to 0, an overview model the ranks
    // above it as it rises to 1. Only from a resting level (level() not null).
    // A landmark about to replace model `id` whose other models draw on the overview: this one
    // fades to the overview too (the 200 ms fade), so all of them can dissolve alike (replace).
    yieldTo(id){
      const i=models.findIndex(m=>m.id===id);
      if(i<0 || yielding.has(i))return;
      yielding.add(i);reselect();
    },
    replace(id,on,dissolve=0){
      const i=models.findIndex(m=>m.id===id);
      if(i<0)return false;
      yielding.delete(i);
      const from=on && dissolve?api.level(id):null;
      if(from){
        replaced.add(i);desired=desired.filter(j=>j!==i);visibleNear.delete(i);
        // From the overview, a cached detailed mesh would show as the mask rises: drop it.
        if(from==='far')remove(i);
        if(from==='near'){
          collapse(i,true);
          blends.set(i,{from:255,to:0,start:performance.now(),duration:dissolve,done:()=>{if(replaced.has(i)){remove(i);mask[i]=255;visibility.needsUpdate=true;syncSolid();}}});
        }else blends.set(i,{from:0,to:255,start:performance.now(),duration:dissolve,done:()=>{if(replaced.has(i)){collapse(i,true);syncSolid();}}});
        syncSolid();if(!fadeFrame)fadeFrame=requestAnimationFrame(blendStep);
        refresh();reselect();return true;
      }
      if(on){
        replaced.add(i);blends.delete(i);desired=desired.filter(j=>j!==i);visibleNear.delete(i);
        remove(i);mask[i]=255;
        if(parts.showing(i) || parts.requested()===i)parts.update(null);
        collapse(i,true);
      }
      else{replaced.delete(i);blends.delete(i);mask[i]=0;collapse(i,false);}
      visibility.needsUpdate=true;syncSolid();refresh();reselect();return true;
    },
    // Cut world boxes [[x0,y0,z0,x1,y1,z1],…] out of model `id` (on=false restores). Max 8 boxes in all.
    clip(id,list,on){
      const i=models.findIndex(m=>m.id===id);
      if(i<0)return false;
      clips=clips.filter(c=>c.owner!==i||!list.includes(c.box));
      if(on)for(const box of list)clips.push({owner:i,box});
      if(clips.length>8)console.warn('Too many clip boxes',clips.length);
      clips.slice(0,8).forEach((c,k)=>{common.clipLo.value[k].fromArray(c.box,0);common.clipHi.value[k].fromArray(c.box,3);common.clipOwner.value[k]=c.owner;});
      common.clipCount.value=Math.min(8,clips.length);clipCollapse(i);syncSolid();refresh();return true;
    },
    pick(ray){
      const hits=ray.intersectObjects([...near.values()].filter(m=>m.visible).concat(parts.meshes(),farMeshes),false);
      for(const hit of hits){
        const i=hit.object.geometry.getAttribute('owner').getX(hit.face.a);
        if((hit.object===wholeFar || farMeshes.includes(hit.object)) && mask[i])continue;
        return {id:models[i].id,distance:hit.distance};
      }
    }
  };
  return api;
}

export function addGround(scene,span,refresh){
  const tex=new T.TextureLoader().load('art/3d/ground.webp',refresh);
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
  const mesh=new T.Mesh(new T.PlaneGeometry(span,span),new T.MeshBasicMaterial({map:tex,alphaTest:.45}));
  mesh.rotation.x=-Math.PI/2;mesh.position.y=-.28;scene.add(mesh);
}
export {addTrees} from './orbit-trees.js';
