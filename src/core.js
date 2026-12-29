// Planning engine. No DOM here, so it can be tested with `node --test`.
(() => {
  const STAGES = [1, 2, 3];
  const SLOTS = [
    ['head', 'Head'], ['cloak', 'Cloak'], ['chest', 'Chest'], ['gloves', 'Gloves'], ['boots', 'Boots'],
    ['amulet', 'Amulet'], ['ring1', 'Ring 1'], ['ring2', 'Ring 2'], ['main', 'Main hand'], ['off', 'Off hand'],
    ['ranged', 'Ranged'], ['ranged2', 'Ranged off hand'],
  ];
  const TWO_HANDED = new Set(['Greatswords', 'Greataxes', 'Glaives', 'Halberds', 'Pikes', 'Mauls', 'Greatclubs']);
  const FORGE_LIMIT = 2; // two mithral ores per run

  // Everything a game can change has a Baldur's Gate 3 default: `newestFirst` for games where old loot falls behind, `slots`, which items are forged, which are made on the spot, extra party checks.
  function create({ items, builds, rules = [], slots = SLOTS, stageNames = ['Act 1', 'Act 2', 'Act 3'], bows = ['Hand Crossbows'], twoHandedKinds = TWO_HANDED, isForged = id => id.startsWith('Adamantine_'), made = new Set(['Shadow_Blade_(weapon)']), newestFirst = false, partyChecks = () => [] }) {
    const buildById = Object.fromEntries(builds.map(b => [b.id, b]));
    const item = id => items[id];
    const usable = (id, stage) => !item(id).act || item(id).act <= stage;
    const forged = isForged;
    const twoHanded = id => !!id && twoHandedKinds.has(item(id).kind);
    const copies = (run, id) => run.missed?.[id] ? 0 : run.copies?.[id] ?? (item(id).generic ? Infinity : forged(id) ? FORGE_LIMIT : item(id).copies ?? 1);
    const fits = (id, slot) => {
      const s = item(id).slot;
      if (slot === 'ring1' || slot === 'ring2') return s === 'ring';
      if (slot === 'main') return s === 'melee';
      if (slot === 'off') return s === 'offhand' || (s === 'melee' && !twoHanded(id));
      if (slot === 'ranged2') return s === 'ranged' && bows.includes(item(id).kind);
      return s === slot;
    };
    const variantOf = m => {
      const vs = buildById[m.build].variants;
      return vs.find(v => v.id === m.variant) || vs[0];
    };
    const planned = (m, stage) => variantOf(m).gear[stage] || {};
    function gear(m, stage) {
      const out = { ...planned(m, stage) };
      for (const [slot, id] of Object.entries(m.over?.[stage] || {})) {
        if (id && items[id]) out[slot] = id; else delete out[slot];
      }
      return out;
    }

    function uses(run, stage) {
      const map = new Map();
      run.members.forEach((m, mi) => {
        for (const [slot, id] of Object.entries(gear(m, stage))) {
          if (!usable(id, stage)) continue;
          if (!map.has(id)) map.set(id, []);
          map.get(id).push({ mi, slot });
        }
      });
      return map;
    }
    const conflicts = (run, stage) =>
      [...uses(run, stage)].filter(([id, u]) => u.length > copies(run, id))
        .map(([id, u]) => ({ stage, id, uses: u, copies: copies(run, id) }));

    // Most copies of each forged item worn at once, over the whole run.
    function forgeNeeds(run) {
      const need = {};
      for (const s of STAGES) for (const [id, u] of uses(run, s)) if (forged(id)) need[id] = Math.max(need[id] || 0, u.length);
      return { need, total: Object.values(need).reduce((a, b) => a + b, 0), limit: FORGE_LIMIT };
    }

    function warnings(run) {
      const out = [];
      const f = forgeNeeds(run);
      if (f.total > f.limit) out.push({ kind: 'forge', items: Object.keys(f.need), text: `The plan needs ${f.total} forged items, but a run has only ${f.limit} mithral ores.` });
      const worn = new Set(STAGES.flatMap(s => [...uses(run, s).keys()]));
      for (const r of rules) {
        const hit = (r.items || []).filter(id => worn.has(id));
        if ((hit.length || r.title) && (!r.when || r.when(run))) out.push({ kind: 'story', key: r.key, act: r.act, items: hit, title: r.title, group: r.group, level: r.level, text: r.text });
      }
      run.members.forEach((m, mi) => {
        const bad = STAGES.filter(s => { const g = gear(m, s); return twoHanded(g.main) && usable(g.main, s) && g.off && usable(g.off, s); });
        if (bad.length) out.push({ kind: 'hands', mi, items: [gear(m, bad[0]).main], text: `A two-handed main weapon and an off-hand item are both set in ${bad.map(s => stageNames[s - 1]).join(', ')}.` });
      });
      return [...out, ...partyChecks(run, buildById)];
    }

    // Party order is priority: earlier members keep contested items.
    function resolve(run, only) { // `only`: swap just this item, leave other conflicts alone
      const next = structuredClone(run);
      const changes = [], forgedCount = {};
      const ore = () => FORGE_LIMIT - Object.values(forgedCount).reduce((a, b) => a + b, 0);
      // Reserve mithral in party order across all acts, so a later member cannot spend it in Act 1.
      next.members.forEach((_, mi) => {
        const { need } = forgeNeeds({ ...next, members: next.members.slice(0, mi + 1) });
        for (const [id, n] of Object.entries(need)) if (!next.missed?.[id]) while ((forgedCount[id] || 0) < n && ore() > 0) forgedCount[id] = (forgedCount[id] || 0) + 1;
      });
      for (const stage of STAGES) {
        const used = {}, forgedNow = {};
        const wanted = new Set(uses(next, stage).keys());
        const room = id => {
          if ((used[id] || 0) >= copies(next, id)) return false;
          if (!forged(id) || (forgedNow[id] || 0) < (forgedCount[id] || 0)) return true;
          return ore() > 0;
        };
        const take = id => {
          used[id] = (used[id] || 0) + 1;
          if (forged(id)) { forgedNow[id] = (forgedNow[id] || 0) + 1; forgedCount[id] = Math.max(forgedCount[id] || 0, forgedNow[id]); }
        };
        next.members.forEach((m, mi) => {
          const b = buildById[m.build], g = gear(m, stage);
          for (const [slot] of slots) {
            const id = g[slot];
            if (!id || !usable(id, stage)) continue;
            if (room(id) || (only && id !== only)) { take(id); continue; }
            const pool = [
              ...STAGES.filter(s => s < stage).reverse().map(s => gear(m, s)[slot]),
              ...b.alts,
              ...b.variants.flatMap(v => STAGES.filter(s => s <= stage).reverse().map(s => v.gear[s]?.[slot])),
            ].filter((c, i, a) => c && a.indexOf(c) === i && c !== id && fits(c, slot) && usable(c, stage) && room(c)
              && !Object.values(g).includes(c) && !(slot === 'main' && g.off && twoHanded(c))
              && !(slot === 'off' && (twoHanded(g.main) || item(c).slot !== 'offhand')));
            if (newestFirst) pool.sort((x, y) => (item(y).act || 0) - (item(x).act || 0));
            const pick = pool.find(c => !wanted.has(c)) || pool[0] || null;
            ((m.over ||= {})[stage] ||= {})[slot] = pick;
            if (pick) { g[slot] = pick; take(pick); } else delete g[slot];
            changes.push({ mi, stage, slot, from: id, to: pick });
          }
        });
      }
      return { run: next, changes };
    }

    // One character's gear as a story: what is new in each stage, what it replaces, and how long it stays.
    // Same name, newer version (random loot in the Divinity games) counts as an upgrade, not a change.
    function arc(m) {
      const at = STAGES.map(s => Object.fromEntries(Object.entries(gear(m, s)).filter(([, id]) => usable(id, s))));
      return STAGES.map((stage, n) => {
        const now = at[n], prev = at[n - 1] || {}, left = Object.values(now), out = { stage, change: [], upgrade: [], keep: [], drop: [] };
        const stays = id => { const i = left.indexOf(id); if (i < 0) return false; left.splice(i, 1); return true; };
        const gone = Object.fromEntries(Object.entries(prev).filter(([, id]) => !stays(id)));
        const had = Object.values(prev);
        for (const [slot] of slots) {
          const id = now[slot], old = gone[slot]; if (!id) { if (old) out.drop.push({ slot, id: old }); continue; }
          const i = had.indexOf(id); if (i >= 0) { had.splice(i, 1); out.keep.push({ slot, id }); if (old) out.drop.push({ slot, id: old }); continue; }
          let last = stage; while (last < 3 && Object.values(at[last]).some(x => item(x).name === item(id).name)) last++;
          const row = { slot, id, from: old || null, until: last };
          (old && item(old).name === item(id).name ? out.upgrade : out.change).push(row);
        }
        return out;
      });
    }

    // Every item the party wears, who holds it in each act, and any act where it changes hands.
    function shopping(run) {
      const map = new Map();
      for (const s of STAGES) for (const [id, u] of uses(run, s)) {
        if (made.has(id)) continue;
        if (!map.has(id)) map.set(id, { id, act: item(id).act, needed: s, holders: {} });
        map.get(id).holders[s] = [...new Set(u.map(x => x.mi))];
      }
      for (const m of run.members) for (const id of buildById[m.build].setup) {
        if (!map.has(id)) map.set(id, { id, act: item(id).act, needed: item(id).act || 1, holders: {} });
        map.get(id).shared = true;
      }
      return [...map.values()].sort((a, b) => (a.act || 9) - (b.act || 9) || (item(a.id).where[0] || '').localeCompare(item(b.id).where[0] || ''));
    }
    return { slots, made, item, items, builds, buildById, usable, copies, fits, variantOf, planned, gear, uses, conflicts, forgeNeeds, warnings, resolve, shopping, arc, twoHanded, forged };
  }
  globalThis.Planner = { create, STAGES, SLOTS, FORGE_LIMIT };
})();
