#!/bin/sh
# GPL-3.0-only — Build the unofficial AI-assisted macOS port.
set -eu
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
root=$(CDPATH= cd -- "$here/.." && pwd)
[ "$(uname -s)" = Darwin ] || { echo 'Build on macOS.' >&2; exit 1; }
[ "$#" -eq 1 ] || { echo 'Usage: sh macos/build.sh "/path/to/Codex Prism.app"' >&2; exit 1; }
app=$1
case "$app" in /*.app) ;; *) echo 'Supply an absolute .app path.' >&2; exit 1;; esac
[ ! -e "$app" ] && [ ! -L "$app" ] || { echo 'Output already exists; refusing to overwrite it.' >&2; exit 1; }
mkdir "$app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources/src/daemon" "$app/Contents/Resources/src/cdp"
r="$app/Contents/Resources"
cp "$here/Info.plist" "$app/Contents/"
cp "$here/launch" "$app/Contents/MacOS/"
chmod 755 "$app/Contents/MacOS/launch"
cp "$here/main.mjs" "$here/pipe.mjs" "$r/"
cp -R "$root/src/config" "$root/src/runtime" "$r/src/"
cp -R "$root/assets" "$r/"
cp "$root/src/daemon/mac-host.mjs" "$root/src/daemon/wallpaper-media.mjs" "$r/src/daemon/"
cp "$root/src/cdp/target-filter.mjs" "$r/src/cdp/"
cp "$root/LICENSE" "$root/NOTICE" "$root/THIRD_PARTY_NOTICES.md" "$root/package.json" "$r/"
python3 "$here/icon.py" "$r/Prism.icns"
codesign --force --sign - "$app"
printf 'Built %s (locally ad hoc signed; not notarized).\n' "$app"
