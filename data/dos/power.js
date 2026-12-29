// The judgement calls behind the D:OS power estimate. Points are [damage, control, toughness].
globalThis.DOS_POWER = {
  aim: [10, 17, 20],
  perLevel: [1, .6, 1.4],
  attr: {
    Str: { main: [2.2, .5, .2], other: [.1, 0, .1] }, Dex: { main: [2.2, .4, .4], other: [.2, 0, .3] }, Int: { main: [1.5, 1.7, .3], other: [.2, .3, .1] },
    Con: { other: [.2, .2, 2.4] }, Spd: { other: [1.3, 1.3, .4] }, Per: { other: [.5, .5, .1] },
  },
  abilities: {
    'Two-Handed': [2.6, 0, 0], Bow: [2.6, 0, 0], 'Dual Wielding': [2.6, 0, 0], Wand: [1, 0, 0], Tenebrium: [.8, 0, 0], 'Armour Specialist': [0, 0, 1.5], Bodybuilding: [0, .3, 3], Willpower: [0, .3, 3],
    'Man-at-Arms': [1, .6, .3], 'Expert Marksman': [1.2, .2, 0], Scoundrel: [1, .3, .3], Witchcraft: [.5, 1, .2], Hydrosophist: [.4, 1, .4], Aerotheurge: [.6, 1, 0], Pyrokinetic: [1, .5, 0], Geomancer: [.5, .7, .2],
    Leadership: [1.2, 1.8, .8], Loremaster: [.3, .7, 0], Crafting: [.4, .4, .4], Blacksmithing: [.4, .4, .4], Lockpicking: [0, .1, 0], Bartering: [0, .1, 0],
  },
  talents: {
    Bully: [6, 0, 0], Opportunist: [2.5, .5, 0], 'All Skilled Up': [0, 0, 0], 'Bigger and Better': [0, 0, 0], 'Know-It-All': [0, 0, 0], 'Picture of Health': [0, 0, 4], 'Walk it Off': [0, 0, 3], 'Morning Person': [0, 0, 5], 'Comeback Kid': [0, 0, 5], 'What a Rush': [1.5, .5, 0],
    'Lone Wolf': [5, 4, 12], Leech: [0, 0, 5], Zombie: [0, 0, 4], 'Elemental Affinity': [2.5, 2, 0], 'Far Out Man': [1, 1.5, 1], 'Elemental Ranger': [3.5, 0, 0], Backstabber: [5, 0, 0], Demon: [0, 0, 3], 'Lightning Rod': [0, .5, 3], Pinpoint: [2, .5, 0], Slingshot: [1.5, .5, 0], 'Avoid Opportunists': [0, 0, 2.5], 'Light Stepper': [0, .5, .5], 'Arrow Recovery': [1, .5, 0], Stench: [0, 0, 1], Scientist: [.3, .3, .3], 'Pet Pal': [0, 0, 0],
  },
  offAttr: .45, // a skill from a school your main attribute does not feed
  schoolAttr: { Aerotheurge: ['Int'], Geomancer: ['Int'], Pyrokinetic: ['Int'], Hydrosophist: ['Int'], Witchcraft: ['Int'], 'Man-at-Arms': ['Str'], 'Expert Marksman': ['Dex'], Scoundrel: ['Dex'] },
  gear: { arm: [0, 0, 1], res: [0, 0, 1.4], imm: [0, .5, 2.5], ap: [3, 3, 1], mov: [.4, .4, .6], init: [.5, .8, .2], crit: [1, 0, 0], ab: [1, .7, 1], mon: [.6, .9, .8], pts: [.5, .5, .5] },
  builds: {
    ...Object.fromEntries(['dd-knight', 'dd-madora', 'jz-madora', 'jz-warrior', 'kv-warrior'].map(k => [k, { main: ['Str'], weapon: ['Two-handers'] }])),
    ...Object.fromEntries(['cf-battlemage', 'cf-pyro', 'cf-pyro-lone'].map(k => [k, { main: ['Str', 'Int'], weapon: ['Two-handers'] }])),
    ...Object.fromEntries(['dd-enchanter', 'dd-jahan', 'jz-mage', 'jz-jahan'].map(k => [k, { main: ['Int'], weapon: ['Wands', 'Staves'] }])),
    ...Object.fromEntries(['jz-ranger', 'an-marksman', 'an-grenadier', 'an-bairdotr'].map(k => [k, { main: ['Dex'], weapon: ['Bows'] }])),
    'cf-shadowblade': { main: ['Dex', 'Int'], weapon: ['Daggers'] },
  },
};
