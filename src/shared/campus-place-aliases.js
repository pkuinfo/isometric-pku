import {tidyName, numberedNames, quarterOf, sameUnit} from './place-names.js';

// The Old Gate's mapped POI lies within the outline of the same building.
// Preserve links to either OSM feature, with a single selectable model in both views.
export function buildingAliases(catalog) {
  return {...catalog.buildingAliases, 'node/941370305':'way/993282841'};
}

// Everyday names students type (short names, colloquial names, the other campus' prefix).
// Only for places that exist in the gazetteer; added to the place's search aliases. Numbered
// buildings are covered by rule (place-names.js); sources are listed in SOURCES.md 「地点别名」.
export const COLLOQUIAL = {
  // 北大
  'relation/3249649': ['北大图书馆', '北京大学图书馆', '总图'],
  'way/188711087': ['讲堂', '百讲', '百年纪念讲堂', '北大讲堂'],
  'relation/21716245': ['北大未名湖'],
  'way/240825562': ['北大博雅塔'],
  'way/226703926': ['北大西门', '北京大学西门', '北大正门', '校友门'],
  'node/2748949454': ['北大东门', '北京大学东门'],
  'node/380722026': ['南门', '北大南门'],
  'node/2485149510': ['北大西南门', '北大小西门'],
  'node/6018578781': ['北大东南门'],
  'way/240832216': ['办公楼', '北大办公楼'],
  'way/444991872': ['理教', '北大理教', '理科教学楼'],
  'way/226702307': ['一教', '北大一教'],
  'way/240825557': ['二教', '北大二教'],
  'way/240825556': ['三教', '北大三教'],
  'way/240825555': ['四教', '北大四教'],
  'way/240832243': ['学五', '学五食堂', '学五餐厅'],
  'way/372945805': ['学一', '学一食堂', '学一餐厅'],
  'way/188712163': ['艺园', '艺园食堂'],
  'way/446944417': ['燕南', '燕南美食'],
  'relation/21822650': ['农园', '农园食堂'],
  'way/444894329': ['家园', '家园食堂', '北大家园'],
  'way/33457546': ['邱德拔', '邱馆', '北大体育馆'],
  'way/240832226': ['一体', '北大一体'],
  'way/226703041': ['二体', '北大二体'],
  'relation/20442151': ['五四', '五四操场', '北大五四'],
  'way/445016209': ['新太阳', '新太阳学生中心'],
  'node/13787235273': ['北大勺园'],
  'way/272303341': ['45号楼', '45楼宿舍'],
  'way/445012606': ['电教', '电教楼'],
  'node/10709405911': ['快递', '近邻宝快递点'],
  // 清华
  'way/32954864': ['紫操'], 'way/32954674': ['东操', '东操场'], 'way/32954848': ['西操', '西操场'],
  'way/83799756': ['综体'],
  'way/226671429': ['文图', '文科图书馆', '人文图书馆'],
  'relation/20779764': ['西馆'], 'way/852646108': ['北馆'],
  'way/817157928': ['法图', '明法楼'],
  'node/11106067177': ['美术图书馆'],
  'way/155287911': ['罗姆楼', '电子系馆'],
  'way/84653293': ['伟伦楼', '经管楼', '经管学院'],
  'way/81151484': ['逸夫技术科学楼'], 'way/80342017': ['梁銶琚楼'], 'way/226667976': ['公管学院', '伍舜德楼'],
  'way/79701105': ['五教', '清华五教'],
  'way/79697037': ['C楼', '学生服务中心', '紫荆学生服务中心', '紫荆学生活动中心'],
  'way/544328791': ['七食堂'], 'way/80342046': ['十食堂'],
  'way/83892658': ['气膜馆'],
  'way/451335313': ['艺博', '清华艺博'],
  'way/79699845': ['主楼', '清华主楼', '中央主楼'],
  'way/33457842': ['礼堂'],
  'way/993282841': ['清华二校门', '老校门'],
  'way/83805067': ['学堂'],
  'way/158112141': ['新学堂'],
  'way/1369111543': ['清华西门', '清华大学西门', '西校门'],
  'node/1363454895': ['清华正门'],
  'node/7959888855': ['清华南门', '清华大学南门'],
  'node/9756407865': ['荷塘月色亭', '月色亭', '清华荷塘月色亭'],
  'relation/1260420': ['荷塘', '近春园荷塘', '清华荷塘'],
  'way/1382339978': ['紫荆公寓', '紫荆', '紫荆宿舍', '清华紫荆公寓'],
  'relation/20779765': ['清华图书馆', '清华大学图书馆', '老图'],
  'way/79701306': ['清华一教'],
  'way/79701309': ['清华二教'],
  'way/79701125': ['清华三教'],
  'way/79700261': ['清华四教'],
  'way/33432033': ['观畴', '观畴园', '万人食堂', '清华饮食广场', '清华观畴园'],
  'way/226623363': ['西体', '清华西体'],
  'node/7988927186': ['清华闻亭'],
  'way/659826161': ['清华工字厅'],
  // 电机工程馆 (1934–35), now 新闻与传播学院 (宏盟楼), south-east of 新水利馆 (zh.wikipedia 清华大学早期建筑).
  'way/83990426': ['土木馆', '土木工程馆', '清华土木馆', '老土木馆', '工艺馆'],
  'way/85379553': ['电机馆', '电机工程馆', '清华电机馆', '宏盟楼', '新闻与传播学院'],
  'node/371156344': ['清华北门', '清华大学北门'],
  'way/272364819': ['静园一院'], 'way/272364820': ['静园二院'], 'way/272364821': ['静园三院'],
  'way/272364822': ['静园四院'], 'way/272364823': ['静园五院'],  // 静园六院 names the whole compound (group below)
};

// Display names that read better than the OSM ones (the landmark of 清华西门 is tagged 西校门;
// a bare 南门 is ambiguous on a two-campus map).
export const RENAMED = {'way/1369111543': '清华西门', 'node/7959888855': '清华南门', 'node/9756407865': '荷塘月色亭'};

// Duplicate points of a place (bus stops and gate nodes beside a rebuilt gate, a second node for
// the same sundial): left out of search and labels; old #place= links land on the canonical place.
export const PLACE_REDIRECTS = {
  'node/528922035': 'node/2748949454',   // 北京大学东门 (bus stop) → 东门 gate
  'node/1422005424': 'way/226703926',    // 北京大学西门 (gate node) → 西门
  'node/239453044': 'way/226703926',
  'node/1422005574': 'way/226703926',
  'node/380418396': 'way/1369111543',    // 清华西门 (map point) → the gate model
  'node/7072425636': 'relation/20779765',// 清华大学图书馆 (map point) → 老馆
  'node/12369323670': 'node/941370303',  // 日晷, second node
  'way/838526031': 'relation/21716245',  // 未名湖 water polygon → the lake
  // A second 荷塘月色 point on 水木清华池 doubled that pond's label; the name belongs to the
  // pavilion on 近春园荷塘 (node/9756407865), so it is not added to the pond's names.
  'node/1213223876': 'way/659826163',
};

// Places that are several models seen as one (a row of halls, a dormitory quarter): the search
// view frames every member. A group may reuse an existing place id.
export const PLACE_GROUPS = [
  {id:'group/decaijunbei', name:'德才均备斋', district:'建筑', aliases:['德才均备', '四斋'],
    members:['way/240832219', 'way/240832220', 'way/240832222', 'way/240832223']},
  {id:'group/thu-6jiao', name:'清华第六教学楼', district:'清华建筑', campus:'thu', aliases:['六教', '清华六教', '第六教学楼'],
    members:['way/79701106', 'way/83690464', 'way/79701107']},
  {id:'group/jingyuan', name:'静园六院', district:'园区', aliases:['静园', '北大静园'],
    members:['way/272364819', 'way/272364820', 'way/272364821', 'way/272364822', 'way/272364823', 'way/272364824']},
  {id:'way/1382339978', members:['way/79696972', 'way/79696973', 'way/79696974', 'way/79696964', 'way/79696965',
    'way/79696966', 'way/79696968', 'way/79696969', 'way/79696955', 'way/79696956', 'way/79696957', 'way/79696958', 'way/79696959']},
];

// 北门: PKU has no gate of that name in the gazetteer. OSM node/2987443742 is the north gate of a
// compound across 中关村北大街 (east of PKU 东门), so it leaves the index; THU's main 北门 (the one
// by 紫荆 and 清华附中) ranks above the inner 北门 node near 东北门.
export const PLACE_DROPPED = ['node/2987443742'];
export const PLACE_PROMOTED = ['node/371156344'];

// Apply the fixes above to the merged place map (id → {id, name, aliases, district, campus, point, …}).
export function applyPlaceFixes(places) {
  for (const id of PLACE_DROPPED) places.delete(id);
  for (const id of PLACE_PROMOTED) if (places.has(id)) places.set(id, {...places.get(id), major:true});
  for (const [from, to] of Object.entries(PLACE_REDIRECTS)) {
    const a = places.get(from), b = places.get(to);
    if (!a || !b) continue;
    if (from !== 'node/1213223876') b.aliases = [...new Set([...(b.aliases || []), a.name, ...(a.aliases || [])])];
    if (a.major) b.major = true;
    places.delete(from);
  }
  for (const g of PLACE_GROUPS) {
    const members = g.members.filter(id => places.has(id));
    if (!members.length) continue;
    const base = places.get(g.id) || {id:g.id, name:g.name, district:g.district, campus:g.campus};
    const pts = members.map(id => places.get(id).point).filter(Boolean);
    const point = base.point || (pts.length ? [0, 1].map(k => pts.reduce((s, p) => s + p[k], 0) / pts.length) : undefined);
    places.set(g.id, {...base, point, members, aliases:[...new Set([...(base.aliases || []), ...(g.aliases || [])])]});
  }
  for (const [id, aliases] of Object.entries(COLLOQUIAL)) {
    const p = places.get(id);
    if (p) places.set(id, {...p, aliases:[...new Set([...(p.aliases || []), ...aliases])]});
  }
  for (const [id, p] of places) places.set(id, tidyName(p));
  for (const [id, name] of Object.entries(RENAMED)) {
    const p = places.get(id);
    if (p) places.set(id, {...p, name, aliases:[...new Set([...(p.aliases || []), p.name])]});
  }
  for (const [id, p] of places) {
    const more = p.unlisted ? [] : numberedNames(p);
    if (more.length) places.set(id, {...p, numbered:more});
  }
  return places;
}

// ---- Search ranking -------------------------------------------------------------------------
// Each name and alias is matched on its own (never across a joined string): exact = 0,
// prefix = 1, substring = 2. Gazetteer aliases often repeat the name with a campus prefix
// (清华大学五四广场); that prefix may be left out (score + .5) but is never matched into, so
// 学五 cannot hit 清华大学五四广场. A query that starts with 清华 / 北大 prefers that campus.
// With one campus in view: exact names (any campus), then that campus (PKU without a context; a
// query naming 清华 / 北大 wins), then on it distance from the view before match quality (the
// other campus: quality first). With both in view (campus:null) neither leads: exact names, with
// or without their campus prefix, so 图书馆 gives both main libraries, then prefix and substring
// matches. Ties: student dormitories (a bare 1号楼), rebuilt landmarks, curated places, buildings before
// areas, gates, points and roads, then the shorter name. Unlisted places never match, and the
// segments of one road or the parts of one compound give one row.
const CAMPUS_PREFIX = [['清华大学', 'thu'], ['清华', 'thu'], ['北京大学', 'pku'], ['北大', 'pku']];
const KIND = {'建筑':1, '清华建筑':1, '园区':2, '水系':2, '自然景观':2, '体育园林':2, '出入口':3, '文物景点':3, '清华地点':3,
  '公共设施':4, '机构':4, '生活服务':4, '道路交通':6};
const norm = s => String(s).toLowerCase().replace(/\s+/g, '');
// 2教, 学5, 理科1号楼 → 二教, 学五, 理科一号楼.
const DIGITS = ' 一二三四五六七八九';
const spell = t => t.replace(/(?<!\d)([1-9])(?=[教院体])/, (_, d) => DIGITS[d]).replace(/(学|理科)([1-9])(?!\d)/, (_, a, d) => a + DIGITS[d]);
const sameSpot = (a, b) => a && b && Math.hypot(a[0] - b[0], a[1] - b[1]) < 200;
function stripCampus(s) {
  for (const [prefix, campus] of CAMPUS_PREFIX) if (s.startsWith(prefix) && s.length - prefix.length >= 2) return [s.slice(prefix.length), campus];
  return [s, null];
}
// '理科教学楼（黄廷方楼）' also answers to 理科教学楼 and 黄廷方楼.
const parts = s => s.split(/[（）()·]/).map(t => t.trim()).filter(t => t.length >= 2);

// locate(place) → [x, z] world metres (optional): enables the nearest-first order.
export function createPlaceSearch(list, {landmark = () => false, featured = () => false, locate = null} = {}) {
  const entries = list.filter(p => !p.unlisted).map((p, order) => {
    const raw = new Set(), core = new Set(), prefixed = new Set();
    for (const name of [p.name, ...(p.aliases || []), ...(p.numbered || [])]) {
      if (!name) continue;
      for (const k of [norm(name), ...parts(norm(name))]) {
        raw.add(k);
        const [rest] = stripCampus(k);
        if (rest !== k) { core.add(rest); prefixed.add(k); }
      }
    }
    return {p, raw:[...raw], core:[...core], prefixed, order, campus:p.campus === 'thu' ? 'thu' : 'pku',
      soft:new Set((p.numbered || []).filter(n => !sameUnit(p, n)).map(norm)),
      tier:quarterOf(p)?.dorm ? -1 : landmark(p.id) ? 0 : featured(p) ? 1 : 2, kind:KIND[p.district] ?? 5, length:p.name.length};
  });
  const score = (e, t) => {
    let best = Infinity;
    // 6楼 is not part of 36楼.
    const has = (k, i = k.indexOf(t)) => i >= 0 && !(/^\d/.test(t) && /\d/.test(k[i - 1] || ''));
    for (const k of e.raw) {
      if (k === t && !e.soft.has(k)) return 0;
      if (k === t) { best = Math.min(best, .25); continue; }
      best = Math.min(best, k.startsWith(t) ? 1 : !e.prefixed.has(k) && has(k) ? 2 : Infinity);
    }
    for (const k of e.core) best = Math.min(best, k === t ? .5 : k.startsWith(t) ? 1.5 : has(k) ? 2.5 : Infinity);
    return best;
  };
  // context = {campus:'pku'|'thu'|null, at:[x, z]}: the campus (null: both) and point in view. Exact names come
  // first, then that campus, then nearer places (250 m steps, so match quality still counts nearby).
  return function search(query, context = {}) {
    const term = norm(query);
    if (!term) return list;
    const [rest, campus] = stripCampus(term), spelled = spell(term);
    const prefer = campus || (context.campus === null ? null : context.campus || 'pku');
    const at = prefer && context.at && locate ? context.at : null;
    const hits = [];
    for (const e of entries) {
      let s = score(e, term);
      if (spelled !== term) s = Math.min(s, score(e, spelled));
      // 清华一教 → 一教 among 清华 places.
      if (campus && e.campus === campus) s = Math.min(s, score(e, spell(rest)) + .25);
      if (s < Infinity) {
        let far = 0;
        if (at) {
          e.point ??= locate(e.p) || [NaN, NaN];
          far = Number.isFinite(e.point[0]) ? Math.floor(Math.hypot(e.point[0] - at[0], e.point[1] - at[1]) / 250) : 99;
        }
        hits.push([s, e, far]);
      }
    }
    // Exact: the name itself, or the name without its campus prefix on the preferred campus
    // (图书馆 over 燕园 is 北大图书馆, not 清华图书馆).
    const loose = (s, e) => s > (!prefer || e.campus === prefer ? .75 : 0);
    const tie = (a, b) => a.tier - b.tier || a.kind - b.kind || a.length - b.length || a.order - b.order;
    hits.sort(([sa, a, fa], [sb, b, fb]) => {
      const la = loose(sa, a), group = la - loose(sb, b);
      if (group) return group;
      if (!prefer) return (la ? Math.floor(sa) - Math.floor(sb) : a.tier - b.tier || sa - sb) || tie(a, b);
      return (a.campus !== prefer) - (b.campus !== prefer) ||
        (la ? 0 : a.tier - b.tier) ||
        // Near the view, distance; the other campus by match quality first.
        (a.campus === prefer ? fa - fb || sa - sb : sa - sb || fa - fb) || tie(a, b);
    });
    const shown = new Map();
    return hits.map(([, e]) => e.p).filter(p => {
      const same = shown.get(p.name) || [], point = p.point || locate?.(p);
      if (same.some(q => ['道路交通', '水系'].includes(p.district) && q.p.district === p.district || sameSpot(q.point, point))) return false;
      shown.set(p.name, [...same, {p, point}]);
      return true;
    });
  };
}

// The "又称" line on the place card: the other names a place goes by, without repeating
// the name itself. "办公楼（贝公楼）" on 贝公楼 is the name in brackets, so it reads as
// "办公楼"; a name that is only a bracketed or padded form of another listed one is dropped.
// Chinese names first, at most `limit`.
export function displayAliases(name, aliases = [], limit = 2) {
  const strip = a => String(a || '').trim();
  const out = [];
  for (let a of aliases.map(strip)) {
    if (!a || a === name) continue;
    // "X（name）" / "X(name)" → X; "name（X）" → X.
    const m = a.match(/^(.*?)\s*[（(]([^）)]*)[）)]\s*$/);
    if (m) a = m[2].trim() === name ? m[1].trim() : m[1].trim() === name ? m[2].trim() : a;
    if (!a || a === name || (a.startsWith(name) || a.endsWith(name)) && a.length <= name.length + 3) continue;
    if (out.some(b => b === a || b.includes(a) || a.includes(b))) continue;
    out.push(a);
  }
  return out.sort((a, b) => /^[\x00-\x7f]+$/.test(a) - /^[\x00-\x7f]+$/.test(b)).slice(0, limit);
}
