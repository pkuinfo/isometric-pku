"""Publish close-view architectural parts, retaining their common building origin."""
import gzip
import json
import struct
import sys
from pathlib import Path
import numpy as np
from orbit_assets import OUT, ROOT, encode, write_gz
from mesh_source import TRI


def publish(source):
    catalog_file=OUT/'catalog.json'
    catalog=json.loads(catalog_file.read_bytes())
    source_models=json.loads((source/'mesh.json').read_bytes())
    out=OUT/'parts'
    out.mkdir(exist_ok=True)
    for m in catalog['models']:
        if m['id'] not in source_models:continue
        path=source/(str(source_models[m['id']]['pick'])+'.tri')
        if path.stat().st_size/TRI.itemsize<m['detail']*1.2:continue
        faces=np.fromfile(path,dtype=TRI)
        with gzip.open(ROOT/'data/voxels'/(m['file']+'.vxl.gz')) as f:
            _,*bounds,unit=struct.unpack('<4s6if',f.read(32))
        lo=np.array(bounds[:3])*unit;hi=lo+np.array(bounds[3:])*unit
        faces=faces[((faces['pos']>=lo-.01)&(faces['pos']<=hi+.01)).all(axis=(1,2))]
        if len(faces)<m['detail']*1.2:continue
        size=np.ptp(faces['pos'].reshape(-1,3),axis=0).max()
        packed=encode(faces,np.array(m['origin']),max(.022,size/2200),345000)
        if len(packed)<m['detail']*1.1:continue
        sw=packed['surface']
        group=np.select([np.isin(sw,[4,5,6,7]),np.isin(sw,[8,9,10,12,15])],[1,2],default=0)
        m['parts']=[]
        for index,name in enumerate(('structure','roof','joinery')):
            part=packed[group==index]
            if len(part):
                write_gz(out/(m['file']+'-'+name+'.bin.gz'),part.tobytes())
                m['parts'].append([name,len(part)])
    catalog_file.write_text(json.dumps(catalog,separators=(',',':')))
    print('Buildings with architectural parts:',sum('parts' in m for m in catalog['models']))
if __name__=='__main__':publish(Path(sys.argv[1]))
