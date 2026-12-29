// Story choices that decide whether an item can be had at all. `when` returns true if the plan needs a warning.
globalThis.BG3_RULES = [
  { key: 'mantle', act: 1, items: ['The_Deathstalker_Mantle'], when: r => !r.durge, text: 'Only a Dark Urge character is given this. Turn on Dark Urge under Runs if that is your run.' },
  { key: 'robe-durge', act: 1, items: ['Potent_Robe'], when: r => r.durge, text: 'As the Dark Urge, knock Alfira out in Act 1 before the night she visits camp. She must be alive at Last Light Inn to give you the robe.' },
  { key: 'robe', act: 2, items: ['Potent_Robe'], when: r => !r.durge, text: 'Alfira gives this for completing Rescue the Tieflings, so she and the refugees must survive.' },
  { key: 'tribunal', act: 3, items: ['Bhaalist_Armour'], when: () => true, text: 'The Echo of Abazigal only sells this if you accept becoming an Unholy Assassin of Bhaal.' },
  { key: 'nightsong', act: 2, items: ["Shar's_Spear_of_Evening"], when: () => true, text: 'Shadowheart gets this for killing the Nightsong. Buy what you need at Last Light Inn first, because that choice can cost you the inn and its traders.' },
  { key: 'idol', act: 1, items: ['Ring_of_Protection'], when: () => true, text: 'Mol’s reward for stealing the Sacred Idol in the Emerald Grove. Being caught can turn the grove hostile.' },
];
