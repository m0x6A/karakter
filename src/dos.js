// Both Divinity: Original Sin games: reads the level plans, and turns levels and gear into points. No DOM here.
(() => {
  const ATTR = { Str: 'Strength', Dex: 'Dexterity', Int: 'Intelligence', Con: 'Constitution', Spd: 'Speed', Per: 'Perception', Fin: 'Finesse', Mem: 'Memory', Wits: 'Wits' };
  const START = { Str: 5, Dex: 5, Int: 5, Con: 5, Spd: 5, Per: 5 };
  const GEAR = { str: 'Str', dex: 'Dex', int: 'Int', con: 'Con', spd: 'Spd', per: 'Per', fin: 'Fin', mem: 'Mem', wits: 'Wits' };
  function parse(text) {
    const s = { attr: {}, ab: {}, tal: [], drop: [], learn: [], note: '' };
    for (const part of text.replace(/^-\s*/, '').split(';').map(x => x.trim()).filter(Boolean)) {
      const list = part.slice(2).split(',').map(x => x.trim());
      if (part.startsWith('T ')) s.tal.push(...list);
      else if (part.startsWith('D ')) s.drop.push(...list);
      else if (part.startsWith('L ')) s.learn.push(...list);
      else if (part.startsWith('N ')) s.note = part.slice(2);
      else { const [, name, n] = part.match(/^(.+) (\d+)$/); if (ATTR[name]) s.attr[name] = +n; else s.ab[name] = +n; }
    }
    return s;
  }
  // "headline|details", the form the interface shows for every game.
  function words(s, text) {
    if (!text) return 'Not with you yet|Joins at level 3';
    const pts = [...Object.entries(s.attr).map(([k, n]) => `${ATTR[k]} ${n}`), ...Object.entries(s.ab).map(([k, n]) => `${k} ${n}`)];
    const rest = [s.tal.length && `Talent: ${s.tal.join(', ')}`, s.drop.length && `Drop the talent ${s.drop.join(', ')}`, s.learn.length && `Learn: ${s.learn.join(', ')}`, s.note].filter(Boolean);
    return `${pts.join(', ') || (s.tal.length ? s.tal.join(', ') : 'Save your points')}|${(pts.length || !s.tal.length ? rest : rest.slice(1)).join('. ') || 'Nothing else this level'}`;
  }
  function read(plans) {
    const steps = {}, text = {};
    for (const [id, list] of Object.entries(plans)) { steps[id] = list.map(parse); text[id] = list.map((t, i) => words(steps[id][i], t)); }
    return { steps, text };
  }
  // Totals after `level` levels.
  function at(steps, level, start = START) {
    const t = { attr: { ...start }, ab: {}, tal: [], learn: [] };
    for (const s of steps.slice(0, level)) { Object.assign(t.attr, s.attr); Object.assign(t.ab, s.ab); t.tal = t.tal.filter(x => !s.drop.includes(x)).concat(s.tal); t.learn.push(...s.learn); }
    return t;
  }

  const model = ({ steps, cfg, skills }) => ({ P }) => {
    const memo = new Map(), sum = (p, v, k = 1) => v.forEach((x, i) => { p[i] += x * k; });
    const attr = (t, k, n) => [0, 1, 2].map(i => ((cfg.attr[k][t.main.includes(k) ? 'main' : 'other'] || [0, 0, 0])[i]) * n);
    function levelPoints(build, level) {
      const key = build + level; if (memo.has(key)) return memo.get(key);
      const t = cfg.builds[build], start = cfg.start || START, s = at(steps[build], level, start), p = cfg.perLevel.map(x => x * level);
      for (const [k, n] of Object.entries(s.attr)) sum(p, attr(t, k, n - start[k]));
      for (const [k, n] of Object.entries(s.ab)) sum(p, (cfg.abilities[k] || [0, 0, 0]).map((x, i) => i || !t.ab || t.ab.includes(k) ? x : x * cfg.offAbility), n);
      for (const x of s.tal) sum(p, cfg.talents[x] || [.5, .5, .5]);
      for (const x of s.learn) { const k = skills[x], fit = k.p.map((v, i) => v * (i === 2 || t.main.some(m => cfg.schoolAttr[k.school].includes(m)) ? 1 : cfg.offAttr)); sum(p, fit); }
      memo.set(key, p); return p;
    }
    function gearPoints(build, g) {
      const p = [0, 0, 0], t = cfg.builds[build];
      for (const [slot, id] of Object.entries(g)) {
        const e = P.item(id).p || {}, half = slot === 'off' && P.item(id).slot === 'melee' ? .6 : 1;
        for (const [k, n] of Object.entries(e)) {
          if (k === 'all') for (const m of [t.main[0], 'Spd', 'Con']) sum(p, attr(t, m, n / 3));
          else if (k === 'wpn') sum(p, [t.weapon.includes(P.item(id).kind) ? 1 : .15, 0, 0], n * half);
          else if (GEAR[k]) sum(p, attr(t, GEAR[k], n));
          else sum(p, cfg.gear[k], n);
        }
      }
      return p;
    }
    return { levelPoints, gearPoints };
  };

  // What the whole party has to cover between them, and limits that no single build can see.
  function partyChecks(run, byId) {
    const out = [], bs = run.members.map(m => byId[m.build]), n = {};
    for (const b of bs) if (b.join) n[b.who] = (n[b.who] || 0) + 1;
    for (const [who, c] of Object.entries(n)) if (c > 1) out.push({ kind: 'party', items: [], text: `${who} is in the party ${c} times. Keep one ${who} build.` });
    const hunters = bs.filter(b => !b.join).length, lone = bs.filter(b => b.lone).length, room = 4 - lone;
    if (hunters > 2) out.push({ kind: 'party', items: [], text: `You make two Source Hunters, but this party has ${hunters}. The rest must be companions, or hirelings from the Hall of Heroes.` });
    if (bs.length > room) out.push({ kind: 'party', items: [], text: lone ? `Each Lone Wolf costs a place, so this party can hold ${room}, not ${bs.length}.` : `A party holds 4 characters, not ${bs.length}.` });
    return out;
  }
  const loneCheck = (run, byId) => run.members.length > 2 && run.members.some(m => byId[m.build].lone) ? [{ kind: 'party', items: [], text: `Lone Wolf only works in a party of one or two, and this one has ${run.members.length}.` }] : [];
  // What a character should be by the end of a stage.
  const milestone = (steps, cfg) => (build, s) => {
    const start = cfg.start || START, t = at(steps[build], cfg.aim[s - 1], start), old = s > 1 ? at(steps[build], cfg.aim[s - 2], start).tal : [];
    const top = (o, n, base = () => 0) => Object.entries(o).filter(([k, v]) => v > base(k)).sort((a, b) => b[1] - base(b[0]) - a[1] + base(a[0])).slice(0, n);
    const tal = t.tal.filter(x => !old.includes(x));
    return `${top(t.attr, 2, k => start[k]).map(([k, n]) => `${ATTR[k]} ${n}`).join(', ')}. ${top(t.ab, 3).map(([k, n]) => `${k} ${n}`).join(', ')}.${tal.length ? ` New talent${tal.length > 1 ? 's' : ''}: ${tal.join(', ')}.` : ''}`;
  };
  const JOBS = [
    ['Healer', 'knows Regeneration', t => t.learn.includes('Regeneration'), 'Honour Mode needs Regeneration from the first fight.'],
    ['Teleporter', 'knows Teleportation', t => t.learn.includes('Teleportation'), 'Teleportation solves puzzles as well as fights.'],
    ['Crafter', 'Crafting and Blacksmithing', t => t.ab.Crafting || t.tal.includes('Scientist'), 'Keep a spare companion at the Homestead for this, with the Scientist talent.', true],
    ['Loremaster', 'identifies loot, reads enemies', t => t.ab.Loremaster, 'One point lets you see enemy resistances. Rings and amulets add more.', true],
    ['Leader', 'boosts everyone in sight', t => t.ab.Leadership, 'Worth one person’s points: at rank 4 the party gets +10 initiative.', true],
    ['Spotter', 'finds traps and secrets', t => t.tal.includes('Light Stepper') || t.attr.Per >= 8, 'Keep Perception gear and potions in a bag, and let a summon walk first.'],
    ['Animal talker', 'has Pet Pal', t => t.tal.includes('Pet Pal'), 'Without Pet Pal you miss quests and clues.'],
    ['Thief', 'knows Walk in Shadows', t => t.learn.includes('Walk in Shadows'), 'Walk in Shadows lets you loot Cyseal and slip past fights.'],
    ['Trader', 'has Bartering', t => t.ab.Bartering, 'Not vital. Wear Bartering gear, or let a spare companion trade.', true],
    ['Lockpicker', 'has Lockpicking', t => t.ab.Lockpicking, 'Not vital: most locks have a key nearby, and gear can give a point.', true],
  ];
  const JOBS2 = [
    ['Physical damage', 'knocks down, breaks physical armour', (t, b) => /Physical/.test(b.role), 'With no physical damage, enemies with high magic armour take forever.'],
    ['Magic damage', 'stuns, freezes, breaks magic armour', (t, b) => /Magic/.test(b.role), 'All-physical works well here: everyone breaks the same armour. Bring special arrows and scrolls for the few enemies that shrug it off.'],
    ['Teleporter', 'knows Teleportation', t => t.learn.includes('Teleportation'), 'Keep the Gloves of Teleportation. You need them for puzzles.'],
    ['Haste giver', 'knows Haste', t => t.learn.includes('Haste'), 'Buy Haste scrolls, or give someone Pyrokinetic 1 with an amulet rune.'],
    ['Healer', 'heals and restores magic armour', t => t.learn.includes('Restoration'), 'Add the battle healer, or stock Restoration and Armour of Frost scrolls, which most guides here do.'],
    ['Leader', 'has Leadership, which helps everyone nearby dodge and resist', t => t.ab.Leadership, 'A bonus, not a must.', true],
    ['Thief', 'puts civil points in Thievery', (t, b) => b.civil.includes('Thievery'), 'Stealing pays for skillbooks.', true],
    ['Trader', 'puts civil points in Bartering', (t, b) => b.civil.includes('Bartering'), 'Let one person do all the buying.', true],
    ['Lucky looter', 'puts civil points in Lucky Charm', (t, b) => b.civil.includes('Lucky Charm'), 'One person with Lucky Charm should open every container.', true],
    ['Loremaster', 'identifies loot, reads enemies', (t, b) => b.civil.includes('Loremaster'), 'Wear gear with Loremaster, or move a civil point: knowing resistances saves runs.', true],
    ['Talker', 'puts civil points in Persuasion', (t, b) => b.civil.includes('Persuasion'), 'Your main character is a good choice, since they do most of the talking.', true],
    ['Animal talker', 'has Pet Pal', t => t.tal.includes('Pet Pal'), 'No guide here takes it. Think about it at level 1, then swap it out with the mirror after Fort Joy.'],
  ];
  const jobs = (steps, list = JOBS, builds = []) => run => list.map(([name, what, has, hint, one]) => ({ name, what, hint, one, who: run.members.flatMap((m, i) => has(at(steps[m.build], 99), builds.find(b => b.id === m.build)) ? [i] : []) }));
  globalThis.Dos = { ATTR, read, at, model, partyChecks, loneCheck, milestone, jobs, JOBS2 };
})();
