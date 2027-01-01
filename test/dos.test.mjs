import test from 'node:test';
import assert from 'node:assert/strict';
for (const f of ['items', 'builds', 'rules', 'levels', 'about', 'areas', 'stats', 'power']) await import(`../data/bg3/${f}.js`);
for (const g of ['dos', 'dos2']) for (const f of ['skills', 'about', 'levels', 'items', 'builds', 'route', 'power']) await import(`../data/${g}/${f}.js`);
for (const f of ['core', 'power', 'power-bg3', 'dos', 'games']) await import(`../src/${f}.js`);
const G = GAMES.dos, P = Planner.create(G.engine), W = Power.create({ P, ...G.power }), S = [1, 2, 3];
const run = (...ids) => ({ members: ids.map(build => ({ build, level: 1, over: {} })), copies: {}, got: {}, missed: {} });
const tri = n => n * (n + 1) / 2;

test('every game entry is complete', () => {
  for (const [k, g] of Object.entries(GAMES)) {
    const p = Planner.create(g.engine);
    for (const b of p.builds) { assert.ok(g.look[b.id] && g.sources[b.source], `${k}: ${b.id}`); assert.equal(g.levels[b.id].length, g.cap, b.id); }
    for (const s of g.presets) { assert.ok(s.builds.length <= g.max); for (const b of s.builds) assert.ok(p.buildById[b], b); }
  }
});
test('D:OS gear exists, fits its slot and is available by then', () => {
  for (const b of P.builds) {
    for (const id of [...b.alts, ...b.setup]) assert.ok(P.items[id], `${b.id}: ${id}`);
    for (const s of S) for (const [slot, id] of Object.entries(b.variants[0].gear[s])) assert.ok(P.items[id] && P.fits(id, slot) && P.usable(id, s), `${b.id} ${s} ${slot} ${id}`);
  }
  for (const [id, x] of Object.entries(P.items)) assert.ok(G.areas[x.act].some(a => a[0] === x.area), `${id}: ${x.area}`);
});
test('level plans never spend more than the game gives', () => {
  const AB = [5, 6, 7, 8, 9, 11, 13, 15, 17, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46, 49], TAL = l => 2 + Math.floor((l + 1) / 4), SLOTS = [[0, 0, 0], [3, 0, 0], [5, 2, 0], [6, 3, 0], [6, 4, 1], [6, 4, 2]];
  for (const b of P.builds) for (let l = b.join || 1; l <= 20; l++) {
    const t = Dos.at(G.steps[b.id], l), has = x => +t.tal.includes(x), at = `${b.id} level ${l}`, notes = G.steps[b.id].slice(0, l).map(s => s.note).join(' ');
    const both = /both books/.test(notes), abil = both || /ability book/.test(notes);
    const spent = Object.values(t.attr).reduce((a, x) => a + x, 0) - 30, points = Object.entries(t.ab).reduce((a, [k, n]) => a + tri(k === 'Tenebrium' ? n - 1 : n), 0);
    assert.ok(spent <= 5 + Math.floor(l / 2) + has('Bigger and Better') + has('Know-It-All') + both, `${at}: attributes`);
    assert.ok(points <= AB[l - 1] + has('Lone Wolf') * (l - 1) + 2 * has('All Skilled Up') + 3 * abil, `${at}: abilities`);
    assert.ok(t.tal.length <= TAL(l) && t.tal.every(x => DOS_POWER.talents[x]), `${at}: talents`);
    assert.equal(new Set([...t.tal, ...t.learn]).size, t.tal.length + t.learn.length, `${at}: twice`);
    const n = {}; for (const x of t.learn) { const k = DOS_SKILLS[x]; assert.ok(k, x); (n[k.school] ||= [0, 0, 0])['NAM'.indexOf(k.tier)]++; }
    for (const [k, c] of Object.entries(n)) c.forEach((x, i) => assert.ok(x <= SLOTS[t.ab[k] || 0][i], `${at}: ${k} skills`));
  }
});
test('one-per-run gear clashes, crafted gear does not, and the fix clears it', () => {
  const r = run('dd-knight', 'dd-madora');
  assert.deepEqual(P.conflicts(r, 1).map(c => c.id), ['orc_armour']);
  const { run: n } = P.resolve(r); for (const s of S) assert.equal(P.conflicts(n, s).length, 0);
  for (const a of P.builds) for (const b of P.builds) { const { run: x } = P.resolve(run(a.id, b.id)); for (const s of S) assert.equal(P.conflicts(x, s).length, 0, `${a.id} + ${b.id}`); }
});
test('impossible parties are flagged', () => {
  const said = (...b) => P.warnings(run(...b)).filter(w => w.kind === 'party').map(w => w.text).join(' ');
  for (const p of G.presets) assert.equal(said(...p.builds), '', p.name);
  assert.match(said('dd-madora', 'jz-madora'), /Madora is in the party 2 times/);
  assert.match(said('dd-knight', 'dd-enchanter', 'jz-ranger'), /two Source Hunters/);
  assert.match(said('kv-warrior', 'cf-pyro-lone', 'dd-jahan'), /hold 2, not 3/);
});
test('jobs, route and sellers are filled in', () => {
  const j = Object.fromEntries(G.jobs(run('dd-knight', 'dd-madora', 'dd-enchanter', 'dd-jahan')).map(x => [x.name, x.who]));
  assert.deepEqual(j.Crafter, [3]); assert.deepEqual(j.Leader, [1]); assert.deepEqual(j.Trader, [0]);
  assert.equal(new Set(DOS_ROUTE.map(x => x.key)).size, DOS_ROUTE.length);
  assert.equal(DOS_ROUTE.filter(x => /Stones/.test(x.group)).length, 17);
  assert.equal(P.warnings(run('dd-knight')).filter(w => w.kind === 'story').length, DOS_ROUTE.length);
  for (const x of Object.keys(DOS_SOLD)) assert.ok(DOS_SKILLS[x], x);
  for (const s of S) for (const x of Object.keys(DOS_SKILLS)) assert.ok(G.seller(x, s), `${x} ${s}`);
});
test('D:OS power is finite, grows, and tops out at 100', () => {
  let top = 0;
  for (const b of P.builds) {
    const n = S.map(s => W.guideScore(b.id, s).all); assert.ok(n.every(Number.isFinite) && n[0] < n[1] && n[1] < n[2] && n[2] <= 100, `${b.id} ${n}`); top = Math.max(top, n[2]);
    for (let l = (b.join || 1) + 1; l <= 20; l++) assert.ok(W.levelPoints(b.id, l).every((x, i) => x >= W.levelPoints(b.id, l - 1)[i]), `${b.id} ${l}`);
  }
  assert.ok(top >= 95);
});
