import {modelOffset} from './model-placement.js';
import {bindTouchCamera} from './touch-camera.js';
import {createWaterPass} from './orbit-water.js';
import {environmentUniforms} from './orbit-shadow.js';
import {buildingAliases,applyPlaceFixes,createPlaceSearch,displayAliases,PLACE_REDIRECTS} from '../shared/campus-place-aliases.js';
import {UNNAMED,placeSummary,quarterOf} from '../shared/place-names.js';
import {persistentMapPanel} from '../ui/compact-sheet.js';
import {showGlassPanel} from '../ui/liquid-glass.js';
import {placeGlyph} from '../ui/place-glyph.js';
import {constrainView} from './orbit-bounds.js';
import {gestureFrame} from './orbit-gesture.js';
import {gpuQueue} from './gpu-queue.js';
import {regionJSON,createRegionalStreets,loadRegionalStreets} from './orbit-tsinghua.js';
import {loadCityStreets,createCityStreets} from './orbit-city-streets.js';
import {createEnvironment} from './orbit-environment.js';
import * as T from 'three';
import {early,critical,criticalLoaded,secondaryLoaded,refinementsAllowed,firstFramePainted} from './orbit-loading.js';
import {loadGeography} from './orbit-geography.js';
import {createSurfaces,loadSurfaceData} from './orbit-surfaces.js';
import {makeLabels} from './orbit-labels.js';
import {OrbitControls} from '../../vendor/OrbitControls.js';
import {createArchitecture,addTrees,loadOverview} from './orbit-scene.js';
import {createLandmarks,landmarkView,REGISTRY} from './landmarks/index.js';
import {loadLooks,FAR_FILE} from './landmarks/far-file.js';
import farFile from '../../art/3d/landmarks-far.json';
import {heightField,clearView,occlusion,frontFrame,FOCUS_MAX_PITCH,FOCUS_MIN_PITCH,FOCUS_LOW_PITCH,FRONT_PITCH} from './orbit-focus.js';
import {createStreetLife} from './orbit-street-life.js';
import {TIERS,quality,qualityFlags,setQualityTier,setQualityLean,onQualityChange,initQuality,qualityOverride} from './orbit-quality.js';
import {retry,fetchRetry,contextGuard,takeReload,reloadOnce,dropOldCopies} from './orbit-retry.js';
import {setWarmCompiler} from './orbit-warm.js';
import {framePace,framesSlow,gpuSlow,SLOW_MS} from './fade-clock.js';

export const openMaps=dropOldCopies();   // held for the life of the page

export async function mountOrbit(root,urlChanged,onFirstFrame,progress){
const active=()=>root.isConnected;
const el=id=>root.querySelector('#'+id);
const status=el('orbit-status'), view=el('view'), skyWash=el('view')?.querySelector('.sky-wash'), canvas=el('orbit-canvas'), place=el('place');
const clamp=T.MathUtils.clamp, rad=T.MathUtils.degToRad, deg=T.MathUtils.radToDeg;
// The view's laid-out size, re-read only when it can change (ResizeObserver, resume). Reading
// clientWidth/Height while the DOM is dirty forces a synchronous style + layout: 40–60 ms on a
// phone when a quality change mid-drag restyles the glass UI and then asks for the size.
const viewSize={clientWidth:0,clientHeight:0};
function measure(){viewSize.clientWidth=view.clientWidth;viewSize.clientHeight=view.clientHeight;}
measure();
let pixelStyle=new URLSearchParams(location.search).get('pixel')==='1';
const fixed=window.CAMPUS;
const places=new Map([...window.PKU_BUILDINGS,...fixed.landscapes,...fixed.places].map(p=>[p.id,p]));
const ray=new T.Raycaster(), pointer=new T.Vector2();
let renderer;
const session=()=>sessionStorage;
// Would a new page get a WebGL context now?
function webglFree(){
  const gl=document.createElement('canvas').getContext('webgl2');
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}
function unavailable(reason){
  onFirstFrame?.(false, reason);
}
  // Each launch file retries on its own (see orbit-retry.js); a loader that still fails
  // (e.g. a corrupt payload) runs once more as a unit before the map reports failure.
  // First-frame files come from the downloads index.html started (early()).
  const again=load=>retry(load,{tries:2,onRetry:(error,n)=>console.warn('Retrying map data',n,error?.message||error)});
  const catalogRequest=fetchRetry('art/3d/catalog.json',{options:{cache:'no-cache'},fetcher:early});
  const resources=[loadOverview('art/3d/',catalogRequest),again(()=>loadGeography()),
    fetchRetry('data/heritage-trees.json',{fetcher:early}),fetchRetry('data/map-names.json',{fetcher:early}),
    again(()=>loadGeography('art/tsinghua/')),loadOverview('art/tsinghua/',regionJSON('catalog')),regionJSON('places'),
    fetchRetry('art/environment/scene.json?v=20261224r',{fetcher:early}),fetchRetry('art/environment/water-tiles.json',{fetcher:early}),
    again(()=>loadSurfaceData())];
  let completed=0;
  const [pkuOverview,pku,historic,names,thu,thuOverview,thuPlaces,environmentData,waterTiles,surfaceData]=await Promise.all(
    resources.map(request=>request.then(result=>{
      progress?.(30+Math.round(36*++completed/resources.length),'正在载入地形与道路');
      return result;
    })),
  );
  // Every first-frame download has arrived once both overview meshes have.
  const firstFrameIn=Promise.all([pkuOverview.geometry,thuOverview.geometry]);
  // Every landmark's far look (landmarks/far-file.js) goes out alone after them, so it never
  // delays the first frame (inside it, its 319 KB cost .4 s at 10 Mbit/s) and is in place before the
  // opening screen has gone (sharing the link with the façade atlases it came a second after). A copy in the HTTP cache (the note says there should be one) is used at
  // once and is then part of the first frame. `&looks=live` leaves the file out:
  // tools/detail/landmark_looks.mjs bakes it from the modules.
  const LOOKS_NOTE='cloud-campus:landmark-looks',looksURL=FAR_FILE+'?v='+farFile.revision;
  async function landmarkLooks(){
    if(/(?:^|[#&?])looks=live\b/.test(location.hash))return null;
    let noted=false;try{noted=localStorage.getItem(LOOKS_NOTE)===farFile.revision;}catch{}
    if(noted)try{
      const kept=await fetch(looksURL,{cache:'only-if-cached',mode:'same-origin'});
      if(kept.ok)return await loadLooks(await kept.blob());
    }catch{}
    await firstFrameIn;
    const looks=await loadLooks(await fetchRetry(looksURL,{read:'blob',tries:3}));
    try{localStorage.setItem(LOOKS_NOTE,farFile.revision);}catch{}
    return looks;
  }
  const looksRequest=landmarkLooks().catch(error=>{console.warn('Landmark looks',error);return null;});
  // Then the rest may start; a slow link does not wait for the looks longer than LOOKS_ALONE.
  const LOOKS_ALONE=1200;
  firstFrameIn.then(()=>Promise.race([looksRequest,new Promise(resolve=>setTimeout(resolve,LOOKS_ALONE))])).then(criticalLoaded);
  const catalog=pkuOverview.catalog,thuCatalog=thuOverview.catalog;
  const insidePku=(x,z)=>x>=pku.info.bounds[0] && z>=pku.info.bounds[1] && x<=pku.info.bounds[2] && z<=pku.info.bounds[3];
  const terrain={...pku,info:{...pku.info,labels:[...pku.info.labels,...thu.info.labels]},height:(x,z)=>insidePku(x,z)?pku.height(x,z):thu.height(x,z),
    set:(key,value)=>{pku.set(key,value);thu.set(key,value);}};
  // Catalog models outside both campuses are not drawn (see createArchitecture below): no place either.
  const offCampus=new Set(thuCatalog.models.filter(m=>m.outside).map(m=>m.id));
  for(const p of thuPlaces)if(!places.has(p.id) && !offCampus.has(p.id))places.set(p.id,{...p,campus:'thu'});
  for(const p of names){
    const previous=places.get(p.id);
    places.set(p.id,{...previous,...p,name:p.guide?p.name:(previous?.name||p.name),aliases:[...new Set([...(p.aliases||[]),p.name,previous?.name].filter(Boolean))]});
  }
  applyPlaceFixes(places);
  places.set('thu/avenue',{id:'thu/avenue',name:'中关村北大街全段',point:[585,-950],district:'道路交通',
    aliases:['北四环至厢白旗桥','圆明园东路'],source:'https://www.beijing.gov.cn/ywdt/gqrd/202412/t20241225_3973692.html'});
  const aliases={...PLACE_REDIRECTS,...buildingAliases(catalog)};
  catalog.models=catalog.models.filter(m=>!aliases[m.id]);
  for(const id of Object.keys(aliases))places.delete(id);
  for(const [area,layer] of [[catalog,pku],[thuCatalog,thu]])for(const m of area.models){
    const offset=modelOffset(m,layer);
    m.origin[1]+=offset;m.bounds[1]+=offset;m.bounds[4]+=offset;
  }
  // Context creation fails transiently when GPU memory is exhausted; try again before giving up.
  // No canvas MSAA or depth: the scene is drawn into the (multisampled) capture target and the
  // canvas only receives one full-screen quad, so those buffers would be pure GPU memory.
  try {
    renderer=await retry(()=>new T.WebGLRenderer({canvas,antialias:false,depth:false,alpha:false,powerPreference:'high-performance'}),{tries:3,base:600});
  } catch (cause) {
    // Reloaded by hand while the browser still refuses the page (see reloadOnce): come back once it stops.
    reloadOnce({store:session,probe:webglFree,reload:()=>location.reload(),card(){},stopped:()=>!active()});
    throw Object.assign(new Error('WebGL initialization failed', {cause}), {code:'graphics'});
  }
  initQuality(renderer.getContext());
  // Reloaded after a context the browser never gave back (recoverPage below): stay on the lighter tier.
  const reloaded=takeReload(session);
  if(quality.source!=='override' && TIERS.indexOf(reloaded?.tier)>=0 && TIERS.indexOf(reloaded.tier)<TIERS.indexOf(quality.tier))setQualityTier(reloaded.tier,'recovery');
  // Pixel-tile bake (tools/pixel_bake/): `index.html?pixel=1&bake=1` holds the water still (so
  // adjacent frames meet without seams) and lets the baker frame an exact square of ground.
  const baking=pixelStyle && new URLSearchParams(location.search).get('bake')==='1';
  // Every model and crown in the frame is drawn at full detail: a budget that ranks by distance from
  // the frame centre would change the look at each frame edge. An 8k shadow map keeps shadow edges
  // under ~4 px at the bake scale (24 px per metre).
  if(baking)for(const tier of TIERS)Object.assign(qualityFlags(tier),{nearModels:400,triangleBudget:8e6,treeDetail:3,shadowSize:8192});
  if(baking)setQualityTier('high','override');
  if(baking)environmentUniforms.envAlong.value=0;
  // Reading back shader logs after every link forces each compile to finish on the spot (the
  // biggest mid-drag hitch). Shaders are fixed in the bundle, so only debug sessions check them.
  renderer.debug.checkShaderErrors=/(?:^|[#&?])debug\b/.test(location.hash+location.search);
  // Frames are drawn into the capture target (orbit-gesture.js), whose programs differ from
  // canvas ones (linear output, no tone mapping): compile for a target too, or the warmed program
  // goes unused and the real one still links mid-drag (30–80 ms per landmark material).
  const warmTarget=new T.WebGLRenderTarget(1,1);
  setWarmCompiler(object=>{
    const previous=renderer.getRenderTarget();renderer.setRenderTarget(warmTarget);
    try{return renderer.compileAsync(object,camera,scene);}finally{renderer.setRenderTarget(previous);}
  });
  // The tier stays what initQuality chose for the whole session (see orbit-quality.js): frame
  // times no longer switch it, or the lean detail, while the camera moves.
  const scene=new T.Scene();scene.background=new T.Color(0xe7e5d6);
  const camera=new T.OrthographicCamera(-100,100,100,-100,.1,10000);
  const controls=new OrbitControls(camera,canvas);
  function setDragMode(rotate){
    controls.mouseButtons.LEFT=rotate?T.MOUSE.ROTATE:T.MOUSE.PAN;
    controls.mouseButtons.RIGHT=T.MOUSE.ROTATE;

    el('pan-mode').setAttribute('aria-pressed',String(!rotate));
    el('rotate-mode').setAttribute('aria-pressed',String(rotate));
    const hint=pixelStyle?'拖动平移':rotate?'拖动旋转　/　切换「平移」移动镜头':'拖动平移　/　右键旋转';
    const touchHint=pixelStyle?'单指平移，双指捏合缩放。':'单指平移，双指下滑拉平视角，上滑转向俯视，双指横滑或扭转调方向，捏合缩放。';
    view.setAttribute('aria-label',(pixelStyle?'等距校园。':'三维校园。')+(matchMedia('(pointer:coarse)').matches?touchHint:hint+'。滚轮缩放。'));
    root.querySelector('.hint').textContent=hint+'　/　滚轮缩放　/　点击建筑定位';
  }
  el('pan-mode').onclick=()=>setDragMode(false);
  el('rotate-mode').onclick=()=>setDragMode(true);
  setDragMode(false);
  controls.minPolarAngle=rad(25);controls.maxPolarAngle=rad(70);
  controls.screenSpacePanning=false;controls.enableDamping=false;controls.rotateSpeed=.65;controls.zoomSpeed=1.05;
  controls.zoomToCursor=true;
  const byId=new Map([...catalog.models,...thuCatalog.models].map(row=>[row.id,row]));
  // Groups (campus-place-aliases.js PLACE_GROUPS) are framed and labelled over all their members.
  for(const p of places.values()){
    const rows=p.members?.map(i=>byId.get(i)).filter(Boolean);
    if(rows?.length)p.bounds=[0,1,2].map(k=>Math.min(...rows.map(r=>r.bounds[k]))).concat([3,4,5].map(k=>Math.max(...rows.map(r=>r.bounds[k]))));
  }
  for(const m of catalog.models){
    if(!places.has(m.id))places.set(m.id,{id:m.id,name:UNNAMED,district:'建筑',unlisted:true});
  }
  const placeNames=new Intl.Collator('zh-CN',{numeric:true});
  const featured=new Set(fixed.places.map(p=>p.id));
  const groups=new Map();
  for(const p of [...places.values()].filter(p=>!p.unlisted).sort((a,b)=>placeNames.compare(a.name,b.name))){
    const group=featured.has(p.id)?'校园地标':p.district || '建筑';
    if(!groups.has(group)){const g=document.createElement('optgroup');g.label=group;groups.set(group,g);}
    groups.get(group).append(new Option(p.name,p.id));
  }
  if(groups.has('校园地标'))place.append(groups.get('校园地标'));
  for(const [name,node] of groups)if(name!=='校园地标')place.append(node);
  let initialized=false,treeCut=null;
  let dirty=0,requestedAt=0,detailTimer,hashTimer,selected='',ready=false,architecture,thuArchitecture,surface,landmarks,streetLife,regionalRoads;
  // The selection is one state: the engine's `selected`, the place select and the place card.
  const card=el('place-card');
  const toLonLat=(x,z)=>[39.992-z/111034.48,116.304+x/85403.82];
  // The world point a place is known by: its model's origin, the centre of a group's box, its
  // map point, or the pin anchor.
  function placePoint(id){
    const p=places.get(id),m=byId.get(id);
    if(m)return [m.origin[0],m.origin[2]];
    if(p?.bounds)return [(p.bounds[0]+p.bounds[3])/2,(p.bounds[2]+p.bounds[5])/2];
    if(p?.point)return p.point;
    const a=pins.anchor(p);return [a.x,a.z];
  }
  function fillCard(id){
    const p=places.get(id);
    if(!p){card.hidden=true;return;}
    const campus=p.campus==='thu' || (p.district||'').startsWith('清华')?'清华大学':'北京大学';
    const group=featured.has(p.id)?'校园地标':(p.district || '建筑');
    el('place-kicker').textContent=group.includes('清华') || group.includes('北大') || group==='校园地标'?group+' · '+campus:campus+' · '+group;
    el('place-name').textContent=p.name;
    // What it is, how high, what else it is called; where the figure comes from is in panel().
    const note=placeSummary(p,displayAliases(p.name,p.aliases));
    const noteNode=el('place-note');noteNode.textContent=note;noteNode.hidden=!note;
    const [lat,lon]=toLonLat(...placePoint(id));
    card.dataset.coords=lat.toFixed(5)+', '+lon.toFixed(5);
    const copy=el('place-copy');copy.lastChild.textContent='复制坐标';copy.title=card.dataset.coords;
    card.hidden=false;
  }
  // An unnamed building has no entry in the browse list: the select falls back to its first line.
  function showOption(id){place.value=id;if(place.selectedIndex<0)place.value='';}
  function setSelected(id){
    if(id===selected && (card.hidden===!id))return;
    selected=id;showOption(id);fillCard(id);
    if(id && !places.get(id)?.unlisted)rememberPlace(id);
  }
  // Recent places (newest first, five at most) for the empty search field. Storage may be blocked
  // (private mode, previews): every access is guarded and the list is simply empty then.
  function recentPlaces(){
    try{const list=JSON.parse(localStorage.getItem('campus-recent-places-v1')||'[]');return Array.isArray(list)?list.filter(id=>typeof id==='string'):[];}catch{return [];}
  }
  function rememberPlace(id){
    try{localStorage.setItem('campus-recent-places-v1',JSON.stringify([id,...recentPlaces().filter(x=>x!==id)].slice(0,5)));}catch{}
  }
  el('place-close').onclick=()=>{setSelected('');clearCut();refresh();clearTimeout(hashTimer);hashTimer=setTimeout(save,100);};
  el('place-locate').onclick=()=>{if(selected)focus(selected);};
  el('place-sun').onclick=()=>{const b=el('env-button');if(b.getAttribute('aria-expanded')!=='true')b.click();};
  el('place-copy').onclick=async()=>{
    const button=el('place-copy'),label=button.lastChild;
    try{await navigator.clipboard.writeText(card.dataset.coords);label.textContent='已复制';}
    catch{label.textContent=card.dataset.coords;}
    clearTimeout(button._reset);button._reset=setTimeout(()=>{label.textContent='复制坐标';},1800);
  };
  // Phones stack the camera toggle above the card: its height is published for the stylesheet.
  new ResizeObserver(()=>{root.style.setProperty('--place-card-h',(card.hidden?0:card.offsetHeight)+'px');}).observe(card);
  const architectureGroup=new T.Group();scene.add(architectureGroup);
  const frames=gestureFrame(renderer),gpuFrames=gpuQueue(renderer.getContext());
  // Avenue rows (campus avenues, 未名湖 shore) are drawn on every tier: a row every 6 m is what makes 五四路 or 学堂路 recognisable.
  // Street rows (中关村北大街) are left out on a low-tier start: the low tier draws exactly what it did before.
  const trees=addTrees(scene,[...pku.info.trees,...thu.info.trees,...(environmentData.extraTrees||[]),...(environmentData.streetTrees||[]),...(environmentData.avenueTrees||[])],refresh,terrain.height,environmentData.forms,
    ()=>env.invalidate(), // trees arrive after the first frame: redraw the shadow map with them
    quality.tier==='low'?new Set(environmentData.streetTrees||[]):new Set(),environmentData.hedges||[]);
  const env=createEnvironment(scene,renderer,trees,environmentData,terrain.height,refresh,()=>{clearTimeout(hashTimer);hashTimer=setTimeout(save,180);},el,active);
  const layerState={density:'major',laser:false,contours:false,interval:1,coordinates:false,top:id=>landmarks?.top(id)};
  const pins=makeLabels(places,byId,featured,terrain,focus,el('pins'),canvas,[...root.querySelectorAll('.brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card')]);
  const span=()=>200/camera.zoom;
  const waterPass=createWaterPass(renderer,waterTiles,refresh);
  // Layer panel settings and the crowns cut from a place's sight line are not in the hash: they travel with the reload note.
  const layerInputs=()=>[...el('map-layers').querySelectorAll('select,input[type=checkbox]')].sort((a,b)=>(a.type==='checkbox')-(b.type==='checkbox'));
  const layerValues=()=>layerInputs().map(i=>i.type==='checkbox'?i.checked:i.value);
  function applyLayers(values){
    layerInputs().forEach((input,k)=>{
      const value=values?.[k];
      if(input.type==='checkbox'){if(typeof value==='boolean' && input.checked!==value){input.checked=value;input.dispatchEvent(new Event('change',{bubbles:true}));}}
      else if(typeof value==='string' && input.value!==value)[...input.parentElement.querySelectorAll('[data-value]')].find(chip=>chip.dataset.value===value)?.click();
    });
  }
  let recovering=false;
  async function recoverPage(){
    if(recovering)return;
    recovering=true;
    save();
    await reloadOnce({store:session,state:{tier:quality.tier,layers:layerValues(),cut:treeCut},
      probe:webglFree,
      reload:()=>location.reload(),card:()=>unavailable('graphics'),
      stopped:()=>!context.lost || !active() || document.hidden});
    recovering=false;
  }
  const context=contextGuard({
    watching:()=>active() && !document.hidden,
    onLost(){
      delete canvas.dataset.ready;cancelAnimationFrame(dirty);dirty=0;waterPass.stop();
      if(quality.source!=='override'){const i=TIERS.indexOf(quality.tier);if(i>0)setQualityTier(TIERS[i-1],'recovery');}
      unavailable('context');
    },
    // (chromeBuffers and a read in flight belong to the lost context.)
    onRestored(){delete canvas.dataset.ready;chromeBuffers.clear();chromeRead=null;frames.invalidate();env.invalidate();refresh();},
    onGiveUp:recoverPage,
  });
  if(baking)window.__bake={look:(x,z,extent)=>setView(new T.Vector3(x,0,z),45,30,extent),ready:()=>ready && Boolean(canvas.dataset.ready)};
  // Hidden profiling handle: append `&debug` to the hash.
  if(/(?:^|[#&?])debug\b/.test(location.hash+location.search))window.__orbit={renderer,scene,camera,controls,env,frames,drawScene:p=>drawScene(p),render:()=>render(),motion:v=>{manipulating=v;}};

  for(const type of ['input','change'])root.addEventListener(type,()=>frames.invalidate(),true);
  function drawScene(projection){
    // Wide views see nearly all terrain: one draw per campus instead of ~330 chunks (paving and
    // THU streets likewise). Far LOD (overview tree hulls, coarser terrain grid): the low tier at every wide view,
    // medium beyond 1500 m; low also takes every fourth terrain grid line there.
    const s=span(),wide=s>900,{farDetail}=qualityFlags();
    const far=wide && (farDetail===0 || (s>1500 && farDetail<2));
    const grid=!far?1:farDetail===0 && s>1500?4:2;
    pku.merge(wide,grid);thu.merge(wide,grid);trees.coarse(far);
    surface?.setWide(wide);regionalRoads?.setWide(wide);
    // The shadow camera covers a local region, so close views keep per-tile culling; wide views
    // cover (nearly) the whole campus anyway and draw the overview in one call per campus there
    // too (a shadow re-render used to add ~250 draws to that frame).
    architecture?.setWide(wide);thuArchitecture?.setWide(wide);
    env.focus(controls.target,camera);
    const whole=s>=350;
    if(whole){architecture?.shadowPass(true);thuArchitecture?.shadowPass(true);}
    try{env.renderShadow(frames.damageDraw);}finally{if(whole){architecture?.shadowPass(false);thuArchitecture?.shadowPass(false);}}
    renderer.render(scene,projection);
  }
  function requestFrame(){if(ready && initialized && active() && !dirty){requestedAt=performance.now();dirty=requestAnimationFrame(render);}}
  // Adaptive glass tint: the chrome that sits over the map (brand pill, view switch, compass) reads the frame
  // beneath it once the camera rests. A busy or mid-tone backdrop (tree canopy, grey ground)
  // gets a denser tint than clear sky; night is handled by the night palette already.
  let lastChromeSample=0,chromeRead=null,chromeGL=null,gpuSlowUntil=0,lastRenderAt=0;
  const chromeSurfaces=[...root.querySelectorAll('.brand,.view-switch,.header-actions,.orientation,.location,.zoom,#place-card')];
  const chromePixels=new Uint8Array(32*32*4),chromeBuffers=new Map();
  // The read is asynchronous (a pixel-pack buffer and a fence): a plain readPixels waited for the
  // whole frame to finish drawing, and fetching the buffer waits for every frame queued after it.
  // On a slow GPU that blocked the main thread for seconds after every frame at rest, so nothing
  // else ran and a fading landmark's in-between frame stayed on screen that long (O9). So no read
  // starts while frames are slow (fade-clock.js framesSlow), and when the GPU is slow (the fence
  // took over SLOW_MS) the buffer is fetched only once no frame has been drawn for 0.5 s.
  // Skipped while frames are slow: a frame is asked for again once they are not (at rest it
  // presents the cached capture, a blit), so the tint follows the view as before.
  let chromeRetry=0;
  function sampleChrome(){
    const gl=renderer.getContext();
    if(!gl || renderer.getRenderTarget() || chromeRead || typeof gl.fenceSync!=='function' || gl.isContextLost())return;
    if(framesSlow()){
      if(!chromeRetry)chromeRetry=setTimeout(function retry(){chromeRetry=framesSlow()?setTimeout(retry,1000):0;if(!chromeRetry)requestFrame();},1000);
      return;
    }
    if(chromeGL!==gl){chromeGL=gl;chromeBuffers.clear();}
    const cr=canvas.getBoundingClientRect(),dpr=renderer.getPixelRatio(),jobs=[];
    try{
      for(const surface of chromeSurfaces){
        const r=surface.getBoundingClientRect();
        if(!r.width || r.bottom<cr.top || r.top>cr.bottom || r.right<cr.left || r.left>cr.right)continue;
        const w=Math.min(32,Math.max(1,Math.round(r.width*dpr))),h=Math.min(32,Math.max(1,Math.round(r.height*dpr)));
        // A 32×32 window at the surface's centre (stretched over the surface by stepping).
        const x=Math.round((r.left-cr.left+r.width/2)*dpr-w/2),y=Math.round((cr.bottom-r.bottom+r.height/2)*dpr-h/2);
        let buffer=chromeBuffers.get(surface);
        if(!buffer){
          buffer=gl.createBuffer();chromeBuffers.set(surface,buffer);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);gl.bufferData(gl.PIXEL_PACK_BUFFER,chromePixels.byteLength,gl.STREAM_READ);
        }else gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);
        gl.readPixels(Math.max(0,x),Math.max(0,y),w,h,gl.RGBA,gl.UNSIGNED_BYTE,0);
        jobs.push({surface,buffer,w,h});
      }
    }catch{return;}finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
    if(!jobs.length)return;
    const sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);gl.flush();
    chromeRead={gl,sync,jobs,at:performance.now()};setTimeout(collectChrome,40);
  }
  function collectChrome(){
    if(!chromeRead)return;   // dropped with a lost context
    const {gl,sync,jobs,at}=chromeRead,now=performance.now();
    if(gl.isContextLost() || gl!==renderer.getContext()){chromeRead=null;return;}
    if(gl.getSyncParameter(sync,gl.SYNC_STATUS)!==gl.SIGNALED){
      if(now-at>SLOW_MS){gpuSlowUntil=now+8000;gpuSlow(8000);}
      setTimeout(collectChrome,100);return;
    }
    if((now<gpuSlowUntil || framesSlow()) && now-lastRenderAt<500){setTimeout(collectChrome,250);return;}
    gl.deleteSync(sync);chromeRead=null;
    const start=performance.now();
    try{
      for(const {surface,buffer,w,h} of jobs){
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,chromePixels,0,w*h*4);
        let sum=0,sq=0,n=0;
        for(let i=0;i<w*h*4;i+=16){const l=(chromePixels[i]*.299+chromePixels[i+1]*.587+chromePixels[i+2]*.114)/255;sum+=l;sq+=l*l;n++;}
        const mean=sum/n,sd=Math.sqrt(Math.max(0,sq/n-mean*mean));
        // Clear sky (bright, even) and deep night keep the clear tint; canopy, ground and water
        // (mid or dark and textured) get the denser one.
        const dense=mean<.64 && (mean>.1 || sd>.06);
        if(window.__orbit)(window.__orbit.chrome??={})[surface.className.split(' ')[0]]={mean:+mean.toFixed(3),sd:+sd.toFixed(3),dense};
        if((surface.dataset.backdrop==='dense')!==dense){if(dense)surface.dataset.backdrop='dense';else delete surface.dataset.backdrop;}
      }
    }catch{}finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,null);}
    // A fetch that still waited on the GPU counts as a late frame: no more reads until it catches up.
    if(performance.now()-start>50){gpuSlowUntil=performance.now()+8000;gpuSlow(8000);}
  }
  function refresh(){frames.invalidate();requestFrame();}
  // Redraw only what lies in these world boxes (a building fading between its two meshes).
  refresh.damage=boxes=>{frames.damage(boxes);requestFrame();};
  function render(){
    // The GPU still has earlier frames to draw: try again at the next rAF (see gpuQueue). The
    // request keeps its time, so a slow GPU still counts as a late frame below; a wait already
    // past SLOW_MS is reported at once, for the fades that step meanwhile.
    if(dirty && !baking && active() && gpuFrames.full()){
      const late=performance.now()-requestedAt;if(late>SLOW_MS)framePace(late);
      dirty=requestAnimationFrame(render);return;
    }
    // How late this requested frame started (fade-clock.js: fades end at once while frames are slow).
    if(dirty)framePace(performance.now()-requestedAt);
    dirty=0;if(!active())return;
    // Drawing into a lost context paints nothing; never report that as the first frame.
    if(!context.canDraw(renderer.getContext()))return;
    const layers=pku.thematic;
    const flags=qualityFlags();
    // Animated ripples repaint at 25 Hz while water is in view; the low tier keeps water still.
    const waveStrength=ready && !baking && quality.tier!=='low' && layers.envPhysical.value && layers.water.value && layers.envIce.value<.5 &&
      span()<850 && waterPass.eligible(camera)?1-T.MathUtils.smoothstep(span(),600,850):0;
    // With ripples on, the water's mirror reads the capture above the viewport too.
    const frame=frames.capture(camera,projection=>{
      terrain.set('waterMask',true);environmentUniforms.envHeightMask.value=1;
      try{drawScene(projection);}finally{terrain.set('waterMask',false);environmentUniforms.envHeightMask.value=0;}
    },1,flags.msaa,waveStrength>0?waterPass.reach(camera):0,!baking && quality.tier!=='low');
    const now=performance.now();lastRenderAt=now;
    // Resting on a viewport-only draw: fill the overscan in a quiet moment (see frames.fill).
    clearTimeout(fillTimer);
    if(frames.scissored && !baking)fillTimer=setTimeout(()=>{if(!manipulating && !dirty && active() && frames.fill())requestFrame();},400);
    waterPass.present(camera,frame,waveStrength);
    if(frame.drawn)gpuFrames.push();
    layerState.center=controls.target;pins.render(camera,view,span(),selected,layerState);
    if(!manipulating && now-lastChromeSample>280){lastChromeSample=now;sampleChrome();}
    if(!canvas.dataset.ready){
      canvas.dataset.ready='true';status.textContent='';
      onFirstFrame?.(true);firstFramePainted();
    }
    if(layerState.coordinates){
      const {x,z}=controls.target;
      const [w,n,e,s]=thu.info.bounds;const inside=x>=w && x<=e && z>=n && z<=s;
      el('ground-readout').textContent=(116.304+x/85403.82).toFixed(5)+'° E　'+(39.992-z/111034.48).toFixed(5)+'° N'+
        (inside?'　地形约 '+(terrain.height(x,z)+terrain.info.datum).toFixed(1)+' m':'');
    }
    const heading=deg(controls.getAzimuthalAngle()),pitch=90-deg(controls.getPolarAngle());
    const northAngle=deg(Math.atan2(Math.sin(rad(heading)),Math.sin(rad(pitch))*Math.cos(rad(heading))));
    el('north').style.transform='rotate('+northAngle+'deg)';
    {const a=el('angle'),tilt=Math.round(pitch)+'°';if(a.value!==tilt){a.value=tilt;a.setAttribute('aria-label','俯角 '+tilt);a.title='俯角 '+tilt+'（视线与地面的夹角）';}}
    // The sky wash stands for distant air over the city: at close range the top of the
    // frame is the next street, not the horizon, so the wash thins out (and hides nothing).
    // Looking down on the city there is no horizon either: from 35° to 50° it thins to a third, or it
    // lay as a grey-blue veil over the northern half of the campuses in the opening view (X13).
    const wash=pixelStyle?'':((.12+.88*T.MathUtils.smoothstep(span(),220,1500))*(1-.67*T.MathUtils.smoothstep(pitch,35,50))).toFixed(2);
    if(skyWash && skyWash.style.opacity!==wash)skyWash.style.opacity=wash;
    canvas.dataset.azimuth=heading.toFixed(2);canvas.dataset.pitch=pitch.toFixed(2);
    canvas.dataset.span=span().toFixed(2);
  }
  let manipulating=false,settleTimer,releaseTimer=0,fillTimer=0;
  function scheduleDetails(){
    if(!ready||!initialized||!active()||detailTimer)return;
    detailTimer=setTimeout(()=>{
      detailTimer=0;if(!active())return;camera.updateMatrixWorld();
      const scale=span()/Math.max(1,viewSize.clientHeight);
      const radius=(viewSize.clientWidth+viewSize.clientHeight)*scale;
      for(const region of [pku,thu])region.detail(scale,controls.target,radius);
      surface?.detail(scale);architecture?.update(camera,viewSize,span(),selected);thuArchitecture?.update(camera,viewSize,span(),selected);landmarks?.update(camera,viewSize,span());trees.update(controls.target,span(),{azimuth:controls.getAzimuthalAngle(),pitch:Math.PI/2-controls.getPolarAngle(),aspect:camera.right/camera.top});streetLife?.update(controls.target,span());
    },manipulating?150:85);
  }
  function save(){
    if(!active())return;
    const q=new URLSearchParams();
    env.write(q);
    if(selected)q.set('place',selected);
    if(quality.source==='override')q.set('quality',quality.tier);
    q.set('at',[controls.target.x,controls.target.y,controls.target.z].map(n=>n.toFixed(1)).join(','));
    q.set('orbit',[deg(controls.getAzimuthalAngle()),90-deg(controls.getPolarAngle()),span()].map(n=>n.toFixed(1)).join(','));
    history.replaceState(null,'','#'+q);urlChanged?.();
    const fixedLink=el('pixel-link');
    fixedLink.setAttribute('data-camera-link','');
    fixedLink.href='index.html?pixel=1#'+q;
    el('atlas-link').href='pixel.html#'+q;
    if(pixelStyle)root.querySelector('nav [data-resume=orbit]').href='index.html#'+q;
  }
  function clearCut(){if(treeCut){treeCut=null;trees.cut(null);}}
  function change(){
    if(treeCut && (selected!==treeCut.id || span()>320 || Math.hypot(controls.target.x-treeCut.tx,controls.target.z-treeCut.tz)>45))clearCut();
    constrainView(camera,controls,thu.info.bounds);requestFrame();scheduleDetails();clearTimeout(hashTimer);hashTimer=setTimeout(save,220);}
  controls.addEventListener('change',change);
  // floor: lowest pitch allowed (20°, the controls' limit). A landmark's hand-tuned front may open
  // lower (FOCUS_LOW_PITCH, forecourt eye height as in the photos); the controls then keep that floor
  // until the next view that does not ask for it.
  function setView(target,azimuth,pitch,extent,floor=20){
    controls.maxPolarAngle=rad(90-floor);
    const angle=rad(pixelStyle?45:azimuth),tilt=rad(pixelStyle?30:clamp(pitch,floor,65)),r=3600;
    controls.target.copy(target);
    camera.position.set(target.x+r*Math.sin(angle)*Math.cos(tilt),target.y+r*Math.sin(tilt),target.z+r*Math.cos(angle)*Math.cos(tilt));
    camera.zoom=clamp(200/extent,controls.minZoom,controls.maxZoom);
    camera.updateProjectionMatrix();controls.update();change();
  }
  const sizeProbe=new T.Vector2();
  function resize(){
    if(!active())return;
    const w=viewSize.clientWidth,h=viewSize.clientHeight;
    const ratio=w/h;camera.left=-100*ratio;camera.right=100*ratio;camera.top=100;camera.bottom=-100;
    controls.minZoom=200/Math.max(5700,6000/ratio);controls.maxZoom=200/4;
    const flags=qualityFlags();
    const ratioLimit=pixelStyle?Math.min(devicePixelRatio,1):Math.min(devicePixelRatio,flags.maxDpr,Math.sqrt(flags.pixelBudget/(w*h)));
    canvas.style.imageRendering=pixelStyle?'pixelated':'auto';
    // Writing the canvas size, even unchanged, reallocates its drawing buffer: a quality change
    // that keeps the size (e.g. a pinned lean switch) must not touch it.
    const size=renderer.getSize(sizeProbe);
    if(renderer.getPixelRatio()!==ratioLimit || size.x!==w || size.y!==h){
      renderer.setPixelRatio(ratioLimit);renderer.setSize(w,h,false);
    }
    frames.invalidate();camera.updateProjectionMatrix();change();
  }
  // Throttle streaming work during continuous input; rendering uses one quality level.
  controls.addEventListener('start',()=>{
    clearTimeout(settleTimer);
    if(manipulating)return;
    manipulating=true;root.classList.add('manipulating');landmarks?.motion(true);env.motion(true);
  });
  controls.addEventListener('end',()=>{
    clearTimeout(settleTimer);
    settleTimer=setTimeout(()=>{
      manipulating=false;root.classList.remove('manipulating');landmarks?.motion(false);env.motion(false);
      if(!active())return;
      scheduleDetails();requestFrame();
    },360);
  });
  // Searched places open with the place itself in view: the extent follows its size and the
  // orbit turns/tilts away from neighbours and tree crowns that would hide it (orbit-focus.js).
  let treeCrowns=null,landmarkBoxes=null,refocus=null;
  const occluders=()=>{
    treeCrowns??=[...pku.info.trees,...thu.info.trees,...(environmentData.extraTrees||[]),...(environmentData.streetTrees||[]),...(environmentData.avenueTrees||[])]
      .map(([,x,z,s])=>{const g=terrain.height(x,z);return [x,z,g+8.3*s,g+2.6*s,3.4*s];});
    landmarkBoxes??=REGISTRY.flatMap(spec=>spec.replaces.map(id=>byId.get(id)).filter(Boolean).map(m=>({id:m.id,bounds:m.bounds})));
    return {boxes:landmarkBoxes,trees:treeCrowns};
  };
  // Path-facing front doors of ordinary buildings (tools/detail/fronts.mjs), fetched on the first search.
  let fronts=null,frontsRequest=null;
  function buildingFront(id){
    if(fronts)return fronts[id]||null;
    frontsRequest??=fetchRetry('data/building-fronts.json').then(data=>{
      fronts=data;
      // A place opened before the doors arrived is framed again, unless the camera moved since.
      if(refocus && selected===refocus.id && refocus.view?.equals(camera.position) && camera.zoom===refocus.zoom)focus(refocus.id);
    },()=>{fronts={};});
    return undefined;
  }
  // Portrait phones (critique 9 #1): a deep hall's frame is closed in on its front until the roof and
  // what lies beyond it are at most a quarter of the frame. Landmarks opt in with view.roof (their
  // frames are hand-tuned); other single buildings when their own roof would pass a fifth of it, unless
  // the view had to climb over a neighbour (closer in, the front left in view is a bare window grid).
  function roofCap(preferred,single,pitch){
    if(!single || view.clientWidth>=view.clientHeight)return {};
    if(preferred)return preferred.roof?{roof:preferred.roof,over:0,...(preferred.near?{least:preferred.near}:{})}:{};
    return pitch<=FRONT_PITCH+1?{roof:.25,over:.2}:{};
  }
  function focus(id){
    if(id==='thu/avenue'){campusView('avenue');return;}
    const p=places.get(id),members=p?.bounds?p.members.map(i=>byId.get(i)).filter(Boolean):null;
    // A group (a row of halls, a dormitory quarter) is framed as one box over its members.
    const m=byId.get(id) || (members?{bounds:p.bounds}:null);
    if(!p)return;
    setSelected(id);refocus=null;clearCut();
    const spec=REGISTRY.find(r=>r.place===id && r.at);
    let center,box;
    if(m){box=m.bounds;center=members?new T.Vector3((box[0]+box[3])/2,box[1],(box[2]+box[5])/2):new T.Vector3(...m.origin);}
    else if(spec){
      const [x,z]=spec.at,g=terrain.height(x,z),r=spec.radius;
      center=new T.Vector3(x,g+1,z);box=[x-r*.7,g,z-r*.7,x+r*.7,g+Math.max(3,Math.min(10,r*.6)),z+r*.7];
    }else{center=pins.anchor(p);box=[center.x-3,center.y-.5,center.z-3,center.x+3,center.y+3,center.z+3];}
    // Portrait phones: let a wide footprint overflow the sides rather than shrink to a strip.
    // At most ≈1.6× the desktop extent (critique 4: 紫荆 opened at 1207 vs 467).
    const aspect=Math.max(.95,view.clientWidth/view.clientHeight);
    const w=Math.hypot(box[3]-box[0],box[5]-box[2]),h=box[4]-box[1];
    // Small objects (gates, pavilions, a sundial) still open close enough to fill a sensible
    // part of the screen, with a little of their surroundings.
    let extent=Math.max(22,1.24*w/aspect,1.2*(w*.48+h*.85));
    if(!m && !spec)extent=id==='relation/21716245'?320:135;
    // Landmarks open on their front (gates from the street side), see landmarks/index.js `view`;
    // other buildings on their path-facing door (data/building-fronts.json).
    // A landmark's `phone` view replaces fields on portrait screens (a narrow frame cannot hold what a
    // wide one does: 东门 and its subway exit).
    let preferred=landmarkView(id) || (members?.length?landmarkView(members[0].id):null);
    if(preferred?.phone && view.clientWidth<view.clientHeight)preferred={...preferred,...preferred.phone};
    const door=!preferred && m && !members?buildingFront(id):null;
    // Without either, buildings open from the south: most campus buildings face south.
    let azimuth=preferred?preferred.azimuth:door?door[2]:m || spec?0:deg(controls.getAzimuthalAngle()),pitch=preferred?preferred.tilt:m || spec?FRONT_PITCH:Math.min(45,90-deg(controls.getPolarAngle()));
    let entrance=preferred?.look || preferred?.front || (door?door.slice(0,2):null);
    // Rebuilt landmarks are often taller than the voxel box they replace (gates with roofs).
    if(preferred)extent=Math.max(extent,30);
    if(preferred?.extent)extent=preferred.extent;
    let target=center;
    if((m || spec) && !pixelStyle){
      const meshes=[architecture?.surfaces(),thuArchitecture?.surfaces()].filter(Boolean);
      // A deep link focuses before the overview meshes (or the doors) have arrived: choose again
      // (before the first frame is drawn) once they have, unless the camera was moved in between.
      refocus=meshes.length<2 || door===undefined?{id}:null;
      const field=heightField({meshes,...occluders()},(box[0]+box[3])/2,(box[2]+box[5])/2,Math.min(260,Math.max(90,extent*1.6)),new Set([id,...(members||[]).map(r=>r.id)]));
      const known=!!(preferred || door);
      if(!known && m){
        // No known front: the longer side that faces the most open ground (a street, a lawn), south first.
        const long=box[3]-box[0]>=box[5]-box[2]?[0,180]:[-90,90];
        azimuth=long.map(a=>[a,occlusion(field,box,a,pitch,false)+(a===0 || a===-90?0:.04)]).sort((x,y)=>x[1]-y[1])[0][0];
      }
      // A known front turns only a little and is never given up for a tree (crowns in the way are
      // cut below); other buildings may turn all the way round. Pitch stays at most 35° so facades read.
      // A landmark's front below the controls' floor is a hand-tuned forecourt view: kept as it is
      // (a neighbour's eave in its lower corner is what the photos show too).
      const low=preferred?.tilt<FOCUS_MIN_PITCH;
      const best=low?{azimuth,pitch:Math.max(FOCUS_LOW_PITCH,pitch)}:clearView(field,box,azimuth,clamp(pitch,FOCUS_MIN_PITCH,FOCUS_MAX_PITCH),
        {turn:true,maxPitch:FOCUS_MAX_PITCH,turnLimit:preferred?30:known?45:90,trees:!known,entrance});
      // Turned away from a known door: frame the side now facing the camera instead.
      if(Math.abs(best.azimuth-azimuth)>20)entrance=null;
      azimuth=best.azimuth;pitch=best.pitch;
      const band=freeBand(),frame=frontFrame(box,azimuth,pitch,{entrance,aspect:view.clientWidth/view.clientHeight,
        free:band.free,shift:(band.bottom-band.top)/2/band.height,extent:preferred?.extent||0,least:preferred?30:22,low:preferred?.low,
        wall:preferred?.wall,...(roofCap(preferred,m && !members,pitch))});
      if(window.__orbit)window.__orbit.focus={id,azimuth,pitch,...frame};
      extent=frame.extent;target=new T.Vector3(...frame.target);
      const pin=preferred?.look?preferred.front:frame.entrance;
      layerState.focusPin=preferred?.front?{id,pt:new T.Vector3(pin[0],box[4]+1.3,pin[1])}:null;
      // Crowns between the entrance and the camera are left out while the view stays on it; trees
      // beside the door (they frame every photo) stay.
      const withTrees=occlusion(field,box,azimuth,pitch,true,frame.entrance);
      // A low forecourt frame looks through every crown on its axis (六教: the lower 40 % was trees).
      // A landmark's front is also cleared of single tall trees far off (over 12 m), whose bare winter
      // twigs reach above the crown heights the test knows; low planting there stays.
      const hidden=low || withTrees-occlusion(field,box,azimuth,pitch,false,frame.entrance)>.05;
      if(hidden || preferred){
        const a=rad(azimuth);
        // Low frames clear the whole width of the frame's foreground, but nothing behind the front.
        treeCut={id,x:frame.entrance[0],z:frame.entrance[1],dx:Math.sin(a),dz:Math.cos(a),
          r:low?clamp(.45*frame.extent*view.clientWidth/view.clientHeight,4,40):clamp(.3*frame.width,4,14),
          tx:frame.target[0],tz:frame.target[2],tan:Math.tan(rad(pitch)),...(low?{back:6}:hidden?{}:{back:-12}),length:hidden?clamp((low?20:16)/Math.tan(rad(pitch)),25,low?80:60):0};
        trees.cut(treeCut);
      }
    }
    setView(target,azimuth,pitch,extent,Math.min(FOCUS_MIN_PITCH,pitch));
    if(refocus){refocus.view=camera.position.clone();refocus.zoom=camera.zoom;}
  }
  // What the opening view must hold: both campuses' main grounds, gate to gate. The quarters outside
  // the walls (畅春园 and 承泽园 in the west, the housing beyond 荷清路 in the north-east) may run past
  // the edge, so the grounds themselves open as large as the screen allows (X13).
  const OVERVIEW_HULL=[[50,-700],[-620,-420],[-700,40],[-380,745],[390,745],[640,600],[640,-470],[260,-690],
    [1496,-2444],[763,-2118],[466,-1361],[466,-656],[900,-60],[2223,37],[2330,-1000],[2250,-2300]];
  // Each campus's modelled buildings (convex hull of the catalog boxes, simplified to ~30 m), used to
  // frame the handheld views: 燕园 with 畅春园 and 蔚秀园 to the west (承泽园's houses beyond 800 m
  // are left out), the Tsinghua campus from 西门 to 东门.
  const PKU_HULL=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]];
  const THU_HULL=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]];
  // Phones and tablets (portrait, or a landscape phone's short screen) frame the campus hull itself;
  // desktop windows keep the hand-tuned campus views.
  const handheld=()=>view.clientWidth<view.clientHeight || view.clientHeight<600;
  // The header, the search bar and the credit line float over the map: the free band between them.
  function freeBand(){
    const vr=view.getBoundingClientRect();let top=0,bottom=0;
    for(const e of root.querySelectorAll('.brand,.view-switch,.header-actions,.location,.map-credit')){
      const r=e.getBoundingClientRect();if(!r.height || r.bottom<vr.top || r.top>vr.bottom)continue;
      // The search field under the brand (landscape, desktop) only covers a corner: the campuses may pass it,
      // except on a short landscape phone, where it spans half the width.
      if((r.top+r.bottom)/2-vr.top<vr.height/2){if(!e.matches('.location') || (handheld() && r.width>.35*vr.width))top=Math.max(top,r.bottom-vr.top);}
      else bottom=Math.max(bottom,vr.bottom-r.top);
    }
    // The selected place's card covers the bottom of a phone (critique 30 #1: 南门 opened behind it,
    // 东门's pylons on its edge): where it spans most of the width, the free band ends at its top
    // (layout box, without the entry slide; a little air above it). A desktop or landscape card sits
    // in a corner the frame may pass.
    if(!card.hidden){
      const r=card.getBoundingClientRect(),slide=parseFloat(getComputedStyle(card).translate.split(' ')[1])||0;
      if(r.height && r.width>.5*vr.width)bottom=Math.max(bottom,vr.bottom-(r.top-slide)+10);
    }
    return {height:vr.height,top,bottom,free:clamp((vr.height-top-bottom)/vr.height,.45,1)};
  }
  // Try a range of headings and keep the tightest frame of the hull; turning away from the preferred
  // heading costs a little. side = width margin factor, cost = penalty per degree off `prefer`.
  function frameHull(hull,{pitch,from,to,prefer,side,cost:turnCost,depth=1.06}){
    const aspect=view.clientWidth/view.clientHeight,t=rad(pitch);let best=null;
    const {height,top,bottom,free}=freeBand();
    for(let a=from;a<=to;a+=5){
      const r=rad(a),d=[Math.sin(r)*Math.cos(t),Math.sin(t),Math.cos(r)*Math.cos(t)],xs=[Math.cos(r),-Math.sin(r)];
      // Screen axes of an orthographic camera at heading a, pitch t: right = (cos a,0,-sin a), up = d × right.
      const up=[d[1]*-Math.sin(r),d[2]*Math.cos(r)-d[0]*-Math.sin(r),-d[1]*Math.cos(r)];
      let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
      for(const [x,z] of hull){
        const sx=x*xs[0]+z*xs[1],sy=x*up[0]+z*up[2];
        x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy);
      }
      const extent=Math.max((y1-y0)*depth/free,(x1-x0)*side/aspect),cost=extent*(1+turnCost*Math.abs(a-prefer));
      if(!best || cost<best.cost)best={a,cost,extent,cx:(x0+x1)/2,cy:(y0+y1)/2,xs,up};
    }
    // The ground point under the frame centre: solve x·right = cx, x·up = cy on y = 0.
    // Centre the hull in the free band (the view centre sits above it when the header is taller).
    const {xs,up,cx}=best,cy=best.cy+(top-bottom)/2/height*best.extent,det=xs[0]*up[2]-xs[1]*up[0];
    const target=new T.Vector3((cx*up[2]-xs[1]*cy)/det,0,(xs[0]*cy-cx*up[0])/det);
    setView(target,best.a,pitch,best.extent);
  }
  function fit(){
    setSelected('');
    // Phones and tablets: about -40° stands the PKU→THU diagonal up a portrait screen. The grounds
    // may touch its sides: the width is the limit there.
    if(handheld()){
      frameHull(OVERVIEW_HULL,{pitch:59,from:-60,to:50,prefer:0,side:.96,cost:.001,depth:1.03});
      return;
    }
    // Desktop: a 50° tilt shows the buildings' fronts and lets the two campuses fill the height nearer
    // to north-up than the old 59° did (heading 20° for 30°): PKU lower left, Tsinghua upper right,
    // as on every map.
    frameHull(OVERVIEW_HULL,{pitch:50,from:-40,to:50,prefer:0,side:1.04,cost:.002,depth:1.03});
  }
  function restore(){
    const q=new URLSearchParams(location.hash.slice(1)),id=aliases[q.get('place')] || q.get('place');
    const pinned=qualityOverride(location.hash);
    if(pinned){setQualityTier(pinned,'override');quality.source='override';}
    if(q.get('detail')==='lean' || q.get('detail')==='full')setQualityLean(q.get('detail')==='lean');
    env.restore(q);
    const at=q.get('at')?.split(',').map(Number),orbit=q.get('orbit')?.split(',').map(Number);
    if(at?.length===3 && orbit?.length===3 && [...at,...orbit].every(Number.isFinite) && orbit[2]>0){
      setSelected(places.has(id)?id:'');
      setView(new T.Vector3(clamp(at[0],thu.info.bounds[0],thu.info.bounds[2]),clamp(at[1],-10,100),clamp(at[2],thu.info.bounds[1],thu.info.bounds[3])),orbit[0],orbit[1],orbit[2],clamp(orbit[1],FOCUS_LOW_PITCH,20));return;
    }
    if(q.get('view')==='avenue'){campusView('avenue');return;}
    if(q.get('view')==='thu'){campusView('thu');return;}
    if(q.get('view')==='pku'){campusView('pku');return;}
    if(q.get('view')==='all'){fit();return;}
    if(places.has(id)){focus(id);return;}
    fit();
  }
  function campusView(which){
    setSelected('');
    if(which==='all'){fit();return;}
    if(which==='avenue'){setView(new T.Vector3(575,0,-950),0,64,Math.max(3470,850*view.clientHeight/view.clientWidth));return;}
    if(handheld()){
      // A campus fills the band between the header and the search bar, turned at most ~25° off north.
      // A portrait screen is width-bound for either campus, so the frame lets the outermost corners
      // (燕园's 畅春园 houses, the Tsinghua hull's east tip) run a little past the sides rather than
      // leave the upper third of the screen to empty ground (critique 36 #6). Desktop is unchanged.
      const portrait=view.clientWidth<view.clientHeight;
      if(which==='thu')frameHull(THU_HULL,{pitch:55,from:-25,to:25,prefer:10,side:portrait?.92:1.06,cost:.002});
      // 燕园 is wider than deep; turned ~20° its west→east diagonal fits a portrait screen best.
      else frameHull(PKU_HULL,{pitch:portrait?60:55,from:-10,to:40,prefer:20,side:portrait?.8:1.1,cost:.002});
      return;
    }
    if(which==='thu')setView(new T.Vector3(1460,0,-1110),12,55,Math.max(2170,2800*view.clientHeight/view.clientWidth));
    else setView(new T.Vector3(-130,0,0),38,53,Math.max(1680,2540*view.clientHeight/view.clientWidth));
  }
  el('campus-view').onchange=e=>{campusView(e.target.value);e.target.value='';};
  pku.onChange(refresh);thu.onChange(refresh);scene.add(pku.mesh,thu.mesh);
  let loaded=0;
  function overviewReady(){
    loaded++;
    progress?.(loaded===2?96:85,loaded===2?'正在绘制首帧':'正在组装校园建筑');
    if(loaded===2){
      env.invalidate();ready=true;
      if(refocus && selected===refocus.id && refocus.view?.equals(camera.position) && camera.zoom===refocus.zoom)focus(refocus.id);
    }
    scheduleDetails();refresh();
  }
  architecture=createArchitecture(architectureGroup,pkuOverview,refresh,overviewReady,unavailable,pku.thematic,'art/3d/',active,id=>places.get(id)?.name);
  thuArchitecture=createArchitecture(architectureGroup,thuOverview,refresh,overviewReady,unavailable,thu.thematic,'art/tsinghua/',active,id=>places.get(id)?.name);
  // The map draws the two campuses only: catalog models outside both (`outside`, the former
  // edge-fill blocks; tools/detail/campus_extent.py) are never streamed and are cut from the overview.
  for(const [a,c] of [[architecture,catalog],[thuArchitecture,thuCatalog]])for(const m of c.models)if(m.outside)a.replace(m.id,true);
  landmarks=createLandmarks(architectureGroup,[{campus:'pku',models:catalog.models,architecture},{campus:'thu',models:thuCatalog.models,architecture:thuArchitecture}],terrain.height,refresh,()=>env.recast());
  // Before the opening screen has gone the landmarks simply take their places; later they fade in.
  looksRequest.then(looks=>looks && landmarks.adopt?.(looks,()=>Boolean(canvas.dataset.ready) && !document.documentElement.classList.contains('launching')));
  streetLife=createStreetLife(scene,[{campus:'pku',architecture},{campus:'thu',architecture:thuArchitecture}],terrain.height,refresh);
  if(new URLSearchParams(location.hash.slice(1)).get('debug')==='1')window.__iso={architecture,thuArchitecture,landmarks,streetLife,scene,camera,terrain:terrain.height,catalogs:[catalog,thuCatalog]};
  surface=createSurfaces(scene,pku,refresh,terrain.height,surfaceData,thu.thematic);
  const regionalRequest=loadRegionalStreets();
  regionalRoads=createRegionalStreets(scene,thu,regionalRequest,refresh);
  createCityStreets(surface.roads,terrain.height,thu.info.bounds,thu,loadCityStreets(),refresh,()=>env.recast());
  Promise.allSettled([surfaceData.heavy,regionalRequest,trees.loaded]).then(refinementsAllowed);
  // Then the appearance atlases of the campuses in view, before paving,
  // pavement, trees and lamps. The camera is placed by resume(), which follows mountOrbit.
  let placed;const cameraPlaced=new Promise(resolve=>{placed=resolve;});
  Promise.all([critical,cameraPlaced]).then(()=>{
    const appearance=[architecture,thuArchitecture].filter(a=>a.inView(camera)).map(a=>a.requestAppearance());
    return Promise.allSettled(appearance);
  }).then(secondaryLoaded);
  progress?.(74,'正在组装校园建筑');
  // Compile the first frame's shaders while the overview meshes download and decode
  // (KHR_parallel_shader_compile where available). The captures render into a target, so compile for one.
  {
    const target=new T.WebGLRenderTarget(1,1);
    renderer.setRenderTarget(target);
    renderer.compileAsync(scene,camera).catch(()=>{}).finally(()=>target.dispose());
    renderer.setRenderTarget(null);
  }
  const zoneLegend=el('zone-legend'),zoneList=el('zone-list');
  const zonePins=[[pku,surface.data.districts],[thu,thu.info.districts]].flatMap(([region,districts])=>districts.map((d,i)=>{
    const rgb=[1,3,5].map(k=>parseInt(d.color.slice(k,k+2),16)/255);
    region.thematic.zoneColors.value[i].set(...rgb);
    const button=document.createElement('button');button.type='button';button.textContent=d.name;button.style.setProperty('--zone',d.color);
    zoneList.append(button);button.setAttribute('aria-pressed','false');
    button.onclick=()=>{
      zoneList.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      pku.set('activeZone',-1);thu.set('activeZone',-1);region.set('activeZone',i+1);
      setSelected('');
      const [w,n,e,s]=d.bounds, target=new T.Vector3((w+e)/2,terrain.height(...d.center),(n+s)/2);
      setView(target,0,64,Math.max((e-w)*view.clientHeight/view.clientWidth,s-n)*1.28+35);
    };
    return {name:d.name,pt:new T.Vector3(d.center[0],terrain.height(...d.center)+2,d.center[1])};
  }));
  function allZones(){
    terrain.set('activeZone',0);zoneList.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));fit();
  }
  el('drive-arrows').onchange=e=>{surface.guide.visible=e.target.checked;regionalRoads.guide.visible=e.target.checked;refresh();};
  el('zone-all').onclick=allZones;
  el('districts').onchange=e=>{
    const active=e.target.checked;zoneLegend.hidden=!active;terrain.set('districtView',active);
    layerState.zones=active?zonePins:null;if(active)allZones();compare();refresh();
  };
  const oldGeometry=new T.BufferGeometry(),oldPoints=[];
  for(const [x,z] of historic.points)oldPoints.push(x,terrain.height(x,z)+.15,z);
  oldGeometry.setAttribute('position',new T.Float32BufferAttribute(oldPoints,3));
  const oldTrees=new T.Points(oldGeometry,new T.ShaderMaterial({
    depthTest:false,depthWrite:false,vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=9.;}`,
    fragmentShader:`void main(){float r=length(gl_PointCoord-.5);if(r>.48 || r<.22)discard;gl_FragColor=vec4(.54,.22,.13,1.);}`
  }));oldTrees.visible=false;oldTrees.renderOrder=3;scene.add(oldTrees);
  new ResizeObserver(()=>{measure();resize();}).observe(view);
  onQualityChange(()=>{resize();scheduleDetails();refresh();});

  function turn(delta,tilt=0){
    setView(controls.target.clone(),deg(controls.getAzimuthalAngle())+delta,90-deg(controls.getPolarAngle())+tilt,span(),90-deg(controls.maxPolarAngle));
  }
  function zoomBy(f){
    camera.zoom=clamp(camera.zoom*f,controls.minZoom,controls.maxZoom);
    camera.updateProjectionMatrix();controls.update();change();
  }
  place.onchange=()=>{const id=place.value;if(el('find-place').value){el('find-place').value='';filter();}id?focus(id):fit();};
  el('fit').onclick=fit;el('north').onclick=()=>turn(-deg(controls.getAzimuthalAngle()));
  el('plus').onclick=()=>zoomBy(1.35);el('minus').onclick=()=>zoomBy(1/1.35);
  el('turn-left').onclick=()=>turn(-45);el('turn-right').onclick=()=>turn(45);
  const layers=el('map-layers'),layerButton=el('layers-button');
  let appearanceRequest;
  function panel(open){
    showGlassPanel(layers,layerButton,open);
    if(!open)return;
    const p=places.get(selected),sources=el('place-evidence');sources.replaceChildren();
    if(!p?.source)return;
    appearanceRequest ??= fetch('data/appearance-references.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).catch(()=>{appearanceRequest=null;return {};});
    appearanceRequest.then(records=>{
      const item=records[p.id];
      if(!item || selected!==p.id || layers.hidden || !sources.isConnected)return;
      const paragraph=document.createElement('p');paragraph.textContent=item.note+' ';
      if(item.url){const a=document.createElement('a');a.href=item.url;a.target='_blank';a.rel='noreferrer';a.textContent='复核资料';paragraph.append(a);}
      sources.querySelector('[data-appearance]')?.remove();paragraph.dataset.appearance='';sources.append(paragraph);
    });
    sources.append(document.createTextNode(p.name+(p.heightNote?' · '+p.heightNote:'')+'。'+(p.formNote||'')+' '));
    for(const [url,title] of [[p.source,'位置来源'],[p.guide,p.heightNote?'标高依据':'校方导览'],[p.formSource,'立面资料']]){
      if(!url || !/^https?:/.test(url))continue;
      const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noreferrer';a.textContent=title;sources.append(a,' ');
    }
  }
  layerButton.onclick=()=>panel(layerButton.getAttribute('aria-expanded')!=='true');
  root.addEventListener('pointerdown',e=>{if(!layers.hidden && !layers.contains(e.target) && !layerButton.contains(e.target) && !(persistentMapPanel() && e.target.closest('#orbit-canvas,#pins')) && !e.target.closest('.zoom,.orientation'))panel(false);});
  layerButton.addEventListener('keydown',e=>{if(e.key==='Escape')panel(false);});
  layers.addEventListener('keydown',e=>{if(e.key==='Escape'){panel(false);layerButton.focus();}});
  function compare(){
    const mode=Number(el('basemap').value),model=mode===0,solid=model && !layerState.contours;
    el('terrain-note').hidden=!layerState.contours;
    layerState.flat=!solid;env.physical(solid&&!el('districts').checked&&!layers.querySelector('[data-layer=canopyHeights]').checked&&!layers.querySelector('[data-layer=compareWater]').checked);
    terrain.set('baseline',mode);architectureGroup.visible=solid;
    const showRoads=layers.querySelector('[data-layer=roads]').checked;
    surface.roads.visible=model && showRoads;regionalRoads.roads.visible=solid && showRoads;
    surface.sports.visible=model;regionalRoads.sports.visible=solid;
    trees.group.visible=solid && el('trees').checked;
    el('trees').disabled=!solid;el('outline-control').hidden=model;
    el('baseline-credit').hidden=model;
    el('raster-credit').hidden=model;
    el('raster-credit').textContent=mode===2?'SinoLC-1 · 武汉大学':'Contains modified Copernicus Sentinel data 2026';
    if(mode===3)el('baseline-credit').textContent='Sentinel-2 · 2026-09-23 · 20 米。绿为植被，蓝为水，褐为非植被地表，灰为其他类别。';
    if(mode===1)el('baseline-credit').textContent='Sentinel-2 · 2026-09-23 · 10 米真彩。蓝线为地图水岸，黄线为道路边缘。';
    if(mode===2)el('baseline-credit').textContent='武汉大学 SinoLC-1 · 北京地区分类 · 1 米。深绿为树木，浅绿为草灌，蓝为水，砖红为道路，灰为人工建成地表。';
    refresh();
  }
  el('source-photo').addEventListener('click',()=>{
    const {x,z}=controls.target,r=Math.max(55,Math.min(650,span()*.54));
    const bbox=[116.304+(x-r)/85403.82,39.992-(z+r)/111034.48,116.304+(x+r)/85403.82,39.992-(z-r)/111034.48];
    const params=new URLSearchParams({bbox:bbox.join(','),bboxSR:'4326',imageSR:'4326',size:'1482,1140',format:'jpg',f:'image'});
    el('source-photo').href='https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?'+params;
  });
  el('imagery-link').addEventListener('click',()=>{
    const {x,z}=controls.target;
    const url=new URL('https://www.arcgis.com/apps/mapviewer/index.html');
    url.search=new URLSearchParams({basemap:'satellite',center:[116.304+x/85403.82,39.992-z/111034.48].map(n=>n.toFixed(6)).join(','),level:'18'});
    el('imagery-link').href=url.href;
  });
  el('basemap').onchange=compare;
  el('outlines').onchange=e=>{terrain.set('outlines',e.target.checked);refresh();};
  el('trees').onchange=compare;
  el('name-density').onchange=e=>{layerState.density=e.target.value;refresh();};
  el('history-trees').onchange=e=>{oldTrees.visible=e.target.checked;el('history-legend').hidden=!oldTrees.visible;refresh();};
  el('coordinates').onchange=e=>{layerState.coordinates=e.target.checked;el('ground-readout').hidden=!e.target.checked;el('map-centre').hidden=!e.target.checked;refresh();};
  el('laser-points').onchange=e=>{layerState.laser=e.target.checked;refresh();};
  for(const box of layers.querySelectorAll('[data-layer]'))box.onchange=()=>{
    const key=box.dataset.layer;terrain.set(key,box.checked);
    if(key==='roads'){surface.roads.visible=box.checked && Number(el('basemap').value)===0;regionalRoads.roads.visible=surface.roads.visible && !layerState.contours;}
    if(key==='contours'){layerState.contours=box.checked;el('height-legend').hidden=!box.checked;compare();}
    if(key==='canopyHeights'||key==='compareWater')compare();
    if(key==='canopyHeights')el('canopy-legend').hidden=!box.checked;
    if(key==='compareWater')el('water-legend').hidden=!box.checked;
    refresh();
  };
  el('contour-step').onchange=e=>{
    layerState.interval=Number(e.target.value);terrain.set('interval',layerState.interval);
    layers.querySelector('[data-layer=contours]').checked=true;terrain.set('contours',true);layerState.contours=true;el('height-legend').hidden=false;compare();refresh();
  };
  const search=el('find-place');
  const allOptions=[...place.options].filter(o=>o.value);
  // Ranked per name/alias (exact, prefix, substring), landmarks and PKU first: see campus-place-aliases.js.
  const optionFor=new Map(allOptions.map(o=>[o.value,o]));
  const isLandmark=id=>!!REGISTRY.find(r=>r.place===id || r.replaces.includes(id) || r.clip?.model===id) ||
    !!places.get(id)?.members?.some(m=>REGISTRY.some(r=>r.replaces.includes(m)));
  const searchPlaces=createPlaceSearch(allOptions.map(o=>places.get(o.value)||{id:o.value,name:o.textContent}),
    {landmark:isLandmark,featured:p=>featured.has(p.id) || !!p.major,locate:p=>{const m=byId.get(p.id),a=m?m.origin:pins.anchor(p);return m?[a[0],a[2]]:[a.x,a.z];}});
  // The campus in view: inside the Tsinghua hull, else 燕园 (critique 7 #8: 图书馆 typed over PKU listed six Tsinghua libraries).
  const inHull=(hull,x,z)=>{let inside=false;for(let i=0,j=hull.length-1;i<hull.length;j=i++){const [xi,zi]=hull[i],[xj,zj]=hull[j];if((zi>z)!==(zj>z) && x<(xj-xi)*(z-zi)/(zj-zi)+xi)inside=!inside;}return inside;};
  // The overview shows both: 燕园's west side and Tsinghua's east side are on screen together.
  const onScreen=(x,z)=>{const p=new T.Vector3(x,0,z).project(camera);return Math.abs(p.x)<1 && Math.abs(p.y)<1;};
  const searchContext=()=>{const {x,z}=controls.target;if(onScreen(-450,150) && onScreen(2100,-1100))return {campus:null};return {campus:inHull(THU_HULL,x,z)?'thu':'pku',at:[x,z]};};
  const CAMPUS_TAG={thu:'清华',pku:'北大'};
  const compactSearch=matchMedia('(max-width:730px) and ((min-height:501px) or (orientation:portrait))');
  const matches=el('place-matches');
  const groupFor=new Map(allOptions.map(o=>[o,o.parentElement]));
  let listFiltered=false;
  function selectMatch(option){
    if(!option)return;
    search.value='';matches.hidden=true;
    filter();focus(option.value);search.blur();
    if(matches.contains(document.activeElement))view.focus({preventScroll:true});
  }
  function filter(){
    const term=search.value.trim().toLowerCase();
    const context=searchContext();
    const hits=term?searchPlaces(term,context).map(p=>optionFor.get(p.id)):allOptions;
    // An empty, focused field lists the recent places instead.
    const recent=term?[]:recentPlaces().map(id=>optionFor.get(id)).filter(Boolean);
    if(!matches.hidden)matches.hidden=!term && !recent.length;
    // The result list shows on every width (desktop showed none, only the reordered select).
    if((term || recent.length) && document.activeElement===search){
      matches.replaceChildren();
      // Rows sit under section headers (地标, 建筑, 清华建筑 …) instead of repeating the type on every
      // row; sections keep the order of their best-ranked hit, so the top hit stays first.
      const sections=new Map();
      if(!term)sections.set('最近',recent);
      for(const option of term?hits.slice(0,8):[]){
        const campus=places.get(option.value)?.campus==='thu'?'thu':'pku',group=groupFor.get(option).label;
        const label=campus===context.campus || group.includes(CAMPUS_TAG[campus])?group:group+' · '+CAMPUS_TAG[campus];
        if(!sections.has(label))sections.set(label,[]);
        sections.get(label).push(option);
      }
      for(const [label,options] of sections){
        const head=document.createElement('div');
        head.className='match-section';head.setAttribute('role','presentation');head.textContent=label;
        matches.append(head);
        for(const option of options){
          // A glyph, then the name (wrapping to a second line when long, never cut mid-name).
          const result=document.createElement('button');
          result.type='button';
          const glyph=document.createElement('i'),text=document.createElement('span'),name=document.createElement('b');
          glyph.className='match-glyph';glyph.setAttribute('aria-hidden','true');
          glyph.innerHTML=placeGlyph(option.textContent,groupFor.get(option).label);
          // 1号楼 stands in several quarters: say which.
          const p=places.get(option.value),quarter=quarterOf(p||{name:''})?.name;
          name.textContent=option.textContent+(quarter && !p.name.includes(quarter)?' · '+quarter:'');text.append(name);result.append(glyph,text);result.title=name.textContent;result.setAttribute('aria-label',name.textContent+'，'+label);
          result.onclick=()=>selectMatch(option);matches.append(result);
        }
      }
      if(term && !hits.length){
        const empty=document.createElement('p');empty.textContent='没有匹配的地点';matches.append(empty);
      }
      if(!compactSearch.matches){
        const pill=search.closest('.location');
        matches.style.top=pill.offsetTop+pill.offsetHeight+8+'px';matches.style.left=pill.offsetLeft+'px';
        matches.style.width=Math.max(pill.offsetWidth,340)+'px';
      }
      matches.hidden=false;
    }
    if(!compactSearch.matches || listFiltered){
      if(term || listFiltered){
        for(const group of groups.values())group.replaceChildren();
        for(const option of compactSearch.matches?allOptions:hits)groupFor.get(option).append(option);
      }
      listFiltered=!!term&&!compactSearch.matches;
      place.options[0].textContent=term&&!hits.length?'没有匹配的地点':'浏览校园';
      showOption(listFiltered?'':selected);
    }
    return hits[0];
  }
  function updateVisibleHeight(){
    if(compactSearch.matches && document.activeElement===search)root.style.setProperty('--visual-height',(window.visualViewport?.height||innerHeight)+'px');
  }
  window.visualViewport?.addEventListener('resize',updateVisibleHeight);
  search.onfocus=()=>{updateVisibleHeight();filter();};
  search.oninput=filter;
  search.onkeydown=e=>{
    if(e.isComposing)return;
    if(e.key==='Enter'){selectMatch(filter());e.preventDefault();}
    if(e.key==='ArrowDown' && !matches.hidden){e.preventDefault();matches.querySelector('button')?.focus();}
    if(e.key==='Escape'){matches.hidden=true;search.blur();}
  };
  const hideResults=e=>{if(!matches.contains(e.relatedTarget) && e.relatedTarget!==search)matches.hidden=true;};
  search.addEventListener('focusout',hideResults);matches.addEventListener('focusout',hideResults);
  matches.onkeydown=e=>{
    if(e.key==='Escape'){search.focus();matches.hidden=true;return;}
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const rows=[...matches.querySelectorAll('button')],i=rows.indexOf(e.target);
      (e.key==='ArrowDown'?rows[i+1]:(rows[i-1]||search))?.focus();
    }
  };
  compactSearch.addEventListener('change',()=>{matches.hidden=true;filter();});
  let tap=null;
  canvas.addEventListener('pointerdown',e=>{tap=e.isPrimary && e.button===0 && !e.shiftKey?[e.clientX,e.clientY]:null;});
  canvas.addEventListener('pointercancel',()=>tap=null);
  canvas.addEventListener('pointermove',e=>{if(tap && Math.hypot(tap[0]-e.clientX,tap[1]-e.clientY)>4)tap=null;});
  function pickAt(clientX,clientY){
    if(!ready || !architectureGroup.visible)return;
    const rect=canvas.getBoundingClientRect();
    pointer.set((clientX-rect.left)/rect.width*2-1,1-(clientY-rect.top)/rect.height*2);
    ray.setFromCamera(pointer,camera);const hit=[architecture.pick(ray),thuArchitecture.pick(ray),landmarks.pick(ray)].filter(Boolean).sort((a,b)=>a.distance-b.distance)[0];
    if(hit)focus(hit.id);
  }
  canvas.addEventListener('pointerup',e=>{
    if(tap)pickAt(e.clientX,e.clientY);
    tap=null;
  });
  const touchCamera=bindTouchCamera(canvas,{
    read:()=>({x:controls.target.x,z:controls.target.z,heading:deg(controls.getAzimuthalAngle()),pitch:90-deg(controls.getPolarAngle()),span:span()}),
    apply:next=>setView(new T.Vector3(next.x,controls.target.y,next.z),next.heading,next.pitch,next.span),
    limits:()=>({min:200/controls.maxZoom,max:200/controls.minZoom}),
    fixed:()=>pixelStyle,
    start:()=>controls.dispatchEvent({type:'start'}),
    end:()=>controls.dispatchEvent({type:'end'}),
    pick:pickAt,
  });
  window.addEventListener('keydown',e=>{
    if(!active() || e.target.closest?.('select,input,a,button') || e.ctrlKey || e.metaKey)return;
    switch(e.key){
      case 'ArrowLeft':turn(-10);break;case 'ArrowRight':turn(10);break;
      case 'ArrowUp':turn(0,5);break;case 'ArrowDown':turn(0,-5);break;
      case '+':case '=':zoomBy(1.25);break;case '-':zoomBy(.8);break;case 'Home':fit();break;
      default:return;
    }
    e.preventDefault();
  });
  // GPU memory pressure (weak phones, many tabs) or a GPU process restart loses the context.
  // Show a recoverable state, come back one quality tier lighter, and redraw everything once
  // the browser restores it; three.js re-uploads buffers and textures from their CPU copies.
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();context.lose();});
  canvas.addEventListener('webglcontextrestored',()=>context.restore());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)context.sleep();else context.wake();});
  if(reloaded)applyLayers(reloaded.layers);
  return {
    resume(linked){
      context.wake();
      const usePixels=new URLSearchParams(location.search).get('pixel')==='1';
      const openWeather=usePixels&&new URLSearchParams(location.search).get('panel')==='weather'&&(!initialized||linked);
      pixelStyle=usePixels;
      controls.enableRotate=!pixelStyle;
      root.classList.toggle('fixed-projection',pixelStyle);
      const modeLink=root.querySelector('nav [data-resume=orbit]');
      modeLink.toggleAttribute('data-camera-link',pixelStyle);
      for(const link of root.querySelectorAll('nav a')){
        if(link.dataset.resume===(pixelStyle?'pixel':'orbit'))link.setAttribute('aria-current','page');
        else link.removeAttribute('aria-current');
      }
      if(pixelStyle)setDragMode(false);
      else setDragMode(el('rotate-mode').getAttribute('aria-pressed')==='true');
      el('north').disabled=pixelStyle;
      if(pixelStyle)document.title='云上校园 · 等距模式';
      clearTimeout(releaseTimer);env.resume();measure();resize();
      const first=!initialized;
      if(first){setView(new T.Vector3(),40,34,320);initialized=true;linked=true;}
      if(linked)restore();
      if(first && reloaded?.cut?.id===selected){treeCut=reloaded.cut;trees.cut(treeCut);}
      placed();
      if(openWeather&&el('env-panel').hidden)el('env-button').click();
      save();scheduleDetails();refresh();
    },
    suspend(){
      // The capture is freed only if the view stays hidden: a hash navigation (a place link, Back)
      // suspends and resumes at once, and reallocating the MSAA capture then cost its first frame
      // 100–300 ms on a GPU short of memory.
      touchCamera.cancel();env.suspend();clearTimeout(releaseTimer);releaseTimer=setTimeout(()=>frames.release(),10000);waterPass.release();clearTimeout(settleTimer);manipulating=false;root.classList.remove('manipulating');landmarks?.motion(false);env.motion(false);
      clearTimeout(hashTimer);clearTimeout(detailTimer);detailTimer=0;
      cancelAnimationFrame(dirty);dirty=0;panel(false);
      if(el('env-button').getAttribute('aria-expanded')==='true')el('env-button').click();
    },
    flush:save
  };
}
