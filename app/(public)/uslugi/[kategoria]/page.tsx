import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCategoryTheme } from '@/lib/categoryThemes';
import { getServicesByCategory } from '@/lib/servicesCatalog';
import AddToCartButton from '@/components/cart/AddToCartButton';
import ProktologiaSymptomExperience from '@/components/proktologia/ProktologiaSymptomExperience';
import ProktologiaMcmlShowcase from '@/components/proktologia/ProktologiaMcmlShowcase';
import FlebologiaMcmlShowcase from '@/components/flebologia/FlebologiaMcmlShowcase';
import ChirurgiaShowcase from '@/components/chirurgia/ChirurgiaShowcase';
import SafetyClearanceShield, { type ShieldSpecialty } from '@/components/shared/SafetyClearanceShield';
import {
  Calendar,
  Clock,
  ArrowRight,
  Phone,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  HelpCircle,
  Sparkles,
} from 'lucide-react';

interface Props {
  params: Promise<{ kategoria: string }>;
}

interface CategoryFlowConfig {
  heroTitle: string;
  heroSubtitle: string;
  bookingServiceId: string;
  trustPills: [string, string, string];
  problemsSubtitle: string;
  problems: Array<{ title: string; symptoms: string; solution: string; href: string }>;
  servicesHeading: string;
  firstVisitSteps: Array<{ step: string; title: string; desc: string }>;
  faq: Array<{ q: string; a: string }>;
  bottomCtaTitle: string;
}

const CATEGORY_FLOWS: Record<string, CategoryFlowConfig> = {
  proktologia: {
    heroTitle: 'Proktologia bez stresu — od objawu do pewnego planu leczenia',
    heroSubtitle:
      'Konsultacje, anoskopia, rektoskopia i małoinwazyjne zabiegi 1-dnia prowadzone przez chirurga Jana Bujoka. Pełna dyskrecja, delikatne badanie w pozycji bocznej i szybkie terminy bez skierowania.',
    bookingServiceId: 'srv-konsultacja-proktologiczna',
    trustPills: [
      'Badanie w komfortowej pozycji bocznej',
      'Zabiegi 1-dnia bez hospitalizacji',
      'Konsultacja już od 350 zł · bez skierowania',
    ],
    problemsSubtitle:
      'Nie czekaj, aż objawy się nasilą — większość problemów proktologicznych można rozwiązać szybko i ambulatoryjnie.',
    problems: [
      {
        title: 'Hemoroidy (choroba hemoroidalna)',
        symptoms: 'Krwawienie, świąd, pieczenie lub wypadanie guzków',
        solution:
          'Precyzyjna diagnostyka i małoinwazyjne leczenie ambulatoryjne (m.in. metody laserowe LHP, ligacja, skleroterapia) z szybkim powrotem do codzienności.',
        href: '/uslugi/proktologia/leczenie-hemoroidow-ambulatoryjne',
      },
      {
        title: 'Szczelina odbytu',
        symptoms: 'Ostry ból podczas lub po wypróżnieniu, świeża krew',
        solution:
          'Indywidualnie dobrana terapia zachowawcza lub zabieg ambulatoryjny nastawiony na szybkie złagodzenie bólu i trwałe wygojenie.',
        href: '/uslugi/proktologia/leczenie-szczeliny-odbytu',
      },
      {
        title: 'Przetoki i torbiel włosowa',
        symptoms: 'Nawracające sączenie, obrzęk lub bolesne zgrubienie',
        solution:
          'Dokładna kwalifikacja proktologiczna oraz nowoczesne, oszczędzające zwieracze procedury małoinwazyjne (w tym techniki laserowe FiLaC / SiLaC).',
        href: '/uslugi/proktologia/konsultacja-proktologiczna',
      },
      {
        title: 'Brodawki i zmiany okolicy odbytu',
        symptoms: 'Wyczuwalne zmiany skórne, podrażnienie, dyskomfort',
        solution:
          'Bezpieczne, precyzyjne usunięcie zmian w znieczuleniu miejscowym wraz z jasnym planem pielęgnacji i wizytą kontrolną.',
        href: '/uslugi/proktologia/usuwanie-brodawek-okolicy-odbytu',
      },
    ],
    servicesHeading: 'Zabiegi i konsultacje proktologiczne',
    firstVisitSteps: [
      {
        step: '01',
        title: 'Spokojna rozmowa bez pośpiechu',
        desc: 'Omawiasz objawy w pełnej dyskrecji. Bez skrępowania, bez oceniania — lekarz odpowiada na każde pytanie przed badaniem.',
      },
      {
        step: '02',
        title: 'Krótkie, delikatne badanie',
        desc: 'Wykonywane w komfortowej pozycji bocznej z poszanowaniem intymności. W razie potrzeby na miejscu wykonujemy anoskopię.',
      },
      {
        step: '03',
        title: 'Konkretny plan i przejrzysty koszt',
        desc: 'Wychodzisz z jasną diagnozą, receptą lub planem leczenia 1-dnia oraz dokładną informacją o dalszych krokach.',
      },
    ],
    faq: [
      {
        q: 'Czy pierwsza wizyta i badanie proktologiczne bolą?',
        a: 'Badanie jest krótkie, delikatne i wykonywane w komfortowej pozycji bocznej. W przypadku ostrego bólu (np. szczeliny) lekarz stosuje żel znieczulający i dobiera zakres badania tak, aby uniknąć dyskomfortu.',
      },
      {
        q: 'Jak przygotować się do konsultacji proktologicznej?',
        a: 'Do standardowej konsultacji i anoskopii wystarczy zwykła higiena miejscowa oraz naturalne wypróżnienie przed wizytą. Specjalne przygotowanie dotyczy jedynie rektoskopii — pełną instrukcję otrzymasz przy zapisie.',
      },
      {
        q: 'Czy potrzebuję skierowania od lekarza rodzinnego?',
        a: 'Nie. Wizyty i zabiegi w BM Clinics odbywają się bez skierowania — możesz umówić termin bezpośrednio online lub telefonicznie.',
      },
      {
        q: 'Kiedy wrócę do pracy po zabiegu ambulatoryjnym?',
        a: 'Większość małoinwazyjnych procedur ambulatoryjnych pozwala wrócić do domu tego samego dnia, a do lekkich codziennych aktywności w ciągu 1–2 dni.',
      },
    ],
    bottomCtaTitle: 'Gotowy na spokojną konsultację?',
  },
  'zylaki-naczynka': {
    heroTitle: 'Flebologia i leczenie żylaków — precyzyjna diagnostyka i lekkie nogi',
    heroSubtitle:
      'Konsultacje flebologiczne, USG Doppler żył kończyn dolnych, skleroterapia i laseroterapia naczyniowa prowadzone przez chirurga Jana Bujoka. Małoinwazyjne zabiegi ambulatoryjne bez hospitalizacji.',
    bookingServiceId: 'srv-konsultacja-flebologiczna',
    trustPills: [
      'Badanie USG Doppler żył na miejscu',
      'Skleroterapia i laseroterapia 1-dnia',
      'Konsultacja już od 350 zł · bez skierowania',
    ],
    problemsSubtitle:
      'Wczesna diagnostyka USG Doppler pozwala zatrzymać rozwój niewydolności żylnej i dobrać małoinwazyjne leczenie ambulatoryjne.',
    problems: [
      {
        title: 'Żylaki kończyn dolnych',
        symptoms: 'Poszerzone, kręte żyły, uczucie ciężkich nóg, obrzęki wieczorem',
        solution:
          'Pełna ocena wydolności zastawek w USG Doppler i indywidualnie dobrany plan leczenia małoinwazyjnego (m.in. skleroterapia, terapia uciskowa).',
        href: '/uslugi/zylaki-naczynka/skleroterapia-zylakow',
      },
      {
        title: 'Pajączki i pękające naczynka na nogach',
        symptoms: 'Widoczne siateczki drobnych naczynek, dyskomfort estetyczny',
        solution:
          'Precyzyjne zamykanie naczynek laserem naczyniowym lub mikroskleroterapią w warunkach ambulatoryjnych z szybkim powrotem do aktywności.',
        href: '/uslugi/zylaki-naczynka/zamykanie-naczynek-nog',
      },
      {
        title: 'Naczynka i rumień na twarzy',
        symptoms: 'Rozszerzone naczynka na policzkach i nosie, nawracający rumień',
        solution:
          'Laseroterapia naczyniowa z indywidualnym doborem parametrów do fototypu skóry i krótkim czasem rekonwalescencji.',
        href: '/uslugi/zylaki-naczynka/zamykanie-naczynek-twarz',
      },
      {
        title: 'Bóle, skurcze i obrzęki nóg (diagnostyka)',
        symptoms: 'Nocne skurcze łydek, mrowienie, opuchlizna kostek po pracy',
        solution:
          'Szczegółowe badanie USG Doppler żył kończyn dolnych oceniające drożność żył głębokich i powierzchownych oraz kwalifikujące do leczenia.',
        href: '/uslugi/zylaki-naczynka/usg-doppler-zyl-konczyn',
      },
    ],
    servicesHeading: 'Zabiegi i konsultacje flebologiczne',
    firstVisitSteps: [
      {
        step: '01',
        title: 'Wywiad i ocena kliniczna kończyn',
        desc: 'Lekarz analizuje objawy, historię zakrzepicy i styl pracy oraz ocenia widoczne zmiany żylne i naczyniowe.',
      },
      {
        step: '02',
        title: 'Badanie USG Doppler na miejscu',
        desc: 'Bezbolesne badanie ultrasonograficzne z oceną przepływu i wydolności zastawek żylnych — podstawa trafnej kwalifikacji.',
      },
      {
        step: '03',
        title: 'Plan leczenia i przejrzysty koszt',
        desc: 'Otrzymujesz konkretny harmonogram terapii (skleroterapia, laseroterapia lub profilaktyka uciskowa) oraz jasną wycenę.',
      },
    ],
    faq: [
      {
        q: 'Czy do konsultacji flebologicznej potrzebuję wcześniej zrobionego USG Doppler?',
        a: 'Nie. Badanie USG Doppler żył kończyn dolnych możesz wykonać bezpośrednio u nas w klinice podczas wizyty diagnostycznej.',
      },
      {
        q: 'Jak przygotować się do wizyty flebologicznej i USG żył?',
        a: 'Wystarczy wygodne ubranie umożliwiające swobodne odsłonięcie nóg. W dniu wizyty unikaj nakładania tłustych kremów lub balsamów na skórę kończyn.',
      },
      {
        q: 'Czy po skleroterapii lub laserowym zamykaniu naczynek wrócę od razu do domu?',
        a: 'Tak. Wszystkie procedury odbywają się ambulatoryjnie — bezpośrednio po zabiegu wracasz do domu, a spacer jest wręcz zalecany.',
      },
      {
        q: 'Czy potrzebuję skierowania na konsultację lub zabieg?',
        a: 'Nie. Wszystkie konsultacje, badania USG Doppler oraz zabiegi w BM Clinics realizujemy prywatnie bez skierowania.',
      },
    ],
    bottomCtaTitle: 'Gotowy na diagnostykę żył i lekkie nogi?',
  },
  'chirurgia-ogolna': {
    heroTitle: 'Chirurgia jednego dnia — szybkie i bezpieczne zabiegi ambulatoryjne',
    heroSubtitle:
      'Konsultacje chirurgiczne, usuwanie znamion z histopatologią, tłuszczaków, torbieli oraz leczenie wrastających paznokci przez chirurga Jana Bujoka. Znieczulenie miejscowe i powrót do domu tego samego dnia.',
    bookingServiceId: 'srv-konsultacja-chirurgiczna',
    trustPills: [
      'Zabiegi 1-dnia w znieczuleniu miejscowym',
      'Badanie histopatologiczne zmian skórnych',
      'Konsultacja już od 270 zł · bez skierowania',
    ],
    problemsSubtitle:
      'Większość drobnych zabiegów chirurgicznych wykonujemy ambulatoryjnie podczas krótkiej wizyty — bez pobytu w szpitalu.',
    problems: [
      {
        title: 'Znamiona barwnikowe i zmiany skórne',
        symptoms: 'Powiększające się, nieregularne lub drażnione przez odzież znamiona',
        solution:
          'Bezpieczne wycięcie chirurgiczne w znieczuleniu miejscowym z zachowaniem marginesów oraz możliwością badania histopatologicznego.',
        href: '/uslugi/chirurgia-ogolna/usuwanie-znamion-chirurgiczne',
      },
      {
        title: 'Tłuszczaki i guzki podskórne',
        symptoms: 'Miękkie, przesuwalne zgrubienia pod skórą powodujące dyskomfort',
        solution:
          'Precyzyjne usunięcie tłuszczaka przez niewielkie nacięcie w znieczuleniu miejscowym z estetycznym szyciem i krótką rekonwalescencją.',
        href: '/uslugi/chirurgia-ogolna/usuwanie-tluszczaka',
      },
      {
        title: 'Torbiele skórne i kaszaki',
        symptoms: 'Wyczuwalny guzek pod skórą, nawracające zaczerwienienie lub stan zapalny',
        solution:
          'Usunięcie torbieli wraz z torebką w warunkach ambulatoryjnych, ograniczające ryzyko nawrotu, z kompletną opieką pozabiegową.',
        href: '/uslugi/chirurgia-ogolna/usuwanie-torbieli',
      },
      {
        title: 'Wrastający paznokieć i drobne zabiegi',
        symptoms: 'Ból wału paznokciowego, obrzęk, stan zapalny utrudniający chodzenie',
        solution:
          'Skuteczny zabieg ambulatoryjny w znieczuleniu miejscowym przynoszący szybką ulgę w bólu oraz pełna instrukcja pielęgnacji.',
        href: '/uslugi/chirurgia-ogolna/leczenie-wrastajacego-paznokcia',
      },
    ],
    servicesHeading: 'Zabiegi i konsultacje chirurgii ogólnej',
    firstVisitSteps: [
      {
        step: '01',
        title: 'Kwalifikacja i dokładne badanie',
        desc: 'Chirurg ocenia zmianę, omawia wskazania, zakres wycięcia oraz odpowiada na pytania o bliznę i czas gojenia.',
      },
      {
        step: '02',
        title: 'Zabieg 1-dnia w znieczuleniu miejscowym',
        desc: 'Procedura przebiega komfortowo i bezboleśnie w sali zabiegowej. Tego samego dnia wracasz do domu.',
      },
      {
        step: '03',
        title: 'Histopatologia, opatrunek i kontrola',
        desc: 'Otrzymujesz jasne zalecenia pielęgnacyjne, termin zdjęcia szwów oraz wynik badania histopatologicznego, jeśli było zlecane.',
      },
    ],
    faq: [
      {
        q: 'Czy drobne zabiegi chirurgiczne są bolesne?',
        a: 'Zabiegi wykonujemy w skutecznym znieczuleniu miejscowym, dzięki czemu sama procedura jest bezbolesna i nie wymaga narkozy ani hospitalizacji.',
      },
      {
        q: 'Czy usunięte znamię lub guzek można wysłać na badanie histopatologiczne?',
        a: 'Tak. Materiał po chirurgicznym usunięciu znamienia lub zmiany skórnej kierujemy do badania histopatologicznego, a wynik omawiamy na wizycie kontrolnej.',
      },
      {
        q: 'Kiedy wrócę do domu i codziennych obowiązków po zabiegu?',
        a: 'Do domu wracasz bezpośrednio po zabiegu tego samego dnia. Do większości codziennych zajęć można wrócić już następnego dnia, zgodnie z zaleceniami lekarza.',
      },
      {
        q: 'Czy potrzebuję skierowania na konsultację chirurgiczną?',
        a: 'Nie. Wizyty i zabiegi chirurgii jednego dnia odbywają się bez skierowania — termin zarezerwujesz online lub telefonicznie.',
      },
    ],
    bottomCtaTitle: 'Gotowy na konsultację chirurgiczną?',
  },
};

export default async function KategoriaPage({ params }: Props) {
  const { kategoria } = await params;
  const theme = getCategoryTheme(kategoria);
  if (!theme) notFound();

  const services = await getServicesByCategory(kategoria);
  const flow = CATEGORY_FLOWS[kategoria] ?? null;
  const isProk = kategoria === 'proktologia';
  const isFleb = kategoria === 'zylaki-naczynka';
  const isChir = kategoria === 'chirurgia-ogolna';

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
      {isProk && (
        <section className="relative overflow-hidden rounded-3xl bg-[#1c2930] text-[#f4f3ef] shadow-2xl min-h-[320px] flex items-end">
          <img
            src="/assets/img_002_1c4787d0222d.webp"
            alt="Dyskretna poczekalnia strefy Proktologii BM Clinic"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(12,26,30,0.92) 0%, rgba(12,26,30,0.45) 55%, rgba(12,26,30,0.22) 100%)',
            }}
          />
          <div className="relative z-10 p-6 sm:p-10 space-y-3 max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e9d2b5]">
              01 / PROKTOLOGIA · STREFA PRYWATNOŚCI
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight">
              Dyskrecja.{' '}
              <em className="not-italic text-[#e9d2b5]">Bez pośpiechu.</em>
            </h2>
            <p className="text-sm text-[#dce3e3] leading-relaxed">
              Zacznij spokojnie od strefy ciszy poczekalni. Poniżej znajdziesz objawy oraz wszystkie procedury proktologiczne zaadoptowane z Bazy MCML (szczelina, FiLaC, SiLaC, anusitis, fałdy i spazm).
            </p>
          </div>
        </section>
      )}
      {isFleb && (
        <section className="relative overflow-hidden rounded-3xl bg-[#1c2930] text-[#f4f3ef] shadow-2xl min-h-[340px] flex items-end">
          <img
            src="/assets/img_005_ef500f7cd8d3.webp"
            alt="Spokojna poczekalnia strefy Flebologii BM Clinic"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(16,30,38,0.92) 0%, rgba(16,30,38,0.45) 55%, rgba(16,30,38,0.25) 100%)',
            }}
          />
          <div className="relative z-10 p-6 sm:p-10 space-y-3 max-w-2xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e9d2b5]">
              02 / FLEBOLOGIA · STREFA ŚWIATŁA
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight">
              Lżejszy krok.{' '}
              <em className="not-italic text-[#e9d2b5]">Spokojna decyzja.</em>
            </h2>
            <p className="text-sm text-[#dce3e3] leading-relaxed">
              Zanim wybierzesz zabieg poniżej, poświęć chwilę na oddech w naszej strefie ciszy. Wszystko zaczynamy od rozmowy i badania USG Doppler.
            </p>
          </div>
        </section>
      )}
      {isChir && (
        <section className="relative overflow-hidden rounded-3xl bg-[#1c2930] text-[#f4f3ef] shadow-2xl min-h-[320px] flex items-end">
          <img
            src="/assets/img_006_92a33585a99d.webp"
            alt="Spokojna poczekalnia strefy Chirurgii Ogólnej BM Clinic"
            className="absolute inset-0 h-full w-full object-cover opacity-75"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(0deg, rgba(15,23,42,0.90) 0%, rgba(15,23,42,0.42) 55%, rgba(15,23,42,0.22) 100%)',
            }}
          />
          <div className="relative z-10 p-6 sm:p-10 space-y-3 max-w-2xl">
            <span className="liquid-chrome-chip uppercase tracking-[0.18em]">
              <span className="liquid-chrome-dot" />
              03 / CHIRURGIA AMBULATORYJNA · LIQUID CHROME
            </span>
            <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight">
              Małe zabiegi.{' '}
              <em className="not-italic text-slate-200">Duża uważność.</em>
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed">
              Znamiona z oceną histopatologiczną, tłuszczaki, torbiele i wrastające paznokcie w znieczuleniu miejscowym — z powrotem do domu tego samego dnia.
            </p>
          </div>
        </section>
      )}
      {/* Hero */}
      <section
        className={`${isProk ? "prok-tactile-shell rounded-[28px]" : isFleb ? "flebo-glass-card rounded-[28px]" : isChir ? "chir-glass-sheet" : "glass-card"} relative overflow-hidden p-6 sm:p-10 space-y-5`}
        style={{ background: 'var(--cat-card-bg)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-widest"
            style={{ background: 'var(--cat-accent-light)', color: 'var(--cat-accent)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Specjalizacja Kliniczna BM Clinics
          </span>
          {flow && (
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium"
              style={{
                background: 'var(--cat-secondary-bg)',
                border: '1px solid var(--cat-secondary-border)',
                color: 'var(--cat-secondary-text)',
              }}
            >
              <MapPin className="h-3 w-3" style={{ color: 'var(--cat-accent)' }} />
              Warszawa Wilanów · bezpłatny parking
            </span>
          )}
        </div>

        <div className="space-y-3 max-w-3xl">
          <h1
            className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold leading-tight"
            style={{ color: 'var(--cat-text)' }}
          >
            {flow ? flow.heroTitle : theme.label}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--cat-muted)' }}>
            {flow ? flow.heroSubtitle : theme.seoSummary}
          </p>
        </div>

        {flow && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href={`/rezerwacja?serviceId=${flow.bookingServiceId}`}
              className={isProk ? "prok-glow-pill is-primary !px-5 !py-3 !text-sm" : isFleb ? "flebo-pill-btn is-primary !px-5 !py-3 !text-sm" : isChir ? "chir-glow-pill is-primary !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-lg transition hover:opacity-95"}
              style={{ background: 'var(--cat-cta-bg)', color: 'var(--cat-cta-text)' }}
            >
              <Calendar className="h-4 w-4" />
              Umów konsultację online
            </Link>
            <a
              href="tel:+48510432361"
              className={isProk ? "prok-glow-pill !px-5 !py-3 !text-sm" : isFleb ? "flebo-pill-btn !px-5 !py-3 !text-sm" : isChir ? "chir-glow-pill !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"}
              style={{
                background: 'var(--cat-secondary-bg)',
                border: '1px solid var(--cat-secondary-border)',
                color: 'var(--cat-secondary-text)',
              }}
            >
              <Phone className="h-4 w-4" style={{ color: 'var(--cat-accent)' }} />
              Zadzwoń: +48 510 432 361
            </a>
            <Link
              href="/cml"
              className="inline-flex items-center gap-1.5 rounded-xl px-4 py-3 text-xs font-semibold hover:underline"
              style={{ color: 'var(--cat-accent)' }}
            >
              Przewodnik „Spokojna wizyta”
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}

        {flow && (
          <div
            className="grid gap-3 pt-4 sm:grid-cols-3 text-xs"
            style={{
              borderTop: '1px solid var(--cat-card-border)',
              color: 'var(--cat-muted)',
            }}
          >
            <div className={isChir ? "chir-glass-inset px-3.5 py-2.5 flex items-center gap-2" : "flex items-center gap-2"}>
              <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--cat-accent)' }} />
              <span>{flow.trustPills[0]}</span>
            </div>
            <div className={isChir ? "chir-glass-inset px-3.5 py-2.5 flex items-center gap-2" : "flex items-center gap-2"}>
              <CheckCircle2 className="h-4 w-4 shrink-0" style={{ color: 'var(--cat-accent)' }} />
              <span>{flow.trustPills[1]}</span>
            </div>
            <div className={isChir ? "chir-glass-inset px-3.5 py-2.5 flex items-center gap-2" : "flex items-center gap-2"}>
              <Clock className="h-4 w-4 shrink-0" style={{ color: 'var(--cat-accent)' }} />
              <span>{flow.trustPills[2]}</span>
            </div>
          </div>
        )}
      </section>

      {isProk && <ProktologiaSymptomExperience />}
      {isProk && <ProktologiaMcmlShowcase />}
      {isFleb && <FlebologiaMcmlShowcase />}
      {isChir && <ChirurgiaShowcase />}
      {!isFleb && (kategoria === 'proktologia' || kategoria === 'chirurgia-ogolna') && (
        <SafetyClearanceShield specialty={kategoria as ShieldSpecialty} />
      )}

      <div className={isChir ? "chir-glass-sheet space-y-10" : "space-y-10"}>
      {/* Objawy -> Rozwiązanie */}
      {flow && (
        <section className="space-y-4">
          <div className="space-y-1">
            <h2
              className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--cat-text)' }}
            >
              Z jakimi dolegliwościami pomagamy?
            </h2>
            <p className="text-sm" style={{ color: 'var(--cat-muted)' }}>
              {flow.problemsSubtitle}
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {flow.problems.map((item) => (
              <div
                key={item.title}
                className={`${isProk ? "prok-detail-panel rounded-2xl" : isFleb ? "flebo-glass-card rounded-3xl" : isChir ? "chir-steel-panel rounded-2xl" : "glass-card"} p-5 space-y-2.5 flex flex-col justify-between`}
                style={{
                  background: 'var(--cat-card-bg)',
                  borderColor: 'var(--cat-card-border)',
                  color: 'var(--cat-text)',
                }}
              >
                <div className="space-y-1.5">
                  <h3 className="font-semibold text-base">{item.title}</h3>
                  <p className="text-xs font-medium" style={{ color: 'var(--cat-accent)' }}>
                    Objawy: {item.symptoms}
                  </p>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--cat-muted)' }}>
                    {item.solution}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold hover:underline"
                  style={{ color: 'var(--cat-accent)' }}
                >
                  Zobacz szczegóły zabiegu
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Services & Prices Grid */}
      <section className="space-y-4" id="zabiegi">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2
              className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--cat-text)' }}
            >
              {flow ? flow.servicesHeading : 'Dostępne zabiegi i konsultacje'}
            </h2>
            <p className="text-sm" style={{ color: 'var(--cat-muted)' }}>
              Wybierz usługę, sprawdź cenę i zarezerwuj termin bezpośrednio online.
            </p>
          </div>
          <Link
            href="/cennik"
            className="text-xs font-semibold hover:underline inline-flex items-center gap-1"
            style={{ color: 'var(--cat-accent)' }}
          >
            Pełny cennik kliniki <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.id}
              className={`${isProk ? "prok-detail-panel rounded-2xl" : isFleb ? "flebo-glass-card rounded-3xl" : isChir ? "chir-steel-panel rounded-2xl" : "glass-card"} flex flex-col justify-between p-6 transition`}
              style={{
                background: 'var(--cat-card-bg)',
                borderColor: 'var(--cat-card-border)',
                color: 'var(--cat-text)',
              }}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <Link
                    href={`/uslugi/${kategoria}/${s.slug}`}
                    className="font-semibold text-lg hover:underline"
                  >
                    {s.name}
                  </Link>
                  <span
                    className={isChir ? "liquid-chrome-chip shrink-0" : "shrink-0 rounded-full px-3 py-1 text-xs font-bold"}
                    style={isChir ? undefined : { background: 'var(--cat-accent-light)', color: 'var(--cat-accent)' }}
                  >
                    {isChir && <span className="liquid-chrome-dot" />}
                    od {(s.priceGrosze / 100).toFixed(0)} zł
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--cat-muted)' }}>
                  {s.seoSummary}
                </p>

                <div className="mt-4 flex items-center gap-4 text-xs" style={{ color: 'var(--cat-muted)' }}>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {s.durationMin} min
                  </span>
                  <Link
                    href={`/uslugi/${kategoria}/${s.slug}`}
                    className="inline-flex items-center gap-1 font-medium hover:underline ml-auto"
                    style={{ color: 'var(--cat-accent)' }}
                  >
                    Opis zabiegu
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div
                className="mt-6 pt-4 flex items-center justify-between gap-2"
                style={{ borderTop: '1px solid var(--cat-card-border)' }}
              >
                <Link
                  href={`/rezerwacja?serviceId=${s.id}`}
                  className={isProk ? "prok-glow-pill is-primary" : isFleb ? "flebo-pill-btn is-primary" : isChir ? "chir-glow-pill is-primary" : "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition hover:opacity-90"}
                  style={{ background: 'var(--cat-cta-bg)', color: 'var(--cat-cta-text)' }}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Rezerwuj</span>
                </Link>

                <AddToCartButton
                  className={isFleb ? "flebo-pill-btn" : isChir ? "chir-glow-pill" : undefined}
                  service={{
                    serviceId: s.id,
                    name: s.name,
                    priceGrosze: s.priceGrosze,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Jak wygląda pierwsza wizyta */}
      {flow && (
        <section id="przebieg-wizyty" className="space-y-4">
          <h2
            className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold"
            style={{ color: 'var(--cat-text)' }}
          >
            Jak wygląda pierwsza wizyta?
          </h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {flow.firstVisitSteps.map((item) => (
              <div
                key={item.step}
                className={isChir ? "chir-steel-panel rounded-2xl p-5 space-y-2" : "glass-card p-5 space-y-2"}
                style={{
                  background: 'var(--cat-card-bg)',
                  borderColor: 'var(--cat-card-border)',
                  color: 'var(--cat-text)',
                }}
              >
                <span
                  className={isChir ? "liquid-chrome-chip" : "text-xs font-bold tracking-widest"}
                  style={isChir ? undefined : { color: 'var(--cat-accent)' }}
                >
                  {isChir && <span className="liquid-chrome-dot" />}
                  KROK {item.step}
                </span>
                <h3 className="font-semibold text-base">{item.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--cat-muted)' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ */}
      {flow && (
        <section className="space-y-4">
          <h2
            className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold flex items-center gap-2"
            style={{ color: 'var(--cat-text)' }}
          >
            <HelpCircle className="h-6 w-6" style={{ color: 'var(--cat-accent)' }} />
            Najczęstsze pytania pacjentów
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {flow.faq.map((item) => (
              <div
                key={item.q}
                className={isChir ? "chir-steel-panel rounded-2xl p-5 space-y-2" : "glass-card p-5 space-y-2"}
                style={{
                  background: 'var(--cat-card-bg)',
                  borderColor: 'var(--cat-card-border)',
                  color: 'var(--cat-text)',
                }}
              >
                <h3 className="font-semibold text-sm">{item.q}</h3>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--cat-muted)' }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      </div>

      {/* Bottom Conversion CTA */}
      {flow && (
        <section
          className={isChir ? "chir-glass-sheet p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6" : "glass-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6"}
          style={{
            background: 'var(--cat-card-bg)',
            borderColor: 'var(--cat-card-border)',
            color: 'var(--cat-text)',
          }}
        >
          <div className="space-y-1.5 max-w-xl">
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold">
              {flow.bottomCtaTitle}
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--cat-muted)' }}>
              ul. Branickiego 10/U6, Warszawa Wilanów · Pon–Pt 8:00–20:00 · Bezpłatny parking pod kliniką.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href={`/rezerwacja?serviceId=${flow.bookingServiceId}`}
              className={isFleb ? "flebo-pill-btn is-primary !px-5 !py-3 !text-sm" : isChir ? "chir-glow-pill is-primary !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-95"}
              style={{ background: 'var(--cat-cta-bg)', color: 'var(--cat-cta-text)' }}
            >
              <Calendar className="h-4 w-4" />
              Rezerwuj online
            </Link>
            <a
              href="tel:+48510432361"
              className={isProk ? "prok-glow-pill !px-5 !py-3 !text-sm" : isFleb ? "flebo-pill-btn !px-5 !py-3 !text-sm" : isChir ? "chir-glow-pill !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"}
              style={{
                background: 'var(--cat-secondary-bg)',
                border: '1px solid var(--cat-secondary-border)',
                color: 'var(--cat-secondary-text)',
              }}
            >
              <Phone className="h-4 w-4" style={{ color: 'var(--cat-accent)' }} />
              +48 510 432 361
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
