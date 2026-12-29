// The judgement calls behind the Original Sin 2 power estimate. Points are [damage, control, toughness].
globalThis.DOS2_POWER = {
  aim: [8, 15, 21], start: { Str: 10, Fin: 10, Int: 10, Con: 10, Mem: 10, Wits: 10 },
  perLevel: [1.8, 1, 2.2],
  attr: { Str: { main: [1.3, .1, .3], other: [0, 0, .1] }, Fin: { main: [1.3, .1, .2], other: [0, 0, .1] }, Int: { main: [1.3, .3, .2], other: [0, 0, .1] }, Con: { main: [.2, .1, 1.3], other: [0, 0, 1.3] }, Mem: { other: [.25, .4, .1] }, Wits: { other: [.8, .5, .1] } },
  abilities: { Warfare: [2.4, .2, .2], 'Two-Handed': [2.2, 0, 0], Ranged: [2.2, 0, 0], Huntsman: [1.6, .2, 0], Scoundrel: [1.6, .2, .4], Polymorph: [.3, .5, .3], Necromancer: [.8, .2, 1.6], Aerotheurge: [1.4, .7, .2], Geomancer: [1.4, .5, .7], Pyrokinetic: [1.6, .3, .1], Hydrosophist: [.5, .5, .8], Summoning: [4, 1.6, 2], 'Dual Wielding': [1.6, 0, .4], 'Single-Handed': [1.8, 0, .3], Leadership: [.3, .5, 1] },
  offAbility: .3, // damage from a school that is not one of the build's main ones
  talents: { 'Glass Cannon': [7, 4, -2], Executioner: [4, 1, 0], 'Elemental Ranger': [3, 0, 0], Hothead: [3, 0, 0], 'All Skilled Up': [0, 0, 0], Mnemonic: [0, 0, 0], Opportunist: [2.5, .5, 0], 'Bigger and Better': [0, 0, 0], 'Elemental Affinity': [5, 3, 0], 'Savage Sortilege': [6, 0, 0], Torturer: [1.5, 3, 0], 'The Pawn': [1, 1, 1.5], 'Lone Wolf': [2, 1, 7], 'Arrow Recovery': [1, .5, 0], Stench: [0, 0, 2], 'Picture of Health': [0, 0, 5] },
  offAttr: .45,
  schoolAttr: { Warfare: ['Str', 'Fin', 'Int'], Scoundrel: ['Str', 'Fin', 'Int'], Huntsman: ['Fin', 'Int'], Polymorph: ['Str', 'Fin', 'Int'], Necromancer: ['Int'], Aerotheurge: ['Int'], Geomancer: ['Int'], Pyrokinetic: ['Int'], Hydrosophist: ['Int'], Summoning: ['Con'] },
  gear: { arm: [0, 0, 1], res: [0, 0, 1.2], imm: [0, .5, 1.5], init: [.15, .3, .05], crit: [1, 0, 0], ab: [1.6, .4, .4] },
  builds: {
    'ls-archer': { main: ['Fin'], weapon: ['Bows', 'Crossbows'], ab: ['Warfare', 'Ranged', 'Huntsman', 'Scoundrel'] },
    'ls-rogue': { main: ['Fin'], weapon: ['Daggers'], ab: ['Warfare', 'Scoundrel'] },
    'ls-knight': { main: ['Str'], weapon: ['Two-handers'], ab: ['Warfare', 'Two-Handed', 'Scoundrel'] },
    'ls-necro': { main: ['Int'], weapon: [], ab: ['Warfare', 'Necromancer', 'Scoundrel'] },
    'ls-wizard': { main: ['Int'], weapon: [], ab: ['Geomancer', 'Pyrokinetic', 'Huntsman', 'Scoundrel'] },
    'ls-battlemage': { main: ['Int'], weapon: [], ab: ['Aerotheurge', 'Geomancer', 'Pyrokinetic', 'Scoundrel'] },
    'ls-elemental': { main: ['Fin'], weapon: ['Bows', 'Crossbows'], ab: ['Warfare', 'Ranged', 'Huntsman', 'Scoundrel'] },
    'ls-godking': { main: ['Str'], weapon: ['Two-handers'], ab: ['Warfare', 'Two-Handed', 'Scoundrel'] },
    'ls-shadow': { main: ['Fin'], weapon: ['Daggers'], ab: ['Warfare', 'Scoundrel', 'Dual Wielding'] },
    'sb-healer': { main: ['Int'], weapon: [], ab: ['Hydrosophist', 'Necromancer', 'Warfare'] },
    'sb-tank': { main: ['Str'], weapon: ['One-handers'], ab: ['Warfare', 'Single-Handed'] },
    'sb-summoner': { main: ['Con'], weapon: [], ab: ['Summoning'] },
    'ls-conjurer': { main: ['Con'], weapon: [], ab: ['Summoning', 'Pyrokinetic', 'Geomancer'] },
  },
};
