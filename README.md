# Thief & the Necklace

A Unity social deduction game about reconstructing a royal mystery through private clues, discussion, bluffing, voting, and a reveal.

> **Status: development prototype.** The repository contains an offline Unity prototype, game-system foundations, and a separate browser proof of idea. It is not a production release candidate. Online play, backend services, platform certification, and release evidence are not complete.

## Play the browser demo

Open [the standalone browser demo](Demo/Browser/ThiefAndTheNecklace.html) in a current browser. It runs locally without installation, an account, a server, or internet access. The demo has five mystery rounds, a private role and clue, discussion, voting and runoff, reveals, and match scoring. Its three computer rivals use simulated votes; they do not reason over clues.

See [the browser demo guide](Demo/Browser/README.txt) for local use and itch.io packaging. The browser demo is a lightweight adaptation and is not a Unity export.

## Open the Unity project

1. Install Unity Editor `6000.3.0f1` or a compatible Unity 6.3 LTS patch.
2. Open this repository root in Unity Hub and allow package resolution to finish.
3. Inspect the Unity Console for import and compiler errors. First-open initialization may create the Bootstrap scene and default scenario assets.
4. If initialization succeeds, open the generated Bootstrap scene and try **Play Local · 4 Players**.

Read [Build and validation](Docs/BUILDING.md) before creating a player. The current checkout has no verified Unity build or test run. A prior Windows build attempt was blocked by Unity licensing; see [project status](Docs/PROJECT_STATUS.md) and the [build task log](Production/Task-Logs/Windows-Development-Build-2026-10-29.md).

## Project scope

- Local Unity prototype for four to six players, with a five-round match and seeded scenario generation.
- Core rules and test source are present; current Unity compilation and playability remain unverified.
- Networking, backend, profile, and live-operations code provides integration contracts and in-memory foundations. No provider or online service is connected.
- The finalization checklist is a release gate, not a passed certification record.

See [Project status](Docs/PROJECT_STATUS.md) for the current scope and release blockers.

## Repository map

```text
Assets/                         Unity scripts, content, visual layer, and test sources
Packages/                       Unity package manifest
ProjectSettings/                Unity project configuration
Demo/Browser/                   Browser proof of idea and package source
Docs/                            Project guides and reference material
  Design/                        P1–P9 design documents and original GDD
  Implementation/                PB implementation maps and notes
Production/Gameplay/             GW0–GW18 gameplay and production workflows
Production/Finalization/         Release checklist and sign-off templates
Production/Task-Logs/            Development and build records
Release/                         PB9/PB10 release and operations templates
Tools/                           Local development build helper
```

## Documentation

- [Documentation index](Docs/README.md)
- [Design documents](Docs/Design/README.md)
- [Implementation notes](Docs/Implementation/README.md)
- [Architecture](Docs/ARCHITECTURE.md)
- [Build and validation](Docs/BUILDING.md)
- [Contribution guide](Docs/CONTRIBUTING.md)
- [Release policy](Docs/RELEASES_AND_TAGS.md)
- [Security reporting](SECURITY.md)

## License

This repository uses a proprietary license; commercial use requires permission. See [LICENSE.md](LICENSE.md). Third-party packages and materials remain subject to their own terms.
