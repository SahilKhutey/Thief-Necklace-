# Browser Demo Package

**Date:** 2026-12-17 (Asia/Calcutta)
**Artifact:** `Builds/ThiefAndTheNecklace-BrowserDemo-v0.1.zip`
**Status:** Packaged as a self-contained HTML5 proof of idea.

## Interactive flow

Title and seed setup → five case rounds → private role and clue → discussion with rival statements and responses → hidden vote → tie runoff → truth and timeline reveal → round scoring → final standings.

The browser version is a lightweight web adaptation, not a Unity export. It contains a single human player and three simulated rivals. Rivals cast deterministic randomized ballots; they do not infer from clues. There is no online multiplayer, account, server, persistent profile, or external asset dependency.

## Packaging and verification

- ZIP contains `index.html`, `game.js`, `style.css`, and `README.txt` at its root.
- JavaScript syntax check passed with `node --check`.
- ZIP contents were inspected; `index.html` is at the root with all required files alongside it.
- A browser preview was not run. The computer-use browser policy rejected opening the workspace's `file:` URL and prohibited alternate browser routes. Unity licensing remains unavailable, so there is no Unity build to preview.

To publish on itch.io, create an HTML game project and upload the ZIP as the browser-playable file. No account publishing action was performed.
