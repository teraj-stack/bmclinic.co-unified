import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { BookOpen, AlertOctagon, Terminal, Layers, CheckCircle2, ChevronRight, Lock, Download, FileText, Check } from "/sentinel-shield/vendor/lucide-react.js";
import { FORENSICS_TOPICS } from "/sentinel-shield/src/data/forensicsGuide.mjs";
import { CodeBlock } from "/sentinel-shield/src/components/CodeBlock.mjs";
import { downloadFile } from "/sentinel-shield/src/utils/offlinePackageExporter.mjs";
export const ForensicsGuide = () => {
  const [selectedTopicId, setSelectedTopicId] = useState(FORENSICS_TOPICS[0].id);
  const [downloadSuccess, setDownloadSuccess] = useState(null);
  const selectedTopic = FORENSICS_TOPICS.find((t) => t.id === selectedTopicId) || FORENSICS_TOPICS[0];
  const handleExportTopicReport = (topic) => {
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
    const divider = "=".repeat(80);
    const subDivider = "-".repeat(80);
    const reportLines = [
      divider,
      "SENTINEL CYBER-DEFENSE & FORENSIC RESEARCH LAB - EKSPERTYZA ŚLEDCZA",
      divider,
      `Identyfikator Ekspertyzy : SENTINEL-FORENSIC-${topic.id.toUpperCase()}`,
      `Data Wygenerowania       : ${timestamp} UTC`,
      `Kategoria Analizy        : ${topic.category.toUpperCase()}`,
      `Temat Raportu            : ${topic.title}`,
      `Klasyfikacja Bezpieczeństwa: POUFNE / BADANIE PODATNOŚCI SYSTEMOWYCH`,
      `Metoda Weryfikacji       : 100% OFFLINE HEURISTIC & IN-DEPTH WIN32/X11 REVERSE AUDIT`,
      divider,
      "",
      "1. STRESZCZENIE ANALITYCZNE I DIAGNOZA WEKTORA ZAGROŻENIA:",
      subDivider,
      topic.summary,
      "",
      "2. SZCZEGÓŁOWA ANALIZA KRYMINALISTYCZNA (TECHNICAL DEEP DIVE):",
      subDivider,
      topic.details,
      "",
      "3. KLUCZOWE WYNIKI BADAŃ I PODATNOŚCI JĄDRA SYSTEMU:",
      subDivider,
      ...topic.bulletPoints.map((bp, i) => `  [${i + 1}] ${bp}`),
      "",
      "4. DOWODY KODU BADAWCZEGO / SEKWENCJE WYKONAWCZE I POLECENIA SYSTEMOWE:",
      subDivider,
      topic.codeSnippet || "Brak specyficznego kodu dla wybranego zagadnienia.",
      "",
      "5. REKOMENDOWANY PROTOKÓŁ REAKCJI & PROCEDURA AWARYJNA (KILL-CHAIN RESPONSE):",
      subDivider,
      "  - [A] Natychmiastowe zamrożenie wątków w pamięci RAM za pomocą NtSuspendProcess / SIGSTOP (Signal 19).",
      "  - [B] Weryfikacja parametrów szyn PCIe oraz skoków poboru mocy na stykach (PciHardwareTelemetryMonitor).",
      "  - [C] Sabotaż binarny nagłówka MZ/PE (DOS Header byte corruption) uniemożliwiający załadowanie kodu.",
      "  - [D] Kwarantanna uprawnień NTFS DACL poprzez icacls /inheritance:r /deny *S-1-1-0:(F).",
      "  - [E] Usunięcie wpisów z Rejestru Image File Execution Options (IFEO) i autostartu.",
      "",
      divider,
      "Podpis Cyfrowy: Sentinel Forensic & Anti-Overlay Intelligence Engine v2.5",
      "Plik wygenerowany autonomicznie w przeglądarce - pełna poufność danych (Zero Cloud Leak)",
      divider
    ];
    const content = reportLines.join("\n");
    const safeFilename = `RAPORT_KRYMINALISTYCZNY_${topic.id.toUpperCase()}.txt`;
    downloadFile(safeFilename, content, "text/plain;charset=utf-8");
    setDownloadSuccess(`Pomyślnie wyeksportowano raport: ${safeFilename}`);
    setTimeout(() => setDownloadSuccess(null), 3500);
  };
  const handleExportAllTopicsReport = () => {
    const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace("T", " ").substring(0, 19);
    const divider = "=".repeat(80);
    const subDivider = "-".repeat(80);
    const masterLines = [
      divider,
      "SENTINEL LAB: KOMPLETNE KOMPENDIUM WIEDZY KRYMINALISTYCZNEJ I INŻYNIERII WSTECZNEJ",
      divider,
      `Data Utworzenia Zrzutu : ${timestamp} UTC`,
      `Łączna Liczba Rozdziałów: ${FORENSICS_TOPICS.length}`,
      `Wersja Dokumentacji   : 2.5.0-SENTINEL-OFFLINE`,
      divider,
      ""
    ];
    FORENSICS_TOPICS.forEach((topic, idx) => {
      masterLines.push(
        `[ROZDZIAŁ ${idx + 1}/${FORENSICS_TOPICS.length}] ${topic.title.toUpperCase()}`,
        `Kategoria: ${topic.category} | ID: ${topic.id}`,
        subDivider,
        `Podsumowanie:`,
        topic.summary,
        "",
        `Szczegóły Techniczne:`,
        topic.details,
        "",
        `Kluczowe Punkty Badawcze:`,
        ...topic.bulletPoints.map((bp) => `  • ${bp}`),
        "",
        `Kod Źródłowy / Instrukcje Shell:`,
        topic.codeSnippet || "Brak kodu.",
        "",
        divider,
        ""
      );
    });
    const content = masterLines.join("\n");
    const safeFilename = `KOMPLETNE_KOMPENDIUM_KRYMINALISTYKI_SENTINEL.txt`;
    downloadFile(safeFilename, content, "text/plain;charset=utf-8");
    setDownloadSuccess(`Pomyślnie wyeksportowano pełne kompendium: ${safeFilename}`);
    setTimeout(() => setDownloadSuccess(null), 3500);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-rose-400 text-xs uppercase font-bold tracking-wider mb-1", children: [
            /* @__PURE__ */ jsxDEV(BookOpen, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 121,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Baza Wiedzy i Inżynieria Wsteczna" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 122,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 120,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "Jak Działają Nakładki Flutter i Mechanizmy Blokad" }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 124,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-400 mt-1 max-w-2xl", children: "Kompendium wiedzy o strukturach okien Win32, bibliotekach Fluttera (window_manager, bitsdojo_window), bezpiecznym pulpicie Windows oraz procedurach awaryjnych." }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 127,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 119,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 shrink-0 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleExportTopicReport(selectedTopic),
              className: "px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white text-xs font-mono font-bold flex items-center gap-2 shadow-lg shadow-rose-950/50 border border-rose-400/40 transition-all cursor-pointer active:scale-95",
              title: "Zapisz bieżącą analizę i raport heurystyczny jako lokalny plik .txt",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4 text-white" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 138,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Eksportuj Raport (.txt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 139,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 133,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleExportAllTopicsReport,
              className: "px-3.5 py-2 rounded-xl bg-zinc-800/80 hover:bg-zinc-700/80 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-mono font-medium flex items-center gap-1.5 transition-all cursor-pointer",
              title: "Zapisz wszystkie rozdziały bazy wiedzy do jednego pliku .txt",
              children: [
                /* @__PURE__ */ jsxDEV(FileText, { className: "w-3.5 h-3.5 text-zinc-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 147,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Wszystkie Tematy (.txt)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 148,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 142,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 132,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 118,
        columnNumber: 9
      }, this),
      downloadSuccess && /* @__PURE__ */ jsxDEV("div", { className: "mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono flex items-center gap-2 animate-in fade-in duration-200", children: [
        /* @__PURE__ */ jsxDEV(Check, { className: "w-4 h-4 text-emerald-400 shrink-0" }, void 0, false, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 155,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: downloadSuccess }, void 0, false, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 156,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 154,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ForensicsGuide.tsx",
      lineNumber: 117,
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
                    lineNumber: 179,
                    columnNumber: 64
                  }, this),
                  topic.category === "emergency_bypass" && /* @__PURE__ */ jsxDEV(AlertOctagon, { className: "w-3.5 h-3.5 text-amber-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 180,
                    columnNumber: 63
                  }, this),
                  topic.category === "powershell_cmd" && /* @__PURE__ */ jsxDEV(Terminal, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 181,
                    columnNumber: 61
                  }, this),
                  topic.category === "os_internals" && /* @__PURE__ */ jsxDEV(Layers, { className: "w-3.5 h-3.5 text-blue-400" }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 182,
                    columnNumber: 59
                  }, this),
                  /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold", children: topic.title }, void 0, false, {
                    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                    lineNumber: 183,
                    columnNumber: 21
                  }, this)
                ] }, void 0, true, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 178,
                  columnNumber: 19
                }, this),
                /* @__PURE__ */ jsxDEV("p", { className: "text-[11px] text-slate-400 line-clamp-2", children: topic.summary }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 185,
                  columnNumber: 19
                }, this)
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 177,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(ChevronRight, { className: `w-4 h-4 mt-0.5 transition-transform ${isSelected ? "text-rose-400 translate-x-1" : "text-slate-600"}` }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 187,
                columnNumber: 17
              }, this)
            ]
          },
          topic.id,
          true,
          {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 168,
            columnNumber: 15
          },
          this
        );
      }) }, void 0, false, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 164,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4", children: [
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-rose-400 text-xs font-mono uppercase", children: [
              /* @__PURE__ */ jsxDEV("span", { children: [
                "Sekcja: ",
                selectedTopic.category
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 198,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "•" }, void 0, false, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 199,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-slate-400", children: [
                "ID: ",
                selectedTopic.id
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                lineNumber: 200,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 197,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("h3", { className: "text-xl font-bold text-white mt-1", children: selectedTopic.title }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 202,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 196,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: () => handleExportTopicReport(selectedTopic),
              className: "self-start sm:self-center px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-mono flex items-center gap-1.5 transition-all cursor-pointer active:scale-95",
              title: "Pobierz ten raport jako .txt",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-rose-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 210,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Zapisz .txt" }, void 0, false, {
                  fileName: "/app/applet/src/components/ForensicsGuide.tsx",
                  lineNumber: 211,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 205,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 195,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-300 leading-relaxed", children: selectedTopic.details }, void 0, false, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 215,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950/80 border border-slate-800 rounded-xl p-4 space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold uppercase text-slate-200 block mb-2", children: "Kluczowe zagadnienia techniczne:" }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 219,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("ul", { className: "space-y-2", children: selectedTopic.bulletPoints.map((bp, idx) => /* @__PURE__ */ jsxDEV("li", { className: "flex items-start space-x-2 text-xs sm:text-sm text-slate-300", children: [
            /* @__PURE__ */ jsxDEV(CheckCircle2, { className: "w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 225,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: bp }, void 0, false, {
              fileName: "/app/applet/src/components/ForensicsGuide.tsx",
              lineNumber: 226,
              columnNumber: 19
            }, this)
          ] }, idx, true, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 224,
            columnNumber: 17
          }, this)) }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 222,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 218,
          columnNumber: 11
        }, this),
        selectedTopic.codeSnippet && /* @__PURE__ */ jsxDEV("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-bold text-slate-300 block", children: "Przykładowy kod / polecenia:" }, void 0, false, {
            fileName: "/app/applet/src/components/ForensicsGuide.tsx",
            lineNumber: 235,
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
              lineNumber: 236,
              columnNumber: 15
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ForensicsGuide.tsx",
          lineNumber: 234,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ForensicsGuide.tsx",
        lineNumber: 194,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ForensicsGuide.tsx",
      lineNumber: 162,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ForensicsGuide.tsx",
    lineNumber: 115,
    columnNumber: 5
  }, this);
};

