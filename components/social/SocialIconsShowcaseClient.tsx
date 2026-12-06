'use client';

import { useEffect, useState } from 'react';
import { Check, Download, Moon, Sun, Archive } from 'lucide-react';
import {
  DEFAULT_SOCIAL_VARIANT_ID,
  ICON_VARIANTS,
  SOCIAL_APPS,
  SOCIAL_VARIANT_EVENT,
  SOCIAL_VARIANT_STORAGE_KEY,
  SocialIconVariant,
  getSocialIconPath,
} from '@/lib/socialIconsCatalog';

export default function SocialIconsShowcaseClient() {
  const [selectedId, setSelectedId] = useState<SocialIconVariant['id']>('ruby-pave-couture');
  const [siteActiveId, setSiteActiveId] = useState<SocialIconVariant['id']>(
    DEFAULT_SOCIAL_VARIANT_ID
  );
  const [backdrop, setBackdrop] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SOCIAL_VARIANT_STORAGE_KEY) as
        | SocialIconVariant['id']
        | null;
      if (saved && ICON_VARIANTS.some((v) => v.id === saved)) {
        setSelectedId(saved);
        setSiteActiveId(saved);
      }
    } catch {
      // Ignore storage error
    }
  }, []);

  const currentVariant =
    ICON_VARIANTS.find((v) => v.id === selectedId) ?? ICON_VARIANTS[0];

  const applyVariantToSite = (id: SocialIconVariant['id']) => {
    setSelectedId(id);
    setSiteActiveId(id);
    try {
      localStorage.setItem(SOCIAL_VARIANT_STORAGE_KEY, id);
      window.dispatchEvent(new CustomEvent(SOCIAL_VARIANT_EVENT, { detail: { variantId: id } }));
    } catch {
      // Ignore storage error
    }
  };

  return (
    <div className="space-y-12">
      {/* Top Signature Header (inspired by uploaded brushed-gold infographic card) */}
      <div className="flex flex-col items-center text-center space-y-5">
        <div className="flex items-center justify-center gap-4 text-[var(--metal-gold)]">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full border border-[var(--metal-gold)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--metal-gold)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--metal-gold)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--metal-gold)]" />
          </div>
          <h1 className="font-[family-name:var(--font-fraunces)] text-2xl sm:text-4xl font-normal tracking-tight text-[#f3e6cf]">
            Zestaw Ikon Aplikacji BM Clinic
          </h1>
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[var(--metal-gold)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--metal-gold)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--metal-gold)]" />
            <span className="h-2 w-2 rounded-full border border-[var(--metal-gold)]" />
          </div>
        </div>

        <p className="max-w-2xl text-sm leading-relaxed text-[#c6c1b7]">
          10 spójnych wariantów stylistycznych (w tym 2 nowe kolekcje jubilerskie z brylantami) (od matowego obsydianu i rubinowego kryształu po
          kremową perłę i złoty medalion) dla wszystkich 12 kanałów i narzędzi (w tym Antigravity, Google AI Studio i Google Cloud).
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="/brand/social-icons/bmclinic-ikony-8-wariantow.zip"
            download="bmclinic-ikony-8-wariantow.zip"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-[#ecd399] via-[#cfa455] to-[#ecd399] px-5 py-2.5 text-xs font-semibold text-[#111216] transition hover:brightness-105"
          >
            <Archive className="h-4 w-4" />
            <span>Pobierz wszystkie 120 ikon (ZIP · SVG + WebP + PNG)</span>
          </a>

          <button
            type="button"
            onClick={() => setBackdrop((b) => (b === 'dark' ? 'light' : 'dark'))}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#cfa455]/45 bg-[#16171c] px-4 py-2.5 text-xs font-medium text-[#f3e6cf] transition hover:border-[#cfa455]"
          >
            {backdrop === 'dark' ? <Sun className="h-4 w-4 text-[#ecd399]" /> : <Moon className="h-4 w-4 text-[#ecd399]" />}
            <span>{backdrop === 'dark' ? 'Podgląd na jasnym tle' : 'Podgląd na ciemnym tle'}</span>
          </button>
        </div>
      </div>

      {/* 8 Variant Selector Pills */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {ICON_VARIANTS.map((variant) => {
          const isSelected = variant.id === selectedId;
          const isActiveOnSite = variant.id === siteActiveId;
          return (
            <button
              key={variant.id}
              type="button"
              onClick={() => setSelectedId(variant.id)}
              className={`min-h-[68px] flex items-center gap-3 rounded-2xl border p-3 text-left transition cursor-pointer ${
                isSelected
                  ? 'border-[#e8ca78] bg-[#221d16] shadow-[0_0_0_1px_rgba(232,202,120,0.45)]'
                  : 'border-white/12 bg-[#14161a] hover:border-[#c4a874]/50'
              }`}
            >
              <img
                src={getSocialIconPath(variant.id, 'antigravity', 'webp') + '?v=7'}
                alt={variant.name}
                width={44}
                height={44}
                className="h-11 w-11 shrink-0 rounded-lg object-contain"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#f3e6cf] truncate">
                    {variant.code}. {variant.name}
                  </span>
                  {isActiveOnSite && (
                    <span className="shrink-0 rounded-full bg-[#d4af37]/20 px-2 py-0.5 text-[10px] font-medium text-[#ecd399]">
                      Aktywny
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[11px] text-[#9b958a] truncate">{variant.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Luxury Framed Card Showcase (recreating the brushed-gold double-bezel card aesthetic) */}
      <div className="relative mx-auto max-w-5xl rounded-[28px] bg-gradient-to-br from-[#f2dc9f] via-[#9c7228] to-[#ebd28e] p-[3px] shadow-2xl">
        <div className="relative rounded-[25px] border-2 border-[#322819] bg-[#1a181c] px-5 pt-14 pb-8 sm:px-10 sm:pb-10">
          {/* Top Metallic Crest Tab */}
          <div className="absolute -top-[3px] left-1/2 -translate-x-1/2 rounded-b-2xl border-x-[3px] border-b-[3px] border-[#e7cb82] bg-gradient-to-b from-[#d8b15e] via-[#8c6320] to-[#b58835] px-8 py-2 shadow-md">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-[#111216] uppercase">
              Wariant {currentVariant.code} · {currentVariant.name}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div>
              <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-[#f4e7cf]">
                {currentVariant.name}
              </h2>
              <p className="text-xs text-[#b5afa4] mt-1">{currentVariant.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => applyVariantToSite(currentVariant.id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                siteActiveId === currentVariant.id
                  ? 'border border-emerald-400/50 bg-emerald-950/60 text-emerald-200'
                  : 'bg-[#d4af37] text-[#0d0e11] hover:bg-[#e5c458]'
              }`}
            >
              <Check className="h-4 w-4" />
              <span>
                {siteActiveId === currentVariant.id
                  ? 'Aktywny w stopce strony BM Clinic'
                  : 'Ustaw ten wariant na stronie BM Clinic'}
              </span>
            </button>
          </div>

          {/* 9 App Cards for the Selected Variant */}
          <div
            className={`mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 rounded-2xl p-4 sm:p-6 transition-colors ${
              backdrop === 'light'
                ? 'bg-[#f4efe6] text-[#16181d]'
                : 'bg-[#0e0f12] text-[#f4f1ea]'
            }`}
          >
            {SOCIAL_APPS.map((app) => {
              const svgUrl = getSocialIconPath(currentVariant.id, app.id, 'svg');
              const webpUrl = `${getSocialIconPath(currentVariant.id, app.id, 'webp')}?v=7`;
              const pngUrl = getSocialIconPath(currentVariant.id, app.id, 'png');
              return (
                <div
                  key={app.id}
                  className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 ${
                    backdrop === 'light'
                      ? 'border-[#d6cab7] bg-white/85'
                      : 'border-white/10 bg-[#17181d]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={webpUrl + '?v=7'}
                      alt={`${app.name} — ${currentVariant.name}`}
                      width={72}
                      height={72}
                      className="h-[72px] w-[72px] shrink-0 rounded-2xl object-contain"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold truncate">{app.name}</h3>
                      <p
                        className={`text-xs truncate ${
                          backdrop === 'light' ? 'text-[#6c6151]' : 'text-[#d4af37]'
                        }`}
                      >
                        {app.handle}
                      </p>
                      <p
                        className={`text-[11px] mt-1 leading-snug ${
                          backdrop === 'light' ? 'text-[#555]' : 'text-[#9e988c]'
                        }`}
                      >
                        {app.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-current/10">
                    <a
                      href={svgUrl}
                      download={`${currentVariant.id}-${app.id}.svg`}
                      className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                        backdrop === 'light'
                          ? 'border-[#cbbba0] bg-[#faf6ef] text-[#2a2319] hover:bg-[#efe6d6]'
                          : 'border-white/15 bg-[#202229] text-[#f3e6cf] hover:border-[#d4af37]'
                      }`}
                    >
                      <Download className="h-3 w-3" />
                      SVG
                    </a>
                    <a
                      href={webpUrl}
                      download={`${currentVariant.id}-${app.id}.webp`}
                      className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                        backdrop === 'light'
                          ? 'border-[#cbbba0] bg-[#faf6ef] text-[#2a2319] hover:bg-[#efe6d6]'
                          : 'border-white/15 bg-[#202229] text-[#f3e6cf] hover:border-[#d4af37]'
                      }`}
                    >
                      <Download className="h-3 w-3" />
                      WebP
                    </a>
                    <a
                      href={pngUrl}
                      download={`${currentVariant.id}-${app.id}.png`}
                      className={`inline-flex min-h-[36px] flex-1 items-center justify-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                        backdrop === 'light'
                          ? 'border-[#cbbba0] bg-[#faf6ef] text-[#2a2319] hover:bg-[#efe6d6]'
                          : 'border-white/15 bg-[#202229] text-[#f3e6cf] hover:border-[#d4af37]'
                      }`}
                    >
                      <Download className="h-3 w-3" />
                      PNG
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Complete 8 x 9 Comparison Matrix */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-[#f3e6cf]">
            Pełne zestawienie: 10 wariantów × 12 aplikacji (120 ikon)
          </h2>
          <span className="text-xs text-[#a59f94]">
            Kliknij dowolny wiersz, aby przełączyć aktywny zestaw na stronie.
          </span>
        </div>

        <div className="space-y-3">
          {ICON_VARIANTS.map((variant) => {
            const active = variant.id === siteActiveId;
            return (
              <div
                key={variant.id}
                className={`rounded-2xl border p-4 transition ${
                  active
                    ? 'border-[#d4af37]/70 bg-[#1d1a14]'
                    : 'border-white/10 bg-[#121317] hover:border-white/25'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div>
                    <span className="text-sm font-semibold text-[#f3e6cf]">
                      {variant.code}. {variant.name}
                    </span>
                    <span className="ml-2 text-xs text-[#9e988c]">{variant.subtitle}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => applyVariantToSite(variant.id)}
                    className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                      active
                        ? 'bg-emerald-900/60 text-emerald-200 border border-emerald-500/40'
                        : 'bg-[#21232b] text-[#e7d09c] hover:bg-[#d4af37] hover:text-[#111]'
                    }`}
                  >
                    {active ? 'Aktywny zestaw' : 'Aktywuj na stronie'}
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-3">
                  {SOCIAL_APPS.map((app) => (
                    <a
                      key={app.id}
                      href={getSocialIconPath(variant.id, app.id, 'png')}
                      download={`${variant.id}-${app.id}.png`}
                      title={`Pobierz ${app.name} (${variant.name}) PNG`}
                      className={`group flex flex-col items-center gap-1.5 rounded-xl p-2 transition ${
                        variant.surfaceTone === 'light'
                          ? 'bg-[#e7e1d7]/10 hover:bg-[#e7e1d7]/20'
                          : 'bg-black/30 hover:bg-black/50'
                      }`}
                    >
                      <img
                        src={getSocialIconPath(variant.id, app.id, 'webp') + '?v=7'}
                        alt={`${app.name} — ${variant.name}`}
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-xl object-contain transition-transform duration-150 group-hover:scale-105"
                      />
                      <span className="text-[11px] text-[#c7c0b3] text-center truncate w-full">
                        {app.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
