'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';

export interface ClinicalSolutionItem {
  slug: string;
  zoneId: string;
  code: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  clinicalMechanism: string;
  dedicatedProtocols: string[];
  recoveryTime: string;
  primaryHref: string;
  primaryLabel: string;
}

export interface ClinicalZoneGroup {
  id: string;
  num: string;
  label: string;
  shortDesc: string;
}

export const CLINICAL_ZONES: ClinicalZoneGroup[] = [
  {
    id: 'okolica-oka',
    num: '01',
    label: 'Okolica oka',
    shortDesc: 'Dolina łez, worki pod oczami, opadająca powieka i kurze łapki.',
  },
  {
    id: 'jakosc-pory-tradzik',
    num: '02',
    label: 'Jakość skóry, pory i blizny',
    shortDesc: 'Suchość, rozszerzone pory, skóra łojotokowa oraz blizny potrądzikowe.',
  },
  {
    id: 'przebarwienia',
    num: '03',
    label: 'Przebarwienia i koloryt',
    shortDesc: 'Melazma, plamy posłoneczne, przebarwienia pozapalne i plamy soczewicowate.',
  },
  {
    id: 'rumien-naczynka',
    num: '04',
    label: 'Rumień i naczynka',
    shortDesc: 'Zaczerwienienia napadowe, teleangiektazje i skóra z trądzikiem różowatym.',
  },
  {
    id: 'owal-szyja-dekolt',
    num: '05',
    label: 'Owal twarzy, szyja i dekolt',
    shortDesc: 'Wiotkość linii żuchwy, zmarszczki szyi oraz obręcze „Naszyjnik Venus”.',
  },
  {
    id: 'dlonie',
    num: '06',
    label: 'Regeneracja dłoni',
    shortDesc: 'Cienka skóra grzbietów dłoni, prześwitujące naczynia i plamy starcze.',
  },
  {
    id: 'sylwetka-nogi',
    num: '07',
    label: 'Sylwetka, brzuch i nogi',
    shortDesc: 'Wiotka skóra brzucha i ramion, cellulit oraz pajączki naczyniowe nóg.',
  },
];

export const SYSTEMATIZED_SOLUTIONS: ClinicalSolutionItem[] = [
  // 01. OKOLICA OKA (zero mieszania z trądzikiem, przebarwieniami twarzy ani ramionami!)
  {
    slug: 'dolina-lez',
    zoneId: 'okolica-oka',
    code: '01.1 · Okolica Oka',
    title: 'Dolina łez i zagłębienie podoczodołowe',
    subtitle: 'Utrata podparcia tkanek w rynience łzowej i cień anatomiczny pod okiem.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-dolina-lez2.webp',
    clinicalMechanism:
      'Dolina łez wynika z zaniku poduszeczek tłuszczowych i ścieńczenia skóry powieki dolnej — nie jest przebarwieniem naskórkowym ani zmianą naczyniową. Wymaga precyzyjnej kwalifikacji anatomicznej, aby uniknąć obrzęków limfatycznych.',
    dedicatedProtocols: [
      'Biostymulatory tkankowe dedykowane okolicy oka (polinukleotydy/aminokwasy)',
      'Delikatne zagęszczenie skóry powieki dolnej (Virtue RF tryb periorbitalny)',
      'Subtelna odbudowa podparcia tkankowego po ocenie drenażu limfatycznego',
    ],
    recoveryTime: '0–2 dni lekkiego zaczerwienienia lub drobnego obrzęku w miejscu podania.',
    primaryHref: '/rezerwacja?serviceId=srv-konsultacja-estetyczna',
    primaryLabel: 'Umów kwalifikację okolicy oka',
  },
  {
    slug: 'worki-pod-oczami',
    zoneId: 'okolica-oka',
    code: '01.2 · Okolica Oka',
    title: 'Worki i obrzęki pod oczami',
    subtitle: 'Wiotkość powieki dolnej, zastój limfatyczny lub przepukliny tłuszczowe.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-oko-cienie.webp',
    clinicalMechanism:
      'Lekarz różnicuje obrzęk limfatyczny (gdzie wypełniacze są przeciwwskazane) od wiotkości przegrody oczodołowej, dobierając bezpieczne obkurczenie i drenaż tkanek.',
    dedicatedProtocols: [
      'Virtue RF mikroigłowa (końcówka okulistyczna)',
      'Fusion Plasma — bezoperacyjne obkurczanie skóry powiek',
      'Terapia fotobiomodulacyjna LED zmniejszająca zastój limfatyczny',
    ],
    recoveryTime: '1–3 dni delikatnego obrzęku pozabiegowego.',
    primaryHref: '/technologie/virtue-rf',
    primaryLabel: 'Zobacz protokół Virtue RF dla powiek',
  },
  {
    slug: 'opadajaca-powieka',
    zoneId: 'okolica-oka',
    code: '01.3 · Okolica Oka',
    title: 'Opadająca powieka górna',
    subtitle: 'Nadmiar wiotkiej skóry powieki górnej obciążający spojrzenie.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-powieka.webp',
    clinicalMechanism:
      'Podczas konsultacji oceniamy stopień wiotkości powieki górnej oraz położenie brwi, wskazując granicę między niechirurgiczną plazmą frakcyjną a kwalifikacją do plastyki powiek.',
    dedicatedProtocols: [
      'Fusion Plasma (sublimacja mikrowiązką plazmy)',
      'Uniesienie łuku brwiowego (HIFU / neuromodulacja)',
      'Kwalifikacja chirurgiczna przy znacznym nadmiarze skóry',
    ],
    recoveryTime: '4–7 dni drobnych strupków punktowych po plazmie.',
    primaryHref: '/technologie/fusion-plasma',
    primaryLabel: 'Zobacz technologię Fusion Plasma',
  },
  {
    slug: 'kurze-lapki',
    zoneId: 'okolica-oka',
    code: '01.4 · Okolica Oka',
    title: 'Kurze łapki i zmarszczki mimiczne oka',
    subtitle: 'Promieniste linie w zewnętrznych kącikach oczu utrwalane mimiką.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-oko-mimika.webp',
    clinicalMechanism:
      'Łączymy precyzyjne rozluźnienie mięśnia okrężnego oka z rewitalizacją cienkiej skóry właściwej, zachowując naturalny uśmiech i pełną ekspresję twarzy.',
    dedicatedProtocols: [
      'Precyzyjna neuromodulacja mięśnia okrężnego oka (toksyna botulinowa)',
      'Mezoterapia aminokwasowo-peptydowa skóry powiek',
      'Laser Tulowy 1927 nm w trybie delikatnej przebudowy',
    ],
    recoveryTime: 'Bez wyłączenia z codziennych aktywności (efekt narasta w 4–10 dni).',
    primaryHref: '/technologie/toksyna-botulinowa',
    primaryLabel: 'Zobacz protokół mimiczny',
  },

  // 02. JAKOŚĆ SKÓRY, PORY I BLIZNY
  {
    slug: 'sucha-skora',
    zoneId: 'jakosc-pory-tradzik',
    code: '02.1 · Jakość i Bariera Skóry',
    title: 'Sucha skóra, odwodnienie i utrata blasku',
    subtitle: 'Osłabiona bariera hydrolipidowa, szorstkość i zmęczony wygląd cery.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-skora.webp',
    clinicalMechanism:
      'Najpierw odbudowujemy szczelność naskórka i głębokie nawodnienie macierzy międzykomórkowej przed planowaniem silniejszych procedur energetycznych.',
    dedicatedProtocols: [
      'Wielospektralna diagnostyka nawilżenia i bariery skóry 3D',
      'Głęboka mezoterapia kwasem nieusieciowanym i aminokwasami',
      'Zimna Plazma + fototerapia LED regeneracyjna',
    ],
    recoveryTime: '0–24 godziny łagodnego zaróżowienia.',
    primaryHref: '/diagnostyka-skory-warszawa',
    primaryLabel: 'Zobacz diagnostykę skóry 3D',
  },
  {
    slug: 'skora-tlusta-pory',
    zoneId: 'jakosc-pory-tradzik',
    code: '02.2 · Pory i Sebum',
    title: 'Skóra tłusta, rozszerzone pory i zaskórniki',
    subtitle: 'Nadprodukcja sebum, błyszczenie strefy T i skłonność do zmian zapalnych.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-skora-tlusta.webp',
    clinicalMechanism:
      'Regulujemy aktywność gruczołów łojowych i obkurczamy ujścia mieszków włosowych bez przesuszania i uszkadzania ochronnego mikrobiomu naskórka.',
    dedicatedProtocols: [
      'Peeling laserowy węglowy (Black Doll · PicoKing)',
      'Virtue RF mikroigłowa obkurczająca pory',
      'Zimna Plazma o działaniu antybakteryjnym i wyciszającym',
    ],
    recoveryTime: '0–2 dni lekkiego zaczerwienienia.',
    primaryHref: '/medycyna-estetyczna',
    primaryLabel: 'Zobacz protokoły zwężania porów',
  },
  {
    slug: 'blizny-rozstepy',
    zoneId: 'jakosc-pory-tradzik',
    code: '02.3 · Tekstura i Blizny',
    title: 'Blizny potrądzikowe, zanikowe i rozstępy',
    subtitle: 'Nierówna struktura skóry właściwej wymagająca przebudowy kolagenu.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-tekstura.webp',
    clinicalMechanism:
      'Kontrolowane mikrouszkodzenia termiczne i mechaniczne uwalniają zrosty włókniste pod dnem blizny oraz stymulują produkcję nowego kolagenu typu I i III.',
    dedicatedProtocols: [
      'Laser frakcyjny CO₂ o dobieranej gęstości i głębokości kolumn',
      'Virtue RF radiofrekwencja mikroigłowa z podaniem biostymulatorów',
      'Akceleracja gojenia światłem LED PBM',
    ],
    recoveryTime: '3–6 dni kontrolowanego złuszczania naskórka.',
    primaryHref: '/wskazania/blizny-potradzikowe-warszawa',
    primaryLabel: 'Szczegóły leczenia blizn',
  },

  // 03. PRZEBARWIENIA I KOLORYT
  {
    slug: 'przebarwienia',
    zoneId: 'przebarwienia',
    code: '03.1 · Pigmentacja',
    title: 'Przebarwienia posłoneczne, melazma i plamy pozapalne',
    subtitle: 'Skupiska melaniny o różnej głębokości wymagające celowanej długości fali.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-przebarwienia.webp',
    clinicalMechanism:
      'Kluczem jest odróżnienie melazmy naczyniowo-hormonalnej (gdzie przegrzanie pogarsza plamy!) od plam posłonecznych i pozapalnych (PIH). Dopiero po diagnostyce dobieramy impuls pikosekundowy lub tulowy.',
    dedicatedProtocols: [
      'Laser pikosekundowy PicoKing (ultrakrótki impuls fotoakustyczny bez przegrzania)',
      'Laser Tulowy 1927 nm (warstwa naskórkowo-skórna)',
      'Światło szerokopasmowe IPL BM14 z filtrami barwnikowymi + ochrona SPF 50+',
    ],
    recoveryTime: '2–5 dni ściemnienia i delikatnego złuszczenia mikropigmentu.',
    primaryHref: '/wskazania/przebarwienia-warszawa',
    primaryLabel: 'Szczegóły terapii przebarwień',
  },

  // 04. RUMIEŃ I NACZYNKA TWARZY
  {
    slug: 'rumien-naczynka',
    zoneId: 'rumien-naczynka',
    code: '04.1 · Cera Naczyniowa',
    title: 'Rumień, popękane naczynka i trądzik różowaty',
    subtitle: 'Nadreaktywność naczyń powierzchownych, pajączki i pieczenie policzków.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-rumien.webp',
    clinicalMechanism:
      'Selektywna fototermoliza zamyka poszerzone naczynia włosowate bez naruszania ciągłości naskórka, a terapia barierowa zmniejsza reaktywność neurogenną skóry.',
    dedicatedProtocols: [
      'Platforma naczyniowa AlexPulse CL300',
      'IPL BM14 z filtrem naczyniowym do rumienia rozlanego',
      'Zimna Plazma i terapia LED wyciszająca stan zapalny w trądziku różowatym',
    ],
    recoveryTime: '1–2 dni lekkiego zaróżowienia bez wyłączenia z pracy.',
    primaryHref: '/wskazania/naczynka-rumien-warszawa',
    primaryLabel: 'Szczegóły terapii naczyniowej',
  },

  // 05. OWAL, SZYJA I DEKOLT
  {
    slug: 'owal-twarzy',
    zoneId: 'owal-szyja-dekolt',
    code: '05.1 · Owal i Napięcie',
    title: 'Wiotkość owalu twarzy i linii żuchwy',
    subtitle: 'Opadanie tkanek dolnego piętra twarzy („chomiki”) bez przerysowania objętości.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-kontur.webp',
    clinicalMechanism:
      'Działamy wielowarstwowo: obkurczamy powięź SMAS ultradźwiękami HIFU oraz zagęszczamy skórę właściwą radiofrekwencją mikroigłową i stymulatorami kolagenu.',
    dedicatedProtocols: [
      'HIFU — zogniskowane ultradźwięki na poziomie powięziowym',
      'Virtue RF — zagęszczenie skóry właściwej bez skalpela',
      'Biostymulatory tkankowe odbudowujące naturalne więzadła podporowe',
    ],
    recoveryTime: '0–24 godziny delikatnej tkliwości tkanek.',
    primaryHref: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
    primaryLabel: 'Zobacz lifting bez skalpela',
  },
  {
    slug: 'szyja-dekolt',
    zoneId: 'owal-szyja-dekolt',
    code: '05.2 · Szyja i Dekolt',
    title: 'Wiotka skóra szyi, dekoltu i „Naszyjnik Venus”',
    subtitle: 'Poziome bruzdy na szyi, cienka skóra dekoltu i fotouszkodzenia.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-szyja-zmarszczki.webp',
    clinicalMechanism:
      'Skóra szyi ma mniej gruczołów łojowych i szybciej traci elastynę — łączymy głęboką biostymulację kolagenu z wyrównaniem struktury i kolorytu dekoltu.',
    dedicatedProtocols: [
      'Virtue RF mikroigłowa na szyję i dekolt',
      'Biostymulatory kolagenowe w linie obręczy Venus',
      'Laser Tulowy 1927 nm odświeżający fotouszkodzenia dekoltu',
    ],
    recoveryTime: '1–2 dni dyskretnego zaczerwienienia.',
    primaryHref: '/medycyna-estetyczna',
    primaryLabel: 'Umów plan dla szyi i dekoltu',
  },

  // 06. DŁONIE
  {
    slug: 'dlonie',
    zoneId: 'dlonie',
    code: '06.1 · Grzbiety Dłoni',
    title: 'Regeneracja dłoni — cienka skóra, naczynia i plamy starcze',
    subtitle: 'Utrata podściółki tkankowej, prześwitujące żyły i plamy soczewicowate.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-dlon-naczynia.webp',
    clinicalMechanism:
      'Przywracamy gęstość i miękkość skóry grzbietu dłoni oraz usuwamy plamy posłoneczne, dzięki czemu dłonie odzyskują młody, naturalny wygląd.',
    dedicatedProtocols: [
      'Biostymulacja tkankowa i rewitalizacja grzbietów dłoni',
      'Laser Tulowy / PicoKing na plamy soczewicowate na dłoniach',
      'Zimna Plazma i regeneracja bariery hydrolipidowej suchej skóry',
    ],
    recoveryTime: '1–3 dni lekkiego obrzęku lub złuszczania plam barwnikowych.',
    primaryHref: '/rezerwacja?serviceId=srv-konsultacja-estetyczna',
    primaryLabel: 'Umów konsultację regeneracji dłoni',
  },

  // 07. SYLWETKA, BRZUCH I NOGI
  {
    slug: 'brzuch-sylwetka',
    zoneId: 'sylwetka-nogi',
    code: '07.1 · Brzuch i Ramiona',
    title: 'Wiotka skóra brzucha, talii oraz ramion („pelikany”)',
    subtitle: 'Ujędrnianie skóry po ciąży lub redukcji masy ciała oraz wzmocnienie mięśni.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-brzuch-wiotka.webp',
    clinicalMechanism:
      'Łączymy stymulację elektromagnetyczną mięśni głębokich z radiofrekwencją i ultradźwiękami obkurczającymi luźną skórę brzucha oraz ramion.',
    dedicatedProtocols: [
      'RenaSculpt — nieinwazyjne modelowanie sylwetki i napięcia mięśni',
      'Virtue RF (głowica Deep Body) na wiotką skórę brzucha i ramion',
      'HIFU Body dla lokalnych depozytów i ujędrnienia tkanek',
    ],
    recoveryTime: 'Bez rekonwalescencji — powrót do aktywności tego samego dnia.',
    primaryHref: '/renasculpt',
    primaryLabel: 'Zobacz technologię RenaSculpt',
  },
  {
    slug: 'nogi-posladki',
    zoneId: 'sylwetka-nogi',
    code: '07.2 · Nogi i Pośladki',
    title: 'Pajączki na nogach, cellulit i modelowanie pośladków',
    subtitle: 'Współpraca estetyki ciała z diagnostyką żylną USG Doppler.',
    imageSrc: '/lp-assets/medycyna-estetyczna/ikona-nogi-cellulit.webp',
    clinicalMechanism:
      'Przy widocznych naczynkach i uczuciu ciężkich nóg w pierwszej kolejności sprawdzamy układ żylny w USG Doppler, a przy cellulicie i wiotkości wdrażamy protokoły ujędrniające.',
    dedicatedProtocols: [
      'CLaCS / skleroterapia pajączków po ocenie USG Doppler',
      'RenaSculpt — uniesienie i ujędrnienie pośladków',
      'Fala radiowa mikroigłowa redukująca nierówności tkanki podskórnej',
    ],
    recoveryTime: 'Bez wyłączenia z codziennych zajęć.',
    primaryHref: '/uslugi/zylaki-naczynka',
    primaryLabel: 'Zobacz strefę naczynek i nóg',
  },
];

interface Props {
  initialConcernSlug?: string;
}

export default function SystematizedSolutionsExplorer({ initialConcernSlug }: Props) {
  const initialItem = useMemo(() => {
    if (!initialConcernSlug) return SYSTEMATIZED_SOLUTIONS[0];
    return (
      SYSTEMATIZED_SOLUTIONS.find((s) => s.slug === initialConcernSlug) ??
      SYSTEMATIZED_SOLUTIONS.find((s) => s.zoneId === initialConcernSlug) ??
      SYSTEMATIZED_SOLUTIONS[0]
    );
  }, [initialConcernSlug]);

  const [activeZoneId, setActiveZoneId] = useState<string>(initialItem.zoneId);
  const [activeSlug, setActiveSlug] = useState<string>(initialItem.slug);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const param = new URLSearchParams(window.location.search).get('obszar');
    if (param) {
      const found =
        SYSTEMATIZED_SOLUTIONS.find((s) => s.slug === param) ??
        SYSTEMATIZED_SOLUTIONS.find((s) => s.zoneId === param);
      if (found) {
        setActiveZoneId(found.zoneId);
        setActiveSlug(found.slug);
      }
    }
  }, []);

  const zoneSolutions = useMemo(
    () => SYSTEMATIZED_SOLUTIONS.filter((s) => s.zoneId === activeZoneId),
    [activeZoneId]
  );

  const currentSolution = useMemo(
    () =>
      zoneSolutions.find((s) => s.slug === activeSlug) ??
      zoneSolutions[0] ??
      SYSTEMATIZED_SOLUTIONS[0],
    [zoneSolutions, activeSlug]
  );

  function handleZoneClick(zoneId: string) {
    setActiveZoneId(zoneId);
    const first = SYSTEMATIZED_SOLUTIONS.find((s) => s.zoneId === zoneId);
    if (first) setActiveSlug(first.slug);
  }

  return (
    <section className="space-y-6">
      {/* 7 czystych, niepokrywających się stref anatomicznych */}
      <div className="shop-alu-card rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
              Systematyczna Mapa Rozwiązań · 7 Stref Klinicznych
            </span>
            <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-normal text-white">
              Wybierz strefę anatomiczną i dokładny problem
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-300">
            Każdy problem wyświetla wyłącznie przypisane do niego mechanizmy i procedury — bez mieszania trądziku, naczynek czy przebarwień z okolicą oka lub sylwetką.
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {CLINICAL_ZONES.map((zone) => {
            const isSelected = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => handleZoneClick(zone.id)}
                className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-[#e7c667] bg-[#e7c667]/15 text-white shadow-lg ring-1 ring-[#e7c667]/60'
                    : 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-[#d4af37]/45 hover:bg-white/[0.06]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e7c667]">
                    Strefa {zone.num}
                  </span>
                  {isSelected && <Sparkles className="h-3.5 w-3.5 text-[#e7c667]" />}
                </div>
                <div className="mt-1 text-sm font-bold text-white">{zone.label}</div>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-400">{zone.shortDesc}</p>
              </button>
            );
          })}
        </div>

        {/* Kafelki problemów WYŁĄCZNIE z wybranej strefy (obraz >= 42% wysokości kafla) */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 pt-2">
          {zoneSolutions.map((item) => {
            const active = item.slug === currentSolution.slug;
            return (
              <button
                key={item.slug}
                type="button"
                data-bm-no-3d="1"
                onClick={() => setActiveSlug(item.slug)}
                className={`group shop-alu-card rounded-2xl p-4 text-left flex flex-col justify-between gap-3 min-h-[336px] transition duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer ${
                  active
                    ? 'ring-2 ring-[#e7c667] -translate-y-0.5'
                    : 'opacity-90 hover:opacity-100 hover:-translate-y-0.5'
                }`}
              >
                <div className="h-[146px] w-full overflow-hidden rounded-xl border border-[#d4af37]/30 bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    className="h-full w-full object-cover will-change-transform [backface-visibility:hidden] transition-transform duration-[1350ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#e7c667]">
                    {item.code}
                  </div>
                  <div className="text-base font-bold text-white leading-snug">{item.title}</div>
                  <p className="text-xs leading-relaxed text-slate-300">{item.subtitle}</p>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs font-semibold text-[#e7c667]">
                  <span>{active ? 'Wybrany protokół poniżej' : 'Pokaż dedykowane rozwiązanie'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dedykowana karta rozwiązania klinicznego dla klikniętego problemu */}
      <div className="shop-alu-card rounded-3xl p-6 sm:p-9 border border-[#e7c667]/45">
        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e7c667]/40 bg-[#e7c667]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#e7c667]">
              <span>Dedykowana ścieżka kliniczna · {currentSolution.code}</span>
            </div>

            <h3 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal text-white leading-tight">
              {currentSolution.title}
            </h3>

            <p className="text-sm sm:text-base leading-relaxed text-slate-200">
              {currentSolution.clinicalMechanism}
            </p>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#e7c667]">
                Rekomendowane procedury celowane (wyłącznie dla tego wskazania):
              </div>
              <ul className="space-y-2">
                {currentSolution.dedicatedProtocols.map((prot) => (
                  <li key={prot} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[#e7c667]" />
                    <span>{prot}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4 rounded-2xl border border-[#d4af37]/25 bg-black/50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#e7c667] mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#e7c667]">
                  Przewidywana rekonwalescencja
                </div>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">
                  {currentSolution.recoveryTime}
                </p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3">
              <Link
                href="/rezerwacja?serviceId=srv-konsultacja-estetyczna"
                className="shop-gold-cta flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-xs sm:text-sm font-bold"
              >
                <Calendar className="h-4 w-4" />
                <span>Umów konsultację lekarską</span>
              </Link>
              <Link
                href={currentSolution.primaryHref}
                className="shop-alu-btn flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs sm:text-sm font-semibold"
              >
                <span>{currentSolution.primaryLabel}</span>
                <ArrowRight className="h-4 w-4 text-[#e7c667]" />
              </Link>
              <Link
                href="/prowadzenie-gojenia?dzial=medycyna-estetyczna"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-200 hover:bg-emerald-500/20 transition"
              >
                <span>💐 Aplikacja Bezpieczne gojenie po zabiegu</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
