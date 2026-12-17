# Build and validation

## Unity project

- Required editor version: `6000.3.0f1` from `ProjectSettings/ProjectVersion.txt`.
- Windows development builds require the Unity Editor license and Windows Build Support.
- Unity Test Framework `1.4.6` is declared in `Packages/manifest.json`.
- No online provider, backend, production credentials, or Unity Cloud project is configured.

Open the repository root in Unity Hub, allow package resolution to finish, and inspect the Console. First-open editor initialization may create a Bootstrap scene and default scenario assets. If compilation and initialization succeed, open the generated Bootstrap scene and try the local prototype. The UI offers solo play against three simulated rivals and pass-and-play for 4–6 local players. Solo rival votes are randomized and do not reason over clues.

## Windows development player

From the repository root, run `./Tools/Build-WindowsDevelopment.ps1` in PowerShell or pass `-UnityEditorPath`. The helper makes an isolated copy, omitting documentation, demos, generated output, Visual presentation sources, and Edit Mode test sources. It invokes the existing Windows build automation and copies the player to `Builds/WindowsDevelopment/ThiefAndTheNecklace.exe`. The build log is written to `Production/Logs/windows-development-build.log`.

This is a local development build of the offline prototype, not a release candidate. Recorded attempts on 2026-10-29/30 did not produce a player: earlier attempts reported compile errors and the later attempt was blocked by the absence of an active Unity Editor license. See [the build task log](../Production/Task-Logs/Windows-Development-Build-2026-10-29.md). The current source has no successful build evidence.

## Browser proof of idea

Open `Demo/Browser/ThiefAndTheNecklace.html` for a single-file local demo. To regenerate the standalone HTML and the itch.io package, run `Demo/Browser/Package-BrowserDemo.ps1` in PowerShell. The outputs are `Builds/ThiefAndTheNecklace-BrowserDemo-v0.2.html` and `Builds/ThiefAndTheNecklace-BrowserDemo-v0.2.zip`; the ZIP contains `index.html` at its root. No server or external assets are required. This browser adaptation is separate from the Unity player and uses simple simulated rival votes.

## Evidence required for a release

1. Fresh import and compile with the pinned Unity version.
2. Run the Edit Mode suites under `Assets/ThiefAndTheNecklace/Tests/EditMode` and retain run artifacts.
3. Play the full match flow, including private handoff, discussion, vote/runoff, reveal, scoring, and five-round completion.
4. Validate scenarios for 4, 5, and 6 players, all supported difficulties, and reproducible seeds.
5. Before production packaging, connect approved providers and run the declared integration, security, accessibility, performance, platform, rollback, and release gates.

Never mark a check as passed without the candidate build ID, source revision, platform/environment, run ID, and evidence location. The GW17 test catalog, GW18 final release gate, PB9 release pack, and [finalization checklist](../Production/Finalization/README.md) define the remaining acceptance requirements. No production package or provider-backed service is configured here.
