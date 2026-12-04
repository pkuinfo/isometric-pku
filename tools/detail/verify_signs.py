"""Inspect shipped labels, every near/far model, and the optional architectural parts."""
import csv
import gzip
import json
from pathlib import Path

import numpy as np
from PIL import Image
from orbit_assets import ROOT, PACK
from sign_surfaces import OMIT, TABLE, ATLAS
from overview_pack import read_overview

def check():
    table=json.loads(TABLE.read_bytes())
    texture=np.asarray(Image.open(ATLAS).convert('RGBA'))
    places={p['id']:p['name'] for p in json.loads((ROOT/'data/map-names.json').read_bytes())}
    places.update({p['id']:p['name'] for p in json.loads((ROOT/'art/tsinghua/places.json').read_bytes())})
    report=[]; summary={}
    for campus,folder in [('北大',ROOT/'art/3d'),('清华',ROOT/'art/tsinghua')]:
        cat=json.loads((folder/'catalog.json').read_bytes())
        packed=read_overview(folder/'campus.bin.gz')
        offset=0
        for m in cat['models']:
            ident=m['id']
            assert m['offset']==offset,ident
            offset+=PACK.itemsize*m['count']
            layers=[(m['count'],packed[m['offset']:offset]),
                    (m['detail'],gzip.decompress((folder/'models'/(m['file']+'.bin.gz')).read_bytes()))]
            for part,n in m.get('parts',[]):
                layers.append((n,gzip.decompress((folder/'parts'/(m['file']+'-'+part+'.bin.gz')).read_bytes())))
            for count,data in layers:
                faces=np.frombuffer(data,PACK)
                assert len(faces)==count and count>0,ident
                assert not (faces['surface']==254).any(),ident
                # All pure-white faces in these releases were individually matched
                # to atlas/scanned sign materials. New white artwork needs a new audit.
                assert not (faces['rgb']==255).all(1).any(),ident
            rows=table.get(ident,[])
            if rows and ident not in OMIT:
                labels=np.array(m['signs']).reshape(-1,3,5)
                uv=labels[:,:,3:]/16
                assert len(labels)==len(rows) and np.allclose(uv,np.array(rows).reshape(-1,3,2),atol=.032),ident
                assert (uv>=0).all() and (uv<=[texture.shape[1],texture.shape[0]]).all(),ident
                visible=False
                for coords in uv:
                    x,y=coords.min(0).astype(int);r,b=np.ceil(coords.max(0)).astype(int)
                    visible |= bool(np.any(texture[y:b,x:r,3]>=97))
                assert visible,ident
            else:assert not m.get('signs'),ident
            if ident in cat.get('buildingAliases',{}):continue
            action='移除跨窗牌（实拍复核）' if ident in OMIT else '恢复餐厅实拍招牌' if ident=='way/240832236' else '恢复原模型标识纹理' if rows else '恢复石刻扫描色彩' if ident=='node/9706378258' else '未检出同类白片'
            report.append([campus,ident,places.get(ident,''),len(layers),len(rows),action])
        assert offset==len(packed)
        summary[campus]=len(cat['models'])-len(cat.get('buildingAliases',{}))
    with (ROOT/'data/building-sign-review.csv').open('w',newline='') as stream:
        writer=csv.writer(stream,lineterminator='\n');writer.writerow(['校园','模型ID','名称','已检查几何层数','原标识三角面数','结果'])
        writer.writerows(report)
    print(summary,len(table),'owners,',sum(map(len,table.values())),'source triangles')
if __name__=='__main__':check()
