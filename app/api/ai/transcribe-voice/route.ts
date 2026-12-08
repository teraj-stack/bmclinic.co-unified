import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { denyUnauthorized } from '@/lib/authGuard';
import { extractGeminiPartsText, fetchGeminiGenerateContent } from '@/lib/geminiChatStream';

export const runtime = 'nodejs';
export const maxDuration = 30;

interface ExtractedVoiceTask {
  title: string;
  priority: 'low' | 'medium' | 'high';
  estimatedMinutes: number;
}

function heuristicExtractTasks(text: string): ExtractedVoiceTask[] {
  const clean = text.trim();
  if (!clean) return [];
  const parts = clean
    .split(/(?:\r?\n|[.;!?]+|\s+oraz\s+|\s+i\s+też\s+|\s+następnie\s+)/i)
    .map((s) => s.trim())
    .filter((s) => s.length >= 4)
    .slice(0, 8);
  const items = parts.length > 0 ? parts : [clean];
  return items.map((segment) => {
    const low = segment.toLowerCase();
    const priority: ExtractedVoiceTask['priority'] =
      /piln|krytycz|natychmiast|bezwzględ|koniecz|jutro|9:00|10:00|awari/.test(low)
        ? 'high'
        : /później|kiedyś|opcjonal/.test(low)
          ? 'low'
          : 'medium';
    const minMatch = /(\d+)\s*(min|minut|godz|h)/i.exec(low);
    const estimatedMinutes = minMatch
      ? Math.max(5, Math.min(240, Number(minMatch[1]) * (minMatch[2].startsWith('g') || minMatch[2] === 'h' ? 60 : 1)))
      : 30;
    return {
      title: segment.charAt(0).toUpperCase() + segment.slice(1, 160),
      priority,
      estimatedMinutes,
    };
  });
}

async function extractTasksWithGemini(transcript: string, apiKey: string): Promise<ExtractedVoiceTask[]> {
  if (!transcript.trim()) return [];
  try {
    const { response } = await fetchGeminiGenerateContent(
      {
        contents: [
          {
            role: 'user',
            parts: [
              {
                text:
                  'Wyodrębnij z poniższej polskiej notatki głosowej konkretne zadania do wykonania. ' +
                  'Zwróć wyłącznie czysty JSON: tablicę obiektów [{"title":"...","priority":"high|medium|low","estimatedMinutes":30}]. ' +
                  'Bez markdownu i bez komentarzy.\n\nNotatka:\n' +
                  transcript.slice(0, 4000),
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          maxOutputTokens: 700,
          responseMimeType: 'application/json',
        },
      },
      { apiKey, timeoutMs: 12000 }
    );
    if (!response.ok) return heuristicExtractTasks(transcript);
    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }>;
    };
    const raw = extractGeminiPartsText(data.candidates?.[0]?.content?.parts).trim();
    const parsed = JSON.parse(raw) as unknown;
    const arr = Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object' && Array.isArray((parsed as { tasks?: unknown }).tasks)
        ? (parsed as { tasks: unknown[] }).tasks
        : [];
    const valid: ExtractedVoiceTask[] = arr
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => ({
        title: String(item.title || '').trim().slice(0, 160),
        priority: (item.priority === 'high' || item.priority === 'low' ? item.priority : 'medium') as ExtractedVoiceTask['priority'],
        estimatedMinutes: Math.max(5, Math.min(240, Number(item.estimatedMinutes) || 30)),
      }))
      .filter((t) => t.title.length >= 3)
      .slice(0, 10);
    return valid.length > 0 ? valid : heuristicExtractTasks(transcript);
  } catch {
    return heuristicExtractTasks(transcript);
  }
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const apiKey = process.env.GEMINI_API_KEY?.trim();

  try {
    const body = (await req.json().catch(() => ({}))) as {
      audioBase64?: string;
      mimeType?: string;
      durationSeconds?: number;
      textFallback?: string;
    };

    const rawAudio = String(body?.audioBase64 || '').trim();
    const audioBase64 = rawAudio.includes(',') ? rawAudio.split(',')[1] : rawAudio;
    const mimeType = String(body?.mimeType || 'audio/webm').split(';')[0].trim() || 'audio/webm';
    const textFallback = String(body?.textFallback || '').trim();
    const durationSeconds = Math.max(0, Number(body?.durationSeconds) || 0);

    if ((!audioBase64 || audioBase64.length < 100) && !textFallback) {
      return NextResponse.json(
        { error: 'Nagranie głosowe jest zbyt krótkie — spróbuj ponownie lub wpisz treść notatki.' },
        { status: 400 }
      );
    }

    let transcript = textFallback;
    let usedModel = 'text-fallback';

    if (audioBase64 && audioBase64.length >= 100) {
      if (!apiKey) {
        if (!textFallback) {
          return NextResponse.json(
            { error: 'Brak klucza GEMINI_API_KEY w środowisku serwera.' },
            { status: 503 }
          );
        }
      } else {
        const { response: res, model } = await fetchGeminiGenerateContent(
          {
            contents: [
              {
                role: 'user',
                parts: [
                  {
                    text: 'Dokonaj dokładnej transkrypcji poniższego nagrania mowy w języku polskim. Zwróć wyłącznie czysty tekst wypowiedzi bez komentarzy, znaczników czasu ani formatowania Markdown. Jeśli w nagraniu nie ma mowy, zwróć pusty ciąg.',
                  },
                  {
                    inlineData: {
                      mimeType,
                      data: audioBase64,
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0,
              maxOutputTokens: 700,
            },
          },
          { apiKey, timeoutMs: 25000 }
        );

        usedModel = model;
        if (res.ok) {
          const data = (await res.json()) as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string; thought?: boolean }> } }>;
          };
          const geminiText = extractGeminiPartsText(data.candidates?.[0]?.content?.parts, ' ').trim();
          if (geminiText) {
            transcript = geminiText;
          }
        } else if (!textFallback) {
          const errText = await res.text().catch(() => '');
          return NextResponse.json(
            { error: `Gemini STT HTTP ${res.status}: ${errText.slice(0, 160)}` },
            { status: 502 }
          );
        }
      }
    }

    if (!transcript) {
      return NextResponse.json({ error: 'Nie usłyszano mowy na nagraniu.' }, { status: 422 });
    }

    const tasks = apiKey
      ? await extractTasksWithGemini(transcript, apiKey)
      : heuristicExtractTasks(transcript);

    const savedNote = {
      id: `vn_${Date.now()}_${randomUUID().slice(0, 6)}`,
      fileName: `voice-note-${Date.now()}.webm`,
      mimeType,
      sizeBytes: audioBase64 ? Math.floor((audioBase64.length * 3) / 4) : transcript.length,
      durationSeconds,
      createdAt: new Date().toISOString(),
      transcript,
      tasks,
      audioUrl: '',
      absolutePath: 'cloud-gemini',
    };

    return NextResponse.json({
      ok: true,
      transcript,
      tasks,
      savedNote,
      provider: 'gemini-stt',
      model: usedModel,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Błąd transkrypcji głosu' },
      { status: 500 }
    );
  }
}
