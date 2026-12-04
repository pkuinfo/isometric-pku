"""Export model-by-model mesh, map, overhead imagery and architectural evidence."""
import argparse
import csv
import json
from pathlib import Path

import numpy as np
from shapely import contains_xy, make_valid
from shapely.geometry import Polygon

from bake import ROOT, local
from sports_appearance import sample


def read(path):
    return json.loads((ROOT / path).read_bytes())


def roof_outline(rings):
    # Even/odd fill retains holes in the exported outlines and disjoint wings.
    result = Polygon()
    for ring in rings:
        if len(ring) >= 3:
            result = result.symmetric_difference(make_valid(Polygon(ring)))
    return result


def roof_sample(geometry, grids):
    if geometry is None or geometry.is_empty or geometry.area < 1:
        return 0, ''
    west, north, east, south = geometry.bounds
    x, z = np.meshgrid(np.arange(west+.75, east, 1.5), np.arange(north+.75, south, 1.5))
    mask = contains_xy(geometry, x, z)
    if not mask.any():
        return 0, ''
    rgb = sample(x[mask], z[mask], grids).astype(float)
    r, g, b = rgb.T
    valid = (rgb.mean(axis=1)>55) & (rgb.mean(axis=1)<240) & ~((g>r*1.13) & (g>b*1.08))
    if not valid.any():
        return 0, ''
    return int(valid.sum()), ' '.join(str(round(c)) for c in np.median(rgb[valid], axis=0))


def export(pku_tiles, thu_tiles):
    grids = [(thu_tiles,116.306,40.018,1536,6,6), (pku_tiles,116.289,39.999,1856,3,5)]
    checks = read('data/model-checks.json')
    notes = read('data/appearance-references.json')
    sites = {p['id']:p for p in read('art/tsinghua/places.json')}
    records = {r['id']:r for file in ('data/building-audit.json','art/tsinghua/buildings.json') for r in read(file)}
    features = {f['id']:local(f) for file in ('data/campus.geojson','art/tsinghua/campus.geojson') for f in read(file)['features']}
    plans = {**read('data/building-plans.json'), **read('art/tsinghua/plans.json')}
    with (ROOT/'data/appearance-review.csv').open('w',encoding='utf-8-sig',newline='') as stream:
        writer = csv.writer(stream)
        writer.writerow(['对象编号','名称','数据包','类型','近景最高点 m','远景最高点 m','模型与地图轮廓交并比','近远景轮廓交并比','高度依据','影像取样区域','有效取样点数','影像样本中位 RGB','形态或场地复核','公开资料','模型限制','几何告警','地图来源'])
        for ident, check in checks.items():
            rec = records[ident]
            site = sites.get(ident,{})
            note = notes.get(ident,{})
            document = rec.get('document') or {}
            geom = features.get(ident)
            region = '地图轮廓'
            if geom is None or geom.area < 1:
                geom = roof_outline(plans.get(ident,{}).get('roof',[]))
                region = '模型投影'
            count, rgb = roof_sample(geom, grids)
            detail = ' '.join(dict.fromkeys(s for s in [note.get('note'),site.get('formNote'),document.get('fact')] if s))
            limit = rec.get('model_limits') or '窗格、材质色差与未见立面仍为拟合。'
            writer.writerow([ident,rec['name'],check['campus'],check['kind'],check['nearM'],check['farM'],check.get('mapIoU'),check.get('lodPlanIoU'),rec.get('model_height_basis') or rec.get('basis'),region,count,rgb,detail or ('按轮廓与屋面影像复核；未取得单栋立面依据。' if count else '无有效影像取样；仅复核已发布模型与可用地图资料。'),' '.join(dict.fromkeys(u for u in [note.get('url'),site.get('formSource'),document.get('url'),rec.get('source')] if u)),limit,' / '.join(check['notes']),rec.get('map_url') or rec.get('osm')])
        for ident, sport in read('data/sports-appearance.json').items():
            note = notes.get(ident,{})
            writer.writerow([ident,sport['name'],'','运动场地','','','','','','地图运动场地',sport.get('imagerySamples'),'',sport['basis']+'。'+note.get('note',''),note.get('url'),'场地色块与标线为抽象，含线状和复用边界。','','https://www.openstreetmap.org/'+ident])


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('pku_tiles',type=Path)
    parser.add_argument('thu_tiles',type=Path)
    args=parser.parse_args()
    export(args.pku_tiles,args.thu_tiles)
