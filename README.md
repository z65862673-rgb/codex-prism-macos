> **macOS 非官方 AI 辅助移植 / Unofficial AI-assisted macOS port:** [构建、安装与变更 / Build, setup and changes](README.macOS.md). Codex Prism 原作者 / original author: [XiGuaOhh](https://github.com/XiGuaOhh). 上游 / original upstream: [RMvdesi / Obsidian Prism](https://github.com/RMvdesi/obsidian-prism).

## macOS quick start

1. Install the official ChatGPT for macOS in `/Applications` if you do not already have it.
2. Open the [macOS release](https://github.com/z65862673-rgb/codex-prism-macos/releases/tag/v0.3.3-macos-r2) and download `arm64.zip` for Apple Silicon (M-series) or `x64.zip` for Intel. The archives bundle Node.js; no Node/npm installation is needed.
3. Extract `Codex Prism.app`, move it to your Applications folder, save your work, and completely quit ChatGPT with **⌘Q**. Open Codex Prism, then use **Option + Shift + P** to open the Prism Dock. Press **Esc** to close the panel.
4. To return to an unmodified session, completely quit ChatGPT and launch the official app directly.

The release is ad hoc signed and **not notarized**. If macOS blocks it, do not disable security protections. See the [macOS usage and troubleshooting guide](README.macOS.md) or the [agent installation guide](AGENT-INSTALL.md). The Windows instructions below are retained from upstream.

### Copy to an agent to install

Copy the block below into an agent that can operate your Mac. No terminal commands to paste yourself.

```text
Install Codex Prism for macOS for me from this release:
https://github.com/z65862673-rgb/codex-prism-macos/releases/tag/v0.3.3-macos-r2
This is the unofficial AI-assisted macOS port of XiGuaOhh's Codex Prism.
1. Detect the Mac's real hardware (Apple Silicon or Intel, even under Rosetta).
   Confirm /Applications/ChatGPT.app exists; if not, point me to the official app.
2. Download the matching arm64 or x64 ZIP and SHA256SUMS.txt. Verify its hash.
   Extract to a temporary folder and verify the app signature. It bundles Node.
3. Install only Codex Prism.app in ~/Applications. If a known Prism version is
   already there, preserve a backup and keep its settings. Never force-quit
   ChatGPT, alter the official app, or bypass macOS security controls.
4. Check the bundled runtime with --runtime-version. If ChatGPT needs to close
   or macOS needs my approval, stop and tell me exactly what to do. Report the
   install path, verified steps, how to open with Option+Shift+P, and rollback.
```

[Full installation checklist](AGENT-INSTALL.md).

<div align="center">

# Codex Prism

**Optical UI, Prism Dock, Static/Video Wallpaper Studio & Pixel Companions for OpenAI Codex Desktop**

**English (Current)** | [简体中文](./README.zh-CN.md)

[![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-2563eb?style=flat-square)](./LICENSE)
[![Node.js >= 22](https://img.shields.io/badge/Node.js-%3E%3D%2022.0.0-16a34a?style=flat-square)](https://nodejs.org/)
[![Platform: Windows](https://img.shields.io/badge/Platform-Windows%20MSIX-1e293b?style=flat-square)](#)

</div>

> **Non-Affiliation, Attribution & License Notice**
>
> - **Codex Prism is an independent, unofficial open-source port** of [**Obsidian Prism**](https://github.com/RMvdesi/obsidian-prism) by [**RMvdesi**](https://github.com/RMvdesi) adapted for **OpenAI Codex Desktop** (Windows MSIX). It is **not affiliated with, endorsed by, or sponsored by OpenAI LLC or RMvdesi**.
> - Licensed under the **GNU General Public License v3.0 (`GPL-3.0-only`)**. Full upstream attributions and derivative modification notices are preserved in [`LICENSE`](./LICENSE), [`NOTICE`](./NOTICE), and [`THIRD_PARTY_NOTICES.md`](./THIRD_PARTY_NOTICES.md).

---

## Get v0.3.3

[Windows ZIP](https://github.com/XiGuaOhh/codex-prism/releases/download/v0.3.3/Codex-Prism-v0.3.3-Windows.zip) · [Standalone icon repair](https://github.com/XiGuaOhh/codex-prism/releases/download/v0.3.3/Repair-Prism-Icon.cmd) · [SHA-256 checksums](https://github.com/XiGuaOhh/codex-prism/releases/download/v0.3.3/SHA256SUMS.txt) · [Release notes](https://github.com/XiGuaOhh/codex-prism/releases/tag/v0.3.3)

**Blank Start menu icon?** Download and double-click [Repair-Prism-Icon.cmd](https://github.com/XiGuaOhh/codex-prism/releases/download/v0.3.3/Repair-Prism-Icon.cmd) once, then reopen Start. Existing users can run the tool without reinstalling, updating the UI or using an administrator account.

**On v0.2.0 through v0.3.2**, press **Alt + Shift + P → System → Live UI updates → Check for updates**. Choose **Install v0.3.3** and confirm. Settings and wallpapers are preserved. One offline rollback is available. A live update keeps your existing service. If you see **Download repair tool**, download and run it once to fix the icon.

**For a new installation or direct repair in the dock**, extract the Windows ZIP into a permanent folder and run `npm.cmd run install:codex` next to `package.json`. Keep the folder and wallpaper library. See the [upgrade guide](./CHANGELOG.md) for Git checkouts.

### Start menu icon

A full v0.3.3 installation saves the installed app icon at `%USERPROFILE%\.codex-prism\CodexPrism.ico`. The shortcut keeps working when Store updates remove older packages. To refresh the copy, press **Alt + Shift + P → System → Start menu icon → Repair icon**.

The tool only targets the current user’s **Codex (Prism)** Start menu shortcut. It preserves the name and custom icons. The official app, desktop copies and taskbar pins stay untouched. Rolling back the UI leaves the repair in place.

## Use native colors without installing Prism

Download and extract the repository, then open [native-themes.html](./native-themes.html) in a browser. Choose a palette and accent, click **Copy theme** and import it into the matching light or dark slot in [Settings → Appearance](https://developers.openai.com/codex/app/settings). The offline picker needs no install, account, desktop connection or debugging port. If clipboard access is blocked, copy the selected text manually.

In the full version, **Look → Native theme export** controls the copy action. It exports a single theme on demand, including eligible local font names and a sampled accent if available. No wallpaper files, paths, messages, scripts or account data are included. Fonts must already be installed. Save your old theme code first and check the import preview, as the client may change its sharing format.

Full Prism runs scripts through a local debugging interface. It is unofficial and cannot guarantee compliance with all account terms or zero risk. To keep colors alone, export them, uninstall as described below, fully quit the app from the tray, reopen it from its official shortcut and import the theme. Hiding the panel or disabling effects does not close an existing debugging port. Native themes do not install wallpaper, pets or animations.

## Prism Spectrum, the video wallpaper from the demo

[![Blue and violet light trails in Prism Spectrum](./assets/spectrum/preview.jpg)](https://raw.githubusercontent.com/XiGuaOhh/codex-prism/main/assets/spectrum/Prism-Spectrum.mp4)

Press **Alt + Shift + P**, open **Gallery → Scenes**, and select **Prism Spectrum** at the top. It plays silently offline and leaves all 16 local import slots available. Prism buffers the start of the next loop in advance for continuous motion.

[Download the seamless loop (MP4, 1920 × 1080, 60 fps, 12 seconds, about 18 MB)](https://raw.githubusercontent.com/XiGuaOhh/codex-prism/main/assets/spectrum/Prism-Spectrum.mp4). On older versions, use the import button in **Gallery** to open the file.

To match the demo, choose **Obsidian**, enable **Wallpaper colors**, and set Refraction to 94% and Intensity to 81%. In **Gallery**, set Tint to 9%, Blur to 0 px, Panels to 39%, Bubbles to 54%, and Chat mask to 3%.

## Appearance and controls

Use **Alt + Shift + P** or the title bar prism. Drag the left edge to resize the drawer from 380 to 560 px, or double-click to restore 424 px. Pinning reserves room for the conversation when the window is wide enough. Press **1–5** while the drawer has focus or **Esc** to close it. Right-click a tab to hide it. Use Undo or System to restore it.

| Tab | Features |
| --- | --- |
| Look | Obsidian, Charcoal, Crystal, and Alabaster previews. Follow Codex remembers a palette for each appearance. Picking the other brightness switches to manual mode. Native colors, accents, bubble materials, corners, edge light and glyph ripples are adjustable. Dot background and Immersive title bar have separate switches. Dot shares the current wallpaper. Choose Clear, Frosted or Focus for the title bar. Focus brightens the menu on hover or keyboard focus. |
| Gallery | The bundled Prism Spectrum video, six locally drawn landscapes, favorites, recent selections and up to 16 local imports. Images support PNG, JPEG, WebP, GIF and AVIF up to 25 MB. MP4 and WebM videos up to 50 MB pause on blur by default. |
| Motion | Off, Minimal, Smooth and Ultra, plus local UI and code fonts and ligatures. Smooth caret is scoped to focused rich text composers. Smooth and Ultra follow IME composition and snap across lines. The OS manages candidate windows and selection. Textareas and reduced motion keep the native caret. |
| Pets | The cat and Clawd pair is the default. Turn on Custom team and click portraits to choose 1–4 companions. Drag names or press the arrow keys to reorder. Click a name to lead task reactions. Turn the switch off to restore Solo, Pair or All. Winter wardrobe lets you dress each pet individually. Typing snow has its own switch. Try dragging, holding, stacking, miniature crabs, 11 time-based ornaments and the discovery log. |
| System | Enable Prism, choose language, restore hidden tabs, support the project or reset appearance without losing the gallery and favorites. |

Under **System → Support Codex Prism**, [GitHub Star](https://github.com/XiGuaOhh/codex-prism) opens the repository so you can star it yourself. Choose **Sponsor** to show the bundled WeChat or Alipay code and scan it with your phone. The codes stay hidden by default. Prism does not handle payments or record donations.

Imported copies and thumbnails stay under `%USERPROFILE%\.codex-prism\wallpapers`. Removing an import deletes its managed copy and retains source files and migrated backups. Discovery progress uses Prism-specific local storage keys. Wallpaper starts off. Use the compatibility probe below to check anchors after a host update.

## Runtime

- **Zero-Modification Architecture (Survives Codex Updates)**:
  - Never touches `WindowsApps` binaries, `app.asar`, auth credentials, or Codex internal SQLite databases.
  - Dynamically resolves the latest `OpenAI.Codex` MSIX `PackageFamilyName` and `DevToolsActivePort` at runtime via Windows `IActivationManager` (`--remote-debugging-port=0 --remote-debugging-address=127.0.0.1`).
  - Registers a lightweight user-level Scheduled Task (`CodexPrismDaemon`) + Start Menu shortcut `Codex (Prism)` + silent VBScript launchers, while keeping an untouched fallback `LaunchOfficialCodex.cmd`.
  - Automatically skips Codex's built-in `/avatar-overlay`, `pet`, and `extension` windows.

---

## Wallpaper colors, glass and task reactions

- Enable **Look → Wallpaper colors** and choose a wallpaper in **Gallery**. The caret, composer rim, message bubbles and dock use its colors. Manual accents take priority. Turning sampling back on selects Theme. The theme supplies the accent when the wallpaper is off.
- **Look → Liquid glass** adjusts optical refraction along the composer edge. Pointer highlights respect reduced motion. Reduced transparency disables the glass layer.
- **Pets → Task reactions** previews typing, cheering and a worried pose without sending a message. Smooth and Ultra react to the current turn. Only confirmed final responses trigger a celebration. Stopping gets a nod, recognized errors get a worried pose and unknown outcomes return to idle.
- The smooth caret follows the editor font size. A 14px font uses a roughly 14px by 1.5px caret even beside attachments or tall placeholders.

Color sampling uses a local 40 × 28 thumbnail or one decoded video frame. The resulting palette stays in renderer memory. Task reactions read control and status attributes without parsing message bodies.

## Composer and model picker

- While you type, the editor keeps the current line visible. Scrolling back to review the draft leaves the viewport where you put it.
- Send, model selection and reasoning effort share the current accent. Hover the context ring to see a usage bar. It turns amber at 80% and red at 92%. Panel and option animations respect reduced motion.
- Up to six images fit side by side at standard widths. Smaller windows keep horizontal scrolling and bring new previews into view. The remove button sits inside the top right corner of each preview.

### Conversation usage

Under **Alt + Shift + P → Appearance → Conversation usage**, toggle the context capsule, cache hit rate and output speed separately. All three start enabled. The capsule sits beside the native context ring or below the controls in a narrow window.

Context follows the ring's used percentage. Cache defaults to **Session**, dividing cached input tokens by total input tokens across the current conversation. Select **Latest request** for the most recent call. Hover or focus Cache to compare both percentages and exact token counts. Press Esc to dismiss.

TPS divides the increase in cumulative output tokens by the seconds between two usage reports in the same turn, including tools and waits. A dash indicates missing or insufficient samples. The display uses numeric reports already delivered to this window and matches them to the active conversation. It keeps samples in memory, reads no chat text or session files, and makes no additional requests.

## Task feedback and rendering

Open **Alt + Shift + P → Motion**. Each of the seven switches below starts on and saves independently. The Coding, Tests and Approval buttons preview the effects locally without running a command, sending a message or approving a request.

| Task feedback | Behavior |
| --- | --- |
| Task glow | A single sweep traces the composer on start. A confirmed final response brings a return sweep. Stopping or encountering an error skips it. |
| Task progress at the top | A compact status above the conversation shows activity and elapsed time from first observation. File counts and test results appear only when the current UI explicitly reports them. It dismisses automatically. |
| Pet workbench | The active companion gets a pixel terminal, safety goggles for tests and a sign for pending approval. Enable a pet first. Task reactions remain a separate choice. |

Prism uses current-turn status markers, short activity labels and accessibility labels. Missing details fall back to a general working state. Choose Smooth or Ultra for animation. Reduced motion keeps status feedback static.

| Rendering | Behavior |
| --- | --- |
| Adaptive frame rate | Reduce decorative work under sustained load. Hold routine pet animation during scrolls and fast sidebar sweeps. Dragging and landing still run. |
| High refresh rate | Estimate refresh from animation callbacks. Pointer lighting gets priority over larger background surfaces. |
| Long conversations | From 24 turns onward, limit bubble lighting to nearby turns and the latest one. Skip distant blur and shadows while preserving content, search, selection and scroll layout. |
| Free effects when hidden | Hidden or minimized windows release optical canvases, lens maps and pet renderers and pause video. Restore on visibility. Visible but unfocused windows follow the two pause preferences below. |

## New chat background characters

Select **Look → Character ripples → New chat** or **All**. In Smooth or Ultra mode with positive intensity and Lightweight Prism off, characters keep moving slowly during typing, text composition, idle time and sidebar sweeps. Move the pointer back over the chat for interactive ripples. Scrolling pauses drawing until the view settles. System reduced motion settings still apply.

## Smart power saving

Hover over any switch to see its description. **Motion → Smart power saving** has five independent switches. All start on and retain your existing appearance choices. Video resumes once all applicable pause conditions have cleared.

| Switch | Behavior |
| --- | --- |
| Pause idle effects | After about 5 seconds, rest idle pets and the glow. New chat ripples keep moving slowly. Moving over the sidebar leaves resting pets asleep. |
| Lower video FPS when idle | Spectrum uses one 1080p player and switches between 30 fps for reading and 60 fps for interaction at one-second fragment boundaries. Playback speed stays constant. |
| Pause video while scrolling | Hold the current video frame until scrolling settles in the thread or sidebar. With adaptive frame rate enabled, fast sidebar sweeps also hold the frame. Scrolling inside the editor alone does not trigger this. |
| Pause effects on blur | Pause video and decorations while the window is unfocused. Task status stays visible. To keep playing on blur, also turn off **Gallery → Pause video on blur**. |
| Pause video while typing | Hold video and defer new glass maps during input and IME composition. Resume about 300 ms after input stops. |

The alternate Spectrum rendition adds about 8.2 MB. Both encodings transfer to the renderer only for this wallpaper and use a single decode timeline. Unsupported players fall back to the standard loop. Fast local imports use an optional presentation cap near 30 fps with the original decoder and unchanged file. Oversized frames, costly copies and slow presentation fall back to native playback. Savings depend on hardware, window size and content.

## Other performance options

**Motion → Performance** has two additional independent switches. Both start off and preserve existing appearance preferences.

- **Lightweight Prism** keeps the theme, wallpaper, caret and pets. It uses a static glow and skips live glass refraction, moving rims and ripples.
- **Reduce Codex motion** simplifies sidebar, thread, composer and menu transitions while keeping progress indicators and keyboard controls. The changes apply to the interface in Prism-managed windows. They leave Codex preferences, model selection and inference speed unchanged.

The standard mode avoids restarting the horizon or rescanning the shell when typing or swapping the send button. While the transcript scrolls, Prism holds the glow and particles in place and pauses glass refraction. Tint, opacity and base blur stay the same. Refraction resumes when scrolling stops. The model list opens at its final height and fades in together. Context usage wraps to fit narrow windows and larger fonts.

## Quick Start (Windows, Node.js >= 22)

Installation and normal use require no third-party `npm` dependencies. If you have the source archive, extract it, open PowerShell in the `codex-prism` folder containing `package.json`, and start at step 1.

```powershell
# Only run the next two lines when installing from the remote repository
git clone https://github.com/XiGuaOhh/codex-prism.git
cd codex-prism

# 1. Install shortcuts, register silent logon daemon, and attach to Codex
npm run install:codex

# 2. Inspect installation & runtime status
npm run status
npm run doctor

# 3. Read-only DOM contract probe against live Codex window
npm run probe
```

### Shortcuts & Usage
- Press **`Alt + Shift + P`** (or click the Prism icon in the title bar) to toggle **Prism Dock**.
- Launch Codex from Start Menu **`Codex (Prism)`** (or run `npm run launch`) so the local loopback debugging port is enabled on startup.
- If a Codex Store update relaunches the window without the local port, finish your current work, quit Codex from the tray, and reopen via **`Codex (Prism)`** — the daemon automatically re-attaches without losing any theme config or wallpapers.

### Live UI updates

You can update directly from v0.2.0 through v0.3.2, including installations that already received a live UI update. The service keeps its original version. Prism saves the usage display preferences locally on older hosts. A full installation migrates them the next time you save a setting. Network retries and multi-window diagnostics require a full installation of v0.2.3 or later.

1. Open **Alt + Shift + P → System → Live UI updates**. Choose **Check for updates** to request the latest [stable GitHub release](https://github.com/XiGuaOhh/codex-prism/releases). There are no automatic checks.
2. Review the version and size, then confirm. The daemon downloads the UI package and validates the publisher signature, version and file list. It switches connected main and detached chat windows without closing Codex. Wallpapers can briefly reload. Finish any wallpaper import first.
3. Prism saves the change only after all participating windows pass health checks. Use **Restore** for one offline rollback. If switching fails, Prism attempts to restore affected windows. For a broken dock, run `npm run update:reset` from the installation folder. This moves the cache to a backup and restores the bundled UI, restarting the Prism daemon only if it was running. Preferences and the wallpaper library are preserved.

The signed cache lives in `%USERPROFILE%\.codex-prism\ui-update.json`. It is verified again at startup and ignored on a new base version. A signature verifies origin. The signed UI still runs code inside the client window. Install only trusted releases. Live updates cover compatible Prism UI scripts and styles. Updates that require a new service, file format, asset or launcher still need a full installation. See the [maintainer guide](./UPDATES.md).

On the v0.2.0 service the new Dot, title bar, team and clothing preferences use a dedicated window storage key, `codex-prism:view-v1`. If storage is unavailable, these choices only apply to the current window. They migrate into the regular settings file on the first settings save after a full installation of v0.2.1 or later.

### Uninstall

```powershell
# Remove daemon, scheduled task, Start Menu shortcut, and live injected UI (preserves ~/.codex-prism/wallpapers)
npm run uninstall:codex

# Full purge including saved wallpapers and config
node bin/codex-prism.mjs uninstall --purge
```

---

## Development & Verification

```powershell
npm test         # Unit tests (schema, CDP target filter, runtime bundle syntax, privacy gate)
npm run test:gates  # Privacy, security, and GPL-3.0 / NOTICE compliance check
npm run probe    # Read-only Codex Desktop DOM & CSS token probe
```

### Optional browser regression tests

The renderer suite uses `playwright-core` and an installed copy of Microsoft Edge. You can set `PRISM_BROWSER_PATH` to a Chromium executable. Tests use an isolated sample page and have no access to Codex conversations.

```powershell
npm install --no-save --package-lock=false playwright-core@1.66.0
npm run test:renderer
```

The suite compares rendered pixels in the sidebar and transcript with and without wallpaper, checks the composer footer at two window widths, simulates Chinese composition, selection, line breaks and scrolling, and checks attachments, palette changes, glass and task reactions.

---

## Security & Privacy Boundaries

- **Manual update requests** use HTTPS to GitHub and its release asset hosts. GitHub receives ordinary connection data such as the IP address. Requests contain no chats, configuration, wallpapers, account credentials or device identifiers. Prism adds no remote analytics or telemetry and leaves official Codex binaries and application requests unchanged.
- **Loopback CDP Allowlist**: Communicates only with verified official `OpenAI.Codex` loopback endpoints using standard `Page.*` and `Runtime.*` inspection/injection methods.
- **Clean Repo Separation**: User config and imported wallpapers live exclusively in `%USERPROFILE%\.codex-prism\` outside the repository.
