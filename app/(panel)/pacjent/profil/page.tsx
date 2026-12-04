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
    <div className="max-w-md space-y-4">
      <h1 className="text-xl font-semibold">Twój login i dane kontaktowe</h1>
      <p className="text-sm opacity-75">
        Dane służą wyłącznie do uproszczonego logowania oraz kontaktu z kliniki.
      </p>
      <form action={updateProfile} className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium opacity-75">Pseudonim / login</label>
          <input
            name="login"
            defaultValue={login}
            placeholder="Twój login lub pseudonim"
            className="w-full rounded border p-2"
            style={{ borderColor: 'var(--border-color)' }}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium opacity-75">Telefon kontaktowy</label>
          <input
            name="phone"
            defaultValue={phone}
            placeholder="+48 500 000 000"
            className="w-full rounded border p-2"
            style={{ borderColor: 'var(--border-color)' }}
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium opacity-75">Adres e-mail</label>
          <input
            name="email"
            type="email"
            defaultValue={email}
            placeholder="twoj@email.pl"
            className="w-full rounded border p-2"
            style={{ borderColor: 'var(--border-color)' }}
          />
        </div>
        <button
          type="submit"
          className="rounded bg-[var(--text-primary)] px-4 py-2 text-[var(--bg-primary)] cursor-pointer"
        >
          Zapisz kontakt
        </button>
      </form>
    </div>
  );
}
