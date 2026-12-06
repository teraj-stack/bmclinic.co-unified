import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import platformaAsset from "@/assets/platforma/platforma-laserowa.webp.asset.json";
import platformaAssetAvif from "@/assets/platforma/platforma-laserowa.webp.avif.asset.json";
import platformaAssetWebp from "@/assets/platforma/platforma-laserowa.webp.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";

const TOC = [
  { id: "podstawy", label: "Fizyko-medyczne podstawy" },
  { id: "parametry", label: "Parametry techniczne" },
  { id: "filtry", label: "9 filtrów spektralnych" },
  { id: "fitzpatrick", label: "Fototypy Fitzpatricka" },
  { id: "przeciwwskazania", label: "Przeciwwskazania" },
  { id: "trt", label: "Dobór parametrów (TRT)" },
  { id: "powiklania", label: "Protokół powikłaniowy" },
  { id: "podsumowanie", label: "Podsumowanie" },
];

const TOC_IDS = TOC.map((s) => s.id);

export type FallbackReason = "empty" | "invalid";
export type FallbackInfo = {
  reason: FallbackReason;
  targetId: string;
  badHash: string | null;
};

export function useActiveSection(idsInput: string[], fallbackId?: string) {
  // Stabilize `ids` by content, not reference — wywołujący często przekazuje
  // świeżą tablicę przy każdym renderze (np. `TOC.map(s => s.id)` inline),
  // co bez tego zapętlałoby useEffect (setFallback → re-render → nowy `ids`
  // → effect znów uruchamiany → "Maximum update depth exceeded").
  const idsKey = idsInput.join("|");
  const ids = useMemo(() => idsInput.slice(), [idsKey]);

  // Resolve which section is the "safe" landing target.
  const fallbackTarget =
    fallbackId && ids.includes(fallbackId) ? fallbackId : ids[0];

  // Always init with the resolved fallback to avoid hydration mismatch.
  const [active, setActive] = useState<string>(fallbackTarget);
  const [invalidHash, setInvalidHash] = useState<string | null>(null);
  const [fallback, setFallback] = useState<FallbackInfo | null>(null);

  // On mount: read hash, validate, scroll. Empty AND invalid share the same
  // fallback navigation (active=fallbackTarget, URL cleared, scroll to target).
  // The banner is shown ONLY for "invalid" — empty hash is a normal entry.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.replace(/^#/, "");

    const goToFallback = (reason: FallbackReason, badHash: string | null) => {
      setFallback({ reason, targetId: fallbackTarget, badHash });
      if (reason === "invalid" && badHash) setInvalidHash(badHash);
      // Clear hash so URL reflects reality and refresh works.
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`,
      );
      setActive(fallbackTarget);
      return window.requestAnimationFrame(() => {
        const el = document.getElementById(fallbackTarget);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        else window.scrollTo({ top: 0, behavior: "smooth" });
      });
    };

    if (!hash) {
      const raf = goToFallback("empty", null);
      return () => window.cancelAnimationFrame(raf);
    }
    if (!ids.includes(hash)) {
      const raf = goToFallback("invalid", hash);
      return () => window.cancelAnimationFrame(raf);
    }

    setActive(hash);
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(raf);
  }, [ids, fallbackTarget]);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        }
        if (visible.size > 0) {
          const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0];
          setActive(top);
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  // Sync active section to URL hash without polluting history.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const current = window.location.hash.replace("#", "");
    if (current === active) return;
    const url = `${window.location.pathname}${window.location.search}#${active}`;
    window.history.replaceState(null, "", url);
  }, [active]);

  return {
    active,
    invalidHash,
    fallback,
    dismissInvalidHash: () => setInvalidHash(null),
  };
}




export const Route = createFileRoute("/platforma-laserowa")({
  head: () => ({
    meta: [
      { title: "Platforma Laserowa BM14/IPLS1 — System IPL | Bujok Medical" },
      {
        name: "description",
        content:
          "System IPL Model BM14/IPLS1 — selektywna fototermoliza, 9 filtrów spektralnych (430–750 nm), depilacja, fotoodmładzanie, zmiany naczyniowe i barwnikowe.",
      },
      { property: "og:title", content: "Platforma Laserowa BM14/IPLS1 — System IPL" },
      {
        property: "og:description",
        content:
          "Polichromatyczne źródło 400–1200 nm, fluencja 1–50 J/cm², czas impulsu 1–15 ms, częstotliwość do 10 Hz.",
      },
      { property: "og:image", content: platformaAsset.url },
      { property: "og:url", content: "https://myskincode.dev/platforma-laserowa" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/platforma-laserowa" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Platforma Laserowa BM14/IPLS1",
        image: platformaAsset.url,
        description:
          "System IPL Model BM14/IPLS1 — polichromatyczne źródło 400–1200 nm, 9 filtrów spektralnych (430–750 nm), fluencja 1–50 J/cm², czas impulsu 1–15 ms, częstotliwość do 10 Hz. Selektywna fototermoliza: depilacja, fotoodmładzanie, zmiany naczyniowe i barwnikowe.",
        brand: { "@type": "Brand", name: "Bujok Medical" },
        category: "Medical Laser / IPL System",
        url: "https://myskincode.dev/platforma-laserowa",
      }),
    }],
  }),
  component: PlatformaLaserowa,
});

const FILTERS = [
  {
    nm: "430 nm",
    title: "Terapia trądziku i sterylizacja",
    chromophore: "Porfiryny (koproporfiryna III, C. acnes)",
    depth: "~1 mm — naskórek i górne warstwy skóry właściwej",
    use: "Aktywny trądzik zapalny, krostkowy i grudkowy. Ostrożność u ciemnych fototypów.",
  },
  {
    nm: "480 nm",
    title: "Stany zapalne i powierzchniowe przebarwienia",
    chromophore: "Melanina + hemoglobina",
    depth: "Warstwa brodawkowata skóry właściwej",
    use: "Trądzik z rumieniem, PIH wczesnej fazy, melasma naskórkowa (fototyp I–II).",
  },
  {
    nm: "515 nm",
    title: "Selektywne usuwanie zmian barwnikowych",
    chromophore: "Melanina",
    depth: "1,5–2,0 mm",
    use: "Piegi, plamy soczewicowate, plamy starcze. Efekt mikrostrupków.",
  },
  {
    nm: "530 nm",
    title: "Fotoodmładzanie i teleangiektazje twarzy",
    chromophore: "Melanina + hemoglobina (równomiernie)",
    depth: "do 2,0 mm",
    use: "Rumień twarzy, drobne naczynka, wyrównanie kolorytu, stymulacja kolagenu.",
  },
  {
    nm: "560 nm",
    title: "Trądzik różowaty i zmiany naczyniowe",
    chromophore: "Oksyhemoglobina (szczyty 542 i 577 nm)",
    depth: "2,5 mm",
    use: "Rosacea, poikilodermia Civatte'a. Bezpieczniejszy dla naskórka niż 515 nm.",
  },
  {
    nm: "590 nm",
    title: "Głębokie zmiany naczyniowe i naczyniaki",
    chromophore: "Deoxyhemoglobina",
    depth: "do 3,0 mm",
    use: "Naczyniaki płaskie (port-wine), pajączki, głębsze teleangiektazje.",
  },
  {
    nm: "640 nm",
    title: "Depilacja standardowa (fototypy I–III)",
    chromophore: "Melanina w trzonie i opuszce włosa",
    depth: "3,0–4,0 mm",
    use: "Trwała redukcja owłosienia: nogi, pachy, bikini.",
  },
  {
    nm: "695 nm",
    title: "Włosy oporne i ciemniejsze fototypy",
    chromophore: "Melanina głęboka",
    depth: "≥ 4,0 mm",
    use: "Włosy grube i głęboko osadzone, fototyp IV. Mniejsze ryzyko PIH.",
  },
  {
    nm: "750 nm",
    title: "Lifting termiczny i depilacja ciemnych karnacji",
    chromophore: "Melanina głęboka + woda",
    depth: "Tkanka podskórna",
    use: "Głębokie zmarszczki, fototyp V–VI, najgłębsze zmiany naczyniowe.",
  },
];

const PARAMETERS = [
  { p: "Gęstość energii (fluencja)", v: "1–50 J/cm²", k: "Stopień destrukcji termicznej celu" },
  { p: "Czas trwania impulsu", v: "1–15 ms", k: "Bezpieczeństwo naskórka (zależność od TRT)" },
  { p: "Częstotliwość pracy", v: "1–10 Hz", k: "Tryb dynamiczny SHR (Super Hair Removal)" },
  { p: "Interwał impulsów", v: "1–5 s", k: "Regeneracja termiczna w trybie stemplowym" },
  { p: "Chłodzenie", v: "Powietrze + woda + wymiennik", k: "Ochrona naskórka, komfort pacjenta" },
  { p: "Spektrum", v: "400–1200 nm (lampa Xe)", k: "Polichromatyczne, niespójne światło" },
];

const FITZPATRICK = [
  { ft: "I", reaction: "Zawsze oparzenie, nigdy opalenizna", safety: "Bardzo wysokie", pih: "Znikome", filters: "430–640" },
  { ft: "II", reaction: "Łatwo oparzenie, minimalna opalenizna", safety: "Bardzo wysokie", pih: "Niskie", filters: "430–640" },
  { ft: "III", reaction: "Czasem oparzenie, stopniowa opalenizna", safety: "Wysokie", pih: "Umiarkowane", filters: "530–695" },
  { ft: "IV", reaction: "Rzadko oparzenie, dobra opalenizna", safety: "Średnie", pih: "Wysokie", filters: "590–695" },
  { ft: "V", reaction: "Bardzo rzadko oparzenie, głęboka opalenizna", safety: "Niskie", pih: "Bardzo wysokie", filters: "695–750" },
  { ft: "VI", reaction: "Nigdy oparzenie, silna pigmentacja", safety: "Bardzo niskie", pih: "Krytyczne", filters: "Tylko 750 — najwyższa ostrożność" },
];

const TRT_TABLE = [
  { cel: "Naskórek (ochrona)", size: "—", trt: "> 10 ms", imp: "Dłuższy", note: "Parametr kluczowy — ochrona przed oparzeniem" },
  { cel: "Cienka kapilara", size: "Mały", trt: "2,0–4,0 ms", imp: "Krótki (2–4 ms)", note: "Ryzyko wybroczyn przy zbyt wysokiej fluencji" },
  { cel: "Naczynie twarzy", size: "Średni", trt: "6,0–10,0 ms", imp: "Średni (6–10 ms)", note: "Cel: trwała okluzja naczynia" },
  { cel: "Mieszek (Vellus)", size: "Średni", trt: "5,0–8,0 ms", imp: "Średni (5–8 ms)", note: "Owłosienie typu meszek" },
  { cel: "Mieszek (Terminal)", size: "Duży", trt: "10,0–15,0 ms", imp: "Długi (10–15 ms)", note: "Wymaga dużej całkowitej energii cieplnej" },
];

function PlatformaLaserowa() {
  const { active, invalidHash, dismissInvalidHash } = useActiveSection(TOC_IDS);
  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-primary">
          ← Wróć do urządzeń
        </Link>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden rounded-2xl gold-border">
        <div className="aspect-[16/10] w-full">
          <PictureCdn
            fallback={platformaAsset}
            avif={platformaAssetAvif}
            webp={platformaAssetWebp}
            alt="Platforma Laserowa BM14/IPLS1 — załamanie światła w kryształach"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <p className="text-[10px] uppercase tracking-[0.3em] text-primary">
            System IPL — Model BM14/IPLS1
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl gold-gradient">
            Platforma Laserowa
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Intensywne światło pulsacyjne 400–1200 nm w służbie dermatologii estetycznej —
            selektywna fototermoliza, 9 filtrów spektralnych, dynamiczne chłodzenie.
          </p>
        </div>
      </section>

      {invalidHash && (
        <div
          role="status"
          className="mt-6 flex items-start justify-between gap-3 rounded-xl border border-primary/40 bg-primary/5 px-4 py-3 text-sm"
        >
          <p className="text-muted-foreground">
            Sekcja{" "}
            <code className="rounded bg-background px-1.5 py-0.5 text-foreground">
              #{invalidHash}
            </code>{" "}
            nie istnieje. Przewinięto na początek strony — wybierz sekcję ze spisu treści poniżej.
          </p>
          <button
            type="button"
            onClick={dismissInvalidHash}
            className="shrink-0 text-xs uppercase tracking-wider text-primary hover:opacity-70"
            aria-label="Zamknij komunikat"
          >
            ✕
          </button>
        </div>
      )}

      {/* SPIS TREŚCI */}
      <nav
        aria-label="Spis treści"
        className="mt-10 rounded-2xl border border-border/60 bg-card p-5 sm:p-6"
      >

        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Spis treści</p>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {TOC.map((s) => {
            const isActive = active === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={
                    "flex items-center gap-2 rounded-lg border px-3 py-2 transition " +
                    (isActive
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border/40 text-muted-foreground hover:border-primary/60 hover:text-primary")
                  }
                >
                  <span className="text-primary">{isActive ? "●" : "→"}</span>
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>


      {/* FIZYKO-MEDYCZNE PODSTAWY */}
      <section id="podstawy" className="mt-12 scroll-mt-20">

        <h2 className="font-display text-2xl sm:text-3xl gold-gradient">
          Fizyko-medyczne podstawy
        </h2>
        <div className="mt-4 space-y-4 text-sm text-muted-foreground sm:text-base">
          <p>
            Działanie urządzenia BM14/IPLS1 opiera się na zjawisku{" "}
            <span className="text-foreground">selektywnej fototermolizy</span> (Anderson & Parrish,
            1983). Energia świetlna lampy ksenonowej jest dostarczana do specyficznych chromoforów —
            melaniny, hemoglobiny lub porfiryn — z minimalnym uszkodzeniem tkanek otaczających.
          </p>
          <p>
            W odróżnieniu od laserów Q-Switched (nanosekundy, efekt fotoakustyczny), IPL pracuje w
            domenie milisekundowej i opiera się na efekcie czysto fototermicznym. Jest źródłem{" "}
            <span className="text-foreground">polichromatycznym</span> (400–1200 nm), co pozwala
            jednocześnie oddziaływać na wiele celów biologicznych — kluczowe w terapii
            fotoodmładzania, gdzie współistnieją zmiany barwnikowe i naczyniowe.
          </p>
          <p>
            Bezpieczeństwo zabiegu opiera się na zasadzie:{" "}
            <span className="text-foreground">czas impulsu ≤ czas relaksacji termicznej (TRT)</span>{" "}
            celu. Regulacja impulsu 1–15 ms pozwala precyzyjnie dopasować parametry do małych celów,
            chroniąc naskórek przed przegrzaniem.
          </p>
        </div>
      </section>

      {/* PARAMETRY TECHNICZNE */}
      <section id="parametry" className="mt-12 scroll-mt-20">

        <h2 className="font-display text-2xl sm:text-3xl gold-gradient">
          Parametry techniczne
        </h2>
        <div className="mt-4 overflow-hidden rounded-xl border border-border/60">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Parametr</th>
                <th className="px-4 py-3 text-left">Zakres</th>
                <th className="px-4 py-3 text-left">Znaczenie kliniczne</th>
              </tr>
            </thead>
            <tbody>
              {PARAMETERS.map((p) => (
                <tr key={p.p} className="border-t border-border/40">
                  <td className="px-4 py-3 font-medium text-foreground">{p.p}</td>
                  <td className="px-4 py-3 text-primary">{p.v}</td>
                  <td className="px-4 py-3 text-muted-foreground">{p.k}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FILTRY */}
      <section id="filtry" className="mt-12 scroll-mt-20">
        <h2 className="font-display text-2xl sm:text-3xl gold-gradient">
          9 filtrów spektralnych
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          System filtrów odcinających (cut-off) eliminuje fale o niskiej penetracji a wysokiej
          energii, chroniąc warstwę rogową. Każdy filtr to inny chromofor docelowy i inna głębokość
          działania.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FILTERS.map((f) => (
            <article
              key={f.nm}
              className="rounded-xl border border-border/60 bg-card p-5 transition hover:border-primary/60"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display text-2xl text-primary">{f.nm}</span>
              </div>
              <h3 className="mt-1 font-display text-base">{f.title}</h3>
              <dl className="mt-3 space-y-2 text-xs">
                <div>
                  <dt className="uppercase tracking-wider text-muted-foreground">Chromofor</dt>
                  <dd className="text-foreground">{f.chromophore}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted-foreground">Penetracja</dt>
                  <dd className="text-foreground">{f.depth}</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-wider text-muted-foreground">Wskazania</dt>
                  <dd className="text-muted-foreground">{f.use}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      {/* FITZPATRICK */}
      <section id="fitzpatrick" className="mt-12 scroll-mt-20">
        <h2 className="font-display text-2xl sm:text-3xl gold-gradient">
          Matryca bezpieczeństwa — fototypy Fitzpatricka
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Ryzyko powikłań rośnie wykładniczo wraz z numerem fototypu — gęstość melanosomów w
          naskórku konkuruje o energię świetlną z właściwym celem.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Fototyp</th>
                <th className="px-4 py-3 text-left">Reakcja na słońce</th>
                <th className="px-4 py-3 text-left">Bezpieczeństwo IPL</th>
                <th className="px-4 py-3 text-left">Ryzyko PIH</th>
                <th className="px-4 py-3 text-left">Zalecane filtry (nm)</th>
              </tr>
            </thead>
            <tbody>
              {FITZPATRICK.map((row) => (
                <tr key={row.ft} className="border-t border-border/40">
                  <td className="px-4 py-3 font-display text-lg text-primary">{row.ft}</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.reaction}</td>
                  <td className="px-4 py-3 text-foreground">{row.safety}</td>
                  <td className="px-4 py-3 text-foreground">{row.pih}</td>
                  <td className="px-4 py-3 text-primary">{row.filters}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          U pacjentów fototyp III–V zaleca się przygotowanie skóry inhibitorami tyrozynazy
          (kwas kojowy, azelainowy) przez 4 tygodnie przed zabiegiem.
        </p>
      </section>

      {/* PRZECIWWSKAZANIA */}
      <section id="przeciwwskazania" className="mt-12 grid gap-6 scroll-mt-20 lg:grid-cols-2">
        <article className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="font-display text-xl">Przeciwwskazania systemowe</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>
              <span className="text-foreground">Leki światłouczulające:</span> izotretynoina doustna
              (przerwa 6 mies.), retinoidy miejscowe (2 tyg.), tetracykliny, fluorochinolony,
              sulfonamidy (4 tyg.), amitryptylina, dziurawiec (4 tyg.), NLPZ (24–48 h).
            </li>
            <li>
              <span className="text-foreground">Choroby autoimmunologiczne:</span> SLE i porfiria —
              bezwzględne przeciwwskazanie. Bielactwo i łuszczyca — ryzyko objawu Koebnera.
            </li>
            <li>
              <span className="text-foreground">Inne:</span> cukrzyca nieustabilizowana, choroby
              nowotworowe (czerniak w wywiadzie), ciąża, laktacja, padaczka fotogenna.
            </li>
          </ul>
        </article>
        <article className="rounded-xl border border-border/60 bg-card p-6">
          <h2 className="font-display text-xl">Przeciwwskazania miejscowe</h2>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li>Aktywne infekcje skóry (HSV, liszajec, grzybice).</li>
            <li>Świeża opalenizna — wymagana przerwa 4 tygodnie.</li>
            <li>Tatuaże i makijaż permanentny — ryzyko poparzenia i degradacji pigmentu.</li>
            <li>
              Miejsca po wypełniaczach lub toksynie botulinowej — odstęp min. 2 tygodnie (ciepło
              degraduje preparat).
            </li>
          </ul>
        </article>
      </section>

      {/* TRT */}
      <section id="trt" className="mt-12 scroll-mt-20">
        <h2 className="font-display text-2xl sm:text-3xl gold-gradient">
          Dobór parametrów — energia, czas, TRT
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Zgodnie z zasadą biofizyczną <span className="text-foreground">TRT ∝ d²</span>, mniejsze
          struktury oddają ciepło znacznie szybciej. Tabela pomaga operatorowi dopasować impuls do
          rozmiaru celu.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border/60">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Cel terapeutyczny</th>
                <th className="px-4 py-3 text-left">Rozmiar</th>
                <th className="px-4 py-3 text-left">Szac. TRT</th>
                <th className="px-4 py-3 text-left">Sugerowany impuls</th>
                <th className="px-4 py-3 text-left">Uwagi</th>
              </tr>
            </thead>
            <tbody>
              {TRT_TABLE.map((r) => (
                <tr key={r.cel} className="border-t border-border/40">
                  <td className="px-4 py-3 font-medium text-foreground">{r.cel}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.size}</td>
                  <td className="px-4 py-3 text-primary">{r.trt}</td>
                  <td className="px-4 py-3 text-foreground">{r.imp}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 rounded-xl border border-primary/40 bg-primary/5 p-4 text-sm text-foreground">
          <span className="font-display text-primary">Złota zasada bezpieczeństwa:</span> u
          pacjentów fototyp &gt; III nie stosować impulsów krótszych niż 10 ms przy fluencji
          powyżej 20 J/cm².
        </div>
      </section>

      {/* POWIKŁANIA */}
      <section id="powiklania" className="mt-12 scroll-mt-20">
        <h2 className="font-display text-2xl sm:text-3xl gold-gradient">
          Postępowanie powikłaniowe
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-wider text-primary">Natychmiast</p>
            <h3 className="mt-1 font-display text-base">Podczas zabiegu</h3>
            <p className="mt-2 text-xs text-muted-foreground">
              Przerwać emisję, aktywnie chłodzić (kompresy). Miejscowe preparaty łagodzące,
              ewentualnie maść sterydowa (mometazon) po konsultacji.
            </p>
          </article>
          <article className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-wider text-primary">0–24 h</p>
            <h3 className="mt-1 font-display text-base">Nasilony obrzęk</h3>
            <p className="mt-2 text-xs text-muted-foreground">
              Unikać drażnienia. Leki przeciwhistaminowe (świąd), doustne NLPZ (ból, stan zapalny).
            </p>
          </article>
          <article className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-wider text-primary">Pęcherze / erozje</p>
            <h3 className="mt-1 font-display text-base">Zakaz przebijania</h3>
            <p className="mt-2 text-xs text-muted-foreground">
              Jałowe opatrunki nieprzywierające (Atrauman), antybiotyk miejscowy (mupirocyna),
              profilaktyka nadkażeń.
            </p>
          </article>
          <article className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-wider text-primary">Późne</p>
            <h3 className="mt-1 font-display text-base">Zaburzenia barwnikowe</h3>
            <p className="mt-2 text-xs text-muted-foreground">
              Rygorystyczna fotoprotekcja SPF 50+ przez 6 miesięcy, inhibitory tyrozynazy,
              ewentualna laseroterapia pikosekundowa.
            </p>
          </article>
        </div>
      </section>

      {/* PODSUMOWANIE */}
      <section id="podsumowanie" className="mt-12 scroll-mt-20 rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
        <h2 className="font-display text-2xl gold-gradient">Podsumowanie</h2>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          System IPL Model BM14/IPLS1 to wszechstronne narzędzie kliniczne, którego efektywność
          zależy od rygorystycznego przestrzegania zasad biofizyki światła. Czas impulsu (1–15 ms)
          jest fundamentalnym regulatorem bezpieczeństwa naskórka — skracanie czasu musi wiązać się
          z adekwatną redukcją fluencji. Kontrola czasu relaksacji naskórka pomiędzy impulsami
          (10–40 ms w trybie wieloimpulsowym) umożliwia odprowadzenie ciepła z powierzchownych
          złogów melaniny przy zachowaniu kumulacji termicznej w głębszych celach.
        </p>
      </section>
    </main>
  );
}
