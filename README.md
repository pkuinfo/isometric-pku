# 云上校园 · Isometric PKU

Explore Peking University and Tsinghua University in Beijing as a pixel-art map or a rotatable 3D scene. Follow Zhongguancun North Street between the two campuses, then zoom in to see the roof and facades of an individual building.

![Qingfen Garden and its surrounding streets in the 3D viewer](docs/campus-preview.webp)

*Qingfen Garden, Tsinghua University. Map data © OpenStreetMap contributors. [Data credits](DATA.md) · [Chinese guide](README.zh-CN.md)*

## Run locally

The repository includes the browser bundle, meshes and map tiles. You need Python 3 and a browser with WebGL 2 for the 3D view. The initial clone includes several hundred megabytes of campus assets.

```sh
git clone --depth 1 https://github.com/pkuinfo/isometric-pku.git
cd isometric-pku
python3 -m http.server 8764 --bind 127.0.0.1
```

Open the [3D map](http://127.0.0.1:8764/) or the [fixed-angle pixel map](http://127.0.0.1:8764/pixel.html). The interface and local place names are in Chinese. Both views run on a static HTTP server. Live weather uses Open-Meteo.

## Explore the map

- **Find a building.** Search by name or use the campus selector. In 3D, click a building to center the camera on it. Copy the address to share its position, angle and zoom.
- **Move around.** Drag to pan, right-drag to orbit, and scroll or pinch to zoom. On a touch screen in 3D mode, pan with one finger, twist two fingers to rotate, pinch to zoom, or slide both fingers down for a flatter view or up for a more top-down view. On desktop, the pan/rotate toggle changes the primary mouse drag. The arrow keys adjust the viewing angle and Home fits the map.
- **Compare layers.** Overlay district boundaries, landmarks, elevation bands and contours. Switch to satellite imagery or land-cover classes while keeping the camera in place.
- **Change the time.** Follow Beijing time and current weather, or choose a date, time and weather condition. Shadows follow the calculated sun position. Seasonal trees, snow, water and nighttime lighting are simulated.
- **Check a dimension.** Compare a building with its footprint and height evidence in the [PKU audit table](data/building-audit.csv) or [Tsinghua building table](art/tsinghua/buildings.csv). See the [data guide](DATA.md) for source precision.

## Development

Use Bun 1.3.9 for reproducible bundles and Node.js 24 for the regression suite. Run these commands from the repository root.

```sh
bun install --frozen-lockfile
bun run build
bun run check
bun run dev
```

`bun run dev` serves the checkout on port 8764 with Python 3. Rebuild after editing JavaScript or JSX. Stylesheets are served directly. GitHub runs the tests and checks the committed browser bundles on pushes and pull requests.

| Path | Contents |
| --- | --- |
| `src/ui/`, `styles/` | Preact routes and controls, map styling, first-visit animation |
| `src/orbit/`, `src/pixel/` | Three.js and fixed-angle map engines |
| `src/shared/`, `src/audit/` | Solar, weather and place helpers, building record inspection |
| `app/` | Reproducible browser bundles for HTTP and local-file entry points |
| `art/`, `data/` | Map tiles, meshes and textures, geographic records and audit inputs |
| `tools/`, `tests/` | Build and asset-generation scripts, regression tests |
| `vendor/`, `licenses/` | Vendored libraries and upstream notices |

See the [architecture guide](docs/architecture.md) for entry points, asset paths and how to verify a map change.

The 3D renderer loads detailed buildings as they enter view. Distant facades and tree silhouettes derive from the same close-range assets. The fixed-angle view uses pre-rendered tiles. To rebuild geographic layers, consult the [source inventory](SOURCES.md).

For a map correction, include the place name or map link, the feature that differs, and a dated source where available. [Contribution guide](CONTRIBUTING.md)
