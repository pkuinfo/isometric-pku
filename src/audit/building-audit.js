const svgNS = 'http://www.w3.org/2000/svg';
const make = (tag, text) => {
  const item = document.createElement(tag);
  if (text != null) item.textContent = text;
  return item;
};
const link = (text, url) => {
  const item = make('a', text);
  item.href = url;
  return item;
};
async function json(url) {
  const result = await fetch(url);
  if (!result.ok) throw Error(url);
  return result.json();
}
const cache=new Map();
function cached(key,load){
  if(!cache.has(key))cache.set(key,load().catch(error=>{cache.delete(key);throw error;}));
  return cache.get(key);
}
export function plansFor(thu){const url=thu?'art/tsinghua/plans.json':'data/building-plans.json';return cached(url,()=>json(url));}
export function diagram(r, plan) {
  const figure = make('figure');
  const points = [...plan.roof.flat(), ...plan.map.flat(), ...plan.upper.flat()];
  if (!points.length) return figure;
  const x = points.map(p => p[0]), z = points.map(p => p[1]);
  const midX = (Math.min(...x)+Math.max(...x))/2, midZ = (Math.min(...z)+Math.max(...z))/2;
  const span = Math.max(16, Math.max(...x)-Math.min(...x), Math.max(...z)-Math.min(...z))*1.22;
  const w = midX-span/2, n = midZ-span/2;
  const svg = document.createElementNS(svgNS,'svg');
  svg.setAttribute('viewBox',[w,n,span,span].join(' '));
  svg.setAttribute('role','img');svg.setAttribute('aria-label',r.name+' 北向上屋顶对照图');
  for (const [key,stroke,fill] of [['roof','#a45318','#d9a86c'],['upper','#973931','#bd6554'],['map','#076468','none']]) {
    const path = document.createElementNS(svgNS,'path');
    path.setAttribute('d',plan[key].map(ring=>'M'+ring.map(p=>p.join(',')).join('L')+'Z').join(''));
    path.setAttribute('fill',fill);path.setAttribute('fill-opacity','.65');
    path.setAttribute('fill-rule','evenodd');path.setAttribute('stroke',stroke);
    path.setAttribute('stroke-width','1.2');path.setAttribute('vector-effect','non-scaling-stroke');
    svg.append(path);
  }
  const caption = make('figcaption','北向上。青线为地图边界，橙色为模型投影，红色为超过模型最高点 80% 的部分。');
  const toggle = make('button','叠加卫星影像');
  let bg;
  toggle.onclick = () => {
    if (bg) { bg.remove(); bg=null;toggle.textContent='叠加卫星影像';return; }
    const bbox=[116.304+w/85403.82,39.992-(n+span)/111034.48,116.304+(w+span)/85403.82,39.992-n/111034.48];
    const url=new URL('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export');
    url.search=new URLSearchParams({bbox:bbox.join(','),bboxSR:'4326',imageSR:'3857',size:'640,640',format:'jpg',f:'image'});
    bg=document.createElementNS(svgNS,'image');
    for(const [k,v] of Object.entries({x:w,y:n,width:span,height:span,href:url.href}))bg.setAttribute(k,v);
    const image=bg;
    bg.addEventListener('error',()=>{if(bg!==image)return;image.remove();bg=null;toggle.textContent='影像加载失败，重新加载';});
    svg.prepend(bg);toggle.textContent='隐藏卫星影像';
  };
  figure.append(svg,toggle,caption,make('small','影像 © Esri、Vantor、Earthstar Geographics 及 GIS 社区。在线影像随提供方更新。'));
  return figure;
}
export function measurements(r,tsinghua) {
  const box=make('div'),dl=make('dl');
  const field=(label,value)=>{dl.append(make('dt',label),make('dd',value));};
  const percent=v=>Math.round(v*100)+'%';
  field('三维模型', '东西 '+r.east_west_m+' 米，南北 '+r.north_south_m+' 米。近景最高 '+r.model_peak_m+' 米，远景 '+r.far_peak_m+' 米。长宽按正东、正北方向量取。');
  if(tsinghua){
    field('平面来源','地图轮廓覆盖 '+r.area+' 平方米，三维屋顶投影 '+r.roofArea+' 平方米。模型按楼栋外轮廓建造，屋檐、窗格和部分屋顶体量为近似。');
    if(r.osm_floors || r.osm_height)field('地图原始记录',[r.osm_floors && r.osm_floors+' 层',r.osm_height && r.osm_height+' 米'].filter(Boolean).join('，'));
    if(r.cnbh_pixels)field('CNBH 2020',r.cnbh_pixels+' 个有效像元，屋面估高中位数 '+r.cnbh_median_m+' 米。');
    if(r.cmab_iou>=.65 && r.cmab_next_iou<.25)field('CMAB 2023','匹配楼栋估高 '+r.cmab_height_m+' 米，轮廓交并比 '+percent(r.cmab_iou)+'。');
  }else if(r.kind==='建筑'){
    field('平面', '模型投影 '+r.roof_area_m2+' 平方米，地图占地 '+r.map_area_m2+' 平方米，两者交集占并集 '+percent(r.map_iou)+'。院落、山体和挑檐会影响这个比例。');
    if(r.osm_height || r.osm_floors)field('OSM 原始记录',[r.osm_height && '高度 '+r.osm_height+' 米',r.osm_floors && '地上 '+r.osm_floors+' 层'].filter(Boolean).join('，'));
    field('2020 遥感估高',r.cnbh_pixels ? r.cnbh_pixels+' 个有效的 10 米像元，中位数 '+r.cnbh_median_m+' 米。模型屋面中位数 '+r.model_roof_median_m+' 米。':'范围内缺少有效像元。');
    if(r.bcl_iou!=null)field('北京六环建筑图层','最相近轮廓与模型投影的交并比为 '+percent(r.bcl_iou)+'。');
    if(r.cmab_iou>=.65 && r.cmab_next_iou<=.2)field('2023 CMAB 候选楼栋','高度估计 '+r.cmab_height_m+' 米，轮廓交并比 '+percent(r.cmab_iou)+'。');
  }
  if(r.check){
    const c=r.check;
    if(c.upperPct!=null)field('屋面分布','模型屋面中位高 '+c.roofMedianM+' 米。达到最高点 80% 的屋面占屋顶投影 '+c.upperPct+'%。');
    if(c.lodPlanIoU!=null)field('缩放对照','近远景屋顶投影交并比 '+percent(c.lodPlanIoU)+(c.lodUpperIoU!=null?'，高处轮廓交并比 '+percent(c.lodUpperIoU):'')+'。按 0.4 米网格计算。');
    if(c.notes.length)field('模型与参考数据的差异',c.notes.join('。')+'。');
    if(r.kind==='建筑' && c.publishedM==null)field('最高点核验','仍缺少能对应本栋最高点的独立标高。');
    if(tsinghua && r.id.startsWith('cmab/'))field('轮廓独立性','本栋模型取自 CMAB 轮廓，模型与该来源重合属于同源对照。');
  }
  if(r.recheck){
    const v=r.recheck;
    field('异常复核',v.decision+'。原模型屋面中位 '+v.initial.medianM+' 米。');
    if(v.imageNote)field('冬季卫星图对读',v.imageDate+'。'+v.imageNote+' 地图和模型质心相距 '+v.mapCentroidM+' 米。');
    if(v.gbaM!=null)field('GlobalBuildingAtlas','候选楼高 '+v.gbaM+' 米，与地图轮廓交并比 '+percent(v.gbaIoU)+'，轮廓来源 '+v.footprintSource+'。');
    if(v.estimateM!=null)field('更新的屋面估高',v.estimateM+' 米。由 GBA 与 CNBH 中位估高取平均并取整到 0.5 米。');
  }
  if(r.document)field('单体公开资料',r.document.fact);
  if(r.document_peak_delta_m!=null)field('模型与文献对照','资料标高 '+r.document.peak_m+' 米，模型与公开标高相差 '+Math.abs(r.document_peak_delta_m)+' 米（按 0.01 米取整）。');
  if(r.review.length)field('核验记录',r.review.join('。'));
  if(r.model_limits || r.scope_note)field('模型来源说明',r.model_limits || r.scope_note);
  const nav=make('div');nav.className='links';
  const span=Math.max(65,r.east_west_m*2,r.north_south_m*2);
  const hash=new URLSearchParams({place:r.id,at:[r.center[0],(r.ground_offset_m+r.model_peak_m*.4).toFixed(1),r.center[1]],orbit:[35,44,span]});
  nav.append(link('定位三维模型',tsinghua?'./#place='+encodeURIComponent(r.id):'./#'+hash));
  if(r.recheck)nav.append(link('GBA 数据与方法','https://doi.org/10.14459/2025mp1782307'));
  if(r.map_url)nav.append(link('地图记录',r.map_url));
  if(r.guide_url)nav.append(link(tsinghua?'高度依据':'校方导览',r.guide_url));
  if(r.document)nav.append(link('单体资料原文',r.document.url));
  if(r.document?.dimensions_url)nav.append(link('场馆尺寸原文',r.document.dimensions_url));
  if(r.id==='way/188711087')nav.append(link('讲堂屋顶分层图','art/3d/hall-roof-plan.png'));
  box.append(dl,nav);return box;
}
export function loadRecords(tsinghua){return cached('records-'+tsinghua,async()=>{
  const [records,checks,recheck]=await Promise.all([
    tsinghua?import('./tsinghua-audit.js').then(m=>m.records()):json('data/building-audit.json'),
    json('data/model-checks.json'),json('data/building-recheck.json')
  ]);
  for(const r of records){
    r.check=checks[r.id];r.recheck=recheck.buildings[r.id];
    if(!r.check)continue;
    r.model_peak_m=+r.check.nearM.toFixed(2);
    r.far_peak_m=+r.check.farM.toFixed(2);
    if(r.check.publishedM!=null)r.document_peak_delta_m=+(r.check.nearM-r.check.publishedM).toFixed(2);
  }
  return records;
});}
