'use client';

import React, { useEffect, useState } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import type { CampaignSpecialty } from '@/lib/campaignTracker';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export interface StoredAdsAttribution {
  gclid?: string;
  gbraid?: string;
  wbraid?: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm?: string;
  utmContent?: string;
  landingPage: string;
  capturedAt: string;
}

const CONSENT_STORAGE_KEY = 'bm_consent_mode_v2';
const ATTRIBUTION_STORAGE_KEY = 'bm_ads_attribution_v1';

const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || '';
const GA4_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID || '';
const PRIMARY_TAG_ID = ADS_ID || GA4_ID;

const SPECIALTY_LABELS: Record<CampaignSpecialty, string> = {
  proktologia: process.env.NEXT_PUBLIC_GADS_LABEL_PROKTOLOGIA || '',
  flebologia: process.env.NEXT_PUBLIC_GADS_LABEL_FLEBOLOGIA || '',
  chirurgia: process.env.NEXT_PUBLIC_GADS_LABEL_CHIRURGIA || '',
  estetyka: process.env.NEXT_PUBLIC_GADS_LABEL_ESTETYKA || '',
};

export function getStoredAdsAttribution(): StoredAdsAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredAdsAttribution) : null;
  } catch {
    return null;
  }
}

export function trackGoogleAdsConversion(params: {
  specialty: CampaignSpecialty;
  action: 'book_consultation' | 'buy_consultation' | 'callback_lead' | 'phone_click';
  valuePln?: number;
  transactionId?: string;
}) {
  if (typeof window === 'undefined') return;
  const label =
    params.action === 'buy_consultation'
      ? process.env.NEXT_PUBLIC_GADS_LABEL_PURCHASE || SPECIALTY_LABELS[params.specialty]
      : params.action === 'phone_click'
        ? process.env.NEXT_PUBLIC_GADS_LABEL_PHONE || SPECIALTY_LABELS[params.specialty]
        : SPECIALTY_LABELS[params.specialty];

  const valuePln = params.valuePln ?? 300;
  const transactionId = params.transactionId || `bm-${Date.now()}`;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function (...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  }
  if (ADS_ID && label) {
    window.gtag('event', 'conversion', {
      send_to: `${ADS_ID}/${label}`,
      value: valuePln,
      currency: 'PLN',
      transaction_id: transactionId,
    });
  }
  window.gtag('event', params.action, {
    event_category: 'bm_clinic_lead',
    specialty: params.specialty,
    value: valuePln,
    currency: 'PLN',
    transaction_id: transactionId,
  });
  window.dataLayer.push({
    event: 'bm_conversion',
    conversion_action: params.action,
    specialty: params.specialty,
    value: valuePln,
    currency: 'PLN',
    transaction_id: transactionId,
  });
}

function inferSpecialtyFromPath(pathname: string): CampaignSpecialty {
  if (pathname.includes('proktolog') || pathname.includes('mcml')) return 'proktologia';
  if (pathname.includes('flebo') || pathname.includes('zylaki')) return 'flebologia';
  if (pathname.includes('chirurg')) return 'chirurgia';
  return 'estetyka';
}

export default function GoogleAdsTagAndConsent() {
  const pathname = usePathname() || '';
  const isMedicalTriagePrivacyRoute =
    pathname.startsWith('/flebologia') || pathname.startsWith('/lp/flebologia');
  const [showBanner, setShowBanner] = useState(false);

  // 1. Capture gclid / wbraid / gbraid / utm_* on landing & persist across navigation
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (isMedicalTriagePrivacyRoute) {
      return;
    }

    try {
      const savedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!savedConsent) {
        setShowBanner(true);
      } else if (savedConsent === 'granted' && typeof window.gtag === 'function') {
        window.gtag('consent', 'update', {
          ad_storage: 'granted',
          ad_user_data: 'granted',
          ad_personalization: 'granted',
          analytics_storage: 'granted',
        });
      }
    } catch {
      // ignore storage restrictions
    }

    try {
      const sp = new URLSearchParams(window.location.search);
      const gclid = sp.get('gclid') || undefined;
      const gbraid = sp.get('gbraid') || undefined;
      const wbraid = sp.get('wbraid') || undefined;
      const utmSource = sp.get('utm_source');
      const utmMedium = sp.get('utm_medium');
      const utmCampaign = sp.get('utm_campaign');

      if (gclid || gbraid || wbraid || utmSource || utmCampaign) {
        const record: StoredAdsAttribution = {
          gclid,
          gbraid,
          wbraid,
          utmSource: utmSource || (gclid || gbraid || wbraid ? 'google' : 'direct'),
          utmMedium: utmMedium || (gclid || gbraid || wbraid ? 'cpc' : 'organic'),
          utmCampaign: utmCampaign || `lp_${inferSpecialtyFromPath(window.location.pathname)}`,
          utmTerm: sp.get('utm_term') || undefined,
          utmContent: sp.get('utm_content') || undefined,
          landingPage: window.location.pathname,
          capturedAt: new Date().toISOString(),
        };
        window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(record));
      }
    } catch {
      // ignore
    }

    // Global phone-click listener for Google Ads call conversion tracking
    const onDocClick = (ev: MouseEvent) => {
      const target = (ev.target as HTMLElement | null)?.closest?.('a[href^="tel:"]');
      if (!target) return;
      const specialty = inferSpecialtyFromPath(window.location.pathname);
      const attr = getStoredAdsAttribution();
      trackGoogleAdsConversion({ specialty, action: 'phone_click', valuePln: 300 });
      fetch('/api/campaign/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          specialty,
          step: 'phone_click',
          utmSource: attr?.utmSource || 'direct',
          utmCampaign: attr?.utmCampaign || `tel_${specialty}`,
          gclid: attr?.gclid,
        }),
      }).catch(() => {});
    };

    document.addEventListener('click', onDocClick, { capture: true });
    return () => document.removeEventListener('click', onDocClick, { capture: true });
  }, [isMedicalTriagePrivacyRoute]);

  function applyConsent(choice: 'granted' | 'essential') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {}
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: choice === 'granted' ? 'granted' : 'denied',
        ad_user_data: choice === 'granted' ? 'granted' : 'denied',
        ad_personalization: choice === 'granted' ? 'granted' : 'denied',
        analytics_storage: choice === 'granted' ? 'granted' : 'denied',
      });
    }
    setShowBanner(false);
  }

  if (isMedicalTriagePrivacyRoute) return null;

  return (
    <>
      {/* Google Consent Mode v2 Default Initialization (EEA / Poland Mandatory) */}
      <Script id="bm-google-consent-mode-v2" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('consent', 'default', {
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
            'analytics_storage': 'denied',
            'wait_for_update': 500
          });
          try {
            if (window.localStorage.getItem('bm_consent_mode_v2') === 'granted') {
              gtag('consent', 'update', {
                'ad_storage': 'granted',
                'ad_user_data': 'granted',
                'ad_personalization': 'granted',
                'analytics_storage': 'granted'
              });
            }
          } catch {}
          gtag('set', 'ads_data_redaction', true);
          gtag('set', 'url_passthrough', true);
          gtag('js', new Date());
          ${ADS_ID ? `gtag('config', ${JSON.stringify(ADS_ID)}, { allow_enhanced_conversions: true });` : ''}
          ${GA4_ID ? `gtag('config', ${JSON.stringify(GA4_ID)}, { anonymize_ip: true });` : ''}
        `}
      </Script>

      {PRIMARY_TAG_ID ? (
        <Script
          id="bm-google-gtag-loader"
          src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(PRIMARY_TAG_ID)}`}
          strategy="afterInteractive"
        />
      ) : null}

      {showBanner && (
        <aside
          aria-label="Ustawienia prywatności i plików cookie (Google Consent Mode v2)"
          className="fixed bottom-4 left-4 right-4 z-[80] mx-auto max-w-xl rounded-2xl border border-[#d4af37]/40 bg-[#080c14]/95 p-4 text-xs text-slate-200 shadow-2xl backdrop-blur-md sm:left-6 sm:right-auto"
        >
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#e7c667]" />
            <div className="space-y-2.5">
              <p className="leading-relaxed">
                <strong className="text-white">Prywatność w BM Clinic (Consent Mode v2):</strong>{' '}
                korzystamy z plików technicznych niezbędnych do rezerwacji wizyt oraz — wyłącznie za Twoją zgodą — z anonimowego pomiaru skuteczności kampanii Google Ads.
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => applyConsent('granted')}
                  className="rounded-xl bg-[#e7c667] px-3.5 py-1.5 text-xs font-bold text-zinc-950 transition hover:brightness-105 cursor-pointer"
                >
                  Akceptuję pomiar i analitykę
                </button>
                <button
                  type="button"
                  onClick={() => applyConsent('essential')}
                  className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10 cursor-pointer"
                >
                  Tylko niezbędne
                </button>
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
