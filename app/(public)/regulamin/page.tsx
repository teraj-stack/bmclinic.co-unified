import Link from 'next/link';
import { FileCheck2, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Regulamin Świadczenia Usług i Rezerwacji',
  description: 'Zasady rezerwacji wizyt, płatności online oraz przygotowania do zabiegów w BM Clinic · Bujok Medical.',
  alternates: { canonical: '/regulamin' },
};

export default function RegulaminPage() {
  return (
    <main className="strefa-pearl-canvas min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-3xl space-y-6">
        <Link
          href="/"
          className="strefa-pearl-pill inline-flex items-center gap-1.5 rounded-[15px] px-4 py-2 text-xs font-semibold"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#2563eb]" />
          Powrót na stronę główną
        </Link>

        <article className="strefa-pearl-card rounded-[28px] p-7 sm:p-10 space-y-6 text-[#0c1324]">
          <div className="flex items-center gap-3">
            <div className="strefa-pearl-emblem flex h-11 w-11 items-center justify-center rounded-xl">
              <FileCheck2 className="h-5 w-5 text-[#2563eb]" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
              Regulamin · Zasady Rezerwacji i Zabiegów
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-semibold">
            Regulamin Serwisu i Rezerwacji BM Clinic
          </h1>

          <div className="space-y-4 text-sm leading-relaxed text-[#334155]">
            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">1. Rezerwacja wizyt i kwalifikacja</h2>
              <p>
                Rezerwacja konsultacji i zabiegów możliwa jest online przez zakładkę{' '}
                <Link data-bm-plain="true" href="/rezerwacja" className="font-semibold text-[#1d4ed8] hover:underline">Rezerwacja</Link>,
                przez cennik zabiegowy oraz telefonicznie pod numerem{' '}
                <a href="tel:+48510432361" className="font-semibold text-[#1d4ed8] hover:underline">+48 510 432 361</a>.
                Ostateczną kwalifikację do procedury medycznej przeprowadza lekarz podczas konsultacji.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">2. Przygotowanie i zgody przedzabiegowe</h2>
              <p>
                Pacjent przed wizytą ma dostęp do kompletu 22 formularzy zgody (.DOCX) w{' '}
                <Link href="/strefa-pacjenta" className="font-semibold text-[#1d4ed8] hover:underline">Strefie Pacjenta</Link>.
                Podpisana zgoda stanowi warunek wykonania procedury w dniu wizyty.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">3. Odwołanie terminu i zwroty</h2>
              <p>
                Zmiana lub bezpłatne odwołanie wizyty prosimy zgłaszać najpóźniej 24 godziny przed planowanym terminem
                telefonicznie (+48 510 432 361) lub na adres{' '}
                <a href="mailto:kontakt@bujokmedical.pl" className="font-semibold text-[#1d4ed8] hover:underline">kontakt@bujokmedical.pl</a>.
              </p>
            </section>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/rezerwacja" className="strefa-cobalt-cta rounded-[15px] px-5 py-2.5 text-xs font-bold">
              Umów wizytę online
            </Link>
            <Link href="/faq" className="strefa-pearl-pill rounded-[15px] px-5 py-2.5 text-xs font-semibold">
              Przeczytaj FAQ
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
