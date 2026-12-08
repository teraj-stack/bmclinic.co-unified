import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { Sparkles, Send, Bot, User, Loader2, Code, Download } from "/sentinel-toolkit/vendor/lucide-react.js";
import { downloadFullOfflineBundle } from "/sentinel-toolkit/src/utils/offlinePackageExporter.mjs";
const PRESET_PROMPTS = [
  "Jak trwale unieruchomić złośliwy program, który blokuje wyskakujące okna i restartuje się po taskkill?",
  "Jak działa zamrażanie wątków w pamięci RAM (NtSuspendProcess) w porównaniu do zwykłego zabijania procesu?",
  "Jak uruchomić pełny pakiet obronny w 100% offline bez połączenia z internetem i bez pip?",
  "Jak odebrać uprawnienia do pliku wykonywalnego przez icacls i dodać blokadę IFEO w rejestrze Windows?"
];
export const AIAssistant = ({ selectedOS }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Witaj! Jestem asystentem inżynierii bezpieczeństwa systemowego i Pythona. 
Mogę pomóc Ci w:
1. Trwałym unieruchamianiu procesów w pamięci RAM (NtSuspendProcess / proc.suspend()).
2. Kwarantannie binarnej (blokada uprawnień icacls / zmiana nazwy / wpisy IFEO w Rejestrze).
3. Napisaniu spersonalizowanego skryptu w Pythonie działającego w 100% OFFLINE bez dostępu do sieci.
4. Przeanalizowaniu kodu źródłowego w Dart/Flutter lub logów systemowych.

Wpisz swoje pytanie lub wklej kod poniżej!`,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    }
  ]);
  const [promptInput, setPromptInput] = useState("");
  const [flutterCodeInput, setFlutterCodeInput] = useState("");
  const [showCodeInput, setShowCodeInput] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleSendMessage = async (customPrompt) => {
    const textToSend = customPrompt || promptInput;
    if (!textToSend.trim() && !flutterCodeInput.trim()) return;
    const userMessage = {
      role: "user",
      content: flutterCodeInput.trim() ? `${textToSend}

[Wklejony kod / logi]:
\`\`\`dart
${flutterCodeInput}
\`\`\`` : textToSend,
      timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
    };
    setMessages((prev) => [...prev, userMessage]);
    setPromptInput("");
    setIsLoading(true);
    try {
      const res = await fetch("/api/ai-assist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          flutterCode: flutterCodeInput,
          osTarget: selectedOS
        })
      });
      const data = await res.json();
      const replyText = data.text || data.error || "Otrzymano odpowiedź z asystenta.";
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: replyText,
          timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
        }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Wskazówka offline: Złośliwe programy blokujące wyskakujące okna i pulpit możesz natychmiast zamrozić skryptem '2_quarantine_anti_respawn.py' lub awaryjnym plikiem '1_URUCHOM_RATUNEK_AWARYJNY.bat'. Wszystkie skrypty w aplikacji są w 100% gotowe do pobrania i pracy offline bez połączenia z internetem.`,
          timestamp: (/* @__PURE__ */ new Date()).toLocaleTimeString()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-purple-950/80 via-slate-900 to-indigo-950/80 border border-purple-900/40 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-purple-400 text-xs uppercase font-bold tracking-wider mb-1", children: [
          /* @__PURE__ */ jsxDEV(Sparkles, { className: "w-4 h-4" }, void 0, false, {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 103,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "AI Script Engineer & Forensic Defense" }, void 0, false, {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 104,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 102,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("h2", { className: "text-xl sm:text-2xl font-bold text-white", children: "Zapytaj Asystenta AI o Unieruchomienie i Kwarantannę Złośliwych Procesów" }, void 0, false, {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 106,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("p", { className: "text-sm text-slate-300 mt-1 max-w-2xl", children: "Skonsultuj zachowania procesów, dowiedz się jak zablokować ich autostart (IFEO) i jak zamrozić wątki w pamięci RAM." }, void 0, false, {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 109,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AIAssistant.tsx",
        lineNumber: 101,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          onClick: downloadFullOfflineBundle,
          className: "flex items-center gap-1.5 px-3 py-2 bg-purple-700 hover:bg-purple-600 text-white rounded-lg text-xs font-semibold shadow-lg transition-all",
          children: [
            /* @__PURE__ */ jsxDEV(Download, { className: "w-4 h-4" }, void 0, false, {
              fileName: "/app/applet/src/components/AIAssistant.tsx",
              lineNumber: 118,
              columnNumber: 11
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: "Pobierz Pakiet Offline" }, void 0, false, {
              fileName: "/app/applet/src/components/AIAssistant.tsx",
              lineNumber: 119,
              columnNumber: 11
            }, this)
          ]
        },
        void 0,
        true,
        {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 114,
          columnNumber: 9
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AIAssistant.tsx",
      lineNumber: 100,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "flex flex-wrap gap-2", children: PRESET_PROMPTS.map((preset, idx) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        onClick: () => handleSendMessage(preset),
        className: "text-xs bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-800 transition-all text-left",
        children: [
          "💡 ",
          preset
        ]
      },
      idx,
      true,
      {
        fileName: "/app/applet/src/components/AIAssistant.tsx",
        lineNumber: 126,
        columnNumber: 11
      },
      this
    )) }, void 0, false, {
      fileName: "/app/applet/src/components/AIAssistant.tsx",
      lineNumber: 124,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-950 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-4 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800", children: [
      messages.map((msg, idx) => {
        const isAssistant = msg.role === "assistant";
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `flex items-start space-x-3 ${isAssistant ? "justify-start" : "justify-end"}`,
            children: [
              isAssistant && /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white flex-shrink-0 shadow-md shadow-purple-600/30", children: /* @__PURE__ */ jsxDEV(Bot, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 147,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 146,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV(
                "div",
                {
                  className: `max-w-2xl rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${isAssistant ? "bg-slate-900/90 border border-slate-800 text-slate-200" : "bg-purple-600 text-white shadow-md shadow-purple-600/20"}`,
                  children: [
                    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between pb-1 mb-2 border-b border-slate-800/60 text-[10px] text-slate-400 font-mono", children: [
                      /* @__PURE__ */ jsxDEV("span", { children: isAssistant ? "Ekspert Bezpieczeństwa (Python & OS Internals)" : "Twoje zapytanie" }, void 0, false, {
                        fileName: "/app/applet/src/components/AIAssistant.tsx",
                        lineNumber: 159,
                        columnNumber: 19
                      }, this),
                      /* @__PURE__ */ jsxDEV("span", { children: msg.timestamp }, void 0, false, {
                        fileName: "/app/applet/src/components/AIAssistant.tsx",
                        lineNumber: 160,
                        columnNumber: 19
                      }, this)
                    ] }, void 0, true, {
                      fileName: "/app/applet/src/components/AIAssistant.tsx",
                      lineNumber: 158,
                      columnNumber: 17
                    }, this),
                    /* @__PURE__ */ jsxDEV("div", { className: "whitespace-pre-wrap", children: msg.content }, void 0, false, {
                      fileName: "/app/applet/src/components/AIAssistant.tsx",
                      lineNumber: 162,
                      columnNumber: 17
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "/app/applet/src/components/AIAssistant.tsx",
                  lineNumber: 151,
                  columnNumber: 15
                },
                this
              ),
              !isAssistant && /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0 border border-slate-700", children: /* @__PURE__ */ jsxDEV(User, { className: "w-4 h-4" }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 167,
                columnNumber: 19
              }, this) }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 166,
                columnNumber: 17
              }, this)
            ]
          },
          idx,
          true,
          {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 141,
            columnNumber: 13
          },
          this
        );
      }),
      isLoading && /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2 text-slate-400 text-xs py-2", children: [
        /* @__PURE__ */ jsxDEV(Loader2, { className: "w-4 h-4 animate-spin text-purple-400" }, void 0, false, {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 176,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("span", { children: "Generowanie analizy i kodu defensywnego..." }, void 0, false, {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 177,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AIAssistant.tsx",
        lineNumber: 175,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AIAssistant.tsx",
      lineNumber: 137,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3", children: [
      showCodeInput && /* @__PURE__ */ jsxDEV("div", { className: "space-y-1", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "text-xs font-semibold text-slate-300 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsxDEV(Code, { className: "w-3.5 h-3.5 text-purple-400" }, void 0, false, {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 187,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: "Wklej kod źródłowy Dart/Flutter lub logi procesu:" }, void 0, false, {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 188,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/AIAssistant.tsx",
          lineNumber: 186,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV(
          "textarea",
          {
            value: flutterCodeInput,
            onChange: (e) => setFlutterCodeInput(e.target.value),
            placeholder: "np. void main() { windowManager.setAlwaysOnTop(true); ... }",
            rows: 4,
            className: "w-full bg-slate-950 text-slate-200 border border-slate-700 rounded-xl p-3 text-xs font-mono focus:outline-none focus:border-purple-500"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 190,
            columnNumber: 13
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AIAssistant.tsx",
        lineNumber: 185,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => setShowCodeInput(!showCodeInput),
            className: `px-3 py-2 rounded-xl text-xs font-medium border transition-colors flex items-center gap-1.5 ${showCodeInput ? "bg-purple-950 text-purple-300 border-purple-800" : "bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white"}`,
            title: "Dodaj fragment kodu Dart/Flutter do analizy",
            children: [
              /* @__PURE__ */ jsxDEV(Code, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 210,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: showCodeInput ? "Ukryj pole kodu" : "+ Dołącz kod / logi" }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 211,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 201,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "input",
          {
            type: "text",
            value: promptInput,
            onChange: (e) => setPromptInput(e.target.value),
            onKeyDown: (e) => e.key === "Enter" && handleSendMessage(),
            placeholder: "Opisz problem ze złośliwym programem lub poproś o modyfikację skryptu...",
            className: "flex-1 bg-slate-950 text-slate-100 border border-slate-700 rounded-xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:border-purple-500"
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 214,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: () => handleSendMessage(),
            disabled: isLoading || !promptInput.trim() && !flutterCodeInput.trim(),
            className: "px-4 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 disabled:opacity-50 text-white rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-lg shadow-purple-600/30 transition-all",
            children: [
              /* @__PURE__ */ jsxDEV(Send, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 228,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Wyślij" }, void 0, false, {
                fileName: "/app/applet/src/components/AIAssistant.tsx",
                lineNumber: 229,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/AIAssistant.tsx",
            lineNumber: 223,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/AIAssistant.tsx",
        lineNumber: 200,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/AIAssistant.tsx",
      lineNumber: 183,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/AIAssistant.tsx",
    lineNumber: 98,
    columnNumber: 5
  }, this);
};

