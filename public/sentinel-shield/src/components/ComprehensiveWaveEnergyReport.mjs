import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-shield/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-shield/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import {
  FileText,
  Download,
  Copy,
  Check,
  Brain,
  Waves,
  Shield,
  Zap,
  Sparkles,
  Layers
} from "/sentinel-shield/vendor/lucide-react.js";
import { emWaveResonanceEngine } from "/sentinel-shield/src/utils/emWaveResonanceEngine.mjs";
export const ComprehensiveWaveEnergyReport = ({
  onNotify
}) => {
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);
  const [activeSection, setActiveSection] = useState("ALL");
  const reportMarkdown = emWaveResonanceEngine.generateComprehensiveEnergyHyperbolizationReportMarkdown();
  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(reportMarkdown);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2500);
    if (onNotify) onNotify("📋 Skopiowano kompletny raport naukowy w formacie Markdown do schowka");
  };
  const handleDownloadMarkdown = () => {
    const blob = new Blob([reportMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `RAPORT_NAUKOWY_FALE_EM_HIPERBOLIZACJA_ENERGII_MOZDZEK_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (onNotify) onNotify("📥 Pobrano plik raportu naukowego (.md)");
  };
  const handleDownloadJsonData = () => {
    const jsonStr = emWaveResonanceEngine.generateWaveTelemetryJsonString();
    const blob = new Blob([jsonStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TELEMETRIA_FAL_EM_I_REZONANSU_${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (onNotify) onNotify("📥 Pobrano surowe dane telemetryczne fal EM (.json)");
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "w-full space-y-6 text-white font-mono", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-cyan-500/40 p-5 sm:p-6 shadow-2xl space-y-4", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-zinc-800", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-3.5", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-950 via-teal-950 to-zinc-950 border-2 border-cyan-400 flex items-center justify-center shadow-lg shadow-cyan-500/20 shrink-0", children: /* @__PURE__ */ jsxDEV(FileText, { className: "w-6 h-6 text-cyan-300" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 61,
            columnNumber: 15
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 60,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
              /* @__PURE__ */ jsxDEV("h2", { className: "text-base sm:text-lg font-black tracking-tight text-white uppercase flex items-center gap-2", children: /* @__PURE__ */ jsxDEV("span", { children: "OBSZERNY RAPORT BADAWCZY: FALE EM, HIPERBOLIZACJA ENERGII & MÓŻDŻEK" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 66,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 65,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "px-2.5 py-0.5 rounded-full text-[10px] font-black border bg-cyan-950/80 border-cyan-400 text-cyan-300", children: "PEŁNA EKSPERTYZA NAUKOWA" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 68,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 64,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-xs text-zinc-400 mt-0.5", children: "Równania dyspersji hiperbolicznej, tensor przenikalności $\\hat\\epsilon$, wektor Poyntinga, strefy Fresnela i wpływ rezonansu na komórki Purkinjego." }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 72,
              columnNumber: 15
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 63,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 59,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleCopyMarkdown,
              className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-200 text-xs font-bold flex items-center gap-2 cursor-pointer transition-all shadow-md",
              children: [
                copiedMarkdown ? /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 84,
                  columnNumber: 33
                }, this) : /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5 text-cyan-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 84,
                  columnNumber: 86
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: copiedMarkdown ? "Skopiowano!" : "Kopiuj Markdown" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 85,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 80,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadMarkdown,
              className: "px-3.5 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-400 text-cyan-200 text-xs font-bold flex items-center gap-2 cursor-pointer transition-all shadow-lg",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 92,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Raport (.md)" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 93,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 88,
              columnNumber: 13
            },
            this
          ),
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              onClick: handleDownloadJsonData,
              className: "px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 text-xs font-bold flex items-center gap-2 cursor-pointer transition-all",
              children: [
                /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5 text-indigo-400" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 100,
                  columnNumber: 15
                }, this),
                /* @__PURE__ */ jsxDEV("span", { children: "Dane JSON" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 101,
                  columnNumber: 15
                }, this)
              ]
            },
            void 0,
            true,
            {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 96,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 79,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
        lineNumber: 58,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 flex-wrap text-xs pt-1", children: [
        { id: "ALL", label: "📖 Kompletny Raport (Wszystkie Sekcje)" },
        { id: "EM_WAVES", label: "🌊 1. Pomiary Fal EM & Wektor Poyntinga" },
        { id: "HYPERBOLIZATION", label: "🔥 2. Zjawisko Hiperbolizacji Energii" },
        { id: "CEREBELLUM", label: "🧠 3. Wpływ na Móżdżek & Samopoczucie" },
        { id: "DIMENSIONS", label: "📐 4. Wymiary Przestrzenne & Wtyczka" }
      ].map((tab) => /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: () => setActiveSection(tab.id),
          className: `px-3 py-1.5 rounded-xl border transition-all cursor-pointer ${activeSection === tab.id ? "bg-cyan-950 text-cyan-200 border-cyan-400 font-bold shadow-md shadow-cyan-950" : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-zinc-200"}`,
          children: tab.label
        },
        tab.id,
        false,
        {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 115,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
        lineNumber: 107,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
      lineNumber: 57,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "rounded-3xl bg-zinc-950/95 border-2 border-zinc-800 p-6 sm:p-8 space-y-8 shadow-2xl leading-relaxed text-sm", children: [
      (activeSection === "ALL" || activeSection === "EM_WAVES") && /* @__PURE__ */ jsxDEV("section", { className: "space-y-4 border-b border-zinc-800/80 pb-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 text-cyan-300 border-b border-cyan-500/20 pb-2", children: [
          /* @__PURE__ */ jsxDEV(Waves, { className: "w-5 h-5 text-cyan-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 137,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black uppercase tracking-wide", children: "1. KLASYFIKACJA GENEROWANYCH FAL ELEKTROMAGNETYCZNYCH & WEKTOR POYNTINGA" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 138,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 136,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 text-xs sm:text-sm", children: "Współczesne cyfrowe systemy komputerowe operują w szerokim spektrum częstotliwości elektromagnetycznych — od skrajnie niskich częstotliwości sieciowych i tętnień przetwornic impulsowych (ELF: 0.1 Hz – 300 Hz) po mikrofale magistrali różnicowych (UHF/SHF: 16 GHz dla PCIe Gen5 32 GT/s)." }, void 0, false, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 143,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "overflow-x-auto rounded-2xl border border-zinc-800 bg-zinc-900/60 p-1", children: /* @__PURE__ */ jsxDEV("table", { className: "w-full text-left text-xs", children: [
          /* @__PURE__ */ jsxDEV("thead", { className: "bg-zinc-900 text-zinc-400 uppercase text-[10px] border-b border-zinc-800", children: /* @__PURE__ */ jsxDEV("tr", { children: [
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Identyfikator Pasma" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 152,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Źródło Fizyczne" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 153,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Częstotliwość Nośna" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 154,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Pole E [V/m]" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 155,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Indukcja B [µT]" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 156,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Gęstość Mocy S [mW/m²]" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 157,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("th", { className: "p-2.5", children: "Polaryzacja" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 158,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 151,
            columnNumber: 19
          }, this) }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 150,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("tbody", { className: "divide-y divide-zinc-800/60 text-zinc-300", children: [
            /* @__PURE__ */ jsxDEV("tr", { children: [
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold text-emerald-400", children: "ELF-Schumann" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 163,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "Rezonans Ziemia-Jonosfera" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 164,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold", children: "7.83 Hz" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 165,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.12 V/m" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 166,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.0032 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 167,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.038 mW/m²" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 168,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 text-cyan-300", children: "Kołowa Prawa" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 169,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 162,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("tr", { children: [
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold text-rose-400", children: "ELF-Mains50" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 172,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "Sieć energetyczna 230V / AC" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 173,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold", children: "50.0 Hz" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 174,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "7.42 V/m" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 175,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.4500 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 176,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "14.60 mW/m²" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 177,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 text-zinc-400", children: "Liniowa" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 178,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 171,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("tr", { children: [
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold text-amber-400", children: "ELF-PWM100" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 181,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "Podświetlenie matrycy & przetwornice SMPS" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 182,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold", children: "100.0 Hz" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 183,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "5.80 V/m" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 184,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.2800 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 185,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "8.95 mW/m²" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 186,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 text-zinc-400", children: "Liniowa" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 187,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 180,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("tr", { children: [
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold text-indigo-400", children: "MF-VRM800" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 190,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "Dławiki kluczujące zasilania procesora" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 191,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold", children: "800.0 kHz" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 192,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "4.85 V/m" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 193,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.8200 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 194,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "10.40 mW/m²" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 195,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 text-purple-300", children: "Eliptyczna" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 196,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 189,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("tr", { children: [
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold text-purple-400", children: "SHF-PCIe16G" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 199,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "Zegar magistrali PCIe 5.0 (32 GT/s)" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 200,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold", children: "16.0 GHz" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 201,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "3.20 V/m" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 202,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.0450 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 203,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "27.20 mW/m²" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 204,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 text-cyan-300", children: "Kołowa Lewa" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 205,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 198,
              columnNumber: 19
            }, this),
            /* @__PURE__ */ jsxDEV("tr", { children: [
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold text-rose-500", children: "Cavity-RF2.45" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 208,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "Wnęka rezonansowa obudowy / Wi-Fi" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 209,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 font-bold", children: "2.45 GHz" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 210,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "11.80 V/m" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 211,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "0.6200 µT" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 212,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5", children: "38.50 mW/m²" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 213,
                columnNumber: 21
              }, this),
              /* @__PURE__ */ jsxDEV("td", { className: "p-2.5 text-rose-300", children: "Chaotyczna" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 214,
                columnNumber: 21
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 207,
              columnNumber: 19
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 161,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 149,
          columnNumber: 15
        }, this) }, void 0, false, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 148,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2 text-xs", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 font-bold block uppercase", children: "Formuła Gęstości Strumienia Energii (Wektor Poyntinga):" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 221,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-200", children: "Wektor Poyntinga reprezentuje kierunkowy przepływ energii fali elektromagnetycznej w jednostce czasu przez jednostkową powierzchnię:" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 222,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-center font-bold text-cyan-300 text-sm", children: "S = E × H = (1 / μ₀) · (E × B)" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 225,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-400 text-[11px]", children: "W przypadku zbieżności fal w strefie bliskiej dochodzi do interferencji konstruktywnej (zjawiska nakładania fal), potęgując natężenie pola E do wartości prowokujących mikrowyładowania." }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 228,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 220,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
        lineNumber: 135,
        columnNumber: 11
      }, this),
      (activeSection === "ALL" || activeSection === "HYPERBOLIZATION") && /* @__PURE__ */ jsxDEV("section", { className: "space-y-4 border-b border-zinc-800/80 pb-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 text-amber-300 border-b border-amber-500/20 pb-2", children: [
          /* @__PURE__ */ jsxDEV(Zap, { className: "w-5 h-5 text-amber-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 239,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black uppercase tracking-wide", children: "2. ZJAWISKO HIPERBOLIZACJI ENERGII (ENERGY HYPERBOLIZATION PHENOMENON)" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 240,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 238,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "space-y-3 text-xs sm:text-sm text-zinc-300", children: [
          /* @__PURE__ */ jsxDEV("p", { children: [
            /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "Podstawa Fizyczna:" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 247,
              columnNumber: 17
            }, this),
            " Zjawisko hiperbolizacji energii zachodzi w silnie anizotropowych dielektrykach (np. wielowarstwowe laminaty FR4 płyt głównych z krzyżującymi się warstwami miedzi, kondensatory ceramiczne MLCC o wysokim współczynniku dielektrycznym). W takich układach tensor przenikalności elektrycznej posiada składowe o przeciwstawnych znakach w różnych osiach przestrzennych:"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 246,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center text-amber-300 font-bold", children: "ε_x = ε_y = ε_∥ > 0,  oraz  ε_z = ε_⊥ < 0" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 250,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("p", { children: [
            "W wyniku tej anizotropii, równanie izoczęstotliwościowe dla fal elektromagnetycznych przekształca się ze standardowej zamkniętej elipsoidy falowej w ",
            /* @__PURE__ */ jsxDEV("strong", { children: "otwartą hiperboloidę dwupowłokową" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 255,
              columnNumber: 166
            }, this),
            ":"
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 254,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-xl bg-zinc-900 border border-zinc-800 text-center text-cyan-300 font-bold", children: "(k_x² + k_y²) / ε_⊥ + k_z² / ε_∥ = (ω / c)²" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 258,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900 border border-amber-500/30 space-y-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-amber-400 font-bold block uppercase text-[11px]", children: "Brak Ograniczenia Falowego" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 264,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300", children: "Wektor falowy może dążyć do nieskończoności (k → ∞), co umożliwia skupianie fal o długościach sub-nanometrowych wewnątrz dielektryka." }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 265,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 263,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900 border border-rose-500/30 space-y-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-rose-400 font-bold block uppercase text-[11px]", children: "Osobliwości Gęstości Energii" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 271,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300", children: "Energia pola ulega gwałtownej koncentracji w punktach osobliwych, co generuje skokowe naprężenia Maxwella przekraczające próg przebicia dielektrycznego." }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 272,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 270,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "p-3.5 rounded-2xl bg-zinc-900 border border-emerald-500/30 space-y-1.5", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400 font-bold block uppercase text-[11px]", children: "Neutralizacja Przeciwfazą 180°" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 278,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300", children: "Wprowadzenie sygnału w przeciwfazie Δφ = 180° kasuje harmoniczną, zamyka hiperboloidę dyspersyjną i redukuje wskaźnik hiperbolizacji z 68% do poniżej 20%." }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 279,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 277,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 262,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 245,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
        lineNumber: 237,
        columnNumber: 11
      }, this),
      (activeSection === "ALL" || activeSection === "CEREBELLUM") && /* @__PURE__ */ jsxDEV("section", { className: "space-y-4 border-b border-zinc-800/80 pb-6", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 text-emerald-300 border-b border-emerald-500/20 pb-2", children: [
          /* @__PURE__ */ jsxDEV(Brain, { className: "w-5 h-5 text-emerald-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 292,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black uppercase tracking-wide", children: "3. WPŁYW FAL NA MÓŻDŻEK I SAMOPOCZUCIE (SPEKTROGRAM NEURO-KOHERENCJI)" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 293,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 291,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 text-xs sm:text-sm", children: "Móżdżek (*cerebellum*) mieści ponad 50% wszystkich neuronów mózgowia. Komórki Purkinjego móżdżku charakteryzują się ścisłą organizacją przestrzenną dendrytów, co czyni je niezwykle czułymi biologicznymi odbiornikami interferencji fazowej fal elektromagnetycznych." }, void 0, false, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 298,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-emerald-300 font-bold text-sm", children: [
              /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 306,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pasma Pozytywne (Wspierające Dobrostan i Równowagę):" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 307,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 305,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("ul", { className: "space-y-2 text-zinc-300", children: [
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "7.83 Hz (Rezonans Schumanna, +96 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 311,
                  columnNumber: 21
                }, this),
                " Zgodność z rezonansem wnęki Ziemia-jonosfera. Wycisza układ współczulny, stabilizuje komórki Purkinjego i odruch przedsionkowy."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 310,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "10.0 Hz (Fale Alfa, +92 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 314,
                  columnNumber: 21
                }, this),
                " Stan relaksu i skupienia (*flow*), wygaszenie chronicznego napięcia mięśni potylicznych i karku."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 313,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "12.0 - 15.0 Hz (Rytm Sensomotoryczny SMR, +89 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 317,
                  columnNumber: 21
                }, this),
                " Zwiększa opanowanie motoryczne, redukuje tiki nerwowe i mikromioklonie."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 316,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "40.0 Hz (Rezonans Gamma, +78 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 320,
                  columnNumber: 21
                }, this),
                " Synchronizacja procesów poznawczych i percepcji."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 319,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 309,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 304,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-4 rounded-2xl bg-rose-950/40 border border-rose-500/40 space-y-3", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 text-rose-300 font-bold text-sm", children: [
              /* @__PURE__ */ jsxDEV(Shield, { className: "w-4 h-4 text-rose-400" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 328,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pasma Szkodliwe (Dysfunkcyjne i Stresogenne):" }, void 0, false, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 329,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 327,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("ul", { className: "space-y-2 text-zinc-300", children: [
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "100 / 120 Hz (Tętnienia PWM Zasilaczy & Monitorów, -92 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 333,
                  columnNumber: 21
                }, this),
                " Najbardziej niszczące pasmo dla móżdżku. Zakłóca odruch przedsionkowo-oczny (VOR), wywołując mdłości, zawroty głowy i przemęczenie oczu."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 332,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "50 / 60 Hz (Harmoniczne Sieci Energetycznej, -76 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 336,
                  columnNumber: 21
                }, this),
                " Podprogowa indukcja mikroprądów w mielinie neuronów, utrzymująca organizm w mikrostresie."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 335,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "16.7 Hz (Prądy Trakcyjne, -62 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 339,
                  columnNumber: 21
                }, this),
                " Subharmoniczne wibracje nerwów obwodowych."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 338,
                columnNumber: 19
              }, this),
              /* @__PURE__ */ jsxDEV("li", { children: [
                /* @__PURE__ */ jsxDEV("strong", { className: "text-white", children: "2.45 - 5.8 GHz (Impulsowe Mikrofale RF bez Ekranu, -84 pkt):" }, void 0, false, {
                  fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                  lineNumber: 342,
                  columnNumber: 21
                }, this),
                " Stres oksydacyjny neuronów w strefie bliskiej."
              ] }, void 0, true, {
                fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
                lineNumber: 341,
                columnNumber: 19
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 331,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 326,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 302,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
        lineNumber: 290,
        columnNumber: 11
      }, this),
      (activeSection === "ALL" || activeSection === "DIMENSIONS") && /* @__PURE__ */ jsxDEV("section", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2.5 text-indigo-300 border-b border-indigo-500/20 pb-2", children: [
          /* @__PURE__ */ jsxDEV(Layers, { className: "w-5 h-5 text-indigo-400" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 354,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-base font-black uppercase tracking-wide", children: "4. ANALIZA WYMIARÓW PRZESTRZENNYCH & INTEGRACJA Z DASHBOARDEM" }, void 0, false, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 355,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 353,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-300 text-xs sm:text-sm", children: "Wtyczka `DashboardDimensionPlugin` realizuje dynamiczne odwzorowanie fizycznych wymiarów płyty i obudowy na wielkości falowe:" }, void 0, false, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 360,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900 border border-zinc-800", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Strefa Bliska Fresnela:" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 366,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-amber-300 font-bold text-sm mt-1 block", children: "r < λ / 2π" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 367,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-400 text-[11px] mt-1", children: "Reaktywne pole indukcyjne dominujące w promieniu kilkunastu centymetrów od złączy PCIe i VRM." }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 368,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 365,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900 border border-zinc-800", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Strefa Daleka Fraunhofera:" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 372,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-indigo-300 font-bold text-sm mt-1 block", children: "d > 2D² / λ" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 373,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-400 text-[11px] mt-1", children: "Strefa fal poprzecznych promieniujących w otoczenie stanowiska laboratoryjnego." }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 374,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 371,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("div", { className: "p-3 rounded-2xl bg-zinc-900 border border-zinc-800", children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-zinc-400 block uppercase font-bold text-[10px]", children: "Tensor Naprężeń Maxwella:" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 378,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("span", { className: "text-purple-300 font-bold text-sm mt-1 block", children: "T_ij = ε(E_i E_j - 0.5 δ_ij E²)" }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 379,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "text-zinc-400 text-[11px] mt-1", children: "Naprężenia elektromechaniczne wywierane na dielektryk laminatu i dławiki cewek." }, void 0, false, {
              fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
              lineNumber: 380,
              columnNumber: 17
            }, this)
          ] }, void 0, true, {
            fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
            lineNumber: 377,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
          lineNumber: 364,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
        lineNumber: 352,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
      lineNumber: 131,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/ComprehensiveWaveEnergyReport.tsx",
    lineNumber: 55,
    columnNumber: 5
  }, this);
};

