// Named items and kinds of loot. Bonuses: attributes, ab ability ranks, crit, wpn weapon damage, arm, res, imm, init.
globalThis.DOS2_ITEMS = (() => {
  const out = {};
  const u = (id, name, slot, act, area, where, fx, p, kind = '') => { out[id] = { name, slot, act, area, where: [where], fx, p, kind, rarity: 'legendary', label: 'One per run', generic: false }; };
  const plain = 'A named weapon that is strong for its level. Our sources don’t list its bonuses, so compare it before you swap.';
  const F = 'Fort Joy', M = 'Hollow Marshes', D = 'Driftwood', R = 'Around Reaper’s Coast', N = 'Nameless Isle', A = 'Arx';
  // Fort Joy
  const hole = 'Dig on the beach past Amadia’s Sanctuary, where the Void Salamanders were. A squirrel gives the hint';
  u('ring_int', 'Ring of Intelligence', 'ring', 1, M, hole, '+1 Intelligence, +10% poison resistance and a rune slot. With a strong flame rune it later gives +3 Intelligence and 6% critical chance, so keep it all game.', { int: 2, crit: 1.5 });
  u('second_skin', 'Second Skin', 'gloves', 1, M, hole, '+Finesse, +1 Huntsman and a rune slot. Good for archers for a very long time.', { fin: 2, ab: 1 });
  u('mask_str', 'Mask of Strength', 'head', 1, M, hole, 'A helmet for Strength characters, from the same hole as the ring and Second Skin.', { str: 1.5, arm: 1 });
  u('viper', 'Viper’s Tongue', 'melee', 1, F, 'Teleport up to the broken bridge behind the Braccus statue, go past the tower and turn left. It stands in the ground by a skeleton', '+1 Strength, +1 Warfare. The Necromancer’s first weapon, for the Warfare point.', { ab: 1.2, wpn: 2 }, 'One-handers');
  u('fang', 'Fang of the Winter Dragon', 'melee', 1, M, 'Kill Slane the Winter Dragon. Refuse to give him Radeka’s wand', '+1 Strength, +1 Intelligence, +1 Warfare, +1 Hydrosophist, 10% critical chance.', { int: 1, ab: 2, crit: 2.5, wpn: 2.5 }, 'One-handers');
  u('carin', 'Magister Carin’s Shield', 'offhand', 1, F, 'Magister Carin, one of the two Magisters with the child Han inside the fort', 'An early shield. Bouncing Shield’s damage comes from the shield’s armour.', { arm: 3 }, 'Shields');
  u('trippel', 'Magister Trippel’s Twohander', 'melee', 1, F, 'Magister Trippel, on the wall above the harbour. He has two swordsmen and three archers with him', plain, { wpn: 5 }, 'Two-handers');
  u('houndmaster', 'Houndmaster’s Crossbow', 'melee', 1, F, 'In the kennels inside the fort, in the room with Birdie', plain, { wpn: 4.5 }, 'Crossbows');
  u('holind', 'Holind’s Bow', 'melee', 1, F, 'Magister Holind, a guard at the locked gate. You have to kill him', plain, { wpn: 4 }, 'Bows');
  u('darling', 'Darling Bow', 'melee', 1, M, 'Dig up the mound by the stone near the entrance to the Hidden Alcove', plain, { wpn: 4.2 }, 'Bows');
  u('abstinence', 'Abstinence', 'melee', 1, F, 'Kniles the Flenser, under the fort', 'One of a pair. ' + plain, { wpn: 4 }, 'Daggers');
  u('chastity', 'Chastity', 'melee', 1, F, 'Kniles the Flenser, under the fort', 'One of a pair. ' + plain, { wpn: 4 }, 'Daggers');
  u('tele_gloves', 'Gloves of Teleportation', 'gloves', 1, F, 'On the crocodiles at the beach. Gawin’s quest points the way', 'Lets anyone teleport things from level 3. Swap them on for puzzles and to start fights.', { ab: .8 });
  // Reaper's Coast
  u('vard', 'Vard d’layal', 'melee', 2, D, 'In Mordus’ house', 'A level 9 bow. Good for the first half of the coast.', { wpn: 7 }, 'Bows');
  u('terrorbite', 'Terrorbite', 'melee', 2, D, 'Dorotya in the Undertavern. Do her quest, then kill her instead of taking the kiss. You give up her talent', 'One of a pair. ' + plain, { wpn: 7 }, 'Daggers');
  u('venombite', 'Venombite', 'melee', 2, D, 'Dorotya in the Undertavern. Do her quest, then kill her instead of taking the kiss. You give up her talent', 'One of a pair. ' + plain, { wpn: 7 }, 'Daggers');
  u('baran_fire', 'Baran’s Fire Dagger', 'melee', 2, D, 'Use Spirit Vision in Baran Levere’s room at the Black Bull, then kill the impostor', 'One of a pair. ' + plain, { wpn: 6.5 }, 'Daggers');
  u('baran_elec', 'Baran’s Electric Dagger', 'melee', 2, D, 'Use Spirit Vision in Baran Levere’s room at the Black Bull, then kill the impostor', 'One of a pair. ' + plain, { wpn: 6.5 }, 'Daggers');
  u('hanal', 'Hanal Lechet', 'melee', 2, R, 'In a chest at X 430, Y 50', 'A two-handed axe. ' + plain, { wpn: 8 }, 'Two-handers');
  u('lohar', 'Lohar’s Source Hammer', 'melee', 2, D, 'Reward from Lohar in the Undertavern, for finding out what happened in the caves', 'A two-handed hammer. ' + plain, { wpn: 7.5 }, 'Two-handers');
  u('amadio', 'Amadio', 'offhand', 2, D, 'Sold by Haran at the market', 'A shield for whoever throws Bouncing Shield.', { arm: 4.5 }, 'Shields');
  u('mirror', 'Misery’s Mirror', 'offhand', 2, R, 'On the table in the lab in Wrecker’s Cave, left of the door', 'A shield. It was called Metal Shield before the Definitive Edition.', { arm: 4.5, res: 1 }, 'Shields');
  u('chamore', 'Chamore Doran', 'melee', 2, D, 'Sold by Ovis at the market', 'A wand. The Conjurer guide keeps it for the whole game.', { wpn: 3, ab: 2, int: 1 }, 'Wands');
  // Nameless Isle and Arx
  u('stormblade', 'The Eternal Stormblade', 'melee', 3, N, 'In a cave guarded by Sentinels', '+3 Memory, +6 initiative, 15% critical chance.', { mem: 3, init: 6, crit: 3.8, wpn: 3 }, 'One-handers');
  u('vrogir', 'Knight of Vrogir Boots', 'boots', 3, N, 'On an orc’s body at the entrance to the armoury in the orc temple', '+3 Strength, +1 Two-Handed.', { str: 3, ab: 1, arm: 1 });
  u('vo_charlen', 'Vo Charlen', 'head', 3, A, 'Dorian Gall’s house. A button in the bedroom opens a trapdoor under the bed; the chest is on the left, by the poison barrels', '+5 Finesse, +3 Wits, +1 Huntsman, +2 Constitution. Stops charm and terror.', { fin: 5, wits: 3, ab: .8, con: 2, imm: 2 });
  u('nazad', 'Nazad Hunola', 'chest', 3, A, 'In a chest in the basement under Sanguinia Tell’s house', '+5 Finesse, +2 Scoundrel, +1 Huntsman.', { fin: 5, ab: 2.5, arm: 2 });
  u('last_one', 'Last One Standing', 'belt', 3, A, 'Sold by Lord Omyt in Kemm’s mansion', '+4 Finesse, +5 Memory.', { fin: 4, mem: 5 });
  u('ruaney_boots', 'Lord Ruaney’s Boots', 'boots', 3, A, 'In the Doctor’s basement, in a locked chest that opens when you cast Blood Rain. Another chest there holds Kvyn’s set, and opening one locks the other', '+7 Finesse, +10% air resistance.', { fin: 7, res: 1 });
  u('ruaney_legs', 'Lord Ruaney’s Britches', 'legs', 3, A, 'In the same chest as his boots. Cast Blood Rain on it', '+3 Wits, +2 Scoundrel, +6 initiative.', { wits: 3, ab: 2, init: 6 });
  u('kallisteis', 'Kallisteis Boots', 'boots', 3, A, 'Sold by Aravae, on the right after the bridge to the cathedral', '+3 Finesse, +2 Wits, +1 Scoundrel. Stops knockdown and crippling.', { fin: 3, wits: 2, ab: 1, imm: 3 });
  u('domoh', 'Domoh Dumora', 'melee', 3, A, 'By the dog’s basket on the balcony outside Arhu’s chambers. It lies under the stones, so cast Apportation. Some players found it on the grass below instead, at X 371, Y 443', 'Dagger: +3 Finesse, +2 Wits, +2 Scoundrel, +1 Dual Wielding, 10% critical chance.', { fin: 3, wits: 2, ab: 3, crit: 2.5, wpn: 9 }, 'Daggers');
  u('dorav', 'Dorav Rav', 'chest', 3, A, 'On the skeleton named Unknown in the Death Room under Lucian’s temple. You get there through the Path of Blood', '+5 Strength, +2 Finesse, +2 Constitution, +2 Warfare, +1 Polymorph and extra health.', { str: 5, con: 3.5, ab: 3, arm: 5 });
  u('rutoma', 'Rutoma Rivelleis', 'amulet', 3, A, 'Sold by Cat the Appraiser, bottom floor of Kemm’s mansion', '+5 Strength, +2 Polymorph, +1 Retribution, +20% earth resistance.', { str: 5, ab: 2, res: 1.5 });
  u('voor', 'Voor d’Lamas', 'melee', 3, A, 'Sold by Fionola, near X 275, Y 283', 'Two-handed mace, level 18 or 19: +3 Strength, +2 Warfare, +2 Constitution, 25% critical chance.', { str: 3, ab: 2, con: 2, crit: 6, wpn: 10 }, 'Two-handers');
  u('falone', 'Falone Scythe', 'melee', 3, A, 'Held by the angel statue in the cathedral. You have to steal it: open the waypoint inside first, sneak in with your thief, then teleport out', 'From level 20: +3 Strength, +2 Warfare, +1 Two-Handed, 20% critical chance.', { str: 3, ab: 3, crit: 5, wpn: 11 }, 'Two-handers');
  u('soft_touch', 'Soft Touch', 'gloves', 3, A, 'Sold by an unarmed elf near X 330, Y 373, who also has Rancour', '+5 Intelligence, +5 Memory. Also grants a healing skill.', { int: 5, mem: 5 });
  u('luronta', 'Luronta Temva', 'legs', 3, A, 'Keyran, a merchant in the square. The guide warns it is very hard to get', '+2 to five attributes, +2 Aerotheurge, +10% air resistance.', { int: 2, con: 2, wits: 2, ab: 1, res: 1 });
  u('rancour', 'Rancour', 'melee', 3, A, 'Sold by an unarmed elf near X 330, Y 373', 'Dagger: +3 Wits, +3 Finesse, 25% critical chance. You need Finesse 14 to hold it, counting its own bonus.', { wits: 3, crit: 6.5, wpn: 3 }, 'Daggers');
  u('falone_girt', 'Falone Girt', 'amulet', 3, A, 'In the golden chest at the front of the wrecked ship in the harbour', '+5 Intelligence, +1 Pyrokinetic, +1 Geomancer, 10% fire and poison resistance.', { int: 5, ab: 2, res: 1.5 });
  u('maflin', 'An Maflin', 'offhand', 3, A, 'Linder Kemm’s vault, by the altar in the secret room', '+5 Strength, +2 Constitution, +6 initiative, and grants Flay Skin. It reflected projectiles only before the Definitive Edition, so older guides overrate it for casters.', { str: 5, con: 2, init: 6, arm: 5 }, 'Shields');
  u('ruvola', 'Ruvola', 'chest', 3, A, 'Kemm’s vault, in the secret room behind the paintings of Lucian. It is in the chest on the left', '+2 Summoning, +2 Constitution, +2 Wits, extra health and 10% resistance to four elements. Hurts whoever hits you up close.', { ab: 2, con: 3.5, wits: 2, res: 3, arm: 3 });
  u('kvyn', 'Kvyn’s Hands', 'gloves', 3, A, 'In the Doctor’s basement, in a locked chest that opens when you cast Blood Rain. Another chest there holds Lord Ruaney’s set, and opening one locks the other', '+7 Strength, +2 Two-Handed, +10% water resistance.', { str: 7, ab: 2, res: 1 });

  // Kinds of loot. The same bonus grows with the level of the item, so replace it often.
  const loot = (id, name, slot, fx, p, kind = '') => [1, 2, 3].forEach(n => { out[id + n] = { name, slot, act: n, area: 'Shops and loot', where: ['Random. Check traders again after every level'], fx, kind, p: Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v * [1, 2, 3][n - 1]])), rarity: 'rare', label: 'Loot to watch for', generic: true }; });
  const attr = { fin: 'Finesse', str: 'Strength', int: 'Intelligence', con: 'Constitution' }, wants = { fin: 'Warfare, Scoundrel or Wits', str: 'Warfare, Scoundrel or Wits', int: 'Wits, critical chance, or a school you use', con: 'Summoning, Geomancer or Pyrokinetic, then Wits and initiative' };
  const best = { fin: ['Leather', 1.5], str: ['Heavy', 3], int: ['Robes', 1.5], con: ['Robes', 1.5] };
  for (const [k, n] of Object.entries(attr)) {
    for (const [slot, name] of [['head', 'Helmet'], ['chest', 'Armour'], ['gloves', 'Gloves'], ['legs', 'Leggings'], ['boots', 'Boots']]) loot(`${k}_${slot}`, `${name} with ${n}`, slot, `Also good: ${wants[k]}.${slot === 'boots' ? ' Add Nails to boots so you never slip on ice.' : ''}`, { [k]: .8, arm: (slot === 'chest' ? 2 : 1) * best[k][1] / 1.5 }, slot === 'chest' ? best[k][0] : '');
    loot(`${k}_belt`, `Belt with ${n} or critical chance`, 'belt', `Also good: ${wants[k]}.`, { [k]: .5, crit: .6 });
    loot(`${k}_amulet`, `Amulet with ${n}`, 'amulet', `Take one with a rune slot. Also good: ${wants[k]}. In Fort Joy, collars block amulets until you remove them.`, { [k]: .7, ab: .3 });
  }
  loot('war_ring', 'Ring with Warfare or Scoundrel', 'ring', 'Wits is the next best.', { ab: .6 });
  loot('wits_ring', 'Ring with Wits or critical chance', 'ring', 'A rune slot is worth more than a small bonus.', { wits: .8, crit: .4 });
  loot('school_ring', 'Ring with a magic school you use', 'ring', 'Frees points you can move with the mirror on the Lady Vengeance.', { ab: .6 });
  loot('bow', 'Bow or crossbow with critical chance', 'melee', 'Critical chance, Finesse or Ranged, with a rune slot. Damage matters most, so upgrade every level or two.', { wpn: 3.6 }, 'Bows');
  loot('dagger', 'Dagger with Finesse', 'melee', 'Finesse or Dual Wielding, or one that grants Sawtooth Knife. Upgrade every level or two.', { wpn: 3.3 }, 'Daggers');
  loot('twohander', 'Two-hander with critical chance', 'melee', 'Critical chance, Strength or Two-Handed, with a rune slot. Upgrade every level or two.', { wpn: 3.8 }, 'Two-handers');
  loot('wand', 'Wand with Intelligence', 'melee', 'Your spells ignore weapon damage, so keep a wand with good bonuses for as long as you like.', { int: .8, crit: .8, wpn: 1 }, 'Wands');
  loot('onehander', 'One-hander with bonuses', 'melee', 'Look at the bonuses, not the damage: Necromancer skills ignore the weapon.', { ab: .5, crit: .7, wpn: 1 }, 'One-handers');
  loot('sword', 'One-hander with Strength', 'melee', 'Sword, axe or mace. Strength, Single-Handed or critical chance, with a rune slot. Upgrade every level or two.', { wpn: 3, str: .5 }, 'One-handers');
  loot('shield', 'Shield with initiative or Constitution', 'offhand', 'Buy a new one every few levels: its armour is most of your protection.', { arm: 1.8, init: .7 }, 'Shields');
  const rune = (id, name, slot, fx, p) => [2, 3].forEach(n => { out[id + n] = { name, slot, act: n, area: 'Runes', where: ['Buy, find or craft it. Two of one size and Pixie Dust make the next size'], fx, kind: '', p: Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v * (n - 1)])), rarity: 'uncommon', label: 'Rune', generic: true }; });
  for (const [k, n] of Object.entries(attr)) if (k !== 'con') rune(`${k}_armrune`, `Armour runes, ${n} frame`, 'boost2', `Each armour rune with this frame gives +2 or +3 ${n}, plus armour or resistance.`, { [k]: 3, res: .8 });
  rune('con_armrune', 'Venom armour runes, Mystical frame', 'boost2', 'Each gives +1 Summoning and poison resistance.', { ab: 1, res: 1.5 });
  rune('orb_weprune', 'Source Orb in the weapon', 'boost1', 'Grants Venomous Aura: poison damage on the whole party’s weapon hits, and on your summons.', { ab: 1 });
  rune('orb_amrune', 'Source Orb in the amulet', 'boost3', 'Grants Evasive Aura, which makes everyone near you very hard to hit with weapons.', { res: 2 });
  rune('war_weprune', 'Masterwork weapon rune, Wits frame', 'boost1', 'More physical damage, and +2 or +3 Wits.', { wpn: 2, wits: 1.3 });
  rune('int_weprune', 'Flame weapon rune, Intelligence frame', 'boost1', 'The frame gives +2 or +3 Intelligence. That is what a caster wants from it.', { int: 1.4 });
  rune('fire_amrune', 'Flame amulet rune, Pyrokinetic frame', 'boost3', 'Critical chance, and +1 Pyrokinetic: enough to learn Haste and Peace of Mind.', { crit: 1.4, ab: .6 });
  rune('int_amrune', 'Flame amulet rune, Intelligence frame', 'boost3', 'Critical chance, and +2 or +3 Intelligence.', { crit: 1.4, int: 1.3 });
  return out;
})();
