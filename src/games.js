// One entry per game. A new game needs its own data folder, a power model and an entry here.
globalThis.GAMES = {
  bg3: {
    name: 'Baldur’s Gate 3', short: 'BG3', mode: 'Honour Mode', cap: 12, max: 6,
    stages: ['Act 1', 'Act 2', 'Act 3'], tabs: ['Act 1', 'Act 2', 'Act 3'], leave: 'Finish',
    engine: { items: BG3_ITEMS, builds: BG3_BUILDS, rules: BG3_RULES },
    power: { aim: BG3_POWER.aim, model: Bg3Power({ stats: BG3_STATS, levels: BG3_LEVELS, cfg: BG3_POWER }) },
    // What a character should be by the end of an act: classes, and feats picked since the last one.
    milestone(build, s) {
      const [from, to] = [BG3_POWER.aim[s - 2] || 0, BG3_POWER.aim[s - 1]], cls = {}, feats = [];
      BG3_LEVELS[build].slice(0, to).forEach((x, i) => {
        const [a, b] = x.split('|'), f = b.match(/Feat: ([^;]*)/)?.[1], c = a.match(/^(\w+) (\d+)$/);
        if (a === 'Respec') { for (const k in cls) delete cls[k]; Object.assign(cls, BG3_POWER.respec[build][i + 1]); } else cls[c[1]] = +c[2];
        if (f && i >= from) feats.push(f);
      });
      return `${Object.entries(cls).map(([k, n]) => `${k} ${n}`).join(', ')}.${feats.length ? ` New feat${feats.length > 1 ? 's' : ''}: ${feats.join('; ')}.` : ''}`;
    },
    levels: BG3_LEVELS, sources: BG3_SOURCES, areas: BG3_AREAS,
    toggle: { key: 'durge', label: 'Dark Urge', text: 'Changes which items you can get' },
    setup: 'Whole party: camp set-up item',
    wiki: id => 'https://bg3.wiki/wiki/' + encodeURIComponent(id === 'Shadow_Blade_(weapon)' ? 'Shadow_Blade' : id), wikiName: 'bg3.wiki',
    look: { 'me-stealth-archer': ['ranged', '#b7a2ff'], 'me-sorcadin': ['main', '#ff9f8c'], 'me-ice-sorcerer': ['orb', '#9fe3ff'], 'me-tb-monk': ['gloves', '#ffd27a'], 'me-battle-master': ['main', '#e3d2d9'], 'me-frost-giant': ['head', '#8fc1ff'], 'me-bardadin': ['amulet', '#ff9ddb'], 'me-tempest-sorcerer': ['orb', '#c5b3ff'], 'gg-light-cleric': ['off', '#ffe9a3'], 'gg-throwzerker': ['head', '#ff8f7a'], 'gg-moon-druid': ['ring', '#9be59f'], 'mb-paladin': ['off', '#f5a3c0'], 'mb-bard-sorcerer': ['amulet', '#8fe6da'], 'mb-abjurer': ['orb', '#a9c7ff'], 'mb-warlock': ['main', '#c7f08f'], 'gg-bladesinger': ['main', '#b9c4ff'], 'gg-hexblade': ['off', '#d6a7ff'], 'gg-titan-bard': ['ranged', '#ffcf8a'], 'gg-dagger-bard': ['main', '#ff9ddb'], 'gg-blaster': ['orb', '#c7f08f'], 'ty-fire-sorlock': ['orb', '#ff8f7a'], 'ty-deathreaper': ['summon', '#a8b0bd'], 'ty-arcane-archer': ['ranged', '#9fe3ff'], 'ty-healer': ['amulet', '#ffe9a3'] },
    presets: [{ name: 'Morgana Evelyn’s party', builds: ['me-stealth-archer', 'me-sorcadin', 'me-ice-sorcerer', 'me-tb-monk'] }, { name: 'Party with a healer', text: 'A tougher front line, control from range, and someone to heal', builds: ['me-battle-master', 'ty-arcane-archer', 'ty-fire-sorlock', 'ty-healer'] }],
    why: 'It adds up what your level gives you and what your gear does: weapon damage, armour class, spell save DC, critical hits, conditions and so on. Each effect counts only as far as that build can use it.',
    credit: 'Item effects and locations: <a href="https://bg3.wiki" target="_blank" rel="noopener">bg3.wiki</a>, CC BY-SA 4.0, shortened, retrieved 28 December 2026.',
  },
};
{
  const { steps, text } = Dos.read(DOS_PLANS);
  GAMES.dos = {
    name: 'Divinity: Original Sin', short: 'D:OS', mode: 'Enhanced Edition, Honour Mode', cap: 20, max: 4,
    stages: ['Cyseal', 'Luculla and Hiberheim', 'Phantom Forest'], tabs: ['Cyseal', 'Luculla', 'Phantom'], leave: 'Leave',
    engine: {
      items: DOS_ITEMS, builds: DOS_BUILDS, rules: DOS_ROUTE, partyChecks: Dos.partyChecks, stageNames: ['Cyseal', 'Luculla', 'the Phantom Forest'],
      slots: [['main', 'Weapon'], ['off', 'Off hand'], ['boost', 'Weapon boost'], ['head', 'Helmet'], ['chest', 'Armour'], ['gloves', 'Bracers'], ['belt', 'Belt'], ['legs', 'Leggings'], ['boots', 'Boots'], ['amulet', 'Amulet'], ['ring1', 'Ring 1'], ['ring2', 'Ring 2'], ['summon', 'Special summon'], ['tome1', 'Attribute book'], ['tome2', 'Ability book']],
      twoHandedKinds: new Set(['Two-handers', 'Bows', 'Staves']), isForged: () => false, newestFirst: true, made: new Set(),
    },
    power: { aim: DOS_POWER.aim, model: Dos.model({ steps, cfg: DOS_POWER, skills: DOS_SKILLS }) },
    milestone: Dos.milestone(steps, DOS_POWER), levels: text, steps, skills: DOS_SKILLS, jobs: Dos.jobs(steps), sources: DOS_SOURCES,
    seller: (name, act) => DOS_SOLD[name] || DOS_SELLERS[act]?.[DOS_SKILLS[name].school] || (act > 1 ? DOS_SELLERS.other : ''),
    areas: { 1: [['Landing beach'], ['Cyseal'], ['Orc beach'], ['Black Cove'], ['Homestead'], ['Crafting'], ['Shops and loot']], 2: [['Hiberheim'], ['Luculla Mines'], ['Homestead'], ['Crafting'], ['Shops and loot']], 3: [['Phantom Forest'], ['Homestead'], ['Crafting'], ['Shops and loot']] },
    setup: 'Whole party: swap it in to open chests',
    look: { 'dd-knight': ['main', '#ffb38a'], 'dd-madora': ['head', '#ff9ea8'], 'dd-enchanter': ['orb', '#c5b3ff'], 'dd-jahan': ['orb', '#9fe3ff'], 'jz-ranger': ['ranged', '#a9e59b'], 'jz-mage': ['orb', '#ffe08a'], 'jz-madora': ['main', '#ff9ea8'], 'jz-jahan': ['orb', '#8fc1ff'], 'jz-warrior': ['main', '#e3d2d9'], 'an-marksman': ['ranged', '#ffd27a'], 'an-grenadier': ['ranged', '#ff9f8c'], 'an-bairdotr': ['ranged', '#c7f08f'], 'cf-battlemage': ['main', '#c5b3ff'], 'cf-pyro': ['main', '#ff8f7a'], 'cf-pyro-lone': ['main', '#ffb070'], 'cf-shadowblade': ['gloves', '#b7a2ff'], 'kv-warrior': ['head', '#9be59f'] },
    presets: [
      { name: 'DoomyDoom’s Honour party', text: 'Two fighters, two control mages', builds: ['dd-knight', 'dd-madora', 'dd-enchanter', 'dd-jahan'] },
      { name: 'jeminizero’s first party', text: 'Ranger, warrior, two mages. Easiest to learn', builds: ['jz-ranger', 'jz-mage', 'jz-madora', 'jz-jahan'] },
      { name: 'Marksman party', text: 'Two of anthony’s archers and Bairdotr, with Jahan crafting', builds: ['an-marksman', 'an-grenadier', 'an-bairdotr', 'dd-jahan'] },
    ],
    why: 'It adds up attributes, ability ranks, talents and skills from the level plan, then what your gear adds. Each counts only as far as that build can use it. It assumes you have learned the skills your level plan lists.',
    credit: 'Route and danger notes: DoomyDoom, and <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=3779079025" target="_blank" rel="noopener">Ordained</a>. Skill tiers: <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=676482493" target="_blank" rel="noopener">Mandragorin</a>. Honour advice: <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=548699053" target="_blank" rel="noopener">hastore</a>. Recipes and locations also from <a href="https://www.gamepressure.com/divinityoriginalsin/" target="_blank" rel="noopener">gamepressure.com</a> and Steam forum posts. Written in our own words, retrieved 29 December 2026.',
  };
}
{
  const { steps, text } = Dos.read(DOS2_PLANS);
  const crafted = (name, x) => x.also && `Craft it from a ${x.school} and a${/^A/.test(x.also) ? 'n' : ''} ${x.also} skillbook${x.source ? ', one of them for a Source skill' : ''}`;
  GAMES.dos2 = {
    name: 'Divinity: Original Sin 2', short: 'D:OS2', mode: 'Definitive Edition, Honour Mode', cap: 21, max: 4,
    stages: ['Fort Joy', 'Reaper’s Coast', 'Nameless Isle and Arx'], tabs: ['Fort Joy', 'Reaper', 'Arx'], leave: 'Leave',
    engine: {
      items: DOS2_ITEMS, builds: DOS2_BUILDS, rules: DOS2_ROUTE, partyChecks: Dos.loneCheck, stageNames: ['Fort Joy', 'Reaper’s Coast', 'Arx'],
      slots: [['main', 'Weapon'], ['off', 'Off hand'], ['head', 'Helmet'], ['chest', 'Armour'], ['gloves', 'Gloves'], ['belt', 'Belt'], ['legs', 'Leggings'], ['boots', 'Boots'], ['amulet', 'Amulet'], ['ring1', 'Ring 1'], ['ring2', 'Ring 2'], ['boost1', 'Weapon rune'], ['boost2', 'Armour runes'], ['boost3', 'Amulet rune']],
      twoHandedKinds: new Set(['Two-handers', 'Bows', 'Crossbows']), isForged: () => false, newestFirst: true, made: new Set(),
    },
    power: { aim: DOS2_POWER.aim, model: Dos.model({ steps, cfg: DOS2_POWER, skills: DOS2_SKILLS }) },
    milestone: Dos.milestone(steps, DOS2_POWER), levels: text, steps, skills: DOS2_SKILLS, jobs: Dos.jobs(steps, Dos.JOBS2, DOS2_BUILDS), sources: DOS2_SOURCES,
    seller: (name, act) => crafted(name, DOS2_SKILLS[name]) || DOS2_SELLERS[act]?.[DOS2_SKILLS[name].school] || DOS2_SELLERS.other,
    areas: { 1: [['Fort Joy'], ['Hollow Marshes'], ['Shops and loot']], 2: [['Driftwood'], ['Around Reaper’s Coast'], ['Runes'], ['Shops and loot']], 3: [['Nameless Isle'], ['Arx'], ['Runes'], ['Shops and loot']] },
    setup: 'Whole party',
    look: { 'ls-archer': ['ranged', '#a9e59b'], 'ls-rogue': ['gloves', '#b7a2ff'], 'ls-knight': ['main', '#ffb38a'], 'ls-necro': ['summon', '#ff9ea8'], 'ls-wizard': ['orb', '#ff9f8c'], 'ls-battlemage': ['off', '#ffd27a'], 'ls-conjurer': ['orb', '#8fe6da'], 'ls-elemental': ['ranged', '#9fe3ff'], 'ls-godking': ['head', '#ffd27a'], 'ls-shadow': ['gloves', '#ff9ddb'], 'sb-healer': ['amulet', '#ffe9a3'], 'sb-tank': ['off', '#a9c7ff'], 'sb-summoner': ['summon', '#c7f08f'] },
    presets: [
      { name: 'All-physical party', text: 'Everyone breaks the same armour, so knockdowns come early', builds: ['ls-knight', 'ls-archer', 'ls-rogue', 'ls-necro'] },
      { name: 'Balanced party', text: 'Two physical, one magic, and a conjurer to buff them', builds: ['ls-knight', 'ls-archer', 'ls-wizard', 'ls-conjurer'] },
      { name: 'Tank and healer party', text: 'A shield knight and a healer up front, two archers behind them', builds: ['sb-tank', 'sb-healer', 'ls-archer', 'ls-elemental'] },
      { name: 'Lone Wolf pair', text: 'Two characters with doubled points. Harder to recover if one goes down', builds: ['ls-godking', 'ls-shadow'] },
    ],
    why: 'It adds up attributes, ability ranks, talents and skills from the level plan, then what your gear adds. Each counts only as far as that build can use it. It assumes you have learned the skills your level plan lists.',
    credit: 'Quest order: an <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=1139237003" target="_blank" rel="noopener">Honour Mode walkthrough</a> on Steam. Unique items: the Steam guides for <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=1116641051" target="_blank" rel="noopener">Fort Joy</a>, <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=1137558702" target="_blank" rel="noopener">Reaper’s Coast</a>, <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=1201193901" target="_blank" rel="noopener">Nameless Isle</a> and <a href="https://steamcommunity.com/sharedfiles/filedetails/?id=1203411742" target="_blank" rel="noopener">Arx</a>. Fight tips and sellers also from <a href="https://www.gamepressure.com/originalsinii/" target="_blank" rel="noopener">gamepressure.com</a>. Written in our own words, retrieved 29 December 2026. Many of these guides were written before the Definitive Edition.',
  };
}
