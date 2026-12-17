$ErrorActionPreference = 'Stop'

$sourceDir = $PSScriptRoot
$projectRoot = (Resolve-Path (Join-Path $sourceDir '..\..')).Path
$buildRoot = Join-Path $projectRoot 'Builds'
$standaloneSource = Join-Path $sourceDir 'ThiefAndTheNecklace.html'
$standaloneRelease = Join-Path $buildRoot 'ThiefAndTheNecklace-BrowserDemo-v0.2.html'
$zipRelease = Join-Path $buildRoot 'ThiefAndTheNecklace-BrowserDemo-v0.2.zip'
$stageDir = Join-Path $buildRoot 'BrowserDemo-Package-Stage'

New-Item -ItemType Directory -Path $buildRoot -Force | Out-Null

$html = [System.IO.File]::ReadAllText((Join-Path $sourceDir 'index.html'))
$css = [System.IO.File]::ReadAllText((Join-Path $sourceDir 'style.css'))
$javascript = [System.IO.File]::ReadAllText((Join-Path $sourceDir 'game.js'))
$stylesheetLink = '<link rel="stylesheet" href="style.css">'
$scriptLink = '<script src="game.js"></script>'
if (-not $html.Contains($stylesheetLink) -or -not $html.Contains($scriptLink)) {
    throw 'index.html is missing the expected stylesheet or game script link.'
}

$singleFile = $html.Replace($stylesheetLink, "<style>`n$css`n</style>")
$singleFile = $singleFile.Replace($scriptLink, "<script>`n$javascript`n</script>")
$utf8NoBom = [System.Text.UTF8Encoding]::new($false)
[System.IO.File]::WriteAllText($standaloneSource, $singleFile, $utf8NoBom)
[System.IO.File]::WriteAllText($standaloneRelease, $singleFile, $utf8NoBom)

$resolvedBuildRoot = (Resolve-Path $buildRoot).Path.TrimEnd('\') + '\'
$resolvedStageDir = [System.IO.Path]::GetFullPath($stageDir)
if (-not $resolvedStageDir.StartsWith($resolvedBuildRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
    throw 'Package staging path is outside Builds; refusing to modify it.'
}
if (Test-Path -LiteralPath $stageDir) {
    Remove-Item -LiteralPath $stageDir -Recurse -Force
}
New-Item -ItemType Directory -Path $stageDir | Out-Null
foreach ($name in @('index.html', 'game.js', 'style.css', 'README.txt')) {
    Copy-Item -LiteralPath (Join-Path $sourceDir $name) -Destination (Join-Path $stageDir $name)
}
if (Test-Path -LiteralPath $zipRelease) {
    Remove-Item -LiteralPath $zipRelease -Force
}
Compress-Archive -Path (Join-Path $stageDir '*') -DestinationPath $zipRelease -CompressionLevel Optimal
Remove-Item -LiteralPath $stageDir -Recurse -Force

Write-Output "Standalone demo: $standaloneRelease"
Write-Output "itch.io HTML package: $zipRelease"
