# Proof of Idea: Solo Mode

**Date:** 2026-12-17 (Asia/Calcutta)
**Scope:** Make the existing five-round offline loop playable by one person.
**Status:** Implemented in source; Unity build and in-editor play check still pending license activation.

## Changes

- Added a main-menu mode selector for solo play against three computer rivals or 4–6 player pass-and-play.
- In solo mode, only the human player's private role card is shown. Computer roles remain hidden until the reveal.
- The computer rivals are treated as ready when discussion starts, so the human can end discussion and vote without waiting for the three-minute timer.
- After the human locks a ballot, the three computer players submit hidden, deterministic randomized votes. Runoffs use a separate deterministic seed.
- Added proof-of-idea messaging in the menu and How To Play screen that describes the computer voting as simple simulated ballots.

## Limits and verification

The computer rivals do not evaluate clues or participate in discussion; they currently provide simulated votes only. The pass-and-play route continues to use the existing handoff flow. `git diff --check` was clean during implementation. No test suite was added or run. Unity play/build verification remains unavailable until a valid Unity Editor license is activated on the machine.
