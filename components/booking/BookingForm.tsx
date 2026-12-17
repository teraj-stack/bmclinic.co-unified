'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CreditCard, ShieldCheck, ArrowRight, Clock, PhoneCall, ChevronDown } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import { trackGoogleAdsConversion } from '@/components/analytics/GoogleAdsTagAndConsent';
import type { CampaignSpecialty } from '@/lib/campaignTracker';
import {
  SPECIALTY_CONFIGS,
  getSpecialtyConsultations,
  normalizeSpecialtyServiceId,
  resolveSpecialtyFromServiceId,
  type SpecialtySlug,
} from '@/lib/specialtyBookingConfig';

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

export default function BookingForm({
  services,
  doctors,
  specialty,
  mode = 'full',
  controlledServiceId,
  onServiceChange,
}: {
  services: Service[];
  doctors: Doctor[];
  specialty?: SpecialtySlug;
  mode?: 'service' | 'datetime' | 'full';
  controlledServiceId?: string;
  onServiceChange?: (id: string) => void;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const preselectedServiceId = searchParams.get('serviceId') || '';

  const activeSpecialty: SpecialtySlug =
    specialty ?? resolveSpecialtyFromServiceId(controlledServiceId || preselectedServiceId);
  const specConfig = SPECIALTY_CONFIGS[activeSpecialty];
  const consultationOptions = getSpecialtyConsultations(activeSpecialty);

  // W trybie 'datetime' zachowujemy dokładnie klikniętą usługę (konsultacja, teleporada lub konkretny zabieg)
  const resolveInitialServiceId = () => {
    const raw = controlledServiceId || preselectedServiceId;
    if (mode === 'datetime' && raw) {
      const exactCatalog = services.find((s) => s.id === raw);
      const exactExtra = (specConfig.extraShopItems ?? []).find((e) => e.id === raw);
      const exactConsult = consultationOptions.find((c) => c.id === raw);
      if (exactCatalog || exactExtra || exactConsult) {
        return raw;
      }
    }
    return normalizeSpecialtyServiceId(activeSpecialty, raw);
  };

  const [internalServiceId, setInternalServiceId] = useState(resolveInitialServiceId);
  const serviceId = controlledServiceId !== undefined ? controlledServiceId : internalServiceId;

  const matchedConsult = consultationOptions.find((o) => o.id === serviceId);
  const matchedCatalog = services.find((s) => s.id === serviceId);
  const matchedExtra = (specConfig.extraShopItems ?? []).find((e) => e.id === serviceId);
  const isTeleporada =
    matchedConsult?.group === 'teleporada' ||
    serviceId.toLowerCase().includes('e-wizyta') ||
    serviceId.toLowerCase().includes('teleporad');

  const selectedServiceObj = {
    id: serviceId,
    name:
      matchedConsult?.label ??
      matchedCatalog?.name ??
      matchedExtra?.name ??
      consultationOptions[0].label,
    shortSpecialty:
      matchedConsult?.shortSpecialty ??
      matchedCatalog?.name ??
      matchedExtra?.name ??
      specConfig.shortLabel,
    durationMin:
      matchedConsult?.durationMin ??
      matchedCatalog?.durationMin ??
      matchedExtra?.durationMin ??
      (isTeleporada ? 20 : 30),
    priceGrosze:
      matchedConsult?.priceGrosze ??
      matchedCatalog?.priceGrosze ??
      matchedExtra?.priceGrosze ??
      consultationOptions[0].priceGrosze,
  };

  const setServiceId = (nextId: string) => {
    const normalized = normalizeSpecialtyServiceId(activeSpecialty, nextId);
    setInternalServiceId(normalized);
    onServiceChange?.(normalized);
  };

  const doctorId = doctors[0]?.id || '';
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
    if (mode === 'service') return;
    if (!serviceId || !doctorId || !date) return;
    let isCancelled = false;

    async function fetchSlots() {
      setStatus('loading');
      try {
        const res = await fetch(
          `/api/booking/availability?doctorId=${encodeURIComponent(doctorId)}&serviceId=${encodeURIComponent(serviceId)}&date=${encodeURIComponent(date)}`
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
  }, [mode, serviceId, doctorId, date]);

  const morningTeleSlots = isTeleporada
    ? slots.filter((s) => new Date(s.start).getHours() < 15)
    : [];
  const eveningTeleSlots = isTeleporada
    ? slots.filter((s) => new Date(s.start).getHours() >= 19)
    : [];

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
          patientNote: isTeleporada ? 'Tryb: Teleporada telefoniczna' : undefined,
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
      const baseLabel = selectedServiceObj.name;
      const serviceLabel =
        isTeleporada && !baseLabel.toLowerCase().includes('teleporad')
          ? `Teleporada: ${baseLabel}`
          : baseLabel;

      addItem({
        serviceId: `deposit-${visitId}`,
        name: `Przedpłata za rezerwację: ${serviceLabel} (${slotFormatted})`,
        priceGrosze: BOOKING_DEPOSIT_GROSZE,
        specialty: activeSpecialty,
      });

      const mappedSpecialty: CampaignSpecialty =
        activeSpecialty === 'proktologia'
          ? 'proktologia'
          : activeSpecialty === 'flebologia'
            ? 'flebologia'
            : activeSpecialty === 'chirurgia-ogolna'
              ? 'chirurgia'
              : 'estetyka';
      trackGoogleAdsConversion({
        specialty: mappedSpecialty,
        action: 'book_consultation',
        valuePln: Math.round(selectedServiceObj.priceGrosze / 100),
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
      router.push(`/koszyk/${activeSpecialty}?${params.toString()}`);
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="space-y-7 text-white">
      {/* Wybrana usługa — w trybie 'datetime' wyświetlamy WYŁĄCZNIE klikniętą usługę */}
      {mode !== 'datetime' ? (
        <div className="space-y-3">
          <label className="flex items-center gap-2.5 text-sm font-bold text-white">
            <span className="shop-dial-badge flex h-7 w-7 items-center justify-center text-xs font-bold text-[#e7c667]">
              1
            </span>
            Wybierz rodzaj konsultacji — {specConfig.shortLabel}
          </label>

          <div className="relative">
            <select
              value={serviceId}
              onChange={(e) => setServiceId(e.target.value)}
              style={{ WebkitAppearance: 'none', appearance: 'none', backgroundImage: 'none' }}
              className="shop-alu-inset w-full appearance-none rounded-xl border border-[#d4af37]/35 bg-[#12151b] py-3.5 pl-4 pr-11 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition hover:border-[#d4af37]/65 focus:border-[#e7c667] focus:outline-none cursor-pointer"
            >
              {consultationOptions.map((opt) => (
                <option key={opt.id} value={opt.id} className="bg-[#16181c] text-white">
                  {opt.label} ({opt.durationMin} min)
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#e7c667]" />
          </div>
        </div>
      ) : (
        <div
          className={`shop-alu-inset rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 border ${
            isTeleporada
              ? 'border-emerald-400/65 bg-emerald-400/10 shadow-[0_10px_26px_rgba(52,211,153,0.16)]'
              : 'border-[#d4af37]/65 bg-[#d4af37]/10 shadow-[0_10px_26px_rgba(212,175,55,0.16)]'
          }`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            {isTeleporada ? (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-emerald-400/45 bg-emerald-500/15 text-emerald-300">
                <PhoneCall className="h-6 w-6" />
              </div>
            ) : (
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#d4af37]/40 bg-[#121417]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={specConfig.thumbImage}
                  alt={selectedServiceObj.name}
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="min-w-0">
              <div
                className={`text-[11px] uppercase tracking-[0.16em] font-bold ${
                  isTeleporada ? 'text-emerald-300' : 'text-[#e7c667]'
                }`}
              >
                {isTeleporada ? `Teleporada · ${specConfig.shortLabel}` : `Wybrana usługa · ${specConfig.shortLabel}`}
              </div>
              <div className="text-base sm:text-lg font-bold text-white leading-snug">
                {isTeleporada ? selectedServiceObj.shortSpecialty : selectedServiceObj.name}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-300">
                <Clock className={`h-3.5 w-3.5 shrink-0 ${isTeleporada ? 'text-emerald-300' : 'text-[#e7c667]'}`} />
                <span>
                  {isTeleporada
                    ? `Rozmowa telefoniczna · ${selectedServiceObj.durationMin} min`
                    : `Czas trwania: ${selectedServiceObj.durationMin} min · Gabinet (Targowa 44)`}
                </span>
              </div>
            </div>
          </div>
          <span
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-bold ${
              isTeleporada
                ? 'border-emerald-400/50 bg-emerald-400/15 text-emerald-200'
                : 'border-[#d4af37]/50 bg-[#d4af37]/15 text-[#f0cf7b]'
            }`}
          >
            {(selectedServiceObj.priceGrosze / 100).toFixed(0)} zł
          </span>
        </div>
      )}

      {/* Wyraźny, zawsze widoczny komunikat o przedpłacie 50 zł */}
      {mode !== 'service' && (
        <div className="rounded-2xl border border-[#FACC15]/55 bg-gradient-to-r from-[#2c220c]/90 via-[#1f1a0f]/92 to-[#171510]/95 p-4 sm:p-5 shadow-[0_12px_28px_-10px_rgba(250,204,21,0.28)]">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FACC15]/50 bg-[#FACC15]/15 text-[#FACC15]">
              <CreditCard className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-bold text-[#FEF08A]">
                Warunkiem umówienia wizyty jest przedpłata w wysokości 50 zł
              </div>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#FDE68A]/85">
                Przedpłata 50 zł jest w całości zaliczana na poczet kosztu wizyty i gwarantuje
                rezerwację wybranego terminu w grafiku lekarza.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Wybór daty i godziny */}
      {mode !== 'service' && (
        <div className="space-y-4">
          <label className="flex items-center gap-2.5 text-sm font-bold text-white">
            <span className="shop-dial-badge flex h-7 w-7 items-center justify-center text-xs font-bold text-[#e7c667]">
              1
            </span>
            {isTeleporada
              ? 'Wybierz datę i godzinę teleporady (08:00 – 12:00 oraz po 19:00)'
              : 'Wybierz datę i godzinę wizyty'}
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
            isTeleporada ? (
              <div className="space-y-5 pt-1">
                {morningTeleSlots.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
                      Poranne teleporady · 08:00 – 12:00
                    </div>
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {morningTeleSlots.map((slot) => {
                        const isSelected = selectedSlot?.start === slot.start;
                        return (
                          <button
                            type="button"
                            key={slot.start}
                            data-bm-haptic="time-slot"
                            onClick={() => setSelectedSlot(slot)}
                            className={`bm-time-slot rounded-xl p-3.5 text-center text-xs font-bold transition cursor-pointer ${
                              isSelected ? 'shop-gold-cta' : 'shop-alu-btn hover:border-emerald-400/60'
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
                  </div>
                )}

                {eveningTeleSlots.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#e7c667]">
                      Wieczorne teleporady · po 19:00
                    </div>
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                      {eveningTeleSlots.map((slot) => {
                        const isSelected = selectedSlot?.start === slot.start;
                        return (
                          <button
                            type="button"
                            key={slot.start}
                            data-bm-haptic="time-slot"
                            onClick={() => setSelectedSlot(slot)}
                            className={`bm-time-slot rounded-xl p-3.5 text-center text-xs font-bold transition cursor-pointer ${
                              isSelected ? 'shop-gold-cta' : 'shop-alu-btn hover:border-[#d4af37]/60'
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
                  </div>
                )}
              </div>
            ) : (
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
                        isSelected ? 'shop-gold-cta' : 'shop-alu-btn hover:border-[#d4af37]/60'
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
            )
          ) : (
            date &&
            status !== 'loading' && (
              <p className="text-xs text-slate-400 italic">
                Brak wolnych terminów w wybranym dniu. Wybierz inną datę.
              </p>
            )
          )}
        </div>
      )}

      {/* Potwierdzenie terminu i dane pacjenta */}
      {mode !== 'service' && selectedSlot && (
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
                  ? `Przekierowywanie do koszyka (${specConfig.shortLabel})...`
                  : 'Zarezerwuj termin i opłać przedpłatę (50 zł)'}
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
