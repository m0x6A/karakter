// Who made what this planner builds on. Shown under Runs, Credits. A new source or build needs a line here; a test checks it.
globalThis.CREDITS = (() => {
  const steam = id => `https://steamcommunity.com/sharedfiles/filedetails/?id=${id}`, talk = (app, id) => `https://steamcommunity.com/app/${app}/discussions/0/${id}/`;
  // [who, what, url]. Builds are listed from each game's sources; these are everyone else.
  return {
    // Builds whose guide names someone else as the original author.
    origin: {
      'me-ice-sorcerer': 'Curar', 'me-bardadin': 'Prestigious_Juice341',
      'mb-paladin': 'Prestigious_Juice341', 'mb-bard-sorcerer': 'Prestigious_Juice341', 'mb-abjurer': 'Prestigious_Juice341', 'mb-warlock': 'Prestigious_Juice341',
    },
    // Builds whose author names a big influence, without it being the same build.
    inspired: { 'gs-bardadin': 'Prestigious_Juice341', 'gs-giant-thrower': 'Morgana Evelyn' },
    // Builds the guide itself calls a community classic, with no original author named.
    community: ['me-tempest-sorcerer', 'me-sorcadin'],
    bg3: [
      ['Curar', 'Original Ice Sorcerer, credited in Morgana Evelyn’s guide', 'https://docs.google.com/document/d/e/2PACX-1vRc-bXd0uzSxvB0ufNEg8k0o51egfjBxddBnqIeyuMtdzpywBu33vwlLMHIz6cGXm91_3yGnCcdTSMQ/pub'],
      ['Prestigious_Juice341', 'Original Bardadin, credited in Morgana Evelyn’s guide', 'https://www.reddit.com/r/BG3Builds/comments/18pxoy9/honor_mode_102_smite_swords_bard_ssb_complete/'],
      ['Prestigious_Juice341', 'Party Building Templates, behind the Mindbreakers party'],
      ['The Baldur’s Gate 3 community', 'Tempest Sorcerer and Sorcadin: popular builds with no original author named. Ours follow Morgana Evelyn’s versions'],
      ['Kastorex and Rachel', 'Ability score advice, thanked in zanuffas’s monk guide'],
      ['bg3.wiki contributors', 'Facts behind the spell, feat and class descriptions, retrieved 1 January 2027', 'https://bg3.wiki'],
      ['bg3.wiki contributors', 'Item effects and locations, CC BY-SA 4.0, shortened, retrieved 28 December 2026', 'https://bg3.wiki'],
    ],
    dos: [
      ['DoomyDoom', 'Route order and levels', steam(1219029289)],
      ['Ordained', 'Story items, stones and danger notes', steam(3779079025)],
      ['Mandragorin', 'Skill tiers', steam(676482493)],
      ['gamepressure.com', 'Facts behind the skill descriptions', 'https://www.gamepressure.com/divinityoriginalsin/spells-list/z665ef'],
      ['hastore', 'Honour Mode advice', steam(548699053)],
      ['gamepressure.com', 'Recipes and locations', 'https://www.gamepressure.com/divinityoriginalsin/'],
      ['Ssenkrad_II, ancientfire and Raze_Larian', 'Skillbook answers on the Steam forum', talk(373420, '341537671994241134')],
      ['jin69, Faultier and others', 'Adventurer’s kit parts on the Steam forum', talk(373420, '490124466468926464')],
      ['Raze_Larian', 'How the bow and sword kits fit together, on the Steam forum', talk(373420, '451848854984578468')],
      ['Blind Sith, eidolon232 and others', 'Weresheep armour and crafting bonuses, on the Steam forum', talk(230230, '45350791669232741')],
    ],
    dos2: [
      ['Lost Sinner', 'Quest order and levels', steam(1139237003)],
      ['Pavelo', 'Unique items in Fort Joy', steam(1116641051)],
      ['core one and Pavelo', 'Unique items in Reaper’s Coast', steam(1137558702)],
      ['core one and Pavelo', 'Unique items on the Nameless Isle', steam(1201193901)],
      ['core one and Pavelo', 'Unique items in Arx', steam(1203411742)],
      ['MayISaySth?, EA games™, Mr John, Paytonius, clacy123, hfmouse and others', 'Finds those four guides thank them for'],
      ['Slothicopter', 'Crafting guide, for crafted skills', steam(1100252794)],
      ['Mellarius', 'Crafting tables, for crafted skills', steam(1137514488)],
      ['Арбуз', 'Skill guide, for the facts behind the skill descriptions', steam(1138610175)],
      ['Agnes Adamus, gamepressure.com', 'Fight tips and sellers', 'https://www.gamepressure.com/originalsinii/'],
      ['Só vou Salvar', 'Video on where to find Falone Scythe', 'https://www.youtube.com/watch?v=GLjmR8g-57k'],
      ['Vortex Gaming', 'Written summary of that video', 'https://vortexgaming.io/en/postdetail/680761'],
      ['Amber Baal', 'Where to find Domoh Dumora, on the Steam forum', talk(435150, '1694914736005864774')],
      ['Ivan_Ho', 'How to pick up Domoh Dumora, on the Larian forum', 'https://forums.larian.com/ubbthreads.php?ubb=showflat&Number=649679'],
    ],
    app: [
      ['Larian Studios', 'The games. This is a fan project and is not connected to Larian', 'https://larian.com'],
      ['Juan Pablo del Peral, Huerta Tipográfica', 'The Alegreya Sans typeface', 'https://fonts.google.com/specimen/Alegreya+Sans'],
      ['Renata Polastri, Omnibus-Type', 'The Grenze Gotisch typeface', 'https://fonts.google.com/specimen/Grenze+Gotisch'],
    ],
  };
})();
