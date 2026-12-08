export interface TeleporadaOffer {
  id: string;
  sku: string;
  specialty: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka' | 'kontynuacja';
  specialtyLabel: string;
  name: string;
  shortDesc: string;
  includes: string[];
  priceGrosze: number;
  durationMin: number;
  badge?: string;
}

export const TELEPORADY_OFFERS: TeleporadaOffer[] = [
  {
    id: 'e-wizyta-proktologiczna',
    sku: 'CML-EKON-01',
    specialty: 'proktologia',
    specialtyLabel: 'Proktologia',
    name: 'Teleporada proktologiczna (dr Jan Bujok)',
    shortDesc:
      'Pierwszorazowa lub kontrolna rozmowa telefoniczna z lekarzem: wywiad objawowy, analiza wyników badań i wstępna kwalifikacja do leczenia laserowego (LHP / FiLaC / SiLaC).',
    includes: [
      'Rozmowa telefoniczna z lekarzem o umówionej godzinie',
      'Zalecenia leczenia doraźnego i plan diagnostyki',
      'E-recepta lub e-zwolnienie (L4), jeśli istnieją wskazania medyczne',
    ],
    priceGrosze: 25000,
    durationMin: 20,
    badge: 'Najczęściej wybierana',
  },
  {
    id: 'e-wizyta-flebologiczna',
    sku: 'CML-EKON-FLB',
    specialty: 'flebologia',
    specialtyLabel: 'Flebologia',
    name: 'Teleporada flebologiczna — omówienie USG Doppler i obrzęków',
    shortDesc:
      'Konsultacja telefoniczna przy ciężkości i obrzękach nóg, omówienie dotychczasowego wyniku USG Doppler, dobór kompresjoterapii oraz planu leczenia żył (EVLT / CLaCS / skleroterapia).',
    includes: [
      'Analiza objawów żylnych i dotychczasowych wyników badań',
      'Indywidualny plan leczenia lub przygotowania do USG Doppler w klinice',
      'E-recepta na leki flebotropowe lub przeciwzakrzepowe wg wskazań',
    ],
    priceGrosze: 25000,
    durationMin: 20,
  },
  {
    id: 'e-wizyta-chirurgiczna',
    sku: 'CML-CHR-16',
    specialty: 'chirurgia',
    specialtyLabel: 'Chirurgia ogólna',
    name: 'Teleporada chirurgiczna — kwalifikacja i kontrola gojenia',
    shortDesc:
      'Wstępna kwalifikacja telefoniczna przed usunięciem znamion, tłuszczaków, kaszaków lub wrastającego paznokcia oraz zdalna kontrola gojenia po zabiegu.',
    includes: [
      'Ocena wskazań do zabiegu w trybie chirurgii jednego dnia',
      'Instrukcja przygotowania do zabiegu lub pielęgnacji rany po zabiegu',
      'Możliwość wystawienia e-recepty / e-skierowania wg wskazań',
    ],
    priceGrosze: 22000,
    durationMin: 20,
  },
  {
    id: 'e-wizyta-estetyczna',
    sku: 'CML-EKON-EST',
    specialty: 'estetyka',
    specialtyLabel: 'Medycyna estetyczna',
    name: 'Teleporada — Medycyna estetyczna i laseroterapia',
    shortDesc:
      'Omówienie oczekiwań, przeciwwskazań do zabiegów laserowych, przygotowania skóry przed wizytą w gabinecie oraz planu terapii regeneracyjnej.',
    includes: [
      'Weryfikacja przeciwwskazań do laseroterapii i zabiegów iniekcyjnych',
      'Spersonalizowany harmonogram zabiegów (np. przed ważną uroczystością)',
      'Zalecenia pielęgnacji domowej przed i po zabiegu',
    ],
    priceGrosze: 20000,
    durationMin: 20,
  },
  {
    id: 'e-wizyta-erecepta',
    sku: 'CML-EREP-05',
    specialty: 'kontynuacja',
    specialtyLabel: 'Kontynuacja leczenia',
    name: 'Kontynuacja terapii / E-Recepta (stali pacjenci BM Clinic)',
    shortDesc:
      'Krótka teleporada kontrolna dla pacjentów będących pod opieką BM Clinic — przedłużenie maści, czopków lub leków przepisanych podczas wcześniejszej wizyty stacjonarnej.',
    includes: [
      'Weryfikacja przebiegu leczenia i tolerancji leków',
      'Kod e-recepty wystawiony podczas rozmowy telefonicznej',
      'Wymagana wcześniejsza wizyta stacjonarna w BM Clinic',
    ],
    priceGrosze: 12000,
    durationMin: 15,
    badge: 'Dla stałych pacjentów',
  },
];

export function getTeleporadaById(id: string): TeleporadaOffer | undefined {
  return TELEPORADY_OFFERS.find((item) => item.id === id);
}
