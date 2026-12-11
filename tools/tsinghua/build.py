"""Rebuild the regional products from the WGS84 source snapshot and public raster caches."""
import argparse
import gzip
import sys
from pathlib import Path

from features import OUT,collect
from imagery import fetch
from infill import add_city_footprints
from ground import ground
from build_models import build as models
from streets import build as streets
from shadows import build as shadows
from pixel import build as pixel
from sports_appearance import build as sport_surfaces

def build(cache,base):
    cache.mkdir(parents=True,exist_ok=True)
    raw=cache/'campus.osm'
    if not raw.exists():raw.write_bytes(gzip.decompress((OUT/'source.osm.gz').read_bytes()))
    fetch(cache/'imagery')
    _,extent,artery,rows=collect(cache)
    add_city_footprints(rows,extent,cache,base)
    ground(cache,base,extent,artery,rows)
    models(cache,base)
    # Models stand on the lowest ground along their walls (tools/detail/model_ground.py).
    sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'detail'))
    from model_ground import ground as settle_models
    settle_models('art/tsinghua',False)
    grids=[(cache/'imagery',116.306,40.018,1536,6,6)]
    pku_imagery=base/'pku-road-ortho'
    if pku_imagery.is_dir():grids.append((pku_imagery,116.289,39.999,1856,3,5))
    sport_surfaces(grids, regions=('thu',))
    streets(cache);shadows(cache);pixel(cache)

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('cache',type=Path,help='清华数据缓存')
    parser.add_argument('base',type=Path,help='两校共用的北京栅格缓存')
    args=parser.parse_args()
    build(args.cache,args.base)
