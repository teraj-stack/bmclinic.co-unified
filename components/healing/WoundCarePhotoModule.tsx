'use client';

import React, { useEffect, useState } from 'react';
import EmbeddedWound3DScanner, {
  type EmbeddedScanTransferPayload,
} from '@/components/healing/EmbeddedWound3DScanner';
import type {
  WoundEdgeRedness,
  WoundExudateLevel,
  WoundPhotoEntryRecord,
  WoundTypeKey,
} from '@/lib/healingCareStore';

interface Props {
  displayName: string;
  phone: string;
  onDisplayNameChange: (v: string) => void;
  onPhoneChange: (v: string) => void;
  compactMobile?: boolean;
}

const WOUND_TYPES: Array<{ id: WoundTypeKey; label: string; hint: string }> = [
  { id: 'pooperacyjna', label: 'Rana pooperacyjna', hint: 'Szwy, linia cięcia, gojenie po zabiegu' },
  { id: 'trudno-gojaca', label: 'Rana trudno gojąca się', hint: 'Oczyszczanie, opatrunki aktywne, owrzodzenia' },
  { id: 'oparzeniowa', label: 'Rana oparzeniowa', hint: 'Naskórkowanie i wczesna prewencja blizn/przykurczów' },
  { id: 'urazowa', label: 'Rana urazowa / inna', hint: 'Skaleczenia, otarcia, ropień po drenażu' },
];

const DRESSING_PRESETS = [
  'Opatrunek hydrożelowy',
  'Opatrunek aktywny ze srebrem',
  'Opatrunek piankowy chłonny',
  'Jałowy gazik + antyseptyk',
  'Opatrunek silikonowy / siatkowy',
];

async function compressImageToDataUrl(file: File, maxDim = 640, quality = 0.72): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Nie udało się odczytać zdjęcia.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Nieprawidłowy plik obrazu.'));
      img.onload = () => {
        const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * ratio));
        const h = Math.max(1, Math.round(img.height * ratio));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Brak kontekstu graficznego przeglądarki.'));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export default function WoundCarePhotoModule({
  displayName,
  phone,
  onDisplayNameChange,
  onPhoneChange,
  compactMobile = false,
}: Props) {
  const [woundType, setWoundType] = useState<WoundTypeKey>('pooperacyjna');
  const [dayNumber, setDayNumber] = useState<number>(3);
  const [exudate, setExudate] = useState<WoundExudateLevel>('lekki');
  const [redness, setRedness] = useState<WoundEdgeRedness>('brak');
  const [feverOrChills, setFeverOrChills] = useState<boolean>(false);
  const [activeDressing, setActiveDressing] = useState<string>('Opatrunek aktywny ze srebrem');
  const [patientNote, setPatientNote] = useState<string>('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string>('');
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [feedbackBanner, setFeedbackBanner] = useState<{ urgent: boolean; text: string } | null>(
    null
  );
  const [history, setHistory] = useState<WoundPhotoEntryRecord[]>([]);

  useEffect(() => {
    let active = true;
    fetch('/api/healing-care', { cache: 'no-store' })
      .then((r) => r.json())
      .then((data) => {
        if (!active || !data?.ok || !Array.isArray(data.woundPhotos)) return;
        setHistory(data.woundPhotos as WoundPhotoEntryRecord[]);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visibleHistory = displayName.trim()
    ? history.filter(
        (h) => h.patientName.toLowerCase() === displayName.trim().toLowerCase()
      )
    : history.slice(0, 4);

  const handlePhotoSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageToDataUrl(file, 640, 0.72);
      setPhotoDataUrl(compressed);
    } catch (err) {
      setPhotoError(err instanceof Error ? err.message : 'Błąd przetwarzania zdjęcia.');
    }
  };

  const handleSubmitWoundPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!displayName.trim()) {
      setPhotoError('Podaj swoje imię (np. Pani Anna), aby lekarz powiązał zdjęcie z kartą rany.');
      return;
    }
    setSubmitting(true);
    setPhotoError(null);
    try {
      const res = await fetch('/api/healing-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit-wound-photo',
          displayName: displayName.trim(),
          phone: phone.trim(),
          woundType,
          dayNumber,
          exudate,
          redness,
          feverOrChills,
          activeDressing,
          photoDataUrl,
          patientNote,
        }),
      });
      const data = await res.json();
      if (!data.ok) {
        setPhotoError(data.error || 'Nie udało się wysłać zgłoszenia.');
      } else {
        setFeedbackBanner({
          urgent: Boolean(data.urgentAlert),
          text: String(
            data.reassuranceMessage ||
              'Zdjęcie i obserwacja rany dotarły do lekarza prowadzącego w BM Clinic (odpowiedź w 2–3 h).'
          ),
        });
        if (Array.isArray(data.snapshot?.woundPhotos)) {
          setHistory(data.snapshot.woundPhotos);
        }
        setPhotoDataUrl('');
        setPatientNote('');
      }
    } catch {
      setPhotoError('Błąd połączenia — spróbuj ponownie za chwilę lub zadzwoń pod +48 510 432 361.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAttachScanToReport = (payload: EmbeddedScanTransferPayload) => {
    if (payload.photoDataUrl) {
      setPhotoDataUrl(payload.photoDataUrl);
      setPhotoError(null);
    }
    setPatientNote((prev) => {
      const cleaned = prev.trim();
      return cleaned ? `${cleaned}\n${payload.summaryText}` : payload.summaryText;
    });
    if (payload.suggestUrgent) {
      setRedness('nasilony');
    }
  };

  const willTriggerUrgent = exudate === 'obfity' || redness === 'nasilony' || feverOrChills;

  return (
    <section className="sg-glass-surface rounded-[28px] p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DFF7E8] border border-[#68D391]/70 px-3 py-1 text-[11px] font-bold text-[#144B32]">
            🩹 Moduł Ambulatorium Ran · Reakcja zespołu w 2–3 godziny
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-fraunces)] text-xl sm:text-2xl font-normal text-[#1E1638]">
            Codzienne zdjęcie rany i obserwacja gojenia
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#4A426A] leading-relaxed">
            Wykonaj skan 3D rany (chmura punktów + siatka trójkątna + punkt ZERO) lub skontroluj obrzęk kończyn dolnych, a następnie wyślij obserwację lekarzowi prowadzącemu.
          </p>
        </div>
      </div>

      <EmbeddedWound3DScanner
        dayNumber={dayNumber}
        compactMobile={compactMobile}
        onAttachScanToReport={handleAttachScanToReport}
      />

      <form onSubmit={handleSubmitWoundPhoto} className="space-y-4">
        {/* Dane pacjenta + dzień prowadzenia rany */}
        <div className={`grid gap-2.5 ${compactMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
          <input
            type="text"
            required
            value={displayName}
            onChange={(e) => onDisplayNameChange(e.target.value)}
            placeholder="Twoje imię (np. Pan Marek) *"
            className="sg-search-pill w-full min-h-[44px] px-4 py-2 text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            placeholder="Telefon do szybkiej odpowiedzi"
            className="sg-search-pill w-full min-h-[44px] px-4 py-2 text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
          />
          <div className="sg-search-pill flex items-center justify-between px-4 py-2 min-h-[44px] text-xs font-semibold text-[#21193C]">
            <label htmlFor="wound-day-input">Dzień prowadzenia:</label>
            <input
              id="wound-day-input"
              type="number"
              min={1}
              max={180}
              value={dayNumber}
              onChange={(e) => setDayNumber(Math.max(1, Math.min(180, Number(e.target.value) || 1)))}
              className="w-16 rounded-lg border border-[#D4CCE8] bg-white/90 px-2 py-1 text-center text-sm font-bold text-[#21193C]"
            />
          </div>
        </div>

        {/* Typ rany */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-[#4A426A]">
            1. Rodzaj rany
          </div>
          <div className={`grid gap-2 ${compactMobile ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
            {WOUND_TYPES.map((wt) => {
              const selected = woundType === wt.id;
              return (
                <button
                  key={wt.id}
                  type="button"
                  onClick={() => setWoundType(wt.id)}
                  className={`sg-puffy-row p-3 text-left cursor-pointer ${
                    selected ? 'is-selected' : ''
                  }`}
                >
                  <div className="text-xs sm:text-sm font-bold text-[#21193C]">{wt.label}</div>
                  <div className="text-[11px] text-[#4D456B] mt-0.5">{wt.hint}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Zdjęcie rany z aparatu lub galerii */}
        <div className="sg-puffy-row p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs sm:text-sm font-bold text-[#21193C]">
                2. Zrób lub dodaj dzisiejsze zdjęcie rany
              </div>
              <div className="text-[11px] text-[#4D456B]">
                Najlepiej w dobrym, dziennym świetle przy zmianie opatrunku (zdjęcie automatycznie kompresujemy do bezpiecznego podglądu lekarskiego).
              </div>
            </div>
            <label className="sg-jewel-amethyst inline-flex items-center gap-2 px-4 py-2 text-xs font-bold cursor-pointer">
              <span>📷 Dodaj zdjęcie rany</span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoSelect}
                className="hidden"
              />
            </label>
          </div>

          {photoDataUrl && (
            <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/80 p-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={photoDataUrl}
                alt="Podgląd dzisiejszego zdjęcia rany"
                className="h-20 w-20 rounded-xl object-cover border border-[#D7D1E8]"
              />
              <div className="flex-1 text-xs text-[#21193C]">
                <div className="font-bold text-[#165B3D]">✓ Zdjęcie gotowe do wysłania lekarzowi</div>
                <div className="text-[11px] text-[#4D456B] mt-0.5">
                  Dzień {dayNumber} · automatyczna kompresja medyczna
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPhotoDataUrl('')}
                className="sg-chip px-3 py-1 text-[11px] font-bold cursor-pointer"
              >
                Usuń
              </button>
            </div>
          )}
        </div>

        {/* Szybkie parametry obserwacji klinicznej */}
        <div className={`grid gap-3 ${compactMobile ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
          <div className="sg-puffy-row p-3.5 space-y-2">
            <div className="text-xs font-bold text-[#21193C]">Wysięk z rany</div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['brak', 'lekki', 'umiarkowany', 'obfity'] as WoundExudateLevel[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setExudate(lvl)}
                  className={`py-1.5 px-2 text-[11px] font-bold capitalize cursor-pointer ${
                    exudate === lvl
                      ? lvl === 'obfity'
                        ? 'sg-jewel-rose'
                        : 'sg-jewel-pistachio'
                      : 'sg-chip'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="sg-puffy-row p-3.5 space-y-2">
            <div className="text-xs font-bold text-[#21193C]">Zaczerwienienie brzegów</div>
            <div className="grid grid-cols-3 gap-1.5">
              {(['brak', 'lekki', 'nasilony'] as WoundEdgeRedness[]).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setRedness(lvl)}
                  className={`py-1.5 px-2 text-[11px] font-bold capitalize cursor-pointer ${
                    redness === lvl
                      ? lvl === 'nasilony'
                        ? 'sg-jewel-rose'
                        : 'sg-jewel-pistachio'
                      : 'sg-chip'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="sg-puffy-row p-3.5 space-y-2">
            <div className="text-xs font-bold text-[#21193C]">Gorączka / dreszcze?</div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setFeverOrChills(false)}
                className={`py-1.5 px-2 text-[11px] font-bold cursor-pointer ${
                  !feverOrChills ? 'sg-jewel-pistachio' : 'sg-chip'
                }`}
              >
                😌 Nie
              </button>
              <button
                type="button"
                onClick={() => setFeverOrChills(true)}
                className={`py-1.5 px-2 text-[11px] font-bold cursor-pointer ${
                  feverOrChills ? 'sg-jewel-rose' : 'sg-chip'
                }`}
              >
                🌡️ Tak (pilne)
              </button>
            </div>
          </div>
        </div>

        {/* Opatrunek aktywny i notatka */}
        <div className="sg-puffy-row p-3.5 space-y-2.5">
          <div className="text-xs font-bold text-[#21193C]">
            Aktualnie stosowany opatrunek aktywny
          </div>
          <div className="flex flex-wrap gap-1.5">
            {DRESSING_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setActiveDressing(preset)}
                className={`px-3 py-1 text-[11px] font-semibold cursor-pointer ${
                  activeDressing === preset ? 'sg-jewel-pistachio' : 'sg-chip'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={activeDressing}
            onChange={(e) => setActiveDressing(e.target.value)}
            placeholder="Nazwa opatrunku lub maści zaleconej przez chirurga..."
            className="sg-search-pill w-full min-h-[42px] px-4 py-2 text-xs sm:text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
          />
          <textarea
            rows={2}
            value={patientNote}
            onChange={(e) => setPatientNote(e.target.value)}
            placeholder="Krótka notatka dla lekarza prowadzącego (np. jak wygląda rana przy zmianie opatrunku, czy coś ciągnie przy ruchu)..."
            className="w-full rounded-2xl border border-white bg-white/85 px-4 py-2.5 text-xs sm:text-sm text-[#21193C] placeholder:text-[#6E668C] focus:outline-none"
          />
        </div>

        {woundType === 'oparzeniowa' && (
          <div className="rounded-2xl border border-violet-300/70 bg-violet-50/85 px-4 py-3 text-xs text-[#311B69] leading-relaxed">
            <strong>Ścieżka rany oparzeniowej:</strong> poza kontrolą naskórkowania (epitelializacji) oceniamy moment włączenia <strong>wczesnej terapii laserowej</strong>, aby zapobiec bliznom przerostowym, keloidom i przykurczom.
          </div>
        )}

        {photoError && (
          <div className="rounded-2xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-semibold text-rose-800">
            {photoError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className={`w-full min-h-[52px] px-5 py-3 text-sm font-bold cursor-pointer ${
            willTriggerUrgent ? 'sg-jewel-rose' : 'sg-jewel-amethyst'
          }`}
        >
          {submitting
            ? 'Wysyłanie karty rany do lekarza...'
            : willTriggerUrgent
              ? '🚨 Wyślij pilne zgłoszenie rany (odpowiedź zespołu w 2–3 h)'
              : '🩹 Wyślij zdjęcie i obserwację rany do lekarza prowadzącego'}
        </button>

        {feedbackBanner && (
          <div
            className={`rounded-2xl border px-4 py-3 text-xs sm:text-sm font-medium leading-relaxed ${
              feedbackBanner.urgent
                ? 'border-rose-300 bg-rose-50/90 text-rose-900'
                : 'border-emerald-300 bg-emerald-50/90 text-emerald-950'
            }`}
          >
            {feedbackBanner.text}
          </div>
        )}
      </form>

      {/* Oś czasu zdjęć rany i odpowiedzi lekarza */}
      {visibleHistory.length > 0 && (
        <div className="space-y-3 border-t border-white/70 pt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#21193C]">
              📸 Oś czasu obserwacji rany i odpowiedzi lekarza ({visibleHistory.length})
            </h3>
            <span className="text-[11px] font-semibold text-[#4D6359]">SLA oceny: 2–3 h</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {visibleHistory.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="sg-puffy-row p-3.5 space-y-2 text-xs text-[#21193C]"
              >
                <div className="flex items-start gap-3">
                  {item.photoDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.photoDataUrl}
                      alt={`Zdjęcie rany — dzień ${item.dayNumber}`}
                      className="h-16 w-16 shrink-0 rounded-xl object-cover border border-white shadow-sm"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-white/80 text-2xl border border-white">
                      🩹
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-bold">Dzień {item.dayNumber}</span>
                      <span className="rounded-full bg-white/80 px-2 py-0.5 text-[10px] font-semibold text-[#4A426A]">
                        {item.woundType}
                      </span>
                      {item.urgentAlert && (
                        <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                          Pilne
                        </span>
                      )}
                    </div>
                    <div className="mt-1 text-[11px] text-[#4D456B]">
                      Wysięk: <strong>{item.exudate}</strong> · Rumień: <strong>{item.redness}</strong>
                    </div>
                    <div className="text-[11px] text-[#4D456B] truncate">
                      Opatrunek: {item.activeDressing}
                    </div>
                  </div>
                </div>
                {item.doctorFeedback ? (
                  <div className="rounded-xl border border-emerald-300/70 bg-emerald-50/90 p-2.5 text-[11px] text-emerald-950 space-y-1">
                    <div className="font-bold">✓ Odpowiedź lekarza ({item.reviewedBy || 'BM Clinic'}):</div>
                    <div>{item.doctorFeedback}</div>
                    {item.doctorDressingUpdate && (
                      <div className="font-semibold text-emerald-800">
                        Korekta opatrunku: {item.doctorDressingUpdate}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-[11px] font-semibold text-[#5C3A96]">
                    ⏳ Oczekuje na ocenę lekarza prowadzącego (SLA 2–3 h)
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
