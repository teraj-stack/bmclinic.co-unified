'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Calendar, ExternalLink, CheckCircle2, PhoneCall } from 'lucide-react';
import BookingForm from '@/components/booking/BookingForm';
import TeleporadaBookingForm from '@/components/booking/TeleporadaBookingForm';

interface ServiceItem {
  id: string;
  name: string;
  durationMin: number;
  categorySlug: string;
  priceGrosze: number;
}

interface DoctorItem {
  id: string;
  name: string;
  specialization: string;
}

export default function BookingChannelSwitcher({
  services,
  doctors,
  zlEnabled,
  zlProfileUrl,
  zlDoctorSlug,
}: {
  services: ServiceItem[];
  doctors: DoctorItem[];
  zlEnabled: boolean;
  zlProfileUrl: string;
  zlDoctorSlug: string;
}) {
  const searchParams = useSearchParams();
  const initialChannel =
    searchParams.get('tryb') === 'teleporada' || searchParams.get('tryb') === 'e-wizyta'
      ? 'teleporada'
      : 'bm_direct';
  const [channel, setChannel] = useState<'bm_direct' | 'teleporada' | 'znanylekarz'>(initialChannel);

  useEffect(() => {
    if (channel !== 'znanylekarz') return;
    const existing = document.getElementById('zl-widget-s');
    if (existing) existing.remove();
    const s = document.createElement('script');
    s.id = 'zl-widget-s';
    s.src = 'https://platform.docplanner.com/js/widget.js';
    s.async = true;
    document.body.appendChild(s);
  }, [channel, zlDoctorSlug, zlProfileUrl]);

  return (
    <div className="space-y-6">
      <div
        className={`grid grid-cols-1 ${zlEnabled ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-2.5 rounded-2xl bg-black/35 p-1.5 border border-white/12`}
      >
        <button
          type="button"
          onClick={() => setChannel('bm_direct')}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
            channel === 'bm_direct'
              ? 'bg-[#e7c667] text-zinc-950 shadow-md'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <Calendar className="h-4 w-4 shrink-0" />
          <span>Gabinet (Targowa 44)</span>
        </button>
        {zlEnabled && (
          <button
            type="button"
            onClick={() => setChannel('znanylekarz')}
            className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
              channel === 'znanylekarz'
                ? 'bg-[#00c3a5] text-zinc-950 shadow-md'
                : 'text-slate-300 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>🩺 ZnanyLekarz.pl</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => setChannel('teleporada')}
          className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs sm:text-sm font-bold transition cursor-pointer ${
            channel === 'teleporada'
              ? 'bg-emerald-400 text-zinc-950 shadow-md'
              : 'text-slate-300 hover:bg-white/5 hover:text-white'
          }`}
        >
          <PhoneCall className="h-4 w-4 shrink-0" />
          <span>Teleporada telefoniczna</span>
        </button>
      </div>

      {channel === 'bm_direct' ? (
        <BookingForm services={services} doctors={doctors} />
      ) : channel === 'teleporada' ? (
        <TeleporadaBookingForm doctors={doctors} />
      ) : (
        <div className="space-y-5 rounded-2xl border border-[#00c3a5]/40 bg-[#0d1f22]/70 p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00c3a5]/20 border border-[#00c3a5]/45 px-3 py-1 text-[11px] font-bold text-[#5eead4]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Zsynchronizowane z BM Clinic i Opieką Milenki
              </span>
              <h2 className="text-xl font-bold text-white">
                Umów wizytę przez serwis ZnanyLekarz.pl
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Po wyborze terminu w serwisie ZnanyLekarz wizyta automatycznie synchronizuje się z grafikiem BM Clinic, a przed wizytą otrzymasz również nasze materiały przygotowawcze ze Strefy Pacjenta.
              </p>
            </div>
            <a
              href={zlProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#00c3a5] px-4 py-2.5 text-xs font-bold text-zinc-950 hover:bg-[#14d8b9] transition no-underline shrink-0"
            >
              <span>Otwórz pełny profil ZnanyLekarz.pl</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Oficjalny kontener widgetu Docplanner / ZnanyLekarz */}
          <div className="rounded-xl bg-white p-4 text-slate-900 min-h-[220px] flex flex-col items-center justify-center">
            <a
              id="zl-url"
              className="zl-url font-semibold text-sm text-[#009982] underline"
              href={zlProfileUrl}
              rel="nofollow"
              data-zlw-doctor={zlDoctorSlug || 'jan-bujok-2'}
              data-zlw-type="big_with_calendar"
              data-zlw-opinion="false"
              data-zlw-hide-branding="true"
              data-zlw-saas-only="false"
            >
              dr Jan Bujok — Kalendarz wizyt ZnanyLekarz.pl
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
