interface ErrorPageOptions {
  errorId?: string;
  stage?: string;
  message?: string;
  stack?: string;
  requestPath?: string;
  timestamp?: string;
  /** When true, suppress all detail rows in the rendered page — only the errorId is shown. */
  safeMode?: boolean;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderErrorPage(options: ErrorPageOptions = {}): string {
  const { errorId, stage, message, stack, requestPath, timestamp, safeMode } = options;
  const hasDetails = !safeMode && Boolean(errorId || message || stack || stage || requestPath);

  const rows: string[] = [];
  if (!safeMode) {
    if (errorId) rows.push(`<div class="row"><span class="k">Error ID</span><span class="v"><code class="eid">${escapeHtml(errorId)}</code></span></div>`);
    if (stage) rows.push(`<div class="row"><span class="k">Etap</span><span class="v">${escapeHtml(stage)}</span></div>`);
    if (requestPath) rows.push(`<div class="row"><span class="k">Ścieżka</span><span class="v">${escapeHtml(requestPath)}</span></div>`);
    if (timestamp) rows.push(`<div class="row"><span class="k">Czas</span><span class="v">${escapeHtml(timestamp)}</span></div>`);
    if (message) rows.push(`<div class="row"><span class="k">Wiadomość</span><span class="v">${escapeHtml(message)}</span></div>`);
  }

  const stackBlock = !safeMode && stack
    ? `<details open><summary>Stos wywołań</summary><pre>${escapeHtml(stack)}</pre></details>`
    : "";

  const detailsSection = safeMode
    ? `<section id="szczegoly" class="details">
         <h2>Szczegóły błędu SSR</h2>
         <p class="hint">Tryb bezpiecznego logowania jest włączony — szczegóły błędu nie są wysyłane do przeglądarki. Podaj identyfikator <code>${errorId ? escapeHtml(errorId) : "—"}</code> obsłudze, żeby odnaleźć incydent w logach serwera.</p>
       </section>`
    : hasDetails
    ? `<section id="szczegoly" class="details">
         <h2>Szczegóły błędu SSR</h2>
         <div class="rows">${rows.join("")}</div>
         ${stackBlock}
         <p class="hint">Pełny payload jest też w konsoli przeglądarki i logach serwera (prefix <code>[SSR ERROR]</code>).</p>
       </section>`
    : `<section id="szczegoly" class="details">
         <h2>Szczegóły błędu SSR</h2>
         <p class="hint">Brak dodatkowych informacji — sprawdź konsolę przeglądarki i logi serwera (prefix <code>[SSR ERROR]</code>).</p>
       </section>`;

  return `<!doctype html>
<html lang="pl">
  <head>
    <meta charset="utf-8" />
    <title>Coś poszło nie tak</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #0b0b0d; color: #e5e7eb; margin: 0; padding: 2rem 1.25rem; min-height: 100vh; }
      .wrap { max-width: 42rem; margin: 0 auto; }
      .hero { text-align: center; padding: 2rem 0 1.5rem; border-bottom: 1px solid #1f1f23; }
      h1 { font-size: 1.5rem; margin: 0 0 0.5rem; color: #fafafa; }
      h2 { font-size: 0.85rem; margin: 0 0 1rem; color: #fafafa; letter-spacing: 0.12em; text-transform: uppercase; font-weight: 600; }
      p { color: #9ca3af; margin: 0 0 1rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-top: 1.25rem; }
      a, button { padding: 0.55rem 1.1rem; border-radius: 0.5rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; display: inline-block; }
      .primary { background: #d4af6a; color: #111; font-weight: 600; }
      .primary:hover { opacity: 0.9; }
      .secondary { background: transparent; color: #e5e7eb; border-color: #2a2a2f; }
      .secondary:hover { border-color: #d4af6a; color: #d4af6a; }
      .ghost { background: transparent; color: #9ca3af; border: 0; padding: 0.4rem 0.75rem; font-size: 0.85rem; text-decoration: underline; text-decoration-color: #3f3f46; text-underline-offset: 4px; }
      .ghost:hover { color: #d4af6a; text-decoration-color: #d4af6a; }
      .details { margin-top: 2rem; padding: 1.25rem; border: 1px solid #1f1f23; border-radius: 0.75rem; background: #101013; scroll-margin-top: 1rem; }
      .rows { display: grid; gap: 0.5rem; margin-bottom: 1rem; }
      .row { display: grid; grid-template-columns: 7rem 1fr; gap: 0.75rem; font-size: 0.85rem; }
      .k { color: #6b7280; text-transform: uppercase; letter-spacing: 0.06em; font-size: 0.7rem; padding-top: 0.15rem; }
      .v { color: #e5e7eb; word-break: break-word; }
      details { margin-top: 0.5rem; }
      summary { cursor: pointer; color: #d4af6a; font-size: 0.85rem; margin-bottom: 0.5rem; }
      pre { background: #050507; color: #cbd5e1; padding: 0.85rem; border-radius: 0.5rem; overflow: auto; font-size: 0.75rem; line-height: 1.5; max-height: 22rem; margin: 0; border: 1px solid #1f1f23; }
      code { background: #1a1a1f; padding: 0.1rem 0.35rem; border-radius: 0.25rem; font-size: 0.8rem; }
      .eid { color: #d4af6a; font-weight: 600; letter-spacing: 0.04em; }
      .hint { color: #6b7280; font-size: 0.8rem; margin: 0.75rem 0 0; }
      .eid-hero { display: inline-flex; align-items: center; gap: 0.5rem; margin-top: 0.75rem; padding: 0.35rem 0.75rem; border: 1px solid #2a2a2f; border-radius: 999px; background: #101013; font-size: 0.78rem; color: #9ca3af; }
      .eid-hero code { background: transparent; padding: 0; color: #d4af6a; font-weight: 600; letter-spacing: 0.04em; }
      .copy { background: transparent; border: 1px solid #2a2a2f; color: #9ca3af; padding: 0.15rem 0.5rem; border-radius: 0.35rem; font-size: 0.7rem; cursor: pointer; }
      .copy:hover { border-color: #d4af6a; color: #d4af6a; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <div class="hero">
        <h1>Coś poszło nie tak</h1>
        <p>Nie udało się wyrenderować strony na serwerze. Możesz spróbować ponownie albo wrócić do strony głównej.</p>
        ${errorId ? `<div class="eid-hero">Identyfikator błędu: <code id="eid">${escapeHtml(errorId)}</code><button class="copy" type="button" onclick="navigator.clipboard&amp;&amp;navigator.clipboard.writeText(document.getElementById('eid').textContent);this.textContent='Skopiowano';setTimeout(()=>this.textContent='Kopiuj',1500)">Kopiuj</button></div>` : ""}
        <div class="actions">
          <button class="primary" onclick="location.reload()">Spróbuj ponownie</button>
          <a class="secondary" href="/">Wróć do strony głównej</a>
        </div>
        <div style="margin-top: 0.5rem; display: flex; gap: 0.75rem; justify-content: center; flex-wrap: wrap;">
          <a class="ghost" href="#szczegoly">Zobacz szczegóły błędu ↓</a>
          ${!safeMode && errorId ? `<a class="ghost" href="/error?errorId=${encodeURIComponent(errorId)}${stage ? `&amp;stage=${encodeURIComponent(stage)}` : ""}${requestPath ? `&amp;path=${encodeURIComponent(requestPath)}` : ""}${timestamp ? `&amp;timestamp=${encodeURIComponent(timestamp)}` : ""}${message ? `&amp;message=${encodeURIComponent(message.slice(0, 300))}` : ""}#szczegoly">Otwórz w widoku diagnostycznym →</a>` : ""}
          ${safeMode && errorId ? `<a class="ghost" href="/error?errorId=${encodeURIComponent(errorId)}#szczegoly">Otwórz w widoku diagnostycznym →</a>` : ""}
        </div>
      </div>
      ${detailsSection}
    </div>
  </body>
</html>`;
}
