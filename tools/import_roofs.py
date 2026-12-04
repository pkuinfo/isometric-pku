"""Keep only architectural classifications for OSM buildings in our extract."""
import hashlib
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
source = Path(sys.argv[1]).read_bytes()
source_hash = hashlib.sha256(source).hexdigest()
if source_hash != 'd6e87ca242c30b6a4a0852f91845dd0a12cc516d831adf1f97a4f48604e572c5':
    raise SystemExit('Use the pinned PKU-3D source documented in SOURCES.md, or update its provenance before importing a different revision.')
db = json.loads(source)
campus = json.loads((ROOT/'data/campus.geojson').read_bytes())
ids = {f['id'] for f in campus['features'] if f['properties']['kind']=='building'}
styles = {}
for f in db['features']:
    p = f['properties']
    if p.get('kind')=='building' and p['id'] in ids:
        styles[p['id']] = [p.get('roofTreatment') or '', p.get('architecture',{}).get('style') or '']
data = {'source':'https://github.com/sldyns/PKU-3D/blob/47c73dbf6d1028c61475022d5e3c387650f4cf8d/app/data/campus.json',
        'source_sha256':source_hash,'version':db['version'],
        'license':'ODbL-1.0','fields':['roofTreatment','architecture.style'],'buildings':styles}
(ROOT/'data/roof-reference.json').write_text(json.dumps(data,ensure_ascii=False,indent=1)+'\n')
print(len(styles),'matched buildings')
