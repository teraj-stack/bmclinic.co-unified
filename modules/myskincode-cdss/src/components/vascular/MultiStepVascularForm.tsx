import { useState } from "react";
import { DEVICES } from "@/lib/msc-devices";
import { useDeviceBrands, resolveBrand } from "@/hooks/use-device-brands";
import type { VascularPlanInput } from "@/lib/vascular-plan.functions";


type State = {
  grade: "I" | "II" | "III";
  malassezia: "positive" | "negative" | "unknown";
  age: string;
  fitzpatrick: "" | "I" | "II" | "III" | "IV" | "V" | "VI";
  durationMonths: string;
  pregnancy: boolean;
  cea: number;
  itchNRS: number;
  teleangiectasias: "none" | "few" | "diffuse" | "venules";
  locations: string[];
  prodromes: string[];
  edema: boolean;
  triggers: string[];
  currentCare: string;
  topicalMeds: string;
  deviceIds: string[];
};

const LOCATIONS = ["policzki", "nos", "broda", "czoło", "dekolt", "szyja"];
const PRODROMES = ["flushing", "pieczenie", "świąd zwiastunowy", "uczucie ciasnoty", "łzawienie oczu"];
const TRIGGERS = ["gorąco", "zimno", "alkohol", "sport", "stres", "ostre potrawy", "kosmetyki z alkoholem", "retinoidy", "AHA/BHA", "promieniowanie UV"];

const GRADE_DESC: Record<State["grade"], string> = {
  I: "Okresowy flushing, CEA 1–2, brak utrwalonych teleangiektazji. Oś neurogenna (TRPV1, substancja P).",
  II: "Utrwalony rumień (CEA 2–3), rozsiane teleangiektazje, wczesna neoangiogeneza (VEGF↑).",
  III: "Pnie żylne, sinawe naczynia, obrzęk limfatyczny, degradacja ECM. Wymaga obliteracji + neokolagenezy.",
};

function toggle<T>(arr: T[], v: T): T[] {
  return arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v];
}

export function MultiStepVascularForm({
  onSubmit,
  submitting,
}: {
  onSubmit: (input: VascularPlanInput) => void;
  submitting: boolean;
}) {
  const [step, setStep] = useState(0);
  const brandOverrides = useDeviceBrands();

  const [s, setS] = useState<State>({
    grade: "II",
    malassezia: "unknown",
    age: "",
    fitzpatrick: "",
    durationMonths: "",
    pregnancy: false,
    cea: 2,
    itchNRS: 0,
    teleangiectasias: "few",
    locations: [],
    prodromes: [],
    edema: false,
    triggers: [],
    currentCare: "",
    topicalMeds: "",
    deviceIds: [],
  });

  const steps = ["Stopień + Wood", "Profil", "Objawy", "Wyzwalacze", "Urządzenia"];

  function submit() {
    const payload: VascularPlanInput = {
      grade: s.grade,
      malassezia: s.malassezia,
      age: s.age ? Number(s.age) : undefined,
      fitzpatrick: s.fitzpatrick || undefined,
      durationMonths: s.durationMonths ? Number(s.durationMonths) : undefined,
      pregnancy: s.pregnancy,
      cea: s.cea,
      itchNRS: s.itchNRS,
      teleangiectasias: s.teleangiectasias,
      locations: s.locations,
      prodromes: s.prodromes,
      edema: s.edema,
      triggers: s.triggers,
      currentCare: s.currentCare,
      topicalMeds: s.topicalMeds,
      deviceIds: s.deviceIds,
    };
    onSubmit(payload);
  }

  return (
    <div className="space-y-6">
      {/* progress */}
      <ol className="flex flex-wrap gap-2 text-xs">
        {steps.map((label, i) => (
          <li
            key={label}
            className={`rounded-full border px-3 py-1 ${
              i === step
                ? "border-primary bg-primary/10 text-primary"
                : i < step
                  ? "border-border bg-muted text-muted-foreground"
                  : "border-border text-muted-foreground/70"
            }`}
          >
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
        {step === 0 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg">Stopień zaawansowania</h2>
              <div className="mt-3 grid gap-2">
                {(["I", "II", "III"] as const).map((g) => (
                  <label
                    key={g}
                    className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 ${
                      s.grade === g ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <input
                      type="radio"
                      name="grade"
                      checked={s.grade === g}
                      onChange={() => setS({ ...s, grade: g })}
                      className="mt-1"
                    />
                    <div>
                      <div className="font-medium">Stopień {g}</div>
                      <div className="text-xs text-muted-foreground">{GRADE_DESC[g]}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-lg">Lampa Wooda — Malassezia</h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {([
                  ["negative", "Ujemny", "brak fluorescencji"],
                  ["positive", "MAL+", "żółto-zielona fluorescencja"],
                  ["unknown", "Nie badano", ""],
                ] as const).map(([v, label, desc]) => (
                  <label
                    key={v}
                    className={`cursor-pointer rounded-md border p-3 text-sm ${
                      s.malassezia === v ? "border-primary bg-primary/5" : "border-border"
                    }`}
                  >
                    <input
                      type="radio"
                      name="mal"
                      checked={s.malassezia === v}
                      onChange={() => setS({ ...s, malassezia: v })}
                      className="mr-2"
                    />
                    <span className="font-medium">{label}</span>
                    {desc && <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div>}
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm">
              Wiek (lata)
              <input
                type="number"
                value={s.age}
                onChange={(e) => setS({ ...s, age: e.target.value })}
                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
                min={1}
                max={120}
              />
            </label>
            <label className="text-sm">
              Fototyp Fitzpatrick
              <select
                value={s.fitzpatrick}
                onChange={(e) => setS({ ...s, fitzpatrick: e.target.value as State["fitzpatrick"] })}
                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
              >
                <option value="">— wybierz —</option>
                {["I", "II", "III", "IV", "V", "VI"].map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </label>
            <label className="text-sm">
              Czas trwania objawów (mies.)
              <input
                type="number"
                value={s.durationMonths}
                onChange={(e) => setS({ ...s, durationMonths: e.target.value })}
                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
                min={0}
              />
            </label>
            <label className="flex items-center gap-2 text-sm sm:col-span-2">
              <input
                type="checkbox"
                checked={s.pregnancy}
                onChange={(e) => setS({ ...s, pregnancy: e.target.checked })}
              />
              Ciąża / laktacja (wyklucza lasery, IPL, RF)
            </label>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                CEA rumień: <b>{s.cea}</b>
                <input
                  type="range"
                  min={0}
                  max={4}
                  value={s.cea}
                  onChange={(e) => setS({ ...s, cea: Number(e.target.value) })}
                  className="mt-2 w-full"
                />
              </label>
              <label className="text-sm">
                Świąd NRS: <b>{s.itchNRS}</b>
                <input
                  type="range"
                  min={0}
                  max={10}
                  value={s.itchNRS}
                  onChange={(e) => setS({ ...s, itchNRS: Number(e.target.value) })}
                  className="mt-2 w-full"
                />
              </label>
            </div>

            <div>
              <p className="text-sm">Teleangiektazje</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {([
                  ["none", "brak"],
                  ["few", "pojedyncze"],
                  ["diffuse", "rozsiane"],
                  ["venules", "pnie żylne"],
                ] as const).map(([v, label]) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setS({ ...s, teleangiectasias: v })}
                    className={`rounded-full border px-3 py-1 ${
                      s.teleangiectasias === v
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm">Lokalizacje</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {LOCATIONS.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setS({ ...s, locations: toggle(s.locations, l) })}
                    className={`rounded-full border px-3 py-1 ${
                      s.locations.includes(l) ? "border-primary bg-primary/10 text-primary" : "border-border"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm">Prodromy (zwiastuny zaostrzeń)</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {PRODROMES.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setS({ ...s, prodromes: toggle(s.prodromes, l) })}
                    className={`rounded-full border px-3 py-1 ${
                      s.prodromes.includes(l) ? "border-primary bg-primary/10 text-primary" : "border-border"
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={s.edema}
                onChange={(e) => setS({ ...s, edema: e.target.checked })}
              />
              Obrzęk limfatyczny
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <p className="text-sm">Wyzwalacze</p>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {TRIGGERS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setS({ ...s, triggers: toggle(s.triggers, t) })}
                    className={`rounded-full border px-3 py-1 ${
                      s.triggers.includes(t) ? "border-primary bg-primary/10 text-primary" : "border-border"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <label className="text-sm block">
              Aktualnie stosowane kosmetyki
              <textarea
                value={s.currentCare}
                onChange={(e) => setS({ ...s, currentCare: e.target.value })}
                maxLength={800}
                rows={3}
                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
                placeholder="np. mycie żelowe, krem z niacynamidem, retinol 0,3%…"
              />
            </label>
            <label className="text-sm block">
              Leki miejscowe (iwermektyna, metronidazol, azelaina…)
              <textarea
                value={s.topicalMeds}
                onChange={(e) => setS({ ...s, topicalMeds: e.target.value })}
                maxLength={400}
                rows={2}
                className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2"
              />
            </label>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">Zaznacz urządzenia dostępne w gabinecie — algorytm dobierze plan i zaproponuje zamienniki dla brakujących.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {DEVICES.map((d) => {
                const brand = resolveBrand(d.id, d.brand, brandOverrides);
                return (
                <label
                  key={d.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm ${
                    s.deviceIds.includes(d.id) ? "border-primary bg-primary/5" : "border-border"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={s.deviceIds.includes(d.id)}
                    onChange={() => setS({ ...s, deviceIds: toggle(s.deviceIds, d.id) })}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="font-medium">{d.name}</div>
                      {brand?.logoUrl && (
                        <img
                          src={brand.logoUrl}
                          alt={brand.name}
                          title={brand.name}
                          className="h-4 w-auto shrink-0 opacity-70"
                          loading="lazy" decoding="async"
                        />
                      )}
                    </div>
                    <div className="text-xs text-muted-foreground">{d.short}</div>
                  </div>

                </label>
                );
              })}

            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0 || submitting}
          className="rounded-md border border-border px-4 py-2 text-sm disabled:opacity-40"
        >
          Wstecz
        </button>
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => setStep(step + 1)}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Dalej
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            disabled={submitting || s.deviceIds.length === 0}
            className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50"
          >
            {submitting ? "Generuję…" : "Wygeneruj plan"}
          </button>
        )}
      </div>
    </div>
  );
}
