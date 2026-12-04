"""Run with build-cache directory and the shared Beijing raster cache as arguments."""
from pathlib import Path
import sys
from features import collect
from ground import ground
if __name__=='__main__':
    cache,base=map(Path,sys.argv[1:]);main,extent,artery,rows=collect(cache)
    from infill import add_city_footprints
    add_city_footprints(rows,extent,cache,base)
    ground(cache,base,extent,artery,rows)
