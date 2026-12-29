// Order and levels follow the quests-by-level list in an Honour Mode walkthrough on Steam. Fight tips are from gamepressure.com, in our own words.
globalThis.DOS2_ROUTE = (() => {
  const out = [], add = (act, group, list) => list.forEach(([key, title, level, text]) => out.push({ key, act, group, title, level, text }));
  add(1, 'Route', [
    ['q-beach', 'Beach and Fort Joy camp', '1–3', 'Talk to everyone before you fight anyone. Spread out against the frogs and the thugs at the kitchen.'],
    ['q-croc', 'Crocodiles and the teleport gloves', '3', 'Gawin’s quest. Buy his Aerotheurge books first: he leaves when it is done.'],
    ['q-arena', 'Arena under the camp', '3', 'Wait for level 3 or 4. Take the platforms for height, spread out, and kill the archer first.'],
    ['q-slugs', 'Fire slugs, hounds and the ghost’s jar', '4', 'Withermoore’s jar also leads to a piece of the Tyrant’s armour.'],
    ['q-kniles', 'Kniles the Flenser', '5', 'Kill him within two turns, before his golems break out. The golems have no armour, so freeze them or knock them down.'],
    ['q-orivand', 'High Judge Orivand', '5', 'Optional, but good loot. Keep him busy with a tough fighter, and watch the two mages higher up.'],
    ['q-sanct', 'Amadia’s Sanctuary, collars off', '6', 'New traders, and you can wear amulets once the collars are gone.'],
    ['q-vault', 'Vault of Braccus Rex and the salamanders', '6', 'Afterwards, dig on the salamander beach for three good items.'],
    ['q-pigs', 'Burning pigs, Gargoyle’s Maze and Gareth', '7', 'Bless each pig. A skeleton attacks when you finish.'],
    ['q-radeka', 'Radeka the Witch', '8', 'Send a fighter straight at her and keep her on the ground. Freeze her corpses before they explode.'],
    ['q-deep', 'Voidwoken Deep-Dweller', '8', 'Very hard. Teleport the undead swashbuckler far away, then kill the Deep-Dweller. Don’t heal while you have Decaying.'],
    ['q-slane', 'Slane the Winter Dragon', '8', 'Fight him only if you want the Fang. Bring fire and resist ice.'],
    ['q-alex', 'Bishop Alexandar', '8', 'Ask Gareth for two Seekers first. Kill the Gheist, then Alexandar. Leave the worm to the Magisters.'],
    ['q-ship', 'Dallis on the Lady Vengeance', '9', 'Survive a few turns and protect Malady. Kill the two Gheists and ignore Dallis.'],
  ]);
  add(1, 'Before you leave Fort Joy', [
    ['k-vendors', 'Buy the skillbooks you need', '', 'Traders can die or leave. Sebille will try to kill Stingtail, who sells the fire books.'],
    ['k-tyrant', 'Tyrant’s armour, five pieces', '', 'Withermoore’s passage, Madman’s Enclave, the ruins by Gareth, the maze tower and the beach tower. Each is cursed until one person wears all five.'],
    ['k-petpal', 'Pet Pal on someone', '', 'Animals know where things are buried, and start several quests.'],
    ['k-res', 'Resurrection scrolls on everyone', '', 'Honour Mode has one save. Never keep them all on one person.'],
    ['k-cat', 'The black cat', '', 'Get it out of the fort alive, and whoever it follows can summon it.'],
    ['k-wands', 'Purging Wands', '', 'From Radeka’s cave. They clear the Shriekers on the way to Alexandar.'],
  ]);
  add(2, 'Route', [
    ['q-drift', 'Driftwood and the road there', '9–10', 'Talk and trade first: it is the fastest safe experience here.'],
    ['q-siva', 'Siva and the first ritual', '10', 'Save her from the execution. The ritual gives Spirit Vision and more Source.'],
    ['q-dorotya', 'Dorotya and the Undertavern', '11', 'The spider’s kiss swaps attributes for good. Most of these builds want Wits for Constitution.'],
    ['q-darena', 'Driftwood Arena', '11', 'You start blind. Use spells and summons, which don’t care.'],
    ['q-mordus', 'Wrecker’s Cave and Mordus', '12', 'Go all in on Mordus. At about a third of his health he turns into a monster, so keep him knocked down or frozen.'],
    ['q-stone', 'Stonegarden and the heroes’ tombs', '12–13', 'Touching the tombs starts a fight you must win twice. Their buried gear is worth it.'],
    ['q-pits', 'The Blackpits', '13', 'Oil and fire everywhere. Stand off the oil, bring fire resistance, and keep Gwydian alive.'],
    ['q-clois', 'Cloisterwood', '13–14', 'Blackroot for your second ritual grows by the waypoint shrine.'],
    ['q-alice', 'Alice Alisceon and the Abomination', '14', 'Take out the wolves first, or stop the Abomination: each wolf makes it hit harder.'],
    ['q-saw', 'Lone Wolves at the Sawmill', '14–15', 'Pick them off group by group and keep the high ground.'],
    ['q-elves', 'Elven camp and Paradise Downs', '15', 'The big undead takes over one of you if your magic armour is gone. Spread out and keep it up.'],
    ['q-moon', 'Bloodmoon Island', '16', 'Do the masters’ quests before you sail. This is the last place to catch up on levels.'],
  ]);
  add(2, 'Keep or collect', [
    ['k-swap', 'Move points with the mirror', '', 'On the lower deck of the Lady Vengeance. It is free, so rebuild whenever gear covers a requirement.'],
    ['k-source', 'Three Source points for everyone', '', 'From the Source masters in this part. The late skills need them.'],
    ['k-schem', 'Swornbreaker tablet', '', 'In the Blackpits mine. The other two parts are on the Nameless Isle.'],
    ['k-anath', 'Unusual Artifact and Unusual Blade', '', 'Johanna’s tomb and the Bloodmoon archive. Tarquin turns them into Anathema, a two-handed sword.'],
    ['k-art', 'Eternal Artefacts', '', 'Strong runes, but few, and you can’t take them out again. One is in the Ancient Temple, right of the entrance. Decide who gets them.'],
    ['k-frame', 'Rune frames', '', 'Spare runes are cheap here. Fill every slot before you leave.'],
  ]);
  add(3, 'Route', [
    ['q-isle', 'Nameless Isle and the temples', '16–17', 'Gather clues at the race temples. You need them for the Lunar Shrine.'],
    ['q-sallow', 'Alexandar or the Sallow Man', '18', 'Helping one means fighting the other. The Sallow Man comes back once. Bless removes his curse.'],
    ['q-acad', 'The Academy and Arena of the One', '18', 'The guardians shoot in straight lines, so spread out. Afterwards, one fast character runs for the exit. Lava kills at once.'],
    ['q-arx', 'Arx streets and harbour', '18–19', 'Clear the easy quests first. You want level 20 before the big fights.'],
    ['q-isbeil', 'Isbeil', '19', 'You start in a poison pit. Jump out, then knock her down: she has little physical armour.'],
    ['q-doctor', 'The Doctor', '20', 'Attack instead of talking. Freeze or stun him before his first turn, or he changes form.'],
    ['q-kemm', 'Kemm’s vault, Karon and Arhu', '20', 'Finish statues with Source Vampirism. In the Kemm fight, get Arhu out of the way and kill the two on the hill first.'],
    ['q-hammer', 'Path of Blood and the levers', '20–21', 'Levers: Potency, Order, Wisdom, Empathy, Righteousness. The puppets only die to Source Vampirism.'],
    ['q-final', 'The last fight', '21', 'Your Source never runs out here. Hit Dallis with your biggest skills, then let the two sides fight each other.'],
  ]);
  add(3, 'Keep or collect', [
    ['k-apport', 'An Apportation scroll', '', 'It pulls Domoh Dumora, the rogue’s dagger, out from under the stones by Arhu’s chambers.'],
    ['k-lessons', 'Academy lessons', '', 'Each lesson gives +5 to one attribute and takes 5 from another. Archers and rogues take Finesse, casters Intelligence or Memory, fighters Strength.'],
    ['k-sworn', 'Swornbreaker, last two parts', '', 'The hilt is in the Sallow Man’s war room. The blade is at the Arena of the One.'],
    ['k-paint', 'Unusual Painting', '', 'In the Thieves’ Guild under Arx. It opens the secret room in Kemm’s vault.'],
    ['k-bloodrain', 'Someone with Blood Rain', '', 'It opens Lord Ruaney’s chest in the Doctor’s basement, and the Path of Blood needs blood too.'],
    ['k-candles', 'Buy from Friel early', '', 'He is the only Polymorph trader we know of in Arx, and the candle choice in the Doctor’s quest can kill him.'],
  ]);
  return out;
})();
