See [TEST_REPORT.md](TEST_REPORT.md) for current coverage. The notes below describe the earlier prototype.

# Verification

Run `node build.mjs` and `node test.mjs` in the project folder. The latter uses Node's VM with simulated keys, a canvas stub and memory-backed storage. It checks short and full jumps, fall recovery, dash protection, potions, parry, the outbound and reverse routes, both relics, saving and loading, the ferry, boss death and retry, victories with and without the extra heart, the phase-two warning and evasion, and malformed storage. It exercises rendering calls without comparing actual pixels.

Chrome was used to inspect the offline title, first room, route diagram and boss on the initial branch build. The last changes to the marked column, chains and health decoration were simulation-tested only. Desktop frame rate, sound balance, controller hardware, browser storage retention across restarts, Safari and mobile are unverified. No gameplay video was recorded.

For a manual check, play in a separate copy to avoid replacing a live save. Verify Continue after a reload at the sanctuary, reduced motion while taking a hit, the gold warning before the second-phase column, and keyboard focus in the new-game confirmation.
