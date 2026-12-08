import { denyUnauthorized } from '@/lib/authGuard';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { execFile } from 'child_process';
import { promisify } from 'util';
import { NextRequest, NextResponse } from 'next/server';
import { GEMINI_BASE_URL } from '@/lib/geminiChatStream';

export const runtime = 'nodejs';
export const maxDuration = 30;

const execFileAsync = promisify(execFile);

const ALLOWED_VOICES = new Set([
  'Zosia (Enhanced)',
  'Ewa (Premium)',
  'Ewa (Enhanced)',
  'Krzysztof (Enhanced)',
  'Zosia',
  'Ewa',
  'Krzysztof',
  'Aoede',
  'Kore',
  'Puck',
]);

function stripMarkdownForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' kod źródłowy ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[*_#>|•]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 1200);
}

function wrapPcm16MonoToWav(pcmData: Buffer, sampleRate = 24000): Buffer {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = pcmData.byteLength;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0, 'ascii');
  header.writeUInt32LE(36 + dataSize, 4);
  header.write('WAVE', 8, 'ascii');
  header.write('fmt ', 12, 'ascii');
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36, 'ascii');
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmData]);
}

async function synthesizeGeminiCloudTts(
  cleanText: string,
  requestedVoice: string
): Promise<Buffer | null> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) return null;

  const voiceName = requestedVoice.toLowerCase().includes('krzysztof')
    ? 'Puck'
    : requestedVoice === 'Kore' || requestedVoice === 'Aoede' || requestedVoice === 'Puck'
      ? requestedVoice
      : 'Aoede';

  const ttsModel = process.env.GEMINI_TTS_MODEL?.trim() || 'gemini-2.5-flash-preview-tts';
  const res = await fetch(
    `${GEMINI_BASE_URL}/models/${encodeURIComponent(ttsModel)}:generateContent`,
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
                text: `Przeczytaj naturalnym, ciepłym polskim głosem dokładnie poniższy tekst bez dodawania własnych komentarzy:\n\n${cleanText}`,
              },
            ],
          },
        ],
        generationConfig: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
        },
      }),
      signal: AbortSignal.timeout(22000),
    }
  );

  if (!res.ok) return null;

  const data = (await res.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{
          inlineData?: { mimeType?: string; data?: string };
        }>;
      };
    }>;
  };

  const inline = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data)?.inlineData;
  if (!inline?.data) return null;

  const rawBuf = Buffer.from(inline.data, 'base64');
  if (rawBuf.byteLength < 64) return null;

  const mime = (inline.mimeType || '').toLowerCase();
  if (mime.includes('wav')) {
    return rawBuf;
  }

  const rateMatch = /rate=(\d+)/.exec(mime);
  const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
  return wrapPcm16MonoToWav(rawBuf, sampleRate);
}

export async function POST(req: NextRequest) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const body = (await req.json().catch(() => ({}))) as {
    text?: string;
    voice?: string;
  };

  const cleanText = stripMarkdownForSpeech(String(body?.text || ''));
  if (!cleanText) {
    return NextResponse.json({ error: 'Brak tekstu do syntezy mowy.' }, { status: 400 });
  }

  const requestedVoice = String(body?.voice || 'Aoede');

  // 1. Primary on both Vercel (Linux) and macOS: Gemini Cloud TTS (natural Polish voice)
  try {
    const geminiWav = await synthesizeGeminiCloudTts(cleanText, requestedVoice);
    if (geminiWav) {
      return new NextResponse(new Uint8Array(geminiWav), {
        status: 200,
        headers: {
          'Content-Type': 'audio/wav',
          'Content-Length': String(geminiWav.byteLength),
          'Cache-Control': 'no-store',
          'X-TTS-Engine': 'gemini-cloud-tts',
        },
      });
    }
  } catch (err) {
    console.warn('[tts] Gemini Cloud TTS fallback:', err instanceof Error ? err.message : err);
  }

  // 2. Local macOS fallback when GEMINI_API_KEY is unavailable
  if (process.platform !== 'darwin') {
    return NextResponse.json(
      {
        error:
          'Synteza chmurowa Gemini TTS chwilowo niedostępna — używam lektora przeglądarki (speechSynthesis).',
      },
      { status: 501 }
    );
  }

  const uid = crypto.randomUUID();
  const aiffPath = path.join(os.tmpdir(), `bm-tts-${uid}.aiff`);
  const wavPath = path.join(os.tmpdir(), `bm-tts-${uid}.wav`);

  try {
    const primaryVoice = ALLOWED_VOICES.has(requestedVoice)
      ? requestedVoice
      : 'Ewa (Premium)';
    const voiceChain = Array.from(
      new Set([primaryVoice, 'Ewa (Premium)', 'Ewa (Enhanced)', 'Zosia (Enhanced)', 'Krzysztof (Enhanced)', 'Zosia'])
    );

    let synthesized = false;
    let lastErr: unknown = null;
    for (const candidate of voiceChain) {
      try {
        await execFileAsync('/usr/bin/say', ['-v', candidate, '-r', '180', '-o', aiffPath, cleanText], {
          timeout: 15000,
        });
        synthesized = true;
        break;
      } catch (e) {
        lastErr = e;
      }
    }
    if (!synthesized) throw lastErr instanceof Error ? lastErr : new Error('Brak dostępnego głosu TTS');

    await execFileAsync(
      '/usr/bin/afconvert',
      ['-f', 'WAVE', '-d', 'LEI16@22050', aiffPath, wavPath],
      { timeout: 10000 }
    );

    const wavBuffer = await fs.readFile(wavPath);
    return new NextResponse(new Uint8Array(wavBuffer), {
      status: 200,
      headers: {
        'Content-Type': 'audio/wav',
        'Content-Length': String(wavBuffer.byteLength),
        'Cache-Control': 'no-store',
        'X-TTS-Engine': 'macos-say',
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Błąd syntezy TTS macOS' },
      { status: 500 }
    );
  } finally {
    await Promise.allSettled([fs.unlink(aiffPath), fs.unlink(wavPath)]);
  }
}
