#!/bin/sh
# Copy the pixel map's baked tiles (not in git, see tools/pixel_tiles.sh) to the live site.
#
#   tools/deploy_pixel_tiles.sh [--dry-run] [--force]
#
# The server checkout /srv/isometric-pku on `ssh rainyun` follows origin/main every 10 minutes
# (git fetch --depth 1; git reset --hard origin/main; git clean -qfd). The tiles are ignored files
# there, which `git clean -fd` (no -x) keeps. Run this only after the server has pulled the commit
# that stopped tracking them: until then they are tracked files, and the reset to that commit would
# delete whatever was copied. The script checks this and refuses otherwise (--force skips the check).
set -eu
cd "$(dirname "$0")/.."
host=rainyun
dest=/srv/isometric-pku
dry=; force=
for a in "$@"; do
  case "$a" in
  --dry-run|-n) dry=1 ;;
  --force) force=1 ;;
  *) echo "usage: $0 [--dry-run] [--force]" >&2; exit 2 ;;
  esac
done

for p in art/detail/tiles-landmarks art/tsinghua/pixel art/yanyuan.png; do
  [ -e "$p" ] || { echo "missing $p: bake or run tools/pixel_tiles.sh fetch first" >&2; exit 1; }
done

echo "server checkout: $(ssh "$host" "git -C $dest log -1 --oneline")"
if [ -z "$force" ] && ! ssh "$host" "cd $dest && git check-ignore -q art/detail/tiles-landmarks/1/0_0.webp && git check-ignore -q art/tsinghua/pixel/1/0_0.webp && git check-ignore -q art/yanyuan.png"; then
  echo "the server's checkout still tracks the tiles; wait for its update timer to pull the commit that ignores them" >&2
  exit 1
fi

# Tile folders are mirrored (--delete drops tiles no longer baked); the downloadable map is one file.
opts="-rlt --chmod=D755,F644 --info=stats1"
[ -n "$dry" ] && opts="$opts --dry-run --itemize-changes"
run() { echo "+ $*"; "$@"; }
run rsync $opts --delete art/detail/tiles-landmarks/ "$host:$dest/art/detail/tiles-landmarks/"
run rsync $opts --delete art/tsinghua/pixel/ "$host:$dest/art/tsinghua/pixel/"
run rsync $opts art/yanyuan.png "$host:$dest/art/yanyuan.png"
[ -n "$dry" ] && echo "dry run: nothing copied" || echo "deployed; check https://map.pkuharness.com/ in 等距模式"
