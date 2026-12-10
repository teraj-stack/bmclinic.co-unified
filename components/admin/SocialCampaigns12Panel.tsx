'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Megaphone,
  ShieldCheck,
} from 'lucide-react';
import {
  SOCIAL_CAMPAIGNS_12,
  SOCIAL_CAMPAIGNS_SUMMARY,
  type SocialChannel,
} from '@/lib/socialCampaignsConfig';

const CHANNEL_FILTERS: Array<{ id: 'all' | SocialChannel; label: string }> = [
  { id: 'all', label: 'Wszystkie (12)' },
  { id: 'facebook', label: 'Facebook (4)' },
  { id: 'instagram', label: 'Instagram (4)' },
  { id: 'tiktok', label: 'TikTok (4)' },
];

const SPECIALTY_FILTERS = [
  { id: 'all', label: 'Wszystkie specjalizacje' },
  { id: 'proktologia', label: 'Proktologia' },
  { id: 'flebologia', label: 'Flebologia' },
  { id: 'chirurgia', label: 'Chirurgia ogólna' },
  { id: 'estetyka', label: 'Medycyna estetyczna' },
] as const;

export default function SocialCampaigns12Panel() {
  const [channel, setChannel] = useState<'all' | SocialChannel>('all');
  const [specialty, setSpecialty] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visibleCampaigns = useMemo(() => {
    return SOCIAL_CAMPAIGNS_12.filter((c) => {
      if (channel !== 'all' && c.channel !== channel) return false;
      if (specialty !== 'all' && c.specialty !== specialty) return false;
      return true;
    });
  }, [channel, specialty]);

  const activeDailyBudget = useMemo(
    () => visibleCampaigns.reduce((sum, c) => sum + c.dailyBudgetPln, 0),
    [visibleCampaigns],
  );

  async function copyText(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId((prev) => (prev === key ? null : prev)), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  }

  return (
    <section className="space-y-5">
      <div className="shop-alu-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
              <Megaphone className="h-3.5 w-3.5" />
              #928 · 12 Kampanii Social Media (4 Specjalizacje × 3 Kanały)
            </span>
            <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold text-white">
              Facebook · Instagram · TikTok → 4 Landing Page&apos;e
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              {SOCIAL_CAMPAIGNS_SUMMARY.totalCampaigns} gotowych kampanii z linkami UTM · łącznie{' '}
              <strong className="text-[#e7c667]">{SOCIAL_CAMPAIGNS_SUMMARY.totalDailyBudgetPln} zł/dzień</strong> (~
              {SOCIAL_CAMPAIGNS_SUMMARY.estimatedMonthlyBudgetPln.toLocaleString('pl-PL')} zł/mies. przy wszystkich 12 równocześnie)
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href="/api/admin/social-campaigns/export?channel=all"
              download
              className="shop-gold-cta inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Eksport CSV (Wszystkie 12)</span>
            </a>
            <a
              href="/api/admin/social-campaigns/export?channel=facebook"
              download
              className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5 text-[#e7c667]" />
              <span>CSV Meta FB</span>
            </a>
            <a
              href="/api/admin/social-campaigns/export?channel=instagram"
              download
              className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5 text-[#e7c667]" />
              <span>CSV IG</span>
            </a>
            <a
              href="/api/admin/social-campaigns/export?channel=tiktok"
              download
              className="shop-alu-btn inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
            >
              <Download className="h-3.5 w-3.5 text-[#e7c667]" />
              <span>CSV TikTok</span>
            </a>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-2">
            {CHANNEL_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setChannel(f.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  channel === f.id
                    ? 'bg-[#e7c667] text-[#091015]'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {SPECIALTY_FILTERS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSpecialty(s.id)}
                className={`rounded-xl px-2.5 py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                  specialty === s.id
                    ? 'border border-[#e7c667] bg-[#e7c667]/20 text-[#f6e3a8]'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div className="text-[11px] text-slate-400">
          Widoczne: <strong className="text-white">{visibleCampaigns.length}</strong> kampanii · budżet widocznych:{' '}
          <strong className="text-[#e7c667]">{activeDailyBudget} zł/dzień</strong>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visibleCampaigns.map((c) => {
          const utmKey = `utm-${c.id}`;
          const copyKey = `txt-${c.id}`;
          return (
            <article
              key={c.id}
              className="shop-alu-card rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#e7c667]/20 px-2 py-0.5 font-mono text-[11px] font-bold text-[#e7c667]">
                      {c.id}
                    </span>
                    <span className="rounded-lg bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white">
                      {c.channelLabel}
                    </span>
                    <span className="text-[11px] text-slate-300">{c.specialtyLabel}</span>
                  </div>
                  <span className="font-mono text-xs font-bold text-emerald-300">
                    {c.dailyBudgetPln} zł / dzień
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-white">{c.campaignName}</h3>
                  <p className="mt-0.5 text-[11px] text-slate-400">{c.adSetName}</p>
                </div>

                <div className="rounded-xl border border-white/10 bg-black/25 p-3 space-y-1.5 text-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#e7c667]">
                    Hook 3s &amp; Nagłówek
                  </div>
                  <p className="font-semibold text-white">&ldquo;{c.hook3s}&rdquo;</p>
                  <p className="text-slate-200">
                    <strong>Nagłówek:</strong> {c.headline} · <strong>CTA:</strong> {c.ctaButton}
                  </p>
                  <p className="whitespace-pre-line text-[11px] leading-relaxed text-slate-300 pt-1">
                    {c.primaryText}
                  </p>
                </div>

                <div className="space-y-1 text-[11px] text-slate-300">
                  <p>
                    <strong className="text-white">Format:</strong> {c.format}
                  </p>
                  <p>
                    <strong className="text-white">Grupa:</strong> {c.targetAudience}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-400/25 bg-emerald-950/25 p-2.5 text-[11px] leading-relaxed text-emerald-100/90 flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300 mt-0.5" />
                  <span>{c.complianceNote}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                <Link
                  href={c.finalPath}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e7c667] hover:underline"
                >
                  <span>{c.finalPath}</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => copyText(utmKey, c.fullUrl)}
                    className="shop-alu-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedId === utmKey ? (
                      <>
                        <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                        <span>Skopiowano UTM</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#e7c667]" />
                        <span>Kopiuj UTM</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => copyText(copyKey, `${c.headline}\n\n${c.primaryText}\n\n${c.fullUrl}`)}
                    className="shop-alu-btn inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold cursor-pointer"
                  >
                    {copiedId === copyKey ? (
                      <>
                        <CheckCircle2 className="h-3 w-3 text-emerald-300" />
                        <span>Skopiowano tekst</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3 text-[#e7c667]" />
                        <span>Kopiuj tekst</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
