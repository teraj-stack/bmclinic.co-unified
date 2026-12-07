import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import { GEMINI_MODEL } from '@/lib/geminiChatStream';

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';

function splitPolishHeuristic(raw: string): { suggestedTitle: string; items: string[] } {
  const clean = String(raw || '').replace(/\r/g, '').trim();
  if (!clean) return { suggestedTitle: '', items: [] };

  // 1. If already bulleted or multiline, respect explicit lines first
  const explicitLines = clean
    .split('\n')
    .map((l) => l.replace(/^\s*(?:[-*•–—]|\d+[.)]|\[[ xX]\])\s*/g, '').trim())
    .filter((l) => l.length >= 2);

  let rawParts: string[] = [];
  if (explicitLines.length >= 2) {
    rawParts = explicitLines;
  } else {
    // 2. Split Polish dictated prose on enumerators, sequential connectors, semicolons, and sentences
    const normalized = clean
      .replace(/\b(?:po pierwsze|po drugie|po trzecie|po czwarte|po piąte|następnie|potem|a potem|kolejno|dodatkowo|jeszcze trzeba|trzeba też|a także|oraz dodatkowo|na koniec|i jeszcze)\b[:,]?\s*/gi, '\n')
      .replace(/[;•]+/g, '\n')
      .replace(/(?<=[.!?])\s+(?=[A-ZĄĆĘŁŃÓŚŹŻ])/g, '\n');

    rawParts = normalized
      .split('\n')
      .flatMap((part) => {
        const trimmed = part.trim();
        if (trimmed.length > 75 && /\s+(?:i|oraz|,)\s+/i.test(trimmed)) {
          return trimmed.split(/,\s+(?=(?:zrobić|dodać|sprawdzić|wysłać|napisać|przygotować|ustawić|poprawić|zaktualizować|skontaktować|zadzwonić|wypchnąć|wdrożyć|przetestować|zweryfikować|utworzyć|usunąć|zmienić|podpiąć|skonfigurować))/i);
        }
        return [trimmed];
      })
      .map((s) => s.replace(/^[,.\-–—\s]+|[,;\s]+$/g, '').trim())
      .filter((s) => s.length >= 3);
  }

  const deduped: string[] = [];
  const seen = new Set<string>();
  for (const part of rawParts) {
    const formatted = part.charAt(0).toUpperCase() + part.slice(1);
    const key = formatted.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      deduped.push(formatted.slice(0, 140));
    }
    if (deduped.length >= 10) break;
  }

  const first = deduped[0] || clean.slice(0, 72);
  const suggestedTitle = first.length > 72 ? first.slice(0, 69).trimEnd() + '…' : first;
  return { suggestedTitle, items: deduped };
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized('ADMIN');
  if (denied) return denied;

  const body = (await req.json().catch(() => ({}))) as {
    text?: string;
    existingTitle?: string;
  };
  const text = String(body?.text || '').trim();
  const existingTitle = String(body?.existingTitle || '').trim();

  if (!text) {
    return NextResponse.json({ error: 'Brak tekstu polecenia do rozbicia na zadania.' }, { status: 400 });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const fallback = splitPolishHeuristic(text);
    return NextResponse.json({
      ...fallback,
      suggestedTitle: existingTitle || fallback.suggestedTitle,
      provider: 'local-nlp',
    });
  }

  try {
    const prompt = [
      'Jesteś asystentem zarządzania zadaniami w języku polskim (BM Clinic / TaskKill Studio).',
      'Zamień poniższe podyktowane lub wpisane polecenie na konkretną, krótką, wypunktowaną listę podzadań (checklistę do wyświetlenia na kafelku tablicy Kanban).',
      'Zasady:',
      '- Zwróć WYŁĄCZNIE poprawny JSON w formacie: {"suggestedTitle":"krótki tytuł zadania (max 65 znaków)","items":["punkt 1","punkt 2",...]}',
      '- Każdy punkt w "items" ma być zwięzły, konkretny, w trybie bezokolicznikowym lub wykonawczym po polsku (np. "Sprawdzić DNS w SEOHOST", "Wysłać potwierdzenie do Milenki").',
      '- Maksymalnie 8 punktów, minimum 1 punkt.',
      '- Zero dodatkowego tekstu ani bloków markdown wokół JSON.',
      existingTitle ? `Obecny tytuł zadania: "${existingTitle}"` : '',
      `Treść polecenia:\n"""\n${text.slice(0, 2500)}\n"""`,
    ]
      .filter(Boolean)
      .join('\n');

    const res = await fetch(
      `${GEMINI_BASE_URL}/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 512,
            responseMimeType: 'application/json',
          },
        }),
        signal: AbortSignal.timeout(15000),
      }
    );

    if (!res.ok) {
      const fallback = splitPolishHeuristic(text);
      return NextResponse.json({
        ...fallback,
        suggestedTitle: existingTitle || fallback.suggestedTitle,
        provider: 'local-nlp',
      });
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawJson = (data.candidates?.[0]?.content?.parts ?? [])
      .map((p) => p.text ?? '')
      .join('')
      .trim()
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '');

    const parsed = JSON.parse(rawJson) as {
      suggestedTitle?: string;
      items?: unknown[];
    };
    const items = Array.isArray(parsed.items)
      ? parsed.items
          .map((x) => String(x || '').replace(/^\s*(?:[-*•–—]|\d+[.)]|\[[ xX]\])\s*/g, '').trim())
          .filter((x) => x.length >= 2)
          .slice(0, 10)
      : [];

    if (items.length === 0) {
      const fallback = splitPolishHeuristic(text);
      return NextResponse.json({
        ...fallback,
        suggestedTitle: existingTitle || fallback.suggestedTitle,
        provider: 'local-nlp',
      });
    }

    return NextResponse.json({
      suggestedTitle: existingTitle || String(parsed.suggestedTitle || items[0]).trim().slice(0, 72),
      items,
      provider: 'gemini',
      model: GEMINI_MODEL,
    });
  } catch {
    const fallback = splitPolishHeuristic(text);
    return NextResponse.json({
      ...fallback,
      suggestedTitle: existingTitle || fallback.suggestedTitle,
      provider: 'local-nlp',
    });
  }
}
