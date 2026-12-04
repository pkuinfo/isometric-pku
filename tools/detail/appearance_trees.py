"""Build lightweight tree meshes from the outlines and colours of the full templates."""
import gzip
import json

import numpy as np

from orbit_assets import OUT, PACK, write_gz


def simplify(faces):
    # Sample the actual outermost vertices in compass directions at successive
    # heights. Tiny voxel faces can collapse entirely under a grid simplifier.
    rgb=faces['rgb'].astype(float)
    foliage=rgb[:,1]>=rgb[:,0]*.99
    triangles=[];colours=[]
    for group in [False,True]:
        part=faces[foliage==group]
        if not len(part):continue
        points=part['xyz'].reshape(-1,3).astype(float)
        paint=np.repeat(part['rgb'],3,axis=0)
        if not group and foliage.any():
            # Branches inside the crown are already covered by its outer shell.
            keep=points[:,1]<=np.quantile(faces['xyz'][foliage,:,1],.09)
            if keep.any():points,paint=points[keep],paint[keep]
        slices=np.array_split(np.argsort(points[:,1]),5 if group else 3)
        rings=[]
        for indices in slices:
            if not len(indices):continue
            strip=points[indices];xz=strip[:,[0,2]]
            ring=[]
            for angle in np.arange(8)*np.pi/4:
                k=indices[np.argmax(xz @ [np.cos(angle),np.sin(angle)])]
                ring.append((points[k],paint[k]))
            rings.append(ring)
        def tri(a,b,c):
            triangles.append([a[0],b[0],c[0]])
            colours.append(np.mean([a[1],b[1],c[1]],axis=0))
        for low,high in zip(rings,rings[1:]):
            for j in range(8):
                k=(j+1)%8
                tri(low[j],low[k],high[j]);tri(low[k],high[k],high[j])
        for ring,tip in [(rings[0],points[:,1].argmin()),(rings[-1],points[:,1].argmax())]:
            for j in range(8):tri(ring[j],ring[(j+1)%8],(points[tip],paint[tip]))
    out=np.zeros(len(triangles),PACK)
    out['xyz']=triangles;out['rgb']=np.rint(colours)
    return out


if __name__=='__main__':
    raw=gzip.decompress((OUT/'trees.bin.gz').read_bytes())
    meta=json.loads((OUT/'trees.json').read_bytes())
    data=bytearray();levels={}
    for name,rec in meta.items():
        faces=np.frombuffer(raw,dtype=PACK,offset=rec['offset'],count=rec['count'])
        coarse=simplify(faces)
        levels[name]={'offset':len(data),'count':len(coarse)}
        data.extend(coarse.tobytes())
    write_gz(OUT/'trees-coarse.bin.gz',data)
    (OUT/'trees-coarse.json').write_text(json.dumps(levels,separators=(',',':'))+'\n')
    print(len(levels),'templates;',len(data)//22,'coarse triangles')
