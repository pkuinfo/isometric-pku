# Map data and attribution

Isometric PKU combines geographic databases, published dimensions, satellite observations and modeled surfaces. A roof edge derived from a footprint can align with that footprint while its height remains uncertain. The [detailed source inventory, in Chinese](SOURCES.md) records observation dates, comparisons and exceptions.

| Source | Use in the map | Attribution and terms |
| --- | --- | --- |
| OpenStreetMap and PKU-3D | Campus footprints, roads, water, selected meshes and geographic records | © OpenStreetMap contributors, ODbL 1.0. [OSM copyright](https://www.openstreetmap.org/copyright) · [PKU-3D data notices](licenses/PKU-3D-DATA.md) |
| Copernicus DEM and Sentinel-2 | Terrain, true-color imagery and scene classification | [DEM acknowledgments](licenses/PKU-3D-DATA.md#geographic-horizon) · [Sentinel-2 source scene](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2B_50TMK_20260923_0_L2A) |
| Meta and World Resources Institute CHMv2 | Tree locations and canopy-height estimates | CC BY 4.0. [Attribution and processing notes](licenses/PKU-3D-DATA.md#canopy-heights) |
| SinoLC-1 | One-meter land-cover classification, cropped and reprojected to the campuses | CC BY 4.0. [Dataset and authors](https://doi.org/10.5281/zenodo.7709035) |
| GlobalBuildingAtlas | Independent height comparisons and selected derived estimates | Zhu, Chen, Zhang, Shi and Wang. Height and LoD1 data use CC BY-NC 4.0. [Dataset](https://doi.org/10.14459/2025mp1782307) |
| World Imagery, university publications and architectural references | Roof-color samples, road interpretation and visual checks | See individual credits, dates and links in the [source inventory](SOURCES.md). Consult the original provider for reuse terms. |
| Open-Meteo | Live weather at the map center | [Weather data documentation and attribution](https://open-meteo.com/en/docs) |

## Trace a building

Start with the [model measurements](data/model-checks.json), then look up the building in the [PKU audit](data/building-audit.csv) or [Tsinghua table](art/tsinghua/buildings.csv). The [exception review](data/building-recheck.json) records cases where sources disagree. The [PKU geographic database](data/campus.geojson), [Tsinghua geographic database](art/tsinghua/campus.geojson) and both campuses' compressed OpenStreetMap snapshots are included.

## Reuse

The [MIT license](LICENSE) covers the project's original software and documentation. Geographic databases, model inputs, imagery and derived assets retain their applicable upstream terms, including attribution, share-alike and noncommercial conditions where specified. Preserve the relevant data credits when publishing a render or adapting a dataset. The [PKU-3D notice](licenses/PKU-3D-DATA.md) credits adapted artwork and textures. Three.js and Preact retain their respective [Three.js](licenses/three.txt) and [Preact](app/PREACT-LICENSE) notices.

## Bridge decks and approaches

The [crossing audit](data/bridge-audit.csv) lists each mapped road segment, its surface owner, its overlap with mapped water and any independent lower motor roads. One physical bridge can contain several mapped segments. The outer city network uses a faded plan view. In the detailed area, a heritage mesh, a separately modeled overpass, or a generated deck supplies the crossing surface.

The interchanges on 北四环 west of 苏州街 (万泉河桥, 海淀桥, 彩和坊桥 and the crossing of 海淀公园路) stand on decks in the 3D map. OpenStreetMap gives their plan, the bridge sections and the order of the decks (`layer`), and satellite imagery confirms them. **Their heights are model estimates:** a deck stands as high as the road under it needs, which is the signed limit (`maxheight`, 2–4 m there) plus 0.3 m or an assumed 4.5 m where no limit is mapped, plus an assumed 1.5 m for the structure. Decks fall at an assumed 4 %, and piers stand by rule every 22 m or more, clear of the roads underneath. Every other city interchange is still drawn at ground level. Rebuild with `python tools/detail/city_ramps.py <osm tile cache>`; `tests/city-layer.test.mjs` checks clearances and joins.

The five-opening stone bridge connects the northern bank of Weiming Lake to its island. The water opening and stone steps follow the PKU-3D reconstruction. The approach paths reconnect to the surrounding OpenStreetMap network at their original nodes. Opening limits, approach grades and clearances are model estimates. [Peking University account](https://news.pku.edu.cn/info/2991/270501.htm) · [PKU-3D bridge and channel model](https://github.com/sldyns/PKU-3D/blob/v2.0.0/app/src/landscape-v42.js) · [Mapped crossing](https://www.openstreetmap.org/way/1098805615)

After rebuilding the base campus ground and street products, run the following in order with the Python dependencies from `requirements.txt`. The final regional tile bake takes the same working directory as the Tsinghua build. To check an existing checkout, run `python tools/detail/verify_bridges.py`.

```sh
python tools/detail/bridge_layout.py
python tools/detail/bridge_ground.py
python tools/detail/bridge_decks.py
python tools/detail/refresh_bridge_tiles.py
PYTHONPATH=tools/detail python tools/tsinghua/pixel.py "$TSINGHUA_BUILD_CACHE"
```

To re-bake only the Tsinghua building facades (no raster caches needed; `tools/tsinghua/typology.py` holds the facade types):

```sh
python tools/tsinghua/refacade.py
python tools/detail/appearance_faces.py --folder art/tsinghua
python tools/tsinghua/overview_windows.py
python tools/detail/verify_bridges.py
```
