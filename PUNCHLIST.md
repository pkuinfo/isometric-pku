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
| U2 | Every other lettered sign | Sign finder over every `fillText` in landmarks reports 0 flipped or mirrored; no mirrored text visible from behind; close-up of each sign | `r94/` sign sweep | open |
| U3 | 鲁斯亭 floats over 湖心岛 | Pavilion base on the island ground (gap < 0.15 m); its shadow attached | `r96/luce_*_{before,after}.jpg` | done (c5d1789) |
| U4 | 石舫 drawn as a boat with railings | Low grey stone hull at water level, no railings or superstructure; matches the 未名湖 photos | `r94/` | open |
| U5 | Off-campus roads near-invisible | Main roads outside campus solid asphalt and legible at 1500/600/200 m; continuous across the campus edge | `r95/roads_{far,mid,close}_*` | done (f74df58, 57edf83) |
| U6 | 北四环 footbridge weird (floating slabs) | Deck square across on columns; ramps/stairs reach the pavement; no flat slabs or speckles | `r95/footbridge_*_photo_*` | done (46e22ad, 08ba94d) |
| U7 | 燕园–畅春新园 bridge, heads and road | Deck straight across 颐和园路; ramps land on the pavement; median planted with kerbs; crossings match satellite | `r95/changchun_*`, `r97/ccA_*` | done (46e22ad, e8f57ff) |
| U8 | Roadside structures look abnormal | Close-up walk of every main road shows no floating, odd-angled or stray pieces (reviewer R1) | `r97/` | partly done: 四通桥 north approach band, white wedge at ground-edge junction corners |
| U9 | Stadium blurry and jagged from far | At 400–1500 m spans: smooth track edges, continuous lane and pitch lines | `r96/sport_*_before_after.png` | done (75dab3c, 6f08f0b) |
| U10 | Text and objects "guessed" (no-guess rule) | Each landmark element is backed by a source or photo; unverified elements removed or simplified | `r94/` | open |

## Open, found by us

| # | Item | Done test | Status |
|---|------|-----------|--------|
| O1 | ~450 Tsinghua buildings and 6 landmarks with gaps under walls on slopes (art-academy 8.8 m, relation/19719020 5.7 m, 六教 3.1 m, main-wings, 紫荆, 新清华学堂, 主楼, 博雅塔 1.9 m) | Grounding audit: no visible gap > 0.15 m on any model or landmark; close-ups of the worst 15 | open |
| O2 | 5 bike sheds with posts 0.15–0.3 m off the ground on slopes | Grounding audit: 0 | open |
| O3 | PKU estate pitched roofs (蔚秀园, 承泽园, 镜春园, 朗润园) | Roofs match satellite/photos; zoom sweep ≤ 2 % | r92 in progress |
| O4 | PKU unit entrances on residential blocks | As Tsinghua (cfa490a) | open (after O3) |
| O5 | Toilet outside 圆明园南门 (way 171504590) not modelled | Present, grounded, same look at every zoom | open |
| O6 | Fixed isometric pixel map lacks this week's buildings | Re-baked tiles show the edge buildings and roofs | open |
| O7 | 17 Tsinghua estates on estimated wall colours | Photo-sourced tone or documented "no clear photo" | open |
| O8 | Pale walls in shade show faint windows from far | Window rows visible at 220 m span | open |

## Permanent checks (run before every deploy)

- **Sign orientation:** the sign finder (r94) runs as a test; it fails on any flipped or mirrored text.
- **Grounding:** the audit (`r96ground`) runs as a test; it fails on a new floater above 0.15 m.
- **Continuity:** the zoom sweep worst step stays within 2 % (or no worse than main); stipple on the 30 places stays within +200 blocks per shot.
- **Merges:** merge in the integration worktree, never the main checkout. After any hand-resolved conflict, rerun stipple and the sweep before deploying.

## Reviewer (changes no code)

R1: shoots close-ups along every main road and at 40 places, compares them with public photos,
and adds each defect above with a shot and a proposed done test.
