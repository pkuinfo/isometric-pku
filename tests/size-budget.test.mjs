import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { stat } from 'node:fs/promises';
import { test } from 'node:test';

// A fresh clone (pack + working tree) must stay under 1.6 GB; the tracked tree is
// the part that grows, so cap it here. Raise the budget only after pruning elsewhere.
const MiB = 1024 * 1024;
const TREE_BUDGET = 830 * MiB;
const FILE_LIMIT = 40 * MiB;

const root = new URL('../', import.meta.url);
let names = null;
try {
  names = execFileSync('git', ['ls-files', '-z'], { cwd: root, maxBuffer: 256 * MiB }).toString().split('\0').filter(Boolean);
} catch { /* not a git checkout (e.g. a source tarball) */ }

const sizes = [];
if (names) {
  for (const name of names) {
    try { sizes.push({ name, size: (await stat(new URL(name, root))).size }); }
    catch (error) { if (error.code !== 'ENOENT') throw error; } // deleted but not yet staged
  }
}
const top = list => list.slice(0, 15).map(f => `  ${(f.size / MiB).toFixed(2).padStart(8)} MiB  ${f.name}`).join('\n');
const largest = [...sizes].sort((a, b) => b.size - a.size);

test('tracked tree stays within the repository size budget', { skip: !names && 'not a git checkout' }, () => {
  const total = sizes.reduce((sum, f) => sum + f.size, 0);
  assert.ok(total <= TREE_BUDGET,
    `tracked tree is ${(total / MiB).toFixed(1)} MiB, budget ${TREE_BUDGET / MiB} MiB. Largest files:\n${top(largest)}`);
});

test('no single tracked file exceeds 40 MiB', { skip: !names && 'not a git checkout' }, () => {
  const big = largest.filter(f => f.size > FILE_LIMIT);
  assert.deepEqual(big, [], `files over ${FILE_LIMIT / MiB} MiB:\n${top(big)}`);
});
