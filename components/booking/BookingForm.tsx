'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { User, CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';

interface Service {
  id: string;
  name: string;
  durationMin: number;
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

  // Load available slots whenever serviceId, doctorId, or date changes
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
    <div className="mt-8 space-y-8">
      {/* STEP 1: Select Service */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs text-slate-950">
            1
          </span>
          Wybierz usługę lub zabieg
        </label>

        <select
          value={serviceId}
          onChange={(e) => setServiceId(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm font-medium text-slate-900 shadow-sm focus:border-amber-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        >
          <option value="">-- Wybierz usługę z listy --</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.durationMin} min)
            </option>
          ))}
        </select>
      </div>

      {/* STEP 2: Select Doctor */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs text-slate-950">
            2
          </span>
          Specjalista
        </label>

        <div className="grid gap-3 sm:grid-cols-2">
          {doctors.map((d) => {
            const isSelected = doctorId === d.id;
            return (
              <button
                type="button"
                key={d.id}
                onClick={() => setDoctorId(d.id)}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-amber-500 bg-amber-500/10 dark:bg-amber-500/15 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900'
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 font-bold dark:bg-slate-800 dark:text-slate-200">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{d.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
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
        <label className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs text-slate-950">
            3
          </span>
          Wybierz datę i godzinę wizyty
        </label>

        <input
          type="date"
          value={date}
          min={new Date().toISOString().split('T')[0]}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm font-medium text-slate-900 shadow-sm focus:border-amber-500 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
        />

        {status === 'loading' && (
          <p className="text-xs text-slate-500 animate-pulse">Sprawdzanie wolnych terminów...</p>
        )}

        {slots.length > 0 ? (
          <div className="grid grid-cols-3 gap-2.5 pt-2 sm:grid-cols-4">
            {slots.map((slot) => {
              const isSelected = selectedSlot?.start === slot.start;
              return (
                <button
                  type="button"
                  key={slot.start}
                  data-bm-haptic="time-slot"
                  onClick={() => setSelectedSlot(slot)}
                  className={`bm-time-slot rounded-xl border p-3 text-center text-xs font-semibold transition cursor-pointer ${
                    isSelected
                      ? 'border-sky-400 bg-emerald-600 text-white shadow-md'
                      : 'border-slate-200/90 bg-white/90 text-slate-800 hover:border-sky-300 dark:border-slate-700/80 dark:bg-slate-900/90 dark:text-slate-200'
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
            <p className="text-xs text-slate-500 italic">
              Brak wolnych terminów w wybranym dniu. Wybierz inną datę.
            </p>
          )
        )}
      </div>

      {/* STEP 4: Patient Info & Mandatory 50 PLN Deposit */}
      {selectedSlot && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-6 space-y-4 dark:bg-amber-500/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-amber-500" />
              Potwierdzenie terminu i obowiązkowa przedpłata
            </h3>
            <span className="rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-amber-300">
              Przedpłata: 50,00 zł
            </span>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-white/80 dark:bg-slate-900/70 p-3.5 text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5 leading-relaxed">
            <CreditCard className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              Aby termin został trwale zapisany i zarezerwowany, wymagana jest{' '}
              <strong>przedpłata 50,00 zł</strong> (zaliczana na poczet wizyty). Po kliknięciu
              przycisku automatycznie przejdziesz do zakładki <strong>Zapłać online</strong>, gdzie
              przedpłata będzie gotowa w koszyku.
            </span>
          </div>

          <div className="space-y-3">
            <input
              type="text"
              placeholder="Imię i nazwisko"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="email"
              required
              placeholder="Adres e-mail (potwierdzenie rezerwacji) *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
            <input
              type="tel"
              placeholder="Numer telefonu (SMS z przypomnieniem)"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            />
          </div>

          <button
            type="button"
            onClick={submitBooking}
            disabled={!email || status === 'loading' || status === 'redirecting'}
            className="btn-gold deposit-sheen-btn w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm shadow-md transition disabled:opacity-40 cursor-pointer"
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
        <p className="text-xs font-semibold text-red-600">
          Wystąpił błąd podczas rejestracji. Spróbuj ponownie lub skontaktuj się z rejestracją.
        </p>
      )}
    </div>
  );
}
