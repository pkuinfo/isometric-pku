# Contributing

For a map correction, open an issue with the place name, a map URL or feature ID, and a dated source. Give units and the reference point for a height measurement. Identify whether each value comes from a published dimension or a visual estimate.

For a rendering or interaction bug, include the browser, view mode, camera or place URL, and steps to reproduce it. Two screenshots from the same camera help reviewers compare lighting and zoom behavior.

Find the source module and its verification steps in the [architecture guide](docs/architecture.md).

The PKU-3D source voxels (`data/voxels`, ≈273 MB) are not in git. The live site never loads them; only the `tools/detail` rebuild scripts read them. Run `tools/fetch_voxels.sh` once before rebuilding PKU models.

## Submit a change

1. Create a branch for your change.
2. For interface or renderer changes, run `bun install --frozen-lockfile`, `bun run build` and `bun run check`. Include the rebuilt browser files so that a plain static checkout remains usable.
   `bun run check` also runs the map checks in `tests/` that need no browser: `grounding.test.mjs` (no catalog model wall, landmark footing or bike-shed post more than 0.15 m above the ground) and `signs.test.mjs` (no landmark lettering flipped or mirrored). Run them before every deploy; for a list of offenders, run `node tools/checks/grounding.mjs` or `node tools/checks/signs.mjs [id regex]`. After changing Tsinghua terrain or models, rerun `tools/tsinghua/building_pads.py`, `tools/detail/model_ground.py` and `tools/detail/first_frame.py --skip-mesh`.
3. Open both views locally. For geometry changes, inspect the feature at overview and street scale. Update the source notes and credits for changed inputs.
4. Open a pull request with an English title and a description of the change and how you verified it.
