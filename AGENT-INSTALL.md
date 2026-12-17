# 让 Agent 帮你安装 Codex Prism for macOS

这是 **[XiGuaOhh 的 Codex Prism](https://github.com/XiGuaOhh/codex-prism) 的非官方 AI 辅助 macOS 移植版**。更上游是 [RMvdesi / Obsidian Prism](https://github.com/RMvdesi/obsidian-prism)。请只信任本仓库的 [已发布安装包](https://github.com/z65862673-rgb/codex-prism-macos/releases/tag/v0.3.3-macos-r3)。Prism 会在本机会话中加载界面扩展，可以接触页面内容；它不属于官方 ChatGPT。

## 复制给 Agent

> 请帮我在当前 Mac 安装 [Codex Prism macOS 0.3.3 r3](https://github.com/z65862673-rgb/codex-prism-macos/releases/tag/v0.3.3-macos-r3)。先确认我的 Mac 是 Apple Silicon 还是 Intel、官方 ChatGPT 是否已安装。只下载对应的 GitHub Release 压缩包，核对 SHA-256 和 App 签名完整性，不必安装 Node 或运行 npm。默认安装到我的「应用程序」文件夹并保留设置；若有旧版，先备份，不要覆盖来源不明的同名应用。不要强制退出 ChatGPT 或改动官方 App。遇到 macOS 安全提示、权限要求、登录或可能丢失未保存内容的步骤时，请停下来让我处理。做完告诉我安装位置、验证结果，以及怎么打开和回退。

## Agent 执行清单

1. **确认机器与前置条件。**查看「关于本机」或读取当前 Mac 的硬件架构。若终端在 Rosetta 下运行，不能仅用 `uname -m` 作判断；可用 `sysctl -n hw.optional.arm64` 确认是否具备 Apple Silicon。M 系列选 **arm64**，Intel 选 **x64**。确认官方 `/Applications/ChatGPT.app` 存在；若不存在，先请用户从官方渠道安装，不下载别处提供的客户端。
2. **下载与验证。**从固定 Release 下载对应 ZIP 和 [SHA256SUMS.txt](https://github.com/z65862673-rgb/codex-prism-macos/releases/download/v0.3.3-macos-r3/SHA256SUMS.txt)。用 `shasum -a 256` 计算已下载 ZIP 的值，与校验文件中**同一文件名**的值逐字比较；不匹配立即停止。不要用页面上的任意脚本安装，也不要下载自动附带的 Source code ZIP 当作应用。
3. **安装前检查。**解压到临时目录；确认只有预期的 **Codex Prism.app**，再用 `codesign --verify --deep --strict` 核验该 App。临时签名用于检查完整性，不等于官方背书或公证。若包内容异常、签名验证失败或 macOS 拒绝运行，停止并告知用户；**不要移除隔离属性、关闭 Gatekeeper/SIP、重新签名以绕过校验或授予额外权限**。
4. **仅安装 Prism。**优先使用 `~/Applications`，不需要管理员权限。已有同项目旧版时先保留一份可恢复备份；来源或身份不明确的同名应用不要替换。不要动官方 ChatGPT、`~/.codex-prism` 或私人文件，也不要把截图、会话内容、凭据或日志上传到外部。
5. **验证与回退。**可先运行已验证的 Prism 启动器的 `--runtime-version`，确认内置 Node 返回版本；这只测到运行时，不代表界面已经加载。若要试开，请先让用户保存并完全退出 ChatGPT，再打开 Prism，进入 Codex 窗口按 **⌥⇧P**。不要代用户强退、登录或批准安全弹窗。如果没看到面板，记录是哪一步没验证，不要报成功。回退时退出并直接打开官方 ChatGPT，或移走 Prism、恢复备份；保留用户配置。
