import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import * as htmlToImage from "html-to-image";
import picoHeroAsset from "@/assets/pico-device.webp.asset.json";
import picoHeroAsset__avif from "@/assets/pico-device.webp.avif.asset.json";
import picoHeroAsset__webp from "@/assets/pico-device.webp.webp.asset.json";
import logoAsset from "@/assets/bujok-logo.webp.asset.json";
import logoAsset__avif from "@/assets/bujok-logo.webp.avif.asset.json";
import logoAsset__webp from "@/assets/bujok-logo.webp.webp.asset.json";
import handpieceSilver from "@/assets/pico-handpiece-default.webp?w=480&format=avif;webp;png&as=picture";
import handpieceRed from "@/assets/pico-handpiece-red.png?w=480&format=avif;webp;png&as=picture";
import handpieceGold from "@/assets/pico-handpiece-gold.png?w=480&format=avif;webp;png&as=picture";
import handpieceBlue from "@/assets/pico-handpiece-blue.png?w=480&format=avif;webp;png&as=picture";
import handpieceHoneycomb from "@/assets/pico-handpiece-honeycomb.png?w=480&format=avif;webp;png&as=picture";
import handpieceCarbon from "@/assets/pico-handpiece-carbon.png?w=480&format=avif;webp;png&as=picture";
import { Picture } from "@/components/Picture";
import infoSondy from "@/assets/pico-info-sondy.png.asset.json";
import infoSondy__avif from "@/assets/pico-info-sondy.png.avif.asset.json";
import infoSondy__webp from "@/assets/pico-info-sondy.png.webp.asset.json";
import infoHollywood from "@/assets/pico-info-hollywood.png.asset.json";
import infoHollywood__avif from "@/assets/pico-info-hollywood.png.avif.asset.json";
import infoHollywood__webp from "@/assets/pico-info-hollywood.png.webp.asset.json";
import infoTryby from "@/assets/pico-info-tryby.png.asset.json";
import infoTryby__avif from "@/assets/pico-info-tryby.png.avif.asset.json";
import infoTryby__webp from "@/assets/pico-info-tryby.png.webp.asset.json";
import infoPlamka from "@/assets/pico-info-plamka.png.asset.json";
import infoPlamka__avif from "@/assets/pico-info-plamka.png.avif.asset.json";
import infoPlamka__webp from "@/assets/pico-info-plamka.png.webp.asset.json";
import { PictureCdn } from "@/components/PictureCdn";
import honeycombPattern from "@/assets/pico-honeycomb-pattern.png.asset.json";
import honeycombPattern__avif from "@/assets/pico-honeycomb-pattern.png.avif.asset.json";
import honeycombPattern__webp from "@/assets/pico-honeycomb-pattern.png.webp.asset.json";
import honeycombPattern2 from "@/assets/pico-honeycomb-pattern-2.png.asset.json";
import honeycombPattern2__avif from "@/assets/pico-honeycomb-pattern-2.png.avif.asset.json";
import honeycombPattern2__webp from "@/assets/pico-honeycomb-pattern-2.png.webp.asset.json";
import honeycombPattern3 from "@/assets/pico-honeycomb-pattern-3.png.asset.json";
import honeycombPattern3__avif from "@/assets/pico-honeycomb-pattern-3.png.avif.asset.json";
import honeycombPattern3__webp from "@/assets/pico-honeycomb-pattern-3.png.webp.asset.json";
import infoImpuls from "@/assets/pico-info-impuls.png.asset.json";
import infoImpuls__avif from "@/assets/pico-info-impuls.png.avif.asset.json";
import infoImpuls__webp from "@/assets/pico-info-impuls.png.webp.asset.json";
import {
  recommend,
  FUNCTION_LABELS,
  FUNCTION_GROUPS,
  type PicoFunction,
  type Phototype,
} from "@/lib/pico-recommend";
// exportPicoPdf jest importowany dynamicznie w handlerze "PDF".
import { ImageLightbox, type LightboxImage } from "@/components/ImageLightbox";
import { ocrPatientCardFn } from "@/lib/ocr-patient.functions";
import { parseOcrPatient } from "@/lib/ocr-patient";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

// Konfiguracja toastów po skopiowaniu danych OCR — czas wyświetlania
// (duration), długość animacji wejścia/wyjścia oraz dźwięki w jednym miejscu.
const OCR_TOAST_CONFIG = {
  successDurationMs: 2000,
  errorDurationMs: 6000,
  animationInMs: 260,
  animationOutMs: 220,
  className: "ocr-toast",
  // Ścieżki dźwięków (opcjonalne). Jeśli null — żaden dźwięk nie jest grany.
  successSoundUrl: null as string | null,
  errorSoundUrl: null as string | null,
  // Głośność (0–1) używana, gdy dźwięki są odtwarzane.
  soundVolume: 0.4,
} as const;

// Czy użytkownik prosi o ograniczenie ruchu/efektów (system-level preference).
// SSR-safe: w środowisku bez window zwraca false.
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Odtwarza dźwięk toastu OCR, chyba że użytkownik ma włączone
// prefers-reduced-motion — wtedy jest cicho. Wyciszenie obowiązuje także
// efekty dźwiękowe, nie tylko animacje wizualne.
function playOcrToastSound(url: string | null, enabled: boolean) {
  if (!enabled) return;
  if (!url) return;
  if (prefersReducedMotion()) return;
  if (typeof Audio === "undefined") return;
  try {
    const audio = new Audio(url);
    audio.volume = OCR_TOAST_CONFIG.soundVolume;
    void audio.play().catch(() => {
      /* przeglądarka zablokowała autoplay — ignorujemy */
    });
  } catch {
    /* odtwarzanie dźwięku jest opcjonalne — błędy ignorujemy */
  }
}

const PROBE_IMAGES: LightboxImage[] = [
  {
    src: honeycombPattern.url,
    title: "Honeycomb 755 nm",
    description:
      "Mikrosoczewki + filtr tworzące heksagonalną siatkę mikrowiązek o długości fali 755 nm. Wskazania: melasma, melanina, fotoodmładzanie pigmentacyjne.",
    href: "#probe-honeycomb",
    hrefLabel: "Przejdź do sondy Honeycomb",
  },
  {
    src: honeycombPattern.url,
    title: "Red — fraction. okrągła (1064 / 532 nm)",
    description:
      "Sonda frakcyjna z mikrowiązkami w okrągłej siatce, 1064 / 532 nm. Wskazania: odmładzanie, lekkie przebarwienia, poprawa tekstury skóry.",
    href: "#probe-red",
    hrefLabel: "Przejdź do sondy Red",
  },
  {
    src: honeycombPattern.url,
    title: "Golden — fraction. kwadrat. (1064 nm)",
    description:
      "Sonda frakcyjna z mikrowiązkami w kwadratowej siatce, 1064 nm. Wskazania: głęboka pigmentacja, melasma oporna, blizny pozapalne.",
    href: "#probe-golden",
    hrefLabel: "Przejdź do sondy Golden",
  },
];

interface HandpieceRow {
  fn: string;
  mode: string;
  handpieceName: string;
  handpieceImg: import("@/components/Picture").PictureSource;
  wavelength: string;
  spotSize: string;
  frequency: string;
  energy: string;
  interval: string;
}

const HANDPIECE_ROWS: HandpieceRow[] = [
  {
    fn: "Tatuaż — kolory zimne (czarny, granat, niebieski, fiolet)",
    mode: "Standard",
    handpieceName: "Domyślna (srebrna)",
    handpieceImg: handpieceSilver,
    wavelength: "1064 nm",
    spotSize: "4–10 mm",
    frequency: "2–4",
    energy: "100–900 mJ",
    interval: "30–60",
  },
  {
    fn: "Tatuaż — kolory ciepłe (czerwony, żółty, zielony)",
    mode: "Standard",
    handpieceName: "Domyślna (srebrna)",
    handpieceImg: handpieceSilver,
    wavelength: "532 nm",
    spotSize: "5–10 mm",
    frequency: "2–3",
    energy: "50–600 mJ",
    interval: "45–60",
  },
  {
    fn: "Tatuaż jasny / znamię barwnikowe",
    mode: "Dual Pulse / PTP",
    handpieceName: "Domyślna (srebrna)",
    handpieceImg: handpieceSilver,
    wavelength: "1064 nm",
    spotSize: "3–10 mm",
    frequency: "2–3",
    energy: "600–2000 mJ",
    interval: "30–45",
  },
  {
    fn: "Jasna pigmentacja / piegi nienaczyniowe / pełne odmłodzenie twarzy",
    mode: "Standard",
    handpieceName: "Czerwona rękojeść",
    handpieceImg: handpieceRed,
    wavelength: "1064 / 532 nm",
    spotSize: "Domyślny (siatka kołowa)",
    frequency: "3–7",
    energy: "600+ mJ",
    interval: "30–45",
  },
  {
    fn: "Głęboka / ciemna / oporna pigmentacja + odmłodzenie",
    mode: "Standard",
    handpieceName: "Złota rękojeść",
    handpieceImg: handpieceGold,
    wavelength: "1064 nm",
    spotSize: "Domyślny (siatka kwadratowa)",
    frequency: "3–7",
    energy: "600+ mJ",
    interval: "30–45",
  },
  {
    fn: "Praca porów na dużych powierzchniach / sweeping",
    mode: "Standard",
    handpieceName: "Niebieska rękojeść",
    handpieceImg: handpieceBlue,
    wavelength: "1064 nm",
    spotSize: "Domyślny",
    frequency: "3–6",
    energy: "600+ mJ",
    interval: "30–45",
  },
  {
    fn: "Melasma / rozjaśnianie skóry skoncentrowane na melaninie",
    mode: "Standard",
    handpieceName: "Honeycomb",
    handpieceImg: handpieceHoneycomb,
    wavelength: "755 nm",
    spotSize: "Domyślny",
    frequency: "3–6",
    energy: "600+ mJ",
    interval: "30–45",
  },
  {
    fn: "Peeling węglowy (Hollywood / Black Doll)",
    mode: "Standard",
    handpieceName: "Carbon Peeling",
    handpieceImg: handpieceCarbon,
    wavelength: "1064 nm",
    spotSize: "Domyślny",
    frequency: "2–4",
    energy: "500–1000 mJ",
    interval: "7–14",
  },
];

interface HandpieceSpec {
  id: string;
  name: string;
  handleColor: string;        // klasa Tailwind dla kropki kolorystycznej
  handleColorLabel: string;   // czytelny opis koloru rękojeści
  image: import("@/components/Picture").PictureSource;
  wavelength: string;
  pattern: string;            // typ wiązki / siatki
  mode: string;
  indications: string[];
  energy: string;
  frequency: string;
  spotSize: string;
}

const HANDPIECES: HandpieceSpec[] = [
  {
    id: "silver",
    name: "Domyślna (srebrna)",
    handleColor: "bg-zinc-300",
    handleColorLabel: "Srebrny chrom",
    image: handpieceSilver,
    wavelength: "1064 / 532 nm",
    pattern: "Pełna plamka regulowana 2–10 mm",
    mode: "Standard / Dual Pulse / Multipulse / Long Pulse",
    indications: [
      "Tatuaże — kolory zimne (1064 nm)",
      "Tatuaże — kolory ciepłe (532 nm)",
      "Przebarwienia punktowe / piegi",
      "Grzybica paznokci",
      "Tatuaż jasny / znamię (Dual Pulse)",
    ],
    energy: "100–2000 mJ",
    frequency: "1–5 Hz",
    spotSize: "2–10 mm",
  },
  {
    id: "red",
    name: "Czerwona rękojeść",
    handleColor: "bg-red-600",
    handleColorLabel: "Czerwony",
    image: handpieceRed,
    wavelength: "1064 / 532 nm",
    pattern: "Mikrosoczewki — fraction. siatka okrągła",
    mode: "Standard",
    indications: [
      "Fotoodmładzanie pełnotwarzowe",
      "Lekkie przebarwienia",
      "Piegi nienaczyniowe",
      "Wygładzenie tekstury skóry",
    ],
    energy: "600+ mJ",
    frequency: "3–7 Hz",
    spotSize: "Domyślny (siatka kołowa)",
  },
  {
    id: "gold",
    name: "Złota rękojeść",
    handleColor: "bg-yellow-500",
    handleColorLabel: "Złoty",
    image: handpieceGold,
    wavelength: "1064 nm",
    pattern: "Mikrosoczewki — fraction. siatka kwadratowa",
    mode: "Standard",
    indications: [
      "Głębokie / oporne przebarwienia",
      "Ostuda dermalna",
      "PIH po stanach zapalnych",
    ],
    energy: "600+ mJ",
    frequency: "3–7 Hz",
    spotSize: "Domyślny (siatka kwadratowa)",
  },
  {
    id: "blue",
    name: "Niebieska rękojeść",
    handleColor: "bg-blue-600",
    handleColorLabel: "Niebieski",
    image: handpieceBlue,
    wavelength: "1064 nm",
    pattern: "Rozproszona pojedyncza plamka",
    mode: "Standard / Long Pulse",
    indications: [
      "Duże powierzchnie — sweeping",
      "Rozszerzone pory",
      "Ujednolicenie tonu",
      "Łagodne odświeżenie skóry",
    ],
    energy: "600+ mJ",
    frequency: "3–6 Hz",
    spotSize: "Domyślny (rozproszony)",
  },
  {
    id: "honeycomb",
    name: "Honeycomb",
    handleColor: "bg-zinc-900",
    handleColorLabel: "Czarny mat",
    image: handpieceHoneycomb,
    wavelength: "755 nm",
    pattern: "Heksagonalna siatka mikrosoczewek + filtr",
    mode: "Standard",
    indications: [
      "Melasma / ostuda",
      "Rozjaśnianie skóry",
      "Przebarwienia melaninowe",
      "Skóra z fototypem III–V",
    ],
    energy: "600+ mJ",
    frequency: "3–6 Hz",
    spotSize: "Domyślny (honeycomb)",
  },
  {
    id: "carbon",
    name: "Carbon Peeling",
    handleColor: "bg-amber-950",
    handleColorLabel: "Czarny",
    image: handpieceCarbon,
    wavelength: "1064 nm",
    pattern: "Pełna plamka (z lotionem węglowym)",
    mode: "Standard",
    indications: [
      "Hollywood / Black Doll Peel",
      "Powierzchowne oczyszczenie",
      "Zwężenie porów",
      "Rozświetlenie skóry",
    ],
    energy: "500–1000 mJ",
    frequency: "2–4 Hz",
    spotSize: "Domyślny",
  },
];

// Tabela tylko dla głowicy domyślnej (srebrnej) — wg fabrycznego manuala EL950
const STANDARD_ROWS: Omit<HandpieceRow, "handpieceImg" | "handpieceName">[] = [
  {
    fn: "Tatuaż (czarny, fioletowy, niebieski, błękitny)",
    mode: "Standard",
    wavelength: "1064 nm",
    spotSize: "4–10 mm",
    frequency: "2–4",
    energy: "100–900 mJ",
    interval: "30–60",
  },
  {
    fn: "Tatuaż (czerwony, pomarańczowy, żółty, zielony)",
    mode: "Standard",
    wavelength: "532 nm",
    spotSize: "5–10 mm",
    frequency: "2–3",
    energy: "50–600 mJ",
    interval: "45–60",
  },
  {
    fn: "Lekki tatuaż / znamię",
    mode: "Puls Podwójny / Wielopulsowy",
    wavelength: "1064 nm",
    spotSize: "3–10 mm",
    frequency: "2–3",
    energy: "600–2000 mJ",
    interval: "30–45",
  },
  {
    fn: "Plamka / pieprzyk",
    mode: "Standard",
    wavelength: "1064 nm lub 532 nm",
    spotSize: "2–5 mm",
    frequency: "1–2",
    energy: "100–300 mJ",
    interval: "30–45",
  },
  {
    fn: "Leczenie grzybicy paznokci",
    mode: "Standard",
    wavelength: "1064 nm",
    spotSize: "4–7 mm",
    frequency: "3–5",
    energy: "600–900 mJ",
    interval: "30–45",
  },
  {
    fn: "Rozszerzone pory / Czarny trzon włosa",
    mode: "Długi Puls",
    wavelength: "1064 nm",
    spotSize: "10 mm",
    frequency: "0,5–1",
    energy: "12+ J/cm²",
    interval: "30",
  },
];

export const Route = createFileRoute("/pico")({
 head: () => ({
    meta: [
      { title: "Pico EL950 — Podpowiedzi | Bujok Medical" },
      {
        name: "description",
        content:
          "Dobór parametrów lasera pikosekundowego Winkonlaser EL950 (1064 / 755 / 532 nm) wg wskazania i fototypu skóry.",
      },
      { property: "og:title", content: "Pico EL950 — Podpowiedzi | Bujok Medical" },
      {
        property: "og:description",
        content: "Tryby Standard / Dual Pulse / Multipulse / Long Pulse, sondy i rekomendowane energie.",
      },
      { property: "og:url", content: "https://myskincode.dev/pico" },
      { property: "og:type", content: "product" },
    ],
    links: [
      { rel: "canonical", href: "https://myskincode.dev/pico" },
      { rel: "preload", as: "image", href: picoHeroAsset__avif.url, type: "image/avif", fetchPriority: "high" },
    ],
    scripts: [{

      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Pico EL950",
        category: "Picosecond aesthetic laser",
        description:
          "Laser pikosekundowy Winkonlaser EL950 (1064 / 755 / 532 nm) — usuwanie tatuaży, przebarwień, fotoodmładzanie.",
        brand: { "@type": "Brand", name: "Winkonlaser" },
        manufacturer: { "@type": "Organization", name: "Winkonlaser" },
        url: "https://myskincode.dev/pico",
      }),
    }],
  }),
  component: PicoPage,
});


const PHOTOTYPES: { value: Phototype; label: string; hint: string }[] = [
  { value: "I", label: "I", hint: "bardzo jasna, zawsze się pali" },
  { value: "II", label: "II", hint: "jasna, zwykle się pali" },
  { value: "III", label: "III", hint: "jasnobrązowa, czasem się pali" },
  { value: "IV", label: "IV", hint: "oliwkowa, rzadko się pali" },
  { value: "V", label: "V", hint: "brązowa, bardzo rzadko się pali" },
  { value: "VI", label: "VI", hint: "ciemnobrązowa / czarna" },
];



// Walidacja pól pacjenta. Oba pola są opcjonalne — pusta wartość jest OK.
// Jeśli pole zostało wypełnione, sprawdzamy długość i dozwolone znaki.
// Zwracamy gotowy komunikat (po polsku) z przykładem poprawnej wartości,
// albo null gdy wszystko gra.

// Imię i nazwisko: litery (w tym polskie znaki), spacja, myślnik, apostrof,
// kropka (np. "M. Kowalska"). Min. 2 znaki, max 100.
export const PATIENT_NAME_RE = /^[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż][A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż '\-.]*$/;
export function validatePatientName(raw: string): string | null {
  const v = raw.trim();
  if (v.length === 0) return null;
  if (v.length < 2) {
    return 'Imię i nazwisko musi mieć co najmniej 2 znaki (np. „Anna Kowalska”).';
  }
  if (v.length > 100) {
    return 'Imię i nazwisko może mieć maksymalnie 100 znaków.';
  }
  if (!PATIENT_NAME_RE.test(v)) {
    return 'Dozwolone są tylko litery (w tym polskie), spacja, myślnik, apostrof i kropka — np. „Anna Kowalska” lub „M. Kowalska-Nowak”.';
  }
  return null;
}

// Nr pacjenta: identyfikator kartoteki — wielkie i małe litery, cyfry,
// myślnik, podkreślnik, ukośnik. Min. 2 znaki, max 40 (np. "P-00123").
export const PATIENT_ID_RE = /^[A-Za-z0-9_/-]+$/;
export function validatePatientId(raw: string): string | null {
  const v = raw.trim();
  if (v.length === 0) return null;
  if (v.length < 2) {
    return 'Nr pacjenta musi mieć co najmniej 2 znaki (np. „P-00123”).';
  }
  if (v.length > 40) {
    return 'Nr pacjenta może mieć maksymalnie 40 znaków.';
  }
  if (!PATIENT_ID_RE.test(v)) {
    return 'Dozwolone są tylko litery, cyfry oraz znaki „-”, „_” i „/” — np. „P-00123” albo „2025/045”.';
  }
  return null;
}



function PicoPage() {
  const { isAuthenticated } = useAuth();
  const [fn, setFn] = useState<PicoFunction>("tattoo-dark");
  const [tiltRows, setTiltRows] = useState<number>(14);
  const tiltStandardStyle = { transform: "rotate(270deg)" } as const;
  const tiltRowsStyle = { transform: `rotate(${tiltRows + 270}deg)` } as const;
  const [phototype, setPhototype] = useState<Phototype>("III");
  const [patientName, setPatientName] = useState("");
  const [patientId, setPatientId] = useState("");
  const [ocrLoading, setOcrLoading] = useState(false);
  const [ocrInfo, setOcrInfo] = useState<string | null>(null);
  const ocrInputRef = useRef<HTMLInputElement>(null);
  // Podgląd wyniku OCR PRZED wypełnieniem pól. Użytkownik może poprawić
  // każdą wartość ręcznie, a dopiero zatwierdzenie wpisze ją do formularza.
  const [ocrPreview, setOcrPreview] = useState<{
    name: string;
    patientId: string;
    rawName: string;
    rawPatientId: string;
    nameError: string | null;
    patientIdError: string | null;
    imageDataUrl: string;
  } | null>(null);
  const [ocrShowRaw, setOcrShowRaw] = useState(true);

  // Niezależne przełączniki dźwięków OCR (success/error), trzymane w localStorage.
  // Domyślnie wyłączone — użytkownik świadomie je włącza.
  const OCR_SOUND_STORAGE_KEY = "ocr-toast-sounds";
  const [ocrSoundSuccess, setOcrSoundSuccess] = useState(false);
  const [ocrSoundError, setOcrSoundError] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(OCR_SOUND_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { success?: boolean; error?: boolean };
      if (typeof parsed.success === "boolean") setOcrSoundSuccess(parsed.success);
      if (typeof parsed.error === "boolean") setOcrSoundError(parsed.error);
    } catch {
      /* ignoruj nieprawidłowe dane */
    }
  }, []);
  const updateOcrSoundPref = (next: { success?: boolean; error?: boolean }) => {
    const success = next.success ?? ocrSoundSuccess;
    const error = next.error ?? ocrSoundError;
    if (next.success !== undefined) setOcrSoundSuccess(next.success);
    if (next.error !== undefined) setOcrSoundError(next.error);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(
          OCR_SOUND_STORAGE_KEY,
          JSON.stringify({ success, error }),
        );
      } catch {
        /* localStorage może być niedostępny — ignorujemy */
      }
    }
  };

  // Niezależny przełącznik animacji toastu OCR. Domyślnie włączone (true).
  // Wyłączenie tutaj nadpisuje animację niezależnie od prefers-reduced-motion.
  const OCR_ANIM_STORAGE_KEY = "ocr-toast-animations";
  const [ocrAnimEnabled, setOcrAnimEnabled] = useState(true);
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem(OCR_ANIM_STORAGE_KEY);
      if (raw === null) return;
      setOcrAnimEnabled(raw === "true");
    } catch {
      /* ignoruj */
    }
  }, []);
  const updateOcrAnimPref = (enabled: boolean) => {
    setOcrAnimEnabled(enabled);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(OCR_ANIM_STORAGE_KEY, String(enabled));
      } catch {
        /* ignoruj */
      }
    }
  };

  // Domyślne wartości ustawień toastu OCR (zgodne z początkowym stanem useState powyżej).
  const OCR_TOAST_DEFAULTS = { soundSuccess: false, soundError: false, animEnabled: true } as const;
  const [ocrResetDialogOpen, setOcrResetDialogOpen] = useState(false);
  const ocrResetConfirmRef = useRef<HTMLButtonElement>(null);
  const resetOcrToastPrefs = () => {
    setOcrSoundSuccess(OCR_TOAST_DEFAULTS.soundSuccess);
    setOcrSoundError(OCR_TOAST_DEFAULTS.soundError);
    setOcrAnimEnabled(OCR_TOAST_DEFAULTS.animEnabled);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(OCR_SOUND_STORAGE_KEY);
        window.localStorage.removeItem(OCR_ANIM_STORAGE_KEY);
      } catch {
        /* ignoruj */
      }
    }
  };

  const handleOcrFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      toast.error("Nieobsługiwany format", { description: "Wybierz plik graficzny (JPG, PNG, WEBP, HEIC)." });
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      toast.error("Plik za duży", { description: `Maksymalnie 8 MB (otrzymano ${(file.size / 1024 / 1024).toFixed(1)} MB).` });
      return;
    }
    setOcrLoading(true);
    setOcrInfo(null);
    setOcrPreview(null);
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ""));
        reader.onerror = () => reject(new Error("Nie udało się odczytać pliku."));
        reader.readAsDataURL(file);
      });
      const raw = await ocrPatientCardFn({ data: { imageDataUrl: dataUrl } });
      const parsed = parseOcrPatient(raw);
      if (!parsed.name && !parsed.patientId) {
        setOcrInfo("Nie udało się rozpoznać pól pacjenta na obrazie. Spróbuj wyraźniejszego ujęcia.");
        toast.warning("Brak rozpoznanych pól", { description: "OCR nie znalazł imienia/nazwiska ani nr pacjenta." });
        return;
      }
      // NIE wypełniamy jeszcze pól — tylko otwieramy podgląd do weryfikacji.
      setOcrPreview({
        name: parsed.name,
        patientId: parsed.patientId,
        rawName: typeof raw?.name === "string" ? raw.name : "",
        rawPatientId: typeof raw?.patientId === "string" ? raw.patientId : "",
        nameError: parsed.nameError,
        patientIdError: parsed.patientIdError,
        imageDataUrl: dataUrl,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Nieznany błąd OCR";
      setOcrInfo(msg);
      toast.error("Import z obrazu nieudany", { description: msg });
    } finally {
      setOcrLoading(false);
    }
  };

  // Walidacja pól w samym podglądzie OCR (na bieżąco, po każdej korekcie).
  const ocrPreviewNameError = useMemo(
    () => (ocrPreview ? validatePatientName(ocrPreview.name) : null),
    [ocrPreview],
  );
  const ocrPreviewIdError = useMemo(
    () => (ocrPreview ? validatePatientId(ocrPreview.patientId) : null),
    [ocrPreview],
  );

  const applyOcrPreview = () => {
    if (!ocrPreview) return;
    setPatientName(ocrPreview.name);
    setPatientId(ocrPreview.patientId);
    const detected: string[] = [];
    if (ocrPreview.name) detected.push("imię i nazwisko");
    if (ocrPreview.patientId) detected.push("nr pacjenta");
    const warnings = [ocrPreviewNameError, ocrPreviewIdError].filter(Boolean).length;
    setOcrInfo(
      detected.length === 0
        ? "Pola wyczyszczone."
        : `Wypełniono: ${detected.join(", ")}${warnings > 0 ? " — sprawdź podświetlone pola." : "."}`,
    );
    toast.success("Zatwierdzono wynik OCR", {
      description: detected.length > 0 ? `Wypełniono: ${detected.join(", ")}.` : "Pola wyczyszczone.",
    });
    setOcrPreview(null);
  };

  const discardOcrPreview = () => {
    setOcrPreview(null);
    setOcrInfo("Wynik OCR odrzucony.");
  };

  const copyOcrTextToClipboard = async (text: string) => {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    if (!ok) throw new Error("execCommand copy failed");
  };

  const copyOcrPreview = async () => {
    if (!ocrPreview) return;
    const lines: string[] = [];
    if (ocrPreview.name) lines.push(`Imię i nazwisko: ${ocrPreview.name}`);
    if (ocrPreview.patientId) lines.push(`Nr pacjenta: ${ocrPreview.patientId}`);
    const text = lines.join("\n");
    if (!text) {
      toast.error("Brak danych do skopiowania.");
      return;
    }
    try {
      await copyOcrTextToClipboard(text);
      setOcrInfo("Skopiowano dane OCR do schowka.");
      playOcrToastSound(OCR_TOAST_CONFIG.successSoundUrl, ocrSoundSuccess);
      toast.success("Skopiowano do schowka", {
        description: text,
        duration: OCR_TOAST_CONFIG.successDurationMs,
        className: OCR_TOAST_CONFIG.className,
        style: {
          "--ocr-toast-in": ocrAnimEnabled ? `${OCR_TOAST_CONFIG.animationInMs}ms` : "0ms",
          "--ocr-toast-out": ocrAnimEnabled ? `${OCR_TOAST_CONFIG.animationOutMs}ms` : "0ms",
        } as React.CSSProperties,
      });
    } catch {
      setOcrInfo("Nie udało się skopiować danych OCR do schowka.");
      playOcrToastSound(OCR_TOAST_CONFIG.errorSoundUrl, ocrSoundError);
      toast.error("Nie udało się skopiować do schowka", {
        description: "Sprawdź uprawnienia przeglądarki i spróbuj ponownie.",
        duration: OCR_TOAST_CONFIG.errorDurationMs,
        className: OCR_TOAST_CONFIG.className,
        style: {
          "--ocr-toast-in": ocrAnimEnabled ? `${OCR_TOAST_CONFIG.animationInMs}ms` : "0ms",
          "--ocr-toast-out": ocrAnimEnabled ? `${OCR_TOAST_CONFIG.animationOutMs}ms` : "0ms",
        } as React.CSSProperties,
        action: {
          label: "Spróbuj ponownie",
          onClick: () => {
            void copyOcrPreview();
          },
        },
      });
    }
  };

  // Walidacja pól pacjenta — oba opcjonalne, ale jeśli wypełnione,
  // muszą trzymać się formatu (długość + dozwolone znaki). Komunikaty
  // są stałe i podają zarówno przyczynę, jak i poprawny przykład.
  const patientNameError = useMemo(
    () => validatePatientName(patientName),
    [patientName],
  );
  const patientIdError = useMemo(
    () => validatePatientId(patientId),
    [patientId],
  );
  const hasFormErrors = Boolean(patientNameError || patientIdError);
  const resultRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState<"png" | "svg" | null>(null);
  const [pngScale, setPngScale] = useState<1 | 2 | 3 | 4>(2);
  const [pngTransparent, setPngTransparent] = useState(false);
  const [preview, setPreview] = useState<{ url: string; w: number; h: number } | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  const [probeLightboxIdx, setProbeLightboxIdx] = useState<number | null>(null);





  const renderPng = async () => {
    if (!resultRef.current) return null;
    const el = resultRef.current;
    const originalBg = el.style.background;
    if (pngTransparent) el.style.background = "transparent";
    try {
      return await htmlToImage.toPng(el, {
        pixelRatio: pngScale,
        cacheBust: true,
        backgroundColor: pngTransparent ? undefined : "#0a0a0a",
        filter,
      });
    } finally {
      el.style.background = originalBg;
    }
  };

  const openPreview = async () => {
    if (!resultRef.current) return;
    setPreviewLoading(true);
    try {
      const url = await renderPng();
      if (!url) return;
      const rect = resultRef.current.getBoundingClientRect();
      setPreview({
        url,
        w: Math.round(rect.width * pngScale),
        h: Math.round(rect.height * pngScale),
      });
    } finally {
      setPreviewLoading(false);
    }
  };

  const safeName = (ext: string) =>
    `EL950-${fn}-fototyp-${phototype}.${ext}`;

  const filter = (node: HTMLElement) =>
    !(node instanceof HTMLElement && node.dataset?.exportExclude === "true");

  const triggerDownload = (dataUrl: string, filename: string) => {
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    a.click();
  };

  const exportPng = async () => {
    setExporting("png");
    try {
      const url = await renderPng();
      if (url) triggerDownload(url, safeName("png"));
    } finally {
      setExporting(null);
    }
  };

  const exportSvg = async () => {
    if (!resultRef.current) return;
    setExporting("svg");
    try {
      const dataUrl = await htmlToImage.toSvg(resultRef.current, {
        cacheBust: true,
        backgroundColor: "#0a0a0a",
        filter,
      });
      triggerDownload(dataUrl, safeName("svg"));
    } finally {
      setExporting(null);
    }
  };

  const result = useMemo(() => recommend(fn, phototype), [fn, phototype]);


  return (
    <div className="min-h-screen">




    <main className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 sm:py-12 sm:pb-12">

      <Link to="/" className="text-xs text-muted-foreground hover:text-primary">
        ← Wszystkie urządzenia
      </Link>

      {/* HERO */}
      <section className="mt-5 grid gap-6 sm:mt-6 sm:gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black gold-border sm:aspect-auto">
          <PictureCdn
            fallback={picoHeroAsset}
            avif={picoHeroAsset__avif}
            webp={picoHeroAsset__webp}
            alt="Laser pikosekundowy EL950"
            className="h-full w-full object-cover"
            loading="eager"
            fetchPriority="high"
          />
          <PictureCdn
            fallback={logoAsset}
            avif={logoAsset__avif}
            webp={logoAsset__webp}
            alt=""
            className="absolute right-4 top-4 h-10 w-10 opacity-90 sm:right-5 sm:top-5 sm:h-12 sm:w-12"
          />
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
            Laser pikosekundowy
          </span>
          <h1 className="mt-3 text-4xl font-light gold-gradient sm:mt-4 sm:text-5xl md:text-6xl">EL950 — Laser pikosekundowy</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            Picolaser Winkonlaser EL950 — trzy długości fal (1064 / 755 / 532 nm) w impulsach
            pikosekundowych. Usuwanie tatuaży i przebarwień z mechanizmem fotomechanicznym,
            fotoodmładzanie z sondami fractional oraz tryb Long Pulse do redukcji włosa meszkowego
            i pracy z porami.
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-2 text-sm sm:mt-6 sm:grid-cols-4 sm:gap-4">
            <Spec label="Fale" value="1064 / 755 / 532" />
            <Spec label="Tryby" value="4 (Std/Dual/Multi/LP)" />
            <Spec label="Plamka" value="2–10 mm" />
            <Spec label="Sondy" value="6 wymiennych" />
          </dl>
        </div>
      </section>

      {/* MATERIAŁY REFERENCYJNE — pod zdjęciem urządzenia */}
      <section className="mt-16 sm:mt-20">
        <span className="text-[11px] font-medium uppercase leading-none tracking-[0.4em] text-primary">Materiały producenta</span>
        <h2 className="mt-3 text-[22px] font-light leading-[1.25] tracking-tight">Karty informacyjne</h2>
        <p className="mt-3 max-w-prose text-[14px] leading-[1.6] text-muted-foreground">
          Oryginalne materiały producenta — sondy, tryby impulsu i regulacja plamki.
        </p>
        <div className="mt-6 flex flex-col gap-6">
          {[
            { fb: infoSondy, avif: infoSondy__avif, webp: infoSondy__webp, alt: "Sondy lecznicze EL950", caption: "Sondy lecznicze" },
            { fb: infoHollywood, avif: infoHollywood__avif, webp: infoHollywood__webp, alt: "Hollywoodzki laser — peeling węglowy 1320 nm", caption: "Hollywoodzki laser — peeling węglowy 1320 nm" },
            { fb: infoTryby, avif: infoTryby__avif, webp: infoTryby__webp, alt: "Tryby impulsu lasera pikosekundowego", caption: "Tryby impulsu" },
            { fb: infoPlamka, avif: infoPlamka__avif, webp: infoPlamka__webp, alt: "Regulacja plamki 2–10 mm", caption: "Regulowana plamka 2–10 mm" },
            { fb: infoImpuls, avif: infoImpuls__avif, webp: infoImpuls__webp, alt: "Charakterystyka impulsu 450ps / 750ps / 5ns", caption: "Charakterystyka impulsu" },
          ].map((it) => (
            <figure key={it.fb.url} className="overflow-hidden rounded-xl border border-border bg-card p-3">
              <PictureCdn fallback={it.fb} avif={it.avif} webp={it.webp} alt={it.alt} className="block h-auto w-full rounded-md" />
              <figcaption className="mt-3 text-center text-[13px] font-medium leading-[1.5] text-muted-foreground">{it.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>


      {/* SONDY */}
      <section className="mt-12 sm:mt-16">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">Sondy</span>
        <h2 className="mt-3 text-2xl font-light sm:text-3xl">Dostępne głowice zabiegowe</h2>
        <div className="mt-5 grid gap-3 sm:mt-6 sm:grid-cols-2 lg:grid-cols-3">
          <Probe color="bg-zinc-300" name="Domyślna (srebrna)" wavelength="1064 / 532 nm" desc="Plamka 2–10 mm, regulowana. Tatuaże, przebarwienia punktowe, grzybica." />
          <Probe id="probe-honeycomb" color="bg-zinc-900" name="Honeycomb" wavelength="755 nm" desc="Mikrosoczewki + filtr — heksagonalna siatka. Melasma, melanina." image={honeycombPattern} imageAvif={honeycombPattern__avif} imageWebp={honeycombPattern__webp} leftImage={honeycombPattern3} leftImageAvif={honeycombPattern3__avif} leftImageWebp={honeycombPattern3__webp} onOpenImage={() => setProbeLightboxIdx(0)} />
          <Probe color="bg-amber-950" name="Carbon Peeling" wavelength="1064 nm" desc="Hollywood / Black Doll Peel z lotionem węglowym." />
          <Probe id="probe-red" color="bg-red-600" name="Red — fraction. okrągła" wavelength="1064 / 532 nm" desc="Mikrowiązki w okrągłej siatce. Odmładzanie, lekkie przebarwienia." image={honeycombPattern} imageAvif={honeycombPattern__avif} imageWebp={honeycombPattern__webp} leftImage={honeycombPattern3} leftImageAvif={honeycombPattern3__avif} leftImageWebp={honeycombPattern3__webp} onOpenImage={() => setProbeLightboxIdx(1)} />
          <Probe id="probe-golden" color="bg-yellow-500" name="Golden — fraction. kwadrat." wavelength="1064 nm" desc="Mikrowiązki w kwadratowej siatce. Głęboka pigmentacja." image={honeycombPattern} imageAvif={honeycombPattern__avif} imageWebp={honeycombPattern__webp} leftImage={honeycombPattern3} leftImageAvif={honeycombPattern3__avif} leftImageWebp={honeycombPattern3__webp} onOpenImage={() => setProbeLightboxIdx(2)} />

          <Probe color="bg-blue-600" name="Blue — diffused" wavelength="1064 nm" desc="Pojedyncza rozproszona plamka. Duża powierzchnia, sweeping." />
        </div>
      </section>

      {/* WYBÓR GŁOWICY — interaktywny ekran */}
      <HandpieceSelector />



      {/* TABELA — GŁOWICA DOMYŚLNA (srebrna) */}
      <section className="mt-12 sm:mt-16">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
          Głowica domyślna
        </span>
        <h2 className="mt-3 text-2xl font-light sm:text-3xl">
          Podpowiedzi dla głowicy srebrnej (Standard / Długi Puls)
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          Tabela referencyjna fabryczna EL950 dla domyślnej głowicy z regulowaną
          plamką 2–10 mm.
        </p>





        {/* Desktop */}
        <div className="mt-6 hidden overflow-hidden rounded-2xl gold-border md:block">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/15 text-left text-[11px] uppercase tracking-[0.15em] text-primary">
                <th className="px-4 py-3 font-medium">Funkcja</th>
                <th className="px-4 py-3 font-medium">Tryb</th>
                <th className="px-4 py-3 font-medium">Głowica / długość fali</th>
                <th className="px-4 py-3 font-medium">Rozmiar plamki</th>
                <th className="px-4 py-3 font-medium">Hz</th>
                <th className="px-4 py-3 font-medium">Energia</th>
                <th className="px-4 py-3 font-medium">Interwał (dni)</th>
              </tr>
            </thead>
            <tbody>
              {STANDARD_ROWS.map((r, i) => (
                <tr
                  key={i}
                  className="border-t border-border/60 align-middle even:bg-card/40"
                >
                  <td className="px-4 py-4 text-foreground">{r.fn}</td>
                  <td className="px-4 py-4 text-muted-foreground">{r.mode}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col items-center gap-1">
                      <div style={tiltStandardStyle} className="transition-transform">
                        <Picture
                          source={handpieceSilver}
                          alt="Domyślna głowica EL950"
                          className="h-12 w-auto object-contain"
                          sizes="48px"
                        />
                      </div>
                      <div className="text-[11px] text-primary">{r.wavelength}</div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground">{r.spotSize}</td>
                  <td className="px-4 py-4 font-medium text-foreground">{r.frequency}</td>
                  <td className="px-4 py-4 font-medium text-foreground">{r.energy}</td>
                  <td className="px-4 py-4 text-muted-foreground">{r.interval}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile */}
        <div className="mt-6 grid gap-3 md:hidden">
          {STANDARD_ROWS.map((r, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/60 bg-card/40 p-4"
            >
              <div className="flex items-center gap-3">
                <div style={tiltStandardStyle} className="shrink-0 transition-transform">
                  <Picture
                    source={handpieceSilver}
                    alt="Domyślna głowica EL950"
                    className="h-10 w-auto object-contain"
                    sizes="40px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-foreground">
                    Głowica domyślna
                  </div>
                  <div className="text-[11px] text-primary">{r.wavelength}</div>
                </div>
              </div>
              <div className="mt-3 text-sm text-foreground">{r.fn}</div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <dt className="text-muted-foreground">Tryb</dt>
                  <dd className="text-foreground">{r.mode}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Plamka</dt>
                  <dd className="text-foreground">{r.spotSize}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Częstotliwość</dt>
                  <dd className="text-foreground">{r.frequency} Hz</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Energia</dt>
                  <dd className="text-foreground">{r.energy}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Interwał</dt>
                  <dd className="text-foreground">{r.interval} dni</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* TABELA GŁOWIC */}
      <section className="mt-12 sm:mt-16">
        <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
          Podpowiedzi
        </span>
        <h2 className="mt-3 text-2xl font-light sm:text-3xl">
          Dobór głowicy i ustawień wg wskazania
        </h2>
        <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
          Skrócona tabela referencyjna EL950 — funkcja, tryb, rekomendowana głowica
          z długością fali, plamka, częstotliwość, energia i odstęp między sesjami.
        </p>

        



        {/* Desktop / tablet table */}
        <div className="mt-6 hidden overflow-hidden rounded-2xl gold-border md:block">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-primary/15 text-left text-[11px] uppercase tracking-[0.15em] text-primary">
                <th className="px-4 py-3 font-medium">Funkcja</th>
                <th className="px-4 py-3 font-medium">Tryb</th>
                <th className="px-4 py-3 font-medium">Głowica</th>
                <th className="px-4 py-3 font-medium">Rozmiar plamki</th>
                <th className="px-4 py-3 font-medium">Hz</th>
                <th className="px-4 py-3 font-medium">Energia</th>
                <th className="px-4 py-3 font-medium">Interwał (dni)</th>
              </tr>
            </thead>
            <tbody>
              {HANDPIECE_ROWS.map((r, i) => (
                <tr
                  key={i}
                  className="border-t border-border/60 align-middle even:bg-card/40"
                >
                  <td className="px-4 py-4 text-foreground">{r.fn}</td>
                  <td className="px-4 py-4 text-muted-foreground">{r.mode}</td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col items-center gap-0">
                      <div className="text-xs font-medium text-foreground">
                        {r.handpieceName}
                      </div>
                      <div style={{ transform: "rotate(270deg)" }}>
                        <Picture
                          source={r.handpieceImg}
                          alt={r.handpieceName}
                          className="h-[6.125rem] w-auto object-contain"
                          sizes="98px"
                        />
                      </div>
                      <div className="text-[11px] text-primary">{r.wavelength}</div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-muted-foreground">{r.spotSize}</td>
                  <td className="px-4 py-4 font-medium text-foreground">{r.frequency}</td>
                  <td className="px-4 py-4 font-medium text-foreground">{r.energy}</td>
                  <td className="px-4 py-4 text-muted-foreground">{r.interval}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-6 grid gap-3 md:hidden">
          {HANDPIECE_ROWS.map((r, i) => (
            <div
              key={i}
              className="rounded-xl border border-border/60 bg-card/40 p-4"
            >
              <div className="flex items-center gap-3">
                <div style={tiltRowsStyle} className="shrink-0 transition-transform">
                  <Picture
                    source={r.handpieceImg}
                    alt={r.handpieceName}
                    className="h-12 w-auto object-contain"
                    sizes="48px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-foreground">
                    {r.handpieceName}
                  </div>
                  <div className="text-[11px] text-primary">{r.wavelength}</div>
                </div>
              </div>
              <div className="mt-3 text-sm text-foreground">{r.fn}</div>
              <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div>
                  <dt className="text-muted-foreground">Tryb</dt>
                  <dd className="text-foreground">{r.mode}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Plamka</dt>
                  <dd className="text-foreground">{r.spotSize}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Częstotliwość</dt>
                  <dd className="text-foreground">{r.frequency} Hz</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Energia</dt>
                  <dd className="text-foreground">{r.energy}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Interwał</dt>
                  <dd className="text-foreground">{r.interval} dni</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </section>

      {/* PARAMETRY */}

      <section className="mt-12 sm:mt-20">
        <div className="mb-8 text-center sm:mb-10">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
            Podpowiedzi
          </span>
          <h2 className="mt-3 text-2xl font-light sm:text-4xl">Dobierz parametry zabiegu</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Wybierz wskazanie i fototyp skóry. Sugerowane ustawienia EL950 pojawią się obok.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* FORM */}
          <div className="space-y-6 rounded-2xl bg-card p-5 gold-border sm:space-y-8 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-muted/30 p-3">
              <div className="min-w-0">
                <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Import z obrazu
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  Zrób zdjęcie etykiety karty lub wybierz plik — OCR uzupełni imię, nazwisko i nr pacjenta.
                </p>
                {ocrInfo && (
                  <p className="mt-1 text-xs text-foreground" role="status" aria-live="polite">
                    {ocrInfo}
                  </p>
                )}
              </div>
              <div className="flex shrink-0 gap-2">
                {isAuthenticated ? (
                  <>
                    <button
                      type="button"
                      onClick={() => ocrInputRef.current?.click()}
                      disabled={ocrLoading}
                      className="inline-flex min-h-10 items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-xs font-medium text-primary hover:bg-primary/15 disabled:opacity-60"
                    >
                      {ocrLoading ? "Rozpoznawanie…" : "📷 Importuj z obrazu"}
                    </button>
                    <input
                      ref={ocrInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/heic,image/heif"
                      capture="environment"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        e.target.value = "";
                        if (f) void handleOcrFile(f);
                      }}
                    />
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="inline-flex min-h-10 items-center gap-2 rounded-md border border-border bg-muted px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted/80"
                    title="Zaloguj się, aby korzystać z OCR"
                  >
                    🔒 Zaloguj się, by importować z obrazu
                  </Link>
                )}
              </div>
            </div>

            {ocrPreview && (
              <div
                role="dialog"
                aria-label="Podgląd wyników OCR"
                className="rounded-lg border border-primary/40 bg-primary/5 p-4"
              >
                <div className="flex flex-wrap items-start gap-4">
                  <img
                    src={ocrPreview.imageDataUrl}
                    alt="Podgląd zaimportowanego obrazu"
                    loading="lazy"
                    className="h-24 w-24 shrink-0 rounded-md border border-border object-cover" decoding="async"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-medium uppercase tracking-wide text-primary">
                        Podgląd wyniku OCR
                      </div>
                      <button
                        type="button"
                        onClick={() => setOcrShowRaw((v) => !v)}
                        aria-pressed={ocrShowRaw}
                        className="inline-flex min-h-8 items-center rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium hover:bg-muted"
                      >
                        {ocrShowRaw ? "Ukryj porównanie" : "Pokaż porównanie"}
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Sprawdź i ewentualnie popraw wykryte dane przed wypełnieniem pól.
                    </p>
                  </div>
                </div>

                {ocrShowRaw && (
                  <div
                    aria-label="Porównanie: surowy tekst OCR i wersja po sanityzacji"
                    className="mt-4 grid gap-3 sm:grid-cols-2"
                  >
                    {(
                      [
                        {
                          key: "name",
                          label: "Imię i nazwisko",
                          raw: ocrPreview.rawName,
                          clean: ocrPreview.name,
                          error: ocrPreviewNameError,
                        },
                        {
                          key: "patientId",
                          label: "Nr pacjenta",
                          raw: ocrPreview.rawPatientId,
                          clean: ocrPreview.patientId,
                          error: ocrPreviewIdError,
                          mono: true,
                        },
                      ] as const
                    ).map((row) => {
                      const changed = row.raw.trim() !== row.clean;
                      return (
                        <div
                          key={row.key}
                          className="rounded-md border border-border bg-background p-3"
                        >
                          <div className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                            {row.label}
                          </div>
                          <dl className="mt-2 grid grid-cols-[5.5rem_1fr] gap-x-2 gap-y-1 text-xs">
                            <dt className="text-muted-foreground">Surowy OCR</dt>
                            <dd
                              className={`break-all ${"mono" in row && row.mono ? "font-mono" : ""}`}
                            >
                              {row.raw ? (
                                <span className="whitespace-pre-wrap">{row.raw}</span>
                              ) : (
                                <span className="italic text-muted-foreground">— brak —</span>
                              )}
                            </dd>
                            <dt className="text-muted-foreground">Po sanityzacji</dt>
                            <dd
                              className={`break-all ${"mono" in row && row.mono ? "font-mono" : ""} ${
                                changed ? "font-medium text-primary" : ""
                              }`}
                            >
                              {row.clean ? (
                                row.clean
                              ) : (
                                <span className="italic text-muted-foreground">— brak —</span>
                              )}
                            </dd>
                            <dt className="text-muted-foreground">Walidacja</dt>
                            <dd
                              className={
                                row.error ? "text-destructive" : "text-emerald-600 dark:text-emerald-400"
                              }
                            >
                              {row.error ?? "OK"}
                            </dd>
                          </dl>
                          {changed && !row.error && (
                            <p className="mt-2 text-[10px] uppercase tracking-wide text-primary">
                              Wartość poprawiona automatycznie
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}


                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      Imię i nazwisko
                    </span>
                    <input
                      type="text"
                      value={ocrPreview.name}
                      onChange={(e) =>
                        setOcrPreview((p) =>
                          p ? { ...p, name: e.target.value.slice(0, 100) } : p,
                        )
                      }
                      maxLength={100}
                      placeholder="— nie wykryto —"
                      aria-invalid={ocrPreviewNameError ? true : undefined}
                      className={`mt-1 block w-full rounded-md border bg-background px-3 py-2 text-sm ${
                        ocrPreviewNameError
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-primary"
                      } focus:outline-none`}
                    />
                    {ocrPreviewNameError && (
                      <p role="alert" className="mt-1 text-[11px] text-destructive">
                        {ocrPreviewNameError}
                      </p>
                    )}
                  </label>
                  <label className="block">
                    <span className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      Nr pacjenta
                    </span>
                    <input
                      type="text"
                      value={ocrPreview.patientId}
                      onChange={(e) =>
                        setOcrPreview((p) =>
                          p ? { ...p, patientId: e.target.value.slice(0, 40) } : p,
                        )
                      }
                      maxLength={40}
                      placeholder="— nie wykryto —"
                      aria-invalid={ocrPreviewIdError ? true : undefined}
                      className={`mt-1 block w-full rounded-md border bg-background px-3 py-2 text-sm font-mono ${
                        ocrPreviewIdError
                          ? "border-destructive focus:border-destructive"
                          : "border-border focus:border-primary"
                      } focus:outline-none`}
                    />
                    {ocrPreviewIdError && (
                      <p role="alert" className="mt-1 text-[11px] text-destructive">
                        {ocrPreviewIdError}
                      </p>
                    )}
                  </label>
                </div>

                <fieldset className="mt-4 rounded-md border border-border/60 bg-muted/30 px-3 py-2">
                  <legend className="px-1 text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                    Dźwięki toastu OCR
                  </legend>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                    <label className="inline-flex min-h-9 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ocrSoundSuccess}
                        onChange={(e) => updateOcrSoundPref({ success: e.target.checked })}
                        className="h-4 w-4 rounded border-border"
                        aria-label="Dźwięk po skopiowaniu (sukces)"
                      />
                      <span>Dźwięk sukcesu</span>
                    </label>
                    <label className="inline-flex min-h-9 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ocrSoundError}
                        onChange={(e) => updateOcrSoundPref({ error: e.target.checked })}
                        className="h-4 w-4 rounded border-border"
                        aria-label="Dźwięk błędu kopiowania"
                      />
                      <span>Dźwięk błędu</span>
                    </label>
                    <label className="inline-flex min-h-9 items-center gap-2">
                      <input
                        type="checkbox"
                        checked={ocrAnimEnabled}
                        onChange={(e) => updateOcrAnimPref(e.target.checked)}
                        className="h-4 w-4 rounded border-border"
                        aria-label="Animacje pojawiania i znikania toastu OCR"
                      />
                      <span>Animacje toastu</span>
                    </label>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-1">
                    <p className="text-[11px] text-muted-foreground">
                      Animacje są zawsze ograniczane, gdy system ma włączone „prefers-reduced-motion".
                    </p>
                    <button
                      type="button"
                      onClick={() => setOcrResetDialogOpen(true)}
                      className="inline-flex min-h-8 items-center rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium hover:bg-muted"
                      aria-label="Przywróć domyślne ustawienia animacji i dźwięków toastu OCR"
                    >
                      Przywróć domyślne
                    </button>
                  </div>
                </fieldset>

                <AlertDialog open={ocrResetDialogOpen} onOpenChange={setOcrResetDialogOpen}>
                  <AlertDialogContent
                    onOpenAutoFocus={(event) => {
                      // Radix domyślnie ustawia fokus na AlertDialogCancel (bezpieczna opcja).
                      // Tu świadomie przenosimy fokus na akcję potwierdzającą — focus-trap
                      // Radixa nadal działa (Tab/Shift+Tab krąży wewnątrz dialogu, Esc zamyka).
                      event.preventDefault();
                      ocrResetConfirmRef.current?.focus();
                    }}
                  >
                    <AlertDialogHeader>
                      <AlertDialogTitle>Przywrócić domyślne ustawienia?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Dźwięki sukcesu i błędu zostaną wyłączone, a animacje toastu OCR włączone.
                        Tej operacji nie można cofnąć.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Anuluj</AlertDialogCancel>
                      <AlertDialogAction
                        ref={ocrResetConfirmRef}
                        onClick={() => {
                          resetOcrToastPrefs();
                          setOcrResetDialogOpen(false);
                        }}
                      >
                        Przywróć domyślne
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                <div className="mt-4 flex flex-wrap justify-end gap-2">
                  <button
                    type="button"
                    onClick={discardOcrPreview}
                    className="inline-flex min-h-10 items-center rounded-md border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-muted"
                  >
                    Odrzuć
                  </button>
                  <button
                    type="button"
                    onClick={copyOcrPreview}
                    disabled={!ocrPreview.name && !ocrPreview.patientId}
                    className="inline-flex min-h-10 items-center rounded-md border border-border bg-background px-3 py-2 text-xs font-medium hover:bg-muted disabled:opacity-60"
                    title="Skopiuj imię, nazwisko i nr pacjenta do schowka"
                  >
                    Kopiuj do schowka
                  </button>
                  <button
                    type="button"
                    onClick={applyOcrPreview}
                    disabled={!ocrPreview.name && !ocrPreview.patientId}
                    className="inline-flex min-h-10 items-center rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
                  >
                    Wypełnij pola
                  </button>
                </div>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Imię i nazwisko pacjenta (opcjonalnie)">
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value.slice(0, 100))}
                  maxLength={100}
                  placeholder="np. Anna Kowalska"
                  autoComplete="off"
                  aria-invalid={patientNameError ? true : undefined}
                  aria-describedby={patientNameError ? "patient-name-error" : undefined}
                  className={`min-h-12 w-full rounded-md border bg-background px-4 py-3 text-base text-foreground focus:outline-none sm:text-sm ${
                    patientNameError
                      ? "border-destructive focus:border-destructive"
                      : "border-border focus:border-primary"
                  }`}
                />
                {patientNameError && (
                  <p
                    id="patient-name-error"
                    role="alert"
                    className="mt-2 text-xs text-destructive"
                  >
                    {patientNameError}
                  </p>
                )}
              </Field>
              <Field label="Nr pacjenta (opcjonalnie)">
                <input
                  type="text"
                  value={patientId}
                  onChange={(e) => setPatientId(e.target.value.slice(0, 40))}
                  maxLength={40}
                  placeholder="np. P-00123"
                  autoComplete="off"
                  aria-invalid={patientIdError ? true : undefined}
                  aria-describedby={patientIdError ? "patient-id-error" : undefined}
                  className={`min-h-12 w-full rounded-md border bg-background px-4 py-3 text-base text-foreground focus:outline-none sm:text-sm ${
                    patientIdError
                      ? "border-destructive focus:border-destructive"
                      : "border-border focus:border-primary"
                  }`}
                />
                {patientIdError && (
                  <p
                    id="patient-id-error"
                    role="alert"
                    className="mt-2 text-xs text-destructive"
                  >
                    {patientIdError}
                  </p>
                )}
              </Field>
            </div>

            {hasFormErrors && (
              <div
                role="alert"
                className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive sm:text-sm"
              >
                Popraw dane pacjenta, aby móc wyeksportować PDF/PNG/SVG.
              </div>
            )}


            <Field label="Fototyp skóry (Fitzpatrick)">
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {PHOTOTYPES.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setPhototype(p.value)}
                    title={p.hint}
                    className={`min-h-12 rounded-md border px-3 py-3 text-base font-medium transition sm:text-sm ${
                      phototype === p.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/50"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-muted-foreground">
                {PHOTOTYPES.find((p) => p.value === phototype)?.hint}
              </p>
            </Field>

            <Field label="Wskazanie zabiegowe">
              <select
                value={fn}
                onChange={(e) => setFn(e.target.value as PicoFunction)}
                className="min-h-12 w-full rounded-md border border-border bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none sm:text-sm"
              >
                {FUNCTION_GROUPS.map((g) => (
                  <optgroup key={g.group} label={g.group}>
                    {g.items.map((v) => (
                      <option key={v} value={v}>
                        {FUNCTION_LABELS[v]}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </Field>

            <div className="rounded-lg border border-border/60 bg-background/50 p-4 text-xs text-muted-foreground sm:text-sm">
              <strong className="text-foreground">Pamiętaj:</strong> wartości pochodzą z fabrycznej
              tabeli EL950. Każde wskazanie wymaga testu plamki i indywidualnej oceny — strzelaj od
              dolnej granicy energii i miareczkuj do oczekiwanego efektu (rozjaśnienie, frosting,
              rumień) bez bielenia/oparzeń naskórka.
            </div>
          </div>

          {/* RESULT */}
          <div className="rounded-2xl bg-gradient-to-br from-card to-background p-5 gold-border gold-glow sm:p-8">
            <div ref={resultRef} className="bg-gradient-to-br from-card to-background">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  Sugerowane ustawienia
                </span>
                <PictureCdn fallback={logoAsset} avif={logoAsset__avif} webp={logoAsset__webp} alt="" className="h-8 w-8 opacity-80" />
              </div>

              {(patientName.trim() || patientId.trim()) && (
                <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-border/40 pb-3 text-sm">
                  {patientName.trim() && (
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        Pacjent
                      </span>
                      <div className="font-medium text-foreground">{patientName.trim()}</div>
                    </div>
                  )}
                  {patientId.trim() && (
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        Nr pacjenta
                      </span>
                      <div className="font-mono text-foreground">{patientId.trim()}</div>
                    </div>
                  )}
                </div>
              )}


              <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
                <Result label="Tryb" value={result.modeLabel} highlight />
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  <Result label="Długość fali" value={result.wavelength} />
                  <Result label="Sonda / głowica" value={result.handpiece} />
                </div>
                <Result label="Energia" value={result.energy} highlight />
                <div className="grid grid-cols-3 gap-3 sm:gap-4">
                  <Result label="Plamka" value={result.spotSize} />
                  <Result label="Częstotliwość" value={result.frequency} />
                  <Result label="Odstęp" value={result.interval} />
                </div>
              </div>

              {result.cautions.length > 0 && (
                <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-4 sm:mt-8 sm:p-5">
                  <div className="text-[10px] uppercase tracking-widest text-primary">Wskazówki</div>
                  <ul className="mt-3 space-y-2 text-sm text-foreground/90">
                    {result.cautions.map((note, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-primary" aria-hidden>
                          →
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-5 text-[9px] uppercase tracking-widest text-muted-foreground/70">
                EL950 · Fototyp {phototype} · {FUNCTION_LABELS[fn]}
              </div>
            </div>

            <div data-export-exclude="true" className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8">
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Rozdzielczość PNG
              </span>
              <div className="flex gap-1">
                {([1, 2, 3, 4] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setPngScale(s)}
                    className={`min-w-10 rounded-md border px-2.5 py-1.5 text-xs font-medium transition ${
                      pngScale === s
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary/50"
                    }`}
                  >
                    {s}×
                  </button>
                ))}
              </div>
              <label className="ml-auto inline-flex cursor-pointer items-center gap-2 text-xs text-muted-foreground">
                <input
                  type="checkbox"
                  checked={pngTransparent}
                  onChange={(e) => setPngTransparent(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                Przezroczyste tło
              </label>
              <button
                type="button"
                onClick={openPreview}
                disabled={previewLoading || hasFormErrors}
                title={hasFormErrors ? "Popraw dane pacjenta" : undefined}
                className="rounded-md border border-primary/40 bg-background px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary disabled:opacity-50"
              >
                {previewLoading ? "Generowanie…" : "Podgląd PNG"}
              </button>
            </div>

            <div data-export-exclude="true" className="mt-3 grid gap-2 sm:grid-cols-3">
              <button
                type="button"
                onClick={async () => {
                  const { exportPicoPdf } = await import("@/lib/pico-pdf");
                  await exportPicoPdf({
                    functionLabel: FUNCTION_LABELS[fn],
                    phototype,
                    rec: result,
                    patientName,
                    patientId,
                  });
                }}
                disabled={hasFormErrors}
                title={hasFormErrors ? "Popraw dane pacjenta" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-4 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
              >
                <DownloadIcon /> PDF
              </button>
              <button
                type="button"
                onClick={exportPng}
                disabled={exporting !== null || hasFormErrors}
                title={hasFormErrors ? "Popraw dane pacjenta" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/40 bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-primary disabled:opacity-50"
              >
                <DownloadIcon /> {exporting === "png" ? "Generowanie…" : `PNG ${pngScale}×`}
              </button>
              <button
                type="button"
                onClick={exportSvg}
                disabled={exporting !== null || hasFormErrors}
                title={hasFormErrors ? "Popraw dane pacjenta" : undefined}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary/40 bg-background px-4 py-3 text-sm font-medium text-foreground transition hover:border-primary disabled:opacity-50"
              >
                <DownloadIcon /> {exporting === "svg" ? "Generowanie…" : "SVG"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-5xl flex-col rounded-2xl border border-primary/30 bg-card p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-primary">
                  Podgląd eksportu PNG
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {preview.w} × {preview.h} px · {pngScale}× ·{" "}
                  {pngTransparent ? "przezroczyste tło" : "tło #0a0a0a"}
                </div>
              </div>
              <div className="flex gap-2">
                <a
                  href={preview.url}
                  download={safeName("png")}
                  className="rounded-md border border-primary bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                >
                  Pobierz
                </a>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-primary/50"
                >
                  Zamknij
                </button>
              </div>
            </div>
            <div
              className="flex-1 overflow-auto rounded-lg border border-border/60"
              style={{
                backgroundImage: pngTransparent
                  ? "linear-gradient(45deg, #2a2a2a 25%, transparent 25%), linear-gradient(-45deg, #2a2a2a 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #2a2a2a 75%), linear-gradient(-45deg, transparent 75%, #2a2a2a 75%)"
                  : undefined,
                backgroundSize: pngTransparent ? "20px 20px" : undefined,
                backgroundPosition: pngTransparent
                  ? "0 0, 0 10px, 10px -10px, -10px 0"
                  : undefined,
                backgroundColor: pngTransparent ? "#1a1a1a" : "#0a0a0a",
              }}
            >
              <img
                src={preview.url}
                alt="Podgląd PNG"
                loading="lazy"
                className="mx-auto block h-auto max-w-full" decoding="async"
              />
            </div>
          </div>
        </div>
      )}
    </main>
    <ImageLightbox images={PROBE_IMAGES} index={probeLightboxIdx} onChange={setProbeLightboxIdx} />
    </div>
  );

}

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-card p-3 gold-border sm:p-4">
      <dt className="text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[10px]">{label}</dt>
      <dd className="mt-1 font-display text-base text-primary sm:text-lg">{value}</dd>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:mb-3">
        {label}
      </label>
      {children}
    </div>
  );
}

function Result({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-lg border p-3 sm:p-4 ${
        highlight ? "border-primary/40 bg-primary/5" : "border-border/60 bg-background/40"
      }`}
    >
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{label}</div>
      <div
        className={`mt-1.5 font-display ${
          highlight ? "text-lg text-primary sm:text-xl" : "text-base text-foreground sm:text-lg"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function Probe({
  id,
  color,
  name,
  wavelength,
  desc,
  image,
  imageAvif,
  imageWebp,
  leftImage,
  leftImageAvif,
  leftImageWebp,
  onOpenImage,
}: {
  id?: string;
  color: string;
  name: string;
  wavelength: string;
  desc: string;
  image?: { url: string };
  imageAvif?: { url: string };
  imageWebp?: { url: string };
  leftImage?: { url: string };
  leftImageAvif?: { url: string };
  leftImageWebp?: { url: string };
  onOpenImage?: () => void;
}) {
  return (
    <div id={id} className="scroll-mt-24 rounded-xl border border-border/60 bg-card p-4 transition hover:border-primary/40">

      <div className="flex items-center gap-3">
        {leftImage && (
          <PictureCdn
            fallback={leftImage}
            avif={leftImageAvif}
            webp={leftImageWebp}
            alt={`Wzór sondy — ${name}`}
            className="silver-edge h-12 w-12 shrink-0 rounded-full object-contain p-1.5 [image-rendering:auto]"
          />
        )}
        <span className={`h-4 w-4 rounded-full ring-2 ring-border ${color}`} aria-hidden />
        <div className="flex-1">
          <div className="font-display text-base">{name}</div>
          <div className="text-[10px] uppercase tracking-widest text-primary">{wavelength}</div>
        </div>
        {image && (
          onOpenImage ? (
            <button
              type="button"
              onClick={onOpenImage}
              aria-label={`Powiększ wzór wiązki — ${name}`}
              className="shrink-0 rounded-full focus:outline-none focus:ring-2 focus:ring-primary/60"
            >
              <PictureCdn
                fallback={image}
                avif={imageAvif}
                webp={imageWebp}
                alt={`Wzór wiązki — ${name}`}
                className="silver-edge h-12 w-12 rounded-full object-contain p-1.5 transition hover:scale-105 cursor-zoom-in [image-rendering:auto]"
              />
            </button>
          ) : (
            <PictureCdn
              fallback={image}
              avif={imageAvif}
              webp={imageWebp}
              alt={`Wzór wiązki — ${name}`}
              className="silver-edge h-12 w-12 shrink-0 rounded-full object-contain p-1.5 [image-rendering:auto]"
            />
          )
        )}
      </div>
      <p className="mt-3 text-xs text-muted-foreground sm:text-sm">{desc}</p>
    </div>
  );
}


const TILT_STORAGE_KEY = "pico-handpiece-tilt.v1";

function TiltBar({ tilt, setTilt, idSuffix }: { tilt: number; setTilt: (v: number) => void; idSuffix: string }) {
  const inputId = `tilt-range-${idSuffix}`;
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-border/60 bg-card/40 px-4 py-3">
      <label htmlFor={inputId} className="text-[11px] uppercase tracking-[0.2em] text-primary">
        Kąt nachylenia
      </label>
      <input
        id={inputId}
        type="range"
        min={-90}
        max={90}
        step={1}
        value={tilt}
        onChange={(e) => setTilt(Number(e.target.value))}
        className="h-2 flex-1 min-w-[160px] cursor-pointer accent-primary"
      />
      <input
        type="number"
        min={-90}
        max={90}
        step={1}
        value={tilt}
        onChange={(e) => {
          const v = Number(e.target.value);
          if (!Number.isNaN(v)) setTilt(Math.max(-90, Math.min(90, v)));
        }}
        className="w-20 rounded-md border border-border/60 bg-background px-2 py-1 text-sm text-foreground"
        aria-label="Kąt w stopniach"
      />
      <span className="text-xs text-muted-foreground">°</span>
      <button
        type="button"
        onClick={() => setTilt(0)}
        className="rounded-md border border-border/60 bg-background px-3 py-1 text-xs text-foreground hover:border-primary/50"
      >
        0°
      </button>
      <button
        type="button"
        onClick={() => setTilt(14)}
        className="rounded-md border border-border/60 bg-background px-3 py-1 text-xs text-foreground hover:border-primary/50"
      >
        14°
      </button>
    </div>
  );
}

function HandpieceSelector() {
  const [selectedId, setSelectedId] = useState<string>(HANDPIECES[0].id);
  const [tilt, setTilt] = useState<number>(14);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(TILT_STORAGE_KEY);
      if (raw !== null) {
        const v = Number(raw);
        if (!Number.isNaN(v)) setTilt(Math.max(-90, Math.min(90, v)));
      }
    } catch {
      /* noop */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(TILT_STORAGE_KEY, String(tilt));
    } catch {
      /* noop */
    }
  }, [tilt]);

  const selected = HANDPIECES.find((h) => h.id === selectedId) ?? HANDPIECES[0];
  const tiltStyle = { transform: `rotate(${tilt}deg)` } as const;

  return (
    <section className="mt-12 sm:mt-16">
      <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">
        Podpowiedzi
      </span>
      <h2 className="mt-3 text-2xl font-light sm:text-3xl">Wybór głowicy zabiegowej</h2>
      <p className="mt-3 max-w-3xl text-sm text-muted-foreground">
        Wybierz głowicę, aby zobaczyć kolor rękojeści, długość fali, typ wiązki
        oraz rekomendowane wskazania i zakresy parametrów.
      </p>

      {/* Kontrolka kąta nachylenia */}
      <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-border/60 bg-card/40 px-4 py-3">
        <label htmlFor="tilt-range" className="text-[11px] uppercase tracking-[0.2em] text-primary">
          Kąt nachylenia
        </label>
        <input
          id="tilt-range"
          type="range"
          min={-90}
          max={90}
          step={1}
          value={tilt}
          onChange={(e) => setTilt(Number(e.target.value))}
          className="h-2 flex-1 min-w-[160px] cursor-pointer accent-primary"
        />
        <input
          type="number"
          min={-90}
          max={90}
          step={1}
          value={tilt}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!Number.isNaN(v)) setTilt(Math.max(-90, Math.min(90, v)));
          }}
          className="w-20 rounded-md border border-border/60 bg-background px-2 py-1 text-sm text-foreground"
          aria-label="Kąt w stopniach"
        />
        <span className="text-xs text-muted-foreground">°</span>
        <button
          type="button"
          onClick={() => setTilt(0)}
          className="rounded-md border border-border/60 bg-background px-3 py-1 text-xs text-foreground hover:border-primary/50"
        >
          0°
        </button>
        <button
          type="button"
          onClick={() => setTilt(14)}
          className="rounded-md border border-border/60 bg-background px-3 py-1 text-xs text-foreground hover:border-primary/50"
        >
          14°
        </button>
      </div>


      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Lewa kolumna — siatka miniatur */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
          {HANDPIECES.map((h) => {
            const active = h.id === selectedId;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => setSelectedId(h.id)}
                aria-pressed={active}
                className={`group flex flex-col items-center gap-2 rounded-2xl border p-3 text-center transition ${
                  active
                    ? "border-primary bg-primary/10 shadow-[0_0_0_1px_var(--primary)]"
                    : "border-border/60 bg-card/40 hover:border-primary/50 hover:bg-card"
                }`}
              >
                <div className="flex h-24 w-full items-center justify-center gap-2">
                  {(h.id === "red" || h.id === "gold" || h.id === "honeycomb") && (
                    <PictureCdn
                      fallback={honeycombPattern2}
                      avif={honeycombPattern2__avif}
                      webp={honeycombPattern2__webp}
                      alt={`${h.name} – wzór sondy`}
                      className="silver-edge h-12 w-12 shrink-0 rounded-full object-contain p-1.5 [image-rendering:auto]"
                    />
                  )}
                  <div style={tiltStyle} className="h-full transition-transform">
                    <Picture
                      source={h.image}
                      alt={h.name}
                      className="h-full w-auto object-contain drop-shadow-[0_6px_10px_rgba(0,0,0,0.45)]"
                      sizes="96px"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full ring-2 ring-border ${h.handleColor}`}
                    aria-hidden
                  />
                  <span className="text-xs font-medium text-foreground">{h.name}</span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-primary">
                  {h.wavelength}
                </span>
              </button>
            );
          })}
        </div>

        {/* Prawa kolumna — podgląd wybranej */}
        <div className="rounded-2xl gold-border bg-card/40 p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-[180px_1fr] sm:gap-6">
            <div className="flex items-center justify-center rounded-xl bg-gradient-to-b from-zinc-900/60 to-black/40 p-4">
              <div style={tiltStyle} className="transition-transform">
                <Picture
                  source={selected.image}
                  alt={selected.name}
                  className="h-44 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] sm:h-56"
                  sizes="(min-width: 640px) 224px, 176px"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`h-4 w-4 rounded-full ring-2 ring-border ${selected.handleColor}`}
                  aria-hidden
                />
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Rękojeść: {selected.handleColorLabel}
                </span>
              </div>
              <h3 className="mt-2 text-xl font-light text-foreground sm:text-2xl">
                {selected.name}
              </h3>
              <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-primary">
                {selected.wavelength}
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div>
                  <dt className="text-muted-foreground">Typ wiązki</dt>
                  <dd className="text-foreground">{selected.pattern}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Tryb pracy</dt>
                  <dd className="text-foreground">{selected.mode}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Energia</dt>
                  <dd className="font-medium text-foreground">{selected.energy}</dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Częstotliwość</dt>
                  <dd className="font-medium text-foreground">{selected.frequency}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-muted-foreground">Plamka</dt>
                  <dd className="text-foreground">{selected.spotSize}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-5 border-t border-border/60 pt-4">
            <div className="text-[10px] uppercase tracking-[0.2em] text-primary">
              Rekomendowane wskazania
            </div>
            <ul className="mt-2 grid gap-1.5 text-sm text-foreground sm:grid-cols-2">
              {selected.indications.map((ind) => (
                <li key={ind} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
                  <span>{ind}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
