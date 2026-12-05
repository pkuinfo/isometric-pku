"""Place the trees of data/photo-trees.json: species read from photographs and winter imagery.

A listed point with a modelled campus tree within 5 m only re-assigns that tree's species
(tools/detail/tree_assignment.py reads the same file); a point without one becomes a new tree,
appended to `extraTrees` in art/environment/scene.json with node id `photo/<n>` and the
evergreen form. Idempotent. Run after environment_data.py and street_trees.py, before
tree_assignment.py:

  python tools/detail/photo_trees.py && python tools/detail/tree_assignment.py
"""
import json
import numpy as np
from scipy.spatial import cKDTree
from shapely import STRtree
from shapely.geometry import Point
from bake import ROOT, local, write_json

MATCH = 5.0  # metres: an existing tree this close is the photographed one

def read(p): return json.loads(p.read_bytes())

def campus_trees(scene):
    """Modelled campus trees (geography + OSM extras), without photo additions or street rows."""
    extra = [t for t, ident in zip(scene['extraTrees'], scene['extraNodeIds'] + [''] * len(scene['extraTrees']))
             if not str(ident).startswith('photo/')]
    return [t for d in ('art/3d', 'art/tsinghua') for t in read(ROOT / d / 'geography.json')['trees']] + extra

def main():
    path = ROOT / 'art/environment/scene.json'
    scene = read(path)
    # forms = campus trees + extraTrees + streetTrees + avenueTrees (avenue_rows.py appends the last).
    street = len(scene.get('streetTrees', [])) + len(scene.get('avenueTrees', []))
    geo = sum(len(read(ROOT / d / 'geography.json')['trees']) for d in ('art/3d', 'art/tsinghua'))
    ids = scene['extraNodeIds']
    forms = scene['forms']
    # Drop earlier photo additions (and their form digits) so the run is repeatable.
    keep = [k for k, ident in enumerate(ids) if not str(ident).startswith('photo/')]
    extra_forms = forms[geo:len(forms) - street]
    scene['extraTrees'] = [scene['extraTrees'][k] for k in keep]
    scene['extraNodeIds'] = [ids[k] for k in keep]
    extra_forms = ''.join(extra_forms[k] for k in keep)
    existing = cKDTree([[t[1], t[2]] for t in campus_trees(scene)])
    obstacles = [local(f) for base in ('data', 'art/tsinghua') for f in read(ROOT / base / 'campus.geojson')['features']
                 if f['properties'].get('kind') in ('building', 'water')]
    barrier = STRtree(obstacles)
    added = 0
    for n, t in enumerate(read(ROOT / 'data/photo-trees.json')['trees']):
        if existing.query((t['x'], t['z']))[0] <= MATCH: continue
        crown = Point(t['x'], t['z']).buffer(1.0)
        assert not len(barrier.query(crown, predicate='intersects')), ('photo tree on a building or water', t)
        scale = round(t.get('h', 14) / 8.3, 3)
        scene['extraTrees'].append(['pine-garden-0', t['x'], t['z'], scale])
        scene['extraNodeIds'].append(f'photo/{n}')
        extra_forms += '2'  # kinds[2] = evergreen
        added += 1
    scene['forms'] = forms[:geo] + extra_forms + forms[len(forms) - street:]
    assert len(scene['forms']) == geo + len(scene['extraTrees']) + street
    write_json(path, scene)
    print('photo trees added', added)

if __name__ == '__main__':
    main()
