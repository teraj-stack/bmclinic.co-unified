import { getFaqBySpecialty, type FaqSpecialtyKey } from '@/lib/content';
import SpecialtyFaqClient from '@/components/faq/SpecialtyFaqClient';

export const metadata = {
  title: 'Najczęściej Zadawane Pytania (FAQ) · Podział na Specjalizacje',
  description:
    'Oddzielne sekcje FAQ dla Proktologii, Flebologii (żylaki i naczynka), Chirurgii ogólnej oraz Medycyny estetycznej w BM Clinic.',
  alternates: { canonical: '/faq' },
};

function resolveInitial(raw?: string): FaqSpecialtyKey {
  const v = (raw || '').trim().toLowerCase();
  if (v === 'flebologia' || v === 'zylaki' || v === 'zylaki-naczynka') return 'flebologia';
  if (v === 'chirurgia' || v === 'chirurgia-ogolna') return 'chirurgia';
  if (v === 'medycyna-estetyczna' || v === 'estetyka') return 'medycyna-estetyczna';
  return 'proktologia';
}

export default async function FaqPage({
  searchParams,
}: {
  searchParams?: Promise<{ dziedzina?: string; kategoria?: string }>;
}) {
  const sp = searchParams ? await searchParams : {};
  const initialKey = resolveInitial(sp.dziedzina || sp.kategoria);
  const groups = getFaqBySpecialty();
  const activeGroup = groups[initialKey];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: (activeGroup?.items ?? []).map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <main className="strefa-pearl-canvas min-h-screen py-10 px-4 sm:px-6 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SpecialtyFaqClient groups={groups} initialKey={initialKey} />
    </main>
  );
}
