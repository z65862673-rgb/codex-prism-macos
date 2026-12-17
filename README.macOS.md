# Codex Prism for macOS

**非官方 AI 辅助移植版 / Unofficial AI-assisted macOS port.**  
Codex Prism 的原作者是 **[XiGuaOhh](https://github.com/XiGuaOhh)**，本版以 [Codex Prism v0.3.3](https://github.com/XiGuaOhh/codex-prism/tree/8f3d274271ccafbf7032c648c96abb7355f7b30b) 为基础。更上游的原作为 **[RMvdesi / Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)**。本移植由 AI 辅助完成，不是原作者或 OpenAI 发布、赞助或认可的版本。

## macOS r3 · 2026-12-17

- 减少鼠标移动时对桌宠、输入框和标题栏的重复测量。点击按钮时短暂停止部分装饰绘制。
- 高刷新率下限制背景光效和指针光效的绘制频率，保留系统刷新率。未使用壁纸时，输入框下方以渐变替代额外一层模糊。
- 保留 r2 的图标避让和用量栏换行。性能对比使用模拟页面，实际体验取决于设备和客户端版本。

## macOS r2 · 2026-12-17

- 为 macOS 增加启动器，通过本机私有调试管道加载界面扩展。不开放 TCP 调试端口，不改写官方 App，不设置开机启动。
- 保留原生标题栏边距，棱镜在空位显示；空间不足时使用 **⌥⇧P** 打开。输入框空间不足时，状态栏可换行。
- macOS 不使用 Windows 更新与快捷方式修复入口。原有 Windows 文档保留作上游参考；此移植以 macOS 为目标，不声明 Windows 回归兼容性。

## 下载已构建版本

从 [GitHub Releases](https://github.com/z65862673-rgb/codex-prism-macos/releases) 下载与你的 Mac 匹配的 zip：Apple Silicon 选 `arm64`（M 系列），Intel 选 `x64`。解压，退出 ChatGPT，再打开 Codex Prism。Release 内置 [官方 Node.js 24.24.0 LTS](https://nodejs.org/en/blog/release/v24.24.0)，不用另外安装 Node 或运行 npm，但仍需自行安装官方 ChatGPT.app。运行时的许可证和源码地址随包附上。

应用为临时签名，**未经过 Apple 公证**。不要关闭系统的安全保护。需要可复现构建时，可在 macOS 上运行 `sh macos/release.sh arm64 "/path/to/new-output-dir"`，或将 `arm64` 换为 `x64`；脚本校验官方 Node 下载的 SHA-256。

## 日常使用与排查

- **第一次打开：**保存正在进行的工作，在官方 ChatGPT 按 **⌘Q** 完全退出（关窗口不等于退出），然后从「应用程序」启动 **Codex Prism.app**。进入 Codex 窗口后按 **⌥⇧P** 打开棱镜面板，按 **Esc** 收起；标题栏拥挤时可能不显示棱镜图标。
- **壁纸：**默认不开启。在棱镜面板的「壁纸」中可以选择静态或动态壁纸。想减少资源占用时选静态。
- **打不开：**先检查下载包架构是否匹配「关于本机」中的芯片，以及官方 ChatGPT 是否确实安装在 `/Applications/ChatGPT.app`。项目不是 OpenAI 官方组件；临时签名不是 Apple 公证。若 macOS 或管理员策略阻止打开，请保留系统保护并停止，不要执行绕过命令。
- **暂时恢复原版：**按 **⌘Q** 完全退出 ChatGPT，直接启动官方 ChatGPT，不通过 Prism。卸载时同样先退出，再把 **Codex Prism.app** 移到废纸篓；删除它并不会删除历史设置，默认保留 `~/.codex-prism`。
- **交给 Agent：**用 [Agent 安装指引](AGENT-INSTALL.md)，包含架构识别、下载校验、安装、测试与回退。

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
