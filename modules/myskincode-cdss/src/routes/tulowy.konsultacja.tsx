import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import deviceAsset from "@/assets/tulowy/tulowy-device.png.asset.json";
import logoAsset from "@/assets/tulowy/bujok-logo.jpg.asset.json";
import lavclearAsset from "@/assets/tulowy/tulowy-lavclear.png.asset.json";
import absorptionAsset from "@/assets/tulowy/tulowy-absorption.png.asset.json";
import penetrationAsset from "@/assets/tulowy/tulowy-penetration.png.asset.json";
import paramsAsset from "@/assets/tulowy/tulowy-params.png.asset.json";
import modesAsset from "@/assets/tulowy/tulowy-modes.png.asset.json";
import effectsAsset from "@/assets/tulowy/tulowy-effects.png.asset.json";
import histologyAsset from "@/assets/tulowy/tulowy-histology.png.asset.json";

export const Route = createFileRoute("/tulowy/konsultacja")({
  head: () => ({
    meta: [
      { title: "Konsultacja — Laser Tulowy | Bujok Medical" },
      {
        name: "description",
        content:
          "Panel prowadzenia rozmowy z klientem — laser tulowy Er:YAG-glass LavClear. Krok po kroku od wprowadzenia do zamknięcia konsultacji.",
      },
      { property: "og:title", content: "Konsultacja — Laser Tulowy | Bujok Medical" },
      { property: "og:description", content: "Panel prowadzenia rozmowy z klientem — laser tulowy LavClear." },
      { property: "og:url", content: "https://myskincode.dev/tulowy/konsultacja" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/tulowy/konsultacja" }],
  }),

  component: KonsultacjaPage,
});

type Step = {
  id: string;
  title: string;
  subtitle: string;
  hint: string;
};

const STEPS: Step[] = [
  {
    id: "wprowadzenie",
    title: "Wprowadzenie",
    subtitle: "Powitanie i prezentacja urządzenia",
    hint: "Zaprezentuj LavClear® jako rozwiązanie dedykowane wszystkim fototypom, w tym ciemnej skórze.",
  },
  {
    id: "mechanizm",
    title: "Mechanizm działania",
    subtitle: "Jak działa fala 1927 / 1550 nm",
    hint: "Wyjaśnij dwie długości fali, dlaczego są bezpieczne i jak głęboko penetrują skórę.",
  },
  {
    id: "wskazania",
    title: "Wskazania",
    subtitle: "Dobierz problem klienta",
    hint: "Zapytaj klienta o oczekiwania i zaznacz wskazania, które omawiacie.",
  },
  {
    id: "parametry",
    title: "Parametry techniczne",
    subtitle: "Karta urządzenia",
    hint: "Pokaż możliwości techniczne — pacjenci ufają konkretnym liczbom.",
  },
  {
    id: "tryby",
    title: "Tryby pracy i końcówki",
    subtitle: "Frakcyjny · Nieinwazyjny · Przesuwania · Prywatny",
    hint: "Omów dostępne końcówki i dopasowanie trybu do strefy zabiegowej.",
  },
  {
    id: "efekty",
    title: "Efekty zabiegu",
    subtitle: "Before / After realnych pacjentów",
    hint: "Pokaż zdjęcia, podkreśl tempo regeneracji i liczbę zabiegów.",
  },
  {
    id: "histologia",
    title: "Dowody naukowe",
    subtitle: "Histologia — błona podstawna",
    hint: "Dla wymagających klientów: dowód oparty na badaniach mikroskopowych.",
  },
  {
    id: "zamkniecie",
    title: "Zamknięcie rozmowy",
    subtitle: "Cena, terminy, pakiety",
    hint: "Zaproponuj plan zabiegowy, terminy i pakiet promocyjny.",
  },
];

const INDICATIONS = [
  "Zmarszczki: suche linie, drobne linie, rozstępy, wiotkość skóry",
  "Stymulacja regeneracji kolagenu i opóźnienie starzenia",
  "Rozjaśnienie i wyrównanie kolorytu skóry",
  "Blizny: potrądzikowe, pooperacyjne",
  "Zmiany pigmentacyjne: piegi, ostuda, melasma, plamy starcze, słoneczne",
  "Rozszerzone pory i szorstka skóra",
  "Poprawa wchłaniania produktów do pielęgnacji",
  "Łysienie łojotokowe",
  "Strefy intymne — wewnętrzna pochwa, nietrzymanie moczu",
  "Faktura i napięcie sromu — zaróżowienie warg sromowych",
];

const KEY_BENEFITS = [
  {
    title: "Podwójny efekt",
    desc: "Ablacyjny i nieablacyjny — bezpieczniejszy i krótszy czas rekonwalescencji.",
  },
  {
    title: "Głębsza penetracja",
    desc: "Mniejsze wchłanianie wody niż CO₂ — dociera głębiej bez przegrzewania naskórka.",
  },
  {
    title: "Niskie koszty utrzymania",
    desc: "Włókno tulowe jest niezużywalne i ma długą żywotność.",
  },
  {
    title: "Bezpieczny dla ciemnej skóry",
    desc: "Jedyny wybór dla fototypów IV–VI, gdzie inne lasery niosą ryzyko PIH.",
  },
];

const MODES = [
  {
    name: "Tryb ułamkowy",
    desc: "Dostosowuje energię, szerokość impulsu i wzór — wielowymiarowy efekt zarówno powierzchniowy, jak i na głębokich warstwach skóry.",
  },
  {
    name: "Tryb nieinwazyjny",
    desc: "Głęboka penetracja efektów termicznych przy zachowaniu bezpieczeństwa naskórka. Stosowany m.in. w liftingu twarzy i brwi.",
  },
  {
    name: "Tryb przesuwania",
    desc: "Niższa gęstość energii, wyższa częstotliwość — energia jest równomiernie rozprowadzana po obszarze zabiegowym.",
  },
  {
    name: "Tryb prywatny",
    desc: "Stymulacja produkcji kolagenu i regeneracja tkanek w strefach intymnych — poprawa zdrowia i jakości życia kobiet.",
  },
];

function KonsultacjaPage() {
  const [active, setActive] = useState<string>(STEPS[0].id);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [checkedInd, setCheckedInd] = useState<Set<number>>(new Set());

  const toggleDone = (id: string) => {
    setDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleInd = (i: number) => {
    setCheckedInd((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const currentIdx = STEPS.findIndex((s) => s.id === active);
  const currentStep = STEPS[currentIdx];
  const progress = Math.round((done.size / STEPS.length) * 100);

  const goNext = () => {
    if (currentIdx < STEPS.length - 1) setActive(STEPS[currentIdx + 1].id);
  };
  const goPrev = () => {
    if (currentIdx > 0) setActive(STEPS[currentIdx - 1].id);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6">
      {/* HEADER */}
      <header className="py-10 sm:py-14">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary">
              Bujok Medical · Panel konsultacyjny
            </span>
            <h1 className="mt-3 font-display text-3xl font-light sm:text-4xl md:text-5xl">
              Laser Tulowy <span className="gold-gradient italic">LavClear®</span>
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Przewodnik prowadzący przez rozmowę z klientem — krok po kroku.
            </p>
          </div>
          <Link
            to="/tulowy"
            className="inline-flex h-10 items-center rounded-full border border-primary/40 px-5 text-xs uppercase tracking-wider text-primary hover:bg-primary/10"
          >
            ← Karta urządzenia
          </Link>
        </div>

        {/* Pasek postępu */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-muted-foreground">
            <span>Postęp konsultacji</span>
            <span className="tabular-nums text-primary">{progress}%</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-card">
            <div
              className="h-full bg-gradient-to-r from-primary/60 to-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      <div className="grid gap-8 pb-20 lg:grid-cols-[280px_1fr]">
        {/* SIDEBAR — KROKI */}
        <aside className="lg:sticky lg:top-6 lg:self-start">
          <ol className="space-y-2">
            {STEPS.map((s, i) => {
              const isActive = active === s.id;
              const isDone = done.has(s.id);
              return (
                <li key={s.id}>
                  <button
                    onClick={() => setActive(s.id)}
                    className={`group flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                      isActive
                        ? "border-primary bg-primary/10"
                        : "border-primary/15 bg-card hover:border-primary/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] tabular-nums ${
                        isDone
                          ? "bg-primary text-primary-foreground"
                          : isActive
                            ? "border border-primary text-primary"
                            : "border border-primary/30 text-muted-foreground"
                      }`}
                    >
                      {isDone ? "✓" : i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium leading-tight">{s.title}</span>
                      <span className="mt-0.5 block text-[11px] text-muted-foreground">{s.subtitle}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </aside>

        {/* TREŚĆ */}
        <section className="min-w-0">
          <div className="mb-6">
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary">
              Krok {currentIdx + 1} z {STEPS.length}
            </span>
            <h2 className="mt-2 font-display text-2xl font-light sm:text-3xl">{currentStep.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{currentStep.hint}</p>
          </div>

          {/* === KROK 1 — WPROWADZENIE === */}
          {active === "wprowadzenie" && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="overflow-hidden rounded-xl bg-black gold-border">
                  <img src={lavclearAsset.url} alt="LavClear — laser tulowy" className="w-full" loading="lazy" decoding="async" />
                </div>
                <div className="space-y-4">
                  <div className="rounded-xl border border-primary/20 bg-card p-5">
                    <h3 className="font-display text-lg text-primary">Co powiedzieć</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      „To LavClear® — laser tulowy Er:YAG-glass nowej generacji. Łączy frakcyjną
                      stymulację z bezpieczeństwem dla wszystkich fototypów skóry. Krótka rekonwalescencja
                      (2–4 dni) i widoczny efekt już po pierwszym zabiegu."
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {KEY_BENEFITS.map((b) => (
                      <div key={b.title} className="rounded-xl border border-primary/15 bg-card p-4">
                        <h4 className="text-[11px] uppercase tracking-[0.2em] text-primary">{b.title}</h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{b.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* === KROK 2 — MECHANIZM === */}
          {active === "mechanizm" && (
            <div className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="overflow-hidden rounded-xl bg-white p-2">
                  <img src={absorptionAsset.url} alt="Wykres absorpcji" className="w-full" loading="lazy" decoding="async" />
                </div>
                <div className="overflow-hidden rounded-xl bg-white p-2">
                  <img src={penetrationAsset.url} alt="Głębokość penetracji" className="w-full" loading="lazy" decoding="async" />
                </div>
              </div>
              <div className="rounded-xl border border-primary/20 bg-card p-5">
                <h3 className="font-display text-lg text-primary">Co powiedzieć</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
                  <li>
                    <strong className="text-foreground">1927 nm (Er:Glass-Thulium)</strong> — wysoka absorpcja
                    w wodzie, działanie powierzchniowe — przebarwienia, drobne zmarszczki, faktura.
                  </li>
                  <li>
                    <strong className="text-foreground">1550 nm</strong> — głębsza penetracja, mała
                    absorpcja w melaninie — bezpieczne dla ciemnej karnacji.
                  </li>
                  <li>
                    Niska absorpcja w melaninie = brak ryzyka PIH, które towarzyszy CO₂ czy IPL.
                  </li>
                </ul>
              </div>
            </div>
          )}

          {/* === KROK 3 — WSKAZANIA === */}
          {active === "wskazania" && (
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Zaznacz wskazania omawiane z klientem — pomoże to przy doborze planu zabiegowego.
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {INDICATIONS.map((ind, i) => {
                  const checked = checkedInd.has(i);
                  return (
                    <li key={i}>
                      <button
                        onClick={() => toggleInd(i)}
                        className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition ${
                          checked
                            ? "border-primary bg-primary/10"
                            : "border-primary/15 bg-card hover:border-primary/40"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border text-[11px] ${
                            checked
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-primary/40"
                          }`}
                        >
                          {checked ? "✓" : ""}
                        </span>
                        <span className="leading-snug">{ind}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {checkedInd.size > 0 && (
                <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
                  <span className="text-primary">Wybranych wskazań: {checkedInd.size}</span> — w kroku
                  „Zamknięcie" zaproponuj plan zabiegowy obejmujący te obszary.
                </div>
              )}
            </div>
          )}

          {/* === KROK 4 — PARAMETRY === */}
          {active === "parametry" && (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl bg-white p-2">
                <img src={paramsAsset.url} alt="Parametry techniczne" className="w-full" loading="lazy" decoding="async" />
              </div>
              <div className="overflow-hidden rounded-xl border border-primary/20">
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-primary/10">
                    {[
                      ["Długość fali", "1927 nm / 1550 nm"],
                      ["Moc lasera", "30 W / 40 W"],
                      ["Spot size", "0–200 µm"],
                      ["Szerokość impulsu", "0.1 µs – 5 ms"],
                      ["Pole skanowania", "1×1 mm – 8×8 mm"],
                      ["Odległość spotów", "0.1 mm – 2 mm"],
                      ["Zasilanie", "AC 220/50 Hz · AC 110/60 Hz"],
                    ].map(([k, v]) => (
                      <tr key={k} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr]">
                        <td className="bg-card/50 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-primary">
                          {k}
                        </td>
                        <td className="px-5 py-3 text-foreground">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* === KROK 5 — TRYBY === */}
          {active === "tryby" && (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl bg-white p-2">
                <img src={modesAsset.url} alt="Tryby i końcówki" className="w-full" loading="lazy" decoding="async" />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {MODES.map((m) => (
                  <div key={m.name} className="rounded-xl border border-primary/20 bg-card p-5">
                    <h3 className="font-display text-lg text-primary">{m.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* === KROK 6 — EFEKTY === */}
          {active === "efekty" && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl bg-white p-2">
                <img src={effectsAsset.url} alt="Efekty before/after" className="w-full" loading="lazy" decoding="async" />
              </div>
              <div className="rounded-xl border border-primary/20 bg-card p-5 text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Co powiedzieć:</strong> Realne efekty po 1 zabiegu
                LavClear 1927 nm — poprawa pigmentacji, faktury, drobnych zmarszczek i napięcia skóry.
                Pierwsze widoczne efekty po 4 tygodniach, pełny po ok. 3 miesiącach.
              </div>
            </div>
          )}

          {/* === KROK 7 — HISTOLOGIA === */}
          {active === "histologia" && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-xl bg-white p-2">
                <img src={histologyAsset.url} alt="Histologia — błona podstawna" className="w-full" loading="lazy" decoding="async" />
              </div>
              <div className="rounded-xl border border-primary/20 bg-card p-5 text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">Co powiedzieć:</strong> W obszarach z melasmą (A) błona
                podstawna jest uszkodzona, w zdrowej skórze (B) jest ciągła. LavClear stymuluje regenerację
                tej warstwy — efekt dotyczy przyczyny, nie tylko objawu.
              </div>
            </div>
          )}

          {/* === KROK 8 — ZAMKNIĘCIE === */}
          {active === "zamkniecie" && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { name: "Pakiet 1 zabieg", desc: "Test reaktywności skóry, ocena efektów", price: "od 800 zł" },
                  { name: "Pakiet 3 zabiegi", desc: "Rekomendowany — odstęp 4–6 tygodni", price: "2 100 zł", highlight: true },
                  { name: "Pakiet 6 zabiegów", desc: "Pełna kuracja antystarzeniowa", price: "3 900 zł" },
                ].map((p) => (
                  <div
                    key={p.name}
                    className={`rounded-xl border p-5 ${p.highlight ? "border-primary bg-primary/10" : "border-primary/20 bg-card"}`}
                  >
                    <h3 className="font-display text-lg text-primary">{p.name}</h3>
                    <p className="mt-2 text-xs text-muted-foreground">{p.desc}</p>
                    <p className="mt-4 font-display text-2xl">{p.price}</p>
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-primary/20 bg-card p-5">
                <h3 className="font-display text-lg text-primary">Checklist zamknięcia</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  <li>✓ Omówiono przeciwwskazania (ciąża, opalenizna, leki światłouczulające)</li>
                  <li>✓ Ustalono fototyp i obszar zabiegowy</li>
                  <li>✓ Wydano kartę zaleceń przedzabiegowych i pozabiegowych</li>
                  <li>✓ Zarezerwowano termin pierwszego zabiegu</li>
                </ul>
              </div>
            </div>
          )}

          {/* AKCJE */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-primary/15 pt-6">
            <button
              onClick={() => toggleDone(currentStep.id)}
              className={`inline-flex h-10 items-center rounded-full px-5 text-xs uppercase tracking-wider transition ${
                done.has(currentStep.id)
                  ? "bg-primary text-primary-foreground"
                  : "border border-primary text-primary hover:bg-primary/10"
              }`}
            >
              {done.has(currentStep.id) ? "✓ Krok ukończony" : "Oznacz jako ukończony"}
            </button>
            <div className="flex gap-2">
              <button
                onClick={goPrev}
                disabled={currentIdx === 0}
                className="inline-flex h-10 items-center rounded-full border border-primary/40 px-5 text-xs uppercase tracking-wider text-primary transition hover:bg-primary/10 disabled:opacity-30"
              >
                ← Poprzedni
              </button>
              <button
                onClick={goNext}
                disabled={currentIdx === STEPS.length - 1}
                className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-xs uppercase tracking-wider text-primary-foreground transition hover:opacity-90 disabled:opacity-30"
              >
                Następny →
              </button>
            </div>
          </div>

          {/* Mini-podgląd urządzenia */}
          <div className="mt-10 flex items-center gap-4 rounded-xl border border-primary/15 bg-card p-4">
            <div className="relative h-24 w-16 shrink-0" style={{ aspectRatio: "374/602" }}>
              <img src={deviceAsset.url} alt="" className="absolute inset-0 h-full w-full object-contain" loading="lazy" decoding="async" />
              <img
                src={logoAsset.url}
                alt=""
                className="pointer-events-none absolute object-cover"
                style={{ top: "40%", left: "29.5%", width: "40%", height: "30%" }} loading="lazy" decoding="async"
              />
            </div>
            <div className="min-w-0 text-xs text-muted-foreground">
              <p className="text-foreground">LavClear® · Er:YAG-glass 1927/1550 nm</p>
              <p className="mt-1">Bezpieczny dla wszystkich fototypów. Krótka rekonwalescencja.</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
