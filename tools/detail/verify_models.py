"""Audit the published near, far and close-up meshes of both campuses in metre coordinates."""
from ctypes import CDLL, c_double, c_int, c_void_p
import gzip
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

import numpy as np
from affine import Affine
from rasterio.features import rasterize
from shapely import make_valid
from bake import ROOT, local, write_json
from orbit_assets import PACK
from overview_pack import read_overview

STEP = .4


def load(path):
    return json.loads(path.read_bytes())


def unpack(raw, count):
    if len(raw) != count * PACK.itemsize or not count:
        raise ValueError('Invalid published triangle buffer')
    return np.frombuffer(raw, dtype=PACK)['xyz']


def score(left, right):
    union = np.count_nonzero(left | right)
    return round(np.count_nonzero(left & right) / union, 3) if union else None


def measure(grid, model, layers, geometry, is_building):
    origin = np.array(model['origin'], dtype='float64')
    coords = [mesh.reshape(-1, 3) for mesh in layers]
    low = np.floor(np.min([v.min(axis=0) for v in coords], axis=0)/64 + origin) - 1
    high = np.ceil(np.max([v.max(axis=0) for v in coords], axis=0)/64 + origin) + 1
    west, north = low[[0, 2]]
    east, south = high[[0, 2]]
    if geometry is not None:
        x1, z1, x2, z2 = geometry.bounds
        west, north, east, south = min(west,x1), min(north,z1), max(east,x2), max(south,z2)
    cols, rows = np.ceil(np.array([east-west, south-north]) / STEP).astype(int)
    # Each published face has nine int16 coordinates followed by four material bytes.
    elevations = []
    peaks = []
    for mesh in layers:
        image = np.empty((rows, cols), dtype='float32')
        grid(mesh.ctypes.data, len(mesh), origin.ctypes.data, west, north, STEP, cols, rows, image.ctypes.data)
        elevations.append(image)
        peaks.append(round(float(mesh[:,:,1].max()/64 + origin[1]), 3))
    occupied = [layer > (.7 if is_building else -np.inf) for layer in elevations]
    upper = [layer >= peaks[0]*.8 for layer in elevations]
    stats = dict(nearM=peaks[0], farM=peaks[1], lodPlanIoU=score(*occupied[:2]),
                 lodUpperIoU=score(*upper[:2]), partsM=peaks[2] if len(peaks)>2 else None)
    onroof = elevations[0][occupied[0]]
    if len(onroof):
        stats.update(roofMedianM=round(float(np.median(onroof)),2),
                     upperPct=round(100*np.count_nonzero(upper[0] & occupied[0])/len(onroof),1))
    if geometry is not None:
        outline = rasterize([(geometry,1)],out_shape=(rows,cols),transform=Affine(STEP,0,west,0,STEP,north)).astype(bool)
        stats['mapIoU'] = score(outline, occupied[0])
    return stats


def audit(grid):
    results = {}
    for region, folder, mapfile, auditfile in [
        ('pku','art/3d','data/campus.geojson','data/building-audit.json'),
        ('thu','art/tsinghua','art/tsinghua/campus.geojson','art/tsinghua/buildings.json')]:
        path = ROOT/folder
        catalog = load(path/'catalog.json')
        records = {r['id']:r for r in load(ROOT/auditfile)}
        maps = {f['id']:f for f in load(ROOT/mapfile)['features'] if f['properties']['kind']=='building'}
        packed = read_overview(path/'campus.bin.gz')
        cursor = 0
        for m in catalog['models']:
            ident = m['id']
            if m['offset'] != cursor: raise ValueError('Unexpected mesh offset '+ident)
            end = cursor + m['count']*PACK.itemsize
            far = unpack(packed[cursor:end],m['count'])
            cursor = end
            fine = unpack(gzip.decompress((path/'models'/(m['file']+'.bin.gz')).read_bytes()),m['detail'])
            layers = [fine,far]
            if m.get('parts'):
                raw = b''.join(gzip.decompress((path/'parts'/(m['file']+'-'+key+'.bin.gz')).read_bytes()) for key,_ in m['parts'])
                layers.append(unpack(raw,sum(count for _,count in m['parts'])))
            if ident in catalog.get('buildingAliases',{}): continue
            if ident in results: raise ValueError('Duplicate visible model '+ident)
            rec = records[ident]
            geom = make_valid(local(maps[ident])) if ident in maps else None
            stats = measure(grid,m,layers,geom,geom is not None)
            target = rec.get('publishedM',rec.get('document',{}).get('peak_m'))
            if target is not None: stats['publishedM'] = target
            notes = []
            if target is not None and abs(stats['nearM']-target)>.05: notes.append('模型与公开标高相差超过 5 厘米')
            if max(stats['nearM'],stats['farM'],stats['partsM'] or stats['nearM'])-min(stats['nearM'],stats['farM'],stats['partsM'] or stats['nearM'])>1:
                notes.append('近远景或构件的最高点相差超过 1 米')
            if geom is not None and (stats['mapIoU'] or 0)<.5: notes.append('模型与地图轮廓交并比低于 50%')
            if (stats['lodUpperIoU'] is not None and stats['lodUpperIoU']<.5 and stats.get('upperPct',0)>=1):
                notes.append('高处轮廓的近远景交并比低于 50%')
            cnbh=rec.get('cnbhMedianM',rec.get('cnbh_median_m'))
            if cnbh is not None and rec.get('cnbhPixels',rec.get('cnbh_pixels',0))>=4 and abs(stats.get('roofMedianM',cnbh)-cnbh)>8:
                notes.append('屋面中位数与 CNBH 2020 估高相差超过 8 米')
            results[ident] = dict(campus=region,kind='建筑' if geom is not None else rec['kind'],**stats,notes=notes)
        if cursor != len(packed): raise ValueError('Unexpected trailing mesh bytes')
        expected=set(records)-set(catalog.get('buildingAliases',{}))
        if expected!={k for k,v in results.items() if v['campus']==region}: raise ValueError('Missing records for '+region)
    write_json(ROOT/'data/model-checks.json',results)
    return results


if __name__=='__main__':
    with TemporaryDirectory() as tmp:
        lib=Path(tmp)/'roof.so'
        subprocess.run(['c++','-O3','-shared','-fPIC',str(Path(__file__).with_name('roof_grid.cpp')),'-o',str(lib)],check=True)
        grid=CDLL(str(lib)).roof_grid
        grid.argtypes=[c_void_p,c_int,c_void_p,c_double,c_double,c_double,c_int,c_int,c_void_p]
        grid.restype=None
        results=audit(grid)
        from collections import Counter
        print(Counter((v['campus'],v['kind']) for v in results.values()),flush=True)
