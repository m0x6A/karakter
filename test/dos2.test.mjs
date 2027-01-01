import test from 'node:test';
import assert from 'node:assert/strict';
for (const f of ['items', 'builds', 'rules', 'levels', 'about', 'areas', 'stats', 'power']) await import(`../data/bg3/${f}.js`);
for (const g of ['dos', 'dos2']) for (const f of ['skills', 'about', 'levels', 'items', 'builds', 'route', 'power']) await import(`../data/${g}/${f}.js`);
for (const f of ['core', 'power', 'power-bg3', 'dos', 'games']) await import(`../src/${f}.js`);
const G = GAMES.dos2, P = Planner.create(G.engine), W = Power.create({ P, ...G.power }), S = [1, 2, 3];
const run = (...ids) => ({ members: ids.map(build => ({ build, level: 1, over: {} })), copies: {}, got: {}, missed: {} });

test('DOS2 gear exists, fits its slot, and has an area', () => {
  for (const b of P.builds) {
    for (const id of b.alts) assert.ok(P.items[id], `${b.id}: ${id}`);
    for (const s of S) for (const [slot, id] of Object.entries(b.variants[0].gear[s])) assert.ok(P.items[id] && P.fits(id, slot) && P.usable(id, s), `${b.id} ${s} ${slot} ${id}`);
  }
  for (const [id, x] of Object.entries(P.items)) assert.ok(G.areas[x.act].some(a => a[0] === x.area), `${id}: ${x.area}`);
});
test('DOS2 plans spend exactly what the game gives, and skills have their schools', () => {
  for (const b of P.builds) for (let l = 1; l <= 21; l++) {
    const t = Dos.at(G.steps[b.id], l, DOS2_POWER.start), has = x => +t.tal.includes(x), at = `${b.id} level ${l}`;
    const attr = Object.values(t.attr).reduce((a, x) => a + x, 0) - 60, ab = Object.values(t.ab).reduce((a, x) => a + x, 0);
    const poly = t.ab.Polymorph || 0, two = has('Lone Wolf') ? 2 : 1; // Lone Wolf doubles every point; the plans list Polymorph as points spent
    assert.equal(attr, two * (3 + 2 * (l - 1) + poly + 2 * has('Bigger and Better') + 3 * has('Mnemonic')), `${at}: attributes`);
    assert.equal((ab - poly) / two + poly, 2 + (l - 1) + has('All Skilled Up'), `${at}: abilities`);
    assert.equal(t.tal.length, 1 + (l >= 3) + (l >= 8) + (l >= 13) + (l >= 18), `${at}: talents`);
    assert.ok(t.tal.every(x => DOS2_POWER.talents[x]) && Math.max(...Object.values(t.attr)) <= 40 && Math.max(...Object.values(t.ab)) <= 10, at);
    assert.equal(new Set(t.learn).size, t.learn.length, `${at}: twice`);
    for (const x of t.learn) { const k = DOS2_SKILLS[x]; assert.ok(k, x); for (const s of [k.school, k.also].filter(Boolean)) assert.ok((t.ab[s] || 0) >= (k.source ? 2 : 1), `${at}: ${x} needs ${s}`); }
  }
});
test('shared Arx gear clashes, and the fix clears every pair', () => {
  const ids = P.conflicts(run('ls-archer', 'ls-rogue'), 3).map(c => c.id);
  for (const x of ['vo_charlen', 'nazad', 'last_one', 'ruaney_legs']) assert.ok(ids.includes(x), x);
  assert.ok(P.conflicts(run('ls-necro', 'ls-wizard'), 1).some(c => c.id === 'ring_int'));
  for (const a of P.builds) for (const b of P.builds) { const { run: x, changes } = P.resolve(run(a.id, b.id)); for (const s of S) assert.equal(P.conflicts(x, s).length, 0, `${a.id} + ${b.id}`); if (a !== b) assert.ok(changes.every(c => c.to), `${a.id} + ${b.id}: ${JSON.stringify(changes.filter(c => !c.to))}`); }
});
test('Lone Wolf builds warn in a party of three', () => {
  const w = (...ids) => P.warnings(run(...ids)).filter(x => x.kind === 'party').length;
  assert.equal(w('ls-godking', 'ls-shadow'), 0); assert.equal(w('ls-godking', 'ls-shadow', 'sb-healer'), 1); assert.equal(w('sb-tank', 'sb-healer', 'ls-archer', 'ls-elemental'), 0);
});
test('DOS2 route, sellers and jobs are filled in', () => {
  assert.equal(new Set(DOS2_ROUTE.map(x => x.key)).size, DOS2_ROUTE.length);
  for (const s of S) for (const x of Object.keys(DOS2_SKILLS)) assert.ok(G.seller(x, s), `${x} ${s}`);
  const j = Object.fromEntries(G.jobs(run('ls-knight', 'ls-conjurer')).map(x => [x.name, x.who]));
  assert.deepEqual(j.Trader, [1]); assert.deepEqual(j['Physical damage'], [0]); assert.deepEqual(j.Talker, []);
});
test('DOS2 power is finite, grows, and tops out at 100', () => {
  const all = P.builds.map(b => { const n = S.map(s => W.guideScore(b.id, s).all); assert.ok(n.every(Number.isFinite) && n[0] < n[1] && n[1] < n[2] && n[2] <= 100, `${b.id} ${n}`); return n[2]; });
  assert.ok(Math.max(...all) >= 90 && Math.min(...all) >= 50, String(all));
});
