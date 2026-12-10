import Link from 'next/link';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Polityka Prywatności i RODO · BM Clinic Warszawa',
  description:
    'Polityka Prywatności, RODO oraz zasady przetwarzania danych Google API (Limited Use) w serwisie bmclinic.co (BM Clinic · ul. Targowa 44, Warszawa).',
  alternates: {
    canonical: '/polityka-prywatnosci',
  },
};

export default function PolitykaPage() {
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
              <ShieldCheck className="h-5 w-5 text-[#2563eb]" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
              Informacja RODO · Ochrona Danych Medycznych
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-4xl font-semibold">
            Polityka Prywatności BM Clinic &amp; Bujok Medical
          </h1>

          <div className="space-y-4 text-sm leading-relaxed text-[#334155]">
            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">1. Administrator Danych Osobowych</h2>
              <p>
                Administratorem danych osobowych jest <strong>BM Clinic · Bujok Medical</strong> z siedzibą przy
                ul. Targowa 44, Warszawa, kontakt:{' '}
                <a href="mailto:kontakt@bmclinic.co" className="font-semibold text-[#1d4ed8] hover:underline">
                  kontakt@bmclinic.co
                </a>
                , tel. +48 510 432 361.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">2. Cele i podstawy przetwarzania</h2>
              <p>
                Dane przetwarzane są w celu rejestracji wizyt lekarskich, przygotowania kwalifikacji do zabiegu,
                udzielania świadczeń zdrowotnych i prowadzenia dokumentacji medycznej (art. 6 ust. 1 lit. b i c oraz
                art. 9 ust. 2 lit. h RODO), a także kontaktu w sprawach zgłoszeń z formularzy na stronie.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">3. Zgody zabiegowe i komunikacja SMS/E-mail</h2>
              <p>
                Kody SMS (WebOTP) w Strefie Pacjenta oraz powiadomienia e-mail służą wyłącznie potwierdzeniu terminu,
                przekazaniu właściwych kart zgody przed zabiegiem oraz bezpiecznej komunikacji z rejestracją kliniki.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">4. Prawa Pacjenta i Użytkownika</h2>
              <p>
                Przysługuje Pani/Panu prawo dostępu do danych, ich sprostowania, ograniczenia przetwarzania oraz
                wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych (UODO). Zapytania prosimy kierować na adres:{' '}
                <a href="mailto:kontakt@bmclinic.co" className="font-semibold text-[#1d4ed8] hover:underline">
                  kontakt@bmclinic.co
                </a>.
              </p>
            </section>

            <section className="space-y-1.5">
              <h2 className="font-semibold text-base text-[#0c1324]">
                5. Dane z usług Google (Google OAuth &amp; Google Calendar API)
              </h2>
              <p>
                Aplikacja <strong>bmclinic.co</strong> (w tym moduł wewnętrzny Chronos Vault dla zespołu kliniki)
                korzysta z logowania Google OAuth oraz zakresu uprawnień <code>calendar.events</code> wyłącznie w celu
                synchronizacji grafiku wizyt i zadań zespołu BM Clinic z Kalendarzem Google na wyraźne żądanie
                zalogowanego użytkownika.
              </p>
              <p>
                Dane pozyskane przez interfejsy Google API nie są sprzedawane, nie są przekazywane podmiotom trzecim w
                celach reklamowych ani wykorzystywane do trenowania modeli AI. Przetwarzanie i przekazywanie informacji
                otrzymanych z Google API odbywa się w pełnej zgodności z{' '}
                <a
                  href="https://developers.google.com/terms/api-services-user-data-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1d4ed8] hover:underline"
                >
                  Google API Services User Data Policy
                </a>
                , w tym z wymogami <strong>Limited Use</strong>. Użytkownik może w każdej chwili cofnąć dostęp w
                ustawieniach swojego konta Google (<code>myaccount.google.com/permissions</code>) lub żądać usunięcia
                danych pod adresem{' '}
                <a href="mailto:kontakt@bmclinic.co" className="font-semibold text-[#1d4ed8] hover:underline">
                  kontakt@bmclinic.co
                </a>.
              </p>
            </section>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/strefa-pacjenta" className="strefa-cobalt-cta rounded-[15px] px-5 py-2.5 text-xs font-bold">
              Przejdź do Strefy Pacjenta
            </Link>
            <Link href="/kontakt" className="strefa-pearl-pill rounded-[15px] px-5 py-2.5 text-xs font-semibold">
              Kontakt z kliniką
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
