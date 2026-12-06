import { createFileRoute } from "@tanstack/react-router";
import bujokAsset from "@/assets/tworca/bujok.avif.asset.json";
import { SITE_URL, canonicalUrl, seoMeta } from "@/lib/seo";
import { CLINIC_ADDRESS_JSONLD, CLINIC_NAP } from "@/lib/nap";

const _seo = seoMeta("/tworca", "website");
const TWORCA_URL = canonicalUrl("/tworca");

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jan Bujok",
  jobTitle: "Specjalista chirurgii ogólnej, innowator MedTech",
  description:
    "Jan Bujok — specjalista chirurgii ogólnej z 15-letnim doświadczeniem klinicznym, jedyny twórca i architekt systemu MySkinCode (autorska platforma B2B SaaS dla zaawansowanych klinik).",
  image: bujokAsset.url,
  url: TWORCA_URL,
  knowsAbout: [
    "Chirurgia ogólna",
    "MedTech",
    "Diagnostyka skóry",
    "MSC-MATRIX V2",
    "Sztuczna inteligencja w medycynie",
    "Computer Vision",
    "SaaS B2B",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Bujok Medical",
    url: SITE_URL,
    address: CLINIC_ADDRESS_JSONLD,
  },
  workLocation: {
    "@type": "Place",
    name: CLINIC_NAP.clinicName,
    address: CLINIC_ADDRESS_JSONLD,
  },
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: TWORCA_URL,
  name: "Twórca Projektu — Jan Bujok | MySkinCode",
  description:
    "Profil twórcy systemu MySkinCode — Jana Bujoka, architekta autorskiej platformy MedTech opartej o MSC-MATRIX V2.",
  mainEntity: { "@id": `${TWORCA_URL}#person` },
  about: { ...personJsonLd, "@id": `${TWORCA_URL}#person` },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Strona główna", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Twórca Projektu", item: TWORCA_URL },
  ],
};

const faqItems = [
  {
    q: "Kto jest twórcą systemu MySkinCode?",
    a: "Jedynym twórcą i architektem MySkinCode jest Jan Bujok — specjalista chirurgii ogólnej z 15-letnim doświadczeniem klinicznym, który samodzielnie zaprojektował i wdrożył platformę B2B SaaS dla zaawansowanych klinik MedTech.",
  },
  {
    q: "Czym jest MSC-MATRIX V2?",
    a: "MSC-MATRIX V2 to autorski, 9-stopniowy system kodowania klinicznych fenotypów skóry. Obejmuje 9 fenotypów (m.in. SEB, VAS, CIC, REM), 4 stopnie nasilenia (G0–G3) oraz notację multi-fenotypową (np. MSC-SEB-G2/VAS-G1) dla pacjentów z nakładającymi się problemami.",
  },
  {
    q: "Do kogo skierowany jest MySkinCode?",
    a: "MySkinCode to profesjonalne narzędzie B2B przeznaczone dla zaawansowanych klinik wyposażonych w urządzenia hi-tech (laser, plazma, radiofrekwencja), a nie aplikacja konsumencka.",
  },
  {
    q: "Jakie technologie AI wykorzystuje MySkinCode?",
    a: "System korzysta z multi-provider routingu LLM (OpenAI, Gemini, Anthropic, Vertex/GCP), integracji MediaPipe Face Landmarker, Computer Vision do detekcji artefaktów (Cosmetics Detection), standaryzacji barwnej (CCT w Kelvinach) oraz modułu Voice Coaching.",
  },
  {
    q: "Jak MySkinCode zapewnia obiektywność oceny skóry?",
    a: "Platforma zamyka 8 zidentyfikowanych luk diagnostycznych poprzez rygorystyczne pozycjonowanie twarzy (yaw/pitch/roll), weryfikację makijażu i kremów, standaryzację światła oraz Audit Log gwarantujący powtarzalność wyników niezależnie od warunków domowych pacjenta.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: it.a },
  })),
};

export const Route = createFileRoute("/tworca")({
  head: () => ({
    meta: [
      { title: "Twórca Projektu — Jan Bujok | MySkinCode" },
      {
        name: "description",
        content:
          "Jan Bujok — innowator MedTech i architekt systemu MySkinCode. Autorski ekosystem SaaS dla zaawansowanych klinik z silnikami AI i MSC-MATRIX V2.",
      },
      { property: "og:title", content: "Twórca Projektu — Jan Bujok | MySkinCode" },
      {
        property: "og:description",
        content:
          "Jan Bujok — innowator MedTech i architekt systemu MySkinCode. Autorski ekosystem SaaS dla zaawansowanych klinik.",
      },
      { property: "og:image", content: bujokAsset.url },
      { name: "twitter:image", content: bujokAsset.url },
      ..._seo.meta,
    ],
    links: _seo.links,
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(personJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(profilePageJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd) },
    ],
  }),
  component: TworcaPage,
});

function TworcaPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* HERO */}
      <section className="grid gap-8 py-12 sm:py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-12 md:py-24">
        <div className="order-1 md:order-1">
          <div className="overflow-hidden rounded-2xl gold-border bg-card">
            <img
              src={bujokAsset.url}
              alt="Jan Bujok — innowator MedTech i architekt MySkinCode"
              className="h-full w-full object-cover"
              width={1024}
              height={1280}
              fetchPriority="high" loading="lazy" decoding="async"
            />
          </div>
        </div>
        <div className="order-2 md:order-2 flex flex-col justify-center gap-5">
          <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Twórca projektu</p>
          <h1 className="font-display text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
            Jan Bujok – Innowator MedTech i Architekt Systemu MySkinCode
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Jako specjalista chirurgii ogólnej z 15-letnim doświadczeniem klinicznym, od lat
            obserwuję lukę pomiędzy precyzją medyczną a dostępnymi na rynku narzędziami
            diagnostycznymi. Dlatego postanowiłem całkowicie przejąć kontrolę nad procesem oceny
            stanu skóry pacjenta, projektując i wdrażając od podstaw platformę MySkinCode.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Jest to autorski, w pełni niezależny ekosystem MedTech (SaaS), wykorzystujący
            zaawansowane silniki sztucznej inteligencji (AI) do budowania rygorystycznych,
            spersonalizowanych protokołów zabiegowych. Moim celem nie było stworzenie kolejnej
            aplikacji konsumenckiej, lecz profesjonalnego narzędzia B2B, przeznaczonego dla
            zaawansowanych klinik wyposażonych w urządzenia hi-tech.
          </p>
        </div>
      </section>

      {/* MSC-MATRIX */}
      <section className="border-t border-border/60 py-12 sm:py-16">
        <h2 className="font-display text-2xl font-light sm:text-3xl">
          Fundament Innowacji: System MSC-MATRIX V2
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Sercem mojego projektu jest <strong className="text-foreground">MSC-MATRIX V2</strong> –
          autorski, 9-stopniowy system kodowania klinicznych fenotypów skóry. To rozwiązanie, które
          opracowałem, pozwala na precyzyjne mapowanie stanu tkanki w trójwymiarowym modelu oceny
          (pacjentka / profesjonalista / administrator).
        </p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary">9 Fenotypów</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Od skóry łojotokowej (SEB), przez naczyniową (VAS), aż po bliznowatą (CIC) i w pełni
              przebudowaną (REM).
            </p>
          </li>
          <li className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary">4 Stopnie</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Od fizjologicznej równowagi (G0) do głębokich defektów strukturalnych (G3).
            </p>
          </li>
          <li className="rounded-xl border border-border/60 bg-card p-5">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Multi-Fenotyp</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Notacja typu <code>MSC-SEB-G2/VAS-G1</code> precyzyjnie kategoryzuje pacjentów z
              nakładającymi się problemami.
            </p>
          </li>
        </ul>
      </section>

      {/* EKOSYSTEM */}
      <section className="border-t border-border/60 py-12 sm:py-16">
        <h2 className="font-display text-2xl font-light sm:text-3xl">
          Autorski Ekosystem Diagnostyczny – Zamknięcie Luk Systemowych
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          W cyfrowej analizie dermatologicznej największym zagrożeniem jest fałszywy odczyt.
          Przejąłem całkowitą odpowiedzialność za kalibrację optyczną i standaryzację obrazu,
          projektując rozwiązania niwelujące błędy poznawcze maszyn. Mój system pomyślnie zamyka
          wszystkie 8 zidentyfikowanych przeze mnie kluczowych luk diagnostycznych:
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[
            {
              t: "Integracja MediaPipe Face Landmarker",
              d: "Rygorystyczne pozycjonowanie twarzy (yaw/pitch/roll) i precyzyjne odległości, eliminując zniekształcenia perspektywy.",
            },
            {
              t: "Detekcja Artefaktów (Cosmetics Detection)",
              d: "Zaawansowana analiza widma (Computer Vision) weryfikuje obecność makijażu lub świeżych kremów, które mogłyby sfałszować wyniki.",
            },
            {
              t: "Standaryzacja Barwna (CCT w Kelvinach)",
              d: "Algorytmy zintegrowane z Audit Log gwarantują obiektywny odczyt niezależnie od światła domowego pacjenta.",
            },
            {
              t: "Multi-Provider LLM Routing",
              d: "Infrastruktura 6 dostawców AI (OpenAI, Gemini, Anthropic, Vertex/GCP…), niezawodność i zgodność RODO.",
            },
            {
              t: "Voice Coaching Integration",
              d: "Moduł głosowy prowadzi pacjentkę przez kalibrację obrazu, minimalizując błąd ludzki już na etapie pierwszego kontaktu.",
            },
          ].map((it) => (
            <div key={it.t} className="rounded-xl border border-border/60 bg-card p-5">
              <h3 className="text-sm font-medium text-foreground">{it.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAZA 2 */}
      <section className="border-t border-border/60 py-12 sm:py-16">
        <h2 className="font-display text-2xl font-light sm:text-3xl">
          Wizja i Kierunek Rozwoju (Faza 2: Historia Pacjentki)
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Moja praca nad MySkinCode nieustannie postępuje. Obecnie skupiam się na wdrożeniu
          natywnej warstwy interfejsu (UI), która wizualizuje historię pacjentki z niespotykaną
          dotąd precyzją.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Opracowany przeze mnie algorytm śledzenia delty zmian klinicznych pomiędzy wizytami
          (Patient History Phase 1) jest już w pełni funkcjonalny na poziomie backendu. Najbliższe
          tygodnie to wdrożenie zaawansowanych osi czasu (Timeline), umożliwiających
          profesjonalistom porównywanie zdjęć side-by-side z idealnym wyrównaniem geometrycznym
          twarzy (alignment) oraz generowanie trendów i raportów PDF dla pacjenta.
        </p>
      </section>

      {/* FAQ */}
      <section className="border-t border-border/60 py-12 sm:py-16">
        <h2 className="font-display text-2xl font-light sm:text-3xl">Najczęstsze pytania</h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          Odpowiedzi na pytania dotyczące mojej roli jako twórcy, technologii i przeznaczenia
          systemu MySkinCode.
        </p>
        <dl className="mt-6 divide-y divide-border/60 rounded-xl border border-border/60 bg-card">
          {faqItems.map((it) => (
            <details key={it.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-start justify-between gap-4 text-sm font-medium text-foreground sm:text-base">
                <dt>{it.q}</dt>
                <span
                  aria-hidden="true"
                  className="mt-1 text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {it.a}
              </dd>
            </details>
          ))}
        </dl>
      </section>


      <section className="border-t border-border/60 py-12 sm:py-16">
        <blockquote className="max-w-3xl border-l-2 border-primary pl-6 text-sm italic leading-relaxed text-foreground sm:text-base">
          Jako jedyny twórca i architekt tego rozwiązania, gwarantuję, że MySkinCode to system,
          który wyznaczy nowe standardy w ocenie skuteczności zabiegów laserowych, plazmowych i
          radiofrekwencji, stawiając ostateczną granicę między medycyną opartą na faktach a
          standardową kosmetyką.
        </blockquote>
        <p className="mt-6 text-xs uppercase tracking-[0.3em] text-primary">— Jan Bujok</p>
      </section>
    </main>
  );
}
