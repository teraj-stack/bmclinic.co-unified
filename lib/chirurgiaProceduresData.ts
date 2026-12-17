export interface ChirurgiaProcedureItem {
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  graphicKind: 'nail' | 'wound' | 'lesion' | 'minor' | 'abscess' | 'care';
  clinicalDetail: string;
  anesthesiaAndTime: string;
  aftercareNote: string;
  serviceHref: string;
  bookingServiceId: string;
  calmHealHref: string;
  articleSlugs: string[];
}

export const CHIRURGIA_PROCEDURES: ChirurgiaProcedureItem[] = [
  {
    slug: 'wrastajacy-paznokiec',
    code: '01',
    title: 'Wrastający paznokieć',
    subtitle: 'Laserowa ablacja macierzy — dużo mniejszy ból',
    graphicKind: 'nail',
    clinicalDetail:
      'Laserowe opracowanie wrastającego paznokcia z laserową ablacją macierzy — precyzyjnie usuwa przyczynę wrastania i przewlekłego stanu zapalnego, wiążąc się ze znacznie mniejszym bólem po zabiegu i szybkim gojeniem.',
    anesthesiaAndTime: 'Znieczulenie przewodowe palca · czas trwania ok. 20–30 minut.',
    aftercareNote: 'Jałowy opatrunek, odciążenie obuwia przez pierwsze dni i kontrola gojenia.',
    serviceHref: '/uslugi/chirurgia-ogolna/leczenie-wrastajacego-paznokcia',
    bookingServiceId: 'srv-leczenie-wrastajacego-paznokcia',
    calmHealHref: '/prowadzenie-gojenia/chirurgia-ogolna',
    articleSlugs: ['chirurgia-wrastajacy-paznokiec-laserowa-ablacja-macierzy'],
  },
  {
    slug: 'leczenie-ran',
    code: '02 · Ambulatorium Ran',
    title: 'Leczenie ran',
    subtitle: 'Oczyszczanie, zaopatrzenie i kontrola gojenia',
    graphicKind: 'wound',
    clinicalDetail:
      'Chirurgiczne opracowanie ran ostrych i trudno gojących się, dobór nowoczesnych opatrunków aktywnych oraz prowadzenie aż do pełnego wygojenia naskórka — bezpiecznie, bez pośpiechu i z jasnymi zaleceniami do domu.',
    anesthesiaAndTime: 'Żel / znieczulenie miejscowe · indywidualny plan wizyt opatrunkowych (ok. 20–30 min).',
    aftercareNote: 'Czytelna instrukcja domowej zmiany opatrunków i bezpośredni kontakt w razie pytań.',
    serviceHref: '/uslugi/chirurgia-ogolna/drobne-zabiegi-chirurgiczne',
    bookingServiceId: 'srv-drobne-zabiegi-chirurgiczne',
    calmHealHref: '/prowadzenie-gojenia/rany-i-oparzenia',
    articleSlugs: [
      'chirurgia-leczenie-ran-ostrych-i-trudno-gojacych-sie',
      'chirurgia-leczenie-rany-oparzeniowej-prewencja-blizn-i-przykurczow',
    ],
  },
  {
    slug: 'laserowe-usuwanie-zmian-skornych',
    code: '03 · Dermatochirurgia',
    title: 'Laserowe usuwanie zmian skórnych',
    subtitle: 'Laserowe i chirurgiczne usuwanie znamion, włókniaków i kaszaków',
    graphicKind: 'lesion',
    clinicalDetail:
      'Precyzyjne laserowe usuwanie zmian skórnych (włókniaki, brodawki, drobne zmiany łagodne) oraz chirurgiczne wycięcie znamion barwnikowych, kaszaków (wraz z torebką) i tłuszczaków w znieczuleniu miejscowym.',
    anesthesiaAndTime: 'Znieczulenie miejscowe nasiękowe · zabieg trwa ok. 15–30 minut.',
    aftercareNote:
      'Każda wycięta zmiana wymagająca weryfikacji trafia rutynowo do badania histopatologicznego (wynik w 2–3 tyg.).',
    serviceHref: '/uslugi/chirurgia-ogolna/usuwanie-znamion-chirurgiczne',
    bookingServiceId: 'srv-usuwanie-znamion-chirurgiczne',
    calmHealHref: '/prowadzenie-gojenia/chirurgia-ogolna',
    articleSlugs: [
      'chirurgia-znamiona-i-zmiany-skorne-dermatoskopia-i-usuniecie',
      'chirurgia-kaszak-i-tluszczak-guzek-pod-skora-usuwanie',
    ],
  },
  {
    slug: 'drobne-zabiegi-chirurgiczne',
    code: '04 · Chirurgia 1-Dnia',
    title: 'Drobne zabiegi chirurgiczne',
    subtitle: 'Szybko, bez hospitalizacji',
    graphicKind: 'minor',
    clinicalDetail:
      'Usuwanie ciał obcych, korekta nieestetycznych blizn, szycie świeżych skaleczeń oraz wycinanie zmian tkanki podskórnej (m.in. tłuszczaków) w trybie ambulatoryjnym bez konieczności pobytu w szpitalu.',
    anesthesiaAndTime: 'Znieczulenie miejscowe · tryb 1-dnia (ok. 25–40 min), powrót do domu od razu po zabiegu.',
    aftercareNote: 'Zdjęcie szwów po 5–14 dniach w zależności od okolicy anatomicznej i plan pielęgnacji blizny.',
    serviceHref: '/uslugi/chirurgia-ogolna/drobne-zabiegi-chirurgiczne',
    bookingServiceId: 'srv-drobne-zabiegi-chirurgiczne',
    calmHealHref: '/prowadzenie-gojenia/chirurgia-ogolna',
    articleSlugs: [
      'chirurgia-kaszak-i-tluszczak-guzek-pod-skora-usuwanie',
      'chirurgia-znamiona-i-zmiany-skorne-dermatoskopia-i-usuniecie',
    ],
  },
  {
    slug: 'ropnie-i-stany-zapalne',
    code: '05 · Interwencja Pilna',
    title: 'Ropnie i stany zapalne',
    subtitle: 'Leczenie i drenaż',
    graphicKind: 'abscess',
    clinicalDetail:
      'Szybkie nacięcie, ewakuacja treści zapalnej i płukanie jamy ropnia, zastrzału lub zakażonego kaszaka — przynoszące natychmiastową ulgę w pulsującym bólu i hamujące rozwój stanu zapalnego.',
    anesthesiaAndTime: 'Znieczulenie miejscowe · pilna pomoc ambulatoryjna (ok. 20–30 min) bez zbędnego czekania.',
    aftercareNote: 'Kontrola sączka i opatrunku oraz w razie wskazań celowana farmakoterapia przeciwbakteryjna.',
    serviceHref: '/uslugi/chirurgia-ogolna/usuwanie-torbieli',
    bookingServiceId: 'srv-usuwanie-torbieli',
    calmHealHref: '/prowadzenie-gojenia/chirurgia-ogolna',
    articleSlugs: ['chirurgia-ropien-zastrzal-zakazony-kaszak-pilna-pomoc'],
  },
  {
    slug: 'kontrola-i-opieka-po-zabiegu',
    code: '06 · Bezpieczne gojenie',
    title: 'Kontrola i opieka po zabiegu',
    subtitle: 'Spokojny powrót do aktywności',
    graphicKind: 'care',
    clinicalDetail:
      'Profesjonalna zmiana opatrunków, delikatne zdjęcie szwów, ocena procesu gojenia i blizny oraz codzienne wsparcie w aplikacji Bezpieczne gojenie z wykresem gojenia i przypomnieniami.',
    anesthesiaAndTime: 'Wizyta kontrolna ok. 15–20 minut (bezbolesna) + stały dostęp do aplikacji Bezpieczne gojenie.',
    aftercareNote:
      'Możliwość bezpiecznego przesłania zdjęcia gojącej się rany do oceny zespołu i indywidualny plan pielęgnacji.',
    serviceHref: '/uslugi/chirurgia-ogolna/kontrola-po-zabiegu-chirurgicznym',
    bookingServiceId: 'srv-kontrola-po-zabiegu-chirurgicznym',
    calmHealHref: '/prowadzenie-gojenia/rany-i-oparzenia',
    articleSlugs: [
      'chirurgia-leczenie-ran-ostrych-i-trudno-gojacych-sie',
      'chirurgia-leczenie-rany-oparzeniowej-prewencja-blizn-i-przykurczow',
    ],
  },
];

export function getChirurgiaProcedureBySlug(slug: string): ChirurgiaProcedureItem | undefined {
  return CHIRURGIA_PROCEDURES.find((item) => item.slug === slug);
}
