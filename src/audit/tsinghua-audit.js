const folder='art/tsinghua/';
export async function records(){
  const [audit,catalog]=await Promise.all(['buildings','catalog'].map(key=>fetch(folder+key+'.json').then(r=>{if(!r.ok)throw Error(key);return r.json();})));
  const byId=new Map(catalog.models.map(m=>[m.id,m]));
  return audit.map(a=>{
    const m=byId.get(a.id),b=m.bounds,source=a.source;
    const documented=a.publishedM!=null;
    const facts={
      'way/83799756':'施工文件列出檐高 15 米、双拱拱顶标高 29 米，两拱轴线间距 18 米。',
      'relation/15774593':'物业招标文件分别列出五层区檐高 18.4 米、脊高 22.6 米，三层区檐高 12 米、脊高 15 米。',
      'relation/10327870':'设计院记录六层和十层部分女儿墙各高 27.80 米、44.45 米，局部十层位于南侧。',
      'way/158112141':'学校公布主体高度 23.60 米、局部最高点 32.60 米。',
      'way/79699845':'改造前檐口 45.02 米，加层和局部机房完工后总高 55.22 米。'
    };
    return {id:a.id,name:a.name,kind:'建筑',height_status:a.basis,document:documented?{url:source,peak_m:a.publishedM,fact:facts[a.id]||a.basis+' '+a.publishedM+' 米。'}:null,
      east_west_m:(b[3]-b[0]).toFixed(1),north_south_m:(b[5]-b[2]).toFixed(1),model_peak_m:a.modelPeakM,far_peak_m:a.modelPeakM,
      area:a.areaM2,roofArea:a.roofM2,osm_height:a.osmHeightM,osm_floors:a.levels,cnbh_pixels:a.cnbhPixels,cnbh_median_m:a.cnbhMedianM,
      cmab_iou:a.cmab_iou,cmab_height_m:a.cmab_height_m,cmab_next_iou:a.cmab_next_iou,map_url:a.osm,guide_url:source,center:[m.origin[0],m.origin[2]],
      ground_offset_m:0,estimated:!documented && a.basis!=='地图标注高度',review:a.name==='大礼堂'?['校档案馆旧文载 44 米。本模型采用承担实测与修缮的清华大学建筑设计研究院公布的 27 米。']:[]};
  });
}
