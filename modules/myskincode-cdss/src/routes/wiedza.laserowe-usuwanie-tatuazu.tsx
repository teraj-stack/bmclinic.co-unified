import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import picoThumb from "@/assets/pico-device.webp.asset.json";

export const Route = createFileRoute("/wiedza/laserowe-usuwanie-tatuazu")({
  head: () => ({
    meta: [
      {
        title:
          "Laserowe usuwanie tatuażu pikosekundami EL950 | Wiedza",
      },
      {
        name: "description",
        content:
          "Laser pikosekundowy EL950 — jak działa fotomechaniczne kruszenie pigmentu, jakich efektów się spodziewać, ile trwa rekonwalescencja i czym różni się od Q-Switch.",
      },
      {
        property: "og:title",
        content:
          "Laserowe usuwanie tatuażu — efekty, proces i rekonwalescencja",
      },
      {
        property: "og:description",
        content:
          "Mechanizm fotomechaniczny laserów pikosekundowych (EL950) vs Q-Switch, kliniczna oś czasu gojenia, przeciwwskazania i pielęgnacja po zabiegu.",
      },
      { property: "og:image", content: picoThumb.url },
      {
        property: "og:url",
        content: "https://myskincode.dev/wiedza/laserowe-usuwanie-tatuazu",
      },
      { property: "og:type", content: "article" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://myskincode.dev/wiedza/laserowe-usuwanie-tatuazu",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline:
            "Laserowe usuwanie tatuażu — efekty, proces i rekonwalescencja",
          description:
            "Mechanizm fotomechaniczny laserów pikosekundowych (EL950) vs Q-Switch, kliniczna oś czasu gojenia, bezpieczeństwo i przeciwwskazania.",
          image: picoThumb.url,
          author: { "@type": "Organization", name: "Bujok Medical" },
          publisher: {
            "@type": "Organization",
            name: "Bujok Medical",
            logo: {
              "@type": "ImageObject",
              url: "https://myskincode.dev/favicon.ico",
            },
          },
          mainEntityOfPage:
            "https://myskincode.dev/wiedza/laserowe-usuwanie-tatuazu",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Ile sesji laserowych potrzeba, aby usunąć tatuaż?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Najczęściej 4–10 sesji w odstępach 6–8 tygodni. Liczba zależy od koloru i głębokości pigmentu, fototypu skóry, wieku tatuażu oraz rodzaju lasera — pikosekundowe lasery jak EL950 zwykle wymagają o 30–50% mniej zabiegów niż starsze Q-Switch nanosekundowe.",
              },
            },
            {
              "@type": "Question",
              name: "Czy laserowe usuwanie tatuażu boli?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Odczucie porównywane jest do pstrykania gorącą gumką lub iskier. Stosuje się znieczulenie miejscowe w kremie (EMLA, ok. 45–60 min przed zabiegiem) i chłodzenie kontaktowe lub Zimmer Cryo, które znacząco redukują dyskomfort.",
              },
            },
            {
              "@type": "Question",
              name: "Jak długo trwa rekonwalescencja po laserze pikosekundowym?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Rumień i obrzęk ustępują w 24–72 h, strupki schodzą w 7–14 dni, a pełna przebudowa skóry trwa do 6–8 tygodni — wtedy planuje się kolejną sesję. Skóra wymaga ochrony SPF 50+ przez minimum 4 tygodnie.",
              },
            },
            {
              "@type": "Question",
              name: "Czy po usunięciu tatuażu pozostaje blizna?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Przy prawidłowych parametrach i odstępach ryzyko blizny jest niskie (<5%). Największe ryzyko bliznowacenia i przebarwień pojawia się przy zbyt agresywnych ustawieniach, zdrapywaniu strupków i ekspozycji na słońce w trakcie kuracji.",
              },
            },
          ],
        }),
      },
    ],
  }),
  component: LaserowyUsuwanieTatuazuPage,
});

type Toc = { id: string; label: string };

const TOC: Toc[] = [
  { id: "wprowadzenie", label: "Czym jest laserowe usuwanie tatuażu" },
  { id: "mechanizm", label: "Mechanizm fotomechaniczny — pikosekundy" },
  { id: "pico-vs-q-switch", label: "Pikosekundowy vs Q-Switch (ns)" },
  { id: "el950", label: "Pikosekundowy laser EL950" },
  { id: "kolory", label: "Pigmenty i długości fali" },
  { id: "ilosc-sesji", label: "Ile sesji i jak długo to trwa" },
  { id: "efekty", label: "Efekty — czego się spodziewać" },
  { id: "rekonwalescencja", label: "Rekonwalescencja krok po kroku" },
  { id: "pielegnacja", label: "Pielęgnacja po zabiegu" },
  { id: "bezpieczenstwo", label: "Bezpieczeństwo, ryzyko, przeciwwskazania" },
  { id: "faq", label: "Najczęstsze pytania" },
];

function handleAnchorClick(
  e: React.MouseEvent<HTMLAnchorElement>,
  id: string,
) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border/60 py-10">
      <h2 className="font-display text-2xl sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-foreground/85">
        {children}
      </div>
    </section>
  );
}

function LaserowyUsuwanieTatuazuPage() {
  const [activeId, setActiveId] = useState<string>(TOC[0].id);
  const tocDetailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mql = window.matchMedia("(min-width: 640px)");
    const apply = () => {
      if (tocDetailsRef.current) tocDetailsRef.current.open = mql.matches;
    };
    apply();
    mql.addEventListener("change", apply);
    return () => mql.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const elements = TOC
      .map((t) => document.getElementById(t.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-96px 0px -60% 0px", threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/wiedza" className="hover:text-primary">
          ← Wiedza
        </Link>
      </nav>

      <header className="mb-8">
        <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          Laseroterapia · Picosekundy
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl">
          Laserowe usuwanie tatuażu — efekty, proces i rekonwalescencja
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Jak działa <strong>laser pikosekundowy</strong> (EL950) w usuwaniu
          tatuażu, czym różni się od starszych Q-Switch (nanosekundowych),
          jakich efektów się spodziewać po kolejnych sesjach i jak przebiega
          rekonwalescencja. Praktyczne kompendium dla pacjentów i gabinetów.
        </p>
      </header>

      <aside aria-label="Spis treści" className="mb-12">
        <details
          ref={tocDetailsRef}
          className="group rounded-xl border border-border/60 bg-card p-5 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
            <span className="text-xs uppercase tracking-wider text-muted-foreground">
              Spis treści{" "}
              <span className="ml-1 normal-case tracking-normal text-foreground/60">
                ({TOC.length})
              </span>
            </span>
            <span
              aria-hidden="true"
              className="text-muted-foreground transition-transform group-open:rotate-180"
            >
              ▾
            </span>
          </summary>
          <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
            {TOC.map((t, i) => {
              const isActive = t.id === activeId;
              return (
                <li key={t.id} className="text-sm">
                  <a
                    href={`#${t.id}`}
                    onClick={(e) => handleAnchorClick(e, t.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex gap-2 rounded-md border-l-2 px-2 py-1 transition-colors ${
                      isActive
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-transparent text-foreground hover:text-primary"
                    }`}
                  >
                    <span
                      className={
                        isActive ? "text-primary" : "text-muted-foreground"
                      }
                    >
                      {String(i + 1).padStart(2, "0")}.
                    </span>
                    <span>{t.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </details>
      </aside>


      <Section id="wprowadzenie" title="Czym jest laserowe usuwanie tatuażu">
        <p>
          Laserowe usuwanie tatuażu to nieinwazyjna metoda rozbijania cząsteczek
          pigmentu zamkniętych w skórze właściwej. Wiązka lasera o bardzo
          krótkim czasie trwania impulsu trafia selektywnie w barwnik — nie
          uszkadzając otaczających komórek skóry. Powstałe nanocząstki są
          następnie usuwane przez układ limfatyczny i fagocytujące makrofagi
          przez kolejne tygodnie.
        </p>
        <p>
          W ostatniej dekadzie standardem klinicznym stały się{" "}
          <strong>lasery pikosekundowe</strong> (impulsy rzędu 10⁻¹² s), które
          zastąpiły wcześniejsze technologie Q-Switch działające w skali
          nanosekund (10⁻⁹ s). Krótszy impuls oznacza mniej ciepła
          przekazywanego do skóry i skuteczniejsze rozbicie najmniejszych,
          najbardziej opornych pigmentów.
        </p>
      </Section>

      <Section id="mechanizm" title="Mechanizm fotomechaniczny — dlaczego pikosekundy">
        <p>
          Klasyczne lasery Q-Switch działają głównie przez efekt{" "}
          <strong>fototermiczny</strong>: pigment pochłania energię, rozgrzewa
          się i pęka. Skutek uboczny — ciepło rozchodzi się na sąsiednie
          komórki, podnosząc ryzyko poparzeń, przebarwień i bliznowacenia
          (zwłaszcza na fototypach IV–VI).
        </p>
        <p>
          Lasery pikosekundowe wykorzystują efekt{" "}
          <strong>fotomechaniczny (fotoakustyczny)</strong>. Impuls jest
          ~100 razy krótszy niż w Q-Switch, więc ta sama energia trafia w
          pigment w znacznie krótszym czasie i generuje falę uderzeniową, która
          mechanicznie kruszy cząstki barwnika do pyłu (sub-mikronowych
          fragmentów). Mniej ciepła = mniej ryzyka dla skóry i lepszy klirens
          limfatyczny rozdrobnionego pigmentu.
        </p>
        <div className="rounded-lg border border-border/60 bg-muted/30 p-4 text-sm">
          <strong>Kluczowa różnica:</strong> Q-Switch{" "}
          <em>topi i rozsadza</em>, pikosekunda <em>kruszy</em>. Po sesji
          pikosekundowej pigment jest na tyle drobny, że makrofagi szybciej go
          usuwają — stąd krótszy odstęp między zabiegami i mniejsza liczba
          sesji do pełnego efektu.
        </div>
      </Section>

      <Section id="pico-vs-q-switch" title="Laser pikosekundowy vs Q-Switch (nanosekundowy)">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-border/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                <th className="py-2 pr-4">Parametr</th>
                <th className="py-2 pr-4">Q-Switch (ns)</th>
                <th className="py-2">Pikosekundowy (ps)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              <tr>
                <td className="py-2 pr-4 font-medium">Czas impulsu</td>
                <td className="py-2 pr-4">5–20 ns</td>
                <td className="py-2">300–750 ps</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Mechanizm</td>
                <td className="py-2 pr-4">fototermiczny</td>
                <td className="py-2">fotomechaniczny</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Liczba sesji</td>
                <td className="py-2 pr-4">10–20</td>
                <td className="py-2">4–10</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Odstęp między sesjami</td>
                <td className="py-2 pr-4">8–12 tyg.</td>
                <td className="py-2">6–8 tyg.</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Skuteczność na pastele i jasne kolory</td>
                <td className="py-2 pr-4">ograniczona</td>
                <td className="py-2">znacząco lepsza</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Ryzyko PIH (przebarwień)</td>
                <td className="py-2 pr-4">wyższe</td>
                <td className="py-2">niższe</td>
              </tr>
              <tr>
                <td className="py-2 pr-4 font-medium">Bezpieczeństwo fototypów IV–VI</td>
                <td className="py-2 pr-4">ostrożnie</td>
                <td className="py-2">znacząco lepsze</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="el950" title="Pikosekundowy laser EL950">
        <p>
          <strong>EL950</strong> to system pikosekundowy używany w naszej
          praktyce do usuwania tatuaży, makijażu permanentnego i zmian
          barwnikowych. Pracuje na czterech długościach fali (1064 nm, 532 nm,
          755 nm, 585 nm), co pokrywa pełne spektrum kolorów pigmentów —
          od czerni i granatów po czerwienie, zielenie i błękity. Tryb honeycomb
          (plamka frakcyjna) pozwala dodatkowo wykorzystać go w odmładzaniu
          skóry i redukcji blizn potrądzikowych.
        </p>
        <p>
          Więcej o samej platformie znajdziesz na stronie urządzenia:{" "}
          <Link to="/pico" className="text-primary hover:underline">
            laser pikosekundowy EL950
          </Link>
          .
        </p>
      </Section>

      <Section id="kolory" title="Pigmenty i długości fali — co laser widzi">
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>1064 nm (Nd:YAG)</strong> — czarny, granatowy, brązowy
            pigment; bezpieczny dla ciemniejszych fototypów.
          </li>
          <li>
            <strong>532 nm (KTP)</strong> — czerwony, pomarańczowy, żółty,
            fioletowy.
          </li>
          <li>
            <strong>755 nm (Alexandrite)</strong> — zielony, błękitny, ciemnozielony.
          </li>
          <li>
            <strong>585 nm</strong> — niebieskie tusze i naczyniówka w skórze.
          </li>
        </ul>
        <p>
          Trudniejsze pozostają tatuaże białe, cieliste i kosmetyczne
          (makijaż permanentny z pigmentami z tlenkiem tytanu i tlenkiem
          żelaza) — po naświetleniu mogą paradoksalnie ciemnieć. Zawsze
          wykonuje się próbę na małym fragmencie, zanim laser przejdzie po
          całym obszarze.
        </p>
      </Section>

      <Section id="ilosc-sesji" title="Ile sesji potrzeba i jak długo trwa kuracja">
        <p>
          Pełne usunięcie tatuażu laserem pikosekundowym to zwykle{" "}
          <strong>4–10 sesji w odstępach 6–8 tygodni</strong>. Liczbę zabiegów
          determinują:
        </p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>kolor i głębokość iniekcji pigmentu (amator vs profesjonalny),</li>
          <li>wiek tatuażu (świeży vs &gt;5 lat — starszy schodzi łatwiej),</li>
          <li>lokalizacja (klatka, plecy, ramiona szybciej; stopy, dłonie wolniej),</li>
          <li>fototyp skóry i kondycja układu limfatycznego,</li>
          <li>tryb życia (palenie znacząco obniża klirens pigmentu).</li>
        </ul>
        <p>
          Realny czas kuracji to <strong>6–18 miesięcy</strong>. Po każdej
          sesji widać postępującą redukcję wysycenia barwy — pełny efekt
          ocenia się dopiero 8 tygodni po ostatnim zabiegu.
        </p>
      </Section>

      <Section id="efekty" title="Efekty — co realnie zobaczysz">
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>Po 1–2 sesjach:</strong> tatuaż wyraźnie blednie o
            20–40%, kontury robią się rozmyte. Najszybciej znikają ciemne,
            powierzchowne pigmenty.
          </li>
          <li>
            <strong>Po 3–5 sesjach:</strong> redukcja 50–75%, widoczne stają
            się różnice między warstwami pigmentu — głębsze fragmenty
            wymagają więcej energii.
          </li>
          <li>
            <strong>Po 6–10 sesjach:</strong> tatuaż znika niemal całkowicie
            lub pozostaje delikatny „cień" pigmentów opornych (pastele,
            biele, żółcienie). Skóra w 95% wraca do naturalnego koloru.
          </li>
          <li>
            <strong>Maskowanie / cover-up:</strong> do nałożenia nowego tatuażu
            wystarczają zwykle 3–4 sesje, by stary nie prześwitywał.
          </li>
        </ul>
      </Section>

      <Section id="rekonwalescencja" title="Kliniczna oś czasu rekonwalescencji">
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>0–24 h:</strong> rumień, lekki obrzęk, efekt „frosting"
            (białawy nalot z mikropęcherzyków gazu). Skóra ciepła i wrażliwa.
          </li>
          <li>
            <strong>2–3 dni:</strong> obrzęk ustępuje. Mogą pojawić się drobne
            pęcherze i siniaki — to normalne, nie należy ich nakłuwać.
          </li>
          <li>
            <strong>4–10 dni:</strong> tworzą się delikatne strupki w obrysie
            tatuażu. Bezwzględnie nie zdrapywać — to najczęstsza przyczyna
            blizn.
          </li>
          <li>
            <strong>10–21 dni:</strong> skóra zregenerowana, widać pierwszy
            efekt rozjaśnienia.
          </li>
          <li>
            <strong>4–8 tygodni:</strong> układ limfatyczny usuwa rozdrobniony
            pigment. Po tym czasie planuje się kolejną sesję.
          </li>
        </ul>
      </Section>

      <Section id="pielegnacja" title="Pielęgnacja po zabiegu — 7 zasad">
        <ol className="ml-5 list-decimal space-y-2">
          <li>
            Przez 48 h <strong>chłodne okłady</strong> 3–5 razy dziennie po
            10 minut.
          </li>
          <li>
            Maść z dexpantenolem lub argininą (Bepanthen, Cicaplast) 2–3 ×
            dziennie do całkowitego zagojenia.
          </li>
          <li>
            <strong>SPF 50+</strong> na obszarze leczonym przez minimum 4
            tygodnie (a najlepiej do końca kuracji). UV w trakcie gojenia =
            ryzyko PIH i hipopigmentacji.
          </li>
          <li>
            <strong>Bez sauny, basenu, solarium, intensywnego treningu</strong>{" "}
            przez 7–10 dni.
          </li>
          <li>Bez zdrapywania strupków i pęcherzy.</li>
          <li>
            Bez retinoidów, kwasów AHA/BHA na obszarze przez 2 tygodnie.
          </li>
          <li>
            Dużo wody i ruch (spacer, lekkie cardio) — wspomagają drenaż
            limfatyczny rozdrobnionego pigmentu.
          </li>
        </ol>
      </Section>

      <Section id="bezpieczenstwo" title="Bezpieczeństwo, ryzyko, przeciwwskazania">
        <p>
          Laser pikosekundowy ma korzystny profil bezpieczeństwa, ale nie
          jest zabiegiem dla każdego. <strong>Bezwzględne przeciwwskazania:</strong>
        </p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>aktywne infekcje skóry w miejscu zabiegu (opryszczka, bakteryjne),</li>
          <li>ciąża i karmienie piersią (brak badań),</li>
          <li>choroby fotonadwrażliwości (toczeń, porfiria),</li>
          <li>terapia izotretinoiną (Roaccutane) i 6 miesięcy po jej zakończeniu,</li>
          <li>świeża opalenizna lub samoopalacz (ryzyko poparzeń),</li>
          <li>skłonność do bliznowców (keloidów) — wymaga indywidualnej kwalifikacji,</li>
          <li>tatuaż &lt;6 tygodni — skóra musi być w pełni zagojona.</li>
        </ul>
        <p>
          <strong>Ryzyka resztkowe:</strong> przejściowe przebarwienia
          (PIH) lub odbarwienia (PIL), zwłaszcza na fototypach IV–VI;
          niewielkie blizny &lt;5% przy nieprawidłowej pielęgnacji;
          paradoksalne ciemnienie pigmentów kosmetycznych z tlenkiem
          żelaza/tytanu (wymaga próby).
        </p>
      </Section>

      <Section id="faq" title="Najczęstsze pytania">
        <details className="rounded-lg border border-border/60 bg-card p-4">
          <summary className="cursor-pointer font-medium">
            Czy laserowe usuwanie tatuażu boli?
          </summary>
          <p className="mt-2 text-sm">
            Odczucie porównywane jest do pstrykania gorącą gumką. Stosuje
            się znieczulenie miejscowe w kremie (EMLA 45–60 min przed
            zabiegiem) i chłodzenie kontaktowe lub Zimmer Cryo, które
            znacząco redukują dyskomfort.
          </p>
        </details>
        <details className="rounded-lg border border-border/60 bg-card p-4">
          <summary className="cursor-pointer font-medium">
            Czy po zabiegu zostaje blizna?
          </summary>
          <p className="mt-2 text-sm">
            Przy prawidłowych parametrach i odpowiednim odstępie między
            sesjami ryzyko blizny jest niskie (&lt;5%). Najczęstsze
            przyczyny powikłań to zdrapywanie strupków i ekspozycja na
            słońce w trakcie kuracji.
          </p>
        </details>
        <details className="rounded-lg border border-border/60 bg-card p-4">
          <summary className="cursor-pointer font-medium">
            Czy każdy kolor tatuażu da się usunąć?
          </summary>
          <p className="mt-2 text-sm">
            Czerń, granat, czerwień, zieleń i błękit reagują bardzo dobrze.
            Trudniejsze są pastele, biel, żółcień i pigmenty kosmetyczne —
            zawsze wykonuje się próbę na małym fragmencie.
          </p>
        </details>
        <details className="rounded-lg border border-border/60 bg-card p-4">
          <summary className="cursor-pointer font-medium">
            Ile kosztuje sesja?
          </summary>
          <p className="mt-2 text-sm">
            Cena zależy od wielkości obszaru i liczby kolorów. Najmniejsze
            tatuaże (kilka cm²) zaczynają się od ok. 300–500 PLN za sesję,
            duże projekty wyceniane są indywidualnie po konsultacji.
          </p>
        </details>
      </Section>

      <div className="mt-12 rounded-xl border border-primary/30 bg-primary/5 p-6">
        <h3 className="font-display text-xl">Chcesz zaplanować konsultację?</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Podczas konsultacji oceniamy kolor i głębokość pigmentu, ustalamy
          liczbę sesji i wykonujemy próbę. Skontaktuj się przez{" "}
          <Link to="/tworca" className="text-primary hover:underline">
            stronę gabinetu
          </Link>{" "}
          lub poznaj{" "}
          <Link to="/pico" className="text-primary hover:underline">
            platformę laserową EL950
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
