"""Register distinguishable tree symbols on PKU's 2006 protection plan, figure 35."""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
from scipy.optimize import minimize
from rasterio.features import rasterize
from affine import Affine
from bake import ROOT,local

SOURCE='https://zys.pku.edu.cn/web_zys/htmlsub/h30.html'
# Pixel centres in a 3x reading crop with top-left corner at pixel (52,80).
# Exclude shapes obscured by text or building edges. Symbols have no inventory numbers.
CONIFERS=[(182,70),(231,70),(330,145),(391,180),(452,221),(531,216),(545,220),(646,168),
    (682,163),(712,166),(408,217),(395,233),(356,239),(244,239),(238,271),(399,266),
    (384,279),(386,311),(414,303),(477,310),(490,319),(612,266),(628,266),(784,303),
    (798,338),(802,363),(757,358),(701,374),(678,380),(656,386),(781,420),(758,429),
    (736,432),(630,445),(641,448),(507,465),(494,451),(483,453),(470,480),(435,473),
    (345,377),(330,398),(273,371),(239,308)]
BROAD=[(53,147),(287,305),(345,338),(437,243),(438,296),(520,452),(568,448)]
def build(image):
    pixels=np.asarray(Image.open(image).convert('L'))
    if pixels.shape!=(530,543):raise ValueError('Unexpected edition of figure 35')
    paper=np.zeros(pixels.shape,bool);paper[10:337,57:411]=True
    fill=gaussian_filter(((np.abs(pixels.astype('i2')-207)<3)&paper).astype(float),1)
    features=json.loads((ROOT/'data/campus.geojson').read_bytes())['features']
    grid=np.mgrid[-645:130:4,-640:140:4];z,x=grid.reshape(2,-1)
    ref=rasterize([(local(f),1) for f in features if f['properties']['kind']=='water'],
        out_shape=grid.shape[1:],transform=Affine(4,0,-642,0,4,-647)).ravel().astype(float)
    def cost(p):
        u=p[0]+p[1]*x+p[2]*z;v=p[3]+p[4]*x+p[5]*z
        sampled=map_coordinates(fill,[v,u],order=1,mode='constant')
        return -2*np.dot(sampled,ref)/(sampled.sum()+ref.sum())
    result=minimize(cost,[255,.28,-.015,219,.005,.29],method='Nelder-Mead',options={'maxiter':1200,'xatol':1e-8})
    p=result.x;matrix=np.array([p[1:3],p[4:6]])
    rows=[]
    for group,marks in [('针叶树形',CONIFERS),('阔叶树形',BROAD)]:
        for u,v in marks:
            xy=np.array([52+u/3,80+v/3])
            point=np.linalg.solve(matrix,xy-[p[0],p[3]])
            rows.append([*point.round(1).tolist(),group])
    data={'year':2006,'source':SOURCE,'figure':35,'affine':p.tolist(),'waterMaskDice':-result.fun,'points':rows}
    (ROOT/'data/heritage-trees.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n')
if __name__=='__main__':build(Path(sys.argv[1]))
