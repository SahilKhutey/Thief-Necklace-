# Repository organization and finalization

**Date:** 2026-12-17 (Asia/Calcutta)
**Scope:** Repository layout, documentation entry points, and local build tooling.

## Changes

- Kept `Assets/`, `Packages/`, and `ProjectSettings/` at the repository root so Unity Hub can open the checkout directly.
- Moved P1–P9 design references and the original GDD into `Docs/Design/`.
- Moved PB implementation status and notes into `Docs/Implementation/`.
- Moved the Windows development build helper into `Tools/` and adjusted it to find the Unity root from its new location.
- Excluded documentation, demo files, release records, and local build logs from the isolated Unity build copy.
- Rewrote the root README and documentation index, updated repository status and build guidance, and added indexes for the document groups.
- Ignored generated Unity log files while preserving the tracked logging policies and templates.

## Verification boundary

No Unity build or Edit Mode test suite was run for this documentation and repository-organization change. Existing machine-local Unity logs from 2026-10-29/30 record compiler failures and a later inactive-license failure; no Windows player was produced. The raw machine logs are excluded from version control. The project remains a development prototype and the PB9/GW18 release gates remain blocked pending build, gameplay, integration, and platform evidence.
