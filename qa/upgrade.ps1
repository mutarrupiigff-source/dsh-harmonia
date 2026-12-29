param([Parameter(Mandatory=$true)][string]$Scratch,[Parameter(Mandatory=$true)][string]$OldPackage)
$ErrorActionPreference='Stop'
$env:DO_NOT_TRACK='1'
$env:HARMONIA_TEST='1'
$cli=Join-Path $env:LOCALAPPDATA 'Programs/DeepSeek Harness/resources/runtime/cli/bin/dsh.cmd'
$run=Join-Path $Scratch ('check-'+[guid]::NewGuid().ToString('N').Substring(0,9))
New-Item -Path $run -ItemType Directory|Out-Null
$env:DSH_HOME=Join-Path $run 'dsh'
$test=Join-Path $env:DSH_HOME 'profiles/desktop'
New-Item -ItemType Directory -Path $test|Out-Null
@{name='dsh-profile-desktop';private=$true;dependencies=@{};dsh=@{profile=@{bundles=@('@deepseek-ai/dsh-base','@deepseek-ai/dsh-web-app','@deepseek-ai/dsh-desktop-host')}}} | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath (Join-Path $test 'package.json') -Encoding utf8NoBOM
@('packages:','  - .','','nodeLinker: hoisted','autoInstallPeers: false')|Set-Content -LiteralPath (Join-Path $test 'pnpm-workspace.yaml') -Encoding utf8NoBOM
foreach($f in 'cordis.yml','cordis.patch.yml'){Set-Content -LiteralPath (Join-Path $test $f) -Value '[]' -Encoding utf8NoBOM}
$dist=(Resolve-Path "$PSScriptRoot/../dist").Path
Expand-Archive -LiteralPath "$dist/万象之境-1.0.0-Windows.zip" -DestinationPath "$run/试装 目录"
$package=Join-Path $run '试装 目录/HARMONIA-1214'
$old=Join-Path $run 'old-package.tgz'
Copy-Item -LiteralPath $OldPackage -Destination $old
function Confirm-Result([string]$Version){
 $profileData=Get-Content -LiteralPath "$test/package.json" -Raw|ConvertFrom-Json
 $list=$profileData.dsh.profile.bundles
 if(($list|Where-Object {$_ -notmatch '^dsh-'} ) -join ',' -ne '@deepseek-ai/dsh-base,@deepseek-ai/dsh-web-app,@deepseek-ai/dsh-desktop-host'){throw 'Base bundles changed'}
 if(@($list|Where-Object {$_ -match '^dsh-'}).Count -ne [int]($Version.Length -gt 0)){throw 'old bundle count'}
 if(!$Version){return}
 $plugin=Join-Path $test 'node_modules/dsh-harmonia-1214'
 if((Get-Content -LiteralPath "$plugin/package.json" -Raw | ConvertFrom-Json).version -ne $Version){throw "Not version $Version"}
 if($Version -eq '1.0.0'){
  $src=Join-Path $dist 'dsh-harmonia-1214'
  foreach($f in Get-ChildItem -LiteralPath $src -File -Recurse){
   if((Get-FileHash -LiteralPath (Join-Path $plugin $f.FullName.Substring($src.Length+1))).Hash -ne (Get-FileHash -LiteralPath $f.FullName).Hash){throw 'Content mismatch'}
  }
 }
 Write-Output "Verified $Version"
}
function Invoke-SkinBundle([bool]$Restore){
 $f=if($Restore){'回退本次升级.cmd'}else{'安装或升级万象之境.cmd'}
 & (Join-Path $package $f)
 if($LASTEXITCODE){throw "Switch failed: $f"}
}
Invoke-SkinBundle $false
Confirm-Result '1.0.0'
Invoke-SkinBundle $true
Confirm-Result ''
& $cli plugin --profile desktop add $old --offline --ignore-scripts
if($LASTEXITCODE){throw 'Cannot stage 0.3.0'}
Confirm-Result '0.3.0'
Invoke-SkinBundle $false
Confirm-Result '1.0.0'
Invoke-SkinBundle $false
Confirm-Result '1.0.0'
Invoke-SkinBundle $true
Confirm-Result '0.3.0'
Invoke-SkinBundle $true
Confirm-Result '0.3.0'
Invoke-SkinBundle $false
Set-Content -LiteralPath $old -Value 'Corrupt only the temporary fixture'
Invoke-SkinBundle $true
Confirm-Result '0.3.0'
Write-Output 'DESKTOP RESTORE OK · fallback copy verified'
