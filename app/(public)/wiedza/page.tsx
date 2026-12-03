import WiedzaMcmlClient from '@/components/wiedza/WiedzaMcmlClient';

export const metadata = {
  title: 'Wiedza, Edukacja i Materiały dla Pacjenta | BM Clinic',
  description:
    'Kompendium wiedzy zaadoptowane z Bazy MCML: testy ryzyka, poradniki flebologiczne i proktologiczne, przygotowanie do EVLT, CLaCS, LHP oraz checklisty PDF.',
};

export default function WiedzaPage() {
  return (
    <main className="min-h-screen bg-[#070d10] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <WiedzaMcmlClient />
      </div>
    </main>
  );
}
