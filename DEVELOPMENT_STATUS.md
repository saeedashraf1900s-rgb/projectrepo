Current work is tracked in [PROGRESS.md](PROGRESS.md). The notes below describe the earlier prototype.

# Development status · 15 December 2026

## Audit and priorities

The original was a 480 × 270 HTML Canvas game with inline JavaScript, Web Audio, two embedded images, fixed steps and keyboard controls. No dependency manifest, repeatable build, automated tests, CI, saves, remapping, gamepad input or world state. Movement had coyote time and buffering but instant speed and a fixed arc. Screen transitions assumed forward progression. One-way top collisions are intentional. Holding strike could finish the original boss. The two enemy roles and enlarged guardian shared most poses. Room art repeated and lacked depth cues. Effects and sprite parts are drawn per frame. Desktop performance has not been profiled.

1. Preserve baseline 5b0c27b. Extract assets and support reproducible offline builds.
2. Keep the fixed-step engine. Improve controls, collision recovery, defensive timing and return paths.
3. Connect the sanctuary and charged arch, then build and test both paths to the king.
4. Refine the boss silhouette, animation and environmental detail after hands-on difficulty feedback.

## Current slice

Branch feature/feather-of-return. world.js contains room data, tuning, travel and checkpoint schema. combat.js runs at 60 simulation ticks per second. ui.js handles input, menus and audio. render.js draws the scene and runs the accumulator. The scripts still share global state. All new names, relic effects and story beats are fiction.

The Sunless King buried his own name to escape judgment. The feather grants a second jump. The optional heart restores a stolen year of life. The king's name returns when his crown breaks.

## Next work and limitations

The king and falcon bearer have dedicated poses. Prioritize more walk frames, a clearer distinction between warning and recovery poses, and human balance tests with and without the heart. Measure browser frame time on modest hardware before expanding the region. Check gamepad hot-plug and remapping, particularly held directions through menus. Add controller-specific prompts, persistent accessibility preferences and independent save slots. Audio uses synthesized cues and a repeating motif. No recorded soundtrack or voice acting. The map is a route diagram. No NPC quest system or equipment screen yet.

GitHub remote origin is saeedashraf1900s-rgb/projectrepo. The original local prototype history is preserved separately. Review changes on the development branch before merging.
