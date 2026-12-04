# Contributing

For a map correction, open an issue with the place name, a map URL or feature ID, and a dated source. Give units and the reference point for a height measurement. Identify whether each value comes from a published dimension or a visual estimate.

For a rendering or interaction bug, include the browser, view mode, camera or place URL, and steps to reproduce it. Two screenshots from the same camera help reviewers compare lighting and zoom behavior.

Find the source module and its verification steps in the [architecture guide](docs/architecture.md).

## Submit a change

1. Create a branch for your change.
2. For interface or renderer changes, run `bun install --frozen-lockfile`, `bun run build` and `bun run check`. Include the rebuilt browser files so that a plain static checkout remains usable.
3. Open both views locally. For geometry changes, inspect the feature at overview and street scale. Update the source notes and credits for changed inputs.
4. Open a pull request with an English title and a description of the change and how you verified it.
