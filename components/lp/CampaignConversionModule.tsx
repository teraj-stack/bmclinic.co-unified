'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Check, CheckCircle2, ShoppingBag, Sparkles } from 'lucide-react';
import { useCart } from '@/components/cart/CartProvider';
import type { CampaignSpecialty, CampaignStep } from '@/lib/campaignTracker';
import {
  getStoredAdsAttribution,
  trackGoogleAdsConversion,
} from '@/components/analytics/GoogleAdsTagAndConsent';

interface Props {
  specialty: CampaignSpecialty;
  serviceId: string;
  serviceName: string;
  pricePln: number;
  variant?: 'dark' | 'light';
}

const TRIGGERS: Record<CampaignSpecialty, Array<{ id: string; label: string }>> = {
  proktologia: [
    { id: 'dyskrecja', label: 'Pełna dyskrecja bez skrępowania' },
    { id: 'diagnostyka-1-wizyta', label: 'Rozmowa + delikatne badanie na 1. wizycie' },
    { id: 'bez-szpitala', label: 'Zabieg jednego dnia bez pobytu w szpitalu' },
  ],
  flebologia: [
    { id: 'usg-doppler', label: 'USG Doppler od razu na konsultacji' },
    { id: 'szybki-powrot', label: 'Powrót do chodzenia tego samego dnia' },
    { id: 'laser-clacs', label: 'EVLT i zamykanie naczynek CLaCS' },
  ],
  chirurgia: [
    { id: 'jeden-dzien', label: 'Zabieg w znieczuleniu miejscowym w 1 dzień' },
    { id: 'histopatologia', label: 'Badanie wycinka w standardzie procedury' },
    { id: 'opieka-rany', label: 'Plan kontroli i gojenia w cenie opieki' },
  ],
  estetyka: [
    { id: 'kwalifikacja-lekarska', label: 'Kwalifikacja i plan pod opieką lekarza' },
    { id: 'diagnostyka-3d', label: 'Cyfrowa analiza skóry 3D przed laserem' },
    { id: '11-technologii', label: '11 certyfikowanych technologii laserowych i RF' },
  ],
};

export default function CampaignConversionModule({
  specialty,
  serviceId,
  serviceName,
  pricePln,
  variant = 'light',
}: Props) {
  const { addItem } = useCart();
  const [selectedTrigger, setSelectedTrigger] = useState<string>('');
  const [addedToCart, setAddedToCart] = useState(false);
  const [utm, setUtm] = useState<{ source: string; campaign: string; content: string; gclid?: string }>({
    source: 'direct',
    campaign: specialty,
    content: '',
  });
  const sentViewRef = useRef(false);

  const track = useCallback(
    (step: CampaignStep, triggerId?: string) => {
      fetch('/api/campaign/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          specialty,
          step,
          utmSource: utm.source,
          utmCampaign: utm.campaign,
          utmContent: utm.content || undefined,
          triggerId,
          gclid: utm.gclid,
          valuePln: pricePln,
        }),
      }).catch(() => {});
    },
    [pricePln, specialty, utm.campaign, utm.content, utm.gclid, utm.source],
  );

  useEffect(() => {
    if (typeof window === 'undefined' || sentViewRef.current) return;
    sentViewRef.current = true;
    const params = new URLSearchParams(window.location.search);
    const stored = getStoredAdsAttribution();
    const gclid = params.get('gclid') || stored?.gclid || undefined;
    const source =
      params.get('utm_source') ||
      (params.get('fbclid') ? 'facebook' : gclid ? 'google' : stored?.utmSource || 'direct');
    const campaign = params.get('utm_campaign') || stored?.utmCampaign || `lp_${specialty}`;
    const content = params.get('utm_content') || stored?.utmContent || '';
    setUtm({ source, campaign, content, gclid });

    fetch('/api/campaign/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        specialty,
        step: 'lp_view',
        utmSource: source,
        utmCampaign: campaign,
        utmContent: content || undefined,
        gclid,
      }),
    }).catch(() => {});
  }, [specialty]);

  const bookingHref = useMemo(() => {
    const q = new URLSearchParams({
      serviceId,
      utm_source: utm.source,
      utm_campaign: utm.campaign,
    });
    if (selectedTrigger) q.set('trigger', selectedTrigger);
    if (utm.gclid) q.set('gclid', utm.gclid);
    return `/rezerwacja?${q.toString()}`;
  }, [selectedTrigger, serviceId, utm.campaign, utm.gclid, utm.source]);

  const triggers = TRIGGERS[specialty];
  const isDark = variant === 'dark';

  return (
    <section
      aria-label={`Konwersja kampanii — ${serviceName}`}
      className={`rounded-[26px] border p-5 sm:p-8 space-y-5 ${
        isDark
          ? 'border-[#d4af37]/35 bg-[#0c141a]/90 text-[#f3e6cf] shadow-2xl'
          : 'border-[#c7b59a]/50 bg-white/90 text-[#1d1b18] shadow-xl'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] ${
            isDark ? 'text-[#e7c667]' : 'text-[#8d6e49]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          Szybka ścieżka kwalifikacji · {serviceName}
        </span>
        <span className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          od {pricePln} zł · Przelewy24 / gabinet
        </span>
      </div>

      {/* Decision triggers (#29) */}
      <div className="space-y-2">
        <p className={`text-xs font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
          Co jest dla Ciebie najważniejsze przed pierwszą wizytą? (pomaga lekarzowi dopasować przebieg)
        </p>
        <div className="flex flex-wrap gap-3.5 sm:gap-4">
          {triggers.map((t) => {
            const active = selectedTrigger === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setSelectedTrigger(t.id);
                  track('trigger_click', t.id);
                }}
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition cursor-pointer ${
                  active
                    ? 'border-[#d4af37] bg-[#d4af37]/20 text-[#d4af37]'
                    : isDark
                      ? 'border-white/15 bg-white/5 text-slate-200 hover:border-[#d4af37]/50'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:border-[#8d6e49]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Direct Consultation Sale + Booking (#40) */}
      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <Link
            href={bookingHref}
            onClick={() => {
              track('book_consultation', selectedTrigger || undefined);
              trackGoogleAdsConversion({
                specialty,
                action: 'book_consultation',
                valuePln: pricePln,
              });
            }}
            className="btn-gold inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold sm:text-base"
          >
            <Calendar className="h-4 w-4" />
            <span>Umów wizytę</span>
          </Link>

          <button
            type="button"
            onClick={() => {
              addItem({
                serviceId,
                name: serviceName,
                priceGrosze: pricePln * 100,
              });
              setAddedToCart(true);
              track('buy_consultation', selectedTrigger || undefined);
              trackGoogleAdsConversion({
                specialty,
                action: 'buy_consultation',
                valuePln: pricePln,
              });
            }}
            className={`inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl border px-5 py-3.5 text-sm font-bold transition cursor-pointer sm:text-base ${
              addedToCart
                ? 'border-emerald-500 bg-emerald-600 text-white'
                : isDark
                  ? 'border-[#d4af37]/55 bg-[#151821] text-[#f3e6cf] hover:border-[#e7c667]'
                  : 'border-[#1d1b18] bg-[#1d1b18] text-white hover:bg-[#332e28]'
            }`}
          >
            {addedToCart ? (
              <>
                <Check className="h-4 w-4" />
                <span>Dodano do koszyka</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>Kup konsultację ({pricePln} zł)</span>
              </>
            )}
          </button>
        </div>

        {addedToCart && (
          <Link
            href="/sklep/koszyk"
            className={`inline-flex items-center gap-1.5 text-xs font-bold underline ${
              isDark ? 'text-[#e7c667]' : 'text-[#8d6e49]'
            }`}
          >
            <span>Przejdź do płatności online</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )}
      </div>
    </section>
  );
}
