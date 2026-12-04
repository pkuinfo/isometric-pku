from functools import lru_cache
import numpy as np
from PIL import Image
from imagery import NORTH,WEST,SIZE,STEP
from features import DX,DZ
class Orthophoto:
    def __init__(self,folder):self.folder=folder
    @lru_cache(maxsize=6)
    def tile(self,r,c):return np.asarray(Image.open(self.folder/f'{r}-{c}.jpg').convert('RGB'))
    def sample(self,x,z):
        xx,zz=np.broadcast_arrays(x,z)
        i=np.floor((116.304+xx/DX-WEST)*SIZE/STEP).astype(int)
        j=np.floor((NORTH-39.992+zz/DZ)*SIZE/STEP).astype(int)
        result=np.zeros((*i.shape,3),'u1')
        for key in np.unique((j//SIZE)*100+(i//SIZE)):
            r,c=divmod(int(key),100)
            if not(0<=r<6 and 0<=c<6):continue
            use=(j//SIZE==r)&(i//SIZE==c)
            result[use]=self.tile(r,c)[j[use]%SIZE,i[use]%SIZE]
        return result
