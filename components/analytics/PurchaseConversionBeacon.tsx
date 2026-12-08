'use client';

import { useEffect } from 'react';
import {
  getStoredAdsAttribution,
  trackGoogleAdsConversion,
} from '@/components/analytics/GoogleAdsTagAndConsent';
import type { CampaignSpecialty } from '@/lib/campaignTracker';

function resolveSpecialtyFromAttribution(): CampaignSpecialty {
  const attr = getStoredAdsAttribution();
  const hay = `${attr?.landingPage || ''} ${attr?.utmCampaign || ''}`.toLowerCase();
  if (hay.includes('proktolog') || hay.includes('kierowc')) return 'proktologia';
  if (hay.includes('flebo') || hay.includes('zylak') || hay.includes('doppler')) return 'flebologia';
  if (hay.includes('chirurg')) return 'chirurgia';
  if (hay.includes('estet')) return 'estetyka';
  return 'proktologia';
}

export default function PurchaseConversionBeacon({
  sessionId,
  amountGrosze,
}: {
  sessionId: string;
  amountGrosze?: number;
}) {
  useEffect(() => {
    if (!sessionId || typeof window === 'undefined') return;
    const dedupeKey = `bm_gads_purchase_sent_${sessionId}`;
    try {
      if (window.sessionStorage.getItem(dedupeKey)) return;
      window.sessionStorage.setItem(dedupeKey, '1');
    } catch {
      // ignore storage errors
    }

    const valuePln =
      typeof amountGrosze === 'number' && amountGrosze > 0
        ? Math.round(amountGrosze / 100)
        : 300;

    trackGoogleAdsConversion({
      specialty: resolveSpecialtyFromAttribution(),
      action: 'buy_consultation',
      valuePln,
      transactionId: sessionId,
    });
  }, [sessionId, amountGrosze]);

  return null;
}
