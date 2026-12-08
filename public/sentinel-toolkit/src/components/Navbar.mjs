import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  ShieldAlert,
  Terminal,
  Sparkles,
  Cpu,
  BookOpen,
  AlertTriangle,
  Download,
  Activity,
  Skull,
  Crosshair,
  Wrench,
  Menu,
  X,
  Radio,
  Zap,
  Box,
  Building2
} from "/sentinel-toolkit/vendor/lucide-react.js";
import { downloadFullOfflineBundle } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
export const Navbar = ({
  activeTab,
  setActiveTab,
  selectedOS,
  setSelectedOS,
  theme,
  setTheme
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = [
    { id: "hologram", label: "Biuro 50P", icon: Building2, badge: "Holo 50P", highlight: true },
    { id: "radar", label: "Radar Skaner", icon: Radio, badge: "Monolit I/O", highlight: true },
    { id: "threed", label: "Grafika 3D", icon: Box, badge: "Three.js", highlight: true },
    { id: "optimizer", label: "AI Optymalizator", icon: Zap, badge: "Permanentny AI", highlight: true },
    { id: "hunter", label: "Łowca Gemini", icon: Crosshair, badge: "AI Hunt" },
    { id: "threats", label: "Baza Gnid", icon: Skull, badge: "Zniszczone" },
    { id: "healing", label: "Autonaprawa", icon: Wrench, badge: "Bariery" },
    { id: "scripts", label: "Skrypty", icon: Terminal, badge: null },
    { id: "generator", label: "Kreator .py & Studio", icon: Cpu, badge: "Wypieranie" },
    { id: "simulator", label: "Symulator", icon: AlertTriangle, badge: "Live" },
    { id: "watchdog", label: "Watchdog", icon: Activity, badge: "CPU/RAM" },
    { id: "forensics", label: "Wiedza", icon: BookOpen, badge: null },
    { id: "ai", label: "AI Asystent", icon: Sparkles, badge: null }
  ];
  return /* @__PURE__ */ jsxDEV("header", { className: "sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 shadow-xl", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-3 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between h-16", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2.5 cursor-pointer shrink-0", onClick: () => setActiveTab("scripts"), children: [
        /* @__PURE__ */ jsxDEV("div", { className: "w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center shadow-lg shadow-purple-500/20", children: /* @__PURE__ */ jsxDEV(ShieldAlert, { className: "w-5 h-5 text-white animate-pulse" }, void 0, false, {
          fileName: "/app/applet/src/components/Navbar.tsx",
          lineNumber: 53,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/Navbar.tsx",
          lineNumber: 52,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-1.5", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "font-extrabold text-sm sm:text-base bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent", children: "Sentinel Sentinel Shield" }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 57,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] uppercase font-mono font-bold px-1.5 py-0.2 rounded bg-purple-950 text-purple-300 border border-purple-800/60 hidden sm:inline-block", children: "v2.4" }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 60,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 56,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-[10px] text-slate-400 hidden md:block", children: "Łowca Gemini AI • Baza Zniszczonych Wirusów • Autonaprawa" }, void 0, false, {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 64,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Navbar.tsx",
          lineNumber: 55,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Navbar.tsx",
        lineNumber: 51,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("nav", { className: "hidden xl:flex items-center space-x-1", children: navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab(item.id),
            className: `btn-glossy flex items-center space-x-1 px-2.5 py-1.5 text-xs font-semibold transition-all ${isActive ? item.highlight ? "btn-glossy-primary is-active shadow-lg shadow-indigo-950/60" : "btn-glossy-purple is-active shadow-lg shadow-purple-950/60" : "bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800/90 border border-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Icon, { className: `w-3.5 h-3.5 ${item.highlight && isActive ? "animate-pulse text-yellow-300" : ""}` }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 88,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: item.label }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 89,
                columnNumber: 19
              }, this),
              item.badge && /* @__PURE__ */ jsxDEV("span", { className: "text-[9px] font-mono px-1 py-0.2 rounded bg-black/50 text-cyan-200 border border-cyan-800/40", children: item.badge }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 91,
                columnNumber: 21
              }, this)
            ]
          },
          item.id,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 77,
            columnNumber: 17
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/Navbar.tsx",
        lineNumber: 71,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("nav", { className: "hidden md:flex xl:hidden items-center space-x-1", children: navItems.slice(0, 6).map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setActiveTab(item.id),
            className: `btn-glossy flex items-center space-x-1 px-2 py-1.5 text-xs font-semibold ${isActive ? "btn-glossy-purple is-active" : "bg-slate-900 text-slate-300 hover:bg-slate-800"}`,
            children: [
              /* @__PURE__ */ jsxDEV(Icon, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 113,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: item.label }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 114,
                columnNumber: 19
              }, this)
            ]
          },
          item.id,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 106,
            columnNumber: 17
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/Navbar.tsx",
        lineNumber: 101,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "hidden sm:flex items-center bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[11px]", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setTheme("cyber"),
              title: "Motyw Cyber Matrix",
              className: `btn-glossy px-2 py-0.5 rounded-md font-medium transition-colors ${theme === "cyber" ? "btn-glossy-purple text-white" : "text-slate-400 hover:text-white"}`,
              children: "Cyber"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 124,
              columnNumber: 15
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => setTheme("tactical"),
              title: "Motyw Tactical Red",
              className: `btn-glossy px-2 py-0.5 rounded-md font-medium transition-colors ${theme === "tactical" ? "btn-glossy-red text-white" : "text-slate-400 hover:text-white"}`,
              children: "Tactical"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 133,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/Navbar.tsx",
          lineNumber: 123,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: downloadFullOfflineBundle,
            className: "btn-glossy btn-glossy-emerald hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold",
            title: "Pobierz pakiet awaryjny .bat + .py",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-emerald-200" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 150,
                columnNumber: 15
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pakiet .zip" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 151,
                columnNumber: 15
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 145,
            columnNumber: 13
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setMobileMenuOpen(!mobileMenuOpen),
            className: "xl:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white cursor-pointer",
            "aria-label": "Toggle menu",
            children: mobileMenuOpen ? /* @__PURE__ */ jsxDEV(X, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 160,
              columnNumber: 33
            }, this) : /* @__PURE__ */ jsxDEV(Menu, { className: "w-5 h-5" }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 160,
              columnNumber: 61
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/Navbar.tsx",
            lineNumber: 155,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/Navbar.tsx",
        lineNumber: 121,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/Navbar.tsx",
      lineNumber: 49,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/Navbar.tsx",
      lineNumber: 48,
      columnNumber: 7
    }, this),
    mobileMenuOpen && /* @__PURE__ */ jsxDEV("div", { className: "xl:hidden bg-slate-950/98 border-b border-slate-800 px-4 py-3 space-y-1", children: navItems.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      return /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => {
            setActiveTab(item.id);
            setMobileMenuOpen(false);
          },
          className: `w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold ${isActive ? "bg-purple-600 text-white" : "text-slate-300 hover:bg-slate-800"}`,
          children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
              /* @__PURE__ */ jsxDEV(Icon, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 184,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: item.label }, void 0, false, {
                fileName: "/app/applet/src/components/Navbar.tsx",
                lineNumber: 185,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 183,
              columnNumber: 17
            }, this),
            item.badge && /* @__PURE__ */ jsxDEV("span", { className: "text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/50 text-purple-200", children: item.badge }, void 0, false, {
              fileName: "/app/applet/src/components/Navbar.tsx",
              lineNumber: 188,
              columnNumber: 19
            }, this)
          ]
        },
        item.id,
        true,
        {
          fileName: "/app/applet/src/components/Navbar.tsx",
          lineNumber: 173,
          columnNumber: 15
        },
        this
      );
    }) }, void 0, false, {
      fileName: "/app/applet/src/components/Navbar.tsx",
      lineNumber: 168,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/Navbar.tsx",
    lineNumber: 47,
    columnNumber: 5
  }, this);
};

