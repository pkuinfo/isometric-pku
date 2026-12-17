# Realism and continuity push: report (2026-12-06 → 2026-12-11)

Goal: students of both universities recognise their campus at a glance (real colours, roofs,
windows, entrances, signs), while the map stays smooth and looks the same at every zoom, with no
mosaic, blur, stipple, popping or colour flips. Work ran from [PUNCHLIST.md](../PUNCHLIST.md):
every item reported by the user or found by a reviewer carries a done test and before/after
shots, and an item is closed only when its test passes on the live site.

## What changed

**Continuity (top priority)**
- Same view, same look, whether you zoom in or out: detail selection depends on size only, and
  landmark far and near looks are built ahead, so a zoom settles within about 0.4 s.
- Fades are short and bounded in wall time (≤ ≈1 s even on a slow device), never queued.
- The runtime quality governor and motion scaling are gone, so nothing changes its look while
  moving.

**Signs and text**
- Upside-down and mirrored lettering fixed at the root: a double V flip in the atlas
  convention. This fixed 光华, 建筑馆, 逸夫馆, the 日晷, 清华西门 and 勺园 from behind.
- Building signs draw only from their reading side.
- A permanent test (`tests/signs.test.mjs`) fails on any flipped or mirrored text.

**Grounding**
- 湖心岛 raised, so 鲁斯亭 stands on it.
- Building pads, wall-foot model bases and landmark footings: 0 floating buildings, landmarks or
  shed posts, down from ≈600.
- A permanent test (`tests/grounding.test.mjs`).

**No guesses**
- 石舫 is only its stone hull.
- Invented shop names, parasols, fountains, stacks, a duplicate shelter and the 三角地 poster
  wall are removed.
- 华表 rebuilt from photos (云板, 承露盘, 犼).

**Buildings**
- Photo-sourced wall tones for the estates around both campuses.
- Pitched tile roofs for the cottages and courtyard houses: 胜因院, 新林院, 燕东园, 镜春园 and
  朗润园.
- Windows on every storey of 209 plain Tsinghua buildings, legible from far even on pale shaded
  walls.
- Unit entrances on residential slabs: 188 at Tsinghua and 62 at PKU, plus enclosed balconies
  and shopfronts.
- 24 edge buildings and 43 campus buildings that had been missing.

**Roads and roadside**
- Off-campus streets drawn as clear asphalt, continuous across the campus edge.
- Footbridges (北四环, 畅春新园, 清华西门, 蓝旗营) built as decks on piers with real stairs.
- Bus stops, straight zebra crossings, 北四环 merges and the 五道口 station on the 13号线
  viaduct.

**Off-campus city layer**
- Simplified building masses (CNBH heights) with no white voids.
- Rounded kerb trees, wooded parks with paths, and night lighting.
- An automated check (`tests/city-layer.test.mjs`) that nothing stands on a road.

**Ground and sports**
- The PKU–Tsinghua seam closed, and asphalt blotches removed.
- Campus ground stops at the 圆明园 wall.
- Tracks and courts have smooth edges and continuous lines at every zoom.

**UI (Liquid Glass)**
- Lit night glass, legible chips over foliage, and 44 pt touch targets.
- Calm motion.
- Labels never cut off by the controls on the phone.

## How it was checked
- **Zoom sweep:** 1500 → 60 → 1500 m at the library and 大礼堂; the worst step stays at ≈1.7 % and ≈1.1 %.
- **Checkerboard (stipple) detector:** 30 places on desktop and phone, compared with the previous live build before every deploy.
- **Tests:** 59 node tests, including the sign, grounding and city-layer checks.
- **Merging:** every merge went through an integration worktree, and every hand-resolved conflict was re-checked before deploying.
- **Reviewer:** three rounds by a no-code reviewer at 40+ places, every main road, phone, night and closest zoom, compared with photos and satellite.

## Still open (see PUNCHLIST.md)
- **O6 pixel map:** the 等距模式 tiles predate this work. PKU is re-baked but not committed, and the Tsinghua bake still needs 2–4 h of GPU.
- **O7:** 17 Tsinghua estates are still on estimated colours, because no clear photos were found.
- **O9:** a rare long freeze can still hold a fade on a very slow device.
- **Ramps and the 圆明园 boundary:** the 北四环 ramps are at grade; the 圆明园 park paths near the old ground edge.
- **X5:** a service-road stripe in the Tsinghua class raster needs the base land-cover data to rebuild.
- **W7:** 蓝旗营 is one block, because the tower outlines aren't in any source.
- **W11:** an intermittent dot pattern that was never reproduced.
- **W12:** a stray line at the 清华西门 junction.
- **Buildings once drawn from type estimates:** 28 / 29 / 30 / 32楼, 动振小楼 and 西阶梯教室 are rebuilt from plans, photos and the aerial; 45 / 45甲 / 45乙 follow their plans, but no photo names a 45 block, so their wall finish is still the quarter's type.
- **O7:** four Tsinghua estates (西楼, 一区, 清华大学公寓, 双清苑) have no photo source and stay on an estimated wall tone.

## Repository
`data/voxels` (the PKU-3D source voxels, read only by the build tools) moved out of git into the
GitHub release `voxels-2026-12`; fetch it with `tools/fetch_voxels.sh`. History was rewritten to
keep only the current generated art and bundles, which shrank the repository by several hundred
megabytes.
