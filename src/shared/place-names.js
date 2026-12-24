// Rules read off a place's own name, applied when the index is built: which entries are fit to
// search, the ways a numbered building is typed, and the plain line on the place card.

const CJK = /[㐀-鿿]/;
export const UNNAMED = '未命名建筑';

// Entries a visitor should not meet in search, in the browse list or as a map label. Buildings
// stay selectable on the map; the first two rules also replace their name with UNNAMED.
const NAMELESS = [
  /^(?:未命名|未核名|地图单体)/,   // the catalogue's own placeholders ("未命名建筑 18997426")
  /^\d+$/,                          // a bare house number ("42") names nothing without its estate
];
const UNLISTED = [
  /核酸|疫情|方舱/,                  // epidemic testing points and the lanes named after them
  /(?:^|[^A-Za-z])[a-z]{3,}/,       // a mapper's note in lower-case English, not a proper name
  /^园区道路$|连接线$|楼梯$|直梯$/,    // nameless links, stairs and lifts
  /\d室$/,                          // single rooms
  /^(?:保安|保卫部站点|微型消防站|电话室|喷泉|土堆)$/, // unnamed fixtures and posts
];

export function tidyName(p) {
  if (NAMELESS.some(r => r.test(p.name))) return {...p, name:UNNAMED, aliases:[], unlisted:true, district:p.district === UNNAMED ? '建筑' : p.district};
  if (!CJK.test(p.name)) {
    // Prefer the Chinese name when the map tags the English one first ("Future Internet Technology (FIT)" → FIT楼).
    const chinese = (p.aliases || []).find(a => CJK.test(a) && !a.includes(p.name));
    if (chinese) p = {...p, name:chinese, aliases:[...new Set([...p.aliases, p.name])]};
  }
  return UNLISTED.some(r => r.test(p.name)) ? {...p, unlisted:true} : p;
}

// Quarters whose buildings carry only a number on the map ("1号楼" exists six times). Boxes are
// [x0, z0, x1, z1] in world metres around the mapped buildings of that quarter. `dorm`: student
// housing (PKU: 燕园 / 畅春园 / 畅春新园 in the dormitory office's lists; THU: 南区), which is what
// a bare number means to a student.
const QUARTERS = [
  {name:'燕园', campus:'pku', box:[-400, 455, 65, 765], from:28, to:48, dorm:true},
  {name:'畅春园', campus:'pku', box:[-660, -115, -545, 65], from:57, to:65, dorm:true},
  {name:'畅春新园', campus:'pku', box:[-565, 95, -515, 245], from:1, to:4, dorm:true},
  {name:'燕南园', campus:'pku', box:[-200, 305, -20, 480], from:50, to:66},
  {name:'南区', campus:'thu', box:[1185, -1765, 1715, -1285], from:1, to:37, dorm:true},
  {name:'荷清苑', campus:'thu', box:[990, -2200, 1320, -2015], from:1, to:14},
  {name:'双清苑', campus:'thu', box:[2525, -2385, 2945, -1955], from:1, to:23},
];
const NUMBERED = /^(.*?)(\d+[A-Z甲乙]?(?:[、-]\d+[A-Z甲乙]?)*)\s*(号?楼|号?公寓|号?宿舍|号住宅|号)([东西南北]楼?)?$/;

// 36楼 and 36号楼 are both searchable, but the form on the map ranks first: 北大 writes 28楼, 清华 28号楼.
export function sameUnit(p, name) {
  const own = NUMBERED.exec(p.name)?.[3], typed = NUMBERED.exec(name)?.[3];
  return own === typed;
}

export function quarterOf(p) {
  const m = p.point && NUMBERED.exec(p.name);
  if (!m || m[1] && !m[1].endsWith('园')) return null;
  const n = parseInt(m[2], 10), [x, z] = p.point, campus = p.campus === 'thu' ? 'thu' : 'pku';
  return QUARTERS.find(q => q.campus === campus && n >= q.from && n <= q.to && x >= q.box[0] && x <= q.box[2] && z >= q.box[1] && z <= q.box[3]) || null;
}

// Every way a numbered building is typed: 36、37楼 → 36楼, 36号楼, 37楼 …; 紫荆学生公寓5号楼 →
// 紫荆5号楼, 紫荆5号; 34A、34B楼 → 34楼; a building of a quarter also answers to 畅春园60楼.
export function numberedNames(p) {
  const m = NUMBERED.exec(p.name);
  if (!m) return [];
  const [, prefix, list, unit] = m, quarter = quarterOf(p);
  const base = prefix.replace(/^北京大学-?/, '').replace(/小楼$/, '');
  const heads = new Set([prefix, base]);
  if (/学生公寓$/.test(base)) for (const tail of ['公寓', '']) heads.add(base.replace(/学生公寓$/, tail));
  if (quarter) heads.add('').add(quarter.name);
  // 16公寓 and 十五宿舍 are other buildings than 16号楼: their unit is part of the name.
  const units = /公寓|宿舍/.test(unit) && !base.endsWith('园') ? [unit.replace('号', ''), '号' + unit.replace('号', '')] : ['楼', '号楼', '号'];
  const out = new Set();
  for (const id of list.split(/[、-]/)) for (const n of new Set([id, String(parseInt(id, 10))])) for (const h of heads) for (const u of units) out.add(h + n + u);
  out.delete(p.name);
  return [...out];
}

// ---- Place card -------------------------------------------------------------------------------
const TYPES = [
  [/食堂|餐厅|餐饮/, '食堂'], [/图书馆/, '图书馆'], [/教学楼|阶梯教室/, '教学楼'], [/学生公寓/, '学生宿舍'], [/[\d十].?宿舍$/, '宿舍'],
  [/号?公寓$|号住宅|住宅区|小区/, '住宅'], [/体育馆|游泳馆|射击馆|篮球馆/, '体育馆'], [/操场|球场|体育场|游泳池/, '运动场地'],
  [/校医院/, '医院'], [/讲堂|礼堂|音乐厅/, '礼堂'], [/博物馆|校史馆/, '展馆'], [/实验室|实验楼/, '实验楼'],
];

// "高约 24 米", or '' when the figure is only a default for the building type or its neighbours.
// The origin of every figure stays in the map-layer panel's source notes (orbit.js panel()).
export function plainHeight(note = '') {
  const m = /^([\d.]+) 米 · (.*)$/.exec(note);
  if (!m || /类型|平房|两校校外/.test(m[2])) return '';
  const exact = /公布|标注/.test(m[2]) && !/局部|约|待核|估/.test(m[2]);
  return exact ? `高 ${Number(m[1])} 米` : `高约 ${Math.round(m[1])} 米`;
}

export function placeSummary(p, others = []) {
  const quarter = quarterOf(p), type = quarter?.dorm ? '学生宿舍' : TYPES.find(([r]) => r.test(p.name))?.[1];
  const facts = [quarter && !p.name.includes(quarter.name) ? quarter.name : '', type, plainHeight(p.heightNote)].filter(Boolean);
  // English names fill the line only when there is nothing else to say.
  const chinese = others.filter(a => CJK.test(a)), names = chinese.length || facts.length ? chinese : others;
  return [...facts, names.length ? '又称 ' + names.join('、') : ''].filter(Boolean).join(' · ');
}
