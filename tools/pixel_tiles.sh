#!/bin/sh
# The pixel map's baked tiles (tools/pixel_bake) are not in git: they live in a release asset.
#
#   tools/pixel_tiles.sh fetch          download the release asset, check its sha256, unpack it here
#   tools/pixel_tiles.sh pack [dir]     tar the current tiles plus a sha256 into dir (default .cache/pixel-tiles)
#
# The asset holds art/detail/tiles-landmarks/ (PKU), art/tsinghua/pixel/ (Tsinghua) and the
# downloadable map art/yanyuan.png. After a re-bake: pack, upload both files to a new release tag,
# change `tag` below, and bump `?v=` in src/pixel/detail.js, src/pixel/pixel-region.js and
# src/ui/pixel-view.jsx. tools/deploy_pixel_tiles.sh copies the tiles to the server.
set -eu
cd "$(dirname "$0")/.."
tag=pixel-tiles-2026-12c
name=pixel-tiles.tar
paths="art/detail/tiles-landmarks art/tsinghua/pixel art/yanyuan.png"

case "${1:-}" in
fetch)
  base="https://github.com/pkuinfo/isometric-pku/releases/download/$tag"
  tmp=$(mktemp -d)
  trap 'rm -rf "$tmp"' EXIT
  curl -fL -o "$tmp/$name" "$base/$name"
  curl -fL -o "$tmp/$name.sha256" "$base/$name.sha256"
  (cd "$tmp" && sed "s#  .*#  $name#" "$name.sha256" | sha256sum -c -)
  rm -rf art/detail/tiles-landmarks art/tsinghua/pixel
  tar -xf "$tmp/$name"
  ;;
pack)
  out=${2:-.cache/pixel-tiles}
  mkdir -p "$out"
  for p in $paths; do [ -e "$p" ] || { echo "missing $p (bake or fetch first)" >&2; exit 1; }; done
  # Reproducible: sorted names, fixed owner and mtime, so an unchanged bake packs to the same hash.
  tar --sort=name --owner=0 --group=0 --numeric-owner --mtime=2026-01-01 -cf "$out/$name" $paths
  (cd "$out" && sha256sum "$name" > "$name.sha256")
  echo "$out/$name: $(du -h "$out/$name" | cut -f1), sha256 $(cut -c1-16 "$out/$name.sha256")…"
  echo "upload: gh release create $tag $out/$name $out/$name.sha256 --repo pkuinfo/isometric-pku --title 'Pixel-map tiles $tag'"
  ;;
*)
  echo "usage: $0 fetch | pack [dir]" >&2
  exit 2
  ;;
esac
echo "PKU tiles: $(find art/detail/tiles-landmarks -name '*.webp' | wc -l), Tsinghua tiles: $(find art/tsinghua/pixel -name '*.webp' | wc -l)"
