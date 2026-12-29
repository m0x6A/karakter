// The run as a checklist. Order and levels follow DoomyDoom's Honour walkthrough; story items and stones follow Ordained's achievement guide.
globalThis.DOS_ROUTE = (() => {
  const out = [], add = (act, group, list) => list.forEach(([key, title, level, text]) => out.push({ key, act, group, title, level, text }));
  add(1, 'Route', [
    ['r-beach', 'Landing beach and first dungeon', '1–2', 'Use your grenade and scroll in the first fight. Stay out of the water against the dungeon boss.'],
    ['r-cyseal', 'Loot and quest in Cyseal', '2–4', 'Paintings and gold dishes pay for your first skillbooks. Get Madora, Jahan or Bairdotr before you leave the city.'],
    ['r-light', 'Lighthouse', '4–5', 'Kill archers first, they freeze you. Block their path with burning oil barrels. The Ghoul resists magic, so hit it with weapons.'],
    ['r-twin', 'Twin dungeons and north forest', '5–6', 'Do not split two and two: each dungeon ends in a fight. Bring everyone together with the pyramids.'],
    ['r-orc', 'Orc beach', '6–7', 'Cross the mines by throwing something ahead of you. Drop oil barrels to slow the charge.'],
    ['r-cove', 'Black Cove and Pontius', '7–8', 'The fight starts from very far away and he drops barrels on you. Get one fighter close, unseen, then bring the rest by pyramid.'],
    ['r-hut', 'Mortician’s hut and Baron of Bones', '7–8', 'Six level 7 skeletons guard the road. Get off the stairs before the Baron finishes talking.'],
    ['r-spark', 'SparkMaster 5000', '8–9', 'It can be frozen and stunned. Get Arhu’s Universal Controller and manual first.'],
    ['r-evelyn', 'Evelyn’s lair', '8–9', 'Freeze her early. Her Shackles of Pain send her damage to you, so be careful who hits her.'],
    ['r-braccus', 'Burning church and Braccus Rex', '9–10', 'Use Rain at the church. Spread out, and let a summon draw his meteors.'],
  ]);
  add(1, 'Before you leave Cyseal', [
    ['p-shovel', 'Shovel, glass, mortar and hammer', '', 'Shovel at the cemetery or beach shrine. Identifying glass in the Legion kitchen. Mortar and pestle at Cylia’s stall. Hammer and ink pot in Arhu’s study.'],
    ['p-pyramids', 'Both teleporter pyramids', '', 'Arhu gives you the red one. Use it, and pick up the blue one from the bathroom floor.'],
    ['p-scrolls', 'Resurrect scrolls on everyone', '', 'You cannot reach a dead character’s bags during a fight, so do not keep them all in one place.'],
    ['p-traits', 'Immunities from your choices', '', 'Blunt stops charm, Spiritual stops fear, Forgiving stops curses. Righteous gives +1 Leadership and Pragmatic +1 Crafting.'],
    ['p-shell', 'The talking clam', '', 'Ishmashell lies on the shore south-east of Tranquil Beach. Throwing him back earns an achievement, keeping him moves you towards Egotistical.'],
    ['p-rubies', 'Two rubies at Esmeralda’s', '', 'In the stone collection upstairs. Save them to add resistances to armour.'],
    ['p-head', 'Take the Talking Head', '', 'Finish Warming the Crowd, then take it from Reginald’s stage. You need it for Zombie Nick.'],
    ['p-will', 'Keep Blossius’ Will', '', 'From the ruined mill north-east of the city. Do not change it: Marisa in Silverglen wants the original.'],
    ['p-chest1', 'Sister chest 1 of 4', '', 'Beside the Legion kitchen in Cyseal. You need all four to open the Last Chest.'],
  ]);
  const stones = (act, list) => add(act, 'Star and Blood Stones', list.map((x, i) => [`s-${act}-${i}`, x[0], '', x[1]]));
  stones(1, [['Murder room', 'King Crab Inn. Works when you walk up to it.'], ['Evelyn at the clinic', 'Let her heal Boris or Steven.'], ['Pontius Pirate’s chest', 'On the wrecked ship. His key opens it. Then use the stone from your bag.'], ['Braccus Rex’s belongings', 'The Personal Belongings chest in his room. Loot his key.'], ['Road to Luculla', 'By the dead cultists next to the waypoint.']]);
  add(2, 'Route', [
    ['r-silver', 'Silverglen', '10', 'Restock on adept skillbooks. Get to level 10 before you explore further.'],
    ['r-witch', 'White Witch’s cabin and south Hiberheim', '10–12', 'Pet Pal helps with the mushrooms by the barrier. Bring Avatar of Storms against stuns.'],
    ['r-hib', 'Hiberheim prison and Boreas', '12–15', 'Bring slip-proof boots and some fire damage. Against Boreas use weapons or poison: the wrong element heals him.'],
    ['r-village', 'Immaculate village and cathedral', '13–15', 'Get the Tenebrium book from Attenberah’s workshop before the mines. Mangoth’s demons have many action points.'],
    ['r-mines', 'Luculla Mines', '13–15', 'Pyramids do not work here. The Death Knights cannot be hurt yet: sneak past, and run when the mine falls.'],
    ['r-high', 'Highlands and the Immaculate Trial', '15–16', 'Slow immunity helps your casters. The Spider Queen is weak to crushing damage.'],
    ['r-goblin', 'Goblin village, Maradino and the Troll King', '15–17', 'Goblins act early, so start out of their sight. The Troll King is very weak to crushing damage.'],
    ['r-rift', 'Close the Rift', '15–17', 'Break the giant Blood Stone with a Tenebrium weapon that has no element. Spells heal it.'],
  ]);
  add(2, 'Keep or collect', [
    ['p-herb', 'Keep one Stardust Herb', '', 'As the plant, not ground up. It calls the Weresheep later.'],
    ['p-spell', 'Leandra’s Spell and the vial of her blood', '', 'From the mines and the cathedral. Combine one of each to make the Death Knight Bane skillbook.'],
    ['p-tene', 'Learn to handle Tenebrium', '', 'From the book in Attenberah’s workshop, or by giving Brandon ore in Silverglen. Touching it before that makes you ill.'],
    ['p-chest2', 'Sister chests 2 and 3', '', 'One in the library at the end of the portal maze in Luculla. One just south of the Cave waypoint in Hiberheim.'],
  ]);
  stones(2, [['Immaculate Trial', 'At the bottom of the stairs.'], ['Loic’s cellar, first', 'On the west shelves. Using a Blood Stone also heals everyone, so some players save these.'], ['Loic’s cellar, second', 'On the same shelves.'], ['Iron Maiden', 'Hiberheim prison. Attack the maiden itself.'], ['Boreas’ treasure vault', 'Past the sentinels.'], ['Maradino’s study', 'Read the book named Book to open the wall.'], ['Goblin totem', 'Destroy the totem in the village.'], ['Mangoth', 'In the cathedral, after the fight.']]);
  add(3, 'Route', [
    ['r-edge', 'Hunter’s Edge', '17–19', 'Mostly quests. Jahrl’s men cannot be knocked down, so freeze them.'],
    ['r-tomb', 'King’s Tomb', '17–19', 'One step off the path kills at once. You need about 14 Perception to see it.'],
    ['r-wizard', 'Wizard’s House', '17–19', 'Stay off the visible plates. Take the Spectral Amulet: you need it to cross the toxic log.'],
    ['r-swamp', 'Swamp and Balberith', '19–20', 'Pop the flying eyes from far away. Refuse Balberith’s deals and take the Magic Rune Stone.'],
    ['r-sheep', 'The Weresheep', '19–20', 'About 6,000 health, but it can be knocked down again and again.'],
    ['r-dead', 'Temple of the Dead and Cassandra', '19–20', 'The entrance kills the living. Send a pyramid through and follow it. Burn her bones before you fight her.'],
    ['r-source', 'Source Temple and the Trial', '19–20', 'You need the Magic Rune Stone, and the Homestead chapel open.'],
    ['r-garden', 'First Garden', '20+', 'No way back and no pyramids. Finish everything else first.'],
    ['r-leandra', 'Death Knights and Leandra', '20+', 'Cast Death Knight Bane on them before the fight if you can. Invulnerability saves you here.'],
    ['r-dragon', 'Void Dragon', '20+', 'Protect Astarte above all. The dragon resists Tenebrium.'],
  ]);
  add(3, 'Keep or collect', [
    ['p-titan', 'Titan Dictionary', '', 'In the Wizard’s House. Read it before the King’s Tomb.'],
    ['p-chest4', 'Sister chest 4, then the Last Chest', '', 'In the bushes east of the Wizard’s House. The answers are on the parchments in the four chests.'],
    ['p-wolf', 'Save a talent point for Wolfpack', '', 'If you want that achievement, take Lone Wolf at the academy, just before the end.'],
  ]);
  stones(3, [['Knight’s Tomb', 'In the sarcophagus at the back.'], ['Temple of the Dead', 'In the left eye of the stone head, behind the grave.'], ['Source Temple', 'Dig by the north-west wall near the vases.'], ['Zandalor’s amulet', 'Works when you reach him.']]);
  return out;
})();
