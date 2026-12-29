# Honour Mode planner

Plan several Honour Mode builds at once without booking the same item twice. Covers Baldur's Gate 3, Divinity: Original Sin Enhanced Edition and Divinity: Original Sin 2 Definitive Edition.

Use it at https://m0x6a.github.io/karakter/.

Phone first, no build step and no dependencies. Runs are saved in your own browser; use Runs, Copy backup to move one to another device. The same files also work as a Claude artifact, where runs sync through its private database.

- `data/bg3/builds.js`: builds, with gear per act and alternatives. Copy an entry to add your own.
- `data/bg3/items.js`: item slot, act, location and effect.
- `data/bg3/rules.js`: story choices that gate items.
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

## Sources

Gear lists come from Morgana Evelyn's Honour Mode Party Template, The Mindbreakers party guide by /u/boachl, GGCombo, and Tycor's Honour Mode builds on EIP Gaming; links are in the app footer. Item text is from [bg3.wiki](https://bg3.wiki), CC BY-SA 4.0, shortened; that text in `data/bg3/items.js` stays under the same licence.

Divinity: Original Sin builds come from Steam guides by DoomyDoom, jeminizero, anthony, ColorsFade and Kivan. Route, stones, skill tiers and recipes draw on Ordained, Mandragorin, hastore, gamepressure.com and Steam forum posts. All in our own words; links are in the app footer. Where a guide gives only the end result, the order of points is ours and the build says so. Locations of the Mystery Dye, Scope and Joshua Spice, and witchcraft book sellers, are not confirmed.

Original Sin 2 builds come from Lost Sinner's Honour Build series and Silverborn's Hybrid Team guide on Steam. Silverborn's guide gives no levels, so the order of points in those three builds is ours. Shadow Assassin is adapted to the Definitive Edition's limits. The Eldritch Blast Warlock's guide stops at level 2; the levels after that are ours. Quest order and unique items come from Steam guides, and fight tips and sellers from gamepressure.com; links are in the app footer. The battlemage guide gives priorities, not levels, so its level order is ours, and the app says so. Falone Scythe and Domoh Dumora locations come from a video summary on vortexgaming.io and from player reports on the Larian and Steam forums.

This is a fan project. It is not connected to Larian Studios.
