"""Compare the flagged roofs to GlobalBuildingAtlas, keeping input lineage and ambiguity."""
import argparse,json
from collections import Counter
from pathlib import Path
import numpy as np
from shapely import STRtree,make_valid
from shapely.geometry import Polygon,GeometryCollection
from bake import ROOT,write_json,local

def read(p):return json.loads(p.read_bytes())
def polygon(rings):
    area=GeometryCollection()
    for ring in rings:area=area.symmetric_difference(make_valid(Polygon(ring)))
    return area
def match(g,tree,shapes):
    scores=[]
    for k in tree.query(g,predicate='intersects'):
        shared=shapes[k].intersection(g).area
        scores.append((shared/(shapes[k].area+g.area-shared),int(k)))
    return sorted(scores,reverse=True)
def review(input_file):
    checks=read(ROOT/'data/model-checks.json');file=ROOT/'data/building-recheck.json'
    previous=read(file)['buildings'] if file.exists() else {}
    buildings={}
    candidates=read(input_file)
    shapes=[make_valid(local(r)) for r in candidates];tree=STRtree(shapes)
    for campus,folder in [('thu','art/tsinghua'),('pku','data')]:
        root=ROOT/folder
        plans=read(root/('plans.json' if campus=='thu' else 'building-plans.json'))
        rows=read(root/('buildings.json' if campus=='thu' else 'building-audit.json'))
        for r in rows:
            ident=r['id'];c=checks.get(ident,{})
            if ident not in previous and (not c.get('notes') or c.get('kind')!='建筑'):continue
            plan=plans[ident];geom=polygon(plan['map']);roof=polygon(plan['roof'])
            scores=match(geom,tree,shapes);actual=match(roof,tree,shapes)
            initial=previous.get(ident,{}).get('initial',dict(issues=c['notes'],medianM=c['roofMedianM'],mapIoU=c['mapIoU'],peakM=c['nearM']))
            row=dict(campus=campus,name=r['name'],initial=initial)
            med=initial['medianM'];cnbh=r.get('cnbhMedianM',r.get('cnbh_median_m'))
            row['cnbhM']=cnbh;row['cmabM']=r.get('cmab_height_m');row['cmabIoU']=r.get('cmab_iou')
            if scores:
                iou,k=scores[0];v=candidates[k];height=v['height']
                row.update(gbaId=v['id'],footprintSource=v['source'],gbaM=round(height,1),gbaIoU=round(iou,3),nextIoU=round(scores[1][0],3) if len(scores)>1 else 0,centroidM=round(geom.centroid.distance(shapes[k].centroid),1),tile=v['tile'])
                inter=shapes[k].intersection(roof).area;row['gbaModelIoU']=round(inter/(shapes[k].area+roof.area-inter),3)
                row['nearestRoofDiffers']=bool(actual and k!=actual[0][1])
            strong=scores and row['gbaIoU']>=.65 and row['nextIoU']<=.20 and not row['nearestRoofDiffers']
            doc=c.get('publishedM') is not None
            layers=r.get('levels',r.get('osm_floors'));basis=r.get('basis',r.get('model_source',''))
            if initial['mapIoU']<.5:
                if not scores or row['gbaIoU']<.55 or row['nextIoU']>.20:result='平面候选不唯一，保留原模型'
                elif row['footprintSource'].lower().startswith('osm'):result='平面候选与地图同源，保留差异'
                else:result='独立轮廓偏向地图边界，屋面与占地口径待核'
            elif doc:result='采用公开建筑标高，保留遥感差异'
            elif not strong:result='第三套资料缺少可靠的单栋匹配'
            elif abs(med-height)<=3:result='GBA 楼高与模型屋面相近'
            elif abs(height-(cnbh or 0))<=3:result='两套遥感估高相近，保留高度口径差异'
            else:result='不同来源楼高仍有分歧'
            if initial['mapIoU']<.5:
                notes={'relation/14962080':'理一、理二北侧连廊与邻楼相接，影像可辨楼群，单栋归属仍有歧义。',
                       'way/188712163':'东侧长条屋面可辨，西侧连体与院落范围存在分歧。',
                       'way/272353675':'可见横向屋檐，树冠遮住临湖侧院落边缘。',
                       'way/444991873':'主体屋面轴线接近，门廊与相邻连接体的范围影响交并比。',
                       'way/1009051999':'模型只含西端门廊，树冠和阴影遮住其余进深。',
                       'way/1056350630':'亭顶接近地图中心，模型投影包括土山，二者面积口径不同。'}
                row['imageNote']=notes.get(ident,'院落条形屋顶与地图单体有偏移或长度差。树荫遮住部分檐边。')
                row['imageDate']='2026-01-11';row['mapCentroidM']=r.get('map_centroid_m')
            row['decision']=result
            original_basis=previous.get(ident,{}).get('originalBasis',r.get('map_height_source'))
            row['originalBasis']=original_basis
            if (strong and not doc and basis=='footprint reconstruction' and not layers and original_basis=='default' and
                row['gbaIoU']>=.8 and initial['mapIoU']>=.65 and r.get('cnbh_pixels',0)>=4 and
                cnbh is not None and abs(height-cnbh)<=3 and abs(med-height)>6):
                row['estimateM']=round((height+cnbh)/2*2)/2
                row['decision']='GBA 与 CNBH 屋面估高相近，修正原类型默认值'
            buildings[ident]=row
    write_json(file,dict(source='https://doi.org/10.14459/2025mp1782307',mirror='https://source.coop/tge-labs/globalbuildingatlas-lod1',buildings=buildings))
    print(len(buildings),Counter(r['decision'] for r in buildings.values()),flush=True)
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('input_file',type=Path);review(parser.parse_args().input_file)
