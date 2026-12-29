from pathlib import Path
import shutil,hashlib,zipfile
p=Path(__file__).resolve().parent
dest=p/'dist/Windows'
dest.mkdir(exist_ok=True,parents=True)
tgz=p/'dist'/'dsh-harmonia-1214-1.0.0.tgz'
def sha(f):return hashlib.sha256(f.read_bytes()).hexdigest().upper()
shutil.copyfile(tgz,dest/tgz.name)
shutil.copyfile(p/'dist/dsh-harmonia-1214/NOTICE.md',dest/'NOTICE.md')
s=(p/'switch.ps1').read_text(encoding='utf8').replace('__HASH__',sha(tgz)).replace('__CLIENT__',sha(p/'dist/dsh-harmonia-1214/lib/client.js'))
(dest/'switch.ps1').write_text(s,encoding='utf-8-sig')
for title,action in [('安装或升级万象之境','Install'),('回退本次升级','Restore')]:
 code=rf'''@echo off
setlocal DisableDelayedExpansion
"%SystemRoot%\System32\WindowsPowerShell\v1.0\powershell.exe" -NoProfile -ExecutionPolicy Bypass -File "%~dp0switch.ps1" -Action {action}
set "result=%ERRORLEVEL%"
if not "%result%"=="0" echo Please review the error above.
if not defined HARMONIA_TEST pause
exit /b %result%
'''
 (dest/(title+'.cmd')).write_bytes(code.replace(chr(10),chr(13)+chr(10)).encode('ascii'))
(dest/'先读我.txt').write_text(r'''Harmonia · 鸿蒙非凡 · 万象之境 1.0.0

保留整个解压目录。保存草稿并完全退出 DeepSeek Harness 后，双击「安装或升级万象之境.cmd」。重开一条已有会话，用右上角山景图标直接调节。亦可从设置进入「万象外观」。
「回退本次升级.cmd」恢复安装前的《星环之下》0.3.0。如果此前没有本皮肤，只卸载本版。其他皮肤与修改版需手动处理。日夜配色会同步 DSH 外观，卸载后保留用户偏好。

适用于 Windows 标准目录，测试版本 0.3.0-rc.2。需要先打开一次桌面版初始化。脚本未签名，使用 DSH 自带插件管理器，无须管理员权限。不会自动结束运行中的 DSH。
本地备份位于 %LOCALAPPDATA%\DSH-Harmonia-100。若显式设置了 DSH_HOME，则存放在其 harmonia-100 子目录中。备份可能含本机配置，勿转发。请保留此目录，勿直接移动插件包。
启用前请先关闭其他占用新会话首页的皮肤。手动安装到 DSH Web 版可在本文件夹使用下方命令。
dsh plugin --profile web add ./dsh-harmonia-1214-1.0.0.tgz --offline --ignore-scripts

Harmonia · 鸿蒙非凡
https://github.com/mutarrupiigff-source/dsh-harmonia
''',encoding='utf-8-sig')
with zipfile.ZipFile(dest.parent/'万象之境-1.0.0-Windows.zip','w',zipfile.ZIP_DEFLATED) as z:
 for name in ('安装或升级万象之境.cmd','回退本次升级.cmd','先读我.txt','NOTICE.md','switch.ps1',tgz.name):
  entry=zipfile.ZipInfo('HARMONIA-1214/'+name, date_time=(2026,12,28,0,0,0))
  entry.compress_type=zipfile.ZIP_DEFLATED
  entry.create_system=3
  entry.external_attr=0o100644<<16
  z.writestr(entry,(dest/name).read_bytes())
print(sha(tgz))
