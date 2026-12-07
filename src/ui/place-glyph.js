// Search-result glyphs: one outline symbol per kind of place, picked from its name and group,
// so a list of results scans by shape (gate, library, lake, canteen…) instead of a column of pins.
const svg=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
const GLYPHS={
  gate:svg('<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6a3 3 0 0 1 6 0v6"/><path d="M3 20h18"/>'),
  library:svg('<path d="M5 4.5h4.5a2.5 2.5 0 0 1 2.5 2.5v13a2 2 0 0 0-2-2H5z"/><path d="M19 4.5h-4.5A2.5 2.5 0 0 0 12 7v13a2 2 0 0 1 2-2h5z"/>'),
  water:svg('<path d="M3 9c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 14c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/><path d="M3 19c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0"/>'),
  food:svg('<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 21V3c-2.2 1.3-3.5 3.7-3.5 7v3H17"/>'),
  sport:svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/><path d="M6 6c3 2.5 3 9.5 0 12M18 6c-3 2.5-3 9.5 0 12"/>'),
  home:svg('<path d="M4 11.5 12 5l8 6.5"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>'),
  monument:svg('<path d="M10 3h4l1 13H9z"/><path d="M7 16h10v4H7z"/><path d="M5 20h14"/>'),
  garden:svg('<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.8-6.5-6.5C9.5 7.5 12 10 12 14Z"/><path d="M12 14c4 0 6.5-2.8 6.5-6.5-4 0-6.5 2.5-6.5 6.5Z"/>'),
  hall:svg('<path d="M3 9.5 12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20.5h18"/>'),
  station:svg('<rect x="6" y="3.5" width="12" height="13" rx="3"/><path d="M6 11h12M9.5 14h.01M14.5 14h.01M8.5 20.5l1.5-4M15.5 20.5l-1.5-4"/>'),
  building:svg('<path d="M5 20.5V5.5l7-2v17M12 7.5l7 2v11"/><path d="M8 8h1M8 11h1M8 14h1M15 12h1M15 15h1"/><path d="M3 20.5h18"/>'),
  road:svg('<path d="M8 3.5 5 20.5M16 3.5l3 17"/><path d="M12 4v2.5M12 10.5v3M12 17.5v3"/>'),
  pin:svg('<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>'),
};
const RULES=[
  ['station',/站|地铁|出口/],
  ['road',/路$|街$|大道|道路|胡同/],
  ['gate',/[东西南北]门|校门|门$/],
  ['library',/图书馆|书馆|档案馆|书店/],
  ['water',/湖|池|河|塘|泉|溪|水/],
  ['food',/食堂|餐厅|饭|咖啡|面包|超市|小吃|美食/],
  ['sport',/体育|运动|球场|操场|游泳|田径|健身|网球|篮球|足球/],
  ['home',/宿舍|公寓|斋|学生.*楼|家属|住宅|楼群|园区|里$/],
  ['monument',/像$|碑|塔|钟|亭|雕|石舫|华表|日晷/],
  ['garden',/园$|花园|林|山|岛|草坪/],
  ['hall',/讲堂|礼堂|剧院|博物馆|纪念馆|艺术馆|展览|音乐厅/],
  ['building',/楼|馆|院|中心|所|厅|堂|室|部|系/],
];
export function placeKind(name='',group=''){
  for(const text of [name,group])for(const [kind,re] of RULES)if(re.test(text))return kind;
  return 'pin';
}
export function placeGlyph(name,group){return GLYPHS[placeKind(name,group)];}
