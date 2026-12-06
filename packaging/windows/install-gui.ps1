# Install Cairn: shows a native progress window and runs install.ps1 of this release in the
# background (no console window). If Cairn is already there, it offers to open it or update it.
#Requires -Version 5.1
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

# install.ps1 travels inside this single file, base64-encoded by scripts/build-exe.ps1, so the
# installer is one .exe with nothing else to lose or leave behind.
$InstallScriptB64 = '__INSTALL_PS1_B64__'
$InstallScript = Join-Path ([IO.Path]::GetTempPath()) ("cairn-install-" + [Guid]::NewGuid().ToString("N") + ".ps1")
[IO.File]::WriteAllBytes($InstallScript, [Convert]::FromBase64String($InstallScriptB64))
$CairnHome = Join-Path $env:USERPROFILE 'Cairn'
$CairnCmd = Join-Path $CairnHome 'Cairn.cmd'

function Show-Error($message) {
  [System.Windows.Forms.MessageBox]::Show($message, 'Cairn', [System.Windows.Forms.MessageBoxButtons]::OK, [System.Windows.Forms.MessageBoxIcon]::Error) | Out-Null
}

# Already installed: offer to open it, or to update it in place. Nothing is asked twice.
if (Test-Path $CairnCmd) {
  $choice = [System.Windows.Forms.MessageBox]::Show(
    "Cairn is already installed on this computer.`n`nYes: open Cairn.`nNo: update Cairn to this release.`nCancel: do nothing.",
    'Cairn', [System.Windows.Forms.MessageBoxButtons]::YesNoCancel, [System.Windows.Forms.MessageBoxIcon]::Question)
  if ($choice -eq [System.Windows.Forms.DialogResult]::Cancel) { Remove-Item -Force $InstallScript -ErrorAction SilentlyContinue; exit 0 }
  if ($choice -eq [System.Windows.Forms.DialogResult]::Yes) {
    Start-Process -FilePath $CairnCmd
    Remove-Item -Force $InstallScript -ErrorAction SilentlyContinue
    exit 0
  }
}

# Run install.ps1 in the background, merging its output into one log file (the same way the
# progress window on macOS reads install.sh's own step lines).
$Log = Join-Path ([IO.Path]::GetTempPath()) ("cairn-install-" + [Guid]::NewGuid().ToString("N") + ".log")
New-Item -ItemType File -Path $Log -Force | Out-Null
$Quoted = '"' + $InstallScript + '" > "' + $Log + '" 2>&1'
$Process = Start-Process -FilePath 'powershell.exe' `
  -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command', "& $Quoted") `
  -WindowStyle Hidden -PassThru

# A small window with a progress bar, updated from the step lines ("==> ...") install.ps1 writes.
$Form = New-Object System.Windows.Forms.Form
$Form.Text = 'Installing Cairn'
$Form.Size = New-Object System.Drawing.Size(420, 140)
$Form.FormBorderStyle = 'FixedDialog'
$Form.MaximizeBox = $false
$Form.MinimizeBox = $false
$Form.StartPosition = 'CenterScreen'
$Form.ControlBox = $false

$Label = New-Object System.Windows.Forms.Label
$Label.Text = 'Starting...'
$Label.AutoSize = $false
$Label.Size = New-Object System.Drawing.Size(380, 20)
$Label.Location = New-Object System.Drawing.Point(20, 20)
$Form.Controls.Add($Label)

$Bar = New-Object System.Windows.Forms.ProgressBar
$Bar.Minimum = 0
$Bar.Maximum = 8
$Bar.Value = 0
$Bar.Size = New-Object System.Drawing.Size(380, 24)
$Bar.Location = New-Object System.Drawing.Point(20, 50)
$Form.Controls.Add($Bar)

$Script:ExitCode = $null
$Script:LastLine = ''

$Timer = New-Object System.Windows.Forms.Timer
$Timer.Interval = 400
$Timer.Add_Tick({
  $text = ''
  try { $text = Get-Content -Path $Log -Raw -ErrorAction Stop } catch { $text = '' }
  $steps = ([regex]::Matches($text, '==>')).Count
  if ($steps -gt $Bar.Maximum) { $steps = $Bar.Maximum }
  $Bar.Value = $steps
  $lines = $text -split "`r?`n" | Where-Object { $_ -match '==>' }
  if ($lines.Count -gt 0) {
    $Script:LastLine = ($lines[-1] -replace '^\s*==>\s*', '')
    $Label.Text = $Script:LastLine
  }
  if ($Process.HasExited) {
    $Timer.Stop()
    $Bar.Value = $Bar.Maximum
    $Script:ExitCode = $Process.ExitCode
    $Form.Close()
  }
})
$Form.Add_Shown({ $Timer.Start() })
[System.Windows.Forms.Application]::Run($Form)

Remove-Item -Force $InstallScript -ErrorAction SilentlyContinue

if ($Script:ExitCode -ne 0) {
  Show-Error "The installation stopped. Open Install Cairn again, or see the log for details:`n$Log"
  exit 1
}
exit 0
