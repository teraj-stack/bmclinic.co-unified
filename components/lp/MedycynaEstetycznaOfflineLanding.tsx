'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import CampaignConversionModule from '@/components/lp/CampaignConversionModule';
const cormorant = { variable: '' };
const jost = { variable: '' };

type ThemeKey = 'sklep' | 'klasyk' | 'grafit' | 'noir' | 'myskincode';
type LangKey = 'pl' | 'en';

interface TileMeta {
  icon: string;
  title: string;
  titleEn: string;
  tag: string;
  tagEn: string;
  num: string;
  need: number;
  monogram?: string;
}

interface NeedGuidance {
  id: number;
  title: string;
  titleEn: string;
  summary: string;
  summaryEn: string;
  technologies: string;
  targetHref: string;
  targetLabel: string;
  aiRouteHref: string;
}

const NEED_GUIDANCE: Record<number, NeedGuidance> = {
  0: {
    id: 0,
    title: 'Nawilżenie, bariera i blask skóry',
    titleEn: 'Hydration, Skin Barrier & Radiance',
    summary: 'Ocena przesuszenia, rozszerzonych porów oraz jakości warstwy hydrolipidowej z doborem delikatnych procedur stymulujących.',
    summaryEn: 'Assessment of dehydration, enlarged pores and epidermal quality with targeted bio-stimulation planning.',
    technologies: 'Diagnostyka wielospektralna · Laser Tulowy 1927 nm · Terapia LED · Zimna Plazma',
    targetHref: '/medycyna-estetyczna',
    targetLabel: 'Zobacz technologie skóry',
    aiRouteHref: '/bmclinics-ai?route=/diagnostyka-skory-warszawa',
  },
  1: {
    id: 1,
    title: 'Nierówny koloryt i plamy na skórze',
    titleEn: 'Uneven Tone & Skin Spots',
    summary: 'Różnicowanie plam posłonecznych, melazmy i zmian barwnikowych przed doborem fal świetlnych lub laserowych.',
    summaryEn: 'Differentiation of sun spots, melasma and pigment depth prior to light or laser protocols.',
    technologies: 'PicoKing · Laser Tulowy · IPL BM14 · Peeling węglowy',
    targetHref: '/wskazania/przebarwienia-warszawa',
    targetLabel: 'Wskazanie: Przebarwienia',
    aiRouteHref: '/bmclinics-ai?route=/wskazania/przebarwienia-warszawa',
  },
  2: {
    id: 2,
    title: 'Bezpieczeństwo i opieka pozabiegowa : Aplikacja Milenki',
    titleEn: 'Post-Treatment Care : Milenka App',
    summary: 'Bezpośredni kontakt z Panią Milenką po zabiegu, przypomnienia o kremie nawilżającym i filtrze SPF 50+ oraz spokojny 9-dniowy wykres gojenia.',
    summaryEn: 'Direct post-procedure support with Milenka, skincare & SPF 50+ reminders, and a calm 9-day recovery tracker.',
    technologies: 'Aplikacja Spokojne Gojenie · Opieka Milenki · Fotoprotekcja SPF 50+',
    targetHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
    targetLabel: '😊 Otwórz Aplikację Milenki (Spokojne Gojenie)',
    aiRouteHref: '/prowadzenie-gojenia?dzial=medycyna-estetyczna',
  },
  3: {
    id: 3,
    title: 'Skóra tłusta, pory oraz kontur brzucha / talii',
    titleEn: 'Oily Skin, Pores & Abdominal Contour',
    summary: 'Regulacja pracy gruczołów łojowych i poprawa napięcia tkanek twarzy lub brzucha bez zbędnej inwazyjności.',
    summaryEn: 'Sebum balance and non-invasive tissue firming for facial skin or body longevity zones.',
    technologies: 'Virtue RF · RenaSculpt · HIFU · Laser frakcyjny CO₂',
    targetHref: '/renasculpt',
    targetLabel: 'Zobacz RenaSculpt & RF',
    aiRouteHref: '/bmclinics-ai?route=/renasculpt',
  },
  4: {
    id: 4,
    title: 'Nogi, naczynka i modelowanie sylwetki',
    titleEn: 'Legs, Vascular Veins & Body Contouring',
    summary: 'Ocena naczynek, pajączków i ciężkości nóg (często we współpracy ze strefą flebologii USG Doppler) oraz praca nad jędrnością.',
    summaryEn: 'Diagnostic evaluation of leg veins, spider veins and leg heaviness paired with tissue firming.',
    technologies: 'CLaCS · Skleroterapia · IPL BM14 · RenaSculpt',
    targetHref: '/uslugi/zylaki-naczynka',
    targetLabel: 'Pełna strefa: Żylaki i Naczynka',
    aiRouteHref: '/mcml/leczenie/flebologia',
  },
  5: {
    id: 5,
    title: 'Regeneracja dłoni — gęstość, naczynia i przebarwienia',
    titleEn: 'Hand Rejuvenation — Density, Veins & Pigment',
    summary: 'Łączona poprawa jakości cienkiej skóry dłoni, wyrównanie kolorytu i redukcja prześwitujących naczyń.',
    summaryEn: 'Combined restoration of thin dorsal hand skin, pigment balance and visible superficial veins.',
    technologies: 'Laser Tulowy · Virtue RF · Biostymulacja · IPL BM14',
    targetHref: '/medycyna-estetyczna',
    targetLabel: 'Techniki dla dłoni',
    aiRouteHref: '/bmclinics-ai?route=/technologie',
  },
  6: {
    id: 6,
    title: 'Okolica oka — worki i obrzęki pod oczami',
    titleEn: 'Periorbital — Under-Eye Bags & Puffiness',
    summary: 'Ocena wiotkości skóry, drenażu limfatycznego i struktur powiek dolnych bez przepełniania tkanek.',
    summaryEn: 'Evaluation of lower eyelid laxity, lymphatic drainage and natural tissue proportions.',
    technologies: 'Virtue RF · Fusion Plasma · Terapia LED PBM',
    targetHref: '/wskazania/wiotkosc-owalu-twarzy-warszawa',
    targetLabel: 'Kwalifikacja okolicy oka',
    aiRouteHref: '/bmclinics-ai?route=/wskazania/wiotkosc-owalu-twarzy-warszawa',
  },
  7: {
    id: 7,
    title: 'Zmarszczki mimiczne wokół oczu i kurze łapki',
    titleEn: 'Dynamic Eye Lines & Crow’s Feet',
    summary: 'Precyzyjne wygładzenie aktywności mięśniowej z zachowaniem naturalnej ekspresji i lekkości spojrzenia.',
    summaryEn: 'Targeted softening of periorbital expression lines while preserving natural movement.',
    technologies: 'Toksyna botulinowa · Virtue RF · Mezoterapia',
    targetHref: '/technologie/toksyna-botulinowa',
    targetLabel: 'Zobacz protokół mimiczny',
    aiRouteHref: '/bmclinics-ai?route=/technologie/toksyna-botulinowa',
  },
  8: {
    id: 8,
    title: 'Opadająca powieka górna',
    titleEn: 'Upper Eyelid Laxity',
    summary: 'Ocena nadmiaru wiotkiej skóry powieki górnej — wybór między plazmą frakcyjną a konsultacją chirurgiczną.',
    summaryEn: 'Clinical assessment for either non-surgical plasma tightening or surgical blepharoplasty consultation.',
    technologies: 'Fusion Plasma · Plastyka powiek (konsultacja lekarska)',
    targetHref: '/technologie/fusion-plasma',
    targetLabel: 'Zobacz Fusion Plasma',
    aiRouteHref: '/bmclinics-ai?route=/technologie/fusion-plasma',
  },
  9: {
    id: 9,
    title: 'Dolina łez oraz jędrność ramion / ciała',
    titleEn: 'Tear Trough & Upper-Arm Firmness',
    summary: 'Delikatna odbudowa podparcia tkanek w okolicy podoczodołowej lub ujędrnianie wiotkich partii ramion.',
    summaryEn: 'Gentle structural support around the lower orbit or deep collagen remodeling for body areas.',
    technologies: 'Virtue RF · HIFU · Biostymulatory tkankowe',
    targetHref: '/technologie/virtue-rf',
    targetLabel: 'Zobacz Virtue RF & HIFU',
    aiRouteHref: '/bmclinics-ai?route=/technologie/virtue-rf',
  },
  10: {
    id: 10,
    title: 'Rumień, trądzik różowaty i naczynka na twarzy',
    titleEn: 'Facial Redness, Rosacea & Capillaries',
    summary: 'Kliniczne rozpoznanie naczyń i nadreaktywności skóry przed bezpiecznym dobraniem długości fali.',
    summaryEn: 'Assessment of vascular reactivity and telangiectasia prior to optical vascular therapy.',
    technologies: 'AlexPulse CL300 · IPL BM14 · Zimna Plazma',
    targetHref: '/wskazania/naczynka-rumien-warszawa',
    targetLabel: 'Wskazanie: Rumień i naczynka',
    aiRouteHref: '/bmclinics-ai?route=/wskazania/naczynka-rumien-warszawa',
  },
  11: {
    id: 11,
    title: 'Blizny potrądzikowe i rozstępy',
    titleEn: 'Acne Scars & Stretch Marks',
    summary: 'Przebudowa strukturalna skóry właściwej z doborem głębokości frakcjonowania i czasu rekonwalescencji.',
    summaryEn: 'Controlled dermal remodeling calibrated for scar depth and realistic recovery intervals.',
    technologies: 'Laser frakcyjny CO₂ · Virtue RF mikroigłowa · Akceleracja gojenia LED',
    targetHref: '/wskazania/blizny-potradzikowe-warszawa',
    targetLabel: 'Wskazanie: Blizny i rozstępy',
    aiRouteHref: '/bmclinics-ai?route=/wskazania/blizny-potradzikowe-warszawa',
  },
  12: {
    id: 12,
    title: 'Przebarwienia pozapalne i plamy starcze',
    titleEn: 'Post-Inflammatory & Age Pigmentation',
    summary: 'Bezpieczne rozbijanie nagromadzonej melaniny z ochroną bariery skórnej i niskim ryzykiem nawrotu.',
    summaryEn: 'Selective melanin fragmentation with barrier protection and photoprotection strategy.',
    technologies: 'PicoKing · Laser Tulowy · IPL BM14',
    targetHref: '/technologie/picoking',
    targetLabel: 'Zobacz PicoKing',
    aiRouteHref: '/bmclinics-ai?route=/technologie/picoking',
  },
  13: {
    id: 13,
    title: 'Szyja, dekolt i Naszyjnik Venus',
    titleEn: 'Neck, Décolleté & Venus Rings',
    summary: 'Wielokierunkowe zagęszczenie cienkiej skóry szyi i dekoltu oraz wyrównanie fotouszkodzeń.',
    summaryEn: 'Multi-layer firming for delicate neck and décolleté skin with tone evening.',
    technologies: 'Virtue RF · HIFU · Laser Tulowy · Zimna Plazma',
    targetHref: '/medycyna-estetyczna',
    targetLabel: 'Technologie dla szyi i dekoltu',
    aiRouteHref: '/bmclinics-ai?route=/technologie/hifu',
  },
};

const TILE_META: TileMeta[] = [
  { icon: 'ikona-skora.webp', title: 'Sucha skóra', titleEn: 'Dry skin', tag: 'Skóra : Problem', tagEn: 'Skin : Concern', num: '01.1', need: 0 },
  { icon: 'ikona-tekstura.webp', title: 'Blizny potrądzikowe i rozstępy', titleEn: 'Acne scars & stretch marks', tag: 'Skóra : Tekstura', tagEn: 'Skin : Texture', num: '01.2', need: 11 },
  { icon: 'ikona-kontur.webp', title: 'Plamy na skórze', titleEn: 'Skin spots', tag: 'Skóra : problem', tagEn: 'Skin : Tone', num: '01.3', need: 1 },
  { icon: 'ikona-skora-tlusta.webp', title: 'Skóra tłusta ; wągry', titleEn: 'Oily skin & pores', tag: 'Skóra : Problem', tagEn: 'Skin : Concern', num: '01.4', need: 3 },
  { icon: 'ikona-oko-cienie.webp', title: 'Worki pod oczami', titleEn: 'Under-eye bags', tag: 'Okolica oka', tagEn: 'Eye Area', num: '02.1', need: 6 },
  { icon: 'ikona-oko-mimika.webp', title: 'Kurze łapki', titleEn: 'Crow’s feet', tag: 'Okolica oka', tagEn: 'Eye Area', num: '02.2', need: 7 },
  { icon: 'ikona-powieka.webp', title: 'Opadająca powieka', titleEn: 'Drooping eyelid', tag: 'Okolica oka', tagEn: 'Eye Area', num: '02.3', need: 8 },
  { icon: 'ikona-dolina-lez2.webp', title: 'Dolina łez', titleEn: 'Tear trough', tag: 'Okolica oka', tagEn: 'Eye Area', num: '02.4', need: 9 },
  { icon: 'ikona-dlonie.webp', title: 'Stare dłonie', titleEn: 'Aged hands', tag: 'Dłonie', tagEn: 'Hands', num: '03.1', need: 5 },
  { icon: 'ikona-dlon-naczynia.webp', title: 'Widoczne naczynia i ścięgna', titleEn: 'Visible veins & tendons', tag: 'Dłonie', tagEn: 'Hands', num: '03.2', need: 5 },
  { icon: 'ikona-dlonie-przebarwienia.webp', title: 'Przebarwienia na dłoniach ; plamy starcze', titleEn: 'Age spots on hands', tag: 'Dłonie', tagEn: 'Hands', num: '03.3', need: 5 },
  { icon: 'ikona-dlonie-suchosc.webp', title: 'Sucha i popękana skóra ; cienka wiotka skóra', titleEn: 'Dry & thin hand skin', tag: 'Dłonie', tagEn: 'Hands', num: '03.4', need: 5 },
  { icon: 'ikona-brzuch-wiotka.webp', title: 'Brzuch : wiotka skóra', titleEn: 'Abdomen : skin laxity', tag: 'Body Longevity', tagEn: 'Body Longevity', num: '04.1', need: 3 },
  { icon: 'ikona-brzuch-opona.webp', title: 'Brzuch : opona', titleEn: 'Abdominal contour', tag: 'Body Longevity', tagEn: 'Body Longevity', num: '04.2', need: 3 },
  { icon: 'ikona-ramiona.webp', title: 'Otarcia skóry', titleEn: 'Skin chafing', tag: 'Body Longevity', tagEn: 'Body Longevity', num: '04.3', need: 9 },
  { icon: 'ikona-ramiona-pelikany2.webp', title: 'Ramiona : pelikany', titleEn: 'Upper-arm laxity', tag: 'Body Longevity', tagEn: 'Body Longevity', num: '04.4', need: 9 },
  { icon: 'ikona-rumien.webp', title: 'Rumień ; trądzik różowaty : naczynka na twarzy ; teleangiektazje', titleEn: 'Rosacea & facial redness', tag: 'Przebarwienia', tagEn: 'Vascular & Tone', num: '05.1', need: 10 },
  { icon: 'ikona-przebarwienia.webp', title: 'Przebarwienia pozapalne : plamy starcze', titleEn: 'PIH & age spots', tag: 'Przebarwienia', tagEn: 'Pigment', num: '05.2', need: 12 },
  { icon: 'ikona-szyja14.webp', title: 'Szyja i dekolt', titleEn: 'Neck & décolleté', tag: 'Szyja i dekolt', tagEn: 'Neck & Décolleté', num: '06.1', need: 13 },
  { icon: 'ikona-szyja-zmarszczki.webp', title: 'Zmarszczki - dekolt ; plamy posłoneczne', titleEn: 'Décolleté lines & sun spots', tag: 'Szyja i dekolt', tagEn: 'Neck & Décolleté', num: '06.2', need: 13 },
  { icon: 'ikona-naszyjnik-venus.webp', title: 'Naszyjnik Venus', titleEn: 'Venus rings', tag: 'Szyja i dekolt', tagEn: 'Neck & Décolleté', num: '06.4', need: 13 },
  { icon: 'ikona-bezpieczenstwo.webp', title: 'Bezpieczeństwo i opieka : Aplikacja Milenki ↗', titleEn: 'Safety & Care : Milenka App ↗', tag: '😊 Spokojne Gojenie', tagEn: '😊 Healing App', num: '00.1', need: 2 },
  { icon: 'ikona-flebologia.webp', title: 'Naczynka na nogach, pajączki, kruche naczynka, sińce na nogach', titleEn: 'Spider veins & fragile capillaries', tag: 'Skóra : nogi', tagEn: 'Legs : Veins', num: '07.1', need: 4 },
  { icon: 'ikona-nogi-ciezkie.webp', title: 'Ciężkie nogi', titleEn: 'Heavy legs', tag: 'Nogi', tagEn: 'Legs', num: '07.2', need: 4 },
  { icon: 'ikona-nogi-cellulit.webp', title: 'Cellulit', titleEn: 'Cellulite', tag: 'Nogi', tagEn: 'Legs', num: '07.3', need: 4 },
  { icon: 'ikona-cellulit-posladki.webp', title: 'Skórka pomarańczowa', titleEn: 'Orange-peel texture', tag: 'Nogi : pośladki', tagEn: 'Legs & Glutes', num: '07.4', need: 4 },
  { icon: 'ikona-posladki-volumetria.webp', title: 'Modelowanie/volumetria pośladków', titleEn: 'Gluteal contouring', tag: 'Nogi : pośladki', tagEn: 'Legs & Glutes', num: '07.5', need: 4 },
];

const GROUP_DEFS: Array<[string, string, string]> = [
  ['Skóra · Problem', 'Skin · Concern', '01.'],
  ['Okolica oka · Problem', 'Eye Area · Concern', '02.'],
  ['Dłonie · Problem', 'Hands · Concern', '03.'],
  ['Body Longevity · Problem', 'Body Longevity · Concern', '04.'],
  ['Przebarwienia i naczynka · Problem', 'Pigment & Vascular · Concern', '05.'],
  ['Szyja i biust · Problem', 'Neck & Bust · Concern', '06.'],
  ['Nogi i Pośladki · Problem', 'Legs & Glutes · Concern', '07.'],
];

export default function MedycynaEstetycznaOfflineLanding() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [theme, setTheme] = useState<ThemeKey>('sklep');
  const [lang, setLang] = useState<LangKey>('pl');
  const [selectedNum, setSelectedNum] = useState<string>('01.1');
  const [activeNeed, setActiveNeed] = useState<number>(0);
  const [navDimmed, setNavDimmed] = useState(false);
  const [navHovered, setNavHovered] = useState(false);

  const guidanceRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const rawNeed = new URLSearchParams(window.location.search).get('need');
    if (rawNeed !== null && !Number.isNaN(Number(rawNeed))) {
      const n = Number(rawNeed);
      if (NEED_GUIDANCE[n]) {
        setActiveNeed(n);
        const match = TILE_META.find((t) => t.need === n);
        if (match) setSelectedNum(match.num);
      }
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setNavDimmed(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(container.querySelectorAll('[data-reveal],[data-line]'));
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    els.forEach((el) => io.observe(el));
    const fallbackTimer = setTimeout(() => {
      els.forEach((el) => el.classList.add('is-in'));
    }, 1800);
    return () => {
      io.disconnect();
      clearTimeout(fallbackTimer);
    };
  }, []);

  const tileGroups = useMemo(() => {
    return GROUP_DEFS.map(([labelPl, labelEn, prefix]) => {
      const base = TILE_META.filter((t) => t.num.startsWith(prefix)).sort((a, b) =>
        a.num.localeCompare(b.num)
      );
      const merged =
        prefix === '06.' ? base.concat(TILE_META.filter((t) => t.num === '00.1')) : base;
      return {
        label: lang === 'en' ? labelEn : labelPl,
        tiles: merged,
      };
    });
  }, [lang]);

  const activeGuidance = NEED_GUIDANCE[activeNeed] ?? NEED_GUIDANCE[0];

  function handleSelectTile(tile: TileMeta) {
    setSelectedNum(tile.num);
    setActiveNeed(tile.need);
    if (tile.num === '00.1' || tile.need === 2) {
      if (typeof window !== 'undefined') {
        window.location.href = '/prowadzenie-gojenia?dzial=medycyna-estetyczna';
        return;
      }
    }
    try {
      localStorage.setItem('bm-kafel-sel', tile.num);
    } catch {
      // Ignore storage failures
    }
    if (typeof window !== 'undefined') window.history.replaceState(null, '', `/lp/medycyna-estetyczna?need=${tile.need}`);
    if (guidanceRef.current) {
      guidanceRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  return (
    <div
      ref={rootRef}
      className={`bm-lp-root ${cormorant.variable} ${jost.variable}`}
      data-theme={theme}
    >
      <style jsx global>{`
        .bm-lp-root {
          --bg: #f2eee6;
          --bg-alt: #eae4d8;
          --card: #fbf9f3;
          --nav-bg: rgba(242, 238, 230, 0.78);
          --ink: #23201a;
          --ink2: #4a443a;
          --ink3: #3a362e;
          --soft: #6e6659;
          --accent: #96794e;
          --accent-lt: #c4a874;
          --accent-faint: #dbcbaf;
          --label: #a79b86;
          --muted: #b4ac9c;
          --muted2: #c7bfaf;
          --dark: #1d1b16;
          --ondark: #e9e3d6;
          --ondark2: #c9c1b0;
          --ondark-hi: #f1ebdd;
          --ondark3: #ddd5c4;
          --ondark-mut: #8a8172;
          --ondark-mut2: #7c7466;
          --line-soft: rgba(35, 32, 26, 0.1);
          --line: rgba(35, 32, 26, 0.13);
          --line-strong: rgba(35, 32, 26, 0.16);
          --accent-wash: rgba(150, 121, 78, 0.08);
          --accent-wash-soft: rgba(150, 121, 78, 0.06);
          --ondark-line: rgba(233, 227, 214, 0.15);
          --btn-bg: #23201a;
          --btn-text: #f2eee6;
          --btn-hover: #96794e;
          --pattern: none;
          --dark-sheen: none;
          font-family: 'BM Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: var(--ink);
          background-color: var(--bg);
          background-image: var(--pattern);
          overflow-x: hidden;
          min-height: 100vh;
          animation: bmPageIn 0.7s ease both;
          scroll-behavior: smooth;
        }
        .bm-lp-root[data-theme='grafit'] {
          --bg: #f7f4ed;
          --bg-alt: #f1ede3;
          --card: #fdfcf8;
          --nav-bg: rgba(247, 244, 237, 0.78);
          --ink: #2a2c31;
          --ink2: #4a4d53;
          --ink3: #3b3e43;
          --soft: #73767c;
          --accent: #b08d3e;
          --accent-lt: #d9bc6e;
          --accent-faint: #e6d6a8;
          --label: #a39a82;
          --muted: #bab3a1;
          --muted2: #cbc5b6;
          --dark: #26282c;
          --ondark: #e8e6e1;
          --ondark2: #c6c3bb;
          --ondark-hi: #f2f0ea;
          --ondark3: #dcd9d0;
          --ondark-mut: #8e8b84;
          --ondark-mut2: #7e7b75;
          --line-soft: rgba(42, 44, 48, 0.08);
          --line: rgba(42, 44, 48, 0.12);
          --line-strong: rgba(42, 44, 48, 0.16);
          --accent-wash: rgba(176, 141, 62, 0.1);
          --accent-wash-soft: rgba(176, 141, 62, 0.06);
          --ondark-line: rgba(232, 230, 225, 0.15);
          --btn-bg: linear-gradient(135deg, #d6b662, #a8863b 55%, #c6a452);
          --btn-text: #26282c;
          --btn-hover: linear-gradient(135deg, #e3c877, #b5934a 55%, #d4b360);
          --pattern: repeating-linear-gradient(
              90deg,
              rgba(42, 44, 48, 0.05) 0 1px,
              transparent 1px 84px
            ),
            repeating-linear-gradient(
              0deg,
              rgba(42, 44, 48, 0.05) 0 1px,
              transparent 1px 84px
            );
          --dark-sheen: linear-gradient(
              135deg,
              rgba(255, 255, 255, 0.08),
              rgba(255, 255, 255, 0) 45%,
              rgba(255, 255, 255, 0.045) 78%
            ),
            repeating-linear-gradient(
              90deg,
              rgba(255, 255, 255, 0.04) 0 1px,
              transparent 1px 84px
            ),
            repeating-linear-gradient(
              0deg,
              rgba(255, 255, 255, 0.028) 0 1px,
              transparent 1px 84px
            );
        }
        .bm-lp-root[data-theme='noir'] {
          --bg: #fafafa;
          --bg-alt: #f0f1f3;
          --card: #ffffff;
          --nav-bg: rgba(250, 250, 250, 0.8);
          --ink: #101013;
          --ink2: #3e4045;
          --ink3: #2c2e32;
          --soft: #6c6f75;
          --accent: #c19a3f;
          --accent-lt: #e6c86e;
          --accent-faint: #f0dfa8;
          --label: #9a9da3;
          --muted: #b6b9bf;
          --muted2: #c9ccd2;
          --dark: #101013;
          --ondark: #e9eaec;
          --ondark2: #bfc2c7;
          --ondark-hi: #f5f6f8;
          --ondark3: #d8dade;
          --ondark-mut: #84878d;
          --ondark-mut2: #75787e;
          --line-soft: rgba(16, 16, 19, 0.08);
          --line: rgba(16, 16, 19, 0.12);
          --line-strong: rgba(16, 16, 19, 0.18);
          --accent-wash: rgba(193, 154, 63, 0.12);
          --accent-wash-soft: rgba(193, 154, 63, 0.07);
          --ondark-line: rgba(233, 234, 236, 0.14);
          --btn-bg: linear-gradient(135deg, #e9cd72, #b8912f 55%, #d9b754);
          --btn-text: #101013;
          --btn-hover: linear-gradient(135deg, #f2da85, #c49c3c 55%, #e4c363);
          --pattern: none;
          --dark-sheen: linear-gradient(
            135deg,
            rgba(233, 205, 114, 0.1),
            rgba(255, 255, 255, 0) 48%,
            rgba(233, 205, 114, 0.05) 80%
          );
        }
        html:has(.bm-lp-root[data-theme='sklep']),
        body:has(.bm-lp-root[data-theme='sklep']) {
          background-color: #05080e !important;
        }
        .bm-lp-root[data-theme='sklep'] {
          --bg: transparent;
          --bg-alt: rgba(4, 7, 12, 0.84);
          --card: rgba(3, 5, 9, 0.9);
          --nav-bg: rgba(4, 7, 12, 0.88);
          --ink: #f5f6f8;
          --ink2: #cbd5e1;
          --ink3: #e2e8f0;
          --soft: #94a3b8;
          --accent: #d4af37;
          --accent-lt: #f0cf7b;
          --accent-faint: rgba(212, 175, 55, 0.35);
          --label: #d4af37;
          --muted: #94a3b8;
          --muted2: #64748b;
          --dark: #030509;
          --ondark: #f5f6f8;
          --ondark2: #cbd5e1;
          --ondark-hi: #ffffff;
          --ondark3: #e2e8f0;
          --ondark-mut: #94a3b8;
          --ondark-mut2: #64748b;
          --line-soft: rgba(212, 175, 55, 0.18);
          --line: rgba(212, 175, 55, 0.26);
          --line-strong: rgba(212, 175, 55, 0.38);
          --accent-wash: rgba(212, 175, 55, 0.14);
          --accent-wash-soft: rgba(212, 175, 55, 0.08);
          --ondark-line: rgba(212, 175, 55, 0.22);
          --btn-bg: linear-gradient(180deg, #e7c667 0%, #c89f37 55%, #a98221 100%);
          --btn-text: #14120d;
          --btn-hover: linear-gradient(180deg, #f3d67d 0%, #d4ac42 55%, #b88f28 100%);
          --pattern: none;
          --dark-sheen: radial-gradient(ellipse 72% 54% at 50% 0%, rgba(212, 175, 55, 0.12), transparent 72%);
          background-color: transparent !important;
          background-image: none !important;
        }
        .bm-lp-root[data-theme='sklep'] .bm-lp-kafel {
          background:
            radial-gradient(ellipse 72% 54% at 50% 0%, rgba(212, 175, 55, 0.09), transparent 72%),
            linear-gradient(132deg, rgba(255, 255, 255, 0.075) 0%, rgba(255, 255, 255, 0.015) 32%, rgba(0, 0, 0, 0) 58%),
            linear-gradient(180deg, rgba(4, 6, 11, 0.9) 0%, rgba(7, 10, 16, 0.94) 55%, rgba(2, 3, 6, 0.97) 100%);
          backdrop-filter: blur(18px) saturate(145%);
          -webkit-backdrop-filter: blur(18px) saturate(145%);
          border: 1px solid rgba(212, 175, 55, 0.26);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.14),
            0 24px 48px -18px rgba(0, 0, 0, 0.85);
        }
        .bm-lp-root[data-theme='myskincode'] {
          --bg: #faf9f7;
          --bg-alt: #f2ede6;
          --card: #ffffff;
          --nav-bg: rgba(250, 249, 247, 0.8);
          --ink: #102a43;
          --ink2: #243b53;
          --ink3: #334e68;
          --soft: #627d98;
          --accent: #c9944a;
          --accent-lt: #e2a84b;
          --accent-faint: #f4dbb0;
          --label: #829ab1;
          --muted: #9fb3c8;
          --muted2: #bcccdc;
          --dark: #102a43;
          --ondark: #d9e2ec;
          --ondark2: #bcccdc;
          --ondark-hi: #f0f4f8;
          --ondark3: #d9e2ec;
          --ondark-mut: #829ab1;
          --ondark-mut2: #627d98;
          --line-soft: #f2ede6;
          --line: #e4d9cc;
          --line-strong: #d0bba8;
          --accent-wash: rgba(201, 148, 74, 0.1);
          --accent-wash-soft: rgba(201, 148, 74, 0.06);
          --ondark-line: rgba(217, 226, 236, 0.15);
          --btn-bg: #102a43;
          --btn-text: #faf9f7;
          --btn-hover: #0a1929;
          --pattern: none;
          --dark-sheen: linear-gradient(
            160deg,
            rgba(240, 244, 248, 0.05),
            rgba(240, 244, 248, 0) 55%
          );
        }
        .bm-lp-root::before {
          content: '';
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(
            90deg,
            transparent,
            var(--accent) 18%,
            var(--accent-lt) 50%,
            var(--accent) 82%,
            transparent
          );
          z-index: 60;
          pointer-events: none;
        }
        .bm-lp-serif {
          font-family: 'BM Serif', 'Cormorant Garamond', Georgia, serif;
        }
        @keyframes bmFade {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @keyframes bmPageIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .bm-lp-fade {
          animation: bmFade 1s ease both;
        }
        .bm-lp-root [data-reveal] {
          opacity: 0;
          transform: translateY(18px);
          transition: opacity 0.85s cubic-bezier(0.22, 0.61, 0.36, 1),
            transform 0.85s cubic-bezier(0.22, 0.61, 0.36, 1);
          will-change: opacity, transform;
        }
        .bm-lp-root [data-reveal].is-in {
          opacity: 1;
          transform: none;
        }
        .bm-lp-root [data-line] {
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.95s cubic-bezier(0.22, 0.61, 0.36, 1);
        }
        .bm-lp-root [data-line].is-in {
          transform: scaleX(1);
        }
        .bm-lp-kafel {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 336px;
          padding: 14px 14px 18px;
          border-radius: 14px;
          background: var(--card);
          border: 1px solid var(--line);
          cursor: pointer;
          text-align: center;
          color: inherit;
          width: 100%;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }
        .bm-lp-kafel:hover {
          transform: translateY(-3px);
          box-shadow: 0 22px 42px -20px rgba(0, 0, 0, 0.65);
          border-color: var(--accent-lt);
        }
        .bm-lp-kafel[data-selected='true'] {
          border-color: var(--accent-lt);
          box-shadow: inset 0 0 0 1px var(--accent-lt), 0 0 24px rgba(212, 175, 55, 0.24);
        }
        .bm-lp-kafel .bm-lp-icon-box {
          width: 100%;
          height: 144px;
          flex: 0 0 43%;
          border-radius: 10px;
          background: #ffffff;
          border: 1px solid var(--line);
          overflow: hidden;
          display: block;
        }
        .bm-lp-kafel .bm-lp-icon-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.55s cubic-bezier(0.22, 0.61, 0.36, 1);
        }
        .bm-lp-kafel:hover .bm-lp-icon-img {
          transform: scale(1.07);
        }
        .bm-lp-cta-btn {
          background: var(--btn-bg);
          color: var(--btn-text);
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
          will-change: transform;
        }
        .bm-lp-cta-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 14px 26px -16px rgba(29, 27, 22, 0.55);
          filter: brightness(1.04);
        }
        .bm-lp-nav-link {
          position: relative;
          white-space: nowrap;
        }
        .bm-lp-nav-link::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: -5px;
          width: 100%;
          height: 1px;
          background: var(--accent);
          transform: scaleX(0);
          transform-origin: left center;
          transition: transform 0.35s cubic-bezier(0.22, 0.61, 0.36, 1);
        }
        .bm-lp-nav-link:hover::after {
          transform: scaleX(1);
        }
        @media (max-width: 540px) {
          .bm-lp-header { padding: 12px 14px !important; gap: 8px !important; }
          .bm-lp-brand-sub { display: none !important; }
          .bm-lp-cta-btn { padding: 9px 11px !important; font-size: 10px !important; letter-spacing: 0.1em !important; }
        }
        @media (max-width: 900px) {
          .bm-lp-hero-grid {
            grid-template-columns: 1fr !important;
          }
          .bm-lp-nav-items {
            display: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .bm-lp-root,
          .bm-lp-fade,
          .bm-lp-kafel,
          .bm-lp-kafel .bm-lp-icon-img,
          .bm-lp-root [data-reveal],
          .bm-lp-root [data-line] {
            animation: none !important;
            transition: none !important;
            opacity: 1 !important;
            transform: none !important;
          }
        }
      `}</style>

      {/* ===== HEADER ===== */}
      <header
        className="bm-lp-header"
        onMouseEnter={() => setNavHovered(true)}
        onMouseLeave={() => setNavHovered(false)}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'clamp(12px, 2.5vw, 32px)',
          padding: '18px clamp(20px, 4vw, 56px)',
          background: 'var(--nav-bg)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          borderBottom: '1px solid var(--line-soft)',
          opacity: !navHovered && navDimmed ? 0.88 : 1,
          transition: 'opacity .35s ease',
        }}
      >
        <Link
          href="/"
          style={{
            textDecoration: 'none',
            color: 'var(--ink)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
          title="Strona główna BM Clinic"
        >
          <img
            src="/brand/logo-bm-monogram-clean.webp"
            alt="BM Clinic"
            width={44}
            height={44}
            decoding="async"
            style={{ width: 44, height: 44, borderRadius: 3, display: 'block' }}
          />
          <span style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
            <span className="bm-lp-serif" style={{ fontWeight: 500, fontSize: 24, letterSpacing: '0.02em' }}>
              BM
            </span>
            <span
              className="bm-lp-brand-sub"
              style={{
                fontSize: 11,
                letterSpacing: '0.34em',
                textTransform: 'uppercase',
                color: 'var(--soft)',
              }}
            >
              Clinic
            </span>
          </span>
        </Link>

        <nav
          className="bm-lp-nav-items"
          style={{ display: 'flex', alignItems: 'center', gap: 'clamp(16px, 2.4vw, 34px)' }}
        >
          <a
            href="#punkt-wyjscia"
            className="bm-lp-nav-link"
            style={{
              textDecoration: 'none',
              color: 'var(--ink2)',
              fontSize: 12,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            {lang === 'en' ? 'Manifesto' : 'Manifest'}
          </a>
          <a
            href="#kafle-problemow"
            className="bm-lp-nav-link"
            style={{
              textDecoration: 'none',
              color: 'var(--accent)',
              fontSize: 12,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              fontWeight: 500,
            }}
          >
            {lang === 'en' ? 'Your concern' : 'Twój problem'}
          </a>
          <Link
            href="/rozwiazania"
            className="bm-lp-nav-link"
            style={{
              textDecoration: 'none',
              color: 'var(--ink2)',
              fontSize: 12,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            {lang === 'en' ? 'Solutions' : 'Rozwiązania'}
          </Link>
          <Link
            href="/medycyna-estetyczna"
            className="bm-lp-nav-link"
            style={{
              textDecoration: 'none',
              color: 'var(--ink2)',
              fontSize: 12,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            {lang === 'en' ? 'Technologies' : 'Technologie'}
          </Link>
          <Link
            href="/"
            className="bm-lp-nav-link"
            style={{
              textDecoration: 'none',
              color: 'var(--ink2)',
              fontSize: 12,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            Strona główna ↗
          </Link>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              paddingLeft: 12,
              borderLeft: '1px solid var(--line-strong)',
              fontSize: 11,
              letterSpacing: '0.2em',
            }}
          >
            <button
              type="button"
              onClick={() => setLang('pl')}
              style={{
                background: 'none',
                border: 0,
                cursor: 'pointer',
                color: lang === 'pl' ? 'var(--ink)' : 'var(--muted)',
                fontWeight: lang === 'pl' ? 500 : 300,
              }}
            >
              PL
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              style={{
                background: 'none',
                border: 0,
                cursor: 'pointer',
                color: lang === 'en' ? 'var(--ink)' : 'var(--muted)',
                fontWeight: lang === 'en' ? 500 : 300,
              }}
            >
              EN
            </button>
          </div>
          <Link
            href="/rezerwacja?service=Medycyna%20estetyczna"
            className="bm-lp-cta-btn"
            style={{
              textDecoration: 'none',
              padding: '11px 18px',
              fontSize: 11,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              borderRadius: 2,
              whiteSpace: 'nowrap',
            }}
          >
            {lang === 'en' ? 'Book visit' : 'Umów konsultację'}
          </Link>
        </div>
      </header>

      {/* ===== HERO ===== */}
      <section
        id="punkt-wyjscia"
        style={{
          padding: 'clamp(54px, 7vw, 108px) clamp(20px, 4vw, 56px) clamp(32px, 4vw, 56px)',
        }}
      >
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 24 }}>
            <Link
              href="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                textDecoration: 'none',
                fontSize: 12,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--soft)',
              }}
            >
              ← {lang === 'en' ? 'Back to Home' : 'Strona główna'}
            </Link>

          </div>

          <div
            className="bm-lp-hero-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: 'clamp(28px, 5vw, 84px)',
              alignItems: 'start',
            }}
          >
            <div className="bm-lp-fade">
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 22 }}>
                <span data-line="" style={{ width: 34, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
                <span
                  style={{
                    fontSize: 12,
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                  }}
                >
                  {lang === 'en'
                    ? 'Landing Page 01 · Aesthetic Medicine'
                    : 'Świadomy plan · Punkt wyjścia'}
                </span>
              </div>
              <h1
                className="bm-lp-serif"
                data-reveal=""
                style={{
                  fontWeight: 300,
                  fontSize: 'clamp(34px, 4.6vw, 64px)',
                  lineHeight: 1.05,
                  letterSpacing: '-0.01em',
                  color: 'var(--ink)',
                }}
              >
                {lang === 'en' ? 'Where would you like to begin?' : 'Od czego chcesz zacząć?'}
              </h1>
              <p
                data-reveal=""
                style={{
                  marginTop: 20,
                  maxWidth: 540,
                  fontSize: 16.5,
                  lineHeight: 1.8,
                  fontWeight: 300,
                  color: 'var(--ink2)',
                }}
              >
                {lang === 'en'
                  ? 'Select an area below to reveal tailored diagnostics and technologies, return to the home page, or browse full treatment guides.'
                  : 'Wybierz kierunek poniżej. Wskaż problem, a pokażemy dopasowane technologie oraz właściwe przejście na stronę główną i do opisów zabiegów.'}
              </p>
            </div>

            <div
              data-reveal=""
              style={{
                padding: 'clamp(26px, 3vw, 40px)',
                backgroundColor: 'var(--dark)',
                backgroundImage: 'var(--dark-sheen)',
                color: 'var(--ondark)',
                border: '1px solid var(--accent)',
                boxShadow: 'inset 0 0 0 5px var(--dark), inset 0 0 0 6px var(--accent-lt)',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-lt)',
                  marginBottom: 14,
                  marginTop: 6,
                }}
              >
                Wiemy, czego pragną nasze pacjentki
              </div>
              <p style={{ fontSize: 15, fontWeight: 300, color: 'var(--ondark2)', marginBottom: 22 }}>
                Uczymy się od najlepszych..
              </p>
              <figure style={{ paddingLeft: 20, borderLeft: '2px solid var(--accent)' }}>
                <blockquote
                  className="bm-lp-serif"
                  style={{
                    fontStyle: 'italic',
                    fontWeight: 400,
                    fontSize: 'clamp(20px, 1.9vw, 26px)',
                    lineHeight: 1.4,
                    color: 'var(--ondark-hi)',
                  }}
                >
                  „Wiem, czego pragną kobiety. Chcą być piękne”
                </blockquote>
                <figcaption
                  style={{
                    marginTop: 12,
                    fontSize: 11,
                    letterSpacing: '0.28em',
                    textTransform: 'uppercase',
                    color: 'var(--accent-lt)',
                    textAlign: 'right',
                  }}
                >
                  Rudolf Valentino
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTERAKTYWNY PANEL WYBRANEGO PROBLEMU (rozwiązuje broken links ?need=0..13) ===== */}
      <section
        id="kafel-rekomendacja"
        ref={guidanceRef}
        style={{ padding: '0 clamp(20px, 4vw, 56px) 28px' }}
      >
        <div
          style={{
            maxWidth: 1180,
            margin: '0 auto',
            padding: 'clamp(20px, 2.5vw, 30px)',
            background: 'var(--card)',
            border: '1px solid var(--accent)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div style={{ flex: '1 1 420px', display: 'grid', gap: 8 }}>
            <span
              style={{
                fontSize: 10.5,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'var(--accent)',
                fontWeight: 500,
              }}
            >
              {lang === 'en'
                ? `Selected area · #${selectedNum}`
                : `Aktywna ścieżka pacjenta · Kafel ${selectedNum}`}
            </span>
            <h2
              className="bm-lp-serif"
              style={{ fontSize: 'clamp(22px, 2.4vw, 30px)', fontWeight: 400, color: 'var(--ink)' }}
            >
              {lang === 'en' ? activeGuidance.titleEn : activeGuidance.title}
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.65, color: 'var(--ink2)' }}>
              {lang === 'en' ? activeGuidance.summaryEn : activeGuidance.summary}
            </p>
            <div style={{ fontSize: 12, letterSpacing: '0.06em', color: 'var(--soft)' }}>
              <strong style={{ color: 'var(--accent)', fontWeight: 500 }}>
                {lang === 'en' ? 'Technologies:' : 'Technologie i procedury:'}
              </strong>{' '}
              {activeGuidance.technologies}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link
              href={activeGuidance.targetHref}
              className="bm-lp-cta-btn"
              style={{
                textDecoration: 'none',
                padding: '12px 18px',
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                borderRadius: 2,
              }}
            >
              {activeGuidance.targetLabel} →
            </Link>
            <Link
              href={activeGuidance.aiRouteHref}
              style={{
                textDecoration: 'none',
                padding: '12px 16px',
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                border: '1px solid var(--line-strong)',
                color: 'var(--ink)',
                background: 'var(--bg-alt)',
              }}
            >
              BMClinics.ai ↗
            </Link>
            <Link
              href="/"
              style={{
                textDecoration: 'none',
                padding: '12px 16px',
                fontSize: 11,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                border: '1px solid var(--accent)',
                color: 'var(--accent)',
                background: 'transparent',
              }}
            >
              Strona główna ↗
            </Link>
          </div>
        </div>
      </section>

      {/* ===== KAFLE PROBLEMÓW (7 GRUP) ===== */}
      <section
        id="kafle-problemow"
        style={{ padding: '0 clamp(20px, 4vw, 56px) clamp(72px, 9vw, 120px)' }}
      >
        <div style={{ maxWidth: 1180, margin: '0 auto', display: 'grid', gap: 'clamp(22px, 2.8vw, 34px)' }}>
          {tileGroups.map((group, gIdx) => (
            <div
              key={group.label}
              data-reveal=""
              style={{
                border: '1px solid var(--line-strong)',
                padding: 'clamp(18px, 2.4vw, 28px)',
                background: 'var(--bg-alt)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 18 }}>
                <span style={{ width: 24, height: 1, background: 'var(--accent)', display: 'inline-block' }} />
                <span
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.26em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                  }}
                >
                  {group.label}
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(215px, 1fr))',
                  gap: 'clamp(12px, 1.6vw, 20px)',
                }}
              >
                {group.tiles.map((tile) => {
                  const isSelected = selectedNum === tile.num;
                  return (
                    <button
                      key={tile.num}
                      type="button"
                      className="bm-lp-kafel"
                      data-selected={isSelected ? 'true' : 'false'}
                      onClick={() => handleSelectTile(tile)}
                    >
                      <span
                        className="bm-lp-serif"
                        style={{ alignSelf: 'flex-start', fontSize: 15, color: 'var(--accent)' }}
                      >
                        {tile.num}
                      </span>

                      {tile.monogram ? (
                        <span
                          className="bm-lp-serif"
                          style={{
                            width: 84,
                            height: 84,
                            borderRadius: '50%',
                            background: 'var(--dark)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 38,
                            color: 'var(--accent-lt)',
                          }}
                        >
                          {tile.monogram}
                        </span>
                      ) : (
                        <span className="bm-lp-icon-box">
                          <img
                            src={`/lp-assets/medycyna-estetyczna/${tile.icon}`}
                            alt={lang === 'en' ? tile.titleEn : tile.title}
                            width={240}
                            height={160}
                            loading={gIdx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="bm-lp-icon-img"
                          />
                        </span>
                      )}

                      <span
                        className="bm-lp-serif"
                        style={{
                          fontSize: 'clamp(16px, 1.5vw, 20px)',
                          lineHeight: 1.2,
                          color: 'var(--ink)',
                        }}
                      >
                        {lang === 'en' ? tile.titleEn : tile.title}
                      </span>
                      <span
                        style={{
                          fontSize: 10,
                          letterSpacing: '0.22em',
                          textTransform: 'uppercase',
                          color: 'var(--accent)',
                        }}
                      >
                        {lang === 'en' ? tile.tagEn : tile.tag}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Lean Funnel Bridge into Sky Lobby & Full Subpages */}
          <div
            data-reveal=""
            style={{
              background: 'var(--card)',
              border: '1px solid var(--line)',
              padding: 'clamp(22px, 3vw, 36px)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 18,
            }}
          >
            <div style={{ maxWidth: 640 }}>
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  marginBottom: 8,
                }}
              >
                {lang === 'en' ? 'Next Step in BM Clinic' : 'Kolejny krok w BM Clinic'}
              </div>
              <div className="bm-lp-serif" style={{ fontSize: 'clamp(22px, 2.2vw, 28px)', color: 'var(--ink)' }}>
                {lang === 'en'
                  ? 'Return home or browse all certified aesthetic technologies'
                  : 'Wróć na stronę główną lub sprawdź pełny katalog 12 technologii'}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link
                href="/"
                className="bm-lp-cta-btn"
                style={{
                  textDecoration: 'none',
                  padding: '13px 20px',
                  fontSize: 11,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  borderRadius: 2,
                }}
              >
                Strona główna →
              </Link>
              <Link
                href="/bmclinics-ai"
                style={{
                  textDecoration: 'none',
                  padding: '13px 18px',
                  fontSize: 11,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  border: '1px solid var(--line-strong)',
                  color: 'var(--ink)',
                  background: 'var(--bg-alt)',
                }}
              >
                BMClinics.ai (56 widoków) →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FAQ · NAJCZĘSTSZE PYTANIA PACJENTÓW ===== */}
      <section
        id="pytania"
        style={{
          padding: 'clamp(48px, 6vw, 84px) clamp(20px, 4vw, 56px)',
          backgroundColor: 'var(--bg-alt)',
          borderTop: '1px solid var(--line)',
        }}
      >
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 28 }}>
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 8 }}>
                Najczęstsze pytania pacjentów (FAQ)
              </div>
              <h2 className="bm-lp-serif" style={{ fontSize: 'clamp(28px, 3vw, 42px)', fontWeight: 400, margin: 0, color: 'var(--ink)' }}>
                Pytania przed pierwszą konsultacją estetyczną
              </h2>
            </div>
            <Link href="/faq?dziedzina=medycyna-estetyczna" style={{ fontSize: 12, fontWeight: 600, color: 'var(--accent)', textDecoration: 'none' }}>
              Pytania: Medycyna estetyczna (FAQ) →
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 14 }}>
            {[
              ["Czy po toksynie botulinowej twarz staje się sztuczną „maską” bez mimiki?", "Nie — przy dobrze dobranej dawce toksyna wycisza jedynie nadmierną pracę wybranych mięśni i zachowuje naturalną mimikę twarzy. Sam zabieg trwa kilka minut. Cienkie igły dają krótkie odczucie zbliżone do ukłucia komara."],
              ["Czy zabiegi laserowe można wykonywać latem i co z opalaniem?", "Świeża opalenizna wyklucza większość zabiegów laserowych na przebarwienia, naczynka i odmładzanie, ponieważ zwiększa ryzyko poparzeń i przebarwień. Mocniejsze lasery planuje się zwykle od jesieni do wiosny. Po zabiegu obowiązuje ścisła ochrona skóry kremem SPF 50+."],
              ["Ile trwa rekonwalescencja i kiedy wrócę do pracy po laserze lub radiofrekwencji mikroigłowej?", "Po łagodnych zabiegach zaczerwienienie skóry znika zwykle w ciągu kilku godzin. Po głębszym laserze lub radiofrekwencji mikroigłowej skóra goi się średnio przez 3–7 dni i może się lekko łuszczyć. Przez 24–48 godzin po zabiegach iniekcyjnych unikaj sauny, basenu i wysiłku fizycznego."],
              ["Mam skłonność do opryszczki (HSV) — czy mogę wykonać zabieg na twarz lub okolice ust?", "Aktywna opryszczka wyklucza wykonanie zabiegu aż do całkowitego wygojenia skóry. U osób z nawracającym wirusem HSV ukłucie lub laser mogą wywołać wysyp pęcherzyków. Lekarz zaleca wtedy profilaktyczny lek przeciwwirusowy na kilka dni przed i po wizycie."],
              ["Dlaczego ciąża i karmienie piersią wykluczają zabiegi laserowe i iniekcyjne?", "Ze względów etycznych nie prowadzi się badań klinicznych nad takimi zabiegami u kobiet w ciąży. Dodatkowo zmiany hormonalne w czasie ciąży i laktacji zwiększają ryzyko podrażnień oraz nieprzewidzianych przebarwień skóry. Terapie laserowe, botoks i wypełniacze przekłada się na czas po zakończeniu karmienia."],
              ["Czy zabiegi medycyny estetycznej są bolesne?", "Większość pacjentów ocenia odczucia podczas zabiegów jako niewielkie lub umiarkowane. Przed procedurami laserowymi, radiofrekwencją czy stymulatorami standardowo nakłada się silny krem znieczulający. Dodatkowo podczas pracy stosuje się systemy chłodzenia skóry."],
            ].map(([q, a]) => (
              <details
                key={q}
                style={{
                  border: '1px solid var(--line)',
                  background: 'var(--bg)',
                  padding: '18px 20px',
                }}
              >
                <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: 15, color: 'var(--ink)' }}>
                  {q}
                </summary>
                <p style={{ marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--line)', fontSize: 13.5, lineHeight: 1.7, color: 'var(--muted, #5c544b)', marginBottom: 0 }}>
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '0 clamp(20px, 4vw, 56px) clamp(48px, 6vw, 80px)' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <CampaignConversionModule
            specialty="estetyka"
            serviceId="konsultacja-estetyczna-3d"
            serviceName="Konsultacja Estetyczna z Cyfrową Analizą Skóry 3D"
            pricePln={300}
            variant="light"
          />
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer
        style={{
          position: 'relative',
          backgroundColor: 'var(--dark)',
          backgroundImage: 'var(--dark-sheen)',
          color: 'var(--ondark2)',
          padding: 'clamp(56px, 7vw, 96px) clamp(20px, 4vw, 56px) 92px',
          borderTop: '1px solid var(--accent)',
        }}
      >
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 'clamp(28px, 4vw, 60px)',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 18 }}>
                <span className="bm-lp-serif" style={{ fontWeight: 500, fontSize: 28, color: 'var(--ondark-hi)' }}>
                  BM
                </span>
                <span style={{ fontSize: 11, letterSpacing: '0.34em', textTransform: 'uppercase', color: 'var(--accent)' }}>
                  Clinic
                </span>
              </div>
              <p
                className="bm-lp-serif"
                style={{ fontStyle: 'italic', fontSize: 'clamp(19px, 1.7vw, 24px)', lineHeight: 1.4, color: 'var(--ondark3)', maxWidth: 380 }}
              >
                Przestrzeń świadomego planu, pełnej opieki i sztuki proporcji.
              </p>
            </div>

            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16 }}>
                Kontakt
              </div>
              <div style={{ fontSize: 15, lineHeight: 1.8, fontWeight: 300 }}>
                ul. Branickiego 10
                <br />
                Warszawa
                <br />
                <span style={{ color: 'var(--ondark-mut)' }}>Warszawa Wilanów · +48 510 432 361</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: 16 }}>
                Nawigacja
              </div>
              <div style={{ display: 'grid', gap: 10, fontSize: 15, fontWeight: 300 }}>
                <Link href="/" style={{ textDecoration: 'none', color: 'var(--ondark2)' }}>
                  Strona główna
                </Link>
                <a href="#kafle-problemow" style={{ textDecoration: 'none', color: 'var(--ondark2)' }}>
                  Twój problem
                </a>
                <Link href="/medycyna-estetyczna" style={{ textDecoration: 'none', color: 'var(--ondark2)' }}>
                  Pełna podstrona: Medycyna Estetyczna
                </Link>
                <Link href="/bmclinics-ai" style={{ textDecoration: 'none', color: 'var(--ondark2)' }}>
                  BMClinics.ai (56 widoków)
                </Link>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 'clamp(40px, 5vw, 68px)',
              paddingTop: 24,
              borderTop: '1px solid var(--ondark-line)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 16,
              fontSize: 12,
              letterSpacing: '0.06em',
              color: 'var(--ondark-mut2)',
            }}
          >
            <span>© 2026 BM Clinic · Jan Bujok</span>
            <span>Medycyna estetyczna oparta na dowodach · Dyskrecja gwarantowana</span>
          </div>
        </div>
      </footer>

      {/* ===== FLOATING PALETTE SWITCHER ===== */}
      <div
        role="group"
        aria-label="Paleta kolorystyczna"
        style={{
          position: 'fixed',
          left: '50%',
          bottom: 20,
          transform: 'translateX(-50%)',
          zIndex: 80,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          padding: '7px 8px 7px 16px',
          background: 'rgba(29, 27, 22, 0.92)',
          backdropFilter: 'blur(10px)',
          borderRadius: 999,
          boxShadow: '0 8px 30px rgba(0,0,0,0.28)',
        }}
      >
        <span
          style={{
            fontSize: 10,
            letterSpacing: '0.24em',
            textTransform: 'uppercase',
            color: '#9C927E',
            marginRight: 8,
          }}
        >
          Paleta
        </span>
        {(
          [
            ['sklep', 'Sklep 3D'],
            ['klasyk', 'Kość'],
            ['grafit', 'Grafit'],
            ['noir', 'Noir'],
            ['myskincode', 'MySkin'],
          ] as Array<[ThemeKey, string]>
        ).map(([k, label]) => {
          const active = theme === k;
          return (
            <button
              key={k}
              type="button"
              onClick={() => setTheme(k)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 12,
                letterSpacing: '0.04em',
                transition: 'all .2s ease',
                background: active ? 'var(--accent)' : 'transparent',
                color: active ? 'var(--dark)' : '#B7AE9B',
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}


