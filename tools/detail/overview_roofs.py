"""Register simplified roof vertices to the detailed geometry at the same location."""
import gzip
import json
import numpy as np
from scipy.spatial import cKDTree

def register(coarse, detail):
    # Preserve the overview topology and swatches. Recover the real elevation of
    # the closest detailed vertex in 3D, allowing different wings in one height bin.
    verts,inverse=np.unique(coarse['xyz'].reshape(-1,3),axis=0,return_inverse=True)
    fine=np.unique(detail['xyz'].reshape(-1,3),axis=0)
    if len(verts)<4 or len(fine)<4:return
    height=fine[:,1]
    if height.min()==height.max():return
    nearest=cKDTree(fine).query(verts)[1]
    registered=verts.copy()
    registered[:,1]=height[nearest]
    # Anchor a real vertex from each extreme level, rather than lifting the
    # entire highest bin (which may contain eaves as well as a small finial).
    tree=cKDTree(verts)
    for level in (height.min(),height.max()):
        candidates=fine[height==level]
        distances,indices=tree.query(candidates)
        best=distances.argmin()
        registered[indices[best]]=candidates[best]
    coarse['xyz']=registered[inverse].reshape(-1,3,3)

def publish():
    from orbit_assets import OUT,PACK
    from overview_pack import read_overview, write_overview
    catalog=json.loads((OUT/'catalog.json').read_bytes())
    raw=bytearray(read_overview(OUT/'campus.bin.gz'))
    for m in catalog['models']:
        if m['id']=='way/188711087':continue
        coarse=np.frombuffer(raw,dtype=PACK,count=m['count'],offset=m['offset'])
        detail=np.frombuffer(gzip.decompress((OUT/'models'/(m['file']+'.bin.gz')).read_bytes()),dtype=PACK)
        register(coarse,detail)
    write_overview(OUT/'campus.bin.gz',raw)

if __name__=='__main__':publish()
