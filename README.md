# Honour Mode planner

Plan several Honour Mode builds at once without booking the same item twice. Covers Baldur's Gate 3, Divinity: Original Sin Enhanced Edition and Divinity: Original Sin 2 Definitive Edition.

Use it at https://m0x6a.github.io/karakter/.

Phone first, no build step and no dependencies. Runs are saved in your own browser; use Runs, Copy backup to move one to another device. The same files also work as a Claude artifact, where runs sync through its private database.

- `data/credits.js`: who made what. Every guide, original build author and location source belongs here; the app shows it under Runs.
- `data/bg3/builds.js`: builds, with gear per act and alternatives. `instead` marks a build as another way to play the one it names. Copy an entry to add your own.
- `data/bg3/items.js`: item slot, act, location and effect.
- `data/bg3/rules.js`: story choices that gate items.
- `data/{bg3,dos,dos2}/about.js`: one short description for every spell, feat and skill, shown with the level plans. The BG3 file also holds the skills each guide says to train.
- `data/bg3/levels.js`: what to pick at each level. `data/bg3/areas.js`: how locations group on the checklist.
- `src/power.js`: the power estimate. `data/bg3/power.js` holds its judgement calls (class features, feats, how each build uses gear); `data/bg3/stats.js` holds item effects as numbers. A new build needs an entry in `power.js` too.
- `src/core.js`: conflict checks, the resolver, and `arc`, which turns a build's gear per act into start with, change, keep and take off (no DOM). `src/app.js`: the interface.

- `src/games.js`: one entry per game (stages, level cap, party size, slots, sources, ready-made parties). To add a game, make a data folder and a power model, then add an entry here and script tags in `index.html`.
- `src/power-bg3.js`, `src/dos.js`: what each game's levels and gear are worth. `dos.js` also reads the D:OS level plans and checks the party.
- `data/dos/levels.js`: level plans in short form, explained at the top. The tests check each one against the game's attribute, ability, talent and skill limits.
- `data/dos2/`: the same files for Original Sin 2.
- `data/dos/{skills,items,builds,route,power}.js`: skills and sellers, gear, builds, the route checklist, and power judgement calls.

- `sw.js` keeps the app on the device so it works offline, and `manifest.webmanifest` lets phones install it. After changing any app file, run `node tools/stamp.mjs`; otherwise installed copies keep the old version. A test catches it if you forget.

Run the tests with `node --test`.

## Credits

The builds are other players' work, retold in our own words. The full list, with links, is in [`data/credits.js`](data/credits.js) and in the app under Runs, Credits. Each build also names its author.

Gear lists come from [Morgana Evelyn](https://www.youtube.com/@MorganaEvelyn)'s Honour Mode Party Template, [The Mindbreakers party guide](https://docs.google.com/document/d/1Lmfb4NAFMWrVoWpcj5ec6-LZ_GC9endYMePEF0llDS8/) by /u/boachl, [GGCombo](https://ggcombo.com/en/games/bg3/builds/), which names no individual authors, and [Tycor's Honour Mode builds](https://eip.gg/bg3/builds/honor-mode/) on EIP Gaming. The alternatives to Morgana Evelyn's builds come from [zanuffas's guides on Gamestegy](https://gamestegy.com/bg3/builds). The monk guide thanks Kastorex and Rachel for help with ability scores, the Bardadin guide names Prestigious_Juice341 as a big influence, and the giant thrower guide names Morgana Evelyn. Two of those guides credit someone else for the original: Curar for the Ice Sorcerer, and Prestigious_Juice341 for the Bardadin and for the party behind all four Mindbreakers builds. Tempest Sorcerer and Sorcadin are popular community builds with no original author named; ours follow Morgana Evelyn's versions. Item text is from [bg3.wiki](https://bg3.wiki), CC BY-SA 4.0, shortened; that text in `data/bg3/items.js` stays under the same licence.

Divinity: Original Sin builds come from Steam guides by DoomyDoom, jeminizero, anthony, ColorsFade and Kivan. Route, stones, skill tiers and recipes draw on Ordained, Mandragorin, hastore, gamepressure.com and Steam forum posts by Raze_Larian, ancientfire, Ssenkrad_II, jin69, Faultier, Blind Sith, eidolon232 and others. Where a guide gives only the end result, the order of points is ours and the build says so. Locations of the Mystery Dye, Scope and Joshua Spice, and witchcraft book sellers, are not confirmed.

Original Sin 2 builds come from Lost Sinner's Honour Build series and Silverborn's Best Balanced Hybrid Build on Steam. Silverborn's guide gives no levels, so the order of points in those three builds is ours. Shadow Assassin is adapted to the Definitive Edition's limits. The Eldritch Blast Warlock's guide stops at level 2; the levels after that are ours. Quest order is from Lost Sinner's walkthrough. Unique items are from the Steam guides by Pavelo and core one, and the players they thank. Crafted skills are from Slothicopter's and Mellarius's crafting guides. Fight tips and sellers are from Agnes Adamus's guide on gamepressure.com. The battlemage guide gives priorities, not levels, so its level order is ours, and the app says so. The Falone Scythe location comes from a video by Só vou Salvar, through its summary on vortexgaming.io. Domoh Dumora comes from Amber Baal on the Steam forum and Ivan_Ho on the Larian forum.

The typefaces are Alegreya Sans by Juan Pablo del Peral (Huerta Tipográfica) and Grenze Gotisch by Renata Polastri (Omnibus-Type).

This is a fan project. It is not connected to Larian Studios.
