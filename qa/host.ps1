param([Parameter(Mandatory=$true)][string]$Scratch,[string]$Package,[int]$Port=35637,[switch]$Off)
$ErrorActionPreference='Stop'
$env:DSH_HOME=Join-Path $Scratch "web$Port"
$env:DO_NOT_TRACK='1'
$env:DEEPSEEK_API_KEY='local-only-test'
$env:DSH_ACCESS_TOKEN=''
$env:DSH_DEEPSEEK_API_KEY='local-only-test'
$dir=Join-Path $env:LOCALAPPDATA 'Programs/DeepSeek Harness'
$cli=Join-Path $dir 'resources/runtime/cli/bin/dsh.cmd'
$exe=Join-Path $dir 'DeepSeek Harness.exe'
$entry=Join-Path $dir 'resources/app.asar/dsh/node_modules/@deepseek-ai/dsh-desktop-host/lib/cli.js'
$pidFile=Join-Path $Scratch "pid$Port"
if(Test-Path -LiteralPath $pidFile){
 $number=[int](Get-Content -LiteralPath $pidFile)
 $worker=Get-CimInstance Win32_Process -Filter "ProcessId=$number" -ErrorAction SilentlyContinue
 if($worker -and $worker.CommandLine.Contains("web --no-open --host 127.0.0.1 --port $Port") -and $worker.Name -eq 'DeepSeek Harness.exe'){Stop-Process -Id $number; Start-Sleep -Milliseconds 480}
}
if($Off){return}
$pf=Join-Path $env:DSH_HOME "profiles/web"
if($Package){
 if(Test-Path "$pf/node_modules/dsh-harmonia-1214"){
 & $cli plugin --profile web remove dsh-harmonia-1214
 if($LASTEXITCODE){throw 'Isolated remove failed'}
 }
 $suffix=(Get-FileHash -LiteralPath $Package).Hash.Substring(0,10)
 $arc=Join-Path $Scratch "$suffix.tgz"
 Copy-Item -LiteralPath $Package -Destination $arc
 & $cli plugin --profile web add $arc --offline --ignore-scripts
 if($LASTEXITCODE){throw 'Isolated install failed'}
}
$y=@'
- id: ui-settings-general
  name: "@deepseek-ai/dsh-client-ui-settings-general"
  config:
    welcomeNoticeVersion: 2026-09-28.1
- id: llm-deepseek
  name: "@deepseek-ai/dsh-llm-deepseek-api-key"
  config:
    baseURL: http://127.0.0.1:35638/anthropic
'@
[IO.File]::WriteAllText((Join-Path $pf 'cordis.patch.yml'),$y)
$env:ELECTRON_RUN_AS_NODE='1'
$out=Join-Path $Scratch "service$Port.log"
$err=Join-Path $Scratch "service$Port.err"
$pr=Start-Process -FilePath $exe -WorkingDirectory $Scratch -ArgumentList "--expose-internals ""$entry"" web --no-open --host 127.0.0.1 --port $Port" -RedirectStandardOutput $out -RedirectStandardError $err -WindowStyle Hidden -PassThru
$pr.Id | Set-Content $pidFile
for($i=0; $i -lt 70; $i++){Start-Sleep -Milliseconds 230; if((Get-Item $out).Length){break}}
if(!(Get-Item $out).Length){throw "Server did not start"}
"Test instance $Port ready."
