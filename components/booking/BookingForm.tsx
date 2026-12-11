'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { User, CreditCard, ShieldCheck, ArrowRight, Clock } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import { trackGoogleAdsConversion } from '@/components/analytics/GoogleAdsTagAndConsent';
import type { CampaignSpecialty } from '@/lib/campaignTracker';

interface Service {
  id: string;
  name: string;
  durationMin: number;
  categorySlug?: string;
  priceGrosze?: number;
}

interface Doctor {
  id: string;
  name: string;
  specialization?: string;
}

interface Slot {
  start: string;
  end: string;
}

const BOOKING_DEPOSIT_GROSZE = 5000;

function resolveServiceThumb(slug?: string, name?: string): string {
  const hay = `${slug || ''} ${name || ''}`.toLowerCase();
  if (hay.includes('zylaki') || hay.includes('naczyn') || hay.includes('flebolog') || hay.includes('doppler') || hay.includes('clacs')) {
    return '/assets/hd_005.webp';
  }
  if (hay.includes('proktolog') || hay.includes('hemoroid') || hay.includes('szczelin') || hay.includes('anoskop')) {
    return '/assets/hd_002.webp';
  }
  if (hay.includes('chirurg') || hay.includes('znamion') || hay.includes('tluszczak') || hay.includes('paznok')) {
    return '/assets/hd_006.webp';
  }
  if (hay.includes('estety') || hay.includes('laser') || hay.includes('rf') || hay.includes('hifu') || hay.includes('skór') || hay.includes('skor')) {
    return '/assets/hd_078.webp';
  }
  return '/assets/sky-lobby-hero.webp';
}

export default function BookingForm({
  services,
  doctors,
}: {
  services: Service[];
  doctors: Doctor[];
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const preselectedServiceId = searchParams.get('serviceId') || '';

  const [serviceId, setServiceId] = useState(preselectedServiceId || services[0]?.id || '');
  const [doctorId, setDoctorId] = useState(doctors[0]?.id || '');
  const [date, setDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [slots, setSlots] = useState<Slot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'redirecting' | 'error'>('idle');

  useEffect(() => {
    if (!serviceId || !doctorId || !date) return;
    let isCancelled = false;

    async function fetchSlots() {
      setStatus('loading');
      try {
        const res = await fetch(
          `/api/booking/availability?doctorId=${doctorId}&serviceId=${serviceId}&date=${date}`
        );
        const data = await res.json();
        if (!isCancelled) {
          setSlots(data.slots ?? []);
          setSelectedSlot(null);
          setStatus('idle');
        }
      } catch {
        if (!isCancelled) {
          setSlots([]);
          setStatus('idle');
        }
      }
    }

    fetchSlots();

    return () => {
      isCancelled = true;
    };
  }, [serviceId, doctorId, date]);

  const selectedServiceObj = services.find((s) => s.id === serviceId);

  async function submitBooking() {
    if (!selectedSlot || !email) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          doctorId,
          serviceId,
          patientEmail: email,
          patientPhone: phone,
          patientName: name,
          start: selectedSlot.start,
          end: selectedSlot.end,
        }),
      });

      if (!res.ok) {
        setStatus('error');
        return;
      }

      const data = await res.json();
      const visitId = String(data?.visitId || `bm-${Date.now()}`);
      const slotFormatted = new Date(selectedSlot.start).toLocaleString('pl-PL', {
        dateStyle: 'medium',
        timeStyle: 'short',
      });
      const serviceLabel = selectedServiceObj?.name || 'Konsultacja lekarska';

      addItem({
        serviceId: `deposit-${visitId}`,
        name: `Przedpłata za rezerwację: ${serviceLabel} (${slotFormatted})`,
        priceGrosze: BOOKING_DEPOSIT_GROSZE,
      });

      const cat = selectedServiceObj?.categorySlug || '';
      const mappedSpecialty: CampaignSpecialty =
        cat === 'proktologia'
          ? 'proktologia'
          : cat === 'zylaki-naczynka'
            ? 'flebologia'
            : cat === 'chirurgia-ogolna'
              ? 'chirurgia'
              : 'estetyka';
      trackGoogleAdsConversion({
        specialty: mappedSpecialty,
        action: 'book_consultation',
        valuePln: selectedServiceObj?.priceGrosze
          ? Math.round(selectedServiceObj.priceGrosze / 100)
          : 400,
        transactionId: visitId,
      });

      try {
        localStorage.setItem('bm_last_booking_email', email.trim());
      } catch {
        // Ignore storage errors
      }

      setStatus('redirecting');
      const params = new URLSearchParams({
        rezerwacja: visitId,
        usluga: serviceLabel,
        termin: selectedSlot.start,
      });
      router.push(`/cennik?${params.toString()}`);
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="space-y-8 text-white">
      {/* STEP 1: Select Service + Visual Preview */}
      <div className="space-y-3">
        <label className="flex items-center gap-2.5 text-sm font-bold text-white">
          <span className="shop-dial-badge flex h-7 w-7 items-center justify-center text-xs font-bold text-[#e7c667]">
            1
          </span>
          Wybierz usługę lub zabieg
        </label>

        <select
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          className="shop-alu-inset w-full rounded-xl p-3.5 text-sm font-medium text-white focus:border-[#d4af37] focus:outline-none"
        >
          <option value="" className="bg-[#16181c] text-white">-- Wybierz usługę z listy --</option>
          {services.map((s) => (
            <option key={s.id} value={s.id} className="bg-[#16181c] text-white">
              {s.name} ({s.durationMin} min)
            </option>
          ))}
        </select>

        {selectedServiceObj && (
          <div className="shop-alu-inset rounded-2xl p-3.5 flex items-center justify-between gap-4 border border-white/10">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#d4af37]/35 bg-[#121417]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resolveServiceThumb(selectedServiceObj.categorySlug, selectedServiceObj.name)}
                  alt={selectedServiceObj.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">{selectedServiceObj.name}</div>
                <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                  <Clock className="h-3 w-3 text-[#e7c667]" />
                  <span>Czas trwania: {selectedServiceObj.durationMin} min</span>
                </div>
              </div>
            </div>
            {selectedServiceObj.priceGrosze ? (
              <span className="shrink-0 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1 text-xs font-bold text-[#f0cf7b]">
                od {(selectedServiceObj.priceGrosze / 100).toFixed(0)} zł
              </span>
            ) : null}
          </div>
        )}
      </div>

      {/* STEP 2: Select Doctor */}
      <div className="space-y-3">
        <label className="flex items-center gap-2.5 text-sm font-bold text-white">
          <span className="shop-dial-badge flex h-7 w-7 items-center justify-center text-xs font-bold text-[#e7c667]">
            2
          </span>
          Specjalista
        </label>

        <div className="grid gap-3.5 sm:grid-cols-2">
          {doctors.map((d) => {
            const isSelected = doctorId === d.id;
            return (
              <button
                type="button"
                key={d.id}
                onClick={() => setDoctorId(d.id)}
                className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-[#d4af37] bg-[#d4af37]/12 shadow-[0_8px_22px_rgba(212,175,55,0.18)]'
                    : 'border-white/10 bg-[#121417]/80 hover:border-white/25'
                }`}
              >
                <div className="shop-dial-badge flex h-11 w-11 shrink-0 items-center justify-center text-[#e7c667]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{d.name}</p>
                  <p className="text-xs text-slate-400">
                    {d.specialization ||
                      'chirurg, specjalista chirurgii ogólnej, flebolog, proktolog'}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 3: Select Date & Time */}
      <div className="space-y-3">
        <label className="flex items-center gap-2.5 text-sm font-bold text-white">
          <span className="shop-dial-badge flex h-7 w-7 items-center justify-center text-xs font-bold text-[#e7c667]">
            3
          </span>
          Wybierz datę i godzinę wizyty
        </label>

        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
          className="shop-alu-inset w-full rounded-xl p-3.5 text-sm font-medium text-white focus:border-[#d4af37] focus:outline-none"
        />

        {status === 'loading' && (
          <p className="text-xs text-[#f0cf7b] animate-pulse">Sprawdzanie wolnych terminów...</p>
        )}

        {slots.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 pt-2 sm:grid-cols-4">
            {slots.map((slot) => {
              const isSelected = selectedSlot?.start === slot.start;
              return (
                <button
                  type="button"
                  key={slot.start}
                  data-bm-haptic="time-slot"
                  onClick={() => setSelectedSlot(slot)}
                  className={`bm-time-slot rounded-xl p-3.5 text-center text-xs font-bold transition cursor-pointer ${
                    isSelected
                      ? 'shop-gold-cta'
                      : 'shop-alu-btn hover:border-[#d4af37]/60'
                  }`}
                >
                  {new Date(slot.start).toLocaleTimeString('pl-PL', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </button>
              );
            })}
          </div>
        ) : (
          date &&
          status !== 'loading' && (
            <p className="text-xs text-slate-400 italic">
              Brak wolnych terminów w wybranym dniu. Wybierz inną datę.
            </p>
          )
        )}
      </div>

      {/* STEP 4: Patient Info & Mandatory 50 PLN Deposit */}
      {selectedSlot && (
        <div className="shop-alu-inset rounded-2xl border border-[#d4af37]/40 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#e7c667]" />
              Potwierdzenie terminu i obowiązkowa przedpłata
            </h3>
            <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1 text-xs font-bold text-[#f0cf7b]">
              Przedpłata: 50,00 zł
            </span>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#121417]/80 p-3.5 text-xs text-slate-300 flex items-start gap-2.5 leading-relaxed">
            <CreditCard className="h-4 w-4 text-[#e7c667] shrink-0 mt-0.5" />
            <span>
              Aby termin został trwale zapisany i zarezerwowany, wymagana jest{' '}
              <strong className="text-white">przedpłata 50,00 zł</strong> (zaliczana na poczet wizyty). Po kliknięciu
              przycisku automatycznie przejdziesz do zakładki <strong className="text-[#f0cf7b]">Zapłać online</strong>, gdzie
              przedpłata będzie gotowa w koszyku.
            </span>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Imię i nazwisko"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="shop-alu-inset w-full rounded-xl p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
            />
            <input
              type="email"
              required
              placeholder="Adres e-mail (potwierdzenie rezerwacji) *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="shop-alu-inset w-full rounded-xl p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
            />
            <input
              type="tel"
              placeholder="Numer telefonu (SMS z przypomnieniem)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="shop-alu-inset w-full rounded-xl p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#d4af37] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={submitBooking}
            disabled={!email || status === 'loading' || status === 'redirecting'}
            className="shop-gold-cta deposit-sheen-btn w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold transition disabled:opacity-40 cursor-pointer"
          >
            <span>
              {status === 'loading'
                ? 'Zapisywanie terminu...'
                : status === 'redirecting'
                  ? 'Przekierowywanie do Zapłać online...'
                  : 'Zarezerwuj termin i przejdź do Zapłać online (50 zł)'}
            </span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {status === 'error' && (
        <p className="text-xs font-semibold text-red-400">
          Wystąpił błąd podczas rejestracji. Spróbuj ponownie lub skontaktuj się z rejestracją.
        </p>
      )}
    </div>
  );
}
