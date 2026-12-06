import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Pencil, Check, X, RotateCcw } from "lucide-react";

type ManifestoFields = {
  name: string;
  title: string;
  years: string;
  specialty: string;
};

const STORAGE_KEY = "manifesto-fields.v1";

const DEFAULTS: ManifestoFields = {
  name: "[Twoje Imię i Nazwisko]",
  title: "Innowator MedTech i Architekt Systemu MySkinCode",
  years: "15",
  specialty: "chirurgii ogólnej",
};

function loadFields(): ManifestoFields {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<ManifestoFields>;
    return { ...DEFAULTS, ...parsed };
  } catch {
    return DEFAULTS;
  }
}

export function ManifestoEditable() {
  const [fields, setFields] = useState<ManifestoFields>(DEFAULTS);
  const [draft, setDraft] = useState<ManifestoFields>(DEFAULTS);
  const [editing, setEditing] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const loaded = loadFields();
    setFields(loaded);
    setDraft(loaded);
    setHydrated(true);
  }, []);

  const save = () => {
    setFields(draft);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      /* noop */
    }
    setEditing(false);
  };

  const cancel = () => {
    setDraft(fields);
    setEditing(false);
  };

  const reset = () => {
    setDraft(DEFAULTS);
  };

  return (
    <section className="pb-16 sm:pb-24">
      <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card/40 p-6 sm:p-10 md:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 10%, rgba(212,175,55,0.10) 0%, transparent 50%), radial-gradient(circle at 80% 90%, rgba(212,175,55,0.08) 0%, transparent 55%)",
          }}
        />
        <div className="relative">
          <div className="flex items-start justify-between gap-4">
            <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Manifest założyciela</p>
            {hydrated && !editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-3 py-1.5 text-[11px] text-muted-foreground hover:text-primary"
                aria-label="Edytuj manifest"
              >
                <Pencil className="h-3 w-3" /> Edytuj
              </button>
            )}
          </div>

          {editing ? (
            <div className="mt-6 grid gap-4 rounded-xl border border-primary/30 bg-background/60 p-5 sm:grid-cols-2">
              <Field
                label="Imię i nazwisko"
                value={draft.name}
                onChange={(v) => setDraft({ ...draft, name: v })}
              />
              <Field
                label="Tytuł / rola"
                value={draft.title}
                onChange={(v) => setDraft({ ...draft, title: v })}
              />
              <Field
                label='Specjalizacja (dopełniacz, np. „chirurgii ogólnej")'
                value={draft.specialty}
                onChange={(v) => setDraft({ ...draft, specialty: v })}
              />
              <Field
                label="Lata doświadczenia"
                value={draft.years}
                onChange={(v) => setDraft({ ...draft, years: v.replace(/[^0-9]/g, "") })}
                inputMode="numeric"
              />
              <div className="sm:col-span-2 flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary"
                >
                  <RotateCcw className="h-3 w-3" /> Przywróć domyślne
                </button>
                <button
                  type="button"
                  onClick={cancel}
                  className="inline-flex items-center gap-1.5 rounded-md border border-border/60 px-3 py-1.5 text-xs text-muted-foreground hover:text-primary"
                >
                  <X className="h-3 w-3" /> Anuluj
                </button>
                <button
                  type="button"
                  onClick={save}
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground hover:bg-primary/90"
                >
                  <Check className="h-3 w-3" /> Zapisz
                </button>
              </div>
            </div>
          ) : null}

          {(() => {
            const view = editing ? draft : fields;
            return (
              <>
                <p className="mt-2 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{view.name}</span> — {view.title}
                </p>

                <h2 className="mt-4 font-display text-3xl font-light sm:text-4xl md:text-5xl">
                  Innowator MedTech i architekt systemu <span className="gold-gradient">MySkinCode</span>
                </h2>

                <div className="mt-8 space-y-5 max-w-3xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                  <p>
                    Jako specjalista {view.specialty} z {view.years || "—"}-letnim doświadczeniem klinicznym, od lat obserwuję lukę pomiędzy precyzją medyczną a dostępnymi na rynku narzędziami diagnostycznymi. Dlatego postanowiłem całkowicie przejąć kontrolę nad procesem oceny stanu skóry pacjenta, projektując i wdrażając od podstaw platformę <strong className="text-foreground">MySkinCode</strong>.
            </p>
            <p>
              Jest to autorski, w pełni niezależny ekosystem <strong className="text-foreground">MedTech (SaaS)</strong>, wykorzystujący zaawansowane silniki sztucznej inteligencji do budowania rygorystycznych, spersonalizowanych protokołów zabiegowych. Moim celem nie było stworzenie kolejnej aplikacji konsumenckiej, lecz profesjonalnego narzędzia <strong className="text-foreground">B2B</strong>, przeznaczonego dla zaawansowanych klinik wyposażonych w urządzenia hi-tech.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <article className="rounded-xl border border-border/60 bg-background/40 p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Fundament innowacji</p>
              <h3 className="mt-3 font-display text-xl">System <strong>MSC-MATRIX V2</strong></h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Autorski, 9-stopniowy system kodowania klinicznych fenotypów skóry. Precyzyjne mapowanie stanu tkanki w trójwymiarowym modelu oceny (pacjentka / profesjonalista / administrator).
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">9 fenotypów klinicznych</strong> — od skóry łojotokowej (SEB), przez naczyniową (VAS), aż po bliznowatą (CIC) i w pełni przebudowaną (REM).</li>
                <li><strong className="text-foreground">4 stopnie zaawansowania</strong> — od fizjologicznej równowagi (G0) do głębokich defektów strukturalnych (G3).</li>
                <li><strong className="text-foreground">Notacja multi-fenotypowa</strong> — np. MSC-SEB-G2/VAS-G1 dla pacjentów z nakładającymi się problemami.</li>
              </ul>
            </article>

            <article className="rounded-xl border border-border/60 bg-background/40 p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Autorski ekosystem</p>
              <h3 className="mt-3 font-display text-xl">Zamknięcie luk systemowych</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                W cyfrowej analizie dermatologicznej największym zagrożeniem jest fałszywy odczyt. Przejąłem całkowitą odpowiedzialność za kalibrację optyczną i standaryzację obrazu, zamykając 8 zidentyfikowanych luk diagnostycznych.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">MediaPipe Face Landmarker</strong> — rygorystyczne pozycjonowanie twarzy (yaw / pitch / roll), eliminacja zniekształceń perspektywy.</li>
                <li><strong className="text-foreground">Cosmetics Detection</strong> — analiza widmowa weryfikująca obecność makijażu lub świeżych kremów.</li>
                <li><strong className="text-foreground">Standaryzacja barwna (CCT w Kelvinach)</strong> — obiektywny odczyt niezależnie od światła domowego pacjenta.</li>
                <li><strong className="text-foreground">Multi-Provider LLM Routing</strong> — 6 wiodących dostawców AI (OpenAI, Gemini, Anthropic, Vertex/GCP), zgodność z RODO.</li>
                <li><strong className="text-foreground">Voice Coaching Integration</strong> — głosowe prowadzenie pacjentki przez proces kalibracji obrazu.</li>
              </ul>
            </article>

            <article className="rounded-xl border border-border/60 bg-background/40 p-6">
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary">Faza 2</p>
              <h3 className="mt-3 font-display text-xl">Historia pacjentki</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Skupiam się obecnie na natywnej warstwie interfejsu, która wizualizuje historię pacjentki z niespotykaną dotąd precyzją. Algorytm śledzenia delty zmian klinicznych pomiędzy wizytami jest już w pełni funkcjonalny na poziomie backendu.
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                <li>Zaawansowane <strong className="text-foreground">osie czasu (Timeline)</strong> do porównywania wizyt.</li>
                <li>Porównanie zdjęć <strong className="text-foreground">side-by-side</strong> z idealnym wyrównaniem geometrycznym twarzy.</li>
                <li>Automatyczne <strong className="text-foreground">trendy i raporty PDF</strong> dla pacjenta.</li>
              </ul>
            </article>
          </div>

          <p className="mt-12 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Jako jedyny twórca i architekt tego rozwiązania, gwarantuję, że <strong className="text-foreground">MySkinCode</strong> to system wyznaczający nowe standardy w ocenie skuteczności zabiegów laserowych, plazmowych i radiofrekwencji — stawiający ostateczną granicę między medycyną opartą na faktach a standardową kosmetyką.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/myskincode"
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Poznaj MySkinCode
            </Link>
            <Link
              to="/msc-matrix"
              className="inline-flex items-center justify-center rounded-xl border border-primary/40 px-6 py-3 text-sm font-medium text-primary hover:bg-primary/10"
            >
              Zobacz MSC-MATRIX
            </Link>
          </div>
              </>
            );
          })()}
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  inputMode?: "text" | "numeric";
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      <input
        type="text"
        inputMode={inputMode}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-border/60 bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary"
      />
    </label>
  );
}
