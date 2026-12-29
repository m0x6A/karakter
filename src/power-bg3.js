// How Baldur's Gate 3 turns levels and gear into points. The shared part of the estimate is in power.js.
(() => {
  const THROWN = new Set(['Spears', 'Tridents', 'Javelins', 'Handaxes', 'Daggers', 'Light Hammers']);
  globalThis.Bg3Power = ({ stats, levels, cfg }) => ({ P, guide }) => {
    const st = id => stats[id] || {};
    const memo = new Map();
    // Points from level-ups alone.
    function levelPoints(build, level) {
      const key = build + level; if (memo.has(key)) return memo.get(key);
      const p = [0, 0, 0], add = (v, k = 1) => v.forEach((x, i) => { p[i] += x * k; });
      let cls = {}, feats = [];
      levels[build].slice(0, level).forEach((step, i) => {
        const [a, b] = step.split('|'), f = b.match(/Feat: (.*)/)?.[1];
        if (a === 'Respec') { cls = { ...cfg.respec[build][i + 1] }; if (f) feats = []; }
        else { const [, c, n] = a.match(/^(\w+) (\d+)$/); cls[c] = Math.max(cls[c] || 0, +n); }
        if (f) feats.push(f);
      });
      let attack = false;
      const casters = Object.keys(cls).filter(c => cfg.casters.includes(c)).sort((x, y) => cls[y] - cls[x]);
      const main = Object.keys(cls).sort((x, y) => cls[y] - cls[x])[0];
      for (const [c, n] of Object.entries(cls)) {
        const isC = cfg.casters.includes(c), t = cfg.classes[isC ? 'caster' : c];
        for (let l = 1; l <= n; l++) {
          if (t[l] === 'EA') attack = true;
          else if (t[l]) add(t[l], isC ? (c === casters[0] ? 1 : .5) : l === 1 && c !== main ? .5 : 1);
        }
      }
      if (attack) add(cfg.extraAttack);
      for (const f of feats) add(cfg.feats.find(([re]) => re.test(f))[1]);
      for (const [l, v] of Object.entries(cfg.builds[build].extra)) if (level >= l) add(v);
      add(cfg.perLevel, level);
      memo.set(key, p); return p;
    }
    // Armour class is worked out for the whole outfit, because armour, Dexterity and class defence do not simply add up.
    function armour(build, g) {
      const t = cfg.builds[build]; if (t.beast) return 14;
      const c = g.chest && st(g.chest), dex = c?.dex2 ? Math.min(5, t.dex + 1) : t.dex, bare = 10 + dex;
      const own = !c || !c.ty ? Math.max(bare, (t.un || 0) + dex - t.dex) : 0;
      const ok = !c?.ty || c.ac >= 21 || 'lmh'.indexOf(c.ty) <= 'lmh'.indexOf(t.prof || '-');
      let ac = c?.ty ? (ok ? c.ac + Math.min(dex, c.cap) : bare) : own;
      const sh = g.off && P.item(g.off).slot === 'offhand' && t.sh ? st(g.off).ac || 0 : 0;
      return ac + sh;
    }
    function itemPoints(build, slot, id, g) {
      const t = cfg.builds[build], f = st(id), n = k => f[k] || 0;
      const w = t.w || 0, r = t.r || 0, u = t.u || 0, th = t.t || 0, b = t.b || 0, v = t.v || 0, hit = Math.max(w, r, u, th);
      const weapon = P.item(id).slot === 'melee' || P.item(id).slot === 'ranged';
      if (f.ty && f.ac < 21 && 'lmh'.indexOf(f.ty) > 'lmh'.indexOf(t.prof || '-')) return [0, 0, 0]; // cannot wear it properly
      if (P.item(id).slot === 'offhand' && !t.sh) return [0, 0, 0];
      let d = 0, c = 0, s = 0, use = hit; const fly = th && (THROWN.has(P.item(id).kind) || /return/i.test(P.item(id).fx)) ? th : 0;
      if (weapon) { // its own numbers count only when it is the weapon that strikes
        use = slot === 'main' ? Math.max(w, fly) : slot === 'off' ? Math.max(w, fly) * .4 : slot === 'ranged2' ? r * .4 : r;
        if (t.beast) use = 0;
        d += use * (n('dm') + n('en') * 1.8 + (n('wd') + (slot === 'main' && fly ? n('td') : 0)) * 1.4);
        d += (n('crit') * 3 + n('vul') * 9) * (slot === 'main' || slot === 'ranged' ? hit : hit * .5) + n('adv') * 6 * use;
      } else {
        d += n('wd') * 1.4 * Math.max(w, r, th * .8) + n('ud') * 1.4 * u + n('td') * 1.6 * th;
        d += (n('crit') * 3 + n('vul') * 9 + n('adv') * 7) * (hit || (t.beast ? .5 : b * .7));
      }
      d += n('cd') * .35 * hit + n('en2') * 1.6 * (hit || (t.beast ? .6 : 0)) + n('sd') * 1.3 * Math.max(b, th || w ? 0 : v * .3);
      d += n('dc') * 1.2 * v + n('sa') * 2 * b + n('hst') * 3;
      c += n('dc') * 3.5 * v + n('acu') * 9 * Math.min(1, v * 1.3) * (hit ? 1 : .3) + n('rev') * 3 + n('cc') * 1.6 + n('init') * .7 + n('hst') * 2 + n('mob');
      d += n('init') * .5;
      s += n('acb') * 2 + n('sv') * 2 + n('nc') * 3.5 + n('dr') * 2.5 + n('res') * 1.5 + n('hp') * 1.5 + n('mob') * 1.5 + n('init') * .4;
      const orb = n('orb') * (t.rad || .15); s += orb * 6; c += orb * 2;
      const lc = n('lc') * Math.max(b, u, .3); d += lc * 2.5;
      const spell = n('sp') * (v || b ? 1 : .6); d += spell * .7; c += spell * .7;
      const slots = n('slot') * Math.max(v, b, u * .8, .2); d += slots * 2.5; c += slots * 2.5;
      if (n('con')) s += 9; if (n('con2')) s += 2.5;
      if (n('str')) d += (f.str > 20 ? 4 : 3) * Math.max(w, u, th, r * .5);
      if (n('str2')) d += 2 * Math.max(w, u, th);
      if (n('cha2') || n('int2') || n('wis2')) { const k = Math.max(v, b); d += 2.5 * k; c += 2.5 * k; }
      if (n('dex') && t.dex < 4) s += 2;
      // Its effect is real but has no number: credit the side this build leans on.
      if (n('ot')) { if (hit >= v) d += 1.5; else c += 1.5; s += .8; }
      // The guide's author chose it for this build, often for a combination a list of numbers cannot see.
      if (guide(build).has(id)) { if (hit >= v) d += 1.5; else { d += .8; c += .8; } s += .5; }
      return [d, c, s];
    }
    // Points from an outfit.
    function gearPoints(build, g) {
      const gear = [0, 0, 0];
      for (const [slot, id] of Object.entries(g)) itemPoints(build, slot, id, g).forEach((x, i) => { gear[i] += x; });
      gear[2] += (armour(build, g) - 10) * 1.6;
      return gear;
    }
    return { levelPoints, gearPoints, ready: (id, level) => id !== 'Shadow_Blade_(weapon)' || level >= 5 }; // cast from level 5, not looted
  };
})();
