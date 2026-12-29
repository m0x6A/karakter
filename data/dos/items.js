// What to find, craft or watch for. Loot in this game is random, so most entries are crafted gear or a kind of bonus to look for.
// `p` holds the bonuses as numbers for the power estimate: attributes, wpn weapon damage, arm armour, res resistance, imm immunity,
// ap action points, mov movement, init initiative, crit, ab ability ranks, mon a summon, all any attribute, pts ability points.
globalThis.DOS_ITEMS = (() => {
  const out = {};
  const add = (id, name, slot, act, area, where, fx, p, o = {}) => { out[id] = { name, slot, act, area, where: [where], fx, p, rarity: 'rare', label: 'Loot to watch for', kind: '', generic: true, ...o }; };
  const unique = { rarity: 'legendary', label: 'One per run', generic: false };
  const made = { rarity: 'uncommon', label: 'Crafted' };

  // One per run
  add('rift_oglers', 'Rift Oglers', 'head', 1, 'Landing beach', 'In the red backpack behind some crates, before the first dungeon', '+1 Lucky Charm. Wear it to open chests, then swap back to your fighting helmet.', { ab: .5 }, unique);
  add('orc_armour', 'Orc armour', 'chest', 1, 'Orc beach', 'Dig it up during The Grieving Orc. Bring a shovel, and look behind the puddle to the left', 'Level 6 armour you can reach much earlier. It lasts until about level 13. Digging in front of the orc starts a fight.', { arm: 7, str: 1 }, { ...unique, kind: 'Heavy' });
  add('orc_helmet', 'Orc helmet', 'head', 1, 'Orc beach', 'Comes with the orc gear from The Grieving Orc', '+Perception. Good for finding traps and hidden loot.', { arm: 2, per: 1 }, unique);
  add('nick', 'Zombie Nick', 'summon', 1, 'Black Cove', 'Take the Talking Head from Reginald’s stage in Cyseal, then give it to Headless Nick', 'A skillbook that summons Nick. It has no ability requirement, but only one person can learn it.', { mon: 4 }, { ...unique, label: 'One per run: skillbook' });
  add('tome_attr', 'Attribute book', 'tome1', 1, 'Homestead', 'Sold by the Teller of Secrets. In Honour Mode both books cost about 13,000 to 15,000 gold together', '+1 attribute point for whoever reads it.', { all: 1 }, { ...unique, label: 'One per run: read once' });
  add('tome_abil', 'Ability book', 'tome2', 1, 'Homestead', 'Sold by the Teller of Secrets. In Honour Mode both books cost about 13,000 to 15,000 gold together', '+3 ability points for whoever reads it.', { pts: 3 }, { ...unique, label: 'One per run: read once' });
  add('scope', 'Scope', 'boost', 1, 'Cyseal', 'Not guaranteed. Check every trader, starting with Conrad on his ship in the harbour', 'Combine with a bow for +Perception.', { per: 2 }, { ...unique, label: 'Rare ingredient' });
  add('spice', 'Joshua Spice', 'boost', 1, 'Cyseal', 'Not guaranteed. Check every trader, starting with Conrad on his ship in the harbour', 'Combine with a weapon for a stronger fire bonus than an essence gives. Save it for your last weapon: the final boss resists Tenebrium.', { wpn: 4 }, { ...unique, label: 'Rare ingredient' });
  add('adv_bow', 'Adventurer’s Bow, upgraded', 'melee', 2, 'Hiberheim', 'Players report the string near the broken sentinel by the Lava Pits, and the branch by the plant boss in Maradino’s lair', 'Add the string first, then the branch. With two upgrades it also gives +1 Loremaster and can lower armour. Needs high Dexterity.', { wpn: 11, dex: 1, ab: 1 }, { ...unique, kind: 'Bows' });
  add('trethon', 'Trethon’s Robe', 'chest', 3, 'Crafting', 'Combine Cloth Scraps with the one Mystery Dye, if you find it', '+Intelligence and resistance to everything, even poison and Tenebrium. It takes your level when made, so make it late.', { int: 2, res: 4, arm: 3 }, { ...unique, label: 'One per run: crafted', kind: 'Robes' });
  const sheep = 'Drop a Stardust Herb at the runed tree north of Thorny Ground, then deal with the Weresheep. Its wool is worked at a forge';
  add('sheep_head', 'Weresheep Helmet', 'head', 3, 'Phantom Forest', sheep, '+1 action point each turn. The whole set adds Dexterity, Perception and Speed +2, all resistances +22 and 150 health.', { ap: 1, per: 1, res: 1 }, { ...unique, label: 'One per run: set' });
  add('sheep_chest', 'Weresheep Armour', 'chest', 3, 'Phantom Forest', sheep, 'Main piece of the set. Best on Dexterity builds. The set also stops you being frozen.', { arm: 5, dex: 1, res: 2, imm: 1 }, { ...unique, label: 'One per run: set' });
  add('sheep_boots', 'Weresheep Boots', 'boots', 3, 'Phantom Forest', sheep, 'Part of the Weresheep set.', { spd: 1, arm: 1, res: 1 }, { ...unique, label: 'One per run: set' });
  add('sheep_bracers', 'Weresheep Bracers', 'gloves', 3, 'Phantom Forest', sheep, 'Part of the Weresheep set.', { dex: 1, spd: 1, res: 1 }, { ...unique, label: 'One per run: set' });

  // Crafted gear gets better as the crafter levels: +1 from level 8, +2 from 11, +3 from 19.
  const tier = (id, name, slot, recipe, key, fx, o = {}, wpn = 0) => [1, 2, 3].forEach(n => add(id + n, `${name} +${n}`, slot, n, 'Crafting', recipe, `${fx} +${n} from about level ${[8, 11, 19][n - 1]}, with Crafting or Blacksmithing at 5.${/random/.test(fx) ? '' : ' Bonuses are partly random, so make a few and keep the best.'}`, { [key]: n, ...(wpn ? { wpn: wpn + n * 2 } : {}) }, { ...made, ...o }));
  tier('sword', 'Two-handed sword, Strength', 'melee', 'Iron Bar with Iron Bar, then use the Large Iron Bar on an anvil', 'str', 'Crafted two-handers beat what traders sell.', { kind: 'Two-handers' }, 6);
  tier('bow', 'Bow, Speed', 'melee', 'Bowstring with Branch. Sinew with Sinew makes a Bowstring, a log with an axe makes a Branch', 'spd', 'Needs high Dexterity: about 11 at level 10 and 15 at level 20.', { kind: 'Bows' }, 5);
  tier('dagger', 'Dagger, Speed', 'melee', 'Use a Knife on an anvil', 'spd', 'Two of these are the best source of action points. Late ones need Dexterity 12.', { kind: 'Daggers' }, 4);
  tier('wand', 'Wand, Intelligence', 'melee', 'Inert Wand with an Essence', 'int', 'Carry two for the bonus, and spares of other elements.', { kind: 'Wands' }, 2);
  tier('robe', 'Robe, Intelligence', 'chest', 'Magic Needle and Thread with Cloth Scraps', 'int', 'Also sells very well.', { kind: 'Robes' });
  tier('eye_helm', 'Leather helmet, Perception', 'head', 'Creepy Eye with Pixie Dust, then with a Leather Helmet', 'per', 'Adds sight as well.');
  tier('eye_amulet', 'Eye amulet, Perception', 'amulet', 'Creepy Eye with Pixie Dust, then with Thread', 'per', 'Adds sight as well.');
  tier('skull_amulet', 'Skull amulet, Intelligence', 'amulet', 'Skull with Pixie Dust, then with Thread', 'int', 'Skulls also make Pixie Dust, so keep a few.');
  tier('claw_amulet', 'Claw amulet, Strength', 'amulet', 'Claw with Pixie Dust, then with Thread', 'str', 'A Sharp Claw works too.');
  tier('feather_ring', 'Feather ring, Perception', 'ring', 'Feather with Pixie Dust, then with a Ring Kit', 'per', 'More Perception is more action points at the start.');
  tier('rabbit_ring', 'Rabbit Paw ring, Speed', 'ring', 'Rabbit Paw with Pixie Dust, then with a Ring Kit', 'spd', 'A Lucky Rabbit Paw adds movement too.');
  tier('tusk_ring', 'Large Tusk ring, Intelligence', 'ring', 'Large Tusk with Pixie Dust, then with a Ring Kit', 'int', 'Adds resistance to air and poison.');
  tier('claw_belt', 'Claw belt, Strength', 'belt', 'Claw with Pixie Dust, then with Rope', 'str', 'A Sharp Claw works too.');
  tier('feather_belt', 'Fancy Feather belt, Dexterity', 'belt', 'Fancy Feather with Pixie Dust, then with Rope', 'dex', 'Adds initiative, and helps you reach a bow’s Dexterity.');
  tier('skull_belt', 'Skull belt, Constitution', 'belt', 'Skull with Pixie Dust, then with Rope', 'con', 'More health and a higher action point limit.');
  add('soul', 'Tormented Soul', 'boost', 1, 'Shops and loot', 'Rare. Buy every one you see, for example from Cylia in Cyseal', 'Combine with a weapon for Strength and Dexterity. The bonus grows with your level.', { str: 1, dex: 1 }, { label: 'Ingredient' });
  add('bowstring', 'Bowstring', 'boost', 1, 'Crafting', 'Sinew with Sinew', 'Combine with a bow you crafted for more damage.', { wpn: 2 }, { ...made, label: 'Ingredient' });
  add('tenebrium', 'Tenebrium Bar', 'boost', 2, 'Luculla Mines', 'Smelt the ore from the mines in a furnace', 'Combine with a weapon for a large damage bonus. Do not carry Tenebrium before you have the skill for it.', { wpn: 4 }, { ...made, label: 'Ingredient' });

  // Kinds of bonus worth buying or keeping
  const loot = (id, name, slot, fx, p, acts = [1, 2, 3], o = {}) => acts.forEach(n => add(id + n, name, slot, n, 'Shops and loot', 'Random. Check traders at every level up', fx, Object.fromEntries(Object.entries(p).map(([k, v]) => [k, v * [1, 1.8, 2.6][n - 1]])), o));
  loot('heavy', 'Heavy armour with resistances', 'chest', 'Look for burning or stun immunity. Use a Bottle of Oil on it to remove the movement penalty. The best late pieces need Armour Specialist.', { arm: 4, res: 1 }, [1, 2, 3], { kind: 'Heavy' });
  loot('leather', 'Leather armour with Dexterity', 'chest', 'Dexterity first, then Speed or Perception.', { arm: 2, dex: .8 });
  loot('str_helm', 'Helmet with Strength', 'head', 'Add a Ruby once your crafter has rank 5.', { arm: 1.5, str: .6 });
  loot('int_helm', 'Helmet with Intelligence', 'head', 'Add a Ruby once your crafter has rank 5.', { arm: 1, int: .6 });
  loot('dex_helm', 'Helmet with Dexterity', 'head', 'Dexterity or Perception.', { arm: 1, dex: .6 });
  loot('lead_helm', 'Helmet with +1 Leadership', 'head', 'At Leadership 5 nobody near the leader can be frightened.', { arm: 1, ab: 1.3 });
  loot('hit_bracers', 'Bracers with weapon skill', 'gloves', 'A free rank in Two-Handed, Bow or Dual Wielding, whichever you use.', { ab: 1, arm: .6 });
  loot('int_bracers', 'Bracers with Intelligence', 'gloves', 'Intelligence, or initiative early on.', { int: .6, arm: .4 });
  loot('craft_bracers', 'Bracers with +1 Crafting or Blacksmithing', 'gloves', 'Wear them while crafting. They save you several ability points.', { ab: .6 });
  loot('craft_belt', 'Belt with +1 Crafting or Blacksmithing', 'belt', 'Wear it while crafting. It saves you several ability points.', { ab: .6 });
  loot('boots', 'Boots with Speed or movement', 'boots', 'Later, any boots with +1 action point win. Add Nine Inch Nails so you never slip on ice: needs Crafting 5.', { spd: .7, mov: 1 });
  loot('legs', 'Leggings with Bodybuilding or Willpower', 'legs', 'Each rank makes you harder to knock down, stun or charm.', { ab: .7, con: .4 });
  loot('stun_ring', 'Ring that prevents stun or freeze', 'ring', 'Lets you fight inside your own mages’ spells.', { imm: 1.2 });
  loot('staff', 'Staves, one for each element', 'melee', 'Hit a puddle with an air staff to stun everything in it. A staff also lets a mage use Melee Power Stance.', { wpn: 3, int: .8 }, [1, 2, 3], { kind: 'Staves' });
  return out;
})();
DOS_ITEMS.tome_last = { ...DOS_ITEMS.tome_abil, name: 'Ability book, second copy', act: 3, area: 'Homestead', where: ['In the Last Chest at the Homestead. You need all four sister chests first'] };
