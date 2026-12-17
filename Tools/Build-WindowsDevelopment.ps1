param(
    [string]$UnityEditorPath = $env:UNITY_EDITOR_PATH
)

$ErrorActionPreference = 'Stop'
$projectRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$expectedVersion = (Get-Content -LiteralPath (Join-Path $projectRoot 'ProjectSettings\ProjectVersion.txt') |
    Where-Object { $_ -match '^m_EditorVersion:' } | Select-Object -First 1) -replace '^m_EditorVersion:\s*', ''

if ([string]::IsNullOrWhiteSpace($UnityEditorPath)) {
    $candidates = @(
        (Join-Path $env:ProgramFiles "Unity\Hub\Editor\$expectedVersion\Editor\Unity.exe"),
        (Join-Path $env:ProgramFiles "Unity Hub\Editor\$expectedVersion\Editor\Unity.exe"),
        (Join-Path ${env:ProgramFiles(x86)} "Unity Hub\Editor\$expectedVersion\Editor\Unity.exe"),
        (Join-Path $env:LOCALAPPDATA "Programs\Unity Hub\Editor\$expectedVersion\Editor\Unity.exe"),
        (Join-Path $env:ProgramFiles 'Unity\Hub\Editor\6000.6.7f1\Editor\Unity.exe')
    )
    $UnityEditorPath = $candidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
}

if ([string]::IsNullOrWhiteSpace($UnityEditorPath) -or -not (Test-Path -LiteralPath $UnityEditorPath)) {
    throw "Unity Editor $expectedVersion was not found. Install it with Windows Build Support, or pass -UnityEditorPath / set UNITY_EDITOR_PATH. No executable was produced."
}

$buildRoot = Join-Path $projectRoot 'Builds'
New-Item -ItemType Directory -Force -Path $buildRoot | Out-Null
$inputRoot = Join-Path $buildRoot ('UnityBuildInput-' + [guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $inputRoot | Out-Null
$excluded = @(
    (Join-Path $projectRoot '.git'),
    (Join-Path $projectRoot 'Library'),
    (Join-Path $projectRoot 'Temp'),
    (Join-Path $projectRoot 'obj'),
    (Join-Path $projectRoot 'Builds'),
    (Join-Path $projectRoot 'Logs'),
    (Join-Path $projectRoot 'Docs'),
    (Join-Path $projectRoot 'Demo'),
    (Join-Path $projectRoot 'Production'),
    (Join-Path $projectRoot 'Release'),
    (Join-Path $projectRoot 'Tools'),
    (Join-Path $projectRoot 'Assets\ThiefAndTheNecklace\Tests'),
    (Join-Path $projectRoot 'Assets\ThiefAndTheNecklace\Visual')
)
$copyArgs = @($projectRoot, $inputRoot, '/E', '/NFL', '/NDL', '/NJH', '/NJS', '/NP', '/XD') + $excluded
& robocopy @copyArgs | Out-Null
if ($LASTEXITCODE -ge 8) { throw "Could not prepare isolated build input (robocopy exit $LASTEXITCODE)." }

$logDirectory = Join-Path $projectRoot 'Production\Logs'
New-Item -ItemType Directory -Force -Path $logDirectory | Out-Null
$logPath = Join-Path $logDirectory 'windows-development-build.log'
$quotedProject = '"' + $inputRoot + '"'
$quotedLog = '"' + $logPath + '"'
$arguments = @('-batchmode', '-nographics', '-quit', '-projectPath', $quotedProject,
    '-executeMethod', 'ThiefAndTheNecklace.EditorTools.BuildAutomation.BuildWindowsDevelopment',
    '-logFile', $quotedLog)
$unity = Start-Process -FilePath $UnityEditorPath -ArgumentList $arguments -Wait -PassThru -WindowStyle Hidden
if ($unity.ExitCode -ne 0) {
    if (Test-Path -LiteralPath $logPath) {
        $licenseFailure = Select-String -LiteralPath $logPath -Pattern 'No valid Unity Editor license found' -Quiet
        if ($licenseFailure) { throw "Unity has no active editor license. Sign in and activate Unity in Hub, then retry. Log: $logPath" }
    }
    throw "Unity build command exited with code $($unity.ExitCode). Review $logPath."
}

$builtOutput = Join-Path $inputRoot 'Builds\WindowsDevelopment'
$builtPlayer = Join-Path $builtOutput 'ThiefAndTheNecklace.exe'
if (-not (Test-Path -LiteralPath $builtPlayer)) {
    throw "Unity returned success but the expected player is missing: $builtPlayer. Review $logPath."
}

$playerOutput = Join-Path $buildRoot 'WindowsDevelopment'
New-Item -ItemType Directory -Force -Path $playerOutput | Out-Null
Get-ChildItem -LiteralPath $builtOutput -Force | Copy-Item -Destination $playerOutput -Recurse -Force
Write-Output "Windows development player created: $(Join-Path $playerOutput 'ThiefAndTheNecklace.exe')"
Write-Output "Build uses the offline prototype UI; the Visual folder and EditMode tests were excluded from the isolated build copy."
Write-Output "Unity build log: $logPath"
