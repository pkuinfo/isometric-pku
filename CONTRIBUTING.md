# Contributing

For a map correction, open an issue with the place name, a map URL or feature ID, and a dated source. Give units and the reference point for a height measurement. Identify whether each value comes from a published dimension or a visual estimate.

For a rendering or interaction bug, include the browser, view mode, camera or place URL, and steps to reproduce it. Two screenshots from the same camera help reviewers compare lighting and zoom behavior.

Find the source module and its verification steps in the [architecture guide](docs/architecture.md).

The PKU-3D source voxels (`data/voxels`, ≈273 MB) are not in git. The live site never loads them; only the `tools/detail` rebuild scripts read them. Run `tools/fetch_voxels.sh` once before rebuilding PKU models.

The isometric pixel map's tiles (`art/detail/tiles-landmarks/`, `art/tsinghua/pixel/` and the downloadable `art/yanyuan.png`, ≈125 MB) are not in git either; they are baked from the 3D view (`tools/pixel_bake`, see the architecture guide). Run `tools/pixel_tiles.sh fetch` once to use 等距模式 from a local checkout. After a re-bake:

1. `tools/pixel_tiles.sh pack` writes `.cache/pixel-tiles/pixel-tiles.tar` and its `.sha256`. Upload both to a new release tag, and set `tag` in `tools/pixel_tiles.sh` to it.
2. Bump `?v=` in `src/pixel/detail.js`, `src/pixel/pixel-region.js` and `src/ui/pixel-view.jsx`, then rebuild.
3. Once the server has pulled that commit, `tools/deploy_pixel_tiles.sh --dry-run` shows what would be copied to `rainyun:/srv/isometric-pku`; run it without `--dry-run` to copy. The server's update job keeps ignored files, so the tiles stay put.

## Submit a change

1. Create a branch for your change.
2. For interface or renderer changes, run `bun install --frozen-lockfile`, `bun run build` and `bun run check`. Include the rebuilt browser files so that a plain static checkout remains usable.
   `bun run check` also runs the map checks in `tests/` that need no browser: `grounding.test.mjs` (no catalog model wall, landmark footing or bike-shed post more than 0.15 m above the ground) and `signs.test.mjs` (no landmark lettering flipped or mirrored). Run them before every deploy; for a list of offenders, run `node tools/checks/grounding.mjs` or `node tools/checks/signs.mjs [id regex]`. After changing Tsinghua terrain or models, rerun `tools/tsinghua/building_pads.py`, `tools/detail/model_ground.py` and `tools/detail/first_frame.py --skip-mesh`.
3. Open both views locally. For geometry changes, inspect the feature at overview and street scale. Update the source notes and credits for changed inputs.
4. Open a pull request with an English title and a description of the change and how you verified it.
