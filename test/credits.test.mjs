import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
// Load the app's scripts in page order, minus the interface itself.
for (const [, f] of fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').matchAll(/<script src="([^"]+)"/g)) if (!/app\.js$|^http/.test(f)) await import('../' + f);

test('every build names an author and links to their guide', () => {
  for (const [k, G] of Object.entries(GAMES)) {
    for (const b of G.engine.builds) { const s = G.sources[b.source]; assert.ok(s?.by && s.name, `${k} ${b.id}`); assert.match(b.url || s.url, /^https:\/\//, b.id); }
    for (const id of Object.keys(G.sources)) assert.ok(G.engine.builds.some(b => b.source === id), `${id} is credited but unused`);
  }
});
test('original authors are named for builds a guide took from someone else', () => {
  const all = Object.values(GAMES).flatMap(G => G.engine.builds), byId = new Map(all.map(b => [b.id, b]));
  for (const [id, who] of Object.entries(CREDITS.origin)) { assert.ok(byId.has(id), id); assert.ok(CREDITS.bg3.some(c => c[0] === who), who); }
  for (const id of CREDITS.community) assert.ok(byId.has(id) && !CREDITS.origin[id], id);
  for (const b of all) if (b.source === 'mindbreakers') assert.ok(CREDITS.origin[b.id], b.id);
});
test('credits are complete lines with safe links', () => {
  for (const k of [...Object.keys(GAMES), 'app']) for (const [who, what, url] of CREDITS[k]) { assert.ok(who && what); if (url) assert.match(url, /^https:\/\//); }
});
