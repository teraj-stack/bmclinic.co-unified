import { createFileRoute, Link } from "@tanstack/react-router";
import plazmoporacja from "@/assets/ladd/plazmoporacja.jpg.asset.json";
import plytkaKrwi from "@/assets/ladd/plytka-krwi.jpeg.asset.json";

import laddPdf from "@/assets/ladd/ladd-prp-ziarnistosci.pdf.asset.json";

export const Route = createFileRoute("/wiedza/ladd-prp")({
  head: () => ({
    meta: [
      { title: "LADD-PRP — Terapia osoczem bogatopłytkowym | Wiedza" },
      {
        name: "description",
        content:
          "LADD-PRP: terapia osoczem bogatopłytkowym wspomagana plazmoporacją. Cel, wskazania, przebieg sesji, zalecenia, działania niepożądane i przeciwwskazania.",
      },
      { property: "og:title", content: "LADD-PRP — Terapia osoczem bogatopłytkowym" },
      {
        property: "og:description",
        content: "Mechanizm działania, przebieg sesji i bezpieczeństwo terapii LADD-PRP.",
      },
      { property: "og:image", content: plazmoporacja.url },
      { property: "og:url", content: "https://myskincode.dev/wiedza/ladd-prp" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/wiedza/ladd-prp" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "LADD-PRP — Terapia osoczem bogatopłytkowym",
        description:
          "LADD-PRP: terapia osoczem bogatopłytkowym wspomagana plazmoporacją. Cel, wskazania, przebieg sesji, zalecenia.",
        image: plazmoporacja.url,
        author: { "@type": "Organization", name: "Bujok Medical" },
        publisher: {
          "@type": "Organization",
          name: "Bujok Medical",
          logo: { "@type": "ImageObject", url: "https://myskincode.dev/favicon.ico" },
        },
        mainEntityOfPage: "https://myskincode.dev/wiedza/ladd-prp",
      }),
    }],
  }),
  component: LaddPrpPage,
});


type Toc = { id: string; label: string };

const TOC: Toc[] = [
  { id: "czym-jest", label: "Czym jest LADD-PRP" },
  { id: "terapia", label: "Terapia i mechanizm" },
  { id: "ziarnistosci", label: "Ziarnistości płytek krwi" },
  { id: "cel", label: "Cel terapii" },
  { id: "wskazania", label: "Wskazania" },
  { id: "kwalifikacja", label: "Kwalifikacja pacjenta" },
  { id: "przygotowanie", label: "Przygotowanie pacjenta" },
  { id: "przebieg", label: "Jak wygląda sesja" },
  { id: "zalecenia", label: "Zalecenia przed i po" },
  { id: "efekty", label: "Efekty" },
  { id: "dzialania-niepozadane", label: "Możliwe działania niepożądane" },
  { id: "przeciwwskazania", label: "Przeciwwskazania i środki ostrożności" },
  { id: "zrodla", label: "Źródła i materiały" },
];

function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

function LaddPrpPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/wiedza" className="hover:text-primary">← Wiedza</Link>
      </nav>

      <header className="mb-8">
        <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          Terapia LADD
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl">LADD-PRP</h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Laser-Assisted Drug Delivery z osoczem bogatopłytkowym (PRP) — sterowane, głębokie
          dostarczanie autologicznych czynników wzrostu do skóry właściwej dzięki zjawisku
          plazmoporacji.
        </p>
      </header>

      {/* Spis treści */}
      <aside
        aria-label="Spis treści"
        className="mb-12 rounded-xl border border-border/60 bg-card p-5"
      >
        <div className="text-xs uppercase tracking-wider text-muted-foreground">Spis treści</div>
        <ol className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {TOC.map((t, i) => (
            <li key={t.id} className="text-sm">
              <a
                href={`#${t.id}`}
                onClick={(e) => handleAnchorClick(e, t.id)}
                className="flex gap-2 text-foreground hover:text-primary"
              >
                <span className="text-muted-foreground">{String(i + 1).padStart(2, "0")}.</span>
                <span>{t.label}</span>
              </a>
            </li>
          ))}
        </ol>
      </aside>

      <section id="czym-jest" className="scroll-mt-20 space-y-4">
        <h2 className="font-display text-2xl">Czym jest LADD-PRP</h2>
        <p className="text-sm leading-relaxed text-foreground sm:text-base">
          <strong>LADD-PRP</strong> (<em>Laser-Assisted Drug Delivery — Platelet-Rich Plasma</em>)
          to skojarzona terapia regeneracyjna, w której kontrolowane otwarcie bariery naskórkowej
          (laserem frakcyjnym lub zimną plazmą) umożliwia głębokie, sterowane dostarczenie
          autologicznego <strong>osocza bogatopłytkowego</strong> (PRP) do skóry właściwej.
        </p>
        <p className="text-sm leading-relaxed text-foreground sm:text-base">
          Krótko mówiąc — to połączenie dwóch metod, które wzajemnie się wzmacniają: laser/plazma
          tworzy mikrokanaliki transportowe w naskórku, a PRP dostarcza tą drogą skoncentrowane,
          pochodzące od samego pacjenta czynniki wzrostu (PDGF, TGF-β, VEGF, EGF, IGF) bezpośrednio
          do warstw, w których zachodzi naprawa tkanki.
        </p>
        <h3 className="font-display text-lg">Do czego służy</h3>
        <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-foreground sm:text-base">
          <li>Stymulacja syntezy kolagenu i elastyny — poprawa jędrności, napięcia i gęstości skóry.</li>
          <li>Głębokie nawilżenie, rewitalizacja skóry zmęczonej, szarej, odwodnionej.</li>
          <li>Redukcja drobnych zmarszczek i objawów fotostarzenia.</li>
          <li>Poprawa wyglądu blizn potrądzikowych i zanikowych oraz rozszerzonych porów.</li>
          <li>Wsparcie regeneracji po zabiegach frakcyjnych, IPL, peelingach, mikronakłuwaniu.</li>
          <li>Trychologia: zagęszczenie włosów i ograniczenie wypadania (skóra głowy).</li>
        </ul>
        <p className="rounded-lg border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          Terapia jest <strong>autologiczna</strong> — wykorzystuje wyłącznie składniki krwi
          pacjenta, dzięki czemu ryzyko reakcji alergicznej czy odrzucenia praktycznie nie
          występuje.
        </p>
      </section>

      <section id="terapia" className="scroll-mt-20 mt-12 space-y-4">

        <h2 className="font-display text-2xl">Terapia i mechanizm</h2>
        <p className="text-sm leading-relaxed text-foreground sm:text-base">
          LADD-PRP łączy dwa elementy: kontrolowane otwarcie barier naskórka (laser / zimna plazma)
          oraz aplikację autologicznego osocza bogatopłytkowego. Tymczasowe rozluźnienie połączeń
          międzykomórkowych w warstwie rogowej (plazmoporacja) tworzy mikrokanaliki, którymi
          czynniki wzrostu z PRP wnikają w głębokie warstwy skóry właściwej — znacznie efektywniej
          niż w klasycznej pielęgnacji powierzchniowej.
        </p>
        <figure className="overflow-hidden rounded-xl border border-border/60 bg-card">
          <Link to="/plasma" className="block transition hover:opacity-95" aria-label="Przejdź do strony urządzenia Plasma">
            <img
              src={plazmoporacja.url}
              alt="Schemat plazmoporacji: porównanie tradycyjnej pielęgnacji i zabiegu zimnej plazmy"
              className="w-full"
              loading="lazy" decoding="async"
            />
          </Link>
          <figcaption className="border-t border-border/60 px-4 py-2 text-xs text-muted-foreground">
            Wchłanianie składników aktywnych: pielęgnacja klasyczna vs. po zabiegu zimnej plazmy.
          </figcaption>
        </figure>
        <p className="text-sm leading-relaxed text-foreground sm:text-base">
          PRP to skoncentrowane osocze pacjenta zawierające płytki krwi — naturalny magazyn
          czynników wzrostu (PDGF, TGF-β, VEGF, EGF, IGF), cytokin i białek adhezyjnych
          uwalnianych z ziarnistości α.
        </p>
        <figure className="overflow-hidden rounded-xl border border-border/60 bg-card">
          <Link to="/plasma" className="block transition hover:opacity-95" aria-label="Przejdź do strony urządzenia Plasma">
            <img
              src={plytkaKrwi.url}
              alt="Schemat powstawania płytki krwi: trombopoeza od megakariocytu do krążącej płytki"
              className="w-full"
              loading="lazy" decoding="async"
            />
          </Link>
          <figcaption className="border-t border-border/60 px-4 py-2 text-xs text-muted-foreground">
            Trombopoeza: od wypustki megakariocytu do dojrzałej, krążącej płytki krwi.
          </figcaption>
        </figure>
      </section>

      <Section id="ziarnistosci" title="Ziarnistości płytek krwi — pełna zawartość">
        <p>
          Płytki krwi (trombocyty) zawierają w swojej cytoplazmie kilka rodzajów ziarnistości,
          w których magazynują substancje kluczowe dla procesu krzepnięcia, gojenia ran oraz
          reakcji zapalnych. Uwolnienie ich zawartości (<strong>degranulacja</strong>) następuje
          po aktywacji płytki w miejscu uszkodzenia naczynia i zapoczątkowuje oraz wzmacnia
          proces tworzenia skrzepu — a w terapii PRP jest źródłem czynników wzrostu
          dostarczanych do skóry.
        </p>

        <h3 className="mt-5 font-display text-lg">Ziarnistości α (alfa)</h3>
        <p className="mt-2">
          Najliczniejsze i największe. Zawierają głównie białka:
        </p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Czynniki krzepnięcia:</strong> fibrynogen, czynnik V, czynnik von Willebranda,
            trombospondyna.
          </li>
          <li>
            <strong>Czynniki wzrostu (miogeny):</strong> stymulują naprawę tkanek —
            płytkopochodny czynnik wzrostu (<strong>PDGF</strong>), transformujący czynnik
            wzrostu α i β (<strong>TGF-α</strong>, <strong>TGF-β</strong>), czynnik wzrostu
            śródbłonka naczyniowego (<strong>VEGF</strong>).
          </li>
          <li>
            <strong>Białka adhezyjne:</strong> ułatwiają przyleganie płytek — fibronektyna,
            witronektyna.
          </li>
          <li>
            <strong>Inne białka:</strong> chemokiny, inhibitory proteaz, albumina, immunoglobuliny.
          </li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Ziarnistości gęste (δ, delta / korpuskuły gęste)</h3>
        <p className="mt-2">Mniejsze, zawierają głównie małe cząsteczki niebiałkowe:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Nukleotydy adeninowe:</strong> ADP i ATP — silnie aktywują inne płytki.
          </li>
          <li>
            <strong>Aminy biogenne:</strong> serotonina (skurcz naczyń), histamina.
          </li>
          <li>
            <strong>Jony:</strong> głównie wapń (niezbędny w kaskadzie krzepnięcia) i magnez.
          </li>
          <li><strong>Pirofosforany.</strong></li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Lizosomy</h3>
        <p className="mt-2">
          Zawierają enzymy hydrolityczne — kwaśne hydrolazy, proteazy, elastaza i kolagenaza —
          biorące udział w trawieniu resztek komórkowych i rozpuszczaniu skrzepu na późniejszym
          etapie.
        </p>
      </Section>


      <Section id="cel" title="Cel terapii">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Stymulacja syntezy kolagenu i elastyny w skórze właściwej.</li>
          <li>Poprawa nawodnienia, jędrności i napięcia skóry.</li>
          <li>Wsparcie regeneracji po zabiegach laserowych, IPL i mikronakłuwaniu.</li>
          <li>Wyrównanie kolorytu i zmniejszenie widoczności blizn potrądzikowych.</li>
          <li>Redukcja wypadania włosów i pobudzenie mieszków włosowych.</li>
        </ul>
      </Section>

      <Section id="wskazania" title="Wskazania">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Skóra dojrzała z cechami fotostarzenia, drobne zmarszczki, utrata jędrności.</li>
          <li>Skóra odwodniona, szara, „zmęczona", po długotrwałym stresie.</li>
          <li>Blizny zanikowe i potrądzikowe, rozszerzone pory.</li>
          <li>Cienie i wiotkość okolicy oka, dekolt, szyja, dłonie.</li>
          <li>Wypadanie włosów typu androgenowego i telogenowego (skóra głowy).</li>
          <li>Rekonwalescencja po zabiegach frakcyjnych, peelingach, IPL, laserach.</li>
        </ul>
      </Section>

      <Section id="kwalifikacja" title="Kwalifikacja pacjenta i kiedy zabieg jest zalecany">
        <p>
          Decyzja o LADD-PRP poprzedzona jest <strong>konsultacją kwalifikacyjną</strong>,
          podczas której oceniamy stan skóry, wywiad ogólnoustrojowy oraz cele pacjenta.
          Terapia jest rekomendowana, gdy potencjalne korzyści przewyższają ryzyko, a pacjent
          spełnia poniższe kryteria.
        </p>

        <h3 className="mt-5 font-display text-lg">Kryteria kwalifikacji</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Wiek:</strong> zwykle 25+ lat (regeneracja, profilaktyka starzenia) lub 18+ przy wskazaniach trychologicznych i bliznach.</li>
          <li><strong>Stan ogólny:</strong> dobry, bez aktywnych infekcji, gorączki i zaostrzeń chorób przewlekłych.</li>
          <li><strong>Parametry krwi:</strong> prawidłowa morfologia (HGB ≥ 11 g/dl, PLT ≥ 150 × 10⁹/l), brak zaburzeń krzepnięcia.</li>
          <li><strong>Brak przeciwwskazań bezwzględnych</strong> (patrz sekcja niżej).</li>
          <li><strong>Świadoma zgoda</strong> — pacjent rozumie autologiczny charakter terapii, przebieg, ryzyko i realistyczne efekty.</li>
          <li><strong>Gotowość do serii zabiegów</strong> (zwykle 3–4 sesje) i przestrzegania zaleceń pozabiegowych.</li>
          <li><strong>Stabilna farmakoterapia</strong> — leki przewlekłe skonsultowane pod kątem wpływu na krzepnięcie i gojenie.</li>
          <li><strong>Brak ciąży i karmienia piersią</strong> w momencie zabiegu.</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Kiedy zabieg jest zalecany</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Pierwsze oznaki starzenia</strong> — utrata jędrności, drobne zmarszczki, szary koloryt, odwodnienie skóry.</li>
          <li><strong>Fotostarzenie</strong> — przewlekła ekspozycja na UV, elastoza, nierówny koloryt, rozszerzone pory.</li>
          <li><strong>Blizny potrądzikowe i zanikowe</strong> — ice-pick, boxcar, rolling; jako terapia samodzielna lub łączona z laserem frakcyjnym.</li>
          <li><strong>Skóra zmęczona i przewlekle przeciążona</strong> — stres, niedosypianie, palenie, dieta — rewitalizacja i „glow".</li>
          <li><strong>Rekonwalescencja po zabiegach</strong> — frakcyjny laser, IPL, peeling średni/głęboki, mikronakłuwanie — przyspieszenie gojenia.</li>
          <li><strong>Wrażliwa okolica oka, szyja, dekolt, dłonie</strong> — strefy, w których inwazyjne metody są ograniczone.</li>
          <li><strong>Wypadanie włosów</strong> — łysienie androgenowe (wczesna i średnia faza), telogenowe, po porodzie, sezonowe.</li>
          <li><strong>Profilaktyka</strong> u osób 30+ chcących utrzymać kondycję skóry i opóźnić procesy starzenia.</li>
          <li><strong>Pacjenci preferujący terapie autologiczne</strong> — bez wypełniaczy, bez toksyny botulinowej, bez substancji obcych.</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Kiedy lepiej rozważyć inną terapię</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Głęboka utrata objętości twarzy — wskazane wypełniacze lub lipotransfer (LADD-PRP jako uzupełnienie).</li>
          <li>Zaawansowana wiotkość skóry — wskazane HIFU, RF mikroigłowe, zabiegi chirurgiczne.</li>
          <li>Zaawansowane łysienie androgenowe (Norwood VI–VII) — wskazany przeszczep włosów.</li>
          <li>Aktywny trądzik zapalny — najpierw leczenie dermatologiczne, później LADD-PRP.</li>
        </ul>

        <p className="mt-4 rounded-lg border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          Ostateczna kwalifikacja należy do osoby wykonującej zabieg — na podstawie wywiadu,
          oceny klinicznej i — w razie potrzeby — badań laboratoryjnych.
        </p>
      </Section>

      <Section id="przygotowanie" title="Przygotowanie pacjenta przed zabiegiem">
        <h3 className="mt-1 font-display text-lg">2 tygodnie przed</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Unikać ekspozycji na słońce, solarium oraz samoopalaczy — skóra musi być w naturalnym fototypie.</li>
          <li>Odstawić zabiegi złuszczające: peelingi chemiczne, mikrodermabrazję, laseroterapię ablacyjną.</li>
          <li>Zakończyć kuracje retinoidami doustnymi (po konsultacji z lekarzem); izotretynoina — odstęp min. 6 miesięcy.</li>
          <li>Skonsultować z lekarzem prowadzącym przyjmowane leki przeciwzakrzepowe i immunosupresyjne.</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">7 dni przed</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Odstawić retinol, kwasy AHA/BHA, witaminę C w wysokich stężeniach i inne aktywne kosmetyki.</li>
          <li>Po konsultacji z lekarzem odstawić aspirynę, NLPZ (ibuprofen, naproksen) oraz suplementy rozrzedzające krew: olej rybi (omega-3), witamina E, miłorząb japoński, czosnek, kurkuma, imbir.</li>
          <li>Zwiększyć nawodnienie do min. 2 l wody dziennie — dobrze nawodnione płytki są bardziej aktywne.</li>
          <li>Zadbać o sen i regenerację (min. 7–8 h na dobę).</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">48 h przed</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Bez alkoholu — odwadnia i obniża jakość PRP.</li>
          <li>Ograniczyć kofeinę i napoje energetyzujące.</li>
          <li>Nie palić tytoniu — nikotyna pogarsza mikrokrążenie i regenerację.</li>
          <li>U osób z nawracającą opryszczką wargową — wdrożyć profilaktykę przeciwwirusową (acyklowir) zgodnie z zaleceniem lekarza, zwykle 1–2 dni przed.</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Zalecenia w dniu wizyty</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Lekki, pełnowartościowy posiłek</strong> 1–2 h przed wizytą — białko + węglowodany złożone (np. kanapka, owsianka). Nie przychodzić na czczo (ryzyko spadku ciśnienia przy pobraniu krwi).</li>
          <li><strong>Wypić 500 ml wody</strong> w ciągu 1–2 h przed wizytą.</li>
          <li><strong>Bez makijażu</strong> w okolicy zabiegowej lub przygotować się na demakijaż w gabinecie.</li>
          <li><strong>Bez biżuterii</strong> w polu zabiegowym (kolczyki, łańcuszki przy zabiegach na twarzy/szyi).</li>
          <li><strong>Wygodny strój</strong> z łatwym dostępem do zgięcia łokciowego (pobranie krwi) oraz odsłaniający okolicę zabiegową.</li>
          <li><strong>Czysta skóra</strong> — bez kremów, serum, perfum w okolicy zabiegowej.</li>
          <li>Zabrać <strong>dokumenty</strong> (lista leków, wyniki badań, jeśli były zlecone), <strong>okulary przeciwsłoneczne</strong> i czapkę/kapelusz na drogę powrotną.</li>
          <li>Poinformować osobę wykonującą zabieg o aktualnym samopoczuciu, infekcji, miesiączce, ostatnich zmianach w farmakoterapii i wszelkich wątpliwościach.</li>
          <li>Zaplanować <strong>2–3 dni „social downtime"</strong> po zabiegu — możliwy rumień, obrzęk, drobne strupki.</li>
          <li>Nie planować innych zabiegów estetycznych ani intensywnego treningu w dniu zabiegu.</li>
        </ul>

        <div className="mt-4 rounded-lg border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          Prawidłowe przygotowanie znacząco wpływa na jakość pobranego PRP, komfort zabiegu oraz przebieg gojenia.
          W razie wątpliwości — skontaktuj się z gabinetem przed wizytą.
        </div>
      </Section>

      <Section id="przebieg" title="Jak wygląda sesja">
        <ol className="list-decimal space-y-2 pl-5">
          <li><strong>Konsultacja i kwalifikacja</strong> — wywiad, ocena skóry, weryfikacja przeciwwskazań.</li>
          <li><strong>Pobranie krwi</strong> — kilkanaście ml krwi żylnej do dedykowanej probówki.</li>
          <li><strong>Wirowanie</strong> — separacja osocza bogatopłytkowego (8–15 min).</li>
          <li><strong>Oczyszczenie i znieczulenie</strong> — demakijaż, krem znieczulający (20–30 min).</li>
          <li><strong>Plazmoporacja / laser</strong> — otwarcie mikrokanalików w naskórku.</li>
          <li><strong>Aplikacja PRP</strong> — wmasowanie / sonoforeza / mikronakłuwanie osocza.</li>
          <li><strong>Kojąca okluzja</strong> — maska regenerująca, krem barierowy, SPF.</li>
        </ol>
        <p className="mt-3 text-sm text-muted-foreground">
          Łączny czas wizyty: <strong>60–90 minut</strong>. Seria zalecana: 3–4 zabiegi co 3–4 tygodnie,
          podtrzymanie 1× na 6 miesięcy.
        </p>
      </Section>

      <Section id="zalecenia" title="Zalecenia przed i po">
        <h3 className="mt-1 font-display text-lg">Przed zabiegiem</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Nawodnienie — min. 1,5–2 l wody dziennie przez 2 dni przed.</li>
          <li>Unikać aspiryny, NLPZ i suplementów rozrzedzających krew (7 dni przed) — po konsultacji z lekarzem.</li>
          <li>Brak alkoholu 24 h przed zabiegiem.</li>
          <li>Unikać opalania, solarium i intensywnej ekspozycji UV (2 tygodnie przed).</li>
          <li>Lekki posiłek 1–2 h przed pobraniem krwi.</li>
        </ul>
        <h3 className="mt-5 font-display text-lg">Po zabiegu</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>SPF 50+ codziennie przez min. 4 tygodnie.</li>
          <li>Łagodna pielęgnacja: pantenol, kwas hialuronowy, ceramidy.</li>
          <li>Bez sauny, basenu, intensywnego wysiłku i makijażu przez 24–48 h.</li>
          <li>Bez retinoidów, kwasów i peelingów przez 7 dni.</li>
          <li>Nie dotykać, nie drapać, nie zmywać twarzy przez kilka godzin po zabiegu.</li>
        </ul>
      </Section>

      <Section id="efekty" title="Efekty">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Natychmiastowy efekt nawilżenia i „glow" — widoczny po 2–3 dniach.</li>
          <li>Poprawa gęstości i napięcia skóry — po 3–6 tygodniach (neokolagenogeneza).</li>
          <li>Efekt kumulacyjny — najsilniejszy po pełnej serii (3–4 zabiegi).</li>
          <li>Wyrównanie kolorytu, redukcja drobnych zmarszczek i blizn.</li>
          <li>W trychologii: zagęszczenie włosów po 3–4 miesiącach.</li>
        </ul>
      </Section>

      <Section id="dzialania-niepozadane" title="Możliwe działania niepożądane">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Przemijające zaczerwienienie i obrzęk (24–48 h).</li>
          <li>Drobne wybroczyny / siniaki w miejscach iniekcji (jeśli wykonywane).</li>
          <li>Uczucie ciepła, napięcia lub świądu skóry.</li>
          <li>Przejściowa nadwrażliwość, suchość, łuszczenie naskórka.</li>
          <li>Bardzo rzadko: reakcja zapalna, infekcja, opryszczka nawrotowa.</li>
        </ul>
        <p className="mt-3 rounded-lg border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          Wszelkie nietypowe objawy utrzymujące się powyżej 72 h należy skonsultować
          z osobą wykonującą zabieg.
        </p>
      </Section>

      <Section id="przeciwwskazania" title="Przeciwwskazania i środki ostrożności">
        <h3 className="mt-1 font-display text-lg">Przeciwwskazania bezwzględne</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Ciąża i karmienie piersią.</li>
          <li>Choroby nowotworowe (aktywne lub w trakcie leczenia).</li>
          <li>Choroby krwi i zaburzenia krzepnięcia (małopłytkowość, hemofilia, trombocytopatie).</li>
          <li>Aktywne choroby autoimmunologiczne w fazie zaostrzenia (toczeń, twardzina, RZS).</li>
          <li>Aktywne infekcje skóry w miejscu zabiegu (bakteryjne, wirusowe, grzybicze, opryszczka).</li>
          <li>Sepsa, ciężkie infekcje ogólnoustrojowe, gorączka.</li>
          <li>Leczenie immunosupresyjne i biologiczne (bez zgody lekarza prowadzącego).</li>
          <li>Niestabilna choroba wieńcowa, świeży zawał, udar.</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Przeciwwskazania względne</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Leki przeciwzakrzepowe i przeciwpłytkowe (warfaryna, NOAC, ASA, klopidogrel).</li>
          <li>NLPZ i suplementy rozrzedzające krew (przyjmowane do 7 dni przed zabiegiem).</li>
          <li>Świeża opalenizna, oparzenie słoneczne, intensywna ekspozycja UV (do 2 tygodni przed).</li>
          <li>Niewyrównana cukrzyca i inne zaburzenia metaboliczne.</li>
          <li>Skłonność do bliznowców i blizn przerostowych.</li>
          <li>Izotretynoina (Roaccutane) w ciągu ostatnich 6 miesięcy.</li>
          <li>Implanty, wszczepy i wypełniacze w okolicy zabiegu.</li>
          <li>Nawracająca opryszczka — wskazana profilaktyka przeciwwirusowa.</li>
          <li>Niedokrwistość, niedobory żelaza, witaminy D, B12.</li>
          <li>Palenie tytoniu i nadużywanie alkoholu — osłabiają efekty regeneracyjne.</li>
        </ul>

        <h3 className="mt-5 font-display text-lg">Środki ostrożności</h3>
        <ul className="list-disc space-y-1.5 pl-5">
          <li><strong>Kwalifikacja medyczna</strong> — każdorazowo wywiad, ocena skóry i weryfikacja leków przyjmowanych przewlekle.</li>
          <li><strong>Sterylność procedury</strong> — pobranie krwi, wirowanie i aplikacja PRP wyłącznie w warunkach aseptycznych, jednorazowe zestawy.</li>
          <li><strong>Ochrona przeciwsłoneczna</strong> — SPF 50+ codziennie przez minimum 4 tygodnie po zabiegu; unikać solarium i intensywnego UV.</li>
          <li><strong>Brak retinoidów, kwasów i peelingów</strong> przez 7 dni przed i po zabiegu.</li>
          <li><strong>Brak sauny, basenu, intensywnego wysiłku</strong> przez 24–48 h po zabiegu (ryzyko infekcji i obrzęku).</li>
          <li><strong>Profilaktyka opryszczki</strong> — u osób z nawrotami rozważyć acyklowir 1–2 dni przed i 5 dni po zabiegu.</li>
          <li><strong>Odstęp od innych zabiegów</strong> — minimum 2 tygodnie od botoksu, wypełniaczy, peelingów chemicznych i laserów ablacyjnych.</li>
          <li><strong>Monitorowanie skóry</strong> — wszelkie objawy infekcji, utrzymujący się obrzęk lub ból powyżej 72 h wymagają konsultacji.</li>
          <li><strong>Realistyczne oczekiwania</strong> — efekty są kumulacyjne; pełen rezultat po serii 3–4 zabiegów.</li>
        </ul>

        <p className="mt-4 rounded-lg border border-border/60 bg-muted/30 px-4 py-3 text-sm text-muted-foreground">
          Ostateczna decyzja o kwalifikacji do zabiegu należy do osoby wykonującej terapię
          na podstawie indywidualnej oceny stanu zdrowia pacjenta.
        </p>
      </Section>

      <Section id="zrodla" title="Źródła i materiały">
        <a
          href={laddPdf.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/50"
        >
          <div className="min-w-0">
            <div className="font-medium text-foreground">Co zawiera płytka krwi w ziarnistościach</div>
            <div className="mt-1 text-xs text-muted-foreground">
              PDF — szczegółowe zestawienie zawartości ziarnistości α, gęstych i lizosomalnych.
            </div>
          </div>
          <span className="shrink-0 text-sm text-primary">Pobierz →</span>
        </a>
        <ul className="mt-4 space-y-2 text-sm">
          <li>
            <Link to="/plasma" className="text-primary hover:underline">
              Plasma Fusion — urządzenie i protokoły →
            </Link>
          </li>
          <li>
            <Link to="/wiedza" className="text-primary hover:underline">
              Wróć do bazy wiedzy →
            </Link>
          </li>
        </ul>
      </Section>
    </main>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mt-12 scroll-mt-20 space-y-3">
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="text-sm leading-relaxed text-foreground sm:text-base">{children}</div>
    </section>
  );
}
