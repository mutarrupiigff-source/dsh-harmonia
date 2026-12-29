# 参与万象之境

先复现一次 [构建和验证](docs/验证.md)。提交视觉改动时，建议在同一条匿名回复上截前后两张图，正文含一个表格、一段代码和一条草稿。描述窗口宽度、明暗状态及 DSH 版本即可。

## 在哪里修改

| 要修改的内容 | 源文件 |
| --- | --- |
| 时刻、色温、日轮和配置校验 | `src/sky.mjs`、`src/wanxiang.css` |
| 选区与滚动、沉浸开关 | `src/reading.js` |
| 原生插槽与主题变量 | `src/host.js` |
| 对话布局、设置面板和文字 | `src/room.js`、`room.css`、`settings.css`、`type.js` |
| 工具交互、分段和摘记 | `src/app.js`、`chunks.mjs`、`postcard.js` |
| 概念展品 | `src/atelier.js` 建模、`studio.js` 灯光、`viewer.js` 交互 |
| 构建与桌面回退 | `build.cjs`、`pack.py`、`packdesk.py`、`switch.ps1` |

尽量使用宿主插槽和标记。有些组件仍按类名后缀适配，升级宿主后请验证对应的工具、设置和滚动边界。不要替换消息 DOM 或接管历史记录、发消息和付费工具。新的读写行为应有用户操作与明确的退出方式。

改动三维模型后运行 `npm run render` 更新回退画面，在干净的输出目录运行 `node export.cjs models` 导出 GLB。需要 Blender 工程时，可以用 Blender 4.4 在独立后台进程运行以下命令。脚本会初始化空场景并写入该目录的 Harmonia.blend。

```shell
blender -b --factory-startup -t 4 --python-exit-code 1 --python studio.py -- models
```

不要提交 `node_modules`、`dist`、`.local`、字体文件、含个人数据的截图或真实 DSH 配置。提交素材时说明来源与使用条件。更新发行版本应同步核对脚本中的版本和回退摘要，并从候选包实际完成一个安装与还原周期。
