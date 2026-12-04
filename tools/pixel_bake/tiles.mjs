import {readFile} from 'node:fs/promises';

// The published tile lists: PKU in art/detail/tiles.js (index = 128·ty + tx), Tsinghua in
// art/tsinghua/pixel.js ("tx_ty"). Both share the pixel map's level-1 frame (map px).
export async function tilesFor(root, campus) {
  const levels = new Map();
  if (campus === 'pku') {
    const text = await readFile(root + 'art/detail/tiles.js', 'utf8');
    const tiles = JSON.parse(text.slice(text.indexOf('PKU_TILES=') + 10).trim().replace(/;$/, ''));
    for (const [l, list] of Object.entries(tiles)) levels.set(Number(l), list.map(i => [i % 128, Math.floor(i / 128)]));
  } else {
    const text = await readFile(root + 'art/tsinghua/pixel.js', 'utf8');
    const {tiles} = JSON.parse(text.slice(text.indexOf('=') + 1).trim().replace(/;$/, ''));
    for (const [l, list] of Object.entries(tiles)) levels.set(Number(l), list.map(s => s.split('_').map(Number)));
  }
  return levels;
}
