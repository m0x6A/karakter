import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
// Load the app's own scripts in page order, without the app itself.
for (const [, f] of fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8').matchAll(/<script src="([^"]+)"/g)) if (!/app\.js$|^http/.test(f)) await import('../' + f);

test('every Divinity skill has one description, and none is left over', () => {
  for (const [k, about, skills] of [['dos', DOS_ABOUT, DOS_SKILLS], ['dos2', DOS2_ABOUT, DOS2_SKILLS]]) {
    assert.deepEqual(Object.keys(about).sort(), Object.keys(skills).sort());
    for (const n of Object.keys(skills)) assert.deepEqual(GAMES[k].explain(n), [[n, about[n]]]);
  }
});
test('every Baldur’s Gate description is used by a level plan', () => {
  const used = new Set(Object.values(BG3_LEVELS).flat().flatMap(x => GAMES.bg3.explain(x.split('|')[1]).map(y => y[0])));
  assert.deepEqual(Object.keys(BG3_ABOUT).map(k => k.split('|')[0]).filter(k => !used.has(k)), []);
});
test('a longer name is not mistaken for a shorter one', () => {
  const names = t => GAMES.bg3.explain(t).map(x => x[0]);
  assert.deepEqual(names('Banishing Smite, Healing Word; Patient Defence'), ['Banishing Smite', 'Healing Word', 'Patient Defence']);
  assert.deepEqual(names('Extended and Twinned Spell'), ['Extended Spell', 'Twinned Spell']);
  assert.deepEqual(names('Feat: +2 Charisma'), []);
});
test('skills to train belong to a real build', () => {
  for (const id of Object.keys(BG3_PROF)) assert.ok(BG3_BUILDS.some(b => b.id === id), id);
});
