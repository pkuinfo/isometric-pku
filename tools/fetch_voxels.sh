#!/bin/sh
# Download the PKU-3D source voxels (data/voxels, ≈273 MB) that tools/detail reads.
# The live site never loads them; they moved out of git into a release asset.
set -eu
cd "$(dirname "$0")/.."
tag=voxels-2026-12
base="https://github.com/pkuinfo/isometric-pku/releases/download/$tag"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
curl -fL -o "$tmp/data-voxels.tar" "$base/data-voxels.tar"
curl -fL -o "$tmp/data-voxels.tar.sha256" "$base/data-voxels.tar.sha256"
(cd "$tmp" && sed 's#  .*#  data-voxels.tar#' data-voxels.tar.sha256 | sha256sum -c -)
tar -xf "$tmp/data-voxels.tar"
echo "data/voxels: $(ls data/voxels | wc -l) files"
