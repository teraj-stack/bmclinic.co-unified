'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  PhoneCall,
  Clock,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  User,
  FileText,
} from 'lucide-react';
import { TELEPORADY_OFFERS, type TeleporadaOffer } from '@/lib/teleporadyCatalog';
import { useCart } from '@/components/cart/CartProvider';
import { trackGoogleAdsConversion } from '@/components/analytics/GoogleAdsTagAndConsent';
import type { CampaignSpecialty } from '@/lib/campaignTracker';

interface DoctorOption {
  id: string;
  name: string;
  specialization?: string;
}

interface Slot {
  start: string;
  end: string;
}

function formatPln(grosze: number): string {
  return `${(grosze / 100).toFixed(0)} zł`;
}

export default function TeleporadaBookingForm({
  doctors,
}: {
  doctors: DoctorOption[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const initialId = searchParams.get('usluga') || TELEPORADY_OFFERS[0].id;
  const [selectedId, setSelectedId] = useState<string>(
    TELEPORADY_OFFERS.some((o) => o.id === initialId) ? initialId : TELEPORADY_OFFERS[0].id
  );
  const [doctorId, setDoctorId] = useState<string>(doctors[0]?.id || 'dr-jan-bujok');
  const [date, setDate] = useState<string>(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [patientNote, setPatientNote] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'redirecting' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedOffer: TeleporadaOffer =
    TELEPORADY_OFFERS.find((o) => o.id === selectedId) || TELEPORADY_OFFERS[0];

  useEffect(() => {
    if (!selectedId || !doctorId || !date) return;
    let cancelled = false;

    async function loadSlots() {
      setStatus('loading');
      try {
        const res = await fetch(
          `/api/booking/availability?doctorId=${encodeURIComponent(doctorId)}&serviceId=${encodeURIComponent(selectedId)}&date=${encodeURIComponent(date)}`
        );
        const data = await res.json();
        if (!cancelled) {
          setSlots(Array.isArray(data.slots) ? data.slots : []);
          setSelectedSlot(null);
          setStatus('idle');
        }
      } catch {
        if (!cancelled) {
          setSlots([]);
          setStatus('idle');
        }
      }
    }

    void loadSlots();
    return () => {
      cancelled = true;
    };
  }, [selectedId, doctorId, date]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);

    if (!selectedSlot) {
      setErrorMsg('Wybierz dogodną godzinę teleporady.');
      return;
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 9) {
      setErrorMsg('Podaj poprawny numer telefonu (min. 9 cyfr) — na ten numer zadzwoni lekarz.');
      return;
    }
    if (!email.trim().includes('@')) {
      setErrorMsg('Podaj poprawny adres e-mail do potwierdzenia rezerwacji.');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId,
          serviceId: selectedOffer.id,
          channel: 'phone_teleporada',
          patientName: name.trim(),
          patientPhone: phone.trim(),
          patientEmail: email.trim(),
          patientNote: patientNote.trim(),
          start: selectedSlot.start,
          end: selectedSlot.end,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || 'Nie udało się utworzyć rezerwacji teleporady.');
        setStatus('error');
        return;
      }

      const visitId = String(data?.visitId || `bm-tel-${Date.now()}`);
      const slotFormatted = new Date(selectedSlot.start).toLocaleString('pl-PL', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });

      addItem({
        serviceId: `teleporada-${visitId}`,
        name: `Teleporada telefoniczna: ${selectedOffer.name} (${slotFormatted})`,
        priceGrosze: selectedOffer.priceGrosze,
      });

      const mappedSpec: CampaignSpecialty =
        selectedOffer.specialty === 'kontynuacja' ? 'proktologia' : selectedOffer.specialty;
      trackGoogleAdsConversion({
        specialty: mappedSpec,
        action: 'book_consultation',
        valuePln: Math.round(selectedOffer.priceGrosze / 100),
        transactionId: visitId,
      });

      try {
        localStorage.setItem('bm_last_booking_email', email.trim());
        localStorage.setItem('bm_last_booking_name', name.trim());
        localStorage.setItem('bm_last_booking_phone', phone.trim());
      } catch {}

      setStatus('redirecting');
      router.push('/sklep/koszyk');
    } catch {
      setErrorMsg('Wystąpił problem z połączeniem. Spróbuj ponownie lub zadzwoń: +48 510 432 361.');
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 text-[#1c2930]">
      <div className="rounded-2xl border border-[#d7cfc0] bg-[#f4efe4] px-4 py-3.5 text-xs text-[#2d3e46] leading-relaxed flex items-start gap-3">
        <PhoneCall className="h-4 w-4 text-[#1c2930] shrink-0 mt-0.5" />
        <div>
          <strong className="text-[#1c2930] block">Teleporada telefoniczna — bezpośrednio na bmclinic.co</strong>
          O wybranej godzinie lekarz BM Clinic zadzwoni bezpośrednio na podany przez Ciebie numer telefonu. Bez instalowania aplikacji i bez wychodzenia z domu.
        </div>
      </div>

      {/* Krok 1: Rodzaj teleporady */}
      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-[0.14em] text-[#5e4d38]">
          1. Wybierz rodzaj e-wizyty telefonicznej
        </label>
        <div className="grid grid-cols-1 gap-2.5">
          {TELEPORADY_OFFERS.map((offer) => {
            const active = offer.id === selectedOffer.id;
            return (
              <button
                key={offer.id}
                type="button"
                onClick={() => setSelectedId(offer.id)}
                className={`text-left rounded-2xl border p-4 transition cursor-pointer ${
                  active
                    ? 'border-[#1c2930] bg-[#f2ece0] shadow-[0_8px_22px_rgba(28,41,48,0.09)]'
                    : 'border-[#dfd9cc] bg-white hover:border-[#b7ad9a] hover:bg-[#faf8f3]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full border border-[#d6cfc0] bg-[#f6f3eb] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1c2930]">
                        {offer.specialtyLabel}
                      </span>
                      {offer.badge && (
                        <span className="rounded-full border border-[#1c2930]/20 bg-[#1c2930] px-2.5 py-0.5 text-[10px] font-semibold text-[#e9d2b5]">
                          {offer.badge}
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-[#1c2930]">{offer.name}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base font-bold text-[#1c2930]">{formatPln(offer.priceGrosze)}</div>
                    <div className="text-[11px] text-[#5c6b72]">{offer.durationMin} min · telefon</div>
                  </div>
                </div>
                <p className="mt-2 text-xs text-[#43535b] leading-relaxed">{offer.shortDesc}</p>
                {active && (
                  <ul className="mt-3 space-y-1 border-t border-[#dfd8c9] pt-2.5 text-[11px] text-[#28373e]">
                    {offer.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#1c2930] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Krok 2: Lekarz, data i godzina */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="space-y-1.5 text-xs">
          <span className="font-bold uppercase tracking-[0.12em] text-[#5e4d38]">2. Lekarz prowadzący</span>
          <select
            value={doctorId}
            onChange={(e) => setDoctorId(e.target.value)}
            className="w-full rounded-xl border border-[#cfc8b8] bg-white px-3.5 py-2.5 text-sm text-[#1c2930] focus:border-[#1c2930] focus:outline-none"
          >
            {doctors.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}{d.specialization ? ` — ${d.specialization}` : ''}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1.5 text-xs">
          <span className="font-bold uppercase tracking-[0.12em] text-[#5e4d38]">3. Data teleporady</span>
          <input
            type="date"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-[#cfc8b8] bg-white px-3.5 py-2.5 text-sm text-[#1c2930] focus:border-[#1c2930] focus:outline-none"
          />
        </label>
      </div>

      {/* Godziny */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-[0.12em] text-[#5e4d38] flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            4. Wybierz godzinę rozmowy telefonicznej
          </span>
          <span className="text-[11px] text-[#5c6b72]">Czas: {selectedOffer.durationMin} min</span>
        </div>

        {status === 'loading' && slots.length === 0 ? (
          <div className="rounded-xl border border-[#dfd9cc] bg-[#f7f4ed] p-4 text-center text-xs text-[#4a5b63]">
            Sprawdzanie dostępnych godzin…
          </div>
        ) : slots.length === 0 ? (
          <div className="rounded-xl border border-[#d6c3a0] bg-[#faf3e6] p-4 text-xs text-[#4b3a24]">
            Brak wolnych terminów w tym dniu — wybierz kolejną datę lub zadzwoń do rejestracji: <strong>+48 510 432 361</strong>.
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {slots.map((slot) => {
              const label = new Date(slot.start).toLocaleTimeString('pl-PL', {
                hour: '2-digit',
                minute: '2-digit',
              });
              const isSelected = selectedSlot?.start === slot.start;
              return (
                <button
                  key={slot.start}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                    isSelected
                      ? 'border-[#1c2930] bg-[#1c2930] text-[#f4f3ef] font-bold shadow'
                      : 'border-[#d6cfc0] bg-white text-[#1c2930] hover:border-[#1c2930] hover:bg-[#f4efe4]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Krok 5: Dane pacjenta */}
      <div className="space-y-3 border-t border-[#e2dcd0] pt-5">
        <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5e4d38] flex items-center gap-1.5">
          <User className="h-3.5 w-3.5" />
          5. Twoje dane do kontaktu telefonicznego
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <label className="space-y-1.5">
            <span className="font-semibold text-[#1c2930]">
              Numer telefonu (wymagany — lekarz zadzwoni na ten numer) *
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+48 600 000 000"
              className="w-full rounded-xl border border-[#cfc8b8] bg-white px-3.5 py-2.5 text-sm text-[#1c2930] placeholder:text-[#8b969c] focus:border-[#1c2930] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-[#1c2930]">Adres e-mail (potwierdzenie terminu) *</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jan.kowalski@email.pl"
              className="w-full rounded-xl border border-[#cfc8b8] bg-white px-3.5 py-2.5 text-sm text-[#1c2930] placeholder:text-[#8b969c] focus:border-[#1c2930] focus:outline-none"
            />
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
          <label className="space-y-1.5">
            <span className="font-semibold text-[#1c2930]">Imię i nazwisko *</span>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Imię i nazwisko"
              className="w-full rounded-xl border border-[#cfc8b8] bg-white px-3.5 py-2.5 text-sm text-[#1c2930] placeholder:text-[#8b969c] focus:border-[#1c2930] focus:outline-none"
            />
          </label>

          <label className="space-y-1.5">
            <span className="font-semibold text-[#1c2930] flex items-center gap-1">
              <FileText className="h-3.5 w-3.5 text-[#5e4d38]" />
              Krótki temat rozmowy (opcjonalnie)
            </span>
            <input
              type="text"
              maxLength={240}
              value={patientNote}
              onChange={(e) => setPatientNote(e.target.value)}
              placeholder="np. kwalifikacja LHP, omówienie USG Doppler, e-recepta"
              className="w-full rounded-xl border border-[#cfc8b8] bg-white px-3.5 py-2.5 text-sm text-[#1c2930] placeholder:text-[#8b969c] focus:border-[#1c2930] focus:outline-none"
            />
          </label>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-800">
          {errorMsg}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-2xl border border-[#d6cfc0] bg-[#f4efe4] p-4">
        <div className="space-y-1 text-xs">
          <div className="font-bold text-[#1c2930] flex items-center gap-1.5">
            <CreditCard className="h-4 w-4 text-[#5e4d38]" />
            Do zapłaty w koszyku: <span className="text-[#1c2930] text-sm font-extrabold">{formatPln(selectedOffer.priceGrosze)}</span>
          </div>
          <div className="text-[11px] text-[#43535b] flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[#1c2930] shrink-0" />
            Automatyczny mail potwierdzający + przypomnienie 24h przed rozmową.
          </div>
        </div>

        <button
          type="submit"
          disabled={status === 'loading' || status === 'redirecting' || !selectedSlot}
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1c2930] hover:bg-[#263841] px-5 py-3 text-xs sm:text-sm font-bold text-[#f4f3ef] shadow-md disabled:opacity-45 cursor-pointer shrink-0 transition"
        >
          <span>
            {status === 'redirecting'
              ? 'Przechodzenie do płatności…'
              : status === 'loading'
                ? 'Rezerwowanie…'
                : 'Zarezerwuj e-wizytę i przejdź do płatności'}
          </span>
          <ArrowRight className="h-4 w-4 text-[#e9d2b5]" />
        </button>
      </div>
    </form>
  );
}
