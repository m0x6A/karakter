// The judgement calls behind the power estimate, kept in one place so they are easy to argue with.
// Points are [damage, control, toughness]. Class features are counted when the level plan reaches them.
globalThis.BG3_POWER = {
  aim: [6, 9, 12], // level you want by the end of each act
  classes: {
    Fighter: { 1: [6, 0, 5], 2: [4, 0, 1], 3: [2, 1, 1], 5: 'EA', 7: [1, 1, 1], 9: [0, 0, 3], 10: [1, 1, 1], 11: [8, 0, 1] },
    Barbarian: { 1: [7, 0, 7], 2: [4, 0, 0], 3: [2, 0, 1], 5: 'EA', 6: [2, 0, 1], 7: [1, 1, 1], 9: [2, 0, 0], 10: [1, 1, 1] },
    Paladin: { 1: [6, 1, 6], 2: [6, 0, 1], 3: [2, 2, 1], 5: 'EA', 6: [0, 0, 7], 7: [1, 1, 2], 9: [2, 1, 1], 10: [0, 0, 2], 11: [6, 0, 1] },
    Monk: { 1: [7, 0, 3], 2: [2, 0, 2], 3: [2, 3, 1], 5: 'EA', 6: [3, 0, 2], 7: [0, 0, 3], 9: [3, 0, 0] },
    Ranger: { 1: [5, 1, 3], 2: [3, 0, 0], 3: [2, 0, 1], 5: 'EA' },
    Rogue: { 1: [3, 0, 2], 2: [2, 1, 1], 3: [2, 0, 0], 5: [2, 0, 3] },
    Warlock: { 1: [6, 2, 2], 2: [3, 0, 0], 3: [2, 3, 1], 5: [2, 4, 1], 7: [1, 1, 1], 9: [2, 3, 1], 10: [0, 0, 2], 11: [2, 3, 1] },
    caster: { 1: [5, 3, 1], 2: [2, 1, 1], 3: [2, 4, 1], 5: [8, 6, 1], 6: [2, 2, 1], 7: [2, 3, 1], 9: [4, 5, 1], 10: [2, 2, 1], 11: [3, 4, 1] },
  },
  casters: ['Sorcerer', 'Wizard', 'Cleric', 'Druid', 'Bard'], // a second caster class counts for half: its spells overlap
  extraAttack: [11, 0, 0], perLevel: [0.6, 0.6, 1.5],
  feats: [[/Tavern Brawler/, [9, 0, 1]], [/Great Weapon Master|Sharpshooter/, [6, 0, 0]], [/skipped at level 6/, [4, 0, 0]], [/Savage Attacker/, [4, 0, 0]], [/Alert/, [1, 3, 3]], [/\+2 (Cha|Wis|Int)/, [3, 3, 0]], [/\+2/, [3, 0, 1]], [/Elemental Adept/, [3, 0, 0]], [/./, [1, 1, 2]]],
  // How each build uses gear. Weights run 0 to 1: w melee weapon, r bow, u unarmed, t throwing, b spell attacks and cantrips, v spell saves.
  // dex: Dexterity bonus. prof: heaviest armour. un: AC without armour. extra: subclass spikes by character level.
  builds: {
    'me-stealth-archer': { r: 1, w: .1, dex: 4, prof: 'm', sh: 1, extra: { 3: [7, 0, 2], 8: [8, 1, 0] } },
    'me-sorcadin': { w: 1, v: .7, dex: 1, prof: 'h', sh: 1, extra: { 9: [5, 1, 0] } },
    'me-ice-sorcerer': { b: .8, v: 1, dex: 2, un: 15, extra: { 3: [4, 2, 0], 6: [3, 0, 0] } },
    'me-tb-monk': { u: 1, v: .2, dex: 3, prof: 'l', un: 16, extra: { 4: [5, 0, 0], 5: [3, 13, 0], 6: [3, 0, 0], 12: [10, 0, 0] } },
    'gs-dual-crossbow': { r: 1, w: .1, dex: 4, prof: 'm', sh: 1, extra: { 3: [7, 0, 2], 8: [8, 0, 0], 12: [3, 3, 0] } },
    'gs-sorcadin': { w: 1, v: .6, dex: 3, prof: 'h', sh: 1, extra: { 4: [3, 0, 0], 9: [4, 1, 0] } },
    'gs-cold-sorcerer': { b: 1, v: .8, dex: 3, prof: 'h', sh: 1, un: 16, extra: { 3: [4, 2, 0], 6: [4, 0, 0] } },
    'gs-battle-master': { w: 1, dex: 2, prof: 'h', sh: 1, extra: { 3: [3, 3, 0] } },
    'gs-giant-thrower': { t: 1, w: .4, dex: 3, prof: 'm', sh: 1, un: 15, extra: { 3: [4, 0, 2], 6: [5, 0, 0], 10: [0, 2, 0] } },
    'gs-bardadin': { w: 1, v: .8, dex: 3, prof: 'm', extra: { 3: [4, 1, 1], 4: [3, 0, 0], 6: [11, 0, 0], 12: [0, 3, 0] } },
    'gs-storm-sorcerer': { b: .6, v: .8, dex: 3, un: 16, extra: { 5: [4, 1, 0], 6: [3, 0, 1], 11: [2, 1, 1] } },
    'gs-open-hand': { u: 1, v: .2, dex: 3, prof: 'l', un: 16, extra: { 4: [5, 0, 0], 5: [3, 13, 0], 6: [3, 0, 0], 9: [10, 0, 0] } },
    'gs-dex-monk': { u: 1, v: .2, dex: 4, prof: 'l', un: 17, extra: { 5: [3, 13, 0], 6: [3, 0, 0], 9: [8, 0, 0] } },
    'me-battle-master': { w: 1, dex: 1, prof: 'h', sh: 1, extra: { 3: [3, 3, 0] } },
    'me-frost-giant': { t: 1, w: .4, dex: 2, prof: 'm', sh: 1, un: 15, extra: { 3: [4, 0, 2], 6: [5, 0, 0], 10: [0, 2, 0] } },
    'me-bardadin': { w: .8, r: .5, v: 1, dex: 3, prof: 'h', sh: 1, extra: { 3: [4, 1, 1], 6: [13, 0, 0], 10: [2, 3, 0] } },
    'me-tempest-sorcerer': { b: .6, v: .8, dex: 2, prof: 'h', sh: 1, un: 15, extra: { 4: [6, 0, 0], 5: [4, 2, 0] } },
    'gg-light-cleric': { b: .3, v: .9, rad: 1, dex: 2, prof: 'm', sh: 1, extra: { 2: [3, 0, 0], 5: [3, 0, 3], 6: [0, 0, 3] } },
    'gg-throwzerker': { t: 1, w: .4, dex: 2, prof: 'h', sh: 1, un: 15, extra: { 3: [7, 0, 0], 8: [2, 0, 0], 12: [8, 0, 0] } },
    'gg-moon-druid': { beast: 1, v: .4, dex: 2, prof: 'm', sh: 1, un: 14, extra: { 2: [5, 0, 9], 5: [7, 0, 0], 6: [4, 1, 3], 8: [3, 0, 3], 10: [7, 2, 4] } },
    'mb-paladin': { w: 1, v: .3, dex: 2, prof: 'h', sh: 1, extra: { 7: [4, 0, 0] } },
    'mb-bard-sorcerer': { b: .6, v: 1, dex: 3, prof: 'l', un: 16, extra: { 3: [4, 2, 0], 9: [0, 3, 2] } },
    'mb-abjurer': { b: .2, v: .8, dex: 1, un: 14, extra: { 2: [0, 0, 5], 6: [2, 0, 6], 7: [0, 0, 4], 11: [0, 1, 8] } },
    'gg-bladesinger': { w: 1, v: .4, dex: 3, prof: 'l', un: 13, extra: { 2: [1, 0, 5], 5: [2, 1, 0], 6: [6, 0, 0], 10: [2, 0, 0], 12: [2, 0, 0] } },
    'gg-hexblade': { w: 1, v: .5, dex: 3, prof: 'h', sh: 1, extra: { 2: [2, 1, 1], 6: [11, 0, 0], 8: [2, 1, 0], 10: [4, 0, 0] } },
    'gg-titan-bard': { r: 1, w: .1, v: .8, dex: 3, prof: 'm', extra: { 3: [4, 1, 0], 6: [13, 0, 0], 12: [3, 2, 0] } },
    'gg-dagger-bard': { w: 1, v: .5, dex: 3, prof: 'm', extra: { 3: [4, 1, 1], 6: [13, 0, 0], 12: [3, 2, 0] } },
    'gg-blaster': { b: 1, v: .7, dex: 2, prof: 'l', extra: { 2: [3, 1, 0], 5: [11, 2, 0], 11: [8, 1, 0] } },
    'ty-fire-sorlock': { b: 1, v: .8, dex: 3, un: 13, extra: { 1: [0, 0, 1], 3: [5, 1, 0], 6: [4, 0, 1] } },
    'ty-deathreaper': { b: .8, v: .9, rad: .6, dex: 2, prof: 'm', sh: 1, extra: { 1: [3, 1, 0], 6: [4, 1, 0], 8: [2, 0, 0], 12: [2, 0, 2] } },
    'ty-arcane-archer': { r: 1, v: .5, dex: 4, prof: 'h', sh: 1, extra: { 3: [4, 4, 0], 7: [2, 2, 0], 10: [1, 2, 0], 12: [1, 1, 0] } },
    'ty-healer': { b: .2, v: .8, dex: 3, prof: 'h', sh: 1, extra: { 1: [0, 0, 5], 4: [0, 0, 4], 6: [0, 1, 3], 9: [0, 3, 5], 10: [0, 0, 5] } },
    'mb-warlock': { w: 1, v: .6, dex: 3, prof: 'm', un: 16, extra: { 1: [0, 2, 0], 5: [11, 0, 0], 12: [5, 0, 0] } },
  },
  // What the level plan leaves out of its first column: classes held after a respec.
  respec: { 'me-bardadin': { 8: { Paladin: 2, Bard: 6 } }, 'mb-abjurer': { 6: { Sorcerer: 1, Wizard: 5 } } },
};
