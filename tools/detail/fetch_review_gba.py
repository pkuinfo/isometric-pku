"""Read only intersecting Beijing row groups from the public GlobalBuildingAtlas mirror."""
import argparse
import json
from pathlib import Path
import pyarrow.compute as pc
import pyarrow.fs as fs
import pyarrow.parquet as pq
from shapely import from_wkb
from shapely.geometry import mapping

TILES=('e115_n40_e120_n35','e115_n45_e120_n40')
PREFIX='us-west-2.opendata.source.coop/tge-labs/globalbuildingatlas-lod1/'
BBOX=(116.280,39.980,116.345,40.027)

def fetch(output):
    store=fs.S3FileSystem(anonymous=True,region='us-west-2',request_timeout=60)
    features=[]
    west,south,east,north=BBOX
    for tile in TILES:
        file=pq.ParquetFile(PREFIX+tile+'.parquet',filesystem=store)
        for i in range(file.num_row_groups):
            group=file.metadata.row_group(i)
            stats={group.column(j).path_in_schema:group.column(j).statistics for j in range(group.num_columns)}
            if (stats['bbox.xmax'].max<west or stats['bbox.ymax'].max<south or
                stats['bbox.xmin'].min>east or stats['bbox.ymin'].min>north):continue
            table=file.read_row_group(i)
            bbox=table['bbox'].combine_chunks()
            keep=pc.and_(pc.and_(pc.greater_equal(bbox.field('xmax'),west),pc.less_equal(bbox.field('xmin'),east)),
                         pc.and_(pc.greater_equal(bbox.field('ymax'),south),pc.less_equal(bbox.field('ymin'),north)))
            for row in table.filter(keep).to_pylist():
                features.append(dict(id=row['id'],source=row['source'],height=row['height'],variance=row['var'],
                                     geometry=mapping(from_wkb(row['geometry'])),tile=tile))
    output.write_text(json.dumps(features,separators=(',',':')))
    print('Campus extent:',len(features),'building candidates')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output',type=Path)
    fetch(parser.parse_args().output)
