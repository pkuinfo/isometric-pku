import {bounds as cityBounds} from '../../art/environment/city-extent.json';
import {buildingAliases} from '../shared/campus-place-aliases.js';
import {createCloseMap} from './detail.js';
import {createRegionMap} from './pixel-region.js';
import {createModelViewer} from './model-viewer.js';

export function mountPixel(root,urlChanged,onFirstFrame,progress){
const active=()=>root.isConnected;
let previewFailed = false;
function firstPaint(ready){
  if (!ready) {
    previewFailed = true;
    if (!city.complete || city.naturalWidth) return;
  }
  onFirstFrame?.(ready);
  if (ready) onFirstFrame=null;
}
const closeMap=createCloseMap(root,firstPaint),regionMap=createRegionMap(root,firstPaint);
const atlas = {...window.CAMPUS, buildingAliases:buildingAliases(window.CAMPUS)};
const el = id => root.querySelector('#'+id);
const view = el('view'), scene = el('scene'), place = el('place'), mini = el('mini');
const city = el('city-background');
city.addEventListener('load',draw,{once:true});
city.addEventListener('error',()=>{if(previewFailed) firstPaint(false);},{once:true});
progress?.(82,'正在绘制等距底图');
const pointers = new Map();
const home = atlas.places[0];
let cx = home.x - 115, cy = home.y - 60, zoom = 0, selected = home.id;
let showNames = true, overview = false, humanMode = false, humanFoot;
const clamp = (n, low, high) => Math.min(high, Math.max(low, n));
const [west,north,east,south]=window.THU_PIXEL.bounds;
const mapWidth=east-west,mapHeight=south-north;
const fitScale = () => Math.min((view.clientWidth - 22) / mapWidth, (view.clientHeight - 40) / mapHeight, 1);
const detailScale = () => Math.max(fitScale(), Math.min(1.5, Math.max(.85, view.clientWidth / 1170)));

const important=window.THU_PIXEL.places.filter(p=>p.major && !atlas.buildingAliases[p.id] && !atlas.places.some(o=>o.id===p.id));
atlas.places=[...atlas.places,...important];
const markerButtons = atlas.places.map(p => {
  place.add(new Option(p.name, p.id));
  const button = document.createElement('button');
  button.className = 'marker';
  button.textContent = p.name;

  button.setAttribute('aria-label', '定位' + p.name);
  button.onclick = () => focusPlace(p);
  el('markers').append(button);
  return button;
});
const destinations=new Map(atlas.places.map(p=>[p.id,p]));
const additionalMarker=document.createElement('button');
additionalMarker.className='marker selected';
additionalMarker.hidden=true;
el('markers').append(additionalMarker);
additionalMarker.onclick=()=>focusPlace(destinations.get(selected));
const groups=new Map();
for (const building of [...window.PKU_BUILDINGS,...window.THU_PIXEL.places,...(atlas.landscapes || [])].sort((a,b)=>a.name.localeCompare(b.name,'zh-CN',{numeric:true}))) {
  if (destinations.has(building.id) || atlas.buildingAliases?.[building.id]) continue;
  destinations.set(building.id,building);
  if (!groups.has(building.district)) {
    const group=document.createElement('optgroup');
    group.label=building.district;
    place.append(group);groups.set(building.district,group);
  }
  groups.get(building.district).append(new Option(building.name,building.id));
}
let drawFrame=0;
function draw() {
  if (active() && !drawFrame) drawFrame=requestAnimationFrame(paintView);
}
function paintView() {
  drawFrame=0;if(!active())return;
  const w = view.clientWidth, h = view.clientHeight;
  const halfW = w / (2 * zoom), halfH = h / (2 * zoom);
  // At full extent keep the whole painting centred in the available margin.
  const margin = 42 / zoom;
  function bound(value, half, total) {
    return half >= total / 2 ? total / 2 : clamp(value, half - Math.min(margin,total/2-half), total - half + Math.min(margin,total/2-half));
  }
  cx = west+bound(cx-west,halfW,mapWidth);
  cy = north+bound(cy-north,halfH,mapHeight);
  const dx = Math.round(w / 2 - cx * zoom), dy = Math.round(h / 2 - cy * zoom);

  const a=3*Math.SQRT1_2,b=a/2;
  const [cityWest,cityNorth,cityEast]=cityBounds;
  const metres=(cityEast-cityWest)/(city.naturalWidth||1800);
  const tx=dx+(atlas.screenOrigin[0]+a*(cityWest-cityNorth))*zoom;
  const ty=dy+(atlas.screenOrigin[1]+b*(cityWest+cityNorth))*zoom;
  city.style.transform='matrix('+[a*metres*zoom,b*metres*zoom,-a*metres*zoom,b*metres*zoom,tx,ty]+')';city.style.visibility='visible';
  // The city basemap also covers linked positions outside both campus tile sets.
  if(onFirstFrame && city.naturalWidth) firstPaint(true);
  regionMap.draw(dx,dy,zoom,w,h);
  closeMap.draw(dx,dy,zoom,w,h);
  const destination=destinations.get(selected);
  el('inspect-model').hidden=!atlas.fineBounds?.[selected];
  el('human').setAttribute('aria-pressed',String(humanMode));
  el('scale').value = Math.round(zoom * 100) + '%';
  el('minus').disabled = zoom <= fitScale() + .00001;
  el('plus').disabled = zoom >= 14;
  const visible = [];
  additionalMarker.hidden=true;
  if (showNames && destination?.district) {
    const x=dx+destination.x*zoom,y=dy+(destination.y-6)*zoom;
    if (x>=0 && x<=w && y>=0 && y<=h) {
      additionalMarker.hidden=false;
      additionalMarker.textContent=destination.name;
      additionalMarker.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';
      visible.push([x,y,(destination.name.length*13+18)/2]);
    }
  }
  // Resolve overlapping labels in screen space, prioritising the chosen landmark.
  const order = atlas.places.map((p,i) => i).sort((a,b) => Number(atlas.places[b].id === selected) - Number(atlas.places[a].id === selected));
  const labelLimit=Math.max(2,Math.min(6,Math.round(w*h/170000)));
  for (const i of order) {
    const p = atlas.places[i], b = markerButtons[i];
    const framed=atlas.fineBounds?.[p.id];
    const x=dx+p.x*zoom,y=dy+(framed && p.id===selected && !humanMode ? framed[1]-1 : p.y-6)*zoom;
    const hw = (p.name.length * 13 + 18) / 2;
    const collides = visible.some(([ox,oy,ow]) => Math.abs(x-ox)<hw+ow+24 && Math.abs(y-oy)<52);
    b.hidden = !showNames || collides || visible.length>=labelLimit || x<hw || x>w-hw || y<75 || y>h-85;
    if (!b.hidden) {
      visible.push([x,y,hw]);
      b.style.transform='translate('+Math.round(x)+'px,'+Math.round(y)+'px) translate(-50%,-100%)';
    }
    b.classList.toggle('selected', p.id === selected);
  }
  const rect = mini.querySelector('i').style;
  const left=Math.max(west,cx-halfW),top=Math.max(north,cy-halfH);
  rect.left = 100*(left-west)/mapWidth+'%'; rect.top = 100*(top-north)/mapHeight+'%';
  rect.width = 100*(Math.min(east,cx+halfW)-left)/mapWidth+'%';
  rect.height = 100*(Math.min(south,cy+halfH)-top)/mapHeight+'%';
}
function saveDestination() {
  if(!active())return;
  const search=new URLSearchParams();
  if (selected) search.set('place',selected);
  if (humanMode && humanFoot) {
    search.set('view','human');
    search.set('foot',humanFoot.join(','));
  }
  else if (overview) search.set('view','all');
  if(!overview&&!humanMode&&!selected){
    const u=(cx-atlas.screenOrigin[0])/(3*.70710678),v=(cy-atlas.screenOrigin[1])/(3*.35355339);
    search.set('at',[(u+v)/2,0,(v-u)/2].map(n=>n.toFixed(1)).join(','));
    search.set('orbit',[45,30,Math.max(4,view.clientHeight/(3*zoom)).toFixed(1)].join(','));
  }
  const hash=search.toString();
  if (location.hash.slice(1)!==hash) history.replaceState(null,'',hash?'#'+hash:location.pathname+location.search);
  urlChanged?.();
}
function focusPlace(p) {
  stopZoomMotion();
  selected = p.id; place.value = p.id; overview = false;
  if (humanMode) { locatePerson(p.x,p.y); return; }
  const bounds=atlas.fineBounds?.[p.id];
  if (bounds) {
    const [x,y,w,h]=bounds;
    cx=x+w/2;cy=y+h/2;
    zoom=clamp(Math.min((view.clientWidth-52)/w,(view.clientHeight-110)/h),fitScale(),10);
  } else {
    cx=p.x;cy=p.y;zoom=Math.max(detailScale(),Math.min(zoom,3));
  }
  draw();saveDestination();
}
// Each campus's modelled buildings in world metres (+x east, +z south), as in the 3D view's
// handheld framing (src/orbit/orbit.js): 燕园 with 畅春园 and 蔚秀园, the Tsinghua campus.
const PKU_HULL=[[50,-700],[-800,-400],[-800,40],[-380,745],[390,745],[975,470],[1050,375],[830,-550],[260,-690]];
const THU_HULL=[[1496,-2444],[763,-2118],[466,-1361],[466,-656],[974,21],[1084,62],[2223,37],[2952,-2355],[2934,-2387]];
// Phones and tablets frame the campus itself between the header and the search bar; desktop
// windows keep the whole-map and fixed-scale campus views.
const handheld=()=>view.clientWidth<view.clientHeight || view.clientHeight<600;
function frameHull(hull) {
  const vr=view.getBoundingClientRect();let top=0,bottom=0;
  for (const e of root.querySelectorAll('.brand,.view-switch,.header-actions,.location,.map-credit')) {
    const r=e.getBoundingClientRect();if(!r.height || r.bottom<vr.top || r.top>vr.bottom)continue;
    // A search field beside the header covers a corner, unless it spans half a landscape phone.
    if ((r.top+r.bottom)/2-vr.top<vr.height/2) {if(!e.matches('.location') || r.width>.35*vr.width)top=Math.max(top,r.bottom-vr.top);}
    else bottom=Math.max(bottom,vr.bottom-r.top);
  }
  const [ox,oy]=atlas.screenOrigin,a=3*Math.SQRT1_2,b=a/2;
  const xs=hull.map(([x,z])=>ox+a*(x-z)),ys=hull.map(([x,z])=>oy+b*(x+z));
  // Roofs along the far edge rise up to ~25 m (65 px) above their footprints.
  const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys)-65,y1=Math.max(...ys);
  const free=Math.max(vr.height*.5,vr.height-top-bottom);
  zoom=clamp(Math.min(vr.width/((x1-x0)*1.08),free/((y1-y0)*1.06)),fitScale(),14);
  cx=(x0+x1)/2;cy=(y0+y1)/2-(top-bottom)/2/zoom;
}
function overviewFrame() {
  if (handheld()) frameHull([...PKU_HULL,...THU_HULL]);
  else {cx=(west+east)/2;cy=(north+south)/2;zoom=fitScale();}
}
function fit() {
  stopZoomMotion();
  humanMode=false;closeMap.clearPerson();selected = ''; place.value = ''; overview = true;
  overviewFrame(); draw();saveDestination();
}
let zoomMotion=0, targetZoom=0, anchorX=0, anchorY=0, lastTick=0;
function stopZoomMotion() {
  if (zoomMotion) cancelAnimationFrame(zoomMotion);
  zoomMotion=0;
}
function applyZoom(next,x,y) {
  cx += (x-view.clientWidth/2)*(1/zoom-1/next);
  cy += (y-view.clientHeight/2)*(1/zoom-1/next);
  zoom=next; overview=zoom<=fitScale()+.000001; draw();
}
function zoomAt(factor,x=view.clientWidth/2,y=view.clientHeight/2,animate=true) {
  if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stopZoomMotion();applyZoom(clamp(zoom*factor,fitScale(),14),x,y);return;
  }
  targetZoom=clamp((zoomMotion?targetZoom:zoom)*factor,fitScale(),14);
  anchorX=x;anchorY=y;
  if (zoomMotion) return;
  lastTick=performance.now();
  function tick(now) {
    const delta=Math.log(targetZoom/zoom);
    const portion=1-Math.exp(-Math.max(1,Math.min(64,now-lastTick))/40);
    lastTick=now;
    const done=Math.abs(delta)<.002;
    applyZoom(done?targetZoom:zoom*Math.exp(delta*portion),anchorX,anchorY);
    zoomMotion=done?0:requestAnimationFrame(tick);
  }
  zoomMotion=requestAnimationFrame(tick);
}
place.value = selected;
place.onchange = () => {
  const p = destinations.get(place.value);
  if (p) focusPlace(p); else fit();
};
function locatePerson(x,y) {
  // Bias the search toward the visible frontage of the selected building.
  const foot=closeMap.setPerson(x,y+18);
  if (!foot) return;
  humanFoot=foot;humanMode=true; overview=false; zoom=8; cx=foot[0];cy=foot[1]-10;draw();saveDestination();
}
el('human').onclick=() => {
  stopZoomMotion();
  if (humanMode) {
    humanMode=false;closeMap.clearPerson();
    const destination=destinations.get(selected);
    if (destination) focusPlace(destination);
    else {zoom=detailScale();draw();saveDestination();}
  }
  else locatePerson(cx,cy);
};
el('fit').onclick = fit;
function pixelCampus(key){
  if(key==='all'){fit();return;}
  const loc=key==='thu'?[1450,-1100]:[-130,0];
  const [ox,oy]=atlas.screenOrigin;
  cx=ox+3*.70710678*(loc[0]-loc[1]);cy=oy+3*.35355339*(loc[0]+loc[1]);
  selected='';place.value='';overview=false;humanMode=false;closeMap.clearPerson();
  if (handheld()) frameHull(key==='thu'?THU_HULL:PKU_HULL);
  else zoom=Math.max(fitScale(),Math.min(view.clientWidth/(key==='thu'?8300:5100),view.clientHeight/(key==='thu'?4600:3000)));
  draw();saveDestination();
}
el('pixel-campus').onchange=e=>{pixelCampus(e.target.value);e.target.value='';};
mini.style.aspectRatio=mapWidth+'/'+mapHeight;
el('plus').onclick = () => zoomAt(1.4);
el('minus').onclick = () => zoomAt(1/1.4);
el('labels').onclick = () => {
  showNames = !showNames;
  el('labels').setAttribute('aria-pressed',String(showNames)); draw();
};
el('info').onclick = () => el('details').showModal();
el('close').onclick = () => el('details').close();
mini.onclick = e => {
  stopZoomMotion();
  const r = mini.getBoundingClientRect();
  if (e.detail === 0) { fit(); return; }
  cx=west+(e.clientX-r.left)/r.width*mapWidth;
  cy=north+(e.clientY-r.top)/r.height*mapHeight;
  zoom = Math.max(zoom,detailScale()); overview = false; draw();
};
function position(e) {
  const r = view.getBoundingClientRect();
  return [e.clientX-r.left,e.clientY-r.top];
}
let settleGlass;
view.addEventListener('wheel',e => {
  if (e.target.closest('select, .zoom, #mini')) return;
  e.preventDefault();
  root.classList.add('manipulating');clearTimeout(settleGlass);
  settleGlass=setTimeout(()=>{if(!pointers.size)root.classList.remove('manipulating');},240);
  const units=e.deltaMode===1?16:e.deltaMode===2?view.clientHeight:1;
  zoomAt(Math.exp(-clamp(e.deltaY*units,-160,160)*.0026),...position(e));
},{passive:false});
view.onpointerdown = e => {
  if (e.button!==0 || e.target.closest('button,a,select,label,.location')) return;
  stopZoomMotion();
  view.focus({preventScroll:true});
  view.setPointerCapture(e.pointerId); pointers.set(e.pointerId,position(e));
  view.classList.add('dragging');root.classList.add('manipulating');
};
function gesture() {
  const [a,b] = pointers.values();
  if (!b) return {x:a[0],y:a[1],dist:0};
  return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,dist:Math.hypot(a[0]-b[0],a[1]-b[1])};
}
view.onpointermove = e => {
  if (!pointers.has(e.pointerId)) return;
  const prev=gesture(); pointers.set(e.pointerId,position(e)); const now=gesture();
  cx += (prev.x-now.x)/zoom; cy += (prev.y-now.y)/zoom; overview = false;
  if (now.dist>1 && prev.dist>1) zoomAt(now.dist/prev.dist,now.x,now.y,false);
  else draw();
};
view.onlostpointercapture = e => {
  pointers.delete(e.pointerId);
  if (!pointers.size){view.classList.remove('dragging');root.classList.remove('manipulating');}
};
window.addEventListener('keydown',e => {
  if (!active() || root.querySelector('dialog[open]') || e.target.closest?.('select,input,button,a,summary') || e.ctrlKey || e.metaKey || e.altKey) return;
  const delta = 65 / zoom;
  switch (e.key) {
    case 'ArrowLeft': cx -= delta; break;
    case 'ArrowRight': cx += delta; break;
    case 'ArrowUp': cy -= delta; break;
    case 'ArrowDown': cy += delta; break;
    case '+': case '=': zoomAt(1.4); break;
    case '-': zoomAt(1/1.4); break;
    case 'Home': fit(); break;
    default: return;
  }
  e.preventDefault(); draw();
});
new ResizeObserver(() => {
  if(!active())return;
  if (overview) overviewFrame(); else zoom=Math.max(zoom || detailScale(),fitScale());
  draw();
}).observe(view);
zoom=detailScale(); draw();

function openLinkedView() {
  const query = new URLSearchParams(location.hash.slice(1));
  if (query.get('view')==='all') {fit();return;}
  const destination = destinations.get(atlas.buildingAliases?.[query.get('place')] || query.get('place'));
  const foot=query.get('foot')?.split(',').map(Number);
  if (query.get('view')==='human' && foot?.length===2 && foot.every(Number.isFinite)) {
    selected=destination?.id || '';place.value=selected;
    locatePerson(foot[0],foot[1]-18);
    return;
  }
  if(!destination){
    if(query.get('view')==='thu' || query.get('view')==='pku'){pixelCampus(query.get('view'));return;}
    const at=query.get('at')?.split(',').map(Number),orbit=query.get('orbit')?.split(',').map(Number);
    if(at?.length===3 && orbit?.length===3 && [...at,...orbit].every(Number.isFinite)){
      const [ox,oy]=atlas.screenOrigin;cx=ox+3*.70710678*(at[0]-at[2]);cy=oy+3*.35355339*(at[0]+at[2])-2.598*at[1];
      zoom=clamp(view.clientHeight/(3*orbit[2]),fitScale(),14);selected='';place.value='';draw();
    }else if(!location.hash)fit();
    return;
  }
  humanMode = query.get('view') === 'human';
  if (!humanMode) closeMap.clearPerson();
  focusPlace(destination);
}
createModelViewer(el,atlas,()=>destinations.get(selected));
function destinationURL(environment){
  const u=(cx-atlas.screenOrigin[0])/(3*.70710678),v=(cy-atlas.screenOrigin[1])/(3*.35355339);
  const q=new URLSearchParams(location.search);
  q.set('at',[(u+v)/2,0,(v-u)/2].map(n=>n.toFixed(1)).join(','));
  q.set('orbit',[45,30,Math.max(4,view.clientHeight/(3*zoom))].join(','));
  if(selected)q.set('place',selected);
  return './index.html'+(environment?'?pixel=1&panel=weather':'')+'#'+q;
}
for(const [id,environment] of [['orbit-link',false],['pixel-environment',true]]){
  el(id).onclick=e=>{e.currentTarget.href=destinationURL(environment);};
}
return {flush:saveDestination,resume(restore){if(restore)openLinkedView();draw();},suspend(){clearTimeout(settleGlass);root.classList.remove('manipulating');stopZoomMotion();for(const dialog of root.querySelectorAll('dialog[open]'))dialog.close();}};
}
