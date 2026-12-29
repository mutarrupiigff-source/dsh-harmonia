<div align="center">

# 山海有鸿 · Harmonia

**山海有鸿，万象共生。**

万象之境 1.0　·　为 DeepSeek Harness 打造的鸿蒙美学主题

[**下载 Windows 版**](https://github.com/mutarrupiigff-source/dsh-harmonia/releases/download/v1.0.0/Harmonia-1.0.0-Windows.zip)　 ·　 [**拖动看昼夜**](https://mutarrupiigff-source.github.io/dsh-harmonia/)　 ·　 [Web 版与三维工程](https://github.com/mutarrupiigff-source/dsh-harmonia/releases/tag/v1.0.0)　 ·　 [安装与回退](#安装与回退)

[![从晨曦到星河，同一页对话里的一天](docs/screens/daylight.webp)](https://mutarrupiigff-source.github.io/dsh-harmonia/)

*A day in the mountains, inside DeepSeek Harness.*

</div>

清晨六点二十五分，松梢上方升起一轮太阳。滚动长文，山色就淡入雾里。出门前，选中回答里最有用的几句，扫到手机上。

## 试试这三件事

1. 在对话里点左下方的时景卡，拖动色带到 06:25 或 17:50。点「随本地时间」让时钟接着走。山间时光是艺术化的时间表，使用本机钟表，不请求定位。DSH 的浅色和深色仍可独立选择。
2. 滚动长文或代码，松峰会退到雾里，停下约十秒后回来。点对话右上角的取景框可一直沉浸阅读。再点一次或按 Esc 退出。勾选「舒展行距」后，代码块依然使用等宽字。
3. 选中一段对话文字，点「带到手机」，检查文字后扫码。每段最多 480 个 UTF-8 字节，长文按顺序分段。切换段落可保存当前二维码，或把当前段做成带日期的山水摘记。二维码在本机生成，保存的是明文。

![星河与月光下的深色会话](docs/screens/moon.webp)

| 选取文字 | 在本机生成随行码 |
| --- | --- |
| ![选文](docs/screens/select.webp) | ![扫码带走](docs/screens/transfer.webp) |

新会话里可以转动概念手机、拆解镜组、查看芯片、使用灵感卡和专注计时。无 WebGL 2 时自动显示静态展品。进入已有对话后，皮肤会移除三维画布。

![新会话的精工展品](docs/screens/morningHome.webp)

## 安装与回退

已验证宿主为 Windows 上的 **DeepSeek Harness 0.3.0-rc.2**。插件名沿用 `dsh-harmonia-1214`，与前版共用同一安装位置。使用其他首页皮肤时，请先在宿主内停用它们。两个首页同时启用会争用同一块空间。

### Windows 桌面

先启动过一次 DSH。[下载 Windows 安装包](https://github.com/mutarrupiigff-source/dsh-harmonia/releases/download/v1.0.0/Harmonia-1.0.0-Windows.zip)，或自行构建后打开 `dist/Windows`。完整解压，保存草稿，退出 DSH。检查 `switch.ps1` 和校验值后，双击「安装或升级万象之境.cmd」。重新打开 DSH，在已打开的对话右上角找山景图标。

- 默认安装目录为 `%LOCALAPPDATA%\Programs\DeepSeek Harness`。未签名脚本使用宿主自带的插件管理器，仅针对桌面配置，不需要管理员权限。
- 支持全新安装或升级原始 0.3.0。旧版来源包缺失、内容已变或遇到未知版本时，请先恢复原安装。其他来源的 1.0.0 应从各自的安装包先回退。
- 退出 DSH 后双击「回退本次升级.cmd」。原来为 0.3.0 时恢复该版本，原来没有安装时移除主题。请保留脚本和本机备份 `%LOCALAPPDATA%\DSH-Harmonia-100`。使用自定义 `DSH_HOME` 时，备份位于其中的 `harmonia-100`。
- 若系统策略不允许运行脚本，可按下方的手动插件方式使用已验证的安装包，把 `web` 换成 `desktop`。手动安装不会创建自动回退记录，应自行保留原插件包。

### Web

将[插件包](https://github.com/mutarrupiigff-source/dsh-harmonia/releases/download/v1.0.0/dsh-harmonia-1214-1.0.0.tgz)存放在稳定的本机目录，在该目录运行以下命令，随后重启 DSH Web。

```shell
dsh plugin --profile web add ./dsh-harmonia-1214-1.0.0.tgz --offline --ignore-scripts
```

移除插件可运行 `dsh plugin --profile web remove dsh-harmonia-1214`。若原先有旧版，再用原包执行 add。

## 从源码构建

建议 Node.js 24、Python 3.11。用 npm 依照 lockfile 安装依赖。插件与离线展厅不需要 Blender。

```shell
npm ci --ignore-scripts
npm test
npm run pack:win
python qa/bundle.py
```

- 源码默认构建系统字体版。需要内置鸿蒙字体时，阅读 [字体许可](fonts/LICENSE_Fonts) 和 [构建说明](fonts/README.md)。未修改的两个原始字体都通过哈希核验后才会打包。
- `npm run build` 生成 `dist/dsh-harmonia-1214` 与 `dist/HARMONIA-1214.html`。后者是离线展厅和临时便笺，没有模型连接。使用上面的 `pack:win` 还会生成 TGZ 和 Windows 包。
- 有 Windows Edge 时可运行 `npm run smoke`。安装了 DSH 的 Windows 电脑可用 PowerShell 7 运行 `./qa/run.ps1`。详细流程见 [验证说明](docs/验证.md)。

## 设计和隐私

![时光轴、四种背景和阅读选项](docs/screens/settings.webp)

「设置 → 万象外观」可以切换云海、雪谷、赤练、素笺，调整底图浓度和字体，也能关闭选文入口与滚动淡景。定格时间会保留到下次打开。主题写入本机的外观偏好，切换明暗调用 DSH 的主题接口，因此卸载后宿主仍沿用该选择。

皮肤代码没有外部上传服务。取用草稿需主动点击，选文只有在点击「带到手机」时才读入，关闭工具后清空该次内容。扫码传输的是普通文本，不能自动同步手机文件、账号或对话。专注计时和离线便笺随窗口关闭而结束。DSH 自身仍按你的配置联网。

## 参与

[贡献指南](CONTRIBUTING.md) · [安装与隐私问题](SECURITY.md) · [测试范围](docs/验证.md) · [资料与致谢](docs/资料.md)

[MIT](LICENSE) · [第三方许可](NOTICE.md)
