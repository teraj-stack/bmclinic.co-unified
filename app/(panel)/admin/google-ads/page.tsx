'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Download,
  ExternalLink,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  GOOGLE_ADS_CAMPAIGNS,
  GOOGLE_ADS_CONFIG,
  GOOGLE_ADS_TRACKING_TEMPLATE,
} from '@/lib/googleAdsConfig';
import { trackGoogleAdsConversion } from '@/components/analytics/GoogleAdsTagAndConsent';
import SocialCampaigns12Panel from '@/components/admin/SocialCampaigns12Panel';

const ConversionFunnelWebGL3D = dynamic(
  () => import('@/components/admin/ConversionFunnelWebGL3D'),
  {
    ssr: false,
    loading: () => (
      <div className="gsc-neon-card flex h-[420px] items-center justify-center rounded-3xl text-xs font-mono text-cyan-200/80">
        Inicjalizacja Kaskady Konwersji 3D WebGL2...
      </div>
    ),
  }
);

interface BaseStat {
  specialty: string;
  views: number;
  triggerClicks: number;
  cartAdds: number;
  bookings: number;
  phoneClicks?: number;
  gclidEvents?: number;
  conversionRatePct: number;
}

export default function AdminGoogleAdsPage() {
  const [stats, setStats] = useState<BaseStat[]>([]);
  const [simResult, setSimResult] = useState<string>('');

  const loadSummary = () => {
    fetch('/api/campaign/track')
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.bases)) setStats(d.bases);
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadSummary();
  }, []);

  async function runConversionTest(specialty: 'proktologia' | 'flebologia' | 'chirurgia' | 'estetyka', valuePln: number) {
    const testGclid = `EAIaIQobChMI_BMCLINIC_TEST_${specialty.toUpperCase()}_${Date.now()}`;
    trackGoogleAdsConversion({
      specialty,
      action: 'book_consultation',
      valuePln,
      transactionId: `test-${Date.now()}`,
    });
    const res = await fetch('/api/campaign/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        specialty,
        step: 'book_consultation',
        utmSource: 'google',
        utmCampaign: `bm_${specialty}_search_waw`,
        gclid: testGclid,
        valuePln,
      }),
    });
    if (res.ok) {
      setSimResult(`Zarejestrowano testową konwersję Google Ads (${specialty.toUpperCase()}) z GCLID: ${testGclid}`);
      loadSummary();
    }
  }

  const adsIdConfigured = Boolean(GOOGLE_ADS_CONFIG.adsId);

  return (
    <main className="shop-graphite-canvas min-h-screen px-4 py-8 sm:px-6 lg:px-8 text-white">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="shop-alu-card rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/lp"
              className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#e7c667]" />
              <span>Hub Landing Pages (/lp)</span>
            </Link>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
                BM Clinic · Gotowość Kampanii przed Publikacją na Vercel
              </span>
              <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-3xl font-semibold text-white">
                Konfiguracja i Audyt Google Ads (4 Specjalizacje)
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href="/api/admin/google-ads/export?format=editor-csv"
              download
              className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold"
            >
              <Download className="h-4 w-4" />
              <span>Pobierz CSV do Google Ads Editor</span>
            </a>
            <a
              href="/api/admin/google-ads/export?format=offline-conversions"
              download
              className="shop-alu-btn inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              <Download className="h-4 w-4 text-[#e7c667]" />
              <span>Eksport GCLID (Konwersje Offline)</span>
            </a>
          </div>
        </div>

        {/* Status techniczny tagów przed wdrożeniem Vercel */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="shop-alu-card rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Consent Mode v2 (EEA / Polska)</span>
            </div>
            <p className="text-sm font-semibold text-white">Aktywny globalnie w app/layout.tsx</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Domyślna blokada <code>ad_storage / ad_user_data / ad_personalization</code> przed zgodą pacjenta + <code>url_passthrough: true</code>.
            </p>
          </div>

          <div className="shop-alu-card rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              <span>Trwałe przechwytywanie GCLID</span>
            </div>
            <p className="text-sm font-semibold text-white">gclid + wbraid + gbraid + tel: tracking</p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Identyfikator kliknięcia Google Ads przechodzi z <code>/lp/*</code> do <code>/rezerwacja</code>, koszyka oraz bazy konwersji offline.
            </p>
          </div>

          <div className="shop-alu-card rounded-2xl p-5 space-y-2 border border-amber-400/45">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
              <AlertTriangle className="h-4 w-4" />
              <span>Klucz konta przed startem Vercel</span>
            </div>
            <p className="text-sm font-semibold text-white">
              {adsIdConfigured ? `Skonfigurowano: ${GOOGLE_ADS_CONFIG.adsId}` : 'Do wpisania: NEXT_PUBLIC_GOOGLE_ADS_ID'}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              Wklej identyfikator <code>AW-XXXXXXXXXX</code> oraz etykiety konwersji w zmiennych środowiskowych Vercel przed włączeniem budżetu.
            </p>
          </div>
        </section>

        {/* Etap 1: Interaktywna Kaskada Konwersji Pacjentów 3D (WebGL2 + GLSL) */}
        <ConversionFunnelWebGL3D stats={stats} />

        {simResult && (
          <div className="rounded-2xl border border-emerald-400/50 bg-emerald-950/60 px-5 py-3.5 text-xs sm:text-sm font-semibold text-emerald-200 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 shrink-0 text-emerald-300" />
            <span>{simResult}</span>
          </div>
        )}

        {/* 4 Kampanie Search dla BM Clinic */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white">
              4 Gotowe Kampanie Search (zgodne z Google Ads Healthcare Policy UE)
            </h2>
            <code className="rounded-lg border border-white/10 bg-black/50 px-3 py-1.5 text-[11px] text-[#e7c667]">
              Szablon śledzenia: {GOOGLE_ADS_TRACKING_TEMPLATE}
            </code>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {GOOGLE_ADS_CAMPAIGNS.map((c) => {
              const st = stats.find((s) => s.specialty === c.specialty);
              return (
                <article key={c.id} className="shop-alu-card rounded-3xl p-6 space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#e7c667]">
                        {c.id} · Wartość konwersji: {c.defaultValuePln} PLN
                      </span>
                      <Link
                        href={`${c.finalPath}?utm_source=google&utm_medium=cpc&utm_campaign=${c.utmCampaign}&gclid=preview_test`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#e7c667] hover:underline"
                      >
                        <span>Otwórz LP z parametrami Google Ads</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <h3 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white">
                      {c.campaignName}
                    </h3>

                    <div className="grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-xs">
                      <div>
                        <span className="block text-slate-400">Wejścia LP</span>
                        <strong className="text-sm text-white">{st?.views ?? 0}</strong>
                      </div>
                      <div>
                        <span className="block text-slate-400">Konwersje</span>
                        <strong className="text-sm text-white">
                          {(st?.bookings ?? 0) + (st?.cartAdds ?? 0) + (st?.phoneClicks ?? 0)}
                        </strong>
                      </div>
                      <div>
                        <span className="block text-slate-400">Zdarzenia GCLID</span>
                        <strong className="text-sm text-[#e7c667]">{st?.gclidEvents ?? 0}</strong>
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 mb-1.5">
                        Słowa kluczowe (Phrase Match):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {c.keywordsPhrase.map((kw) => (
                          <span
                            key={kw}
                            className="rounded-lg border border-white/10 bg-black/45 px-2.5 py-1 text-[11px] font-mono text-slate-200"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose-300 mb-1">
                        Wykluczające słowa kluczowe (ochrona budżetu):
                      </div>
                      <p className="text-xs text-slate-400">{c.negativeKeywords.join(' · ')}</p>
                    </div>

                    <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/25 p-3 text-xs leading-relaxed text-emerald-100/90 flex items-start gap-2">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300 mt-0.5" />
                      <span>{c.healthcarePolicyNote}</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <code className="text-[11px] text-slate-400">{c.conversionEnvKey}</code>
                    <button
                      type="button"
                      onClick={() => runConversionTest(c.specialty, c.defaultValuePln)}
                      className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-[#e7c667] cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>Symuluj konwersję GCLID</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 12 Kampanii Social Media (Facebook · Instagram · TikTok -> 4 LP) */}
        <SocialCampaigns12Panel />
      </div>
    </main>
  );
}
