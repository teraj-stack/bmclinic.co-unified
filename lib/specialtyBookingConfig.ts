export type SpecialtySlug =
  | 'proktologia'
  | 'flebologia'
  | 'chirurgia-ogolna'
  | 'medycyna-estetyczna';

export interface SpecialtyConsultationOption {
  id: string;
  specialty: SpecialtySlug;
  group: 'stacjonarna' | 'teleporada';
  label: string;
  shortSpecialty: string;
  durationMin: number;
  priceGrosze: number;
  categorySlug: string;
  pairedId: string;
}

export interface SpecialtyShopExtraItem {
  id: string;
  slug: string;
  name: string;
  durationMin: number;
  priceGrosze: number;
  seoSummary: string;
}

export interface SpecialtyConfig {
  slug: SpecialtySlug;
  categorySlug: string;
  label: string;
  shortLabel: string;
  bookingTitle: string;
  bookingSubtitle: string;
  shopTitle: string;
  shopSubtitle: string;
  cartTitle: string;
  backPageHref: string;
  backPageLabel: string;
  plaqueImage: string;
  thumbImage: string;
  consultations: [SpecialtyConsultationOption, SpecialtyConsultationOption];
  extraShopItems?: SpecialtyShopExtraItem[];
}

export const SPECIALTY_SLUGS: SpecialtySlug[] = [
  'proktologia',
  'flebologia',
  'chirurgia-ogolna',
  'medycyna-estetyczna',
];

export const SPECIALTY_CONFIGS: Record<SpecialtySlug, SpecialtyConfig> = {
  proktologia: {
    slug: 'proktologia',
    categorySlug: 'proktologia',
    label: 'Poradnia Proktologiczna',
    shortLabel: 'Proktologia',
    bookingTitle: 'Umów Wizytę — Proktologia',
    bookingSubtitle:
      'Wybierz wizytę proktologiczną w gabinecie przy ul. Targowej 44 lub teleporadę proktologiczną. Ewentualną anoskopię lub dalszą diagnostykę lekarz dobiera indywidualnie podczas wizyty.',
    shopTitle: 'Sklep & Cennik — Proktologia',
    shopSubtitle:
      'Konsultacje proktologiczne, zabiegi laserowe (LHP, FiLaC, SiLaC) oraz leczenie zachowawcze w BM Clinic Warszawa.',
    cartTitle: 'Koszyk — Proktologia',
    backPageHref: '/proktologia',
    backPageLabel: 'Wróć do Proktologii',
    plaqueImage: '/brand/shop/plaque-bujok-protect.webp',
    thumbImage: '/assets/proktologia-waiting-room.webp?v=4',
    consultations: [
      {
        id: 'srv-konsultacja-proktologiczna',
        specialty: 'proktologia',
        group: 'stacjonarna',
        label: 'Wizyta proktologiczna',
        shortSpecialty: 'Konsultacja proktologiczna',
        durationMin: 30,
        priceGrosze: 40000,
        categorySlug: 'proktologia',
        pairedId: 'e-wizyta-proktologiczna',
      },
      {
        id: 'e-wizyta-proktologiczna',
        specialty: 'proktologia',
        group: 'teleporada',
        label: 'Teleporada proktologiczna',
        shortSpecialty: 'Konsultacja proktologiczna',
        durationMin: 20,
        priceGrosze: 30000,
        categorySlug: 'proktologia',
        pairedId: 'srv-konsultacja-proktologiczna',
      },
    ],
  },
  flebologia: {
    slug: 'flebologia',
    categorySlug: 'zylaki-naczynka',
    label: 'Poradnia Flebologiczna',
    shortLabel: 'Flebologia',
    bookingTitle: 'Umów Wizytę — Flebologia',
    bookingSubtitle:
      'Wybierz wizytę flebologiczną w gabinecie przy ul. Targowej 44 (z możliwością badania USG Doppler na miejscu) lub teleporadę flebologiczną.',
    shopTitle: 'Sklep & Cennik — Flebologia',
    shopSubtitle:
      'Konsultacje flebologiczne, diagnostyka USG Doppler, laserowe leczenie żylaków (EVLT/EVLA), CLaCS oraz skleroterapia.',
    cartTitle: 'Koszyk — Flebologia',
    backPageHref: '/flebologia',
    backPageLabel: 'Wróć do Flebologii',
    plaqueImage: '/brand/shop/plaque-flebologia-nogi.webp',
    thumbImage: '/assets/flebologia-waiting-room.webp?v=4',
    consultations: [
      {
        id: 'srv-konsultacja-flebologiczna',
        specialty: 'flebologia',
        group: 'stacjonarna',
        label: 'Wizyta flebologiczna',
        shortSpecialty: 'Konsultacja flebologiczna',
        durationMin: 30,
        priceGrosze: 40000,
        categorySlug: 'zylaki-naczynka',
        pairedId: 'e-wizyta-flebologiczna',
      },
      {
        id: 'e-wizyta-flebologiczna',
        specialty: 'flebologia',
        group: 'teleporada',
        label: 'Teleporada flebologiczna',
        shortSpecialty: 'Konsultacja flebologiczna',
        durationMin: 20,
        priceGrosze: 30000,
        categorySlug: 'zylaki-naczynka',
        pairedId: 'srv-konsultacja-flebologiczna',
      },
    ],
  },
  'chirurgia-ogolna': {
    slug: 'chirurgia-ogolna',
    categorySlug: 'chirurgia-ogolna',
    label: 'Chirurgia Ogólna 1-Dnia',
    shortLabel: 'Chirurgia ogólna',
    bookingTitle: 'Umów Wizytę — Chirurgia ogólna',
    bookingSubtitle:
      'Wybierz wizytę chirurgiczną w gabinecie przy ul. Targowej 44 lub teleporadę chirurgiczną (kwalifikacja i kontrola gojenia).',
    shopTitle: 'Sklep & Cennik — Chirurgia ogólna',
    shopSubtitle:
      'Konsultacje chirurgiczne, wrastający paznokieć, leczenie ran, laserowe usuwanie zmian skórnych, kaszaki i tłuszczaki.',
    cartTitle: 'Koszyk — Chirurgia ogólna',
    backPageHref: '/uslugi/chirurgia-ogolna',
    backPageLabel: 'Wróć do Chirurgii ogólnej',
    plaqueImage: '/brand/shop/plaque-sylwetka-cialo.webp',
    thumbImage: '/assets/chirurgia-waiting-room.webp?v=4',
    consultations: [
      {
        id: 'srv-konsultacja-chirurgiczna',
        specialty: 'chirurgia-ogolna',
        group: 'stacjonarna',
        label: 'Wizyta chirurgiczna',
        shortSpecialty: 'Konsultacja chirurgiczna',
        durationMin: 30,
        priceGrosze: 40000,
        categorySlug: 'chirurgia-ogolna',
        pairedId: 'e-wizyta-chirurgiczna',
      },
      {
        id: 'e-wizyta-chirurgiczna',
        specialty: 'chirurgia-ogolna',
        group: 'teleporada',
        label: 'Teleporada chirurgiczna',
        shortSpecialty: 'Konsultacja chirurgiczna',
        durationMin: 20,
        priceGrosze: 30000,
        categorySlug: 'chirurgia-ogolna',
        pairedId: 'srv-konsultacja-chirurgiczna',
      },
    ],
  },
  'medycyna-estetyczna': {
    slug: 'medycyna-estetyczna',
    categorySlug: 'medycyna-estetyczna',
    label: 'Medycyna Estetyczna & Laseroterapia',
    shortLabel: 'Medycyna estetyczna',
    bookingTitle: 'Umów Wizytę — Medycyna estetyczna',
    bookingSubtitle:
      'Wybierz konsultację medycyny estetycznej w gabinecie przy ul. Targowej 44 lub teleporadę estetyczną przed zabiegami laserowymi i regeneracyjnymi.',
    shopTitle: 'Sklep & Cennik — Medycyna estetyczna',
    shopSubtitle:
      'Konsultacje z diagnostyką skóry, laseroterapia estetyczna, biostymulatory i terapie regeneracyjne.',
    cartTitle: 'Koszyk — Medycyna estetyczna',
    backPageHref: '/medycyna-estetyczna',
    backPageLabel: 'Wróć do Medycyny estetycznej',
    plaqueImage: '/brand/shop/plaque-estetyka-twarz.webp',
    thumbImage: '/assets/estetyka-thumb.webp',
    consultations: [
      {
        id: 'srv-konsultacja-estetyczna',
        specialty: 'medycyna-estetyczna',
        group: 'stacjonarna',
        label: 'Wizyta medycyny estetycznej',
        shortSpecialty: 'Konsultacja medycyny estetycznej',
        durationMin: 30,
        priceGrosze: 30000,
        categorySlug: 'medycyna-estetyczna',
        pairedId: 'e-wizyta-estetyczna',
      },
      {
        id: 'e-wizyta-estetyczna',
        specialty: 'medycyna-estetyczna',
        group: 'teleporada',
        label: 'Teleporada — medycyna estetyczna',
        shortSpecialty: 'Konsultacja medycyny estetycznej',
        durationMin: 20,
        priceGrosze: 20000,
        categorySlug: 'medycyna-estetyczna',
        pairedId: 'srv-konsultacja-estetyczna',
      },
    ],
    extraShopItems: [
      {
        id: 'srv-konsultacja-estetyczna',
        slug: 'konsultacja-estetyczna',
        name: 'Wizyta medycyny estetycznej z planem terapii',
        durationMin: 30,
        priceGrosze: 30000,
        seoSummary:
          'Indywidualna ocena skóry, omówienie oczekiwań i bezpieczny plan zabiegów regeneracyjnych lub laserowych.',
      },
      {
        id: 'srv-laseroterapia-estetyczna',
        slug: 'laseroterapia-estetyczna',
        name: 'Zabieg laseroterapii estetycznej i odmładzania',
        durationMin: 45,
        priceGrosze: 120000,
        seoSummary:
          'Precyzyjna laseroterapia poprawiająca jędrność, koloryt i strukturę skóry po wcześniejszej kwalifikacji lekarskiej.',
      },
      {
        id: 'srv-biostymulacja-skory',
        slug: 'biostymulacja-skory',
        name: 'Terapia biostymulująca i regeneracja tkankowa',
        durationMin: 40,
        priceGrosze: 140000,
        seoSummary:
          'Naturalna stymulacja kolagenu bez przerysowanego efektu — protokół dobierany indywidualnie przez lekarza.',
      },
    ],
  },
};

export function isSpecialtySlug(value: string): value is SpecialtySlug {
  return (SPECIALTY_SLUGS as string[]).includes(value);
}

export function resolveSpecialtyFromServiceId(rawId?: string, rawName?: string): SpecialtySlug {
  const hay = `${rawId || ''} ${rawName || ''}`.toLowerCase();
  if (
    hay.includes('flebolog') ||
    hay.includes('doppler') ||
    hay.includes('zylak') ||
    hay.includes('naczyn') ||
    hay.includes('skleroterap') ||
    hay.includes('mikroflebekt') ||
    hay.includes('clacs') ||
    hay.includes('evlt')
  ) {
    return 'flebologia';
  }
  if (
    hay.includes('chirurg') ||
    hay.includes('znamion') ||
    hay.includes('paznok') ||
    hay.includes('kaszak') ||
    hay.includes('tluszczak') ||
    hay.includes('ran')
  ) {
    return 'chirurgia-ogolna';
  }
  if (hay.includes('estetycz') || hay.includes('biostymul')) {
    return 'medycyna-estetyczna';
  }
  return 'proktologia';
}

export function getSpecialtyConsultations(specialty: SpecialtySlug): SpecialtyConsultationOption[] {
  return [...SPECIALTY_CONFIGS[specialty].consultations];
}

export function normalizeSpecialtyServiceId(
  specialty: SpecialtySlug,
  rawId?: string
): string {
  const opts = SPECIALTY_CONFIGS[specialty].consultations;
  if (rawId && opts.some((o) => o.id === rawId)) {
    return rawId;
  }
  if (rawId && (rawId.toLowerCase().includes('e-wizyta') || rawId.toLowerCase().includes('teleporad'))) {
    return opts[1].id;
  }
  return opts[0].id;
}
