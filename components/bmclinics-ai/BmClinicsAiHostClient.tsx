'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';

interface BmClinicsAiHostClientProps {
  initialRoute?: string;
}

const FOUR_LANDING_PILLARS = [
  {
    code: 'LP 01',
    title: 'Medycyna Estetyczna',
    desc: 'Diagnostyka skóry · 12 technologii (Virtue RF, HIFU, PicoKing, plazma)',
    lpHref: '/lp/medycyna-estetyczna',
    fullHref: '/medycyna-estetyczna',
    accent: 'border-amber-400/40 bg-amber-400/10 text-amber-200 hover:border-amber-300/75',
  },
  {
    code: 'LP 02',
    title: 'Chirurgia Ogólna',
    desc: 'Znamiona, wrastające paznokcie, leczenie ran, ginekomastia',
    lpHref: '/lp/chirurgia-ogolna',
    fullHref: '/uslugi/chirurgia-ogolna',
    accent: 'border-sky-400/40 bg-sky-400/10 text-sky-200 hover:border-sky-300/75',
  },
  {
    code: 'LP 03',
    title: 'Żylaki i Naczynka',
    desc: 'Flebologia · USG Doppler, laser EVLT, CLaCS, skleroterapia',
    lpHref: '/lp/zylaki-naczynka',
    fullHref: '/uslugi/zylaki-naczynka',
    accent: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-200 hover:border-indigo-300/75',
  },
  {
    code: 'LP 04',
    title: 'Proktologia',
    desc: 'Krwawienie, ból, świąd, pieczenie, guzek, wyciek · LHP / FiLaC',
    lpHref: '/lp/proktologia',
    fullHref: '/uslugi/proktologia',
    accent: 'border-teal-400/45 bg-teal-400/10 text-teal-200 hover:border-teal-300/80',
  },
];

const QUICK_ROUTES: Array<{
  route: string;
  label: string;
  icon: 'sparkles' | 'stethoscope' | 'layers' | 'activity' | 'users' | 'shield' | 'book' | 'calendar';
}> = [
  { route: '/', label: 'BMClinics.ai Start', icon: 'sparkles' },
  { route: '/diagnostyka-skory-warszawa', label: 'Diagnostyka Skóry', icon: 'stethoscope' },
  { route: '/technologie', label: '12 Technologii', icon: 'layers' },
  { route: '/wskazania', label: 'Wskazania (7)', icon: 'activity' },
  { route: '/renasculpt', label: 'RenaSculpt', icon: 'sparkles' },
  { route: '/lekarze', label: 'Lekarze (dr Gabara / dr Bujok)', icon: 'users' },
  { route: '/bezpieczenstwo-zabiegow-laserowych', label: 'Bezpieczeństwo Laserów', icon: 'shield' },
  { route: '/funkcje-offline', label: 'Funkcje & Demo Offline', icon: 'layers' },
  { route: '/blog/analiza-skory-twarzy-krok-po-kroku', label: 'Blog Estetyczny (14)', icon: 'book' },
  { route: '/demo/rezerwacja', label: 'Demo Rezerwacja / Panel', icon: 'calendar' },
];

function renderIcon(kind: (typeof QUICK_ROUTES)[number]['icon']) {
  switch (kind) {
    case 'stethoscope':
      return <Stethoscope className="h-3.5 w-3.5" />;
    case 'layers':
      return <Layers className="h-3.5 w-3.5" />;
    case 'activity':
      return <Activity className="h-3.5 w-3.5" />;
    case 'users':
      return <Users className="h-3.5 w-3.5" />;
    case 'shield':
      return <ShieldCheck className="h-3.5 w-3.5" />;
    case 'book':
      return <BookOpen className="h-3.5 w-3.5" />;
    case 'calendar':
      return <Calendar className="h-3.5 w-3.5" />;
    default:
      return <Sparkles className="h-3.5 w-3.5" />;
  }
}

export default function BmClinicsAiHostClient({ initialRoute = '/' }: BmClinicsAiHostClientProps) {
  const normalizedInit = useMemo(() => {
    const clean = initialRoute.trim();
    if (!clean || clean === '/') return '/';
    return clean.startsWith('/') ? clean : `/${clean}`;
  }, [initialRoute]);

  const [activeRoute, setActiveRoute] = useState<string>(normalizedInit);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const initialSrc = useMemo(() => `/bmclinics-ai/index.html#${normalizedInit}`, [normalizedInit]);
  const currentExternalHref = `/bmclinics-ai/index.html#${activeRoute}`;

  function handleSelectRoute(route: string) {
    setActiveRoute(route);
    const frame = iframeRef.current;
    try {
      if (frame?.contentWindow && frame.contentWindow.location.pathname.includes('/bmclinics-ai/')) {
        frame.contentWindow.location.hash = `#${route}`;
        return;
      }
    } catch {
      // Fallback below if frame isn't ready yet
    }
    if (frame) {
      frame.src = `/bmclinics-ai/index.html#${route}`;
    }
  }

  return (
    <div className="min-h-screen bg-[#070b0a] text-slate-100 px-3 py-4 sm:px-6">
      <div className="mx-auto max-w-[1440px] space-y-4">
        {/* 4 Dedicated Landing Pages Architecture inside BMClinics.ai */}
        <section className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#0b1518] via-[#091014] to-[#080c0f] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Wyjściowa Platforma BMClinics.ai · 4 Landing Page&apos;e → Sky Lobby → Pełne Podstrony
              </div>
              <h1 className="text-lg sm:text-2xl font-serif text-white">
                BMClinics.ai — Hub Wejściowy 4 Specjalizacji &amp; Portal Medycyny Estetycznej (56 widoków)
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10 transition"
              >
                <Compass className="h-3.5 w-3.5 text-amber-300" />
                Sky Lobby (/)
              </Link>
              <Link
                href="/mcml/dla-pacjenta"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3.5 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20 transition"
              >
                <Database className="h-3.5 w-3.5" />
                Baza MCML (85 widoków)
              </Link>
              <Link
                href="/lp"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-200 transition"
              >
                Wszystkie 4 LP
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* 4 Landing Pages Grid */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_LANDING_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className={`rounded-xl border p-3.5 transition flex flex-col justify-between gap-2.5 ${pillar.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider opacity-90">
                    <span>{pillar.code}</span>
                    <span>Landing Page</span>
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">{pillar.title}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-200/85">
                    {pillar.desc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <Link
                    href={pillar.lpHref}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-950 hover:bg-slate-200 transition"
                  >
                    Landing Page →
                  </Link>
                  <Link
                    href={pillar.fullHref}
                    className="rounded-lg border border-white/25 bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-black/45 transition"
                  >
                    Pełna podstrona
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* BMClinics.ai vs MCML concise note */}
          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-[11px] text-slate-300 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-amber-200">Różnica względem Bazy MCML:</strong>{' '}
              <em>BMClinics.ai</em> obejmuje Medycynę Estetyczną i Diagnostykę Skóry (56 tras), natomiast{' '}
              <em>Baza MCML</em> (/mcml/dla-pacjenta, 85 tras) skupia Proktologię (LHP, FiLaC), Flebologię (EVLT, CLaCS) i Chirurgię (Ginekomastia).
            </span>
            <a
              href={currentExternalHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-amber-300 font-semibold hover:underline shrink-0"
            >
              Otwórz pełny ekran
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </section>

        {/* Quick Route Switcher inside BMClinics.ai */}
        <section className="rounded-2xl border border-white/10 bg-[#0b1314] p-3">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_ROUTES.map((item) => {
              const active =
                activeRoute === item.route ||
                (item.route !== '/' && activeRoute.startsWith(item.route));
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelectRoute(item.route)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-emerald-400/20 text-emerald-200 border border-emerald-400/50'
                      : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {renderIcon(item.icon)}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Complete Self-Contained SPA Frame (hash updated in place to avoid 13 MB reloads) */}
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#faf8f4] shadow-2xl">
          <iframe
            ref={iframeRef}
            src={initialSrc}
            title="BMClinics.ai — Pełna Platforma Estetyczna i Diagnostyczna"
            className="w-full h-[78vh] min-h-[680px] border-0"
          />
        </div>
      </div>
    </div>
  );
}
