# DUAT · The Sunless King

**Feather of Return** is a five-room, offline action platformer. Open DUAT.html in Chrome or Edge. Use the same browser and file location to keep your checkpoint. The original four-room prototype remains outside this folder.

## Play

Move with A/D or arrows. Hold Space for a full jump. Use J for a three-strike chain, K to dash, L to parry just before impact, H to heal and E to interact. After a parry, strike within about a second for a powerful counter. Press M for a route diagram and relics. Press Esc to pause.

Follow the eclipse east to the sanctuary. Take the feather under the moon. Return left and jump twice to the high arch above the middle platform. Press E to enter the lake. Look for a lost heart on the Causeway and a ferry at the far shore. Move out of the marked column before it burns.

Standard gamepad bindings use the left stick or D-pad, south for jump, west for strike, east for dash, north for healing, LB for parry, RB for interact, View for map and Menu for pause. Keyboard prompts remain on screen.

One checkpoint is saved at room entry and when progression changes. Continue starts the room with full supplies. Cleared ordinary encounters stay cleared. Continue after victory lets you challenge the king again. New descent asks before replacing the save.

## Development

Use Node 24. From this directory run `node build.mjs` to package one offline HTML file, then `node test.mjs` for simulation tests. No package install or web server is required. The generated HTML is excluded from Git. The build combines shell.html, ui.js, world.js, combat.js and render.js in order and embeds the PNG files. duat.template is the original reference source and is excluded from the build.

See [development status](DEVELOPMENT_STATUS.md), [testing](TESTING.md) and [art and credits](ART_DIRECTION.md).
