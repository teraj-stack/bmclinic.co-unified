import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";
import jsQR from "jsqr";
import { toast } from "sonner";
import { RotateCcw } from "lucide-react";
import cl300HeroAsset from "@/assets/cl300-device.webp.asset.json";
import cl300HeroAsset__avif from "@/assets/cl300-device.webp.avif.asset.json";
import cl300HeroAsset__webp from "@/assets/cl300-device.webp.webp.asset.json";
import logoAsset from "@/assets/bujok-logo.webp.asset.json";
import logoAsset__avif from "@/assets/bujok-logo.webp.avif.asset.json";
import logoAsset__webp from "@/assets/bujok-logo.webp.webp.asset.json";

import { PictureCdn } from "@/components/PictureCdn";
import {
  recommend,
  type BodyArea,
  type Phototype,
  type TreatmentType,
} from "@/lib/cl300-recommend";
import { useCL300History, type HistoryEntry } from "@/lib/cl300-history";
import {
  setCustomLogo,
  getCustomLogo,
  setLogoFit,
  getLogoFit,
  getLogoSettingsFor,
  setLogoSettingsFor,
  renderLogoPreview,
  DEFAULT_CROP,
  type LogoFit,
  type LogoRotation,
  type LogoCrop,
} from "@/lib/cl300-spec-export";
import { savePrefill as saveVisitPrefill } from "@/lib/cl300-prefill";
const defaultLogo = logoAsset.url;

// Payload zapisywany w QR (kompaktowe klucze)
interface QRPayload {
  v: number;
  dev: string;
  n: string;
  d?: string;
  ph: Phototype;
  a: BodyArea;
  t: TreatmentType;
}
const VALID_PHOTOTYPES: Phototype[] = ["I", "II", "III", "IV", "V", "VI"];
const VALID_AREAS: BodyArea[] = ["face", "upper-lip", "axilla", "bikini", "arms", "legs", "trunk", "back"];
const VALID_TREATMENTS: TreatmentType[] = [
  "hair-fine", "hair-medium", "hair-coarse",
  "telangiectasia", "leg-veins", "hemangioma", "onychomycosis", "rejuvenation",
];

function parseQRPayload(raw: string): QRPayload | null {
  try {
    const data = JSON.parse(raw);
    if (data?.dev !== "CL300") return null;
    if (!VALID_PHOTOTYPES.includes(data.ph)) return null;
    if (!VALID_AREAS.includes(data.a)) return null;
    if (!VALID_TREATMENTS.includes(data.t)) return null;
    if (typeof data.n !== "string") return null;
    return data as QRPayload;
  } catch {
    return null;
  }
}

export const Route = createFileRoute("/cl300")({
 head: () => ({
    meta: [
      { title: "CL300 — Podpowiedzi | Bujok Medical" },
      { name: "description", content: "Dobór parametrów lasera długoimpulsowego CL300 (755 nm / 1064 nm) wg fototypu, obszaru ciała i wskazania." },
      { property: "og:title", content: "CL300 — Podpowiedzi | Bujok Medical" },
      { property: "og:description", content: "Dobór bezpiecznych ustawień dla lasera CL300." },
      { property: "og:url", content: "https://myskincode.dev/cl300" },
      { property: "og:type", content: "product" },
    ],
    links: [
      { rel: "canonical", href: "https://myskincode.dev/cl300" },
      { rel: "preload", as: "image", href: cl300HeroAsset__avif.url, type: "image/avif", fetchPriority: "high" },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Product",
        name: "CL300",
        category: "Aesthetic medical laser",
        description: "Laser długoimpulsowy Alexandryt 755 nm / Nd:YAG 1064 nm do epilacji i leczenia zmian naczyniowych.",
        brand: { "@type": "Brand", name: "Bujok Medical" },
        url: "https://myskincode.dev/cl300",
      }),
    }],
  }),
  component: CL300Page,
});


const PHOTOTYPES: { value: Phototype; label: string; hint: string }[] = [
  { value: "I", label: "I", hint: "bardzo jasna, zawsze się pali" },
  { value: "II", label: "II", hint: "jasna, zwykle się pali" },
  { value: "III", label: "III", hint: "jasnobrązowa, czasem się pali" },
  { value: "IV", label: "IV", hint: "oliwkowa, rzadko się pali" },
  { value: "V", label: "V", hint: "brązowa, bardzo rzadko się pali" },
  { value: "VI", label: "VI", hint: "ciemnobrązowa / czarna" },
];

const AREAS: { value: BodyArea; label: string }[] = [
  { value: "face", label: "Twarz" },
  { value: "upper-lip", label: "Wąsik / broda" },
  { value: "axilla", label: "Pachy" },
  { value: "bikini", label: "Bikini" },
  { value: "arms", label: "Ramiona" },
  { value: "legs", label: "Nogi" },
  { value: "trunk", label: "Tułów" },
  { value: "back", label: "Plecy" },
];

const TREATMENTS: { value: TreatmentType; label: string; group: string }[] = [
  { value: "hair-fine", label: "Depilacja — włos cienki", group: "Depilacja" },
  { value: "hair-medium", label: "Depilacja — włos średni", group: "Depilacja" },
  { value: "hair-coarse", label: "Depilacja — włos gruby", group: "Depilacja" },
  { value: "telangiectasia", label: "Teleangiektazje twarzy", group: "Naczynia" },
  { value: "leg-veins", label: "Naczynia kończyn dolnych", group: "Naczynia" },
  { value: "hemangioma", label: "Naczyniaki", group: "Naczynia" },
  { value: "onychomycosis", label: "Grzybica paznokci", group: "Inne" },
  { value: "rejuvenation", label: "Odmładzanie / fotoodmładzanie", group: "Inne" },
];

// Resize captured image to keep localStorage small (long edge ~ 900px, JPEG q 0.75)
async function fileToDataURL(file: File, maxSize = 900, quality = 0.75): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const ratio = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const w = Math.round(bitmap.width * ratio);
  const h = Math.round(bitmap.height * ratio);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(bitmap, 0, 0, w, h);
  return canvas.toDataURL("image/jpeg", quality);
}

function CL300Page() {
  const navigate = useNavigate();
  const [phototype, setPhototype] = useState<Phototype>("III");
  const [area, setArea] = useState<BodyArea>("legs");
  const [treatment, setTreatment] = useState<TreatmentType>("hair-medium");
  const [clientName, setClientName] = useState("");
  const [photo, setPhoto] = useState<string | null>(null);
  const [justSavedId, setJustSavedId] = useState<string | null>(null);
  const [qrEntry, setQrEntry] = useState<HistoryEntry | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [pulseMs, setPulseMs] = useState<number>(10);
  const [pulseInput, setPulseInput] = useState<string>("10");
  const [pulseMode, setPulseMode] = useState<"extended" | "device">("device");
  const fileRef = useRef<HTMLInputElement>(null);
  const logoFileRef = useRef<HTMLInputElement>(null);
  const initialLogo = getCustomLogo() ?? defaultLogo;
  const initialSettings = getLogoSettingsFor(initialLogo);
  const [logoPreview, setLogoPreview] = useState<string>(initialLogo);
  const [logoIsCustom, setLogoIsCustom] = useState<boolean>(() => !!getCustomLogo());
  const [logoFit, setLogoFitState] = useState<LogoFit>(() => getLogoFit());
  const [logoRotation, setLogoRotationState] = useState<LogoRotation>(initialSettings.rotation);
  const [logoCrop, setLogoCropState] = useState<LogoCrop>(initialSettings.crop);
  const [processedPreview, setProcessedPreview] = useState<string>(logoPreview);

  // Po zmianie wgranego logo: wczytaj zapamiętane dla niego rotację i crop.
  useEffect(() => {
    const s = getLogoSettingsFor(logoPreview);
    setLogoRotationState(s.rotation);
    setLogoCropState(s.crop);
  }, [logoPreview]);

  const changeLogoFit = useCallback((m: LogoFit) => {
    setLogoFit(m);
    setLogoFitState(m);
  }, []);
  const rotateLogo = useCallback((delta: 90 | -90) => {
    setLogoRotationState((prev) => {
      const next = ((((prev + delta) % 360) + 360) % 360) as LogoRotation;
      setLogoSettingsFor(logoPreview, { rotation: next });
      return next;
    });
  }, [logoPreview]);
  const setCropSide = useCallback((side: keyof LogoCrop, value: number) => {
    setLogoCropState((prev) => {
      const next = { ...prev, [side]: Math.max(0, Math.min(0.9, value)) } as LogoCrop;
      setLogoSettingsFor(logoPreview, { crop: next });
      return next;
    });
  }, [logoPreview]);
  const resetCropRotation = useCallback(() => {
    setLogoSettingsFor(logoPreview, { rotation: 0, crop: { ...DEFAULT_CROP } });
    setLogoCropState({ ...DEFAULT_CROP });
    setLogoRotationState(0);
  }, [logoPreview]);

  // Aktualizuj przetworzony podgląd po każdej zmianie ustawień / źródła logo.
  useEffect(() => {
    let cancelled = false;
    renderLogoPreview(logoPreview, logoRotation, logoCrop, logoFit)
      .then((url) => {
        if (!cancelled) setProcessedPreview(url);
      })
      .catch(() => {
        if (!cancelled) setProcessedPreview(logoPreview);
      });
    return () => {
      cancelled = true;
    };
  }, [logoPreview, logoRotation, logoCrop, logoFit]);

  const handleLogoPick = useCallback(async (file: File) => {
    const ALLOWED_MIME = ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
    const ALLOWED_EXT = ["png", "jpg", "jpeg", "webp", "svg"];
    const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
    const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
    const mimeOk = ALLOWED_MIME.includes(file.type);
    const extOk = ALLOWED_EXT.includes(ext);
    if (!mimeOk && !extOk) {
      toast.error("Nieobsługiwany format pliku.", {
        description: "Dozwolone formaty: PNG, JPG, WebP lub SVG.",
      });
      return;
    }
    if (file.size === 0) {
      toast.error("Plik jest pusty.", { description: "Wybierz prawidłowy obraz logo." });
      return;
    }
    if (file.size > MAX_BYTES) {
      const mb = (file.size / 1024 / 1024).toFixed(2);
      toast.error("Plik jest za duży.", {
        description: `Maksymalny rozmiar to 2 MB (wybrano ${mb} MB).`,
      });
      return;
    }
    try {
      const reader = new FileReader();
      const dataUrl = await new Promise<string>((res, rej) => {
        reader.onload = () => res(String(reader.result));
        reader.onerror = () => rej(new Error("read failed"));
        reader.readAsDataURL(file);
      });
      await new Promise<void>((res, rej) => {
        const probe = new Image();
        probe.onload = () => res();
        probe.onerror = () => rej(new Error("decode failed"));
        probe.src = dataUrl;
      });
      setCustomLogo(dataUrl);
      setLogoPreview(dataUrl);
      setLogoIsCustom(true);
      toast.success("Logo zapisane jako domyślne.");
    } catch {
      toast.error("Nie udało się wczytać pliku.", {
        description: "Plik może być uszkodzony lub w nieobsługiwanym formacie.",
      });
    }
  }, []);

  const handleLogoReset = useCallback(() => {
    setCustomLogo(null);
    setLogoPreview(defaultLogo);
    setLogoIsCustom(false);
    toast.success("Przywrócono domyślne logo Bujok Medical.");
  }, []);

  const result = useMemo(() => recommend(phototype, area, treatment), [phototype, area, treatment]);
  const history = useCL300History();

  // Zakres aktywny: pełny zakres urządzenia (0,5–60 ms) lub domyślny zakres rekomendowany.
  const deviceRange = useMemo(() => parsePulseRange(result.pulseWidth), [result.pulseWidth]);
  const activeRange = pulseMode === "extended"
    ? { min: PULSE_MIN, max: PULSE_MAX }
    : (deviceRange ?? { min: PULSE_MIN, max: PULSE_MAX });

  // Po zmianie trybu lub rekomendacji — przyciąć bieżącą wartość do zakresu.
  useEffect(() => {
    const clamped = Math.min(activeRange.max, Math.max(activeRange.min, pulseMs));
    if (clamped !== pulseMs) {
      const rounded = Math.round(clamped * 10) / 10;
      setPulseMs(rounded);
      setPulseInput(String(rounded).replace(".", ","));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pulseMode, activeRange.min, activeRange.max]);

  const handlePickPhoto = async (file: File | undefined) => {
    if (!file) return;
    try {
      const url = await fileToDataURL(file);
      setPhoto(url);
    } catch (err) {
      console.error("Photo error", err);
      alert("Nie udało się wczytać zdjęcia.");
    }
  };

  const handleSave = () => {
    const name = clientName.trim();
    if (!name || name.length > 80) {
      toast.error("Podaj imię i nazwisko klienta przed zapisem.");
      return;
    }
    const saved = history.add({
      patientName: name,
      phototype,
      area,
      treatment,
      recommendation: result,
      photo: photo ?? undefined,
    });
    setJustSavedId(saved.id);
    toast.success("Zapisano w historii", {
      description: `${name} · Fototyp ${phototype} · ${AREA_LABELS[area]} · ${TREATMENT_LABELS[treatment]}`,
    });
    setClientName("");
    setPhoto(null);
    if (fileRef.current) fileRef.current.value = "";
    setTimeout(() => setJustSavedId(null), 2500);
  };

  const loadEntry = (e: HistoryEntry) => {
    setPhototype(e.phototype);
    setArea(e.area);
    setTreatment(e.treatment);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleQRDecoded = useCallback((payload: QRPayload) => {
    setPhototype(payload.ph);
    setArea(payload.a);
    setTreatment(payload.t);
    if (payload.n) setClientName(payload.n);
    setScannerOpen(false);
    toast.success("Wczytano dane klienta", {
      description: payload.n || "Brak imienia w kodzie",
    });
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 pb-28 sm:px-6 sm:py-12 sm:pb-12">
      <Link to="/" className="text-xs text-muted-foreground hover:text-primary">← Wszystkie urządzenia</Link>

      {/* HERO */}
      <section className="mt-5 grid gap-6 sm:mt-6 sm:gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black gold-border sm:aspect-auto">
          <PictureCdn fallback={cl300HeroAsset} avif={cl300HeroAsset__avif} webp={cl300HeroAsset__webp} alt="Laser CL300" className="h-full w-full object-cover" loading="eager" fetchPriority="high" />
          <PictureCdn fallback={logoAsset} avif={logoAsset__avif} webp={logoAsset__webp} alt="" className="absolute right-4 top-4 h-10 w-10 opacity-90 sm:right-5 sm:top-5 sm:h-12 sm:w-12" />
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">Platforma dwufalowa · Laser Genesis</span>
          <h1 className="mt-3 text-4xl font-light gold-gradient sm:mt-4 sm:text-5xl md:text-6xl">CL300 — Laser długoimpulsowy</h1>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
            Dwufalowa platforma 755 nm Aleksandryt + 1064 nm Nd:YAG z mocą szczytową 5000 W. Bank kondensatorów
            88 000 µF (4×22 000) i moduły IGBT Infineon utrzymują prostokątny kształt impulsu nawet przy plamce 24 mm,
            umożliwiając głęboką, bezpieczną fototermolizę na wszystkich fototypach I–VI. Submilisekundowy impuls
            0,1 ms (Laser Genesis) indukuje neokolagenezę bez okresu rekonwalescencji — depilacja, naczynia,
            naczyniaki, grzybica paznokci, fotoodmładzanie i resurfacing „zero downtime".
          </p>
          <dl className="mt-5 grid grid-cols-2 gap-2 text-sm sm:mt-6 sm:grid-cols-4 sm:gap-4">
            <div className="rounded-lg bg-card p-3 gold-border sm:p-4">
              <dt className="text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[10px]">Fale</dt>
              <dd className="mt-1 font-display text-base text-primary sm:text-lg">755 / 1064</dd>
            </div>
            <div className="rounded-lg bg-card p-3 gold-border sm:p-4">
              <dt className="text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[10px]">Moc szczytowa</dt>
              <dd className="mt-1 font-display text-base text-primary sm:text-lg">5000 W</dd>
            </div>
            <div className="rounded-lg bg-card p-3 gold-border sm:p-4">
              <dt className="text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[10px]">Plamka</dt>
              <dd className="mt-1 font-display text-base text-primary sm:text-lg">3–24 mm</dd>
            </div>
            <div className="rounded-lg bg-card p-3 gold-border sm:p-4">
              <dt className="text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[10px]">Impuls</dt>
              <dd className="mt-1 font-display text-base text-primary sm:text-lg">0,1–300 ms</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* SPECYFIKACJA */}
      <section className="mt-12 sm:mt-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">Specyfikacja techniczna</span>
            <h2 className="mt-3 text-2xl font-light sm:text-3xl">Podpowiedzi dla platformy CL300</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                saveVisitPrefill({
                  clientName: clientName.trim() || undefined,
                  phototype,
                  area,
                  treatment,
                  recommendation: result,
                  pulseMs,
                  photo: photo ?? undefined,
                });
                void navigate({ to: "/visits/new", search: { from: "cl300" } as never });
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-primary bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              + Karta wizyty (reakcja 0 / 10 / 20 min + zdjęcia)
            </button>
            <Link
              to="/cl300-opis"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary"
            >
              Opis szczegółowy
            </Link>
            <Link
              to="/visits"
              className="inline-flex items-center gap-2 rounded-lg border border-primary/40 bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary"
            >
              Lista kart wizyt
            </Link>
          </div>
        </div>

        {/* Sekcja konfiguracji logo eksportów usunięta — logika zachowana dla generatorów PDF/DOCX. */}
        <div className="mt-5 overflow-hidden rounded-2xl gold-border sm:mt-6">
          <table className="w-full border-collapse text-sm">
            <thead className="bg-primary/10 text-left text-[10px] uppercase tracking-widest text-primary">
              <tr>
                <th className="px-4 py-3 font-medium">Parametr</th>
                <th className="px-4 py-3 font-medium">Wartość</th>
                <th className="hidden px-4 py-3 font-medium sm:table-cell">Znaczenie kliniczne</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60 text-foreground/90">
              {[
                ["Długości fali", "755 nm Aleksandryt + 1064 nm Nd:YAG", "Pełne spektrum fototypów I–VI; synergia absorpcji melaniny, hemoglobiny i wody."],
                ["Moc szczytowa", "5000 W", "Utrzymanie fluencji terapeutycznej przy dużych plamkach bez spadku mocy."],
                ["Rozmiar plamki", "3, 6, 10, 12, 16, 18, 24 mm", "Mniejsze rozpraszanie optyczne, głęboka penetracja przy plamkach 18–24 mm."],
                ["Czas impulsu", "0,1 ms – 300 ms (regulowany)", "Od submilisekundowego Laser Genesis (anti-aging) po koagulację grubych żył."],
                ["Częstotliwość", "0,5 – 10 Hz", "Szybka praca stemplowa lub in-motion; krótszy czas sesji."],
                ["Bank kondensatorów", "88 000 µF (4 × 22 000)", "Prostokątny kształt impulsu, stabilny pik energetyczny."],
                ["Moduły IGBT", "Infineon (Niemcy)", "Powtarzalna dekompresja energii w ułamku sekundy."],
                ["Fluencja Nd:YAG 1064 nm", "1 – 110 J/cm²", "Pełny zakres terapii naczyniowej i przebudowy kolagenu."],
                ["Fluencja Aleksandryt 755 nm", "1 – 60 J/cm²", "Wysokie powinowactwo do melaniny — depilacja, dyschromie."],
                ["Chłodzenie", "Kontaktowe sapphire + obieg wewnętrzny", "Ochrona naskórka, komfort pacjenta przy wysokich energiach."],
              ].map(([param, val, impl]) => (
                <tr key={param} className="bg-card/40">
                  <td className="px-4 py-3 font-medium text-foreground">{param}</td>
                  <td className="px-4 py-3 text-primary">{val}</td>
                  <td className="hidden px-4 py-3 text-xs text-muted-foreground sm:table-cell">{impl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-3">
          <InfoCard
            title="755 nm Aleksandryt"
            text="Wysoka absorpcja przez melaninę. Plamy soczewicowate, piegi, rogowacenie słoneczne, depilacja — szczególnie fototypy I–III. Płytka penetracja, maksymalna koncentracja energii w naskórku i górnej warstwie brodawkowatej."
          />
          <InfoCard
            title="1064 nm Nd:YAG"
            text="Penetracja 3–4 mm do siateczkowatej warstwy skóry właściwej. Niskie powinowactwo do melaniny naskórkowej → bezpieczeństwo dla fototypów IV–VI i skóry opalonej. Cele: hemoglobina, woda tkankowa, kolagen."
          />
          <InfoCard
            title="Impuls 0,1 ms (Laser Genesis)"
            text="Złoty środek między Q-Switched a klasycznym długim impulsem. TRT melanocytu i drobnej kapilary = 0,1 ms — łagodne 40–42 °C w skórze właściwej, ekspresja HSP70, neokolageneza, zero downtime."
          />
        </div>
      </section>

      {/* PARAMETRY */}
      <section className="mt-12 sm:mt-20">
        <div className="mb-8 text-center sm:mb-10">
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">Podpowiedzi</span>
          <h2 className="mt-3 text-2xl font-light sm:text-4xl">Dobierz parametry zabiegu</h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Wybierz fototyp, obszar ciała i typ zabiegu. Sugerowane ustawienia pojawią się poniżej.
          </p>
          <div className="mt-5 flex justify-center sm:mt-6">
            <button
              type="button"
              onClick={() => setScannerOpen(true)}
              className="inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-md border border-primary/50 bg-primary/10 px-5 py-3 text-sm font-medium text-primary transition hover:bg-primary/20 sm:w-auto"
            >
              <span aria-hidden>▣</span> Skanuj kod QR klienta
            </button>
          </div>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1fr_1.2fr]">
          {/* FORM */}
          <div className="space-y-6 rounded-2xl bg-card p-5 gold-border sm:space-y-8 sm:p-8">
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

            <Field label="Obszar ciała">
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {AREAS.map((a) => (
                  <button
                    key={a.value}
                    onClick={() => setArea(a.value)}
                    className={`min-h-12 rounded-md border px-3 py-3 text-sm transition ${
                      area === a.value
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>
            </Field>

            <Field label="Typ zabiegu">
              <select
                value={treatment}
                onChange={(e) => setTreatment(e.target.value as TreatmentType)}
                className="min-h-12 w-full rounded-md border border-border bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none sm:text-sm"
              >
                {["Depilacja", "Naczynia", "Inne"].map((group) => (
                  <optgroup key={group} label={group}>
                    {TREATMENTS.filter((t) => t.group === group).map((t) => (
                      <option key={t.value} value={t.value}>{t.label}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </Field>

            <Field label="Zdjęcie klienta (opcjonalne)">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => handlePickPhoto(e.target.files?.[0])}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="min-h-12 flex-1 rounded-md border border-primary/40 bg-primary/5 px-4 py-3 text-sm text-primary transition hover:bg-primary/10 sm:flex-none"
                >
                  {photo ? "Zmień zdjęcie" : "📷 Zrób / wybierz zdjęcie"}
                </button>
                {photo && (
                  <>
                    <img src={photo} alt="Podgląd zdjęcia pacjenta" loading="lazy" className="h-16 w-16 rounded-md object-cover gold-border" decoding="async" />
                    <button
                      type="button"
                      onClick={() => {
                        setPhoto(null);
                        if (fileRef.current) fileRef.current.value = "";
                      }}
                      className="text-xs text-muted-foreground hover:text-destructive"
                    >
                      Usuń
                    </button>
                  </>
                )}
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                Na urządzeniach mobilnych otworzy się aparat. Zdjęcie jest zmniejszane i zapisywane lokalnie.
              </p>
            </Field>
          </div>

          {/* RESULT */}
          <div className="rounded-2xl bg-gradient-to-br from-card to-background p-5 gold-border gold-glow sm:p-8">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Sugerowane ustawienia</span>
              <PictureCdn fallback={logoAsset} avif={logoAsset__avif} webp={logoAsset__webp} alt="" className="h-8 w-8 opacity-80" />
            </div>

            <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
              <Result label="Długość fali" value={result.wavelength} highlight />
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Result
                  label="Czas impulsu"
                  value={`${formatMs(pulseMs)} ms`}
                  hint={pulseMode === "device"
                    ? `domyślne urządzenia: ${result.pulseWidth}`
                    : `pełen zakres: ${PULSE_MIN}–${PULSE_MAX} ms`}
                />
                <Result label="Rozmiar plamki" value={result.spotSize} />
              </div>
              <Result label="Energia (fluencja)" value={result.fluence} />
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Result label="Częstotliwość" value={result.frequency} />
                <Result label="Chłodzenie" value={result.cooling} />
              </div>

              <PulseInput
                ms={pulseMs}
                input={pulseInput}
                min={activeRange.min}
                max={activeRange.max}
                mode={pulseMode}
                deviceRangeLabel={deviceRange ? `${formatMs(deviceRange.min)}–${formatMs(deviceRange.max)} ms` : null}
                onModeChange={setPulseMode}
                onChange={(raw) => {
                  setPulseInput(raw);
                  const n = Number(raw.replace(",", "."));
                  if (Number.isFinite(n)) setPulseMs(n);
                }}
                onSlider={(n) => {
                  setPulseMs(n);
                  setPulseInput(String(n).replace(".", ","));
                }}
              />
            </div>

            {result.notes.length > 0 && (
              <div className="mt-6 rounded-lg border border-border/60 bg-background/50 p-4 sm:mt-8 sm:p-5">
                <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Wskazówki kliniczne</div>
                <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                  {result.notes.map((n, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* SAVE TO HISTORY */}
            <div className="mt-6 rounded-lg border border-primary/30 bg-primary/5 p-4 sm:mt-8 sm:p-5">
              <div className="text-[10px] uppercase tracking-[0.3em] text-primary">Zapisz w historii</div>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value.slice(0, 80))}
                  placeholder="Imię i nazwisko klienta"
                  maxLength={80}
                  className="min-h-12 flex-1 rounded-md border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-sm"
                  onKeyDown={(e) => e.key === "Enter" && handleSave()}
                />
                <button
                  onClick={handleSave}
                  disabled={!clientName.trim()}
                  className="min-h-12 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {justSavedId ? "Zapisano ✓" : "Zapisz"}
                </button>
              </div>
              <p className="mt-2 text-[11px] text-muted-foreground">
                Wpis zapisywany lokalnie w przeglądarce wraz ze zdjęciem (jeśli dodane), datą i parametrami.
              </p>
            </div>

            <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
              Wartości referencyjne wg instrukcji CL300. Zawsze wykonaj test plamki.
              Urządzenie obsługiwane wyłącznie przez przeszkolony personel.
            </p>
          </div>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="mt-16 sm:mt-24">
        <div className="mb-6 flex items-end justify-between sm:mb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] text-primary sm:text-[11px]">Historia</span>
            <h2 className="mt-2 text-2xl font-light sm:text-3xl">Zapisane konfiguracje</h2>
          </div>
          {history.entries.length > 0 && (
            <button
              onClick={() => {
                if (confirm("Usunąć całą historię?")) history.clear();
              }}
              className="text-xs text-muted-foreground hover:text-destructive"
            >
              Wyczyść wszystko
            </button>
          )}
        </div>

        {history.entries.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border/60 p-8 text-center text-sm text-muted-foreground sm:p-12">
            Brak zapisanych konfiguracji. Wprowadź imię klienta powyżej i kliknij „Zapisz".
          </div>
        ) : (
          <div className="grid gap-4">
            {history.entries.map((e) => (
              <HistoryCard
                key={e.id}
                entry={e}
                onLoad={loadEntry}
                onRemove={history.remove}
                onShowQR={() => setQrEntry(e)}
              />
            ))}
          </div>
        )}
      </section>

      {qrEntry && <QRModal entry={qrEntry} onClose={() => setQrEntry(null)} />}
      {scannerOpen && (
        <ScannerModal
          onClose={() => setScannerOpen(false)}
          onDecoded={handleQRDecoded}
        />
      )}

      {/* STICKY MOBILE SAVE BAR */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-primary/30 bg-background/95 px-3 py-3 backdrop-blur-xl sm:hidden">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value.slice(0, 80))}
            placeholder="Imię klienta"
            maxLength={80}
            className="min-h-12 flex-1 rounded-md border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            onKeyDown={(e) => e.key === "Enter" && handleSave()}
          />
          <button
            onClick={handleSave}
            disabled={!clientName.trim()}
            className="min-h-12 shrink-0 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {justSavedId ? "✓ Zapisano" : "Zapisz"}
          </button>
        </div>
      </div>
    </main>
  );
}

const TREATMENT_LABELS: Record<TreatmentType, string> = {
  "hair-fine": "Depilacja — włos cienki",
  "hair-medium": "Depilacja — włos średni",
  "hair-coarse": "Depilacja — włos gruby",
  "telangiectasia": "Teleangiektazje twarzy",
  "leg-veins": "Naczynia kończyn dolnych",
  "hemangioma": "Naczyniaki",
  "onychomycosis": "Grzybica paznokci",
  "rejuvenation": "Odmładzanie / fotoodmładzanie",
};

const AREA_LABELS: Record<BodyArea, string> = {
  "face": "Twarz",
  "upper-lip": "Wąsik / broda",
  "axilla": "Pachy",
  "bikini": "Bikini",
  "arms": "Ramiona",
  "legs": "Nogi",
  "trunk": "Tułów",
  "back": "Plecy",
};

function HistoryCard({
  entry,
  onLoad,
  onRemove,
  onShowQR,
}: {
  entry: HistoryEntry;
  onLoad: (e: HistoryEntry) => void;
  onRemove: (id: string) => void;
  onShowQR: () => void;
}) {
  const date = new Date(entry.date);
  const formatted = date.toLocaleString("pl-PL", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });

  return (
    <article className="rounded-xl bg-card p-4 gold-border transition hover:gold-glow sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          {entry.photo && (
            <img src={entry.photo} alt={entry.patientName} loading="lazy" className="h-16 w-16 shrink-0 rounded-md object-cover gold-border sm:h-20 sm:w-20" decoding="async" />
          )}
          <div className="min-w-0">
            <h3 className="truncate font-display text-lg text-primary sm:text-xl">{entry.patientName}</h3>
            <div className="mt-1 text-xs text-muted-foreground">
              {formatted}
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              Fototyp {entry.phototype} · {AREA_LABELS[entry.area]} · {TREATMENT_LABELS[entry.treatment]}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:flex sm:gap-2">
          <button
            onClick={onShowQR}
            className="min-h-10 rounded-md border border-primary/40 px-3 py-2 text-xs text-primary transition hover:bg-primary/10"
          >
            QR
          </button>
          <button
            onClick={() => onLoad(entry)}
            className="min-h-10 rounded-md border border-primary/40 px-3 py-2 text-xs text-primary transition hover:bg-primary/10"
          >
            Wczytaj
          </button>
          <button
            onClick={() => {
              if (confirm(`Usunąć wpis dla "${entry.patientName}"?`)) onRemove(entry.id);
            }}
            className="min-h-10 rounded-md border border-border px-3 py-2 text-xs text-muted-foreground transition hover:border-destructive hover:text-destructive"
          >
            Usuń
          </button>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        <Param label="Fala" value={entry.recommendation.wavelength} />
        <Param label="Impuls" value={entry.recommendation.pulseWidth} />
        <Param label="Plamka" value={entry.recommendation.spotSize} />
        <Param label="Fluencja" value={entry.recommendation.fluence} />
        <Param label="Częstotliwość" value={entry.recommendation.frequency} />
        <Param label="Chłodzenie" value={entry.recommendation.cooling} />
      </dl>
    </article>
  );
}

function QRModal({ entry, onClose }: { entry: HistoryEntry; onClose: () => void }) {
  const [qrUrl, setQrUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Compact payload — photo nie mieści się w QR, więc pomijamy
  const payload = useMemo(() => ({
    v: 1,
    dev: "CL300",
    n: entry.patientName,
    d: entry.date,
    ph: entry.phototype,
    a: entry.area,
    t: entry.treatment,
    r: {
      w: entry.recommendation.wavelength,
      p: entry.recommendation.pulseWidth,
      s: entry.recommendation.spotSize,
      f: entry.recommendation.fluence,
      hz: entry.recommendation.frequency,
      c: entry.recommendation.cooling,
    },
  }), [entry]);

  useEffect(() => {
    const json = JSON.stringify(payload);
    QRCode.toDataURL(json, {
      errorCorrectionLevel: "M",
      margin: 2,
      width: 512,
      color: { dark: "#0a0a0a", light: "#f5f0e0" },
    })
      .then(setQrUrl)
      .catch((e) => setError(String(e)));
  }, [payload]);

  const download = () => {
    if (!qrUrl) return;
    const a = document.createElement("a");
    a.href = qrUrl;
    a.download = `qr-${entry.patientName.replace(/\s+/g, "_")}-${entry.id.slice(0, 6)}.png`;
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-card p-8 gold-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Kod QR</span>
            <h3 className="mt-2 font-display text-2xl text-primary">{entry.patientName}</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Zeskanuj telefonem, aby odczytać dane zabiegu.
            </p>
          </div>
          <button type="button" aria-label="Zamknij" onClick={onClose} className="text-2xl leading-none text-muted-foreground hover:text-primary">×</button>

        </div>

        <div className="mt-6 flex items-center justify-center rounded-xl bg-[#f5f0e0] p-4">
          {error && <div className="text-sm text-destructive">{error}</div>}
          {!error && !qrUrl && <div className="text-sm text-muted-foreground">Generowanie…</div>}
          {qrUrl && <img src={qrUrl} alt="QR" loading="lazy" className="h-72 w-72" decoding="async" />}
        </div>

        <div className="mt-5 flex gap-2">
          <button
            onClick={download}
            disabled={!qrUrl}
            className="flex-1 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-40"
          >
            Pobierz PNG
          </button>
          <button
            onClick={onClose}
            className="rounded-md border border-border px-4 py-2.5 text-sm text-muted-foreground transition hover:text-foreground"
          >
            Zamknij
          </button>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
          QR zawiera imię klienta i parametry zabiegu (bez zdjęcia — zdjęcie pozostaje
          w historii lokalnej przeglądarki). Zeskanuj kod, aby błyskawicznie wczytać
          ustawienia do aplikacji.
        </p>
      </div>
    </div>
  );
}

function Param({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md bg-background/60 p-3">
      <dt className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-xs text-foreground">{value}</dd>
    </div>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-4 sm:p-5">
      <div className="text-[10px] uppercase tracking-[0.3em] text-primary">{title}</div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">{text}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 text-[10px] uppercase tracking-[0.3em] text-primary">{label}</div>
      {children}
    </div>
  );
}

function Result({
  label, value, highlight, hint,
}: { label: string; value: string; highlight?: boolean; hint?: string }) {
  return (
    <div className={`rounded-lg p-4 ${highlight ? "bg-primary/10 border border-primary/30" : "bg-background/60 border border-border/60"}`}>
      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{label}</div>
      <div className={`mt-1.5 font-display ${highlight ? "text-2xl text-primary" : "text-lg text-foreground"}`}>{value}</div>
      {hint && <div className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground/80">{hint}</div>}
    </div>
  );
}

const PULSE_MIN = 0.5;
const PULSE_MAX = 60;
const PULSE_STEP = 0.1;

function formatMs(n: number): string {
  const r = Math.round(n * 10) / 10;
  return (Number.isInteger(r) ? r.toFixed(0) : r.toFixed(1)).replace(".", ",");
}

/** Parse strings like "10–20 ms", "3–10 ms", "20 ms" → {min, max}. */
function parsePulseRange(raw: string): { min: number; max: number } | null {
  const m = raw.match(/(\d+(?:[.,]\d+)?)\s*(?:[-–—]\s*(\d+(?:[.,]\d+)?))?\s*ms/i);
  if (!m) return null;
  const min = Number(m[1].replace(",", "."));
  const max = m[2] ? Number(m[2].replace(",", ".")) : min;
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  return { min: Math.min(min, max), max: Math.max(min, max) };
}

function validatePulse(
  raw: string,
  range: { min: number; max: number },
): { ok: boolean; value?: number; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === "") return { ok: false, error: "Podaj wartość w milisekundach (ms)." };
  const unitMatch = trimmed.match(/[a-zA-Zµμ]+\s*$/);
  if (unitMatch && unitMatch[0].toLowerCase() !== "ms") {
    return { ok: false, error: `Nieprawidłowa jednostka „${unitMatch[0]}". Wymagane: ms.` };
  }
  const numeric = trimmed.replace(/\s*ms\s*$/i, "").replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(numeric)) {
    return { ok: false, error: "Wartość musi być liczbą (np. 12 lub 0,5)." };
  }
  const n = Number(numeric);
  if (!Number.isFinite(n)) return { ok: false, error: "Nieprawidłowa liczba." };
  if (n < range.min) return { ok: false, value: n, error: `Minimum w tym trybie to ${formatMs(range.min)} ms.` };
  if (n > range.max) return { ok: false, value: n, error: `Maksimum w tym trybie to ${formatMs(range.max)} ms.` };
  const rounded = Math.round(n * 10) / 10;
  if (Math.abs(rounded - n) > 1e-9) {
    return { ok: false, value: n, error: "Krok to 0,1 ms (np. 0,5; 1,2; 10,0)." };
  }
  return { ok: true, value: rounded };
}

function PulseInput({
  ms, input, min, max, mode, deviceRangeLabel, onModeChange, onChange, onSlider,
}: {
  ms: number;
  input: string;
  min: number;
  max: number;
  mode: "extended" | "device";
  deviceRangeLabel: string | null;
  onModeChange: (m: "extended" | "device") => void;
  onChange: (raw: string) => void;
  onSlider: (n: number) => void;
}) {
  const v = validatePulse(input, { min, max });
  const inRange = ms >= min && ms <= max;
  const deviceDisabled = !deviceRangeLabel;
  return (
    <div className="rounded-lg border border-border/60 bg-background/60 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label htmlFor="pulse-ms" className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Ręczny czas impulsu
        </label>
        <div className="inline-flex overflow-hidden rounded-md border border-border text-[10px] uppercase tracking-wide">
          <button
            type="button"
            onClick={() => !deviceDisabled && onModeChange("device")}
            disabled={deviceDisabled}
            aria-pressed={mode === "device"}
            className={`px-3 py-1.5 transition ${
              mode === "device"
                ? "bg-primary text-primary-foreground"
                : "bg-background text-muted-foreground hover:text-foreground"
            } disabled:opacity-40 disabled:cursor-not-allowed`}
            title={deviceRangeLabel ? `Domyślny zakres dla tego wskazania: ${deviceRangeLabel}` : "Brak domyślnego zakresu"}
          >
            Domyślne urządzenia{deviceRangeLabel ? ` · ${deviceRangeLabel}` : ""}
          </button>
          <button
            type="button"
            onClick={() => onModeChange("extended")}
            aria-pressed={mode === "extended"}
            className={`px-3 py-1.5 transition ${
              mode === "extended"
                ? "bg-primary text-primary-foreground"
                : "bg-background text-muted-foreground hover:text-foreground"
            }`}
          >
            Pełen zakres · {PULSE_MIN}–{PULSE_MAX} ms
          </button>
        </div>
      </div>

      <div className="mt-3 flex items-stretch gap-2">
        <input
          id="pulse-ms"
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          step={PULSE_STEP}
          value={input}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!v.ok}
          aria-describedby="pulse-ms-help"
          className={`min-h-12 w-32 rounded-md border bg-background px-3 py-2 text-base text-foreground focus:outline-none ${
            v.ok ? "border-border focus:border-primary" : "border-destructive focus:border-destructive"
          }`}
        />
        <span className="flex items-center rounded-md border border-border bg-card px-3 text-sm text-muted-foreground">
          ms
        </span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={PULSE_STEP}
        value={inRange ? ms : min}
        onChange={(e) => onSlider(Number(e.target.value))}
        className="mt-3 w-full accent-primary"
        aria-label="Suwak czasu impulsu"
      />
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        <span>{formatMs(min)} ms</span>
        <span>{formatMs(max)} ms</span>
      </div>



      <p
        id="pulse-ms-help"
        className={`mt-2 text-[11px] ${v.ok ? "text-muted-foreground" : "text-destructive"}`}
      >
        {v.ok
          ? `Wybrano ${v.value?.toString().replace(".", ",")} ms.`
          : v.error}
      </p>
    </div>
  );
}



function ScannerModal({
  onClose,
  onDecoded,
}: {
  onClose: () => void;
  onDecoded: (payload: QRPayload) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const rafRef = useRef<number | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("Uruchamianie aparatu…");

  const handleRaw = useCallback((raw: string) => {
    const parsed = parseQRPayload(raw);
    if (!parsed) {
      setError("Kod QR nie pochodzi z aplikacji CL300.");
      return false;
    }
    onDecoded(parsed);
    return true;
  }, [onDecoded]);

  // Live camera scan loop
  useEffect(() => {
    let stopped = false;

    const stop = () => {
      stopped = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    };

    const start = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          setError("Aparat niedostępny w tej przeglądarce. Wczytaj obraz z kodem QR.");
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (stopped) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        const video = videoRef.current!;
        video.srcObject = stream;
        await video.play();
        setStatus("Skieruj aparat na kod QR…");

        const canvas = canvasRef.current!;
        const ctx = canvas.getContext("2d", { willReadFrequently: true })!;

        const tick = () => {
          if (stopped) return;
          if (video.readyState === video.HAVE_ENOUGH_DATA) {
            const w = video.videoWidth;
            const h = video.videoHeight;
            if (w && h) {
              canvas.width = w;
              canvas.height = h;
              ctx.drawImage(video, 0, 0, w, h);
              const imgData = ctx.getImageData(0, 0, w, h);
              const code = jsQR(imgData.data, w, h, { inversionAttempts: "dontInvert" });
              if (code?.data) {
                if (handleRaw(code.data)) {
                  stop();
                  return;
                }
              }
            }
          }
          rafRef.current = requestAnimationFrame(tick);
        };
        rafRef.current = requestAnimationFrame(tick);
      } catch (err) {
        console.error(err);
        setError("Brak dostępu do aparatu. Wczytaj obraz z kodem QR lub zezwól na kamerę.");
      }
    };

    start();
    return stop;
  }, [handleRaw]);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setError(null);
    try {
      const bitmap = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = bitmap.width;
      canvas.height = bitmap.height;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(bitmap, 0, 0);
      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(imgData.data, canvas.width, canvas.height);
      if (!code?.data) {
        setError("Nie znaleziono kodu QR na obrazie.");
        return;
      }
      handleRaw(code.data);
    } catch (err) {
      console.error(err);
      setError("Nie udało się odczytać obrazu.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-card p-6 gold-border"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Skaner QR</span>
            <h3 className="mt-2 font-display text-2xl text-primary">Wczytaj dane klienta</h3>
          </div>
          <button type="button" aria-label="Zamknij skaner" onClick={onClose} className="text-2xl leading-none text-muted-foreground hover:text-primary">×</button>
        </div>

        <div className="relative mt-5 overflow-hidden rounded-xl bg-black aspect-square gold-border">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            playsInline
            muted
          />
          <canvas ref={canvasRef} className="hidden" />
          <div className="pointer-events-none absolute inset-8 rounded-lg border-2 border-primary/70" />
        </div>

        {!error && (
          <p className="mt-3 text-center text-xs text-muted-foreground">{status}</p>
        )}
        {error && (
          <p className="mt-3 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-center text-xs text-destructive">
            {error}
          </p>
        )}

        <div className="mt-5">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full rounded-md border border-primary/40 bg-primary/5 px-4 py-2.5 text-sm text-primary transition hover:bg-primary/10"
          >
            …lub wczytaj obraz z kodem QR
          </button>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
          Po odczytaniu kodu fototyp, obszar, typ zabiegu i imię klienta zostaną
          automatycznie wczytane do aplikacji.
        </p>
      </div>
    </div>
  );
}
