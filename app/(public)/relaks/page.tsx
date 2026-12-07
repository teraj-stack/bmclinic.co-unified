import type { Metadata } from 'next';
import BioRelaxCanvas from '@/components/relaks/BioRelaxCanvas';

export const metadata: Metadata = {
  title: 'Strefa Spokoju — Interaktywny Relaks w Poczekalni | BM Clinic',
  description:
    'Autorska aplikacja bioenergetyczno-oddechowa BM Clinic dla pacjentów w poczekalni. Interaktywne fale świetlne, rytm oddechu 4-2-6 i opcjonalny kojący dźwięk.',
};

export default function RelaksPage() {
  return (
    <main className="w-full bg-[#03060d]">
      <BioRelaxCanvas />
    </main>
  );
}
