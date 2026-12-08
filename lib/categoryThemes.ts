export type MotionStyle = 'calm' | 'flow' | 'soft';

export interface CategorySubthemeOption {
  id: 'female' | 'male';
  label: string;
  paletteName: string;
  accent: string;
  background: string;
}

export interface CategoryTheme {
  slug: string;
  label: string;
  paletteTitle: string;
  accent: string;
  background: string;
  motionStyle: MotionStyle;
  seoSummary: string;
  subthemes?: CategorySubthemeOption[];
}

export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  proktologia: {
    slug: 'proktologia',
    label: 'Proktologia',
    paletteTitle: 'Ciemna Zieleń & Grafit',
    accent: '#2ee6b5',
    background: '#041413',
    motionStyle: 'calm',
    seoSummary:
      'Konsultacje i zabiegi proktologiczne prowadzone przez doświadczonych lekarzy – diagnostyka, leczenie i bezpieczne procedury w komfortowych warunkach kliniki.',
  },
  'zylaki-naczynka': {
    slug: 'zylaki-naczynka',
    label: 'Flebologia i laseroterapia',
    paletteTitle: 'Perłowo-Lawendowe Szkło & Głęboki Kobalt',
    accent: '#2d3069',
    background: '#efecff',
    motionStyle: 'flow',
    seoSummary:
      'Zamykanie naczynek i leczenie żylaków nowoczesnymi metodami małoinwazyjnymi – szybki powrót do codziennych aktywności i widoczne efekty po zabiegu.',
  },
  'chirurgia-ogolna': {
    slug: 'chirurgia-ogolna',
    label: 'Chirurgia ogólna',
    paletteTitle: 'Perłowa Biel & Subtelny Szampan',
    accent: '#161538',
    background: '#fafbfe',
    motionStyle: 'soft',
    seoSummary:
      'Zabiegi z zakresu chirurgii ogólnej wykonywane w bezpiecznym środowisku klinicznym, z pełną opieką przed- i pooperacyjną dostosowaną do potrzeb pacjenta.',
  },
  'medycyna-estetyczna': {
    slug: 'medycyna-estetyczna',
    label: 'Medycyna estetyczna',
    paletteTitle: 'Szampan & Ciepłe Złoto',
    accent: '#9f825e',
    background: '#faf6ef',
    motionStyle: 'soft',
    seoSummary:
      'Konsultacje, teleporady i certyfikowane zabiegi medycyny estetycznej oraz laseroterapii pod opieką lekarza w BM Clinic Warszawa.',
  },
};

export function getCategoryTheme(slug: string): CategoryTheme | undefined {
  return CATEGORY_THEMES[slug];
}

export function getAllCategorySlugs(): string[] {
  return Object.keys(CATEGORY_THEMES);
}
