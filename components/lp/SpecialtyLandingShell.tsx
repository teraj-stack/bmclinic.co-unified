import Link from 'next/link';
import { ArrowRight, Calendar, Compass, Layers, ShieldCheck, Sparkles } from 'lucide-react';

export interface LandingHighlight {
  badge: string;
  title: string;
  desc: string;
}

export interface SpecialtyLandingShellProps {
  indexLabel: string;
  specialtyName: string;
  headline: string;
  lead: string;
  accentGradient: string;
  accentBorder: string;
  accentBadge: string;
  highlights: LandingHighlight[];
  fullSubpageHref: string;
  fullSubpageLabel: string;
  extraPortalHref?: string;
  extraPortalLabel?: string;
  serviceQuery: string;
  children?: React.ReactNode;
}

const ALL_LPS = [
  { href: '/lp/medycyna-estetyczna', label: '01 · Medycyna Estetyczna', slug: 'medycyna-estetyczna' },
  { href: '/lp/chirurgia-ogolna', label: '02 · Chirurgia Ogólna', slug: 'chirurgia-ogolna' },
  { href: '/lp/zylaki-naczynka', label: '03 · Żylaki i Naczynka', slug: 'zylaki-naczynka' },
  { href: '/lp/proktologia', label: '04 · Proktologia', slug: 'proktologia' },
];

export default function SpecialtyLandingShell({
  indexLabel,
  specialtyName,
  headline,
  lead,
  accentGradient,
  accentBorder,
  accentBadge,
  highlights,
  fullSubpageHref,
  fullSubpageLabel,
  extraPortalHref,
  extraPortalLabel,
  serviceQuery,
  children,
}: SpecialtyLandingShellProps) {
  return (
    <div className="min-h-screen bg-[#070d10] text-slate-100">
      {/* Top Landing Funnel Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070d10]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/10 transition"
            >
              <Compass className="h-3.5 w-3.5 text-amber-300" />
              <span>Sky Lobby · Strona główna</span>
            </Link>
            <span className="hidden text-xs text-slate-400 sm:inline">
              Ścieżka: Landing Page → Sky Lobby → Pełna podstrona
            </span>
          </div>

          <nav aria-label="4 Landing Pages" className="flex flex-wrap items-center gap-1.5">
            {ALL_LPS.map((lp) => {
              const active = indexLabel.toLowerCase().includes(lp.label.slice(0, 2));
              return (
                <Link
                  key={lp.href}
                  href={lp.href}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                    active
                      ? 'border border-amber-300/60 bg-amber-300/15 text-amber-200'
                      : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {lp.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 lg:py-14">
        {/* Hero */}
        <section
          className={`relative overflow-hidden rounded-3xl border ${accentBorder} bg-gradient-to-br ${accentGradient} p-7 sm:p-11 shadow-2xl`}
        >
          <div className="relative z-10 max-w-3xl space-y-5">
            <div className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] ${accentBadge}`}>
              <Sparkles className="h-3.5 w-3.5" />
              <span>{indexLabel}</span>
            </div>

            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300/80">
              {specialtyName} · BM Clinic Warszawa Wilanów
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl sm:leading-[1.1]">
              {headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200/90 sm:text-lg">
              {lead}
            </p>

            {/* Explicit Funnel CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-2xl bg-amber-300 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg hover:bg-amber-200 transition"
              >
                <span>Wejdź do Sky Lobby (Strona główna)</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={fullSubpageHref}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/15 transition"
              >
                <Layers className="h-4 w-4 text-sky-300" />
                <span>{fullSubpageLabel}</span>
              </Link>
              <Link
                href={`/rezerwacja?service=${encodeURIComponent(serviceQuery)}`}
                className="inline-flex items-center gap-2 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3.5 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/25 transition"
              >
                <Calendar className="h-4 w-4 text-emerald-300" />
                <span>Umów konsultację</span>
              </Link>
              {extraPortalHref && extraPortalLabel && (
                <Link
                  href={extraPortalHref}
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-black/30 px-4 py-3.5 text-xs font-semibold text-slate-200 hover:bg-black/50 transition"
                >
                  <span>{extraPortalLabel} →</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Custom Section Slot (e.g. Proktologia holographic graphic module) */}
        {children}

        {/* Lean 3-card Landing Overview */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">
                Lekki Landing Page · Najważniejsze w 30 sekund
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white">
                Jak wygląda ścieżka pacjenta?
              </h2>
            </div>
            <Link href="/bmclinics-ai" className="text-xs font-semibold text-amber-300 hover:underline">
              Zobacz hub BMClinics.ai i wszystkie 4 LP →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 space-y-2.5"
              >
                <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">
                  {item.badge}
                </span>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Funnel Continuity Card */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-300" />
            <div className="space-y-1 text-sm">
              <div className="font-semibold text-white">
                Zaprojektowano jako lekka strona wejściowa (Landing Page)
              </div>
              <p className="text-slate-300">
                Minimalna waga bez ciężkich skryptów: pacjent trafia najpierw do Sky Lobby, a następnie przechodzi do pełnej podstrony specjalizacji lub Bazy MCML.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href="/lp"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10 transition"
            >
              Wszystkie 4 Landing Page&apos;e
            </Link>
            <Link
              href={fullSubpageHref}
              className="rounded-xl bg-white px-4 py-2 text-xs font-bold text-slate-950 hover:bg-slate-200 transition"
            >
              Pełna podstrona: {specialtyName} →
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
