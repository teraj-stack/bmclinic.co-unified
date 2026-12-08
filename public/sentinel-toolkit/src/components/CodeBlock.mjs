import __vite__cjsImport0_react_jsxDevRuntime from "/sentinel-toolkit/vendor/react_jsx-dev-runtime.js"; const Fragment = __vite__cjsImport0_react_jsxDevRuntime["Fragment"]; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import __vite__cjsImport1_react from "/sentinel-toolkit/vendor/react.js"; const useState = __vite__cjsImport1_react["useState"];
import { Check, Copy, Download } from "/sentinel-toolkit/vendor/lucide-react.js";
export const CodeBlock = ({
  code,
  language = "python",
  filename = "flutter_overlay_killer.py",
  title
}) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  };
  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/x-python;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950/90 shadow-2xl backdrop-blur-md", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex space-x-1.5", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-3 h-3 rounded-full bg-red-500/80 inline-block" }, void 0, false, {
            fileName: "/app/applet/src/components/CodeBlock.tsx",
            lineNumber: 42,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "w-3 h-3 rounded-full bg-amber-500/80 inline-block" }, void 0, false, {
            fileName: "/app/applet/src/components/CodeBlock.tsx",
            lineNumber: 43,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV("span", { className: "w-3 h-3 rounded-full bg-emerald-500/80 inline-block" }, void 0, false, {
            fileName: "/app/applet/src/components/CodeBlock.tsx",
            lineNumber: 44,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "/app/applet/src/components/CodeBlock.tsx",
          lineNumber: 41,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("span", { className: "text-xs font-mono text-slate-400 pl-2", children: filename || (title ? title : `${language} script`) }, void 0, false, {
          fileName: "/app/applet/src/components/CodeBlock.tsx",
          lineNumber: 46,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CodeBlock.tsx",
        lineNumber: 40,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "flex items-center space-x-2", children: [
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleCopy,
            className: "flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700/80 rounded-md transition-colors",
            title: "Kopiuj kod do schowka",
            children: copied ? /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(Check, { className: "w-3.5 h-3.5 text-emerald-400" }, void 0, false, {
                fileName: "/app/applet/src/components/CodeBlock.tsx",
                lineNumber: 59,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { className: "text-emerald-400", children: "Skopiowano!" }, void 0, false, {
                fileName: "/app/applet/src/components/CodeBlock.tsx",
                lineNumber: 60,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CodeBlock.tsx",
              lineNumber: 58,
              columnNumber: 15
            }, this) : /* @__PURE__ */ jsxDEV(Fragment, { children: [
              /* @__PURE__ */ jsxDEV(Copy, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/CodeBlock.tsx",
                lineNumber: 64,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Kopiuj" }, void 0, false, {
                fileName: "/app/applet/src/components/CodeBlock.tsx",
                lineNumber: 65,
                columnNumber: 17
              }, this)
            ] }, void 0, true, {
              fileName: "/app/applet/src/components/CodeBlock.tsx",
              lineNumber: 63,
              columnNumber: 15
            }, this)
          },
          void 0,
          false,
          {
            fileName: "/app/applet/src/components/CodeBlock.tsx",
            lineNumber: 52,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV(
          "button",
          {
            onClick: handleDownload,
            className: "flex items-center space-x-1 px-2.5 py-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 bg-emerald-950/50 hover:bg-emerald-900/60 border border-emerald-700/40 rounded-md transition-colors",
            title: "Pobierz jako plik .py",
            children: [
              /* @__PURE__ */ jsxDEV(Download, { className: "w-3.5 h-3.5" }, void 0, false, {
                fileName: "/app/applet/src/components/CodeBlock.tsx",
                lineNumber: 75,
                columnNumber: 13
              }, this),
              /* @__PURE__ */ jsxDEV("span", { children: "Pobierz .py" }, void 0, false, {
                fileName: "/app/applet/src/components/CodeBlock.tsx",
                lineNumber: 76,
                columnNumber: 13
              }, this)
            ]
          },
          void 0,
          true,
          {
            fileName: "/app/applet/src/components/CodeBlock.tsx",
            lineNumber: 70,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "/app/applet/src/components/CodeBlock.tsx",
        lineNumber: 51,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/components/CodeBlock.tsx",
      lineNumber: 39,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "p-4 overflow-x-auto max-h-[500px] overflow-y-auto text-xs sm:text-sm font-mono text-slate-200 leading-relaxed scrollbar-thin scrollbar-thumb-slate-700", children: /* @__PURE__ */ jsxDEV("pre", { className: "whitespace-pre", children: /* @__PURE__ */ jsxDEV("code", { children: code }, void 0, false, {
      fileName: "/app/applet/src/components/CodeBlock.tsx",
      lineNumber: 83,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/CodeBlock.tsx",
      lineNumber: 82,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/components/CodeBlock.tsx",
      lineNumber: 81,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/components/CodeBlock.tsx",
    lineNumber: 38,
    columnNumber: 5
  }, this);
};

