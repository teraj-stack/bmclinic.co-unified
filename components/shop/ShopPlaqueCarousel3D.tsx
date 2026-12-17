'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { Calendar, Check, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import type { CatalogService } from '@/lib/servicesCatalog';
import type { ShopInventoryProduct } from '@/lib/shopInventoryStore';
import { useCart } from '@/components/cart/CartProvider';
import {
  SPECIALTY_CONFIGS,
  type SpecialtySlug,
} from '@/lib/specialtyBookingConfig';

interface Props {
  services: CatalogService[];
  cmlInventory: ShopInventoryProduct[];
  lockedSpecialty?: SpecialtySlug;
}

type FilterId = 'proktologia' | 'zylaki-naczynka' | 'chirurgia-ogolna' | 'esthetics-cml';

function specialtyToFilterId(spec: SpecialtySlug): FilterId {
  if (spec === 'proktologia') return 'proktologia';
  if (spec === 'flebologia') return 'zylaki-naczynka';
  if (spec === 'chirurgia-ogolna') return 'chirurgia-ogolna';
  return 'esthetics-cml';
}

function filterIdToSpecialty(filterId: FilterId): SpecialtySlug {
  if (filterId === 'proktologia') return 'proktologia';
  if (filterId === 'zylaki-naczynka') return 'flebologia';
  if (filterId === 'chirurgia-ogolna') return 'chirurgia-ogolna';
  return 'medycyna-estetyczna';
}

interface CarouselSlide {
  id: string;
  cartServiceId: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  filterKey: FilterId;
  pricePln: number;
  pricePrefix?: string;
  priceGrosze: number;
  metaBadge: string;
  plaqueImg: string;
  bookingHref: string | null;
  detailHref: string;
  ctaReserveLabel: string;
}

const FILTER_TABS: Array<{ id: FilterId; label: string }> = [
  { id: 'proktologia', label: 'Proktologia' },
  { id: 'zylaki-naczynka', label: 'Flebologia · Żylaki' },
  { id: 'chirurgia-ogolna', label: 'Chirurgia ogólna' },
  { id: 'esthetics-cml', label: 'Medycyna estetyczna' },
];

function resolveServicePlaque(service: CatalogService): string {
  // Proktologia: wyłącznie plakietki z tarczą (Bujok Medical Protect)
  if (service.categorySlug === 'proktologia') {
    return '/brand/shop/plaque-bujok-protect.webp';
  }
  if (service.categorySlug === 'zylaki-naczynka') {
    if (service.slug.includes('twarz')) {
      return '/brand/shop/plaque-estetyka-twarz.webp';
    }
    return '/brand/shop/plaque-flebologia-nogi.webp';
  }
  if (service.categorySlug === 'chirurgia-ogolna') {
    return '/brand/shop/plaque-sylwetka-cialo.webp';
  }
  if (service.categorySlug === 'medycyna-estetyczna') {
    return '/brand/shop/plaque-estetyka-twarz.webp';
  }
  return '/brand/shop/plaque-bujok-protect.webp';
}

function resolveProductPlaque(product: ShopInventoryProduct): string {
  const haystack = `${product.name} ${product.id} ${product.description}`.toLowerCase();
  if (
    haystack.includes('proktolog') ||
    haystack.includes('lhp') ||
    haystack.includes('filac') ||
    haystack.includes('procto') ||
    haystack.includes('anoskop')
  ) {
    return '/brand/shop/plaque-bujok-protect.webp';
  }
  if (
    haystack.includes('flebolog') ||
    haystack.includes('doppler') ||
    haystack.includes('evla') ||
    haystack.includes('skleroterap') ||
    haystack.includes('pończoch') ||
    haystack.includes('veincalm')
  ) {
    return '/brand/shop/plaque-flebologia-nogi.webp';
  }
  if (
    haystack.includes('chirurg') ||
    haystack.includes('znamion') ||
    haystack.includes('scarfix') ||
    product.category === 'hygiene'
  ) {
    return '/brand/shop/plaque-sylwetka-cialo.webp';
  }
  if (
    haystack.includes('estetycz') ||
    haystack.includes('analizą skóry 3d') ||
    haystack.includes('virtue') ||
    haystack.includes('picoking') ||
    product.category === 'skincare'
  ) {
    return '/brand/shop/plaque-estetyka-twarz.webp';
  }
  return '/brand/shop/plaque-bujok-protect.webp';
}

function resolveCategoryBadge(categorySlug: string): string {
  if (categorySlug === 'proktologia') return 'Proktologia';
  if (categorySlug === 'zylaki-naczynka') return 'Flebologia';
  if (categorySlug === 'chirurgia-ogolna') return 'Chirurgia';
  if (categorySlug === 'medycyna-estetyczna') return 'Estetyka';
  return 'Specjalistyka';
}

function getWrappedOffset(index: number, active: number, length: number): number {
  if (length <= 1) return 0;
  let diff = index - active;
  if (diff > length / 2) diff -= length;
  if (diff < -length / 2) diff += length;
  return diff;
}

// Spacing ensures ZERO visual overlap between center card (260/296px) and adjacent cards
function getCardTransform(
  diff: number,
  compactViewport: boolean,
  dragShiftPx: number,
): {
  transform: string;
  opacity: number;
  zIndex: number;
  pointerEvents: 'auto' | 'none';
} {
  const abs = Math.abs(diff);
  const shift = dragShiftPx * 0.45;

  if (abs > 2) {
    const sign = diff >= 0 ? 1 : -1;
    return {
      transform: `perspective(1400px) translate3d(${sign * 940 + shift}px, 0px, -160px) rotateY(${-sign * 14}deg) scale(0.76)`,
      opacity: 0,
      zIndex: 0,
      pointerEvents: 'none',
    };
  }

  if (diff === 0) {
    return {
      transform: `perspective(1400px) translate3d(${shift}px, 0px, 24px) rotateY(0deg) scale(1)`,
      opacity: 1,
      zIndex: 30,
      pointerEvents: 'auto',
    };
  }

  // Card half-widths: desktop 148px, mobile 130px; side cards scale(0.90) => half 133px / 117px
  // Desktop step1=322 -> inner edge 189px (>148px => +41px clear gap)
  // Desktop step2=616 -> far inner edge 497px (>455px => +42px clear gap)
  const step1 = compactViewport ? 276 : 322;
  const step2 = compactViewport ? 526 : 616;

  if (abs === 1) {
    return {
      transform: `perspective(1400px) translate3d(${diff * step1 + shift}px, 0px, -40px) rotateY(${-diff * 10}deg) scale(0.90)`,
      opacity: compactViewport ? 0.65 : 0.88,
      zIndex: 20,
      pointerEvents: 'auto',
    };
  }

  return {
    transform: `perspective(1400px) translate3d(${Math.sign(diff) * step2 + shift}px, 0px, -96px) rotateY(${-Math.sign(diff) * 14}deg) scale(0.80)`,
    opacity: compactViewport ? 0.28 : 0.56,
    zIndex: 10,
    pointerEvents: compactViewport ? 'none' : 'auto',
  };
}

export default function ShopPlaqueCarousel3D({ services, cmlInventory, lockedSpecialty }: Props) {
  const [filter, setFilter] = useState<FilterId>(() =>
    lockedSpecialty ? specialtyToFilterId(lockedSpecialty) : 'proktologia'
  );
  const effectiveFilter: FilterId = lockedSpecialty ? specialtyToFilterId(lockedSpecialty) : filter;
  const [activeIndex, setActiveIndex] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [compactViewport, setCompactViewport] = useState(false);
  const [dragDelta, setDragDelta] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const touchStartPos = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);

  const { addItem } = useCart();

  useEffect(() => {
    const updateViewport = () => setCompactViewport(window.innerWidth < 768);
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const allSlides = useMemo<CarouselSlide[]>(() => {
    const filteredServices = lockedSpecialty
      ? services.filter(
          (s) =>
            s.id !== 'srv-anoskopia' &&
            s.id !== 'srv-rektoskopia' &&
            s.id !== 'srv-usg-doppler-zyl-konczyn'
        )
      : services;

    const serviceSlides: CarouselSlide[] = filteredServices.map((s) => {
      const isEWizyta = s.slug.startsWith('e-wizyta-');
      const filterKey: FilterId =
        s.categorySlug === 'proktologia'
          ? 'proktologia'
          : s.categorySlug === 'zylaki-naczynka'
            ? 'zylaki-naczynka'
            : s.categorySlug === 'medycyna-estetyczna'
              ? 'esthetics-cml'
              : 'chirurgia-ogolna';
      const slideSpecialty = filterIdToSpecialty(filterKey);
      const displayTitle =
        s.id === 'srv-konsultacja-proktologiczna'
          ? 'Wizyta proktologiczna'
          : s.id === 'srv-konsultacja-flebologiczna'
            ? 'Wizyta flebologiczna'
            : s.id === 'srv-konsultacja-chirurgiczna'
              ? 'Wizyta chirurgiczna'
              : s.name;
      return {
        id: s.id,
        cartServiceId: s.id,
        title: displayTitle,
        subtitle: s.seoSummary,
        categoryLabel: resolveCategoryBadge(s.categorySlug),
        filterKey,
        pricePln: Math.round(s.priceGrosze / 100),
        pricePrefix:
          isEWizyta ||
          s.slug.startsWith('konsultacja-') ||
          s.slug.startsWith('laserowe-leczenie-') ||
          s.slug === 'leczenie-szczeliny-odbytu-toksyna-botulinowa'
            ? undefined
            : 'od',
        priceGrosze: s.priceGrosze,
        metaBadge: isEWizyta ? `📞 Telefon · ${s.durationMin} min` : `${s.durationMin} min`,
        plaqueImg: resolveServicePlaque(s),
        bookingHref: `/rezerwacja/${slideSpecialty}/termin?serviceId=${encodeURIComponent(s.id)}`,
        detailHref: isEWizyta ? `/rezerwacja/${slideSpecialty}/termin?serviceId=${encodeURIComponent(s.id)}` : `/uslugi/${s.categorySlug}/${s.slug}`,
        ctaReserveLabel: isEWizyta ? 'Umów e-wizytę' : 'Umów wizytę',
      };
    });

    const estetykaExtras: CarouselSlide[] = (
      SPECIALTY_CONFIGS['medycyna-estetyczna'].extraShopItems ?? []
    )
      .filter((ex) => !services.some((s) => s.id === ex.id))
      .map((ex) => ({
        id: ex.id,
        cartServiceId: ex.id,
        title: ex.name,
        subtitle: ex.seoSummary,
        categoryLabel: 'Medycyna estetyczna',
        filterKey: 'esthetics-cml' as const,
        pricePln: Math.round(ex.priceGrosze / 100),
        pricePrefix: 'od',
        priceGrosze: ex.priceGrosze,
        metaBadge: `${ex.durationMin} min`,
        plaqueImg: '/brand/shop/plaque-estetyka-twarz.webp',
        bookingHref: `/rezerwacja/medycyna-estetyczna/termin?serviceId=${encodeURIComponent(ex.id)}`,
        detailHref: '/medycyna-estetyczna',
        ctaReserveLabel: 'Umów wizytę',
      }));

    if (lockedSpecialty) {
      return [...serviceSlides, ...estetykaExtras];
    }

    const featuredProducts: CarouselSlide[] = cmlInventory
      .filter((p) => p.category === 'packages' || p.category === 'services' || p.category === 'skincare')
      .slice(0, 8)
      .map((p) => {
        const haystack = `${p.name} ${p.description}`.toLowerCase();
        const isPhlebology = haystack.includes('flebolog') || haystack.includes('doppler');
        const isProcto = haystack.includes('proktolog') || haystack.includes('anoskop') || haystack.includes('lhp');
        const isSurgery = haystack.includes('chirurg') || haystack.includes('znamion') || haystack.includes('blizn');
        const filterKey: FilterId = isProcto
          ? 'proktologia'
          : isPhlebology
            ? 'zylaki-naczynka'
            : isSurgery
              ? 'chirurgia-ogolna'
              : 'esthetics-cml';
        const slideSpecialty = filterIdToSpecialty(filterKey);
        return {
          id: `sku-${p.id}`,
          cartServiceId: p.id,
          title: p.name,
          subtitle: p.description,
          categoryLabel: isProcto
            ? 'Proktologia · Pakiet'
            : isPhlebology
              ? 'Flebologia · Pakiet'
              : isSurgery
                ? 'Chirurgia · Pakiet'
                : 'Medycyna estetyczna · Pakiet',
          filterKey,
          pricePln: p.price,
          priceGrosze: p.price * 100,
          metaBadge: p.sku,
          plaqueImg: resolveProductPlaque(p),
          bookingHref: `/rezerwacja/${slideSpecialty}/termin`,
          detailHref: '#cml-katalog',
          ctaReserveLabel: 'Umów wizytę',
        };
      });

    return [...serviceSlides, ...estetykaExtras, ...featuredProducts];
  }, [services, cmlInventory, lockedSpecialty]);

  const slides = useMemo(
    () => allSlides.filter((s) => s.filterKey === effectiveFilter),
    [allSlides, effectiveFilter],
  );

  const safeActive = slides.length > 0 ? activeIndex % slides.length : 0;

  const step = useCallback(
    (delta: number) => {
      if (slides.length <= 1) return;
      setActiveIndex((prev) => (prev + delta + slides.length) % slides.length);
    },
    [slides.length],
  );

  // Touchpad two-finger horizontal gesture & Shift+wheel carousel step
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      const horiz = Math.abs(e.deltaX) > 2 && Math.abs(e.deltaX) >= Math.abs(e.deltaY) * 0.55;
      const shiftVert = e.shiftKey && Math.abs(e.deltaY) > 2;
      if (!horiz && !shiftVert) return;

      e.preventDefault();
      const rawDelta = horiz ? e.deltaX : e.deltaY;
      wheelAccumRef.current += rawDelta;

      const now = Date.now();
      if (Math.abs(wheelAccumRef.current) >= 14 && now - lastWheelStepRef.current >= 165) {
        step(wheelAccumRef.current > 0 ? 1 : -1);
        wheelAccumRef.current = 0;
        lastWheelStepRef.current = now;
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [step]);

  const handleSelectFilter = (next: FilterId) => {
    setFilter(next);
    setActiveIndex(0);
  };

  const handleBuy = (slide: CarouselSlide) => {
    addItem({
      serviceId: slide.cartServiceId,
      name: slide.title,
      priceGrosze: slide.priceGrosze,
      specialty: lockedSpecialty ?? filterIdToSpecialty(slide.filterKey),
    });
    setAddedId(slide.id);
    setTimeout(() => {
      setAddedId((current) => (current === slide.id ? null : current));
    }, 1800);
  };

  const activeSlide = slides[safeActive];

  return (
    <section
      aria-label="Kolekcja usług i pakietów Bujok Medical — karuzela"
      className="shop-stage-bg relative overflow-hidden rounded-3xl px-3 py-8 sm:px-8 sm:py-10"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}
    >
      {/* Subtle geometric frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-6 bottom-6 rounded-2xl border border-[#d4af37]/10"
      />

      {/* Centered gallery header framed by thin gold horizontal rules */}
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="border-t border-b border-[#d4af37]/30 py-3">
          <p className="text-[10px] font-semibold tracking-[0.26em] text-[#d4af37] uppercase">
            Bujok Medical · The Collection
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-fraunces)] text-2xl font-semibold tracking-wide text-[#f3e6cf] sm:text-3xl">
            Wybierz Zabieg lub Pakiet
          </h2>
        </div>
      </div>

      {/* Category Filter Pills (ukryte, gdy karuzela jest dedykowana jednej specjalizacji) */}
      {lockedSpecialty ? (
        <div className="relative z-10 mt-5 flex justify-center">
          <span className="rounded-full border border-[#d4af37]/45 bg-[#d4af37]/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#f0cf7b]">
            {SPECIALTY_CONFIGS[lockedSpecialty].label}
          </span>
        </div>
      ) : (
        <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-2">
          {FILTER_TABS.map((tab) => {
            const isSelected = effectiveFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  isSelected ? 'shop-gold-cta font-bold' : 'shop-alu-btn text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Non-overlapping 3D Carousel Stage — touchscreen swipe, touchpad scroll, mouse drag & side-card click */}
      <div
        ref={stageRef}
        className="relative z-10 mt-6 h-[515px] w-full select-none overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing sm:h-[545px]"
        style={{ touchAction: 'pan-y' }}
        onTouchStart={(e) => {
          if (e.touches.length !== 1) return;
          const t = e.touches[0];
          touchStartPos.current = { x: t.clientX, y: t.clientY };
          didSwipeRef.current = false;
        }}
        onTouchMove={(e) => {
          if (!touchStartPos.current || e.touches.length !== 1) return;
          const t = e.touches[0];
          const dx = t.clientX - touchStartPos.current.x;
          const dy = t.clientY - touchStartPos.current.y;
          if (Math.abs(dx) > 8 && Math.abs(dx) >= Math.abs(dy)) {
            didSwipeRef.current = true;
            setDragDelta(Math.max(-95, Math.min(95, dx)));
          }
        }}
        onTouchEnd={(e) => {
          if (!touchStartPos.current) return;
          const t = e.changedTouches[0];
          const dx = t ? t.clientX - touchStartPos.current.x : 0;
          const dy = t ? t.clientY - touchStartPos.current.y : 0;
          touchStartPos.current = null;
          setDragDelta(0);
          if (Math.abs(dx) >= 24 && Math.abs(dx) >= Math.abs(dy) * 0.8) {
            didSwipeRef.current = true;
            step(dx > 0 ? -1 : 1);
          }
        }}
        onTouchCancel={() => {
          touchStartPos.current = null;
          setDragDelta(0);
          didSwipeRef.current = false;
        }}
        onPointerDown={(e) => {
          if (e.pointerType === 'touch') return;
          pointerStartX.current = e.clientX;
          didSwipeRef.current = false;
        }}
        onPointerMove={(e) => {
          if (e.pointerType === 'touch' || pointerStartX.current === null) return;
          const dx = e.clientX - pointerStartX.current;
          if (Math.abs(dx) > 8) {
            didSwipeRef.current = true;
            setDragDelta(Math.max(-95, Math.min(95, dx)));
          }
        }}
        onPointerUp={(e) => {
          if (e.pointerType === 'touch' || pointerStartX.current === null) return;
          const deltaX = e.clientX - pointerStartX.current;
          pointerStartX.current = null;
          setDragDelta(0);
          if (deltaX > 22) {
            didSwipeRef.current = true;
            step(-1);
          } else if (deltaX < -22) {
            didSwipeRef.current = true;
            step(1);
          }
        }}
        onPointerCancel={() => {
          pointerStartX.current = null;
          setDragDelta(0);
          didSwipeRef.current = false;
        }}
      >
        {/* Slides */}
        <div className="relative h-full w-full">
          {slides.map((slide, index) => {
            const diff = getWrappedOffset(index, safeActive, slides.length);
            if (Math.abs(diff) > 3) return null;
            const isCenter = diff === 0;
            const style = getCardTransform(diff, compactViewport, dragDelta);
            const isAdded = addedId === slide.id;

            return (
              <article
                key={slide.id}
                data-active={isCenter ? 'true' : 'false'}
                onClickCapture={(e) => {
                  if (!isCenter) {
                    e.preventDefault();
                    e.stopPropagation();
                    if (!didSwipeRef.current) {
                      setActiveIndex(index);
                    }
                  }
                }}
                style={{
                  transform: style.transform,
                  opacity: style.opacity,
                  zIndex: style.zIndex,
                  pointerEvents: style.pointerEvents,
                  willChange: 'transform, opacity',
                  transition: dragDelta
                    ? 'opacity 220ms ease'
                    : 'transform 460ms cubic-bezier(0.22, 1, 0.36, 1), opacity 380ms ease',
                }}
                className={`absolute top-2 inset-x-0 mx-auto flex h-[494px] w-[260px] flex-col overflow-hidden rounded-2xl border p-4 sm:h-[526px] sm:w-[296px] sm:p-5 ${
                  isCenter
                    ? 'shop-obsidian-card-active'
                    : 'shop-obsidian-card border-[#d4af37]/25 cursor-pointer hover:border-[#e7c667]/60'
                }`}
              >
                {/* Top Card Eyebrow & Duration/SKU */}
                <div className="flex items-center justify-between gap-2 pb-2.5">
                  <span className="text-[10px] font-bold tracking-[0.18em] text-[#d4af37] uppercase">
                    {slide.categoryLabel}
                  </span>
                  <span className="rounded-full border border-[#d4af37]/25 bg-[#16181f] px-2.5 py-0.5 font-mono text-[10px] text-[#c7cdd8]">
                    {slide.metaBadge}
                  </span>
                </div>

                {/* Centered Crystal Plaque on Black Velvet Pedestal */}
                <div className="relative flex h-[232px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#d4af37]/20 bg-[#050608] sm:h-[256px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.plaqueImg}
                    alt={slide.title}
                    className="h-full w-full object-cover object-center"
                    draggable={false}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#07080b]/35 via-transparent to-[#07080b]/85"
                  />
                </div>

                {/* Gold Serif Title + Subtle Subtitle */}
                <div className="mt-3 text-center">
                  <h3 className="font-[family-name:var(--font-fraunces)] text-base font-semibold leading-snug text-[#e7c667] line-clamp-2 sm:text-lg">
                    <Link
                      href={slide.detailHref}
                      className="hover:underline"
                      tabIndex={isCenter ? 0 : -1}
                    >
                      {slide.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#b5bcc8] line-clamp-2">
                    {slide.subtitle}
                  </p>
                </div>

                {/* Bottom Price & Action Bar: Price + Kup + unified Umów wizytę */}
                <div className="mt-auto border-t border-[#d4af37]/25 pt-3">
                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <span className="block text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                        Cena
                      </span>
                      <span className="font-[family-name:var(--font-fraunces)] text-xl font-bold text-[#f6ecd7]">
                        {slide.pricePrefix ? `${slide.pricePrefix} ` : ''}
                        {slide.pricePln.toLocaleString('pl-PL')} zł
                      </span>
                    </div>

                    <button
                      type="button"
                      tabIndex={isCenter ? 0 : -1}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuy(slide);
                      }}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
                        isAdded
                          ? 'border-[#2d3069] bg-[#2d3069] text-white'
                          : 'border-[#d4af37]/50 bg-[#15171e] text-[#f3e6cf] hover:border-[#e7c667] hover:text-[#e7c667]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>W koszyku</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5 text-[#e7c667]" />
                          <span>Kup</span>
                        </>
                      )}
                    </button>
                  </div>

                  {slide.bookingHref && (
                    <Link
                      href={slide.bookingHref}
                      tabIndex={isCenter ? 0 : -1}
                      className="btn-gold mt-2 flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold transition"
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      <span>{slide.ctaReserveLabel}</span>
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Prominent Highlighted Prev/Next Navigation Bar BELOW the Tiles */}
      <div className="relative z-10 mt-4 flex flex-col items-center gap-4 border-t border-[#d4af37]/25 pt-5">
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Poprzedni kafel karuzeli"
            className="bm-bronze-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wide transition active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 text-[#e7c667]" />
            <span>Poprzedni</span>
          </button>

          <div className="flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#0d0f13] px-4 py-2 font-mono text-xs text-[#e7c667]">
            <span className="font-bold">{String(safeActive + 1).padStart(2, '0')}</span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">{String(slides.length).padStart(2, '0')}</span>
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Następny kafel karuzeli"
            className="bm-bronze-btn inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wide transition active:scale-95 cursor-pointer"
          >
            <span>Następny</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[11px] text-slate-300 truncate max-w-xs sm:max-w-md">
            {activeSlide ? activeSlide.title : ''}
          </span>

          <div className="flex items-center gap-1.5">
            {slides.slice(0, Math.min(slides.length, 14)).map((s, idx) => {
              const selected = idx === safeActive % Math.min(slides.length, 14);
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Pokaż pozycję ${idx + 1}: ${s.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    selected ? 'w-6 bg-[#e7c667]' : 'w-1.5 bg-white/25 hover:bg-white/45'
                  }`}
                />
              );
            })}
          </div>

          <a
            href="#pelny-cennik"
            className="text-[11px] font-semibold text-[#e7c667] hover:underline"
          >
            Przesuń palcem po ekranie lub gładziku · Pełna lista ↓
          </a>
        </div>
      </div>
    </section>
  );
}
