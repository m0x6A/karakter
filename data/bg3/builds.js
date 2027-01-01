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
 },
 "gamestegy": {
  "name": "Gamestegy build guides",
  "url": "https://gamestegy.com/bg3/builds",
  "by": "zanuffas"
 },
 "tycor": {
  "name": "Tycor’s Honour Mode builds on EIP Gaming",
  "url": "https://eip.gg/bg3/builds/honor-mode/",
  "by": "Tycor"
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
  "url": "https://ggcombo.com/en/games/bg3/builds/light-cleric-radiant-orb/",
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
  "url": "https://ggcombo.com/en/games/bg3/builds/berserker-thrower/",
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
  "url": "https://ggcombo.com/en/games/bg3/builds/moon-druid-tavern-brawler/",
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
 },
 {
  "id": "gg-bladesinger",
  "name": "Bladesinger Paladin",
  "split": "8 Bladesinging Wizard / 2 Vengeance Paladin / 2 Fighter",
  "role": "Melee burst, caster",
  "source": "ggcombo",
  "url": "https://ggcombo.com/en/games/bg3/builds/bladesinger-paladin-shadow-blade/",
  "page": null,
  "stats": "Int 14+2, Dex 15+1, Con 14",
  "feats": "Alert, Savage Attacker",
  "elixir": "",
  "setup": [],
  "tip": "Start Bladesong first, then fight up close. Smites come at level 10. Shadow Blade with the Resonance Stone is a second plan for enemies that psychic damage can hurt.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Knife_of_the_Undermountain_King",
      "chest": "Spidersilk_Armour",
      "amulet": "Broodmother's_Revenge",
      "ring2": "Strange_Conduit_Ring"
     },
     "2": {
      "main": "Knife_of_the_Undermountain_King",
      "chest": "Spidersilk_Armour",
      "amulet": "Broodmother's_Revenge",
      "ring2": "Strange_Conduit_Ring",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Callous_Glow_Ring"
     },
     "3": {
      "main": "Dolor_Amarus",
      "chest": "Bhaalist_Armour",
      "amulet": "Broodmother's_Revenge",
      "ring2": "Strange_Conduit_Ring",
      "boots": "Disintegrating_Night_Walkers",
      "ring1": "Callous_Glow_Ring",
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "Cloak_of_Protection",
      "gloves": "Craterflesh_Gloves",
      "off": "Dolor_Amarus",
      "ranged": "Vicious_Shortbow"
     }
    }
   }
  ],
  "alts": [
   "Amulet_of_Misty_Step",
   "Ring_of_Protection",
   "Evasive_Shoes",
   "Caustic_Band",
   "Sarevok's_Horned_Helmet",
   "Spidersilk_Armour",
   "Flawed_Helldusk_Gloves",
   "Knife_of_the_Undermountain_King",
   "Rhapsody"
  ]
 },
 {
  "id": "gg-hexblade",
  "name": "Psychic Hexblade",
  "split": "9 Hexblade Warlock / 3 Eldritch Knight",
  "role": "Melee burst, control",
  "source": "ggcombo",
  "url": "https://ggcombo.com/en/games/bg3/builds/psychic-hexblade-ek/",
  "page": null,
  "stats": "Cha 15+2, Dex 15+1, Con 14",
  "feats": "Alert, Savage Attacker",
  "elixir": "",
  "setup": [],
  "tip": "Curse the main target, then Booming Blade and a normal hit. Cast Shadow Blade before the fight. Carry the Resonance Stone late in Act 2, but not against enemies who deal psychic damage.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Shadow_Blade_(weapon)",
      "chest": "Adamantine_Scale_Mail",
      "ring2": "Strange_Conduit_Ring"
     },
     "2": {
      "main": "Shadow_Blade_(weapon)",
      "chest": "Adamantine_Scale_Mail",
      "ring2": "Strange_Conduit_Ring",
      "ring1": "Risky_Ring",
      "off": "Ketheric's_Shield"
     },
     "3": {
      "main": "Shadow_Blade_(weapon)",
      "chest": "Armour_of_Agility",
      "ring2": "Strange_Conduit_Ring",
      "ring1": "Risky_Ring",
      "off": "Ketheric's_Shield",
      "head": "Diadem_of_Arcane_Synergy",
      "cloak": "Cloak_of_Protection",
      "gloves": "Spellmight_Gloves",
      "boots": "Disintegrating_Night_Walkers",
      "amulet": "Amulet_of_Misty_Step",
      "ranged": "Hellrider_Longbow"
     }
    }
   }
  ],
  "alts": [
   "Ring_of_Protection",
   "Caustic_Band",
   "Sentinel_Shield",
   "Mask_of_Soul_Perception",
   "Armour_of_Persistence",
   "Flawed_Helldusk_Gloves",
   "Bow_of_Awareness"
  ]
 },
 {
  "id": "gg-titan-bard",
  "name": "Titanstring Bard",
  "split": "10 Swords Bard / 2 Fighter",
  "role": "Ranged burst, control",
  "source": "ggcombo",
  "url": "https://ggcombo.com/en/games/bg3/builds/titanstring-war-bard-10-2/",
  "page": null,
  "stats": "Dex 15+1, Cha 15+2, Con 14",
  "feats": "Alert, Sharpshooter",
  "elixir": "Any giant Strength, if the club is taken",
  "setup": [],
  "tip": "The bow adds Strength damage, so hold the club or drink a giant elixir. Hits build Arcane Acuity, then Hold Person rarely fails. In Act 3 the guide’s own test deals far more with The Dead Shot against heavy armour.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Club_of_Hill_Giant_Strength",
      "off": "Knife_of_the_Undermountain_King",
      "ranged": "Titanstring_Bow",
      "chest": "Adamantine_Scale_Mail",
      "boots": "Boots_of_Speed"
     },
     "2": {
      "main": "Club_of_Hill_Giant_Strength",
      "off": "Knife_of_the_Undermountain_King",
      "ranged": "Titanstring_Bow",
      "chest": "Adamantine_Scale_Mail",
      "boots": "Boots_of_Speed",
      "ring2": "Risky_Ring",
      "head": "Helmet_of_Arcane_Acuity"
     },
     "3": {
      "main": "Club_of_Hill_Giant_Strength",
      "off": "Knife_of_the_Undermountain_King",
      "ranged": "Titanstring_Bow",
      "chest": "Armour_of_Agility",
      "boots": "Boots_of_Speed",
      "ring2": "Risky_Ring",
      "head": "Helmet_of_Arcane_Acuity",
      "cloak": "Cloak_of_Protection",
      "gloves": "Gloves_of_Archery",
      "amulet": "Amulet_of_Misty_Step",
      "ring1": "Band_of_the_Mystic_Scoundrel"
     }
    }
   }
  ],
  "alts": [
   "The_Dead_Shot",
   "Gontr_Mael",
   "Bow_of_the_Banshee",
   "Spidersilk_Armour",
   "Disintegrating_Night_Walkers",
   "Ring_of_Protection",
   "Marksmanship_Hat",
   "Legacy_of_the_Masters",
   "Caustic_Band",
   "Rhapsody"
  ]
 },
 {
  "id": "gg-dagger-bard",
  "name": "Dual-dagger Bard",
  "split": "10 Swords Bard / 2 Vengeance Paladin",
  "role": "Melee burst, crits",
  "source": "ggcombo",
  "url": "https://ggcombo.com/en/games/bg3/builds/swords-bard-paladin-ssb/",
  "page": null,
  "stats": "Dex 15+1, Cha 15+2, Con 15",
  "feats": "Savage Attacker, Alert",
  "elixir": "Cloud Giant Strength",
  "setup": [],
  "tip": "Your bonus action has three uses: Hex, Banishing Smite or the off-hand dagger. Pick one each turn. The Act 3 set is all about critical hits, with a Smite on top.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "Knife_of_the_Undermountain_King",
      "chest": "Spidersilk_Armour",
      "amulet": "Broodmother's_Revenge",
      "ranged": "Bow_of_the_Banshee"
     },
     "2": {
      "main": "Shar's_Spear_of_Evening",
      "chest": "Spidersilk_Armour",
      "amulet": "Broodmother's_Revenge",
      "ranged": "Bow_of_the_Banshee",
      "gloves": "Flawed_Helldusk_Gloves",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Strange_Conduit_Ring"
     },
     "3": {
      "main": "Dolor_Amarus",
      "chest": "Bhaalist_Armour",
      "amulet": "Broodmother's_Revenge",
      "ranged": "Vicious_Shortbow",
      "gloves": "Craterflesh_Gloves",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Strange_Conduit_Ring",
      "head": "Sarevok's_Horned_Helmet",
      "cloak": "Cloak_of_Protection",
      "boots": "Boots_of_Persistence",
      "off": "Dolor_Amarus"
     }
    }
   }
  ],
  "alts": [
   "Amulet_of_Misty_Step",
   "Knife_of_the_Undermountain_King",
   "Caustic_Band",
   "Killer's_Sweetheart",
   "Diadem_of_Arcane_Synergy",
   "Armour_of_Agility",
   "Flawed_Helldusk_Gloves",
   "Disintegrating_Night_Walkers",
   "Crimson_Mischief",
   "Bow_of_the_Banshee"
  ]
 },
 {
  "id": "gg-blaster",
  "name": "Eldritch Blast Warlock",
  "split": "12 Fiend Warlock",
  "role": "Ranged caster",
  "source": "ggcombo",
  "url": "https://ggcombo.com/en/games/bg3/builds/eldritch-warlock/",
  "page": null,
  "stats": "Cha 14+2, Con 13+1, Dex 14",
  "feats": "+2 Cha, Alert, +2 Cha",
  "elixir": "",
  "setup": [],
  "tip": "The simplest caster here: Eldritch Blast every turn, and spell slots for control. The guide covers gear for the whole run but levels only up to 2. Everything after that is ours.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "main": "The_Spellsparkler",
      "chest": "Spidersilk_Armour"
     },
     "2": {
      "main": "The_Spellsparkler",
      "chest": "Potent_Robe",
      "head": "Fistbreaker_Helm"
     },
     "3": {
      "main": "Markoheshkir",
      "chest": "Potent_Robe",
      "head": "Hood_of_the_Weave"
     }
    }
   }
  ],
  "alts": [
   "Melf's_First_Staff",
   "Robe_of_Exquisite_Focus",
   "Fistbreaker_Helm",
   "The_Spellsparkler"
  ]
 },
 {
  "id": "ty-fire-sorlock",
  "name": "Fire Sorlock",
  "split": "11 Red Draconic Sorcerer / 1 Fiend Warlock",
  "role": "Caster burst, fire",
  "source": "tycor",
  "url": "https://eip.gg/bg3/builds/fire-sorlock/",
  "page": null,
  "stats": "Cha 15+2, Dex 15+1, Con 14",
  "feats": "Dual Wielder, +2 Cha",
  "elixir": "",
  "setup": [],
  "tip": "Scorching Ray and Fireball do the work. Scorching Ray also builds Arcane Acuity with the Act 2 hat, which makes your control spells land. If you are not a Halfling, take Elemental Adept: Fire at level 9.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "head": "The_Shadespell_Circlet",
      "chest": "The_Protecty_Sparkswall",
      "gloves": "Bracers_of_Defence",
      "boots": "Boots_of_Stormy_Clamour",
      "main": "The_Spellsparkler",
      "off": "Melf's_First_Staff",
      "ranged": "Bow_of_Awareness",
      "amulet": "Necklace_of_Elemental_Augmentation"
     },
     "2": {
      "head": "Hat_of_Fire_Acuity",
      "chest": "The_Protecty_Sparkswall",
      "gloves": "Bracers_of_Defence",
      "boots": "Boots_of_Stormy_Clamour",
      "main": "The_Spellsparkler",
      "off": "Melf's_First_Staff",
      "ranged": "Darkfire_Shortbow",
      "amulet": "Necklace_of_Elemental_Augmentation"
     },
     "3": {
      "head": "Hat_of_Fire_Acuity",
      "chest": "Helldusk_Armour",
      "gloves": "Spellmight_Gloves",
      "boots": "Boots_of_Stormy_Clamour",
      "main": "Markoheshkir",
      "off": "Rhapsody",
      "ranged": "Gontr_Mael",
      "amulet": "Necklace_of_Elemental_Augmentation"
     }
    }
   }
  ],
  "alts": [
   "Hood_of_the_Weave",
   "Birthright",
   "Robe_of_Supreme_Defences",
   "Incandescent_Staff",
   "The_Dead_Shot",
   "Bow_of_Awareness",
   "Amulet_of_Misty_Step",
   "Melf's_First_Staff",
   "The_Spellsparkler"
  ]
 },
 {
  "id": "ty-deathreaper",
  "name": "Deathreaper",
  "split": "8 Death Cleric / 2 Necromancy Wizard / 2 Spores Druid",
  "role": "Caster, necrotic",
  "source": "tycor",
  "url": "https://eip.gg/bg3/builds/deathreaper/",
  "page": null,
  "stats": "Wis 14+2, Con 15+1, Dex 14, Int 12",
  "feats": "War Caster, Dual Wielder",
  "elixir": "",
  "setup": [],
  "tip": "Three cantrips carry it. Use Bursting Sinew on low Dexterity, Toll the Dead on low Wisdom and Bone Chill on low armour. Aim for Cleric 6 before the Underdark. Hold any two hand crossbows as your ranged set.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "head": "Holy_Lance_Helm",
      "chest": "Luminous_Armour",
      "gloves": "Hellrider's_Pride",
      "boots": "Boots_of_Striding",
      "main": "Melf's_First_Staff",
      "off": "Safeguard_Shield",
      "amulet": "Periapt_of_Wound_Closure",
      "ring1": "Ring_of_Protection",
      "ring2": "The_Whispering_Promise"
     },
     "2": {
      "head": "Holy_Lance_Helm",
      "chest": "Luminous_Armour",
      "gloves": "Luminous_Gloves",
      "boots": "Boots_of_Striding",
      "main": "The_Blood_of_Lathander",
      "off": "Sentinel_Shield",
      "amulet": "Amulet_of_Misty_Step",
      "ring1": "Callous_Glow_Ring",
      "ring2": "Ring_of_Mental_Inhibition",
      "cloak": "Fleshmelter_Cloak"
     },
     "3": {
      "head": "Hood_of_the_Weave",
      "chest": "Armour_of_Agility",
      "gloves": "Gloves_of_Dexterity",
      "boots": "Helldusk_Boots",
      "main": "Markoheshkir",
      "off": "Staff_of_Cherished_Necromancy",
      "amulet": "Amulet_of_the_Devout",
      "ring1": "Coruscation_Ring",
      "ring2": "Callous_Glow_Ring",
      "cloak": "Cloak_of_the_Weave"
     }
    }
   }
  ],
  "alts": [
   "Sorrow",
   "Hide_Armour_+2",
   "Circlet_of_Mental_Anguish",
   "Fistbreaker_Helm",
   "Incandescent_Staff",
   "Amulet_of_the_Harpers",
   "Sunwalker's_Gift",
   "Hat_of_the_Sharp_Caster",
   "Gemini_Gloves",
   "Fey_Semblance_Amulet",
   "Spell_Savant_Amulet",
   "Holy_Lance_Helm",
   "Hellrider's_Pride"
  ]
 },
 {
  "id": "ty-arcane-archer",
  "name": "Arcane Archer",
  "split": "12 Arcane Archer Fighter",
  "role": "Ranged, control",
  "source": "tycor",
  "url": "https://eip.gg/bg3/builds/arcane-deadeye/",
  "page": null,
  "stats": "Dex 14+2, Int 14+1, Con 14",
  "feats": "+2 Dex, Sharpshooter, +2 Dex, Martial Adept",
  "elixir": "",
  "setup": [],
  "tip": "One class, simple turns. Dexterity decides your damage; Intelligence decides how often the arrow effects work. The shield is only there for armour, because you shoot every turn.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "head": "Warped_Headband_of_Intellect",
      "chest": "Hide_Armour_+2",
      "gloves": "Gloves_of_Archery",
      "boots": "Boots_of_Genial_Striding",
      "off": "Safeguard_Shield",
      "ranged": "The_Joltshooter",
      "amulet": "Moondrop_Pendant",
      "ring1": "Crusher's_Ring",
      "ring2": "Ring_of_Protection"
     },
     "2": {
      "head": "Helmet_of_Arcane_Acuity",
      "chest": "Adamantine_Splint_Armour",
      "gloves": "Gloves_of_Archery",
      "boots": "Boots_of_Genial_Striding",
      "off": "Sentinel_Shield",
      "ranged": "The_Joltshooter",
      "amulet": "Amulet_of_the_Harpers",
      "ring1": "Crusher's_Ring",
      "ring2": "Ring_of_Protection",
      "cloak": "Cloak_of_Elemental_Absorption"
     },
     "3": {
      "head": "Helmet_of_Arcane_Acuity",
      "chest": "Helldusk_Armour",
      "gloves": "Legacy_of_the_Masters",
      "boots": "Boots_of_Genial_Striding",
      "off": "Sentinel_Shield",
      "ranged": "Gontr_Mael",
      "amulet": "Amulet_of_the_Harpers",
      "ring1": "Band_of_the_Mystic_Scoundrel",
      "ring2": "Killer's_Sweetheart",
      "cloak": "Cloak_of_Elemental_Absorption"
     }
    }
   }
  ],
  "alts": [
   "Bow_of_the_Banshee",
   "The_Dead_Shot",
   "Mask_of_Soul_Perception",
   "Spiderstep_Boots",
   "Glowing_Shield",
   "Aberration_Hunters'_Amulet",
   "Caustic_Band",
   "Ring_of_Twilight",
   "Ring_of_Regeneration",
   "Titanstring_Bow",
   "Abdel's_Trusted_Shield",
   "Gloves_of_Archery",
   "Hide_Armour_+2"
  ]
 },
 {
  "id": "ty-healer",
  "name": "Pacifier",
  "split": "6 Lore Bard / 4 Life Cleric / 2 Stars Druid",
  "role": "Healer, support",
  "source": "tycor",
  "url": "https://eip.gg/bg3/builds/pacifier-amongst-pacifists/",
  "page": null,
  "stats": "Cha 14+2, Dex 15+1, Con 14, Wis 12",
  "feats": "Alert, +2 Cha",
  "elixir": "",
  "setup": [],
  "tip": "Healing also protects: Hellrider’s Pride and The Whispering Promise add a buff to everyone you heal. It is a support build, so the author doesn’t expect it to win Honour Mode alone.",
  "variants": [
   {
    "id": "std",
    "name": "Standard",
    "gear": {
     "1": {
      "head": "Cap_of_Curing",
      "chest": "Luminous_Armour",
      "gloves": "Hellrider's_Pride",
      "boots": "Boots_of_Aid_and_Comfort",
      "main": "Corellon's_Grace",
      "off": "Glowing_Shield",
      "ranged": "Crossbow_of_Arcane_Force",
      "amulet": "Amulet_of_Silvanus",
      "ring1": "The_Whispering_Promise",
      "ring2": "Ring_of_Salving"
     },
     "2": {
      "head": "Cap_of_Curing",
      "chest": "Dwarven_Splintmail",
      "gloves": "Hellrider's_Pride",
      "boots": "Evasive_Shoes",
      "main": "Selûne's_Spear_of_Night",
      "off": "Sentinel_Shield",
      "ranged": "Crossbow_of_Arcane_Force",
      "amulet": "Amulet_of_Silvanus",
      "ring1": "Ring_of_Protection",
      "ring2": "Ring_of_Salving",
      "cloak": "Cloak_of_Protection"
     },
     "3": {
      "head": "Helm_of_Balduran",
      "chest": "Armour_of_Persistence",
      "gloves": "The_Reviving_Hands",
      "boots": "Evasive_Shoes",
      "main": "Devotee's_Mace",
      "off": "Viconia's_Walking_Fortress",
      "ranged": "Crossbow_of_Arcane_Force",
      "amulet": "Amulet_of_the_Devout",
      "ring1": "Till_Death_Do_Us_Part",
      "ring2": "Ring_of_Salving",
      "cloak": "Cloak_of_Protection"
     }
    }
   }
  ],
  "alts": [
   "Wapira's_Crown",
   "Hide_Armour_+2",
   "Boots_of_Striding",
   "Gloves_of_Belligerent_Skies",
   "Jhannyl's_Gloves",
   "Harold",
   "Absolute's_Talisman",
   "Cloak_of_Elemental_Absorption",
   "Shield_of_Devotion",
   "Adamantine_Shield",
   "Callous_Glow_Ring",
   "Coruscation_Ring",
   "Birthright",
   "Gemini_Gloves",
   "Hellrider_Longbow",
   "Amulet_of_Greater_Health",
   "Spell_Savant_Amulet",
   "Cap_of_Curing",
   "The_Whispering_Promise",
   "Boots_of_Aid_and_Comfort",
   "Dwarven_Splintmail"
  ]
 },
{
 "id": "gs-open-hand",
 "instead": "me-tb-monk",
 "url": "https://gamestegy.com/post/bg3/981/open-hand-monk-build",
 "name": "Open Hand Monk",
 "split": "9 Open Hand Monk / 3 Thief",
 "role": "Melee, stuns",
 "source": "gamestegy",
 "stats": "Dex 15+1, Con 15, Wis 15+2",
 "feats": "Tavern Brawler, +2 Wis or Alert",
 "elixir": "Hill Giant, later Cloud Giant Strength",
 "setup": [],
 "tip": "Drink a Strength elixir after every long rest from level 4. Turn on a Manifestation at level 6: it is easy to forget. Thief comes at level 9, earlier than in Morgana Evelyn’s monk, so you get the second bonus action sooner.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Haste_Helm",
     "chest": "The_Graceful_Cloth",
     "gloves": "The_Sparkle_Hands",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Sentient_Amulet_(Rare)",
     "ring1": "Crusher's_Ring",
     "ring2": "Ring_of_Protection",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Haste_Helm",
     "cloak": "Cloak_of_Protection",
     "chest": "The_Graceful_Cloth",
     "gloves": "Flawed_Helldusk_Gloves",
     "boots": "Evasive_Shoes",
     "amulet": "Sentient_Amulet_(Rare)",
     "ring1": "Callous_Glow_Ring",
     "ring2": "Ring_of_Protection",
     "ranged": "Darkfire_Shortbow"
    },
    "3": {
     "head": "Horns_of_the_Berserker",
     "cloak": "Cloak_of_Displacement",
     "chest": "The_Graceful_Cloth",
     "gloves": "Gloves_of_Soul_Catching",
     "boots": "Boots_of_Uninhibited_Kushigo",
     "amulet": "Khalid's_Gift",
     "ring1": "Shadow-Cloaked_Ring",
     "ring2": "Ring_of_Protection",
     "ranged": "The_Dead_Shot"
    }
   }
  }
 ],
 "alts": [
  "Shadow-Cloaked_Ring",
  "Vest_of_Soul_Rejuvenation",
  "Garb_of_the_Land_and_Sky",
  "Gloves_of_Cinder_and_Sizzle",
  "Boots_of_Genial_Striding",
  "Hellrider_Longbow",
  "Scabby_Pugilist_Circlet",
  "Cloak_of_Protection",
  "Seraphic_Pugilist_Gloves",
  "Servitor_of_the_Black_Hand_Gloves",
  "Snow-Dusted_Monastery_Gloves",
  "Thunderpalm_Strikers",
  "Sentient_Amulet_(Very_Rare)",
  "Amulet_of_Greater_Health",
  "Amulet_of_the_Harpers",
  "Ring_of_Free_Action",
  "The_Deathstalker_Mantle"
 ]
},
{
 "id": "gs-dex-monk",
 "instead": "me-tb-monk",
 "url": "https://gamestegy.com/post/bg3/981/open-hand-monk-build",
 "name": "Dexterity Monk",
 "split": "9 Open Hand Monk / 3 Thief",
 "role": "Melee, stuns",
 "source": "gamestegy",
 "stats": "Dex 15+2, Wis 15+1, Con 14",
 "feats": "+2 Dex, +2 Wis or Alert",
 "setup": [],
 "tip": "No Strength elixirs to collect. The author rates it below the elixir version, but still strong. Use Auntie Ethel’s hair for +1 Dexterity. In Act 2 the Risky Ring makes up for hitting less often, but it also makes your saving throws worse, so take it off against casters.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Haste_Helm",
     "chest": "The_Graceful_Cloth",
     "gloves": "The_Sparkle_Hands",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Sentient_Amulet_(Rare)",
     "ring1": "Crusher's_Ring",
     "ring2": "Ring_of_Protection",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Haste_Helm",
     "cloak": "Cloak_of_Protection",
     "chest": "The_Graceful_Cloth",
     "gloves": "Flawed_Helldusk_Gloves",
     "boots": "Evasive_Shoes",
     "amulet": "Sentient_Amulet_(Rare)",
     "ring1": "Risky_Ring",
     "ring2": "Ring_of_Protection",
     "ranged": "Darkfire_Shortbow"
    },
    "3": {
     "head": "Horns_of_the_Berserker",
     "cloak": "Cloak_of_Displacement",
     "chest": "The_Graceful_Cloth",
     "gloves": "Gloves_of_Soul_Catching",
     "boots": "Boots_of_Uninhibited_Kushigo",
     "amulet": "Khalid's_Gift",
     "ring1": "Shadow-Cloaked_Ring",
     "ring2": "Ring_of_Protection",
     "ranged": "The_Dead_Shot"
    }
   }
  }
 ],
 "alts": [
  "Corellon's_Grace",
  "Callous_Glow_Ring",
  "Vest_of_Soul_Rejuvenation",
  "Garb_of_the_Land_and_Sky",
  "Gloves_of_Cinder_and_Sizzle",
  "Boots_of_Genial_Striding",
  "Hellrider_Longbow",
  "Scabby_Pugilist_Circlet",
  "Cloak_of_Protection",
  "Seraphic_Pugilist_Gloves",
  "Servitor_of_the_Black_Hand_Gloves",
  "Snow-Dusted_Monastery_Gloves",
  "Thunderpalm_Strikers",
  "Sentient_Amulet_(Very_Rare)",
  "Amulet_of_Greater_Health",
  "Amulet_of_the_Harpers",
  "Ring_of_Free_Action",
  "The_Deathstalker_Mantle"
 ]
},
{
 "id": "gs-dual-crossbow",
 "instead": "me-stealth-archer",
 "url": "https://gamestegy.com/post/bg3/863/thief-sharpshooter-rogue-build",
 "name": "Dual Crossbow Ambusher",
 "split": "5 Gloom Stalker / 4 Thief / 3 Battle Master",
 "role": "Ranged burst, stealth",
 "source": "gamestegy",
 "stats": "Dex 15+2, Con 15+1, Wis 15",
 "feats": "Sharpshooter, +2 Dex",
 "setup": [],
 "tip": "Two hand crossbows, so you shoot with your bonus actions too. It leaves the Titanstring Bow for someone else. Helmet of Grit only works at half health or less, so swap it out if that is too risky for your run.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Haste_Helm",
     "chest": "The_Graceful_Cloth",
     "gloves": "Gloves_of_Archery",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Strange_Conduit_Ring",
     "ring2": "Caustic_Band",
     "main": "Knife_of_the_Undermountain_King",
     "off": "Adamantine_Shield",
     "ranged": "Hand_Crossbow_+1",
     "ranged2": "Hand_Crossbow_+1"
    },
    "2": {
     "head": "Marksmanship_Hat",
     "cloak": "Cloak_of_Protection",
     "chest": "The_Graceful_Cloth",
     "gloves": "Flawed_Helldusk_Gloves",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Surgeon's_Subjugation_Amulet",
     "ring1": "Strange_Conduit_Ring",
     "ring2": "Shadow-Cloaked_Ring",
     "main": "Knife_of_the_Undermountain_King",
     "off": "Sentinel_Shield",
     "ranged": "Hellfire_Hand_Crossbow",
     "ranged2": "Ne'er_Misser"
    },
    "3": {
     "head": "Helmet_of_Grit",
     "cloak": "Cloak_of_Displacement",
     "chest": "The_Graceful_Cloth",
     "gloves": "Legacy_of_the_Masters",
     "boots": "Helldusk_Boots",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Strange_Conduit_Ring",
     "ring2": "Shadow-Cloaked_Ring",
     "main": "Rhapsody",
     "off": "Knife_of_the_Undermountain_King",
     "ranged": "Hand_Crossbow_+2",
     "ranged2": "Hellfire_Hand_Crossbow"
    }
   }
  }
 ],
 "alts": [
  "Covert_Cowl",
  "Diadem_of_Arcane_Synergy",
  "Helm_of_Balduran",
  "Bhaalist_Armour",
  "Armour_of_Agility",
  "Yuan-Ti_Scale_Mail",
  "Spidersilk_Armour",
  "Gloves_of_Power",
  "Helldusk_Gloves",
  "Boots_of_Speed",
  "The_Speedy_Lightfeet",
  "Evasive_Shoes",
  "Boots_of_Persistence",
  "Amulet_of_Misty_Step",
  "Smuggler's_Ring",
  "Fetish_of_Callarduran_Smoothhands",
  "Risky_Ring",
  "Dolor_Amarus",
  "Phalar_Aluve",
  "Safeguard_Shield",
  "The_Deathstalker_Mantle"
 ]
},
{
 "id": "gs-sorcadin",
 "instead": "me-sorcadin",
 "url": "https://gamestegy.com/post/bg3/881/sorcadin-sorcerer-paladin-build",
 "name": "Two-handed Sorcadin",
 "split": "6 Vengeance Paladin / 6 Draconic Sorcerer",
 "role": "Melee burst, control",
 "source": "gamestegy",
 "stats": "Cha 15+2, Dex 15+1, Con 14",
 "feats": "Great Weapon Master, Savage Attacker",
 "elixir": "Hill Giant Strength",
 "setup": [],
 "tip": "A big two-handed weapon instead of Shadow Blade. Your Strength comes from the elixir, so use finesse weapons until you can buy some at the grove. The guide also has a Shadow Blade version from level 9.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Diadem_of_Arcane_Synergy",
     "chest": "Adamantine_Splint_Armour",
     "gloves": "Gloves_of_the_Growling_Underdog",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Strange_Conduit_Ring",
     "ring2": "Caustic_Band",
     "main": "Svartlebee's_Woundseeker",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Helmet_of_Arcane_Acuity",
     "cloak": "Cloak_of_Protection",
     "chest": "Dwarven_Splintmail",
     "gloves": "Gloves_of_the_Automaton",
     "boots": "Evasive_Shoes",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Killer's_Sweetheart",
     "ring2": "Callous_Glow_Ring",
     "main": "Halberd_of_Vigilance",
     "ranged": "Darkfire_Shortbow"
    },
    "3": {
     "head": "Helmet_of_Arcane_Acuity",
     "cloak": "Cloak_of_Displacement",
     "chest": "Armour_of_Persistence",
     "gloves": "Legacy_of_the_Masters",
     "boots": "Helldusk_Boots",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Band_of_the_Mystic_Scoundrel",
     "ring2": "Ring_of_Arcane_Synergy",
     "main": "Balduran's_Giantslayer",
     "ranged": "Hellrider_Longbow"
    }
   }
  }
 ],
 "alts": [
  "Unseen_Menace",
  "Sword_of_Justice",
  "Larethian's_Wrath",
  "Shar's_Spear_of_Evening",
  "Selûne's_Spear_of_Night",
  "Drakethroat_Glaive",
  "Nyrulna",
  "Silver_Sword_of_the_Astral_Plane",
  "Grymskull_Helm",
  "Haste_Helm",
  "Adamantine_Scale_Mail",
  "Yuan-Ti_Scale_Mail",
  "Reaper's_Embrace",
  "Helldusk_Armour",
  "Armour_of_Agility",
  "Bhaalist_Armour",
  "Gloves_of_Battlemage's_Power",
  "Flawed_Helldusk_Gloves",
  "Craterflesh_Gloves",
  "Helldusk_Gloves",
  "Boots_of_Genial_Striding",
  "Boots_of_Persistence",
  "Fleshmelter_Cloak",
  "Surgeon's_Subjugation_Amulet",
  "Amulet_of_Branding",
  "Amulet_of_Greater_Health",
  "Ring_of_Protection",
  "Crusher's_Ring",
  "Risky_Ring",
  "Shadow-Cloaked_Ring",
  "Vicious_Shortbow",
  "The_Dead_Shot"
 ]
},
{
 "id": "gs-cold-sorcerer",
 "instead": "me-ice-sorcerer",
 "url": "https://gamestegy.com/post/bg3/998/cold-sorcerer-build",
 "name": "Cold Sorcerer",
 "split": "11 White Draconic Sorcerer / 1 Tempest Cleric",
 "role": "Caster, control",
 "source": "gamestegy",
 "stats": "Cha 15+2, Dex 15+1, Con 14",
 "feats": "+2 Cha, Dual Wielder or Alert",
 "setup": [],
 "tip": "Ray of Frost costs no spell slots, and soaked targets take double. Respec at level 6 and take the Cleric level first: it gives you heavy armour and shields, and lets you make water. Before that, a shield only works if your race can use one. The guide’s first choice of robe is Potent Robe. We list its second choices, so this build can sit beside an Ice Sorcerer.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "The_Shadespell_Circlet",
     "chest": "The_Protecty_Sparkswall",
     "gloves": "Winter's_Clutches",
     "boots": "Boots_of_Stormy_Clamour",
     "amulet": "Necklace_of_Elemental_Augmentation",
     "ring1": "Crusher's_Ring",
     "ring2": "Ring_of_Protection",
     "main": "Mourning_Frost",
     "off": "Adamantine_Shield",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Fistbreaker_Helm",
     "cloak": "Cloak_of_Protection",
     "chest": "Robe_of_Exquisite_Focus",
     "gloves": "Winter's_Clutches",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Necklace_of_Elemental_Augmentation",
     "ring1": "Snowburst_Ring",
     "ring2": "Callous_Glow_Ring",
     "main": "Mourning_Frost",
     "off": "Ketheric's_Shield",
     "ranged": "Darkfire_Shortbow"
    },
    "3": {
     "head": "Hood_of_the_Weave",
     "cloak": "Cloak_of_the_Weave",
     "chest": "Armour_of_Landfall",
     "gloves": "Gemini_Gloves",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Amulet_of_the_Devout",
     "ring1": "Ring_of_Feywild_Sparks",
     "ring2": "Snowburst_Ring",
     "main": "Markoheshkir",
     "off": "Rhapsody",
     "ranged": "Hellrider_Longbow"
    }
   }
  }
 ],
 "alts": [
  "Melf's_First_Staff",
  "The_Spellsparkler",
  "Coldbrim_Hat",
  "Infernal_Robe",
  "Potent_Robe",
  "Robe_of_the_Weave",
  "Daredevil_Gloves",
  "Bracers_of_Defence",
  "Spellmight_Gloves",
  "Gauntlet_of_the_Tyrant",
  "Helldusk_Gloves",
  "Evasive_Shoes",
  "Pearl_of_Power_Amulet",
  "Amulet_of_Misty_Step",
  "Spellcrux_Amulet",
  "Necklace_of_Elemental_Augmentation",
  "The_Sparkswall",
  "Ring_of_Mental_Inhibition",
  "Risky_Ring",
  "Safeguard_Shield",
  "Absolute's_Warboard",
  "Hand_Crossbow_+1"
 ]
},
{
 "id": "gs-battle-master",
 "instead": "me-battle-master",
 "url": "https://gamestegy.com/post/bg3/971/battle-master-build-tactical-fighter",
 "name": "Tactical Battle Master",
 "split": "12 Fighter",
 "role": "Melee, control",
 "source": "gamestegy",
 "stats": "Str 15+2, Con 15+1, Dex 14",
 "feats": "+2 Str, Great Weapon Master, Alert, Savage Attacker",
 "elixir": "Optional: Hill Giant Strength",
 "setup": [],
 "tip": "Works on its own Strength, so elixirs are optional. Menacing Attack and one other manoeuvre that tests a different save will cover most enemies. Risky Ring makes your saving throws worse: take it off against casters.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Grymskull_Helm",
     "chest": "Adamantine_Splint_Armour",
     "gloves": "Gloves_of_the_Growling_Underdog",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Caustic_Band",
     "ring2": "Ring_of_Protection",
     "main": "Sword_of_Justice",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Dark_Justiciar_Helmet",
     "cloak": "Cloak_of_Protection",
     "chest": "Adamantine_Splint_Armour",
     "gloves": "Gloves_of_the_Automaton",
     "boots": "Evasive_Shoes",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Killer's_Sweetheart",
     "ring2": "Callous_Glow_Ring",
     "main": "Moonlight_Glaive",
     "ranged": "Bow_of_Awareness"
    },
    "3": {
     "head": "Mask_of_Soul_Perception",
     "cloak": "Cloak_of_Displacement",
     "chest": "Helldusk_Armour",
     "gloves": "Helldusk_Gloves",
     "boots": "Helldusk_Boots",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Risky_Ring",
     "ring2": "Killer's_Sweetheart",
     "main": "Nyrulna",
     "ranged": "The_Dead_Shot"
    }
   }
  }
 ],
 "alts": [
  "Soulbreaker_Greatsword",
  "Unseen_Menace",
  "Everburn_Blade",
  "Halberd_of_Vigilance",
  "Shar's_Spear_of_Evening",
  "Balduran's_Giantslayer",
  "Silver_Sword_of_the_Astral_Plane",
  "Hellbeard_Halberd",
  "Haste_Helm",
  "Holy_Lance_Helm",
  "Covert_Cowl",
  "Helm_of_Balduran",
  "Horns_of_the_Berserker",
  "Adamantine_Scale_Mail",
  "Yuan-Ti_Scale_Mail",
  "Armour_of_Persistence",
  "Armour_of_Agility",
  "Gloves_of_Dexterity",
  "Flawed_Helldusk_Gloves",
  "Legacy_of_the_Masters",
  "Gauntlets_of_the_Warmaster",
  "Boots_of_Striding",
  "Boots_of_Persistence",
  "Fleshmelter_Cloak",
  "Amulet_of_Greater_Health",
  "Ring_of_Absolute_Force",
  "Ring_of_Free_Action",
  "Eversight_Ring",
  "Titanstring_Bow"
 ]
},
{
 "id": "gs-giant-thrower",
 "instead": "me-frost-giant",
 "url": "https://gamestegy.com/post/bg3/1618/giant-barbarian-build",
 "name": "Lightning Giant Thrower",
 "split": "10 Giants Barbarian / 2 Fighter",
 "role": "Thrower",
 "source": "gamestegy",
 "stats": "Str 15+2, Dex 15+1, Con 14",
 "feats": "Tavern Brawler, +2 Str",
 "setup": [],
 "tip": "Lightning instead of frost, so it leaves the cold gear to your sorcerer. Sparkle Hands and a lightning cleaver build charges very quickly. With Lightning Jabber, pick another element for the cleaver, because the two don’t add up. Nyrulna’s blast hits allies too.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Haste_Helm",
     "chest": "Adamantine_Scale_Mail",
     "gloves": "The_Sparkle_Hands",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Periapt_of_Wound_Closure",
     "ring1": "Ring_of_Flinging",
     "ring2": "Caustic_Band",
     "main": "Returning_Pike",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Dark_Justiciar_Helmet",
     "cloak": "Cloak_of_Protection",
     "chest": "The_Mighty_Cloth",
     "gloves": "The_Sparkle_Hands",
     "boots": "Evasive_Shoes",
     "amulet": "Surgeon's_Subjugation_Amulet",
     "ring1": "Ring_of_Flinging",
     "ring2": "Shadow-Cloaked_Ring",
     "main": "Lightning_Jabber",
     "off": "Adamantine_Shield",
     "ranged": "Darkfire_Shortbow"
    },
    "3": {
     "head": "Horns_of_the_Berserker",
     "cloak": "Cloak_of_Displacement",
     "chest": "Armour_of_Agility",
     "gloves": "The_Sparkle_Hands",
     "boots": "Helldusk_Boots",
     "amulet": "Amulet_of_Greater_Health",
     "ring1": "Ring_of_Flinging",
     "ring2": "Shadow-Cloaked_Ring",
     "main": "Nyrulna",
     "off": "Viconia's_Walking_Fortress",
     "ranged": "The_Dead_Shot"
    }
   }
  }
 ],
 "alts": [
  "Dwarven_Thrower",
  "Doom_Hammer",
  "Shar's_Spear_of_Evening",
  "Gandrel's_Aspiration",
  "Hunting_Shortbow",
  "Hellrider_Longbow",
  "The_Protecty_Sparkswall",
  "Yuan-Ti_Scale_Mail",
  "Bonespike_Garb",
  "Gloves_of_Uninhibited_Kushigo",
  "Flawed_Helldusk_Gloves",
  "Helldusk_Gloves",
  "Boots_of_Genial_Striding",
  "Bonespike_Boots",
  "Amulet_of_Branding",
  "Amulet_of_Misty_Step",
  "Amulet_of_the_Harpers",
  "Fey_Semblance_Amulet",
  "Ring_of_Protection",
  "Callous_Glow_Ring",
  "Marksmanship_Hat",
  "Covert_Cowl",
  "Helmet_of_Grit",
  "Helldusk_Helmet",
  "Helm_of_Balduran"
 ]
},
{
 "id": "gs-bardadin",
 "instead": "me-bardadin",
 "url": "https://gamestegy.com/post/bg3/886/bardadin-bard-paladin-build",
 "name": "Two-handed Bardadin",
 "split": "10 Swords Bard / 2 Vengeance Paladin",
 "role": "Melee burst, control",
 "source": "gamestegy",
 "stats": "Dex 15+2, Cha 15+1, Con 14",
 "feats": "Great Weapon Master, Savage Attacker",
 "elixir": "Hill Giant Strength",
 "setup": [],
 "tip": "Land hits with the Act 2 helmet on, then control spells rarely fail. Smites start at level 8. In Act 3 the guide also likes two blades, Crimson Mischief and Belm: respec out of Great Weapon Master if you go that way.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "Diadem_of_Arcane_Synergy",
     "chest": "Adamantine_Scale_Mail",
     "gloves": "Gloves_of_the_Growling_Underdog",
     "boots": "Disintegrating_Night_Walkers",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Caustic_Band",
     "ring2": "Strange_Conduit_Ring",
     "main": "Phalar_Aluve",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Helmet_of_Arcane_Acuity",
     "cloak": "Cloak_of_Protection",
     "chest": "Yuan-Ti_Scale_Mail",
     "gloves": "Flawed_Helldusk_Gloves",
     "boots": "Evasive_Shoes",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Risky_Ring",
     "ring2": "Strange_Conduit_Ring",
     "main": "Halberd_of_Vigilance",
     "ranged": "Darkfire_Shortbow"
    },
    "3": {
     "head": "Helmet_of_Arcane_Acuity",
     "cloak": "Cloak_of_Displacement",
     "chest": "Armour_of_Agility",
     "gloves": "Helldusk_Gloves",
     "boots": "Boots_of_Stormy_Clamour",
     "amulet": "Broodmother's_Revenge",
     "ring1": "Band_of_the_Mystic_Scoundrel",
     "ring2": "Shadow-Cloaked_Ring",
     "main": "Nyrulna",
     "ranged": "Hellrider_Longbow"
    }
   }
  }
 ],
 "alts": [
  "Unseen_Menace",
  "Svartlebee's_Woundseeker",
  "Sword_of_Justice",
  "Shar's_Spear_of_Evening",
  "Drakethroat_Glaive",
  "Balduran's_Giantslayer",
  "Crimson_Mischief",
  "Belm",
  "Duellist's_Prerogative",
  "The_Shadespell_Circlet",
  "Haste_Helm",
  "Dwarven_Splintmail",
  "Bhaalist_Armour",
  "Luminous_Armour",
  "Armour_of_Persistence",
  "Gloves_of_Dexterity",
  "Wondrous_Gloves",
  "Legacy_of_the_Masters",
  "Boots_of_Genial_Striding",
  "Vital_Conduit_Boots",
  "Helldusk_Boots",
  "Boots_of_Persistence",
  "Fleshmelter_Cloak",
  "Pearl_of_Power_Amulet",
  "Amulet_of_Misty_Step",
  "Amulet_of_the_Harpers",
  "Surgeon's_Subjugation_Amulet",
  "Amulet_of_Greater_Health",
  "Ring_of_Protection",
  "Crusher's_Ring",
  "Killer's_Sweetheart",
  "Vicious_Shortbow",
  "The_Dead_Shot",
  "Hand_Crossbow_+1"
 ]
},
{
 "id": "gs-storm-sorcerer",
 "instead": "me-tempest-sorcerer",
 "url": "https://gamestegy.com/post/bg3/882/best-storm-sorcerer-build",
 "name": "Storm Sorcerer",
 "split": "12 Storm Sorcerer",
 "role": "Caster burst",
 "source": "gamestegy",
 "stats": "Cha 15+2, Dex 15+1, Con 14",
 "feats": "Dual Wielder, +2 Cha, Alert",
 "setup": [],
 "tip": "One class and no respec. Soak the target first, then hit it with your best lightning spell. Early on, Magic Missile with The Spellsparkler does most of the work. You have no armour training, so cast Mage Armour or wear a robe. In Act 3 we list the guide’s second choice of gloves and off-hand, so this build can sit beside a Tempest Sorcerer.",
 "variants": [
  {
   "id": "main",
   "name": "Main",
   "gear": {
    "1": {
     "head": "The_Shadespell_Circlet",
     "chest": "The_Protecty_Sparkswall",
     "gloves": "Bracers_of_Defence",
     "boots": "Boots_of_Stormy_Clamour",
     "amulet": "Psychic_Spark",
     "ring1": "Ring_of_Protection",
     "ring2": "Ring_of_Absolute_Force",
     "main": "The_Spellsparkler",
     "off": "Melf's_First_Staff",
     "ranged": "Bow_of_Awareness"
    },
    "2": {
     "head": "Fistbreaker_Helm",
     "cloak": "Cloak_of_Protection",
     "chest": "The_Protecty_Sparkswall",
     "gloves": "Gloves_of_Belligerent_Skies",
     "boots": "Boots_of_Stormy_Clamour",
     "amulet": "Psychic_Spark",
     "ring1": "Ring_of_Mental_Inhibition",
     "ring2": "Callous_Glow_Ring",
     "main": "The_Spellsparkler",
     "off": "Melf's_First_Staff",
     "ranged": "Ne'er_Misser",
     "ranged2": "Hand_Crossbow_+1"
    },
    "3": {
     "head": "Hood_of_the_Weave",
     "cloak": "Cloak_of_the_Weave",
     "chest": "Robe_of_the_Weave",
     "gloves": "Gauntlet_of_the_Tyrant",
     "boots": "Bonespike_Boots",
     "amulet": "Amulet_of_the_Devout",
     "ring1": "Ring_of_Feywild_Sparks",
     "ring2": "Ring_of_Mental_Inhibition",
     "main": "Markoheshkir",
     "off": "Woe",
     "ranged": "Hellrider_Longbow"
    }
   }
  }
 ],
 "alts": [
  "Phalar_Aluve",
  "Rhapsody",
  "Ketheric's_Shield",
  "The_Lifebringer",
  "Hat_of_Storm_Scion's_Power",
  "Birthright",
  "Robe_of_Exquisite_Focus",
  "Robe_of_Supreme_Defences",
  "Armour_of_Landfall",
  "Gloves_of_Missile_Snaring",
  "Hr'a'cknir_Bracers",
  "Helldusk_Gloves",
  "Disintegrating_Night_Walkers",
  "Boots_of_Speed",
  "Evasive_Shoes",
  "Helldusk_Boots",
  "Thunderskin_Cloak",
  "Cloak_of_Displacement",
  "Pearl_of_Power_Amulet",
  "Amulet_of_Misty_Step",
  "Spellcrux_Amulet",
  "Amulet_of_the_Harpers",
  "Fey_Semblance_Amulet",
  "Crusher's_Ring",
  "Fetish_of_Callarduran_Smoothhands",
  "Coruscation_Ring",
  "Eversight_Ring",
  "Darkfire_Shortbow"
 ]
}
];
