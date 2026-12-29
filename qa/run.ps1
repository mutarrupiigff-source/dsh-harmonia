# Requires PowerShell 7 and DSH desktop installed for the current user.
param([int]$Port=35717)
$ErrorActionPreference='Stop'
if($Port -lt 1024 -or $Port -gt 65535 -or $Port -eq 35638){throw 'Choose a free port'}
$ports=[System.Net.NetworkInformation.IPGlobalProperties]::GetIPGlobalProperties().GetActiveTcpListeners().Port
if($ports -contains $Port -or $ports -contains 35638){throw 'Test ports already in use'}
$work=if(Get-Command New-DevScratch -ErrorAction SilentlyContinue){New-DevScratch}else{[IO.Directory]::CreateDirectory((Join-Path ([IO.Path]::GetTempPath()) ('harmonia-'+[guid]::NewGuid()))).FullName}
$env:HA_PORT="$Port"
$env:HA_SHARE='1'
$base=Split-Path $PSScriptRoot -Parent
$version=(Get-Content -LiteralPath "$base/package.json" -Raw |ConvertFrom-Json).version
$package=(Resolve-Path -LiteralPath "$base/dist/dsh-harmonia-1214-$version.tgz").Path
try {
 & "$PSScriptRoot/host.ps1" -Scratch $work -Port $Port -Package $package
 foreach($file in 'landscape.cjs','regression.cjs'){
   node "$PSScriptRoot/$file" $work
   if($LASTEXITCODE){throw "Failed $file"}
 }
}finally{
 & "$PSScriptRoot/host.ps1" -Scratch $work -Port $Port -Off
 Write-Output "Local fixtures and screenshots (private): $work"
}
