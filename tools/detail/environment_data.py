"""Classify seasonal crown forms and build a campus night-light texture from public inputs."""
import argparse
from collections import Counter
import gzip
import json
from pathlib import Path
import sys
import xml.etree.ElementTree as ET
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from shapely.geometry import Point
from shapely import STRtree
from bake import ROOT,local,write_json
sys.path.append(str(ROOT/'tools/tsinghua'))
from orthophoto import Orthophoto

BOUNDS=(-1704,-3168,3420,1344)
STEP=2
def read(p):return json.loads(p.read_bytes())
def tagged_form(tags,fallback='broad'):
    species=(tags.get('species','')+' '+tags.get('genus','')).lower()
    if any(k in species for k in ('prunus','magnolia','cercis','malus','syringa')):return 'blossom'
    if 'salix' in species:return 'willow'
    if 'ginkgo' in species:return 'ginkgo'
    if tags.get('leaf_cycle')=='deciduous':return 'broad'
    if tags.get('leaf_type')=='needleleaved' or any(k in species for k in ('pinus','cedrus','platycladus','juniperus')):return 'pine'
    if tags.get('leaf_cycle')=='evergreen':return 'evergreen'
    return fallback
def build(cache,beijing):
    out=ROOT/'art/environment';out.mkdir(exist_ok=True)
    registered={}; lamps={}
    for file in ('data/source.osm.gz','art/tsinghua/source.osm.gz'):
        for n in ET.parse(gzip.open(ROOT/file)).findall('node'):
            tags={i.get('k'):i.get('v','') for i in n.findall('tag')}
            if tags.get('natural')!='tree' and tags.get('highway')!='street_lamp':continue
            x,z=(float(n.get('lon'))-116.304)*85403.82,(39.992-float(n.get('lat')))*111034.48
            if tags.get('highway')=='street_lamp':lamps[n.get('id')]=(x,z)
            elif {'species','genus','leaf_cycle','leaf_type'} & tags.keys():registered[n.get('id')]=(x,z,tags)
    known=list(registered.values());search=cKDTree([r[:2] for r in known])
    trees=[item for d in ('art/3d','art/tsinghua') for item in read(ROOT/d/'geography.json')['trees']]
    xy=np.array([[t[1],t[2]] for t in trees]);x,z=xy.T
    dx,dz=np.meshgrid([-1.5,0,1.5],[-1.5,0,1.5]);east=x[:,None]+dx.ravel();south=z[:,None]+dz.ravel()
    winter=Orthophoto(cache/'imagery').sample(east,south)
    extent=read(beijing/'pku-world-image-metadata.json')['extent']
    old=np.asarray(Image.open(beijing/'pku-world-cover.jpg'))
    lon=116.304+east/85403.82;lat=39.992-south/111034.48
    i=((lon-extent['xmin'])/(extent['xmax']-extent['xmin'])*old.shape[1]).astype(int)
    j=((extent['ymax']-lat)/(extent['ymax']-extent['ymin'])*old.shape[0]).astype(int)
    use=(winter.max(axis=2)==0)&(i>=0)&(j>=0)&(i<old.shape[1])&(j<old.shape[0])
    winter[use]=old[j[use],i[use],:3]
    r,g,b=winter.astype(float).transpose(2,0,1)
    evergreen=((g>r*1.09+2)&(g>b*1.09)&(g>35)).mean(axis=1)>.66
    forms=[];basis=Counter()
    for index,((name,xx,zz,_),green) in enumerate(zip(trees,evergreen)):
        form='willow' if 'willow' in name else 'pine' if 'pine' in name else 'broad'
        origin='existing form'
        if green and form=='broad':form='evergreen';origin='winter imagery'
        dist,k=search.query((xx,zz))
        if dist<=4:
            form=tagged_form(known[k][2],form)
            origin='mapped tree within 4 m'
        forms.append(form);basis[origin]+=1
    # Add individually mapped trees only inside the modeled campuses, clear of roofs and water.
    # Imagery-derived canopy heights correspond to an area, not a measured individual.
    existing=cKDTree(xy);extra=[];mapped_extra=[];obstacles=[];cores=[];canopies=[]
    for base,folder in [('data','art/3d'),('art/tsinghua','art/tsinghua')]:
        features=read(ROOT/base/'campus.geojson')['features']
        obstacles.extend(local(f) for f in features if f['properties'].get('kind') in ('building','water'))
        cores.extend(local(f) for f in features if f['properties'].get('kind') in ('district','campus'))
        canopies.append((read(ROOT/folder/'geography.json')['bounds'],np.asarray(Image.open(ROOT/folder/'canopy.png'))))
    barrier=STRtree(obstacles)
    for ident,(xx,zz,t) in registered.items():
        pt=Point(xx,zz)
        if not any(g.covers(pt) for g in cores) or len(barrier.query(pt,predicate='intersects')):continue
        if existing.query((xx,zz))[0]<=5 or any(np.hypot(xx-v[1],zz-v[2])<3 for v in extra):continue
        form=tagged_form(t)
        if 'wisteria' in t.get('species','').lower():continue
        h=0
        for (w,n,e,s),chm in canopies:
            if w<=xx<e and n<=zz<s:
                h=float(chm[int((zz-n)/(s-n)*chm.shape[0]),int((xx-w)/(e-w)*chm.shape[1])]);break
        if h<2:h=4.5 if form=='blossom' else 7.
        name='pine-garden-0' if form=='pine' else 'willow-garden-0' if form=='willow' else 'deciduous-garden-0'
        extra.append([name,round(xx,2),round(zz,2),round(np.clip(h,2,30)/8.4,3)])
        mapped_extra.append(ident);forms.append(form);basis['individual OSM tree']+=1
    # Context lamps are illustrative. Respect mapped unlit ways and avoid duplicate pools.
    streets={}
    for base in ('data','art/tsinghua'):
        paths=read(ROOT/base/'campus.geojson')['features']
        core=next((local(f) for f in paths if f['id'] in ('map/extent','thu/display')),None)
        for f in paths:
            t=f['properties']
            if t.get('kind')!='road' or t.get('lit')=='no':continue
            hw=t.get('highway');explicit=t.get('lit')=='yes'
            if not explicit and hw not in ('primary','secondary','tertiary','residential','unclassified','pedestrian','living_street'):continue
            shape=local(f)
            if shape.geom_type!='LineString':continue
            if core is not None and t.get('name')!='中关村北大街':shape=shape.intersection(core)
            for n,line in enumerate([shape] if shape.geom_type=='LineString' else getattr(shape,'geoms',[])):
                if line.geom_type=='LineString' and line.length>=20:streets[(f['id'],n)]=(line,hw)
    sites=list(lamps.values());occupied={};mapped=len(sites)
    def cell(x,z):return int(np.floor(x/20)),int(np.floor(z/20))
    for p in sites:occupied.setdefault(cell(*p),[]).append(p)
    for key,(line,hw) in sorted(streets.items()):
        gap=35 if hw in ('primary','secondary') else 41
        for d in np.arange(gap*.5,line.length,gap):
            pt=line.interpolate(d);a=line.interpolate(d-.5);b=line.interpolate(d+.5)
            norm=np.hypot(b.x-a.x,b.y-a.y)
            if norm<.1:continue
            off=5 if hw in ('primary','secondary') else 2.8
            x,z=pt.x+(b.y-a.y)*off/norm,pt.y-(b.x-a.x)*off/norm
            i,j=cell(x,z)
            if any(np.hypot(x-u,z-v)<15 for k in range(i-1,i+2) for l in range(j-1,j+2) for u,v in occupied.get((k,l),())):continue
            sites.append((x,z));occupied.setdefault((i,j),[]).append((x,z))
    w,n,e,s=BOUNDS;img=np.zeros(((s-n)//STEP,(e-w)//STEP),'u1')
    for x,z in sites:
        u,v=(x-w)/STEP,(z-n)/STEP
        x0,x1=max(0,int(u)-10),min(img.shape[1],int(u)+11);y0,y1=max(0,int(v)-10),min(img.shape[0],int(v)+11)
        if x0>=x1 or y0>=y1:continue
        yy,xx=np.mgrid[y0:y1,x0:x1];d=np.hypot(xx+.5-u,yy+.5-v)*STEP
        val=np.rint(255*np.exp(-d*d/60)).astype('u1');img[y0:y1,x0:x1]=np.maximum(img[y0:y1,x0:x1],val)
    Image.fromarray(img).save(out/'lamps.webp',lossless=True,quality=100,method=6,exact=True)
    kinds=['broad','pine','evergreen','willow','ginkgo','blossom']
    # Street rows from tools/detail/street_trees.py survive a rebuild; their forms follow the campus ones.
    previous=read(out/'scene.json') if (out/'scene.json').exists() else {}
    # Avenue rows and hedges (tools/detail/avenue_rows.py) survive too; their forms are their own.
    street={k:previous[k] for k in ('streetTrees','streetSpecies','streetBasis','streetCount','avenueTrees','avenueSpecies','avenuePaint','avenueForms','avenueBasis','avenueCount','hedges') if k in previous}
    write_json(out/'scene.json',dict(bounds=BOUNDS,kinds=kinds,extraTrees=extra,extraNodeIds=mapped_extra,forms=''.join(str(kinds.index(k)) for k in forms)+'0'*street.get('streetCount',0)+street.get('avenueForms',''),counts=dict(Counter(forms)),basis=dict(basis),mappedLampCount=mapped,lamps=np.round(sites,2).tolist(),**street))
    print(len(forms),Counter(forms),basis,mapped,len(sites))
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('cache',type=Path);parser.add_argument('beijing',type=Path)
    a=parser.parse_args();build(a.cache,a.beijing)
