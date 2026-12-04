#!/usr/bin/env zsh
set -euo pipefail

export PATH="/Users/krzysztofjarzyna/.gemini/antigravity/scratch/.node/bin:$HOME/.local/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin:$PATH"

PROJECT_DIR="/Users/krzysztofjarzyna/Documents/scratch/bmclinic-studio-vault"
BUILD_TMP="/tmp/bmclinic-studio-vault-build"
RELEASE_DIR="$PROJECT_DIR/release"
APP_NAME="BM Studio Vault.app"
STAGE_APP_ROOT="/tmp/bmclinic-studio-vault-app-stage"
APP_DIR="$STAGE_APP_ROOT/$APP_NAME"
FINAL_APP_DIR="$RELEASE_DIR/$APP_NAME"
DMG_STAGE="$RELEASE_DIR/.dmg_stage"
DMG_PATH="$RELEASE_DIR/BM-Studio-Vault-macOS.dmg"
ICONSET_DIR="$RELEASE_DIR/.AppIcon.iconset"
ICON_PNG="$RELEASE_DIR/.icon_1024.png"
NODE_BIN="$(command -v node)"
BUILD_STAMP="$(date +%Y%m%d%H%M%S)"

if [[ ! -x "$NODE_BIN" ]]; then
  echo "ERROR: node binary not found"
  exit 1
fi

if [[ "${1:-}" == "--rebuild" || ! -f "$BUILD_TMP/.next/standalone/server.js" ]]; then
  echo "Preparing standalone Next.js build in $BUILD_TMP..."
  rm -rf "$BUILD_TMP"
  mkdir -p "$BUILD_TMP"
  cd "$PROJECT_DIR"
  cp -cR app components lib public taskkill-assets data scripts chronos-vault-module \
    package.json package-lock.json tsconfig.json postcss.config.mjs eslint.config.mjs \
    next-env.d.ts next.config.ts node_modules "$BUILD_TMP/"
  cd "$BUILD_TMP"
  python3 - << 'PY'
p = 'next.config.ts'
s = open(p).read()
if "output:" not in s:
    s = s.replace("const nextConfig: NextConfig = {\n", "const nextConfig: NextConfig = {\n  output: 'standalone',\n", 1)
    open(p, 'w').write(s)
PY
  ./node_modules/.bin/next build
fi

STANDALONE_DIR="$BUILD_TMP/.next/standalone"
STATIC_DIR="$BUILD_TMP/.next/static"
PUBLIC_DIR="$BUILD_TMP/public"

if [[ ! -f "$STANDALONE_DIR/server.js" ]]; then
  echo "ERROR: standalone server.js missing at $STANDALONE_DIR"
  exit 1
fi

rm -rf "$STAGE_APP_ROOT" "$FINAL_APP_DIR" "$DMG_STAGE" "$ICONSET_DIR" "$ICON_PNG" "$DMG_PATH"
mkdir -p "$RELEASE_DIR" "$STAGE_APP_ROOT"
mkdir -p "$APP_DIR/Contents/MacOS" "$APP_DIR/Contents/Resources/bin" "$APP_DIR/Contents/Resources/app"

# 1. Copy standalone server + static assets + public modules + node runtime
cp -cR "$STANDALONE_DIR/." "$APP_DIR/Contents/Resources/app/"
mkdir -p "$APP_DIR/Contents/Resources/app/.next/static"
cp -cR "$STATIC_DIR/." "$APP_DIR/Contents/Resources/app/.next/static/"
mkdir -p "$APP_DIR/Contents/Resources/app/public"
cp -cR "$PUBLIC_DIR/." "$APP_DIR/Contents/Resources/app/public/"

cp "$NODE_BIN" "$APP_DIR/Contents/Resources/bin/node"
chmod +x "$APP_DIR/Contents/Resources/bin/node"
echo "$BUILD_STAMP" > "$APP_DIR/Contents/Resources/app/.bundle_stamp"

# 2. Generate 1024x1024 AppIcon.icns matching BM Studio & Vault (#111920 + #DFC6A7)
uv run --with pillow python3 - "$ICON_PNG" << 'PYICON'
import sys
from PIL import Image, ImageDraw

out_path = sys.argv[1]
S = 1024
img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
d = ImageDraw.Draw(img)

pad = 64
d.rounded_rectangle([pad, pad, S - pad, S - pad], radius=210, fill=(17, 25, 32, 255), outline=(223, 198, 167, 235), width=14)
d.rounded_rectangle([pad + 26, pad + 26, S - pad - 26, S - pad - 26], radius=188, outline=(223, 198, 167, 50), width=4)

# Architectural vault grid / 3D planes
d.rounded_rectangle([200, 210, 660, 670], radius=48, fill=(24, 36, 46, 230), outline=(148, 163, 184, 150), width=8)
d.rounded_rectangle([280, 280, 740, 740], radius=48, fill=(20, 31, 40, 240), outline=(56, 189, 248, 210), width=9)
d.rounded_rectangle([360, 350, 820, 810], radius=48, fill=(17, 25, 32, 248), outline=(223, 198, 167, 255), width=12)

# Inner golden vault portal ring & core
cx, cy = 590, 580
d.ellipse([cx - 120, cy - 120, cx + 120, cy + 120], fill=(223, 198, 167, 36), outline=(223, 198, 167, 245), width=10)
d.ellipse([cx - 66, cy - 66, cx + 66, cy + 66], fill=(56, 189, 248, 60), outline=(245, 244, 241, 220), width=6)
d.ellipse([cx - 20, cy - 20, cx + 20, cy + 20], fill=(223, 198, 167, 255))

img.save(out_path, "PNG")
PYICON

mkdir -p "$ICONSET_DIR"
sips -z 16 16     "$ICON_PNG" --out "$ICONSET_DIR/icon_16x16.png"      >/dev/null
sips -z 32 32     "$ICON_PNG" --out "$ICONSET_DIR/icon_16x16@2x.png"   >/dev/null
sips -z 32 32     "$ICON_PNG" --out "$ICONSET_DIR/icon_32x32.png"      >/dev/null
sips -z 64 64     "$ICON_PNG" --out "$ICONSET_DIR/icon_32x32@2x.png"   >/dev/null
sips -z 128 128   "$ICON_PNG" --out "$ICONSET_DIR/icon_128x128.png"    >/dev/null
sips -z 256 256   "$ICON_PNG" --out "$ICONSET_DIR/icon_128x128@2x.png" >/dev/null
sips -z 256 256   "$ICON_PNG" --out "$ICONSET_DIR/icon_256x256.png"    >/dev/null
sips -z 512 512   "$ICON_PNG" --out "$ICONSET_DIR/icon_256x256@2x.png" >/dev/null
sips -z 512 512   "$ICON_PNG" --out "$ICONSET_DIR/icon_512x512.png"    >/dev/null
cp "$ICON_PNG"                      "$ICONSET_DIR/icon_512x512@2x.png"
iconutil -c icns "$ICONSET_DIR" -o "$APP_DIR/Contents/Resources/AppIcon.icns"
rm -rf "$ICONSET_DIR" "$ICON_PNG"

# 3. Info.plist
cat > "$APP_DIR/Contents/Info.plist" << 'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleDevelopmentRegion</key>
  <string>pl</string>
  <key>CFBundleDisplayName</key>
  <string>BM Studio Vault</string>
  <key>CFBundleExecutable</key>
  <string>BMStudioVault</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>CFBundleIconName</key>
  <string>AppIcon</string>
  <key>CFBundleIdentifier</key>
  <string>local.bmclinic.studio.vault</string>
  <key>CFBundleInfoDictionaryVersion</key>
  <string>6.0</string>
  <key>CFBundleName</key>
  <string>BM Studio Vault</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>CFBundleShortVersionString</key>
  <string>1.0.0</string>
  <key>CFBundleVersion</key>
  <string>1</string>
  <key>LSMinimumSystemVersion</key>
  <string>12.0</string>
  <key>NSHighResolutionCapable</key>
  <true/>
</dict>
</plist>
PLIST

# 4. Native macOS executable launcher
cat > "$APP_DIR/Contents/MacOS/BMStudioVault" << 'LAUNCHER'
#!/usr/bin/env zsh
set -euo pipefail

APP_CONTENTS="$(cd "$(dirname "$0")/.." && pwd)"
BUNDLE_APP="$APP_CONTENTS/Resources/app"
NODE_BIN="$APP_CONTENTS/Resources/bin/node"

SUPPORT_DIR="$HOME/Library/Application Support/BMStudioVault"
RUNTIME_DIR="$SUPPORT_DIR/runtime"
LOG_FILE="$HOME/Library/Logs/BMStudioVault.log"
PID_FILE="$SUPPORT_DIR/server.pid"
PORT_FILE="$SUPPORT_DIR/server.port"

mkdir -p "$SUPPORT_DIR" "$RUNTIME_DIR" "$HOME/Library/Logs"

# Sync immutable runtime symlinks + real writable server.js / data / taskkill-assets
STAMP_SRC="$(cat "$BUNDLE_APP/.bundle_stamp" 2>/dev/null || echo 1)"
STAMP_DST="$(cat "$RUNTIME_DIR/.bundle_stamp" 2>/dev/null || echo "")"

if [[ "$STAMP_SRC" != "$STAMP_DST" || ! -f "$RUNTIME_DIR/server.js" ]]; then
  for item in .next node_modules public app components chronos-vault-module package.json; do
    if [[ -e "$BUNDLE_APP/$item" ]]; then
      rm -rf "$RUNTIME_DIR/$item"
      ln -s "$BUNDLE_APP/$item" "$RUNTIME_DIR/$item"
    fi
  done
  cp -f "$BUNDLE_APP/server.js" "$RUNTIME_DIR/server.js"

  # Preserve user-edited data & taskkill-assets across launches/updates
  mkdir -p "$RUNTIME_DIR/data" "$RUNTIME_DIR/taskkill-assets"
  cp -rn "$BUNDLE_APP/data/." "$RUNTIME_DIR/data/" 2>/dev/null || true
  cp -rn "$BUNDLE_APP/taskkill-assets/." "$RUNTIME_DIR/taskkill-assets/" 2>/dev/null || true

  echo "$STAMP_SRC" > "$RUNTIME_DIR/.bundle_stamp"
fi

# Reuse running app server if already alive
PORT=""
if [[ -f "$PID_FILE" && -f "$PORT_FILE" ]]; then
  OLD_PID="$(cat "$PID_FILE" 2>/dev/null || true)"
  OLD_PORT="$(cat "$PORT_FILE" 2>/dev/null || true)"
  if [[ -n "$OLD_PID" && -n "$OLD_PORT" ]] && kill -0 "$OLD_PID" 2>/dev/null; then
    if /usr/bin/curl --noproxy '*' -sf "http://127.0.0.1:${OLD_PORT}/" >/dev/null 2>&1; then
      PORT="$OLD_PORT"
    fi
  fi
fi

if [[ -z "$PORT" ]]; then
  PORT="$("$NODE_BIN" -e '
const net = require("net");
const candidates = [3022, ...Array.from({length: 60}, (_, i) => 3025 + i)];
(async () => {
  for (const p of candidates) {
    const free = await new Promise((resolve) => {
      const s = net.createServer();
      s.once("error", () => resolve(false));
      s.once("listening", () => s.close(() => resolve(true)));
      s.listen(p, "127.0.0.1");
    });
    if (free) { console.log(p); process.exit(0); }
  }
  process.exit(1);
})();
')"

  cd "$RUNTIME_DIR"
  HOSTNAME="127.0.0.1" \
  PORT="$PORT" \
  NODE_ENV="production" \
  NEXT_TELEMETRY_DISABLED="1" \
  nohup "$NODE_BIN" "$RUNTIME_DIR/server.js" >>"$LOG_FILE" 2>&1 &
  echo $! > "$PID_FILE"
  echo "$PORT" > "$PORT_FILE"

  for _ in {1..75}; do
    if /usr/bin/curl --noproxy '*' -sf "http://127.0.0.1:${PORT}/" >/dev/null 2>&1; then
      break
    fi
    sleep 0.2
  done
fi

URL="http://127.0.0.1:${PORT}/"
CHROME_PROFILE="$SUPPORT_DIR/app-profile"

for BROWSER_BIN in \
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" \
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" \
  "/Applications/Chromium.app/Contents/MacOS/Chromium"; do
  if [[ -x "$BROWSER_BIN" ]]; then
    nohup "$BROWSER_BIN" --app="$URL" --user-data-dir="$CHROME_PROFILE" --no-first-run >/dev/null 2>&1 &
    exit 0
  fi
done

/usr/bin/open "$URL"
LAUNCHER
chmod +x "$APP_DIR/Contents/MacOS/BMStudioVault"

# 5. Strip Finder detritus, ad-hoc sign, and build DMG
xattr -cr "$APP_DIR"
codesign --force --deep --sign - "$APP_DIR/Contents/Resources/bin/node"
codesign --force --deep --sign - "$APP_DIR"

mkdir -p "$DMG_STAGE"
cp -R "$APP_DIR" "$DMG_STAGE/"
ln -s /Applications "$DMG_STAGE/Applications"
cat > "$DMG_STAGE/INSTRUKCJA_INSTALACJI.txt" << 'TXT'
BM STUDIO & VAULT — SAMODZIELNA APLIKACJA (macOS)
=================================================

1. Przeciągnij „BM Studio Vault.app” na folder „Applications” (Aplikacje).
2. Uruchom z folderu Aplikacje lub przez Spotlight (Cmd + Spacja).

Zawiera wszystkie 10 modułów z localhost:3022:
- Design Studio & Generator UI (/design-studio)
- Aether Tactile Studio (/aether/)
- Spatial 3D & Skalowanie UI (/spatial-3d/)
- Parallax 3D · Mapa Głębi (/parallax-3d/)
- CML Proktologia Wilanów 3D (/cml-wilanow/)
- RUTA Interactive (/ruta/)
- TaskKill Studio · Separacja (/taskkill/)
- Chronos Vault · Centrum (/vault/)
- BM Holding — SEO / AEO & Skaner (/holding)
- Aplikacja Bioelektryczna Offline (/bioelektryczna/)

Aplikacja automatycznie uruchamia wbudowany serwer Node.js w tle
i otwiera gotowe okno bez ręcznego stawiania localhost.
TXT

hdiutil create -volname "BM Studio Vault" -srcfolder "$DMG_STAGE" -ov -format UDZO "$DMG_PATH" >/dev/null
cp -R "$APP_DIR" "$FINAL_APP_DIR"
rm -rf "$DMG_STAGE" "$STAGE_APP_ROOT"

echo "DMG_BUILD_COMPLETE"
ls -lh "$RELEASE_DIR"
