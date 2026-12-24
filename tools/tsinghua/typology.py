"""Facade typologies for the generated Tsinghua buildings.

architecture.Mesh.facade() draws every ordinary building from one of the TYPES below: window size
and rhythm, storey height, plinth, parapet, frames, balconies, street entrance. The type is assigned
by assign(): first the EVIDENCE table (buildings or groups seen in photographs, source cited), then
the map tags (building=dormitory/residential/office/…) and the name. A building nothing is known
about gets 'plain': one ordinary framed window per 3.6 m bay on every storey. Its first version (a
sparse row of small unframed windows, one bay in 4.2 m, every other one left out on the ground
floor) glazed ~11 % of the wall; under the measured wall tone the 172 'plain' and many 'service'
buildings read as blank grey boxes far out and windowless walls up close, where the orthophotos and
street photos show ordinary punched windows on every storey. A pale surround (as 'academic') keeps
the storey rows legible in the far atlas.

Photographs (Wikimedia Commons, references only, never shipped):
  DORM_S   = Dormitory area of Tsinghua University 5/6/7.JPG (CC BY-SA 4.0): 南区 30 号楼群 —
             red brick, six storeys, each room a window and a louvred AC grille set in one white
             concrete surround, stone sills, flat roof under a wide dark-grey tiled eave.
  ZJ_TOWER = Dormitory of Tsinghua University 3.JPG (CC BY-SA 4.0): 紫荆 19–23 号楼 — cream render,
             two grey stripe bands under every floor, a zigzag (sawtooth) bay window per room with
             dark frames; the stair end shows open horizontal bands.
  ZJ_TILE  = Dormitory of Tsinghua University.JPG / 2.JPG / 4.JPG (CC BY-SA 4.0): tan ceramic-tile
             lower storeys, white render above with grey floor bands, recessed balconies with grey
             railings, dark window frames. Taken as the 紫荆 14–18 号楼 type (estimate: the photo
             names no block).
  FIT      = FIT樓.jpg (CC BY-SA 4.0): blue-green glass curtain wall in horizontal bands with
             pale stone spandrels, stepped massing.
  ZHAOLAN  = refs/thu-every/清華大學照瀾院.jpg, 2019年清華大學電機館窗戶.jpg: old campus brick.
  HOUSING  = 蓝旗营小区 street photos on public estate listings (soufun / 大山谷图库, viewed 2026-12-11):
             grey-brown slabs and point blocks with stacked enclosed balconies (glazed over a solid
             parapet) projecting on the south; as in most Beijing 1980s–2000s 板楼, stair cores and
             单元门 (door in a shallow recess, small concrete canopy, two steps) on the north side,
             one unit per ~14 m, the stair window at the half landing. `units` is that spacing; dorm
             types use it for their several entrances along a long slab.
  SHUANGQING = Baidu Baike 双清苑二期 photo (9号楼 and 10号楼 from the south-east) and 双清苑四期 photo (door sign 5):
             red-brown brick, duller between the piers and darker on the gables; three cream-tiled lowest
             storeys under a white cornice; the top storeys of every stair unit dark grey over a white belt
             (gables: pale panels); a white strip under each window; one orange-red lift head per unit on
             the roof. Esri imagery (Wayback release 2025-07-31, facade lean) shows the same scheme on the other numbered blocks.
  SHOPS    = map building=retail/commercial or a name with 底商: a shopfront ground storey on the
             street walls (glazed bays, fascia signboards per two or three bays).
Dimensions below are read off the photos against door/person heights (±15 %) and are estimates.
Colours are tints: the map shader renders a sunlit wall about 1.4× brighter (clipping near 247), so
they were chosen by measuring rendered pixels against the photos (brick #7a3f33–#8c4b3c in diffuse
light renders from (104,59,50); cream render from (168,164,150); FIT glass from (74,91,121)).
"""
import re

GLASS = (103, 122, 128)
# kind: punched (windows in a wall), ribbon (continuous glazing band), curtain (all glass),
# zigzag (sawtooth bay windows), plain (one window per bay, alternate ground-floor bays: sheds, kiosks).
TYPES = {
    'dorm-brick': dict(kind='punched', wall=(104, 59, 50), storey=3.3, bay=3.3, win=(1.5, 1.5), sill=.95,
                       frame=(58, 56, 52), panel=(2.2, 1.9, (190, 188, 180)), plinth=(.6, (96, 90, 84)),
                       eave=(.55, (70, 68, 66)), entrance='canopy', units=45),
    'zijing-tower': dict(kind='zigzag', wall=(168, 164, 150), storey=3.3, bay=3.4, win=(2.6, 1.9), sill=.9,
                         frame=(54, 56, 58), bands=(2, .18, (104, 102, 98)), plinth=(1.0, (120, 118, 112)),
                         eave=(.5, (160, 156, 146)), entrance='canopy', units=50),
    'zijing-tile': dict(kind='punched', wall=(196, 194, 188), storey=3.2, bay=3.6, win=(1.6, 1.6), sill=.9,
                        frame=(50, 52, 54), base=(2, (150, 118, 80)), bands=(1, .35, (118, 118, 114)),
                        balcony=(2.4, 1.1, (160, 160, 156)), plinth=(.5, (140, 138, 132)), entrance='canopy', units=40),
    'housing': dict(kind='punched', wall=(178, 170, 154), storey=2.9, bay=3.4, win=(1.5, 1.5), sill=.9,
                    frame=(90, 92, 96), frames=False, balcony=(1.4, 1.0, (156, 152, 144), 'enclosed'),
                    plinth=(.5, (128, 124, 116)), entrance='unit', units=14),
    'shuangqing': dict(kind='punched', wall=(139, 84, 71), storey=2.9, bay=3.4, win=(1.8, 1.5), sill=.9,
                       frame=(58, 60, 62), frames=False, panel=(2.4, .3, (178, 178, 174)), plinth=(0, None),
                       base=(3, (176, 169, 144)), belt=(.55, (188, 187, 182)), entrance='unit', units=16.4, rear=True,
                       gable=dict(wall=(108, 60, 58))),
    'academic-brick': dict(kind='punched', wall=(116, 68, 54), storey=4.0, bay=4.0, win=(1.5, 2.3), sill=.9,
                           frame=(50, 42, 36), plinth=(1.1, (135, 132, 124)), eave=(.4, (230, 228, 220)),
                           entrance='porch'),
    'academic': dict(kind='punched', wall=(168, 160, 146), storey=3.9, bay=3.9, win=(1.6, 1.9), sill=.9,
                     frame=(190, 186, 178), plinth=(.9, (120, 116, 110)), eave=(.35, (176, 172, 162)),
                     entrance='canopy'),
    'lab-ribbon': dict(kind='ribbon', wall=(174, 170, 160), storey=3.9, bay=4.5, win=(0, 1.9), sill=1.0,
                       frame=(70, 74, 78), plinth=(1.0, (112, 112, 108)), eave=(.6, (156, 154, 148)),
                       entrance='canopy'),
    'curtain': dict(kind='curtain', wall=(150, 154, 152), storey=4.0, bay=1.5, win=(0, 2.4), sill=.9,
                    frame=(60, 68, 74), glass=(74, 91, 121), plinth=(0, None), entrance='glazed'),
    'canteen': dict(kind='punched', wall=(160, 126, 98), storey=4.2, bay=4.2, win=(2.4, 2.2), sill=1.0,
                    frame=(70, 66, 60), ground=(3.6, 3.0), plinth=(.6, (120, 116, 108)), entrance='glazed'),
    'service': dict(kind='plain', wall=(172, 166, 152), storey=3.4, bay=3.9, win=(1.5, 1.5), sill=1.0,
                    frame=(196, 192, 184), plinth=(.4, (130, 128, 122)), entrance='door'),
    'plain': dict(kind='punched', wall=None, storey=3.4, bay=3.6, win=(1.5, 1.7), sill=.95,
                  frame=(196, 192, 184), plinth=(.5, (132, 130, 124)), entrance='door'),
}

# Evidence-based assignments: id or name pattern → type (+ overrides). Sources in the module docstring.
ZIJING_TOWERS = {'way/79698948', 'way/79698950', 'way/79698952', 'way/79698956', 'way/79698958'}   # 19–23
ZIJING_TILE = {'way/84644281', 'way/79698971', 'way/84644276', 'way/84644273', 'way/79698988'}     # 14–18
CURTAIN = {'relation/15536989', 'way/105276040', 'way/226753088', 'way/33457774', 'way/757866056', 'way/80342012',
           'way/662609741', 'way/155287911', 'way/887556857'}   # FIT, 创新大厦, 紫光, 搜狐, 同方, 学研, 刘卿楼, 电子工程馆, 荷清大厦
OLD_BRICK = {'way/85379553', 'way/83990426', 'way/83810378', 'way/83801034', 'way/79701310', 'way/80716732'}

# 双清苑 (way/358643556), numbered housing blocks. crown: storeys of the grey top; 0 where neither the photo nor
# the aerial shows one (diagonal and north-south blocks, whose south side is a gable). slab: storeys counted or
# measured (see SOURCES.md 双清苑), with blank gables and a lift head per unit as in the photo.
SHUANGQING = {**{'way/' + i: dict(crown=3) for i in (
    '1004858383', '1340312396', '852638448', '1340312397', '852638450', '1340312398', '852638452', '1340312399',
    '852638433', '852638436', '852638438', '852638440', '852638441', '852638455')},
    **{'way/' + i: {} for i in ('852638434', '852638435', '852638437', '852638439', '852638442', '852638443', '852638454', '852638456')},
    'way/852490437': dict(crown=3, slab=18), 'way/852490438': dict(crown=3, slab=18),
    'way/852490440': dict(crown=2, slab=17), 'way/852490441': dict(crown=2, slab=17)}
CROWN = ((80, 86, 81), (176, 170, 160))   # south front, gable

SOURCES = {
    'dorm-brick': 'https://commons.wikimedia.org/wiki/File:Dormitory_area_of_Tsinghua_University_7.JPG',
    'zijing-tower': 'https://commons.wikimedia.org/wiki/File:Dormitory_of_Tsinghua_University_3.JPG',
    'zijing-tile': 'https://commons.wikimedia.org/wiki/File:Dormitory_of_Tsinghua_University.JPG',
    'shuangqing': 'https://baike.baidu.com/item/双清苑二期/23072362',
    'curtain': 'https://commons.wikimedia.org/wiki/File:FIT%E6%A8%93.jpg',
    'academic-brick': 'https://commons.wikimedia.org/wiki/File:2019年清華大學電機館窗戶.jpg',
}


def assign(ident, t, height):
    """Type name and its spec for a building (None for the modelled specials)."""
    name = t.get('name') or ''
    b = t.get('building') or ''
    if ident in SHUANGQING:
        own = SHUANGQING[ident]
        spec = dict(TYPES['shuangqing'])
        spec['floors'] = own.get('slab') or round(float(t.get('building:levels') or 0)) or max(1, round(height / spec['storey']))
        if own.get('crown'):
            spec['crown'] = (own['crown'], *CROWN)
        if own.get('slab'):
            spec['gable'] = {**spec['gable'], 'blank': True}
            spec['heads'] = (154, 99, 76)
        return 'shuangqing', spec
    if ident in ZIJING_TOWERS:
        key = 'zijing-tower'
    elif ident in ZIJING_TILE:
        key = 'zijing-tile'
    elif ident in CURTAIN or (b == 'office' and height > 24) or '大厦' in name:
        key = 'curtain'
    elif ident in OLD_BRICK:
        key = 'academic-brick'
    elif b == 'dormitory' or re.search(r'^\d+(-\d+)?号楼', name) or '宿舍' in name or '公寓' in name:
        key = 'dorm-brick' if height < 27 else 'zijing-tile'
    elif '餐厅' in name or '食堂' in name:
        key = 'canteen'
    elif b in ('residential', 'apartments', 'hotel') and height > 7:
        key = 'housing'
    elif b in ('university', 'school', 'college', 'kindergarten', 'office') or re.search(r'馆|楼|学院|中心|研究所|实验', name):
        key = 'lab-ribbon' if re.search(r'实验|技术|科技|研究|信息|电子|微电子|纳米|工程', name) else 'academic'
    elif b in ('service', 'warehouse', 'retail', 'commercial', 'bungalow') or height < 5:
        key = 'service'
    else:
        key = 'plain'
    shops = '底商' in name or (b in ('retail', 'commercial') and height > 7)
    if shops and key == 'service':
        key = 'plain'   # a multi-storey shop block, not a shed
    spec = dict(TYPES[key])
    if shops:
        spec['shopfront'] = True
    if t.get('building:colour') == 'red' and key in ('plain', 'academic'):
        spec['wall'] = TYPES['academic-brick']['wall']
    return key, spec
