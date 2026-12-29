import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { stamp } from '../tools/stamp.mjs';
const root = new URL('../', import.meta.url);
test('sw.js carries the current version (run: node tools/stamp.mjs)', () => { const { now, want } = stamp(); assert.equal(now, want); });
test('the install manifest points at real icons and stays inside its folder', () => {
  const m = JSON.parse(readFileSync(new URL('manifest.webmanifest', root)));
  assert.equal(m.start_url, './'); assert.equal(m.display, 'standalone');
  for (const i of m.icons) assert.ok(existsSync(new URL(i.src, root)), i.src);
});
