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

const CLINIC_SPECIALTY_SUBPAGES = [
  {
    code: '01 · Medycyna Estetyczna',
    title: 'Medycyna Estetyczna (Landing Page + Pełny Portal)',
    desc: 'Wejściowy Landing Page „Od czego chcesz zacząć?”, diagnostyka skóry i 12 technologii.',
    primaryHref: '/lp/medycyna-estetyczna',
    primaryLabel: 'Otwórz Landing Page →',
    secondaryHref: '/medycyna-estetyczna',
    secondaryLabel: 'Pełna podstrona',
    accent: 'border-amber-400/45 bg-amber-400/10 text-amber-200 hover:border-amber-300/80',
  },
  {
    code: '02 · Proktologia',
    title: 'Proktologia',
    desc: 'Krwawienie, ból, świąd, pieczenie, guzek, wyciek · metody LHP / FiLaC.',
    primaryHref: '/uslugi/proktologia',
    primaryLabel: 'Pełna podstrona →',
    secondaryHref: '/mcml/leczenie/proktologia',
    secondaryLabel: 'Baza MCML',
    accent: 'border-teal-400/40 bg-teal-400/10 text-teal-200 hover:border-teal-300/75',
  },
  {
    code: '03 · Flebologia',
    title: 'Żylaki i Naczynka',
    desc: 'USG Doppler żył, laserowe zamykanie żylaków EVLT, CLaCS i skleroterapia.',
    primaryHref: '/uslugi/zylaki-naczynka',
    primaryLabel: 'Pełna podstrona →',
    secondaryHref: '/mcml/leczenie/flebologia',
    secondaryLabel: 'Baza MCML',
    accent: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-200 hover:border-indigo-300/75',
  },
  {
    code: '04 · Chirurgia Ogólna',
    title: 'Chirurgia Ogólna',
    desc: 'Znamiona, wrastające paznokcie, leczenie ran i korekcja ginekomastii.',
    primaryHref: '/uslugi/chirurgia-ogolna',
    primaryLabel: 'Pełna podstrona →',
    secondaryHref: '/mcml/leczenie/ginekomastia',
    secondaryLabel: 'Baza MCML',
    accent: 'border-sky-400/40 bg-sky-400/10 text-sky-200 hover:border-sky-300/75',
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
      // Fallback below
    }
    if (frame) {
      frame.src = `/bmclinics-ai/index.html#${route}`;
    }
  }

  return (
    <div className="min-h-screen bg-[#070b0a] text-slate-100 px-3 py-4 sm:px-6">
      <div className="mx-auto max-w-[1440px] space-y-4">
        <section className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-[#0b1518] via-[#091014] to-[#080c0f] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                <Sparkles className="h-3.5 w-3.5" />
                Platforma BMClinics.ai · Landing Page Medycyny Estetycznej → Sky Lobby → Podstrony
              </div>
              <h1 className="text-lg sm:text-2xl font-serif text-white">
                BMClinics.ai — Portal Medycyny Estetycznej (56 widoków) &amp; Dostęp do Specjalizacji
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
                href="/lp/medycyna-estetyczna"
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-300 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-200 transition"
              >
                Landing Page
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CLINIC_SPECIALTY_SUBPAGES.map((item) => (
              <div
                key={item.code}
                className={`rounded-xl border p-3.5 transition flex flex-col justify-between gap-2.5 ${item.accent}`}
              >
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider opacity-90">
                    {item.code}
                  </div>
                  <div className="mt-1 text-sm font-bold text-white">{item.title}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-slate-200/85">
                    {item.desc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <Link
                    href={item.primaryHref}
                    className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-slate-950 hover:bg-slate-200 transition"
                  >
                    {item.primaryLabel}
                  </Link>
                  <Link
                    href={item.secondaryHref}
                    className="rounded-lg border border-white/25 bg-black/25 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-black/45 transition"
                  >
                    {item.secondaryLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-2.5 text-[11px] text-slate-300 flex flex-wrap items-center justify-between gap-2">
            <span>
              <strong className="text-amber-200">Różnica względem Bazy MCML:</strong>{' '}
              <em>BMClinics.ai</em> skupia Medycynę Estetyczną i Diagnostykę Skóry (56 tras), natomiast{' '}
              <em>Baza MCML</em> (/mcml/dla-pacjenta, 85 tras) zawiera Proktologię (LHP, FiLaC), Flebologię (EVLT, CLaCS) i Chirurgię (Ginekomastia).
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
