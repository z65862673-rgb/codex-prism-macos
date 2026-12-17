#!/bin/sh
# GPL-3.0-only — Build a redistributable macOS zip with a bundled Node.js runtime.
set -eu
[ "$#" -eq 2 ] || { printf 'Usage: sh macos/release.sh arm64|x64 /absolute/new-output-dir\n' >&2; exit 1; }
arch=$1
case "$arch" in
  arm64) node_sha=a729e07b7a04780eaf657544ab0a6d6c25a64a06f835cbc4caf50d9fe4126e14;;
  x64) node_sha=584e8ea7a28ae61bd74d550c23883026b6febf7c0def35588a0ff62128875272;;
  *) exit 2;;
esac
release_dir=$2
case "$release_dir" in /*) ;; *) exit 2;; esac
[ ! -e "$release_dir" ] && [ ! -L "$release_dir" ] || exit 3
[ "$(uname -s)" = Darwin ] || exit 4
here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
temp=$(/usr/bin/mktemp -d /tmp/prism-release.XXXXXX)
trap '/bin/rm -rf "$temp"' EXIT
ver=v24.24.0
node_root="node-$ver-darwin-$arch"
host="https://nodejs.org/dist/$ver"
tarball="$temp/$node_root.tar.gz"
/usr/bin/curl --proto '=https' --tlsv1.2 -fLsS --retry 2 --max-time 90 "$host/$node_root.tar.gz" -o "$tarball"
printf '%s  %s\n' "$node_sha" "$tarball" | /usr/bin/shasum -a 256 -c -
/usr/bin/tar -xf "$tarball" -C "$temp" "$node_root/bin/node" "$node_root/LICENSE"
app="$temp/Codex Prism.app"
/bin/sh "$here/build.sh" "$app"
node_dir="$app/Contents/Frameworks/PrismNode"
/bin/mkdir -p "$node_dir" "$app/Contents/Resources/third-party"
/bin/cp "$temp/$node_root/bin/node" "$node_dir/node"
/bin/cp "$temp/$node_root/LICENSE" "$app/Contents/Resources/third-party/Node.js-LICENSE.txt"
printf 'Bundled runtime: Node.js %s (official macOS %s distribution, unmodified).\nBinary: %s/%s.tar.gz\nCorresponding source: %s/node-%s.tar.gz\nRelease notices: https://nodejs.org/en/blog/release/v24.24.0\n' "$ver" "$arch" "$host" "$node_root" "$host" "$ver" > "$app/Contents/Resources/third-party/Node.js-SOURCE.txt"
expected="$arch"; [ "$expected" != x64 ] || expected=x86_64
[ "$(/usr/bin/lipo -archs "$node_dir/node")" = "$expected" ]
/usr/bin/codesign --verify --strict "$node_dir/node"
/usr/bin/codesign --force --sign - "$app"
/usr/bin/codesign --verify --deep --strict "$app"
if [ "$(/usr/bin/uname -m)" = "$expected" ]; then
  [ "$("$app/Contents/MacOS/launch" --runtime-version)" = "$ver" ]
  /usr/bin/printf 'Verified bundled runtime: %s\n' "$ver"
fi
/bin/mkdir "$release_dir"
outfile="$release_dir/Codex-Prism-macOS-0.3.3-r2-$arch.zip"
/usr/bin/ditto -c -k --norsrc --keepParent "$app" "$outfile"
/usr/bin/unzip -tq "$outfile"
printf 'Package: %s\n' "$outfile"
/usr/bin/shasum -a 256 "$outfile"
