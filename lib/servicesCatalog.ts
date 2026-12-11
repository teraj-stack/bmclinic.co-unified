import { prisma } from './prisma';
import { getTeleporadaById } from './teleporadyCatalog';

export interface CatalogService {
  id: string;
  slug: string;
  categorySlug: string;
  name: string;
  priceGrosze: number;
  durationMin: number;
  seoSummary: string;
  fullDescription: string;
}

export interface CatalogDoctor {
  id: string;
  name: string;
  specialization: string;
  workStartHour: number;
  workEndHour: number;
}

export const FALLBACK_DOCTORS: CatalogDoctor[] = [
  {
    id: 'dr-jan-bujok',
    name: 'Jan Bujok',
    specialization: 'chirurg, specjalista chirurgii ogólnej, flebolog, proktolog',
    workStartHour: 9,
    workEndHour: 19,
  },
];

export const FALLBACK_SERVICES: CatalogService[] = [
  {
    "id": "srv-konsultacja-proktologiczna",
    "slug": "konsultacja-proktologiczna",
    "categorySlug": "proktologia",
    "name": "Konsultacja proktologiczna",
    "priceGrosze": 40000,
    "durationMin": 30,
    "seoSummary": "Rozmowa z lekarzem, delikatne badanie i jasny plan dalszego leczenia w dyskretnych warunkach.",
    "fullDescription": "Wizyta obejmuje wywiad, delikatne badanie w pozycji bocznej oraz omówienie dalszego planu leczenia. Lekarz wyjaśnia każdy krok badania i ewentualnego zabiegu."
  },
  {
    "id": "srv-anoskopia",
    "slug": "anoskopia",
    "categorySlug": "proktologia",
    "name": "Konsultacja proktologiczna z anoskopią",
    "priceGrosze": 45000,
    "durationMin": 30,
    "seoSummary": "Konsultacja z krótkim wziernikowaniem końcowego odcinka odbytu — pozwala dokładnie ocenić hemoroidy, szczelinę lub stan zapalny.",
    "fullDescription": "Delikatne badanie trwające kilka minut w znieczulającym żelu w ramach konsultacji proktologicznej. Nie wymaga lewatywy — wystarczy zwykła higiena przed wizytą."
  },
  {
    "id": "srv-rektoskopia",
    "slug": "rektoskopia",
    "categorySlug": "proktologia",
    "name": "Rektoskopia z konsultacją",
    "priceGrosze": 55000,
    "durationMin": 35,
    "seoSummary": "Konsultacja z dokładnym badaniem dolnego odcinka jelita pozwalającym ocenić przyczynę krwawień, polipów lub przewlekłych zmian.",
    "fullDescription": "Krótkie badanie endoskopowe z natychmiastowym omówieniem wyniku i planem postępowania. Przed wizytą otrzymujesz prostą instrukcję przygotowania."
  },
  {
    "id": "srv-leczenie-hemoroidow-ambulatoryjne",
    "slug": "leczenie-hemoroidow-ambulatoryjne",
    "categorySlug": "proktologia",
    "name": "Ambulatoryjne leczenie hemoroidów metodą Barrona (jeden guzek)",
    "priceGrosze": 80000,
    "durationMin": 30,
    "seoSummary": "Małoinwazyjne, bezbolesne podwiązanie guzka hemoroidalnego metodą Barrona bez pobytu w szpitalu.",
    "fullDescription": "Ambulatoryjne założenie opaski gumowej (metoda Barrona) na jeden guzek krwawniczy w trakcie krótkiej wizyty, pozwalające wrócić do codziennych zajęć następnego dnia."
  },
  {
    "id": "srv-laserowe-leczenie-hemoroidow",
    "slug": "laserowe-leczenie-hemoroidow",
    "categorySlug": "proktologia",
    "name": "Laserowe leczenie hemoroidów (LHP)",
    "priceGrosze": 600000,
    "durationMin": 45,
    "seoSummary": "Małoinwazyjny zabieg laserowy (LHP) zamykający guzki krwawnicze od wewnątrz bez rozległych nacięć i z szybkim powrotem do domu.",
    "fullDescription": "Zabieg laserowego leczenia hemoroidów (LHP) wykonywany w ramach chirurgii jednego dnia. Włókno laserowe obkurcza sploty naczyniowe od środka, oszczędzając śluzówkę oraz mięśnie zwieracze."
  },
  {
    "id": "srv-laserowe-leczenie-przetoki-okoloodbytniczej",
    "slug": "laserowe-leczenie-przetoki-okoloodbytniczej",
    "categorySlug": "proktologia",
    "name": "Leczenie przetoki okołoodbytniczej (FiLaC)",
    "priceGrosze": 700000,
    "durationMin": 60,
    "seoSummary": "Precyzyjne laserowe zamknięcie kanału przetoki okołoodbytniczej z pełną ochroną mięśni zwieraczy odbytu.",
    "fullDescription": "Małoinwazyjna procedura laserowa (FiLaC) zamykająca światło przetoki radialnym włóknem laserowym od wewnątrz, minimalizując uraz tkanek i chroniąc mięśnie zwieracze."
  },
  {
    "id": "srv-leczenie-szczeliny-odbytu-toksyna-botulinowa",
    "slug": "leczenie-szczeliny-odbytu-toksyna-botulinowa",
    "categorySlug": "proktologia",
    "name": "Leczenie szczeliny odbytu toksyną botulinową",
    "priceGrosze": 160000,
    "durationMin": 30,
    "seoSummary": "Celowane podanie toksyny botulinowej znoszące bolesny skurcz zwieracza i umożliwiające spokojne wygojenie szczeliny odbytu.",
    "fullDescription": "Krótka, małoinwazyjna procedura polegająca na czasowym rozluźnieniu nadmiernie napiętego mięśnia zwieracza wewnętrznego, co poprawia ukrwienie i przyspiesza gojenie szczeliny."
  },
  {
    "id": "srv-laserowa-plastyka-okolicy-odbytu",
    "slug": "laserowa-plastyka-okolicy-odbytu",
    "categorySlug": "proktologia",
    "name": "Laserowa plastyka okolicy odbytu (usunięcie fałdów okołoodbytniczych)",
    "priceGrosze": 200000,
    "durationMin": 40,
    "seoSummary": "Precyzyjne laserowe usunięcie fałdów skórnych okolicy odbytu w znieczuleniu miejscowym bez rozległych blizn.",
    "fullDescription": "Małoinwazyjna laserowa korekta fałdów okołoodbytniczych poprawiająca higienę i komfort codzienny, wykonywana ambulatoryjnie w znieczuleniu miejscowym."
  },
  {
    "id": "srv-laserowe-leczenie-torbieli-wlosowej",
    "slug": "laserowe-leczenie-torbieli-wlosowej",
    "categorySlug": "proktologia",
    "name": "Laserowe leczenie torbieli włosowej (SiLaC)",
    "priceGrosze": 620000,
    "durationMin": 50,
    "seoSummary": "Małoinwazyjna laserowa ablacja torbieli włosowej (SiLaC) bez szerokiego wycinania tkanek i długiego gojenia otwartej rany.",
    "fullDescription": "Zabieg oczyszczenia i laserowego zamknięcia zatoki pilonidalnej przez niewielkie otwory w skórze. Pozwala szybko wrócić do siedzenia i codziennej aktywności."
  },
  {
    "id": "srv-usuwanie-brodawek-okolicy-odbytu",
    "slug": "usuwanie-brodawek-okolicy-odbytu",
    "categorySlug": "proktologia",
    "name": "Usunięcie pojedynczej, małej brodawki okolicy odbytu",
    "priceGrosze": 90000,
    "durationMin": 35,
    "seoSummary": "Precyzyjne usunięcie pojedynczej, małej brodawki okolicy odbytu w znieczuleniu miejscowym i bez pobytu w szpitalu.",
    "fullDescription": "Zmianę usuwamy delikatnie w znieczuleniu miejscowym podczas jednej wizyty ambulatoryjnej. Po zabiegu otrzymujesz proste zasady pielęgnacji i termin kontroli."
  },
  {
    "id": "srv-kontrola-po-zabiegu-proktologicznym",
    "slug": "kontrola-po-zabiegu-proktologicznym",
    "categorySlug": "proktologia",
    "name": "Kontrola po zabiegu proktologicznym",
    "priceGrosze": 25000,
    "durationMin": 20,
    "seoSummary": "Wizyta kontrolna po zabiegu — sprawdzenie gojenia i omówienie dalszych zaleceń.",
    "fullDescription": "Lekarz ocenia gojenie rany i odpowiada na pytania po zabiegu. Zabierz ze sobą kartę informacyjną z poprzedniej wizyty."
  },
  {
    "id": "srv-konsultacja-flebologiczna",
    "slug": "konsultacja-fleboologiczna",
    "categorySlug": "zylaki-naczynka",
    "name": "Konsultacja flebologiczna",
    "priceGrosze": 40000,
    "durationMin": 30,
    "seoSummary": "Konsultacja lekarska z oceną żylaków i pajączków oraz indywidualnym planem leczenia.",
    "fullDescription": "Lekarz bada nogi, ocenia objawy niewydolności żylnej i kwalifikuje do odpowiedniego leczenia żylaków lub laserowego zamykania pajączków."
  },
  {
    "id": "srv-usg-doppler-zyl-konczyn",
    "slug": "usg-doppler-zyl-konczyn",
    "categorySlug": "zylaki-naczynka",
    "name": "Konsultacja flebologiczna z USG Doppler",
    "priceGrosze": 45000,
    "durationMin": 40,
    "seoSummary": "Pełna konsultacja flebologiczna z bezbolesnym badaniem USG Duplex Doppler żył kończyn dolnych na jednej wizycie.",
    "fullDescription": "Kompleksowa ocena kliniczna wraz z badaniem USG Doppler sprawdzającym drożność żył i pracę zastawek przed laserowym leczeniem żylaków lub skleroterapią."
  },
  {
    "id": "srv-laseroterapia-naczyniowa",
    "slug": "laseroterapia-naczyniowa",
    "categorySlug": "zylaki-naczynka",
    "name": "Laserowe leczenie żylaków (EVLT/EVLA)",
    "priceGrosze": 450000,
    "durationMin": 60,
    "seoSummary": "Małoinwazyjne laserowe leczenie żylaków (EVLT/EVLA) w znieczuleniu miejscowym bez cięcia w pachwinie i bez hospitalizacji.",
    "fullDescription": "Wewnątrzżylna ablacja laserowa (EVLT/EVLA) zamykająca niewydolny pień żylny światłowodem od wewnątrz pod kontrolą USG. Powrót do spacerów bezpośrednio po zabiegu."
  },
  {
    "id": "srv-skleroterapia-zylakow",
    "slug": "skleroterapia-zylakow",
    "categorySlug": "zylaki-naczynka",
    "name": "Skleroterapia",
    "priceGrosze": 80000,
    "durationMin": 45,
    "seoSummary": "Zamykanie chorych żył, dopływów i żylaków cienką igłą bez operacji i z szybkim powrotem do chodzenia.",
    "fullDescription": "Do wnętrza chorego naczynia podajemy bezpieczny preparat zamykający żyłę (skleroterapia płynowa lub piankowa pod USG). Po zabiegu zalecamy spacer oraz dobraną pończochę uciskową."
  },
  {
    "id": "srv-mikroflebektomia-piankowa",
    "slug": "mikroflebektomia-piankowa",
    "categorySlug": "zylaki-naczynka",
    "name": "Mikroflebektomia piankowa",
    "priceGrosze": 250000,
    "durationMin": 50,
    "seoSummary": "Małoinwazyjne usunięcie poszerzonych, krętych żylaków przez mikronakłucia 1–2 mm bez szwów skórnych.",
    "fullDescription": "Zabieg w znieczuleniu miejscowym łączący usunięcie widocznych splotów żylakowych przez mikronakłucia z precyzyjnym domknięciem dopływów, zapewniający szybki powrót do codzienności."
  },
  {
    "id": "srv-zamykanie-naczynek-nog",
    "slug": "zamykanie-naczynek-nog",
    "categorySlug": "zylaki-naczynka",
    "name": "Laserowe zamykanie naczynek na nogach (mały obszar)",
    "priceGrosze": 100000,
    "durationMin": 35,
    "seoSummary": "Laserowe zamykanie drobnych naczynek i pajączków na nogach (mały obszar) — szybko i bez pobytu w szpitalu.",
    "fullDescription": "Precyzyjne laserowe zamknięcie widocznych naczynek na małym obszarze kończyn dolnych (CLaCS / laser naczyniowy) z chłodzeniem skóry i szybkim powrotem do aktywności."
  },
  {
    "id": "srv-zamykanie-naczynek-twarz",
    "slug": "zamykanie-naczynek-twarz",
    "categorySlug": "zylaki-naczynka",
    "name": "Laserowe zamykanie naczynek na twarzy (mały obszar)",
    "priceGrosze": 50000,
    "durationMin": 30,
    "seoSummary": "Laserowe zamykanie pękniętych naczynek i zaczerwienień na twarzy (mały obszar) dopasowane do fototypu skóry.",
    "fullDescription": "Przed zabiegiem sprawdzamy fototyp skóry i wykluczamy świeżą opaleniznę. Po wizycie obowiązuje krem z filtrem UV SPF 50+."
  },
  {
    "id": "srv-kontrola-po-zabiegu-naczyniowym",
    "slug": "kontrola-po-zabiegu-naczyniowym",
    "categorySlug": "zylaki-naczynka",
    "name": "Kontrola po zabiegu naczyniowym",
    "priceGrosze": 25000,
    "durationMin": 20,
    "seoSummary": "Sprawdzenie efektów po zabiegu na żylaki lub pajączki oraz ustalenie dalszej pielęgnacji.",
    "fullDescription": "Lekarz ocenia zamknięte naczynia, sprawdza postęp gojenia i informuje, jak długo jeszcze stosować pończochę uciskową."
  },
  {
    "id": "srv-konsultacja-chirurgiczna",
    "slug": "konsultacja-chirurgiczna",
    "categorySlug": "chirurgia-ogolna",
    "name": "Konsultacja chirurgiczna",
    "priceGrosze": 40000,
    "durationMin": 30,
    "seoSummary": "Konsultacja chirurgiczna z oceną zmiany skórnej lub podskórnej i zaplanowaniem zabiegu.",
    "fullDescription": "Lekarz bada zmianę, omawia sposób laserowego lub chirurgicznego usunięcia w znieczuleniu miejscowym i odpowiada na pytania o bliznę oraz gojenie."
  },
  {
    "id": "srv-usuwanie-znamion-chirurgiczne",
    "slug": "usuwanie-znamion-chirurgiczne",
    "categorySlug": "chirurgia-ogolna",
    "name": "Laserowe i chirurgiczne usuwanie zmian skórnych",
    "priceGrosze": 50000,
    "durationMin": 40,
    "seoSummary": "Bezpieczne laserowe usuwanie zmian skórnych lub wycięcie chirurgiczne w znieczuleniu miejscowym (z badaniem histopatologicznym przy wskazaniach).",
    "fullDescription": "W zależności od charakteru zmiany wykonujemy precyzyjne laserowe usuwanie zmian skórnych lub wycięcie chirurgiczne w znieczuleniu miejscowym z oceną mikroskopową wycinka."
  },
  {
    "id": "srv-drobne-zabiegi-chirurgiczne",
    "slug": "drobne-zabiegi-chirurgiczne",
    "categorySlug": "chirurgia-ogolna",
    "name": "Zabiegi w znieczuleniu miejscowym",
    "priceGrosze": 50000,
    "durationMin": 40,
    "seoSummary": "Drobne zabiegi chirurgiczne jednego dnia w znieczuleniu miejscowym — bezpieczne warunki i szybki powrót do domu.",
    "fullDescription": "Ambulatoryjne zabiegi w znieczuleniu miejscowym bez pobytu w szpitalu. Zakres, przebieg i dokładną cenę zabiegu lekarz ustala z Tobą podczas konsultacji."
  },
  {
    "id": "srv-leczenie-wrastajacego-paznokcia",
    "slug": "leczenie-wrastajacego-paznokcia",
    "categorySlug": "chirurgia-ogolna",
    "name": "Laserowe opracowanie wrastającego paznokcia z ablacją macierzy",
    "priceGrosze": 100000,
    "durationMin": 35,
    "seoSummary": "Laserowe opracowanie wrastającego paznokcia z laserową ablacją macierzy — wiąże się ze znacznie mniejszym bólem po zabiegu i szybkim powrotem do chodzenia.",
    "fullDescription": "Zabieg polega na precyzyjnym laserowym opracowaniu wrastającego brzegu płytki oraz laserowej ablacji fragmentu macierzy w znieczuleniu przewodowym palca. Metoda laserowa ogranicza uraz tkanek, dzięki czemu wiąże się ze znacznie mniejszym bólem pozabiegowym i niskim ryzykiem nawrotu. Po zabiegu wracasz do domu tego samego dnia z jasną instrukcją pielęgnacji stopy."
  },
  {
    "id": "srv-usuwanie-torbieli",
    "slug": "usuwanie-torbieli",
    "categorySlug": "chirurgia-ogolna",
    "name": "Usunięcie kaszaka",
    "priceGrosze": 85000,
    "durationMin": 45,
    "seoSummary": "Chirurgiczne wycięcie kaszaka (torbieli skórnej) wraz z torebką w znieczuleniu miejscowym, aby uniknąć nawrotu.",
    "fullDescription": "Usuwamy kaszak wraz z jego torebką w warunkach sali zabiegowej w znieczuleniu miejscowym. Po zabiegu zakładamy opatrunek i umawiamy kontrolę gojenia."
  },
  {
    "id": "srv-usuwanie-tluszczaka",
    "slug": "usuwanie-tluszczaka",
    "categorySlug": "chirurgia-ogolna",
    "name": "Usunięcie tłuszczaka",
    "priceGrosze": 95000,
    "durationMin": 45,
    "seoSummary": "Usunięcie tłuszczaka przez małe nacięcie skóry w znieczuleniu miejscowym i powrót do domu tego samego dnia.",
    "fullDescription": "Guzek podskórny usuwamy w całości podczas krótkiej wizyty w znieczuleniu miejscowym. Otrzymujesz proste instrukcje opatrunków i termin zdjęcia szwów."
  },
  {
    "id": "srv-kontrola-po-zabiegu-chirurgicznym",
    "slug": "kontrola-po-zabiegu-chirurgicznym",
    "categorySlug": "chirurgia-ogolna",
    "name": "Kontrola po zabiegu chirurgicznym",
    "priceGrosze": 25000,
    "durationMin": 20,
    "seoSummary": "Sprawdzenie gojenia rany po zabiegu oraz bezpieczne zdjęcie szwów.",
    "fullDescription": "Lekarz ogląda gojącą się skórę, zdejmuje szwy i sprawdza wynik badania wycinka. Zgłoś się wcześniej, jeśli pojawi się ból lub obrzęk."
  }
];

export const E_WIZYTA_CATALOG_SERVICES: CatalogService[] = [
  {
    id: 'e-wizyta-proktologiczna',
    slug: 'e-wizyta-proktologiczna',
    categorySlug: 'proktologia',
    name: 'Teleporada proktologiczna (telefoniczna)',
    priceGrosze: getTeleporadaById('e-wizyta-proktologiczna')?.priceGrosze ?? 40000,
    durationMin: 20,
    seoSummary:
      'Rozmowa telefoniczna z lekarzem bez wychodzenia z domu: wywiad objawowy, analiza wyników, kwalifikacja do zabiegu laserowego LHP/FiLaC i e-recepta wg wskazań.',
    fullDescription:
      'Teleporada telefoniczna w BM Clinic: o wybranej godzinie lekarz dzwoni bezpośrednio na Twój numer telefonu. Omawiasz objawy, dotychczasowe badania, leczenie doraźne oraz plan kwalifikacji zabiegowej.',
  },
  {
    id: 'e-wizyta-flebologiczna',
    slug: 'e-wizyta-flebologiczna',
    categorySlug: 'zylaki-naczynka',
    name: 'Teleporada flebologiczna z omówieniem USG Doppler',
    priceGrosze: getTeleporadaById('e-wizyta-flebologiczna')?.priceGrosze ?? 30000,
    durationMin: 20,
    seoSummary:
      'Teleporada przy ciężkości i obrzękach nóg, szczegółowe omówienie wyniku USG Doppler, dobór kompresjoterapii oraz planu leczenia żył (EVLT / CLaCS / skleroterapia).',
    fullDescription:
      'Rozmowa telefoniczna z lekarzem o umówionej godzinie. Analiza objawów żylnych i wyników badań USG Doppler, dobór leczenia zachowawczego lub przygotowanie do zabiegu w klinice.',
  },
  {
    id: 'e-wizyta-chirurgiczna',
    slug: 'e-wizyta-chirurgiczna',
    categorySlug: 'chirurgia-ogolna',
    name: 'Teleporada chirurgiczna (telefoniczna)',
    priceGrosze: getTeleporadaById('e-wizyta-chirurgiczna')?.priceGrosze ?? 30000,
    durationMin: 20,
    seoSummary:
      'Wstępna kwalifikacja telefoniczna przed usunięciem znamion, tłuszczaków, kaszaków lub wrastającego paznokcia oraz zdalna kontrola gojenia po zabiegu.',
    fullDescription:
      'Konsultacja telefoniczna z chirurgiem bez dojazdu do gabinetu — omówienie wskazań do zabiegu jednego dnia, pielęgnacji rany oraz wystawienie e-recepty lub e-skierowania wg wskazań.',
  },
  {
    id: 'e-wizyta-estetyczna',
    slug: 'e-wizyta-estetyczna',
    categorySlug: 'medycyna-estetyczna',
    name: 'Teleporada — Medycyna estetyczna (telefoniczna)',
    priceGrosze: getTeleporadaById('e-wizyta-estetyczna')?.priceGrosze ?? 20000,
    durationMin: 20,
    seoSummary:
      'Teleporada przed zabiegami laserowymi i estetycznymi: omówienie oczekiwań, przeciwwskazań, przygotowania skóry oraz harmonogramu terapii przed ważną uroczystością.',
    fullDescription:
      'Rozmowa telefoniczna z lekarzem medycyny estetycznej o wybranej godzinie — bezpieczna weryfikacja przeciwwskazań do laserów i dobór spersonalizowanego planu zabiegów.',
  },
];

function ensureEWizytaInCatalog(list: CatalogService[]): CatalogService[] {
  const existingSlugs = new Set(list.map((s) => s.slug));
  const result = [...list];

  for (const ev of E_WIZYTA_CATALOG_SERVICES) {
    if (existingSlugs.has(ev.slug)) continue;
    const firstIdxInCat = result.findIndex((s) => s.categorySlug === ev.categorySlug);
    if (firstIdxInCat >= 0) {
      // Insert right after the first consultation in this specialty
      result.splice(firstIdxInCat + 1, 0, ev);
    } else {
      result.push(ev);
    }
    existingSlugs.add(ev.slug);
  }

  return result;
}

export async function getServicesCatalog(): Promise<CatalogService[]> {
  try {
    const { getCmsState } = await import('./cmsStore');
    const cms = getCmsState();
    if (cms.services && cms.services.length > 0) {
      return ensureEWizytaInCatalog(cms.services);
    }
  } catch {
    // ignore
  }

  if (process.env.DATABASE_URL) {
    try {
      const dbServices = await prisma.service.findMany({
        orderBy: [{ categorySlug: 'asc' }, { name: 'asc' }],
      });
      if (dbServices.length > 0) return ensureEWizytaInCatalog(dbServices);
    } catch {
      // Fallback to local catalog when DB is unreachable
    }
  }
  return ensureEWizytaInCatalog(FALLBACK_SERVICES);
}

export async function getServicesByCategory(categorySlug: string): Promise<CatalogService[]> {
  const all = await getServicesCatalog();
  return all.filter((s) => s.categorySlug === categorySlug);
}

export async function getServiceBySlug(slug: string): Promise<CatalogService | null> {
  const all = await getServicesCatalog();
  return all.find((s) => s.slug === slug) ?? null;
}

export async function getServiceById(id: string): Promise<CatalogService | null> {
  const all = await getServicesCatalog();
  return all.find((s) => s.id === id || s.slug === id) ?? null;
}

export async function getDoctorsCatalog(): Promise<CatalogDoctor[]> {
  try {
    const { getCmsState } = await import('./cmsStore');
    const cms = getCmsState();
    if (cms.doctors && cms.doctors.length > 0) {
      return cms.doctors;
    }
  } catch {
    // ignore
  }

  if (process.env.DATABASE_URL) {
    try {
      const dbDoctors = await prisma.doctor.findMany({
        include: { user: true },
      });
      if (dbDoctors.length > 0) {
        return dbDoctors.map((d) => ({
          id: d.id,
          name: d.user.name ?? 'Jan Bujok',
          specialization: d.specialization || 'chirurg, specjalista chirurgii ogólnej, flebolog, proktolog',
          workStartHour: d.workStartHour,
          workEndHour: d.workEndHour,
        }));
      }
    } catch {
      // Fallback to local doctor catalog
    }
  }
  return FALLBACK_DOCTORS;
}
