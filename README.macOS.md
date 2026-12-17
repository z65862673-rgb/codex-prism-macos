# Codex Prism for macOS

**非官方 AI 辅助移植版 / Unofficial AI-assisted macOS port.**  
Codex Prism 的原作者是 **[XiGuaOhh](https://github.com/XiGuaOhh)**，本版以 [Codex Prism v0.3.3](https://github.com/XiGuaOhh/codex-prism/tree/8f3d274271ccafbf7032c648c96abb7355f7b30b) 为基础。更上游的原作为 **[RMvdesi / Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**。本移植由 AI 辅助完成，不是原作者或 OpenAI 发布、赞助或认可的版本。

## macOS r2 · 2026-12-17

- 为 macOS 增加启动器，通过本机私有调试管道加载界面扩展。不开放 TCP 调试端口，不改写官方 App，不设置开机启动。
- 保留原生标题栏边距，棱镜在空位显示；空间不足时使用 **⌥⇧P** 打开。输入框空间不足时，状态栏可换行。
- macOS 不使用 Windows 更新与快捷方式修复入口。原有 Windows 文档保留作上游参考；此移植以 macOS 为目标，不声明 Windows 回归兼容性。

## 从源码构建

需要 macOS、Python 3、Apple 命令行工具，以及可从 `/usr/local/bin/node` 或 `/opt/homebrew/bin/node` 调用的 Node.js 22 或以上。自行安装官方 `/Applications/ChatGPT.app`，本仓库不包含它。

```sh
sh macos/build.sh "$HOME/Desktop/Codex Prism.app"
```

先保存工作并按 ⌘Q 完全退出 ChatGPT，再打开构建出的 Codex Prism。按 **⌥⇧P** 打开面板，Esc 收起。若需恢复原版，完全退出 ChatGPT 后直接从正常入口打开。生成物仅做本地临时签名，未经过 Apple 公证。

## 范围与信任

此扩展在符合条件的客户端窗口里加载本地代码，能读取和修改界面。只在你自己控制的 Mac 上运行你信任的版本；不要公开或共享其本地配置目录。客户端更新可能导致兼容性变化。

此前 r2 在 Intel Mac 的临时空白配置上做过启动和界面验证；未验证已登录状态下的所有操作。本仓库不上传真实对话、账号配置、个人壁纸、测试日志或已打包的 App。

## 协议与署名

使用 **GPL-3.0-only**。保留 [LICENSE](LICENSE)、[NOTICE](NOTICE)、[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) 和上游版权说明。构建脚本、启动器、界面改动及图标生成源码均随仓库提供。
