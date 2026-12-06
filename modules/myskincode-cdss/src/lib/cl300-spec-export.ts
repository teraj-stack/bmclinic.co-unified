import jsPDF from "jspdf";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  ShadingType,
  Header,
  Footer,
  ImageRun,
  TabStopType,
  TabStopPosition,
} from "docx";
import logoUrl from "@/assets/bujok-logo.webp";
import { setupPdfFonts, PDF_FONT_FALLBACK, PDF_FONT_FAMILY } from "@/lib/pdf-fonts";

let FONT: string = PDF_FONT_FALLBACK;


export const CL300_SPECS: Array<[string, string, string]> = [
  ["Długości fali", "755 nm Aleksandryt + 1064 nm Nd:YAG", "Pełne spektrum fototypów I–VI; synergia melaniny, hemoglobiny i wody."],
  ["Moc szczytowa", "5000 W", "Utrzymanie fluencji przy dużych plamkach bez spadku mocy."],
  ["Rozmiar plamki", "3, 6, 10, 12, 16, 18, 24 mm", "Mniejsze rozpraszanie optyczne, głęboka penetracja 18–24 mm."],
  ["Czas impulsu", "0,1 ms – 300 ms", "Od submilisekundowego Laser Genesis po koagulację grubych żył."],
  ["Częstotliwość", "0,5 – 10 Hz", "Praca stemplowa lub in-motion; krótszy czas sesji."],
  ["Bank kondensatorów", "88 000 µF (4 × 22 000)", "Prostokątny kształt impulsu, stabilny pik energetyczny."],
  ["Moduły IGBT", "Infineon (Niemcy)", "Powtarzalna dekompresja energii w ułamku sekundy."],
  ["Fluencja Nd:YAG 1064 nm", "1 – 110 J/cm²", "Pełny zakres terapii naczyniowej i przebudowy kolagenu."],
  ["Fluencja Aleksandryt 755 nm", "1 – 60 J/cm²", "Wysokie powinowactwo do melaniny — depilacja, dyschromie."],
  ["Chłodzenie", "Sapphire kontaktowe + obieg wewnętrzny", "Ochrona naskórka, komfort pacjenta przy wysokich energiach."],
];

export const CL300_WAVELENGTHS = [
  {
    title: "755 nm Aleksandryt",
    text: "Wysoka absorpcja przez melaninę. Plamy soczewicowate, piegi, rogowacenie słoneczne, depilacja — szczególnie fototypy I–III. Płytka penetracja, maksymalna koncentracja energii w naskórku i górnej warstwie brodawkowatej.",
  },
  {
    title: "1064 nm Nd:YAG",
    text: "Penetracja 3–4 mm do siateczkowatej warstwy skóry właściwej. Niskie powinowactwo do melaniny naskórkowej — bezpieczeństwo dla fototypów IV–VI i skóry opalonej. Cele: hemoglobina, woda tkankowa, kolagen.",
  },
  {
    title: "Impuls 0,1 ms (Laser Genesis)",
    text: "Złoty środek między Q-Switched a klasycznym długim impulsem. TRT melanocytu i drobnej kapilary = 0,1 ms — łagodne 40–42 °C w skórze właściwej, ekspresja HSP70, neokolageneza, zero downtime.",
  },
];

const INTRO =
  "Dwufalowa platforma 755 nm Aleksandryt + 1064 nm Nd:YAG z mocą szczytową 5000 W. Bank kondensatorów 88 000 µF (4×22 000) i moduły IGBT Infineon utrzymują prostokątny kształt impulsu nawet przy plamce 24 mm. Submilisekundowy impuls 0,1 ms (Laser Genesis) indukuje neokolagenezę bez okresu rekonwalescencji — depilacja, naczynia, naczyniaki, grzybica paznokci, fotoodmładzanie i resurfacing „zero downtime\".";

const PL_MAP: Record<string, string> = {
  ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
  Ą: "A", Ć: "C", Ę: "E", Ł: "L", Ń: "N", Ó: "O", Ś: "S", Ź: "Z", Ż: "Z",
  "–": "-", "—": "-", "„": '"', "\u201d": '"', "\u2019": "'", µ: "u", "°": " deg ", "²": "2",
};
const ascii = (s: string) =>
  FONT === PDF_FONT_FAMILY
    ? (s ?? "")
    : s.replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ–—„""'µ°²]/g, (c) => PL_MAP[c] ?? c);

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// Wczytanie i przeskalowanie logo do rozsądnego rozmiaru (256 px),
// aby nie pompować plików PDF/DOCX wielkim oryginałem 1024 px.
const LOGO_STORAGE_KEY = "cl300:logo";
const LOGO_FIT_KEY = "cl300:logoFit";
const LOGO_ROT_KEY = "cl300:logoRotation";
const LOGO_CROP_KEY = "cl300:logoCrop";
// Mapa per-logo: { [hashSrc]: { rotation, crop } } — pozwala zapamiętać
// indywidualne ustawienia obrotu/przycięcia dla każdego wgranego pliku.
const LOGO_SETTINGS_MAP_KEY = "cl300:logoSettingsByLogo";

export type LogoFit = "fit-width" | "original" | "auto-crop";
export type LogoRotation = 0 | 90 | 180 | 270;
/** Crop wyrażony jako odsetki (0..1) odcinane z każdego boku ORYGINAŁU (przed obrotem). */
export interface LogoCrop {
  top: number;
  right: number;
  bottom: number;
  left: number;
}
export const DEFAULT_CROP: LogoCrop = { top: 0, right: 0, bottom: 0, left: 0 };

export function setCustomLogo(dataUrl: string | null) {
  try {
    if (dataUrl) localStorage.setItem(LOGO_STORAGE_KEY, dataUrl);
    else localStorage.removeItem(LOGO_STORAGE_KEY);
  } catch {
    /* ignore */
  }
  logoCache = null;
}
export function getCustomLogo(): string | null {
  try {
    return localStorage.getItem(LOGO_STORAGE_KEY);
  } catch {
    return null;
  }
}
export function setLogoFit(mode: LogoFit) {
  try {
    localStorage.setItem(LOGO_FIT_KEY, mode);
  } catch {
    /* ignore */
  }
  logoCache = null;
}
export function getLogoFit(): LogoFit {
  try {
    const v = localStorage.getItem(LOGO_FIT_KEY) as LogoFit | null;
    if (v === "fit-width" || v === "original" || v === "auto-crop") return v;
  } catch {
    /* ignore */
  }
  return "original";
}
export function setLogoRotation(r: LogoRotation) {
  try {
    localStorage.setItem(LOGO_ROT_KEY, String(r));
  } catch {
    /* ignore */
  }
  logoCache = null;
}
export function getLogoRotation(): LogoRotation {
  try {
    const v = Number(localStorage.getItem(LOGO_ROT_KEY));
    if (v === 0 || v === 90 || v === 180 || v === 270) return v;
  } catch {
    /* ignore */
  }
  return 0;
}
function clampCropSide(n: unknown) {
  const v = typeof n === "number" ? n : Number(n);
  if (!Number.isFinite(v)) return 0;
  return Math.max(0, Math.min(0.9, v));
}
export function setLogoCrop(c: LogoCrop) {
  const safe: LogoCrop = {
    top: clampCropSide(c.top),
    right: clampCropSide(c.right),
    bottom: clampCropSide(c.bottom),
    left: clampCropSide(c.left),
  };
  if (safe.top + safe.bottom > 0.9) safe.bottom = Math.max(0, 0.9 - safe.top);
  if (safe.left + safe.right > 0.9) safe.right = Math.max(0, 0.9 - safe.left);
  try {
    localStorage.setItem(LOGO_CROP_KEY, JSON.stringify(safe));
  } catch {
    /* ignore */
  }
  logoCache = null;
}
export function getLogoCrop(): LogoCrop {
  try {
    const raw = localStorage.getItem(LOGO_CROP_KEY);
    if (!raw) return { ...DEFAULT_CROP };
    const p = JSON.parse(raw);
    return {
      top: clampCropSide(p?.top),
      right: clampCropSide(p?.right),
      bottom: clampCropSide(p?.bottom),
      left: clampCropSide(p?.left),
    };
  } catch {
    return { ...DEFAULT_CROP };
  }
}

// ── Per-logo settings (rotacja + crop zapamiętane dla każdego wgranego pliku) ──
export interface PerLogoSettings {
  rotation: LogoRotation;
  crop: LogoCrop;
}
function hashLogoSrc(s: string): string {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36) + ":" + s.length.toString(36);
}
function readSettingsMap(): Record<string, PerLogoSettings> {
  try {
    const raw = localStorage.getItem(LOGO_SETTINGS_MAP_KEY);
    if (!raw) return {};
    const p = JSON.parse(raw);
    return p && typeof p === "object" ? (p as Record<string, PerLogoSettings>) : {};
  } catch {
    return {};
  }
}
function writeSettingsMap(m: Record<string, PerLogoSettings>) {
  try {
    localStorage.setItem(LOGO_SETTINGS_MAP_KEY, JSON.stringify(m));
  } catch {
    /* ignore */
  }
}
function normalizeSettings(v: Partial<PerLogoSettings> | undefined): PerLogoSettings {
  const r = Number(v?.rotation);
  const rotation: LogoRotation = r === 90 || r === 180 || r === 270 ? r : 0;
  const c = v?.crop;
  return {
    rotation,
    crop: {
      top: clampCropSide(c?.top),
      right: clampCropSide(c?.right),
      bottom: clampCropSide(c?.bottom),
      left: clampCropSide(c?.left),
    },
  };
}
export function getLogoSettingsFor(src: string): PerLogoSettings {
  const map = readSettingsMap();
  const key = hashLogoSrc(src);
  if (map[key]) return normalizeSettings(map[key]);
  // Jednorazowa migracja starych pojedynczych kluczy na bieżące logo.
  try {
    const legacyRot = localStorage.getItem(LOGO_ROT_KEY);
    const legacyCrop = localStorage.getItem(LOGO_CROP_KEY);
    if (legacyRot !== null || legacyCrop !== null) {
      const migrated = normalizeSettings({
        rotation: Number(legacyRot) as LogoRotation,
        crop: legacyCrop ? JSON.parse(legacyCrop) : DEFAULT_CROP,
      });
      map[key] = migrated;
      writeSettingsMap(map);
      return migrated;
    }
  } catch {
    /* ignore */
  }
  return { rotation: 0, crop: { ...DEFAULT_CROP } };
}
export function setLogoSettingsFor(src: string, partial: Partial<PerLogoSettings>) {
  const map = readSettingsMap();
  const key = hashLogoSrc(src);
  const cur = map[key]
    ? normalizeSettings(map[key])
    : { rotation: 0 as LogoRotation, crop: { ...DEFAULT_CROP } };
  const next = normalizeSettings({
    rotation: partial.rotation ?? cur.rotation,
    crop: partial.crop ?? cur.crop,
  });
  map[key] = next;
  writeSettingsMap(map);
  // Dla zgodności z poprzednim API — odśwież też globalne klucze (używane przez loadLogo).
  try {
    localStorage.setItem(LOGO_ROT_KEY, String(next.rotation));
    localStorage.setItem(LOGO_CROP_KEY, JSON.stringify(next.crop));
  } catch {
    /* ignore */
  }
  logoCache = null;
}

// Wykryj prostokąt nieprzezroczystej / niebiałej treści — używane dla auto-crop.
function detectContentBox(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const img = ctx.getImageData(0, 0, w, h).data;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      const a = img[i + 3];
      const r = img[i], g = img[i + 1], b = img[i + 2];
      const isBg = a < 8 || (r > 245 && g > 245 && b > 245);
      if (!isBg) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return { x: 0, y: 0, w, h };
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

interface LogoCacheEntry {
  dataUrl: string;
  bytes: Uint8Array;
  w: number;
  h: number;
  key: string;
}
let logoCache: LogoCacheEntry | null = null;

/** Wygeneruj przetworzony podgląd logo (rotacja + crop ręczny + auto-crop) jako dataURL.
 *  Używane do podglądu w UI bez konieczności pisania do localStorage. */
export async function renderLogoPreview(
  src: string,
  rotation: LogoRotation,
  crop: LogoCrop,
  fit: LogoFit,
): Promise<string> {
  const out = await processLogo(src, rotation, crop, fit);
  return out.dataUrl;
}

async function processLogo(
  src: string,
  rotation: LogoRotation,
  crop: LogoCrop,
  fit: LogoFit,
): Promise<{ canvas: HTMLCanvasElement; dataUrl: string; w: number; h: number }> {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = src;
  await new Promise<void>((res, rej) => {
    img.onload = () => res();
    img.onerror = () => rej(new Error("logo load failed"));
  });

  // 1) Skala do max 256 px po dłuższej krawędzi.
  const target = 256;
  const scale = Math.min(target / img.width, target / img.height, 1);
  const sw = Math.max(1, Math.round(img.width * scale));
  const sh = Math.max(1, Math.round(img.height * scale));
  const base = document.createElement("canvas");
  base.width = sw;
  base.height = sh;
  base.getContext("2d")!.drawImage(img, 0, 0, sw, sh);

  // 2) Crop ręczny (na podstawie odsetków oryginału — przed obrotem).
  const cx = Math.round(sw * crop.left);
  const cy = Math.round(sh * crop.top);
  const cw = Math.max(1, Math.round(sw * (1 - crop.left - crop.right)));
  const ch = Math.max(1, Math.round(sh * (1 - crop.top - crop.bottom)));
  const cropped = document.createElement("canvas");
  cropped.width = cw;
  cropped.height = ch;
  cropped.getContext("2d")!.drawImage(base, cx, cy, cw, ch, 0, 0, cw, ch);

  // 3) Obrót 0/90/180/270.
  let rotated: HTMLCanvasElement = cropped;
  if (rotation !== 0) {
    const rot = document.createElement("canvas");
    const swap = rotation === 90 || rotation === 270;
    rot.width = swap ? ch : cw;
    rot.height = swap ? cw : ch;
    const rctx = rot.getContext("2d")!;
    rctx.translate(rot.width / 2, rot.height / 2);
    rctx.rotate((rotation * Math.PI) / 180);
    rctx.drawImage(cropped, -cw / 2, -ch / 2);
    rotated = rot;
  }

  // 4) Auto-crop (usuń przezroczyste / białe marginesy).
  let finalCanvas: HTMLCanvasElement = rotated;
  let w = rotated.width;
  let h = rotated.height;
  if (fit === "auto-crop") {
    const ctx = rotated.getContext("2d")!;
    const box = detectContentBox(ctx, w, h);
    if (box.w > 0 && box.h > 0 && (box.w < w || box.h < h)) {
      const ac = document.createElement("canvas");
      ac.width = box.w;
      ac.height = box.h;
      ac.getContext("2d")!.drawImage(rotated, box.x, box.y, box.w, box.h, 0, 0, box.w, box.h);
      finalCanvas = ac;
      w = box.w;
      h = box.h;
    }
  }

  const dataUrl = finalCanvas.toDataURL("image/png");
  return { canvas: finalCanvas, dataUrl, w, h };
}

async function loadLogo(): Promise<LogoCacheEntry> {
  const fit = getLogoFit();
  const src = getCustomLogo() ?? logoUrl;
  // Per-logo: ustawienia obrotu i przycięcia zapamiętane dla tego konkretnego pliku.
  const settings = getLogoSettingsFor(src);
  const rotation = settings.rotation;
  const crop = settings.crop;
  const key = `${src.length}:${fit}:${rotation}:${crop.top}|${crop.right}|${crop.bottom}|${crop.left}`;
  if (logoCache && logoCache.key === key) return logoCache;
  const out = await processLogo(src, rotation, crop, fit);
  const bin = atob(out.dataUrl.split(",")[1]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  logoCache = { dataUrl: out.dataUrl, bytes, w: out.w, h: out.h, key };
  return logoCache;
}

// Wymiary loga dla nagłówka/stopki PDF w mm zależnie od trybu dopasowania.
function pdfLogoDims(aspect: number, fit: LogoFit) {
  if (fit === "fit-width") {
    // Pasek o szerokości 70 mm w nagłówku, ograniczony do 22 mm wysokości.
    const maxW = 70, maxH = 22;
    let w = maxW;
    let h = w / aspect;
    if (h > maxH) { h = maxH; w = h * aspect; }
    const fw = 40, fmaxH = 12;
    let fW = fw, fH = fw / aspect;
    if (fH > fmaxH) { fH = fmaxH; fW = fH * aspect; }
    return { headerW: w, headerH: h, footerW: fW, footerH: fH };
  }
  // original i auto-crop: stałe wysokości, szerokość proporcjonalna.
  const hH = 14, fH = 7;
  return { headerW: hH * aspect, headerH: hH, footerW: fH * aspect, footerH: fH };
}

// Szerokość loga w pikselach dla DOCX zależnie od trybu.
function docxLogoWidthPx(fit: LogoFit) {
  if (fit === "fit-width") return { header: 220, footer: 110 };
  return { header: 48, footer: 24 };
}

export async function exportCL300Pdf() {
  const logo = await loadLogo();
  const doc = new jsPDF({ unit: "mm", format: "a4" });
  FONT = await setupPdfFonts(doc);
  const W = 210;

  const H = 297;
  const M = 15;

  const logoAspect = logo.w / logo.h;
  const dims = pdfLogoDims(logoAspect, getLogoFit());
  const headerLogoH = dims.headerH;
  const headerLogoW = dims.headerW;
  const footerLogoH = dims.footerH;
  const footerLogoW = dims.footerW;

  // Linie separatora; logo wyrównane do dolnej krawędzi paska, by przy fit-width
  // nie wchodziło na tekst.
  const headerLineY = Math.max(27, 12 + headerLogoH);
  const footerLineY = H - Math.max(16, 4 + footerLogoH);

  const drawHeader = () => {
    doc.addImage(logo.dataUrl, "PNG", M, headerLineY - headerLogoH - 2, headerLogoW, headerLogoH);
    doc.setFont(FONT, "bold");
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.text("Bujok Medical", W - M, headerLineY - 11, { align: "right" });
    doc.setFont(FONT, "normal");
    doc.setFontSize(8);
    doc.setTextColor(130);
    doc.text(ascii("Podpowiedzi dla urządzeń medycyny estetycznej"), W - M, headerLineY - 6, { align: "right" });
    doc.setDrawColor(220);
    doc.line(M, headerLineY, W - M, headerLineY);
    doc.setTextColor(0);
  };
  const drawFooter = (pageNum: number, pageCount: number) => {
    doc.setDrawColor(220);
    doc.line(M, footerLineY, W - M, footerLineY);
    doc.addImage(logo.dataUrl, "PNG", M, footerLineY + 2, footerLogoW, footerLogoH);
    doc.setFont(FONT, "normal");
    doc.setFontSize(8);
    doc.setTextColor(130);
    const textY = footerLineY + 2 + footerLogoH / 2 + 1;
    doc.text(
      ascii(`Bujok Medical · ${new Date().toLocaleDateString("pl-PL")}`),
      M + footerLogoW + 3,
      textY,
    );
    doc.text(`${pageNum} / ${pageCount}`, W - M, textY, { align: "right" });
    doc.setTextColor(0);
  };

  // ── treść ──
  drawHeader();
  let y = headerLineY + 9;

  doc.setFont(FONT, "bold");
  doc.setFontSize(20);
  doc.text("Laser CL300", M, y);
  y += 7;
  doc.setFont(FONT, "normal");
  doc.setFontSize(10);
  doc.setTextColor(110);
  doc.text(ascii("Platforma dwufalowa 755 / 1064 nm — Laser Genesis"), M, y);
  doc.setTextColor(0);
  y += 8;

  doc.setFontSize(11);
  const introLines = doc.splitTextToSize(ascii(INTRO), W - 2 * M);
  doc.text(introLines, M, y);
  y += introLines.length * 5 + 5;

  doc.setFont(FONT, "bold");
  doc.setFontSize(12);
  doc.text("Specyfikacja techniczna", M, y);
  y += 5;

  const colX = [M, M + 55, M + 115];
  const colW = [55, 60, W - M - (M + 115)];
  doc.setFontSize(9);
  doc.setFillColor(235, 220, 180);
  doc.rect(M, y, W - 2 * M, 7, "F");
  doc.text("Parametr", colX[0] + 2, y + 5);
  doc.text(ascii("Wartość"), colX[1] + 2, y + 5);
  doc.text(ascii("Znaczenie kliniczne"), colX[2] + 2, y + 5);
  y += 7;

  const pageBottom = H - 20;
  doc.setFont(FONT, "normal");
  for (const [p, v, i] of CL300_SPECS) {
    const pLines = doc.splitTextToSize(ascii(p), colW[0] - 4);
    const vLines = doc.splitTextToSize(ascii(v), colW[1] - 4);
    const iLines = doc.splitTextToSize(ascii(i), colW[2] - 4);
    const rowH = Math.max(pLines.length, vLines.length, iLines.length) * 4.2 + 3;
    if (y + rowH > pageBottom) {
      doc.addPage();
      drawHeader();
      y = headerLineY + 9;
    }
    doc.setDrawColor(220);
    doc.line(M, y, W - M, y);
    doc.text(pLines, colX[0] + 2, y + 4);
    doc.text(vLines, colX[1] + 2, y + 4);
    doc.text(iLines, colX[2] + 2, y + 4);
    y += rowH;
  }
  doc.line(M, y, W - M, y);
  y += 8;

  for (const w of CL300_WAVELENGTHS) {
    const lines = doc.splitTextToSize(ascii(w.text), W - 2 * M);
    const block = lines.length * 4.5 + 9;
    if (y + block > pageBottom) {
      doc.addPage();
      drawHeader();
      y = headerLineY + 9;
    }
    doc.setFont(FONT, "bold");
    doc.setFontSize(11);
    doc.text(ascii(w.title), M, y);
    y += 5;
    doc.setFont(FONT, "normal");
    doc.setFontSize(10);
    doc.text(lines, M, y);
    y += lines.length * 4.5 + 4;
  }

  // Stopki na wszystkich stronach
  const total = doc.getNumberOfPages();
  for (let i = 1; i <= total; i++) {
    doc.setPage(i);
    drawFooter(i, total);
  }

  doc.save("CL300-karta-specyfikacji.pdf");
}

export async function exportCL300Docx() {
  const logo = await loadLogo();
  const widths = docxLogoWidthPx(getLogoFit());
  const aspect = logo.w / logo.h;

  const headerLogo = new ImageRun({
    type: "png",
    data: logo.bytes,
    transformation: { width: widths.header, height: Math.round(widths.header / aspect) },
    altText: { title: "Bujok Medical", description: "Logo Bujok Medical", name: "logo" },
  });
  const footerLogo = new ImageRun({
    type: "png",
    data: logo.bytes,
    transformation: { width: widths.footer, height: Math.round(widths.footer / aspect) },
    altText: { title: "Bujok Medical", description: "Logo Bujok Medical", name: "logo-footer" },
  });

  const header = new Header({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          headerLogo,
          new TextRun({ text: "\t" }),
          new TextRun({ text: "Bujok Medical", bold: true, size: 24 }),
        ],
      }),
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        children: [
          new TextRun({
            text: "Podpowiedzi dla urządzeń medycyny estetycznej",
            italics: true,
            color: "808080",
            size: 18,
          }),
        ],
      }),
    ],
  });

  const footer = new Footer({
    children: [
      new Paragraph({
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
        children: [
          footerLogo,
          new TextRun({ text: "  Bujok Medical · CL300 — karta specyfikacji", size: 18, color: "808080" }),
          new TextRun({ text: "\t" }),
          new TextRun({
            text: new Date().toLocaleDateString("pl-PL"),
            size: 18,
            color: "808080",
          }),
        ],
      }),
    ],
  });

  const headerCell = (text: string) =>
    new TableCell({
      width: { size: 33, type: WidthType.PERCENTAGE },
      shading: { fill: "E8D9A8", type: ShadingType.CLEAR, color: "auto" },
      children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 20 })] })],
    });

  const dataCell = (text: string, bold = false) =>
    new TableCell({
      width: { size: 33, type: WidthType.PERCENTAGE },
      children: [new Paragraph({ children: [new TextRun({ text, bold, size: 20 })] })],
    });

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        tableHeader: true,
        children: [headerCell("Parametr"), headerCell("Wartość"), headerCell("Znaczenie kliniczne")],
      }),
      ...CL300_SPECS.map(
        ([p, v, i]) =>
          new TableRow({
            children: [dataCell(p, true), dataCell(v), dataCell(i)],
          }),
      ),
    ],
  });

  const children: Paragraph[] = [];
  children.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      alignment: AlignmentType.LEFT,
      children: [new TextRun({ text: "Laser CL300", bold: true })],
    }),
    new Paragraph({
      children: [
        new TextRun({
          text: "Platforma dwufalowa 755 / 1064 nm — Laser Genesis",
          italics: true,
          color: "808080",
        }),
      ],
    }),
    new Paragraph({ children: [new TextRun({ text: "" })] }),
    new Paragraph({ children: [new TextRun({ text: INTRO })] }),
    new Paragraph({ children: [new TextRun({ text: "" })] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      children: [new TextRun({ text: "Specyfikacja techniczna", bold: true })],
    }),
  );

  const wavelengthParagraphs: Paragraph[] = [];
  wavelengthParagraphs.push(
    new Paragraph({ children: [new TextRun({ text: "" })] }),
    new Paragraph({
      heading: HeadingLevel.HEADING_2,
      children: [new TextRun({ text: "Charakterystyka długości fal", bold: true })],
    }),
  );
  for (const w of CL300_WAVELENGTHS) {
    wavelengthParagraphs.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun({ text: w.title, bold: true })],
      }),
      new Paragraph({ children: [new TextRun({ text: w.text })] }),
    );
  }
  wavelengthParagraphs.push(
    new Paragraph({ children: [new TextRun({ text: "" })] }),
    new Paragraph({
      children: [
        new TextRun({
          text: `Wygenerowano: ${new Date().toLocaleString("pl-PL")} — Bujok Medical`,
          italics: true,
          color: "808080",
          size: 18,
        }),
      ],
    }),
  );

  const doc = new Document({
    creator: "Bujok Medical",
    title: "CL300 - Karta specyfikacji",
    styles: { default: { document: { run: { font: "Calibri", size: 22 } } } },
    sections: [
      {
        properties: {},
        headers: { default: header },
        footers: { default: footer },
        children: [...children, table, ...wavelengthParagraphs],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, "CL300-karta-specyfikacji.docx");
}
