# NIKKE Waifu Picker

An unofficial fan quiz inspired by [Dere Quiz](https://github.com/Pitpe12/derequiz). Answer six questions about what draws you to someone and six about how you show up for others. Answer choices are shuffled each run. The Outpost dossier reveals one NIKKE unit and two reasons for the match, with a link to that version’s artwork on Enikk or Prydwen. Add an optional username to personalize the dossier and its downloadable PNG.

[Play NIKKE Waifu Picker](https://pitpe12.github.io/NikkeWaifuPicker/)

## Run locally

Open `index.html` in a browser. All quiz data and scoring run locally, with no install or server required. The site can also be served by any static host.

Run the roster and scoring checks with Node.js.

```sh
node --test quiz.test.cjs
```

## Roster snapshot

The November 29, 2026 global snapshot contains 179 released NIKKE-original units. Distinct playable versions, past limited units, and the nine mass-produced Replace units are eligible. The snapshot excludes crossovers, costumes, NPCs, and equipment upgrades. Descriptions are original, spoiler-light interpretations. The Replace profiles draw from each unit’s role because those units have less individual characterization.

The playable-unit baseline is Enikk’s 206-unit catalog, minus 28 crossover units plus Sky, whose release was confirmed separately. Squad labels use the affiliation of the playable version. [Enikk character roster](https://enikk.app/characters) · [November 19 update](https://nikkers.cc/updates/2026-11-19) · [Level Infinite anniversary announcement](https://press.levelinfinite.com/THE-BATTLE-FOR-HUMANITYS-FUTURE-ESCALATES-AS-GODDESS-OF-VICTORY-NIKKE-)

## Add a unit

1. Verify the unit’s release and squad. Add its display name, squad, answer profile, and short description to the relevant `roster-*.js` file. Check the Enikk artwork link and add a Prydwen profile slug in `matching.js` if needed.
2. Assign one preferred answer per question in `questions.js`. Write the zero-based option indexes as a 12-digit string in quiz order. Each preferred answer scores two points, and the compatible answer defined in `questions.js` scores one point. A unique answer profile ensures the unit can win outright on its own preferred answers.
3. Update the snapshot date and count in this README and the expected count in `quiz.test.cjs`. Run the checks. A score tie goes to the unit with more exact matches on the first six questions, then to the earlier name-derived unit ID.

Character names and the game belong to their respective owners. [Goddess of Victory: NIKKE](https://nikke-en.com/)
