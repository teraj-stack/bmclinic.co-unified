import type { Metadata } from 'next';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

const WSKAZANIA_META: Record<string, { title: string; description: string }> = {
  'przebarwienia-warszawa': {
    title: 'Laser na przebarwienia i melasmę Warszawa — Diagnostyka i leczenie',
    description:
      'Skuteczne usuwanie przebarwień posłonecznych, melasmy i plam pigmentacyjnych w BM Clinic Warszawa: laser tulowy 1927 nm, PicoKing i kwalifikacja lekarska.',
  },
  'naczynka-rumien-warszawa': {
    title: 'Laserowe zamykanie naczynek na twarzy i leczenie rumienia Warszawa',
    description:
      'Bezpieczne zamykanie naczynek, redukcja rumienia i wsparcie w trądziku różowatym w BM Clinic Warszawa: system IPL, laser Nd:YAG i opieka lekarza.',
  },
  'wiotkosc-owalu-twarzy-warszawa': {
    title: 'Wiotkość owalu twarzy i lifting bez skalpela Warszawa (HIFU, Virtue RF)',
    description:
      'Nieoperacyjny lifting owalu twarzy i ujędrnianie skóry w BM Clinic Warszawa: HIFU SMAS, radiofrekwencja mikroigłowa Virtue RF i indywidualny plan terapii.',
  },
  'blizny-potradzikowe-warszawa': {
    title: 'Blizny potrądzikowe i rozszerzone pory Warszawa — Laser i RF mikroigłowa',
    description:
      'Redukcja blizn potrądzikowych i wygładzanie struktury skóry w BM Clinic Warszawa: Virtue RF, laser pikosekundowy PicoKing i protokoły regeneracyjne.',
  },
  'rozstepy-warszawa': {
    title: 'Usuwanie rozstępów Warszawa — Radiofrekwencja mikroigłowa i lasery',
    description:
      'Nowoczesna redukcja rozstępów na brzuchu, udach i biodrach w BM Clinic Warszawa: przebudowa kolagenu RF mikroigłową, laseroterapią i zimną plazmą.',
  },
  'tradzik-warszawa': {
    title: 'Leczenie trądziku i stanów zapalnych skóry Warszawa — Zimna plazma i LED',
    description:
      'Terapie wspierające skórę trądzikową i łojotokową w BM Clinic Warszawa: zimna plazma atmosferyczna, peeling węglowy laserowy i fotobiomodulacja LED.',
  },
  'wypadanie-wlosow-warszawa': {
    title: 'Wypadanie włosów i regeneracja skóry głowy Warszawa — Diagnostyka i terapia',
    description:
      'Wsparcie w leczeniu wypadania włosów i osłabienia mieszków włosowych w BM Clinic Warszawa: diagnostyka, fotobiomodulacja LED i zabiegi stymulujące.',
  },
};

function formatSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const known = WSKAZANIA_META[slug];
  if (known) {
    return {
      title: known.title,
      description: known.description,
      alternates: { canonical: `/wskazania/${slug}` },
    };
  }
  const label = formatSlug(slug);
  return {
    title: `${label} — Wskazania i Terapie Skóry`,
    description: `Diagnostyka i leczenie wskazania: ${label} w BM Clinic Warszawa. Indywidualny plan zabiegów laserowych i opieka lekarza.`,
    alternates: { canonical: `/wskazania/${slug}` },
  };
}

export default async function WskazaniaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <BmClinicsAiHostClient initialRoute={`/wskazania/${slug}`} />;
}
