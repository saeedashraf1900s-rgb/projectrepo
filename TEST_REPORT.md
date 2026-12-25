# Test report · Heart Shrine

Node 24 built the self-contained HTML. The simulation passed a full route including short and full jumps, both relics, backtracking, save reload, the ferry, death, the two-phase king, pillar damage and evasion, and victory with and without the extra heart. Additional assertions cover an airborne dive, charge release, burst spending and hit-stop, buffered dodge, shrine anchor, isolated slots, corrupt primary recovery and invalid backups.

Simulated input covered a Sony-labelled pad at index two, held movement across rooms, jump edge detection, active disconnect and pause, an Xbox-labelled parry, keyboard reassignment, key release, pointer facing and right-button heavy. These are browser object simulations. No physical USB or Bluetooth controller was exercised. Full menu navigation, arbitrary mappings and vibration still need device tests.

Isolated headless Chrome checks showed the first room and bindings at 960 × 540 and the active shrine at 1280 × 720. An instrumented copy decoded all seven MP3s and started both music sources through a room transition under an autoplay override. This does not test browser autoplay policy on a physical gamepad. The delivered MP3s matched their embedded bytes.

A single local headless Chrome comparison with GPU disabled ran 90 opening-room draws and a one-pixel readback every 15 draws. Elapsed time changed from 5795 ms to 667 ms after caching the background and removing repeated sentinel filtering. These are batch times, not sustained FPS. Repeat on real hardware before setting a performance target.

Remaining checks include keyboard-only and pad-only full clears, interrupted storage writes, remapping reserved keys, reduced-motion comfort, headphones and speakers, hot-plug during binding capture, varying refresh rates and long session profiling.
