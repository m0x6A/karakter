// Power estimate, the part every game shares. No DOM here. Scores are relative: 100 is the strongest guide loadout at top level.
(() => {
  const { STAGES } = Planner;
  const AXES = [['d', 'Damage'], ['c', 'Control'], ['s', 'Toughness']];

  // `model` knows the game: points for levels and for an outfit. `aim` is the level to reach by the end of each stage.
  function create({ P, model, aim }) {
    const cap = aim[2];
    const gm = {};
    const guide = build => gm[build] ||= new Set([...P.buildById[build].alts, ...P.buildById[build].variants.flatMap(v => STAGES.flatMap(s => Object.values(v.gear[s])))]);
    const { levelPoints, gearPoints, ready = () => true } = model({ P, guide });
    function raw(build, level, g) {
      const lv = levelPoints(build, level), gear = gearPoints(build, g, level);
      return lv.map((x, i) => Math.max(0, x + gear[i]));
    }
    const only = (g, stage) => Object.fromEntries(Object.entries(g).filter(([, id]) => P.usable(id, stage)));
    // The scale: the best guide loadout on each side at top level is 100.
    const top = [0, 0, 0]; let best = 1;
    const each = f => { for (const b of P.builds) for (const v of b.variants) f(raw(b.id, cap, only(v.gear[3], 3))); };
    each(p => p.forEach((x, i) => { top[i] = Math.max(top[i], x); }));
    // Overall leans on what a character is best at, so a specialist is not marked down for being one.
    const blend = p => { const [a, b, c] = p.map((x, i) => x / top[i]).sort((x, y) => y - x); return a * .5 + b * .3 + c * .2; };
    each(p => { best = Math.max(best === 1 ? 0 : best, blend(p)); });
    const round = x => Math.max(1, Math.min(100, Math.round(x * 100)));
    const score = p => ({ d: round(p[0] / top[0]), c: round(p[1] / top[1]), s: round(p[2] / top[2]), all: round(blend(p) / best) });
    const outfit = (build, stage, g) => score(raw(build, aim[stage - 1], only(g, stage)));
    const guideScore = (build, stage, variant) => { const vs = P.buildById[build].variants, v = vs.find(x => x.id === variant) || vs[0]; return score(raw(build, aim[stage - 1], only(v.gear[stage], stage))); };

    // Who really has what. Each item goes to as many people as there are copies, in party order.
    function loadouts(run, stage, now) {
      const left = {}, out = run.members.map(() => ({}));
      const take = (mi, slot, id) => {
        if (!id || out[mi][slot] || !P.usable(id, stage) || (now && !P.made.has(id) && !run.got?.[id]) || (now && !ready(id, run.members[mi].level))) return;
        const n = left[id] ??= P.copies(run, id); if (n < 1) return;
        if (slot === 'off' && P.twoHanded(out[mi].main)) return;
        if (slot === 'main' && out[mi].off && P.twoHanded(id)) return;
        left[id] = n - 1; out[mi][slot] = id;
      };
      for (let s = stage; s >= (now ? 1 : stage); s--) run.members.forEach((m, mi) => { const g = P.gear(m, s); for (const [slot] of P.slots) take(mi, slot, g[slot]); });
      return out;
    }
    const planned = (run, stage) => loadouts(run, stage).map((g, i) => score(raw(run.members[i].build, aim[stage - 1], g)));
    const now = (run, stage) => loadouts(run, stage, true).map((g, i) => score(raw(run.members[i].build, run.members[i].level, g)));
    const party = list => list.length ? Object.fromEntries(['all', 'd', 'c', 's'].map(k => [k, Math.round(list.reduce((a, x) => a + x[k], 0) / list.length)])) : null;

    // Unrounded overall, for comparing small differences.
    const fine = (build, level, g) => blend(raw(build, level, g)) / best * 100;
    // What finding each missing item is worth to the party today.
    function finds(run, stage, ids) {
      const total = r => loadouts(r, stage, true).reduce((a, g, i) => a + fine(r.members[i].build, r.members[i].level, g), 0), base = total(run);
      return Object.fromEntries(ids.map(id => [id, total({ ...run, got: { ...run.got, [id]: true } }) - base]));
    }
    // What putting an item in a slot changes, against what the plan has there now.
    function swaps(run, mi, stage, slot, ids) {
      const m = run.members[mi], g = only(P.gear(m, stage), stage), lv = aim[stage - 1], base = fine(m.build, lv, g);
      return Object.fromEntries(ids.map(id => {
        const n = { ...g, [slot]: id }; if (slot === 'main' && P.twoHanded(id)) delete n.off; if (slot === 'off' && P.twoHanded(n.main)) delete n.main;
        return [id, fine(m.build, lv, n) - base];
      }));
    }
    return { AXES, aim, outfit, guideScore, planned, now, party, finds, swaps, loadouts, levelPoints, raw, top };
  }
  globalThis.Power = { create };
})();
