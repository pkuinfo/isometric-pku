"""Read the scene manifest and download the matching versioned release archive."""
from pathlib import Path
import json
import sys
import urllib.request

def manifest(repo):
    script=(repo/'app/src/scene-package46.js').read_text().split('=',1)[1]
    return json.JSONDecoder().raw_decode(script)[0]

if __name__=='__main__':
    dest=Path(sys.argv[1])
    urllib.request.urlretrieve('https://github.com/sldyns/PKU-3D/releases/download/v1.5.6/pku-3d-assets-1.5.6.zip',dest)
