import { createFileRoute, Link } from "@tanstack/react-router";
import ogImage from "@/assets/wiedza/skora-gruczoly-lojowe.jpg.asset.json";

const PATH = "/wiedza/prawdziwa-przyczyna-wiotkosci-skory";
const URL = `https://myskincode.dev${PATH}`;
const TITLE = "Prawdziwa przyczyna wiotkości skóry — okluzja, światło i filtry | Wiedza";
const DESC =
  "Dlaczego skóra wiotczeje pod barierami fizycznymi? Rola okluzji, braku UV i światła niebieskiego oraz paradoks filtrów mineralnych w rozwoju Malassezia.";

export const Route = createFileRoute("/wiedza/prawdziwa-przyczyna-wiotkosci-skory")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "article" },
      { property: "og:image", content: ogImage.url },
      { property: "og:locale", content: "pl_PL" },
      { property: "og:site_name", content: "myskincode.dev" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: ogImage.url },
      { name: "article:section", content: "Fotobiologia" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "Prawdziwa przyczyna wiotkości skóry",
          description: DESC,
          image: ogImage.url,
          inLanguage: "pl-PL",
          author: { "@type": "Organization", name: "Bujok Medical" },
          publisher: {
            "@type": "Organization",
            name: "Bujok Medical",
            logo: { "@type": "ImageObject", url: "https://myskincode.dev/favicon.ico" },
          },
          mainEntityOfPage: URL,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Strona główna", item: "https://myskincode.dev/" },
            { "@type": "ListItem", position: 2, name: "Wiedza", item: "https://myskincode.dev/wiedza" },
            { "@type": "ListItem", position: 3, name: "Prawdziwa przyczyna wiotkości skóry", item: URL },
          ],
        }),
      },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav aria-label="Ścieżka nawigacji" className="mb-6 text-xs text-muted-foreground">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/" className="hover:text-primary">Strona główna</Link>
          </li>
          <li aria-hidden="true" className="opacity-60">/</li>
          <li>
            <Link to="/wiedza" className="hover:text-primary">Wiedza</Link>
          </li>
          <li aria-hidden="true" className="opacity-60">/</li>
          <li aria-current="page" className="text-foreground">
            Prawdziwa przyczyna wiotkości skóry
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          Fotobiologia · Malassezia
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl">
          Prawdziwa przyczyna wiotkości skóry
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Z logicznego i fotobiologicznego punktu widzenia rozumowanie „brak światła =
          rozwój Malassezia” jest trafne, ale w ujęciu klinicznym to nie sam brak
          fotonów jest głównym promotorem drożdżaków — lecz zjawiska fizykochemiczne
          nierozerwalnie towarzyszące stosowaniu barier fizycznych.
        </p>
      </header>

      <Section title="Wstęp">
        <p>
          Odcięcie skóry od promieniowania słonecznego faktycznie pozbawia ją naturalnego
          mechanizmu hamującego rozwój <em>Malassezia</em>. Jednak w praktyce klinicznej
          to nie sam „brak światła" jest głównym czynnikiem promującym rozwój tych
          drożdżaków, lecz zjawiska fizykochemiczne, które nierozerwalnie towarzyszą
          stosowaniu barier fizycznych. Problem można podzielić na trzy powiązane
          mechanizmy.
        </p>
      </Section>

      <Section title="1. Utrata naturalnej fototoksyczności (brak ekspozycji na UV i światło niebieskie)">
        <p>
          Światło słoneczne — zwłaszcza jego niebieskie i ultrafioletowe widmo — wzbudza
          endogenne <strong>porfiryny</strong> w komórkach <em>Malassezia</em>, generując
          zabójczy dla nich <strong>stres oksydacyjny</strong>.
        </p>
        <p className="mt-3">
          Zastosowanie odzieży chroniącej przed UV, czapek czy grubych warstw filtrów
          całkowicie eliminuje ten środowiskowy czynnik hamujący. W miejscach
          osłoniętych (np. pod ścisłą odzieżą) grzyb nie jest narażony na
          fotouszkodzenia, co teoretycznie pozwala mu na swobodniejszą proliferację.
        </p>
      </Section>

      <Section title="2. Prawdziwy promotor infekcji: efekt okluzji">
        <p>
          Chociaż brak światła ułatwia <em>przetrwanie</em> patogenu, czynnikiem
          wyzwalającym gwałtowny wysyp zmian (np. <em>Malassezia folliculitis</em> —
          zapalenia mieszków włosowych) jest <strong>okluzja</strong>.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Bielizna i czapki:</strong> ciasno przylegająca odzież (szczególnie z
            materiałów syntetycznych) oraz nakrycia głowy zatrzymują ciepło i pot.
            Zwiększona temperatura i wilgotność naskórka stymulują pracę gruczołów
            łojowych. Tworzy się zamknięty, gorący i wilgotny mikroklimat z nadmiarem
            sebum — idealny inkubator dla lipofilnych grzybów.
          </li>
          <li>
            Zjawisko to potęguje <strong>tarcie</strong> (mechaniczne uszkadzanie bariery
            naskórkowej), co ułatwia patogenom wnikanie w ujścia mieszków włosowych.
          </li>
        </ul>
      </Section>

      <Section title="3. Paradoks filtrów mineralnych i ich podłoży (vehiculum)">
        <p>
          Kwestia filtrów fizycznych (mineralnych) jest najbardziej złożona i
          niejednoznaczna, ponieważ działają tu przeciwstawne siły.
        </p>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Bariera dla światła:</strong> cząsteczki tlenku cynku (ZnO) i
            dwutlenku tytanu (TiO₂) działają jak lustra/absorbery, fizycznie blokując
            dostęp fotonów do skóry (i bytujących na niej grzybów).
          </li>
          <li>
            <strong>Właściwości samego filtra (cynk):</strong> tlenek cynku wykazuje
            udowodnione działanie <em>sebostatyczne</em> (ogranicza wydzielanie łoju),
            łagodzące stan zapalny i łagodnie przeciwgrzybicze (jony cynku są
            powszechnie stosowane w preparatach przeciwłupieżowych i maściach na
            odparzenia). Sam aktywny składnik filtra mineralnego może więc działać na
            <em> Malassezia</em> hamująco.
          </li>
          <li>
            <strong>Problem leżący w podłożu kosmetyku:</strong> aby filtry mineralne
            mogły utrzymać się na skórze i nie pozostawiać białej, suchej maski, są
            zawieszane w gęstych, bogatych w lipidy bazach (emolientach, olejach,
            masłach). Jeśli to podłoże zawiera <strong>wolne kwasy tłuszczowe</strong>{" "}
            (np. kwas oleinowy), estry czy inne lipidy, które <em>Malassezia</em>{" "}
            potrafi metabolizować, to sam kosmetyk staje się bezpośrednią pożywką dla
            grzyba. Dodatkowo ciężka i tłusta formuła potęguje opisaną wyżej okluzję.
          </li>
        </ul>
      </Section>

      <Section title="Podsumowanie">
        <p>
          Samo odcięcie światła przez bariery stanowi „ulgę" dla grzybów{" "}
          <em>Malassezia</em>, ale nie wystarczy do wywołania stanu patologicznego.
          Rozwój drożdżaków i zaostrzenie zmian skórnych pod czapką, bielizną czy
          filtrem kremowym jest niemal zawsze wynikiem powstawania{" "}
          <strong>okluzyjnego, wilgotnego mikroklimatu</strong> oraz — w przypadku
          kosmetyków — ewentualnego dostarczenia grzybom zewnętrznej{" "}
          <strong>pożywki lipidowej</strong>.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <Link to="/wiedza/malassezia-chromofory" className="text-primary hover:underline">
            Malassezia — barwniki i fototerapia →
          </Link>
          <Link to="/wiedza/malassezia-lojotok-wlosy" className="text-primary hover:underline">
            Malassezia, łojotok i wypadanie włosów →
          </Link>
        </div>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12 space-y-3">
      <h2 className="font-display text-2xl">{title}</h2>
      <div className="text-sm leading-relaxed text-foreground sm:text-base">{children}</div>
    </section>
  );
}
