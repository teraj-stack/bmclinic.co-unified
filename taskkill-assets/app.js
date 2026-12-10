(() => {
  const _urlParams = new URLSearchParams(window.location.search);
  const ACTIVE_MAP_ID = (_urlParams.get("map") || "bmclinic").trim() || "bmclinic";
  const ACTIVE_MAP_TITLE = (_urlParams.get("title") || "").trim();
  const MAP_SUFFIX = ACTIVE_MAP_ID === "bmclinic" ? "" : `_${ACTIVE_MAP_ID}`;
  const API_TASKS_URL = `/api/tasks?map=${encodeURIComponent(ACTIVE_MAP_ID)}`;
  const API_LAYOUT_URL = `/api/layout?map=${encodeURIComponent(ACTIVE_MAP_ID)}`;

  let TEAM_TUNNELS = {};
  if (location.protocol.startsWith("http") && location.hostname.endsWith(".trycloudflare.com")) {
    fetch("/taskkill/tunnels.json?ts=" + Date.now(), { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && typeof data === "object") {
          TEAM_TUNNELS = data;
          if (typeof render === "function") render({ preserveScroll: true, gentle: true });
        }
      })
      .catch(() => {});
  }

  function resolveTeamUrl(rawUrl) {
    const value = String(rawUrl || "").trim().replace(/[).,;]+$/, "");
    if (!value) return "";
    try {
      const parsed = new URL(value, window.location.origin);
      const isLoopback =
        parsed.hostname === "localhost" ||
        parsed.hostname === "127.0.0.1" ||
        parsed.hostname === "0.0.0.0";
      const isStaleTunnel =
        parsed.hostname.endsWith(".trycloudflare.com") &&
        !window.location.hostname.endsWith(".trycloudflare.com");
      const isSameBrandDomain =
        parsed.hostname === "bmclinic.co" ||
        parsed.hostname === "www.bmclinic.co" ||
        parsed.hostname === window.location.hostname;

      if (isLoopback || isStaleTunnel || isSameBrandDomain) {
        const portKey = parsed.port || (parsed.protocol === "https:" ? "443" : "80");
        const mappedTunnel = isLoopback && TEAM_TUNNELS[portKey];
        if (mappedTunnel && window.location.hostname.endsWith(".trycloudflare.com")) {
          const tUrl = new URL(mappedTunnel);
          parsed.protocol = tUrl.protocol;
          parsed.hostname = tUrl.hostname;
          parsed.port = tUrl.port || "";
          return parsed.toString();
        }

        // Map legacy standalone ports & broken/API-only paths to visual BM Clinic routes
        let pathname = parsed.pathname || "/";
        if (isLoopback && parsed.port === "3022" && (pathname === "/" || pathname === "")) {
          pathname = "/vault/";
        } else if (isLoopback && parsed.port === "3016" && (pathname === "/" || pathname === "")) {
          pathname = "/taskkill/";
        } else if (isLoopback && parsed.port === "3030" && (pathname === "/" || pathname === "")) {
          pathname = "/myskincode-ai/";
        } else if (pathname === "/o-nas" || pathname === "/o-nas/") {
          pathname = "/lekarze";
        } else if (
          pathname === "/api/holding/telemetry" ||
          pathname === "/api/github/status" ||
          pathname === "/api/gdrive-sync/status" ||
          pathname === "/api/system-readiness"
        ) {
          pathname = "/holding";
        } else if (pathname === "/api/voice-notes") {
          pathname = "/voice-builder";
        } else if (pathname === "/api/system/control-plane") {
          pathname = "/spatial-3d/";
        }

        const unified = new URL(window.location.origin);
        unified.pathname = pathname;
        unified.search = parsed.search;
        unified.hash = parsed.hash;
        return unified.toString();
      }
      return parsed.toString();
    } catch {
      return value;
    }
  }

  const STORAGE_KEY = `managing_work_offline_tasks_v2${MAP_SUFFIX}`;
  const THEME_KEY = "managing_work_offline_theme";
  const PROJECT_TITLE_KEY = `managing_work_project_title_v1${MAP_SUFFIX}`;
  const MINDMAP_POS_KEY = `managing_work_mindmap_pos_v2${MAP_SUFFIX}`;
  const MINDMAP_MEDIA_KEY = `managing_work_mindmap_media_v1${MAP_SUFFIX}`;
  const MINDMAP_BG_KEY = "managing_work_mindmap_bg_v1";
  const MINDMAP_CUSTOM_BG_KEY = "managing_work_mindmap_custom_bg_v1";

  const MINDMAP_EMOJIS = [
    "💖", "🩷", "❤️", "🌈", "🦋", "🌸", "☀️",
    "☁️", "⭐", "✨", "😊", "🎀", "👑", "🍀",
    "🧸", "🫧", "🏥", "🩺", "🧬", "💊", "🚀",
    "🎯", "💡", "🔥", "✅", "⚡", "⚠️", "📅",
    "🗺️", "🧩", "🛠️", "🎨", "📸", "🎬", "🔊",
    "💬", "📊", "📝", "🔒", "🌐", "📱", "🏆", "🎉",
  ];

  const MINDMAP_STICKERS = [
    { id: "mickey", label: "Myszka Miki", bg: "linear-gradient(135deg,#1e293b,#ef4444)", svg: `<svg viewBox="0 0 24 24" fill="#fff"><circle cx="6.5" cy="7" r="3.6"/><circle cx="17.5" cy="7" r="3.6"/><circle cx="12" cy="14" r="6"/></svg>` },
    { id: "heart", label: "Serduszko", bg: "linear-gradient(135deg,#fb7185,#ec4899)", svg: `<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.7-9.2-9.1C1.7 8.4 3.5 5 6.8 5c2 0 3.6 1.1 5.2 2.9C13.6 6.1 15.2 5 17.2 5c3.3 0 5.1 3.4 4 6.4-1.7 4.4-9.2 9.1-9.2 9.1Z"/></svg>` },
    { id: "smile", label: "Uśmiech", bg: "linear-gradient(135deg,#facc15,#fb923c)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1.2" fill="#fff"/><circle cx="15" cy="10" r="1.2" fill="#fff"/><path d="M8.5 14.5c1 1.6 2.2 2.3 3.5 2.3s2.5-.7 3.5-2.3"/></svg>` },
    { id: "star", label: "Gwiazdka", bg: "linear-gradient(135deg,#fde047,#f59e0b)", svg: `<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9Z"/></svg>` },
    { id: "rainbow", label: "Tęcza", bg: "linear-gradient(135deg,#38bdf8,#a855f7,#f472b6)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M3 17a9 9 0 0 1 18 0"/><path d="M6.5 17a5.5 5.5 0 0 1 11 0"/><path d="M10 17a2 2 0 0 1 4 0"/></svg>` },
    { id: "flower", label: "Kwiatek", bg: "linear-gradient(135deg,#f472b6,#fb7185)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="2.6" fill="#fff"/><circle cx="12" cy="6.2" r="2.4"/><circle cx="17.5" cy="10.2" r="2.4"/><circle cx="15.4" cy="16.6" r="2.4"/><circle cx="8.6" cy="16.6" r="2.4"/><circle cx="6.5" cy="10.2" r="2.4"/></svg>` },
    { id: "butterfly", label: "Motylek", bg: "linear-gradient(135deg,#c084fc,#38bdf8)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v11"/><path d="M12 10C9.5 6 4 6 4 10c0 2.5 2.5 3.5 5 3.5-2 1-3 2.5-2 4 1.2 1.8 4 1 5-1.5"/><path d="M12 10c2.5-4 8-4 8 0 0 2.5-2.5 3.5-5 3.5 2 1 3 2.5 2 4-1.2 1.8-4 1-5-1.5"/></svg>` },
    { id: "cloud", label: "Chmurka", bg: "linear-gradient(135deg,#7dd3fc,#60a5fa)", svg: `<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="M7 18h10a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 6.7 8.8 3.8 3.8 0 0 0 7 18Z"/></svg>` },
    { id: "crown", label: "Korona", bg: "linear-gradient(135deg,#fbbf24,#f43f5e)", svg: `<svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"><path d="m3 18 1.5-10 5 4.5L12 6l2.5 6.5 5-4.5L21 18Z"/></svg>` },
    { id: "clinic", label: "Klinika", bg: "linear-gradient(135deg,#0ea5e9,#2563eb)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/><rect x="3" y="3" width="18" height="18" rx="4"/></svg>` },
    { id: "target", label: "Cel / Priorytet", bg: "linear-gradient(135deg,#ef4444,#f97316)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="#fff"/></svg>` },
    { id: "idea", label: "Pomysł", bg: "linear-gradient(135deg,#f59e0b,#eab308)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.7.5 1.1 1.2 1.2 2.1h4.6c.1-.9.5-1.6 1.2-2.1A6 6 0 0 0 12 3Z"/></svg>` },
    { id: "done", label: "Gotowe", bg: "linear-gradient(135deg,#10b981,#22c55e)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>` },
    { id: "alert", label: "Uwaga", bg: "linear-gradient(135deg,#f43f5e,#e11d48)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.4 17.6A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-2.9L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg>` },
    { id: "design", label: "Design / UI", bg: "linear-gradient(135deg,#8b5cf6,#ec4899)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2.5-1 2.5-2.2 0-.6-.2-1.1-.6-1.5-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4-4-7.2-9-7.2Z"/><circle cx="7.5" cy="10.5" r="1" fill="#fff"/><circle cx="11" cy="7.5" r="1" fill="#fff"/><circle cx="15.5" cy="9" r="1" fill="#fff"/></svg>` },
    { id: "calendar", label: "Harmonogram", bg: "linear-gradient(135deg,#3b82f6,#6366f1)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>` },
    { id: "team", label: "Zespół", bg: "linear-gradient(135deg,#06b6d4,#0284c7)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.2 0 4 1.8 4 4"/></svg>` },
    { id: "camera", label: "3D / Foto", bg: "linear-gradient(135deg,#14b8a6,#0d9488)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z"/><circle cx="12" cy="13" r="3.5"/></svg>` },
    { id: "audio", label: "Dźwięk / UX", bg: "linear-gradient(135deg,#a855f7,#7c3aed)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>` },
    { id: "doc", label: "Mapa / Plan", bg: "linear-gradient(135deg,#64748b,#475569)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>` },
    { id: "rocket", label: "Wdrożenie", bg: "linear-gradient(135deg,#ec4899,#f97316)", svg: `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z"/></svg>` },
  ];

  const MINDMAP_PALETTE = [
    "#3b82f6",
    "#a855f7",
    "#10b981",
    "#f59e0b",
    "#ec4899",
    "#06b6d4",
    "#f97316",
    "#84cc16",
  ];

  const COLUMNS = [
    { key: "Todo", label: "Do zrobienia", css: "status-Todo", color: "#64748b" },
    { key: "In Progress", label: "W trakcie", css: "status-InProgress", color: "#3b82f6" },
    { key: "Paused", label: "Wstrzymane", css: "status-Paused", color: "#a855f7" },
    { key: "Done", label: "Gotowe", css: "status-Done", color: "#22c55e" },
  ];

  const BM_PATIENT_FLOW_AND_2H_SEED = [{"id": 901, "title": "🧭 SZLAK 1: Landing Pages (/lp/*) → Blog & Wiedza (/blog)", "body": "Główny szlak wejściowy z reklam Google Ads i SEO: pacjent z /lp/proktologia, /lp/flebologia, /lp/chirurgia-ogolna lub /lp/medycyna-estetyczna przechodzi po szczegóły zabiegu na /blog.", "status": "In Progress", "priority": "Krytyczny", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/lp", "flowDir": "out", "flowTrailOrder": 1, "estMinutes": 15}, {"id": 902, "title": "🧭 SZLAK 2: Blog & Wiedza (/blog) → Strefa Pacjenta & Gojenie (/strefa-pacjenta)", "body": "Logiczne przejście z artykułów edukacyjnych do Strefy Pacjenta: przygotowanie przed zabiegiem, protokół gojenia i dokumenty (bez nagłego skoku do cennika).", "status": "In Progress", "priority": "Krytyczny", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/strefa-pacjenta", "flowDir": "out", "flowTrailOrder": 2, "estMinutes": 15}, {"id": 903, "title": "🧭 SZLAK 3: Landing Pages (/lp/*) ⇄ Sklep CML & Koszyk (/sklep)", "body": "Dwukierunkowy szlak zakupowy: pacjenci zdecydowani na pakiet pooperacyjny lub konsultację przechodzą bezpośrednio między LP a /sklep i /sklep/koszyk.", "status": "In Progress", "priority": "Wysoki", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Janek", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/sklep", "flowDir": "both", "flowTrailOrder": 3, "estMinutes": 15}, {"id": 904, "title": "🧭 SZLAK 4: Sklep CML (/sklep) ⇄ Strefa Pacjenta (/strefa-pacjenta)", "body": "Powiązanie opieki pooperacyjnej z zestawami do akceleracji gojenia oraz poczekalnią Bioelektryczną (/bioelektryczna).", "status": "Todo", "priority": "Wysoki", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Wspólne", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/bioelektryczna", "flowDir": "both", "flowTrailOrder": 4, "estMinutes": 15}, {"id": 905, "title": "🧭 SZLAK 5: Strefa Pacjenta (/strefa-pacjenta) ⇄ Cennik 26 usług (/cennik)", "body": "Kluczowy punkt weryfikacji kosztów — wysokie ryzyko rezygnacji (drop-off), jeśli brakuje jasnego przycisku do rezerwacji lub e-wizyty.", "status": "In Progress", "priority": "Krytyczny", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/cennik", "flowDir": "both", "flowTrailOrder": 5, "weakSpot": true, "estMinutes": 20}, {"id": 906, "title": "🧭 SZLAK 6: Cennik (/cennik) → Rezerwacja & ZnanyLekarz (/rezerwacja)", "body": "Główny szlak konwersji: przejście z wyceny zabiegu do kalendarza wizyt stacjonarnych w BM Clinic (ul. Targowa 44, Warszawa).", "status": "In Progress", "priority": "Krytyczny", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/rezerwacja", "flowDir": "out", "flowTrailOrder": 6, "estMinutes": 20}, {"id": 907, "title": "🧭 SZLAK 7: Cennik & Strefa → E-Wizyty / Teleporada (/e-wizyty)", "body": "Alternatywna ścieżka dla pacjentów spoza Warszawy lub przed kwalifikacją zabiegową: formularz w spokojnej stylistyce Proktologii + wejście do poczekalni Bioelektrycznej.", "status": "In Progress", "priority": "Wysoki", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/e-wizyty", "flowDir": "out", "flowTrailOrder": 7, "estMinutes": 15}, {"id": 908, "title": "🧭 SZLAK 8: Poczekalnie Usług → Aplikacja Bioelektryczna (/bioelektryczna)", "body": "Dedykowana ścieżka relaksacji pacjenta dostępna wyłącznie w poczekalniach (Proktologia, Flebologia, Estetyka, Chirurgia, Strefa Pacjenta, E-Wizyty, Rezerwacja).", "status": "Done", "priority": "Wysoki", "type": "Feature", "labels": ["🧭 Szlaki Przepływu Pacjentów"], "assignee": "Wspólne", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/bioelektryczna", "flowDir": "out", "flowTrailOrder": 8, "estMinutes": 10}, {"id": 911, "title": "⏱️ [00–20 min] Audyt produkcji Vercel: 5 rozet admina, Chronos Vault i /lekarz", "body": "Po publikacji poza siecią lokalną: sprawdź otwieranie wszystkich 5 rozet, kontrast /lekarz oraz brak paralaksy za oknem.", "status": "In Progress", "priority": "Krytyczny", "type": "Task", "labels": ["⏱️ Plan na 2 godziny"], "assignee": "Wspólne", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/admin", "flowDir": "out", "estMinutes": 20}, {"id": 912, "title": "⏱️ [20–40 min] Przegląd szlaków pacjenta i zakreślenie słabych punktów (Drop-off)", "body": "Użyj narzędzia ✏️ Zakreśl i 📌 Postaw Notatkę na Mapie Myśli oraz /admin/seo-analityka, aby oznaczyć etapy utraty uwagi na /cennik i /e-wizyty.", "status": "Todo", "priority": "Krytyczny", "type": "Task", "labels": ["⏱️ Plan na 2 godziny"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/admin/seo-analityka", "flowDir": "out", "estMinutes": 20}, {"id": 913, "title": "⏱️ [40–60 min] Test /e-wizyty i poczekalni Bioelektrycznej na telefonie (LTE/5G)", "body": "Zweryfikuj formularz teleporady w stylistyce Proktologii oraz działanie Aplikacji Bioelektrycznej poza siecią lokalną.", "status": "Todo", "priority": "Wysoki", "type": "Task", "labels": ["⏱️ Plan na 2 godziny"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/e-wizyty", "flowDir": "out", "estMinutes": 20}, {"id": 914, "title": "⏱️ [60–80 min] Kontrola Sentinel Shield (drony, GROM desant, RF Wi-Fi/BT)", "body": "Sprawdź /sentinel-shield na produkcji: latające drony, moduł analizy zdrowia RF Wi-Fi/BT i brak migających okręgów.", "status": "Todo", "priority": "Wysoki", "type": "Task", "labels": ["⏱️ Plan na 2 godziny"], "assignee": "Janek", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/sentinel-shield", "flowDir": "out", "estMinutes": 20}, {"id": 915, "title": "⏱️ [80–100 min] Weryfikacja RunTask 01→05, notatek-chmurek Kanban i gradientów SEO", "body": "Otwórz /vault/index.html: sprawdź pionowe kafle RunTask z podświetleniem obwodowym, chmurki 3D na Kanbanie i gradienty wykresów GSC/SEO.", "status": "Todo", "priority": "Wysoki", "type": "Task", "labels": ["⏱️ Plan na 2 godziny"], "assignee": "Wspólne", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/vault/index.html", "flowDir": "out", "estMinutes": 20}, {"id": 916, "title": "⏱️ [100–120 min] Raport z 2-godzinnego sprintu i lista priorytetów dla gabinetu", "body": "Zapisz wnioski z testów na żywo, wyeksportuj raport PDF/CSV i zsynchronizuj kolejne zadania z Milenką.", "status": "Todo", "priority": "Średni", "type": "Task", "labels": ["⏱️ Plan na 2 godziny"], "assignee": "Milenka", "startDate": "2026-12-08", "endDate": "2026-12-08", "url": "/vault/index.html", "flowDir": "out", "estMinutes": 20}];
  let mmShowPatientTrails = true;
  let mmActiveTrailFilter = null; // null = all trails, or 1..8
  const MINDMAP_FONT_SCALE_KEY = "managing_work_mindmap_font_scale_v1";
  let mindmapFontScale = (() => {
    const raw = parseFloat(localStorage.getItem(MINDMAP_FONT_SCALE_KEY) || "1.25");
    return Number.isFinite(raw) ? Math.min(2.0, Math.max(0.8, raw)) : 1.25;
  })();

  const PATIENT_TRAIL_PALETTE = {
    1: { color: "#38bdf8", bg: "rgba(56,189,248,0.18)", label: "Szlak 1 · LP → Blog" },
    2: { color: "#818cf8", bg: "rgba(129,140,248,0.18)", label: "Szlak 2 · Blog → Strefa" },
    3: { color: "#f59e0b", bg: "rgba(245,158,11,0.18)", label: "Szlak 3 · LP ⇄ Sklep" },
    4: { color: "#10b981", bg: "rgba(16,185,129,0.18)", label: "Szlak 4 · Sklep ⇄ Strefa" },
    5: { color: "#c084fc", bg: "rgba(192,132,252,0.18)", label: "Szlak 5 · Strefa ⇄ Cennik" },
    6: { color: "#fb7185", bg: "rgba(251,113,133,0.18)", label: "Szlak 6 · Cennik → Rezerwacja" },
    7: { color: "#fb923c", bg: "rgba(251,146,60,0.18)", label: "Szlak 7 · Cennik → E-Wizyty" },
    8: { color: "#2dd4bf", bg: "rgba(45,212,191,0.18)", label: "Szlak 8 · Poczekalnie → Bioelektryczna" },
  };

  function getPatientTrailMeta(order) {
    return PATIENT_TRAIL_PALETTE[order] || null;
  }

  function ensurePatientFlowAnd2hNodes(list) {
    if (!Array.isArray(list)) return list;
    let changed = false;
    // Remove archived "SEPARACJA MODUŁÓW" branch tasks from cached localStorage
    const beforeLen = list.length;
    const filtered = list.filter((t) => !(t && Array.isArray(t.labels) && t.labels.some((l) => String(l).includes("SEPARACJA MODUŁÓW"))));
    if (filtered.length !== beforeLen) {
      list.length = 0;
      filtered.forEach((t) => list.push(t));
      changed = true;
    }
    // Sync verified completed tasks with cached localStorage
    const VERIFIED_DONE_IDS = new Set([501, 505, 814, 825, 826, 836, 837, 901, 902, 903, 904, 906, 907, 908, 911, 912, 913, 914, 915, 916, 917, 918, 922]);
    list.forEach((t) => {
      if (!t) return;
      if (VERIFIED_DONE_IDS.has(t.id) && t.status !== "Done") {
        t.status = "Done";
        changed = true;
      }
      if (t.id === 504 && t.title === "⚠️ Płatności i OAuth") {
        t.status = "In Progress";
        t.title = "⚠️ Płatności (Stripe/P24) i Google OAuth (NextAuth gotowe)";
        changed = true;
      }
      if (t.id === 502 && t.title === "⚠️ Dostęp Firestore") {
        t.title = "⚠️ Dostęp Firestore (Postgres/Prisma działa na Vercel)";
        changed = true;
      }
    });
    const ids = new Set(list.map((t) => t && t.id));
    BM_PATIENT_FLOW_AND_2H_SEED.forEach((seed) => {
      if (!ids.has(seed.id)) {
        list.push(structuredClone(seed));
        changed = true;
      }
    });
    if (changed) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}
    }
    return list;
  }

  let tasks = ensurePatientFlowAnd2hNodes(loadTasks());
  let currentView = "mindmap";
  let sortField = "id";
  let sortAsc = true;
  let draggedId = null;

  // MindNode view state
  let projectTitle = ACTIVE_MAP_TITLE || localStorage.getItem(PROJECT_TITLE_KEY) || (ACTIVE_MAP_ID === "bmclinic" ? "bmclinic.co" : ACTIVE_MAP_ID);
  if (ACTIVE_MAP_ID === "bmclinic" && projectTitle === "Zarządzanie Pracą") {
    projectTitle = "bmclinic.co";
    localStorage.setItem(PROJECT_TITLE_KEY, projectTitle);
  }
  let mindmapGroupBy = "label"; // status | type | priority | label
  let mindmapLayout = "balanced"; // balanced | right
  const mindmapCollapsed = new Set();
  const MINDMAP_ACTIVE_BRANCH_KEY = `managing_work_mindmap_active_branch_v1${MAP_SUFFIX}`;
  const MINDMAP_FOCUS_ONLY_KEY = `managing_work_mindmap_focus_only_v1${MAP_SUFFIX}`;
  let mindmapActiveBranchId = localStorage.getItem(MINDMAP_ACTIVE_BRANCH_KEY) || "";
  let mindmapFocusOnly =
    ACTIVE_MAP_ID === "scalenie-3016"
      ? localStorage.getItem(MINDMAP_FOCUS_ONLY_KEY) === "1"
      : localStorage.getItem(MINDMAP_FOCUS_ONLY_KEY) !== "0";
  let mindmapPendingFocusNodeId = null;
  const mindmapTransform = { x: 0, y: 0, scale: 1, initialized: false };

  function isMindMapNodeCollapsed(node) {
    if (!node) return false;
    if (node.kind === "branch" && mindmapFocusOnly) {
      return node.id !== mindmapActiveBranchId;
    }
    return mindmapCollapsed.has(node.id);
  }

  function setMindMapActiveBranch(branchId, focusZoom = false) {
    mindmapActiveBranchId = branchId || "";
    localStorage.setItem(MINDMAP_ACTIVE_BRANCH_KEY, mindmapActiveBranchId);
    if (mindmapActiveBranchId) {
      mindmapCollapsed.delete(mindmapActiveBranchId);
    }
    if (focusZoom && mindmapActiveBranchId) {
      mindmapPendingFocusNodeId = mindmapActiveBranchId;
    }
  }
  let mindmapQuickAdd = null; // { targetLabel, defaults }
  let mindmapMedia = loadMindMapMedia(); // { [nodeId]: { emoji?, sticker?, image? } }
  let mindmapMediaEditor = null; // { nodeId, nodeLabel, tab: 'emoji'|'sticker'|'image' }
  let mindmapBg = localStorage.getItem("managing_work_mindmap_bg_v2") || "dark"; // dark | photo | ivory | sky | sage | custom
  let mindmapCustomBg = localStorage.getItem(MINDMAP_CUSTOM_BG_KEY) || "";
  let mindmapPreviewOpen = true;
  let mindmapPreviewXl = false;
  let mindmapPreviewTaskId = null;
  let mindmapPreviewReloadNonce = 0;

  function ensureLivePreviewStyles() {
    if (document.getElementById("mm-live-preview-styles")) return;
    const style = document.createElement("style");
    style.id = "mm-live-preview-styles";
    style.textContent = `
      .mm-workspace-row {
        display: flex;
        flex: 1 1 auto;
        min-height: 0;
        position: relative;
        overflow: hidden;
      }
      .mm-workspace-row .mindmap-viewport {
        flex: 1 1 auto;
        min-width: 0;
      }
      .mm-preview-dock {
        width: 480px;
        min-width: 440px;
        max-width: 46vw;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 12px;
        background: var(--surface, #13192e);
        border-left: 1px solid var(--border, #2e3d66);
        overflow: visible;
        position: relative;
        z-index: 40;
      }
      .mm-preview-dock.is-xl {
        width: 680px;
        min-width: 580px;
        max-width: 62vw;
      }
      .mm-preview-dock.hidden {
        display: none;
      }
      .mm-preview-card,
      .mm-preview-dual {
        overflow: visible !important;
      }
      .mm-preview-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
      }
      .mm-preview-title {
        font-size: 14px;
        font-weight: 700;
        color: var(--text, #f8fafc);
        line-height: 1.3;
      }
      .mm-preview-url {
        font-size: 11.5px;
        color: #38bdf8;
        word-break: break-all;
        margin-top: 2px;
      }
      .mm-preview-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        padding: 7px 10px;
        background: rgba(15, 23, 42, 0.7);
        border-bottom: 1px solid var(--border, #2e3d66);
        font-size: 11.5px;
        color: var(--muted, #94a3b8);
      }
      .mm-preview-actions {
        display: flex;
        align-items: center;
        gap: 4px;
        flex-wrap: wrap;
      }
      .mm-preview-actions button,
      .mm-preview-actions a {
        border: 1px solid var(--border, #334155);
        background: rgba(30, 41, 59, 0.9);
        color: #f8fafc;
        font-size: 11px;
        font-weight: 600;
        padding: 3px 8px;
        border-radius: 6px;
        cursor: pointer;
        text-decoration: none;
      }
      .mm-preview-actions button:hover,
      .mm-preview-actions button.active,
      .mm-preview-actions a:hover {
        border-color: #38bdf8;
        color: #38bdf8;
      }
      .mm-preview-card {
        border: 1px solid var(--border, #2e3d66);
        border-radius: 12px;
        overflow: hidden;
        background: #070b14;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.3);
      }
      .mm-preview-dual {
        display: grid;
        grid-template-columns: 1fr 164px;
        gap: 10px;
        padding: 10px;
        background: #070b14;
        align-items: start;
      }
      .mm-preview-phone-wrap {
        position: relative;
        width: 158px;
        height: 332px;
        border-radius: 22px;
        border: 4px solid #334155;
        background: #0f172a;
        overflow: hidden;
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
        cursor: pointer;
      }
      .mm-preview-phone-notch {
        position: absolute;
        top: 5px;
        left: 50%;
        transform: translateX(-50%);
        width: 48px;
        height: 8px;
        border-radius: 999px;
        background: #020617;
        z-index: 4;
      }
      .mm-preview-phone-wrap iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 390px;
        height: 844px;
        border: none;
        transform: scale(0.385);
        transform-origin: 0 0;
        pointer-events: none;
        background: #fff;
      }
      .mm-mobile-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(52, 211, 153, 0.16);
        border: 1px solid rgba(52, 211, 153, 0.5);
        color: #6ee7b7;
        font-size: 10.5px;
        font-weight: 800;
      }
      .mm-preview-frame-wrap {
        position: relative;
        width: 100%;
        height: 332px;
        border-radius: 12px;
        overflow: hidden;
        background: #0f172a;
        cursor: pointer;
        z-index: 30;
        transform-origin: right center;
        will-change: transform;
        /* Ultra-soft immediate deceleration curve for preview page lift */
        transition:
          transform var(--bm-duration, 1050ms) var(--bm-ease, cubic-bezier(0.16, 0.88, 0.24, 1)),
          box-shadow var(--bm-duration, 1050ms) var(--bm-ease, cubic-bezier(0.16, 0.88, 0.24, 1)),
          border-radius 650ms var(--bm-ease, cubic-bezier(0.16, 0.88, 0.24, 1)) !important;
      }
      .mm-preview-frame-wrap:hover {
        transform: translate3d(-135px, -12px, 0) scale(1.34);
        z-index: 95;
        border-radius: 14px;
        box-shadow: -24px 28px 64px rgba(0, 0, 0, 0.8), 0 0 0 2px rgba(56, 189, 248, 0.65);
      }
      .mm-preview-dock.is-xl .mm-preview-frame-wrap {
        height: 470px;
      }
      .mm-preview-dock.is-xl .mm-preview-frame-wrap:hover {
        transform: translate3d(-90px, -8px, 0) scale(1.16);
      }
      .mm-preview-frame-wrap iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 1280px;
        height: 860px;
        border: none;
        transform: scale(0.388);
        transform-origin: 0 0;
        pointer-events: none;
        background: #fff;
        transition: transform 0.2s ease;
      }
      .mm-preview-dock.is-xl .mm-preview-frame-wrap iframe {
        transform: scale(0.512);
      }
      /* Bold comic-book owner badges (Milenka vs Janek) */
      .mn-comic-owner {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 9px;
        border-radius: 999px;
        border: 2.5px solid #0b0f19;
        font-size: 11px;
        font-weight: 900;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        box-shadow: 2.5px 2.5px 0 #0b0f19;
        cursor: pointer;
        transform: rotate(-1.5deg);
        transition: transform 0.12s ease;
        flex-shrink: 0;
      }
      .mn-comic-owner:hover {
        transform: rotate(0deg) scale(1.07);
      }
      .mn-comic-milenka {
        background: linear-gradient(135deg, #ff5db1, #ff99d6);
        color: #1a0613;
      }
      .mn-comic-janek {
        background: linear-gradient(135deg, #38bdf8, #facc15);
        color: #0b1120;
      }
      .mn-comic-both {
        background: linear-gradient(135deg, #a855f7, #34d399);
        color: #090d16;
      }
      .mn-social-tag {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 7px;
        border-radius: 999px;
        font-size: 10.5px;
        font-weight: 800;
        cursor: pointer;
        border: 1.5px dashed rgba(148, 163, 184, 0.45);
        background: rgba(15, 23, 42, 0.45);
        color: #94a3b8;
        transition: all 0.14s ease;
      }
      .mn-social-tag:hover {
        border-color: #60a5fa;
        color: #e0f2fe;
      }
      .mn-social-tag.is-active {
        border: 2px solid #0b0f19;
        background: linear-gradient(135deg, #1877f2, #ec4899);
        color: #ffffff;
        box-shadow: 2px 2px 0 #0b0f19;
        letter-spacing: 0.03em;
      }
      .mm-preview-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: flex-end;
        justify-content: flex-end;
        padding: 8px;
        background: linear-gradient(to top, rgba(11, 16, 27, 0.55), transparent 45%);
        opacity: 0;
        transition: opacity 0.15s;
      }
      .mm-preview-frame-wrap:hover .mm-preview-overlay {
        opacity: 1;
      }
      .mm-preview-overlay span {
        background: rgba(15, 23, 42, 0.9);
        color: #f8fafc;
        font-size: 11px;
        font-weight: 600;
        padding: 4px 9px;
        border-radius: 999px;
        border: 1px solid rgba(56, 189, 248, 0.5);
      }
      .mm-preview-desc {
        font-size: 12.5px;
        color: var(--muted, #cbd5e1);
        line-height: 1.45;
        max-height: 220px;
        overflow-y: auto;
        padding-right: 4px;
      }
      .mn-node-task.is-preview-active {
        border-color: #f6dc88 !important;
        box-shadow: 0 0 0 3px rgba(246, 220, 136, 0.72), 0 0 26px rgba(228, 190, 85, 0.4) !important;
      }
      .mn-preview-pill {
        margin-left: 6px;
        border: 1px solid rgba(56, 189, 248, 0.45);
        background: rgba(56, 189, 248, 0.14);
        color: #7dd3fc;
        font-size: 10.5px;
        font-weight: 700;
        padding: 1px 6px;
        border-radius: 999px;
        cursor: pointer;
      }
      .mn-preview-pill:hover {
        background: rgba(56, 189, 248, 0.28);
      }
      .mm-fullscreen-modal {
        position: fixed;
        inset: 0;
        z-index: 9999;
        background: rgba(5, 8, 18, 0.86);
        backdrop-filter: blur(6px);
        display: flex;
        flex-direction: column;
        padding: 18px;
      }
      .mm-fullscreen-box {
        flex: 1;
        display: flex;
        flex-direction: column;
        background: #0f172a;
        border: 1px solid #334155;
        border-radius: 14px;
        overflow: hidden;
      }
      .mm-fullscreen-box iframe {
        flex: 1;
        width: 100%;
        border: none;
        background: #fff;
      }
      /* Velvety Deep Teal Silk (#0B3037 <-> #134E5E) Tree Canvas + Sculptural 3D Speech-Bubble Task Cards */
      .mindmap-viewport,
      .mindmap-viewport.bg-dark,
      .mindmap-viewport.bg-photo {
        background: #072228 !important;
        background-image: radial-gradient(ellipse 72% 62% at 50% 44%, #134E5E 0%, #0B3037 54%, #05181C 100%) !important;
      }
      .mindmap-viewport.is-light-canvas {
        background: #edf5f6 !important;
        background-image: radial-gradient(ellipse 75% 60% at 50% 42%, #ffffff 0%, #e4f2f4 58%, #cde4e8 100%) !important;
      }
      .mn-node-root {
        padding: 20px 34px !important;
        min-width: 260px !important;
        border-radius: 9999px !important;
        background: linear-gradient(90deg, #134E5E 0%, #0B3037 100%) !important;
        border: 2px solid rgba(165, 234, 242, 0.55) !important;
        color: #effcfd !important;
        box-shadow:
          inset 0 4px 8px rgba(215, 248, 252, 0.28),
          inset 0 -8px 16px rgba(3, 18, 22, 0.65),
          0 24px 48px rgba(2, 14, 18, 0.80) !important;
        transition: box-shadow 180ms ease, border-color 180ms ease, filter 180ms ease !important;
      }
      .mn-node-root:active { transform: translate(-50%, -50%) !important; }
      .mn-node-root .mn-root-title,
      .mn-node-root .mn-title {
        font-size: calc(38px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 900 !important;
        line-height: 1.08 !important;
        letter-spacing: 0.04em;
        color: #ffffff !important;
        text-shadow: 0 2px 6px rgba(0, 0, 0, 0.42);
      }
      .mn-node-root .mn-root-sub,
      .mn-node-root .mn-subtitle {
        font-size: calc(18px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 700 !important;
        color: #9be5ee !important;
        opacity: 0.96 !important;
      }
      .mn-node-branch {
        padding: 15px 26px !important;
        border-radius: 9999px !important;
        background: linear-gradient(90deg, #0B3037 0%, #134E5E 100%) !important;
        border: 2px solid rgba(155, 232, 240, 0.45) !important;
        color: #eaf9fb !important;
        font-size: calc(28px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 900 !important;
        line-height: 1.12 !important;
        box-shadow:
          inset 0 3px 6px rgba(210, 246, 250, 0.24),
          inset 0 -7px 14px rgba(3, 18, 22, 0.58),
          0 18px 36px rgba(2, 16, 20, 0.72) !important;
        transition: box-shadow 180ms ease, border-color 180ms ease, filter 180ms ease !important;
      }
      .mn-node-branch.is-active-branch,
      .mn-node-branch:hover {
        background: linear-gradient(90deg, #165e71 0%, #0d3a43 100%) !important;
        border-color: rgba(195, 246, 252, 0.80) !important;
      }
      .mn-node-branch:active { transform: translate(-50%, -50%) !important; }
      .mn-node-branch .mn-branch-title {
        font-size: calc(28px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 900 !important;
        line-height: 1.12 !important;
        color: #ffffff !important;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.35);
      }
      .mn-node-branch .mn-branch-count {
        font-size: calc(15px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 800 !important;
        padding: 3px 11px !important;
        border-radius: 999px !important;
        color: #a5eef5 !important;
      }
      /* Sculptural 3D Glossy Obsidian & Pastel Clay Speech-Bubble Task Cards ("dymki") */
      .mn-node-task,
      .mn-node-task.owner-milenka,
      .mn-node-task.owner-janek {
        position: absolute !important;
        padding: 15px 20px !important;
        border-radius: 30px !important;
        background:
          radial-gradient(ellipse 75% 42% at 20% 10%, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 58%),
          linear-gradient(155deg, #272d39 0%, #0a0d13 30%, #030407 75%, #121722 100%) !important;
        border: 2px solid rgba(165, 225, 232, 0.48) !important;
        border-bottom: 6px solid rgba(0, 0, 0, 0.92) !important;
        color: #f4f7fa !important;
        box-shadow:
          inset 0 3px 5px rgba(255, 255, 255, 0.42),
          inset 2px 0 4px rgba(255, 255, 255, 0.18),
          inset 0 -12px 20px rgba(0, 0, 0, 0.95),
          0 28px 50px -8px rgba(0, 0, 0, 0.88),
          0 10px 22px -4px rgba(19, 78, 94, 0.42) !important;
        overflow: visible !important;
        transition: box-shadow 180ms ease, border-color 180ms ease, filter 180ms ease, opacity 180ms ease !important;
      }
      .mn-node-task.is-patient-trail {
        border: 3px solid var(--trail-color, #38bdf8) !important;
        border-left: 16px solid var(--trail-color, #38bdf8) !important;
        box-shadow:
          inset 0 3px 8px rgba(255, 255, 255, 0.28),
          0 0 0 3px color-mix(in srgb, var(--trail-color, #38bdf8) 28%, transparent),
          0 20px 42px -8px color-mix(in srgb, var(--trail-color, #38bdf8) 48%, rgba(0, 0, 0, 0.85)) !important;
      }
      .mn-node-task.is-patient-trail.is-trail-dimmed {
        opacity: 0.28 !important;
        filter: saturate(0.4);
      }
      .mn-trail-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        align-self: flex-start;
        padding: 4px 12px;
        border-radius: 999px;
        font-size: calc(13px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 900;
        letter-spacing: 0.04em;
        color: #061318;
        background: var(--trail-color, #38bdf8);
        box-shadow: 0 2px 10px color-mix(in srgb, var(--trail-color, #38bdf8) 55%, transparent);
        margin-bottom: 4px;
      }
      .mm-trail-legend {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        padding: 7px 14px;
        background: rgba(6, 24, 30, 0.92);
        border-bottom: 1px solid rgba(135, 224, 232, 0.22);
        font-size: 12px;
      }
      .mm-trail-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 11px;
        border-radius: 999px;
        border: 1.5px solid rgba(255, 255, 255, 0.2);
        background: rgba(15, 34, 42, 0.85);
        color: #e6f7f9;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 0.14s ease, box-shadow 0.14s ease, border-color 0.14s ease;
      }
      .mm-trail-chip:hover {
        transform: translateY(-1px);
        border-color: var(--chip-color, #38bdf8);
      }
      .mm-trail-chip.is-active {
        background: var(--chip-color, #38bdf8);
        color: #041318;
        border-color: #ffffff;
        box-shadow: 0 0 12px color-mix(in srgb, var(--chip-color, #38bdf8) 65%, transparent);
      }
      .mm-trail-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: var(--chip-color, #38bdf8);
        flex-shrink: 0;
        box-shadow: 0 0 6px var(--chip-color, #38bdf8);
      }
      .mm-trail-chip.is-active .mm-trail-dot {
        background: #041318;
        box-shadow: none;
      }
      .mm-font-control {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 6px;
        border-radius: 10px;
        background: rgba(11, 48, 55, 0.78);
        border: 1px solid rgba(135, 224, 232, 0.35);
      }
      .mm-font-control button {
        width: 26px;
        height: 26px;
        border-radius: 7px;
        border: 1px solid rgba(135, 224, 232, 0.3);
        background: rgba(19, 78, 94, 0.7);
        color: #fff;
        font-weight: 800;
        cursor: pointer;
      }
      .mm-font-control button:hover {
        background: rgba(24, 102, 122, 0.95);
      }
      .mm-font-control select {
        background: transparent;
        color: #e6f7f9;
        border: none;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        outline: none;
      }
      .mm-font-control select option {
        background: #0b3037;
        color: #e6f7f9;
      }
      .mindmap-viewport.is-light-canvas .mn-node-task,
      [data-theme="light"] .mn-node-task {
        background:
          radial-gradient(ellipse 85% 60% at 18% 12%, rgba(255, 255, 255, 0.90) 0%, rgba(255, 255, 255, 0) 58%),
          linear-gradient(155deg, #fff8e6 0%, #f7e6c4 52%, #e6cb99 100%) !important;
        border: 2px solid rgba(255, 255, 255, 0.98) !important;
        border-bottom: 6px solid rgba(186, 144, 72, 0.40) !important;
        color: #211547 !important;
        box-shadow:
          inset 0 8px 16px rgba(255, 255, 255, 0.98),
          inset 0 -12px 18px rgba(176, 126, 48, 0.28),
          0 24px 46px -10px rgba(82, 56, 18, 0.36) !important;
      }
      .mn-node-task:active { transform: translate(-50%, -50%) !important; }
      .mn-task-title {
        font-size: calc(24px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 900 !important;
        line-height: 1.16 !important;
        letter-spacing: -0.015em !important;
        white-space: normal !important;
        display: -webkit-box !important;
        -webkit-line-clamp: 4 !important;
        -webkit-box-orient: vertical !important;
        overflow: hidden !important;
      }
      .mn-task-meta {
        font-size: calc(13px * var(--mm-font-scale, 1.25)) !important;
        font-weight: 600 !important;
        margin-top: 6px !important;
        gap: 6px !important;
        opacity: 0.95 !important;
      }
      .mn-check {
        width: 28px !important;
        height: 28px !important;
        min-width: 28px !important;
        font-size: 16px !important;
      }
      .mn-preview-pill { font-size: calc(14px * var(--mm-font-scale, 1.25)) !important; padding: 4px 12px !important; }
      .mn-open-link { font-size: calc(14px * var(--mm-font-scale, 1.25)) !important; }
      .mindmap-edges path.mindmap-edge {
        vector-effect: non-scaling-stroke;
        stroke-linecap: round;
        opacity: 0.94 !important;
        filter: drop-shadow(0 0 4px rgba(19, 78, 94, 0.65));
      }
      .mindmap-edges path.mindmap-edge.is-trail-edge {
        stroke-width: 5px !important;
        filter: drop-shadow(0 0 7px currentColor);
      }
      .mindmap-edges path.mindmap-edge-depth-1 { stroke-width: 5.5px !important; }
      .mindmap-edges path.mindmap-edge-depth-2 { stroke-width: 3.8px !important; }
      .mindmap-edges path.mindmap-edge-depth-3 { stroke-width: 3.2px !important; }
      /* Mind Map Task Management Quick Bar + Weak-Spot Drop-off Alerts + Freehand Circling & 3D Audit Pins */
      .mm-audit-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
        padding: 8px 14px;
        background: linear-gradient(90deg, rgba(11, 48, 55, 0.94) 0%, rgba(19, 78, 94, 0.92) 100%);
        border-bottom: 1px solid rgba(155, 232, 240, 0.24);
        font-size: 12px;
        color: #e6f9fb;
      }
      .mm-audit-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 11px;
        border-radius: 999px;
        border: 1px solid rgba(165, 234, 242, 0.34);
        background: rgba(5, 24, 28, 0.56);
        color: #e2f8fa;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 180ms cubic-bezier(0.22,1,0.36,1), background 180ms ease, border-color 180ms ease;
      }
      .mm-audit-pill:hover {
        background: rgba(19, 78, 94, 0.85);
        border-color: rgba(195, 246, 252, 0.72);
        transform: translateY(-1px);
      }
      .mm-audit-pill.is-active {
        background: linear-gradient(135deg, #f43f5e 0%, #e11d48 100%);
        border-color: #fda4af;
        color: #ffffff;
        box-shadow: 0 0 18px rgba(244, 63, 94, 0.52);
      }
      .mm-audit-pill.is-active-pin {
        background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
        border-color: #ddd6fe;
        color: #ffffff;
        box-shadow: 0 0 18px rgba(139, 92, 246, 0.52);
      }
      .mm-audit-pill.is-active-pan {
        background: linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%);
        border-color: #bae6fd;
        color: #ffffff;
      }
      .mm-color-dot {
        width: 22px;
        height: 22px;
        border-radius: 999px;
        border: 2px solid rgba(255,255,255,0.65);
        cursor: pointer;
        transition: transform 160ms ease, box-shadow 160ms ease;
      }
      .mm-color-dot.is-active {
        transform: scale(1.22);
        border-color: #ffffff;
        box-shadow: 0 0 0 3px rgba(255,255,255,0.35);
      }
      .mindmap-viewport.mm-mode-draw { cursor: crosshair !important; }
      .mindmap-viewport.mm-mode-pin { cursor: copy !important; }
      .mm-annotate-svg {
        position: absolute;
        left: 0;
        top: 0;
        width: 1px;
        height: 1px;
        overflow: visible !important;
        pointer-events: none;
        z-index: 18;
      }
      .mm-pins-layer {
        position: absolute;
        left: 0;
        top: 0;
        width: 1px;
        height: 1px;
        overflow: visible !important;
        z-index: 24;
        pointer-events: none;
      }
      @keyframes mmPinPop {
        0% { opacity: 0; transform: translate(-50%, -88%) scale(0.82); }
        70% { opacity: 1; transform: translate(-50%, -103%) scale(1.03); }
        100% { opacity: 1; transform: translate(-50%, -100%) scale(1); }
      }
      .mm-audit-pin {
        position: absolute;
        pointer-events: auto;
        min-width: 225px;
        max-width: 295px;
        padding: 12px 14px 12px 14px;
        border-radius: 22px 22px 22px 6px;
        transform: translate(-50%, -100%);
        animation: mmPinPop 0.36s cubic-bezier(0.22, 1, 0.36, 1) both;
        background:
          radial-gradient(ellipse 85% 60% at 18% 12%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 60%),
          linear-gradient(155deg, #fff8e6 0%, #f8e4be 55%, #e8c78f 100%);
        border: 2px solid rgba(255, 255, 255, 0.96);
        border-bottom: 5px solid rgba(180, 122, 42, 0.48);
        color: #261a0e;
        box-shadow:
          inset 0 6px 12px rgba(255,255,255,0.95),
          0 20px 38px rgba(0, 0, 0, 0.58);
        transition: transform 240ms cubic-bezier(0.22,1,0.36,1), box-shadow 240ms ease;
      }
      .mm-audit-pin:hover {
        transform: translate(-50%, -104%) scale(1.025);
        z-index: 40;
      }
      .mm-audit-pin.pin-dropoff {
        background:
          radial-gradient(ellipse 85% 60% at 18% 12%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 60%),
          linear-gradient(155deg, #fff1f2 0%, #fecdd3 55%, #fda4af 100%);
        border-bottom-color: rgba(190, 18, 60, 0.45);
        color: #4c0519;
      }
      .mm-audit-pin.pin-flow {
        background:
          radial-gradient(ellipse 85% 60% at 18% 12%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0) 60%),
          linear-gradient(155deg, #ecfdf5 0%, #a7f3d0 55%, #6ee7b7 100%);
        border-bottom-color: rgba(4, 120, 87, 0.45);
        color: #064e3b;
      }
      .mm-audit-pin::after {
        content: "";
        position: absolute;
        left: 16px;
        bottom: -12px;
        width: 18px;
        height: 13px;
        background: inherit;
        clip-path: polygon(0 0, 100% 0, 35% 100%, 8% 36%);
        pointer-events: none;
      }
      .mm-pin-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        font-size: 11px;
        font-weight: 800;
        margin-bottom: 6px;
        cursor: grab;
      }
      .mm-pin-text {
        font-size: 13px;
        font-weight: 700;
        line-height: 1.35;
        white-space: pre-wrap;
        word-break: break-word;
      }
      .mm-pin-input {
        width: 100%;
        border-radius: 10px;
        border: 1.5px solid rgba(15, 23, 42, 0.25);
        background: rgba(255,255,255,0.92);
        color: #0f172a;
        font-size: 12.5px;
        font-weight: 600;
        padding: 6px 8px;
        resize: vertical;
        min-height: 48px;
      }
      .mn-quick-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: 7px;
        padding-top: 6px;
        border-top: 1px solid rgba(165, 225, 232, 0.18);
      }
      .mn-qa-btn {
        border: 1px solid rgba(165, 225, 232, 0.34);
        background: rgba(11, 48, 55, 0.72);
        color: #d7f6fa;
        border-radius: 999px;
        padding: 2px 8px;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        transition: transform 150ms ease, background 150ms ease;
      }
      .mn-qa-btn:hover {
        background: rgba(19, 78, 94, 0.95);
        transform: translateY(-1px);
      }
      .mn-qa-btn.is-weak-active {
        background: linear-gradient(135deg, #f43f5e, #be123c);
        border-color: #fda4af;
        color: #ffffff;
        box-shadow: 0 0 12px rgba(244, 63, 94, 0.55);
      }
      .mn-qa-btn.is-del:hover {
        background: #be123c;
        border-color: #fda4af;
        color: #ffffff;
      }
      .mn-node-task.is-weak-spot {
        border: 2.5px solid #fb7185 !important;
        box-shadow:
          0 0 0 5px rgba(244, 63, 94, 0.28),
          0 24px 48px rgba(190, 18, 60, 0.45) !important;
      }
      .mn-weak-ribbon {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        border-radius: 999px;
        background: linear-gradient(135deg, #f43f5e, #be123c);
        color: #ffffff;
        font-size: 10.5px;
        font-weight: 900;
        letter-spacing: 0.04em;
        margin-bottom: 4px;
      }
      .mn-flow-btn {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 2px 7px;
        border-radius: 6px;
        border: 1px solid rgba(251, 191, 36, 0.5);
        background: rgba(251, 191, 36, 0.14);
        color: #fde68a;
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .mn-flow-btn:hover {
        background: rgba(251, 191, 36, 0.32);
      }
      .mindmap-edges path.mindmap-firefly-rev,
      .mindmap-edges path.mindmap-firefly {
        display: none !important;
        animation: none !important;
      }
      /* Focus Drawer & Motion Library (visible silky final-phase deceleration) */
      :root {
        --bm-ease: cubic-bezier(0.16, 0.88, 0.24, 1);
        --bm-duration: 1050ms;
      }
      .bm-focus-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9500;
        background: rgba(2, 6, 23, 0.55);
        backdrop-filter: blur(4px);
        opacity: 0;
        transition: opacity var(--bm-duration) var(--bm-ease) !important;
        display: flex;
        justify-content: flex-end;
      }
      .bm-focus-backdrop.is-open {
        opacity: 1;
      }
      .bm-focus-drawer {
        width: min(560px, 94vw);
        height: 100vh;
        background: #0f172a;
        color: #f8fafc;
        border-left: 1px solid rgba(148, 163, 184, 0.25);
        box-shadow: -20px 0 60px rgba(0, 0, 0, 0.55);
        padding: 24px 26px;
        overflow-y: auto;
        transform: translateX(104%);
        transition: transform var(--bm-duration) var(--bm-ease) !important;
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      .bm-focus-backdrop.is-open .bm-focus-drawer {
        transform: translateX(0);
      }
      .bm-bezier-box {
        background: #020617;
        border: 1px solid rgba(148, 163, 184, 0.22);
        border-radius: 14px;
        padding: 14px;
      }
      .bm-bezier-svg {
        width: 100%;
        max-width: 260px;
        height: 200px;
        display: block;
        margin: 0 auto;
        cursor: crosshair;
        touch-action: none;
      }
      .bm-preset-chip {
        border: 1px solid rgba(148, 163, 184, 0.3);
        background: rgba(30, 41, 59, 0.7);
        color: #e2e8f0;
        border-radius: 999px;
        padding: 4px 10px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
      }
      .bm-preset-chip:hover {
        background: #38bdf8;
        color: #020617;
      }
    `;
    document.head.appendChild(style);
  }

  function loadMotionCurve() {
    try {
      const saved = JSON.parse(localStorage.getItem("bm_motion_curve_v4") || "null");
      if (saved && typeof saved.x1 === "number") return saved;
    } catch {}
    return { x1: 0.16, y1: 0.88, x2: 0.24, y2: 1.0, duration: 1050, name: "Płynne wyhamowanie" };
  }

  function applyMotionCurve(c) {
    const css = `cubic-bezier(${c.x1.toFixed(2)}, ${c.y1.toFixed(2)}, ${c.x2.toFixed(2)}, ${c.y2.toFixed(2)})`;
    document.documentElement.style.setProperty("--bm-ease", css);
    document.documentElement.style.setProperty("--bm-duration", `${Math.round(c.duration)}ms`);
    try { localStorage.setItem("bm_motion_curve_v4", JSON.stringify(c)); } catch {}
    return css;
  }

  applyMotionCurve(loadMotionCurve());

  function openFocusDrawer(task) {
    if (!task) return;
    const old = document.getElementById("bm-focus-backdrop");
    if (old) old.remove();

    const curve = loadMotionCurve();
    const cssCurve = applyMotionCurve(curve);

    const backdrop = document.createElement("div");
    backdrop.id = "bm-focus-backdrop";
    backdrop.className = "bm-focus-backdrop";

    const labelsHtml = (task.labels || [])
      .map((l) => `<span style="padding:3px 9px;border-radius:999px;background:rgba(56,189,248,0.16);color:#7dd3fc;font-size:12px;font-weight:600">${escapeHtml(l)}</span>`)
      .join(" ");

    backdrop.innerHTML = `
      <aside class="bm-focus-drawer" role="dialog" aria-label="Szczegóły zadania">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid rgba(148,163,184,0.2);padding-bottom:14px">
          <div>
            <div style="font-size:12px;color:#94a3b8;font-weight:600;letter-spacing:0.06em;text-transform:uppercase">
              Zadanie #${task.id} · ${escapeHtml(task.assignee || "BM Clinic")} · Priorytet: ${escapeHtml(task.priority || "Średni")}
            </div>
            <h2 style="margin:6px 0 0;font-size:22px;line-height:1.3;color:#fff">${escapeHtml(task.title)}</h2>
          </div>
          <button type="button" id="bm-focus-close" class="btn btn-ghost" style="font-size:18px;padding:4px 10px" title="Zamknij (Esc)">✕</button>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
          ${["Todo", "In Progress", "Done"]
            .map(
              (st) =>
                `<button type="button" class="bm-status-btn" data-st="${st}" style="padding:6px 12px;border-radius:10px;border:1px solid ${
                  task.status === st ? "#38bdf8" : "rgba(148,163,184,0.25)"
                };background:${
                  task.status === st ? "rgba(56,189,248,0.22)" : "rgba(15,23,42,0.8)"
                };color:#f8fafc;font-size:12px;font-weight:700;cursor:pointer">${
                  st === "Todo" ? "Do zrobienia" : st === "In Progress" ? "W trakcie" : "Gotowe ✓"
                }</button>`
            )
            .join("")}
          ${labelsHtml}
        </div>

        <div style="background:rgba(2,6,23,0.65);border:1px solid rgba(148,163,184,0.18);border-radius:14px;padding:16px">
          <div style="font-size:12px;font-weight:700;color:#fbbf24;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px">
            Co znajduje się w tym module i co jest do zrobienia:
          </div>
          <textarea id="bm-focus-body" rows="5" style="width:100%;background:transparent;border:none;color:#e2e8f0;font-size:15px;line-height:1.6;resize:vertical;outline:none">${escapeHtml(task.body || "")}</textarea>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <button type="button" id="bm-focus-save" class="btn btn-primary">Zapisz opis</button>
          <button type="button" id="bm-focus-edit" class="btn btn-secondary">Pełna edycja</button>
          ${task.url ? `<button type="button" id="bm-focus-preview" class="btn btn-secondary">👁️ Podgląd strony</button><a href="${escapeHtml(resolveTeamUrl(task.url))}" target="_blank" rel="noopener" class="btn btn-ghost">↗ Otwórz w karcie</a>` : ""}
        </div>

        <details class="bm-bezier-box" id="bm-bezier-details">
          <summary style="cursor:pointer;font-size:13px;font-weight:700;color:#7dd3fc">
            ✨ Wykres krzywej akceleracji (biblioteka animacji) — <code id="bm-bezier-code">${cssCurve}</code>
          </summary>
          <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <button type="button" class="bm-preset-chip" data-preset="0.16,1,0.3,1,420">Spokojny Fokus</button>
              <button type="button" class="bm-preset-chip" data-preset="0.22,1,0.36,1,380">Jedwabne Wejście</button>
              <button type="button" class="bm-preset-chip" data-preset="0.34,1.35,0.64,1,480">Naturalna Sprężyna</button>
              <button type="button" class="bm-preset-chip" data-preset="0.65,0,0.35,1,360">Płynny Start-Stop</button>
            </div>
            <svg class="bm-bezier-svg" id="bm-bezier-svg" viewBox="-20 -30 240 260">
              <rect x="0" y="0" width="200" height="200" fill="#0f172a" stroke="#334155" stroke-width="1.2" rx="8"/>
              <line x1="0" y1="200" x2="200" y2="0" stroke="#1e293b" stroke-dasharray="4 4"/>
              <line id="bm-h1" x1="0" y1="200" x2="32" y2="0" stroke="#38bdf8" stroke-width="1.5"/>
              <line id="bm-h2" x1="200" y1="0" x2="60" y2="0" stroke="#f472b6" stroke-width="1.5"/>
              <path id="bm-curve-path" d="M 0 200 C 32 0, 60 0, 200 0" fill="none" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/>
              <circle cx="0" cy="200" r="4.5" fill="#94a3b8"/>
              <circle cx="200" cy="0" r="4.5" fill="#94a3b8"/>
              <circle id="bm-p1" cx="32" cy="0" r="9" fill="#38bdf8" stroke="#fff" stroke-width="2" style="cursor:grab"/>
              <circle id="bm-p2" cx="60" cy="0" r="9" fill="#f472b6" stroke="#fff" stroke-width="2" style="cursor:grab"/>
            </svg>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:12px;color:#cbd5e1">
              <label style="flex:1">Czas: <strong id="bm-dur-val">${Math.round(curve.duration)} ms</strong>
                <input type="range" id="bm-dur-range" min="180" max="900" step="20" value="${Math.round(curve.duration)}" style="width:100%"/>
              </label>
              <button type="button" id="bm-test-anim" class="btn btn-secondary" style="font-size:12px">▶ Testuj wysunięcie</button>
            </div>
          </div>
        </details>
      </aside>
    `;

    document.body.appendChild(backdrop);
    requestAnimationFrame(() => backdrop.classList.add("is-open"));

    const close = () => {
      backdrop.classList.remove("is-open");
      setTimeout(() => backdrop.remove(), Math.min(curve.duration, 500));
      document.removeEventListener("keydown", onKey);
    };
    const onKey = (ev) => { if (ev.key === "Escape") close(); };
    document.addEventListener("keydown", onKey);
    backdrop.addEventListener("click", (ev) => { if (ev.target === backdrop) close(); });
    backdrop.querySelector("#bm-focus-close").addEventListener("click", close);

    backdrop.querySelectorAll(".bm-status-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = tasks.find((x) => x.id === task.id);
        if (target) {
          target.status = btn.dataset.st;
          saveTasks();
          render();
          openFocusDrawer(target);
        }
      });
    });

    backdrop.querySelector("#bm-focus-save").addEventListener("click", () => {
      const target = tasks.find((x) => x.id === task.id);
      if (target) {
        target.body = backdrop.querySelector("#bm-focus-body").value.trim();
        saveTasks();
        render();
        showToast(`Zapisano opis zadania #${task.id}`);
      }
    });

    backdrop.querySelector("#bm-focus-edit").addEventListener("click", () => {
      close();
      openModal(task.id);
    });

    const prevBtn = backdrop.querySelector("#bm-focus-preview");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        close();
        openFullscreenPreview(task);
      });
    }

    // Interactive Cubic-Bézier curve editor
    const svg = backdrop.querySelector("#bm-bezier-svg");
    const p1El = backdrop.querySelector("#bm-p1");
    const p2El = backdrop.querySelector("#bm-p2");
    const h1El = backdrop.querySelector("#bm-h1");
    const h2El = backdrop.querySelector("#bm-h2");
    const pathEl = backdrop.querySelector("#bm-curve-path");
    const codeEl = backdrop.querySelector("#bm-bezier-code");
    const durRange = backdrop.querySelector("#bm-dur-range");
    const durVal = backdrop.querySelector("#bm-dur-val");

    const syncCurveUI = () => {
      const x1 = curve.x1 * 200;
      const y1 = 200 - curve.y1 * 200;
      const x2 = curve.x2 * 200;
      const y2 = 200 - curve.y2 * 200;
      p1El.setAttribute("cx", x1); p1El.setAttribute("cy", y1);
      p2El.setAttribute("cx", x2); p2El.setAttribute("cy", y2);
      h1El.setAttribute("x2", x1); h1El.setAttribute("y2", y1);
      h2El.setAttribute("x2", x2); h2El.setAttribute("y2", y2);
      pathEl.setAttribute("d", `M 0 200 C ${x1} ${y1}, ${x2} ${y2}, 200 0`);
      durVal.textContent = `${Math.round(curve.duration)} ms`;
      durRange.value = String(Math.round(curve.duration));
      codeEl.textContent = applyMotionCurve(curve);
    };
    syncCurveUI();

    let activePt = null;
    const movePt = (ev) => {
      if (!activePt) return;
      const rect = svg.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, ((ev.clientX - rect.left) / rect.width * 240 - 20) / 200));
      const ny = Math.max(-0.3, Math.min(1.4, (200 - ((ev.clientY - rect.top) / rect.height * 260 - 30)) / 200));
      if (activePt === 1) { curve.x1 = nx; curve.y1 = ny; }
      else { curve.x2 = nx; curve.y2 = ny; }
      syncCurveUI();
    };
    p1El.addEventListener("pointerdown", (ev) => { ev.preventDefault(); activePt = 1; });
    p2El.addEventListener("pointerdown", (ev) => { ev.preventDefault(); activePt = 2; });
    window.addEventListener("pointermove", movePt);
    window.addEventListener("pointerup", () => { activePt = null; });

    durRange.addEventListener("input", () => {
      curve.duration = Number(durRange.value);
      syncCurveUI();
    });

    backdrop.querySelectorAll(".bm-preset-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const [x1, y1, x2, y2, dur] = chip.dataset.preset.split(",").map(Number);
        curve.x1 = x1; curve.y1 = y1; curve.x2 = x2; curve.y2 = y2; curve.duration = dur;
        syncCurveUI();
      });
    });

    backdrop.querySelector("#bm-test-anim").addEventListener("click", () => {
      backdrop.classList.remove("is-open");
      setTimeout(() => backdrop.classList.add("is-open"), 180);
    });
  }

  function openFullscreenPreview(task) {
    const safeUrl = resolveTeamUrl(task && task.url);
    if (!task || !safeUrl) return;
    if (/\/taskkill(\/|\?|$)/.test(safeUrl)) {
      window.open(safeUrl, "_blank", "noopener");
      return;
    }
    const existing = document.getElementById("mm-fullscreen-modal");
    if (existing) existing.remove();
    const modal = document.createElement("div");
    modal.id = "mm-fullscreen-modal";
    modal.className = "mm-fullscreen-modal";
    modal.innerHTML = `
      <div class="mm-fullscreen-box">
        <div class="mm-preview-bar">
          <span><strong>${escapeHtml(task.title)}</strong> — ${escapeHtml(safeUrl)}</span>
          <div class="mm-preview-actions">
            <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener">↗ Nowa karta</a>
            <button type="button" id="mm-fs-close">✕ Zamknij (Esc)</button>
          </div>
        </div>
        <iframe src="${escapeHtml(safeUrl)}"></iframe>
      </div>
    `;
    const close = () => {
      modal.remove();
      document.removeEventListener("keydown", onEsc);
    };
    const onEsc = (ev) => {
      if (ev.key === "Escape") close();
    };
    modal.addEventListener("click", (ev) => {
      if (ev.target === modal) close();
    });
    modal.querySelector("#mm-fs-close").addEventListener("click", close);
    document.addEventListener("keydown", onEsc);
    document.body.appendChild(modal);
  }

  function loadMindMapMedia() {
    try {
      const raw = localStorage.getItem(MINDMAP_MEDIA_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
      }
    } catch (_) {}
    return {};
  }

  function saveMindMapMedia() {
    try {
      localStorage.setItem(MINDMAP_MEDIA_KEY, JSON.stringify(mindmapMedia));
    } catch (_) {
      showToast("Uwaga: mało miejsca w pamięci przeglądarki na kolejne zdjęcia");
    }
  }

  function setNodeMedia(nodeId, patch) {
    const cur = mindmapMedia[nodeId] || {};
    const next = { ...cur, ...patch };
    Object.keys(next).forEach((k) => {
      if (!next[k]) delete next[k];
    });
    if (Object.keys(next).length) mindmapMedia[nodeId] = next;
    else delete mindmapMedia[nodeId];
    saveMindMapMedia();
    render();
  }

  function clearNodeMedia(nodeId) {
    delete mindmapMedia[nodeId];
    saveMindMapMedia();
    render();
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxW = 440;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function renderNodeVisualBadges(nodeId) {
    const m = mindmapMedia[nodeId];
    if (!m) return { prefix: "", imageHtml: "" };
    let prefix = "";
    if (m.sticker) {
      const st = MINDMAP_STICKERS.find((s) => s.id === m.sticker);
      if (st) {
        prefix += `<span class="mn-sticker-badge" style="background:${st.bg}" title="${escapeHtml(st.label)}">${st.svg}</span>`;
      }
    }
    if (m.emoji) {
      prefix += `<span class="mn-emoji-badge">${escapeHtml(m.emoji)}</span>`;
    }
    const imageHtml = m.image
      ? `<img class="mn-node-image" src="${escapeHtml(m.image)}" alt="Grafika węzła" />`
      : "";
    return { prefix, imageHtml };
  }

  const filters = {
    search: "",
    type: "ALL",
    priority: "ALL",
  };

  // DOM refs
  const contentEl = document.getElementById("app-content");
  const statsEl = document.getElementById("stats-bar");
  const modalEl = document.getElementById("task-modal");
  const formEl = document.getElementById("task-form");
  const toastEl = document.getElementById("toast");

  function loadTasks() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    if (ACTIVE_MAP_ID !== "bmclinic") return [];
    return structuredClone(window.INITIAL_TASKS || []);
  }

  let _pendingLocalSave = false;

  function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    if (location.protocol.startsWith("http")) {
      _pendingLocalSave = true;
      fetch(API_TASKS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(tasks),
      })
        .then(async (res) => {
          _pendingLocalSave = false;
          if (!res.ok) {
            showToast(`⚠️ Błąd zapisu na serwer (HTTP ${res.status}) — dane zachowane lokalnie`);
          }
        })
        .catch(() => {
          _pendingLocalSave = false;
          showToast("⚠️ Brak połączenia z serwerem — zmiany zapisane tymczasowo lokalnie");
        });
    }
  }

  function getTaskEstMinutes(t) {
    if (typeof t.estMinutes === "number" && t.estMinutes > 0) return t.estMinutes;
    const txt = `${t.title || ""} ${t.body || ""}`.toLowerCase();
    if (/kontakt|telefon|apple|prawnik|mail|sms|dzwon|weryfik|sprawdz|podgląd/.test(txt)) return 10;
    if (/notariusz|spotkanie|właściciel|apteka|zakupy/.test(txt)) return 45;
    if (/kampani|rezerwac|panel|proktolog|landing|strona|cennik|cml/.test(txt)) return 25;
    if (t.type === "Bug") return 10;
    if (t.priority === "Krytyczny") return 15;
    return t.id % 3 === 0 ? 5 : t.id % 3 === 1 ? 10 : 15;
  }

  async function syncFromDiskIfAvailable(opts = {}) {
    if (!location.protocol.startsWith("http") || _pendingLocalSave) return;
    try {
      const res = await fetch(API_TASKS_URL, { cache: "no-store" });
      if (res.status === 200) {
        const diskTasks = await res.json();
        if (Array.isArray(diskTasks)) {
          if (diskTasks.length === 0 && Array.isArray(tasks) && tasks.length > 0) {
            return;
          }
          const nextJson = JSON.stringify(diskTasks);
          const prevJson = JSON.stringify(tasks);
          if (nextJson === prevJson) {
            return;
          }
          tasks = diskTasks;
          localStorage.setItem(STORAGE_KEY, nextJson);
          render({ preserveScroll: true, gentle: Boolean(opts && opts.silent) });
          return;
        }
      }
      // First run: persist initial tasks to tasks.json on local disk
      if (!opts || !opts.silent) saveTasks();
    } catch (_) {}
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.add("hidden"), 2400);
  }

  function getFilteredTasks() {
    const q = filters.search.trim().toLowerCase();
    return tasks.filter((t) => {
      if (filters.type !== "ALL" && t.type !== filters.type) return false;
      if (filters.priority !== "ALL" && t.priority !== filters.priority) return false;
      if (q) {
        const hay = `#${t.id} ${t.title} ${t.body || ""} ${(t.labels || []).join(" ")} ${t.assignee || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderStats(list) {
    const total = list.length;
    const done = list.filter((t) => t.status === "Done").length;
    const inProg = list.filter((t) => t.status === "In Progress").length;
    const paused = list.filter((t) => t.status === "Paused").length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    statsEl.innerHTML = `
      <span class="stat-item">Widocznych zadań: <strong>${total}</strong></span>
      <span class="stat-item">W trakcie: <strong>${inProg}</strong></span>
      <span class="stat-item">Wstrzymane: <strong>${paused}</strong></span>
      <span class="stat-item">Gotowe: <strong>${done}</strong></span>
      <div class="progress-wrap">
        <span>Postęp: <strong>${pct}%</strong></span>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
      </div>
    `;
  }

  let boardZoom = Number(localStorage.getItem("managing_work_board_zoom_v1") || "0.85");
  if (!Number.isFinite(boardZoom) || boardZoom < 0.45 || boardZoom > 1.2) boardZoom = 0.85;
  let boardSymbolMode = localStorage.getItem("managing_work_board_symbols_v1") !== "0";
  let boardOnlyToday = localStorage.getItem("managing_work_board_today_v1") === "1";
  const TODAY_PLAN_LABEL = "Dziś · 2026-11-24";
  let lastProgressAt = Number(localStorage.getItem("managing_work_last_progress_v1") || String(Date.now()));

  function recordProgressAndReward(task, isDoneAction) {
    lastProgressAt = Date.now();
    localStorage.setItem("managing_work_last_progress_v1", String(lastProgressAt));
    if (!isDoneAction) return;
    const pts = task.priority === "Krytyczny" ? 50 : task.priority === "Wysoki" ? 25 : 10;
    const prev = Number(localStorage.getItem("managing_work_points_v1") || "0");
    const next = prev + pts;
    localStorage.setItem("managing_work_points_v1", String(next));
    const cheers = [
      `🏆 +${pts} pkt! Krok bliżej celu — świetna robota!`,
      `✨ +${pts} pkt! Jedno mniej, idziecie w górę!`,
      `🔥 +${pts} pkt! Tempo rośnie — tak trzymać!`,
      `💛 +${pts} pkt! Zrobione! Każde odhaczenie daje oddech.`,
    ];
    showToast(cheers[Math.floor(Math.random() * cheers.length)]);
  }

  function buildGoalPathWidget(allList, activeList) {
    const scope = boardOnlyToday ? activeList : allList;
    const total = Math.max(1, scope.length);
    const done = scope.filter((t) => t.status === "Done").length;
    const inProg = scope.filter((t) => t.status === "In Progress").length;
    const pct = Math.min(100, Math.round(((done + inProg * 0.35) / total) * 100));
    const exactPct = Math.round((done / total) * 100);
    const points = Number(localStorage.getItem("managing_work_points_v1") || "0") + done * 10;
    const minsIdle = Math.floor((Date.now() - lastProgressAt) / 60000);
    const isStale = minsIdle >= 30;
    const level =
      points >= 300 ? "👑 Mistrz Dnia" : points >= 150 ? "🚀 Rozpęd" : points >= 60 ? "⚡ W rytmie" : "🌱 Start";

    // Curve point along quadratic Bezier M 16 68 Q 165 62 324 14
    const t = Math.max(0.03, Math.min(0.98, pct / 100));
    const cx = Math.round((1 - t) * (1 - t) * 16 + 2 * (1 - t) * t * 165 + t * t * 324);
    const cy = Math.round((1 - t) * (1 - t) * 68 + 2 * (1 - t) * t * 62 + t * t * 14);

    return `
      <div class="bm-goal-strip">
        <div class="bm-goal-info">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="bm-goal-badge">${boardOnlyToday ? "🚨 PLAN AWARYJNY · 2026-11-24" : "📈 DROGA DO CELU"}</span>
            <span class="bm-reward-pill" title="System nagród za ukończone zadania">${level} · ${points} pkt</span>
            <span class="bm-idle-pill ${isStale ? "is-stale" : ""}" title="Czas od ostatniego postępu">
              ${isStale ? `⏰ ${minsIdle} min bez postępu — czas na 1 mały krok!` : `⏱️ Ostatni postęp: ${minsIdle} min temu`}
            </span>
          </div>
          <div style="font-size:12px;opacity:.85;margin-top:4px">
            Ukończone: <strong>${done}/${scope.length}</strong> (${exactPct}%) · W trakcie: <strong>${inProg}</strong> · Z każdym ✓ wykres pnie się do celu.
          </div>
        </div>
        <svg class="bm-goal-svg" viewBox="0 0 340 82" aria-label="Wykres drogi do celu">
          <defs>
            <linearGradient id="bmGoalLine" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#38bdf8" />
              <stop offset="55%" stop-color="#fbbf24" />
              <stop offset="100%" stop-color="#22c55e" />
            </linearGradient>
            <linearGradient id="bmGoalFill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="rgba(34,197,94,0.28)" />
              <stop offset="100%" stop-color="rgba(34,197,94,0.0)" />
            </linearGradient>
          </defs>
          <path d="M 16 68 Q 165 62 324 14 L 324 76 L 16 76 Z" fill="url(#bmGoalFill)" />
          <path d="M 16 68 Q 165 62 324 14" fill="none" stroke="rgba(148,163,184,0.28)" stroke-width="4" stroke-linecap="round" />
          <path d="M 16 68 Q 165 62 324 14" fill="none" stroke="url(#bmGoalLine)" stroke-width="4.5" stroke-linecap="round" pathLength="100" stroke-dasharray="${Math.max(4, pct)} 100" />
          <circle cx="324" cy="14" r="5.5" fill="#22c55e" />
          <text x="318" y="30" text-anchor="end" fill="#86efac" font-size="9.5" font-weight="800">🎯 CEL</text>
          <circle cx="${cx}" cy="${cy}" r="7" fill="#fbbf24" stroke="#0f172a" stroke-width="2.5" />
          <text x="${Math.min(285, Math.max(36, cx))}" y="${Math.max(12, cy - 11)}" text-anchor="middle" fill="#fef08a" font-size="9.5" font-weight="800">TU (${pct}%)</text>
        </svg>
      </div>
    `;
  }

  function ensureBoardSignalsStyles() {
    if (document.getElementById("bm-board-signals-styles")) return;
    const style = document.createElement("style");
    style.id = "bm-board-signals-styles";
    style.textContent = `
      .bm-board-toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 12px;
        padding: 10px 14px;
        border-radius: 14px;
        background: var(--surface);
        border: 1px solid var(--border);
      }
      .bm-board-zoom-group, .bm-board-legend {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        font-size: 12px;
      }
      .bm-zoom-btn {
        background: var(--surface-2);
        color: var(--text);
        border: 1px solid var(--border);
        border-radius: 8px;
        padding: 4px 9px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        transition: all .15s ease;
      }
      .bm-zoom-btn:hover, .bm-zoom-btn.active {
        background: var(--accent, #3b82f6);
        color: #fff;
        border-color: transparent;
      }
      .bm-board-stage {
        overflow: auto;
        border-radius: 14px;
        padding-bottom: 16px;
      }
      .bm-board-scaled {
        transform-origin: top left;
        transition: transform .18s cubic-bezier(.22,1,.36,1);
      }
      .card.bm-sig-card {
        position: relative;
        padding: 10px 12px 34px 14px;
        border-left: 4px solid #64748b;
        transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
      }
      .card.bm-sig-card[data-status="Todo"] { border-left-color: #64748b; }
      .card.bm-sig-card[data-status="In Progress"] {
        border-left-color: #22c55e;
        box-shadow: 0 0 0 1px rgba(34,197,94,.28);
      }
      .card.bm-sig-card[data-status="Paused"] { border-left-color: #a855f7; }
      .card.bm-sig-card[data-status="Done"] {
        border-left-color: #10b981;
        opacity: 0.72;
      }
      .card.bm-sig-card[data-status="Done"]:hover { opacity: 1; }
      .card.bm-sig-card[data-prio="Krytyczny"] {
        box-shadow: 0 0 0 1.5px rgba(239,68,68,.55), 0 4px 14px rgba(239,68,68,.14);
      }
      .card.bm-sig-card[data-prio="Wysoki"] {
        box-shadow: 0 0 0 1px rgba(245,158,11,.42);
      }
      .bm-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-bottom: 5px;
      }
      .bm-card-id {
        font-size: 11px;
        font-weight: 700;
        color: var(--muted);
        display: inline-flex;
        align-items: center;
        gap: 5px;
      }
      .bm-prio-trigger {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 26px;
        height: 24px;
        padding: 0 6px;
        border-radius: 999px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        font-size: 13px;
        line-height: 1;
        cursor: pointer;
        transition: transform .12s ease, background .15s ease;
      }
      .bm-prio-trigger:hover { transform: scale(1.12); }
      .bm-prio-trigger.prio-crit {
        background: rgba(239,68,68,.18);
        border-color: rgba(239,68,68,.7);
        color: #f87171;
        font-weight: 800;
        animation: bm-pulse-crit 1.6s infinite;
      }
      .bm-prio-trigger.prio-warn {
        background: rgba(245,158,11,.18);
        border-color: rgba(245,158,11,.65);
        color: #fbbf24;
      }
      @keyframes bm-pulse-crit {
        0%, 100% { box-shadow: 0 0 0 0 rgba(239,68,68,.45); }
        50% { box-shadow: 0 0 0 5px rgba(239,68,68,0); }
      }
      .bm-card-title-compact {
        font-size: 13px;
        font-weight: 600;
        line-height: 1.32;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .bm-card-actions-br {
        position: absolute;
        right: 8px;
        bottom: 6px;
        display: inline-flex;
        align-items: center;
        gap: 4px;
      }
      .bm-quick-btn {
        width: 24px;
        height: 24px;
        border-radius: 7px;
        border: 1px solid var(--border);
        background: var(--surface-2);
        color: var(--text);
        font-size: 12px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: transform .12s ease, background .15s ease, color .15s ease;
      }
      .bm-quick-btn:hover { transform: scale(1.12); }
      .bm-quick-play {
        color: #22c55e;
        border-color: rgba(34,197,94,.45);
        background: rgba(34,197,94,.12);
      }
      .bm-quick-play.active, .bm-quick-play:hover {
        background: #22c55e;
        color: #052e16;
        border-color: #22c55e;
      }
      .bm-quick-done {
        color: #10b981;
        border-color: rgba(16,185,129,.4);
      }
      .bm-quick-done.active, .bm-quick-done:hover {
        background: #10b981;
        color: #fff;
        border-color: #10b981;
      }
      .bm-quick-pause:hover, .bm-quick-pause.active {
        background: #a855f7;
        color: #fff;
        border-color: #a855f7;
      }
      .bm-sync-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 11px;
        font-weight: 600;
        background: rgba(34,197,94,.12);
        color: #4ade80;
        border: 1px solid rgba(34,197,94,.3);
      }
      .bm-today-btn {
        background: linear-gradient(135deg, rgba(245,158,11,.22), rgba(239,68,68,.22));
        color: #fde68a;
        border: 1.5px solid rgba(245,158,11,.65);
        border-radius: 10px;
        padding: 5px 11px;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
        transition: all .15s ease;
      }
      .bm-today-btn.active {
        background: linear-gradient(135deg, #f59e0b, #ef4444);
        color: #fff;
        border-color: #fde68a;
        box-shadow: 0 4px 16px rgba(239,68,68,.35);
      }
      .bm-goal-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 12px;
        padding: 12px 16px;
        border-radius: 16px;
        background: linear-gradient(135deg, rgba(15,23,42,.95), rgba(30,41,59,.88));
        border: 1.5px solid rgba(245,158,11,.38);
        color: #f8fafc;
      }
      .bm-goal-info { flex: 1 1 260px; }
      .bm-goal-badge {
        font-size: 11px;
        font-weight: 800;
        letter-spacing: .05em;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(245,158,11,.2);
        color: #fde68a;
      }
      .bm-reward-pill {
        font-size: 11px;
        font-weight: 800;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(34,197,94,.18);
        color: #86efac;
        border: 1px solid rgba(34,197,94,.4);
      }
      .bm-idle-pill {
        font-size: 11px;
        font-weight: 700;
        padding: 3px 9px;
        border-radius: 999px;
        background: rgba(148,163,184,.14);
        color: #cbd5e1;
      }
      .bm-idle-pill.is-stale {
        background: rgba(239,68,68,.24);
        color: #fecaca;
        border: 1px solid rgba(239,68,68,.65);
      }
      .bm-goal-svg {
        width: 320px;
        max-width: 100%;
        height: 76px;
        flex-shrink: 0;
      }
    `;
    document.head.appendChild(style);
  }

  function getPrioritySignal(prio) {
    if (prio === "Krytyczny") {
      return { icon: "❗", cls: "prio-crit", tip: "JUŻ (Krytyczny) — kliknij, aby zmienić pilność" };
    }
    if (prio === "Wysoki") {
      return { icon: "⚠️", cls: "prio-warn", tip: "Przyspieszony (Wysoki) — kliknij, aby zmienić pilność" };
    }
    if (prio === "Niski") {
      return { icon: "○", cls: "", tip: "Niski — kliknij, aby podbić pilność" };
    }
    return { icon: "●", cls: "", tip: "Standardowy — kliknij, aby ustawić ⚠️ Przyspieszony lub ❗ JUŻ" };
  }

  function cyclePriority(prio) {
    if (prio === "Średni" || !prio) return "Wysoki";
    if (prio === "Wysoki") return "Krytyczny";
    if (prio === "Krytyczny") return "Niski";
    return "Średni";
  }

  function parseChecklistFromBody(body) {
    const raw = String(body || "").replace(/\r/g, "");
    if (!raw.trim()) return [];
    const items = [];
    const lines = raw.split("\n");
    for (const line of lines) {
      const cbMatch = line.match(/^\s*(?:[-*•–—]\s*)?\[([ xX✓])\]\s+(.+)$/);
      if (cbMatch) {
        items.push({ text: cbMatch[2].trim(), done: cbMatch[1].trim() !== "" });
        continue;
      }
      const bulletMatch = line.match(/^\s*(?:[-*•–—]|\d+[.)])\s+(.+)$/);
      if (bulletMatch && bulletMatch[1].trim().length >= 2) {
        items.push({ text: bulletMatch[1].trim(), done: false });
      }
    }
    return items.slice(0, 12);
  }

  function getTaskChecklist(t) {
    if (Array.isArray(t.checklist) && t.checklist.length > 0) {
      return t.checklist
        .map((it) =>
          typeof it === "string"
            ? { text: it.trim(), done: false }
            : { text: String(it && it.text ? it.text : "").trim(), done: Boolean(it && it.done) }
        )
        .filter((it) => it.text.length > 0);
    }
    return parseChecklistFromBody(t.body);
  }

  function syncChecklistIntoBody(bodyText, items) {
    const cleanItems = (items || []).filter((it) => it && String(it.text || "").trim());
    if (!cleanItems.length) return String(bodyText || "").trim();
    const lines = String(bodyText || "").replace(/\r/g, "").split("\n");
    const nonChecklist = lines.filter((line) => {
      const tr = line.trim();
      if (!tr) return false;
      if (/^(?:[-*•–—]\s*)?\[[ xX✓]\]\s+/.test(tr)) return false;
      if (/^(?:[-*•–—]|\d+[.)])\s+/.test(tr)) return false;
      return true;
    });
    const checklistLines = cleanItems.map((it) => `- [${it.done ? "x" : " "}] ${String(it.text).trim()}`);
    return nonChecklist.length
      ? nonChecklist.join("\n") + "\n\n" + checklistLines.join("\n")
      : checklistLines.join("\n");
  }

  function splitPolishCommandToChecklist(rawText) {
    const clean = String(rawText || "").replace(/\r/g, "").trim();
    if (!clean) return { suggestedTitle: "", items: [] };
    const existing = parseChecklistFromBody(clean);
    if (existing.length >= 2) {
      const first = existing[0].text;
      return {
        suggestedTitle: first.length > 72 ? first.slice(0, 69).trimEnd() + "…" : first,
        items: existing.map((x) => x.text),
      };
    }
    const normalized = clean
      .replace(/\b(?:po pierwsze|po drugie|po trzecie|po czwarte|po piąte|następnie|potem|a potem|kolejno|dodatkowo|jeszcze trzeba|trzeba też|a także|oraz dodatkowo|na koniec|i jeszcze)\b[:,]?\s*/gi, "\n")
      .replace(/[;•]+/g, "\n")
      .replace(/([.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/g, "$1\n");

    const rawParts = normalized
      .split("\n")
      .flatMap((part) => {
        const trimmed = part.trim();
        if (trimmed.length > 70) {
          return trimmed.split(/,\s+(?=(?:zrobić|dodać|sprawdzić|wysłać|napisać|przygotować|ustawić|poprawić|zaktualizować|skontaktować|zadzwonić|wypchnąć|wdrożyć|przetestować|zweryfikować|utworzyć|usunąć|zmienić|podpiąć|skonfigurować))/i);
        }
        return [trimmed];
      })
      .map((x) => x.replace(/^[,\.\-–—\s]+|[,;\s]+$/g, "").trim())
      .filter((x) => x.length >= 3);

    const seen = new Set();
    const items = [];
    for (const part of rawParts) {
      const formatted = part.charAt(0).toUpperCase() + part.slice(1);
      const key = formatted.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        items.push(formatted.slice(0, 140));
      }
      if (items.length >= 10) break;
    }
    const first = items[0] || clean.slice(0, 72);
    return {
      suggestedTitle: first.length > 72 ? first.slice(0, 69).trimEnd() + "…" : first,
      items,
    };
  }

  function renderBoard(list) {
    ensureBoardSignalsStyles();

    const todayList = list.filter(
      (t) => (Array.isArray(t.labels) && t.labels.includes(TODAY_PLAN_LABEL)) || t.startDate === "2026-11-24"
    );
    const activeList = boardOnlyToday ? todayList : list;

    const wrapper = document.createElement("div");

    // Goal Progress Chart + Motivation Rewards Banner
    const goalHost = document.createElement("div");
    goalHost.innerHTML = buildGoalPathWidget(list, activeList);

    // Top control bar: Plan Awaryjny Dziś + Zoom + Symbol Mode + Visual Legend + Auto-Sync
    const toolbar = document.createElement("div");
    toolbar.className = "bm-board-toolbar";
    toolbar.innerHTML = `
      <div class="bm-board-zoom-group">
        <button type="button" class="bm-today-btn ${boardOnlyToday ? "active" : ""}" id="bm-toggle-today" title="Pokaż wyłącznie dzisiejszy Plan Awaryjny (2026-11-24)">
          🚨 Plan Awaryjny · Dziś 2026-11-24 (${todayList.length})
        </button>
        <span style="font-weight:700;opacity:.85;margin-left:4px">🔍</span>
        <button type="button" class="bm-zoom-btn" id="bm-zoom-out" title="Oddal">−</button>
        <input type="range" id="bm-zoom-slider" min="45" max="115" step="5" value="${Math.round(boardZoom * 100)}" style="width:82px;accent-color:#3b82f6" />
        <button type="button" class="bm-zoom-btn" id="bm-zoom-in" title="Przybliż">+</button>
        <span id="bm-zoom-label" style="min-width:36px;font-weight:700;text-align:center">${Math.round(boardZoom * 100)}%</span>
        <button type="button" class="bm-zoom-btn ${Math.round(boardZoom * 100) === 55 ? "active" : ""}" data-zoom-preset="0.55" title="Widok całej tablicy z oddalenia">Lot ptaka</button>
        <button type="button" class="bm-zoom-btn ${Math.round(boardZoom * 100) === 100 ? "active" : ""}" data-zoom-preset="1.00">100%</button>
        <button type="button" class="bm-zoom-btn ${boardSymbolMode ? "active" : ""}" id="bm-toggle-symbols" title="Mniej tekstu, wyraźniejsze symbole statusu i pilności">
          ${boardSymbolMode ? "🎯 Symbole: WŁ" : "📝 Pełny"}
        </button>
      </div>
      <div class="bm-board-legend">
        <span title="Przyspieszony">⚠️ Pilne</span>
        <span title="Natychmiast">❗ JUŻ</span>
        <span title="Kliknij w prawym dolnym rogu, aby uruchomić">▶ Start</span>
        <span title="Zrobione (+punkty)">✓ Gotowe</span>
        <span class="bm-sync-pill" title="Automatyczna synchronizacja co 4 sekundy">● Auto-sync</span>
      </div>
    `;

    const stage = document.createElement("div");
    stage.className = "bm-board-stage";

    const scaled = document.createElement("div");
    scaled.className = "bm-board-scaled";
    const applyBoardZoom = (z) => {
      boardZoom = Math.min(1.15, Math.max(0.45, Number(z)));
      localStorage.setItem("managing_work_board_zoom_v1", String(boardZoom));
      scaled.style.transform = `scale(${boardZoom})`;
      scaled.style.width = `${100 / boardZoom}%`;
      const lbl = toolbar.querySelector("#bm-zoom-label");
      const sl = toolbar.querySelector("#bm-zoom-slider");
      if (lbl) lbl.textContent = `${Math.round(boardZoom * 100)}%`;
      if (sl) sl.value = String(Math.round(boardZoom * 100));
    };

    const board = document.createElement("div");
    board.className = "board";

    const COL_ICONS = {
      Todo: "📋",
      "In Progress": "▶",
      Paused: "⏸",
      Done: "✅",
    };

    COLUMNS.forEach((col) => {
      const colTasks = activeList.filter((t) => t.status === col.key);
      const colEl = document.createElement("div");
      colEl.className = "column";
      colEl.dataset.status = col.key;

      colEl.addEventListener("dragover", (e) => {
        e.preventDefault();
        colEl.classList.add("drag-over");
      });
      colEl.addEventListener("dragleave", () => colEl.classList.remove("drag-over"));
      colEl.addEventListener("drop", (e) => {
        e.preventDefault();
        colEl.classList.remove("drag-over");
        if (draggedId == null) return;
        const t = tasks.find((x) => x.id === draggedId);
        if (t && t.status !== col.key) {
          t.status = col.key;
          saveTasks();
          render();
          showToast(`Przeniesiono #${t.id} → ${col.label}`);
        }
        draggedId = null;
      });

      colEl.innerHTML = `
        <div class="column-header">
          <span class="column-title">
            <span class="status-dot ${col.css}"></span>
            <span>${COL_ICONS[col.key] || ""} ${col.label}</span>
          </span>
          <span class="count-badge">${colTasks.length}</span>
        </div>
      `;

      colTasks.forEach((t) => {
        const sig = getPrioritySignal(t.priority);
        const estMin = getTaskEstMinutes(t);
        const estBadgeHtml = `<span class="est-time-pill ${t.status === "Done" ? "is-done" : ""}" title="Szacowany realny czas wykonania">${t.status === "Done" ? "✓" : "⏱"} ${estMin} min</span>`;
        const card = document.createElement("article");
        card.className = "card bm-sig-card";
        card.dataset.status = t.status;
        card.dataset.prio = t.priority || "Średni";
        card.draggable = true;
        card.addEventListener("dragstart", () => {
          draggedId = t.id;
          card.classList.add("dragging");
        });
        card.addEventListener("dragend", () => card.classList.remove("dragging"));
        card.addEventListener("click", () => openModal(t.id));

        const labelsHtml = boardSymbolMode
          ? ""
          : `<div class="card-meta" style="margin-top:6px">
              <span class="badge type-${escapeHtml(t.type)}">${escapeHtml(t.type)}</span>
              ${(t.labels || []).slice(0, 2).map((l) => `<span class="badge" style="background:var(--surface-2);color:var(--muted)">${escapeHtml(l)}</span>`).join("")}
            </div>`;

        card.innerHTML = `
          <div class="bm-card-head">
            <span class="bm-card-id">
              <span>#${t.id}</span>
              ${t.assignee ? `<span style="opacity:.75">· ${escapeHtml(t.assignee.split(" ")[0])}</span>` : ""}
              ${estBadgeHtml}
            </span>
            <button type="button" class="bm-prio-trigger ${sig.cls}" data-action="prio" title="${sig.tip}">
              ${sig.icon}
            </button>
          </div>
          <div class="bm-card-title-compact" title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</div>
          ${(() => {
            const items = getTaskChecklist(t);
            if (!items.length) return "";
            const doneCnt = items.filter((it) => it.done).length;
            const visible = items.slice(0, 5);
            const extra = items.length - visible.length;
            return `<div class="bm-card-checklist" data-checklist-card="${t.id}">
              <div class="bm-card-checklist-head">
                <span>📋 Zadania</span>
                <span>${doneCnt}/${items.length}</span>
              </div>
              <ul class="bm-card-checklist-list">
                ${visible.map((it, idx) => `
                  <li class="bm-card-checklist-item ${it.done ? "is-done" : ""}" data-check-idx="${idx}" title="Kliknij, aby odhaczyć punkt">
                    <span class="bm-card-checklist-check" aria-hidden="true">${it.done ? "✓" : ""}</span>
                    <span class="bm-card-checklist-text">${escapeHtml(it.text)}</span>
                  </li>`).join("")}
              </ul>
              ${extra > 0 ? `<div class="bm-card-checklist-more">+${extra} więcej w szczegółach…</div>` : ""}
            </div>`;
          })()}
          ${labelsHtml}
          <div class="bm-card-actions-br">
            ${t.url ? `<button type="button" class="bm-quick-btn" data-action="preview" title="Podgląd strony">👁️</button>` : ""}
            <button type="button" class="bm-quick-btn bm-quick-pause ${t.status === "Paused" ? "active" : ""}" data-action="pause" title="Wstrzymaj">⏸</button>
            <button type="button" class="bm-quick-btn bm-quick-done ${t.status === "Done" ? "active" : ""}" data-action="done" title="Oznacz jako Gotowe ✓">✓</button>
            <button type="button" class="bm-quick-btn bm-quick-play ${t.status === "In Progress" ? "active" : ""}" data-action="start" title="Uruchom / W trakcie ▶">▶</button>
          </div>
        `;

        card.querySelectorAll(".bm-card-checklist-item").forEach((li) => {
          li.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const idx = Number(li.dataset.checkIdx);
            const listItems = getTaskChecklist(t);
            if (!listItems[idx]) return;
            listItems[idx].done = !listItems[idx].done;
            t.checklist = listItems;
            t.body = syncChecklistIntoBody(t.body, listItems);
            saveTasks();
            render();
            const doneCount = listItems.filter((x) => x.done).length;
            showToast(`#${t.id} punkt ${listItems[idx].done ? "odhaczony ✓" : "otwarty"} (${doneCount}/${listItems.length})`);
          });
        });

        card.querySelector('[data-action="prio"]').addEventListener("click", (ev) => {
          ev.stopPropagation();
          t.priority = cyclePriority(t.priority);
          saveTasks();
          render();
          const nextSig = getPrioritySignal(t.priority);
          showToast(`#${t.id} pilność: ${nextSig.icon} ${t.priority}`);
        });

        const prevBtn = card.querySelector('[data-action="preview"]');
        if (prevBtn) {
          prevBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            openFullscreenPreview(t);
          });
        }

        card.querySelector('[data-action="start"]').addEventListener("click", (ev) => {
          ev.stopPropagation();
          t.status = t.status === "In Progress" ? "Todo" : "In Progress";
          saveTasks();
          render();
          showToast(t.status === "In Progress" ? `▶ #${t.id} uruchomione (W trakcie)` : `↩ #${t.id} → Do zrobienia`);
        });

        card.querySelector('[data-action="done"]').addEventListener("click", (ev) => {
          ev.stopPropagation();
          t.status = t.status === "Done" ? "In Progress" : "Done";
          saveTasks();
          render();
          if (t.status === "Done") {
            recordProgressAndReward(t, true);
          } else {
            showToast(`▶ #${t.id} przywrócone do W trakcie`);
          }
        });

        card.querySelector('[data-action="pause"]').addEventListener("click", (ev) => {
          ev.stopPropagation();
          t.status = t.status === "Paused" ? "In Progress" : "Paused";
          saveTasks();
          render();
          showToast(t.status === "Paused" ? `⏸ #${t.id} wstrzymane` : `▶ #${t.id} wznowione`);
        });

        colEl.appendChild(card);
      });

      board.appendChild(colEl);
    });

    scaled.appendChild(board);
    stage.appendChild(scaled);
    wrapper.appendChild(goalHost);
    wrapper.appendChild(toolbar);
    wrapper.appendChild(stage);

    applyBoardZoom(boardZoom);

    toolbar.querySelector("#bm-toggle-today").addEventListener("click", () => {
      boardOnlyToday = !boardOnlyToday;
      localStorage.setItem("managing_work_board_today_v1", boardOnlyToday ? "1" : "0");
      render();
    });

    toolbar.querySelector("#bm-zoom-out").addEventListener("click", () => applyBoardZoom(boardZoom - 0.1));
    toolbar.querySelector("#bm-zoom-in").addEventListener("click", () => applyBoardZoom(boardZoom + 0.1));
    toolbar.querySelector("#bm-zoom-slider").addEventListener("input", (ev) => {
      applyBoardZoom(Number(ev.target.value) / 100);
    });
    toolbar.querySelectorAll("[data-zoom-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyBoardZoom(Number(btn.dataset.zoomPreset));
        render();
      });
    });
    toolbar.querySelector("#bm-toggle-symbols").addEventListener("click", () => {
      boardSymbolMode = !boardSymbolMode;
      localStorage.setItem("managing_work_board_symbols_v1", boardSymbolMode ? "1" : "0");
      render();
    });
    stage.addEventListener(
      "wheel",
      (ev) => {
        if (ev.ctrlKey || ev.metaKey) {
          ev.preventDefault();
          applyBoardZoom(boardZoom + (ev.deltaY < 0 ? 0.06 : -0.06));
        }
      },
      { passive: false }
    );

    contentEl.innerHTML = "";
    contentEl.appendChild(wrapper);
  }

  function renderTable(list) {
    const sorted = [...list].sort((a, b) => {
      const av = a[sortField] ?? "";
      const bv = b[sortField] ?? "";
      const cmp = typeof av === "number" ? av - bv : String(av).localeCompare(String(bv), "pl");
      return sortAsc ? cmp : -cmp;
    });

    const wrap = document.createElement("div");
    wrap.className = "table-wrap";
    wrap.innerHTML = `
      <table>
        <thead>
          <tr>
            <th data-sort="id">#</th>
            <th data-sort="title">Zadanie</th>
            <th data-sort="status">Status</th>
            <th data-sort="priority">Priorytet</th>
            <th data-sort="type">Typ</th>
            <th data-sort="startDate">Start</th>
            <th data-sort="endDate">Koniec</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map((t) => `
            <tr data-id="${t.id}">
              <td>#${t.id}</td>
              <td><span class="row-title" data-open="${t.id}">${escapeHtml(t.title)}</span></td>
              <td>
                <select class="select inline-status" data-id="${t.id}">
                  ${COLUMNS.map((c) => `<option value="${c.key}" ${t.status === c.key ? "selected" : ""}>${c.label}</option>`).join("")}
                </select>
              </td>
              <td><span class="badge prio-${escapeHtml(t.priority)}">${escapeHtml(t.priority)}</span></td>
              <td><span class="badge type-${escapeHtml(t.type)}">${escapeHtml(t.type)}</span></td>
              <td>${escapeHtml(t.startDate || "—")}</td>
              <td>${escapeHtml(t.endDate || "—")}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;

    wrap.querySelectorAll("th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const f = th.dataset.sort;
        if (sortField === f) sortAsc = !sortAsc;
        else { sortField = f; sortAsc = true; }
        render();
      });
    });

    wrap.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openModal(Number(el.dataset.open)));
    });

    wrap.querySelectorAll(".inline-status").forEach((sel) => {
      sel.addEventListener("change", () => {
        const t = tasks.find((x) => x.id === Number(sel.dataset.id));
        if (t) {
          t.status = sel.value;
          saveTasks();
          render();
          showToast(`Zmieniono status #${t.id}`);
        }
      });
    });

    contentEl.innerHTML = "";
    contentEl.appendChild(wrap);
  }

  let roadmapMode = "waterfall";

  function renderRoadmap(list) {
    const prioRank = { Krytyczny: 0, Wysoki: 1, Średni: 2, Niski: 3 };
    const statusRank = { Done: 0, "In Progress": 1, Todo: 2, Paused: 3 };

    const items = list
      .filter((t) => t.startDate && t.endDate)
      .slice()
      .sort((a, b) => {
        if (roadmapMode === "waterfall") {
          const sr = (statusRank[a.status] ?? 9) - (statusRank[b.status] ?? 9);
          if (sr !== 0) return sr;
          const pr = (prioRank[a.priority] ?? 9) - (prioRank[b.priority] ?? 9);
          if (pr !== 0) return pr;
          const ed = (a.endDate || "").localeCompare(b.endDate || "");
          if (ed !== 0) return ed;
          return a.id - b.id;
        }
        return a.endDate.localeCompare(b.endDate) || a.id - b.id;
      });

    if (!items.length) {
      contentEl.innerHTML = `<div class="roadmap"><p style="color:var(--muted)">Brak zadań z ustawioną datą startu i końca.</p></div>`;
      return;
    }

    const minMs = Math.min(...items.map((t) => Date.parse(t.startDate)));
    const maxMs = Math.max(...items.map((t) => Date.parse(t.endDate)));
    const span = Math.max(maxMs - minMs, 86400000);
    const fmt = (ms) => new Date(ms).toISOString().slice(0, 10);
    const midMs = minMs + span / 2;

    const colColor = Object.fromEntries(COLUMNS.map((c) => [c.key, c.color]));
    const estList = items.map((t) => Math.max(getTaskEstMinutes(t), 15));
    const totalMin = Math.max(estList.reduce((acc, m) => acc + m, 0), 60);
    const totalHrs = (totalMin / 60).toFixed(1).replace(".", ",");
    const remainingMin = items.reduce((acc, t, idx) => (t.status === "Done" ? acc : acc + estList[idx]), 0);
    const remainingHrs = (remainingMin / 60).toFixed(1).replace(".", ",");

    const formatCumOffset = (mins) => {
      const h = Math.floor(mins / 60);
      const m = Math.round(mins % 60);
      if (h === 0) return `${m} min`;
      return m === 0 ? `${h}h` : `${h}h ${m}m`;
    };

    let cumMin = 0;
    const rowsHtml = items.map((t, idx) => {
      const estMin = estList[idx];
      const bg = colColor[t.status] || "#3b82f6";
      const isDone = t.status === "Done";
      const sparkleCls = isDone ? "is-done-bar" : "is-sparkle-bar";

      let left = 0;
      let width = 12;
      let finishLabel = "";

      if (roadmapMode === "waterfall") {
        // Krzywa opadająca (Gantt / waterfall): każde zadanie startuje kaskadowo po poprzednim
        // i ma zwartą szerokość proporcjonalną do czasu trwania — nigdy na całą szerokość sekcji.
        const maxTrack = 82;
        const rawStart = (cumMin / totalMin) * maxTrack;
        const rawW = (estMin / totalMin) * maxTrack;
        width = Math.max(Math.min(rawW, 18), 6.5);
        left = Math.min(rawStart, maxTrack - width);
        cumMin += estMin;
        const endDateShort = (t.endDate || "").slice(5);
        finishLabel = isDone
          ? `✓ Zakończono · ${endDateShort}`
          : `🏁 Koniec: ${endDateShort} (+${formatCumOffset(cumMin)})`;
      } else {
        const s = Date.parse(t.startDate);
        const e = Math.max(Date.parse(t.endDate), s + 86400000 * 0.5);
        left = ((s - minMs) / span) * 84;
        width = Math.max(Math.min(((e - s) / span) * 84, 84 - left), 10);
        finishLabel = `🏁 ${t.endDate.slice(5)}`;
      }

      const endTagLeft = Math.min(left + width + 0.9, 83.5);

      return `
        <div class="roadmap-row ${isDone ? "is-done-row" : ""}">
          <div class="roadmap-label" data-open="${t.id}" title="${escapeHtml(t.title)}">
            <strong>#${t.id}</strong>
            <span class="roadmap-title-text">${escapeHtml(t.title)}</span>
            <span class="est-time-pill ${isDone ? "is-done" : ""}">${isDone ? "✓" : "⏱"} ${estMin} min</span>
          </div>
          <div class="roadmap-track">
            <div class="roadmap-bar ${sparkleCls}" data-open="${t.id}" style="left:${left.toFixed(2)}%;width:${width.toFixed(2)}%;background:${bg}" title="${escapeHtml(t.title)} — ${finishLabel}">
              <span>${estMin}m</span>
            </div>
            <span class="roadmap-end-tag ${isDone ? "is-done" : ""}" style="left:${endTagLeft.toFixed(2)}%">${escapeHtml(finishLabel)}</span>
          </div>
        </div>
      `;
    }).join("");

    const container = document.createElement("div");
    container.className = "roadmap";
    container.innerHTML = `
      <div class="roadmap-mode-bar">
        <div class="roadmap-mode-left">
          <button type="button" class="btn btn-sm ${roadmapMode === "waterfall" ? "btn-primary" : "btn-secondary"}" data-rm-mode="waterfall">📉 Krzywa opadająca (kiedy się skończą)</button>
          <button type="button" class="btn btn-sm ${roadmapMode === "calendar" ? "btn-primary" : "btn-secondary"}" data-rm-mode="calendar">📅 Widok dat kalendarzowych</button>
        </div>
        <div class="roadmap-summary-pill">
          Łącznie: <strong>${items.length} zadań</strong> · czas całkowity ~<strong>${totalHrs}h</strong> · pozostało ~<strong>${remainingHrs}h</strong>
        </div>
      </div>
      <div class="roadmap-header">
        <span>Zadanie (${roadmapMode === "waterfall" ? "kolejność realizacji → krzywa opadająca" : "sortowane po dacie końca"})</span>
        <div class="roadmap-dates">
          ${roadmapMode === "waterfall"
            ? `<span>Start (0h)</span><span>25%</span><span>50%</span><span>75%</span><span>Finał (${fmt(maxMs)} · ~${totalHrs}h)</span>`
            : `<span>${fmt(minMs)}</span><span>${fmt(midMs)}</span><span>${fmt(maxMs)}</span>`
          }
        </div>
      </div>
      ${rowsHtml}
    `;

    container.querySelectorAll("[data-rm-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        roadmapMode = btn.dataset.rmMode;
        renderRoadmap(list);
      });
    });

    container.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openModal(Number(el.dataset.open)));
    });

    contentEl.innerHTML = "";
    contentEl.appendChild(container);
  }

  // ===== MindNode / Mind Map View =====
  function buildMindMapTree(list) {
    const doneCount = list.filter((t) => t.status === "Done").length;
    const pct = list.length ? Math.round((doneCount / list.length) * 100) : 0;

    let groups = [];
    if (mindmapGroupBy === "status") {
      groups = COLUMNS.map((c) => ({
        id: `branch-status-${c.key}`,
        label: c.label,
        color: c.color,
        defaults: { status: c.key },
        items: list.filter((t) => t.status === c.key),
      }));
    } else if (mindmapGroupBy === "type") {
      const types = [
        { key: "Feature", label: "Funkcje (Feature)", color: "#3b82f6" },
        { key: "Task", label: "Zadania (Task)", color: "#a855f7" },
        { key: "Bug", label: "Błędy (Bug)", color: "#ef4444" },
      ];
      groups = types.map((tp) => ({
        id: `branch-type-${tp.key}`,
        label: tp.label,
        color: tp.color,
        defaults: { type: tp.key },
        items: list.filter((t) => t.type === tp.key),
      }));
    } else if (mindmapGroupBy === "priority") {
      const prios = [
        { key: "Wysoki", label: "Priorytet: Wysoki", color: "#ef4444" },
        { key: "Średni", label: "Priorytet: Średni", color: "#f59e0b" },
        { key: "Niski", label: "Priorytet: Niski", color: "#64748b" },
      ];
      groups = prios.map((p) => ({
        id: `branch-prio-${p.key}`,
        label: p.label,
        color: p.color,
        defaults: { priority: p.key },
        items: list.filter((t) => t.priority === p.key),
      }));
    } else {
      // Group by first label / module
      const labelMap = new Map();
      list.forEach((t) => {
        const key = (t.labels && t.labels.length) ? t.labels[0] : "Ogólne";
        if (!labelMap.has(key)) labelMap.set(key, []);
        labelMap.get(key).push(t);
      });
      let idx = 0;
      labelMap.forEach((items, key) => {
        groups.push({
          id: `branch-label-${key}`,
          label: key,
          color: MINDMAP_PALETTE[idx % MINDMAP_PALETTE.length],
          defaults: key === "Ogólne" ? {} : { labels: [key] },
          items,
        });
        idx++;
      });
      if (!groups.length) {
        groups.push({
          id: "branch-label-Ogólne",
          label: "Ogólne",
          color: MINDMAP_PALETTE[0],
          defaults: {},
          items: [],
        });
      }
    }

    // Helper: build nested task tree inside a branch using optional parentId
    function buildTaskSubtree(items, branchColor) {
      const byId = new Map(items.map((t) => [t.id, t]));
      const childrenMap = new Map();
      const topItems = [];

      items.forEach((t) => {
        if (t.parentId && byId.has(t.parentId) && t.parentId !== t.id) {
          if (!childrenMap.has(t.parentId)) childrenMap.set(t.parentId, []);
          childrenMap.get(t.parentId).push(t);
        } else {
          topItems.push(t);
        }
      });

      const visited = new Set();
      function toNode(t, depth) {
        if (visited.has(t.id)) return null;
        visited.add(t.id);
        const kids = (childrenMap.get(t.id) || [])
          .map((c) => toNode(c, depth + 1))
          .filter(Boolean);
        const titleLen = (t.title || "").length;
        const nodeId = `task-${t.id}`;
        const m = mindmapMedia[nodeId];
        const prioSizeBonus = t.priority === "Krytyczny" ? 80 : t.priority === "Wysoki" ? 40 : 0;
        const fontGrow = Math.max(1, mindmapFontScale / 1.15);
        const trailMeta = typeof t.flowTrailOrder === "number" ? getPatientTrailMeta(t.flowTrailOrder) : null;
        const estHeight = Math.round(((titleLen > 18 ? 220 : 190) + (t.priority === "Krytyczny" ? 16 : 0) + (trailMeta ? 34 : 0) + (m && m.image ? 140 : 0)) * Math.min(1.55, fontGrow));
        return {
          id: nodeId,
          kind: "task",
          task: t,
          label: t.title,
          color: trailMeta ? trailMeta.color : branchColor,
          depth,
          w: Math.round(((m && (m.emoji || m.sticker) ? 680 : 620) + prioSizeBonus) * Math.min(1.42, fontGrow)),
          h: estHeight,
          children: kids,
        };
      }

      return topItems.map((t) => toNode(t, 2)).filter(Boolean);
    }

    const branchNodes = groups.map((g) => {
      const m = mindmapMedia[g.id];
      const extraW = (m && m.emoji ? 36 : 0) + (m && m.sticker ? 44 : 0);
      const doneItems = g.items.filter((t) => t.status === "Done").length;
      const highItems = g.items.filter((t) => t.status !== "Done" && t.priority === "Wysoki").length;
      const pctBranch = g.items.length ? Math.round((doneItems / g.items.length) * 100) : 0;
      return {
        id: g.id,
        kind: "branch",
        label: g.label,
        color: g.color,
        defaults: g.defaults,
        totalItems: g.items.length,
        doneItems,
        highItems,
        pctBranch,
        depth: 1,
        w: Math.min(1560, Math.max(920, g.label.length * 42 + 380 + extraW)),
        h: 290 + (m && m.image ? 140 : 0),
        children: buildTaskSubtree(g.items, g.color),
      };
    });

    const rootMedia = mindmapMedia["root"];
    const rootExtraW = (rootMedia && rootMedia.emoji ? 42 : 0) + (rootMedia && rootMedia.sticker ? 50 : 0);
    return {
      id: "root",
      kind: "root",
      label: projectTitle,
      subtitle: `${list.length} zadań • ${pct}% gotowe`,
      color: "#3b82f6",
      depth: 0,
      w: Math.min(1600, Math.max(980, projectTitle.length * 46 + 360 + rootExtraW)),
      h: 320 + (rootMedia && rootMedia.image ? 140 : 0),
      children: branchNodes,
    };
  }

  function layoutMindMapTree(root, mode) {
    const V_GAP = ACTIVE_MAP_ID === "scalenie-3016" ? 72 : 58;
    const BRANCH_GAP = ACTIVE_MAP_ID === "scalenie-3016" ? 145 : 118;
    const H_GAP_ROOT = ACTIVE_MAP_ID === "scalenie-3016" ? 290 : 250;
    const H_GAP_CHILD = 155;

    function computeSubtreeHeight(node) {
      const collapsed = isMindMapNodeCollapsed(node);
      if (collapsed || !node.children.length) {
        node._subH = node.h + V_GAP;
        return node._subH;
      }
      let sum = 0;
      node.children.forEach((c) => {
        sum += computeSubtreeHeight(c);
      });
      node._subH = Math.max(node.h + V_GAP, sum);
      return node._subH;
    }

    root.children.forEach((b) => computeSubtreeHeight(b));

    let rightBranches = [];
    let leftBranches = [];

    if (mode === "right" || root.children.length <= 1) {
      rightBranches = [...root.children];
    } else {
      // Balanced MindNode split by subtree height
      let rightH = 0;
      let leftH = 0;
      root.children.forEach((b) => {
        if (rightH <= leftH) {
          rightBranches.push(b);
          rightH += b._subH + BRANCH_GAP;
        } else {
          leftBranches.push(b);
          leftH += b._subH + BRANCH_GAP;
        }
      });
    }

    const nodes = [];
    const edges = [];

    root.x = 0;
    root.y = 0;
    root.dir = 0;
    nodes.push(root);

    function placeSubtree(node, parentX, parentW, centerY, dir, hGap) {
      node.dir = dir;
      node.x = parentX + dir * (parentW / 2 + hGap + node.w / 2);
      node.y = centerY;
      nodes.push(node);

      const collapsed = isMindMapNodeCollapsed(node);
      if (!collapsed && node.children.length) {
        const totalH = node.children.reduce((acc, c) => acc + c._subH, 0);
        let curY = centerY - totalH / 2;
        node.children.forEach((child) => {
          const childCenterY = curY + child._subH / 2;
          placeSubtree(child, node.x, node.w, childCenterY, dir, H_GAP_CHILD);
          edges.push({
            from: node,
            to: child,
            color: child.color,
            depth: child.depth,
          });
          curY += child._subH;
        });
      }
    }

    function placeSide(branches, dir) {
      if (!branches.length) return;
      const totalH =
        branches.reduce((acc, b) => acc + b._subH, 0) +
        Math.max(0, branches.length - 1) * BRANCH_GAP;
      let curY = -totalH / 2;
      branches.forEach((b) => {
        const cy = curY + b._subH / 2;
        placeSubtree(b, root.x, root.w, cy, dir, H_GAP_ROOT);
        edges.push({
          from: root,
          to: b,
          color: b.color,
          depth: 1,
        });
        curY += b._subH + BRANCH_GAP;
      });
    }

    placeSide(rightBranches, 1);
    placeSide(leftBranches, -1);

    // Apply saved custom node positions for current grouping+layout
    const savedPos = loadMindMapPositions();
    nodes.forEach((n) => {
      const p = savedPos[n.id];
      if (p && typeof p.x === "number" && typeof p.y === "number") {
        n.x = p.x;
        n.y = p.y;
      }
    });

    function computeBounds() {
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      nodes.forEach((n) => {
        minX = Math.min(minX, n.x - n.w / 2 - 40);
        maxX = Math.max(maxX, n.x + n.w / 2 + 40);
        minY = Math.min(minY, n.y - n.h / 2 - 30);
        maxY = Math.max(maxY, n.y + n.h / 2 + 30);
      });
      return { minX, maxX, minY, maxY };
    }

    return { nodes, edges, bounds: computeBounds(), computeBounds };
  }

  function getMindMapPosScope() {
    return `${mindmapGroupBy}:${mindmapLayout}`;
  }

  function loadMindMapPositions() {
    try {
      const all = JSON.parse(localStorage.getItem(MINDMAP_POS_KEY) || "{}");
      return all[getMindMapPosScope()] || {};
    } catch {
      return {};
    }
  }

  function saveMindMapPositions(nodes) {
    try {
      const all = JSON.parse(localStorage.getItem(MINDMAP_POS_KEY) || "{}");
      const map = {};
      nodes.forEach((n) => {
        map[n.id] = { x: Math.round(n.x), y: Math.round(n.y) };
      });
      all[getMindMapPosScope()] = map;
      localStorage.setItem(MINDMAP_POS_KEY, JSON.stringify(all));
      if (typeof syncLayoutToServer === "function") syncLayoutToServer();
    } catch (_) {}
  }

  function clearMindMapPositions() {
    try {
      const all = JSON.parse(localStorage.getItem(MINDMAP_POS_KEY) || "{}");
      delete all[getMindMapPosScope()];
      localStorage.setItem(MINDMAP_POS_KEY, JSON.stringify(all));
    } catch (_) {}
  }

  function getEdgeCoords(e) {
    const a = e.from;
    const b = e.to;
    const dir = b.x >= a.x ? 1 : -1;
    const inset = a.kind === "root" ? 4 : 0;
    const x1 = a.x + dir * (a.w / 2 - inset);
    const y1 = a.y;
    const x2 = b.x - dir * (b.w / 2);
    const y2 = b.y;
    return { x1, y1, x2, y2 };
  }

  function getEdgePathD(e, ox = 0, oy = 0) {
    const { x1, y1, x2, y2 } = getEdgeCoords(e);
    const sx1 = x1 + ox, sy1 = y1 + oy, sx2 = x2 + ox, sy2 = y2 + oy;
    const dx = sx2 - sx1;
    const dy = sy2 - sy1;
    if (Math.abs(dy) < 2 || Math.abs(dx) < 8) {
      return `M ${sx1} ${sy1} L ${sx2} ${sy2}`;
    }
    // Smooth organic cubic Bézier curves (no sharp orthogonal turns)
    const cx1 = sx1 + dx * 0.48;
    const cx2 = sx2 - dx * 0.48;
    return `M ${sx1} ${sy1} C ${cx1} ${sy1}, ${cx2} ${sy2}, ${sx2} ${sy2}`;
  }

  function exportMindMapSvg(layout) {
    const pad = 48;
    const { minX, maxX, minY, maxY } = layout.computeBounds();
    const width = Math.ceil(maxX - minX + pad * 2);
    const height = Math.ceil(maxY - minY + pad * 2);
    const ox = -minX + pad;
    const oy = -minY + pad;
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const bg = isLight ? "#f6f8fa" : "#0d1117";
    const cardBg = isLight ? "#ffffff" : "#161b22";
    const textCol = isLight ? "#1f2328" : "#e6edf3";
    const mutedCol = isLight ? "#656d76" : "#8b949e";

    const edgePaths = layout.edges
      .map((e) => {
        const sw = e.depth === 1 ? 4 : e.depth === 2 ? 2.4 : 1.8;
        return `<path d="${getEdgePathD(e, ox, oy)}" fill="none" stroke="${e.color}" stroke-width="${sw}" stroke-linecap="round" opacity="0.88"/>`;
      })
      .join("\n");

    const nodeEls = layout.nodes
      .map((n) => {
        const x = n.x + ox - n.w / 2;
        const y = n.y + oy - n.h / 2;
        const cx = n.x + ox;
        const cy = n.y + oy;
        const safeLabel = escapeHtml(n.label.length > 36 ? n.label.slice(0, 35) + "…" : n.label);
        if (n.kind === "root") {
          return `
            <rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" fill="#2563eb"/>
            <text x="${cx}" y="${cy - 4}" text-anchor="middle" fill="#ffffff" font-family="-apple-system, sans-serif" font-size="14" font-weight="700">${safeLabel}</text>
            <text x="${cx}" y="${cy + 14}" text-anchor="middle" fill="#dbeafe" font-family="-apple-system, sans-serif" font-size="11">${escapeHtml(n.subtitle)}</text>
          `;
        }
        if (n.kind === "branch") {
          return `
            <rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="${n.h / 2}" fill="${cardBg}" stroke="${n.color}" stroke-width="2"/>
            <text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="${textCol}" font-family="-apple-system, sans-serif" font-size="12.5" font-weight="600">${safeLabel} (${n.totalItems})</text>
          `;
        }
        const doneMark = n.task.status === "Done" ? "✓ " : "";
        return `
          <rect x="${x}" y="${y}" width="${n.w}" height="${n.h}" rx="10" fill="${cardBg}" stroke="${n.color}" stroke-width="1.4"/>
          <text x="${x + 12}" y="${cy - 2}" fill="${textCol}" font-family="-apple-system, sans-serif" font-size="12" font-weight="500">${doneMark}${safeLabel}</text>
          <text x="${x + 12}" y="${cy + 14}" fill="${mutedCol}" font-family="-apple-system, sans-serif" font-size="10">#${n.task.id} • ${escapeHtml(n.task.priority)} • ${escapeHtml(n.task.type)}</text>
        `;
      })
      .join("\n");

    const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="${bg}"/>
  ${edgePaths}
  ${nodeEls}
</svg>`;

    const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mapa-mysli-${new Date().toISOString().slice(0, 10)}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Wyeksportowano mapę myśli (SVG)");
  }

  let mmAnnotMode = "pan"; // "pan" | "draw" | "pin"
  let mmPenColor = "#fb7185"; // crimson drop-off default
  let mmEditingPinId = null;

  function getMmStrokesKey() {
    return `bm_mm_strokes_${ACTIVE_MAP_ID}`;
  }
  function getMmPinsKey() {
    return `bm_mm_pins_${ACTIVE_MAP_ID}`;
  }
  function loadMmStrokes() {
    try {
      const parsed = JSON.parse(localStorage.getItem(getMmStrokesKey()) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveMmStrokes(strokes) {
    try { localStorage.setItem(getMmStrokesKey(), JSON.stringify(strokes)); } catch {}
  }
  function loadMmPins() {
    try {
      const parsed = JSON.parse(localStorage.getItem(getMmPinsKey()) || "[]");
      return Array.isArray(parsed) ? parsed : [];
    } catch { return []; }
  }
  function saveMmPins(pins) {
    try { localStorage.setItem(getMmPinsKey(), JSON.stringify(pins)); } catch {}
  }
  function pointsToSvgPath(pts) {
    if (!pts || pts.length < 2) return "";
    let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const prev = pts[i - 1];
      const cur = pts[i];
      const mx = ((prev[0] + cur[0]) / 2).toFixed(1);
      const my = ((prev[1] + cur[1]) / 2).toFixed(1);
      d += ` Q ${prev[0].toFixed(1)} ${prev[1].toFixed(1)}, ${mx} ${my}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last[0].toFixed(1)} ${last[1].toFixed(1)}`;
    return d;
  }

  function renderMindMap(list) {
    ensureLivePreviewStyles();
    const tree = buildMindMapTree(list);
    if (mindmapActiveBranchId && !tree.children.some((b) => b.id === mindmapActiveBranchId)) {
      mindmapActiveBranchId = "";
      localStorage.setItem(MINDMAP_ACTIVE_BRANCH_KEY, "");
    }
    const layout = layoutMindMapTree(tree, mindmapLayout);

    const activeBranchNode = tree.children.find((b) => b.id === mindmapActiveBranchId) || null;
    const activeBranchTaskIds = new Set();
    if (activeBranchNode) {
      const walkBranch = (node) => {
        if (node.task) activeBranchTaskIds.add(node.task.id);
        (node.children || []).forEach(walkBranch);
      };
      walkBranch(activeBranchNode);
    }

    const inferPreviewUrl = (task) => {
      if (!task) return resolveTeamUrl("http://localhost:3000/");
      if (task.url) return resolveTeamUrl(task.url);
      const hay = ((task.title || "") + " " + (task.body || "") + " " + (task.labels || []).join(" ")).toLowerCase();
      if (hay.includes("rezerw") || hay.includes("kalendarz") || hay.includes("termin")) return "http://localhost:3000/rezerwacja";
      if (hay.includes("proktolog")) return "http://localhost:3000/uslugi/proktologia";
      if (hay.includes("flebolog") || hay.includes("żylak")) return "http://localhost:3000/uslugi/zylaki-naczynka";
      if (hay.includes("chirurg")) return "http://localhost:3000/uslugi/chirurgia-ogolna";
      if (hay.includes("estetycz") || hay.includes("bmclinics.ai")) return "http://localhost:3000/bmclinics-ai";
      if (hay.includes("aether") || hay.includes("hapty")) return "http://localhost:3022/aether/";
      if (hay.includes("design studio")) return "http://localhost:3022/design-studio";
      if (hay.includes("myskincode") && (hay.includes("3030") || hay.includes("stref"))) return resolveTeamUrl("http://localhost:3030/myskincode-tool");
      if (hay.includes("cennik") || hay.includes("zapłać")) return resolveTeamUrl("http://localhost:3000/cennik");
      return resolveTeamUrl("http://localhost:3000/");
    };
    const allPreviewTasks = list.map((t) => ({ ...t, url: resolveTeamUrl(t.url || inferPreviewUrl(t)) }));
    const previewTasks =
      mindmapFocusOnly && activeBranchTaskIds.size
        ? allPreviewTasks.filter((t) => activeBranchTaskIds.has(t.id) || t.id === mindmapPreviewTaskId)
        : allPreviewTasks;
    if (!mindmapPreviewTaskId && previewTasks.length) {
      mindmapPreviewTaskId = previewTasks[0].id;
    }
    const activePreviewTask =
      allPreviewTasks.find((t) => t.id === mindmapPreviewTaskId) || previewTasks[0] || null;
    if (activePreviewTask) {
      mindmapPreviewTaskId = activePreviewTask.id;
    }

    const shell = document.createElement("div");
    shell.className = "mindmap-shell";
    shell.style.setProperty("--mm-font-scale", String(mindmapFontScale));

    shell.innerHTML = `
      <div class="mindmap-toolbar">
        <div class="mindmap-controls-left">
          <span class="mindmap-control-label">Grupuj:</span>
          <select id="mm-group-select" class="select" aria-label="Grupowanie gałęzi">
            <option value="status" ${mindmapGroupBy === "status" ? "selected" : ""}>Status</option>
            <option value="type" ${mindmapGroupBy === "type" ? "selected" : ""}>Typ zadania</option>
            <option value="priority" ${mindmapGroupBy === "priority" ? "selected" : ""}>Priorytet</option>
            <option value="label" ${mindmapGroupBy === "label" ? "selected" : ""}>Etykiety / Moduły</option>
          </select>

          <span class="mindmap-control-label">Układ:</span>
          <select id="mm-layout-select" class="select" aria-label="Układ mapy myśli">
            <option value="balanced" ${mindmapLayout === "balanced" ? "selected" : ""}>MindNode (Dwustronny)</option>
            <option value="right" ${mindmapLayout === "right" ? "selected" : ""}>Drzewo (Prawo)</option>
          </select>

          <span class="mindmap-control-label">Tło:</span>
          <select id="mm-bg-select" class="select" aria-label="Tło tablicy">
            <option value="photo" ${mindmapBg === "photo" ? "selected" : ""}>🌅 Spokojny poranek (Zdjęcie)</option>
            <option value="ivory" ${mindmapBg === "ivory" ? "selected" : ""}>☁️ Jasna pracownia</option>
            <option value="sky" ${mindmapBg === "sky" ? "selected" : ""}>🌤️ Poranne niebo</option>
            <option value="sage" ${mindmapBg === "sage" ? "selected" : ""}>🌿 Ciepła szałwia</option>
            <option value="custom" ${mindmapBg === "custom" ? "selected" : ""}>🖼️ Własne zdjęcie...</option>
            <option value="dark" ${mindmapBg === "dark" ? "selected" : ""}>🌙 Ciemna siatka</option>
          </select>
          <input type="file" id="mm-bg-file" accept="image/*" hidden />

          <span class="mindmap-control-label">Aktywny segment:</span>
          <select id="mm-active-branch-select" class="select" aria-label="Wybierz aktywny segment projektu">
            <option value="" ${!mindmapActiveBranchId ? "selected" : ""}>— Przegląd (wszystkie zwinięte) —</option>
            ${tree.children.map((b) => `<option value="${escapeHtml(b.id)}" ${mindmapActiveBranchId === b.id ? "selected" : ""}>${escapeHtml(b.label)} (${b.totalItems})</option>`).join("")}
          </select>

          <button type="button" id="mm-focus-only" class="btn ${mindmapFocusOnly ? "btn-primary" : "btn-secondary"}" title="Odświeżaj i rozwijaj tylko zaznaczony aktywny segment">
            🎯 ${mindmapFocusOnly ? "Tylko aktywna: WŁ" : "Tylko aktywna: WYŁ"}
          </button>

          <button type="button" id="mm-toggle-all" class="btn btn-secondary">
            ${mindmapFocusOnly ? (mindmapActiveBranchId ? "Zwiń do przeglądu" : "Pokaż wszystkie") : (mindmapCollapsed.size ? "Rozwiń wszystko" : "Zwiń gałęzie")}
          </button>
          <button type="button" id="mm-reset-pos" class="btn btn-teal-comm" title="Automatycznie uporządkuj i ściśnij układ mapy myśli">📐 Auto-Układ Kompakt</button>
          <button type="button" id="mm-find-dead" class="btn btn-secondary" title="Podświetl punkty bez linku, puste lub duplikaty prowadzące donikąd">🔍 Ślepe punkty</button>
          <button type="button" id="mm-clean-dead" class="btn btn-secondary" title="Usuń puste, zduplikowane i ślepe punkty (z możliwością cofnięcia)">🧹 Usuń ślepe</button>
          <button type="button" id="mm-undo-clean" class="btn btn-ghost hidden" title="Przywróć punkty usunięte podczas porządkowania">↩️ Cofnij</button>
        </div>

        <div class="mindmap-controls-right">
          <a href="/motion-demo.html" target="_blank" rel="noopener" class="btn btn-primary" style="text-decoration:none" title="Otwórz interaktywne porównanie animacji i wyhamowania (Modele A, B, C)">
            🎬 Demo wyhamowania
          </a>
          <button type="button" id="mm-toggle-preview" class="btn ${mindmapPreviewOpen ? "btn-primary" : "btn-secondary"}" title="Pokaż lub ukryj panel miniaturek na żywo">
            🖼️ ${mindmapPreviewOpen ? "Miniaturki: WŁ" : "Miniaturki: WYŁ"}
          </button>
          <div class="mm-font-control" title="Globalna wielkość liter na wszystkich kafelkach drzewa myśli">
            <span style="font-size:12px;font-weight:900;color:#9be5ee;padding:0 3px">Aa</span>
            <button type="button" id="mm-font-dec" title="Zmniejsz litery na drzewie">−</button>
            <select id="mm-font-scale-select" aria-label="Wielkość liter na drzewie myśli">
              <option value="0.85" ${Math.abs(mindmapFontScale - 0.85) < 0.04 ? "selected" : ""}>85%</option>
              <option value="1" ${Math.abs(mindmapFontScale - 1.0) < 0.04 ? "selected" : ""}>100%</option>
              <option value="1.15" ${Math.abs(mindmapFontScale - 1.15) < 0.04 ? "selected" : ""}>115%</option>
              <option value="1.25" ${Math.abs(mindmapFontScale - 1.25) < 0.04 ? "selected" : ""}>125%</option>
              <option value="1.4" ${Math.abs(mindmapFontScale - 1.4) < 0.04 ? "selected" : ""}>140%</option>
              <option value="1.6" ${Math.abs(mindmapFontScale - 1.6) < 0.04 ? "selected" : ""}>160%</option>
              <option value="1.8" ${Math.abs(mindmapFontScale - 1.8) < 0.04 ? "selected" : ""}>180%</option>
              <option value="2" ${Math.abs(mindmapFontScale - 2.0) < 0.04 ? "selected" : ""}>200%</option>
            </select>
            <button type="button" id="mm-font-inc" title="Powiększ litery na drzewie">+</button>
          </div>
          <div class="mindmap-zoom-group">
            <button type="button" id="mm-zoom-out" title="Pomniejsz">−</button>
            <span class="mindmap-zoom-pct" id="mm-zoom-pct">${Math.round(mindmapTransform.scale * 100)}%</span>
            <button type="button" id="mm-zoom-in" title="Powiększ">+</button>
          </div>
          <button type="button" id="mm-fit" class="btn btn-secondary" title="Dopasuj całą mapę do ekranu">Dopasuj całość</button>
          <a href="/taskkill/index.html?map=${encodeURIComponent(ACTIVE_MAP_ID)}" target="_blank" rel="noopener" class="btn btn-secondary" style="text-decoration:none" title="Otwórz samo drzewo bez menu w osobnym oknie">↗ Nowe okno</a>
          <button type="button" id="mm-export-svg" class="btn btn-secondary" title="Pobierz wektorowy plik SVG">Eksport SVG</button>
        </div>
      </div>

      <div class="mm-audit-bar" id="mm-audit-bar">
        <button type="button" id="mm-quick-add-branch" class="mm-audit-pill" style="background:linear-gradient(135deg,#0f766e,#0d9488);border-color:#5eead4;color:#fff" title="Dodaj nowe zadanie bezpośrednio w aktywnej gałęzi mapy myśli">➕ Zadanie w gałęzi</button>
        <span style="opacity:0.45">|</span>
        <span style="font-weight:800;color:#9be5ee">Audyt przepływów i rezygnacji:</span>
        <button type="button" id="mm-mode-pan" class="mm-audit-pill ${mmAnnotMode === "pan" ? "is-active-pan" : ""}" title="Normalne przesuwanie i przeciąganie węzłów">✋ Przesuwaj</button>
        <button type="button" id="mm-mode-draw" class="mm-audit-pill ${mmAnnotMode === "draw" ? "is-active" : ""}" title="Zakreśl odręcznie słaby przepływ lub miejsce rezygnacji pacjentów">✏️ Zakreśl (Drop-off)</button>
        <div style="display:inline-flex;align-items:center;gap:5px;padding:0 4px" title="Kolor zakreślacza">
          <button type="button" class="mm-color-dot ${mmPenColor === "#fb7185" ? "is-active" : ""}" data-pen="#fb7185" style="background:#fb7185" title="🔴 Rezygnacja / Drop-off"></button>
          <button type="button" class="mm-color-dot ${mmPenColor === "#fbbf24" ? "is-active" : ""}" data-pen="#fbbf24" style="background:#fbbf24" title="🟠 Tarcie / Utrata zainteresowania"></button>
          <button type="button" class="mm-color-dot ${mmPenColor === "#34d399" ? "is-active" : ""}" data-pen="#34d399" style="background:#34d399" title="🟢 Mocny przepływ"></button>
        </div>
        <button type="button" id="mm-mode-pin" class="mm-audit-pill ${mmAnnotMode === "pin" ? "is-active-pin" : ""}" title="Kliknij w dowolne miejsce mapy, aby postawić notatkę-chmurkę 3D">📌 Postaw Notatkę</button>
        <button type="button" id="mm-undo-stroke" class="mm-audit-pill" title="Cofnij ostatnie zakreślenie">↩️ Cofnij kreskę</button>
        <button type="button" id="mm-clear-annot" class="mm-audit-pill" title="Wyczyść wszystkie zakreślenia i notatki na tej mapie">🧹 Wyczyść zaznaczenia</button>
        <button type="button" id="mm-toggle-trails" class="mm-audit-pill ${mmShowPatientTrails ? "is-active-pan" : ""}" title="Pokaż lub ukryj złote szlaki przepływu pacjentów między sekcjami">🧭 Szlaki pacjentów: ${mmShowPatientTrails ? "WŁ" : "WYŁ"}</button>
        <span id="mm-annot-counter" style="margin-left:auto;font-size:11.5px;color:#a5eef5;font-weight:700"></span>
      </div>
      ${mmShowPatientTrails ? `
      <div class="mm-trail-legend" id="mm-trail-legend">
        <span style="font-weight:800;color:#9be5ee;margin-right:4px">🎨 Kolory szlaków pacjenta:</span>
        <button type="button" class="mm-trail-chip ${mmActiveTrailFilter === null ? "is-active" : ""}" data-trail="all" style="--chip-color:#38bdf8">Wszystkie (8)</button>
        ${Object.entries(PATIENT_TRAIL_PALETTE).map(([ord, meta]) => `
          <button type="button" class="mm-trail-chip ${mmActiveTrailFilter === Number(ord) ? "is-active" : ""}" data-trail="${ord}" style="--chip-color:${meta.color}" title="Podświetl wyłącznie ${escapeHtml(meta.label)}">
            <span class="mm-trail-dot"></span>${escapeHtml(meta.label)}
          </button>
        `).join("")}
      </div>` : ""}

      <div class="mm-workspace-row">
        <div class="mindmap-viewport ${mindmapBg === "dark" ? "bg-dark" : `bg-${mindmapBg} is-light-canvas`} ${mmAnnotMode === "draw" ? "mm-mode-draw" : mmAnnotMode === "pin" ? "mm-mode-pin" : ""}" id="mm-viewport">
          <div class="mindmap-stage" id="mm-stage">
            <svg class="mindmap-edges" id="mm-edges" width="1" height="1"></svg>
            <div class="mindmap-nodes" id="mm-nodes"></div>
            <svg class="mm-annotate-svg" id="mm-annotate-svg" width="1" height="1"></svg>
            <div class="mm-pins-layer" id="mm-pins-layer"></div>
          </div>
          <div class="mindmap-hint">${mmAnnotMode === "draw" ? "✏️ TRYB ZAKREŚLANIA: przytrzymaj lewy przycisk i zakreśl słaby punkt lub przepływ pacjentów" : mmAnnotMode === "pin" ? "📌 TRYB NOTATKI: kliknij w dowolnym miejscu mapy, aby postawić notatkę-chmurkę" : "Kliknij poduszkę segmentu = rozwiń • Użyj ✏️ Zakreśl lub 📌 Postaw Notatkę na górnym pasku • Scroll = zoom"}</div>
        </div>

        <aside class="mm-preview-dock ${mindmapPreviewXl ? "is-xl" : ""} ${!mindmapPreviewOpen || !activePreviewTask ? "hidden" : ""}" id="mm-preview-dock">
          ${activePreviewTask ? `
            <div class="mm-preview-header">
              <div>
                <div class="mm-preview-title">${escapeHtml(activePreviewTask.title)}</div>
                <div class="mm-preview-url">${escapeHtml(activePreviewTask.url)}</div>
              </div>
            </div>
            <div class="mm-preview-card">
              <div class="mm-preview-bar">
                <span style="display:flex;align-items:center;gap:6px">Podgląd na żywo <span class="mm-mobile-badge">📱 Mobile-First</span></span>
                <div class="mm-preview-actions">
                  <button type="button" id="mm-prev-xl" class="${mindmapPreviewXl ? "active" : ""}" title="Powiększ miniaturkę">XL</button>
                  <button type="button" id="mm-prev-reload" title="Odśwież miniaturkę">↻</button>
                  <button type="button" id="mm-prev-full" title="Pełny ekran">⛶ Pełny</button>
                  <button type="button" id="mm-prev-edit" title="Edytuj zadanie">✎ Edytuj</button>
                  <a href="${escapeHtml(activePreviewTask.url)}" target="_blank" rel="noopener" title="Otwórz w nowej karcie">↗</a>
                </div>
              </div>
              ${/\/taskkill(\/|\?|$)/.test(activePreviewTask.url || "") ? `
                <div style="padding:18px;border:1px dashed rgba(56,189,248,0.35);border-radius:10px;background:rgba(15,23,42,0.65);font-size:12.5px;line-height:1.55;color:#cbd5e1">
                  <strong style="color:#f8fafc">🌲 Podgląd bieżącej mapy TaskKill</strong>
                  <p style="margin:6px 0 10px">To zadanie wskazuje dokładnie ten moduł drzewa (<code style="color:#7dd3fc">${escapeHtml(activePreviewTask.url)}</code>), który masz teraz otwarty. Łącznie na mapie: <strong>${list.length}</strong> zadań.</p>
                  <a href="${escapeHtml(activePreviewTask.url)}" target="_blank" rel="noopener" class="btn btn-primary" style="display:inline-flex;text-decoration:none">↗ Otwórz w osobnym oknie</a>
                </div>
              ` : `
              ${/\/admin(\/|\?|$)/.test(activePreviewTask.url || "") ? `
                <div style="padding:8px 10px;border-bottom:1px solid rgba(56,189,248,0.2);background:rgba(14,165,233,0.1);font-size:11.5px;color:#bae6fd;display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <span>🔐 Widok chroniony Panelu Admina</span>
                  <a href="${escapeHtml(resolveTeamUrl("/logowanie"))}" target="_blank" rel="noopener" style="color:#38bdf8;font-weight:700;text-decoration:none;white-space:nowrap">Zaloguj się ↗</a>
                </div>
              ` : ""}
              <div class="mm-preview-dual">
                <div class="mm-preview-frame-wrap" id="mm-prev-frame-wrap" title="Desktop — pinch = zoom, 2 palce = przesuwanie, klik = pełny ekran">
                  <iframe id="mm-prev-iframe" src="${escapeHtml(activePreviewTask.url)}${mindmapPreviewReloadNonce ? (activePreviewTask.url.includes("?") ? "&" : "?") + "_r=" + mindmapPreviewReloadNonce : ""}"></iframe>
                  <div class="mm-preview-overlay"><span>💻 Desktop • ⛶ Pełny</span></div>
                </div>
                <div class="mm-preview-phone-wrap" id="mm-prev-phone-wrap" title="Podgląd telefonu (390×844) — kliknij, aby powiększyć">
                  <div class="mm-preview-phone-notch"></div>
                  <iframe id="mm-prev-phone-iframe" src="${escapeHtml(activePreviewTask.url)}${mindmapPreviewReloadNonce ? (activePreviewTask.url.includes("?") ? "&" : "?") + "_r=" + mindmapPreviewReloadNonce : ""}"></iframe>
                </div>
              </div>`}
            </div>
            ${activePreviewTask.body ? `<div class="mm-preview-desc">${escapeHtml(activePreviewTask.body)}</div>` : ""}
          ` : ""}
        </aside>
      </div>
    `;

    contentEl.innerHTML = "";
    contentEl.appendChild(shell);

    const togglePreviewBtn = shell.querySelector("#mm-toggle-preview");
    if (togglePreviewBtn) {
      togglePreviewBtn.addEventListener("click", () => {
        mindmapPreviewOpen = !mindmapPreviewOpen;
        render();
      });
    }
    if (activePreviewTask) {
      const xlBtn = shell.querySelector("#mm-prev-xl");
      if (xlBtn) {
        xlBtn.addEventListener("click", () => {
          mindmapPreviewXl = !mindmapPreviewXl;
          render();
        });
      }
      const reloadBtn = shell.querySelector("#mm-prev-reload");
      if (reloadBtn) {
        reloadBtn.addEventListener("click", () => {
          mindmapPreviewReloadNonce++;
          render();
        });
      }
      const fullBtn = shell.querySelector("#mm-prev-full");
      if (fullBtn) {
        fullBtn.addEventListener("click", () => openFullscreenPreview(activePreviewTask));
      }
      const frameWrap = shell.querySelector("#mm-prev-frame-wrap");
      const prevIframe = shell.querySelector("#mm-prev-iframe");
      if (frameWrap && prevIframe) {
        let pvScale = mindmapPreviewXl ? 0.51 : 0.42;
        let pvX = 0;
        let pvY = 0;
        const applyPreviewTransform = () => {
          prevIframe.style.transform = `translate(${pvX}px, ${pvY}px) scale(${pvScale})`;
        };
        applyPreviewTransform();
        frameWrap.addEventListener("wheel", (ev) => {
          ev.preventDefault();
          ev.stopPropagation();
          if (ev.ctrlKey || ev.metaKey) {
            const clamped = Math.max(-45, Math.min(45, ev.deltaY));
            const factor = Math.exp(-clamped * 0.0045);
            pvScale = Math.min(1.25, Math.max(0.32, pvScale * factor));
          } else {
            pvX = Math.min(0, Math.max(-900, pvX - ev.deltaX * 0.85));
            pvY = Math.min(0, Math.max(-900, pvY - ev.deltaY * 0.85));
          }
          applyPreviewTransform();
        }, { passive: false });
        frameWrap.addEventListener("click", () => openFullscreenPreview(activePreviewTask));
      }
      const phoneWrap = shell.querySelector("#mm-prev-phone-wrap");
      if (phoneWrap) {
        phoneWrap.addEventListener("click", () => openFullscreenPreview(activePreviewTask));
      }
      const editBtn = shell.querySelector("#mm-prev-edit");
      if (editBtn) {
        editBtn.addEventListener("click", () => openModal(activePreviewTask.id));
      }
    }

    const viewport = shell.querySelector("#mm-viewport");
    const stage = shell.querySelector("#mm-stage");
    const svgEl = shell.querySelector("#mm-edges");
    const nodesEl = shell.querySelector("#mm-nodes");
    const zoomPctEl = shell.querySelector("#mm-zoom-pct");

    if (mindmapBg === "custom" && mindmapCustomBg) {
      viewport.style.backgroundImage = `url("${mindmapCustomBg}")`;
    }

    const bgSelect = shell.querySelector("#mm-bg-select");
    const bgFileInput = shell.querySelector("#mm-bg-file");
    bgSelect.addEventListener("change", (ev) => {
      const val = ev.target.value;
      if (val === "custom") {
        bgFileInput.click();
        return;
      }
      mindmapBg = val;
      localStorage.setItem(MINDMAP_BG_KEY, val);
      render();
    });
    bgFileInput.addEventListener("change", (ev) => {
      const file = ev.target.files?.[0];
      if (!file) {
        bgSelect.value = mindmapBg;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1600;
          const sc = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(img.width * sc));
          canvas.height = Math.max(1, Math.round(img.height * sc));
          canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
          try {
            const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
            mindmapCustomBg = dataUrl;
            mindmapBg = "custom";
            localStorage.setItem(MINDMAP_CUSTOM_BG_KEY, dataUrl);
            localStorage.setItem(MINDMAP_BG_KEY, "custom");
            render();
            showToast("Ustawiono własne zdjęcie tła tablicy");
          } catch {
            showToast("Zdjęcie jest za duże dla pamięci przeglądarki");
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
      ev.target.value = "";
    });

    // Draw organic MindNode Bézier curves + color-coded patient trail edges & arrowheads
    const svgNS = "http://www.w3.org/2000/svg";
    const defs = document.createElementNS(svgNS, "defs");
    const trailMarkersHtml = Object.entries(PATIENT_TRAIL_PALETTE).map(([ord, meta]) => `
      <marker id="bm-trail-end-${ord}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="${meta.color}" />
      </marker>
      <marker id="bm-trail-start-${ord}" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 10 1.2 L 1 5 L 10 8.8 z" fill="${meta.color}" />
      </marker>
    `).join("");
    defs.innerHTML = `
      <marker id="bm-arrow-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#fbbf24" />
      </marker>
      <marker id="bm-arrow-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
        <path d="M 10 1.2 L 1 5 L 10 8.8 z" fill="#38bdf8" />
      </marker>
      ${trailMarkersHtml}
    `;
    svgEl.appendChild(defs);

    layout.edges.forEach((e, idx) => {
      const flowDir = e.to?.task?.flowDir || "out"; // out (→) | in (←) | both (⇄)
      const trailOrd = e.to?.task?.flowTrailOrder;
      const trailMeta = typeof trailOrd === "number" ? getPatientTrailMeta(trailOrd) : null;
      const isDimmedTrail = trailMeta && mmActiveTrailFilter !== null && mmActiveTrailFilter !== trailOrd;
      const dStr = getEdgePathD(e);
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", dStr);
      const depthClass = e.depth === 1 ? "mindmap-edge-depth-1" : e.depth === 2 ? "mindmap-edge-depth-2" : "mindmap-edge-depth-3";
      path.setAttribute("class", `mindmap-edge ${depthClass} ${trailMeta ? "is-trail-edge" : ""}`);
      const edgeStroke = trailMeta ? trailMeta.color : (e.color || "rgba(135, 226, 236, 0.62)");
      path.setAttribute("stroke", edgeStroke);
      path.style.color = edgeStroke;
      path.setAttribute("stroke-width", trailMeta ? "5" : e.depth === 1 ? "5.5" : e.depth === 2 ? "3.8" : "3.2");
      path.setAttribute("stroke-opacity", isDimmedTrail ? "0.22" : "0.94");
      if (flowDir === "out" || flowDir === "both") {
        path.setAttribute("marker-end", trailMeta ? `url(#bm-trail-end-${trailOrd})` : "url(#bm-arrow-end)");
      }
      if (flowDir === "in" || flowDir === "both") {
        path.setAttribute("marker-start", trailMeta ? `url(#bm-trail-start-${trailOrd})` : "url(#bm-arrow-start)");
      }
      e._pathEl = path;
      svgEl.appendChild(path);
    });

    // Helper: collect node + visible descendants for subtree dragging
    function collectSubtreeNodes(rootNode, includeKids) {
      const list = [rootNode];
      if (!includeKids) return list;
      const visibleIds = new Set(layout.nodes.map((x) => x.id));
      function walk(node) {
        if (isMindMapNodeCollapsed(node)) return;
        (node.children || []).forEach((c) => {
          if (visibleIds.has(c.id)) {
            list.push(c);
            walk(c);
          }
        });
      }
      walk(rootNode);
      return list;
    }

    let dragState = null; // { nodes, startMouseX, startMouseY, starts: [{n,x,y}], moved }
    let suppressNextClick = false;

    function updateAllEdges() {
      layout.edges.forEach((e) => {
        const dStr = getEdgePathD(e);
        if (e._pathEl) e._pathEl.setAttribute("d", dStr);
        if (e._fireflyEl) e._fireflyEl.setAttribute("d", dStr);
        if (e._sparkleEl) e._sparkleEl.setAttribute("d", dStr);
      });
    }

    // Draw HTML nodes
    layout.nodes.forEach((n) => {
      const el = document.createElement("div");
      n._el = el;
      el.style.left = `${n.x}px`;
      el.style.top = `${n.y}px`;
      el.style.width = `${n.w}px`;
      el.style.minHeight = `${n.h}px`;
      el.style.setProperty("--branch-color", n.color);

      el.addEventListener("mousedown", (ev) => {
        if (ev.button !== 0) return;
        if (mmAnnotMode === "draw" || mmAnnotMode === "pin") return;
        if (ev.target.closest("button, input")) return;
        ev.stopPropagation();
        const moveSubtree = !ev.altKey && n.kind !== "root";
        const group = collectSubtreeNodes(n, moveSubtree);
        dragState = {
          nodes: group,
          primaryEl: el,
          startMouseX: ev.clientX,
          startMouseY: ev.clientY,
          starts: group.map((gn) => ({ n: gn, x: gn.x, y: gn.y })),
          moved: false,
        };
      });

      const sideClass = n.dir < 0 ? "side-left" : "side-right";
      const { prefix: mediaPrefix, imageHtml } = renderNodeVisualBadges(n.id);

      const openMediaEditor = (ev) => {
        ev.preventDefault();
        ev.stopPropagation();
        mindmapMediaEditor = {
          nodeId: n.id,
          nodeLabel: n.label,
          tab: mindmapMediaEditor?.tab || "emoji",
        };
        render();
      };

      el.addEventListener("contextmenu", openMediaEditor);

      if (n.kind === "root") {
        el.className = "mn-node mn-node-root";
        el.title = "2× klik: nazwa projektu • Prawy klik / 🎨: emotikony, naklejki, zdjęcia";
        el.innerHTML = `
          <div class="mn-node-media-wrap">
            ${imageHtml}
            <div class="mn-node-row">
              ${mediaPrefix}
              <div>
                <div class="mn-root-title">${escapeHtml(n.label)}</div>
                <div class="mn-root-sub">${escapeHtml(n.subtitle)}</div>
              </div>
            </div>
          </div>
        `;
        el.addEventListener("dblclick", (ev) => {
          ev.stopPropagation();
          const next = prompt("Nazwa głównego węzła projektu:", projectTitle);
          if (next && next.trim()) {
            projectTitle = next.trim();
            localStorage.setItem(PROJECT_TITLE_KEY, projectTitle);
            render();
          }
        });
      } else if (n.kind === "branch") {
        const hasKids = n.children.length > 0;
        const isCollapsed = isMindMapNodeCollapsed(n);
        const isActiveBranch = mindmapActiveBranchId === n.id;
        const isInactiveDim = mindmapFocusOnly && mindmapActiveBranchId && !isActiveBranch;
        const isSeparationBranch = String(n.label || "").includes("SEPARACJA MODUŁÓW");
        el.className = `mn-node mn-node-branch ${isSeparationBranch ? "mn-node-separation" : ""} ${isActiveBranch ? "is-active-branch" : ""} ${isInactiveDim ? "is-inactive-branch" : ""} ${isCollapsed ? "is-collapsed-branch" : ""}`;
        const urgentSignal = n.highItems ? `<span class="mn-branch-urgent">🔥 ${n.highItems} pilne</span>` : "";
        el.innerHTML = `
          <div class="mn-node-media-wrap">
            ${imageHtml}
            <div class="mn-branch-top">
              <div class="mn-branch-head-left">
                ${mediaPrefix || `<span class="mn-branch-dot"></span>`}
                <span class="mn-branch-title" title="${escapeHtml(n.label)}">${escapeHtml(n.label)}</span>
              </div>
              <button type="button" class="mn-branch-select-btn ${isActiveBranch ? "is-selected" : ""}" title="${isActiveBranch ? "Aktywny segment — kliknij, aby odznaczyć i zwinąć" : "Zaznacz jako aktywny segment roboczy"}">
                ${isActiveBranch ? "☑ AKTYWNA" : "☐ Wybierz"}
              </button>
            </div>
            <div class="mn-branch-signal">
              <span class="mn-branch-count">${n.doneItems}/${n.totalItems} • ${n.pctBranch}%</span>
              ${urgentSignal}
              <span class="mn-branch-expand-hint">${isCollapsed ? (hasKids ? "🔍 Przybliż i kliknij, aby rozwinąć" : "Brak zadań") : "Rozwinięte"}</span>
            </div>
          </div>
        `;

        const selectBranchBtn = el.querySelector(".mn-branch-select-btn");
        if (selectBranchBtn) {
          selectBranchBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
          selectBranchBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (isActiveBranch) {
              setMindMapActiveBranch("", false);
              if (!mindmapFocusOnly) mindmapCollapsed.add(n.id);
              showToast(`Odznaczono segment "${n.label}"`);
            } else {
              setMindMapActiveBranch(n.id, true);
              showToast(`Aktywny segment: "${n.label}"`);
            }
            render();
          });
        }

        if (hasKids) {
          const foldBtn = document.createElement("button");
          foldBtn.type = "button";
          foldBtn.className = `mn-fold-btn ${sideClass}`;
          foldBtn.title = isCollapsed ? "Rozwiń gałąź" : "Zwiń gałąź";
          foldBtn.textContent = isCollapsed ? `${n.children.length}` : "−";
          foldBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (mindmapFocusOnly) {
              if (isActiveBranch) setMindMapActiveBranch("", false);
              else setMindMapActiveBranch(n.id, true);
            } else {
              if (mindmapCollapsed.has(n.id)) mindmapCollapsed.delete(n.id);
              else mindmapCollapsed.add(n.id);
            }
            render();
          });
          el.appendChild(foldBtn);
        }

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = `mn-add-btn ${sideClass} ${hasKids ? "" : "no-fold"}`;
        addBtn.title = `Dodaj nowe zadanie w gałęzi "${n.label}"`;
        addBtn.textContent = "+";
        addBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          mindmapQuickAdd = { targetLabel: n.label, defaults: n.defaults || {} };
          render();
        });
        el.appendChild(addBtn);

        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (suppressNextClick) { suppressNextClick = false; return; }
          if (!hasKids) return;
          if (mindmapFocusOnly) {
            if (isActiveBranch && mindmapTransform.scale >= 0.72) {
              setMindMapActiveBranch("", false);
            } else {
              setMindMapActiveBranch(n.id, true);
            }
            render();
          } else {
            if (isCollapsed) {
              mindmapCollapsed.delete(n.id);
              if (mindmapTransform.scale < 0.72) mindmapPendingFocusNodeId = n.id;
            } else {
              mindmapCollapsed.add(n.id);
            }
            render();
          }
        });
      } else {
        const t = n.task;
        const isDone = t.status === "Done";
        const hasKids = n.children.length > 0;
        const isCollapsed = mindmapCollapsed.has(n.id);
        const isPreviewActive = mindmapPreviewOpen && mindmapPreviewTaskId === t.id;
        const ownerRaw = (t.assignee || "").toLowerCase();
        const ownerKey = ownerRaw.includes("milenk")
          ? "milenka"
          : ownerRaw.includes("janek")
          ? "janek"
          : (t.id % 2 === 1 ? "milenka" : "janek");
        const ownerBadgeHtml =
          ownerKey === "milenka"
            ? `<button type="button" class="mn-comic-owner mn-comic-milenka" title="Kliknij, aby przełączyć: Milenka / Janek / Wspólne">💖 MILENKA</button>`
            : ownerKey === "janek"
            ? `<button type="button" class="mn-comic-owner mn-comic-janek" title="Kliknij, aby przełączyć: Milenka / Janek / Wspólne">⚡ JANEK</button>`
            : `<button type="button" class="mn-comic-owner mn-comic-both" title="Kliknij, aby przełączyć: Milenka / Janek / Wspólne">💥 WSPÓLNE</button>`;
        const flowDir = t.flowDir || "out";
        const flowSymbol = flowDir === "in" ? "← Powrót" : flowDir === "both" ? "⇄ Obie" : "→ Wejście";
        const flowBtnHtml = `<button type="button" class="mn-flow-btn" title="Kierunek przepływu pacjenta — kliknij, aby przełączyć: → Wejście / ← Powrót / ⇄ Dwukierunkowy">${flowSymbol}</button>`;
        const hasSocialCampaign = Array.isArray(t.labels) && t.labels.includes("Kampania FB / Social");
        const socialBtnHtml = `<button type="button" class="mn-social-tag ${hasSocialCampaign ? "is-active" : ""}" title="Oznacz / odznacz: wymaga kampanii Facebook / Social Media">${hasSocialCampaign ? "📣 FB / SOCIAL" : "+📣 FB"}</button>${flowBtnHtml}`;
        const estMin = getTaskEstMinutes(t);
        const estPill = `<span class="est-time-pill ${isDone ? "is-done" : ""}" title="Szacowany realny czas">${isDone ? "✓" : "⏱"} ${estMin} min</span>`;
        const isSeparationTask = Array.isArray(t.labels) && t.labels.some((l) => String(l).includes("SEPARACJA MODUŁÓW"));
        const isWeakSpot = Boolean(t.weakSpot);
        const trailMeta = typeof t.flowTrailOrder === "number" ? getPatientTrailMeta(t.flowTrailOrder) : null;
        const isTrailDimmed = Boolean(trailMeta && mmActiveTrailFilter !== null && mmActiveTrailFilter !== t.flowTrailOrder);
        if (trailMeta) {
          el.style.setProperty("--trail-color", trailMeta.color);
          el.style.setProperty("--branch-color", trailMeta.color);
        }
        el.className = `mn-node mn-node-task owner-${ownerKey} ${trailMeta ? "is-patient-trail" : ""} ${isTrailDimmed ? "is-trail-dimmed" : ""} ${isSeparationTask ? "mn-node-separation" : ""} ${isWeakSpot ? "is-weak-spot" : ""} ${n.dir < 0 ? "dir-left" : ""} ${isDone ? "is-done" : ""} ${isPreviewActive ? "is-preview-active" : ""}`;
        el.innerHTML = `
          <div class="mn-node-media-wrap">
            ${imageHtml}
            <div class="mn-node-row">
              <button type="button" class="mn-check ${isDone ? "checked" : ""}" title="${isDone ? "Oznacz jako do zrobienia" : "Oznacz jako gotowe"}">${isDone ? "✓" : ""}</button>
              ${mediaPrefix}
              <div class="mn-task-body">
                ${trailMeta ? `<div class="mn-trail-badge">🧭 ${escapeHtml(trailMeta.label)}</div>` : ""}
                ${isWeakSpot ? `<div class="mn-weak-ribbon">🚨 SŁABY PUNKT · REZYGNACJA / SPADEK UWAGI</div>` : ""}
                <div class="mn-task-title" title="${escapeHtml(t.title)}">${escapeHtml(t.title)}</div>
                <div class="mn-task-meta">
                  ${isDone ? `<span class="mn-done-ribbon">✓ UKOŃCZONE</span>` : ""}${isSeparationTask ? `<span class="mn-sep-badge">✂️ ZINTEGROWANY</span>` : ""}${ownerBadgeHtml}
                  ${estPill}
                  ${socialBtnHtml}
                  <span class="mn-prio-dot mn-prio-${escapeHtml(t.priority)}" title="Priorytet: ${escapeHtml(t.priority)}"></span>
                  <span>#${t.id}</span>
                  ${t.url ? `<button type="button" class="mn-preview-pill" title="Pokaż miniaturkę na żywo">👁️ Podgląd</button><a href="${escapeHtml(resolveTeamUrl(t.url))}" target="_blank" rel="noopener" class="mn-open-link" style="margin-left:4px;color:#38bdf8;font-weight:700;text-decoration:none" title="Otwórz stronę ${escapeHtml(resolveTeamUrl(t.url))}">↗</a>` : ""}
                </div>
                <div class="mn-quick-actions">
                  <button type="button" class="mn-qa-btn mn-quick-status" title="Przełącz status zadania (Todo → W trakcie → Pauza → Gotowe)">⚡ ${escapeHtml(t.status || "Todo")}</button>
                  <button type="button" class="mn-qa-btn mn-quick-prio" title="Zmień priorytet zadania">★ ${escapeHtml(t.priority || "Średni")}</button>
                  <button type="button" class="mn-qa-btn mn-weak-btn ${isWeakSpot ? "is-weak-active" : ""}" title="Oznacz lub odznacz jako słaby punkt (rezygnacje / spadek zainteresowania pacjentów)">${isWeakSpot ? "🚨 Słaby punkt: TAK" : "🚨 Słaby punkt"}</button>
                  <button type="button" class="mn-qa-btn mn-quick-edit" title="Edytuj szczegóły zadania">✎</button>
                  <button type="button" class="mn-qa-btn is-del mn-quick-del" title="Usuń zadanie z mapy (można cofnąć)">🗑️</button>
                </div>
              </div>
            </div>
          </div>
        `;

        const socialBtnEl = el.querySelector(".mn-social-tag");
        if (socialBtnEl) {
          socialBtnEl.addEventListener("mousedown", (ev) => ev.stopPropagation());
          socialBtnEl.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const target = tasks.find((x) => x.id === t.id);
            if (target) {
              if (!Array.isArray(target.labels)) target.labels = [];
              const idx = target.labels.indexOf("Kampania FB / Social");
              if (idx >= 0) {
                target.labels.splice(idx, 1);
                showToast(`Zdjęto znacznik kampanii FB/Social z #${t.id}`);
              } else {
                target.labels.push("Kampania FB / Social");
                showToast(`Oznaczono #${t.id}: 📣 Kampania FB / Social`);
              }
              saveTasks();
              render();
            }
          });
        }

        const ownerBtnEl = el.querySelector(".mn-comic-owner");
        if (ownerBtnEl) {
          ownerBtnEl.addEventListener("mousedown", (ev) => ev.stopPropagation());
          ownerBtnEl.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const target = tasks.find((x) => x.id === t.id);
            if (target) {
              const cur = (target.assignee || "").toLowerCase();
              if (cur.includes("milenk")) target.assignee = "Janek";
              else if (cur.includes("janek")) target.assignee = "Wspólne";
              else target.assignee = "Milenka";
              saveTasks();
              render();
            }
          });
        }

        const flowBtnEl = el.querySelector(".mn-flow-btn");
        if (flowBtnEl) {
          flowBtnEl.addEventListener("mousedown", (ev) => ev.stopPropagation());
          flowBtnEl.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const target = tasks.find((x) => x.id === t.id);
            if (target) {
              const cur = target.flowDir || "out";
              target.flowDir = cur === "out" ? "in" : cur === "in" ? "both" : "out";
              saveTasks();
              render();
              const label = target.flowDir === "in" ? "← Powrót" : target.flowDir === "both" ? "⇄ Dwukierunkowy" : "→ Wejście";
              showToast(`#${t.id} przepływ: ${label}`);
            }
          });
        }

        const previewPillEl = el.querySelector(".mn-preview-pill");
        if (previewPillEl) {
          previewPillEl.addEventListener("mousedown", (ev) => ev.stopPropagation());
          previewPillEl.addEventListener("click", (ev) => {
            ev.stopPropagation();
            mindmapPreviewTaskId = t.id;
            mindmapPreviewOpen = true;
            render();
          });
        }

        const openLinkEl = el.querySelector(".mn-open-link");
        if (openLinkEl) {
          openLinkEl.addEventListener("mousedown", (ev) => ev.stopPropagation());
          openLinkEl.addEventListener("click", (ev) => ev.stopPropagation());
        }

        const qStatusBtn = el.querySelector(".mn-quick-status");
        if (qStatusBtn) {
          qStatusBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
          qStatusBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const target = tasks.find((x) => x.id === t.id);
            if (!target) return;
            const order = ["Todo", "In Progress", "Paused", "Done"];
            const idx = order.indexOf(target.status || "Todo");
            target.status = order[(idx + 1) % order.length];
            saveTasks();
            render();
            showToast(`#${t.id} status → ${target.status}`);
          });
        }
        const qPrioBtn = el.querySelector(".mn-quick-prio");
        if (qPrioBtn) {
          qPrioBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
          qPrioBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const target = tasks.find((x) => x.id === t.id);
            if (!target) return;
            const order = ["Niski", "Średni", "Wysoki", "Krytyczny"];
            const idx = order.indexOf(target.priority || "Średni");
            target.priority = order[(idx + 1) % order.length];
            saveTasks();
            render();
            showToast(`#${t.id} priorytet → ${target.priority}`);
          });
        }
        const qWeakBtn = el.querySelector(".mn-weak-btn");
        if (qWeakBtn) {
          qWeakBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
          qWeakBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const target = tasks.find((x) => x.id === t.id);
            if (!target) return;
            target.weakSpot = !target.weakSpot;
            saveTasks();
            render();
            showToast(target.weakSpot ? `🚨 Oznaczono #${t.id} jako słaby punkt (rezygnacje pacjentów)` : `Zdjęto alert słabego punktu z #${t.id}`);
          });
        }
        const qEditBtn = el.querySelector(".mn-quick-edit");
        if (qEditBtn) {
          qEditBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
          qEditBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            openModal(t.id);
          });
        }
        const qDelBtn = el.querySelector(".mn-quick-del");
        if (qDelBtn) {
          qDelBtn.addEventListener("mousedown", (ev) => ev.stopPropagation());
          qDelBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            try { localStorage.setItem("bm_mm_clean_backup", JSON.stringify(tasks)); } catch {}
            tasks = tasks.filter((x) => x.id !== t.id);
            saveTasks();
            render();
            showToast(`🗑️ Usunięto #${t.id} (użyj ↩️ Cofnij, aby przywrócić)`);
          });
        }

        el.querySelector(".mn-check").addEventListener("click", (ev) => {
          ev.stopPropagation();
          const target = tasks.find((x) => x.id === t.id);
          if (target) {
            target.status = target.status === "Done" ? "Todo" : "Done";
            saveTasks();
            render();
            showToast(target.status === "Done" ? `Ukończono #${t.id}` : `Przywrócono #${t.id}`);
          }
        });

        if (hasKids) {
          const foldBtn = document.createElement("button");
          foldBtn.type = "button";
          foldBtn.className = `mn-fold-btn ${sideClass}`;
          foldBtn.title = isCollapsed ? "Rozwiń podzadania" : "Zwiń podzadania";
          foldBtn.textContent = isCollapsed ? `${n.children.length}` : "−";
          foldBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            if (mindmapCollapsed.has(n.id)) mindmapCollapsed.delete(n.id);
            else mindmapCollapsed.add(n.id);
            render();
          });
          el.appendChild(foldBtn);
        }

        const addSubBtn = document.createElement("button");
        addSubBtn.type = "button";
        addSubBtn.className = `mn-add-btn ${sideClass} ${hasKids ? "" : "no-fold"}`;
        addSubBtn.title = `Dodaj podzadanie do #${t.id}`;
        addSubBtn.textContent = "+";
        addSubBtn.addEventListener("click", (ev) => {
          ev.stopPropagation();
          mindmapQuickAdd = {
            targetLabel: `Podzadanie dla #${t.id}`,
            defaults: {
              parentId: t.id,
              status: t.status,
              type: t.type,
              priority: t.priority,
              labels: [...(t.labels || [])],
            },
          };
          render();
        });
        el.appendChild(addSubBtn);

        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          if (suppressNextClick) { suppressNextClick = false; return; }
          mindmapPreviewTaskId = t.id;
          mindmapPreviewOpen = true;
          render();
        });
        el.addEventListener("dblclick", (ev) => {
          ev.stopPropagation();
          openModal(t.id);
        });
      }

      const mediaBtn = document.createElement("button");
      mediaBtn.type = "button";
      mediaBtn.className = "mn-media-btn";
      mediaBtn.title = "Dodaj emotikonę, naklejkę lub zdjęcie";
      mediaBtn.textContent = "🎨";
      mediaBtn.addEventListener("click", openMediaEditor);
      el.appendChild(mediaBtn);

      nodesEl.appendChild(el);
    });

    // MindNode Visual Media Popover (Emoji / Stickers / Images)
    if (mindmapMediaEditor) {
      const { nodeId, nodeLabel, tab } = mindmapMediaEditor;
      const curMedia = mindmapMedia[nodeId] || {};
      const pop = document.createElement("div");
      pop.className = "mm-media-popover";
      pop.addEventListener("mousedown", (ev) => ev.stopPropagation());

      let bodyHtml = "";
      if (tab === "emoji") {
        bodyHtml = `
          <div class="mm-emoji-grid">
            ${MINDMAP_EMOJIS.map((em) => `<button type="button" class="mm-emoji-item ${curMedia.emoji === em ? "selected" : ""}" data-emoji="${em}">${em}</button>`).join("")}
          </div>
          <div style="display:flex;gap:6px">
            <input type="text" id="mm-custom-emoji" class="input" style="flex:1" placeholder="Lub wklej własną emotikonę..." value="${escapeHtml(curMedia.emoji || "")}" />
            <button type="button" id="mm-apply-emoji" class="btn btn-primary">OK</button>
          </div>
        `;
      } else if (tab === "sticker") {
        bodyHtml = `
          <div class="mm-sticker-grid">
            ${MINDMAP_STICKERS.map((s) => `
              <button type="button" class="mm-sticker-item ${curMedia.sticker === s.id ? "selected" : ""}" data-sticker="${s.id}">
                <span class="mn-sticker-badge" style="background:${s.bg}">${s.svg}</span>
                <span>${escapeHtml(s.label)}</span>
              </button>
            `).join("")}
          </div>
        `;
      } else {
        bodyHtml = `
          ${curMedia.image ? `<img class="mm-image-preview" src="${escapeHtml(curMedia.image)}" alt="Podgląd" />` : ""}
          <label class="mm-image-drop">
            <strong>📷 Wybierz zdjęcie z dysku</strong>
            <span>PNG, JPG, WebP — automatyczna optymalizacja offline</span>
            <input type="file" id="mm-image-file" accept="image/*" hidden />
          </label>
          <div style="display:flex;gap:6px">
            <input type="url" id="mm-image-url" class="input" style="flex:1" placeholder="Lub wklej link URL do zdjęcia..." value="${curMedia.image && !curMedia.image.startsWith("data:") ? escapeHtml(curMedia.image) : ""}" />
            <button type="button" id="mm-apply-url" class="btn btn-primary">Dodaj</button>
          </div>
        `;
      }

      pop.innerHTML = `
        <div class="mm-media-header">
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:255px">🎨 ${escapeHtml(nodeLabel)}</span>
          <button type="button" id="mm-media-close" class="btn btn-ghost icon-only" style="width:26px;height:26px;font-size:13px">✕</button>
        </div>
        <div class="mm-media-tabs">
          <button type="button" class="mm-media-tab ${tab === "emoji" ? "active" : ""}" data-mtab="emoji">Emotikony</button>
          <button type="button" class="mm-media-tab ${tab === "sticker" ? "active" : ""}" data-mtab="sticker">Naklejki</button>
          <button type="button" class="mm-media-tab ${tab === "image" ? "active" : ""}" data-mtab="image">Zdjęcie</button>
        </div>
        <div class="mm-media-body">${bodyHtml}</div>
        <div class="mm-media-footer">
          <button type="button" id="mm-media-clear" class="btn btn-ghost" style="font-size:12px;color:var(--danger)">Wyczyść grafikę</button>
          <button type="button" id="mm-media-done" class="btn btn-secondary" style="font-size:12px">Gotowe</button>
        </div>
      `;

      pop.querySelector("#mm-media-close").addEventListener("click", () => {
        mindmapMediaEditor = null;
        render();
      });
      pop.querySelector("#mm-media-done").addEventListener("click", () => {
        mindmapMediaEditor = null;
        render();
      });
      pop.querySelector("#mm-media-clear").addEventListener("click", () => {
        clearNodeMedia(nodeId);
        showToast("Usunięto grafikę węzła");
      });
      pop.querySelectorAll("[data-mtab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          mindmapMediaEditor = { ...mindmapMediaEditor, tab: btn.dataset.mtab };
          render();
        });
      });

      if (tab === "emoji") {
        pop.querySelectorAll("[data-emoji]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const em = btn.dataset.emoji;
            setNodeMedia(nodeId, { emoji: curMedia.emoji === em ? "" : em });
          });
        });
        pop.querySelector("#mm-apply-emoji").addEventListener("click", () => {
          const val = pop.querySelector("#mm-custom-emoji").value.trim();
          setNodeMedia(nodeId, { emoji: val });
        });
      } else if (tab === "sticker") {
        pop.querySelectorAll("[data-sticker]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const sid = btn.dataset.sticker;
            setNodeMedia(nodeId, { sticker: curMedia.sticker === sid ? "" : sid });
          });
        });
      } else {
        pop.querySelector("#mm-image-file").addEventListener("change", async (ev) => {
          const file = ev.target.files?.[0];
          if (!file) return;
          try {
            const dataUrl = await compressImageFile(file);
            setNodeMedia(nodeId, { image: dataUrl });
            showToast("Dodano zdjęcie do węzła");
          } catch {
            showToast("Nie udało się wczytać zdjęcia");
          }
        });
        pop.querySelector("#mm-apply-url").addEventListener("click", () => {
          const url = pop.querySelector("#mm-image-url").value.trim();
          setNodeMedia(nodeId, { image: url });
          if (url) showToast("Dodano grafikę do węzła");
        });
      }

      shell.appendChild(pop);
    }

    // Quick-add floating popover
    if (mindmapQuickAdd) {
      const qa = document.createElement("form");
      qa.className = "mindmap-quickadd";
      qa.innerHTML = `
        <span class="mindmap-control-label">Nowy węzeł (${escapeHtml(mindmapQuickAdd.targetLabel)}):</span>
        <input type="text" class="input" id="mm-quick-input" placeholder="Wpisz tytuł i naciśnij Enter..." required />
        <button type="submit" class="btn btn-primary">Dodaj</button>
        <button type="button" class="btn btn-ghost" id="mm-quick-cancel">Anuluj</button>
      `;
      qa.addEventListener("submit", (ev) => {
        ev.preventDefault();
        const title = qa.querySelector("#mm-quick-input").value.trim();
        if (!title) return;
        const nextId = tasks.length ? Math.max(...tasks.map((x) => x.id)) + 1 : 1;
        const d = mindmapQuickAdd.defaults || {};
        tasks.push({
          id: nextId,
          title,
          body: "",
          status: d.status || "Todo",
          priority: d.priority || "Średni",
          type: d.type || "Task",
          labels: d.labels ? [...d.labels] : [],
          assignee: "teraj-stack",
          startDate: new Date().toISOString().slice(0, 10),
          endDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
          url: "",
          ...(d.parentId ? { parentId: d.parentId } : {}),
        });
        mindmapQuickAdd = null;
        saveTasks();
        render();
        showToast(`Dodano węzeł #${nextId} na mapie myśli`);
      });
      qa.querySelector("#mm-quick-cancel").addEventListener("click", () => {
        mindmapQuickAdd = null;
        render();
      });
      viewport.appendChild(qa);
      requestAnimationFrame(() => qa.querySelector("#mm-quick-input")?.focus());
    }

    function applyTransform() {
      stage.style.transform = `translate3d(${mindmapTransform.x}px, ${mindmapTransform.y}px, 0) scale(${mindmapTransform.scale})`;
      zoomPctEl.textContent = `${Math.round(mindmapTransform.scale * 100)}%`;
      viewport.classList.toggle("is-far-zoom", mindmapTransform.scale < 0.65);
    }

    function focusOnNode(nodeId, targetScale = 0.92) {
      const targetNode = layout.nodes.find((x) => x.id === nodeId);
      if (!targetNode) return false;
      const rect = viewport.getBoundingClientRect();
      const vw = rect.width || 1100;
      const vh = rect.height || 620;
      const scale = Math.min(MAX_SCALE, Math.max(targetScale, mindmapTransform.scale));
      mindmapTransform.scale = scale;
      mindmapTransform.x = vw / 2 - targetNode.x * scale;
      mindmapTransform.y = vh / 2 - targetNode.y * scale;
      mindmapTransform.initialized = true;
      applyTransform();
      return true;
    }

    const MIN_SCALE = 0.06;
    const MAX_SCALE = 3.0;

    function zoomAtPoint(clientX, clientY, factor) {
      const rect = viewport.getBoundingClientRect();
      const mx = clientX - rect.left;
      const my = clientY - rect.top;
      const prevScale = mindmapTransform.scale;
      const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prevScale * factor));
      if (nextScale === prevScale) return;
      const ratio = nextScale / prevScale;
      mindmapTransform.x = mx - (mx - mindmapTransform.x) * ratio;
      mindmapTransform.y = my - (my - mindmapTransform.y) * ratio;
      mindmapTransform.scale = nextScale;
      applyTransform();
    }

    function fitToViewport(allowZoomOut = true) {
      const rect = viewport.getBoundingClientRect();
      const vw = rect.width || 1100;
      const vh = rect.height || 620;
      let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      const mmNodesEl = shell.querySelector("#mm-nodes");
      const renderedNodes = mmNodesEl ? mmNodesEl.querySelectorAll(".mn-node") : [];
      if (renderedNodes.length > 0) {
        renderedNodes.forEach((el) => {
          const x1 = el.offsetLeft;
          const y1 = el.offsetTop;
          const x2 = x1 + (el.offsetWidth || 160);
          const y2 = y1 + (el.offsetHeight || 48);
          if (Math.abs(x1) > 12000 || Math.abs(y1) > 12000) return;
          minX = Math.min(minX, x1 - 40);
          maxX = Math.max(maxX, x2 + 40);
          minY = Math.min(minY, y1 - 30);
          maxY = Math.max(maxY, y2 + 30);
        });
      }
      if (!Number.isFinite(minX) || !Number.isFinite(minY)) {
        const b = layout.computeBounds();
        minX = b.minX;
        maxX = b.maxX;
        minY = b.minY;
        maxY = b.maxY;
      }
      const bw = Math.max(200, maxX - minX);
      const bh = Math.max(150, maxY - minY);
      const fitScale = Math.min(1.15, Math.max(MIN_SCALE, Math.min((vw - 64) / bw, (vh - 64) / bh)));
      const scale = allowZoomOut ? fitScale : Math.max(0.75, fitScale);
      const cx = (minX + maxX) / 2;
      const cy = (minY + maxY) / 2;
      mindmapTransform.scale = scale;
      mindmapTransform.x = vw / 2 - cx * scale;
      mindmapTransform.y = vh / 2 - cy * scale;
      mindmapTransform.initialized = true;
      applyTransform();
    }

    if (mindmapPendingFocusNodeId) {
      const pendingId = mindmapPendingFocusNodeId;
      mindmapPendingFocusNodeId = null;
      requestAnimationFrame(() => {
        if (!focusOnNode(pendingId, 0.92)) fitToViewport(true);
      });
    } else if (!mindmapTransform.initialized) {
      requestAnimationFrame(() => fitToViewport(true));
    } else {
      applyTransform();
    }

    // Panning & Node Dragging
    let isPanning = false;
    let panStartX = 0;
    let panStartY = 0;
    let startTx = 0;
    let startTy = 0;

    // --- Flow Circling (SVG Freehand) & 3D Speech-Bubble Audit Pins Engine ---
    const annotSvg = shell.querySelector("#mm-annotate-svg");
    const pinsLayer = shell.querySelector("#mm-pins-layer");
    const annotCounterEl = shell.querySelector("#mm-annot-counter");
    let mmStrokes = loadMmStrokes();
    let mmPins = loadMmPins();
    let activeStroke = null;
    let activeStrokePathEl = null;
    let draggingPin = null;

    function clientToStageCoords(clientX, clientY) {
      const rect = viewport.getBoundingClientRect();
      return [
        (clientX - rect.left - mindmapTransform.x) / mindmapTransform.scale,
        (clientY - rect.top - mindmapTransform.y) / mindmapTransform.scale,
      ];
    }

    function updateAnnotCounter() {
      if (!annotCounterEl) return;
      const weakCount = (tasks || []).filter((t) => t.weakSpot).length;
      annotCounterEl.textContent = `Zakreślenia: ${mmStrokes.length} · Notatki: ${mmPins.length} · Słabe punkty: ${weakCount}`;
    }

    function renderAnnotStrokes() {
      if (!annotSvg) return;
      annotSvg.innerHTML = "";
      if (mmShowPatientTrails) {
        const trailNodes = layout.nodes
          .filter((n) => n.task && typeof n.task.flowTrailOrder === "number")
          .sort((a, b) => a.task.flowTrailOrder - b.task.flowTrailOrder);
        if (trailNodes.length >= 2) {
          const byOrd = new Map(trailNodes.map((n) => [n.task.flowTrailOrder, n]));
          const defsT = document.createElementNS(svgNS, "defs");
          defsT.innerHTML = Object.entries(PATIENT_TRAIL_PALETTE).map(([ord, meta]) => `
            <marker id="mm-trail-arrow-${ord}" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M 1 1.5 L 11 6 L 1 10.5 L 3.2 6 Z" fill="${meta.color}"/>
            </marker>
          `).join("");
          annotSvg.appendChild(defsT);

          // Figma-style logical patient journey transitions between trails
          const transitions = [
            { from: 1, to: 2, label: "1→2 Edukacja", curve: -90 },
            { from: 2, to: 5, label: "2→5 Wycena", curve: -155 },
            { from: 3, to: 4, label: "3⇄4 Sklep↔Strefa", curve: 95 },
            { from: 4, to: 5, label: "4→5 Cennik", curve: 115 },
            { from: 5, to: 6, label: "5→6 Rezerwacja", curve: -100 },
            { from: 5, to: 7, label: "5→7 E-Wizyta", curve: 120 },
            { from: 4, to: 8, label: "4→8 Bioelektryczna", curve: 185 },
          ];
          transitions.forEach((tr) => {
            const a = byOrd.get(tr.from);
            const b = byOrd.get(tr.to);
            if (!a || !b) return;
            const meta = getPatientTrailMeta(tr.from) || { color: "#38bdf8" };
            const isDim = mmActiveTrailFilter !== null && mmActiveTrailFilter !== tr.from && mmActiveTrailFilter !== tr.to;
            const sideDir = a.dir < 0 ? -1 : 1;
            const sx = a.x + sideDir * (a.w / 2 + 12);
            const sy = a.y;
            const ex = b.x + sideDir * (b.w / 2 + 12);
            const ey = b.y;
            const cx = (sideDir < 0 ? Math.min(sx, ex) : Math.max(sx, ex)) + sideDir * (Math.abs(tr.curve) + 65);
            const cy = (sy + ey) / 2;

            const tp = document.createElementNS(svgNS, "path");
            tp.setAttribute("d", `M ${sx} ${sy} Q ${cx} ${cy}, ${ex} ${ey}`);
            tp.setAttribute("fill", "none");
            tp.setAttribute("stroke", meta.color);
            tp.setAttribute("stroke-width", isDim ? "2.5" : "5.5");
            tp.setAttribute("stroke-dasharray", tr.from === 3 ? "14 7" : "none");
            tp.setAttribute("stroke-linecap", "round");
            tp.setAttribute("stroke-opacity", isDim ? "0.18" : "0.95");
            tp.setAttribute("marker-end", `url(#mm-trail-arrow-${tr.from})`);
            tp.style.filter = isDim ? "none" : `drop-shadow(0 0 8px ${meta.color})`;
            annotSvg.appendChild(tp);

            // Midpoint Figma pill label
            const lx = 0.25 * sx + 0.5 * cx + 0.25 * ex;
            const ly = 0.25 * sy + 0.5 * cy + 0.25 * ey;
            const gLabel = document.createElementNS(svgNS, "g");
            gLabel.setAttribute("opacity", isDim ? "0.2" : "1");
            const pillW = Math.max(120, tr.label.length * 9.5 + 24);
            const rect = document.createElementNS(svgNS, "rect");
            rect.setAttribute("x", String(lx - pillW / 2));
            rect.setAttribute("y", String(ly - 15));
            rect.setAttribute("width", String(pillW));
            rect.setAttribute("height", "30");
            rect.setAttribute("rx", "15");
            rect.setAttribute("fill", "#06161c");
            rect.setAttribute("stroke", meta.color);
            rect.setAttribute("stroke-width", "2.2");
            const txt = document.createElementNS(svgNS, "text");
            txt.setAttribute("x", String(lx));
            txt.setAttribute("y", String(ly + 5));
            txt.setAttribute("text-anchor", "middle");
            txt.setAttribute("fill", meta.color);
            txt.setAttribute("font-size", "14");
            txt.setAttribute("font-weight", "800");
            txt.setAttribute("font-family", "system-ui, -apple-system, sans-serif");
            txt.textContent = tr.label;
            gLabel.appendChild(rect);
            gLabel.appendChild(txt);
            annotSvg.appendChild(gLabel);
          });
        }
      }
      mmStrokes.forEach((st) => {
        const p = document.createElementNS(svgNS, "path");
        p.setAttribute("d", pointsToSvgPath(st.points));
        p.setAttribute("fill", "none");
        p.setAttribute("stroke", st.color || "#fb7185");
        p.setAttribute("stroke-width", String(st.width || 6));
        p.setAttribute("stroke-linecap", "round");
        p.setAttribute("stroke-linejoin", "round");
        p.setAttribute("stroke-opacity", "0.92");
        p.style.filter = `drop-shadow(0 0 8px ${st.color || "#fb7185"})`;
        annotSvg.appendChild(p);
      });
      updateAnnotCounter();
    }

    const PIN_TAGS = [
      { id: "dropoff", label: "🚨 Rezygnacja pacjenta" },
      { id: "attention", label: "⚠️ Utrata zainteresowania" },
      { id: "flow", label: "🔁 Przepływ" },
      { id: "note", label: "💡 Uwaga" },
    ];

    function renderAnnotPins() {
      if (!pinsLayer) return;
      pinsLayer.innerHTML = "";
      mmPins.forEach((pin) => {
        const card = document.createElement("div");
        const pinCls = pin.kind === "dropoff" ? "pin-dropoff" : pin.kind === "flow" ? "pin-flow" : "";
        card.className = `mm-audit-pin ${pinCls}`;
        card.style.left = `${pin.x}px`;
        card.style.top = `${pin.y}px`;
        const tagMeta = PIN_TAGS.find((t) => t.id === pin.kind) || PIN_TAGS[0];
        const isEditing = mmEditingPinId === pin.id;
        card.innerHTML = `
          <div class="mm-pin-head">
            <button type="button" class="mm-pin-tag-btn" style="border:none;background:rgba(0,0,0,0.08);border-radius:999px;padding:2px 8px;font-size:11px;font-weight:800;color:inherit;cursor:pointer" title="Kliknij, aby zmienić kategorię notatki">${escapeHtml(tagMeta.label)}</button>
            <div style="display:flex;gap:4px">
              <button type="button" class="mm-pin-edit-btn" style="border:none;background:rgba(0,0,0,0.10);border-radius:999px;padding:2px 6px;font-size:11px;font-weight:800;color:inherit;cursor:pointer" title="Edytuj treść">✎</button>
              <button type="button" class="mm-pin-del-btn" style="border:none;background:rgba(225,29,72,0.18);border-radius:999px;padding:2px 6px;font-size:11px;font-weight:800;color:inherit;cursor:pointer" title="Usuń notatkę">✕</button>
            </div>
          </div>
          ${
            isEditing
              ? `<textarea class="mm-pin-input" placeholder="Opisz gdzie pacjent rezygnuje lub co poprawić...">${escapeHtml(pin.text || "")}</textarea>
                 <div style="display:flex;justify-content:flex-end;gap:6px;margin-top:6px">
                   <button type="button" class="mm-pin-save-btn" style="border:none;background:#6d28d9;color:#fff;border-radius:999px;padding:4px 12px;font-size:11px;font-weight:800;cursor:pointer">Zapisz</button>
                 </div>`
              : `<div class="mm-pin-text">${escapeHtml(pin.text || "Kliknij ✎, aby dodać treść notatki...")}</div>`
          }
        `;

        card.addEventListener("mousedown", (ev) => {
          ev.stopPropagation();
          if (ev.target.closest("button, textarea")) return;
          draggingPin = {
            pin,
            el: card,
            startClientX: ev.clientX,
            startClientY: ev.clientY,
            origX: pin.x,
            origY: pin.y,
          };
        });
        card.addEventListener("click", (ev) => ev.stopPropagation());

        const tagBtn = card.querySelector(".mm-pin-tag-btn");
        if (tagBtn) {
          tagBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            const curIdx = PIN_TAGS.findIndex((t) => t.id === pin.kind);
            pin.kind = PIN_TAGS[(curIdx + 1) % PIN_TAGS.length].id;
            saveMmPins(mmPins);
            renderAnnotPins();
          });
        }
        const editBtn = card.querySelector(".mm-pin-edit-btn");
        if (editBtn) {
          editBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            mmEditingPinId = isEditing ? null : pin.id;
            renderAnnotPins();
          });
        }
        const delBtn = card.querySelector(".mm-pin-del-btn");
        if (delBtn) {
          delBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            mmPins = mmPins.filter((p) => p.id !== pin.id);
            if (mmEditingPinId === pin.id) mmEditingPinId = null;
            saveMmPins(mmPins);
            renderAnnotPins();
          });
        }
        const saveBtn = card.querySelector(".mm-pin-save-btn");
        const textarea = card.querySelector(".mm-pin-input");
        if (textarea) {
          setTimeout(() => textarea.focus(), 10);
          textarea.addEventListener("keydown", (ev) => {
            if ((ev.metaKey || ev.ctrlKey) && ev.key === "Enter") {
              pin.text = textarea.value.trim() || "Notatka przepływu";
              mmEditingPinId = null;
              saveMmPins(mmPins);
              renderAnnotPins();
            }
          });
        }
        if (saveBtn && textarea) {
          saveBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            pin.text = textarea.value.trim() || "Notatka przepływu";
            mmEditingPinId = null;
            saveMmPins(mmPins);
            renderAnnotPins();
          });
        }
        pinsLayer.appendChild(card);
      });
      updateAnnotCounter();
    }

    renderAnnotStrokes();
    renderAnnotPins();

    // Wire audit sub-bar buttons
    const quickAddBranchBtn = shell.querySelector("#mm-quick-add-branch");
    if (quickAddBranchBtn) {
      quickAddBranchBtn.addEventListener("click", () => {
        const targetBranch = activeBranchNode || tree.children[0] || null;
        const defaults = targetBranch && targetBranch.quickDefaults ? { ...targetBranch.quickDefaults } : { status: "Todo", priority: "Wysoki", type: "Task" };
        mindmapQuickAdd = {
          targetLabel: targetBranch ? `Gałąź: ${targetBranch.label}` : "Nowe zadanie na Mapie Myśli",
          defaults,
        };
        render();
      });
    }
    shell.querySelector("#mm-mode-pan")?.addEventListener("click", () => {
      mmAnnotMode = "pan";
      render();
    });
    shell.querySelector("#mm-mode-draw")?.addEventListener("click", () => {
      mmAnnotMode = mmAnnotMode === "draw" ? "pan" : "draw";
      render();
      if (mmAnnotMode === "draw") showToast("✏️ Tryb zakreślania WŁ — zaznacz odręcznie słabe punkty i przepływy");
    });
    shell.querySelector("#mm-mode-pin")?.addEventListener("click", () => {
      mmAnnotMode = mmAnnotMode === "pin" ? "pan" : "pin";
      render();
      if (mmAnnotMode === "pin") showToast("📌 Tryb notatki WŁ — kliknij w dowolnym miejscu mapy, aby postawić chmurkę");
    });
    shell.querySelectorAll(".mm-color-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        mmPenColor = dot.getAttribute("data-pen") || "#fb7185";
        mmAnnotMode = "draw";
        render();
      });
    });
    shell.querySelector("#mm-undo-stroke")?.addEventListener("click", () => {
      if (!mmStrokes.length) { showToast("Brak zakreśleń do cofnięcia"); return; }
      mmStrokes.pop();
      saveMmStrokes(mmStrokes);
      renderAnnotStrokes();
      showToast("↩️ Cofnięto ostatnie zakreślenie");
    });
    shell.querySelector("#mm-clear-annot")?.addEventListener("click", () => {
      if (!mmStrokes.length && !mmPins.length) { showToast("Brak zaznaczeń do wyczyszczenia"); return; }
      mmStrokes = [];
      mmPins = [];
      mmEditingPinId = null;
      saveMmStrokes(mmStrokes);
      saveMmPins(mmPins);
      renderAnnotStrokes();
      renderAnnotPins();
      showToast("🧹 Wyczyszczono zakreślenia i notatki na tej mapie");
    });
    shell.querySelector("#mm-toggle-trails")?.addEventListener("click", () => {
      mmShowPatientTrails = !mmShowPatientTrails;
      render();
      showToast(mmShowPatientTrails ? "🧭 Włączono kolorowe szlaki przepływu pacjentów" : "Ukryto szlaki przepływu pacjentów");
    });

    const applyMindMapFontScale = (nextScale) => {
      const clamped = Math.round(Math.min(2.0, Math.max(0.85, nextScale)) * 100) / 100;
      mindmapFontScale = clamped;
      try { localStorage.setItem(MINDMAP_FONT_SCALE_KEY, String(clamped)); } catch {}
      render();
      showToast(`Aa Wielkość liter na drzewie: ${Math.round(clamped * 100)}%`);
    };
    shell.querySelector("#mm-font-dec")?.addEventListener("click", () => applyMindMapFontScale(mindmapFontScale - 0.15));
    shell.querySelector("#mm-font-inc")?.addEventListener("click", () => applyMindMapFontScale(mindmapFontScale + 0.15));
    shell.querySelector("#mm-font-scale-select")?.addEventListener("change", (ev) => {
      const val = parseFloat(ev.target.value);
      if (Number.isFinite(val)) applyMindMapFontScale(val);
    });
    shell.querySelectorAll(".mm-trail-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const val = chip.getAttribute("data-trail");
        mmActiveTrailFilter = val === "all" ? null : Number(val);
        render();
      });
    });

    viewport.addEventListener("mousedown", (ev) => {
      if (ev.button !== 0) return;
      if (ev.target.closest(".mm-audit-pin, .mindmap-quickadd, .mm-media-popover")) return;
      if (mmAnnotMode === "draw") {
        ev.preventDefault();
        const pt = clientToStageCoords(ev.clientX, ev.clientY);
        activeStroke = { id: `st_${Date.now()}`, color: mmPenColor, width: 6, points: [pt] };
        const pathEl = document.createElementNS(svgNS, "path");
        pathEl.setAttribute("fill", "none");
        pathEl.setAttribute("stroke", mmPenColor);
        pathEl.setAttribute("stroke-width", "6");
        pathEl.setAttribute("stroke-linecap", "round");
        pathEl.setAttribute("stroke-linejoin", "round");
        pathEl.setAttribute("stroke-opacity", "0.94");
        pathEl.style.filter = `drop-shadow(0 0 8px ${mmPenColor})`;
        annotSvg.appendChild(pathEl);
        activeStrokePathEl = pathEl;
        return;
      }
      if (mmAnnotMode === "pin") {
        ev.preventDefault();
        const [sx, sy] = clientToStageCoords(ev.clientX, ev.clientY);
        const newPin = {
          id: `pin_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          x: sx,
          y: sy,
          kind: "dropoff",
          text: "",
        };
        mmPins.push(newPin);
        mmEditingPinId = newPin.id;
        saveMmPins(mmPins);
        renderAnnotPins();
        return;
      }
      if (ev.target.closest(".mn-node")) return;
      isPanning = true;
      viewport.classList.add("panning");
      panStartX = ev.clientX;
      panStartY = ev.clientY;
      startTx = mindmapTransform.x;
      startTy = mindmapTransform.y;
    });

    if (renderMindMap._cleanup) renderMindMap._cleanup();

    const onMouseMove = (ev) => {
      if (activeStroke && activeStrokePathEl) {
        const pt = clientToStageCoords(ev.clientX, ev.clientY);
        const last = activeStroke.points[activeStroke.points.length - 1];
        if (!last || Math.hypot(pt[0] - last[0], pt[1] - last[1]) >= 4) {
          activeStroke.points.push(pt);
          activeStrokePathEl.setAttribute("d", pointsToSvgPath(activeStroke.points));
        }
        return;
      }
      if (draggingPin) {
        const dx = (ev.clientX - draggingPin.startClientX) / mindmapTransform.scale;
        const dy = (ev.clientY - draggingPin.startClientY) / mindmapTransform.scale;
        draggingPin.pin.x = draggingPin.origX + dx;
        draggingPin.pin.y = draggingPin.origY + dy;
        draggingPin.el.style.left = `${draggingPin.pin.x}px`;
        draggingPin.el.style.top = `${draggingPin.pin.y}px`;
        return;
      }
      if (dragState) {
        const dxScreen = ev.clientX - dragState.startMouseX;
        const dyScreen = ev.clientY - dragState.startMouseY;
        if (!dragState.moved && Math.hypot(dxScreen, dyScreen) < 5) return;
        if (!dragState.moved) {
          dragState.moved = true;
          dragState.primaryEl.classList.add("is-dragging");
        }
        const dx = dxScreen / mindmapTransform.scale;
        const dy = dyScreen / mindmapTransform.scale;
        dragState.starts.forEach(({ n, x, y }) => {
          n.x = x + dx;
          n.y = y + dy;
          if (n._el) {
            n._el.style.left = `${n.x}px`;
            n._el.style.top = `${n.y}px`;
          }
        });
        updateAllEdges();
        return;
      }
      if (!isPanning) return;
      mindmapTransform.x = startTx + (ev.clientX - panStartX);
      mindmapTransform.y = startTy + (ev.clientY - panStartY);
      applyTransform();
    };
    const onMouseUp = () => {
      if (activeStroke) {
        if (activeStroke.points.length >= 2) {
          mmStrokes.push(activeStroke);
          saveMmStrokes(mmStrokes);
          updateAnnotCounter();
        } else if (activeStrokePathEl && activeStrokePathEl.parentNode) {
          activeStrokePathEl.parentNode.removeChild(activeStrokePathEl);
        }
        activeStroke = null;
        activeStrokePathEl = null;
        return;
      }
      if (draggingPin) {
        saveMmPins(mmPins);
        draggingPin = null;
        return;
      }
      if (dragState) {
        dragState.primaryEl.classList.remove("is-dragging");
        if (dragState.moved) {
          suppressNextClick = true;
          setTimeout(() => { suppressNextClick = false; }, 120);
          saveMindMapPositions(layout.nodes);
        }
        dragState = null;
        return;
      }
      if (!isPanning) return;
      isPanning = false;
      viewport.classList.remove("panning");
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    renderMindMap._cleanup = () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    // Direct, zero-lag zoom & pan:
    // - Wheel / trackpad pinch (ctrlKey/metaKey) or vertical wheel = instant zoom toward cursor
    // - Shift + wheel or horizontal trackpad scroll = pan
    // - Drag on canvas = pan; double-click empty canvas = fit to viewport
    viewport.addEventListener(
      "wheel",
      (ev) => {
        ev.preventDefault();
        if (ev.shiftKey) {
          mindmapTransform.x -= (ev.deltaX || ev.deltaY);
          mindmapTransform.y -= ev.deltaX ? ev.deltaY : 0;
          applyTransform();
          return;
        }
        const isPinch = ev.ctrlKey || ev.metaKey;
        if (isPinch || Math.abs(ev.deltaY) >= Math.abs(ev.deltaX)) {
          const unitScale = ev.deltaMode === 1 ? 28 : ev.deltaMode === 2 ? 240 : 1;
          const dy = Math.max(-160, Math.min(160, ev.deltaY * unitScale));
          const sensitivity = isPinch ? 0.012 : 0.0025;
          const factor = Math.exp(-dy * sensitivity);
          zoomAtPoint(ev.clientX, ev.clientY, factor);
        } else {
          mindmapTransform.x -= ev.deltaX;
          mindmapTransform.y -= ev.deltaY;
          applyTransform();
        }
      },
      { passive: false }
    );

    // Safari / trackpad gesture events fallback
    let gestureStartScale = 1;
    viewport.addEventListener("gesturestart", (ev) => {
      ev.preventDefault();
      gestureStartScale = mindmapTransform.scale;
    });
    viewport.addEventListener("gesturechange", (ev) => {
      ev.preventDefault();
      const target = Math.min(MAX_SCALE, Math.max(MIN_SCALE, gestureStartScale * (ev.scale || 1)));
      const factor = target / mindmapTransform.scale;
      zoomAtPoint(ev.clientX || viewport.getBoundingClientRect().left + viewport.clientWidth / 2,
                  ev.clientY || viewport.getBoundingClientRect().top + viewport.clientHeight / 2,
                  factor);
    });

    // Responsive refit when viewport resizes
    const resizeObserver = new ResizeObserver(() => {
      if (mindmapTransform.initialized) {
        applyTransform();
      }
    });
    resizeObserver.observe(viewport);
    const prevCleanup = renderMindMap._cleanup;
    renderMindMap._cleanup = () => {
      if (prevCleanup) prevCleanup();
      resizeObserver.disconnect();
    };

    // Toolbar controls
    shell.querySelector("#mm-group-select").addEventListener("change", (ev) => {
      mindmapGroupBy = ev.target.value;
      mindmapCollapsed.clear();
      mindmapTransform.initialized = false;
      render();
    });

    shell.querySelector("#mm-layout-select").addEventListener("change", (ev) => {
      mindmapLayout = ev.target.value;
      mindmapTransform.initialized = false;
      render();
    });

    const activeBranchSelect = shell.querySelector("#mm-active-branch-select");
    if (activeBranchSelect) {
      activeBranchSelect.addEventListener("change", (ev) => {
        const nextId = ev.target.value;
        setMindMapActiveBranch(nextId, Boolean(nextId));
        if (!nextId) mindmapTransform.initialized = false;
        render();
      });
    }

    const focusOnlyBtn = shell.querySelector("#mm-focus-only");
    if (focusOnlyBtn) {
      focusOnlyBtn.addEventListener("click", () => {
        mindmapFocusOnly = !mindmapFocusOnly;
        localStorage.setItem(MINDMAP_FOCUS_ONLY_KEY, mindmapFocusOnly ? "1" : "0");
        mindmapTransform.initialized = false;
        render();
        showToast(mindmapFocusOnly ? "Tryb: aktywny tylko zaznaczony segment" : "Tryb: ręczne rozwijanie wszystkich gałęzi");
      });
    }

    shell.querySelector("#mm-toggle-all").addEventListener("click", () => {
      if (mindmapFocusOnly) {
        if (mindmapActiveBranchId) {
          setMindMapActiveBranch("", false);
        } else {
          mindmapFocusOnly = false;
          localStorage.setItem(MINDMAP_FOCUS_ONLY_KEY, "0");
          mindmapCollapsed.clear();
        }
      } else if (mindmapCollapsed.size) {
        mindmapCollapsed.clear();
      } else {
        tree.children.forEach((b) => mindmapCollapsed.add(b.id));
      }
      mindmapTransform.initialized = false;
      render();
    });

    const findDeadTaskIds = () => {
      const seenTitles = new Set();
      const deadIds = new Set();
      (tasks || []).forEach((t) => {
        const title = String(t.title || "").trim();
        const url = String(t.url || "").trim();
        const body = String(t.body || "").trim();
        const norm = title.toLowerCase();
        const isDup = norm && seenTitles.has(norm);
        if (norm) seenTitles.add(norm);
        const isDeadLink = !url || url === "#" || url === "/" || url === "http://localhost:3000/";
        const isEmptyOrBroken = title.length < 3 || (isDeadLink && body.length < 8);
        if (isDup || isEmptyOrBroken) deadIds.add(t.id);
      });
      return deadIds;
    };

    const undoCleanBtn = shell.querySelector("#mm-undo-clean");
    if (undoCleanBtn && localStorage.getItem("bm_mm_clean_backup")) {
      undoCleanBtn.classList.remove("hidden");
    }

    shell.querySelector("#mm-reset-pos").addEventListener("click", () => {
      clearMindMapPositions();
      mindmapCollapsed.clear();
      tree.children.forEach((b, idx) => { if (idx > 0) mindmapCollapsed.add(b.id); });
      mindmapTransform.initialized = false;
      render();
      showToast("📐 Uporządkowano mapę w zwartym układzie kompaktowym");
    });

    const findDeadBtn = shell.querySelector("#mm-find-dead");
    if (findDeadBtn) {
      const initialDead = findDeadTaskIds();
      findDeadBtn.textContent = `🔍 Ślepe punkty (${initialDead.size})`;
      findDeadBtn.addEventListener("click", () => {
        const deadIds = findDeadTaskIds();
        findDeadBtn.textContent = `🔍 Ślepe punkty (${deadIds.size})`;
        let marked = 0;
        nodesEl.querySelectorAll(".mn-node-task").forEach((el) => {
          const idMatch = el.textContent && el.textContent.match(/#(\d+)/);
          const tid = idMatch ? Number(idMatch[1]) : null;
          if (tid && deadIds.has(tid)) {
            el.style.outline = "4px solid #f43f5e";
            el.style.boxShadow = "0 0 0 8px rgba(244,63,94,0.35), 0 18px 36px rgba(0,0,0,0.85)";
            marked++;
          } else {
            el.style.outline = "";
          }
        });
        showToast(deadIds.size ? `🔍 Wykryto ${deadIds.size} ślepych/pustych lub zduplikowanych punktów (podświetlono ${marked} widocznych)` : "✅ Brak ślepych punktów — mapa jest czysta!");
      });
    }

    const cleanDeadBtn = shell.querySelector("#mm-clean-dead");
    if (cleanDeadBtn) {
      cleanDeadBtn.addEventListener("click", () => {
        const deadIds = findDeadTaskIds();
        if (!deadIds.size) {
          showToast("✅ Brak ślepych lub zduplikowanych punktów do usunięcia.");
          return;
        }
        try {
          localStorage.setItem("bm_mm_clean_backup", JSON.stringify(tasks));
        } catch {}
        tasks = tasks.filter((t) => !deadIds.has(t.id));
        saveTasks();
        clearMindMapPositions();
        mindmapTransform.initialized = false;
        render();
        showToast(`🧹 Usunięto ${deadIds.size} ślepych/zduplikowanych punktów (kliknij ↩️ Cofnij, aby przywrócić)`);
      });
    }

    if (undoCleanBtn) {
      undoCleanBtn.addEventListener("click", () => {
        try {
          const raw = localStorage.getItem("bm_mm_clean_backup");
          if (!raw) return;
          const restored = JSON.parse(raw);
          if (Array.isArray(restored) && restored.length) {
            tasks = restored;
            localStorage.removeItem("bm_mm_clean_backup");
            saveTasks();
            mindmapTransform.initialized = false;
            render();
            showToast("↩️ Przywrócono stan mapy sprzed porządkowania");
          }
        } catch {}
      });
    }

    shell.querySelector("#mm-zoom-in").addEventListener("click", () => {
      const rect = viewport.getBoundingClientRect();
      zoomAtPoint(rect.left + rect.width / 2, rect.top + rect.height / 2, 1.25);
    });

    shell.querySelector("#mm-zoom-out").addEventListener("click", () => {
      const rect = viewport.getBoundingClientRect();
      zoomAtPoint(rect.left + rect.width / 2, rect.top + rect.height / 2, 0.8);
    });

    shell.querySelector("#mm-fit").addEventListener("click", () => fitToViewport(true));
    shell.querySelector("#mm-export-svg").addEventListener("click", () => exportMindMapSvg(layout));
  }

  function render(opts = {}) {
    const winX = window.scrollX || 0;
    const winY = window.scrollY || 0;
    const prevCanvas = contentEl ? contentEl.querySelector(".mindmap-canvas") : null;
    const prevCanvasScroll = prevCanvas
      ? { left: prevCanvas.scrollLeft, top: prevCanvas.scrollTop }
      : null;

    if (opts && opts.gentle && contentEl) {
      contentEl.style.transition = "opacity 280ms ease-out";
      contentEl.style.opacity = "0.94";
    }

    const list = getFilteredTasks();
    renderStats(list);
    if (currentView === "board") renderBoard(list);
    else if (currentView === "table") renderTable(list);
    else if (currentView === "roadmap") renderRoadmap(list);
    else renderMindMap(list);

    if (opts && opts.preserveScroll) {
      requestAnimationFrame(() => {
        const nextCanvas = contentEl ? contentEl.querySelector(".mindmap-canvas") : null;
        if (nextCanvas && prevCanvasScroll) {
          nextCanvas.scrollLeft = prevCanvasScroll.left;
          nextCanvas.scrollTop = prevCanvasScroll.top;
        }
        window.scrollTo(winX, winY);
        if (opts.gentle && contentEl) {
          contentEl.style.opacity = "1";
        }
      });
    } else if (opts && opts.gentle && contentEl) {
      requestAnimationFrame(() => {
        contentEl.style.opacity = "1";
      });
    }
  }

  function openModal(id = null) {
    const isNew = id === null;
    const t = isNew
      ? {
          id: "",
          title: "",
          status: "Todo",
          priority: "Średni",
          type: "Task",
          startDate: new Date().toISOString().slice(0, 10),
          endDate: new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10),
          assignee: "teraj-stack",
          labels: [],
          body: "",
          url: "",
        }
      : tasks.find((x) => x.id === id);

    if (!t) return;

    document.getElementById("modal-title").textContent = isNew ? "Nowe zadanie" : `Zadanie #${t.id}`;
    document.getElementById("field-id").value = t.id;
    document.getElementById("field-title").value = t.title;
    document.getElementById("field-status").value = t.status;
    document.getElementById("field-priority").value = t.priority;
    document.getElementById("field-type").value = t.type;
    document.getElementById("field-start").value = t.startDate || "";
    document.getElementById("field-end").value = t.endDate || "";
    document.getElementById("field-assignee").value = t.assignee || "";
    document.getElementById("field-labels").value = (t.labels || []).join(", ");
    document.getElementById("field-body").value = t.body || "";
    modalChecklistItems = getTaskChecklist(t).map((it) => ({ text: it.text, done: Boolean(it.done) }));
    renderModalChecklist();

    const delBtn = document.getElementById("btn-delete-task");
    delBtn.classList.toggle("hidden", isNew);

    const ghLink = document.getElementById("field-github-link");
    if (t.url) {
      ghLink.href = t.url;
      ghLink.classList.remove("hidden");
    } else {
      ghLink.classList.add("hidden");
    }

    stopBodyVoiceDictation(true);
    modalEl.classList.remove("hidden");
    document.getElementById("field-title").focus();
  }

  // Interactive checklist inside Task Modal (auto-populated from voice / text commands)
  let modalChecklistItems = [];

  function renderModalChecklist() {
    const box = document.getElementById("modal-checklist-box");
    if (!box) return;
    if (!modalChecklistItems.length) {
      box.innerHTML = '<div class="modal-checklist-empty">Brak punktów — podyktuj polecenie głosem lub kliknij „✨ Rozbij na punkty”, aby automatycznie utworzyć listę na kafelek Kanban.</div>';
      return;
    }
    box.innerHTML = "";
    modalChecklistItems.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "modal-checklist-row" + (item.done ? " is-done" : "");

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = Boolean(item.done);
      cb.addEventListener("change", () => {
        modalChecklistItems[idx].done = cb.checked;
        row.classList.toggle("is-done", cb.checked);
      });

      const inp = document.createElement("input");
      inp.type = "text";
      inp.value = item.text || "";
      inp.placeholder = "Treść punktu zadania…";
      inp.addEventListener("input", () => {
        modalChecklistItems[idx].text = inp.value;
      });

      const del = document.createElement("button");
      del.type = "button";
      del.className = "modal-checklist-del";
      del.title = "Usuń punkt";
      del.textContent = "✕";
      del.addEventListener("click", () => {
        modalChecklistItems.splice(idx, 1);
        renderModalChecklist();
      });

      row.appendChild(cb);
      row.appendChild(inp);
      row.appendChild(del);
      box.appendChild(row);
    });
  }

  async function autoGenerateChecklistFromBody(autoTriggered = false) {
    const bodyInput = document.getElementById("field-body");
    const titleInput = document.getElementById("field-title");
    const autoBtn = document.getElementById("btn-auto-checklist");
    const rawText = String((bodyInput && bodyInput.value) || "").trim();
    if (!rawText) {
      if (!autoTriggered) {
        setBodyVoiceStatus("Najpierw wpisz lub podyktuj treść polecenia w polu Opis.", "error");
      }
      return;
    }

    if (autoBtn) {
      autoBtn.disabled = true;
      autoBtn.textContent = "⏳ Tworzę punkty…";
    }
    setBodyVoiceStatus("Tworzę wypunktowaną listę zadań z polecenia…");

    let extracted = null;
    try {
      const resp = await fetch("/api/ai/extract-checklist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: rawText,
          existingTitle: titleInput ? titleInput.value.trim() : "",
        }),
      });
      if (resp.ok) {
        const data = await resp.json().catch(() => null);
        if (data && Array.isArray(data.items) && data.items.length > 0) {
          extracted = data;
        }
      }
    } catch (_) {}

    if (!extracted) {
      const local = splitPolishCommandToChecklist(rawText);
      extracted = { ...local, provider: "local-nlp" };
    }

    if (extracted.items && extracted.items.length > 0) {
      // Merge without duplicating existing points
      const existingLower = new Set(modalChecklistItems.map((x) => x.text.trim().toLowerCase()));
      for (const txt of extracted.items) {
        const cleanTxt = String(txt || "").trim();
        if (cleanTxt && !existingLower.has(cleanTxt.toLowerCase())) {
          existingLower.add(cleanTxt.toLowerCase());
          modalChecklistItems.push({ text: cleanTxt, done: false });
        }
      }
      renderModalChecklist();

      if (bodyInput) {
        bodyInput.value = syncChecklistIntoBody(rawText, modalChecklistItems);
      }
      if (titleInput && !titleInput.value.trim() && extracted.suggestedTitle) {
        titleInput.value = extracted.suggestedTitle;
      }

      const via = extracted.provider === "gemini" ? "AI Gemini" : "analiza PL";
      setBodyVoiceStatus(
        `Utworzono ${modalChecklistItems.length} wypunktowanych zadań (${via}) — wyświetlą się na kafelku Kanban.`,
        "ok"
      );
    } else if (!autoTriggered) {
      setBodyVoiceStatus("Nie udało się wyodrębnić punktów — możesz dodać je ręcznie przyciskiem „+ Dodaj punkt”.", "error");
    }

    if (autoBtn) {
      autoBtn.disabled = false;
      autoBtn.textContent = "✨ Rozbij na punkty";
    }
  }

  // Hybrid Voice-to-Text for Task Description (#field-body): Web Speech PL + Gemini STT fallback
  const bodyVoiceState = {
    active: false,
    processing: false,
    recognition: null,
    mediaRecorder: null,
    mediaStream: null,
    chunks: [],
    baseText: "",
    finalTranscript: "",
    gotWebSpeechText: false,
  };

  function setBodyVoiceStatus(message, tone = "") {
    const el = document.getElementById("voice-body-status");
    if (!el) return;
    el.textContent = message || "";
    el.className = "voice-body-status" + (tone ? " is-" + tone : "");
  }

  function updateBodyVoiceButtonUI() {
    const btn = document.getElementById("btn-voice-body");
    if (!btn) return;
    const label = btn.querySelector(".voice-btn-label");
    btn.classList.toggle("is-recording", bodyVoiceState.active);
    btn.classList.toggle("is-processing", bodyVoiceState.processing);
    btn.disabled = bodyVoiceState.processing;
    if (label) {
      if (bodyVoiceState.processing) label.textContent = "⏳ Transkrybuję (AI Gemini)…";
      else if (bodyVoiceState.active) label.textContent = "⏹ Zatrzymaj dyktowanie";
      else label.textContent = "🎤 Dyktuj opis (mowa / AI)";
    }
  }

  function releaseBodyVoiceStream() {
    if (bodyVoiceState.mediaStream) {
      try {
        bodyVoiceState.mediaStream.getTracks().forEach((tr) => tr.stop());
      } catch (_) {}
      bodyVoiceState.mediaStream = null;
    }
  }

  async function transcribeBodyWithGemini(chunks, mimeType) {
    if (!chunks.length) return;
    const blob = new Blob(chunks, { type: mimeType || "audio/webm" });
    if (blob.size < 400) return;
    bodyVoiceState.processing = true;
    updateBodyVoiceButtonUI();
    setBodyVoiceStatus("Przetwarzam nagranie przez model AI Gemini…");

    try {
      const base64 = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const res = String(reader.result || "");
          const idx = res.indexOf(",");
          resolve(idx >= 0 ? res.slice(idx + 1) : res);
        };
        reader.onerror = () => reject(new Error("Nie udało się odczytać nagrania audio."));
        reader.readAsDataURL(blob);
      });

      const resp = await fetch("/api/ai/transcribe-voice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ audioBase64: base64, mimeType: blob.type || "audio/webm" }),
      });

      const data = await resp.json().catch(() => ({}));
      if (resp.status === 401) {
        setBodyVoiceStatus("Zaloguj się w /logowanie, aby korzystać z transkrypcji AI Gemini (dyktowanie Chrome/Safari działa bez logowania).", "error");
        return;
      }
      if (!resp.ok || !data.transcript) {
        setBodyVoiceStatus(data.error || "Nie udało się rozpoznać mowy przez AI Gemini.", "error");
        return;
      }

      const bodyInput = document.getElementById("field-body");
      if (bodyInput) {
        const prefix = bodyVoiceState.baseText ? bodyVoiceState.baseText.trimEnd() + "\n" : "";
        bodyInput.value = (prefix + data.transcript.trim()).trim();
        bodyInput.focus();
      }
      setBodyVoiceStatus("Opis zapisany z modelu AI Gemini — generuję wypunktowane zadania…", "ok");
      await autoGenerateChecklistFromBody(true);
    } catch (err) {
      setBodyVoiceStatus("Błąd połączenia z AI STT: " + (err && err.message ? err.message : "spróbuj ponownie"), "error");
    } finally {
      bodyVoiceState.processing = false;
      updateBodyVoiceButtonUI();
    }
  }

  function stopBodyVoiceDictation(skipGeminiFallback = false) {
    const wasActive = bodyVoiceState.active;
    bodyVoiceState.active = false;
    if (bodyVoiceState.recognition) {
      try {
        bodyVoiceState.recognition.onend = null;
        bodyVoiceState.recognition.stop();
      } catch (_) {}
      bodyVoiceState.recognition = null;
    }

    const mr = bodyVoiceState.mediaRecorder;
    bodyVoiceState.mediaRecorder = null;
    if (mr && mr.state !== "inactive") {
      if (skipGeminiFallback || bodyVoiceState.gotWebSpeechText) {
        mr.onstop = () => releaseBodyVoiceStream();
      }
      try {
        mr.stop();
      } catch (_) {
        releaseBodyVoiceStream();
      }
    } else {
      releaseBodyVoiceStream();
    }

    updateBodyVoiceButtonUI();
    if (wasActive && bodyVoiceState.gotWebSpeechText && !skipGeminiFallback) {
      setBodyVoiceStatus("Zakończono dyktowanie — tworzę wypunktowane zadania…", "ok");
      void autoGenerateChecklistFromBody(true);
    } else if (skipGeminiFallback) {
      setBodyVoiceStatus("");
    }
  }

  async function toggleBodyVoiceDictation() {
    if (bodyVoiceState.processing) return;
    if (bodyVoiceState.active) {
      stopBodyVoiceDictation(false);
      return;
    }

    const bodyInput = document.getElementById("field-body");
    if (!bodyInput) return;

    bodyVoiceState.active = true;
    bodyVoiceState.baseText = bodyInput.value || "";
    bodyVoiceState.finalTranscript = "";
    bodyVoiceState.gotWebSpeechText = false;
    bodyVoiceState.chunks = [];
    updateBodyVoiceButtonUI();

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    let startedAny = false;

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = "pl-PL";
        rec.continuous = true;
        rec.interimResults = true;
        rec.maxAlternatives = 1;

        rec.onresult = (ev) => {
          let interim = "";
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const txt = ev.results[i][0] ? ev.results[i][0].transcript : "";
            if (ev.results[i].isFinal) {
              bodyVoiceState.finalTranscript += (bodyVoiceState.finalTranscript ? " " : "") + txt.trim();
            } else {
              interim += txt;
            }
          }
          const combinedSpeech = (bodyVoiceState.finalTranscript + (interim ? " " + interim.trim() : "")).trim();
          if (combinedSpeech) {
            bodyVoiceState.gotWebSpeechText = true;
            const prefix = bodyVoiceState.baseText ? bodyVoiceState.baseText.trimEnd() + "\n" : "";
            bodyInput.value = prefix + combinedSpeech;
          }
        };

        rec.onerror = (ev) => {
          if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
            setBodyVoiceStatus("Brak zgody na mikrofon — zezwól przeglądarce na dostęp do mikrofonu.", "error");
            stopBodyVoiceDictation(true);
          } else if (bodyVoiceState.mediaRecorder) {
            setBodyVoiceStatus("Nagrywam głos do transkrypcji przez AI Gemini…");
          }
        };

        rec.onend = () => {
          if (bodyVoiceState.active) {
            try { rec.start(); } catch (_) {}
          }
        };

        bodyVoiceState.recognition = rec;
        rec.start();
        startedAny = true;
        setBodyVoiceStatus("Słucham po polsku… Mów naturalnie, kliknij „Zatrzymaj dyktowanie”, gdy skończysz.");
      } catch (_) {}
    }

    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== "undefined") {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (!bodyVoiceState.active) {
          stream.getTracks().forEach((tr) => tr.stop());
          return;
        }
        bodyVoiceState.mediaStream = stream;
        const mimeType = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/mp4")
            ? "audio/mp4"
            : "";
        const mr = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
        mr.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) bodyVoiceState.chunks.push(ev.data);
        };
        mr.onstop = () => {
          const captured = bodyVoiceState.chunks.slice();
          const mt = mr.mimeType || mimeType || "audio/webm";
          releaseBodyVoiceStream();
          if (!bodyVoiceState.gotWebSpeechText && captured.length > 0) {
            transcribeBodyWithGemini(captured, mt);
          }
        };
        bodyVoiceState.mediaRecorder = mr;
        mr.start(350);
        startedAny = true;
        if (!SpeechRec) {
          setBodyVoiceStatus("Nagrywam głos (AI Gemini STT)… Kliknij „Zatrzymaj dyktowanie”, aby wpisać opis.");
        }
      } catch (err) {
        if (!startedAny) {
          bodyVoiceState.active = false;
          updateBodyVoiceButtonUI();
          setBodyVoiceStatus("Nie udało się uruchomić mikrofonu: " + (err && err.message ? err.message : "sprawdź uprawnienia"), "error");
          return;
        }
      }
    }

    if (!startedAny) {
      bodyVoiceState.active = false;
      updateBodyVoiceButtonUI();
      setBodyVoiceStatus("Ta przeglądarka nie obsługuje mikrofonu/dyktowania. Otwórz w Chrome lub Safari.", "error");
    }
  }

  function closeModal() {
    stopBodyVoiceDictation(true);
    modalEl.classList.add("hidden");
  }

  // Event bindings
  document.querySelectorAll(".tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentView = btn.dataset.view;
      render();
    });
  });

  document.getElementById("filter-search").addEventListener("input", (e) => {
    filters.search = e.target.value;
    render();
  });
  document.getElementById("filter-type").addEventListener("change", (e) => {
    filters.type = e.target.value;
    render();
  });
  document.getElementById("filter-priority").addEventListener("change", (e) => {
    filters.priority = e.target.value;
    render();
  });

  document.getElementById("btn-new-task").addEventListener("click", () => openModal(null));
  const voiceBodyBtn = document.getElementById("btn-voice-body");
  if (voiceBodyBtn) {
    voiceBodyBtn.addEventListener("click", () => toggleBodyVoiceDictation());
  }
  const autoChecklistBtn = document.getElementById("btn-auto-checklist");
  if (autoChecklistBtn) {
    autoChecklistBtn.addEventListener("click", () => void autoGenerateChecklistFromBody(false));
  }
  const addChecklistBtn = document.getElementById("btn-add-checklist-item");
  if (addChecklistBtn) {
    addChecklistBtn.addEventListener("click", () => {
      modalChecklistItems.push({ text: "", done: false });
      renderModalChecklist();
      const inputs = document.querySelectorAll("#modal-checklist-box input[type=text]");
      if (inputs.length) inputs[inputs.length - 1].focus();
    });
  }
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("btn-cancel-modal").addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const rawId = document.getElementById("field-id").value;
    const labels = document
      .getElementById("field-labels")
      .value.split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      title: document.getElementById("field-title").value.trim(),
      status: document.getElementById("field-status").value,
      priority: document.getElementById("field-priority").value,
      type: document.getElementById("field-type").value,
      startDate: document.getElementById("field-start").value,
      endDate: document.getElementById("field-end").value,
      assignee: document.getElementById("field-assignee").value.trim(),
      labels,
      body: document.getElementById("field-body").value.trim(),
      checklist: (() => {
        const cleaned = modalChecklistItems
          .map((it) => ({ text: String(it.text || "").trim(), done: Boolean(it.done) }))
          .filter((it) => it.text.length > 0);
        if (cleaned.length > 0) return cleaned;
        return parseChecklistFromBody(document.getElementById("field-body").value.trim());
      })(),
    };

    if (rawId) {
      const idx = tasks.findIndex((x) => x.id === Number(rawId));
      if (idx !== -1) tasks[idx] = { ...tasks[idx], ...payload };
      showToast(`Zapisano zmiany w #${rawId}`);
    } else {
      const nextId = tasks.length ? Math.max(...tasks.map((x) => x.id)) + 1 : 1;
      tasks.push({ id: nextId, url: "", ...payload });
      showToast(`Dodano zadanie #${nextId}`);
    }

    saveTasks();
    closeModal();
    render();
  });

  document.getElementById("btn-delete-task").addEventListener("click", () => {
    const id = Number(document.getElementById("field-id").value);
    tasks = tasks.filter((x) => x.id !== id);
    saveTasks();
    closeModal();
    render();
    showToast(`Usunięto zadanie #${id}`);
  });

  document.getElementById("btn-export").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(tasks, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `managing-work-offline-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Wyeksportowano kopię JSON");
  });

  document.getElementById("input-import").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!Array.isArray(imported)) throw new Error("Nieprawidłowy format");
        tasks = imported;
        saveTasks();
        render();
        showToast(`Zaimportowano ${tasks.length} zadań`);
      } catch {
        showToast("Błąd: nieprawidłowy plik JSON");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btn-reset").addEventListener("click", () => {
    if (!confirm("Przywrócić oryginalne 21 zadań z repozytorium GitHub?")) return;
    tasks = structuredClone(window.INITIAL_TASKS || []);
    saveTasks();
    render();
    showToast("Przywrócono dane początkowe");
  });

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.getElementById("btn-theme").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
  });

  render();
  syncFromDiskIfAvailable();

  // Live multi-user sync (polls tasks.json + layout.json every 4s when modal is closed)
  let lastLayoutHash = "";
  function buildLayoutPayload() {
    let positions = {};
    try { positions = JSON.parse(localStorage.getItem(MINDMAP_POS_KEY) || "{}"); } catch {}
    return {
      positions,
      media: mindmapMedia || {},
      bg: mindmapBg,
      updatedAt: Date.now(),
    };
  }
  async function syncLayoutToServer() {
    if (!location.protocol.startsWith("http")) return;
    try {
      const payload = buildLayoutPayload();
      const txt = JSON.stringify(payload);
      lastLayoutHash = txt;
      await fetch(API_LAYOUT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: txt,
      });
    } catch (_) {}
  }
  async function syncLayoutFromServer() {
    if (!location.protocol.startsWith("http")) return;
    try {
      const res = await fetch(API_LAYOUT_URL, { cache: "no-store" });
      if (res.status === 204) {
        // Server has no layout yet: if this device has saved positions/media, upload them!
        const localPos = localStorage.getItem(MINDMAP_POS_KEY);
        if (localPos && localPos !== "{}") syncLayoutToServer();
        return;
      }
      if (res.status !== 200) return;
      const txt = await res.text();
      if (!txt || txt === lastLayoutHash) return;
      const parsed = JSON.parse(txt);
      if (parsed && typeof parsed === "object") {
        lastLayoutHash = txt;
        if (parsed.positions && typeof parsed.positions === "object") {
          localStorage.setItem(MINDMAP_POS_KEY, JSON.stringify(parsed.positions));
        }
        if (parsed.media && typeof parsed.media === "object") {
          mindmapMedia = parsed.media;
          localStorage.setItem(MINDMAP_MEDIA_KEY, JSON.stringify(mindmapMedia));
        }
        if (parsed.bg) {
          mindmapBg = parsed.bg;
          localStorage.setItem(MINDMAP_BG_KEY, mindmapBg);
        }
        render();
      }
    } catch (_) {}
  }
  syncLayoutFromServer();

  // Płynna synchronizacja między komputerami co 5 sekund (tylko gdy modal zamknięty i użytkownik nie pisze)
  setInterval(() => {
    if (document.visibilityState !== "visible") return;
    if (document.querySelector("input:focus, textarea:focus, select:focus, [contenteditable='true']:focus")) return;
    const modalOpen = document.querySelector(".modal-backdrop:not(.hidden)");
    if (modalOpen) return;
    syncFromDiskIfAvailable({ silent: true });
    syncLayoutFromServer();
  }, 5000);

  // Łagodna synchronizacja co 5 minut bez przerywania pracy użytkownika i bez skoków obrazu
  window.addEventListener("taskkill:soft-sync", () => {
    syncFromDiskIfAvailable({ silent: true });
    syncLayoutFromServer();
  });

  // ===== Google Account & Google Calendar Sync (TaskKill Studio) =====
  const GOOGLE_CID_KEY = "taskkill_google_client_id";
  let googleAccessToken = null;
  let googleTokenClient = null;

  function openGoogleCalendarTemplate(task) {
    const dStart = (task.startDate || new Date().toISOString().slice(0, 10)).replace(/-/g, "");
    const dEnd = (task.endDate || task.startDate || new Date().toISOString().slice(0, 10)).replace(/-/g, "");
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `[TaskKill] ${task.title}`,
      details: `${task.body || ""}\n\nPriorytet: ${task.priority || ""} | Przypisane: ${task.assignee || ""}`.trim(),
      dates: `${dStart}/${dEnd}`,
    });
    window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, "_blank", "noopener");
  }

  function loadGsiScript() {
    return new Promise((resolve, reject) => {
      if (window.google?.accounts?.oauth2) return resolve();
      const s = document.createElement("script");
      s.src = "https://accounts.google.com/gsi/client";
      s.async = true;
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("Nie udało się załadować Google Identity Services"));
      document.head.appendChild(s);
    });
  }

  async function pushTodayPlanToGoogleCalendar() {
    const todayItems = tasks.filter(
      (t) =>
        t.status !== "Done" &&
        ((t.labels || []).some((l) => String(l).includes("2026-11-24") || String(l).includes("Dziś")) ||
          t.priority === "Krytyczny")
    );
    if (!todayItems.length) {
      showToast("Brak otwartych zadań na dziś do wysłania.");
      return;
    }
    if (!googleAccessToken) {
      // Fallback without OAuth token: open 1-click Google Calendar template for top task
      openGoogleCalendarTemplate(todayItems[0]);
      showToast(`Otwarto Google Calendar dla: ${todayItems[0].title}`);
      return;
    }
    let created = 0;
    for (const t of todayItems) {
      const dateStr = t.startDate || "2026-11-24";
      try {
        const res = await fetch("https://www.googleapis.com/calendar/v3/calendars/primary/events", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${googleAccessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            summary: `[${t.priority || "TaskKill"}] ${t.title}`,
            description: `${t.body || ""}\nPrzypisane: ${t.assignee || ""}`,
            start: { date: dateStr },
            end: { date: dateStr },
          }),
        });
        if (res.ok) created++;
      } catch (_) {}
    }
    showToast(`Wysłano ${created}/${todayItems.length} zadań do Google Calendar!`);
  }

  (function initGoogleSyncModal() {
    const openBtn = document.getElementById("btn-google-sync");
    const gModal = document.getElementById("google-modal");
    const closeBtn = document.getElementById("google-modal-close");
    const icsInput = document.getElementById("ics-feed-url");
    const copyIcsBtn = document.getElementById("btn-copy-ics");
    const cidInput = document.getElementById("google-client-id");
    const oauthBtn = document.getElementById("btn-google-oauth-connect");
    const pushBtn = document.getElementById("btn-google-push-today");
    const statusBox = document.getElementById("google-account-status");
    if (!openBtn || !gModal) return;

    const DEFAULT_GOOGLE_CID = "361501818409-imch7j0i9t45ju9ef8cln5jqhmp1dtid.apps.googleusercontent.com";
    if (cidInput) cidInput.value = localStorage.getItem(GOOGLE_CID_KEY) || DEFAULT_GOOGLE_CID;

    openBtn.addEventListener("click", () => {
      if (icsInput) icsInput.value = `${location.origin}/api/calendar.ics`;
      gModal.classList.remove("hidden");
    });
    closeBtn?.addEventListener("click", () => gModal.classList.add("hidden"));
    gModal.addEventListener("click", (ev) => {
      if (ev.target === gModal) gModal.classList.add("hidden");
    });

    copyIcsBtn?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(icsInput.value);
        showToast("Skopiowano link kalendarza .ics!");
      } catch {
        icsInput.select();
        document.execCommand("copy");
        showToast("Skopiowano link kalendarza .ics!");
      }
    });

    oauthBtn?.addEventListener("click", async () => {
      const clientId = (cidInput?.value || "").trim();
      if (!clientId) {
        showToast("Wklej Google OAuth Client ID albo użyj linku .ics powyżej (działa od razu bez klucza!).");
        cidInput?.focus();
        return;
      }
      localStorage.setItem(GOOGLE_CID_KEY, clientId);
      try {
        await loadGsiScript();
        googleTokenClient = window.google.accounts.oauth2.initTokenClient({
          client_id: clientId,
          scope: "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/userinfo.email",
          callback: (resp) => {
            if (resp && resp.access_token) {
              googleAccessToken = resp.access_token;
              if (statusBox) {
                statusBox.innerHTML = 'Status: <strong style="color:#4ade80">✓ Połączono z kontem Google (Kalendarz aktywny)</strong>';
              }
              openBtn.textContent = "✓ Google Połączono";
              showToast("Połączono TaskKill Studio z kontem Google!");
            }
          },
        });
        googleTokenClient.requestAccessToken({ prompt: "consent" });
      } catch (err) {
        showToast(err.message || "Błąd połączenia z Google");
      }
    });

    pushBtn?.addEventListener("click", () => pushTodayPlanToGoogleCalendar());
  })();
})();
