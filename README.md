# DUAT · The Sunless King

**Feather of Return** is a five-room, offline action platformer. Open DUAT.html in Chrome or Edge. Use the same browser and file location to keep your checkpoint. The original four-room prototype remains outside this folder.

## Play

Move with A/D, jump with Space, attack with the mouse or J/U and parry with Q. Use E to interact. See [controls and remapping](CONTROLS.md) and [combat](COMBAT_DESIGN.md).

Follow the eclipse east to the sanctuary. Take the feather under the moon. Return left and jump twice to the high arch above the middle platform. Press E to enter the lake. Look for a lost heart on the Causeway and a ferry at the far shore. Move out of the marked column before it burns.

Use the title screen to choose one of three browser save slots. Rest under the feather to refill health and bind your return. Entering another room moves the checkpoint. Continue after victory allows a rematch.

## Development

Use Node 24. From this directory run `node build.mjs` to package one offline HTML file, then `node test.mjs` for simulation tests. No package install or web server is required. The generated HTML is excluded from Git. The build combines shell.html, ui.js, world.js, combat.js and render.js in order and embeds the PNG and MP3 files. duat.template is the original reference source and is excluded from the build.

See [progress](PROGRESS.md), [verification](TEST_REPORT.md) and [art and credits](ART_DIRECTION.md).
