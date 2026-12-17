# Build and Validate

## Environment

- Unity Editor: `6000.3.0f1` (`ProjectSettings/ProjectVersion.txt`).
- Package manifest includes Unity Test Framework `1.4.6` and the built-in audio, UI Toolkit, native UI Toolkit, and particle-system modules used by project scripts.
- There is no connected Unity Cloud project, NGO/Relay package, online backend, or production credentials in this project.

## Open and run

Open the repository root as the Unity project through Unity Hub. Sign in and activate a valid Unity Editor license before running batch builds. Allow import/package resolution to finish and inspect Console diagnostics. The project uses an editor initialization path to create a Bootstrap scene/default scenario assets on first open; verify those generated assets before pressing Play. The main menu offers solo mode against three computer rivals or pass-and-play for 4–6 local players. Solo rivals cast deterministic randomized hidden ballots; they do not reason over clues. Set a match seed (10001 by default) to reproduce the same five-round scenario sequence.

## Build a local Windows development player

Install Unity Editor `6000.3.0f1` with Windows Build Support, activate it in Unity Hub, then run `./Build-WindowsDevelopment.ps1`, or pass the editor executable with `-UnityEditorPath`. The script makes an isolated copy, omitting `Assets/ThiefAndTheNecklace/Visual` and `Assets/ThiefAndTheNecklace/Tests`, prepares the Bootstrap scene and scenario assets, builds for `StandaloneWindows64`, and copies the player to `Builds/WindowsDevelopment/ThiefAndTheNecklace.exe`. This target uses the offline prototype UI; it is not the newer Visual presentation layer. The Unity log is written to `Production/Logs/windows-development-build.log`. This is a local development build, not a release candidate; its presence does not satisfy GW18's provider, security, multiplayer, platform, or sign-off gates. The build attempt on 2026-10-30 could not produce a player because Unity reported that no valid editor license was available. The full project still has unresolved compile errors in the excluded visual presentation layer and stale EditMode test sources.

## Share the browser proof of idea

Open `Demo/Browser/ThiefAndTheNecklace.html` for the local HTML5 demo. It is a single file with the styles and game code embedded. Run `Demo/Browser/Package-BrowserDemo.ps1` in PowerShell to regenerate that file and create `Builds/ThiefAndTheNecklace-BrowserDemo-v0.2.html` plus `Builds/ThiefAndTheNecklace-BrowserDemo-v0.2.zip`. The ZIP has `index.html` at its root for an itch.io HTML game upload. The demo runs without a server or external assets and shows startup errors in the page. It is a browser adaptation of the offline loop, not a Unity player; the rivals use randomized hidden ballots and do not reason over clues.

## Validation order

1. Fresh import and compile with the recorded Unity version.
2. Edit Mode suites under `Assets/ThiefAndTheNecklace/Tests/EditMode`, including `ProductionMatchCoreTests`, `RuntimeIntegrationTests`, and `PB1FinalAcceptanceTests` for PB1.2/PB1.3/PB1-FINAL.
3. Offline fresh-session gameplay: scenario intro → private handoff → discussion → vote/runoff → reveal → score → five-round result.
4. Scenario validation across 4/5/6 players and Easy/Normal/Hard, including seed replay and fallback behavior.
5. Inspect GW13 replay/trace artifacts only through the development tooling; public replay records redact event payloads and seeds.
6. Before a production package, compose real provider adapters and run `ProductionIntegrationGate` with the release manifest. It requires the declared Windows, Android, iOS, and WebGL target matrix and rejects debug/fault-injection features or unsupported player counts.
7. Run provider-backed multiplayer, security/privacy, accessibility, performance, soak/load, rollback, and device-matrix validation on the release candidate.

No test result should be marked PASS until tied to a build ID, source revision, platform/environment, run ID, and evidence location. See the finalization checklist, GW14 QA release gate, and PB9 release gate. The provider integration gate and replay/readiness tests have been added to the edit-mode suite, but were not run in this repository update. No provider-backed package or external service connection is configured by these source changes.

GW15 composition and GW16 release-operation contracts are also covered by edit-mode test sources. `ReleaseCandidateGate` consumes actual candidate evidence; it does not perform or certify a deployment. `SafeAnalyticsQueue` requires a host-owned background drain and approved sink. Review `Production/Gameplay/GW15-Production-Integration-Packaging.md` and `Production/Gameplay/GW16-Production-Live-Operations.md` before connecting providers or opening a release channel.

GW17's stable test catalog is `Assets/ThiefAndTheNecklace/Tests/GW17-Test-Catalog.json`; specified cases must not be reported as executed until test-run artifacts exist. GW18's final approval model and current release blockers are documented in `Production/Gameplay/GW18-Final-Production-Release-Gate.md`. `FinalReleaseGate` requires candidate-revision evidence for every quality domain, all 4–8 player-count runs, Android/iOS/WebGL validation, critical verification checks, and matching sign-offs. The current runtime supports 4–6 players and no target build/test artifacts are present, so a production release remains blocked.
