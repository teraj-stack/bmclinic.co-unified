// Walidacja planu MSC w trybie podglądu — wykrywa przeciwwskazania
// i sprzeczne kombinacje urządzeń, a dla każdego naruszenia podaje
// konkretną regułę i alternatywny zestaw urządzeń w obrębie tej samej
// sekwencji MSC. Pure functions, bez side-effectów.

import { DEVICES } from "./msc-devices";
import type { MscGrade, MscPhenotype } from "./msc-code";

export type WarningSeverity = "info" | "warning" | "critical";

export interface MscAlternative {
  /** ID urządzeń, które razem zastępują kolidującą kombinację. */
  deviceIds: string[];
  /** Czytelne, krótkie wyjaśnienie dla operatora. */
  rationale: string;
}

export interface MscWarning {
  /** Stabilny identyfikator instancji (po deduplikacji). */
  id: string;
  /** Identyfikator reguły katalogowej (np. "VAS-G2_THERMAL"). */
  ruleId: string;
  /** Pełny opis reguły — czytany jak fragment SOP. */
  rule: string;
  /** Krótkie opisanie tego, co właśnie zostało wykryte w planie. */
  trigger: string;
  severity: WarningSeverity;
  title: string;
  message: string;
  /** Urządzenia, których dotyczy konflikt (jedno lub więcej). */
  deviceIds: string[];
  /** Proponowane alternatywne układy w tej samej sekwencji MSC. */
  alternatives: MscAlternative[];
}

interface PlanInput {
  primary: { phenotype: MscPhenotype; grade: MscGrade };
  secondary: { phenotype: MscPhenotype; grade: MscGrade } | null;
  devicePlan: Array<{
    deviceId: string;
    deviceName: string;
    rationale: string;
    parameters: string;
  }>;
}

// ---------------------------------------------------------------------------
// Katalog urządzeń wg ról zabiegowych (do generowania alternatyw).
// ---------------------------------------------------------------------------

const ROLES = {
  /** Wycisza biofilm / mikrobiom (Malassezia, C. acnes). */
  antimicrobial: ["ipl", "led", "cap"],
  /** Stabilizuje rumień i naczynia bez kumulacji termicznej. */
  vascularSafe: ["ipl", "led", "cap"],
  /** Odbudowa bariery i ECM bez naruszenia naskórka. */
  barrierRepair: ["led", "cap"],
  /** Pełne narzędzia termiczno-ablacyjne. */
  ablative: ["picoking", "cl300", "secret"],
  /** Naczyniowe (hemoglobina jako chromofor). */
  vascularChromophore: ["cl300", "ipl"],
} as const;

const ABLATIVE_OR_THERMAL = new Set<string>(ROLES.ablative);

const ORDER: MscGrade[] = ["G0", "G1", "G2", "G3"];

function has(plan: PlanInput, phenotype: MscPhenotype, minGrade?: MscGrade): boolean {
  const min = minGrade ? ORDER.indexOf(minGrade) : 0;
  for (const seg of [plan.primary, plan.secondary]) {
    if (seg && seg.phenotype === phenotype && ORDER.indexOf(seg.grade) >= min) return true;
  }
  return false;
}

function nameOf(id: string): string {
  return DEVICES.find((d) => d.id === id)?.name ?? id;
}

/** Sekwencja MSC: kanoniczna postać kodu (do nagłówków/alternatyw). */
function sequenceLabel(plan: PlanInput): string {
  const s = plan.secondary;
  const head = `MSC-${plan.primary.phenotype}-${plan.primary.grade}`;
  return s ? `${head}/${s.phenotype}-${s.grade}` : head;
}

/**
 * Z listy zaplanowanych urządzeń wybiera te, które należą do roli
 * i nie znajdują się na liście wykluczonych. Jeśli żadne nie zostało
 * wybrane — proponuje rolę z katalogu jako sugestię uzupełnienia.
 */
function pickFromPlan(
  plan: PlanInput,
  role: readonly string[],
  exclude: Set<string>,
): string[] {
  const inPlan = plan.devicePlan
    .map((d) => d.deviceId)
    .filter((id) => role.includes(id) && !exclude.has(id));
  if (inPlan.length > 0) return inPlan;
  return role.filter((id) => !exclude.has(id));
}

// ---------------------------------------------------------------------------
// Reguły — każda zwraca 0 lub 1 ostrzeżenie ze strukturą "rule + alternatywy".
// ---------------------------------------------------------------------------

interface RuleContext {
  plan: PlanInput;
  ids: Set<string>;
  seq: string;
}

type Rule = (ctx: RuleContext) => MscWarning[];

const rules: Rule[] = [
  // R1: Model AI wprost oznaczył urządzenie jako PRZECIWWSKAZANE.
  ({ plan, seq }) =>
    plan.devicePlan
      .filter((d) => /przeciwwskazan/i.test(d.rationale))
      .map<MscWarning>((d) => {
        const exclude = new Set([d.deviceId]);
        return {
          id: `R1-${d.deviceId}`,
          ruleId: "R1_MODEL_CONTRA",
          rule: `Jeżeli model AI w rationale urządzenia oznaczy je słowem PRZECIWWSKAZANE, urządzenie nie może wejść do finalnej sekwencji bez świadomego nadpisania przez operatora.`,
          trigger: `Model oznaczył ${d.deviceName} jako przeciwwskazane w kontekście ${seq}.`,
          severity: "critical",
          title: `Przeciwwskazanie: ${d.deviceName}`,
          message: d.rationale,
          deviceIds: [d.deviceId],
          alternatives: [
            {
              deviceIds: pickFromPlan(plan, ROLES.vascularSafe, exclude),
              rationale: "Zastąp narzędziem bez kumulacji termicznej (CAP / LED / IPL z filtrem dopasowanym do osi MSC).",
            },
          ],
        };
      }),

  // R2: VAS-G2/G3 + zabieg silnie termiczny (PicoKing / Secret 2.0).
  ({ plan, ids, seq }) => {
    if (!has(plan, "VAS", "G2")) return [];
    const offenders = ["picoking", "secret"].filter((id) => ids.has(id));
    if (offenders.length === 0) return [];
    const exclude = new Set(offenders);
    return [
      {
        id: `R2-${offenders.join("+")}`,
        ruleId: "R2_VAS_THERMAL",
        rule: "Dla VAS-G2/G3 nie wolno wprowadzać zabiegów silnie termicznych (PicoKing pełny, Secret 2.0 RF) przed stabilizacją naczyń.",
        trigger: `${seq} zawiera VAS ≥ G2 razem z urządzeniem termicznym: ${offenders.map(nameOf).join(", ")}.`,
        severity: "warning",
        title: "VAS-G2/G3 + zabieg termiczny",
        message:
          "Termika nasila flushing i teleangiektazje. Najpierw 3–4 sesje stabilizacji naczyń (IPL 560–590 nm, LED 630 nm, CAP), dopiero potem pełne sesje termiczne.",
        deviceIds: offenders,
        alternatives: [
          {
            deviceIds: pickFromPlan(plan, ROLES.vascularChromophore, exclude),
            rationale: "Faza 1: selektywne wygaszenie naczyń (CL300 long-pulse lub IPL 560–590 nm).",
          },
          {
            deviceIds: pickFromPlan(plan, ROLES.vascularSafe, exclude),
            rationale: "Faza 2: wsparcie przeciwzapalne i odbudowa (LED 630 nm + CAP) przed powrotem do termiki.",
          },
        ],
      },
    ];
  },

  // R3: XER-G2/G3 (bariera uszkodzona) + jakikolwiek zabieg termiczno-ablacyjny.
  ({ plan, ids, seq }) => {
    if (!has(plan, "XER", "G2")) return [];
    const offenders = [...ids].filter((id) => ABLATIVE_OR_THERMAL.has(id));
    if (offenders.length === 0) return [];
    const exclude = new Set(offenders);
    return [
      {
        id: `R3-${offenders.join("+")}`,
        ruleId: "R3_XER_BARRIER",
        rule: "Przy XER-G2/G3 sekwencja musi rozpoczynać się od odbudowy bariery (LED 660/850 nm, CAP). Zabiegi termiczno-ablacyjne dopuszczalne dopiero po normalizacji TEWL.",
        trigger: `${seq} zawiera XER ≥ G2 i zabiegi ablacyjne: ${offenders.map(nameOf).join(", ")}.`,
        severity: "warning",
        title: "XER-G2/G3 + zabieg uszkadzający barierę",
        message:
          "Uszkodzona bariera potrzebuje 2–4 tygodni odbudowy. Włączenie ablacji wcześniej eskaluje stan zapalny i pogłębia TEWL.",
        deviceIds: offenders,
        alternatives: [
          {
            deviceIds: pickFromPlan(plan, ROLES.barrierRepair, exclude),
            rationale: "Faza odbudowy: LED 660/850 nm + CAP co 7 dni, równolegle okluzja lipidowa.",
          },
          {
            deviceIds: pickFromPlan(plan, ROLES.ablative, new Set()),
            rationale: "Po normalizacji TEWL: powrót do planowanego narzędzia ablacyjnego w obniżonej fluencji.",
          },
        ],
      },
    ];
  },

  // R4: SEB-G2/G3 + mikronakłucia (rozsiew Malassezia / C. acnes).
  ({ plan, ids, seq }) => {
    if (!(has(plan, "SEB", "G2") && ids.has("secret"))) return [];
    const exclude = new Set(["secret"]);
    return [
      {
        id: "R4-seb-secret",
        ruleId: "R4_SEB_MICRONEEDLING",
        rule: "Frakcyjnej RF mikroigłowej (Secret 2.0) nie wolno wykonywać na aktywnych zmianach SEB-G2/G3 — wkłucia rozsiewają Malassezia/C. acnes wzdłuż kanałów igieł.",
        trigger: `${seq} ma aktywne zapalenie SEB ≥ G2 razem z Secret 2.0 RF.`,
        severity: "warning",
        title: "SEB-G2/G3 + mikronakłucia",
        message: "Najpierw wycisz biofilm (IPL 430 nm, LED 470 nm, CAP), dopiero potem przebudowa RF na wygojonej tkance.",
        deviceIds: ["secret"],
        alternatives: [
          {
            deviceIds: pickFromPlan(plan, ROLES.antimicrobial, exclude),
            rationale: "Faza dekontaminacji: IPL 430 nm + LED 470 nm + CAP (2–3 tyg., 1 sesja/tydz.).",
          },
          {
            deviceIds: ["secret"],
            rationale: "Secret 2.0 dopiero po wygaszeniu zmian zapalnych (krosty/grudki ustąpiły, brak ropnej wydzieliny).",
          },
        ],
      },
    ];
  },

  // R5: Sprzeczne narzędzia w jednej sesji — Pico + Secret (kumulacja energii).
  ({ plan, ids, seq }) => {
    if (!(ids.has("picoking") && ids.has("secret"))) return [];
    return [
      {
        id: "R5-pico-secret",
        ruleId: "R5_COMBO_PICO_SECRET",
        rule: "PicoKing i Secret 2.0 nie mogą być wykonane w jednej sesji — fototermia (Pico) + RF (Secret) sumują dawkę energii i ryzyko PIH/przedłużonego rumienia.",
        trigger: `${seq} łączy PicoKing i Secret 2.0 w jednej sekwencji bez separacji czasowej.`,
        severity: "warning",
        title: "PicoKing + Secret 2.0 w jednej sesji",
        message: "Rozdziel narzędzia minimum 2 tygodniami; w między-czasie utrzymanie LED + CAP.",
        deviceIds: ["picoking", "secret"],
        alternatives: [
          {
            deviceIds: ["picoking", "led", "cap"],
            rationale: "Sesja A: PicoKing (Tydzień 0), LED PBM + CAP w tygodniach 1–2 jako wsparcie regeneracji.",
          },
          {
            deviceIds: ["secret", "led", "cap"],
            rationale: "Sesja B: Secret 2.0 (Tydzień 2–4), LED PBM + CAP jako bufor.",
          },
        ],
      },
    ];
  },

  // R6: CL300 + IPL na tym samym chromoforze (hemoglobina) w jednej sesji.
  ({ plan, ids, seq }) => {
    if (!(ids.has("cl300") && ids.has("ipl"))) return [];
    return [
      {
        id: "R6-cl300-ipl",
        ruleId: "R6_COMBO_VASC",
        rule: "CL300 (1064 nm long-pulse) i IPL 560–590 nm pracują na tym samym chromoforze (oksyhemoglobina) — dublowanie w jednej sesji nie daje addytywnej selektywności, a podnosi ryzyko purpury.",
        trigger: `${seq} ma jednocześnie CL300 i IPL z odpowiedzialnością za rumień/naczynia.`,
        severity: "info",
        title: "CL300 + IPL — redundancja naczyniowa",
        message: "Wybierz jedno narzędzie naczyniowe w sesji; drugie zarezerwuj na osobną sesję lub inne wskazanie.",
        deviceIds: ["cl300", "ipl"],
        alternatives: [
          {
            deviceIds: has(plan, "VAS", "G2") ? ["cl300"] : ["ipl"],
            rationale: has(plan, "VAS", "G2")
              ? "VAS ≥ G2: zachowaj CL300 (lepsza selektywność długiego impulsu na naczyniach)."
              : "Łagodniejsze wskazania: zachowaj IPL z filtrem 560–590 nm (mniej energii, szersze pole).",
          },
        ],
      },
    ];
  },

  // R7: NOR-G0 / REM-G0 + narzędzie ablacyjne.
  ({ plan, ids, seq }) => {
    const isMaintenance =
      (plan.primary.phenotype === "NOR" || plan.primary.phenotype === "REM") &&
      plan.primary.grade === "G0";
    if (!isMaintenance) return [];
    const offenders = [...ids].filter((id) => ABLATIVE_OR_THERMAL.has(id));
    if (offenders.length === 0) return [];
    return [
      {
        id: `R7-${offenders.join("+")}`,
        ruleId: "R7_MAINTENANCE_ABLATIVE",
        rule: "Kody baseline (NOR-G0, REM-G0) opisują fazę utrzymania — narzędzia ablacyjne nie mają w niej uzasadnienia klinicznego.",
        trigger: `${seq} jest sekwencją podtrzymującą, a zawiera: ${offenders.map(nameOf).join(", ")}.`,
        severity: "info",
        title: "Faza utrzymania + zabieg interwencyjny",
        message: "W maintenance pozostaw LED PBM i CAP w schemacie co 3–4 tyg.; ablację wprowadź dopiero przy regresji do kodu klinicznego (np. AGE-G2).",
        deviceIds: offenders,
        alternatives: [
          {
            deviceIds: pickFromPlan(plan, ROLES.barrierRepair, new Set(offenders)),
            rationale: "Schemat utrzymania: LED 660/850 nm + CAP, 1 sesja co 3–4 tygodnie.",
          },
        ],
      },
    ];
  },
];

export function validateMscPlan(plan: PlanInput): MscWarning[] {
  const ctx: RuleContext = {
    plan,
    ids: new Set(plan.devicePlan.map((d) => d.deviceId)),
    seq: sequenceLabel(plan),
  };

  const out: MscWarning[] = [];
  for (const rule of rules) out.push(...rule(ctx));

  // Filtracja pustych alternatyw oraz deduplikacja po id.
  const seen = new Set<string>();
  return out
    .map((w) => ({
      ...w,
      alternatives: w.alternatives.filter((a) => a.deviceIds.length > 0),
    }))
    .filter((w) => {
      if (seen.has(w.id)) return false;
      seen.add(w.id);
      return true;
    });
}

export function highestSeverity(ws: MscWarning[]): WarningSeverity | null {
  if (ws.some((w) => w.severity === "critical")) return "critical";
  if (ws.some((w) => w.severity === "warning")) return "warning";
  if (ws.some((w) => w.severity === "info")) return "info";
  return null;
}

/** Pomocnik do UI — mapuje deviceId na czytelną nazwę. */
export function deviceNamesOf(ids: string[]): string[] {
  return ids.map(nameOf);
}
