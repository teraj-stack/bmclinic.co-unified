import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BmClinicsAiHostClient from '@/components/bmclinics-ai/BmClinicsAiHostClient';

const WSKAZANIA_META: Record<string, { title: string; description: string }> = {
  'przebarwienia-warszawa': {
    title: 'Laser na przebarwienia i melasmę — Warszawa',
    description:
      'Usuwanie przebarwień posłonecznych i melasmy w BM Clinic Warszawa: laser tulowy 1927 nm, PicoKing i kwalifikacja lekarska.',
  },
  'naczynka-rumien-warszawa': {
    title: 'Laserowe zamykanie naczynek i rumienia — Warszawa',
    description:
      'Zamykanie naczynek, redukcja rumienia i wsparcie w trądziku różowatym w BM Clinic Warszawa: IPL, laser Nd:YAG i opieka lekarza.',
  },
  'wiotkosc-owalu-twarzy-warszawa': {
    title: 'Wiotkość owalu twarzy i lifting bez skalpela',
    description:
      'Nieoperacyjny lifting owalu twarzy i ujędrnianie skóry w BM Clinic Warszawa: HIFU SMAS, radiofrekwencja mikroigłowa Virtue RF.',
  },
  'blizny-potradzikowe-warszawa': {
    title: 'Blizny potrądzikowe i pory — Laser i RF',
    description:
      'Redukcja blizn potrądzikowych i wygładzanie struktury skóry w BM Clinic Warszawa: Virtue RF, laser PicoKing i protokoły regeneracyjne.',
  },
  'rozstepy-warszawa': {
    title: 'Usuwanie rozstępów Warszawa — RF i lasery',
    description:
      'Redukcja rozstępów na brzuchu, udach i biodrach w BM Clinic Warszawa: przebudowa kolagenu RF mikroigłową, laseroterapią i zimną plazmą.',
  },
  'tradzik-warszawa': {
    title: 'Leczenie trądziku Warszawa — Zimna plazma i LED',
    description:
      'Terapie wspierające skórę trądzikową i łojotokową w BM Clinic Warszawa: zimna plazma, peeling węglowy laserowy i fotobiomodulacja LED.',
  },
  'wypadanie-wlosow-warszawa': {
    title: 'Wypadanie włosów i skóra głowy — Warszawa',
    description:
      'Wsparcie w leczeniu wypadania włosów w BM Clinic Warszawa: diagnostyka skóry głowy, fotobiomodulacja LED i zabiegi stymulujące.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const known = WSKAZANIA_META[slug];
  if (!known) {
    return {
      title: 'Nie znaleziono wskazania',
      robots: { index: false, follow: false },
    };
  }
  return {
    title: known.title,
    description: known.description,
    alternates: { canonical: `/wskazania/${slug}` },
  };
}

export default async function WskazaniaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!WSKAZANIA_META[slug]) {
    notFound();
  }
  return <BmClinicsAiHostClient initialRoute={`/wskazania/${slug}`} />;
}
