param([ValidateSet('Install','Restore')][string]$Action='Install')
# Run only the bundled DSH plugin manager. Never stop a running app.
$ErrorActionPreference='Stop'
$env:DO_NOT_TRACK='1'
$cli=Join-Path $env:LOCALAPPDATA 'Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd'
if(!(Test-Path -LiteralPath $cli -PathType Leaf)){throw 'DeepSeek Harness was not found in the default location.'}
$homeDir=if($env:DSH_HOME){[IO.Path]::GetFullPath($env:DSH_HOME)}else{Join-Path $env:USERPROFILE '.dsh'}
$profileDir=Join-Path $homeDir 'profiles\desktop'
$staging=if($env:DSH_HOME){Join-Path $homeDir 'harmonia-100'}else{Join-Path $env:LOCALAPPDATA 'DSH-Harmonia-100'}
$name='dsh-harmonia-1214'
$old='dsh-harmonia-1214'
$priorHash='8354F1378B2345B78EC5456EF643974A2A61960A4FB0C1129F97B65BF5D7D5FD'
$priorClient='63242D6AD171B6045368CC2A28A7281FFD1774530A3F02FD95E947F88B79EACA'
$archive='dsh-harmonia-1214-1.0.0.tgz'
$hash='__HASH__'
$clientHash='__CLIENT__'
$manifest=Join-Path $profileDir 'package.json'
if(!(Test-Path -LiteralPath $manifest)){
 if($Action -eq 'Restore'){Write-Output 'Nothing to restore.';return}
 & $cli plugin --profile desktop list --depth=0
 if($LASTEXITCODE -ne 0 -or !(Test-Path -LiteralPath $manifest)){throw 'Desktop profile not ready. Launch DSH once.'}
}
function Read-SkinProfile {
 $cfg=Get-Content -Raw -LiteralPath $manifest -Encoding UTF8 | ConvertFrom-Json
 if($cfg.name -ne 'dsh-profile-desktop'){throw 'Unexpected profile name.'}
 return $cfg
}
function Test-SkinActive([string]$Id) {
 $cfg=Read-SkinProfile
 return ($cfg.dsh.profile.bundles -contains $Id) -or ($null -ne $cfg.dependencies.$Id)
}
function Add-SkinPackage([string]$File) {
 & $cli plugin --profile desktop add $File --offline --ignore-scripts
 if($LASTEXITCODE -ne 0){throw 'DSH add failed.'}
}
function Remove-SkinPackage([string]$Id){
 & $cli plugin --profile desktop remove $Id
 if($LASTEXITCODE -ne 0){throw 'DSH remove failed.'}
}
function Get-SkinHash([string]$Path){
 $hasher=[System.Security.Cryptography.SHA256]::Create()
 $file=[IO.File]::OpenRead($Path)
 try{return [BitConverter]::ToString($hasher.ComputeHash($file)).Replace('-','')}finally{$file.Dispose();$hasher.Dispose()}
}
function Test-FileDigest([string]$File,[string]$Digest) {
 if(!(Test-Path -LiteralPath $File -PathType Leaf) -or (Get-SkinHash $File) -ne $Digest){throw "File verification failed: $File"}
}
$currentClient=Join-Path $profileDir "node_modules\$name\lib\client.js"
$pkgJson=Join-Path $profileDir "node_modules\$name\package.json"
function Read-SkinVersion {
 if(!(Test-SkinActive $name)){return ''}
 if(!(Test-Path -LiteralPath $pkgJson -PathType Leaf)){throw 'The existing plugin is incomplete. No automatic changes.'}
 return (Get-Content -Raw -LiteralPath $pkgJson -Encoding UTF8|ConvertFrom-Json).version
}
function Confirm-SkinVersion([string]$Version,[string]$Digest){
 if((Read-SkinVersion) -ne $Version){throw 'Unexpected installed version.'}
 $items=@((Read-SkinProfile).dsh.profile.bundles|Where-Object {$_ -eq $name})
 if($Version){
  if($items.Count -ne 1){throw 'Plugin registration mismatch.'}
  Test-FileDigest $currentClient $Digest
 }elseif($items.Count){throw 'Uninstall failed.'}
 $after=@((Read-SkinProfile).dsh.profile.bundles|Where-Object {$_ -ne $name})
 if(($after -join ',') -ne ($others -join ',')){throw 'Other bundle order changed.'}
}
$cfg=Read-SkinProfile
$others=@($cfg.dsh.profile.bundles|Where-Object {$_ -ne $name})
$before=Read-SkinVersion
$state=Join-Path $staging 'previous.json'
$target=Join-Path $staging $archive
$inputFile=Join-Path $PSScriptRoot $archive
if($Action -eq 'Install'){
 Test-FileDigest $inputFile $hash
 if($before -eq '1.0.0'){Confirm-SkinVersion $before $clientHash;Write-Output 'HARMONIA 1.0.0 already installed.';return}
 if($before -and $before -ne '0.3.0'){throw 'Unknown installed HARMONIA version. No changes.'}
 foreach($skin in 'dsh-last-seat','dsh-whale-post'){if(Test-SkinActive $skin){throw 'Another home skin is active. Disable it in DSH first.'}}
 $prev=[ordered]@{profile=$profileDir;version=$before;restore='';backup=''}
 if($before){
  Confirm-SkinVersion '0.3.0' $priorClient
  $ref=[string]$cfg.dependencies.$old
  if(!$ref.StartsWith('file:') -or !$ref.EndsWith('.tgz')){throw 'Previous package must be a local tgz.'}
  $file=$ref.Substring(5)
  if(![IO.Path]::IsPathRooted($file)){$file=Join-Path $profileDir $file}
  $prev.restore=(Resolve-Path -LiteralPath $file).Path
  Test-FileDigest $prev.restore $priorHash
 }
}else{
 if($before -ne '1.0.0'){Write-Output '1.0.0 is not active. Nothing changed.';return}
 Confirm-SkinVersion '1.0.0' $clientHash
 if(!(Test-Path -LiteralPath $state -PathType Leaf)){throw 'No backup for this install. No changes.'}
 $prev=Get-Content -LiteralPath $state -Raw -Encoding UTF8|ConvertFrom-Json
 if($prev.profile -ne $profileDir -or $prev.version -notin '','0.3.0'){throw 'Backup belongs to another installation.'}
 Test-FileDigest $target $hash
 if($prev.version){
  if(!(Test-Path -LiteralPath $prev.restore -PathType Leaf) -or (Get-SkinHash $prev.restore) -ne $priorHash){$prev.restore=$prev.backup}
  Test-FileDigest $prev.restore $priorHash
 }
}
if(!(Test-Path -LiteralPath $staging)){New-Item -Path $staging -ItemType Directory|Out-Null}
$bk=Join-Path $staging ('backup-'+(Get-Date -Format 'yyyyMMdd-HHmmss-fff'))
New-Item -ItemType Directory -Path $bk|Out-Null
foreach($leaf in @('package.json','pnpm-lock.yaml','pnpm-workspace.yaml','cordis.yml','cordis.patch.yml')){
 $src=Join-Path $profileDir $leaf
 if(Test-Path -LiteralPath $src -PathType Leaf){
  Copy-Item -LiteralPath $src -Destination $bk
  Test-FileDigest (Join-Path $bk $leaf) (Get-SkinHash $src)
 }
}
Write-Output "Local backup: $bk"
if($Action -eq 'Install'){
 if(!(Test-Path -LiteralPath $target)){Copy-Item -LiteralPath $inputFile -Destination $target}
 Test-FileDigest $target $hash
 if($before){
  $prev.backup=Join-Path $bk 'previous.tgz'
  Copy-Item -LiteralPath $prev.restore -Destination $prev.backup
  Test-FileDigest $prev.backup $priorHash
 }
 $prev | ConvertTo-Json | Set-Content -LiteralPath $state -Encoding UTF8
 try{Add-SkinPackage $target;Confirm-SkinVersion '1.0.0' $clientHash}
 catch{
  $why=$_.Exception.Message
  if($before){Add-SkinPackage $prev.restore;Confirm-SkinVersion '0.3.0' $priorClient}
  elseif(Test-SkinActive $name){Remove-SkinPackage $name;Confirm-SkinVersion '' ''}
  throw "Install failed. $why"
 }
 Write-Output 'HARMONIA 1.0.0 installed and verified.'
}else{
 try{
  if($prev.version){Add-SkinPackage $prev.restore;Confirm-SkinVersion '0.3.0' $priorClient}
  else{Remove-SkinPackage $name;Confirm-SkinVersion '' ''}
 }catch{
  $why=$_.Exception.Message
  Add-SkinPackage $target
  Confirm-SkinVersion '1.0.0' $clientHash
  throw "Restore failed. $why"
 }
 Write-Output 'Previous HARMONIA state restored.'
}
Write-Output 'Save your work. Completely quit and reopen DeepSeek Harness to reload the theme.'


