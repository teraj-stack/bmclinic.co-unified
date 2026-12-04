import { UserCheck } from 'lucide-react';
import { getPatientSession } from '@/lib/patientSession';
import { ensurePatientAccountForSession } from '@/lib/patientZoneStore';
import { updateProfile } from '../actions';

export const dynamic = 'force-dynamic';

export default async function PacjentProfilPage() {
  const session = await getPatientSession();
  const account = session ? ensurePatientAccountForSession(session) : null;
  const login = account?.login ?? session?.login ?? session?.name ?? '';
  const phone = account?.phone ?? session?.phone ?? '';
  const email = account?.email ?? session?.email ?? '';

  return (
    <section className="strefa-pearl-card max-w-xl rounded-[26px] p-6 sm:p-8 space-y-5">
      <div className="flex items-center gap-3">
        <div className="strefa-pearl-emblem flex h-10 w-10 items-center justify-center rounded-xl">
          <UserCheck className="h-5 w-5 text-[#2563eb]" />
        </div>
        <div>
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-[#0c1324]">
            Twój login i dane kontaktowe
          </h1>
          <p className="text-xs text-[#5b6987]">
            Dane służą wyłącznie do uproszczonego logowania oraz kontaktu z kliniki.
          </p>
        </div>
      </div>

      <form action={updateProfile} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#46536e]">
            Pseudonim / login
          </label>
          <input
            name="login"
            defaultValue={login}
            placeholder="Twój login lub pseudonim"
            className="strefa-pearl-input w-full rounded-2xl px-4 py-3 text-sm focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#46536e]">
            Telefon kontaktowy
          </label>
          <input
            name="phone"
            defaultValue={phone}
            placeholder="+48 500 000 000"
            className="strefa-pearl-input w-full rounded-2xl px-4 py-3 text-sm focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#46536e]">
            Adres e-mail
          </label>
          <input
            name="email"
            type="email"
            defaultValue={email}
            placeholder="twoj@email.pl"
            className="strefa-pearl-input w-full rounded-2xl px-4 py-3 text-sm focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="strefa-cobalt-cta rounded-full px-6 py-2.5 text-xs font-bold"
        >
          Zapisz kontakt
        </button>
      </form>
    </section>
  );
}
