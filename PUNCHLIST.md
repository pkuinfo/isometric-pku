# Punch list

The realism work runs from this list only. Each item has a done test and a before/after shot
pair. An item is closed only when its test passes on the live site and the shots are recorded.
When every item is closed, the work stops. New defects (from the user or the reviewer) are added
here first, then worked.

Shots live in the session scratchpad (`$S/<round>/…`); a closed item names the pair it was judged on.

## Reported by the user

| # | Item | Done test | Before / after | Status |
|---|------|-----------|----------------|--------|
| U1 | 光华管理学院 calligraphy upside down | Tower reads 光华管理学院 top→bottom with the emblem on top; fascia reads left→right; the sign finder reports 0 flipped texts | `r94/before/gh_tower*` / `r94/after/gh_tower_fix.jpg` | done (9d9a142) |
| U2 | Every other lettered sign | Sign finder over every `fillText` in landmarks reports 0 flipped or mirrored; no mirrored text visible from behind; close-up of each sign | `r94/sweep_sheet.jpg` | done (9d9a142, 5daff44, ed062e0, acac439); left: 光华 2号楼 pier sign inside the wall, double-sided building signs (r99) |
| U3 | 鲁斯亭 floats over 湖心岛 | Pavilion base on the island ground (gap < 0.15 m); its shadow attached | `r96/luce_*_{before,after}.jpg` | done (c5d1789) |
| U4 | 石舫 drawn as a boat with railings | Low grey stone hull at water level, no railings or superstructure; matches the 未名湖 photos | `r94/boat_sheet2.jpg` | done (8d0f7f5) |
| U5 | Off-campus roads near-invisible | Main roads outside campus solid asphalt and legible at 1500/600/200 m; continuous across the campus edge | `r95/roads_{far,mid,close}_*` | done (f74df58, 57edf83) |
| U6 | 北四环 footbridge weird (floating slabs) | Deck square across on columns; ramps/stairs reach the pavement; no flat slabs or speckles | `r95/footbridge_*_photo_*` | done (46e22ad, 08ba94d) |
| U7 | 燕园–畅春新园 bridge, heads and road | Deck straight across 颐和园路; ramps land on the pavement; median planted with kerbs; crossings match satellite | `r95/changchun_*`, `r97/ccA_*` | done (46e22ad, e8f57ff) |
| U8 | Roadside structures look abnormal | Close-up walk of every main road shows no floating, odd-angled or stray pieces (reviewer R1) | `r97/` | partly done: 四通桥 north approach band, white wedge at ground-edge junction corners |
| U9 | Stadium blurry and jagged from far | At 400–1500 m spans: smooth track edges, continuous lane and pitch lines | `r96/sport_*_before_after.png` | done (75dab3c, 6f08f0b) |
| U10 | Text and objects "guessed" (no-guess rule) | Each landmark element is backed by a source or photo; unverified elements removed or simplified | `r94/` | partly done: invented 海淀路 shop names removed (3f7bf56); full pass open; 三角地 poster wall (removed in reality 2007) needs the user's call |

## Open, found by us

| # | Item | Done test | Status |
|---|------|-----------|--------|
| O1 | ~450 Tsinghua buildings and 6 landmarks with gaps under walls on slopes (art-academy 8.8 m, relation/19719020 5.7 m, 六教 3.1 m, main-wings, 紫荆, 新清华学堂, 主楼, 博雅塔 1.9 m) | Grounding audit: no visible gap > 0.15 m on any model or landmark; close-ups of the worst 15 | done (r101: building pads + wall-foot grounding + landmark footings; tests/grounding.test.mjs 0 floaters, was 601 models / 33 landmarks); `r101/worst_sheet.jpg` |
| O2 | 5 bike sheds with posts 0.15–0.3 m off the ground on slopes | Grounding audit: 0 | done (r101: posts reach the ground under their own foot); tests/grounding.test.mjs |
| O3 | PKU estate pitched roofs (蔚秀园, 承泽园, 镜春园, 朗润园) | Roofs match satellite/photos; zoom sweep ≤ 2 % | done for 镜春园/朗润园 (cb064f5); 蔚秀园/承泽园 have no qualifying houses |
| O4 | PKU unit entrances on residential blocks | As Tsinghua (cfa490a) | open (after O3) |
| O5 | Toilet outside 圆明园南门 (way 171504590) not modelled | Present, grounded, same look at every zoom | open: built in 6efdf26 on an old base, redo on current main |
| O6 | Fixed isometric pixel map lacks this week's buildings | Re-baked tiles show the edge buildings and roofs | open |
| O7 | 17 Tsinghua estates on estimated wall colours | Photo-sourced tone or documented "no clear photo" | open |
| O8 | Pale walls in shade show faint windows from far | Window rows visible at 220 m span | open |
| O9 | Landmarks seen mid-dissolve (dotted ghost) 14–22 s after a place opens while the machine is loaded (三角地, 清华学堂, 理教 in integration runs; clean on re-shoot) | On a throttled CPU/GPU (e.g. 4× CPU slowdown), no landmark is still dissolving 5 s after the camera settles; the old look stays fully visible until the new one is painted | open |

## Permanent checks (run before every deploy)

- **Sign orientation:** `tests/signs.test.mjs` (`bun run test`; the r94 sign finder in node, no browser; `node tools/checks/signs.mjs` lists offenders) fails on any flipped or mirrored text. First run (r101) found the 日晷 hour ring upside down on its upper face; fixed.
- **Grounding:** `tests/grounding.test.mjs` (`bun run test`; models' wall feet, landmark footings, bike-shed posts against terrain-delta.dat; `node tools/checks/grounding.mjs` lists offenders) fails on any floater above 0.15 m.
- **Continuity:** the zoom sweep worst step stays within 2 % (or no worse than main); stipple on the 30 places stays within +200 blocks per shot.
- **Merges:** merge in the integration worktree, never the main checkout. After any hand-resolved conflict, rerun stipple and the sweep before deploying.

## Reviewer (changes no code)

R1: shoots close-ups along every main road and at 40 places, compares them with public photos,
and adds each defect above with a shot and a proposed done test.

## Reviewer findings (round 1)

Shot against the live site (https://map.pkuharness.com, 2026-12-11), 2026-09-23 10:00 clear, desktop 1440×900
unless noted. Camera = `#at=<x>,0,<z>&orbit=<azimuth>,<pitch>,<span>`. Shots in `$S/rv/` (S = session
scratchpad); satellite references are Esri World Imagery exports of the same box (`$S/rv/sat_*.jpg`).
Rig: `$S/pw/rv.mjs` (one load, camera moved per shot, settle on streaming/landmark queues).

| ID | Place / camera | What's wrong | Evidence | Shot | Sev | Proposed done test |
|----|----------------|--------------|----------|------|-----|--------------------|
| V8 | 清华 二校门, `at=1220,0,-856 orbit=20,40,60` | Two tall trees stand on the gate's axis right in front of the white arch, with more beside them, hiding the gate from the south. It's the campus's best-known photo spot | Satellite: an open paved forecourt runs south of the gate to the road; the trees are only on either side, not in front | `rv_V_ermen_trees.jpg`, `sat_ermen.jpg` | high | From the south at 60 and 120 m, the whole gate face is visible; no tree trunk inside the forecourt polygon — **done (2664087)**, after `r99/after/V8_{60,120,s120}_d.jpg` |
| V9 | 中关村北大街 footbridge north of 清华西门, `at=419,0,-1141 orbit=25,42,150` (lon 116.30890, lat 40.00228) | The footbridge is a thin beige ribbon with a kinked, zig-zag deck. Its two ramps lie as flat strips beside the road with no columns and no stair or ramp structure. Same "floating slab" look as U6 | Satellite: a straight grey deck square across the road, with ramps running north along both kerbs | `rv_V_zgcb06_footbridge.jpg`, `rv_V_zgcb06_full.jpg`, `sat_zgcb06.jpg` | high | U6's test applied here: deck straight and square on columns, ramps reach the pavement, no flat slabs; same check for every footbridge in the road-network data — **done (88d768f)**, all three 中关村北大街 footbridges north of 清华西门; after `r99/after/V9_rv_d.jpg`, `r99/after1/V9_{60,b2,b3}_d.jpg` |
| V10 | 颐和园路 west side, from 蔚秀园 down to 畅春园/勺园, e.g. `at=-447,0,430 orbit=27,42,150`, `at=-465,0,271`, `at=-777,0,-446` | West of the road (and north of the 蔚秀园 stretch) the ground fades through a lumpy grey-to-white blob edge into pure white. Side roads run into the white as bare ribbons and stop | Satellite (`sat_yhy_changchun.jpg`): 畅春园 dorms with red roofs, a school sports field and a construction site directly west of the road. The white covers PKU's own 畅春园 area | `rv_V_yhy07_void.jpg`, `rv_V_yhy06_void.jpg`, `rv_V_yhy01_void.jpg` | high | At 150 m along 颐和园路 both sides show ground, blocks and trees; no white within 150 m of any main road; side roads end at a junction or the map edge, never mid-white |
| V11 | 中关村北大街, 清华西门 to 40.011 N, e.g. `at=419,0,-1141`, `at=425,0,-992`, `at=741,0,-1909` (orbit 25,42,150) | West side: bare grey ground, then white void. East side: featureless grey with no buildings for long stretches. No street trees along either kerb | Satellite (`sat_zgcb06.jpg`): the 圆明园 park edge west of the road, wooded with paths and a wall; a dense residential block east of it; trees along both kerbs | `rv_V_zgcb06_full.jpg`, `rv_V_zgcb08_void.jpg`, `rv_V_zgcb01_void.jpg` | high | Both kerbs tree-lined. West side is park ground (trees and paths, no white); east side has simplified blocks; checked every 150 m from 清华西门 to the map's north edge |
| V12 | East of 中关村北大街 just north of 北四环 (south of the 四通桥 footbridge), `at=527,0,689 orbit=25,42,150` | The east side of the road dissolves into a white void with a soft blob edge, ~50 m from the kerb, in the middle of the city | Satellite (`sat_zgcb17.jpg`): a full block of mid-rise buildings, a school with a green court, and courtyards right up to the kerb | `rv_V_zgcb17_void.jpg` | high | Same as V10: no white within 150 m of a main road; blocks present (simplified OK) |
| V14 | 成府路 south side from 清华西南门 to 五道口, `at=1243,0,99`, `at=1543,0,86` (orbit 25,42,150) | South of 成府路 everything is white: no ground, buildings or trees. Side streets leave the road as bare ribbons into the white. The north side is one ~300 m flat yellowish slab façade labelled 正蓝旗 | Satellite (`sat_cf_wudaokou.jpg`): dense high-rise blocks (华清嘉园, 五道口 commercial towers), car parks and street trees right up to the south kerb. 五道口 is one of the best-known places near either campus | `rv_V_cf05_void.jpg`, `rv_V_cf07_void.jpg` | high | Same as V10 along all of 成府路; blocks south of the road present and simplified |
| V15 | 北四环 along PKU's south side, from 万泉河 to 中关村 east, every shot from `at=-720,0,905` to `at=2242,0,803` (orbit 25,42,150) | The ring road and its side roads are grey ribbons on pure white, with no ground, kerbs, verges, trees or buildings for ~3 km. Interchange ramps (万泉河 at x≈-720, the loop at x≈-340) are drawn flat: they cross and overlap the main carriageways at grade, with no elevation, and seams and slivers show where ribbons overlap (x≈2242) | Satellite (`sat_b4w_interchange.jpg`, at x≈-720): a multi-level cloverleaf whose loop ramps pass over or under the main road, with built-up blocks and tree-lined verges on every side | `rv_V_b4w09_white.jpg`, `rv_V_b4w01_interchange.jpg`, `sat_b4w_interchange.jpg`, `rv_V_b4w03_loop.jpg`, `rv_V_b4w19_overlap.jpg` | high | At 150 m: ground and verges on both sides; no white within 150 m; ramps that cross the ring road are lifted on piers (or, if the elevation isn't sourced, drawn as under-passes, not as flat overlaps); no ribbon-overlap seams |
| V1 | 校景亭 by 红湖, `at=-297,0,-331 orbit=20,40,120` | A pale mint semicircular disc (~25 m across, soft gradient edge) sits on the ground around the pavilion, cutting across lawn and path. Reads as a stray selection halo, not a real surface. Same pale disc around the small pavilion west of 大礼堂 (`at=1168,0,-1167`) | Satellite: the pavilion stands on a wooded mound by 红湖, no paved disc. | `rv_V_xiaojing_disc.jpg` | high | No disc or halo around either pavilion at 120 m and 60 m; ground matches the lawn/path around it |
| V2 | North edge of 朗润园, `at=135,0,-638 orbit=20,40,120` | The water channel between the north road (along the 圆明园 wall) and 朗润园 is drawn as a lumpy grey-white band. North of the road, the 圆明园 side is a white void | Satellite: a ~20 m dark water channel with footbridges runs along the south side of the road, and north of the road there is a paved plaza with buildings and trees. The same channel *is* drawn as water further east, at 清华西门 | `rv_V_langrun_north.jpg`, `sat_langrun_north.jpg` | high | The channel is continuous water from 朗润园 to 清华西门. North of the road it's ground with simplified blocks, not a white void, at 120 and 300 m |
| V3 | Inside 清华西南门 (west of the curving entry road), `at=940,0,-14 orbit=20,40,120` | A ~100 m × 120 m flat grey void with no buildings, trees or paths | Satellite: a school with a sports court, mid-rise blocks and courtyards fill this area | `rv_V_thu_xinan_void.jpg`, `sat_thu_xinan.jpg` | high | Buildings present (simplified is fine), with trees and paths; no grey expanse > 40 m without features |
| V4 | North of PKU 第一体育场 ("攀岩与户外拓展区"), `at=124,0,-216 orbit=20,40,120` | The area is drawn as a large grey asphalt plaza with irregular green paint-blob lawns | Satellite: a brown earth field with a grid of lines, a blue-roofed structure at its west end and a green court at its east end; no blob lawns | `rv_V_yiti_north.jpg`, `sat_yiti_north.jpg` | medium | Surface reads as an earth/sport field matching satellite; no blob-shaped grass patches on hard ground |
| V5 | 学一 / 家园 forecourt, `at=-197,0,638 orbit=20,40,120` | Four red vertical posts (~3 m, thin, casting shadows) stand in a line across the forecourt between 家园食堂 and 学一/松林餐厅. They're unidentifiable: they look like markers or debug pins | Poles this thin can't be judged on satellite (`sat_jiayuan_roof.jpg` shows a tree strip and bike racks there); nothing in our sources names them, so under the no-guess rule they need a source | `rv_V_xueyi_redposts.jpg` | medium | Each post is identified from a photo (and drawn as that object) or removed — **done (5f84872)**: they were 家园's red banners (lib/forecourt.js) on the old voxel front line; no photo shows banners, so removed; after `r99/after/V5_{120,close}_d.jpg` |
| V6 | 清华西门 surroundings, `at=451,0,-736 orbit=20,40,120` | West of 中关村北大街, the whole block is a flat grey ground with parking-stripe marks; east of the gate it's grey ground with one white canopy | Satellite: west side has a parking lot, long sheds and buildings; NE quadrant has single-storey courtyard housing | `rv_V_thu_westgate.jpg`, `sat_thu_westgate.jpg` | medium | Off-campus blocks along the road present (simplified boxes OK); no featureless grey > 60 m beside a main road |
| V7 | 家园食堂 roof, `at=-194,0,549 orbit=20,40,120` | Drawn as one big shallow dark hip "pyramid" over the whole block | Satellite: the hip roof is only a perimeter ring. Inside it are flat roof terraces, plant and a large glass skylight over a central light well | `rv_V_jiayuan_roof.jpg`, `sat_jiayuan_roof.jpg` | medium | Roof plan matches satellite: a hipped ring around flat terraces and a skylight; top-down shot overlaid on satellite — **done (e3b9590)**, after `r99/after/V7_120_d.jpg`, `r99/after1/V7_top_d.jpg` |
| V13 | Verges along 中关村北大街 (PKU 东门 to 四通桥), e.g. `at=487,0,-21`, `at=453,0,-401` (orbit 25,42,150); also north of 第一体育场 (V4) | Grass is drawn as irregular paint-splotch blobs scattered over grey hard ground, with no kerbs or planting beds; it doesn't read as lawn, verge or tree pit. Beside the road it's the dominant texture | Satellite (`sat_zgcb17.jpg`, `sat_zgcb06.jpg`): verges are continuous tree rows over strips of planted ground or paving; there are no free-floating grass blobs | `rv_V_zgcb13_blobs.jpg`, `rv_V_zgcb11_blobs.jpg` | medium | Verge ground is a planted strip with a clean edge, or paving; no grass patch on hard ground smaller than 30 m² that isn't a mapped lawn |

Round 1 coverage: 54 places at 120 m (desktop) and 41 of them at 60 m. Roads every 150 m on 颐和园路 and the
north half of 中关村北大街; every 300 m on the rest of 中关村北大街, 成府路 (west half) and 北四环. **Not yet
covered** (round 2): 海淀路, 双清路, 清华东路, 清华西路, the east half of 成府路, the internal campus roads,
the phone viewport and the remaining Tsinghua places at 60 m. V1–V15 are ranked high first.

### Round r99 notes

- **r94 leftovers:** mirrored sign text from behind — done (95acb7d): each catalog sign triangle carries its reading side (from its uv mapping) and is dropped from the other side; fronts unchanged (`r99/after1/SG_zh_f_d.jpg`). Duplicate 西门 in search — done (95acb7d): node/3957789229 is 燕东园's west gate, now 燕东园西门. 光华 2号楼 pier sign — open: the sign is not visible from the south even when moved onto the outermost voxel plane (`r99/gh2.jpg`); its position needs the photos re-checked.
- **V1:** open. Root cause found: the 校景亭 PKU-3D model (way/1056350630) includes its mound as voxel material 11 (flat concrete roof) in #a7b58e, which renders as the pale disc. The fix is a lawn retint or a terrain mound (then re-run appearance_faces.py); the 大礼堂 pavilion is not a catalog model and needs its own source traced.
- **V2, V3, V6:** open, and they overlap r100's work. The 万泉河 channel at 朗润园 (OSM way/23426825, z ≈ −706) and the voids at 清华西南门 and 清华西门 lie outside both the PKU map extent and the Tsinghua display extent, so only the off-campus city plane, ground extent and building masses can draw them.
- **V4, V13:** open. The blobs are the imagery vegetation class (greens = 3 in geography.py, from ground-vegetation.png), not mapped lawns; the 攀岩与户外拓展区 earth field has no OSM polygon, and the ground has no earth class to draw one.
- `tree_clearance.py` reports the committed `data/tree-clearance.json` as stale already on main (539f647); rebuilding it drops ~80 trees, among them the 中关村北大街 rows. It was left unchanged.

- **Checks (r99):** stipple on the 30 places, main → r99: 528 → 520 in total, worst shot +2 (thu_zijingfield_d, pku_lijiao_d). Zoom sweep at 家园食堂 (1500 → 60 → 1500 m): worst step 2.86 % on main and 2.86 % on r99 (mean 5.31 → 5.32), so no worse than main.
