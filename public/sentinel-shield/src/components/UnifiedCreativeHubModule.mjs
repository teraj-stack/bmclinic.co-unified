import ReactModule from "/sentinel-shield/vendor/react.js";
const React = ReactModule.__esModule ? ReactModule.default : ReactModule;
const { useState } = React;
import { Download, Copy, Check, Terminal, ShieldCheck, Music, Box, Sparkles, ExternalLink, Layers } from "/sentinel-shield/vendor/lucide-react.js";

const h = React.createElement;

function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const UnifiedCreativeHubModule = ({ mode = "toolkit" }) => {
  const [subMode, setSubMode] = useState(mode === "holoarch" ? "holoarch_app" : "embedded");
  const [targetOs, setTargetOs] = useState("macos");
  const [targetsText, setTargetsText] = useState("SoftwareUpdateNotificationManager, GoogleUpdater, AdobeUpdateService, OneDriveStandaloneUpdater, MicrosoftAutoUpdate");
  const [immPath, setImmPath] = useState("~/Documents/CriticalProject");
  const [copiedId, setCopiedId] = useState(null);

  // Unified Prompt Generator state for HoloArch / Parallax / Video
  const [promptSubject, setPromptSubject] = useState("Futurystyczna klinika medyczna BM Clinic z głębią 3D, szkłem akrylowym i miękkim światłem wolumetrycznym");
  const [promptDepth, setPromptDepth] = useState("Wielowarstwowy paralaksa 3D (foreground / midground / background, z-depth 0.1–1.0)");
  const [promptCamera, setPromptCamera] = useState("Powolny dolly-in 24mm z delikatnym ruchem orbitalnym 6°, 60fps, płynna krzywa S");
  const [promptEngine, setPromptEngine] = useState("HoloArch 3D + Parallax + Wideo AI (Veo / Runway / Unity AR)");

  const cleanTargets = targetsText
    .split(/[\n,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const buildBlockerScript = () => {
    if (targetOs === "windows") {
      const list = cleanTargets.map((t) => `"${t.replace(/"/g, "")}"`).join(", ");
      return `# Sentinel Shield — Offline Blocker Procesow i Aktualizacji (Windows PowerShell)
# Uruchom jako Administrator
$Targets = @(${list})
Write-Host "[SENTINEL] Zatrzymywanie niechcianych procesow i uslug aktualizacji..." -ForegroundColor Yellow
foreach ($name in $Targets) {
  Get-Process -ErrorAction SilentlyContinue | Where-Object { $_.ProcessName -like "*$name*" } | ForEach-Object {
    Write-Host "  -> STOP PID $($_.Id) ($($_.ProcessName))" -ForegroundColor Red
    Stop-Process -Id $_.Id -Force -ErrorAction SilentlyContinue
  }
}
# Wstrzymaj Windows Update na czas pracy fokusowej (odwracalne: sc config wuauserv start= demand)
sc.exe stop wuauserv | Out-Null
sc.exe config wuauserv start= disabled | Out-Null
Write-Host "[SENTINEL] Gotowe. Praca chroniona." -ForegroundColor Green
`;
    }
    if (targetOs === "linux") {
      const arr = cleanTargets.map((t) => `"${t.replace(/"/g, "")}"`).join(" ");
      return `#!/usr/bin/env bash
# Sentinel Shield — Offline Blocker Procesow (Linux)
set -euo pipefail
TARGETS=(${arr})
for proc in "\${TARGETS[@]}"; do
  if pgrep -fi "$proc" >/dev/null 2>&1; then
    echo "[SENTINEL] Zatrzymywanie: $proc"
    pkill -9 -fi "$proc" || true
  fi
done
echo "[SENTINEL] Zabezpieczono sesje robocza."
`;
    }
    const arr = cleanTargets.map((t) => `"${t.replace(/"/g, "")}"`).join(" ");
    return `#!/usr/bin/env zsh
# Sentinel Shield — Offline Blocker Procesow i Aktualizacji (macOS)
set -euo pipefail
TARGETS=(${arr})
echo "[SENTINEL] Czyszczenie procesow rozpraszajacych i updaterow..."
for proc in "\${TARGETS[@]}"; do
  if pgrep -fi "$proc" >/dev/null 2>&1; then
    echo "  -> KILL: $proc"
    pkill -9 -fi "$proc" || true
  fi
done
# Wylacz automatyczne sprawdzanie aktualizacji w tle (odwracalne: --schedule on)
sudo softwareupdate --schedule off 2>/dev/null || true
echo "[SENTINEL] Gotowe. Sesja robocza czysta."
`;
  };

  const buildImmunizerScript = () => {
    if (targetOs === "windows") {
      return `# Sentinel Shield — Immunizacja Plikow & Manifest SHA-256 (Windows PowerShell)
$TargetDir = "${immPath}"
$Manifest = Join-Path $TargetDir "sentinel_sha256_manifest.json"
$Files = Get-ChildItem -Path $TargetDir -Recurse -File
$Hashes = @()
foreach ($f in $Files) {
  $h = (Get-FileHash -Path $f.FullName -Algorithm SHA256).Hash
  $Hashes += [PSCustomObject]@{ Path = $f.FullName; SHA256 = $h; Size = $f.Length }
  # Ustaw atrybut ReadOnly jako ochrone przed przypadkowym nadpisaniem
  Set-ItemProperty -Path $f.FullName -Name IsReadOnly -Value $true
}
$Hashes | ConvertTo-Json -Depth 3 | Set-Content -Path $Manifest -Encoding UTF8
Write-Host "[SENTINEL] Zimmunizowano $($Hashes.Count) plikow. Manifest: $Manifest" -ForegroundColor Green
`;
    }
    return `#!/usr/bin/env bash
# Sentinel Shield — Immunizacja Plikow (Read-Only / uchg + Manifest SHA-256)
set -euo pipefail
TARGET_DIR="${immPath}"
MANIFEST="$TARGET_DIR/sentinel_sha256_manifest.txt"
echo "[SENTINEL] Tworzenie manifestu SHA-256 dla: $TARGET_DIR"
find "$TARGET_DIR" -type f ! -name "sentinel_sha256_manifest.txt" -print0 | xargs -0 shasum -a 256 > "$MANIFEST"
# Ochrona przed modyfikacja (macOS: chflags uchg, Linux: chmod a-w)
if [[ "$(uname)" == "Darwin" ]]; then
  find "$TARGET_DIR" -type f ! -name "sentinel_sha256_manifest.txt" -exec chflags uchg {} +
  echo "[SENTINEL] Nalożono flage macOS uchg (immutable). Odblokowanie: chflags -R nouchg $TARGET_DIR"
else
  find "$TARGET_DIR" -type f ! -name "sentinel_sha256_manifest.txt" -exec chmod a-w {} +
  echo "[SENTINEL] Nalożono ochrone chmod a-w. Odblokowanie: chmod -R u+w $TARGET_DIR"
fi
echo "[SENTINEL] Manifest zapisany: $MANIFEST"
`;
  };

  const buildWatchdogPython = () => {
    const pyList = JSON.stringify(cleanTargets);
    return `#!/usr/bin/env python3
"""
Sentinel Shield — Autonomiczny Watchdog Procesow (Offline, Zero Zaleznosci)
Monitoruje procesy co 2s i natychmiast zatrzymuje procesy z czarnej listy.
Uruchomienie: python3 sentinel_watchdog.py
"""
import os, sys, time, signal, subprocess, platform, datetime

WATCHLIST = [p.lower() for p in ${pyList}]
INTERVAL_SEC = 2.0
LOG_FILE = os.path.expanduser("~/sentinel_watchdog.log")

def log(msg: str):
    line = f"[{datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] {msg}"
    print(line, flush=True)
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\\n")
    except OSError:
        pass

def scan_and_neutralize():
    system = platform.system().lower()
    if system == "windows":
        out = subprocess.check_output(["tasklist", "/FO", "CSV", "/NH"], text=True, errors="ignore")
        for row in out.splitlines():
            parts = [p.strip('"') for p in row.split('","')]
            if len(parts) >= 2:
                name, pid = parts[0].lower(), parts[1]
                if any(w in name for w in WATCHLIST):
                    subprocess.call(["taskkill", "/F", "/PID", pid], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                    log(f"NEUTRALIZED (WIN) {name} PID={pid}")
    else:
        out = subprocess.check_output(["ps", "-axo", "pid=,comm="], text=True, errors="ignore")
        for row in out.splitlines():
            parts = row.strip().split(None, 1)
            if len(parts) == 2:
                pid_s, comm = parts
                if any(w in comm.lower() for w in WATCHLIST):
                    try:
                        os.kill(int(pid_s), signal.SIGKILL)
                        log(f"NEUTRALIZED ({system.upper()}) {comm} PID={pid_s}")
                    except OSError:
                        pass

if __name__ == "__main__":
    log(f"Sentinel Watchdog uruchomiony. Chroniona lista: {WATCHLIST}")
    try:
        while True:
            scan_and_neutralize()
            time.sleep(INTERVAL_SEC)
    except KeyboardInterrupt:
        log("Watchdog zatrzymany bezpiecznie przez operatora.")
`;
  };

  const unifiedPrompt = `[UNIFIED 3D / PARALLAX / VIDEO MASTER PROMPT]
Engine Target: ${promptEngine}
Subject & Scene: ${promptSubject}
3D Depth & Parallax Architecture: ${promptDepth}
Camera Choreography & Optics: ${promptCamera}
Lighting & PBR Materials: Volumetric studio rim lighting, calibrated physical speculars, ray-traced glass reflections, crisp depth-of-field separation (f/2.8), zero strobing, ultra-clean architectural micro-contrast.
Output Formats: 16-bit depth map (Z-buffer), layered 3D mesh/hologram asset (.glb / Unity AR prefab), smooth 4K 60fps video sequence.`;

  const copyText = (id, txt) => {
    navigator.clipboard?.writeText(txt);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (mode === "rezonans") {
    return h(
      "div",
      { className: "space-y-4 font-mono" },
      h(
        "div",
        { className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-500/35 bg-zinc-950/90 px-5 py-3.5" },
        h(
          "div",
          { className: "flex items-center gap-3" },
          h(Music, { className: "w-5 h-5 text-amber-400" }),
          h(
            "div",
            null,
            h("div", { className: "text-sm font-black text-white uppercase tracking-wider" }, "REZONANS STUDIO • SYNTEZA MUZYKI I WIZUALIZACJA FAL DŹWIĘKOWYCH"),
            h("div", { className: "text-[11px] text-slate-400 font-sans" }, "Odtworzony moduł z portu 3040 — generator muzyki, syntezator fal i strefa odprężenia wbudowana w Sentinel Shield.")
          )
        ),
        h(
          "a",
          {
            href: "/rezonans-studio/index.html",
            target: "_blank",
            rel: "noreferrer",
            className: "px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/50 text-amber-200 text-xs font-bold flex items-center gap-1.5"
          },
          h(ExternalLink, { className: "w-3.5 h-3.5" }),
          "Otwórz pełny ekran"
        )
      ),
      h("iframe", {
        src: "/rezonans-studio/index.html",
        title: "Rezonans Studio — Synteza Muzyki i Fale Dźwiękowe",
        className: "w-full h-[78vh] min-h-[680px] rounded-2xl border border-zinc-800 bg-black shadow-2xl"
      })
    );
  }

  if (mode === "holoarch") {
    return h(
      "div",
      { className: "space-y-4 font-mono" },
      h(
        "div",
        { className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-500/35 bg-zinc-950/90 px-5 py-3.5" },
        h(
          "div",
          { className: "flex items-center gap-3" },
          h(Box, { className: "w-5 h-5 text-cyan-400" }),
          h(
            "div",
            null,
            h("div", { className: "text-sm font-black text-white uppercase tracking-wider" }, "HOLOARCH AR 3D + PARALLAX 3D + ZUNIFIKOWANY KREATOR PROMPTÓW"),
            h("div", { className: "text-[11px] text-slate-400 font-sans" }, "Jedna spójna głębia 3D, symulator hologramów, Parallax 3D oraz generator promptów wideo i modeli 3D.")
          )
        ),
        h(
          "div",
          { className: "flex items-center gap-2 flex-wrap" },
          [
            { id: "holoarch_app", label: "🧊 HoloArch AR Studio" },
            { id: "parallax_app", label: "🪟 Parallax 3D" },
            { id: "prompt_hub", label: "✨ Kreator Promptów 3D/Wideo" }
          ].map((t) =>
            h(
              "button",
              {
                key: t.id,
                onClick: () => setSubMode(t.id),
                className: `px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  subMode === t.id
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200"
                    : "bg-zinc-900 border-zinc-700 text-slate-300 hover:border-cyan-500/50"
                }`
              },
              t.label
            )
          )
        )
      ),
      subMode === "holoarch_app" &&
        h("iframe", {
          src: "/holoarch-studio/index.html",
          title: "HoloArch AR Studio 3D",
          className: "w-full h-[78vh] min-h-[680px] rounded-2xl border border-zinc-800 bg-black shadow-2xl"
        }),
      subMode === "parallax_app" &&
        h("iframe", {
          src: "/parallax-3d/index.html",
          title: "Parallax 3D Studio",
          className: "w-full h-[78vh] min-h-[680px] rounded-2xl border border-zinc-800 bg-black shadow-2xl"
        }),
      subMode === "prompt_hub" &&
        h(
          "div",
          { className: "grid grid-cols-1 lg:grid-cols-2 gap-5 rounded-2xl border border-cyan-500/30 bg-zinc-950/95 p-6" },
          h(
            "div",
            { className: "space-y-3" },
            h("div", { className: "text-xs font-bold uppercase text-cyan-300 tracking-wider flex items-center gap-2" }, h(Sparkles, { className: "w-4 h-4" }), "Konfiguracja Zunifikowanego Promptu (3D + Parallax + Wideo)"),
            h("label", { className: "block text-xs text-slate-300" }, "Temat i scena 3D:",
              h("textarea", { rows: 3, value: promptSubject, onChange: (e) => setPromptSubject(e.target.value), className: "mt-1 w-full rounded-xl bg-black border border-zinc-700 p-2.5 text-xs text-white font-sans" })
            ),
            h("label", { className: "block text-xs text-slate-300" }, "Głębia i warstwy Parallax:",
              h("input", { value: promptDepth, onChange: (e) => setPromptDepth(e.target.value), className: "mt-1 w-full rounded-xl bg-black border border-zinc-700 p-2.5 text-xs text-white font-sans" })
            ),
            h("label", { className: "block text-xs text-slate-300" }, "Ruch kamery i render wideo:",
              h("input", { value: promptCamera, onChange: (e) => setPromptCamera(e.target.value), className: "mt-1 w-full rounded-xl bg-black border border-zinc-700 p-2.5 text-xs text-white font-sans" })
            ),
            h("label", { className: "block text-xs text-slate-300" }, "Docelowy pipeline:",
              h("input", { value: promptEngine, onChange: (e) => setPromptEngine(e.target.value), className: "mt-1 w-full rounded-xl bg-black border border-zinc-700 p-2.5 text-xs text-white font-sans" })
            )
          ),
          h(
            "div",
            { className: "space-y-3 flex flex-col" },
            h(
              "div",
              { className: "flex items-center justify-between" },
              h("span", { className: "text-xs font-bold text-amber-300 uppercase" }, "Gotowy Master Prompt (spójny między aplikacjami)"),
              h(
                "button",
                {
                  onClick: () => copyText("prompt", unifiedPrompt),
                  className: "px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-cyan-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                },
                h(copiedId === "prompt" ? Check : Copy, { className: "w-3.5 h-3.5" }),
                copiedId === "prompt" ? "Skopiowano!" : "Kopiuj Prompt"
              )
            ),
            h("pre", { className: "flex-1 rounded-xl bg-black border border-zinc-800 p-4 text-xs text-emerald-300 whitespace-pre-wrap overflow-auto leading-relaxed" }, unifiedPrompt)
          )
        )
    );
  }

  // Default mode: "toolkit" — Remix 52 + Real Offline Script Factory
  const blocker = buildBlockerScript();
  const immunizer = buildImmunizerScript();
  const watchdog = buildWatchdogPython();

  return h(
    "div",
    { className: "space-y-5 font-mono" },
    h(
      "div",
      { className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/35 bg-zinc-950/90 px-5 py-3.5" },
      h(
        "div",
        { className: "flex items-center gap-3" },
        h(Terminal, { className: "w-5 h-5 text-emerald-400" }),
        h(
          "div",
          null,
          h("div", { className: "text-sm font-black text-white uppercase tracking-wider" }, "FABRYKA SKRYPTÓW OFFLINE, WATCHDOG & PROCESS KILLER TOOLKIT (REMIX 52)"),
          h("div", { className: "text-[11px] text-slate-400 font-sans" }, "Prawdziwe skrypty do eksportu offline: blokowanie updaterów/procesów, immunizacja plików SHA-256 i autonomiczny Watchdog Python 3.")
        )
      ),
      h(
        "div",
        { className: "flex items-center gap-2" },
        h(
          "button",
          {
            onClick: () => setSubMode("factory"),
            className: `px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${subMode === "factory" ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-zinc-900 border-zinc-700 text-slate-300"}`
          },
          "⚙️ Generator Skryptów Offline"
        ),
        h(
          "button",
          {
            onClick: () => setSubMode("embedded"),
            className: `px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${subMode === "embedded" ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-zinc-900 border-zinc-700 text-slate-300"}`
          },
          "🔫 Process Killer Toolkit (Remix 52)"
        )
      )
    ),

    subMode === "embedded"
      ? h("iframe", {
          src: "/sentinel-toolkit/index.html",
          title: "Process Killer Toolkit Remix 52",
          className: "w-full h-[78vh] min-h-[680px] rounded-2xl border border-zinc-800 bg-black shadow-2xl"
        })
      : h(
          "div",
          { className: "space-y-4" },
          h(
            "div",
            { className: "grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl border border-zinc-800 bg-zinc-950/90 p-5" },
            h(
              "div",
              null,
              h("label", { className: "block text-[11px] uppercase text-amber-300 font-bold mb-1.5" }, "System docelowy"),
              h(
                "div",
                { className: "flex gap-2" },
                ["macos", "windows", "linux"].map((os) =>
                  h(
                    "button",
                    {
                      key: os,
                      onClick: () => setTargetOs(os),
                      className: `flex-1 py-2 rounded-xl text-xs font-bold uppercase border cursor-pointer ${targetOs === os ? "bg-emerald-500/20 border-emerald-400 text-emerald-200" : "bg-black border-zinc-700 text-slate-400"}`
                    },
                    os
                  )
                )
              )
            ),
            h(
              "div",
              null,
              h("label", { className: "block text-[11px] uppercase text-amber-300 font-bold mb-1.5" }, "Procesy / updatery do blokowania"),
              h("input", {
                value: targetsText,
                onChange: (e) => setTargetsText(e.target.value),
                className: "w-full rounded-xl bg-black border border-zinc-700 px-3 py-2 text-xs text-white"
              })
            ),
            h(
              "div",
              null,
              h("label", { className: "block text-[11px] uppercase text-amber-300 font-bold mb-1.5" }, "Folder do immunizacji SHA-256"),
              h("input", {
                value: immPath,
                onChange: (e) => setImmPath(e.target.value),
                className: "w-full rounded-xl bg-black border border-zinc-700 px-3 py-2 text-xs text-white"
              })
            )
          ),
          h(
            "div",
            { className: "grid grid-cols-1 lg:grid-cols-3 gap-4" },
            [
              {
                id: "blocker",
                title: "1. Blocker Procesów & Aktualizacji",
                file: targetOs === "windows" ? "sentinel_blocker.ps1" : "sentinel_blocker.sh",
                code: blocker
              },
              {
                id: "immunizer",
                title: "2. Immunizacja Plików + SHA-256",
                file: targetOs === "windows" ? "sentinel_immunize.ps1" : "sentinel_immunize.sh",
                code: immunizer
              },
              {
                id: "watchdog",
                title: "3. Watchdog Python 3 (Autonomiczny)",
                file: "sentinel_watchdog.py",
                code: watchdog
              }
            ].map((card) =>
              h(
                "div",
                { key: card.id, className: "rounded-2xl border border-zinc-800 bg-zinc-950/95 p-4 flex flex-col gap-3" },
                h(
                  "div",
                  { className: "flex items-center justify-between gap-2" },
                  h("span", { className: "text-xs font-bold text-emerald-300" }, card.title),
                  h(
                    "div",
                    { className: "flex items-center gap-1.5" },
                    h(
                      "button",
                      {
                        onClick: () => copyText(card.id, card.code),
                        className: "p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-slate-200 cursor-pointer",
                        title: "Kopiuj"
                      },
                      h(copiedId === card.id ? Check : Copy, { className: "w-3.5 h-3.5" })
                    ),
                    h(
                      "button",
                      {
                        onClick: () => downloadTextFile(card.file, card.code),
                        className: "px-2.5 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/50 text-emerald-200 text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                      },
                      h(Download, { className: "w-3.5 h-3.5" }),
                      card.file
                    )
                  )
                ),
                h("pre", { className: "flex-1 max-h-80 overflow-auto rounded-xl bg-black border border-zinc-800 p-3 text-[11px] text-slate-200 whitespace-pre-wrap" }, card.code)
              )
            )
          )
        )
  );
};
