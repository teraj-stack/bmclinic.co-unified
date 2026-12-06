import { prisma } from './prisma';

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
    "fullDescription": "Wizyta obejmuje wywiad, delikatne badanie oraz omówienie leczenia. Lekarz wyjaśnia każdy krok badania i ewentualnego zabiegu."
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
    "name": "Laserowa plastyka okolicy odbytu (Usuwanie fałdów okołoodbytniczych)",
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
    "priceGrosze": 600000,
    "durationMin": 50,
    "seoSummary": "Małoinwazyjna laserowa ablacja torbieli włosowej (SiLaC) bez szerokiego wycinania tkanek i długiego gojenia otwartej rany.",
    "fullDescription": "Zabieg oczyszczenia i laserowego zamknięcia zatoki pilonidalnej przez niewielkie otwory w skórze. Pozwala szybko wrócić do siedzenia i codziennej aktywności."
  },
  {
    "id": "srv-rektoskopia",
    "slug": "rektoskopia",
    "categorySlug": "proktologia",
    "name": "Rektoskopia",
    "priceGrosze": 45000,
    "durationMin": 30,
    "seoSummary": "Dokładne badanie dolnego odcinka jelita pozwalające znaleźć przyczynę krwawień, polipów lub przewlekłych zmian.",
    "fullDescription": "Krótkie badanie endoskopowe z natychmiastowym omówieniem wyniku. Przed wizytą otrzymujesz prostą instrukcję przygotowania."
  },
  {
    "id": "srv-leczenie-hemoroidow-ambulatoryjne",
    "slug": "leczenie-hemoroidow-ambulatoryjne",
    "categorySlug": "proktologia",
    "name": "Leczenie hemoroidów (metody ambulatoryjne)",
    "priceGrosze": 80000,
    "durationMin": 45,
    "seoSummary": "Małoinwazyjne leczenie hemoroidów bez pobytu w szpitalu i z szybkim powrotem do codziennych zajęć.",
    "fullDescription": "Metodę (np. laser, podwiązanie lub skleroterapię) dobieramy do stopnia zaawansowania zmian. Większość pacjentów wraca do pracy po 1–2 dniach."
  },
  {
    "id": "srv-leczenie-szczeliny-odbytu",
    "slug": "leczenie-szczeliny-odbytu",
    "categorySlug": "proktologia",
    "name": "Leczenie szczeliny odbytu",
    "priceGrosze": 160000,
    "durationMin": 40,
    "seoSummary": "Skuteczne leczenie szczeliny odbytu (w tym toksyną botulinową) — szybka ulga w bólu, wygojenie rany i zapobieganie nawrotom.",
    "fullDescription": "Leczenie łączące terapię rozluźniającą, wskazówki dietetyczne oraz podanie toksyny botulinowej (1 600 zł), gdy leczenie zachowawcze nie wystarcza."
  },
  {
    "id": "srv-usuwanie-brodawek-okolicy-odbytu",
    "slug": "usuwanie-brodawek-okolicy-odbytu",
    "categorySlug": "proktologia",
    "name": "Usuwanie brodawek okolicy odbytu",
    "priceGrosze": 60000,
    "durationMin": 40,
    "seoSummary": "Bezbolesne usunięcie zmian skórnych okolicy odbytu w znieczuleniu miejscowym i bez pobytu w szpitalu.",
    "fullDescription": "Zmiany usuwamy w znieczuleniu miejscowym podczas jednej wizyty. Po zabiegu otrzymujesz proste zasady pielęgnacji i termin kontroli."
  },
  {
    "id": "srv-kontrola-po-zabiegu-proktologicznym",
    "slug": "kontrola-po-zabiegu-proktologicznym",
    "categorySlug": "proktologia",
    "name": "Kontrola po zabiegu proktologicznym",
    "priceGrosze": 20000,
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
    "fullDescription": "Lekarz bada nogi, ocenia objawy niewydolności żylnej i kwalifikuje do odpowiedniego leczenia żylaków lub zamykania pajączków."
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
    "name": "Laserowe zamykanie naczynek na nogach",
    "priceGrosze": 80000,
    "durationMin": 30,
    "seoSummary": "Laserowe zamykanie drobnych pajączków na nogach (CLaCS / laser naczyniowy) — szybko i bez pobytu w szpitalu.",
    "fullDescription": "Zabieg zamyka widoczne naczynka laserem naczyniowym lub metodą łączoną CLaCS z chłodzeniem skóry. Zależnie od liczby pajączków potrzebna bywa krótka seria."
  },
  {
    "id": "srv-zamykanie-naczynek-twarz",
    "slug": "zamykanie-naczynek-twarz",
    "categorySlug": "zylaki-naczynka",
    "name": "Laserowe zamykanie naczynek na twarzy",
    "priceGrosze": 45000,
    "durationMin": 30,
    "seoSummary": "Laserowe zamykanie pękniętych naczynek i zaczerwienień na twarzy dopasowane do typu skóry.",
    "fullDescription": "Przed zabiegiem sprawdzamy rodzaj skóry i wykluczamy świeżą opaleniznę. Po wizycie obowiązuje krem z filtrem UV."
  },
  {
    "id": "srv-kontrola-po-zabiegu-naczyniowym",
    "slug": "kontrola-po-zabiegu-naczyniowym",
    "categorySlug": "zylaki-naczynka",
    "name": "Kontrola po zabiegu naczyniowym",
    "priceGrosze": 20000,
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
    "name": "Laserowe opracowanie wrastającego paznokcia (laserowa ablacja macierzy)",
    "priceGrosze": 50000,
    "durationMin": 35,
    "seoSummary": "Laserowe opracowanie wrastającego paznokcia z laserową ablacją macierzy — wiąże się ze znacznie mniejszym bólem po zabiegu i szybkim powrotem do chodzenia.",
    "fullDescription": "Zabieg polega na precyzyjnym laserowym opracowaniu wrastającego brzegu płytki oraz laserowej ablacji fragmentu macierzy w znieczuleniu przewodowym palca. Metoda laserowa ogranicza uraz tkanek, dzięki czemu wiąże się ze znacznie mniejszym bólem pozabiegowym i niskim ryzykiem nawrotu. Po zabiegu wracasz do domu tego samego dnia z jasną instrukcją pielęgnacji stopy."
  },
  {
    "id": "srv-usuwanie-torbieli",
    "slug": "usuwanie-torbieli",
    "categorySlug": "chirurgia-ogolna",
    "name": "Usuwanie torbieli skórnych (kaszaków)",
    "priceGrosze": 65000,
    "durationMin": 45,
    "seoSummary": "Chirurgiczne wycięcie kaszaka lub torbieli z torebką w znieczuleniu miejscowym, aby uniknąć nawrotu.",
    "fullDescription": "Usuwamy zmianę wraz z jej torebką w warunkach sali zabiegowej. Po zabiegu zakładamy opatrunek i umawiamy kontrolę gojenia."
  },
  {
    "id": "srv-usuwanie-tluszczaka",
    "slug": "usuwanie-tluszczaka",
    "categorySlug": "chirurgia-ogolna",
    "name": "Usuwanie tłuszczaka",
    "priceGrosze": 70000,
    "durationMin": 45,
    "seoSummary": "Usunięcie tłuszczaka przez małe nacięcie skóry w znieczuleniu miejscowym i powrót do domu tego samego dnia.",
    "fullDescription": "Guzek podskórny usuwamy w całości podczas krótkiej wizyty w znieczuleniu miejscowym. Otrzymujesz proste instrukcje opatrunków i termin zdjęcia szwów."
  },
  {
    "id": "srv-kontrola-po-zabiegu-chirurgicznym",
    "slug": "kontrola-po-zabiegu-chirurgicznym",
    "categorySlug": "chirurgia-ogolna",
    "name": "Kontrola po zabiegu chirurgicznym",
    "priceGrosze": 20000,
    "durationMin": 20,
    "seoSummary": "Sprawdzenie gojenia rany po zabiegu oraz bezpieczne zdjęcie szwów.",
    "fullDescription": "Lekarz ogląda gojącą się skórę, zdejmuje szwy i sprawdza wynik badania wycinka. Zgłoś się wcześniej, jeśli pojawi się ból lub obrzęk."
  }
];

export async function getServicesCatalog(): Promise<CatalogService[]> {
  try {
    const { getCmsState } = await import('./cmsStore');
    const cms = getCmsState();
    if (cms.services && cms.services.length > 0) {
      return cms.services;
    }
  } catch {
    // ignore
  }

  if (process.env.DATABASE_URL) {
    try {
      const dbServices = await prisma.service.findMany({
        orderBy: [{ categorySlug: 'asc' }, { name: 'asc' }],
      });
      if (dbServices.length > 0) return dbServices;
    } catch {
      // Fallback to local catalog when DB is unreachable
    }
  }
  return FALLBACK_SERVICES;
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
