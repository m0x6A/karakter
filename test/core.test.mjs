import test from 'node:test';
import assert from 'node:assert/strict';
import '../data/bg3/items.js'; import '../data/bg3/builds.js'; import '../data/bg3/rules.js'; import '../data/bg3/levels.js'; import '../data/bg3/areas.js'; import '../src/core.js'; import '../data/bg3/stats.js'; import '../data/bg3/power.js'; import '../src/power.js'; import '../src/power-bg3.js';
const { STAGES, SLOTS, create } = Planner;
const P = create({ items: BG3_ITEMS, builds: BG3_BUILDS, rules: BG3_RULES });
const run = (...ids) => ({ members: ids.map(x => { const [build, variant] = x.split(':'); return { build, variant, over: {} }; }), copies: {} });
const clean = r => STAGES.every(s => P.conflicts(r, s).length === 0) && P.forgeNeeds(r).total <= 2;

test('every item in every build exists and fits its slot', () => {
  for (const b of BG3_BUILDS) {
    assert.ok(BG3_SOURCES[b.source], b.id);
    for (const id of [...b.alts, ...b.setup]) assert.ok(BG3_ITEMS[id], `${b.id}: ${id}`);
    for (const v of b.variants) for (const s of STAGES) for (const [slot, id] of Object.entries(v.gear[s]))
      assert.ok(BG3_ITEMS[id] && P.fits(id, slot), `${b.id}/${v.id}/act ${s}/${slot}: ${id}`);
  }
});
test('finds a shared unique item, and copies clear it', () => {
  const r = run('me-battle-master:party', 'me-frost-giant:cold');
  const c = P.conflicts(r, 3).find(x => x.id === 'Amulet_of_Greater_Health');
  assert.deepEqual(c.uses.map(u => u.mi), [0, 1]);
  r.copies.Amulet_of_Greater_Health = 2;
  assert.ok(!P.conflicts(r, 3).some(x => x.id === 'Amulet_of_Greater_Health'));
});
test('items from later acts do not conflict early; spells never do', () => {
  const r = run('me-battle-master', 'me-frost-giant');
  assert.ok(!P.conflicts(r, 1).some(c => c.id === 'Cloak_of_Protection'));
  assert.ok(P.conflicts(r, 2).some(c => c.id === 'Cloak_of_Protection'));
  assert.ok(!P.conflicts(run('me-sorcadin:blade', 'mb-paladin'), 3).some(c => c.id === 'Shadow_Blade_(weapon)'));
});
test('two Dolor Amarus on one archer are fine, on two archers are not', () => {
  assert.equal(P.conflicts(run('me-stealth-archer'), 3).length, 0);
  assert.ok(P.conflicts(run('me-stealth-archer', 'me-stealth-archer'), 3).some(c => c.id === 'Dolor_Amarus'));
});
test('mithral limit spans the run', () => {
  const r = run('me-sorcadin:blade', 'me-tempest-sorcerer:lightning', 'gg-throwzerker');
  assert.ok(P.warnings(r).some(w => w.kind === 'forge'));
});
test('story rules follow the Dark Urge switch', () => {
  const r = run('me-stealth-archer');
  const has = () => P.warnings(r).some(w => w.items.includes('The_Deathstalker_Mantle'));
  assert.ok(has()); r.durge = true; assert.ok(!has());
});
test('auto-resolve clears every four-build party, never moves the first member off a legal item', () => {
  const ids = BG3_BUILDS.flatMap(b => b.variants.map(v => `${b.id}:${v.id}`)); let n = 0;
  for (let a = 0; a < ids.length; a++) for (let b = 0; b < ids.length; b += 2) for (let c = 1; c < ids.length; c += 5) {
    const r = run(ids[a], ids[b], ids[c], ids[(a + b + c) % ids.length]), before = JSON.stringify(r);
    const out = P.resolve(r); n++;
    assert.equal(JSON.stringify(r), before, 'input untouched');
    assert.ok(clean(out.run), r.members.map(m => m.build).join());
    if (!P.warnings({ ...r, members: [r.members[0]] }).some(w => w.kind === 'forge')) assert.ok(!out.changes.some(x => x.mi === 0));
    for (const ch of out.changes) if (ch.to) assert.ok(P.fits(ch.to, ch.slot) && P.usable(ch.to, ch.stage));
    assert.equal(P.resolve(out.run).changes.length, 0, 'stable');
    assert.ok(!P.warnings(out.run).some(w => w.kind === 'hands'));
  }
  assert.ok(n > 1000);
});
test('shopping list covers all worn items once', () => {
  const r = P.resolve(run('me-stealth-archer', 'me-sorcadin', 'me-ice-sorcerer', 'me-tb-monk')).run, l = P.shopping(r);
  assert.equal(new Set(l.map(x => x.id)).size, l.length);
  for (const s of STAGES) for (const id of P.uses(r, s).keys()) if (id !== 'Shadow_Blade_(weapon)') assert.ok(l.some(x => x.id === id));
});
test('every build has twelve level steps', () => {
  for (const b of BG3_BUILDS) { const l = BG3_LEVELS[b.id]; assert.equal(l?.length, 12, b.id); for (const x of l) assert.match(x, /^[^|]+\|[^|]+$/); }
});
test('a missed item is replaced in every act, and is never offered again', () => {
  const r = run('me-battle-master'); r.missed = { Periapt_of_Wound_Closure: true, Helm_of_Balduran: true };
  assert.ok(P.conflicts(r, 1).some(c => c.id === 'Periapt_of_Wound_Closure'));
  const out = P.resolve(r).run; assert.ok(clean(out));
  for (const s of STAGES) for (const id of P.uses(out, s).keys()) assert.ok(!r.missed[id], id);
});
test('swapping one missed item leaves other conflicts alone', () => {
  const r = run('me-battle-master', 'me-frost-giant'); r.missed = { Grymskull_Helm: true };
  const out = P.resolve(r, 'Grymskull_Helm'); assert.ok(out.changes.length && out.changes.every(c => c.from === 'Grymskull_Helm'));
  assert.ok(P.conflicts(out.run, 3).some(c => c.id === 'Amulet_of_Greater_Health'));
});
test('every located item falls in an area of its act', () => {
  const ids = BG3_BUILDS.flatMap(b => [...b.alts, ...b.setup, ...b.variants.flatMap(v => Object.values(v.gear).flatMap(Object.values))]);
  for (const s of [1, 2]) { const odd = ids.filter(id => P.item(id).act === s && !P.item(id).generic && !BG3_AREAS[s].some(([, ks]) => ks.some(k => P.item(id).where[0].includes(k)))); assert.deepEqual([...new Set(odd)], []); }
});

test('the gear arc accounts for every item once, in every act', () => {
  for (const b of BG3_BUILDS) for (const v of b.variants) P.arc({ build: b.id, variant: v.id, over: {} }).forEach((a, n) => {
    const now = P.gear({ build: b.id, variant: v.id, over: {} }, a.stage), shown = [...a.change, ...a.upgrade, ...a.keep];
    assert.deepEqual(shown.map(x => x.id).sort(), Object.values(now).filter(id => P.usable(id, a.stage)).sort(), `${b.id} ${a.stage}`);
    if (!n) assert.ok(!a.keep.length && !a.drop.length && a.change.every(x => !x.from));
    for (const x of a.change) assert.ok(x.until >= a.stage && x.until <= 3);
  });
});
test('the arc shows a swap, what it replaces and how long gear lasts', () => {
  const [one, two, three] = P.arc({ build: 'ty-fire-sorlock', over: {} });
  assert.equal(one.change.find(x => x.slot === 'boots').until, 3);
  assert.equal(one.change.find(x => x.slot === 'head').until, 1);
  assert.deepEqual(two.change.map(x => [x.from, x.id]), [['The_Shadespell_Circlet', 'Hat_of_Fire_Acuity'], ['Bow_of_Awareness', 'Darkfire_Shortbow']]);
  assert.ok(three.change.some(x => x.id === 'Markoheshkir' && x.from === 'The_Spellsparkler'));
});

const W = Power.create({ P, aim: BG3_POWER.aim, model: Bg3Power({ stats: BG3_STATS, levels: BG3_LEVELS, cfg: BG3_POWER }) });
test('every guide loadout has a valid power that grows each act', () => {
  let top = 0;
  for (const b of BG3_BUILDS) for (const v of b.variants) {
    const s = STAGES.map(x => W.guideScore(b.id, x, v.id));
    for (const x of s) for (const k of ['all', 'd', 'c', 's']) assert.ok(Number.isInteger(x[k]) && x[k] >= 1 && x[k] <= 100, b.id);
    assert.ok(s[0].all < s[1].all && s[1].all < s[2].all, b.id); top = Math.max(top, s[2].all);
    for (let l = 2; l <= 12; l++) if (!/^Respec/.test(BG3_LEVELS[b.id][l - 1])) W.levelPoints(b.id, l).forEach((x, i) => assert.ok(x >= W.levelPoints(b.id, l - 1)[i], `${b.id} level ${l}`));
  }
  assert.equal(top, 100);
});
test('power now rises with levels and finds, and matches the plan once both are done', () => {
  const r = P.resolve(run('me-stealth-archer', 'me-sorcadin', 'me-ice-sorcerer', 'me-tb-monk')).run; r.got = {}; r.members.forEach(m => { m.level = 1; });
  const a = W.party(W.now(r, 1)).all; r.members.forEach(m => { m.level = 6; }); const b = W.party(W.now(r, 1)).all; assert.ok(b > a);
  const ids = [...P.uses(r, 1).keys()], w = W.finds(r, 1, ids); assert.ok(Object.values(w).some(x => x > 1));
  for (const id of ids) r.got[id] = true; assert.deepEqual(W.now(r, 1), W.planned(r, 1));
});
test('a contested item counts for one person only', () => {
  const r = run('me-battle-master:party', 'me-frost-giant:cold'), L = W.loadouts(r, 3);
  assert.equal(L.filter(g => g.amulet === 'Amulet_of_Greater_Health').length, 1);
  assert.ok(L[0].amulet === 'Amulet_of_Greater_Health');
});
test('swaps favour gear the build can use', () => {
  const r = run('me-ice-sorcerer', 'me-tb-monk', 'gg-throwzerker', 'me-battle-master'), d = (i, k, ...ids) => ids.map(x => W.swaps(r, i, 3, k, ids)[x]);
  let [a, b] = d(0, 'head', 'Hood_of_the_Weave', 'Horns_of_the_Berserker'); assert.ok(a > b);
  [a, b] = d(1, 'gloves', 'Gloves_of_Soul_Catching', 'Gloves_of_Archery'); assert.ok(a > b);
  [a, b] = d(2, 'main', 'Nyrulna', "Balduran's_Giantslayer"); assert.ok(a > b);
  [a, b] = d(3, 'chest', 'Helldusk_Armour', 'Potent_Robe'); assert.ok(a > b);
});
