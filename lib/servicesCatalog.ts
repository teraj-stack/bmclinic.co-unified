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
  // --- Proktologia ---
  {
    id: 'srv-konsultacja-proktologiczna',
    slug: 'konsultacja-proktologiczna',
    categorySlug: 'proktologia',
    name: 'Konsultacja proktologiczna',
    priceGrosze: 35000,
    durationMin: 30,
    seoSummary:
      
      'Rozmowa z lekarzem, delikatne badanie i jasny plan dalszego leczenia w dyskretnych warunkach.',
    fullDescription:
      
      'Wizyta obejmuje wywiad, badanie oraz omówienie leczenia. Lekarz wyjaśnia każdy krok badania i ewentualnego zabiegu.',
  },
  {
    id: 'srv-anoskopia',
    slug: 'anoskopia',
    categorySlug: 'proktologia',
    name: 'Anoskopia',
    priceGrosze: 40000,
    durationMin: 20,
    seoSummary:
      
      'Krótkie wziernikowanie końcowego odcinka odbytu — pozwala dokładnie ocenić hemoroidy, szczelinę lub stan zapalny.',
    fullDescription:
      
      'Delikatne badanie trwające kilka minut w znieczulającym żelu. Nie wymaga lewatywy — wystarczy zwykła higiena przed wizytą.',
  },
  {
    id: 'srv-rektoskopia',
    slug: 'rektoskopia',
    categorySlug: 'proktologia',
    name: 'Rektoskopia',
    priceGrosze: 45000,
    durationMin: 30,
    seoSummary:
      
      'Dokładne badanie dolnego odcinka jelita pozwalające znaleźć przyczynę krwawień, polipów lub przewlekłych zmian.',
    fullDescription:
      
      'Krótkie badanie endoskopowe z natychmiastowym omówieniem wyniku. Przed wizytą otrzymujesz prostą instrukcję przygotowania.',
  },
  {
    id: 'srv-leczenie-hemoroidow-ambulatoryjne',
    slug: 'leczenie-hemoroidow-ambulatoryjne',
    categorySlug: 'proktologia',
    name: 'Leczenie hemoroidów (metody ambulatoryjne)',
    priceGrosze: 80000,
    durationMin: 45,
    seoSummary:
      
      'Małoinwazyjne leczenie hemoroidów bez pobytu w szpitalu i z szybkim powrotem do codziennych zajęć.',
    fullDescription:
      
      'Metodę (np. laser, podwiązanie lub skleroterapię) dobieramy do stopnia zaawansowania zmian. Większość pacjentów wraca do pracy po 1–2 dniach.',
  },
  {
    id: 'srv-leczenie-szczeliny-odbytu',
    slug: 'leczenie-szczeliny-odbytu',
    categorySlug: 'proktologia',
    name: 'Leczenie szczeliny odbytu',
    priceGrosze: 70000,
    durationMin: 40,
    seoSummary:
      
      'Skuteczne leczenie szczeliny odbytu — szybka ulga w bólu, wygojenie rany i zapobieganie nawrotom.',
    fullDescription:
      
      'Leczenie łączące maści rozluźniające, wskazówki dietetyczne oraz nowoczesne zabiegi jednego dnia, gdy leki nie wystarczą.',
  },
  {
    id: 'srv-usuwanie-brodawek-okolicy-odbytu',
    slug: 'usuwanie-brodawek-okolicy-odbytu',
    categorySlug: 'proktologia',
    name: 'Usuwanie brodawek okolicy odbytu',
    priceGrosze: 60000,
    durationMin: 40,
    seoSummary:
      
      'Bezbolesne usunięcie zmian skórnych okolicy odbytu w znieczuleniu miejscowym i bez pobytu w szpitalu.',
    fullDescription:
      
      'Zmiany usuwamy w znieczuleniu miejscowym podczas jednej wizyty. Po zabiegu otrzymujesz proste zasady pielęgnacji i termin kontroli.',
  },
  {
    id: 'srv-laserowe-leczenie-hemoroidow',
    slug: 'laserowe-leczenie-hemoroidow',
    categorySlug: 'proktologia',
    name: 'Laserowe leczenie hemoroidów',
    priceGrosze: 600000,
    durationMin: 45,
    seoSummary:
      'Małoinwazyjny zabieg laserowy (LHP) zamykający guzki krwawnicze od wewnątrz bez rozległych nacięć i z szybkim powrotem do domu.',
    fullDescription:
      'Zabieg laserowego leczenia hemoroidów wykonywany w ramach chirurgii jednego dnia. Włókno laserowe obkurcza sploty naczyniowe od środka, oszczędzając śluzówkę oraz mięśnie zwieracze.',
  },
  {
    id: 'srv-laserowe-leczenie-przetoki-okoloodbytniczej',
    slug: 'laserowe-leczenie-przetoki-okoloodbytniczej',
    categorySlug: 'proktologia',
    name: 'Laserowe leczenie przetoki okołoodbytniczej',
    priceGrosze: 700000,
    durationMin: 60,
    seoSummary:
      'Precyzyjne laserowe zamknięcie kanału przetoki okołoodbytniczej z pełną ochroną mięśni zwieraczy odbytu.',
    fullDescription:
      'Małoinwazyjna procedura laserowa (FiLaC) zamykająca światło przetoki radialnym włóknem laserowym od wewnątrz, minimalizując uraz tkanek i skracając czas rekonwalescencji.',
  },
  {
    id: 'srv-laserowe-leczenie-torbieli-wlosowej',
    slug: 'laserowe-leczenie-torbieli-wlosowej',
    categorySlug: 'proktologia',
    name: 'Laserowe leczenie torbieli włosowej',
    priceGrosze: 600000,
    durationMin: 50,
    seoSummary:
      'Małoinwazyjna laserowa ablacja torbieli włosowej (SiLaC) bez szerokiego wycinania tkanek i długiego gojenia otwartej rany.',
    fullDescription:
      'Zabieg oczyszczenia i laserowego zamknięcia zatoki pilonidalnej przez niewielkie otwory w skórze. Pozwala szybko wrócić do siedzenia i codziennej aktywności.',
  },
  {
    id: 'srv-leczenie-szczeliny-odbytu-toksyna-botulinowa',
    slug: 'leczenie-szczeliny-odbytu-toksyna-botulinowa',
    categorySlug: 'proktologia',
    name: 'Leczenie szczeliny odbytu toksyną botulinową',
    priceGrosze: 160000,
    durationMin: 30,
    seoSummary:
      'Celowane podanie toksyny botulinowej znoszące bolesny skurcz zwieracza i umożliwiające spokojne wygojenie szczeliny odbytu.',
    fullDescription:
      'Krótka, małoinwazyjna procedura polegająca na czasowym rozluźnieniu nadmiernie napiętego mięśnia zwieracza wewnętrznego, co poprawia ukrwienie i przyspiesza gojenie szczeliny.',
  },
  {
    id: 'srv-kontrola-po-zabiegu-proktologicznym',
    slug: 'kontrola-po-zabiegu-proktologicznym',
    categorySlug: 'proktologia',
    name: 'Kontrola po zabiegu proktologicznym',
    priceGrosze: 20000,
    durationMin: 20,
    seoSummary:
      
      'Wizyta kontrolna po zabiegu — sprawdzenie gojenia i omówienie dalszych zaleceń.',
    fullDescription:
      
      'Lekarz ocenia gojenie rany i odpowiada na pytania po zabiegu. Zabierz ze sobą kartę informacyjną z poprzedniej wizyty.',
  },

  // --- Żylaki i naczynka ---
  {
    id: 'srv-konsultacja-flebologiczna',
    slug: 'konsultacja-fleboologiczna',
    categorySlug: 'zylaki-naczynka',
    name: 'Konsultacja flebologiczna',
    priceGrosze: 35000,
    durationMin: 30,
    seoSummary:
      
      'Konsultacja lekarska z oceną żylaków i pajączków oraz dobraniem badania USG Doppler i planu leczenia.',
    fullDescription:
      
      'Lekarz bada nogi, ocenia objawy i kwalifikuje do odpowiedniego leczenia żylaków lub zamykania pajączków.',
  },
  {
    id: 'srv-usg-doppler-zyl-konczyn',
    slug: 'usg-doppler-zyl-konczyn',
    categorySlug: 'zylaki-naczynka',
    name: 'USG Doppler żył kończyn dolnych',
    priceGrosze: 40000,
    durationMin: 40,
    seoSummary:
      
      'Bezbolesne badanie USG żył nóg, które sprawdza pracę zastawek przed leczeniem żylaków i pajączków.',
    fullDescription:
      
      'Badanie trwa kilkanaście minut i nie wymaga bycia na czczo. Wynik otrzymujesz i omawiasz od razu z lekarzem.',
  },
  {
    id: 'srv-zamykanie-naczynek-nog',
    slug: 'zamykanie-naczynek-nog',
    categorySlug: 'zylaki-naczynka',
    name: 'Zamykanie naczynek na nogach',
    priceGrosze: 42000,
    durationMin: 30,
    seoSummary:
      
      'Zamykanie drobnych pajączków na nogach laserem lub cienką igłą — szybko i bez pobytu w szpitalu.',
    fullDescription:
      
      'Zabieg zamyka widoczne naczynka laserem lub metodą skleroterapii. Zależnie od liczby pajączków potrzebna bywa krótka seria.',
  },
  {
    id: 'srv-zamykanie-naczynek-twarz',
    slug: 'zamykanie-naczynek-twarz',
    categorySlug: 'zylaki-naczynka',
    name: 'Zamykanie naczynek na twarzy',
    priceGrosze: 45000,
    durationMin: 30,
    seoSummary:
      
      'Laserowe zamykanie pękniętych naczynek i zaczerwienień na twarzy dopasowane do typu skóry.',
    fullDescription:
      
      'Przed zabiegiem sprawdzamy rodzaj skóry i wykluczamy świeżą opaleniznę. Po wizycie obowiązuje krem z filtrem UV.',
  },
  {
    id: 'srv-skleroterapia-zylakow',
    slug: 'skleroterapia-zylakow',
    categorySlug: 'zylaki-naczynka',
    name: 'Skleroterapia żylaków',
    priceGrosze: 45000,
    durationMin: 45,
    seoSummary:
      
      'Zamykanie chorych żył i żylaków cienką igłą bez operacji i z szybkim powrotem do chodzenia.',
    fullDescription:
      
      'Do wnętrza chorego naczynia podajemy bezpieczny preparat zamykający żyłę. Po zabiegu zalecamy spacer oraz dobraną pończochę uciskową.',
  },
  {
    id: 'srv-laseroterapia-naczyniowa',
    slug: 'laseroterapia-naczyniowa',
    categorySlug: 'zylaki-naczynka',
    name: 'Laseroterapia naczyniowa',
    priceGrosze: 40000,
    durationMin: 40,
    seoSummary:
      
      'Nowoczesne zamykanie drobnych naczynek światłem lasera bez nacięć skóry.',
    fullDescription:
      
      'Światło lasera zamyka poszerzone naczynko w trakcie krótkiej wizyty. Bezpośrednio po zabiegu skóra może być lekko zaróżowiona.',
  },
  {
    id: 'srv-kontrola-po-zabiegu-naczyniowym',
    slug: 'kontrola-po-zabiegu-naczyniowym',
    categorySlug: 'zylaki-naczynka',
    name: 'Kontrola po zabiegu naczyniowym',
    priceGrosze: 18000,
    durationMin: 20,
    seoSummary:
      
      'Sprawdzenie efektów po zabiegu na żylaki lub pajączki oraz ustalenie dalszej pielęgnacji.',
    fullDescription:
      
      'Lekarz ocenia zamknięte naczynia, sprawdza postęp gojenia i informuje, jak długo jeszcze stosować pończochę uciskową.',
  },

  // --- Chirurgia ogólna ---
  {
    id: 'srv-konsultacja-chirurgiczna',
    slug: 'konsultacja-chirurgiczna',
    categorySlug: 'chirurgia-ogolna',
    name: 'Konsultacja chirurgiczna',
    priceGrosze: 27000,
    durationMin: 30,
    seoSummary:
      
      'Konsultacja chirurgiczna z oceną zmiany skórnej lub podskórnej i zaplanowaniem zabiegu.',
    fullDescription:
      
      'Lekarz bada zmianę, omawia sposób usunięcia w znieczuleniu miejscowym i odpowiada na pytania o bliznę oraz gojenie.',
  },
  {
    id: 'srv-usuwanie-znamion-chirurgiczne',
    slug: 'usuwanie-znamion-chirurgiczne',
    categorySlug: 'chirurgia-ogolna',
    name: 'Chirurgiczne usuwanie znamion',
    priceGrosze: 50000,
    durationMin: 40,
    seoSummary:
      
      'Bezpieczne wycięcie znamienia w znieczuleniu miejscowym wraz z oceną mikroskopową wycinka.',
    fullDescription:
      
      'Znamię wycinamy delikatnie w znieczuleniu miejscowym. Wycinek wysyłamy do badania histopatologicznego, a szwy zdejmujemy na kontroli.',
  },
  {
    id: 'srv-usuwanie-tluszczaka',
    slug: 'usuwanie-tluszczaka',
    categorySlug: 'chirurgia-ogolna',
    name: 'Usuwanie tłuszczaka',
    priceGrosze: 70000,
    durationMin: 45,
    seoSummary:
      
      'Usunięcie tłuszczaka przez małe nacięcie skóry w znieczuleniu miejscowym i powrót do domu tego samego dnia.',
    fullDescription:
      
      'Guzek podskórny usuwamy w całości podczas krótkiej wizyty. Otrzymujesz proste instrukcje opatrunków i termin zdjęcia szwów.',
  },
  {
    id: 'srv-usuwanie-torbieli',
    slug: 'usuwanie-torbieli',
    categorySlug: 'chirurgia-ogolna',
    name: 'Usuwanie torbieli skórnych',
    priceGrosze: 65000,
    durationMin: 45,
    seoSummary:
      
      'Chirurgiczne wycięcie kaszaka lub torbieli z torebką w znieczuleniu miejscowym, aby uniknąć nawrotu.',
    fullDescription:
      
      'Usuwamy zmianę wraz z jej torebką w warunkach sali zabiegowej. Po zabiegu zakładamy opatrunek i umawiamy kontrolę gojenia.',
  },
  {
    id: 'srv-leczenie-wrastajacego-paznokcia',
    slug: 'leczenie-wrastajacego-paznokcia',
    categorySlug: 'chirurgia-ogolna',
    name: 'Leczenie wrastającego paznokcia',
    priceGrosze: 45000,
    durationMin: 35,
    seoSummary:
      
      'Zabieg przynoszący szybką ulgę w bólu i stanie zapalnym przy wrastającym paznokciu.',
    fullDescription:
      
      'Wykonujemy korektę brzegu paznokcia w znieczuleniu miejscowym. Po zabiegu wracasz do domu z jasną instrukcją pielęgnacji stopy.',
  },
  {
    id: 'srv-drobne-zabiegi-chirurgiczne',
    slug: 'drobne-zabiegi-chirurgiczne',
    categorySlug: 'chirurgia-ogolna',
    name: 'Drobne zabiegi chirurgiczne ambulatoryjne',
    priceGrosze: 55000,
    durationMin: 40,
    seoSummary:
      
      'Drobne zabiegi jednego dnia w znieczuleniu miejscowym — bezpieczne warunki i szybki powrót do domu.',
    fullDescription:
      
      'Zakres, przebieg i dokładną cenę zabiegu lekarz ustala z Tobą podczas wcześniejszej konsultacji.',
  },
  {
    id: 'srv-kontrola-po-zabiegu-chirurgicznym',
    slug: 'kontrola-po-zabiegu-chirurgicznym',
    categorySlug: 'chirurgia-ogolna',
    name: 'Kontrola po zabiegu chirurgicznym',
    priceGrosze: 18000,
    durationMin: 20,
    seoSummary:
      
      'Sprawdzenie gojenia rany po zabiegu oraz bezpieczne zdjęcie szwów.',
    fullDescription:
      
      'Lekarz ogląda gojącą się skórę, zdejmuje szwy i sprawdza wynik badania wycinka. Zgłoś się wcześniej, jeśli pojawi się ból lub obrzęk.',
  },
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
