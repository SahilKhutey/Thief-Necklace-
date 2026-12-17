# Browser Demo Package

**Date:** 2026-12-17 (Asia/Calcutta)
**Artifacts:** `Builds/ThiefAndTheNecklace-BrowserDemo-v0.2.html` and `Builds/ThiefAndTheNecklace-BrowserDemo-v0.2.zip`
**Status:** Repackaged after a blank-page report. Added a single-file local launcher and visible startup error details.

## Interactive flow

Title and seed setup → five case rounds → private role and clue → discussion with rival statements and responses → hidden vote → tie runoff → truth and timeline reveal → round scoring → final standings.

The browser version is a lightweight web adaptation, not a Unity export. It contains a single human player and three simulated rivals. Rivals cast deterministic randomized ballots; they do not infer from clues. There is no online multiplayer, account, server, persistent profile, or external asset dependency.

## Packaging and verification

- ZIP contains `index.html`, `game.js`, `style.css`, and `README.txt` at its root.
- JavaScript syntax check passed with `node --check`.
- ZIP contents were inspected; `index.html` is at the root with all required files alongside it.
- A browser preview was not run. The computer-use browser policy rejected opening the workspace's `file:` URL and prohibited alternate browser routes. Unity licensing remains unavailable, so there is no Unity build to preview.

`Demo/Browser/Package-BrowserDemo.ps1` builds a standalone HTML file with embedded CSS and JavaScript, plus the root-level HTML5 ZIP. The standalone file removes the need to extract companion files for local play. The source index also shows a loading screen and reports startup errors in-page.

The package script was run and both artifacts were regenerated. The ZIP was inspected for its four expected root entries. A game-flow browser preview was not available in this environment, so the reported blank page could not be reproduced interactively. No account publishing action was performed. To publish on itch.io, upload the ZIP as the browser-playable file.
