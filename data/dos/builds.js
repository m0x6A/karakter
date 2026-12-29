// Builds and their gear for Cyseal, Luculla and the Phantom Forest. Level plans are in levels.js.
globalThis.DOS_SOURCES = {
  doomy: { name: 'Honour/Tactician: Lazy Melee DPS Way', by: 'DoomyDoom', url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=1219029289' },
  jemini: { name: 'Beginner’s Guide: What I wish I knew before I started', by: 'jeminizero', url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=1311458980' },
  anthony: { name: 'Build: Honour Mode 2026', by: 'anthony', url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=3690832214' },
  colors: { name: 'Battlemage, Shadowblade and Pyro Battlemage guides', by: 'ColorsFade', url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=1246252813' },
  kivan: { name: 'Advanced Guide', by: 'Kivan', url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=569800431' },
};
globalThis.DOS_BUILDS = (() => {
  const wear = {
    // Strength and a two-hander
    heavy: s => ({ main: 'sword' + s, chest: 'heavy' + s, head: 'str_helm' + s, gloves: 'hit_bracers' + s, belt: 'claw_belt' + s, legs: 'legs' + s, boots: 'boots' + s, amulet: 'claw_amulet' + s, ring1: 'rabbit_ring' + s, ring2: 'stun_ring' + s, boost: 'soul' }),
    archer: s => ({ main: 'bow' + s, chest: 'leather' + s, head: 'eye_helm' + s, gloves: 'hit_bracers' + s, belt: 'feather_belt' + s, legs: 'legs' + s, boots: 'boots' + s, amulet: 'eye_amulet' + s, ring1: 'feather_ring' + s, ring2: 'feather_ring' + s, boost: 'bowstring' }),
    wands: s => ({ main: 'wand' + s, off: 'wand' + s, chest: 'robe' + s, head: 'int_helm' + s, gloves: 'int_bracers' + s, belt: 'skull_belt' + s, legs: 'legs' + s, boots: 'boots' + s, amulet: 'skull_amulet' + s, ring1: 'tusk_ring' + s, ring2: 'rabbit_ring' + s }),
    staff: s => ({ main: 'staff' + s, chest: 'robe' + s, head: 'int_helm' + s, gloves: 'int_bracers' + s, belt: 'skull_belt' + s, legs: 'legs' + s, boots: 'boots' + s, amulet: 'skull_amulet' + s, ring1: 'tusk_ring' + s, ring2: 'rabbit_ring' + s }),
    battlemage: s => ({ main: 'sword' + s, chest: 'heavy' + s, head: 'int_helm' + s, gloves: 'hit_bracers' + s, belt: 'claw_belt' + s, legs: 'legs' + s, boots: 'boots' + s, amulet: 'skull_amulet' + s, ring1: 'tusk_ring' + s, ring2: 'rabbit_ring' + s, boost: 'soul' }),
    daggers: s => ({ main: 'dagger' + s, off: 'dagger' + s, chest: 'leather' + s, head: 'dex_helm' + s, gloves: 'hit_bracers' + s, belt: 'feather_belt' + s, legs: 'legs' + s, boots: 'boots' + s, amulet: 'skull_amulet' + s, ring1: 'rabbit_ring' + s, ring2: 'tusk_ring' + s, boost: 'soul' }),
  };
  const gear = (set, all = {}, by = {}) => Object.fromEntries([1, 2, 3].map(s => [s, { ...wear[set](s), ...all, ...by[s] }]));
  const crafter = { 1: { gloves: 'craft_bracers1', belt: 'craft_belt1' }, 2: { gloves: 'craft_bracers2', belt: 'craft_belt2' }, 3: { gloves: 'craft_bracers3', belt: 'craft_belt3' } };
  const books = { tome1: 'tome_attr', tome2: 'tome_abil' };
  const sheep = { head: 'sheep_head', chest: 'sheep_chest', boots: 'sheep_boots', gloves: 'sheep_bracers' };
  const b = (id, source, name, role, split, stats, talents, tip, g, o = {}) => ({ id, source, name, role, split, stats, feats: talents, tip, setup: ['rift_oglers'], alts: [], variants: [{ id: 'std', name: 'Standard', gear: g }], ...o });
  const madora = { join: 3, who: 'Madora' }, jahan = { join: 3, who: 'Jahan' }, bair = { join: 3, who: 'Bairdotr' };
  return [
    b('dd-knight', 'doomy', 'Knight', 'Melee damage, knockdowns', 'Two-Handed 5, Man-at-Arms 4, Scoundrel 3', 'Strength 13, Speed 11, Constitution 8', 'Bully, Opportunist, All Skilled Up, Bigger and Better, Picture of Health',
      'Knock enemies down with Battering Ram and Crushing Fist, then hit them. Keep Melee Power Stance on. Get to Dexterity 8 with gear so Walk in Shadows never fails.', gear('heavy', books, { 1: { chest: 'orc_armour' }, 3: { boost: 'spice' } }), { alts: ['tenebrium', 'orc_helmet'] }),
    b('dd-madora', 'doomy', 'Madora the leader', 'Melee damage, party buffs', 'Two-Handed 5, Man-at-Arms 4, Leadership 4', 'Strength 12, Speed 11, Constitution 8', 'Bully, Bigger and Better, Picture of Health, Walk it Off',
      'Plays like the Knight. From level 12 she puts points in Leadership. With gear, aim for rank 4 or more: the party gets +10 initiative.', gear('heavy', {}, { 1: { chest: 'orc_armour' }, 2: { head: 'lead_helm2', boost: 'tenebrium' }, 3: { head: 'lead_helm3', boost: 'tenebrium' } }), { ...madora, alts: ['heavy1', 'soul'] }),
    b('dd-enchanter', 'doomy', 'Enchanter', 'Control, summons, buffs', 'Hydrosophist 5, Aerotheurge 5, Witchcraft 5', 'Intelligence 13, Speed 11', 'Pet Pal, Far Out Man, Know-It-All, Bigger and Better, All Skilled Up',
      'Freeze, slow or stun everything the fighters cannot reach, and put Oath of Desecration on whoever hits hardest. Know-It-All costs reputation, so let the Knight trade.', gear('wands', { summon: 'nick' }, { 3: { chest: 'trethon', tome2: 'tome_last' } }), { alts: ['robe3'] }),
    b('dd-jahan', 'doomy', 'Jahan the crafter', 'Control, fire, crafting', 'Hydrosophist 5, Aerotheurge 5, Pyrokinetic 4', 'Intelligence 13, Speed 11, Constitution 7', 'Bigger and Better, All Skilled Up, Know-It-All, Lightning Rod',
      'Two ranks each in Crafting and Blacksmithing, plus Scientist and gear, reach rank 5 by about level 8. Everyone’s gear depends on it, so do not delay.', gear('wands', {}, crafter), { ...jahan }),
    b('jz-ranger', 'jemini', 'Ranger scout', 'Ranged damage, spotter', 'Expert Marksman 5, Bow 4, Loremaster 3', 'Dexterity 14, Speed 8, Perception 8', 'Light Stepper, Arrow Recovery, Bully, Avoid Opportunists, All Skilled Up, Elemental Ranger',
      'Early on, rely on special arrows and summons: normal shots miss a lot. From about level 8, keep Farseer and Ranged Power Stance up.', gear('archer', {}, { 1: { boost: 'scope' }, 2: { boost: 'scope' }, 3: { boost: 'scope' } }), { alts: ['bowstring', 'adv_bow'] }),
    b('jz-mage', 'jemini', 'Leader mage', 'Control, healing, leadership', 'Hydrosophist 4, Leadership 4, Witchcraft 3, Aerotheurge 3', 'Intelligence 15, Speed 9', 'Pet Pal, Far Out Man, Elemental Affinity, All Skilled Up',
      'Use a staff and keep Melee Power Stance on: it boosts spells too. Rain, then air damage on the puddle, stuns nearly anything early on.', gear('staff', { summon: 'nick' }, { 2: { head: 'lead_helm2' }, 3: { head: 'lead_helm3', chest: 'trethon' } }), { alts: ['robe3', 'int_helm2', 'int_helm3'] }),
    b('jz-madora', 'jemini', 'Madora the warrior', 'Melee damage, utility', 'Two-Handed 5, Man-at-Arms 4, one point in five schools', 'Strength 14, Speed 9, Constitution 8', 'Pinpoint, Picture of Health, Bully, Bigger and Better',
      'Summon first and let the summons take the hits. Then use Encourage and pick off isolated enemies.', gear('heavy', {}, { 1: { chest: 'orc_armour' } }), { ...madora, alts: ['heavy1', 'tenebrium'] }),
    b('jz-jahan', 'jemini', 'Jahan the archmage', 'Control, area damage', 'Hydrosophist 4, Aerotheurge 4, Witchcraft 4', 'Intelligence 15, Speed 8, Constitution 7', 'All Skilled Up, Bigger and Better',
      'Open fights with Hail Attack from level 15. Soften bosses with Drain Willpower, then Soulsap.', gear('staff'), { ...jahan }),
    b('jz-warrior', 'jemini', 'Warrior grenadier', 'Melee damage, grenades', 'Two-Handed 5, Man-at-Arms 4, one point in five schools', 'Strength 15, Speed 9, Constitution 7', 'Pinpoint, Slingshot, Picture of Health, Bully, Opportunist, Bigger and Better',
      'Grenades give you something to do when it is too dangerous to walk in. Melee Power Stance and Rage boost them too.', gear('heavy', {}, { 1: { chest: 'orc_armour' } }), { alts: ['heavy1', 'tenebrium'] }),
    b('an-marksman', 'anthony', 'Marksman', 'Ranged damage, stun puddles', 'Expert Marksman 5, Bow 5', 'Dexterity 15, Constitution 7, Perception 7', 'Far Out Man, Pet Pal, Light Stepper, Bully, All Skilled Up',
      'Rain and a lightning wand make a puddle that stuns. Teleport enemies into it. The guide’s big turn is Thunder Jump in, then Arrow Spray at point blank.', gear('archer', {}, { 1: { boost: 'scope' }, 2: { boost: 'scope' }, 3: { boost: 'scope' } }), { alts: ['bowstring', 'adv_bow'] }),
    b('an-grenadier', 'anthony', 'Grenadier marksman', 'Ranged damage, grenades', 'Expert Marksman 5, Bow 5', 'Dexterity 15, Speed 9, Constitution 7', 'Slingshot, Pinpoint, Far Out Man, Bully, All Skilled Up',
      'Until level 11, throw firestorm and toxic grenades. Buy every Fuse and Rope you see, and collect empty bottles: they run out.', gear('archer'), { alts: ['adv_bow'] }),
    b('an-bairdotr', 'anthony', 'Bairdotr the marksman', 'Ranged damage', 'Expert Marksman 5, Bow 5, Loremaster 2', 'Dexterity 15, Constitution 8', 'Far Out Man, All Skilled Up, Elemental Ranger',
      'The guide says to copy the Marksman, so the level order here is ours, fitted to her starting points. Craft her a feather belt early to meet bow requirements.', gear('archer'), { ...bair, alts: ['adv_bow'] }),
    b('cf-battlemage', 'colors', 'Battlemage', 'Melee, control, survival', 'Man-at-Arms 5, Witchcraft 5, Pyrokinetic 4', 'Strength 10, Intelligence 11, Speed 9, Constitution 7', 'Opportunist, Know-It-All, Bigger and Better, All Skilled Up, Morning Person, Picture of Health, Far Out Man',
      'Has an answer to everything, rather than the highest damage. The guide gives the end result and talent order. The order of points is ours.', gear('battlemage', { tome2: 'tome_abil' }), { alts: ['heavy1', 'tenebrium', 'tome_last'] }),
    b('cf-pyro', 'colors', 'Pyro battlemage', 'Fire, melee', 'Man-at-Arms 5, Witchcraft 5, Pyrokinetic 4', 'Strength 11, Intelligence 11, Speed 9, Constitution 7', 'Opportunist, Know-It-All, All Skilled Up, Elemental Affinity, Morning Person, Bigger and Better, Demon',
      'Set the ground on fire, stand in it and cast for less. Collect fire resistance: with Demon you go over 100% and fire heals you. The order of points is ours.', gear('battlemage', books, { 3: { boost: 'spice' } }), { url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=1255806267', alts: ['heavy1', 'soul', 'tenebrium', 'tome_last'] }),
    b('cf-pyro-lone', 'colors', 'Lone Wolf pyro battlemage', 'Fire, melee', 'Two-Handed 5, Man-at-Arms 5, Witchcraft 5, Pyrokinetic 5', 'Strength 11, Intelligence 11, Speed 9, Constitution 7', 'Lone Wolf, Opportunist, All Skilled Up, Elemental Affinity, Morning Person, Bigger and Better, Know-It-All',
      'Takes the place of a companion, for one extra ability point every level. Riskier in Honour Mode: one long stun can end the run. The order of points is ours.', gear('battlemage', books, { 3: { boost: 'spice' } }), { lone: true, url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=1255806267', alts: ['heavy1', 'soul', 'tenebrium', 'tome_last'] }),
    b('cf-shadowblade', 'colors', 'Shadowblade', 'Backstabs, charm, mobility', 'Dual Wielding 5, Scoundrel 5, Witchcraft 5', 'Dexterity 10, Intelligence 11, Speed 7, Perception 7', 'Pinpoint, Backstabber, Light Stepper, Morning Person, Bigger and Better, All Skilled Up, Know-It-All',
      'Weak until your crafter can make speed daggers at level 8, then very fast. Use a bow and grenades before that. The order of points is ours.', gear('daggers', {}, { 3: sheep }), { url: 'https://steamcommunity.com/sharedfiles/filedetails/?id=1270446274', alts: ['dex_helm3', 'leather3', 'boots3', 'hit_bracers3', 'tenebrium'] }),
    b('kv-warrior', 'kivan', 'Lone Wolf zombie warrior', 'Melee damage, self-healing', 'Two-Handed 5, Bodybuilding 4, Man-at-Arms 4', 'Strength 12 plus gear, Speed 11, Constitution 7', 'Lone Wolf, Zombie, Leech, Bully, Bigger and Better, Morning Person',
      'Poison heals you, so walk through ooze and blood in small steps. Normal healing hurts you: warn your healer. Takes the place of a companion. The order of points is ours.', gear('heavy', {}, { 1: { chest: 'orc_armour' }, 3: sheep }), { lone: true, alts: ['heavy1', 'str_helm3', 'heavy3', 'boots3', 'hit_bracers3', 'tenebrium'] }),
  ];
})();
