"""Generate north/east/south/west oblique views from the published coloured cells."""
import json,subprocess,sys
from bake import DETAIL,ROOT,VOX

def render(exe):
    out=DETAIL/'elevations'
    out.mkdir(exist_ok=True)
    for row in json.loads((ROOT/'data/landmark-detail.json').read_bytes()):
        stem=row['sprite']
        subprocess.run([exe,str(VOX/(stem+'.vxl.gz')),str(out/stem)],check=True)
        print(stem,flush=True)
if __name__=='__main__':render(sys.argv[1])
