# Fall in Korea · portfolio browser demo

The original game source is adapted for a relative subdirectory and an iframe. The demo disables service-worker registration and native adapters, namespaces browser storage, defaults to sound off, and accepts only same-origin parent view/language commands. Gameplay rules and assets are unchanged. The original private game and its save data are untouched.

The source/ directory contains the game logic, view modules, cache and persistence inputs used for evidence.json. From the portfolio root, run `node --test work/fall-in-korea/source/tests/*.test.js` and `node work/fall-in-korea/source/scripts/playthrough.mjs`. The four simulations use seeded actions and a simulated clock, with a save and restore after every action. The phone frame runs the browser demo. Testing on iPhone hardware and compilation in Xcode are still pending.
