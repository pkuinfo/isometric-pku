"""Check the shipped meshes and masks against each mapped crossing in both catalogues."""
import csv
import gzip
from collections import Counter

import numpy as np
from PIL import Image
from shapely.geometry import LineString
from bridge_layout import ROOT, HERITAGE, ISLAND, NORTH_PATH, read, height_field
from bridge_decks import PACK, at_grade
from street_paving import PACK as PAVING


def verify():
    records=read('data/bridge-crossings.json')
    by_id={r['id']:r for r in records}
    surveyed=read('art/3d/surfaces.json')['bridges']
    owned=set(read('art/3d/footbridges.json').get('owned',[]))|at_grade(records)
    sources={p['id'] for p in surveyed}
    for path in ['data/campus.geojson','art/tsinghua/campus.geojson']:
        for f in read(path)['features']:
            p=f['properties']
            if p['kind']=='road' and p.get('bridge') not in (None,'no'):sources.add(f['id'])
    assert len(by_id)==len(records) and sources==set(by_id),sources.symmetric_difference(by_id)
    raw=gzip.decompress((ROOT/'art/3d/bridge-decks.bin.gz').read_bytes())
    mesh=np.frombuffer(raw,PACK)
    assert np.isfinite(mesh['xyz']).all()
    paving=np.frombuffer(gzip.decompress((ROOT/'art/3d/paving.bin.gz').read_bytes()),PAVING)
    assert not np.any(paving['slot']==5),'Elevated source ways were also baked into ground pavement'
    info=read('art/3d/geography.json');west,north,east,south=info['bounds']
    cover=np.array(Image.open(ROOT/'art/3d/geography.webp'))
    def bands(x,z):
        return cover[int((z-north)/(south-north)*len(cover)),int((x-west)/(east-west)*cover.shape[1]),:2]
    for x in np.linspace(-91.5,-70.5,28):
        for z in np.linspace(-197.4,-191.6,10):
            assert tuple(bands(x,z))==(0,1),(x,z,bands(x,z))
    assert tuple(bands(-426.23,-144.76))==(0,1),'Pavement below the Alumni Bridge'
    models={b['id']:b for b in read('art/3d/catalog.json')['models']}
    height={k:height_field(p) for k,p in [('pku','art/3d'),('thu','art/tsinghua')]}
    memberships={}
    end=0;report=[]
    for r in records:
        i=r['id'];owner=r['owner'];start,count=r['faces']
        assert start==end,(i,start,end)
        end=start+count;faces=mesh[start:end]
        if owner=='context':
            assert count==0 and 'deck' not in r,i
        elif owner=='overpass':
            assert count>0 and np.all(faces['pixelOnly']==1),i
            assert any(s['id']==i for s in surveyed),i
        elif i in HERITAGE:
            m=models[HERITAGE[i]]
            assert owner==m['id'] and 'deck' not in r and m['count'] and m['detail'],i
            if i==ISLAND:
                # The only new triangles for this landmark are its two bank
                # approaches. No generated deck may pass through the channel.
                assert count>0 and not np.any((faces['xyz'][:,:,2].mean(1)>-197.9)&(faces['xyz'][:,:,2].mean(1)<-191)),i
            else:assert count==0,i
        else:
            assert owner=='deck' and count>0,i
            assert np.all(faces['pixelOnly']) if i in owned else not np.any(faces['pixelOnly']),i
            xyz=np.array(r['deck']);axis=LineString(r['points'])
            assert np.linalg.norm(xyz[0,[0,2]]-axis.coords[0])<.002 and np.linalg.norm(xyz[-1,[0,2]]-axis.coords[-1])<.002,i
            terrain=height['pku' if 'pku' in r['regions'] else 'thu']
            gap=min(y-terrain((x,z)) for x,y,z in xyz)
            assert gap>=.035,(i,gap)
            for p in [xyz[0],xyz[-1]]:
                memberships.setdefault(tuple(np.round(p[[0,2]],1)),[]).append(p[1])
        report.append([i,'+'.join(r['regions']),r['type'],owner,count,r.get('water',''),
                       ' '.join(r.get('crossedRoads',[])), 'https://www.openstreetmap.org/'+i])
    assert end==len(mesh)
    for point,levels in memberships.items():assert max(levels)-min(levels)<.005,(point,levels)
    walk=read('data/walk-network.json')
    entry=[edge for edge in walk['edges'] if edge[2]==NORTH_PATH]
    span=[edge for edge in walk['edges'] if edge[2]==ISLAND]
    assert entry[-1][1]==span[0][0] and any(a==span[-1][1] or b==span[-1][1]
        for a,b,k in walk['edges'] if k not in (NORTH_PATH,ISLAND))
    with (ROOT/'data/bridge-audit.csv').open('w',newline='') as out:
        writer=csv.writer(out,lineterminator='\n')
        writer.writerow(['osm_way','map_coverage','road_type','surface_owner','baked_triangles','mapped_water_overlap_m','independent_lower_motor_ways','source'])
        writer.writerows(report)
    print(len(records),'distinct source ways;',len(mesh),'bridge and approach triangles;',Counter(r['owner'] for r in records))


if __name__=='__main__':verify()
