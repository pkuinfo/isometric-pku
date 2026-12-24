import * as T from 'three';
import {shadowGLSL,environmentUniforms} from '../orbit-shadow.js';
import {qualityFlags,onQualityChange} from '../orbit-quality.js';
import {warm,OCCLUDERS} from '../orbit-warm.js';
import {fadeClock,framesSlow} from '../fade-clock.js';
import {boxOf} from '../geometry-bounds.js';
import {record,replay} from './recorder.js';
import {buildBytes,freeGpu,toFree} from './budget.js';
import {settle as settleFootings} from './lib/settle.js';

/*
Landmark framework — hand-modelled replacements for boxy voxel landmarks.

A landmark module lives in src/orbit/landmarks/<campus>/<name>.js and exports default
  {
    id:'pku-west-gate',            // unique, stable
    campus:'pku' | 'thu',
    replaces:['way/226703926'],    // catalog model ids whose voxel near+far meshes are hidden
                                   // once the landmark is built (anchor = first id)
    // Registry-only fields for landmarks without a voxel model: at:[x,z], radius, place:'node/…',
    //   base:'way/…' (stand at that model's base level, not at the ground under `at`: a plaza
    //   shared by landmarks that replace models, which must meet their floors exactly)
    // floodlit: 0-1 strength of warm ground floodlights washing up the walls at night (gates that
    //   are lit in night photos; strength is an estimate). Registry-only. floodReach: metres over
    //   which the wash fades up the walls (default 5.5; tall floodlit towers and halls more).
    // view:{azimuth, tilt?, extent?, front?, low?, wall?, roof?, near?, look?, phone?}: camera used when
    //   the place is opened from search, the place list or a #place= hash (azimuth 0 = camera south
    //   looking north, -90 = camera west), so gates and halls open on their street / front side. front:[x,z] = the main entrance (world m,
    //   from photos), framed in the lower middle of the screen; without it the view ray from the
    //   box centre meets the box edge, which is right for plain blocks but not rotated or L-shaped
    //   plans. tilt: 20-35° (20 for low, broad halls whose roof would fill the frame); 14-19° is a
    //   hand-tuned forecourt view, kept as given (no turn away from neighbours, crowns across the
    //   foreground cut; orbit.js focus, FOCUS_LOW_PITCH); extent:
    //   fixed frame height in m (a tight frame crops a wide flat roof at the top); low: where the
    //   entrance sits below the free band's centre (fraction of the band, default .22; negative
    //   puts it above, leaving the foreground: 博雅塔 over the lake); wall: height of the front wall up to
    //   its eave in m when the box height is a stage house, plant or a roof ridge; roof: on a portrait
    //   phone, close the frame in on the front until what lies above that eave (roofs, and beyond)
    //   is at most this share of it (.25 for deep halls that opened on their roof, critique 9 #1;
    //   orbit-focus.js frontFrame); near: the closest extent that cap may reach (default 30 m;
    //   wider for a low hall whose front alone is not recognisable); look:[x,z]: the point framed
    //   instead of the entrance (the pin stays on `front`), to bring a neighbour in; phone:{…}: fields
    //   that replace these on a portrait screen. Registry-only.
    // Partial rebuilds keep the voxel model and cut boxes out of it instead:
    //   clip:{model:'relation/…', boxes:[[x0,y0,z0,x1,y1,z1],…]}  (world x/z, y above the model's
    //   base = anchor.ground; ≤ 8 boxes in all
    //   per campus); the clipped model is the anchor and the pick id unless `place` is given.
    build(ctx) => THREE.Object3D   // synchronous; called once per detail level actually shown
  }
and is registered lazily in REGISTRY below (`load:()=>import(...)`), so its code is fetched
only when the landmark enters the camera frustum.
Its far look (detail 0) ships baked in art/3d/landmarks-far.bin.gz: rebake after changing a module
(tools/detail/landmark_looks.mjs; tests/landmark-looks.test.mjs says when).

ctx passed to build():
  THREE          the three module
  detail         0 | 1 | 2  — requested level: qualityFlags().landmarkDetail clipped by the
                 landmark's size on screen (overview → 0). Triangle budget per level:
                 ctx.budget = 8000 / 20000 / 40000 triangles (a warning is logged if exceeded)
  anchor         {origin:[x,y,z], bounds:[x0,y0,z0,x1,y1,z1], ground, center:{x,z}, size:{x,y,z}}
                 from the catalog row of replaces[0]; world metres, +x east, +z south, +y up,
                 y already includes the terrain offset. ground = bounds[1] = voxel base level.
  ground(x,z)    terrain height at any world point (same function the trees use)
  material(opts) ShaderMaterial lit by the scene's sceneLight() (sun, shadows, seasons, snow,
                 rain, night, haze), so landmarks never look pasted in. opts:
                 {map?:Texture, color?:hex (multiplies vertex colour), snow?:0-1 (how much snow
                 settles, default .9), wet?:0-1, alphaTest?:0-1 (discard from map alpha),
                 side?:THREE side, flat?:bool (derive normals from screen derivatives
                 instead of the normal attribute), glow?:0-1 (night window light from map alpha),
                 fill?:0-2 (bounce light on shaded vertical faces; default .3 like the voxel
                 buildings — 0 for vine/lawn foliage — pale granite gates ≈ 1 so shade stays pale
                 as in photos)}
                 Geometry must carry position, normal, color (rgb, display sRGB) and uv.
  merge(parts,material) → Mesh: parts = [{geometry, color?:hex, matrix?:Matrix4}] merged into a
                 single draw, shadow-casting (layer 2) and pickable. Dispose with ctx.dispose(obj).
  canvas(w,h,draw) → CanvasTexture; draw(ctx2d,w,h) paints it (or a list of such steps, in order).
                 Sized to ctx.textureSize max. Painting runs after build() returns (idle slices of
                 the build queue): build() must not read the canvas back, and draw must not depend
                 on state build() changes after the call.
  textureSize    qualityFlags().textureSize

Overview batching: a landmark smaller than ~140 px on screen is not drawn from its own meshes —
its detail-0 build is baked once (world positions, per-triangle colour from the material and the
mean of its texture under that triangle, night glow from texture alpha) into ONE mesh per campus
with one material, so a campus overview costs one landmark draw (and one in the shadow pass).
Modules need nothing special for this, but must build everything through ctx.material/ctx.merge.

Hiding the replaced voxels works in both the near and far (overview) meshes through the
architecture's visibility mask; the pixel map and the model viewer are untouched.
Add `landmarks=0` to the URL hash to compare against the raw voxels.
*/

export const REGISTRY=[
  // 28° off the bridge axis: 校友桥 behind the gate then shows its vaults and balustrade, not a plank.
  {id:'pku-west-gate',floodlit:.55,view:{azimuth:-62,phone:{extent:50,low:.3}},campus:'pku',replaces:['way/226703926'],load:()=>import('./pku/west-gate.js')},
  {id:'pku-office',view:{azimuth:-90},campus:'pku',replaces:['way/240832216'],load:()=>import('./pku/office.js')},
  // The classic photo: from across 未名湖 (west-north-west), the tower over the ridge trees with its
  // reflection in the foreground water (from the south-west the frame was lawn and the football pitch).
  {id:'pku-boya',floodlit:1,floodReach:45,view:{azimuth:-115,extent:100,low:.04,phone:{extent:124}},campus:'pku',replaces:['way/240825562'],load:()=>import('./pku/boya.js')},
  // 未名湖 opens from its west-north-west shore (the classic photo), so 博雅塔 stands at the far end
  // with its reflection in the water below it (the planar mirror runs screen-down from the
  // tower; from the south it fell on the bank). At -111° 湖心岛, 石舫 and the tower line up along the
  // view (≈ 20 m apart across the screen), so all three fit a portrait phone. View-only entry.
  // Sports grounds (critique 32: the phone frames were empty turf). View-only entries: 五四体育场
  // opens from the south-east on its grandstand (blue seats on the north-west side, seen across the
  // pitch); the field centre stays the pin. Grandstand position read off the overview (± 10 m).
  {id:'pku-wusi',view:{azimuth:40,tilt:30,extent:135,look:[264.4,632.3],phone:{azimuth:0,tilt:40,extent:215,low:0,look:[262,630]}},campus:'pku',replaces:[],place:'relation/20442151',at:[264.4,632.3],radius:60},
  {id:'pku-weiming-lake',view:{azimuth:-111,tilt:28,extent:220},campus:'pku',replaces:[],place:'relation/21716245'},
  // Gate and plaque at the centre, the road and the block across 海淀路 below it, only the lower
  // part of the avenue trees behind (critique 8: canopy over 40 % of the phone, blank road band).
  // Phone: the gate low in the frame, so the shop row across the road (its fascias face the gate) stays out.
  // Round 34 (critique 32: canopy ≈ 60 % of the phone): the phone puts the gate nearer the middle of
  // the free band, with the road before it as in pku_southgate_ref.jpg, so less canopy fills the top
  // (a low forecourt tilt was tried: the shop row across the road then fills the foreground).
  {id:'pku-south-gate',floodlit:.55,view:{azimuth:0,extent:36,low:.32,phone:{extent:36,low:.08}},campus:'pku',replaces:[],place:'node/380722026',at:[124.39,747.26],radius:14,load:()=>import('./pku/south-gate.js')},
  {id:'pku-haidian-road',campus:'pku',replaces:[],at:[110,790],radius:235,load:()=>import('./pku/haidian-road.js')},
  // From the avenue, a little south of east (pku_eastgate_ref.jpg: pylons and plaques in front, 理科楼
  // behind), close enough that the gate spans the phone; the extent-150 frame was roofs and road.
  // Desktop stays at extent 70 (wider brought in the tall blocks north: 2.3 M triangles, half the frame
  // rate), framed 28 m north of the gate so subway exit A (60 m north on the same pavement) stands at
  // the right edge. A portrait phone cannot hold both: it looks from ESE (118°) at the gate alone,
  // pylons across the frame; the NNE view along the pavement read as a bike park (critique 10 #1, #2).
  {id:'pku-east-gate',floodlit:.55,view:{azimuth:118,tilt:21,extent:44,low:.18,look:[454.3,136],phone:{azimuth:118,extent:38,low:.35,look:[454.3,127]}},campus:'pku',replaces:[],place:'node/2748949454',at:[453.43,134.83],radius:16,load:()=>import('./pku/east-gate.js')},
  {id:'pku-east-forecourt',campus:'pku',replaces:[],at:[438,133],radius:76,load:()=>import('./pku/east-forecourt.js')},
  // 地铁4号线北京大学东门站 exits A–D (OSM subway_entrance nodes) on both sides of 中关村北大街.
  {id:'pku-subway-east-gate',campus:'pku',replaces:[],at:[500,163],radius:100,load:()=>import('./pku/subway-east-gate.js')},
  // 中关村北大街 outside 东门: median railing, junction signals, lamps, the blocks across the avenue.
  {id:'pku-east-street',campus:'pku',replaces:[],at:[520,140],radius:190,load:()=>import('./pku/east-street.js')},
  // 校友桥 (1926 three-arch stone bridge) 10 m inside 西门; the voxel model read as a white plank.
  {id:'pku-alumni-bridge',view:{azimuth:-40},campus:'pku',replaces:['heritage/alumni-bridge'],load:()=>import('./pku/alumni-bridge.js')},
  // Front points: the entrance canopy / plaque bay measured from each module's plan.
  {id:'pku-library',view:{azimuth:90,tilt:22,front:[43.5,152.5]},campus:'pku',replaces:[],at:[20,152.5],radius:36,
    clip:{model:'relation/3249649',boxes:[[-5,24.9,119.5,36.3,33.5,185.6],[37.45,4.3,137.8,43.5,8.2,167.2]]},load:()=>import('./pku/library.js')},
  {id:'pku-centennial-hall',view:{azimuth:47,front:[51.7,390]},campus:'pku',replaces:['way/188711087'],load:()=>import('./pku/centennial-hall.js')},
  {id:'pku-huabiao',view:{azimuth:-90},campus:'pku',replaces:['node/4754165059','node/8074560691'],load:()=>import('./pku/huabiao.js')},
  {id:'pku-qiudeba',view:{azimuth:180},campus:'pku',replaces:[],at:[432.7,515],radius:58,
    clip:{model:'way/33457546',boxes:[[392.5,21.3,458,473,40,572]]},load:()=>import('./pku/qiudeba.js')},
  {id:'pku-sanjiao',view:{azimuth:-55},campus:'pku',replaces:['way/240825556'],load:()=>import('./pku/sanjiao.js')},
  // 三角地 (OSM garden way/1100981978): kerbed island of pines with its rubble wall; trees in data/photo-trees.json.
  {id:'pku-sanjiaodi',view:{azimuth:-30,extent:32,phone:{extent:36,low:.32}},campus:'pku',replaces:[],place:'way/1100981978',at:[30.2,444.6],radius:16,load:()=>import('./pku/sanjiaodi.js')},
  {id:'pku-jingyuan',campus:'pku',replaces:[],at:[-163,180],radius:78,load:()=>import('./pku/jingyuan.js')},
  // 静园 lawn (critique 35: the phone frame was empty lawn): view-only entry. Desktop keeps the old
  // frame (the lawn between both rows of courts); the portrait phone turns to look west across the
  // lawn into 二院, whose two-storey hall with its red doors faces the lawn (refs/pku-courts/jingyuan_hall.jpg).
  {id:'pku-jingyuan-lawn',view:{azimuth:40,tilt:34,extent:135,phone:{azimuth:70,tilt:36,extent:150,low:0,look:[-200,180]}},campus:'pku',replaces:[],place:'way/226703004',at:[-163.6,176],radius:60},
  {id:'pku-jingyuan-court-0',view:{azimuth:90},campus:'pku',replaces:['way/272364819'],load:()=>import('./pku/jingyuan-courts.js').then(m=>({default:m.COURT[0]}))},
  {id:'pku-jingyuan-court-1',view:{azimuth:90},campus:'pku',replaces:['way/272364820'],load:()=>import('./pku/jingyuan-courts.js').then(m=>({default:m.COURT[1]}))},
  {id:'pku-jingyuan-court-2',view:{azimuth:90},campus:'pku',replaces:['way/272364821'],load:()=>import('./pku/jingyuan-courts.js').then(m=>({default:m.COURT[2]}))},
  {id:'pku-jingyuan-court-3',view:{azimuth:-90},campus:'pku',replaces:['way/272364822'],load:()=>import('./pku/jingyuan-courts.js').then(m=>({default:m.COURT[3]}))},
  {id:'pku-jingyuan-court-4',view:{azimuth:-90},campus:'pku',replaces:['way/272364823'],load:()=>import('./pku/jingyuan-courts.js').then(m=>({default:m.COURT[4]}))},
  {id:'pku-jingyuan-court-5',view:{azimuth:-90},campus:'pku',replaces:['way/272364824'],load:()=>import('./pku/jingyuan-courts.js').then(m=>({default:m.COURT[5]}))},
  // West front at 14° and a tight frame: the glass entrance and the grey-brown wall fill the picture,
  // the roof only shows at the top. On desktop the view turns 10° north of west so the two old halls
  // across the forecourt flank the front instead of covering its south half (gaps 16). Framed on the glass entrance with the lettered north wing
  // (lijiao.js E0…E1); on the phone the hip roofs (to ≈ 22.5 m) and at most a quarter of flat roof
  // beyond them (critique 9 #10: the plant roof and tank filled the top third).
  {id:'pku-lijiao',view:{azimuth:-100,tilt:14,low:.05,phone:{azimuth:-90,tilt:20,extent:80,low:.3,roof:0},extent:46,front:[228,178],wall:22.5,roof:.25},campus:'pku',replaces:['way/444991872'],load:()=>import('./pku/lijiao.js')},
  {id:'pku-waiwen',view:{azimuth:0},campus:'pku',replaces:['way/240832215'],load:()=>import('./pku/waiwen.js')},
  {id:'pku-huaxue-north',view:{azimuth:180},campus:'pku',replaces:['way/226704221'],load:()=>import('./pku/huaxue-north.js')},
  {id:'pku-minzhu',view:{azimuth:-90},campus:'pku',replaces:['way/240832218'],load:()=>import('./pku/minzhu.js')},
  {id:'pku-eluo',view:{azimuth:-90},campus:'pku',replaces:['way/272361848'],load:()=>import('./pku/eluo.js')},
  // 德才均备斋: one module file, one landmark per hall.
  {id:'pku-zhai-0',view:{azimuth:0},campus:'pku',replaces:['way/240832219'],load:()=>import('./pku/zhai.js').then(m=>({default:m.ZHAI[0]}))},
  {id:'pku-zhai-1',view:{azimuth:0},campus:'pku',replaces:['way/240832220'],load:()=>import('./pku/zhai.js').then(m=>({default:m.ZHAI[1]}))},
  {id:'pku-zhai-2',view:{azimuth:0},campus:'pku',replaces:['way/240832222'],load:()=>import('./pku/zhai.js').then(m=>({default:m.ZHAI[2]}))},
  {id:'pku-zhai-3',view:{azimuth:0},campus:'pku',replaces:['way/240832223'],load:()=>import('./pku/zhai.js').then(m=>({default:m.ZHAI[3]}))},
  {id:'pku-beige',view:{azimuth:0},campus:'pku',replaces:['way/272353673'],load:()=>import('./pku/ge.js').then(m=>({default:m.BEIGE}))},
  {id:'pku-nange',view:{azimuth:180},campus:'pku',replaces:['way/272353674'],load:()=>import('./pku/ge.js').then(m=>({default:m.NANGE}))},
  {id:'pku-yiti',view:{azimuth:75},campus:'pku',replaces:['way/240832226'],load:()=>import('./pku/yiti.js')},
  {id:'pku-yijiao',view:{azimuth:0},campus:'pku',replaces:['way/226702307'],load:()=>import('./pku/yijiao.js')},
  {id:'pku-zhexue',view:{azimuth:180},campus:'pku',replaces:[],at:[44.2,262.6],radius:36,
    clip:{model:'way/272362583',boxes:[[11.2,-1,248,79,20,278]]},load:()=>import('./pku/zhexue.js')},
  {id:'pku-erjiao',view:{azimuth:-90},campus:'pku',replaces:['way/240825557'],load:()=>import('./pku/erjiao.js')},
  {id:'pku-jiayuan',view:{azimuth:0},campus:'pku',replaces:['way/444894329'],load:()=>import('./pku/jiayuan.js')},
  // From the north-east over the plaza (nongyuan/01.jpg): glass prism and high canopy at the bottom,
  // the tiled gables above. Ten metres of wall cannot fill a phone without losing the building, so
  // the phone frame is tight on the prism with the gables, not the plant roof, above it.
  {id:'pku-nongyuan',view:{azimuth:135,tilt:16,extent:30,low:.3,front:[212,457],phone:{tilt:22,extent:75,low:.35}},campus:'pku',replaces:['relation/21822650'],load:()=>import('./pku/nongyuan.js')},
  {id:'pku-xueyi',view:{azimuth:0},campus:'pku',replaces:['way/372945805'],load:()=>import('./pku/xueyi.js')},
  {id:'pku-yiyuan',view:{azimuth:90},campus:'pku',replaces:['way/188712163'],load:()=>import('./pku/yiyuan.js')},
  {id:'pku-dorms45',view:{azimuth:0},campus:'pku',replaces:['way/272303341','way/272303337','way/272303338'],load:()=>import('./pku/dorms45.js')},
  // 28/29/30/32楼 south dorm quarter: typed tile facades, doors with canopies and bike rows (one module, four blocks).
  // Phone extent 58 (was 45): the six-storey blocks (r29) filled the portrait frame and hid the label.
  {id:'pku-dorms28',view:{azimuth:90,tilt:16,extent:50,low:.3,phone:{azimuth:65,tilt:24,extent:66,low:.28,look:[19.7,542.4]}},campus:'pku',replaces:['way/240832247','way/240832245','way/240832246','way/240825546'],load:()=>import('./pku/dorms28.js')},
  // Ground slab of the 花神庙山门 voxel model cut back to the gate (it overhung 未名湖); y from the model base.
  {id:'pku-huashen-shore',campus:'pku',replaces:[],at:[20,-100],radius:26,
    clip:{model:'heritage/temple-gate',boxes:[[-3.5,-.5,-119,45,2.6,-90.2],[-3.5,-.5,-90.2,19.2,2.6,-79],[30.2,-.5,-90.2,45,2.6,-79]]},load:()=>import('./pku/huashen-shore.js')},
  {id:'pku-stone-boat',view:{azimuth:-20},campus:'pku',replaces:['way/272349094'],load:()=>import('./pku/stone-boat.js')},
  {id:'pku-xintaiyang',view:{azimuth:90},campus:'pku',replaces:['way/445016209'],load:()=>import('./pku/xintaiyang.js')},
  {id:'pku-xuewu',view:{azimuth:0},campus:'pku',replaces:['way/240832243'],load:()=>import('./pku/xuewu.js')},
  // Canteen forecourts (bikes, hedges, planters, banners, parasols): one module file, one landmark per canteen.
  {id:'pku-xuewu-front',campus:'pku',replaces:[],at:[-270.5,506],radius:48,load:()=>import('./pku/canteen-fronts.js').then(m=>({default:m.XUEWU}))},
  {id:'pku-xueyi-front',campus:'pku',replaces:[],at:[-195,656],radius:48,load:()=>import('./pku/canteen-fronts.js').then(m=>({default:m.XUEYI}))},
  {id:'pku-jiayuan-front',campus:'pku',replaces:[],at:[-193,604],radius:48,load:()=>import('./pku/canteen-fronts.js').then(m=>({default:m.JIAYUAN}))},
  // 燕南食堂 east front (pilasters, glass doors, gold 燕南) over the voxel hall; the old porch is clipped out.
  {id:'pku-yannan-canteen',view:{azimuth:90,tilt:18,extent:30,low:.3,front:[29.2,310.5],phone:{tilt:24,extent:80,low:.35}},campus:'pku',replaces:[],at:[11.6,307.2],radius:24,
    clip:{model:'way/446944417',boxes:[[26.7,0,304.8,31,9,317]]},load:()=>import('./pku/yannan-canteen.js')},
  // 燕南园 houses: one module, one landmark per house (HOUSES_SPEC order).
  {id:'pku-yannan-51',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277593'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[0]}))},
  {id:'pku-yannan-52',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277594'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[1]}))},
  {id:'pku-yannan-54',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277599'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[2]}))},
  {id:'pku-yannan-60',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277595'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[3]}))},
  {id:'pku-yannan-62',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277604'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[4]}))},
  {id:'pku-yannan-55',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277606'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[5]}))},
  {id:'pku-yannan-56',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277600'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[6]}))},
  {id:'pku-yannan-59',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277597'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[7]}))},
  {id:'pku-yannan-61',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277605'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[8]}))},
  {id:'pku-yannan-50',view:{azimuth:0,extent:60},campus:'pku',replaces:['way/866277607'],load:()=>import('./pku/yannan.js').then(m=>({default:m.HOUSES_SPEC[9]}))},
  // 畅春新园 bars (catalog: 畅春园51–56号楼), one landmark per bar.
  {id:'pku-changchunxin-51',view:{azimuth:0},campus:'pku',replaces:['way/849765898'],load:()=>import('./pku/changchunxin.js').then(m=>({default:m.BARS_SPEC[0]}))},
  {id:'pku-changchunxin-52',view:{azimuth:0},campus:'pku',replaces:['way/637244943'],load:()=>import('./pku/changchunxin.js').then(m=>({default:m.BARS_SPEC[1]}))},
  {id:'pku-changchunxin-53',view:{azimuth:0},campus:'pku',replaces:['way/849765896'],load:()=>import('./pku/changchunxin.js').then(m=>({default:m.BARS_SPEC[2]}))},
  {id:'pku-changchunxin-54',view:{azimuth:0},campus:'pku',replaces:['way/849765897'],load:()=>import('./pku/changchunxin.js').then(m=>({default:m.BARS_SPEC[3]}))},
  {id:'pku-changchunxin-55',view:{azimuth:0},campus:'pku',replaces:['way/849765900'],load:()=>import('./pku/changchunxin.js').then(m=>({default:m.BARS_SPEC[4]}))},
  {id:'pku-changchunxin-56',view:{azimuth:0},campus:'pku',replaces:['way/849765901'],load:()=>import('./pku/changchunxin.js').then(m=>({default:m.BARS_SPEC[5]}))},
  // 理科楼群: one module, one landmark per building (LIKE_SPEC order 一, 二, 三, 五).
  {id:'pku-like-1',view:{azimuth:-45},campus:'pku',replaces:['relation/13059307'],load:()=>import('./pku/like.js').then(m=>({default:m.LIKE_SPEC[0]}))},
  {id:'pku-like-2',view:{azimuth:90},campus:'pku',replaces:['relation/14962081'],load:()=>import('./pku/like.js').then(m=>({default:m.LIKE_SPEC[1]}))},
  {id:'pku-like-3',view:{azimuth:-90},campus:'pku',replaces:['relation/11975585'],load:()=>import('./pku/like.js').then(m=>({default:m.LIKE_SPEC[2]}))},
  {id:'pku-like-5',view:{azimuth:0},campus:'pku',replaces:['relation/3249764'],load:()=>import('./pku/like.js').then(m=>({default:m.LIKE_SPEC[3]}))},
  // 光华管理学院: 1号楼 rebuilt (banded cream block, tower, canopy), 2号楼 drum and signs over its voxels (frames own `view`).
  // Search opens on 1号楼's east canopy and tower sign from the south-east, 2号楼's dark face and drum at the
  // right; 2号楼 stands 20 m in front of the canopy, so the frame looks over it (critique 10 #3).
  {id:'pku-guanghua',view:{azimuth:50,tilt:28,extent:45,low:.3,front:[281.5,-306.3],look:[288,-311],phone:{extent:100,low:.1,look:[276,-314]}},campus:'pku',replaces:['way/240825567'],at:[300,-300],radius:60,load:()=>import('./pku/guanghua.js')},
  {id:'pku-shaoyuan-sign',view:{azimuth:90},campus:'pku',replaces:[],place:'way/240832237',at:[-320.6,322.7],radius:5,load:()=>import('./pku/shaoyuan-sign.js')},
  // The two 招生办公室 (way/937833951/52, low grey houses under cedars) are rebuilt with the gate.
  {id:'thu-second-gate',floodlit:.55,view:{azimuth:0,look:[1218.5,-866.3],extent:24,low:0,phone:{look:[1218.5,-866.3]}},campus:'thu',replaces:['way/993282841','way/937833951','way/937833952'],load:()=>import('./thu/second-gate.js')},
  {id:'thu-auditorium',floodlit:.75,floodReach:14,view:{azimuth:0},campus:'thu',replaces:['way/33457842'],load:()=>import('./thu/auditorium.js')},
  // Front = the south-west corner pavilion with the 清華學堂 plaque, the view of every photo.
  {id:'thu-xuetang',view:{azimuth:-35,front:[1273.2,-997],phone:{extent:140,low:.32}},campus:'thu',replaces:['way/83805067','way/1337329588'],load:()=>import('./thu/xuetang.js')},
  {id:'thu-gongzi-hall',view:{azimuth:0},campus:'thu',replaces:['way/659826161'],load:()=>import('./thu/gongzi-hall.js')},
  {id:'thu-gongzi-gate',view:{azimuth:0},campus:'thu',replaces:[],place:'node/9731738269',at:[1104.8,-1002.4],radius:16,load:()=>import('./thu/gongzi-gate.js')},
  {id:'thu-sundial',view:{azimuth:0},campus:'thu',replaces:[],place:'node/941370303',at:[1231.22,-974.93],radius:3,load:()=>import('./thu/sundial.js')},
  {id:'thu-west-gate',floodlit:.55,view:{azimuth:-90,phone:{extent:60,low:.2}},campus:'thu',replaces:['way/1369111543'],load:()=>import('./thu/west-gate.js')},
  {id:'thu-west-fuel',campus:'thu',replaces:['way/1058893171'],load:()=>import('./thu/west-fuel.js')},
  {id:'thu-west-street',campus:'thu',replaces:[],at:[400,-745],radius:120,load:()=>import('./thu/west-street.js')},
  {id:'thu-main-building',view:{azimuth:0},campus:'thu',replaces:['way/79699845'],load:()=>import('./thu/main-building.js')},
  // The search frame looks at the 45° corner where 杨廷宝's 1931 block joins Murphy's east wing (the
  // south-west-facing diagonal of the plan, "城堡式塔楼衔接", tsinghua.edu.cn/info/1182/128310), from the
  // south-west, wide and with the entrance above centre so 大礼堂 stands in the foreground (critique 8:
  // the north-west frame over the north bar was half roof and lost 大礼堂).
  {id:'thu-old-library',view:{azimuth:-35,tilt:14,extent:60,low:.3,front:[1280,-1274],phone:{tilt:20,extent:80,low:.25}},campus:'thu',replaces:['relation/20779765'],load:()=>import('./thu/old-library.js')},
  // West plaza front: the gold-framed lobby (new-xuetang.js ex = cx-R), framed tight so the drum wall
  // fills the frame and the flat drum roof is cropped (at 30° it was half the picture); desktop from
  // plaza height (14°: at 20° the roof was 45 % of it, critique 10 #9).
  {id:'thu-new-xuetang',view:{azimuth:-90,tilt:14,extent:64,low:.35,front:[1613.5,-926],wall:17,roof:.3,near:45,phone:{azimuth:-65,tilt:26,extent:160,low:.12,roof:0}},campus:'thu',replaces:['way/158112141'],load:()=>import('./thu/new-xuetang.js')},
  // The plaza the drum and its wing share (terrace, flights, pylons, court): its own entry, so it is drawn with whichever of the three is in view.
  {id:'thu-xuetang-plaza',campus:'thu',replaces:[],at:[1598.1,-917.5],radius:48,base:'way/158112141',load:()=>import('./thu/xuetang-plaza.js')},
  // The wing north-west of the drum (thu/xuetang-wing.js): fronts from the photos, door points in world metres.
  {id:'thu-music-hall',view:{azimuth:0,front:[1572,-938.5],wall:15.4},campus:'thu',replaces:['way/226671400'],load:()=>import('./thu/xuetang-wing.js').then(m=>({default:m.MUSIC}))},
  {id:'thu-history-museum',view:{azimuth:0,front:[1597.2,-960.4]},campus:'thu',replaces:['way/226671389'],load:()=>import('./thu/xuetang-wing.js').then(m=>({default:m.MUSEUM}))},
  {id:'thu-gongzi-precinct',view:{azimuth:0},campus:'thu',replaces:['way/856849934','way/1059165152','way/1059165153','way/1059165154','way/1059165155','way/1059165156','way/1059165157','way/1059165158','way/1059165159','way/1059165160','way/1059165161','way/1059165162','way/1059165163','way/1059165164','way/1059165165','way/1059165166','way/1059165167'],load:()=>import('./thu/gongzi-precinct.js')},
  {id:'thu-main-wings',view:{azimuth:0},campus:'thu',replaces:['way/79699846','way/84653294','way/79699857','way/79699868','way/743595593','way/84653292','way/743595592','way/79699858'],load:()=>import('./thu/main-wings.js')},
  {id:'thu-zijing',view:{azimuth:20,phone:{azimuth:15,tilt:28,extent:140,low:.35,look:[1515.6,-1935.8]}},campus:'thu',replaces:['way/79696972','way/79696973','way/79696974','way/79696964','way/79696965','way/79696966','way/79696968','way/79696969','way/79696955','way/79696956','way/79696957','way/79696958','way/79696959'],load:()=>import('./thu/zijing.js')},
  // Canteens open on their entrance (critique 9 #1): 观畴园's glass front with the lettered south
  // pylon (guanchou.js), 清芬园's west door under the 清芬园 sign (canteens.js).
  // Phone (critique 32: cropped to the left pylon): a portrait frame cannot hold the 55 m front
  // square-on, so it looks from the south-east like 清華大學萬人食堂_观畴园.jpg — the named south
  // pylon near, the glass front receding to the far pylon.
  {id:'thu-guanchou',view:{azimuth:90,front:[1072,-1492],wall:13.2,roof:.25,phone:{azimuth:45,extent:58,low:.2}},campus:'thu',replaces:['way/33432033'],load:()=>import('./thu/guanchou.js')},
  {id:'thu-science-hall',view:{azimuth:90},campus:'thu',replaces:['way/79701310'],load:()=>import('./thu/science-hall.js')},
  {id:'thu-tongfang',view:{azimuth:-90},campus:'thu',replaces:['way/226633636'],load:()=>import('./thu/tongfang.js')},
  {id:'thu-second-teaching',view:{azimuth:90},campus:'thu',replaces:['way/79701309'],load:()=>import('./thu/second-teaching.js')},
  {id:'thu-west-lecture',view:{azimuth:90},campus:'thu',replaces:['way/80716732'],load:()=>import('./thu/west-lecture.js')},
  {id:'thu-chemistry',view:{azimuth:0},campus:'thu',replaces:['way/83801034'],load:()=>import('./thu/chemistry.js')},
  {id:'thu-mechanical',view:{azimuth:0},campus:'thu',replaces:['way/83810378'],load:()=>import('./thu/mechanical.js')},
  {id:'thu-zijingyuan',view:{azimuth:0},campus:'thu',replaces:['way/79696970'],load:()=>import('./thu/c-zijingyuan.js')},
  {id:'thu-taoliyuan',view:{azimuth:60},campus:'thu',replaces:['way/79696971'],load:()=>import('./thu/c-taoliyuan.js')},
  {id:'thu-qingfenyuan',view:{azimuth:-90,tilt:25,extent:36,low:.08,front:[1518.6,-1410],wall:15.4,roof:.25,phone:{extent:85,low:.25,roof:0}},campus:'thu',replaces:['way/544328791'],load:()=>import('./thu/c-qingfenyuan.js')},
  {id:'thu-guanchou-front',campus:'thu',replaces:[],at:[1079,-1508],radius:52,load:()=>import('./thu/canteen-fronts.js').then(m=>({default:m.GUANCHOU}))},
  {id:'thu-qingfen-front',campus:'thu',replaces:[],at:[1512,-1398],radius:52,load:()=>import('./thu/canteen-fronts.js').then(m=>({default:m.QINGFEN}))},
  {id:'thu-taoli-front',campus:'thu',replaces:[],at:[1396,-1969],radius:52,load:()=>import('./thu/canteen-fronts.js').then(m=>({default:m.TAOLI}))},
  // From the south-west forecourt on A's knife-edge prow (thu_liujiao_ref.jpg: C's glazed drum on the
  // left, the C–A bridge behind the prow), at forecourt height (critique 10 #11). No phone roof cap:
  // it closed in on the prow face alone.
  {id:'thu-sixth-teaching',view:{azimuth:-40,tilt:22,extent:75,low:.3,front:[1650.8,-1015.4],phone:{tilt:26,extent:120,low:.35}},campus:'thu',replaces:['way/79701106','way/83690464','way/79701107'],load:()=>import('./thu/sixth-teaching.js')},
  {id:'thu-north-library',view:{azimuth:180},campus:'thu',replaces:['way/852646108'],load:()=>import('./thu/north-library.js')},
  // 紫荆操场 (critique 32: empty turf on the phone): from the south, the pitch in front and the
  // slate-blue 紫荆 dormitory rows beyond it, as in refs/thu-modern/zijing_aerial.jpg.
  {id:'thu-zijing-field',view:{azimuth:15,tilt:28,extent:150,look:[1640,-1880],phone:{tilt:26,extent:150,low:.3,look:[1640,-1940]}},campus:'thu',replaces:[],place:'way/32954864',at:[1651.4,-1851.1],radius:60},
  {id:'thu-gymnasium',view:{azimuth:0},campus:'thu',replaces:['way/83799756'],load:()=>import('./thu/gymnasium.js')},
  {id:'thu-art-academy',view:{azimuth:0},campus:'thu',replaces:['relation/19719020'],load:()=>import('./thu/art-academy.js')},
  {id:'thu-jinchun-island',view:{azimuth:180},campus:'thu',replaces:['way/1059178271','way/1359847314'],load:()=>import('./thu/jinchun-island.js')},
  // 零零阁: the two-storey viewing pavilion on the 近春园 hill (bare white octagon in the voxels).
  {id:'thu-lingling-pavilion',view:{azimuth:0},campus:'thu',replaces:['way/1070554929'],load:()=>import('./thu/lingling-pavilion.js')},
  {id:'thu-lotus-hetang',campus:'thu',replaces:[],at:[827,-929],radius:120,load:()=>import('./thu/lotus.js')},
  {id:'thu-lotus-shuimu',campus:'thu',replaces:[],at:[1064,-1123],radius:66,load:()=>import('./thu/lotus.js')},
  {id:'thu-ziqing-pavilion',view:{azimuth:0},campus:'thu',replaces:[],place:'node/7988878983',at:[1136.99,-1125.07],radius:5,load:()=>import('./thu/ziqing-pavilion.js')},
  {id:'thu-south-gate',view:{azimuth:0},campus:'thu',replaces:[],place:'node/7959888855',at:[1436.94,-538.2],radius:14,load:()=>import('./thu/south-gate.js')},
  {id:'thu-teaching-34',view:{azimuth:0},campus:'thu',replaces:['way/79701125','way/79701097','way/79700261'],load:()=>import('./thu/teaching-34.js')},
  {id:'thu-west-gym',view:{azimuth:94},campus:'thu',replaces:['way/226623363'],load:()=>import('./thu/west-gym.js')},
  {id:'thu-wen-pavilion',view:{azimuth:0,tilt:28,extent:40},campus:'thu',replaces:[],place:'node/7988927186',at:[1168.21,-1166.87],radius:10,load:()=>import('./thu/wen-pavilion.js')},
  // From the 中关村东路 apron, the 清華大學 stele low in the frame and the pylons and lodges above it
  // (Main_gate_of_Tsinghua_University.jpg); the box-edge frame left 40 % of the phone empty apron.
  {id:'thu-east-gate',floodlit:.55,view:{azimuth:0,tilt:22,extent:46,front:[1930.7,-333],low:.36,phone:{extent:60,low:.3}},campus:'thu',replaces:['way/1128051495','way/1128051496'],place:'node/1363454895',at:[1931,-350],radius:30,load:()=>import('./thu/east-gate.js')},
  {id:'thu-first-teaching',view:{azimuth:40,tilt:24,extent:80},campus:'thu',replaces:['way/79701306'],load:()=>import('./thu/first-teaching.js')},
  {id:'thu-new-hydraulics',view:{azimuth:0,tilt:28},campus:'thu',replaces:['way/85379557'],load:()=>import('./thu/new-hydraulics.js')},
  {id:'thu-science-complex',view:{azimuth:180,tilt:30},campus:'thu',replaces:['relation/20710857'],load:()=>import('./thu/science-complex.js')},
  {id:'thu-moonlight-pavilion',view:{azimuth:-135,tilt:24,extent:34},campus:'thu',replaces:[],place:'node/9756407865',at:[854.44,-1001.08],radius:8,load:()=>import('./thu/moonlight-pavilion.js')},
  {id:'thu-east-field',view:{azimuth:-90,tilt:26},campus:'thu',replaces:['way/84832395','way/1341534349','way/80716194','way/1341534350'],at:[1890,-1383],radius:95,load:()=>import('./thu/east-field.js')},
  {id:'thu-dianji',view:{azimuth:-90},campus:'thu',replaces:['way/85379553'],load:()=>import('./thu/dianji.js')},
  {id:'thu-tumu',view:{azimuth:180},campus:'thu',replaces:['way/83990426'],load:()=>import('./thu/tumu.js')},
  {id:'thu-lee-shau-kee',view:{azimuth:-45,extent:130},campus:'thu',replaces:['relation/10327870'],load:()=>import('./thu/lee-shau-kee.js')},
  {id:'thu-yifu-library',view:{azimuth:0},campus:'thu',replaces:['relation/20779764'],load:()=>import('./thu/yifu-library.js')},
  {id:'thu-architecture-hall',view:{azimuth:0,extent:120},campus:'thu',replaces:['way/80342017'],load:()=>import('./thu/architecture-hall.js')},
  {id:'thu-zhaolan',view:{azimuth:0},campus:'thu',replaces:['way/1378009826','way/1378009799','way/1378009800','way/1378009813','way/1378009814','way/1378009815','way/1378009823','way/1378009824','way/1378009827','way/1378009828','way/1378009829','way/1378009830','relation/18997426'],load:()=>import('./thu/zhaolan.js')},
  // From the south-east, as in the museum's own aerial: the long south face with its portico and
  // pool, and both east heads with their lettering.
  {id:'thu-art-museum',view:{azimuth:40,tilt:24},campus:'thu',replaces:['way/451335313'],load:()=>import('./thu/art-museum.js')},
];

const BUDGET=[8000,20000,40000];

// Mapped trees that stand where a landmark shows the place has none: [x, z, radius] in world metres
// (orbit-trees.js drops crowns inside). 东门: the only tree on the gate axis sits in the 4 m
// carriageway between the central pylons (refs/pku-east-gate/east_gate_wide.jpg shows open road).
export const TREE_HOLDOUTS=[[453.4,134.8,7]];

// Preferred camera for a place id (voxel model, clipped model or place node of a landmark).
export function landmarkView(id){
  const spec=REGISTRY.find(r=>r.view && (r.replaces.includes(id) || r.place===id || r.clip?.model===id));
  return spec?{tilt:25,...spec.view}:null;
}

export function landmarkMaterial(opts={}){
  const uniforms={...environmentUniforms,
    map:{value:opts.map||null},hasMap:{value:opts.map?1:0},tintColor:{value:new T.Vector3(...rgb(opts.color??0xffffff))},
    snowCover:{value:opts.snow??.9},wetness:{value:opts.wet??.35},alphaCut:{value:opts.alphaTest??0},
    // Map alpha < 1 is painted glass by convention (lib/facade.js glass()); it glows unless the map is a cut-out.
    glow:{value:opts.glow??(opts.alphaTest?0:1)},
    hiddenTex:{value:opts.hidden||null},hiddenCount:{value:opts.hiddenCount||1},
    // Cross-fade between a landmark's far (batch) and close-up builds: a close-up build draws the
    // dither ranks in [x, y) (one uniform shared by the build's materials, see context()).
    landmarkFade:opts.fade||{value:new T.Vector2(0,1)},
    flood:{value:new T.Vector3(opts.flood?.strength??0,opts.flood?.base??0,opts.flood?.reach??5.5)},
    // Ground/facade bounce on vertical faces (surfaceLightFill `fill`): 0 = the matte foliage/sign
    // response, .3 = what the voxel buildings get (the default for masonry: a shaded brick front at
    // 10:00 otherwise rendered near-black at every tier, critique 6 #7), ~1 for pale stone.
    fillAmount:{value:opts.fill??((opts.vine||opts.lawn)?0:.3)},
    // Base level of the landmark (anchor.ground): plain flat parts above it are roofs, at it plazas.
    groundLevel:{value:opts.ground??-1e4},
    // Smaller plan side of the landmark: pavilions and gates (< 16 m) get no painted roof plant.
    planSide:{value:opts.planSide??0},
    // fine:{to:[r,g,b] (display 0–1), width:m}: sub-metre relief (tile courses, dome seams) that
    // melts into the surface it sits on as a pixel grows past its width, so a close-up build shows
    // the same tone as the level below it, which leaves the relief out (FINE).
    fineTo:{value:new T.Vector4(...(opts.fine?.to||[1,1,1]),opts.fine?.width||.1)}};
  const defines={};if(opts.fine)defines.FINE=1;if(opts.flat)defines.FLAT=1;if(opts.batch)defines.BATCH=1;if(opts.vine)defines.VINE=1;if(opts.lawn)defines.LAWN=1;if(opts.roofTiles)defines.ROOF_TILES=1;
  return new T.ShaderMaterial({uniforms,vertexColors:true,side:opts.side??T.FrontSide,defines,
    vertexShader:`
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      #ifdef BATCH
      attribute vec4 paint;attribute float slot;uniform sampler2D hiddenTex;uniform float hiddenCount;
      varying float vHide,vSeason;
      #endif
      void main(){
        #ifdef BATCH
        // 255: the entry is shown up close (culled); 0–127: it keeps the dither ranks ≥ v/127,
        // 128–254 the ranks < (v−128)/126 (cross-fades, see setBatchFade / setBatchLow).
        vHide=floor(texture2D(hiddenTex,vec2((slot+.5)/hiddenCount,.5)).r*255.+.5);
        if(vHide>254.5){gl_Position=vec4(3.,3.,3.,1.);return;}
        // paint.a (see bake): six bits of glow, two of season (1 turf, 2 climbers).
        float packed=floor(paint.a*255.+.5);vGlow=floor(packed/4.)/63.;vSeason=mod(packed,4.);
        #else
        vGlow=0.;
        #endif
        vec4 w=modelMatrix*vec4(position,1.);world=w.xyz;vLocal=position;
        vNormal=normalize(mat3(modelMatrix)*normal);vColor=color;vUv=uv;
        #ifdef BATCH
        vColor=paint.rgb;
        #endif
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader:`
      ${shadowGLSL}
      uniform sampler2D map;uniform float hasMap,snowCover,wetness,alphaCut,glow,fillAmount,groundLevel,planSide;uniform vec3 tintColor;uniform vec3 flood;
      varying vec3 world,vNormal,vColor,vLocal;varying vec2 vUv;varying float vGlow;
      uniform vec2 landmarkFade;uniform vec4 fineTo;
      #ifdef BATCH
      varying float vHide,vSeason;
      #define TURF vSeason>.5 && vSeason<1.5
      #define CLIMBER vSeason>1.5
      #else
      #define TURF true
      #define CLIMBER true
      #endif
      // Ordered 4 × 4 dither rank (the voxel buildings' near/far fade uses the same pattern).
      float fadeRank(){return fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.3125,.25))+.03125);}
      void main(){
        // The fade decides here but discards at the end: flat normals come from screen-space
        // derivatives, which are undefined beside fragments that already discarded (the shaded
        // half of the dither then rendered black).
        #ifdef BATCH
        bool fadeCut=vHide<127.5?vHide>.5 && fadeRank()<vHide/127.:fadeRank()>=(vHide-128.)/126.;
        #else
        bool fadeCut=(landmarkFade.x>0. || landmarkFade.y<1.) && (fadeRank()<landmarkFade.x || fadeRank()>=landmarkFade.y);
        #endif
        vec3 ink=vColor*tintColor;float lit=0.;
        #ifdef FINE
        {float px=max(length(dFdx(world)),length(dFdy(world)));ink=mix(fineTo.rgb*tintColor,ink,1.-smoothstep(fineTo.w*.6,fineTo.w*2.5,px));}
        #endif
        #ifndef BATCH
        // Untextured glass parts (dark blue-grey vertex colour: classical GLASS #394a52, 学堂 #30363a)
        // light up like painted glass; neutral grey brick and stone never match.
        float glassy=hasMap<.5?smoothstep(.015,.04,ink.b-ink.r)*(1.-smoothstep(.28,.38,dot(ink,vec3(.3,.59,.11)))):0.;
        #endif
        #ifndef ROOF_TILES
        if(hasMap>.5){vec4 t=texture2D(map,vUv);if(alphaCut>0. && t.a<alphaCut)discard;ink*=t.rgb;lit=1.-t.a;}
        #endif
        bool bare=false;
        #if defined(LAWN) || defined(BATCH)
        // Turf and earth mounds (opts.lawn): green parts take the campus lawns' seasons
        // (orbit-geography.js meadow tint): lime in spring, warm in autumn, dry straw in winter.
        if(TURF && envPhysical>.5 && ink.g>ink.r+.04 && ink.g>ink.b+.04){
          vec3 meadow=ink*mix(vec3(.96,1.03,.99),vec3(1.10,1.07,.94),envPhenology.y);
          meadow=mix(meadow,ink*vec3(1.19,.99,.79),envPhenology.z);
          ink=mix(meadow,vec3(.68,.64,.50)*(.82+.20*ink.g),envPhenology.w*.72);
        }
        #endif
        #if defined(VINE) || defined(BATCH)
        // Deciduous climbers (opts.vine): leaf-green parts (g clearly above r and b) and wisteria
        // purple parts (b above g, r above g) follow the shared phenology. Bloom when the leaf-out
        // is nearly done while the spring flush is still on: ≈ 20 Apr – 10 May in Beijing.
        // Leaves May–Oct, yellow in October (like the trees, not from the first days of September);
        // bare otherwise. Other colours (posts, trellis) stay.
        // The yellow keeps each leaf's lightness, so a sheet has the same mean near (leaf by leaf) and far.
        // (Discarded at the end, like the fade: flat normals need every fragment's derivatives.)
        if(CLIMBER){
          float x=envPhenology.x,bloom=smoothstep(.85,.97,x)*smoothstep(.12,.25,envPhenology.y),leaf=envPhenology.z>.05?smoothstep(.40,.50,x):smoothstep(.93,.99,x);   // autumn: hold until ≈ 1 Nov
          bool green=ink.g>ink.r+.04 && ink.g>ink.b+.04,purple=ink.b>ink.g+.04 && ink.r>ink.g;
          if(purple && bloom<.5){
            if(leaf<.5 || dot(ink,vec3(.3,.59,.11))>.6)bare=true;   // racemes (pale) go with the bloom
            ink=vec3(.36,.50,.23);green=true;
          }
          if(green){if(leaf<.5)bare=true;ink=mix(ink,vec3(.60,.55,.29)*clamp(dot(ink,vec3(.3,.59,.11))/.34,.25,1.25),.85*smoothstep(.55,1.,envPhenology.z));}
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
        #ifdef ROOF_TILES
        // Grey 筒瓦 roofs (opts.roofTiles; uv = tile pitches across, v = map units of 4 courses up
        // from the eave, see timber.roof). The map gives the 瓦当/滴水 eave course and the roof's own
        // tone; the courses above are drawn here so they run unbroken from eave to ridge (repeating
        // the map put a dark eave band across the slope every fourth course), as rounded barrels
        // whose normals turn with the sun, dark 板瓦 troughs between them and a faint lap shadow
        // per tile. The relief fades out while a barrel pitch still spans ~2 px; rain streaks down
        // the slope, sooty lower courses and per-tile tone keep a far roof from reading as one
        // flat grey sheet (photographed 燕园 / 工字厅 roofs).
        {
          float rows=vUv.y*4.;
          vec2 g1=dFdx(vUv),g2=dFdy(vUv);
          float fu=length(vec2(g1.x,g2.x)),fv=length(vec2(g1.y,g2.y))*4.;
          vec3 mean=textureLod(map,vec2(.5),12.).rgb,eave=texture2D(map,vec2(vUv.x,1.-vUv.y)).rgb;
          // Screen derivatives outside the branches (undefined in non-uniform control flow).
          vec3 dp1=dFdx(world),dp2=dFdy(world);
          if(rows<.5){
            ink*=eave;
          }else{
            // Relief in full only while a barrel pitch spans ≥ 8 px, gone by ≈ 3.5 px (it faded from
            // 3.3 px to 1.8 px and beat into moiré stripes across the 图书馆 roof, critique c59 #9).
            float k=1.-smoothstep(.12,.28,fu),kv=1.-smoothstep(.12,.3,fv);
            float x=fract(vUv.x),course=rows-.5,rowf=fract(course);
            bool barrel=x<.72;
            float s=clamp(x/.72*2.-1.,-1.,1.),t=(x-.72)/.28*2.-1.;
            float tilt=barrel?s*.85:-t*.35;
            float ao=barrel?1.-.30*s*s*s*s:.70+.10*(1.-t*t);
            float lap=barrel?smoothstep(.84,.97,rowf)*.24*kv:0.;
            // Over its mean (≈ .90: barrels 72 % at ≈ 1.05 less laps, troughs at ≈ .58), so the roof
            // keeps its tone as the relief fades instead of brightening by a tenth while zooming out.
            float relief=mix(1.,(barrel?1.12:.76)*ao*(1.-lap)/.90,k);
            float kTile=1.-smoothstep(.2,.45,max(fu,fv*.6));
            float tone=(grainNoise(vec2(floor(vUv.x),floor(course))+fract(groundLevel*.37)*50.)-.5)*.10*kTile;
            float streak=softNoise(vec2(vUv.x*.45,course*.035)+fract(groundLevel*.37)*50.)*.65+softNoise(vec2(vUv.x*.13,course*.012)+3.)*.35;
            float patchy=softNoise(world.xz*.11+7.);
            float grime=.12*exp(-course*.16);
            ink*=mean*relief*(1.+tone+(streak-.5)*.30+(patchy-.5)*.08)*(1.-grime);
            ink*=mix(vec3(1.),vec3(1.03,1.,.93),smoothstep(.58,.85,streak)*.7);
            if(k>0.){
              vec3 p2=cross(dp2,n),p1=cross(n,dp1);
              vec3 gu=(p2*g1.x+p1*g2.x)*sign(dot(dp1,p2));
              if(dot(gu,gu)>1e-12)n=normalize(n+normalize(gu)*tilt*k);
            }
          }
        }
        #endif
        #ifndef BATCH
        // Plain (untextured) grey flat parts: roofs above the base take the shared membrane, parts at
        // the base the granite plaza grid, in the landmark's own frame
        // (orbit-shadow.js roofDetail / plazaDetail; critique 8 #1, #10).
        // Membrane decks already textured by lib/roof.js take the stains only.
        if(hasMap>.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3 && world.y-groundLevel>2.5)
          ink=roofStains(ink,vLocal.xz,max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),fract(groundLevel*.37)*50.);
        if(hasMap<.5 && glassy<.5 && n.y>.92 && envPhysical>.5 && groundLevel>-1e3){
          float chroma=max(max(ink.r,ink.g),ink.b)-min(min(ink.r,ink.g),ink.b),l=dot(ink,vec3(.3,.59,.11));
          float px=max(length(dFdx(vLocal.xz)),length(dFdy(vLocal.xz))),above=world.y-groundLevel;
          if(above>2.5 && chroma<.045 && l>.2 && l<.86)ink=roofDetail(ink,vLocal.xz,px,fract(groundLevel*.37)*50.);
          else if(above>-1. && above<.9 && chroma<.16 && l>.25 && l<.92)ink=plazaDetail(ink,vLocal.xz,px);
        }
        #endif
        // Snow on roofs, eaves and ledges above the base (orbit-shadow.js roofSnow); the far batch
        // (no base level) takes it on every upward face, which from there are roofs.
        if(envWeather.z>0. && (groundLevel<-1e3 || world.y-groundLevel>.6)){
          float lid=roofSnow(n,world.xz);
          #ifndef BATCH
          lid*=1.-glassy*.6;
          #endif
          ink=mix(ink,ROOF_SNOW,lid);
        }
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
        if(fadeCut || bare)discard;
        gl_FragColor=vec4(c,frameAlpha(world.y));
      }`});
}

// Overview batching. Far landmarks of a campus are drawn as ONE mesh: each module's detail-0
// object is baked (world positions, per-triangle colour = vertex colour × tint × the mean of its
// texture over the triangle's uv footprint, night glow from the texture's alpha) and appended.
// A per-entry slot in a small mask texture hides an entry's share while it is shown up close.
const plainAverages=new WeakMap(),cutoutAverages=new WeakMap();
// cutout: the mean colour of what a cut-out sheet shows (weighted by alpha), and how much it covers.
function textureAverager(texture,cutout=false){
  const averages=cutout?cutoutAverages:plainAverages;
  if(averages.has(texture))return averages.get(texture);
  const image=texture.image,N=Math.max(8,Math.min(256,image?.width||0,image?.height||0));
  let fn=()=>[1,1,1,1];
  try{
    const canvas=document.createElement('canvas');canvas.width=canvas.height=N;
    const c=canvas.getContext('2d',{willReadFrequently:true});c.drawImage(image,0,0,N,N);
    const px=c.getImageData(0,0,N,N).data,S=new Float64Array((N+1)*(N+1)*4);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++)for(let k=0;k<4;k++){
      const i=((y+1)*(N+1)+x+1)*4+k;
      S[i]=px[(y*N+x)*4+k]/255*(cutout&&k<3?px[(y*N+x)*4+3]/255:1)+S[i-4]+S[i-(N+1)*4]-S[i-(N+1)*4-4];
    }
    const box=(x0,y0,x1,y1,out)=>{   // integer pixel rect, half-open
      const n=(x1-x0)*(y1-y0);
      for(let k=0;k<4;k++)out[k]+=(S[(y1*(N+1)+x1)*4+k]-S[(y0*(N+1)+x1)*4+k]-S[(y1*(N+1)+x0)*4+k]+S[(y0*(N+1)+x0)*4+k]);
      return n;
    };
    const span=(a,b)=>{   // uv interval → list of pixel ranges inside 0…N (wrapped)
      if(b-a>=1)return [[0,N]];
      const fa=a-Math.floor(a),fb=fa+(b-a);
      const p0=Math.floor(fa*N),p1=Math.max(p0+1,Math.ceil(fb*N));
      return p1<=N?[[p0,p1]]:[[p0,N],[0,p1-N]];
    };
    fn=(u0,v0,u1,v1)=>{
      const out=[0,0,0,0];let n=0;
      if(texture.flipY){const t=1-v1;v1=1-v0;v0=t;}
      for(const [x0,x1] of span(u0,u1))for(const [y0,y1] of span(v0,v1))n+=box(x0,y0,x1,y1,out);
      return out.map(v=>v/Math.max(1,n));
    };
  }catch{/* tainted or missing image: plain white */}
  averages.set(texture,fn);
  return fn;
}
// → {pos: xyz per corner, paint: r, g, b bytes and glow × 63 · 4 + season (1 turf, 2 climbers: the
// parts that follow the phenology up close) per corner, the layout far-file.js ships}
function bake(object){
  const pos=[],paint=[],byte=v=>Math.max(0,Math.min(255,Math.round(v*255)));
  object.updateMatrixWorld(true);
  const p=new T.Vector3();
  object.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry,u=mesh.material.uniforms||{};
    const P=g.attributes.position,C=g.attributes.color,UV=g.attributes.uv;
    const map=u.hasMap?.value>.5?u.map.value:null,cut=u.alphaCut?.value||0,avg=map?textureAverager(map,cut>0):null;
    const season=mesh.material.defines?.LAWN?1:mesh.material.defines?.VINE?2:0;
    const tint=u.tintColor?.value||{x:1,y:1,z:1},gl=u.glow?.value||0,flood=u.flood?.value;
    for(let i=0;i+2<P.count;i+=3){
      let t=[1,1,1,1];
      if(avg&&UV){
        const us=[UV.getX(i),UV.getX(i+1),UV.getX(i+2)],vs=[UV.getY(i),UV.getY(i+1),UV.getY(i+2)];
        t=avg(Math.min(...us),Math.min(...vs),Math.max(...us)+1e-4,Math.max(...vs)+1e-4);
        // Cut-out sheets (ivy): a triangle that is mostly hole is left out, as its holes are up close.
        if(cut>0){if(t[3]<cut)continue;t=[t[0]/t[3],t[1]/t[3],t[2]/t[3],1];}
      }
      for(let k=i;k<i+3;k++){
        p.fromBufferAttribute(P,k).applyMatrix4(mesh.matrixWorld);pos.push(p.x,p.y,p.z);
        const r=C?C.getX(k):1,gg=C?C.getY(k):1,b=C?C.getZ(k):1;
        // Floodlit landmarks keep their uplight in the overview batch, as glow (warm, additive).
        const wash=flood?.x>0?flood.x*Math.exp(-Math.max(0,p.y-flood.y)/flood.z)*(.3*r*tint.x*t[0]+.59*gg*tint.y*t[1]+.11*b*tint.z*t[2])*1.1:0;
        paint.push(byte(r*tint.x*t[0]),byte(gg*tint.y*t[1]),byte(b*tint.z*t[2]),Math.round(Math.min(1,gl*(1-t[3])+wash)*63)*4+season);
      }
    }
  });
  return {pos:Float32Array.from(pos),paint:Uint8Array.from(paint)};
}

// Display-sRGB components of a '#rrggbb' string or 0xrrggbb number, without three's colour management.
export function rgb(value){
  const n=typeof value==='string'?parseInt(value.slice(1),16):value;
  return [(n>>16&255)/255,(n>>8&255)/255,(n&255)/255];
}

// Merge parts into one draw. Each part may be indexed or not; colours are flat per part.
// Written straight into typed arrays (no growing JS arrays to copy and collect afterwards).
export function mergeParts(parts,material){
  const prepared=[];let total=0;
  for(const part of parts){
    let g=part.geometry;
    if(g.index)g=g.toNonIndexed();
    if(part.matrix)g=g.clone().applyMatrix4(part.matrix);
    if(!g.attributes.normal)g.computeVertexNormals();
    const p=g.attributes.position.array,n=g.attributes.normal.array;
    let uv=g.attributes.uv?.array;
    const count=p.length/3;
    // part.uv = [x,y,w,h] atlas rectangle (0-1, y from the top): the part's 0-1 uvs are remapped into it.
    // The remap flips v (three's v 1 = top of a plane → the cell's top canvas row), so a part with
    // an atlas rect keeps three's own uvs: do not also apply the flipY=false v flip that a quad with
    // its own canvas texture needs (lib/massing.js panel) — that paints the cell upside down.
    if(part.uv){
      const [ax,ay,aw,ah]=part.uv,mapped=new Float32Array(count*2);
      for(let i=0;i<count;i++){
        const s=uv?Math.min(1,Math.max(0,uv[2*i])):.5,t=uv?Math.min(1,Math.max(0,uv[2*i+1])):.5;
        mapped[2*i]=ax+s*aw;mapped[2*i+1]=ay+(1-t)*ah;
      }
      uv=mapped;
    }
    prepared.push({part,p,n,uv,count});total+=count;
  }
  const positions=new Float32Array(total*3),normals=new Float32Array(total*3),colors=new Float32Array(total*3),uvs=new Float32Array(total*2);
  let o=0;
  for(const {part,p,n,uv,count} of prepared){
    positions.set(p,o*3);normals.set(n.length===p.length?n:n.subarray(0,p.length),o*3);
    if(part.colors)colors.set(part.colors.length>count*3?part.colors.slice(0,count*3):part.colors,o*3);
    else{
      const [r,g,b]=rgb(part.color??0xffffff);
      for(let i=o*3,end=(o+count)*3;i<end;i+=3){colors[i]=r;colors[i+1]=g;colors[i+2]=b;}
    }
    if(uv)uvs.set(uv.length>count*2?uv.subarray(0,count*2):uv,o*2);
    o+=count;
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.BufferAttribute(positions,3));
  geometry.setAttribute('normal',new T.BufferAttribute(normals,3));
  geometry.setAttribute('color',new T.BufferAttribute(colors,3));
  geometry.setAttribute('uv',new T.BufferAttribute(uvs,2));
  geometry.computeBoundingSphere();geometry.computeBoundingBox();
  const mesh=new T.Mesh(geometry,material);
  mesh.layers.enable(2);
  return mesh;
}

function triangles(object){
  let n=0;
  object.traverse(o=>{if(o.isMesh){const g=o.geometry;n+=(g.index?g.index.count:g.attributes.position.count)/3;}});
  return n;
}

export function disposeObject(object){
  object.traverse(o=>{
    if(o.geometry)o.geometry.dispose();
    const materials=Array.isArray(o.material)?o.material:o.material?[o.material]:[];
    for(const m of materials){
      for(const key of Object.keys(m.uniforms||{}))if(key==='map' && m.uniforms.map.value)m.uniforms.map.value.dispose();
      m.dispose();
    }
  });
}

// regions: [{campus, models (catalog rows, terrain offset applied), architecture}]
// reshadow(): re-render the sun shadow map (it is cached until the sun moves), called once per
// frame batch whenever landmarks are built or swap in for voxels.
export function createLandmarks(scene,regions,ground,refresh,reshadow=()=>{}){
  // Re-render the cached sun shadow map once things settle (one pass, not one per landmark build;
  // 300 ms, not 700: the recast then mostly lands while the camera still moves, not after it stops).
  // Throttled, not debounced: a burst of swaps (a zoom-in crossing many landmarks' level bands)
  // re-renders every SHADOW_MS instead of once 300 ms after the last one, so the shadows of the
  // incoming looks change with their fades instead of after the camera stopped.
  let shadowTimer=0;const SHADOW_MS=120;
  const shadowsChanged=()=>{if(!shadowTimer)shadowTimer=setTimeout(()=>{shadowTimer=0;reshadow();},SHADOW_MS);};
  if(new URLSearchParams(location.hash.slice(1)).get('landmarks')==='0')return {update(){},motion(){},pick(){},top(){return null;},dispose(){}};
  const group=new T.Group();group.name='landmarks';scene.add(group);
  const frustum=new T.Frustum(),projection=new T.Matrix4();
  const entries=[];
  for(const spec of REGISTRY){
    if(!spec.load)continue;   // view-only entries (preferred camera for a place, nothing to build)
    const region=regions.find(r=>r.campus===spec.campus);
    if(!region)continue;
    const rows=spec.replaces.map(id=>region.models.find(m=>m.id===id)).filter(Boolean);
    if(spec.replaces.length && !rows.length)continue;
    const clipRow=spec.clip && region.models.find(m=>m.id===spec.clip.model);
    if(spec.clip && !clipRow)continue;
    if(clipRow && !rows.length)rows.push(clipRow);
    const level=spec=>region.models.find(m=>m.id===spec.base)?.bounds[1]??ground(...spec.at);
    const box=new T.Box3();
    if(rows.length && !spec.at)for(const row of rows){box.expandByPoint(new T.Vector3(...row.bounds.slice(0,3)));box.expandByPoint(new T.Vector3(...row.bounds.slice(3)));}
    else{
      const [x,z]=spec.at,y=ground(x,z),r=spec.radius;
      box.set(new T.Vector3(x-r,y-1,z-r),new T.Vector3(x+r,y+r*1.5,z+r));
    }
    const row=rows[0];
    const anchor=row?{origin:row.origin,bounds:row.bounds,ground:row.bounds[1],
      center:{x:(row.bounds[0]+row.bounds[3])/2,z:(row.bounds[2]+row.bounds[5])/2},
      size:{x:row.bounds[3]-row.bounds[0],y:row.bounds[4]-row.bounds[1],z:row.bounds[5]-row.bounds[2]}}:
      {origin:[spec.at[0],level(spec),spec.at[1]],bounds:box.min.toArray().concat(box.max.toArray()),ground:level(spec),
        center:{x:spec.at[0],z:spec.at[1]},size:{x:spec.radius*2,y:spec.radius*1.5,z:spec.radius*2}};
    entries.push({spec,region,anchor,box,size:box.getSize(new T.Vector3()).length(),module:null,loading:false,failed:0,built:new Map(),pending:new Map(),prebuilt:new Map(),shown:null,hidden:false,slot:entries.length,baked:null});
  }
  // Overview batch: one mesh per campus holding every baked far landmark (see bake()).
  const slots=Math.max(1,entries.length),hiddenData=new Uint8Array(slots).fill(255);
  const hiddenTex=new T.DataTexture(hiddenData,slots,1,T.RedFormat,T.UnsignedByteType);hiddenTex.needsUpdate=true;
  const batchMaterial=landmarkMaterial({batch:true,flat:true,side:T.DoubleSide,snow:.8,wet:.4,hidden:hiddenTex,hiddenCount:slots});
  const batches=new Map();   // campus → {mesh, dirty}
  // A degenerate stand-in, so the batch program compiles with the first frame's (orbit.js).
  const probe=new T.Mesh(new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(new Float32Array(9),3)),batchMaterial);
  group.add(probe);
  let batchQueued=false;
  function setHidden(entry,on){return setBatchFade(entry,on?1:0);}
  // 0: the batch draws the entry; 1: hidden; between: it keeps the dither ranks ≥ the value.
  // True when the value changed.
  function setBatchFade(entry,h){return setBatchValue(entry,h>=1?255:Math.round(Math.max(0,h)*127));}
  // The bottom ranks instead: < t (a far bake fading in over overview voxels, which keep the top).
  function setBatchLow(entry,t){return setBatchValue(entry,t<=0?255:t>=1?0:128+Math.round(t*126));}
  function setBatchValue(entry,v){
    if(hiddenData[entry.slot]===v)return false;
    hiddenData[entry.slot]=v;hiddenTex.needsUpdate=true;return true;
  }
  // Entries waiting for their bake to reach the batch (crossFade) switch once it has.
  function retarget(){for(const e of entries)if(e.target==='far' && e.shown!=='far' && (e.shown!==null || !e.hidden) && batchReady(e))crossFade(e,'far');}
  // Far ↔ close-up and detail-level swaps cross-fade over FADE_MS with the ordered dither the
  // voxel buildings use for theirs (no pop: both looks share every frame of the fade). A fade
  // starts only once the incoming look can draw (close-up build compiled, far bake in the
  // batch); until then the current look stays.
  // Every swap, at rest or moving, takes FADE_MS and starts at once: a long or queued fade left
  // landmarks stippled for seconds after a place opened.
  const FADE_MS=260,fading=new Set();let fadeFrame=0;
  const batchReady=entry=>{const b=batches.get(entry.spec.campus);return Boolean(entry.baked && b?.mesh && !b.dirty && b.mesh.parent);};
  // True when it changed what is drawn (a fade cut short, a build shown or hidden, the batch).
  function settle(entry){
    let changed=fading.delete(entry);entry.fade=null;
    const prev=entry.built.get('prev');
    if(prev && entry.shown!=='prev'){entry.built.delete('prev');group.remove(prev);disposeObject(prev);changed=true;}
    for(const [level,built] of entry.built){
      const visible=level===entry.shown,fade=built.userData.fade?.value;
      if(built.visible!==visible || (fade && (fade.x!==0 || fade.y!==1)))changed=true;
      built.visible=visible;fade?.set(0,1);
    }
    return setHidden(entry,entry.shown!=='far') || changed;
  }
  function fadeStep(now){
    fadeFrame=0;
    for(const entry of fading){
      // Progress by frame time, at most 50 ms per frame, but done within ~1 s of wall time (fade-clock.js).
      const job=entry.fade;
      const t=Math.min(1,fadeClock(job,now,job.duration)/job.duration);
      if(t>=1){endFade(entry);continue;}
      if(job.voxels){
        // First arrival over the catalog model's voxels (voxelFade): the incoming look takes the
        // dither ranks the dissolving voxels give up ('far' voxels keep the top, 'near' the bottom).
        // ('none': nothing to give way, e.g. gates and streets that replace no model.)
        const low=job.voxels!=='near';
        for(const [level,built] of entry.built){built.visible=level===job.to;if(level===job.to)built.userData.fade?.value.set(...(low?[0,t]:[1-t,1]));}
        if(job.to!=='far')setHidden(entry,true);else if(low)setBatchLow(entry,t);else setBatchFade(entry,1-t);
        continue;
      }
      // Incoming close-up builds take ranks [0, t); the far batch can only keep [h, 1), so an
      // incoming far look takes [1 - t, 1) and the outgoing build the rest.
      const cut=job.to==='far'?1-t:t;
      for(const [level,built] of entry.built){
        const role=level===job.to?true:level===job.from?false:null;
        built.visible=role!==null;
        if(role!==null)built.userData.fade?.value.set(...(role===(job.to!=='far')?[0,cut]:[cut,1]));
      }
      if(job.to==='far' || job.from==='far')setBatchFade(entry,cut);else setHidden(entry,true);
    }
    refresh();
    if(fading.size)fadeFrame=requestAnimationFrame(fadeStep);
  }
  // A fade's end: the incoming look alone. A voxel fade ends with the replaced models collapsed
  // (they cast until then): reshadow. A close-up build that faded out stops casting too (the far
  // batch casts all along).
  function endFade(entry){
    const job=entry.fade;
    settle(entry);if(entry.clipAfter){entry.clipAfter=false;replaceVoxels(entry);}
    if(job.voxels || job.from!=='far' && job.from!==null)shadowsChanged();
  }
  // While frames are slow or long tasks keep coming (fade-clock.js framesSlow) a swap happens in
  // one frame: any in-between step of a fade could stay on screen for seconds (O9).
  function startFade(entry,job){
    entry.fade=job;
    if(framesSlow()){endFade(entry);refresh();return;}
    fading.add(entry);
    if(!fadeFrame)fadeFrame=requestAnimationFrame(fadeStep);
  }
  function crossFade(entry,to){
    // Already fading to it: let the fade run (cutting it short jumped to the end in one frame).
    if(entry.fade?.to===to)return;
    if(entry.ahead===to){entry.ahead=undefined;aheadSet.delete(entry);}   // made ahead, now used
    let from=entry.fade?entry.fade.to:entry.shown;
    // Culled (hide) with a far bake: the batch drew it all along, so it fades from there.
    if(from===null && entry.hidden && hiddenData[entry.slot]===0 && batchReady(entry))from='far';
    const cut=entry.fade?settle(entry):false;
    const ready=to==='far'?batchReady(entry):entry.built.has(to);
    const visible=from!==null && (from==='far'?batchReady(entry):entry.built.has(from));
    // The bake reaches the batch a moment later (rebuildBatches): keep the close-up until then.
    if(to==='far' && !ready && visible){if(cut)refresh();return;}
    // A first far look whose bake is not in the batch yet: the voxels stay until it is (retarget);
    // switching now dropped the voxels at once and the bake popped in a batch rebuild later.
    if(to==='far' && !ready && from===null && !entry.hidden){if(cut)refresh();return;}
    if(from===null && ready && voxelFade(entry,to))return;
    onGpu(entry);entry.shown=to;onGpu(entry);
    // Without the shared fade the models go at once, here: the last of voxelFade's tries can come from
    // its own timer, and with the look already shown no later update() took them away. 紫荆's 13
    // dormitories then kept their blurry overview brick through the rebuilt fronts.
    if(ready)replaceVoxels(entry);
    // Nothing to fade: refresh only if the drawn look changed (re-entering the view as the same
    // far bake changes nothing, and a forced redraw there cost a full frame mid-pan).
    if(from===to || !ready || !visible){if(settle(entry) || cut)refresh();return;}
    startFade(entry,{from,to,start:performance.now(),duration:FADE_MS});
    // An incoming close-up build casts from the fade's start (one built ahead never re-rendered
    // the shadows when attached); the far batch casts all along.
    if(to!=='far')shadowsChanged();
  }
  // A landmark's first look replaces the catalog model's voxels by cross-fading with them (it used
  // to swap in one frame, 7-15k px at once on settling). Needs every replaced model at a resting
  // level, all the same one (each keeps one half of the dither ranks), and no clip; otherwise the
  // swap stays. A landmark that replaces nothing (a gate, a street) just fades in.
  function voxelFade(entry,to){
    if(entry.hidden && (entry.spec.replaces.length || entry.spec.clip))return false;
    const arch=entry.region.architecture,levels=new Set(entry.spec.replaces.map(id=>arch.level(id)));
    // A clipping landmark fades in over the whole model; the cut follows at the end (settle).
    const voxels=!entry.spec.replaces.length || entry.spec.clip?'none':levels.size===1?[...levels][0]:null;
    if(!voxels){
      // Mixed or mid-fade: the detailed ones fade to the overview first, then this runs again
      // (a few tries; after that the swap happens as before).
      entry.voxelTries=(entry.voxelTries||0)+1;
      if(entry.voxelTries>4)return false;
      for(const id of entry.spec.replaces)if(arch.level(id)==='near')arch.yieldTo(id);
      clearTimeout(entry.voxelTimer);
      entry.voxelTimer=setTimeout(()=>{if(entry.shown===null && entry.target===to && !entry.fade)crossFade(entry,to);},FADE_MS+80);
      return true;
    }
    entry.voxelTries=0;
    const duration=FADE_MS;
    if(entry.spec.clip)entry.clipAfter=true;
    else{for(const id of entry.spec.replaces)arch.replace(id,true,duration);entry.hidden=true;}
    entry.shown=to;onGpu(entry);
    shadowsChanged();
    startFade(entry,{from:null,to,start:performance.now(),duration,voxels});
    return true;
  }
  function rebuildBatches(){
    batchQueued=false;
    for(const [campus,b] of batches){
      if(!b.dirty)continue;b.dirty=false;
      const parts=entries.filter(e=>e.spec.campus===campus && e.baked);
      const n=parts.reduce((a,e)=>a+e.baked.pos.length/3,0);
      const pos=new Float32Array(n*3),paint=new Uint8Array(n*4),slot=new Float32Array(n);
      let o=0;
      for(const e of parts){const count=e.baked.pos.length/3;pos.set(e.baked.pos,o*3);paint.set(e.baked.paint,o*4);slot.fill(e.slot,o,o+count);o+=count;}
      const g=new T.BufferGeometry();
      // No normals or uvs: the batch shades by facet (FLAT), WebGL's constants stand in for them.
      g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('paint',new T.BufferAttribute(paint,4,true));
      g.setAttribute('slot',new T.BufferAttribute(slot,1));
      // Union of the parts' boxes (each computed once when baked), not a pass over every vertex.
      const box=new T.Box3();for(const e of parts)box.union(e.baked.box);
      g.boundingBox=box;g.boundingSphere=box.isEmpty()?new T.Sphere():box.getBoundingSphere(new T.Sphere());
      if(b.mesh){b.mesh.geometry.dispose();b.mesh.geometry=g;}
      else{
        b.mesh=new T.Mesh(g,batchMaterial);b.mesh.renderOrder=OCCLUDERS;b.mesh.layers.enable(2);b.mesh.userData.batch=campus;b.mesh.frustumCulled=true;
        const mesh=b.mesh;warm(mesh,()=>{if(probe.parent){group.remove(probe);probe.geometry.dispose();}group.add(mesh);takeOver();retarget();shadowsChanged();refresh();});   // its program links in the background
      }
    }
    takeOver();retarget();shadowsChanged();refresh();
  }
  // Every landmark's far look, shipped with the map (far-file.js): the batch holds them all from the
  // start and the catalog models they replace are never drawn, near or far, so a view shows the
  // landmark's own shape and colours before its module has been fetched and built. painted(): the
  // map is on show, so landmarks in view fade in as usual instead of taking their places at once.
  let drawn=()=>true;
  function adopt(looks,painted=()=>false){
    drawn=painted;
    for(const entry of entries){
      const look=looks.get(entry.spec.id);
      if(!look || entry.baked)continue;
      const {box}=look;
      // The same at every texture size: always current (fresh, ahead).
      entry.baked={pos:look.pos,paint:look.paint,box:look.pos.length?new T.Box3(new T.Vector3(...box.slice(0,3)),new T.Vector3(...box.slice(3))):new T.Box3(),get textureSize(){return qualityFlags().textureSize;}};
      entry.adopted=true;
      const b=batches.get(entry.spec.campus)||{mesh:null,dirty:false};b.dirty=true;batches.set(entry.spec.campus,b);
    }
    rebuildBatches();
  }
  function takeOver(){
    for(const entry of entries){
      if(!entry.adopted || !batchReady(entry))continue;
      entry.adopted=false;
      if(entry.shown!==null || entry.fade)continue;   // its build was quicker
      if(last && drawn() && frustum.intersectsBox(entry.box)){entry.target='far';crossFade(entry,'far');continue;}
      entry.shown=entry.target='far';settle(entry);replaceVoxels(entry);
    }
  }
  function bakeOf(entry,object){
    const baked=bake(object);
    baked.box=boxOf(baked.pos);baked.textureSize=qualityFlags().textureSize;
    disposeObject(object);   // the batch keeps only the baked arrays
    return baked;
  }
  // object null: the entry's prebake (see prebake below) joins the batch.
  function addToBatch(entry,object){

    entry.baked=object?bakeOf(entry,object):entry.prebaked;entry.prebaked=null;
    const b=batches.get(entry.spec.campus)||{mesh:null,dirty:false};batches.set(entry.spec.campus,b);
    b.dirty=true;
    // Landmarks bake one after another while the camera pans: one rebuild covers a burst of them.
    if(!batchQueued){batchQueued=true;setTimeout(rebuildBatches,120);}
  }
  function context(entry,detail,bake=false){
    const flags=qualityFlags();
    const size=flags.textureSize,paints=[];
    // One fade range per build, shared by all of its materials (see crossFade below).
    paints.fade={value:new T.Vector2(0,1)};
    return {THREE:T,detail,budget:BUDGET[detail],anchor:entry.anchor,ground,textureSize:size,paints,
      // Gates lit by ground floodlights at night (registry `floodlit`) get the uplight term.
      material:opts=>landmarkMaterial({fade:paints.fade,ground:entry.anchor.ground,planSide:Math.min(entry.anchor.size.x,entry.anchor.size.z),...(entry.spec.floodlit?{flood:{strength:entry.spec.floodlit,base:entry.anchor.ground,reach:entry.spec.floodReach}}:{}),...opts}),
      merge:mergeParts,dispose:disposeObject,
      canvas(w,h,draw){
        const scale=Math.min(1,size/Math.max(w,h));
        const canvas=document.createElement('canvas');
        canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
        // Painted on the CPU (willReadFrequently keeps the canvas unaccelerated). A bake reads its
        // textures back (textureAverager), and reading a GPU-rastered canvas waits for the GPU
        // (40–80 ms per texture while the map renders). Every other canvas too: a GPU canvas
        // rasterised the slices' recorded ops in one flush in the GPU process (brick courses,
        // windows, lettering: 100–160 ms per facade on a GTX 750 Ti), which held back the map's
        // frames mid-pan; on the CPU they are drawn inside the ~8 ms slices that replay them, and
        // the finished canvas is uploaded once like an image. The drawing calls are the same.
        const c=canvas.getContext('2d',{willReadFrequently:true});c.scale(scale,scale);
        // Painting is deferred: the build queue runs it in idle slices after build() returns (see
        // paintSlice). `draw` may be a list of steps painted in order (lib/paint.js atlas cells).
        // Each step is recorded first and its calls replayed over several slices (recorder.js).
        for(const step of [draw].flat())paints.push({c,draw:step,args:[w,h]});
        const texture=new T.CanvasTexture(canvas);paints.textures=[...(paints.textures||[]),texture];
        texture.flipY=false;texture.anisotropy=4;texture.wrapS=texture.wrapT=T.RepeatWrapping;
        return texture;
      }};
  }
  // A module build makes its geometry at once but leaves its canvas painting (the bulk of a
  // 50–400 ms build: brick courses, windows, lettering) to `painting`, which the build queue runs
  // a few steps per idle slice; a far build also precomputes its bake there, one texture per
  // slice. The finished object waits in entry.prebuilt until the queue asks for it again, so no
  // single task builds, paints and bakes a whole landmark. Steps run in their original order with
  // no other build in between, so the pixels are the same as painting inline.
  let painting=null;
  function build(entry,detail,bake=false){
    const key=bake?'far':detail,size=qualityFlags().textureSize,ready=entry.prebuilt.get(key);
    if(ready){entry.prebuilt.delete(key);if(ready.textureSize===size)return ready.object;disposeObject(ready.object);}
    if(painting)return null;
    try{
      const ctx=context(entry,detail,bake),object=entry.module.build(ctx);
      if(entry.module.footing!==false)settleFootings(object,ground,entry.anchor.ground);   // footings reach the ground on slopes (lib/settle.js)
      object.userData.fade=ctx.paints.fade;
      const count=triangles(object);
      if(count>BUDGET[detail])console.warn('Landmark',entry.spec.id,'detail',detail,'uses',count,'triangles (budget',BUDGET[detail]+')');
      const steps=[...ctx.paints];
      if(bake)for(const texture of ctx.paints.textures||[])steps.push(()=>textureAverager(texture));
      if(!steps.length)return object;
      painting={entry,key,object,steps,textures:ctx.paints.textures||[],textureSize:size,bake};
      return null;
    }catch(error){console.error('Landmark',entry.spec.id,error);entry.failed=Date.now()+60000;return null;}
  }
  // Run painting steps for ~8 ms (up to 40 ms of an idle period with the camera still); true
  // once the job is done. A paint step is recorded, then its calls are replayed until the slice's
  // deadline (a big facade spans several slices).
  function paintSlice(ms=8){
    const job=painting,start=performance.now(),deadline=start+ms;
    try{
      do{
        if(job.ops){
          job.at=replay(job.ops.c,job.ops.list,job.at,deadline);
          if(job.at<job.ops.list.length)break;
          job.ops=null;continue;
        }
        // A step's own run (recording a big facade, a bake's texture average) can take 5–15 ms:
        // start one only early in a slice, so a slice stays near its 8 ms.
        if(performance.now()>Math.max(start+3,deadline-5))break;
        const step=job.steps.shift();
        if(typeof step==='function'){step();continue;}
        const list=record(step.c,step.draw,step.args);
        if(list)job.ops={c:step.c,list},job.at=0;
        else step.draw(step.c,...step.args);
      }while((job.steps.length || job.ops) && performance.now()<deadline);
    }catch(error){console.error('Landmark',job.entry.spec.id,error);job.entry.failed=Date.now()+60000;painting=null;disposeObject(job.object);return true;}
    if(job.steps.length || job.ops)return false;
    for(const texture of job.textures)texture.needsUpdate=true;
    painting=null;
    job.entry.prebuilt.set(job.key,{object:job.object,textureSize:job.textureSize});
    return true;
  }
  // A build (or bake) is current when it was made at today's texture size; older ones stay on
  // screen until their rebuild is done (see the build queue below).
  const prebaked=entry=>entry.prebaked?.textureSize===qualityFlags().textureSize;
  const fresh=(entry,detail,far)=>{
    const size=qualityFlags().textureSize;
    if(far)return entry.baked?.textureSize===size;
    return (entry.pending.get(detail)||entry.built.get(detail))?.userData.textureSize===size;
  };
  // far: the landmark is small on screen → drawn from the campus batch (detail 0, baked).
  function show(entry,detail,far){
    const key=far?'far':detail;
    entry.target=key;
    if(entry.shown===key && fresh(entry,detail,far))return;
    if(far){
      if(!fresh(entry,0,true)){
        if(prebaked(entry))addToBatch(entry,null);
        else{const object=build(entry,0,true);if(!object)return;addToBatch(entry,object);}
      }
      crossFade(entry,'far');
    }else{
      if(!fresh(entry,detail,false)){
        const object=build(entry,detail);if(!object)return;
        attach(entry,detail,object);
        // A first appearance with nothing to keep (no bake yet) shows the voxels until then.
        if(entry.shown===null && !entry.baked)return;
        if(entry.shown===null)crossFade(entry,'far');
      }
      // Still compiling (pending): attach() cross-fades once it can draw. (Fading to it now marked
      // it shown with nothing to draw: the landmark blinked out until the compile finished.)
      else if(entry.built.has(detail))crossFade(entry,detail);
    }
    // crossFade, replace() and clip() redraw when they change what is drawn.
    replaceVoxels(entry);
  }
  // A finished close-up build joins the group (hidden) once its shaders are compiled; until then
  // the entry keeps what it shows (the far bake, another level or a build made at another texture
  // size), then cross-fades if that level is still wanted. ahead: built in advance (prelevel
  // below), nothing changes on screen.
  function attach(entry,detail,object,ahead=false){
    object.userData.textureSize=qualityFlags().textureSize;object.name=entry.spec.id;
    object.traverse(o=>{if(o.isMesh){if(!o.userData.noShadow)o.layers.enable(2);o.userData.landmark=entry;if(!o.material.transparent)o.renderOrder=OCCLUDERS;}});   // noShadow: alpha-cut decals
    entry.pending.set(detail,object);
    warm(object,()=>{
      if(entry.pending.get(detail)!==object){disposeObject(object);return;}
      entry.pending.delete(detail);
      const old=entry.built.get(detail);
      // A rebuild of a level the entry is leaving (shown or fading out): keep the old build
      // (disposing it blanked the landmark, or cut its fade short, for a frame or more).
      if(old && entry.target!==detail && (entry.shown===detail || entry.fade?.from===detail || entry.fade?.to===detail)){disposeObject(object);return;}
      if(old){
        if(entry.fade)settle(entry);
        // Shown: it stays as 'prev' and the rebuild cross-fades over it (it swapped in one frame).
        if(entry.shown===detail && entry.target===detail){
          const prev=entry.built.get('prev');if(prev){group.remove(prev);disposeObject(prev);}
          entry.built.set('prev',old);entry.shown='prev';
        }else{group.remove(old);disposeObject(old);}
      }
      entry.built.set(detail,object);object.visible=false;
      group.add(object);
      if(ahead && entry.target!==detail){entry.ahead=detail;aheadSet.add(entry);return;}
      if(entry.target===detail){
        if(old && entry.shown===detail){entry.shown=null;}   // (not shown: no 'prev' kept)
        crossFade(entry,detail);replaceVoxels(entry);
      }
      shadowsChanged();refresh();
    });
  }
  // The landmark takes over from the catalog model's voxels once it draws something.
  function replaceVoxels(entry){
    if(entry.hidden || entry.shown===null || entry.clipAfter)return;
    entry.hidden=true;
    for(const id of entry.spec.replaces)entry.region.architecture.replace(id,true);
    if(entry.spec.clip){
      const g=entry.anchor.ground;
      entry.clipBoxes??=entry.spec.clip.boxes.map(([x0,y0,z0,x1,y1,z1])=>[x0,y0+g,z0,x1,y1+g,z1]);
      entry.region.architecture.clip(entry.spec.clip.model,entry.clipBoxes,true);
    }
    shadowsChanged();
  }
  // Build queue. A module build (procedural geometry + canvas textures) or an overview bake takes
  // 20–250 ms of main thread; run inline from update() they froze the drag that brought the
  // landmark into view. Missing builds are queued instead, largest on screen first, and run one per
  // idle slice; until then the entry keeps what it showed (its voxels, or its previous build).
  // Far bakes are made ahead of need (prebake): with the camera at rest and nothing queued, every
  // landmark's overview bake is computed in idle slices, nearest first, and kept aside (not in the
  // batch, which casts shadows whether a slot is drawn or not). A zoom-out that brings landmarks
  // to their far look then swaps them in while the camera still moves, instead of baking them one
  // by one for 2-3 s after it stopped.
  // Builds also run while a gesture holds the camera still (STILL_MS without a camera change):
  // only a moving camera defers them (a 20-70 ms build there is a dropped frame).
  const queue=new Map();let queued=0,moving=false,lastMove=0;const STILL_MS=250;
  const lastMatrix=new T.Matrix4();let lastZoom=0;
  const busy=()=>moving && performance.now()-lastMove<STILL_MS;
  const idle=globalThis.requestIdleCallback?fn=>requestIdleCallback(fn,{timeout:250}):fn=>setTimeout(fn,30);
  function runQueue(idleDeadline){
    queued=0;
    if(painting){
      // The painted landmark goes back through update(): it swaps in if it is still wanted.
      const ms=!busy() && idleDeadline?.timeRemaining?Math.min(40,Math.max(8,idleDeadline.timeRemaining())):8;
      if(paintSlice(ms)){if(last)update(...last);}
      if(!queued && (painting || queue.size || !aheadDone))queued=idle(runQueue);
      return;
    }
    let next=null;
    for(const [entry,job] of queue)if(!next || job.priority>next[1].priority)next=[entry,job];
    // Nothing wanted now: work ahead (far bakes and close-up levels near the view, see ahead()).
    if(!next){
      if(busy()){queued=setTimeout(runQueue,Math.max(40,STILL_MS-(performance.now()-lastMove)));return;}
      if(ahead())queued=idle(runQueue);
      return;
    }
    // While the camera moves, a new geometry build (20-70 ms of main thread, critique 9 jank) waits
    // for it to hold still; painting slices (≤ 8 ms) and swaps of finished builds go on.
    if(busy() && !next[0].prebuilt.has(next[1].far?'far':next[1].detail) && !fresh(next[0],next[1].detail,next[1].far) && !(next[1].far && prebaked(next[0]))){queued=setTimeout(runQueue,Math.max(40,STILL_MS-(performance.now()-lastMove)));return;}
    queue.delete(next[0]);
    show(next[0],next[1].detail,next[1].far);
    if(queue.size || painting || !aheadDone)queued=idle(runQueue);
  }
  // Work ahead of need, one step per idle slice: the landmark nearest the view axis that lacks
  // its far bake (prebake) or, among the AHEAD nearest, its first close-up level (prelevel) loads
  // its module, builds (painting runs in the queue's slices) and bakes or attaches. True while
  // there is more to do. Nearest first for both, so the looks around the view are ready first.
  // Close-up levels made ahead: a zoom-in brings dozens of landmarks past their level band at
  // once (36 near the library at 492 m), and building them one by one (50-150 ms each) kept the
  // view changing for 2-3 s after the camera stopped. Made ahead, they are compiled and attached
  // hidden; crossing the band then only starts the fade, in that frame. Their number is bounded
  // per tier (landmarkAhead, ~1-3 MB each): builds made ahead and never shown are freed, farthest
  // first, once the view moves on and more than that many are kept.
  const aheadSet=new Set();let aheadDone=false,aheadTurn=false;
  const axis=new T.Ray(),centre=new T.Vector3();
  // Close-up builds that were on screen keep their GPU copy up to the tier's landmarkMemory; past it
  // the longest unseen give theirs up (budget.js) before the frame that uploads the new one, so a
  // jump never holds two places' worth. Geometry and canvases stay in memory, and three uploads them
  // again on the next draw: coming back shows the same build at once, no rebuild, no far look first.
  let trimming=false;
  function onGpu(entry){
    const data=entry.built.get(entry.shown)?.userData;
    if(!data)return;
    data.used=performance.now();
    if(data.gpu)return;
    data.gpu=true;
    if(!trimming){trimming=true;queueMicrotask(trimGpu);}
  }
  function trimGpu(){
    trimming=false;
    const builds=[];
    for(const entry of entries)for(const [key,object] of entry.built){
      const data=object.userData;
      if(data.gpu)builds.push({object,bytes:data.bytes??=buildBytes(object),used:data.used,keep:object.visible || entry.shown===key || Boolean(entry.fade)});
    }
    for(const {object} of toFree(builds,qualityFlags().landmarkMemory*1e6)){freeGpu(object);object.userData.gpu=false;}
  }
  function ahead(){
    if(aheadDone || !last || painting)return false;
    const flags=qualityFlags(),size=flags.textureSize,cap=flags.landmarkAhead??0,level=Math.min(flags.landmarkDetail,1);
    const camera=last[0];
    axis.origin.setFromMatrixPosition(camera.matrixWorld);camera.getWorldDirection(axis.direction);
    const live=entries.filter(e=>!(Date.now()<e.failed) && !e.loading).map(e=>[Math.sqrt(axis.distanceSqToPoint(e.box.getCenter(centre))),e]);
    // Far bakes nearest first; close-up levels by distance over size: a landmark reaches its
    // band (140 px) only once the view is a few of its sizes across, so a large one a few hundred
    // metres off needs it before a small gate next to the axis.
    const order=live.sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
    const near=live.map(([d,e])=>[d/Math.max(e.size,1),e]).sort((a,b)=>a[0]-b[0]).slice(0,cap).map(x=>x[1]);
    // Over the cap: free the made-ahead build farthest from the view (never one shown or fading).
    if(aheadSet.size>cap){
      let drop=null,most=-1;
      for(const entry of aheadSet){
        const level=entry.ahead;
        if(near.includes(entry) || entry.target===level || entry.shown===level || entry.fade?.to===level || entry.fade?.from===level)continue;
        const d=axis.distanceSqToPoint(entry.box.getCenter(centre));if(d>most){most=d;drop=entry;}
      }
      if(drop){
        const built=drop.built.get(drop.ahead);if(built){group.remove(built);disposeObject(built);drop.built.delete(drop.ahead);}
        drop.ahead=undefined;aheadSet.delete(drop);
      }
    }
    // One of each in turn while both have work left.
    const far=order.find(e=>e.baked?.textureSize!==size && e.prebaked?.textureSize!==size);
    const close=near.find(e=>!e.built.has(level) && !e.pending.has(level));
    aheadTurn=!aheadTurn;
    const entry=close && (aheadTurn || !far)?close:far;
    if(entry){
      if(!entry.module){
        entry.loading=true;
        entry.spec.load().then(module=>{entry.module=module.default;entry.loading=false;if(!queued)queued=idle(runQueue);})
          .catch(error=>{entry.loading=false;entry.failed=Date.now()+30000;console.warn('Landmark module',entry.spec.id,error);});
        return true;
      }
      // null while its painting runs (paintSlice keeps the result in prebuilt for the next call)
      if(entry===far){const object=build(entry,0,true);if(object)entry.prebaked=bakeOf(entry,object);}
      else{const object=build(entry,level);if(object)attach(entry,level,object,true);}
      return true;
    }
    aheadDone=true;return false;
  }
  function request(entry,detail,far,priority){
    // Already built at this level (or prebaked): swapping is cheap, do it now.
    if(fresh(entry,detail,far) || far && prebaked(entry)){queue.delete(entry);show(entry,detail,far);return;}
    // Back in view with its voxels already replaced but the wanted build still queued (deferred
    // while the camera moves): it drew nothing at all until then (a hole, then a pop on settling).
    // A build it already has stands in meanwhile; the queued one cross-fades over it.
    if(entry.shown===null && entry.hidden && !entry.fade){
      const have=[...entry.built.keys()].filter(k=>k!=='prev').sort((a,b)=>Math.abs(a-detail)-Math.abs(b-detail));
      const stand=far && batchReady(entry)?'far':have.length?have[0]:batchReady(entry)?'far':null;
      if(stand!==null){entry.target=stand;crossFade(entry,stand);}
    }
    queue.set(entry,{detail,far,priority});
    if(!queued)queued=idle(runQueue);
  }
  function hide(entry){
    if(entry.shown===null)return;
    onGpu(entry);
    entry.target=null;
    let changed=fading.delete(entry);entry.fade=null;
    for(const built of entry.built.values()){changed||=built.visible;built.visible=false;built.userData.fade?.value.set(0,1);}
    // A culled entry stays in the batch (no extra draw); only its close-up meshes are hidden.
    if(entry.baked)changed=setHidden(entry,false) || changed;
    // A far entry leaving the view changes no pixel: no forced redraw (a full frame mid-pan).
    entry.shown=null;if(changed)refresh();
  }
  // `&lod=far` (debug A/B, as in orbit-scene.js): the far looks at every zoom.
  const farOnly=/(?:^|[#&?])lod=far\b/.test(globalThis.location?.hash||'');
  let last=null;
  function update(camera,view,span){
    last=[camera,view,span];
    if(!lastMatrix.equals(camera.matrixWorld) || camera.zoom!==lastZoom){lastMatrix.copy(camera.matrixWorld);lastZoom=camera.zoom;lastMove=performance.now();aheadDone=false;}
    projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
    frustum.setFromProjectionMatrix(projection);
    const flags=qualityFlags();
    for(const entry of entries){
      if(!frustum.intersectsBox(entry.box)){queue.delete(entry);hide(entry);continue;}
      const pixels=entry.size*view.clientHeight/span;
      // Hysteresis: a zoom that hovers around a threshold does not swap the look back and forth.
      // The band is narrow (about 1 %, jitter only): the look at rest must not depend on whether the
      // view was reached by zooming in or out (110/140 and 440/520 bands left them differing; a
      // 132/140 band still left 花神 shore at 136 px far zoomed in, close zoomed out, library 492 m).
      const now=entry.target??entry.shown,close=now!==null && now!=='far';
      const far=farOnly || pixels<=(close?138.5:140);
      const detail=Math.min(flags.landmarkDetail,pixels>(now===2?515:520)?2:pixels>(close?138.5:140)?1:0);
      if(entry.module || far && entry.baked){request(entry,detail,far,pixels);continue;}
      if(entry.loading || Date.now()<entry.failed)continue;
      entry.loading=true;
      entry.spec.load().then(module=>{
        entry.module=module.default;entry.loading=false;
        if(last)update(...last);
      }).catch(error=>{
        entry.loading=false;entry.failed=Date.now()+30000;
        console.warn('Landmark module',entry.spec.id,error);
      });
    }
    if(!queued && !aheadDone)queued=idle(runQueue);
  }
  // Builds depend only on the texture size (ctx.textureSize) and their detail level (picked per
  // update). A quality change used to dispose and rebuild every landmark in one task: a 1–2 s
  // freeze mid-drag (the former frame governor changed tiers there). Now levels the tier no
  // longer shows are freed, and builds made at another texture size are replaced through the
  // build queue while they keep drawing.
  onQualityChange(()=>{
    const flags=qualityFlags();aheadDone=false;
    for(const entry of entries){
      for(const [level,built] of entry.built)if(level>flags.landmarkDetail){
        group.remove(built);disposeObject(built);entry.built.delete(level);if(entry.shown===level)entry.shown=null;
      }
      for(const level of entry.pending.keys())if(level>flags.landmarkDetail)entry.pending.delete(level);
    }
    if(last)update(...last);
  });
  const tops=new WeakMap();
  return {
    update,adopt,
    // Every far look as baked by the modules (tools/detail/landmark_looks.mjs), null until all are.
    looks(){
      const rows=entries.map(e=>[e.spec.id,e.baked||e.prebaked]);
      return rows.every(r=>r[1])?rows.map(([id,{pos,paint}])=>({id,pos,paint})):null;
    },
    // Camera manipulation in progress (orbit.js controls start/end): defer new builds.
    motion(on){moving=on;if(!on && !queued && (queue.size || painting || !aheadDone))queued=idle(runQueue);},
    // Diagnostics (window.__iso with debug=1): what each landmark in view shows.
    bakes(){
      // Bytes held by the builds made ahead (canvas pixels + geometry arrays); GPU copies only once shown.
      let bytes=0;const seen=new Set(),list=[];
      for(const entry of aheadSet){const before=bytes;entry.built.get(entry.ahead)?.traverse(o=>{
        if(!o.isMesh)return;
        if(!seen.has(o.geometry)){seen.add(o.geometry);for(const a of Object.values(o.geometry.attributes))bytes+=a.array.byteLength;bytes+=o.geometry.index?.array.byteLength||0;}
        const map=o.material.uniforms?.map?.value;if(map?.image && !seen.has(map)){seen.add(map);bytes+=map.image.width*map.image.height*4;}
      });list.push(entry.spec.id+':'+((bytes-before)/1e6).toFixed(1));}
      let kept=0,keptMB=0;for(const e of entries)for(const o of e.built.values())if(o.userData.gpu){kept++;keptMB+=(o.userData.bytes??=buildBytes(o))/1e6;}
      return {done:aheadDone,kept,keptMB:Math.round(keptMB),ahead:aheadSet.size,aheadMB:+(bytes/1e6).toFixed(1),list:list.join(' '),prebaked:entries.filter(e=>e.prebaked).length,baked:entries.filter(e=>e.baked).length,total:entries.length,queued:queue.size,painting:Boolean(painting)};},
    state(){
      const view=last;if(!view)return [];
      return entries.filter(e=>frustum.intersectsBox(e.box)).map(e=>({id:e.spec.id,shown:e.shown,pixels:Math.round(e.size*view[1].clientHeight/view[2]),queued:queue.has(e),built:[...e.built.keys()],painting:painting?.entry===e,hidden:e.hidden,batch:hiddenData[e.slot],fade:e.fade&&[e.fade.from,e.fade.to,e.fade.voxels||''].join('>'),levels:e.spec.replaces.map(id=>e.region.architecture.level?.(id)).join(','),target:e.target,prebaked:Boolean(e.prebaked)}));
    },
    // Highest point of the landmark shown for place `id` (its close-up build), or null.
    top(id){
      const entry=entries.find(e=>e.spec.place===id || e.spec.replaces.includes(id) || e.spec.clip?.model===id);
      const built=entry && [...entry.built.values()].find(o=>o.visible);
      if(!built)return null;
      if(!tops.has(built))tops.set(built,new T.Box3().setFromObject(built).max.y);
      return tops.get(built);
    },
    pick(ray){
      const hits=ray.intersectObjects(group.children.filter(o=>o.visible),true);
      for(const hit of hits){
        let entry=hit.object.userData.landmark;
        if(hit.object.userData.batch){
          entry=entries[hit.object.geometry.attributes.slot.getX(hit.face.a)];
          if(!entry || hiddenData[entry.slot])continue;
        }
        if(!entry)continue;
        const id=entry.spec.place||entry.spec.replaces[0]||entry.spec.clip?.model;
        if(id)return {id,distance:hit.distance};
      }
    },
    group,
  };
}
