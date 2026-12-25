# Heart Shrine · playable slice

Phase 3 in progress. Use Node 24 to run `node build.mjs` then `node test.mjs`. Open DUAT.html in a desktop browser. Keep the same path and browser for local saves.

- ui.js and shell.html handle remapping, platform labels, audio levels and three slots. build.mjs embeds seven generated MP3s from audio/.
- combat.js and world.js add buffered inputs, dive, charge, burst, a guard with a lunge, shrine restoration and validated anchors. Existing slot one uses the original storage key.
- render.js maintains a single cached backdrop, new effects and control hints. test.mjs covers progression and simulated devices. See [test report](TEST_REPORT.md).
- The original art remains. New movement uses existing poses, trails, recoil, timing and effects. Dedicated recovery, death, resurrection and attack in-between frames are missing.
- The guard shares the jackal sprite. Audio transitions are functional, but short loops and impact variety need a human mix pass. Browser gamepad identity, vibration and audio activation depend on the device. Playtime advances during simulation and persists at save events.
- Next priority is physical pad verification and combat balance, then a bespoke guardian silhouette and frame pass. Review [development plan](DEVELOPMENT_PLAN.md) and [reference study](REFERENCE_STUDY.md) before expansion. No release or main-branch merge authorized.
