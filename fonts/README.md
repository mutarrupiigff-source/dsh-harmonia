# 可选的 HarmonyOS Sans 字体

公开仓库不独立分发字体。默认构建可直接使用系统字库。如需生成内置字体版，请先阅读 [HarmonyOS Sans Fonts License Agreement](LICENSE_Fonts)。若接受条款，请从 [OpenHarmony 系统资源](https://github.com/openharmony/global_system_resources/tree/master/fonts) 获取原始文件，放在本目录并保持原名。

| 文件 | SHA-256 |
| --- | --- |
| HarmonyOS_Sans.ttf | 72d5adb60242fae60686ca94c27e10b89cb7ed2008531390d3f22ac61ad64593 |
| HarmonyOS_Sans_SC.ttf | 8978e05044e7089ad6a9de38c505c8148305607983487435a916d2610700a7ca |

再运行 `npm run pack:win`。构建时会校验未修改的字体。不要用子集、重命名的替代品或其他版本绕过校验。若上游已更新，可使用系统字体版。内置字体仅在主题运行时加载，不安装到操作系统。软件内保留显著声明、版权说明及完整许可。
