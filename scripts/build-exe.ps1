# Builds Cairn-Setup.exe on Windows: a small installer, with install.ps1 of this release embedded
# in it, so there is one installer for every way of installing.
#
#   scripts/build-exe.ps1 [output folder, default dist]
#
# It shows a native progress window while it installs (no console window). Built with ps2exe
# (installed from the PowerShell Gallery if missing), a small open-source PowerShell-to-exe compiler.
#Requires -Version 5.1
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$Out = if ($args.Count -gt 0) { $args[0] } else { Join-Path $Root 'dist' }

$ConfigText = Get-Content -Path (Join-Path $Root 'cairn\config.py') -Raw
$Match = [regex]::Match($ConfigText, 'VERSION = "([^"]+)"')
if (-not $Match.Success) { throw 'Cannot read the version from cairn/config.py' }
$Version = $Match.Groups[1].Value

$InstallPs1 = Join-Path $Root 'install.ps1'
$InstallBytes = [IO.File]::ReadAllBytes($InstallPs1)
$InstallB64 = [Convert]::ToBase64String($InstallBytes)

$Template = Get-Content -Path (Join-Path $Root 'packaging\windows\install-gui.ps1') -Raw
if ($Template -notmatch [regex]::Escape('__INSTALL_PS1_B64__')) { throw 'install-gui.ps1 no longer has the placeholder for the embedded installer.' }
$Merged = $Template.Replace('__INSTALL_PS1_B64__', $InstallB64)

$Stage = Join-Path ([IO.Path]::GetTempPath()) ('cairn-exe-build-' + [Guid]::NewGuid().ToString('N'))
New-Item -ItemType Directory -Path $Stage | Out-Null
$MergedPath = Join-Path $Stage 'install-gui.ps1'
[IO.File]::WriteAllText($MergedPath, $Merged, (New-Object Text.UTF8Encoding $false))

if (-not (Get-Module -ListAvailable -Name ps2exe)) {
  Install-Module -Name ps2exe -Scope CurrentUser -Force -Repository PSGallery
}
Import-Module ps2exe

New-Item -ItemType Directory -Force -Path $Out | Out-Null
$ExePath = Join-Path $Out 'Cairn-Setup.exe'
if (Test-Path $ExePath) { Remove-Item -Force $ExePath }

Invoke-ps2exe -inputFile $MergedPath -outputFile $ExePath `
  -noConsole -title 'Install Cairn' -product 'Cairn' -version $Version

Remove-Item -Recurse -Force $Stage

$Hash = (Get-FileHash -Path $ExePath -Algorithm SHA256).Hash.ToLower()
"$Hash *Cairn-Setup.exe" | Set-Content -Path (Join-Path $Out 'Cairn-Setup.exe.sha256') -Encoding ASCII
Write-Host "Built $ExePath ($Version)"
Write-Host (Get-Content (Join-Path $Out 'Cairn-Setup.exe.sha256'))
