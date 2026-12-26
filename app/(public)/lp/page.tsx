import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BujokMonogramLogo from '@/components/brand/BujokMonogramLogo';
import { getCampaignSummary } from '@/lib/campaignTracker';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: '4 Specjalizacje — Bujok Medical',
  description:
    'Wybierz swój gabinet i poznaj objawy, badania oraz proste przygotowanie do wizyty w każdej ze specjalizacji.',
  alternates: { canonical: '/lp' },
};

const LANDINGS = [
  {
    num: '01',
    title: 'Gabinet 01 · Proktologia',
    desc: 'Matowy petrolowy jedwab, spokojna ścieżka 6 objawów i dyskretny kontakt.',
    href: '/lp/proktologia',
    serviceHref: '/uslugi/proktologia',
    cardClass: 'bg-gradient-to-br from-[#0d2b34] to-[#081d24] text-[#eef6f6] border-[#7fd4cd]/30',
    accent: 'text-[#7fd4cd]',
  },
  {
    num: '02',
    title: 'Gabinet 02 · Flebologia',
    desc: 'Żylaki EVLT, pajączki CLaCS, obrazy naczyń kończyn i badanie USG Doppler.',
    href: '/lp/flebologia',
    serviceHref: '/uslugi/zylaki-naczynka',
    cardClass: 'bg-gradient-to-br from-[#23285c] via-[#2e3578] to-[#1a1f4a] text-[#eef2ff] border-indigo-300/35',
    accent: 'text-[#a5b4fc]',
  },
  {
    num: '03',
    title: 'Gabinet 03 · Chirurgia Jednego Dnia',
    desc: 'Ciepłe szkło brzoskwiniowe — znamiona, kaszaki, tłuszczaki i paznokcie w 1 dzień.',
    href: '/lp/chirurgia-ogolna',
    serviceHref: '/uslugi/chirurgia-ogolna',
    cardClass: 'bg-gradient-to-br from-[#fff9f5] via-[#fdede2] to-[#f9dcd0] text-[#2a1d24] border-white',
    accent: 'text-[#b85b3a]',
  },
  {
    num: '04',
    title: 'Gabinet 04 · Medycyna Estetyczna',
    desc: 'Alabaster & szampańskie złoto — diagnostyka skóry, 7 stref i 11 technologii laserowych.',
    href: '/lp/medycyna-estetyczna',
    serviceHref: '/medycyna-estetyczna',
    cardClass: 'bg-gradient-to-br from-[#fbf9f3] to-[#eae4d8] text-[#23201a] border-[#c4a874]/40',
    accent: 'text-[#96794e]',
  },
];

const SPECIALTY_LABELS: Record<string, { label: string; utmHref: string }> = {
  proktologia: { label: '01 · Proktologia', utmHref: '/lp/proktologia?utm_source=meta&utm_campaign=proktologia_2026' },
  flebologia: { label: '02 · Flebologia', utmHref: '/lp/flebologia?utm_source=meta&utm_campaign=flebologia_2026' },
  chirurgia: { label: '03 · Chirurgia', utmHref: '/lp/chirurgia-ogolna?utm_source=meta&utm_campaign=chirurgia_2026' },
  estetyka: { label: '04 · Estetyka', utmHref: '/lp/medycyna-estetyczna?utm_source=meta&utm_campaign=estetyka_2026' },
};

export default function LandingHubPage() {
  const summary = getCampaignSummary();

  return (
    <main className="min-h-screen bg-[#0e1116] text-white px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
          <BujokMonogramLogo variant="dark" size="md" />
          <Link href="/" className="shop-alu-btn rounded-xl px-4 py-2 text-xs font-semibold">
            ← Powrót na stronę główną
          </Link>
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#e7c667]">
            Strony Docelowe · 4 Specjalizacje
          </span>
          <h1 className="font-[family-name:var(--font-fraunces)] text-3xl sm:text-5xl font-semibold">
            Landing Page BM Clinic &amp; Bujok Medical
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Każda ze ścieżek docelowych wykorzystuje spójny deseń, paletę i grafiki swojej specjalizacji głównej.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {LANDINGS.map((lp) => (
            <div
              key={lp.href}
              className={`rounded-[28px] border p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-2xl ${lp.cardClass}`}
            >
              <div className="space-y-2">
                <span className={`text-[11px] font-bold uppercase tracking-[0.2em] ${lp.accent}`}>
                  Landing Page {lp.num}
                </span>
                <h2 className="font-[family-name:var(--font-fraunces)] text-2xl font-semibold">
                  {lp.title}
                </h2>
                <p className="text-xs leading-relaxed opacity-85">{lp.desc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={lp.href}
                  className="inline-flex items-center gap-2 rounded-xl bg-black/80 px-4 py-2.5 text-xs font-bold text-white hover:bg-black transition"
                >
                  <span>Otwórz Landing Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href={lp.serviceHref}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-current/25 px-3.5 py-2.5 text-xs font-semibold hover:opacity-80 transition"
                >
                  Pełna podstrona ↗
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Osobna, zachowana na boku pozycja do dalszych prac w przyszłości */}
        <aside className="rounded-2xl border border-dashed border-white/15 bg-white/[0.025] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
              Pozycja boczna · Zachowana do dalszych prac
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-slate-200">
              Proktologia — „Spokojna wizyta” (odrębny przewodnik przed wizytą)
            </h3>
          </div>
          <Link
            href="/cml"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
          >
            <span>Otwórz wersję roboczą (/cml)</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </aside>

        <section className="rounded-[26px] border border-white/10 bg-white/[0.04] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#e7c667]">
                4 odseparowane bazy konwersji kampanii
              </p>
              <h2 className="font-[family-name:var(--font-fraunces)] text-xl font-semibold text-white">
                Telemetria UTM i wyzwalaczy decyzji (na żywo)
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/lp/google-ads"
                className="rounded-xl bg-[#e7c667] px-3.5 py-2 text-xs font-bold text-zinc-950 hover:brightness-105 transition"
              >
                Panel Google Ads & Eksport CSV →
              </Link>
              <Link
                href="/api/campaign/track"
                className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition"
              >
                Podgląd API JSON ↗
              </Link>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.bases.map((base) => {
              const meta = SPECIALTY_LABELS[base.specialty] ?? { label: base.specialty, utmHref: '/lp' };
              return (
                <div key={base.specialty} className="rounded-2xl border border-white/10 bg-[#141922] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-white">
                      {meta.label}
                    </span>
                    <span className="rounded-full bg-[#e7c667]/20 px-2 py-0.5 text-[10px] font-bold text-[#e7c667]">
                      {base.conversionRatePct}% CR
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-white/55 break-all">{base.dbFile}</p>
                  <div className="grid grid-cols-2 gap-1.5 text-xs text-white/80">
                    <div>Wejścia: <strong>{base.views}</strong></div>
                    <div>Wyzw.: <strong>{base.triggerClicks}</strong></div>
                    <div>Koszyk: <strong>{base.cartAdds}</strong></div>
                    <div>Wizyty: <strong>{base.bookings}</strong></div>
                  </div>
                  <p className="text-[11px] text-white/65 truncate" title={base.topTrigger}>
                    Top wyzwalacz: <strong className="text-white">{base.topTrigger}</strong>
                  </p>
                  <Link
                    href={meta.utmHref}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e7c667] hover:underline"
                  >
                    Testuj z UTM →
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
