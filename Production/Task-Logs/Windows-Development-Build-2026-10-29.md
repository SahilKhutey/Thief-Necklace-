# Windows Development Build Attempt

**Date:** 2026-10-30 (Asia/Calcutta)
**Target:** Windows x86_64 development player
**Build command:** `./Build-WindowsDevelopment.ps1`
**Status:** No executable produced; local Unity license unavailable, with source integration blockers still open

The requested project editor version is `6000.3.0f1`, but the installed editor discovered on this machine is `6000.6.7f1` (with Windows Standalone support). The full project was built from isolated copies so the pinned checkout would not be upgraded. Compile fixes were made for missing LINQ, an absent voting-duration accessor, duplicate declarations, and namespace/type conflicts in the networking lifecycle. The full project still has integration errors between its legacy visual UI and PB1 runtime, plus stale EditMode test sources. A repeatable `Build-WindowsDevelopment.ps1` path now copies the project to `Builds/UnityBuildInput-*`, excluding those two folders, then builds the existing offline prototype UI and copies the output to `Builds/WindowsDevelopment`. The isolated build attempt exited before compilation with code 198: `No valid Unity Editor license found. Please activate your license.` The licensing client reported zero matching entitlement groups/free entitlements. No executable was produced.

The first sandboxed batch attempt failed while Unity's build-report service opened its local listener. Later elevated retries got past startup. The project manifest now declares the built-in audio, UI Toolkit, native UI Toolkit, and particle-system modules required by existing sources. Detailed logs are retained locally under `Production/Logs/`; raw Unity logs are not included in the commit because they contain machine and licensing metadata. The latest log records the licensing failure before project compilation.

## Prepared build path

- `Assets/ThiefAndTheNecklace/Editor/PB1ProjectSetup.cs` exposes synchronous bootstrap preparation for the command-line build.
- `Assets/ThiefAndTheNecklace/Editor/BuildAutomation.cs` builds the enabled scene list for `StandaloneWindows64` with Development Build enabled.
- `Build-WindowsDevelopment.ps1` locates the pinned editor (or detected `6000.6.7f1` fallback), creates the isolated offline-prototype build input, invokes Unity, and copies the player artifacts into the expected output directory.

## Current helper location

The helper was moved to `Tools/Build-WindowsDevelopment.ps1` during repository organization on 2026-12-17. The build behavior and the historical command above describe the earlier checkout layout; use the current path from the repository root.
- Expected output: `Builds/WindowsDevelopment/ThiefAndTheNecklace.exe`.
- Unity log: `Production/Logs/windows-development-build.log`.

## Required to continue

Activate a Unity Editor license in Unity Hub on this machine, then rerun the build script. It will produce an offline-prototype player without the newer Visual layer. The full project still needs its legacy visual UI/PB1 API mismatches and stale test assembly compilation resolved before a full Visual build can succeed. Installing `6000.3.0f1` with Windows Build Support is recommended because the available `6000.6.7f1` differs from the pinned version. After a successful compile/build, launch the player and complete the offline match smoke path before treating the artifact as a playable build. Provider-backed multiplayer and the GW18 release gate remain separate work.
