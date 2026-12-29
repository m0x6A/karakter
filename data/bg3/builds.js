// Loadouts per act, by item id. Edit freely: add a build by copying an entry.
globalThis.BG3_SOURCES = {
 "morgana": {
  "name": "Morgana Evelyn’s Honour Mode Party Template",
  "url": "https://drive.google.com/file/d/1iqPT3rGJ6-YFtMNot5GGkIVCYUS_hMjf/view",
  "by": "Morgana Evelyn",
  "channel": "https://www.youtube.com/@MorganaEvelyn"
 },
 "ggcombo": {
  "name": "GGCombo Patch 8 build guides",
  "url": "https://ggcombo.com/en/games/bg3/builds/",
  "by": "GGCombo"
 },
 "mindbreakers": {
  "name": "The Mindbreakers party guide (April 2024)",
  "url": "https://docs.google.com/document/d/1Lmfb4NAFMWrVoWpcj5ec6-LZ_GC9endYMePEF0llDS8/",
  "by": "/u/boachl"
 }
};
globalThis.BG3_BUILDS = [
 {
  "id": "me-stealth-archer",
  "name": "Stealth Archer",
  "split": "5 Gloom Stalker / 5 Assassin / 2 Fighter",
  "role": "Ranged burst",
  "source": "morgana",
  "page": 3,
  "stats": "Dex 17+2, Wis 16+1, Con 14 (EIP listing)",
  "feats": "Sharpshooter, +2 Dex",
  "elixir": "Bloodlust or Hill Giant Strength",
  "setup": [
   "Drakethroat_Glaive",
   "Shadeclinger_Armour"
  ],
  "tip": "Open from stealth with high initiative; magical darkness plus Eversight Ring keeps you hidden.",
  "variants": [
   {
    "id": "party",
    "name": "Party",
    "gear": {
     "1": {
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Yuan-Ti_Scale_Mail",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Broodmother's_Revenge",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Risky_Ring",
      "main": "Knife_of_the_Undermountain_King",
      "off": "Club_of_Hill_Giant_Strength",
      "ranged": "Titanstring_Bow"
     },
     "2": {
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Yuan-Ti_Scale_Mail",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Broodmother's_Revenge",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Risky_Ring",
      "main": "Knife_of_the_Undermountain_King",
      "off": "Club_of_Hill_Giant_Strength",
      "ranged": "Titanstring_Bow"
     },
     "3": {
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Bhaalist_Armour",
      "gloves": "Craterflesh_Gloves",
      "boots": "Boots_of_Stormy_Clamour",
      "amulet": "Broodmother's_Revenge",
      "ring1": "Risky_Ring",
      "main": "Dolor_Amarus",
      "off": "Dolor_Amarus",
      "ranged": "Titanstring_Bow"
     }
    }
   },
   {
    "id": "solo",
    "name": "Solo",
    "gear": {
     "1": {
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Yuan-Ti_Scale_Mail",
      "gloves": "Gloves_of_Belligerent_Skies",
      "boots": "Boots_of_Stormy_Clamour",
      "amulet": "Broodmother's_Revenge",
      "ring1": "Risky_Ring",
      "ring2": "Eversight_Ring",
      "main": "Knife_of_the_Undermountain_King",
      "off": "Club_of_Hill_Giant_Strength",
      "ranged": "Titanstring_Bow"
     },
     "2": {
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Yuan-Ti_Scale_Mail",
      "gloves": "Gloves_of_Belligerent_Skies",
      "boots": "Boots_of_Stormy_Clamour",
      "amulet": "Broodmother's_Revenge",
      "ring1": "Risky_Ring",
      "ring2": "Eversight_Ring",
      "main": "Knife_of_the_Undermountain_King",
      "off": "Club_of_Hill_Giant_Strength",
      "ranged": "Titanstring_Bow"
     },
     "3": {
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Bhaalist_Armour",
      "gloves": "Craterflesh_Gloves",
      "boots": "Boots_of_Stormy_Clamour",
      "amulet": "Amulet_of_Greater_Health",
      "ring1": "Risky_Ring",
      "ring2": "Eversight_Ring",
      "main": "Dolor_Amarus",
      "off": "Dolor_Amarus",
      "ranged": "Titanstring_Bow"
     }
    }
   }
  ],
  "alts": [
   "Coldbrim_Hat",
   "Helmet_of_Arcane_Acuity",
   "Silver_Pendant",
   "Amulet_of_Greater_Health",
   "Broodmother's_Revenge",
   "Cloak_of_Protection",
   "Wavemother's_Cloak",
   "The_Graceful_Cloth",
   "Gloves_of_Archery",
   "Winter's_Clutches",
   "Strange_Conduit_Ring",
   "Snowburst_Ring",
   "Shadow-Cloaked_Ring",
   "Adamantine_Shield"
  ]
 },
 {
  "id": "me-sorcadin",
  "name": "Sorcadin",
  "split": "6 Vengeance Paladin / 6 Shadow Sorcerer",
  "role": "Melee burst, control",
  "source": "morgana",
  "page": 12,
  "stats": "",
  "feats": "Alert, Savage Attacker",
  "elixir": "Bloodlust or Cloud Giant Strength",
  "setup": [
   "Drakethroat_Glaive",
   "Shadeclinger_Armour"
  ],
  "tip": "Quickened Booming Blade smites with an upcast Shadow Blade; control with Command and Hold.",
  "variants": [
   {
    "id": "blade",
    "name": "One-hander and shield",
    "gear": {
     "1": {
      "head": "Grymskull_Helm",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_the_Growling_Underdog",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Ring_of_Protection",
      "ring2": "Strange_Conduit_Ring",
      "main": "Phalar_Aluve",
      "off": "Adamantine_Shield",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "Cloak_of_Protection",
      "chest": "Flawed_Helldusk_Armour",
      "gloves": "Flawed_Helldusk_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Risky_Ring",
      "ring2": "Killer's_Sweetheart",
      "main": "Shadow_Blade_(weapon)",
      "off": "Sentinel_Shield",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Hood_of_the_Weave",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Helldusk_Armour",
      "gloves": "Craterflesh_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Persistence",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Feywild_Sparks",
      "main": "Shadow_Blade_(weapon)",
      "off": "Viconia's_Walking_Fortress",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "pierce",
    "name": "Piercing vulnerability",
    "gear": {
     "1": {
      "head": "Grymskull_Helm",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_the_Growling_Underdog",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Ring_of_Protection",
      "ring2": "Strange_Conduit_Ring",
      "main": "Phalar_Aluve",
      "off": "Adamantine_Shield",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "Cloak_of_Protection",
      "chest": "Flawed_Helldusk_Armour",
      "gloves": "Flawed_Helldusk_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Risky_Ring",
      "ring2": "Killer's_Sweetheart",
      "main": "Shadow_Blade_(weapon)",
      "off": "Sentinel_Shield",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Hood_of_the_Weave",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Bhaalist_Armour",
      "gloves": "Craterflesh_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Persistence",
      "ring1": "Shadow-Cloaked_Ring",
      "ring2": "Ring_of_Feywild_Sparks",
      "main": "Shar's_Spear_of_Evening",
      "off": "Viconia's_Walking_Fortress",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "2h",
    "name": "Two-handed",
    "gear": {
     "1": {
      "head": "Grymskull_Helm",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_the_Growling_Underdog",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Ring_of_Protection",
      "ring2": "Strange_Conduit_Ring",
      "main": "Svartlebee's_Woundseeker",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "Cloak_of_Protection",
      "chest": "Flawed_Helldusk_Armour",
      "gloves": "Gloves_of_Battlemage's_Power",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Risky_Ring",
      "ring2": "Killer's_Sweetheart",
      "main": "Halberd_of_Vigilance",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Helm_of_Balduran",
      "cloak": "Wavemother's_Cloak",
      "chest": "Armour_of_Persistence",
      "gloves": "Gauntlets_of_Hill_Giant_Strength",
      "amulet": "Amulet_of_Greater_Health",
      "boots": "Boots_of_Persistence",
      "ring1": "Ring_of_Protection",
      "ring2": "Killer's_Sweetheart",
      "main": "Balduran's_Giantslayer",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "Holy_Lance_Helm",
   "Diadem_of_Arcane_Synergy",
   "Breastplate_+1",
   "Luminous_Armour",
   "Dwarven_Splintmail",
   "Reaper's_Embrace",
   "Luminous_Gloves",
   "Dark_Justiciar_Gauntlets_(Uncommon)",
   "Dark_Justiciar_Gauntlets_(Rare)",
   "Helldusk_Boots",
   "Shadow-Cloaked_Ring",
   "Unseen_Menace",
   "Soulbreaker_Greatsword",
   "Doom_Hammer",
   "Dolor_Amarus",
   "Safeguard_Shield",
   "Ketheric's_Shield",
   "Vicious_Shortbow"
  ]
 },
 {
  "id": "me-ice-sorcerer",
  "name": "Ice Sorcerer",
  "split": "12 Draconic Sorcerer (White)",
  "role": "Caster, control",
  "source": "morgana",
  "page": 19,
  "stats": "",
  "feats": "+2 Cha, Dual Wielder, Elemental Adept: Cold",
  "elixir": "Bloodlust",
  "setup": [
   "Shadeclinger_Armour"
  ],
  "tip": "Wet the target, then twin or quicken Ray of Frost; Sleet Storm for control.",
  "variants": [
   {
    "id": "party",
    "name": "Party",
    "gear": {
     "1": {
      "head": "Coldbrim_Hat",
      "chest": "Potent_Robe",
      "gloves": "Winter's_Clutches",
      "amulet": "Necklace_of_Elemental_Augmentation",
      "boots": "Hoarfrost_Boots",
      "ring1": "Snowburst_Ring",
      "main": "Mourning_Frost",
      "off": "Melf's_First_Staff",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Coldbrim_Hat",
      "chest": "Potent_Robe",
      "gloves": "Winter's_Clutches",
      "amulet": "Necklace_of_Elemental_Augmentation",
      "boots": "Hoarfrost_Boots",
      "ring1": "Snowburst_Ring",
      "main": "Mourning_Frost",
      "off": "Melf's_First_Staff",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Birthright",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Potent_Robe",
      "gloves": "Spellmight_Gloves",
      "amulet": "Necklace_of_Elemental_Augmentation",
      "boots": "Hoarfrost_Boots",
      "ring1": "Snowburst_Ring",
      "ring2": "Ring_of_Feywild_Sparks",
      "main": "Markoheshkir",
      "off": "Mourning_Frost",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "solo",
    "name": "Solo",
    "gear": {
     "1": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Potent_Robe",
      "gloves": "Winter's_Clutches",
      "amulet": "Necklace_of_Elemental_Augmentation",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Snowburst_Ring",
      "ring2": "Risky_Ring",
      "main": "Mourning_Frost",
      "off": "Melf's_First_Staff",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Potent_Robe",
      "gloves": "Winter's_Clutches",
      "amulet": "Necklace_of_Elemental_Augmentation",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Snowburst_Ring",
      "ring2": "Risky_Ring",
      "main": "Mourning_Frost",
      "off": "Melf's_First_Staff",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Birthright",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Potent_Robe",
      "gloves": "Spellmight_Gloves",
      "amulet": "Necklace_of_Elemental_Augmentation",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Snowburst_Ring",
      "ring2": "Risky_Ring",
      "main": "Markoheshkir",
      "off": "Mourning_Frost",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "The_Protecty_Sparkswall",
   "Wavemother's_Cloak",
   "The_Spellsparkler",
   "Mourning_Frost",
   "Sentinel_Shield"
  ]
 },
 {
  "id": "me-tb-monk",
  "name": "Tavern Brawler Monk",
  "split": "9 Open Hand Monk / 3 Thief",
  "role": "Melee, stuns",
  "source": "morgana",
  "page": 24,
  "stats": "",
  "feats": "Tavern Brawler, Alert",
  "elixir": "Hill Giant, later Cloud Giant Strength",
  "setup": [
   "Shadeclinger_Armour"
  ],
  "tip": "Needs a Strength elixir from level 4. Stunning Strike removes turns.",
  "variants": [
   {
    "id": "party",
    "name": "Party",
    "gear": {
     "1": {
      "head": "Fistbreaker_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "The_Graceful_Cloth",
      "gloves": "The_Sparkle_Hands",
      "amulet": "Sentient_Amulet_(Rare)",
      "boots": "Evasive_Shoes",
      "ring1": "Ring_of_Flinging",
      "ring2": "Ring_of_Protection"
     },
     "2": {
      "head": "Fistbreaker_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "The_Graceful_Cloth",
      "gloves": "The_Sparkle_Hands",
      "amulet": "Sentient_Amulet_(Rare)",
      "boots": "Evasive_Shoes",
      "ring1": "Ring_of_Flinging",
      "ring2": "Ring_of_Protection"
     },
     "3": {
      "head": "Horns_of_the_Berserker",
      "cloak": "Cloak_of_Protection",
      "chest": "Vest_of_Soul_Rejuvenation",
      "gloves": "Gloves_of_Soul_Catching",
      "amulet": "Sentient_Amulet_(Very_Rare)",
      "boots": "Boots_of_Uninhibited_Kushigo",
      "ring1": "Ring_of_Flinging",
      "ring2": "Ring_of_Protection"
     }
    }
   },
   {
    "id": "solo",
    "name": "Solo (6 Monk / 4 Thief / 2 Fighter)",
    "gear": {
     "1": {
      "head": "Fistbreaker_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "The_Graceful_Cloth",
      "gloves": "The_Sparkle_Hands",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Ring_of_Free_Action",
      "ring2": "Ring_of_Protection"
     },
     "2": {
      "head": "Fistbreaker_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "The_Graceful_Cloth",
      "gloves": "The_Sparkle_Hands",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Ring_of_Free_Action",
      "ring2": "Ring_of_Protection"
     },
     "3": {
      "head": "Horns_of_the_Berserker",
      "cloak": "Cloak_of_Protection",
      "chest": "Vest_of_Soul_Rejuvenation",
      "gloves": "Gloves_of_Soul_Catching",
      "amulet": "Amulet_of_Greater_Health",
      "boots": "Boots_of_Uninhibited_Kushigo",
      "ring1": "Ring_of_Free_Action",
      "ring2": "Ring_of_Protection"
     }
    }
   }
  ],
  "alts": [
   "Gloves_of_Uninhibited_Kushigo",
   "Disintegrating_Night_Walkers",
   "Wavemother's_Cloak",
   "Crusher's_Ring",
   "Bow_of_Awareness",
   "Titanstring_Bow",
   "Adamantine_Mace",
   "Adamantine_Shield"
  ]
 },
 {
  "id": "me-battle-master",
  "name": "Battle Master Fighter",
  "split": "12 Fighter",
  "role": "Melee, simple",
  "source": "morgana",
  "page": 31,
  "stats": "",
  "feats": "Alert, Great Weapon Master, Savage Attacker",
  "elixir": "Bloodlust or Hill Giant Strength",
  "setup": [
   "Drakethroat_Glaive",
   "Shadeclinger_Armour"
  ],
  "tip": "The most forgiving with gear, so a good place to give up contested items.",
  "variants": [
   {
    "id": "party",
    "name": "Party",
    "gear": {
     "1": {
      "head": "Grymskull_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "Plate_Armour_+2",
      "gloves": "Flawed_Helldusk_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Crusher's_Ring",
      "ring2": "Ring_of_Protection",
      "main": "Halberd_of_Vigilance",
      "ranged": "Giantbreaker"
     },
     "2": {
      "head": "Grymskull_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "Plate_Armour_+2",
      "gloves": "Flawed_Helldusk_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Evasive_Shoes",
      "ring1": "Crusher's_Ring",
      "ring2": "Ring_of_Protection",
      "main": "Halberd_of_Vigilance",
      "ranged": "Giantbreaker"
     },
     "3": {
      "head": "Helm_of_Balduran",
      "cloak": "Cloak_of_Displacement",
      "chest": "Helldusk_Armour",
      "gloves": "Legacy_of_the_Masters",
      "amulet": "Amulet_of_Greater_Health",
      "boots": "Boots_of_Persistence",
      "ring1": "Crusher's_Ring",
      "main": "Balduran's_Giantslayer"
     }
    }
   },
   {
    "id": "solo",
    "name": "Solo",
    "gear": {
     "1": {
      "head": "Grymskull_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "Plate_Armour_+2",
      "gloves": "Flawed_Helldusk_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Free_Action",
      "main": "Soulbreaker_Greatsword",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Grymskull_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "Plate_Armour_+2",
      "gloves": "Flawed_Helldusk_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Free_Action",
      "main": "Soulbreaker_Greatsword",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Helm_of_Balduran",
      "cloak": "Cloak_of_Protection",
      "chest": "Helldusk_Armour",
      "gloves": "Legacy_of_the_Masters",
      "amulet": "Amulet_of_Greater_Health",
      "boots": "Boots_of_Persistence",
      "ring1": "Crusher's_Ring",
      "ring2": "Risky_Ring",
      "main": "Silver_Sword_of_the_Astral_Plane",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "Haste_Helm",
   "Adamantine_Splint_Armour",
   "Reaper's_Embrace",
   "Armour_of_Persistence",
   "Gloves_of_the_Growling_Underdog",
   "Gauntlets_of_the_Warmaster",
   "Gauntlets_of_Hill_Giant_Strength",
   "Boots_of_Speed",
   "Helldusk_Boots",
   "Wavemother's_Cloak",
   "Doom_Hammer",
   "Svartlebee's_Woundseeker",
   "Jorgoral's_Greatsword",
   "Unseen_Menace",
   "Halberd_of_Vigilance",
   "Balduran's_Giantslayer",
   "Titanstring_Bow"
  ]
 },
 {
  "id": "me-frost-giant",
  "name": "Frost Giant Barbarian",
  "split": "10 Giant Barbarian / 2 Fighter",
  "role": "Thrower, tank",
  "source": "morgana",
  "page": 36,
  "stats": "",
  "feats": "Tavern Brawler, Alert or Dual Wielder",
  "elixir": "Hill Giant, later Cloud Giant Strength",
  "setup": [
   "Shadeclinger_Armour"
  ],
  "tip": "Cold Elemental Cleaver, Winter’s Clutches and Coldbrim Hat stack frost until targets freeze.",
  "variants": [
   {
    "id": "cold",
    "name": "Cold",
    "gear": {
     "1": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Enraging_Heart_Garb",
      "gloves": "Winter's_Clutches",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Snowburst_Ring",
      "main": "Lightning_Jabber",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Enraging_Heart_Garb",
      "gloves": "Winter's_Clutches",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Snowburst_Ring",
      "main": "Lightning_Jabber",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Bonespike_Garb",
      "gloves": "Craterflesh_Gloves",
      "amulet": "Amulet_of_Greater_Health",
      "boots": "Bonespike_Boots",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Snowburst_Ring",
      "main": "Dwarven_Thrower",
      "off": "Rhapsody",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "lightning",
    "name": "Lightning",
    "gear": {
     "1": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Enraging_Heart_Garb",
      "gloves": "The_Sparkle_Hands",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Shadow-Cloaked_Ring",
      "ring2": "Snowburst_Ring",
      "main": "Lightning_Jabber",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Enraging_Heart_Garb",
      "gloves": "The_Sparkle_Hands",
      "amulet": "Periapt_of_Wound_Closure",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Shadow-Cloaked_Ring",
      "ring2": "Snowburst_Ring",
      "main": "Lightning_Jabber",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Coldbrim_Hat",
      "cloak": "Cloak_of_Protection",
      "chest": "Bonespike_Garb",
      "gloves": "Craterflesh_Gloves",
      "amulet": "Amulet_of_Greater_Health",
      "boots": "Bonespike_Boots",
      "ring1": "Shadow-Cloaked_Ring",
      "ring2": "Snowburst_Ring",
      "main": "Lightning_Jabber",
      "off": "Rhapsody",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "Cap_of_Wrath",
   "Fistbreaker_Helm",
   "The_Graceful_Cloth",
   "Gloves_of_Uninhibited_Kushigo",
   "Gloves_of_Crushing",
   "Wavemother's_Cloak",
   "Titanstring_Bow"
  ]
 },
 {
  "id": "me-bardadin",
  "name": "Bardadin",
  "split": "10 Swords Bard / 2 Paladin",
  "role": "Control, smites",
  "source": "morgana",
  "page": 41,
  "stats": "",
  "feats": "Alert, Savage Attacker",
  "elixir": "Bloodlust or Cloud Giant Strength",
  "setup": [
   "Drakethroat_Glaive",
   "Shadeclinger_Armour"
  ],
  "tip": "Build Arcane Acuity with attacks, then control as a bonus action with the Mystic Scoundrel ring.",
  "variants": [
   {
    "id": "good",
    "name": "Good",
    "gear": {
     "1": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "Cloak_of_Protection",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Archery",
      "amulet": "Broodmother's_Revenge",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Elemental_Infusion",
      "main": "Knife_of_the_Undermountain_King",
      "ranged": "Titanstring_Bow"
     },
     "2": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "Cloak_of_Protection",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Archery",
      "amulet": "Broodmother's_Revenge",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Elemental_Infusion",
      "main": "Knife_of_the_Undermountain_King",
      "ranged": "Titanstring_Bow"
     },
     "3": {
      "head": "Birthright",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Armour_of_Persistence",
      "gloves": "Legacy_of_the_Masters",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Band_of_the_Mystic_Scoundrel",
      "ring2": "Risky_Ring",
      "main": "Shadow_Blade_(weapon)",
      "off": "Viconia's_Walking_Fortress",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "evil",
    "name": "Evil",
    "gear": {
     "1": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Archery",
      "amulet": "Broodmother's_Revenge",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Elemental_Infusion",
      "main": "Halberd_of_Vigilance",
      "ranged": "Titanstring_Bow"
     },
     "2": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Archery",
      "amulet": "Broodmother's_Revenge",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Risky_Ring",
      "ring2": "Ring_of_Elemental_Infusion",
      "main": "Halberd_of_Vigilance",
      "ranged": "Titanstring_Bow"
     },
     "3": {
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "The_Deathstalker_Mantle",
      "chest": "Bhaalist_Armour",
      "gloves": "Craterflesh_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Band_of_the_Mystic_Scoundrel",
      "ring2": "Risky_Ring",
      "main": "Shar's_Spear_of_Evening",
      "ranged": "Titanstring_Bow"
     }
    }
   }
  ],
  "alts": [
   "Helldusk_Armour",
   "Boots_of_Genial_Striding",
   "Disintegrating_Night_Walkers",
   "Boots_of_Persistence",
   "Wavemother's_Cloak",
   "Strange_Conduit_Ring",
   "Ring_of_Absolute_Force",
   "Bow_of_the_Banshee",
   "Ne'er_Misser",
   "Hellfire_Hand_Crossbow"
  ]
 },
 {
  "id": "me-tempest-sorcerer",
  "name": "Tempest Sorcerer",
  "split": "2 Tempest Cleric / 10 Storm or Draconic Sorcerer",
  "role": "Caster burst",
  "source": "morgana",
  "page": 46,
  "stats": "",
  "feats": "Dual Wielder, then +2 Cha or Alert",
  "elixir": "Bloodlust or Vigilance",
  "setup": [
   "Shadeclinger_Armour"
  ],
  "tip": "Wet doubles lightning damage; Destructive Wrath makes it maximum.",
  "variants": [
   {
    "id": "lightning",
    "name": "Lightning",
    "gear": {
     "1": {
      "head": "The_Shadespell_Circlet",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Psychic_Spark",
      "boots": "The_Watersparkers",
      "ring1": "Ring_of_Protection",
      "ring2": "The_Sparkswall",
      "main": "Melf's_First_Staff",
      "off": "The_Spellsparkler",
      "ranged": "Hand_Crossbow_+1",
      "ranged2": "Hand_Crossbow_+1"
     },
     "2": {
      "head": "Fistbreaker_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Spineshudder_Amulet",
      "boots": "The_Watersparkers",
      "ring1": "Callous_Glow_Ring",
      "ring2": "The_Sparkswall",
      "main": "Melf's_First_Staff",
      "off": "The_Spellsparkler",
      "ranged": "Hand_Crossbow_+1",
      "ranged2": "Ne'er_Misser"
     },
     "3": {
      "head": "Birthright",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Helldusk_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Ring_of_Feywild_Sparks",
      "main": "Markoheshkir",
      "off": "Rhapsody",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "reverb",
    "name": "Robe, then reverberation",
    "gear": {
     "1": {
      "head": "The_Shadespell_Circlet",
      "chest": "The_Protecty_Sparkswall",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Psychic_Spark",
      "boots": "The_Watersparkers",
      "ring1": "Ring_of_Protection",
      "ring2": "The_Sparkswall",
      "main": "Melf's_First_Staff",
      "off": "The_Spellsparkler",
      "ranged": "Hand_Crossbow_+1",
      "ranged2": "Hand_Crossbow_+1"
     },
     "2": {
      "head": "Fistbreaker_Helm",
      "cloak": "Cloak_of_Protection",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Spineshudder_Amulet",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Coruscation_Ring",
      "main": "Melf's_First_Staff",
      "off": "The_Spellsparkler",
      "ranged": "Hand_Crossbow_+1",
      "ranged2": "Ne'er_Misser"
     },
     "3": {
      "head": "Birthright",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Helldusk_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Ring_of_Feywild_Sparks",
      "main": "Markoheshkir",
      "off": "Rhapsody",
      "ranged": "Hellrider_Longbow"
     }
    }
   },
   {
    "id": "mm",
    "name": "Magic Missile, then lightning",
    "gear": {
     "1": {
      "head": "The_Shadespell_Circlet",
      "chest": "The_Protecty_Sparkswall",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Psychic_Spark",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Coruscation_Ring",
      "ring2": "Callous_Glow_Ring",
      "main": "The_Spellsparkler",
      "off": "Phalar_Aluve",
      "ranged": "Bow_of_Awareness"
     },
     "2": {
      "head": "The_Shadespell_Circlet",
      "chest": "The_Protecty_Sparkswall",
      "gloves": "Gloves_of_Belligerent_Skies",
      "amulet": "Psychic_Spark",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Coruscation_Ring",
      "ring2": "Callous_Glow_Ring",
      "main": "The_Spellsparkler",
      "off": "Phalar_Aluve",
      "ranged": "Bow_of_Awareness"
     },
     "3": {
      "head": "Birthright",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Helldusk_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Ring_of_Feywild_Sparks",
      "main": "Markoheshkir",
      "off": "Rhapsody",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "Robe_of_Exquisite_Focus",
   "Armour_of_Persistence",
   "Armour_of_Landfall",
   "Gloves_of_Missile_Snaring",
   "Daredevil_Gloves",
   "Safeguard_Shield",
   "Sentinel_Shield",
   "Shield_of_Devotion",
   "Ketheric's_Shield",
   "Pearl_of_Power_Amulet",
   "The_Blast_Pendant",
   "Spellcrux_Amulet",
   "Bow_of_Awareness"
  ]
 },
 {
  "id": "gg-light-cleric",
  "name": "Radiating Orb Light Cleric",
  "split": "11 Light Cleric / 1 Wizard",
  "role": "Support, tank",
  "source": "ggcombo",
  "page": null,
  "stats": "",
  "feats": "+1 Wis and +1 Con, Alert",
  "elixir": "",
  "setup": [],
  "tip": "Walk Spirit Guardians through enemies to stack attack penalties on them.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "head": "Warped_Headband_of_Intellect",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Belligerent_Skies",
      "main": "The_Blood_of_Lathander",
      "off": "Adamantine_Shield"
     },
     "2": {
      "head": "Warped_Headband_of_Intellect",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Belligerent_Skies",
      "main": "The_Blood_of_Lathander",
      "off": "Sentinel_Shield",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Coruscation_Ring",
      "ring2": "Callous_Glow_Ring"
     },
     "3": {
      "head": "Warped_Headband_of_Intellect",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Belligerent_Skies",
      "main": "The_Blood_of_Lathander",
      "off": "Ketheric's_Shield",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Coruscation_Ring",
      "ring2": "Callous_Glow_Ring",
      "cloak": "Cloak_of_the_Weave",
      "amulet": "Amulet_of_the_Devout"
     }
    }
   }
  ],
  "alts": [
   "Holy_Lance_Helm",
   "Hellrider's_Pride",
   "Melf's_First_Staff",
   "Evasive_Shoes",
   "Sentinel_Shield",
   "Adamantine_Shield",
   "The_Whispering_Promise",
   "Ring_of_Protection",
   "Cloak_of_Protection",
   "Amulet_of_Misty_Step",
   "Markoheshkir"
  ]
 },
 {
  "id": "gg-throwzerker",
  "name": "Berserker Thrower",
  "split": "5 Berserker / 4 Champion / 3 Thief",
  "role": "Thrower",
  "source": "ggcombo",
  "page": null,
  "stats": "",
  "feats": "Tavern Brawler, +2 Str",
  "elixir": "Cloud Giant Strength",
  "setup": [],
  "tip": "Online at level 4. Nyrulna’s blast hits allies, so keep the pike for crowded fights.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Returning_Pike",
      "chest": "Adamantine_Scale_Mail",
      "gloves": "Gloves_of_Uninhibited_Kushigo",
      "ring1": "Ring_of_Flinging",
      "ring2": "Caustic_Band"
     },
     "2": {
      "main": "Returning_Pike",
      "chest": "Yuan-Ti_Scale_Mail",
      "gloves": "Gloves_of_Uninhibited_Kushigo",
      "ring1": "Ring_of_Flinging",
      "ring2": "Caustic_Band"
     },
     "3": {
      "main": "Nyrulna",
      "chest": "Yuan-Ti_Scale_Mail",
      "gloves": "Gloves_of_Uninhibited_Kushigo",
      "ring1": "Ring_of_Flinging",
      "ring2": "Caustic_Band",
      "cloak": "Cloak_of_Displacement",
      "boots": "Boots_of_Persistence",
      "amulet": "Amulet_of_Greater_Health"
     }
    }
   }
  ],
  "alts": [
   "Gloves_of_Dexterity",
   "Ring_of_Protection",
   "Adamantine_Scale_Mail",
   "Cloak_of_Protection",
   "Disintegrating_Night_Walkers",
   "Amulet_of_Misty_Step",
   "Returning_Pike"
  ]
 },
 {
  "id": "gg-moon-druid",
  "name": "Tavern Brawler Moon Druid",
  "split": "11 Moon Druid / 1 War Cleric",
  "role": "Tank, shapeshifter",
  "source": "ggcombo",
  "page": null,
  "stats": "",
  "feats": "Tavern Brawler, Alert",
  "elixir": "Cloud Giant Strength",
  "setup": [],
  "tip": "Needs very little gear, so it pairs well with item-hungry builds.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "gloves": "Gloves_of_Belligerent_Skies",
      "main": "The_Blood_of_Lathander"
     },
     "2": {
      "gloves": "Gloves_of_Belligerent_Skies",
      "main": "The_Blood_of_Lathander",
      "boots": "Boots_of_Stormy_Clamour",
      "off": "Ketheric's_Shield"
     },
     "3": {
      "gloves": "Gloves_of_Belligerent_Skies",
      "main": "The_Blood_of_Lathander",
      "boots": "Boots_of_Stormy_Clamour",
      "off": "Ketheric's_Shield",
      "head": "Shapeshifter_Hat",
      "cloak": "Cloak_of_the_Weave",
      "chest": "Armour_of_Moonbasking",
      "amulet": "Amulet_of_the_Devout",
      "ring1": "Shapeshifter's_Boon_Ring",
      "ring2": "Ring_of_Protection"
     }
    }
   }
  ],
  "alts": [
   "Hellrider's_Pride",
   "Melf's_First_Staff",
   "Evasive_Shoes",
   "Hood_of_the_Weave",
   "Cloak_of_Protection",
   "Spidersilk_Armour",
   "Amulet_of_Misty_Step"
  ]
 },
 {
  "id": "mb-paladin",
  "name": "Shadow Blade Paladin",
  "split": "12 Oathbreaker Paladin",
  "role": "Melee carry",
  "source": "mindbreakers",
  "page": null,
  "stats": "Cha 17, Con 16, Dex 14",
  "feats": "+2 Cha, Savage Attacker, Dual Wielder",
  "elixir": "Best Strength elixir available",
  "setup": [],
  "tip": "Fight inside the Resonance Stone aura, which doubles psychic damage.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "head": "Diadem_of_Arcane_Synergy",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Dexterity",
      "boots": "Disintegrating_Night_Walkers",
      "amulet": "Amulet_of_Misty_Step",
      "ring2": "Strange_Conduit_Ring",
      "off": "Knife_of_the_Undermountain_King"
     },
     "2": {
      "head": "Diadem_of_Arcane_Synergy",
      "chest": "Luminous_Armour",
      "gloves": "Gloves_of_Dexterity",
      "boots": "Disintegrating_Night_Walkers",
      "amulet": "Amulet_of_Misty_Step",
      "ring2": "Strange_Conduit_Ring",
      "off": "Knife_of_the_Undermountain_King",
      "ring1": "Shadow_Blade_Ring",
      "main": "Shadow_Blade_(weapon)"
     },
     "3": {
      "head": "Diadem_of_Arcane_Synergy",
      "chest": "Armour_of_Persistence",
      "gloves": "Legacy_of_the_Masters",
      "boots": "Boots_of_Arcane_Bolstering",
      "amulet": "Amulet_of_Greater_Health",
      "ring2": "Strange_Conduit_Ring",
      "off": "Bloodthirst",
      "ring1": "Shadow_Blade_Ring",
      "main": "Shadow_Blade_(weapon)",
      "cloak": "Cloak_of_Protection",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "Rhapsody",
   "Harmonic_Dueller",
   "Cloak_of_Displacement",
   "Cloak_of_Elemental_Absorption",
   "Helldusk_Gloves",
   "Craterflesh_Gloves",
   "Amulet_of_the_Harpers",
   "Fey_Semblance_Amulet",
   "Boots_of_Stormy_Clamour",
   "Disintegrating_Night_Walkers",
   "Vicious_Shortbow"
  ]
 },
 {
  "id": "mb-bard-sorcerer",
  "name": "Lore Bard Sorcerer",
  "split": "6 Lore Bard / 6 Draconic Sorcerer",
  "role": "Caster, control",
  "source": "mindbreakers",
  "page": null,
  "stats": "Cha 16, Dex 16, Con 14",
  "feats": "+2 Cha, Dual Wielder",
  "elixir": "Bloodlust or Battlemage’s Power",
  "setup": [],
  "tip": "Extended Command, twinned Haste, or Dissonant Whispers inside the Resonance Stone aura.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Melf's_First_Staff",
      "chest": "The_Protecty_Sparkswall",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Ring_of_Protection"
     },
     "2": {
      "main": "Melf's_First_Staff",
      "chest": "The_Protecty_Sparkswall",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Ring_of_Protection",
      "head": "Fistbreaker_Helm",
      "ring2": "Ring_of_Mental_Inhibition"
     },
     "3": {
      "main": "Markoheshkir",
      "chest": "Armour_of_Landfall",
      "boots": "Boots_of_Stormy_Clamour",
      "ring1": "Ring_of_Protection",
      "head": "Hood_of_the_Weave",
      "ring2": "Ring_of_Mental_Inhibition",
      "off": "Rhapsody",
      "cloak": "Cloak_of_the_Weave",
      "gloves": "Spellmight_Gloves",
      "amulet": "Amulet_of_the_Devout",
      "ranged": "Darkfire_Shortbow"
     }
    }
   }
  ],
  "alts": [
   "Infernal_Rapier",
   "Staff_of_Spellpower",
   "Ketheric's_Shield",
   "Evasive_Shoes",
   "Coruscation_Ring",
   "The_Whispering_Promise",
   "Callous_Glow_Ring",
   "Spellcrux_Amulet",
   "Braindrain_Gloves"
  ]
 },
 {
  "id": "mb-abjurer",
  "name": "Abjuration Wizard",
  "split": "11 Abjuration Wizard / 1 White Draconic Sorcerer",
  "role": "Support, tank",
  "source": "mindbreakers",
  "page": null,
  "stats": "Int 16, Con 16, Dex 10–12",
  "feats": "Alert, Dual Wielder or War Caster",
  "elixir": "",
  "setup": [],
  "tip": "Stay below the party on AC so enemies hit you, and carry the Phalar Aluve aura.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Phalar_Aluve",
      "gloves": "Swordmaster_Gloves",
      "boots": "Boots_of_Speed",
      "amulet": "Psychic_Spark"
     },
     "2": {
      "main": "Phalar_Aluve",
      "gloves": "Swordmaster_Gloves",
      "boots": "Boots_of_Speed",
      "amulet": "Psychic_Spark",
      "ring1": "The_Whispering_Promise",
      "ring2": "Coruscation_Ring"
     },
     "3": {
      "main": "Phalar_Aluve",
      "gloves": "Swordmaster_Gloves",
      "boots": "Boots_of_Speed",
      "amulet": "Spineshudder_Amulet",
      "ring1": "Burnished_Ring",
      "ring2": "Coruscation_Ring",
      "head": "Helldusk_Helmet",
      "cloak": "Mantle_of_the_Holy_Warrior",
      "chest": "Robe_of_the_Weave",
      "off": "The_Spellsparkler"
     }
    }
   }
  ],
  "alts": [
   "Silver_Pendant",
   "Amulet_of_Restoration",
   "Hellrider's_Pride",
   "Staff_of_Arcane_Blessing",
   "Ne'er_Misser"
  ]
 },
 {
  "id": "mb-warlock",
  "name": "Great Old One Bladelock",
  "split": "12 Great Old One Warlock (Pact of the Blade)",
  "role": "Melee, control",
  "source": "mindbreakers",
  "page": null,
  "stats": "Cha 16, Dex 16, Con 14",
  "feats": "Great Weapon Master, +2 Cha, +2 Cha or Alert",
  "elixir": "Bloodlust or a resistance elixir",
  "setup": [],
  "tip": "Best on a githyanki, for the Silver Sword and medium armour.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Soulbreaker_Greatsword",
      "chest": "Adamantine_Scale_Mail",
      "gloves": "Gloves_of_the_Growling_Underdog",
      "amulet": "Periapt_of_Wound_Closure"
     },
     "2": {
      "main": "Soulbreaker_Greatsword",
      "chest": "Adamantine_Scale_Mail",
      "gloves": "Gloves_of_the_Growling_Underdog",
      "amulet": "Periapt_of_Wound_Closure"
     },
     "3": {
      "main": "Silver_Sword_of_the_Astral_Plane",
      "chest": "Helldusk_Armour",
      "gloves": "Bonespike_Gloves",
      "amulet": "Periapt_of_Wound_Closure",
      "head": "Sarevok's_Horned_Helmet",
      "cloak": "Cloak_of_Displacement",
      "boots": "Boots_of_Psionic_Movement",
      "ring1": "Caustic_Band",
      "ring2": "Risky_Ring",
      "ranged": "The_Dead_Shot"
     }
    }
   }
  ],
  "alts": [
   "Birthright",
   "Horns_of_the_Berserker",
   "Helmet_of_Arcane_Acuity",
   "Helldusk_Gloves",
   "Band_of_the_Mystic_Scoundrel"
  ]
 }
];
