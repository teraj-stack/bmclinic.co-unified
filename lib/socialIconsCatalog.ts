export interface SocialAppItem {
  id:
    | 'tiktok'
    | 'instagram'
    | 'facebook'
    | 'pinterest'
    | 'youtube'
    | 'whatsapp'
    | 'phone'
    | 'ai'
    | 'mail'
    | 'antigravity'
    | 'ai-studio'
    | 'google-cloud';
  name: string;
  href: string;
  handle: string;
  role: string;
  external: boolean;
}

export interface SocialIconVariant {
  id:
    | 'obsidian-gold'
    | 'burgundy-double-bezel'
    | 'piano-black-gold'
    | 'ivory-bordeaux'
    | 'champagne-silk'
    | 'ruby-crystal'
    | 'pearl-diamond-gold'
    | 'gold-coin-medallion'
    | 'ruby-pave-couture'
    | 'pearl-pave-couture';
  code: string;
  name: string;
  subtitle: string;
  surfaceTone: 'dark' | 'light' | 'gold';
}

export const SOCIAL_VARIANT_STORAGE_KEY = 'bmclinic:social-icon-variant';
export const SOCIAL_VARIANT_EVENT = 'bm-social-variant-change';
export const DEFAULT_SOCIAL_VARIANT_ID: SocialIconVariant['id'] = 'obsidian-gold';

export const SOCIAL_APPS: SocialAppItem[] = [
  {
    id: 'tiktok',
    name: 'TikTok',
    href: 'https://www.tiktok.com/@bmclinic.warszawa',
    handle: '@bmclinic.warszawa',
    role: 'Krótkie materiały wideo i edukacja',
    external: true,
  },
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/bmclinic.warszawa',
    handle: '@bmclinic.warszawa',
    role: 'Wnętrza kliniki i aktualności',
    external: true,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/bmclinic.warszawa',
    handle: 'BM Clinic Warszawa',
    role: 'Informacje dla pacjentów i wydarzenia',
    external: true,
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    href: 'https://pl.pinterest.com/bmclinicwarszawa',
    handle: 'BM Clinic Inspiration',
    role: 'Infografiki medyczne i estetyka',
    external: true,
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://www.youtube.com/@bmclinic',
    handle: 'BM Clinic TV',
    role: 'Wyjaśnienia zabiegów krok po kroku',
    external: true,
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    href: 'https://wa.me/48510432361',
    handle: '+48 510 432 361',
    role: 'Bezpośredni czat z rejestracją',
    external: true,
  },
  {
    id: 'phone',
    name: 'Telefon',
    href: 'tel:+48510432361',
    handle: '+48 510 432 361',
    role: 'Rejestracja telefoniczna (Pn–Pt 8:00–20:00)',
    external: false,
  },
  {
    id: 'ai',
    name: 'Asystent AI',
    href: '/bmclinics-ai',
    handle: 'BMClinics.ai',
    role: 'Kwalifikacja estetyczna i wskazówki wizyty',
    external: false,
  },
  {
    id: 'mail',
    name: 'Kontakt / E-mail',
    href: '/kontakt',
    handle: 'kontakt@bujokmedical.pl',
    role: 'Formularz kontaktowy i dojazd',
    external: false,
  },
  {
    id: 'antigravity',
    name: 'Antigravity',
    href: '/superagent',
    handle: 'Antigravity Agent',
    role: 'Autonomiczny operator i asystent inżynieryjny',
    external: false,
  },
  {
    id: 'ai-studio',
    name: 'Google AI Studio',
    href: '/ai-studio-app',
    handle: 'Gemini · AI Studio',
    role: 'Modele multimodalne i prototypowanie AI',
    external: false,
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    href: '/funkcje-offline',
    handle: 'GCP · KMS · Vertex',
    role: 'Chmura medyczna, szyfrowanie i infrastruktura',
    external: false,
  },
];

export const ICON_VARIANTS: SocialIconVariant[] = [
  {
    id: 'obsidian-gold',
    code: '01',
    name: 'Obsydian & Szczotkowane Złoto',
    subtitle: 'Matowy grafit z metalicznym reliefem 3D',
    surfaceTone: 'dark',
  },
  {
    id: 'burgundy-double-bezel',
    code: '02',
    name: 'Burgund & Podwójne Złoto',
    subtitle: 'Aksamitny burgund i podwójna złota ramka',
    surfaceTone: 'dark',
  },
  {
    id: 'piano-black-gold',
    code: '03',
    name: 'Czarny Lakier & Złota Obwódka',
    subtitle: 'Połyskujący czarny lakier ze złotą linią',
    surfaceTone: 'dark',
  },
  {
    id: 'ivory-bordeaux',
    code: '04',
    name: 'Kremowa Perła & Bordo',
    subtitle: 'Satynowy krem ze znakiem w głębokim winie',
    surfaceTone: 'light',
  },
  {
    id: 'champagne-silk',
    code: '05',
    name: 'Szampański Jedwab 3D',
    subtitle: 'Płynne światło szampana i różowego złota',
    surfaceTone: 'light',
  },
  {
    id: 'ruby-crystal',
    code: '06',
    name: 'Rubinowy Kryształ & Złoto',
    subtitle: 'Fasetowany rubin ze złotym szlifem i blikiem',
    surfaceTone: 'dark',
  },
  {
    id: 'pearl-diamond-gold',
    code: '07',
    name: 'Perła & Rzeźbione Złoto',
    subtitle: 'Jasna porcelana ze złoceniem jubilerskim',
    surfaceTone: 'light',
  },
  {
    id: 'gold-coin-medallion',
    code: '08',
    name: 'Złoty Medalion Kliniki',
    subtitle: 'Szczotkowany złoty dysk o wysokim kontraście',
    surfaceTone: 'gold',
  },
  {
    id: 'ruby-pave-couture',
    code: '09',
    name: 'Rubin Jubilerski & Pavé Brylantów',
    subtitle: 'Fotorealistyczny szlif rubinu, 18k złoto i brylanty',
    surfaceTone: 'dark',
  },
  {
    id: 'pearl-pave-couture',
    code: '10',
    name: 'Kremowa Perła & Złoto z Brylantami',
    subtitle: 'Fotorealistyczna perła, wstęgi złota 18k i brylanty',
    surfaceTone: 'light',
  },
];

export function getSocialIconPath(
  variantId: SocialIconVariant['id'],
  appId: SocialAppItem['id'],
  ext: 'webp' | 'png' | 'svg' = 'webp'
): string {
  return `/brand/social-icons/${variantId}/${appId}.${ext}`;
}
