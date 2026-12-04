"""Rebuild the overview of models whose fine roof outline was lost on zoom."""
import gzip
import hashlib
import json
from pathlib import Path
import numpy as np
from orbit_assets import OUT, PACK
from bake import write_json
from overview_pack import read_overview, write_overview

# Measured plan disagreements on the 0.4 m roof grid.
TARGETS = set('relation/11823278 way/272353673 way/272353674 relation/21816110 relation/21816163 way/272349094 node/4754165059 heritage/bell-pavilion node/8190814095 node/9999846520 node/10060807289 heritage/alumni-bridge'.split())


def compact(fine, size, origin_y, cell_limit=90):
    vertices, inverse = np.unique(fine['xyz'].reshape(-1,3), axis=0,return_inverse=True)
    # Keep the two sides of the high-roof contour in different cells. Use one
    # representative source vertex per cell, preserving the two extreme elevations.
    cell = min(cell_limit,max(8,round(size*.012*64)))
    cutoff = .8*(vertices[:,1].max()+origin_y*64)-origin_y*64
    bins=np.column_stack((np.floor(vertices/cell),vertices[:,1]>=cutoff))
    _,labels = np.unique(bins,axis=0,return_inverse=True)
    counts=np.bincount(labels)
    centers=np.column_stack([np.bincount(labels,weights=v)/counts for v in vertices.T])
    dist=np.sum((vertices-centers[labels])**2,axis=1)
    order=np.lexsort((dist,labels))
    groups,offset=np.unique(labels[order],return_index=True)
    representatives=vertices[order[offset]].copy()
    for k in (vertices[:,1].argmin(),vertices[:,1].argmax()):
        representatives[labels[k]]=vertices[k]
    ids=labels[inverse].reshape(-1,3)
    keep=np.flatnonzero((ids[:,0]!=ids[:,1]) & (ids[:,0]!=ids[:,2]) & (ids[:,1]!=ids[:,2]))
    _,unique=np.unique(np.sort(ids[keep],axis=1),axis=0,return_index=True)
    keep=keep[np.sort(unique)]
    output=fine[keep].copy()
    output['xyz']=representatives[ids[keep]]
    return output


def publish():
    catalog=json.loads((OUT/'catalog.json').read_bytes())
    original=read_overview(OUT/'campus.bin.gz')
    output=bytearray()
    for m in catalog['models']:
        begin=m['offset'];end=begin+m['count']*PACK.itemsize
        chunk=original[begin:end]
        if m['id'] in TARGETS:
            fine=np.frombuffer(gzip.decompress((OUT/'models'/(m['file']+'.bin.gz')).read_bytes()),PACK)
            bounds=np.array(m['bounds']).reshape(2,3)
            limit=8 if m['id'] in ('relation/11823278','node/10060807289','heritage/alumni-bridge') else 90
            reduced=compact(fine,np.ptp(bounds,axis=0).max(),m['origin'][1],limit)
            chunk=reduced.tobytes()
        m.update(offset=len(output),count=len(chunk)//PACK.itemsize)
        output.extend(chunk)
    write_overview(OUT/'campus.bin.gz',output)
    catalog['geometryRevision']=hashlib.sha256((OUT/'campus.bin.gz').read_bytes()).hexdigest()[:16]
    write_json(OUT/'catalog.json',catalog)


if __name__=='__main__':publish()
