import BioelectricWaitingRoomBadge from '@/components/pacjent/BioelectricWaitingRoomBadge';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getCategoryTheme } from '@/lib/categoryThemes';
import { getServicesByCategory } from '@/lib/servicesCatalog';
import AddToCartButton from '@/components/cart/AddToCartButton';
import MobileCartPreview from '@/components/cart/MobileCartPreview';
import ProktologiaSymptomExperience from '@/components/proktologia/ProktologiaSymptomExperience';
import ProktologiaMcmlShowcase from '@/components/proktologia/ProktologiaMcmlShowcase';
import ProktologiaFullPage from '@/components/proktologia/ProktologiaFullPage';
import FlebologiaMcmlShowcase from '@/components/flebologia/FlebologiaMcmlShowcase';
import FlebologiaPlatformClient from '@/components/patient-flow/FlebologiaPlatformClient';
import FlebologiaServiceShowcase from '@/components/flebologia/FlebologiaServiceShowcase';
import CategoryParallaxPhoto from '@/components/shared/CategoryParallaxPhoto';
import ChirurgiaShowcase from '@/components/chirurgia/ChirurgiaShowcase';
import ChirurgiaOgolnaLandingClient from '@/components/lp/ChirurgiaOgolnaLandingClient';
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
      'Konsultacje, anoskopia, rektoskopia i małoinwazyjne zabiegi jednego dnia prowadzone przez chirurga Jana Bujoka. Pełna dyskrecja, delikatne badanie w pozycji bocznej i szybkie terminy bez skierowania.',
    bookingServiceId: 'srv-konsultacja-proktologiczna',
    trustPills: [
      'Badanie w komfortowej pozycji bocznej',
      'Zabiegi jednego dnia bez hospitalizacji',
      'Konsultacja 400 zł · bez skierowania',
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
        desc: 'Wychodzisz z jasną diagnozą, receptą lub planem leczenia jednego dnia oraz dokładną informacją o dalszych krokach.',
      },
    ],
    faq: [
        {
          q: "Czy przed pierwszą wizytą u proktologa trzeba robić lewatywę?",
          a: "W większości przypadków nie. Przed konsultacją wystarczy zwykła higiena ciepłą wodą i naturalne wypróżnienie, a jeśli się nie uda — nie trzeba odwoływać wizyty. Przy silnym bólu lub podejrzeniu szczeliny odbytu samodzielne wlewki są wręcz niewskazane. Specjalne przygotowanie dotyczy wyłącznie planowanej rektoskopii.",
        },
        {
          q: "Czy badanie u proktologa boli i jak wygląda w gabinecie?",
          a: "Badanie palcem (per rectum) oraz krótkie wziernikowanie (anoskopia) trwają kilkadziesiąt sekund i wywołują głównie lekki ucisk. Badanie odbywa się w komfortowej pozycji na boku, w jednorazowej spódniczce ochronnej i z dużą ilością żelu znieczulającego. Przy ostrym bólu lekarz ogranicza badanie do niezbędnego minimum.",
        },
        {
          q: "Jak przygotować się do konsultacji proktologicznej (dieta, depilacja, leki)?",
          a: "Na 1–2 dni przed wizytą unikaj ciężkostrawnych, wzdymających potraw oraz ostrych przypraw i pij dużo wody. Wystarczy zwykłe podmycie delikatnym środkiem — depilacja nie jest wymagana. Zabierz ze sobą wyniki wcześniejszych badań oraz listę przyjmowanych leków, zwłaszcza przeciwzakrzepowych.",
        },
        {
          q: "Czym różnią się hemoroidy od szczeliny odbytu?",
          a: "Hemoroidy dają najczęściej bezbolesne krwawienie jasnoczerwoną krwią, świąd lub wypadanie guzków, a ostry ból pojawia się dopiero przy zakrzepie brzeżnym. Szczelina odbytu to bolesne pęknięcie błony śluzowej, które wywołuje silny, piekący ból w trakcie wypróżnienia i przez kilka godzin po wyjściu z toalety. Dokładną przyczynę objawów lekarz ustala podczas krótkiego badania.",
        },
        {
          q: "Kiedy objawy proktologiczne wymagają pilnej konsultacji lekarskiej?",
          a: "Pilnej oceny wymaga nagły, silny ból z wyczuwalnym twardym guzkiem przy odbycie. Zgłoś się niezwłocznie także przy nawracających krwawieniach, wycieku ropnym, bolesnym obrzęku z gorączką lub gdy ból nie mija mimo leków z apteki. Szybka wizyta pozwala od razu wdrożyć leczenie dające ulgę.",
        },
        {
          q: "Czy laserowe leczenie (LHP, FiLaC, SiLaC) wymaga szpitala i kiedy wraca się do pracy?",
          a: "Małoinwazyjne zabiegi laserowe na hemoroidy, przetoki czy torbiel pilonidalną wykonuje się w znieczuleniu miejscowym bez pobytu w szpitalu. Pacjent wraca do domu tego samego dnia po krótkiej obserwacji. Większość osób podejmuje pracę biurową i lekkie obowiązki już po 1–2 dniach.",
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
      'Skleroterapia i laseroterapia jednego dnia',
      'Konsultacja 400 zł · bez skierowania',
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
          q: "Czy przed wizytą lub usuwaniem pajączków potrzebne jest badanie USG Doppler?",
          a: "Tak, ocena wydolności zastawek i sprawdzenie, czy krew nie cofa się w żyłach, to podstawa bezpiecznego leczenia żylaków i pajączków. Badanie USG Doppler jest całkowicie bezbolesne i trwa kilkanaście minut. Nie wymaga bycia na czczo i można je wykonać od razu na pierwszej wizycie.",
        },
        {
          q: "Czym różnią się skleroterapia i CLaCS od laserowego leczenia żylaków (EVLT)?",
          a: "Laser EVLT zamyka od wewnątrz główne chore pnie żylne w znieczuleniu miejscowym. Skleroterapia (piankowa lub płynowa) oraz metoda CLaCS (chłodzenie skóry, laser i skleroterapia) służą do zamykania mniejszych dopływów, żył siatkowatych i pajączków. Dobór metody zależy od wyniku badania USG Doppler.",
        },
        {
          q: "Jak długo trzeba nosić pończochę uciskową po zabiegu na żylaki?",
          a: "Po skleroterapii pończochę uciskową nosi się zwykle od kilku dni do 2–3 tygodni, początkowo w dzień i w nocy, a potem tylko w dzień. Po zabiegu laserowym EVLT czas noszenia wynosi przeważnie 2–4 tygodnie. Przy zamykaniu drobnych pajączków metodą CLaCS pończocha najczęściej nie jest potrzebna.",
        },
        {
          q: "Kiedy po zabiegu można wrócić do pracy, na siłownię i basen?",
          a: "Spacery są wskazane bezpośrednio po wyjściu z gabinetu, ponieważ pobudzają krążenie w nogach. Do pracy siedzącej lub biurowej pacjenci wracają zwykle już następnego dnia. Z intensywnym treningiem siłowym, bieganiem, sauną i basenem należy wstrzymać się około 2–4 tygodni.",
        },
        {
          q: "Czy po laserowym usunięciu żylaków lub skleroterapii można lecieć samolotem?",
          a: "Ze względu na długie siedzenie i większe ryzyko zakrzepicy dalekie loty najlepiej odłożyć o 2–4 tygodnie, aż do kontroli lekarskiej. Jeśli wcześniejsza podróż jest konieczna, lekarz dobiera indywidualną ochronę: pończochę uciskową, ćwiczenia stóp w trakcie lotu oraz ewentualne leki przeciwzakrzepowe. Zawsze poinformuj lekarza o planowanym wylocie już podczas kwalifikacji.",
        },
        {
          q: "Czy zabiegi wykonuje się latem i kiedy po nich można się opalać?",
          a: "Zabiegi na żylaki i pajączki są bezpieczne przez cały rok, także w cieplejszych miesiącach. Po skleroterapii i laserze należy jednak chronić skórę przed słońcem i solarium przez 4–6 tygodni. Podczas wchłaniania drobnych zasinień promieniowanie UV sprzyja powstawaniu trudnych do usunięcia przebarwień.",
        },
      ],
    bottomCtaTitle: 'Gotowy na diagnostykę żył i lekkie nogi?',
  },
  'chirurgia-ogolna': {
    heroTitle: 'Chirurgia jednego dnia — szybkie i bezpieczne zabiegi ambulatoryjne',
    heroSubtitle:
      'Konsultacje chirurgiczne, usuwanie znamion z badaniem wycinka, tłuszczaków i leczenie wrastających paznokci u lek. Jana Bujoka. Wracasz do domu tego samego dnia.',
    bookingServiceId: 'srv-konsultacja-chirurgiczna',
    trustPills: [
      'Zabiegi jednego dnia w znieczuleniu miejscowym',
      'Badanie histopatologiczne zmian skórnych',
      'Konsultacja 400 zł · bez skierowania',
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
          'Krótki zabieg w znieczuleniu miejscowym dający szybką ulgę w bólu oraz proste zalecenia pielęgnacji.',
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
        title: 'Zabieg jednego dnia w znieczuleniu miejscowym',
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
          q: "Czy chirurgiczne usunięcie znamienia, tłuszczaka lub wrastającego paznokcia boli?",
          a: "Sam zabieg jest bezbolesny dzięki znieczuleniu miejscowemu — odczuwalne bywa tylko krótkie ukłucie na początku i delikatny dotyk. Po ustąpieniu znieczulenia przez pierwsze 24–48 godzin może pojawić się łagodna tkliwość rany. Z łatwością łagodzą ją standardowe leki przeciwbólowe dostępne bez recepty.",
        },
        {
          q: "Kiedy po wycięciu zmiany można myć i moczyć zszytą ranę?",
          a: "Świeżo zszytej rany nie należy moczyć przez pierwsze 5–7 dni, aż naskórek szczelnie zasklepi linię cięcia. Pod prysznicem ranę zabezpiecz jałowym opatrunkiem wodoszczelnym. Jeśli opatrunek się zamoczy, od razu zmień go na suchy i zdezynfekuj okolicę szwów.",
        },
        {
          q: "Po ilu dniach zdejmuje się szwy i czy zostaje duża blizna?",
          a: "Szwy na twarzy i szyi zdejmuje się zwykle po 4–7 dniach, na tułowiu i kończynach po 7–14 dniach, a przy wrastającym paznokciu po 7–14 dniach (o ile nie użyto szwów rozpuszczalnych). Świeża blizna jest początkowo różowa, ale w ciągu kilku miesięcy wyraźnie blednie i mięknie. Po zagojeniu warto stosować żele silikonowe i krem z filtrem UV.",
        },
        {
          q: "Jak długo czeka się na wynik badania histopatologicznego po usunięciu znamienia?",
          a: "Każde wycięte chirurgicznie znamię skórne lub niepokojąca zmiana trafia rutynowo do badania histopatologicznego, aby potwierdzić jej łagodny charakter. Na gotowy wynik czeka się zazwyczaj od 2 do 3 tygodni. Po otrzymaniu opisu lekarz omawia go z pacjentem.",
        },
        {
          q: "Kiedy trzeba zbadać lub wyciąć pieprzyk (zasada ABCDE)?",
          a: "Pilnej oceny dermatoskopowej i ewentualnego wycięcia wymagają znamiona wykazujące cechy ABCDE: asymetrię, nierówne lub poszarpane brzegi oraz niejednolity kolor. Niepokój powinny wzbudzić też średnica powyżej 6 mm i szybka zmiana wyglądu, swędzenie lub krwawienie. Takie pieprzyki najlepiej zbadać u lekarza bez zwłoki.",
        },
        {
          q: "Tłuszczak czy kaszak — kiedy wskazane jest usunięcie zmiany podskórnej?",
          a: "Zmianę podskórną warto usunąć chirurgicznie, gdy wyraźnie się powiększa lub powoduje ucisk i dyskomfort pod ubraniem. Wskazaniem są również nawracające stany zapalne, częste przy kaszakach, oraz wszelkie wątpliwości diagnostyczne. Zabieg trwa kilkanaście minut w znieczuleniu miejscowym.",
        },
      ],
    bottomCtaTitle: 'Gotowy na konsultację chirurgiczną?',
  },
};

export default async function KategoriaPage({ params }: Props) {
  const { kategoria } = await params;
  if (kategoria === 'medycyna-estetyczna') {
    redirect('/medycyna-estetyczna');
  }
  const theme = getCategoryTheme(kategoria);
  if (!theme) notFound();

  const services = await getServicesByCategory(kategoria);
  const flow = CATEGORY_FLOWS[kategoria] ?? null;
  const isProk = kategoria === 'proktologia';
  const isFleb = kategoria === 'zylaki-naczynka';
  const isChir = kategoria === 'chirurgia-ogolna';

  if (isProk) {
    return <ProktologiaFullPage services={services} />;
  }

  if (isChir) {
    return (
      <div className="-mx-4 -my-8">
        <ChirurgiaOgolnaLandingClient embedded />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8">
      {isProk && (
        <section className="relative overflow-hidden rounded-3xl bg-[#1c2930] text-[#f4f3ef] shadow-2xl min-h-[320px] flex items-end">
          <CategoryParallaxPhoto
            src="/assets/hd_002.webp"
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
              Zacznij spokojnie, bez pośpiechu. Poniżej opisujemy najczęstsze objawy oraz nowoczesne metody leczenia — od pierwszej wizyty po zabiegi laserowe.
            </p>
            <div className="pt-2">
              <BioelectricWaitingRoomBadge variant="icon" />
            </div>
          </div>
        </section>
      )}
      {isFleb && (
        <section className="flebo-photo-frame relative overflow-hidden rounded-[32px] min-h-[340px] flex items-end text-white">
          <CategoryParallaxPhoto
            src="/assets/hd_005.webp"
            alt="Spokojna poczekalnia strefy Flebologii BM Clinic"
            className="absolute inset-0 h-full w-full object-cover opacity-90 contrast-[1.07] saturate-[1.08]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 72% 28%, rgba(167,139,250,0.18) 0%, rgba(18,16,52,0.52) 68%, rgba(12,11,38,0.84) 100%), linear-gradient(112deg, rgba(16,15,48,0.92) 0%, rgba(35,33,69,0.68) 46%, rgba(67,56,202,0.22) 78%, rgba(16,15,48,0.48) 100%)',
            }}
          />
          <div className="relative z-10 w-full p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-xl">
              <span className="inline-flex items-center gap-2 rounded-[12px] border border-white/30 bg-white/12 backdrop-blur-md px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-100 shadow-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-200" />
                02 / FLEBOLOGIA · ŻYLAKI I NACZYNKA
              </span>
              <h2 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-normal text-white leading-tight drop-shadow-md">
                Twoje nogi{' '}
                <em className="not-italic text-indigo-200">zasługują na lekkość.</em>
              </h2>
              <p className="text-sm text-indigo-100/90 leading-relaxed max-w-xl">
                Badanie USG żył nóg, laserowe leczenie żylaków i zamykanie pajączków w jednym miejscu — bez pobytu w szpitalu.
              </p>
              <div className="pt-2">
                <BioelectricWaitingRoomBadge variant="icon" />
              </div>
            </div>

            {/* Subtle highlighted lower-limb vascular visual card */}
            <div className="hidden md:block shrink-0 flebo-photo-frame w-44 h-44 rounded-[22px] rotate-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mcml/images/pajaczki-anatomia-pelna.webp"
                alt="Anatomia żył kończyn dolnych i pajączków naczyniowych"
                className="h-full w-full object-cover contrast-[1.08] saturate-[1.12]"
              />
              <span className="pointer-events-none absolute bottom-2 left-2 right-2 z-10 text-center rounded-[10px] bg-[#19183e]/75 backdrop-blur-sm px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-indigo-100">
                Obrazowanie żył
              </span>
            </div>
          </div>
        </section>
      )}
      {isChir && (
        <section className="relative overflow-hidden rounded-3xl bg-[#1c2930] text-[#f4f3ef] shadow-2xl min-h-[320px] flex items-end">
          <CategoryParallaxPhoto
            src="/assets/hd_006.webp"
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
              03 / CHIRURGIA JEDNEGO DNIA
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
        style={isFleb ? undefined : { background: 'var(--cat-card-bg)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 ${isFleb ? "rounded-[12px]" : "rounded-full"} px-3 py-1 text-[11px] font-bold uppercase tracking-widest`}
            style={{ background: 'var(--cat-accent-light)', color: 'var(--cat-accent)' }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            Specjalizacja Kliniczna BM Clinics
          </span>
          {!isProk && !isFleb && <BioelectricWaitingRoomBadge variant="icon" className="ml-auto" />}
          {flow && (
            <span
              className={`inline-flex items-center gap-1.5 ${isFleb ? "rounded-[12px]" : "rounded-full"} px-3 py-1 text-[11px] font-medium`}
              style={{
                background: 'var(--cat-secondary-bg)',
                border: '1px solid var(--cat-secondary-border)',
                color: 'var(--cat-secondary-text)',
              }}
            >
              <MapPin className="h-3 w-3" style={{ color: 'var(--cat-accent)' }} />
              ul. Targowa 44, Warszawa · bezpłatny parking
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
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              href={`/rezerwacja?serviceId=${flow.bookingServiceId}`}
              className={isProk ? "prok-glow-pill is-primary !px-5 !py-3 !text-sm" : isFleb ? "flebo-pill-btn is-primary !px-6 !py-3 !text-sm" : isChir ? "chir-glow-pill is-primary !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-lg transition hover:opacity-95"}
              style={isFleb ? undefined : { background: 'var(--cat-cta-bg)', color: 'var(--cat-cta-text)' }}
            >
              <Calendar className="h-4 w-4" />
              Umów konsultację online
            </Link>
            <a
              href="tel:+48510432361"
              className={isProk ? "prok-glow-pill !px-5 !py-3 !text-sm" : isFleb ? "flebo-pill-btn !px-6 !py-3 !text-sm" : isChir ? "chir-glow-pill !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"}
              style={isFleb ? undefined : {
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
      {isFleb && <FlebologiaPlatformClient embedded />}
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
      {isFleb ? (
        <FlebologiaServiceShowcase services={services} />
      ) : (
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
                  className="mt-6 pt-4 flex flex-wrap items-center justify-between gap-3.5"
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
  
  
      )}

      <MobileCartPreview
        variant={isProk ? 'prok' : isFleb ? 'fleb' : isChir ? 'chir' : 'default'}
        specialtyLabel={theme.label}
      />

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
                className={isFleb ? "flebo-glass-card rounded-3xl p-5 space-y-2" : isChir ? "chir-steel-panel rounded-2xl p-5 space-y-2" : "glass-card p-5 space-y-2"}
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
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2
              className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold flex items-center gap-2"
              style={{ color: 'var(--cat-text)' }}
            >
              <HelpCircle className="h-6 w-6" style={{ color: 'var(--cat-accent)' }} />
              Najczęstsze pytania pacjentów (FAQ)
            </h2>
            <Link
              href={isProk ? '/faq?dziedzina=proktologia' : isFleb ? '/faq?dziedzina=flebologia' : isChir ? '/faq?dziedzina=chirurgia' : '/faq'}
              className="text-xs font-semibold hover:underline inline-flex items-center gap-1"
              style={{ color: 'var(--cat-accent)' }}
            >
              Pytania: {theme.label} (FAQ) <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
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
              ul. Targowa 44, Warszawa · Pon–Pt 8:00–20:00 · Bezpłatny parking pod kliniką.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 shrink-0">
            <Link
              href={`/rezerwacja?serviceId=${flow.bookingServiceId}`}
              className={isFleb ? "flebo-pill-btn is-primary !px-6 !py-3 !text-sm" : isChir ? "chir-glow-pill is-primary !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-95"}
              style={isFleb ? undefined : { background: 'var(--cat-cta-bg)', color: 'var(--cat-cta-text)' }}
            >
              <Calendar className="h-4 w-4" />
              Rezerwuj online
            </Link>
            <a
              href="tel:+48510432361"
              className={isProk ? "prok-glow-pill !px-5 !py-3 !text-sm" : isFleb ? "flebo-pill-btn !px-6 !py-3 !text-sm" : isChir ? "chir-glow-pill !px-5 !py-3 !text-sm" : "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition hover:opacity-90"}
              style={isFleb ? undefined : {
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
