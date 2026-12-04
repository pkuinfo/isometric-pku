"""Download co-registered interpretation windows. Source pixels stay in the build cache."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import io
import sys
from PIL import Image

WEST, NORTH, STEP, SIZE = 116.306, 40.018, .006, 1536
URL = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export'

def fetch(folder):
    folder.mkdir(parents=True, exist_ok=True)
    def download(rc):
        row,col=rc
        x,y=WEST+col*STEP,NORTH-row*STEP
        path=folder/f'{row}-{col}.jpg'
        if path.is_file():return
        query=urlencode(dict(bbox=','.join(f'{n:.8f}' for n in (x,y-STEP,x+STEP,y)),bboxSR=4326,imageSR=4326,size=f'{SIZE},{SIZE}',format='jpg',f='image'))
        with urlopen(Request(URL+'?'+query,headers={'User-Agent':'Campus-map cartography'}),timeout=90) as response:
            data=response.read()
        with Image.open(io.BytesIO(data)) as img:assert img.size==(SIZE,SIZE)
        path.write_bytes(data)
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(download,[(r,c) for r in range(6) for c in range(6)]))
if __name__=='__main__':fetch(Path(sys.argv[1]))
