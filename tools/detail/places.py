"""Index named campus buildings by their smallest containing mapped district."""
import json
from bake import ROOT, DETAIL, local

def build_places():
    features=json.loads((ROOT/'data/campus.geojson').read_bytes())['features']
    scene=json.loads((ROOT/'art/scene.js').read_text().split('=',1)[1].strip().rstrip(';'))
    ox,oy=scene['screenOrigin']
    districts=sorted([(local(f),f['properties']['label']) for f in features if f['properties']['kind']=='district'],key=lambda row:row[0].area)
    names=[]
    for f in features:
        p=f['properties']
        if p['kind']!='building' or not p.get('name'):continue
        pt=local(f).representative_point()
        group=next((label for area,label in districts if area.covers(pt)),'园区周边')
        east,south=pt.coords[0]
        names.append(dict(id=f['id'],name=p['name'],district=group,x=round(ox+3*.7071067812*(east-south)),y=round(oy+3*.3535533906*(east+south))))
    (DETAIL/'places.js').write_text('window.PKU_BUILDINGS='+json.dumps(names,ensure_ascii=False,separators=(',',':'))+';\n')
if __name__=='__main__':build_places()
