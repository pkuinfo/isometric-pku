"""Build conservative water visibility tiles from the two rendered shore masks."""
import json
from pathlib import Path
from PIL import Image, ImageChops

root = Path(__file__).resolve().parents[1]
tiles = []
for region in ('3d', 'tsinghua'):
    folder = root / 'art' / region
    west, north, east, south = json.loads((folder / 'geography.json').read_text())['bounds']
    cover = Image.open(folder / 'geography.webp')
    hydro = Image.open(folder / 'water-evidence.webp').convert('L')
    mask = ImageChops.lighter(cover.getchannel('G'), hydro.point(lambda x: int(x == 4)))
    mask = ImageChops.darker(mask, cover.getchannel('A'))
    sx, sz = cover.width / (east-west), cover.height / (south-north)
    for z in range(north, south, 64):
        for x in range(west, east, 64):
            box = (int((x-west)*sx), int((z-north)*sz), int((x+64-west)*sx), int((z+64-north)*sz))
            if mask.crop(box).getbbox():
                tiles.append([x,z])
(root / 'art/environment/water-tiles.json').write_text(json.dumps(tiles,separators=(',',':')))
