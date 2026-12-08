import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { BookOpen, AlertOctagon, Terminal, Layers, CheckCircle2, ChevronRight, Lock } from "/sentinel-toolkit/vendor/lucide-react.js";
import { FORENSICS_TOPICS } from "/sentinel-toolkit/src/data/forensicsGuide.mjs";
import { CodeBlock } from "/sentinel-toolkit/src/components/CodeBlock.mjs";
export const ForensicsGuide = () => {
  const [selectedTopicId, setSelectedTopicId] = useState(FORENSICS_TOPICS[0].id);
  const selectedTopic = FORENSICS_TOPICS.find((t) => t.id === selectedTopicId) || FORENSICS_TOPICS[0];
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-rose-400 text-xs uppercase font-bold tracking-wider mb-1", children: [
        /* @__PURE__ */ jsxDEV(BookOpen, { className: "w-4 h-4" }, void 0, false, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 16,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Baza Wiedzy i Inżynieria Wsteczna" }, void 0, false, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 17,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 15,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "Jak Działają Nakładki Flutter i Mechanizmy Blokad" }, void 0, false, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 19,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-400 mt-1 max-w-2xl", children: "Kompendium wiedzy o strukturach okien Win32, bibliotekach Fluttera (window_manager, bitsdojo_window), bezpiecznym pulpicie Windows oraz procedurach awaryjnych." }, void 0, false, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 22,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ForensicsGuide.tsx",
      lineNumber: 14,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-6", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-4 space-y-2", children: FORENSICS_TOPICS.map((topic) => {
        const isSelected = topic.id === selectedTopicId;
        return /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setSelectedTopicId(topic.id),
            className: `w-full text-left p-3.5 rounded-xl border transition-all flex items-start justify-between ${isSelected ? "bg-rose-950/50 border-rose-500/60 text-white shadow-lg shadow-rose-950/40" : "bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:text-white"}`,
            children: [
              /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
                /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
                  topic.category === "flutter_mechanics" && /* @__PURE__ */ jsxDEV(Lock, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 45,
                    columnNumber: 64
                  }, this),
                  topic.category === "emergency_bypass" && /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 46,
                    columnNumber: 63
                  }, this),
                  topic.category === "powershell_cmd" && /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 47,
                    columnNumber: 61
                  }, this),
                  topic.category === "os_internals" && /* @__PURE__ */ jsxDEV(Layers, { className: "w-3.5 h-3.5 text-blue-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 48,
                    columnNumber: 59
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold", children: topic.title }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 49,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 44,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 line-clamp-2", children: topic.summary }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 51,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 43,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(ChevronRight, { className: `w-4 h-4 mt-0.5 transition-transform ${isSelected ? "text-rose-400 translate-x-1" : "text-slate-600"}` }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 53,
                columnNumber: 17
              }, this)
            ]
          },
          topic.id,
          true,
          {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 34,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 30,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-rose-400 text-xs font-mono uppercase", children: /* @__PURE__ */ jsxDEV("span", { children: [
            "Sekcja: ",
            selectedTopic.category
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 63,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 62,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-xl font-bold text-white mt-1", children: selectedTopic.title }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 65,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-300 mt-2 leading-relaxed", children: selectedTopic.details }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 66,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 61,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold uppercase text-slate-200 block mb-2", children: "Kluczowe zagadnienia techniczne:" }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 71,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("ul", { className: "space-y-2", children: selectedTopic.bulletPoints.map((bp, idx) => /* @__PURE__ */ jsxDEV("li", { className: "flex items-start space-x-2 text-xs sm:text-sm text-slate-300", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 77,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: bp }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 78,
              columnNumber: 19
            }, this)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 76,
            columnNumber: 17
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 74,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 70,
          columnNumber: 11
        }, this),
        selectedTopic.codeSnippet && /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 block", children: "Przykładowy kod / polecenia:" }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 87,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV(
            CodeBlock,
            {
              code: selectedTopic.codeSnippet,
              language: selectedTopic.category === "powershell_cmd" ? "bash" : "dart",
              filename: selectedTopic.category === "powershell_cmd" ? "terminal_commands.sh" : "blocking_overlay.dart"
            },
            void 0,
            false,
            {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 88,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 86,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 60,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ForensicsGuide.tsx",
      lineNumber: 28,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
    lineNumber: 12,
    columnNumber: 5
  }, this);
};

