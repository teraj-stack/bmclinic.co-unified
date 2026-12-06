import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ImageLightbox } from "@/components/ImageLightbox";
import hifuHero from "@/assets/hifu/hifu-hero.png.asset.json";
import hifuHeroAvif from "@/assets/hifu/hifu-hero.png.avif.asset.json";
import hifuHeroWebp from "@/assets/hifu/hifu-hero.png.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import hifuOrbital from "@/assets/hifu/hifu-orbital-area.png.asset.json";
import hifuFace7 from "@/assets/hifu/hifu-face-7.png.asset.json";
import hifuFace6 from "@/assets/hifu/hifu-face-6.png.asset.json";
import hifuFace1 from "@/assets/hifu/hifu-face-1.png.asset.json";
import hifuFaceNerves from "@/assets/hifu/hifu-face-nerves.png.asset.json";
import hifuFaceAvoid from "@/assets/hifu/hifu-face-areas-avoid.png.asset.json";
import hifuNeck from "@/assets/hifu/hifu-neck.png.asset.json";
import hifuNeck2 from "@/assets/hifu/hifu-neck-2.png.asset.json";
import hifuNeck3 from "@/assets/hifu/hifu-neck-3.png.asset.json";
import hifuBody13 from "@/assets/hifu/hifu-body-13.png.asset.json";
import hifuBody16 from "@/assets/hifu/hifu-body-16.png.asset.json";
import hifuBody17 from "@/assets/hifu/hifu-body-17.png.asset.json";
import hifuBody14 from "@/assets/hifu/hifu-body-14.png.asset.json";
import hifuVaginalMechanism from "@/assets/hifu/hifu-vaginal-mechanism.png.asset.json";
import hifuBody19 from "@/assets/hifu/hifu-body-19.png.asset.json";
import hifuBody20 from "@/assets/hifu/hifu-body-20.png.asset.json";
import hifuBody22 from "@/assets/hifu/hifu-body-22.png.asset.json";
import hifuBody24 from "@/assets/hifu/hifu-body-24.png.asset.json";
import hifuBody25 from "@/assets/hifu/hifu-body-25.png.asset.json";
import hifuBody25b from "@/assets/hifu/hifu-body-25b.png.asset.json";
import hifuBodyButtocksPattern from "@/assets/hifu/hifu-body-buttocks-pattern.png.asset.json";

const HIFU_PROTOCOL_IMAGES: { src: { url: string }; alt: string; caption: string }[] = [
  { src: hifuFace7, alt: "Mapa stref zabiegowych HIFU na twarzy i szyi", caption: "Mapa stref zabiegowych — twarz i szyja" },
  { src: hifuFace6, alt: "Strefy zabiegu HIFU z zaznaczonymi nerwami twarzowymi", caption: "Schemat kartridży i przebiegu nerwów" },
  { src: hifuOrbital, alt: "Protokół HIFU okolicy oczodołu", caption: "Górna trzecia — okolica oczodołu (kroki 1–5)" },
  { src: hifuFaceNerves, alt: "Przebieg gałęzi skroniowych i żuchwowych nerwu twarzowego", caption: "Gałęzie skroniowe i żuchwowe n. VII" },
  { src: hifuFaceAvoid, alt: "Strefy „taboo\" — obszary do bezwzględnego omijania", caption: "Strefy „taboo” — kości, nerwy, tarczyca" },
  { src: hifuFace1, alt: "Kierunki liftingu HIFU na twarzy i szyi", caption: "Wektory liftingu owalu twarzy" },
  { src: hifuNeck, alt: "Schemat zabiegu HIFU szyi z oznaczeniem stref omijanych", caption: "Szyja — strefy boczne 25/25/25" },
  { src: hifuNeck2, alt: "Protokół HIFU podbródka i linii żuchwy", caption: "Podbródek i linia żuchwy (kroki 2–5)" },
  { src: hifuNeck3, alt: "Protokół HIFU szyi krok po kroku z zaznaczonymi strefami zakazanymi", caption: "Szyja krok po kroku — strefy zakazane" },
];

type HifuBodyImage = {
  src: { url: string };
  alt: string;
  caption: string;
  label: string;
  description: string;
};

const HIFU_BODY_IMAGES: HifuBodyImage[] = [
  {
    src: hifuBody16,
    label: "Strefy ciała",
    caption: "Strefy ciała — przegląd",
    alt: "Mapa stref ciała kwalifikujących się do HIFU — brzuch, boczki, pośladki, uda, ramiona, dekolt",
    description:
      "Pełna mapa stref ciała kwalifikujących się do HIFU-lipo i liftingu z oznaczeniem grup wskazań (redukcja tkanki tłuszczowej vs. lifting skóry).",
  },
  {
    src: hifuBody13,
    label: "Strefy „taboo”",
    caption: "Strefy „taboo” ciała — nerwy i kolce biodrowe",
    alt: "Schemat stref zakazanych HIFU na ciele — przebieg nerwu kulszowego, nerwu kubitalnego oraz kolce biodrowe",
    description:
      "Strefy bezwzględnie omijane podczas zabiegu HIFU: przebieg nerwu kulszowego, nerwu kubitalnego (rowek łokciowy), kolce biodrowe i wyrostki kostne — ryzyko bólu neurogennego i parestezji.",
  },
  {
    src: hifuBody22,
    label: "Brzuch i boczki",
    caption: "Brzuch i boczki — siatka i strefy ⛔",
    alt: "Protokół HIFU brzucha i boczków — siatka aplikacji z zaznaczonymi strefami zakazanymi wokół pępka i łuków żebrowych",
    description:
      "Protokół HIFU-lipo brzucha i boczków: siatka 10 mm dla kartridża 13 mm i 8 mm dla 9 mm, z wyłączeniem 3 cm strefy wokół pępka, łuków żebrowych i linii białej u pacjentów po cesarskim cięciu.",
  },
  {
    src: hifuBody19,
    label: "Pośladki — lifting",
    caption: "Pośladki — „banana roll”, wektory liftingu",
    alt: "Protokół HIFU pośladków z zaznaczeniem strefy „banana roll” i wektorów liftingu push-up",
    description:
      "Lifting pośladków HIFU: redukcja fałdu podpośladkowego („banana roll”) kartridżem 6 mm oraz wektory napinające 4,5 mm w kierunku push-up.",
  },
  {
    src: hifuBodyButtocksPattern,
    label: "Pośladki — siatka",
    caption: "Pośladki — siatka „banana roll” i wektory push-up",
    alt: "Schemat aplikacji HIFU na pośladkach — gęsta siatka w strefie „banana roll” i radialne wektory push-up",
    description:
      "Szczegółowy schemat aplikacji: zagęszczona siatka HIFU w obrębie „banana roll” (redukcja tłuszczu) plus radialne linie wektorowe podnoszące pośladek — kombinacja kartridży 6 mm i 4,5 mm.",
  },
  {
    src: hifuBody25,
    label: "Uda",
    caption: "Uda — siatka i wektory liftingu",
    alt: "Protokoły HIFU ud — siatka 6–8 mm i wektory liftingu na powierzchni przyśrodkowej i tylnej",
    description:
      "Zabieg HIFU ud: siatka 6–8 mm dla redukcji tkanki tłuszczowej (kartridże 9/13 mm) oraz wektory liftingu 4,5 mm na powierzchni przyśrodkowej i tylnej dla efektu napięcia skóry.",
  },
  {
    src: hifuBody25b,
    label: "Cellulit i kolana",
    caption: "Cellulit, kolana — siatka i strefa ⛔",
    alt: "Siatka zabiegowa HIFU na cellulit ud i kolanach z zaznaczoną strefą omijaną nad rzepką",
    description:
      "Protokół HIFU na cellulit ud i lifting kolan: gęsta siatka w strefach lipodystrofii oraz wyraźnie oznaczona strefa zakazana nad rzepką (kaletka maziowa, więzadło rzepki).",
  },
  {
    src: hifuBody24,
    label: "Ramiona",
    caption: "Ramiona — redukcja „bat wings”",
    alt: "Protokół HIFU ramion — redukcja zwiotczenia tylnej powierzchni („bat wings”) z omijaniem rowka nerwu kubitalnego",
    description:
      "Lifting i redukcja zwiotczenia tylnej powierzchni ramion („bat wings”): kartridż 4,5 mm dla SMAS i 3,0 mm dla skóry właściwej, z bezwzględnym omijaniem rowka nerwu kubitalnego po stronie przyśrodkowej.",
  },
  {
    src: hifuBody20,
    label: "Dekolt",
    caption: "Dekolt — warstwy 4,5 / 3 / 2 / 1,5 mm",
    alt: "Protokół HIFU dekoltu — sekwencja kartridży 4,5 / 3 / 2 / 1,5 mm z niskimi energiami",
    description:
      "Warstwowy protokół HIFU na dekolt: 4,5 → 3,0 → 2,0 → 1,5 mm z niskimi energiami 0,4–0,8 J — skóra dekoltu jest cieńsza niż twarzy, dlatego wymaga redukcji energii o ok. 30 %.",
  },
  {
    src: hifuBody17,
    label: "Piersi ⛔",
    caption: "Piersi — gruczoł sutkowy ⛔",
    alt: "Strefy omijane przy HIFU w okolicy piersi — pełna projekcja gruczołu sutkowego i otoczki brodawki",
    description:
      "Bezwzględne strefy zakazane przy zabiegach HIFU w okolicy piersi: pełna projekcja gruczołu sutkowego, otoczka brodawki i tkanka pozagruczołowa — ryzyko uszkodzenia przewodów mlecznych i implantów.",
  },
  {
    src: hifuBody14,
    label: "Piersi i kolana ⛔",
    caption: "Piersi i kolana — strefy bezwzględnie zakazane ⛔",
    alt: "Zestawienie stref taboo HIFU — projekcja gruczołu sutkowego piersi oraz okolica rzepki kolan oznaczona znakiem zakazu",
    description:
      "Zestawienie kluczowych stref „taboo” HIFU na ciele: gruczoł sutkowy piersi (ryzyko uszkodzenia przewodów mlecznych, otoczki brodawki i implantów) oraz okolica rzepki kolan (kaletka maziowa, więzadło rzepki) — te obszary pomijamy bezwzględnie.",
  },
];
import { seoMeta } from "@/lib/seo";

const _seo = seoMeta("/HIFU", "article");

const HIFU_FAQ: { q: string; a: string }[] = [
  {
    q: "Czy zabieg HIFU boli?",
    a: "Odczucia są indywidualne — większość pacjentów opisuje krótkie ukłucia ciepła i wibracje w głębi tkanek, najbardziej wyczuwalne na kartridżu 4,5 mm (SMAS) i nad strukturami kostnymi (żuchwa, czoło). Komfort poprawiamy znieczuleniem miejscowym (krem EMLA 45 min przed), chłodzeniem powietrzem oraz modulacją energii. HIFU-lipo na ciele jest zwykle lepiej tolerowane niż twarz.",
  },
  {
    q: "Jakie są przeciwwskazania?",
    a: "Bezwzględne: ciąża i karmienie, rozrusznik/implanty elektroniczne, metalowe implanty w polu zabiegu, trwałe wypełniacze w strefie ogniska, czynna infekcja skórna, choroba nowotworowa, ciężkie autoimmunologiczne, koagulopatie. Względne: izotretynoina <6 mies., świeże blizny przerostowe/keloidy.",
  },
  {
    q: "Ile trwa zabieg?",
    a: "Pełna twarz + szyja: ok. 45–75 min. Sam owal twarzy / żuchwa: 20–30 min. Dekolt: 20–30 min. HIFU-lipo (brzuch lub uda): 45–90 min w zależności od powierzchni i liczby strzałów. HIFU waginalne: 20–30 min.",
  },
  {
    q: "Ile sesji potrzeba i jak często je powtarzać?",
    a: "Twarz / lifting SMAS — zwykle 1 sesja co 12–18 miesięcy. HIFU-lipo — 1–3 sesje w odstępach 6–8 tygodni. HIFU 360 jako podtrzymanie — co 3–4 miesiące. HIFU waginalne — 1–3 sesje co 30 dni, podtrzymanie raz w roku.",
  },
  {
    q: "Kiedy zobaczę efekty i jak długo się utrzymują?",
    a: "Natychmiast po zabiegu widoczny jest skurcz kolagenu (~30% efektu). Pełne wyniki rozwijają się w ciągu 90 dni dzięki neokolagenezie, a szczyt przypada na 4–6 miesiąc. Efekt liftingu SMAS utrzymuje się 12–18 miesięcy; redukcja tkanki tłuszczowej po HIFU-lipo jest trwała (zniszczone adipocyty się nie regenerują), pod warunkiem stabilnej wagi.",
  },
  {
    q: "Czy po HIFU jest rekonwalescencja?",
    a: "Nie wymaga wyłączenia z aktywności — to zabieg typu lunch-time. Możliwy rumień (1–3 h), niewielki obrzęk i tkliwość uciskowa do 7 dni. Sport, sauna i intensywne ciepło odradzamy przez 48–72 h. Makijaż można nałożyć tego samego dnia.",
  },
  {
    q: "Czy HIFU jest bezpieczne dla ciemnej karnacji (fototyp V–VI)?",
    a: "Tak — HIFU nie wykorzystuje chromoforów (melaniny ani hemoglobiny), więc ryzyko przebarwień pozapalnych jest znikome w porównaniu z laserami. Obowiązuje jednak indywidualna ocena energii i większa ostrożność termiczna.",
  },
  {
    q: "Czym HIFU różni się od radiofrekwencji (RF) i lasera frakcyjnego?",
    a: "RF i lasery frakcyjne pracują w skórze właściwej (do ~2 mm). Tylko HIFU sięga warstwy SMAS na 4,5 mm — tej samej, którą napina chirurg podczas face-liftu. Dlatego HIFU daje realny efekt liftingu owalu, a RF/laser uzupełniają go o jakość i napięcie powierzchni skóry. Najlepsze rezultaty daje sekwencja: HIFU → po 14 dniach RF → po 30 dniach botoks/HA.",
  },
];

const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "MedicalOrganization",
  name: "Bujok Medical",
  url: "https://myskincode.dev/",
  logo: "https://myskincode.dev/favicon.ico",
  medicalSpecialty: ["Dermatology", "CosmeticProcedure"],
};

const LOCAL_BUSINESS_JSONLD = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "MedicalBusiness"],
  "@id": "https://myskincode.dev/#bujok-medical",
  name: "Bujok Medical",
  url: "https://myskincode.dev/",
  image: "https://myskincode.dev/favicon.ico",
  logo: "https://myskincode.dev/favicon.ico",
  telephone: "+48 535 533 059",
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Targowa 44/6",
    addressLocality: "Warszawa",
    addressCountry: "PL",
  },
};

const BREADCRUMB_JSONLD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Strona główna",
      item: "https://myskincode.dev/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "HIFU — od liftingu SMAS po HIFU-lipo",
      item: "https://myskincode.dev/HIFU",
    },
  ],
};

const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HIFU_FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const PROCEDURE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "MedicalProcedure",
  name: "HIFU — High-Intensity Focused Ultrasound",
  alternateName: ["Lifting SMAS", "HIFU-lipo", "HIFU 360", "HIFU waginalne"],
  procedureType: "https://schema.org/NoninvasiveProcedure",
  bodyLocation: ["Twarz", "Szyja", "Dekolt", "Brzuch", "Uda", "Pośladki", "Ramiona", "Strefa intymna"],
  howPerformed:
    "Zogniskowane ultradźwięki (2–10 MHz) generują punkty koagulacji termicznej (TCP) na głębokości 1,5 / 3,0 / 4,5 mm (twarz, warstwa SMAS) lub 6 / 9 / 13 mm (tkanka tłuszczowa ciała). Wywołują natychmiastowy skurcz kolagenu oraz długofalową neokolagenezę.",
  preparation:
    "Skóra oczyszczona, bez wypełniaczy trwałych w polu ogniska; opcjonalnie znieczulenie miejscowe (krem EMLA 45 min przed).",
  followup:
    "Zabieg typu lunch-time — bez wyłączenia z aktywności. Rumień 1–3 h, lekki obrzęk i tkliwość do 7 dni. Unikać sauny i intensywnego wysiłku 48–72 h. Pełny efekt rozwija się do 90 dni.",
  status: "https://schema.org/EnrolledActionStatus",
  performer: {
    "@type": "MedicalOrganization",
    name: "Bujok Medical",
    url: "https://myskincode.dev/",
  },
};

const SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Zabieg HIFU (lifting SMAS, HIFU-lipo, HIFU 360, HIFU waginalne)",
  name: "HIFU — zogniskowane ultradźwięki",
  description:
    "Nieinwazyjny zabieg HIFU sięgający warstwy SMAS: lifting owalu twarzy, redukcja lokalnej tkanki tłuszczowej (HIFU-lipo), ujędrnienie ciała i strefy intymnej.",
  provider: {
    "@type": "MedicalOrganization",
    name: "Bujok Medical",
    url: "https://myskincode.dev/",
  },
  areaServed: { "@type": "Country", name: "Polska" },
  termsOfService:
    "Czas zabiegu: 20–90 min (zależnie od strefy). Liczba sesji: twarz 1× co 12–18 mies., HIFU-lipo 1–3× co 6–8 tyg., HIFU waginalne 1–3× co 30 dni.",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Protokoły HIFU",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "HIFU twarz + szyja (lifting SMAS)" },
        eligibleDuration: { "@type": "QuantitativeValue", minValue: 45, maxValue: 75, unitCode: "MIN" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "HIFU-lipo (brzuch / uda / boczki)" },
        eligibleDuration: { "@type": "QuantitativeValue", minValue: 45, maxValue: 90, unitCode: "MIN" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "HIFU dekolt" },
        eligibleDuration: { "@type": "QuantitativeValue", minValue: 20, maxValue: 30, unitCode: "MIN" },
      },
      {
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: "HIFU waginalne" },
        eligibleDuration: { "@type": "QuantitativeValue", minValue: 20, maxValue: 30, unitCode: "MIN" },
      },
    ],
  },
};

const MEDICAL_WEBPAGE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "HIFU — od liftingu SMAS po HIFU-lipo",
  url: "https://myskincode.dev/HIFU",
  inLanguage: "pl-PL",
  audience: { "@type": "MedicalAudience", audienceType: "Patient" },
  about: PROCEDURE_JSONLD,
  mainContentOfPage: [
    "Mechanizm działania HIFU",
    "Głębokości operacyjne i kartridże",
    "Lifting SMAS",
    "Kaskada neokolagenezy 21/90 dni",
    "Protokoły twarzy, ciała, dekoltu",
    "HIFU-lipo, HIFU 360, HIFU waginalne",
    "Bezpieczeństwo i przeciwwskazania",
    "FAQ",
  ],
  lastReviewed: "2026-06-23",
  reviewedBy: { "@type": "MedicalOrganization", name: "Bujok Medical" },
};



export const Route = createFileRoute("/HIFU")({
  head: () => ({
    meta: [
      { title: "HIFU — od poprawy napięcia po HIFU-lipo | Bujok Medical" },
      {
        name: "description",
        content:
          "HIFU (High-Intensity Focused Ultrasound) — biofizyka, głębokości 1.5/3.0/4.5 mm, lifting SMAS, HIFU-lipo, HIFU 360 i HIFU waginalne. Pełny przewodnik kliniczny.",
      },
      { property: "og:title", content: "HIFU — od liftingu SMAS po HIFU-lipo" },
      {
        property: "og:description",
        content:
          "Zogniskowane ultradźwięki o wysokiej intensywności — mechanizm, głębokości, protokoły twarzy, ciała, dekoltu i strefy intymnej.",
      },
      { property: "og:image", content: hifuHero.url },
      ..._seo.meta,
    ],
    links: _seo.links,
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(FAQ_JSONLD),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(BREADCRUMB_JSONLD),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(ORGANIZATION_JSONLD),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(LOCAL_BUSINESS_JSONLD),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(MEDICAL_WEBPAGE_JSONLD),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(SERVICE_JSONLD),
      },
    ],
  }),
  component: HifuPage,
});

function Section({ id, kicker, title, children }: { id: string; kicker?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="py-12 sm:py-16 border-t border-border/60">
      {kicker && <p className="text-[10px] uppercase tracking-[0.3em] text-primary mb-3">{kicker}</p>}
      <h2 className="font-display text-2xl sm:text-3xl font-light mb-6">{title}</h2>
      <div className="prose prose-invert max-w-none text-sm sm:text-base text-muted-foreground space-y-4 [&_strong]:text-foreground [&_h3]:font-display [&_h3]:text-foreground [&_h3]:text-lg [&_h3]:font-normal [&_h3]:mt-6 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1">
        {children}
      </div>
    </section>
  );
}

function HifuPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const ALL_HIFU_IMAGES = [...HIFU_PROTOCOL_IMAGES, ...HIFU_BODY_IMAGES];
  const BODY_OFFSET = HIFU_PROTOCOL_IMAGES.length;
  const lightboxImages = ALL_HIFU_IMAGES.map((img, i) => {
    const description = "description" in img && typeof img.description === "string" && img.description
      ? img.description
      : img.alt;
    return {
      src: img.src.url,
      title: img.caption,
      description,
      group: i < BODY_OFFSET ? "Twarz i szyja" : "Ciało i dekolt",
    };
  });
  return (
    <main className="mx-auto max-w-4xl px-4 sm:px-6 pb-24">
      <ImageLightbox images={lightboxImages} index={lightboxIndex} onChange={setLightboxIndex} />

      {/* Hero */}
      <section className="pt-10 sm:pt-16">
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary">HIFU · High-Intensity Focused Ultrasound</p>
        <h1 className="mt-4 font-display text-3xl sm:text-5xl font-light">
          Zogniskowane ultradźwięki — od poprawy napięcia skóry po HIFU-lipo
        </h1>
        <p className="mt-5 text-base text-muted-foreground">
          HIFU jest dziś jedyną nieinwazyjną technologią, która sięga warstwy SMAS — tej samej
          powięziowo-mięśniowej warstwy, którą chirurg napina podczas face-liftu. Bez naruszania
          naskórka generuje precyzyjne punkty koagulacji termicznej (TCP) na głębokości
          1,5 / 3,0 / 4,5 mm twarzy oraz 6 / 9 / 13 mm tkanki tłuszczowej ciała.
        </p>
        <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-black">
          <PictureCdn
            fallback={hifuHero}
            avif={hifuHeroAvif}
            webp={hifuHeroWebp}
            alt="Mechanizm HIFU — ultradźwięki ogniskowane w warstwie SMAS na głębokości 4.5 mm"
            className="w-full h-auto"
            width={1240}
            height={1240}
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      {/* TOC */}
      <nav className="mt-10 rounded-xl border border-border bg-card p-5 text-sm">
        <p className="text-[10px] uppercase tracking-[0.3em] text-primary mb-3">Spis treści</p>
        <ol className="grid gap-1.5 sm:grid-cols-2 list-decimal pl-5 text-muted-foreground [&_a:hover]:text-primary">
          <li><a href="#mechanizm">Mechanizm działania</a></li>
          <li><a href="#glebokosci">Głębokości i kartridże</a></li>
          <li><a href="#smas">Lifting SMAS i napięcie</a></li>
          <li><a href="#kaskada">Kaskada neokolagenezy (21–90 dni)</a></li>
          <li><a href="#twarz">Protokoły twarzy i szyi</a></li>
          <li><a href="#cialo">Ciało, dekolt, HIFU-lipo</a></li>
          <li><a href="#360">HIFU 360 i HIFU waginalne</a></li>
          <li><a href="#synergia">Synergia z innymi technologiami</a></li>
          <li><a href="#bezpieczenstwo">Bezpieczeństwo i przeciwwskazania</a></li>
          <li><a href="#efekty">Efekty i plan sesji</a></li>
        </ol>
      </nav>

      <Section id="mechanizm" kicker="01" title="Mechanizm działania — fizyka zogniskowanej fali">
        <p>
          Sercem każdego systemu HIFU jest <strong>przetwornik piezoelektryczny</strong> sprzężony
          z soczewką akustyczną o niskim <em>f-number</em> (zwykle ~0,75). Fala dźwiękowa
          o częstotliwości 2–10 MHz przechodzi przez naskórek w postaci szerokiego, bezpiecznego
          stożka i dopiero w ognisku — w precyzyjnie geometrycznie zaprogramowanym punkcie —
          ulega konstruktywnej interferencji, generując intensywność rzędu 100–10 000 W/cm².
        </p>
        <p>
          W ognisku zachodzą dwa zjawiska: <strong>natychmiastowa denaturacja kolagenu</strong>{" "}
          (rozplecenie potrójnej helisy w temperaturze ~60–70°C, gwałtowny skurcz włókna w osi
          podłużnej) oraz tworzenie <strong>mikroskopijnych punktów koagulacji termicznej (TCP)</strong>{" "}
          o średnicy dziesiątych części milimetra. Naskórek pozostaje nienaruszony — w przeciwieństwie
          do laserów ablacyjnych czy RF, HIFU nie wykorzystuje chromoforów ani oporności tkanek.
        </p>
        <p>
          W tkance tłuszczowej HIFU działa dualnie: <strong>martwica termiczna</strong> adipocytów
          oraz <strong>kawitacja akustyczna</strong> — mikropęcherzyki gazu implodują, mechanicznie
          rozrywając błony komórkowe. Uwolnione trójglicerydy są fagocytowane przez makrofagi i
          metabolizowane przez wątrobę bez wzrostu profilu lipidowego we krwi.
        </p>
      </Section>

      <Section id="glebokosci" kicker="02" title="Głębokości operacyjne i kartridże">
        <p>
          Każdy kartridż (głowica wymienna) operuje na ściśle określonej głębokości skorelowanej
          z częstotliwością przetwornika — wyższe MHz = płycej, niższe MHz = głębiej.
        </p>

        <h3>Twarz i szyja</h3>
        <ul>
          <li><strong>1,5 mm</strong> — naskórek/górna skóra właściwa: czoło, drobne zmarszczki, faktura skóry.</li>
          <li><strong>2,0 mm</strong> — okolica oczu, kurze łapki, delikatne strefy.</li>
          <li><strong>3,0 mm</strong> — głęboka skóra właściwa: policzki, redensyfikacja, fałd nosowo-wargowy.</li>
          <li><strong>4,5 mm</strong> — <strong>warstwa SMAS</strong>: linia żuchwy, „chomiki", podbródek, owal twarzy.</li>
        </ul>

        <h3>Ciało i strefa intymna</h3>
        <ul>
          <li><strong>6,0 mm</strong> — ramiona, wewnętrzna strona ud, „crepey skin", dekolt.</li>
          <li><strong>8,0 / 9,0 mm</strong> — głębokie napięcie powięzi ciała, pośladki („banana roll").</li>
          <li><strong>13,0 mm</strong> — <strong>HIFU-lipo</strong>: brzuch, boczki, uda z grubą warstwą tłuszczu.</li>
          <li><strong>3,0 / 4,5 mm waginalny</strong> — kanał pochwy: zwiększenie napięcia, neowaskularyzacja, łagodne wysiłkowe NTM.</li>
        </ul>
      </Section>

      <Section id="smas" kicker="03" title="Lifting SMAS — dlaczego HIFU robi to, czego nie potrafi laser">
        <p>
          <strong>SMAS</strong> (Superficial Musculoaponeurotic System) to powięziowa warstwa
          mięśniowa, którą chirurg plastyczny napina i podszywa podczas face-liftu. Lasery
          frakcyjne i RF zatrzymują się znacznie wyżej — w skórze właściwej.
        </p>
        <p>
          HIFU 4,5 mm wywołuje natychmiastowe <strong>obkurczenie SMAS</strong> (efekt widoczny
          tuż po zabiegu jako uniesienie owalu twarzy i wyraźniejsza linia żuchwy) oraz uruchamia
          długofalową neokolagenezę. Efekt narasta przez 3–6 miesięcy i utrzymuje się 12–18 miesięcy.
        </p>
      </Section>

      <Section id="kaskada" kicker="04" title="Kaskada biologiczna — reguła 21 / 90 dni">
        <p>
          Punkty TCP są dla organizmu sygnałem typu <strong>DAMP</strong> (wzorce molekularne
          związane z uszkodzeniem). Wyzwalają klasyczną, kontrolowaną reakcję naprawczą:
        </p>
        <ul>
          <li><strong>Dzień 0–3 — faza zapalna</strong>: napływ neutrofili i makrofagów, oczyszczanie zdenaturowanego kolagenu.</li>
          <li><strong>Dzień 3–21 — proliferacja</strong>: fibroblasty pod wpływem TGF-β syntetyzują kolagen III („młody"), elastynę, fibronektynę.</li>
          <li><strong>Tydzień 4 – miesiąc 6 — remodeling</strong>: kolagen III stopniowo zastępowany przez gęsty, uporządkowany kolagen typu I; spadek poziomu Caveoliny-1 (Cav-1) hamuje senescencję komórkową.</li>
        </ul>
        <p>
          Pacjent powinien być uprzedzony: pierwszy <em>natychmiastowy</em> efekt to skurcz kolagenu
          (~30%), pełne wyniki widać dopiero po <strong>90 dniach</strong>, a kulminacja przypada
          na miesiąc 4–6.
        </p>
      </Section>

      <Section id="twarz" kicker="05" title="Protokoły twarzy i szyi — od czoła po podbródek">
        <h3>Górna trzecia (czoło, brwi, okolica oczu)</h3>
        <ul>
          <li>Kartridż <strong>1,5 mm</strong> — czoło, 0,2–0,6 J, 150–250 strzałów; cel: lift brwi.</li>
          <li>Kartridż <strong>2,0 mm</strong> — kurze łapki, 0,3–0,5 J, omijamy 2 cm wokół oka.</li>
        </ul>
        <h3>Środkowa trzecia (policzki, kości jarzmowe, fałd nosowo-wargowy)</h3>
        <ul>
          <li>Kartridż <strong>3,0 mm</strong> + <strong>4,5 mm</strong> warstwowo, 0,6–1,2 J.</li>
          <li>Cel: redensyfikacja policzków, spłycenie fałdu nosowo-wargowego.</li>
        </ul>
        <h3>Dolna trzecia i szyja (żuchwa, „chomiki", podbródek, dekolt szyi)</h3>
        <ul>
          <li>Kartridż <strong>4,5 mm</strong> — definicja linii żuchwy, redukcja podbródka, 0,8–1,2 J.</li>
          <li>Kartridż <strong>3,0 mm</strong> — boczne partie szyi, lifting.</li>
        </ul>

        <h3>Strefy „taboo" — bezwzględnie omijamy</h3>
        <ul>
          <li>Skroń (przebieg gałęzi skroniowej n. twarzowego).</li>
          <li>Linia środkowa szyi (tarczyca, krtań, tętnice szyjne).</li>
          <li>2 cm wokół oczu, kontur kostny żuchwy (gałąź brzeżna n. żuchwowego).</li>
          <li>2 cm wokół ust.</li>
        </ul>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIFU_PROTOCOL_IMAGES.map((img, i) => (
            <figure key={img.src.url} className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`Powiększ: ${img.caption}`}
                className="group block w-full overflow-hidden rounded-md border border-white/10 bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <PictureCdn
                  fallback={img.src}
                  alt={img.alt}
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03] cursor-zoom-in"
                  loading="lazy"
                />
              </button>
              <figcaption className="text-xs text-white/60 leading-snug">{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="cialo" kicker="06" title="Ciało, dekolt i HIFU-lipo">
        <p>
          Na ciele HIFU pełni dwie role: <strong>napinanie wiotkiej skóry</strong> (powięzie
          powierzchowne) oraz <strong>redukcję uporczywej tkanki tłuszczowej</strong> — tzw.{" "}
          <strong>HIFU-lipo</strong>.
        </p>
        <h3>HIFU-lipo (kartridże 6 / 8 / 9 / 13 mm)</h3>
        <ul>
          <li><strong>Brzuch, boczki</strong> — 13 mm dla grubej tkanki tłuszczowej, 0,8–2,0 J, 400–600 strzałów.</li>
          <li><strong>Pośladki, „banana roll"</strong> — 9–13 mm, push-up efekt, 1,0–3,0 J.</li>
          <li><strong>Uda, ramiona</strong> — 6–8 mm, redukcja „bat wings", 1,0–1,5 J.</li>
        </ul>
        <p>
          Adipocyty ulegają <strong>nieodwracalnej martwicy termicznej + kawitacji</strong>.
          Pełna eliminacja tkanki i remodeling skóry trwają 12–18 tygodni. Pacjent powinien
          zachować nawodnienie i aktywność fizyczną wspierającą drenaż.
        </p>
        <h3>Dekolt</h3>
        <ul>
          <li>Kartridż <strong>3,0 mm</strong> — redensyfikacja cienkiej skóry, redukcja „sleep lines".</li>
          <li>Wymaga niskich energii (0,4–0,8 J) — skóra cieńsza niż na twarzy.</li>
        </ul>

        <div className="mt-8 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-normal text-foreground">Galeria — ciało i dekolt</h3>
          <span className="text-xs uppercase tracking-wider text-white/50 tabular-nums">
            {HIFU_BODY_IMAGES.length} {HIFU_BODY_IMAGES.length === 1 ? "zdjęcie" : HIFU_BODY_IMAGES.length < 5 ? "zdjęcia" : "zdjęć"}
          </span>
        </div>
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {HIFU_BODY_IMAGES.map((img, i) => (
            <figure key={img.src.url} className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setLightboxIndex(BODY_OFFSET + i)}
                aria-label={`Powiększ zdjęcie ${i + 1} z ${HIFU_BODY_IMAGES.length}: ${img.caption}. ${img.description}`}
                title={img.caption}
                className="group relative block w-full overflow-hidden rounded-md border border-white/10 bg-white/[0.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="absolute left-2 top-2 z-10 rounded-full bg-black/70 px-2 py-0.5 text-[10px] uppercase tracking-wider text-white/90">
                  {img.label}
                </span>
                <PictureCdn
                  fallback={img.src}
                  alt={img.alt}
                  className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03] cursor-zoom-in"
                  loading="lazy"
                />
              </button>
              <figcaption className="flex flex-col gap-1">
                <span className="text-xs font-medium text-white/80 leading-snug">{img.caption}</span>
                <span className="text-[11px] text-white/55 leading-snug">{img.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section id="360" kicker="07" title="HIFU 360 i HIFU waginalne">
        <h3>HIFU 360 (Multi-Dot / SD)</h3>
        <p>
          Tryb wystrzeliwujący jednocześnie 4–8 punktów w okręgu — szybsze zabiegi twarzy i ciała,
          mniejszy dyskomfort, równomierna dystrybucja energii. Stosowany jako uzupełnienie
          klasycznego liniowego HIFU.
        </p>
        <h3>HIFU waginalne</h3>
        <ul>
          <li>Kartridże <strong>3,0 i 4,5 mm</strong> z rotacją 25° (zakres 10–30°), 0,4–0,8 J.</li>
          <li>Cel: poprawa napięcia kanału pochwy, neowaskularyzacja błony śluzowej, naturalna lubrykacja, łagodzenie wysiłkowego nietrzymania moczu (NTM).</li>
          <li>Protokół: najpierw 4,5 mm, następnie 3,0 mm.</li>
          <li>Bezwzględne przeciwwskazania: ciąża, menstruacja (±1 dzień), zapalenie pochwy, ciężka erozja szyjki, czynne STD.</li>
        </ul>
        <figure className="mt-4 overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]">
          <img
            src={hifuVaginalMechanism.url}
            alt="Mechanizm HIFU waginalnego — przekrój błony śluzowej pochwy przed zabiegiem, w trakcie aplikacji głowicy waginalnej z zogniskowaną wiązką ultradźwięków oraz po zabiegu (skurcz włókien kolagenowych i pogrubienie błony śluzowej)"
            loading="lazy"
            className="w-full"
          />
          <figcaption className="px-3 py-2 text-[11px] text-white/60 leading-snug">
            HIFU waginalne — schemat mechanizmu działania: <strong>przed</strong> (cienka, zwiotczała błona śluzowa) → <strong>aplikacja</strong> głowicy waginalnej z zogniskowaną wiązką 3,0/4,5 mm (skurcz termiczny kolagenu, neokolagenogeneza) → <strong>po</strong> (pogrubienie i rewaskularyzacja błony śluzowej). Przekrój podłużny i radialny rozkład energii wokół głowicy.
          </figcaption>
        </figure>
      </Section>

      <Section id="synergia" kicker="08" title="Synergia kliniczna — plan 90-dniowy">
        <p>
          HIFU stanowi <strong>fundament strukturalny</strong> protokołów anti-aging. Najlepsze
          efekty daje sekwencja:
        </p>
        <ul>
          <li><strong>Dzień 0</strong> — HIFU (lifting SMAS lub HIFU-lipo).</li>
          <li><strong>+14 dni</strong> — radiofrekwencja mikroigłowa (Secret 2.0) lub klasyczna RF dla wzmocnienia napięcia w skórze właściwej.</li>
          <li><strong>+30 dni</strong> — toksyna botulinowa (kurze łapki, lwia zmarszczka) i kwas hialuronowy (wolumetria).</li>
          <li><strong>+60 dni</strong> — mezoterapia, PRP lub laser frakcyjny (np. tulowy 1927/1550 nm) dla jakości skóry.</li>
          <li><strong>HIFU-lipo + krioliopoliza / karboksyterapia</strong> — synergiczna destrukcja adipocytów.</li>
        </ul>
        <p className="text-xs">
          Kolejność nie jest dowolna: HIFU jako pierwsze, ponieważ wymaga „czystego" pola
          akustycznego (bez świeżych wypełniaczy w strefie ogniska).
        </p>
      </Section>

      <Section id="bezpieczenstwo" kicker="09" title="Bezpieczeństwo i przeciwwskazania">
        <h3>Bezwzględne</h3>
        <ul>
          <li>Ciąża i karmienie piersią.</li>
          <li>Rozrusznik serca, implanty elektroniczne, metalowe implanty w strefie zabiegu.</li>
          <li>Wypełniacze trwałe lub półtrwałe w strefie ogniska.</li>
          <li>Aktywna infekcja skórna (HSV, bakteryjna), rany otwarte.</li>
          <li>Choroba nowotworowa czynna, ciężkie autoimmunologiczne, koagulopatie.</li>
        </ul>
        <h3>Względne</h3>
        <ul>
          <li>Izotretynoina &lt;6 mies., świeże blizny przerostowe/keloidy.</li>
          <li>Fototyp V–VI — możliwe (HIFU nie korzysta z chromoforów), ale obowiązuje wzmożona ostrożność termiczna.</li>
        </ul>
        <h3>Możliwe efekty uboczne</h3>
        <ul>
          <li><strong>Oczekiwane (normalne)</strong>: rumień 1–3 h, lekki obrzęk, tkliwość uciskowa do 7 dni.</li>
          <li><strong>Łagodne</strong>: drobne guzki podskórne (resorbują się w 4–8 tyg.).</li>
          <li><strong>Rzadkie</strong>: przejściowa parestezja lub niedowład gałęzi nerwu twarzowego (ustępuje samoistnie w 4–12 tyg.) — wynik naruszenia stref „taboo".</li>
          <li>Powierzchowne poparzenie przy złej technice (zbyt mała ilość żelu, przesunięcie głowicy w trakcie strzału).</li>
        </ul>
      </Section>

      <Section id="efekty" kicker="10" title="Efekty i rekomendowany plan sesji">
        <ul>
          <li><strong>Twarz / lifting SMAS</strong> — 1 sesja co 12–18 miesięcy; efekt narasta przez 90 dni, szczyt po 4–6 mies.</li>
          <li><strong>HIFU-lipo</strong> — 1–3 sesje co 6–8 tygodni; pełna redukcja tkanki po 12–18 tyg.</li>
          <li><strong>HIFU 360 / pielęgnacja podtrzymująca</strong> — co 3–4 miesiące.</li>
          <li><strong>HIFU waginalne</strong> — 1–3 sesje co 30 dni, podtrzymanie co 12 mies.</li>
        </ul>
        <p>
          Kandydat idealny: pacjent 30–65 lat, łagodna do umiarkowanej wiotkość, BMI &lt; 30
          (dla HIFU-lipo lokalna nadmiarowa tkanka, nie otyłość uogólniona), realistyczne
          oczekiwania, gotowość czekać 3 miesiące na pełny efekt.
        </p>
      </Section>

      <Section id="faq" kicker="11" title="FAQ — najczęstsze pytania pacjentów">
        <div className="not-prose space-y-3">
          {HIFU_FAQ.map((item, i) => (
            <details
              key={i}
              className="group rounded-xl border border-border bg-card hover:bg-card active:bg-card focus-within:bg-card open:bg-card px-5 py-4 outline-none focus-within:ring-2 focus-within:ring-primary/60 focus-within:ring-offset-2 focus-within:ring-offset-background"
            >
              <summary className="cursor-pointer list-none flex items-start justify-between gap-4 text-sm sm:text-base font-medium text-foreground">
                <span>{item.q}</span>
                <span className="mt-1 text-primary transition-transform group-open:rotate-45 select-none">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <div className="mt-12 flex flex-col sm:flex-row gap-3">
        <Link
          to="/"
          className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-3 text-sm font-medium hover:border-primary outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          ← Wróć do katalogu urządzeń
        </Link>
        <Link
          to="/myskincode"
          className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90 outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Sprawdź MySkinCode →
        </Link>
      </div>

      <p className="mt-10 text-center text-xs text-muted-foreground">
        Materiał edukacyjny. Każde zastosowanie HIFU wymaga kwalifikacji przez doświadczonego
        operatora i indywidualnej oceny pacjenta.
      </p>
    </main>
  );
}
