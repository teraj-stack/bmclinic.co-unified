import { NextRequest, NextResponse } from 'next/server';
import { denyUnauthorized } from '@/lib/authGuard';
import { GEMINI_MODEL } from '@/lib/geminiChatStream';

const GEMINI_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta';

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: 'Brak klucza GEMINI_API_KEY w środowisku serwera (dodaj w Vercel -> Environment Variables lub .env.local).' },
      { status: 503 }
    );
  }

  try {
    const body = (await req.json().catch(() => ({}))) as {
      audioBase64?: string;
      mimeType?: string;
    };

    const audioBase64 = String(body?.audioBase64 || '').trim();
    const mimeType = String(body?.mimeType || 'audio/webm').split(';')[0].trim() || 'audio/webm';

    if (!audioBase64 || audioBase64.length < 100) {
      return NextResponse.json({ error: 'Nagranie głosowe jest zbyt krótkie.' }, { status: 400 });
    }

    const res = await fetch(
      `${GEMINI_BASE_URL}/models/${encodeURIComponent(GEMINI_MODEL)}:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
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
            maxOutputTokens: 512,
          },
        }),
        signal: AbortSignal.timeout(25000),
      }
    );

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      return NextResponse.json(
        { error: `Gemini STT HTTP ${res.status}: ${errText.slice(0, 160)}` },
        { status: 502 }
      );
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const transcript = (data.candidates?.[0]?.content?.parts ?? [])
      .map((p) => p.text ?? '')
      .join(' ')
      .trim();

    if (!transcript) {
      return NextResponse.json({ error: 'Nie usłyszano mowy na nagraniu.' }, { status: 422 });
    }

    return NextResponse.json({ transcript, provider: 'gemini-stt', model: GEMINI_MODEL });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Błąd transkrypcji głosu' },
      { status: 500 }
    );
  }
}
