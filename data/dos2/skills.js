// Original Sin 2 skills used by the builds: "Name|damage,control,toughness[|other school][|S]". S marks a crafted Source skill, which needs rank 2 in both schools.
// The numbers are this planner's own judgement for the power estimate. Crafted combinations come from the Steam crafting guides.
globalThis.DOS2_SKILLS = (() => {
  const src = {
    Warfare: ['Battering Ram|1.5,3,0', 'Battle Stomp|1.5,3,0', 'Bouncing Shield|3,0,0', 'Crippling Blow|3,1,0', 'Whirlwind|3,0,0', 'Enrage|3,0,0', 'Phoenix Dive|1,.5,1', 'Blitz Attack|2.5,0,0', 'Challenge|2,0,1.5', 'Onslaught|7,0,0', 'Thick of the Fight|2,0,0', 'Provoke|0,2,1', 'Overpower|4,2,0'],
    Scoundrel: ['Backlash|2.5,0,0', 'Adrenaline|3,1,0', 'Chloroform|0,2,0', 'Rupture Tendons|3,.5,0', 'Cloak and Dagger|.5,.5,1.5', 'Sleeping Arms|0,1.5,1', 'Sawtooth Knife|3,0,0', 'Mortal Blow|6,0,0', 'Fan of Knives|6,0,0', 'Daggers Drawn|5,0,0'],
    Huntsman: ['Elemental Arrowheads|2.5,0,0', 'Ricochet|3,0,0', 'Tactical Retreat|1,0,1.5', 'Ballistic Shot|3.5,0,0', "Marksman's Fang|3,0,0", 'Glitter Dust|.5,1,0', 'Assassinate|4,0,0', 'Arrow Storm|8,0,0', 'Throw Explosive Trap|3,0,0|Pyrokinetic', 'Throw Dust|1,2,0|Geomancer', 'Mass Explosive Traps|6,0,0|Pyrokinetic|S', 'Dust Blast|5,2,0|Geomancer|S'],
    Polymorph: ['Bull Horns|2.5,0,0', 'Tentacle Lash|1.5,1.5,0', 'Chicken Claw|.5,3.5,0', 'Heart of Steel|0,0,3', 'Chameleon Cloak|0,.5,3', 'Spider Legs|0,2.5,0', 'Skin Graft|5,2,1', 'Flay Skin|2,.5,0', 'Apotheosis|5,2,1', 'Bleed Fire|2,.5,0|Pyrokinetic'],
    Necromancer: ['Mosquito Swarm|2.5,0,1.5', 'Raise Bloated Corpse|2,.5,1', 'Decaying Touch|2,1,0', 'Infect|3,.5,0', 'Death Wish|2,0,0', 'Bone Cage|0,0,3.5', 'Shackles of Pain|2,1,1', 'Raise Bone Widow|3,.5,1.5', 'Grasp of the Starved|7,1.5,0', 'Corpse Explosion|3,0,0|Pyrokinetic', 'Mass Corpse Explosion|6,0,0|Pyrokinetic|S', 'Blood Rain|.5,1,1|Hydrosophist', 'Blood Storm|8,1,0|Hydrosophist|S'],
    Aerotheurge: ['Blinding Radiance|2,1.5,.5', 'Teleportation|1.5,4,1', 'Uncanny Evasion|0,0,3', 'Nether Swap|0,2.5,1', 'Superconductor|4.5,1,0', 'Closed Circuit|7,1,0', 'Thunderstorm|8,2,0', 'Evasive Aura|0,0,4|Huntsman|S'],
    Geomancer: ['Fossil Strike|2,1.5,0', 'Poison Dart|2,0,0', 'Fortify|0,0,2.5', 'Impalement|2.5,2,0', 'Poison Wave|3,0,1', 'Earthquake|3.5,3,0', 'Worm Tremor|2.5,4,0', 'Pyroclastic Eruption|8,1,0', 'Venomous Aura|2.5,0,0|Scoundrel|S'],
    Hydrosophist: ['Restoration|0,0,3', 'Armour of Frost|0,0,3.5', 'Hail Strike|3,2,0', 'Healing Ritual|0,0,3', 'Arcane Stitch|0,0,3'],
    Pyrokinetic: ['Searing Daggers|2.5,0,0', 'Ignition|2,0,0', 'Haste|1.5,1,.5', 'Fireball|3.5,0,0', 'Supernova|4,0,0', 'Laser Ray|3.5,0,0', 'Peace of Mind|1.5,.5,.5', 'Flaming Crescendo|4,0,0', 'Epidemic of Fire|6,.5,0'],
    Summoning: ['Conjure Incarnate|3.5,1.5,2', 'Elemental Totem|2.5,.5,1', 'Power Infusion|2.5,1.5,1', 'Farsight Infusion|2.5,.5,1', 'Warp Infusion|2,1.5,1', 'Necrofire Infusion|3.5,1,0|Pyrokinetic|S'],
  };
  const out = {};
  for (const [school, list] of Object.entries(src)) for (const x of list) { const [name, p, also, s] = x.split('|'); out[name] = { school, p: p.split(',').map(Number), also, source: !!s }; }
  return out;
})();
globalThis.DOS2_SELLERS = {
  1: { Warfare: 'Kalias, in the cave by the Fort Joy camp', Scoundrel: 'Hilde, near Griff’s kitchen', Huntsman: 'Butter, on the balcony above Griff', Polymorph: 'Doctor Leste, outside the camp', Necromancer: 'Mona, in the sick tent by the gate', Aerotheurge: 'Gawin, Fort Joy camp. He leaves after his quest', Geomancer: 'Maol, on the beach south of the camp', Pyrokinetic: 'Stingtail, on the beach. Sebille wants to kill him', Hydrosophist: 'Rezik, middle of the camp', Summoning: 'Nebora, the camp blacksmith' },
  2: { Warfare: 'Haran, Driftwood market', Scoundrel: 'Papa Thrash, Undertavern in Driftwood', Huntsman: 'Haran, Driftwood market', Polymorph: 'Ovis, Driftwood market', Necromancer: 'Bree, Driftwood market', Aerotheurge: 'Ovis, Driftwood market', Geomancer: 'Ovis, Driftwood market', Pyrokinetic: 'Ovis, Driftwood market', Hydrosophist: 'Bree, Driftwood market', Summoning: 'Bree, Driftwood market' },
  3: { Polymorph: 'Trader Friel, near the cathedral in Arx', Aerotheurge: 'Trader Friel, near the cathedral in Arx', Geomancer: 'Trader Friel, near the cathedral in Arx', Pyrokinetic: 'Trader Friel, near the cathedral in Arx', Hydrosophist: 'Trader Friel, near the cathedral in Arx', Necromancer: 'Trader Aravae, by the cathedral bridge in Arx' },
  other: 'Check the traders in Arx',
};
