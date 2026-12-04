"""Bake the six digital-heritage scan layers on the Liulang Wenying stone fragments."""
import base64
import hashlib
import io
import json
from functools import lru_cache

import numpy as np
from PIL import Image

@lru_cache(maxsize=2)
def scan_tiles(repo):
    src=(repo/'app/src/scan1119-resources315.js').read_text()
    spec=json.JSONDecoder().raw_decode(src.split('TEXTURE315=',1)[1])[0]
    result={}
    for row in spec['layers']:
        data=base64.b64decode(row['url'].split(',',1)[1])
        if hashlib.sha256(data).hexdigest()!=row['sha256']:raise ValueError('Corrupt scan tile')
        result[row['material']]=np.array(Image.open(io.BytesIO(data)).convert('RGB'))
    return result


def face_colours(repo, vertices, row):
    # Preserve the UV orientation and unflipped texture-array upload of the scan.
    texture=scan_tiles(repo)[int(row[20])]
    uv=(vertices[:,6:]*row[26:]+row[24:26]).reshape(-1,3,2)*[1024,512]
    samples=[]
    for weights in ((1/3,1/3,1/3),(.6,.2,.2),(.2,.6,.2),(.2,.2,.6)):
        xy=np.einsum('ijk,j->ik',uv,weights).astype(int)
        x=np.clip(xy[:,0],0,texture.shape[1]-1); y=np.clip(xy[:,1],0,texture.shape[0]-1)
        samples.append(texture[y,x])
    return np.mean(samples,axis=0).round().astype('u1')
