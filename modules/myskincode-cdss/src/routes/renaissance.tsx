import { createFileRoute, Link } from "@tanstack/react-router";
import art02 from "@/assets/renaissance/art-02.png?w=1200&format=avif;webp;png&as=picture";
import art03 from "@/assets/renaissance/art-03.png?w=1200&format=avif;webp;png&as=picture";
import art05 from "@/assets/renaissance/art-05.png?w=1200&format=avif;webp;png&as=picture";
import art06 from "@/assets/renaissance/art-06.png?w=1200&format=avif;webp;png&as=picture";
import art14 from "@/assets/renaissance/art-14.png?w=1200&format=avif;webp;png&as=picture";
import art16 from "@/assets/renaissance/art-16.png?w=1200&format=avif;webp;png&as=picture";
import art17 from "@/assets/renaissance/art-17.png?w=1200&format=avif;webp;png&as=picture";
import art35 from "@/assets/renaissance/art-35.png?w=1600&format=avif;webp;png&as=picture";
import art42 from "@/assets/renaissance/art-42.png?w=1200&format=avif;webp;png&as=picture";
import { Picture, type PictureSource } from "@/components/Picture";

export const Route = createFileRoute("/renaissance")({
 head: () => ({
    meta: [
      { title: "Renaissance by lek. Jan Bujok — Body Longevity" },
      {
        name: "description",
        content:
          "Autorski protokół Renaissance Signature Sequence — multi-technologiczne sekwencje Body Longevity komponowane osobiście przez lek. Jana Bujok.",
      },
      { property: "og:title", content: "Renaissance by lek. Jan Bujok" },
      {
        property: "og:description",
        content:
          "Powrót do złotej ery piękna. Harmonia proporcji, naturalna witalność, ponadczasowa elegancja.",
      },
      { property: "og:image", content: art35.img.src },
      { property: "og:url", content: "https://myskincode.dev/renaissance" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://myskincode.dev/renaissance" }],

    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Service",
        name: "Renaissance Signature Sequence",
        serviceType: "Body Longevity treatment protocol",
        description:
          "Autorski, multi-technologiczny protokół Body Longevity komponowany osobiście przez lek. Jana Bujok.",
        provider: { "@type": "Organization", name: "Bujok Medical", url: "https://myskincode.dev" },
        image: art35.img.src,
        url: "https://myskincode.dev/renaissance",
      }),
    }],
  }),
  component: RenaissancePage,
});

function ArtPlate({
  src,
  alt,
  className = "",
  loading = "lazy",
  fetchPriority,
  sizes,
}: {
  src: PictureSource;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
  sizes?: string;
}) {
  return (
    <figure
      className={`overflow-hidden rounded-sm ${className}`}
      style={{ backgroundColor: "#d8cfbe" }}
    >
      <Picture
        source={src}
        alt={alt}
        className="block h-full w-full object-cover"
        loading={loading}
        fetchPriority={fetchPriority}
        sizes={sizes ?? "(min-width: 1024px) 50vw, 100vw"}
      />
    </figure>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[10px] uppercase tracking-[0.45em] text-primary">
      {children}
    </span>
  );
}

function RenaissancePage() {
  return (
    <main className="relative">
      {/* HERO */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-10 pb-16 sm:gap-12 sm:px-6 sm:pt-16 sm:pb-24 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-7">
          <SectionLabel>Renaissance · by lek. Jan Bujok</SectionLabel>
          <h1 className="mt-5 font-display text-4xl font-light leading-[1.05] sm:mt-6 sm:text-5xl md:text-7xl">
            Piękno nie potrzebuje hałasu.
            <br />
            <span className="gold-gradient italic">Potrzebuje zrozumienia.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-8 md:text-lg">
            Spójrz na czystą linię obojczyka, na cień pod dolną wargą, na układ
            rzęs. Każdy gest tej pracowni jest decyzją chirurga, który tysiące
            godzin spędził badając strukturę ludzkiego ciała.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="#sygnatury"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Sygnatury Body Longevity
            </a>
            <a
              href="#konsultacja"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-primary/40 px-6 py-3 text-sm text-foreground transition hover:bg-primary/10"
            >
              Konsultacja autorska
            </a>
          </div>
        </div>
        <div className="md:col-span-5">
          <ArtPlate src={art35} alt="Sylwetka kobieca z chustą" className="aspect-[3/4]" loading="eager" fetchPriority="high" sizes="(min-width: 768px) 42vw, 100vw" />
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:gap-12 sm:px-6 sm:py-20 md:grid-cols-12 md:py-28">
          <div className="md:col-span-4 md:sticky md:top-28 md:self-start">
            <SectionLabel>Manifest</SectionLabel>
            <h2 className="mt-5 font-display text-2xl font-light leading-tight sm:mt-6 sm:text-3xl md:text-4xl">
              Jako chirurg i człowiek, który <em className="gold-gradient not-italic">kocha tworzyć</em>.
            </h2>
            <ArtPlate src={art42} alt="Linia obojczyka" className="mt-8 aspect-square sm:mt-10" />
          </div>
          <div className="space-y-6 text-base leading-relaxed text-foreground/85 sm:space-y-7 md:col-span-7 md:col-start-6 md:text-[17px]">
            <p>
              Spędziłem tysiące godzin badając strukturę ludzkiego ciała. Wiem,
              jak reaguje tkanka, jak starzeje się skóra i jak światło potrafi
              zmienić odbiór całej twarzy. Moja pracownia powstała po to, by
              tę wiedzę zamienić w bezpieczną rzeczywistość.
            </p>
            <p>
              Nie znajdziesz tu taśmowej pracy. Każdy protokół zabiegowy
              traktuję jak unikalny projekt — skrojony pod Twoją anatomię, Twoje
              emocje i Twój styl życia. Lasery i zaawansowana technologia,
              którymi dysponuję, dają mi absolutną kontrolę nad procesem, ale
              to ludzkie oko i bezpieczna ręka chirurga decydują o ostatecznym
              efekcie.
            </p>
            <p>
              Tworzę to miejsce jako przestrzeń absolutnego zaufania i
              dyskrecji. Przychodzisz do pracowni, w której technologia służy
              naturze, a medycyna staje się sztuką proporcji.
            </p>
            <p className="border-l-2 border-primary/60 pl-4 font-display text-lg italic text-foreground/95 sm:pl-6 sm:text-xl md:text-2xl">
              Jestem twórcą « Renaissance Signature Sequence » — autorskiego
              protokołu, w którym każda technologia jest dobierana jak nuta w
              kompozycji, a nie jak produkt z katalogu.
            </p>
            <p className="text-xs uppercase tracking-[0.3em] text-primary sm:text-sm">
              — lek. Jan Bujok
            </p>
          </div>
        </div>
      </section>

      {/* RENAISSANCE PROTOCOL */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">
        <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5 md:order-2">
            <SectionLabel>Renaissance Signature Sequence</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-light leading-tight sm:mt-6 sm:text-4xl md:text-5xl">
              Powrót do <span className="gold-gradient italic">złotej ery</span>{" "}
              piękna.
            </h2>
            <p className="mt-5 text-sm text-foreground/80 sm:mt-6 sm:text-base">
              Autorska narracja lek. Jana Bujok — protokół « Renaissance » łączy
              rzadkie, precyzyjnie zestrojone kombinacje technologii w
              sekwencjach niedostępnych w standardowych ścieżkach zabiegowych.
              Każdy plan jest komponowany osobiście przez lekarza dla osób,
              których oczekiwania wykraczają poza schemat.
            </p>
            <p className="mt-3 text-sm text-foreground/80 sm:mt-4 sm:text-base">
              Projekt « Body Longevity » to powrót do Renesansu: harmonia
              proporcji, naturalna witalność i ponadczasowa elegancja.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:col-span-7 md:order-1">
            <ArtPlate src={art17} alt="Twarz w spokoju" className="aspect-square" />
            <ArtPlate src={art14} alt="Linia ust i szyi" className="aspect-square translate-y-4 sm:translate-y-8" />
            <ArtPlate src={art06} alt="Skrzyżowane ramiona" className="aspect-square -translate-y-2 sm:-translate-y-4" />
            <ArtPlate src={art02} alt="Sylwetka z dłonią" className="aspect-square translate-y-2 sm:translate-y-4" />
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section className="border-y border-border/60 bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <SectionLabel>Fundamenty</SectionLabel>
          <h2 className="mt-5 max-w-3xl font-display text-2xl font-light leading-tight sm:mt-6 sm:text-3xl md:text-4xl">
            U podstaw « Renaissance » leży profesjonalizm, bezpieczeństwo i
            transparentność.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:gap-10 md:grid-cols-3">
            {[
              {
                t: "Profesjonalizm",
                d: "Wiedza poparta latami praktyki klinicznej, świadoma kwalifikacja i pełna transparentność każdego etapu protokołu.",
                art: art05,
              },
              {
                t: "Bezpieczeństwo",
                d: "Certyfikowane urządzenia medyczne, parametry dobierane indywidualnie do fototypu i kondycji tkanek.",
                art: art16,
              },
              {
                t: "Opieka",
                d: "Stała opieka lekarska, dzięki której możesz w spokoju powierzyć nam swoją sygnaturę Body Longevity.",
                art: art03,
              },
            ].map((p) => (
              <article key={p.t} className="group">
                <ArtPlate src={p.art} alt={p.t} className="aspect-[4/5]" />
                <h3 className="mt-5 font-display text-xl gold-gradient sm:mt-6 sm:text-2xl">{p.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:mt-3">
                  {p.d}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURES */}
      <section id="sygnatury" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 md:py-32">
        <div className="flex flex-col gap-5 sm:gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel>Sygnatury</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-light leading-tight sm:mt-6 sm:text-4xl md:text-5xl">
              Sygnatury <span className="italic gold-gradient">Body Longevity</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Multi-technologiczne sekwencje komponowane jak partytura. Poniżej
            wybrane kierunki autorskie — pełny plan powstaje na konsultacji.
          </p>
        </div>

        <div className="mt-10 space-y-px overflow-hidden rounded-lg border border-border/60 sm:mt-14">
          {[
            {
              n: "I",
              t: "Renaissance Signature Sequence",
              d: "Flagowa kompozycja multi-technologiczna — rytuał spinający diagnostykę, laser i regenerację w jeden ciąg.",
            },
            {
              n: "II",
              t: "Body Longevity · Architektura sylwetki",
              d: "Sekwencja skupiona na proporcjach ciała, jakości skóry i napięciu konturów.",
            },
            {
              n: "III",
              t: "Lumen · Twarz i dekolt",
              d: "Praca nad światłem skóry, koloryt, mikrokrążenie, sygnatura obojczyka.",
            },
            {
              n: "IV",
              t: "MySkinCode · Diagnostyka osobista",
              d: "Autorskie narzędzie spinające historię skóry, fototyp i wskazania w jeden, spójny zapis.",
            },
          ].map((row) => (
            <div
              key={row.n}
              className="grid grid-cols-12 items-start gap-3 bg-card/40 px-4 py-5 transition hover:bg-card/70 sm:items-center sm:gap-6 sm:px-6 sm:py-7 md:px-10"
            >
              <div className="col-span-2 font-display text-2xl text-primary sm:text-3xl md:col-span-1 md:text-4xl">
                {row.n}
              </div>
              <div className="col-span-10 md:col-span-7">
                <h3 className="font-display text-base sm:text-xl md:text-2xl">{row.t}</h3>
              </div>
              <p className="col-span-12 text-sm text-muted-foreground md:col-span-4">
                {row.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CONSULTATION CTA */}
      <section id="konsultacja" className="border-t border-border/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:gap-12 sm:px-6 sm:py-24 md:grid-cols-12 md:items-center md:py-32">
          <div className="md:col-span-5">
            <ArtPlate src={art16} alt="Linia nogi" className="aspect-[3/4]" />
          </div>
          <div className="md:col-span-7">
            <SectionLabel>Konsultacja autorska</SectionLabel>
            <h2 className="mt-5 font-display text-3xl font-light leading-tight sm:mt-6 sm:text-4xl md:text-5xl">
              Powierz nam swoją <span className="gold-gradient italic">sygnaturę</span>.
            </h2>
            <p className="mt-5 max-w-xl text-sm text-foreground/80 sm:mt-6 sm:text-base">
              Konsultacja prowadzona osobiście przez lek. Jana Bujok. Każdy plan
              powstaje od zera — w oparciu o Twoją anatomię, oczekiwania i tryb
              życia. « MySkinCode » to jedno z wielu narzędzi, które zbudowałem,
              by ta opieka była spójna, bezpieczna i osobista od pierwszego
              dotknięcia.
            </p>
            <div className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:items-center">
              <Link
                to="/cl300"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                Podpowiedzi CL300
              </Link>
              <span className="text-center text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:text-left sm:text-xs">
                « Renaissance by lek. Jan Bujok »
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
