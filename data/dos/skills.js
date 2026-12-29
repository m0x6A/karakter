// Every skill a build uses: "Name|tier|damage,control,toughness". Tiers: N novice, A adept, M master.
// Schools and tiers from Mandragorin's skill list; the three numbers are this planner's own judgement for the power estimate.
globalThis.DOS_SKILLS = (() => {
  const src = {
    Aerotheurge: ['Avatar of Storms|N|0,1,2', 'Bitter Cold|N|0,2,0', 'Blitz Bolt|N|1.5,2,0', 'Shocking Touch|N|1,2,0', 'Teleportation|N|1,4,1', 'Thunder Jump|N|.5,1,1', 'Wind of Change|N|0,1.5,1', 'Invisibility|A|0,1,3', 'Headvice|A|2,1,0', 'Summon Air Elemental|A|1.5,2,2', 'Tornado|A|0,1.5,1', 'Chain Lightning|M|5,2,0', 'Netherswap|M|0,4,2', 'Storm|M|6,3,0'],
    Geomancer: ['Bless|N|1.5,0,.5', 'Boulder Bash|N|1.5,2,0', 'Fortify|N|0,0,2', 'Midnight Oil|N|.5,2.5,0', 'Summon Spider|N|1,2,2'],
    Pyrokinetic: ['Avatar of Fire|N|0,0,2', 'Burn My Eyes|N|.5,.5,0', 'Burning Touch|N|1.5,0,0', 'Firefly|N|1,1,0', 'Flare|N|2,0,0', 'Self-Immolation|N|1.5,0,0', 'Wildfire|N|1.5,1,.5', 'Explode|A|3,0,0', 'Fireball|A|3.5,.5,0', 'Purifying Fire|A|0,1,2', 'Smokescreen|A|0,2,1.5', 'Summon Fire Elemental|A|2,1.5,1.5', 'Meteor Shower|M|10,1,0'],
    Hydrosophist: ['Avatar of Frost|N|0,1,2', 'Freezing Touch|N|1,2,0', 'Rain|N|0,2.5,.5', 'Regeneration|N|0,0,4', 'Slow Current|N|0,2,0', 'Cleansing Water|A|0,.5,2', 'Ice Shard|A|2.5,1.5,0', 'Ice Wall|A|.5,4,1', 'Mass Slow|A|0,3,0', 'Summon Ice Elemental|A|1.5,2,2', 'Water of Life|A|0,0,2', 'Hail Attack|M|7,6,0', 'Mass Disease|M|1,4,0'],
    Witchcraft: ['Decaying Touch|N|.5,1,0', 'Lower Resistances|N|2,0,0', 'Malediction|N|0,1.5,.5', 'Oath of Desecration|N|4,0,0', 'Summon Undead Warrior|N|1,2,2', 'Vampiric Touch|N|1,0,1.5', 'Destroy Summon|A|.5,2,0', 'Drain Willpower|A|0,2.5,0', 'Rapture|A|1,6,1', 'Summon Armoured Undead Decapitator|A|2,3,2.5', 'Death Punch|M|6,0,0', 'Invulnerability|M|0,0,8', 'Resurrect|M|0,0,5', 'Soulsap|M|4,4,0'],
    'Man-at-Arms': ['Battering Ram|N|1.5,3,0', 'Crushing Fist|N|1.5,2.5,0', 'Cure Wounds|N|0,0,2', 'Divine Light|N|0,1,1', 'Encourage|N|1,.5,.5', 'Helping Hand|N|0,1,1', 'Melee Power Stance|N|3,0,0', 'Crippling Blow|A|4,1.5,0', 'Rage|A|4,0,0', 'Whirlwind|A|4,0,0', 'Flurry|M|11,0,0', 'Shackles of Pain|M|5,0,0'],
    'Expert Marksman': ['Doctor|N|0,1,1', 'First Aid|N|0,.5,1', 'Ranged Power Stance|N|3,0,0', 'Ricochet|N|2.5,0,0', 'Splintered Arrow|N|3,0,0', 'Treat Poisoning|N|0,.5,1', 'Barrage|A|5,0,0', 'Farseer|A|4,0,0', 'Infect|A|1,1.5,0', 'Vampiric Arrow|A|1.5,0,1.5', 'Arrow Spray|M|11,0,0', 'Rain of Arrows|M|10,0,0'],
    Scoundrel: ['Adrenaline|N|1.5,.5,0', 'Fast Track|N|1.5,1,.5', 'Trip|N|.5,1.5,0', 'Walk in Shadows|N|.5,1,3', 'Winged Feet|N|0,.5,1.5', 'Become Air|A|0,0,2.5', 'Cloak and Dagger|A|1,.5,1.5', 'Daggers Drawn|A|6,0,0', 'Eye Gouge|A|1,2,0', 'Coup de Grace|M|6,0,0', 'Shadow Step|M|6,0,1'],
  };
  const out = {};
  for (const [school, list] of Object.entries(src)) for (const x of list) { const [name, tier, p] = x.split('|'); out[name] = { school, tier, p: p.split(',').map(Number) }; }
  return out;
})();
// Who sells each school. Stock changes every level and every hour, so a missing book may be there on the next visit.
globalThis.DOS_SELLERS = {
  1: { Aerotheurge: 'Cylia, Cyseal market', Hydrosophist: 'Cylia, Cyseal market', Geomancer: 'Arhu, upstairs in Legion HQ', Pyrokinetic: 'Arhu, upstairs in Legion HQ', 'Man-at-Arms': 'Captain Aureus, Legion HQ', 'Expert Marksman': 'Fletcher, Cyseal market', Scoundrel: 'Shereth, upstairs in the King Crab Inn', Witchcraft: 'Check every trader in Cyseal' },
  2: { 'Man-at-Arms': 'Hiver, Silverglen tavern, or the Fire elemental at the Homestead', 'Expert Marksman': 'Aramintai, Silverglen tavern, or the Ice elemental at the Homestead', Scoundrel: 'Shereth in Cyseal, or Silverglen traders' },
  other: 'Silverglen traders or the Homestead elementals',
};
// Where one source names an exact place, it beats the general seller.
globalThis.DOS_SOLD = {
  'Crippling Blow': 'Free copy in a basement by the corner houses near the lighthouse, or Captain Aureus',
  'Summon Undead Warrior': 'Guaranteed in the Mortician’s hut. Traders rarely stock it, but you can craft it from a scroll',
  Rage: 'Fire elemental at the Homestead', 'Summon Armoured Undead Decapitator': 'Craft it from a scroll, common on traders from level 12',
  'Summon Ice Elemental': 'Craft it from a scroll', 'Summon Fire Elemental': 'Craft it from a scroll', 'Summon Air Elemental': 'Craft it from a scroll',
  'Rain of Arrows': 'Ice elemental at the Homestead', Regeneration: 'Pick it at the start, or Cylia, Cyseal market',
};
