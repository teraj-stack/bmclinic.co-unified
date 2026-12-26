import type { Metadata } from 'next';
import PostOpCareLandingAndApp, {
  type CareSpecialtyId,
} from '@/components/healing/PostOpCareLandingAndApp';

const VALID_SPECS = new Set<CareSpecialtyId>([
  'proktologia',
  'flebologia',
  'chirurgia',
  'medycyna-estetyczna',
  'rany-i-oparzenia',
]);

const SPEC_META: Record<
  string,
  { careId: CareSpecialtyId; label: string; description: string }
> = {
  proktologia: {
    careId: 'proktologia',
    label: 'Proktologia',
    description:
      'Bezpieczne gojenie po zabiegach proktologicznych (LHP, szczelina odbytu, przetoki) — kalendarz rekonwalescencji, zalecenia i opieka pozabiegowa BM Clinic.',
  },
  flebologia: {
    careId: 'flebologia',
    label: 'Flebologia',
    description:
      'Bezpieczne gojenie po zabiegach flebologicznych (EVLT, CLaCS, skleroterapia) — kompresjoterapia, aktywność i monitoring gojenia w BM Clinic.',
  },
  'chirurgia-ogolna': {
    careId: 'chirurgia',
    label: 'Chirurgia ogólna',
    description:
      'Bezpieczne gojenie po zabiegach chirurgii jednego dnia (znamiona, tłuszczaki, kaszaki, wrastające paznokcie) — pielęgnacja rany i opieka BM Clinic.',
  },
  chirurgia: {
    careId: 'chirurgia',
    label: 'Chirurgia ogólna',
    description:
      'Bezpieczne gojenie po zabiegach chirurgii ogólnej w BM Clinic — harmonogram kontroli, zmiany opatrunków i kontakt z kliniką.',
  },
  'medycyna-estetyczna': {
    careId: 'medycyna-estetyczna',
    label: 'Medycyna estetyczna',
    description:
      'Bezpieczne gojenie po zabiegach laserowych i medycyny estetycznej — pielęgnacja skóry, fotoprotekcja i zalecenia pozabiegowe BM Clinic.',
  },
  'rany-i-oparzenia': {
    careId: 'rany-i-oparzenia',
    label: 'Rany i oparzenia',
    description:
      'Opieka pozabiegowa i leczenie ran oraz oparzeń w BM Clinic — codzienna kontrola gojenia i bezpieczne zalecenia lekarskie.',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ specialty: string }>;
}): Promise<Metadata> {
  const { specialty } = await params;
  const info = SPEC_META[specialty];
  if (!info) {
    return {
      title: 'Bezpieczne gojenie — Opieka Pozabiegowa',
      description:
        'Aplikacja opieki pozabiegowej BM Clinic Warszawa — instrukcje gojenia, kalendarz rekonwalescencji i kontakt z zespołem.',
      alternates: { canonical: '/prowadzenie-gojenia' },
    };
  }
  const canonicalSlug = specialty === 'chirurgia' ? 'chirurgia-ogolna' : specialty;
  return {
    title: `Bezpieczne gojenie — ${info.label}`,
    description: info.description,
    alternates: {
      canonical: `/prowadzenie-gojenia/${canonicalSlug}`,
    },
  };
}

export default async function ProwadzenieGojeniaSpecialtyPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty } = await params;
  const mapped = SPEC_META[specialty]?.careId;
  const resolved: CareSpecialtyId =
    mapped ?? (VALID_SPECS.has(specialty as CareSpecialtyId) ? (specialty as CareSpecialtyId) : 'proktologia');
  return <PostOpCareLandingAndApp initialSpecialty={resolved} />;
}
