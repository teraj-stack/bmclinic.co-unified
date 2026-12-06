// Heuristyczne wykrywanie typu zabiegu/urządzenia z tytułu, opisu i nazwy pliku
// dokumentów w bazie wiedzy (skin_documents). Bez zmian schematu — czysta
// klasyfikacja po słowach kluczowych.

export interface ClassifiableDoc {
  title: string;
  description: string | null;
  file_name: string;
}

export interface TreatmentType {
  id: string;
  label: string;
  // dopasowanie po słowach (case-insensitive, granice słowa nie wymagane —
  // protokoły zawierają kody jak VAS, CIC, MSC)
  keywords: string[];
}

export interface DeviceTag {
  id: string;
  label: string;
  keywords: string[];
}

export const TREATMENT_TYPES: TreatmentType[] = [
  { id: "vas", label: "Naczynkowa (VAS)", keywords: ["vas", "naczyn", "naczynk", "rumien", "rosacea", "teleangiekt"] },
  { id: "cic", label: "Bliznowata (CIC)", keywords: ["cic", "blizn", "rozstęp", "rozstep"] },
  { id: "age", label: "Dojrzała (AGE)", keywords: ["age", "dojrzał", "dojrzal", "anti-age", "antiage", "starzen"] },
  { id: "oil", label: "Tłusta (OIL)", keywords: ["oil", "tłust", "tlust", "łojotok", "lojotok", "porow"] },
  { id: "seb", label: "Łojotokowa / Malassezia (SEB)", keywords: ["seb", "malassez", "łojotok", "lojotok", "łupież", "lupiez"] },
  { id: "xer", label: "Sucha (XER)", keywords: ["xer", "such", "odwodnion", "atopow"] },
  { id: "mix", label: "Mieszana / NOR / REM", keywords: ["mix", "mieszan", "nor ", "rem ", "normaln", "remodel"] },
  { id: "pig", label: "Przebarwienia", keywords: ["przebarw", "melasm", "pigment", "hemosyder"] },
  { id: "wio", label: "Wiotka / opadająca", keywords: ["wiotk", "opadaj", "lifting", "ujędr", "ujedr"] },
];

export const DEVICE_TAGS: DeviceTag[] = [
  { id: "cl300", label: "CL300", keywords: ["cl300", "cl 300", "laser genesis"] },
  { id: "ipl", label: "IPL BM14", keywords: ["ipl", "bm14", "bm 14"] },
  { id: "secret", label: "Secret RF", keywords: ["secret", "microrf", "micro rf", "micro-rf"] },
  { id: "pico", label: "PicoKing", keywords: ["pico", "picoking", "ndyag", "nd:yag", "nd yag", "1064", "532"] },
  { id: "led", label: "LED / PBM", keywords: ["led ", "pbm", "fototerapi", "photobiomod"] },
  { id: "tul", label: "Tulowy", keywords: ["tulow", "thulium", "erbow"] },
  { id: "hifu", label: "HIFU", keywords: ["hifu", "newangie"] },
  { id: "plasma", label: "Plasma / Fusion", keywords: ["plasma", "plazma", "fusion", "plazmoporac"] },
  { id: "ladd", label: "LADD / 445 nm", keywords: ["ladd", "445"] },
  { id: "prp", label: "PRP / osocze", keywords: ["prp", "osocze", "bogatopł", "bogatopl"] },
  { id: "carbo", label: "Karboksyterapia", keywords: ["karboks", "co2 ", "carboxy"] },
];

function haystack(doc: ClassifiableDoc): string {
  return [doc.title, doc.description ?? "", doc.file_name]
    .join(" ")
    .toLowerCase()
    .normalize("NFC");
}

function matches(text: string, keywords: string[]): boolean {
  return keywords.some((k) => text.includes(k.toLowerCase()));
}

export function detectTreatmentTypes(doc: ClassifiableDoc): string[] {
  const text = haystack(doc);
  return TREATMENT_TYPES.filter((t) => matches(text, t.keywords)).map((t) => t.id);
}

export function detectDevices(doc: ClassifiableDoc): string[] {
  const text = haystack(doc);
  return DEVICE_TAGS.filter((d) => matches(text, d.keywords)).map((d) => d.id);
}

export interface DocFilters {
  search: string;
  treatmentTypeIds: string[];
  deviceIds: string[];
}

export function filterDocs<T extends ClassifiableDoc>(docs: T[], filters: DocFilters): T[] {
  const q = filters.search.trim().toLowerCase();
  return docs.filter((d) => {
    if (q) {
      const text = haystack(d);
      if (!text.includes(q)) return false;
    }
    if (filters.treatmentTypeIds.length > 0) {
      const types = detectTreatmentTypes(d);
      if (!filters.treatmentTypeIds.some((id) => types.includes(id))) return false;
    }
    if (filters.deviceIds.length > 0) {
      const devs = detectDevices(d);
      if (!filters.deviceIds.some((id) => devs.includes(id))) return false;
    }
    return true;
  });
}
