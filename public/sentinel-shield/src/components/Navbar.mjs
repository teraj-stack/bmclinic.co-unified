import ReactModule from "/sentinel-shield/vendor/react.js";
const React = ReactModule.__esModule ? ReactModule.default : ReactModule;
const { useState } = React;
import {
  Terminal,
  Sparkles,
  Cpu,
  BookOpen,
  AlertTriangle,
  AlertOctagon,
  Activity,
  Skull,
  Crosshair,
  Wrench,
  Menu,
  X,
  ShieldCheck,
  Radio,
  Zap,
  HardDrive,
  Smartphone,
  Shield,
  Lock,
  Flame,
  Disc,
  Wifi,
  Music,
  Box
} from "/sentinel-shield/vendor/lucide-react.js";
import { downloadCompleteOfflineStandaloneBundle } from "/sentinel-shield/src/utils/offlineStandaloneEnvironment.mjs";

const h = React.createElement;

// Consolidated military command groups uniting ALL Sentinel Shield & Toolkit variants into ONE military header
const COMMAND_GROUPS = [
  {
    id: "core",
    label: "BAZA 3-EKRANY",
    icon: Zap,
    defaultTab: "loading",
    accent: "amber",
    tabs: [
      { id: "loading", label: "Tarcza & 3 Ekrany", icon: Zap, badge: "MAIN" },
      { id: "holotable", label: "Stół Hologramowy", icon: Disc, badge: "WAR ROOM" },
      { id: "healing", label: "Drony & Autonaprawa", icon: Wrench, badge: "20 DRONÓW" }
    ]
  },
  {
    id: "grom",
    label: "DESANT G.R.O.M.",
    icon: Smartphone,
    defaultTab: "mobile",
    accent: "emerald",
    tabs: [
      { id: "mobile", label: "Desant G.R.O.M. (Telefon 20s)", icon: Smartphone, badge: "AKCJA" },
      { id: "barrier", label: "Bariera Heksagonalna", icon: ShieldCheck, badge: "LASER" },
      { id: "radar", label: "Radar Monolitu", icon: Radio, badge: "SKAN" },
      { id: "localnet", label: "Radar Sieci LAN", icon: Wifi, badge: "LOCAL" }
    ]
  },
  {
    id: "combat",
    label: "PANIC & FREEZE",
    icon: AlertOctagon,
    defaultTab: "panic",
    accent: "rose",
    tabs: [
      { id: "panic", label: "Panic Button Multi-OS", icon: AlertOctagon, badge: "EMERGENCY" },
      { id: "freezeall", label: "Freeze-All NtSuspend", icon: Lock, badge: "RAM LOCK" },
      { id: "stresstest", label: "Poligon Stress Test", icon: Flame, badge: "VERIFY" },
      { id: "hunter", label: "Łowca Gemini AI", icon: Crosshair, badge: "AI" },
      { id: "threats", label: "Baza Gnid", icon: Skull, badge: "LEDGER" }
    ]
  },
  {
    id: "scripts",
    label: "SKRYPTY & WATCHDOG",
    icon: Terminal,
    defaultTab: "toolkit",
    accent: "emerald",
    tabs: [
      { id: "toolkit", label: "Fabryka Offline & Toolkit 52", icon: Terminal, badge: "OFFLINE" },
      { id: "immunization", label: "Immunizacja GPO/IFEO", icon: ShieldCheck, badge: "SHA-256" },
      { id: "scripts", label: "Biblioteka Skryptów", icon: Terminal, badge: ".PY/.PS1" },
      { id: "generator", label: "Kreator .py", icon: Cpu, badge: "BUILD" },
      { id: "watchdog", label: "Watchdog CPU/RAM", icon: Activity, badge: "LIVE" },
      { id: "offline", label: "Zrzut Offline Standalone", icon: HardDrive, badge: "ZIP" }
    ]
  },
  {
    id: "rf",
    label: "FALE WI-FI / BT / EM",
    icon: Wifi,
    defaultTab: "wifi_rf",
    accent: "cyan",
    tabs: [
      { id: "wifi_rf", label: "Analizator Wi-Fi & Bluetooth (Zdrowie)", icon: Wifi, badge: "ICNIRP/PL" },
      { id: "pci", label: "Fale EM, PCI & Móżdżek", icon: Activity, badge: "REZONANS" }
    ]
  },
  {
    id: "rezonans",
    label: "REZONANS MUZYKA",
    icon: Music,
    defaultTab: "rezonans",
    accent: "amber",
    tabs: [
      { id: "rezonans", label: "Rezonans Studio (Synteza & Fale)", icon: Music, badge: "AUDIO" }
    ]
  },
  {
    id: "holoarch",
    label: "HOLOARCH 3D",
    icon: Box,
    defaultTab: "holoarch",
    accent: "cyan",
    tabs: [
      { id: "holoarch", label: "HoloArch 3D + Parallax + Prompty", icon: Box, badge: "3D / AR" },
      { id: "simulator", label: "Symulator Procesów", icon: AlertTriangle, badge: "SIM" },
      { id: "forensics", label: "Wiedza Win32/Quartz", icon: BookOpen, badge: "DOCS" },
      { id: "ai", label: "AI Asystent", icon: Sparkles, badge: "GEMINI" }
    ]
  }
];

function findGroupForTab(tabId) {
  return COMMAND_GROUPS.find((g) => g.tabs.some((t) => t.id === tabId)) || COMMAND_GROUPS[0];
}

export const Navbar = ({ activeTab, setActiveTab, selectedOS, setSelectedOS, theme, setTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeGroup = findGroupForTab(activeTab);

  const accentBtn = (accent, isActive) => {
    if (!isActive) {
      return "bg-[#0e1310]/90 hover:bg-[#17201a] text-slate-300 hover:text-white border border-[#2a382e]/80";
    }
    if (accent === "emerald") return "bg-gradient-to-b from-emerald-800/90 to-emerald-950 text-emerald-200 border border-emerald-400/80 shadow-[0_0_16px_rgba(16,185,129,0.32)]";
    if (accent === "rose") return "bg-gradient-to-b from-rose-800/90 to-rose-950 text-rose-200 border border-rose-400/80 shadow-[0_0_16px_rgba(244,63,94,0.32)]";
    if (accent === "cyan") return "bg-gradient-to-b from-cyan-800/90 to-cyan-950 text-cyan-200 border border-cyan-400/80 shadow-[0_0_16px_rgba(6,182,212,0.32)]";
    return "bg-gradient-to-b from-amber-700/90 to-amber-950 text-amber-200 border border-amber-400/80 shadow-[0_0_16px_rgba(245,158,11,0.32)]";
  };

  return h(
    "header",
    {
      className:
        "sticky top-0 z-40 bg-gradient-to-b from-[#0b100d] via-[#090d0b] to-[#060908] backdrop-blur-xl border-b-2 border-[#2a392d] shadow-[0_12px_32px_rgba(0,0,0,0.85)]"
    },
    // Row 1: Military Command Brand + Unified Primary Buttons + OS / Offline Actions
    h(
      "div",
      { className: "max-w-[1600px] mx-auto px-3 sm:px-5" },
      h(
        "div",
        { className: "flex items-center justify-between gap-2 py-2.5 flex-wrap xl:flex-nowrap" },
        // Brand Badge
        h(
          "div",
          {
            className: "flex items-center gap-2.5 cursor-pointer shrink-0 group",
            onClick: () => setActiveTab("loading")
          },
          h(
            "div",
            {
              className:
                "w-10 h-10 rounded-lg bg-gradient-to-b from-[#1e2920] to-[#0a0f0b] border-2 border-amber-500/50 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.8)] group-hover:border-amber-400 transition-all"
            },
            h(Shield, { className: "w-5 h-5 text-amber-400" })
          ),
          h(
            "div",
            null,
            h(
              "div",
              { className: "flex items-center gap-2" },
              h("span", { className: "font-mono font-black text-sm tracking-[0.14em] text-amber-100 uppercase" }, "SENTINEL SHIELD"),
              h("span", { className: "text-[9px] uppercase font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-500/40" }, "SPEC-OPS UNIFIED")
            ),
            h("p", { className: "text-[10px] text-slate-400 font-mono hidden sm:block" }, "Drony • Desant G.R.O.M. • Skrypty Offline • RF Wi-Fi/BT • Rezonans • HoloArch 3D")
          )
        ),

        // Unified Military Command Group Buttons (Desktop)
        h(
          "nav",
          { className: "hidden lg:flex items-center gap-1.5 flex-wrap justify-center" },
          COMMAND_GROUPS.map((grp) => {
            const Icon = grp.icon;
            const isActive = activeGroup.id === grp.id;
            return h(
              "button",
              {
                key: grp.id,
                onClick: () => setActiveTab(grp.defaultTab),
                className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-bold tracking-wider uppercase transition-all cursor-pointer ${accentBtn(grp.accent, isActive)}`
              },
              h(Icon, { className: "w-3.5 h-3.5 shrink-0" }),
              h("span", null, grp.label)
            );
          })
        ),

        // Right Controls: OS Selector + Offline Bundle + Mobile Menu
        h(
          "div",
          { className: "flex items-center gap-2 shrink-0" },
          h(
            "div",
            { className: "hidden md:flex items-center rounded-lg bg-[#050806] border border-[#263329] p-0.5 text-[10px] font-mono font-bold" },
            ["windows", "linux", "macos"].map((os) =>
              h(
                "button",
                {
                  key: os,
                  onClick: () => setSelectedOS(os),
                  className: `px-2 py-1 rounded uppercase cursor-pointer transition ${selectedOS === os ? "bg-amber-500/25 text-amber-200 border border-amber-500/40" : "text-slate-400 hover:text-white"}`
                },
                os === "windows" ? "WIN" : os === "macos" ? "MAC" : "LNX"
              )
            )
          ),
          h(
            "button",
            {
              onClick: downloadCompleteOfflineStandaloneBundle,
              className:
                "hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#121a14] hover:bg-[#1a261d] border border-amber-500/40 text-amber-200 text-[11px] font-mono font-bold uppercase cursor-pointer shadow-md transition-all",
              title: "Pobierz kompletny pakiet offline (.zip)"
            },
            h(HardDrive, { className: "w-3.5 h-3.5 text-amber-400" }),
            h("span", null, "ZIP Offline")
          ),
          h(
            "button",
            {
              onClick: () => setMobileMenuOpen((v) => !v),
              className: "lg:hidden p-2 rounded-lg bg-zinc-900 border border-zinc-700 text-slate-200 cursor-pointer"
            },
            h(mobileMenuOpen ? X : Menu, { className: "w-4 h-4" })
          )
        )
      ),

      // Row 2: Contextual Military Sub-Modules Bar for Active Command Group (zero clutter, every variant 1-click away!)
      h(
        "div",
        { className: "flex items-center justify-between gap-2 py-1.5 border-t border-[#1e2a21] overflow-x-auto" },
        h(
          "div",
          { className: "flex items-center gap-1.5 flex-nowrap" },
          h("span", { className: "text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-500/80 pr-2 shrink-0" }, `▸ ${activeGroup.label}:`),
          activeGroup.tabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return h(
              "button",
              {
                key: item.id,
                onClick: () => setActiveTab(item.id),
                className: `flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? "bg-amber-500/20 text-amber-200 border border-amber-400/60"
                    : "bg-[#0d120f] text-slate-400 hover:text-white border border-transparent hover:border-zinc-700"
                }`
              },
              h(Icon, { className: "w-3 h-3" }),
              h("span", null, item.label),
              item.badge && h("span", { className: "text-[9px] px-1.5 py-0.2 rounded bg-black/60 text-emerald-300 border border-emerald-500/25" }, item.badge)
            );
          })
        ),
        // Quick Tactical Jump Indicators
        h(
          "div",
          { className: "hidden xl:flex items-center gap-2 shrink-0 text-[10px] font-mono text-slate-400" },
          h("span", { className: "inline-flex items-center gap-1 text-emerald-400" }, h("span", { className: "w-1.5 h-1.5 rounded-full bg-emerald-400" }), "DRONY AKTYWNE"),
          h("span", { className: "text-zinc-700" }, "|"),
          h("span", { className: "text-amber-300/90" }, "BEZ KRĘGÓW EPILEPTOGENNYCH")
        )
      )
    ),

    // Mobile Dropdown Menu
    mobileMenuOpen &&
      h(
        "div",
        { className: "lg:hidden border-t border-zinc-800 bg-[#080c09] px-4 py-3 space-y-3" },
        COMMAND_GROUPS.map((grp) =>
          h(
            "div",
            { key: grp.id, className: "space-y-1.5" },
            h("div", { className: "text-[10px] font-mono font-bold uppercase text-amber-400" }, grp.label),
            h(
              "div",
              { className: "flex flex-wrap gap-1.5" },
              grp.tabs.map((item) =>
                h(
                  "button",
                  {
                    key: item.id,
                    onClick: () => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    },
                    className: `px-2.5 py-1.5 rounded-lg text-xs font-mono border cursor-pointer ${
                      activeTab === item.id ? "bg-amber-500/20 border-amber-400 text-amber-200" : "bg-zinc-900 border-zinc-800 text-slate-300"
                    }`
                  },
                  item.label
                )
              )
            )
          )
        )
      )
  );
};
