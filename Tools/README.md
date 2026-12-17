# Local tools

## Windows development player

Run `./Tools/Build-WindowsDevelopment.ps1` from the repository root in PowerShell. The script requires the Unity Editor version recorded in `ProjectSettings/ProjectVersion.txt` and Windows Build Support. It builds an isolated copy into `Builds/WindowsDevelopment/` and writes the Unity log under `Production/Logs/`.

The result is a local development build of the offline prototype, not a release candidate. See [Build and validation](../Docs/BUILDING.md) for current limitations and release evidence requirements.
