import { createFileRoute, Link } from "@tanstack/react-router";
import pdfAsset from "@/assets/ladd/malassezia-lojotok-wlosy.pdf.asset.json";
import skoraGruczoly from "@/assets/wiedza/skora-gruczoly-lojowe.jpg.asset.json";

export const Route = createFileRoute("/wiedza/malassezia-lojotok-wlosy")({
  head: () => ({
    meta: [
      { title: "Malassezia, łojotok i wypadanie włosów — laserowe terapie | Wiedza" },
      {
        name: "description",
        content:
          "Oś łojotok–Malassezia–wypadanie włosów: mechanizm mikrozapalenia, rola lipaz oraz miejsce lasera tulowego 1927 nm i LADD w terapii.",
      },
      { property: "og:title", content: "Malassezia, łojotok i włosy — laserowe terapie" },
      {
        property: "og:description",
        content: "Mikrozapalenie mieszka włosowego, geny lipazy i terapia laserem tulowym 1927 nm + LADD.",
      },
      { property: "og:image", content: skoraGruczoly.url },
      { property: "og:url", content: "https://myskincode.dev/wiedza/malassezia-lojotok-wlosy" },
      { property: "og:type", content: "article" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/wiedza/malassezia-lojotok-wlosy" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: "Malassezia, łojotok i włosy — laserowe terapie",
        description:
          "Oś łojotok–Malassezia–wypadanie włosów: mikrozapalenie, lipazy oraz laser tulowy 1927 nm i LADD.",
        image: skoraGruczoly.url,
        author: { "@type": "Organization", name: "Bujok Medical" },
        publisher: {
          "@type": "Organization",
          name: "Bujok Medical",
          logo: { "@type": "ImageObject", url: "https://myskincode.dev/favicon.ico" },
        },
        mainEntityOfPage: "https://myskincode.dev/wiedza/malassezia-lojotok-wlosy",
      }),
    }],
  }),
  component: MalasseziaPage,
});


type Toc = { id: string; label: string };

const TOC: Toc[] = [
  { id: "os", label: "Oś łojotok – Malassezia – wypadanie włosów" },
  { id: "srodowisko", label: "Środowisko" },
  { id: "metabolizm", label: "Metabolizm i bariera naskórkowa" },
  { id: "kaskada", label: "Kaskada zapalna" },
  { id: "mieszek", label: "Wpływ na mieszek włosowy" },
  { id: "geny-lipazy", label: "Rola genów lipazy" },
  { id: "tulowy", label: "Laser tulowy 1927 nm" },
  { id: "ladd", label: "LADD — Laser-Assisted Drug Delivery" },
  { id: "podsumowanie", label: "Podsumowanie kliniczne" },
  { id: "zrodla", label: "Źródła i materiały" },
];

function handleAnchorClick(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  history.replaceState(null, "", `#${id}`);
}

function MalasseziaPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/wiedza" className="hover:text-primary">← Wiedza</Link>
      </nav>

      <header className="mb-8">
        <span className="inline-block rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">
          Trychologia · Laser Tulowy
        </span>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl">
          Malassezia, łojotok i wypadanie włosów — laserowe terapie
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Mechanizm mikrozapalenia mieszka włosowego, rola lipaz grzyba oraz miejsce lasera
          tulowego 1927 nm i LADD w postępowaniu z opornym łojotokowym zapaleniem skóry głowy.
        </p>
      </header>



      <aside aria-label="Spis treści" className="mb-12 rounded-xl border border-border/60 bg-card p-5">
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

      <Section id="os" title="Oś łojotok – Malassezia – wypadanie włosów">
        <p>
          Zależność ta opiera się na <strong>błędnym kole mikrozapalenia</strong>{" "}
          (microinflammation) mieszka włosowego. Łojotok tworzy środowisko sprzyjające
          namnażaniu lipofilnych grzybów z rodzaju <em>Malassezia</em>, a ich metabolity
          podtrzymują stan zapalny wokół opuszki włosa.
        </p>
      </Section>

      <Section id="srodowisko" title="Środowisko">
        <p>
          Grzyby z rodzaju <em>Malassezia</em> (głównie <em>M. restricta</em> i{" "}
          <em>M. globosa</em>) są <strong>lipofilne</strong> i zależne od lipidów gospodarza,
          ponieważ w toku ewolucji utraciły geny syntazy kwasów tłuszczowych. Łojotok dostarcza
          im idealnego „paliwa".
        </p>
      </Section>

      <Section id="metabolizm" title="Metabolizm i bariera naskórkowa">
        <p>
          <em>Malassezia</em> posiada liczne geny kodujące <strong>enzymy lipolityczne</strong>{" "}
          (lipazy i fosfolipazy). Rozkłada trójglicerydy sebum, zużywając nasycone kwasy
          tłuszczowe.
        </p>
        <p className="mt-3">
          Na powierzchni skóry pozostają jednak <strong>nienasycone kwasy tłuszczowe</strong>{" "}
          (przede wszystkim <strong>kwas oleinowy</strong>), które są substancjami silnie
          drażniącymi. Penetrują warstwę rogową i destabilizują barierę lipidową naskórka.
        </p>
      </Section>

      <Section id="kaskada" title="Kaskada zapalna">
        <p>
          Uszkodzenie bariery oraz obecność metabolitów grzyba stymulują keratynocyty do
          produkcji cytokin prozapalnych — głównie <strong>IL-1α, IL-6 i IL-8</strong>.
          W mieszku włosowym i wokół niego rozwija się przewlekły, niskostopniowy naciek
          zapalny oraz stres oksydacyjny.
        </p>
      </Section>

      <Section id="mieszek" title="Wpływ na mieszek włosowy">
        <p>
          Mikrozapalenie wokół opuszki bezpośrednio zaburza cykl włosa:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>skraca fazę <strong>anagenu</strong> (wzrostu),</li>
          <li>przyspiesza przejście w <strong>katagen</strong> i <strong>telogen</strong>,</li>
          <li>
            efekt kliniczny: <strong>telogenowe wypadanie włosów</strong> lub zaostrzenie
            przebiegu łysienia androgenowego (AGA).
          </li>
        </ul>
      </Section>

      <Section id="geny-lipazy" title="Rola genów lipazy">
        <p>
          Odkrycie genów lipaz i fosfolipaz w genomie <em>Malassezia</em> (np.{" "}
          <strong>LIP1</strong>) było kluczowe dla zrozumienia jej patogenności. Sam gen nie
          „tłumaczy" obecności grzyba — jest ewolucyjnym przystosowaniem dającym mu przewagę
          konkurencyjną w mikrobiomie skóry łojotokowej.
        </p>
        <p className="mt-3">
          Mechanizm jest <strong>samonapędzający</strong>: im więcej substratu (sebum), tym
          intensywniejsza ekspresja lipaz → więcej wolnych kwasów tłuszczowych → silniejszy
          stan zapalny → dalsze uszkodzenie bariery i mieszka włosowego.
        </p>
      </Section>

      <Section id="tulowy" title="Laser tulowy 1927 nm">
        <p className="rounded-lg border border-border/60 bg-muted/30 px-4 py-3">
          <strong>Sprostowanie fizyczne:</strong> grzyby z rodzaju <em>Malassezia</em>{" "}
          <strong>nie wykazują</strong> specyficznej, wybiórczej wrażliwości na światło lasera
          tulowego 1927 nm.
        </p>

        <h3 className="mt-5 font-display text-lg">Chromofor</h3>
        <p className="mt-2">
          Głównym chromoforem dla 1927 nm jest <strong>woda</strong>. Laser działa na zasadzie{" "}
          <strong>nieablacyjnej fototermolizy frakcyjnej</strong> i nie posiada bezpośrednich
          właściwości grzybobójczych — w przeciwieństwie do np. światła niebieskiego 415 nm
          działającego na porfiryny <em>C. acnes</em>.
        </p>

        <h3 className="mt-5 font-display text-lg">Działanie pośrednie</h3>
        <p className="mt-2">
          Laser tulowy znacząco pomaga w opornym łojotokowym zapaleniu skóry głowy{" "}
          <strong>pośrednio</strong> — poprzez <strong>remodeling naskórka</strong>,
          normalizację procesów <strong>keratynizacji</strong> oraz poprawę{" "}
          <strong>mikrokrążenia</strong>.
        </p>
      </Section>

      <Section id="ladd" title="LADD — Laser-Assisted Drug Delivery">
        <p>
          Największą wartością lasera 1927 nm w tym kontekście jest tworzenie{" "}
          <strong>mikrokanałów</strong> w naskórku, które dramatycznie zwiększają penetrację
          stosowanych miejscowo preparatów:
        </p>
        <ul className="mt-3 list-disc space-y-1.5 pl-5">
          <li>leków <strong>przeciwgrzybiczych</strong> (azole, cyklopiroks),</li>
          <li>leków <strong>przeciwzapalnych</strong>,</li>
          <li>
            substancji <strong>stymulujących wzrost włosa</strong> (np. minoksydyl),
          </li>
          <li>autologicznego <strong>PRP</strong> i peptydów trychologicznych.</li>
        </ul>
        <p className="mt-3">
          Połączenie LADD z terapią farmakologiczną <strong>potęguje efektywność leczenia</strong>{" "}
          i pozwala obniżyć dawki miejscowe.
        </p>
        <div className="mt-4 text-sm">
          <Link to="/wiedza/ladd-prp" className="text-primary hover:underline">
            Zobacz: LADD-PRP — terapia osoczem bogatopłytkowym →
          </Link>
        </div>
      </Section>

      <Section id="podsumowanie" title="Podsumowanie kliniczne">
        <ul className="list-disc space-y-1.5 pl-5">
          <li>Łojotokowe zapalenie skóry głowy to choroba <strong>mikrobiomu i bariery</strong>, nie tylko grzybicza.</li>
          <li>Skuteczna terapia łączy <strong>kontrolę sebum</strong>, <strong>redukcję Malassezia</strong> i <strong>wyciszenie zapalenia</strong>.</li>
          <li>Laser tulowy 1927 nm działa <strong>pośrednio</strong> — przez remodeling i LADD, a nie bezpośrednio grzybobójczo.</li>
          <li>Wczesna interwencja chroni mieszki włosowe przed przewlekłą miniaturyzacją.</li>
        </ul>
      </Section>

      <Section id="zrodla" title="Źródła i materiały">
        <a
          href={pdfAsset.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-4 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/50"
        >
          <div className="min-w-0">
            <div className="font-medium text-foreground">Malassezia, łojotok i włosy — laserowe terapie</div>
            <div className="mt-1 text-xs text-muted-foreground">PDF — opracowanie źródłowe</div>
          </div>
          <span className="shrink-0 text-sm text-primary">Pobierz →</span>
        </a>
        <ul className="mt-4 space-y-2 text-sm">
          <li>
            <Link to="/tulowy" className="text-primary hover:underline">
              Tułowy 1550/1927 nm — urządzenie i protokoły →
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
