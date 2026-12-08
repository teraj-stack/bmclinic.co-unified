import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { denyUnauthorized } from '@/lib/authGuard';
import {
  addCustomPatientKeyword,
  analyzePolishReadabilityAndAeo,
  getPublicationEffectivenessSnapshot,
  sanitizeArticleSlug,
  saveOrUpdateMdxArticle,
} from '@/lib/publicationAnalyticsStore';
import { PATIENT_KEYWORDS_2026_12_06, type KeywordToneType, type PatientKeywordEntry } from '@/lib/patientKeywordsDataset';

interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

interface DraftResult {
  assistantReply: string;
  providerUsed: string;
  draft: {
    slug: string;
    title: string;
    description: string;
    targetRoute: string;
    keywords: string[];
    content: string;
  };
}

function extractJsonBlock(raw: string): Record<string, unknown> | null {
  const cleaned = raw.replace(/```json\s*/gi, '').replace(/```\s*/g, '');
  const start = cleaned.indexOf('{');
  if (start < 0) return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') inStr = true;
    else if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        try {
          return JSON.parse(cleaned.slice(start, i + 1)) as Record<string, unknown>;
        } catch {
          return null;
        }
      }
    }
  }
  return null;
}

function buildDeterministicEmpatheticDraft(params: {
  doctorPrompt: string;
  selectedKeywords: PatientKeywordEntry[];
  workspaceNotes: string;
  currentDraft?: Partial<DraftResult['draft']>;
}): DraftResult['draft'] {
  const kws = params.selectedKeywords.length
    ? params.selectedKeywords
    : PATIENT_KEYWORDS_2026_12_06.slice(0, 3);
  const rawList = kws.map((k) => k.rawPhrase.replace(/\s*\(powtórzone\)/i, ''));
  const quotedList = rawList.slice(0, 3).map((r) => `„${r}”`).join(', ');
  const primaryTarget = params.currentDraft?.targetRoute || kws[0]?.targetRoute || '/medycyna-estetyczna';

  const title =
    params.currentDraft?.title && params.currentDraft.title.trim().length > 8 && params.doctorPrompt.toLowerCase().includes('zaktualizuj')
      ? params.currentDraft.title.trim()
      : `${quotedList} — dlaczego oceniamy siebie tak surowo i co naprawdę wyjaśnia lekarz?`;

  const slug = sanitizeArticleSlug(params.currentDraft?.slug || rawList.slice(0, 3).join('-') + '-perspektywa-lekarska');
  const description = `Wpisujesz w wyszukiwarkę ${quotedList}? Zobacz spokojne wyjaśnienie lekarskie dr. Jana Bujoka w BM Clinic: skąd biorą się te objawy fizjologicznie i jak pomóc tkankom bez poczucia winy.`;

  const reframesBullets = kws
    .map(
      (k) =>
        `- **„${k.rawPhrase.replace(/\s*\(powtórzone\)/i, '')}” (${k.normalizedPhrase})** — ${k.empatheticReframe}`,
    )
    .join('\n');

  const workspaceBlock = params.workspaceNotes.trim()
    ? `\n## Dodatkowe wskazówki z gabinetu i notatek klinicznych\n\n${params.workspaceNotes.trim()}\n`
    : '';

  const doctorAngleBlock = params.doctorPrompt.trim()
    ? `\n## Na co najczęściej zwracają uwagę pacjentki podczas rozmowy w gabinecie?\n\nZ perspektywy lekarskiej regularnie widzimy pytanie: *${params.doctorPrompt.trim()}*. Pierwszym krokiem nie jest sprzedaż zabiegu, lecz oddzielenie surowej samooceny od realnej anatomii, gospodarki wodno-limfatycznej, mikrokrążenia i przebudowy włókien kolagenowych.\n`
    : '';

  const content = `## Zatrzymaj się na chwilę przy słowach wpisanych w wyszukiwarkę

Kiedy patrzymy na siebie zmęczonym wzrokiem pod koniec dnia, bardzo łatwo użyć wobec własnego ciała ostrych, niesprawiedliwych określeń takich jak ${quotedList}. W gabinecie lekarskim BM Clinic zaczynamy od najważniejszej zasady: **to nie jest Twoja wina ani żaden „defekt urody”**. Za każdym z tych potocznych haseł stoi konkretny, zrozumiały proces biologiczny, któremu można spokojnie zaradzić.

## Co z perspektywy medycznej kryje się pod tymi hasłami?

${reframesBullets}
${doctorAngleBlock}${workspaceBlock}
## Spokojna diagnostyka zamiast surowego oceniania siebie

Zamiast szukać agresywnych metod na własną rękę, warto zacząć od rzeczowej, empatycznej konsultacji lekarskiej (oraz obiektywnej oceny parametrów tkanek — m.in. badania USG Doppler przy dolegliwościach nóg lub standaryzowanej analizy bariery naskórkowej **MySkinCode**). Dopiero znając przyczynę, dobieramy bezpieczny, etapowy plan postępowania dopasowany do Twojego komfortu.`;

  return {
    slug,
    title,
    description,
    targetRoute: primaryTarget,
    keywords: rawList,
    content,
  };
}

async function checkOllamaStatus(): Promise<{ available: boolean; models: string[] }> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 1500);
    const res = await fetch('http://127.0.0.1:11434/api/tags', { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) return { available: false, models: [] };
    const data = (await res.json()) as { models?: Array<{ name: string }> };
    return {
      available: true,
      models: (data.models || []).map((m) => m.name),
    };
  } catch {
    return { available: false, models: [] };
  }
}

export async function GET() {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  const snapshot = getPublicationEffectivenessSnapshot();
  const ollama = await checkOllamaStatus();
  const geminiConfigured = Boolean(
    process.env.GEMINI_API_KEY ||
      process.env.GOOGLE_API_KEY ||
      process.env.GOOGLE_GENERATIVE_AI_API_KEY,
  );

  return NextResponse.json({
    ok: true,
    engines: {
      geminiConfigured,
      ollamaAvailable: ollama.available,
      ollamaModels: ollama.models,
      notebookWorkspaceBridge: true,
    },
    ...snapshot,
  });
}

export async function POST(req: Request) {
  const denied = await denyUnauthorized(['ADMIN', 'DOCTOR']);
  if (denied) return denied;

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const action = String(body.action || '');

    if (action === 'publish') {
      const title = String(body.title || '').trim();
      const description = String(body.description || '').trim();
      const content = String(body.content || '').trim();
      if (!title || !content) {
        return NextResponse.json(
          { error: 'Tytuł oraz treść artykułu są wymagane do publikacji.' },
          { status: 400 },
        );
      }
      const saved = saveOrUpdateMdxArticle({
        slug: typeof body.slug === 'string' ? body.slug : undefined,
        title,
        description: description || title,
        targetRoute: typeof body.targetRoute === 'string' ? body.targetRoute : '/rezerwacja',
        keywords: Array.isArray(body.keywords) ? body.keywords.map(String) : [],
        content,
      });
      revalidatePath('/blog');
      revalidatePath(`/blog/${saved.slug}`);
      revalidatePath('/admin');
      revalidatePath('/admin/artykuly-ai');

      return NextResponse.json({
        ok: true,
        article: saved,
        publicUrl: `/blog/${saved.slug}`,
        snapshot: getPublicationEffectivenessSnapshot(),
      });
    }


    if (action === 'optimize_article') {
      const targetSlug = String(body.slug || '').trim();
      const snapshot = getPublicationEffectivenessSnapshot();
      const article = snapshot.articles.find((a) => a.slug === targetSlug);
      if (!article) {
        return NextResponse.json({ error: 'Nie znaleziono artykułu o podanym slug.' }, { status: 404 });
      }
      const geminiKey =
        process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY;
      if (!geminiKey) {
        return NextResponse.json(
          { error: 'Brak klucza GEMINI_API_KEY na serwerze — nie można uruchomić Gemini Flash.' },
          { status: 503 },
        );
      }

      const beforeScore = article.readability;
      const optPrompt = `Jesteś redaktorem medycznym SEO/AEO kliniki BM Clinic (ul. Targowa 44, Warszawa, dr Jan Bujok).
Zoptymalizuj poniższy artykuł medyczny po polsku, aby maksymalnie poprawić:
1. Czytelność FOG-PL (>= 85/100): krótsze, naturalne zdania (średnio 11–15 słów), mniej żargonu, proste wyjaśnienia dla pacjenta.
2. Gotowość AEO / SEO (>= 90/100):
   - Tytuł 32–70 znaków,
   - Opis meta 130–160 znaków,
   - Minimum 3–4 nagłówki H2 (##) w formie pytań pacjentów + 1–2 podnagłówki H3 (###),
   - Bezpośrednia, konkretna odpowiedź w 1–2 zdaniach tuż pod każdym nagłówkiem H2 (AEO),
   - Przynajmniej 1–2 listy punktowane (-),
   - Głębia tematyczna minimum 600–750 słów,
   - Krótka sekcja FAQ (## Najczęstsze pytania pacjentów).
3. ZAKAZY REDAKCYJNE BM CLINIC: nigdy nie używaj słów „analny/analne/analna” (zawsze: „przetoka okołoodbytnicza”, „okolica odbytu”). Empatyczny, spokojny, lekarski ton.

Obecny stan artykułu:
- Tytuł: ${article.title}
- Opis meta: ${article.description}
- Slug: ${article.slug}
- Obecne wyniki: Czytelność ${beforeScore.readabilityScore}/100 (śr. ${beforeScore.avgWordsPerSentence} sł./zd., ${beforeScore.complexWordPct}% trudnych słów), AEO/SEO ${beforeScore.aeoReadinessScore}/100, ${article.wordCount} słów.
- Treść:
${article.content}

Zwróć WYŁĄCZNIE poprawny JSON:
{
  "assistantReply": "2-3 zdania po polsku co dokładnie poprawiono w tekście.",
  "title": "...",
  "description": "...",
  "keywords": ["..."],
  "content": "Pełna zoptymalizowana treść Markdown (bez frontmatteru ---)"
}`;

      const gemRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: optPrompt }] }],
            generationConfig: { responseMimeType: 'application/json', temperature: 0.45 },
          }),
          signal: AbortSignal.timeout(35000),
        },
      );
      if (!gemRes.ok) {
        return NextResponse.json(
          { error: `Gemini 2.5 Flash zwrócił HTTP ${gemRes.status}.` },
          { status: 502 },
        );
      }
      const gemJson = (await gemRes.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = gemJson.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('\\n') || '';
      const parsed = extractJsonBlock(rawText);
      if (!parsed || typeof parsed.content !== 'string' || parsed.content.trim().length < 200) {
        return NextResponse.json(
          { error: 'Gemini Flash nie zwrócił kompletnej treści JSON. Spróbuj ponownie.' },
          { status: 502 },
        );
      }

      const nextTitle = typeof parsed.title === 'string' && parsed.title.trim() ? parsed.title.trim() : article.title;
      const nextDesc = typeof parsed.description === 'string' && parsed.description.trim() ? parsed.description.trim() : article.description;
      const nextContent = parsed.content.trim();
      const nextKeywords = Array.isArray(parsed.keywords)
        ? parsed.keywords.map(String).filter(Boolean)
        : article.keywords;

      const afterScore = analyzePolishReadabilityAndAeo({
        title: nextTitle,
        description: nextDesc,
        slug: article.slug,
        content: nextContent,
        targetRoute: article.targetRoute,
      });

      let savedToDisk = false;
      if (body.autoSave === true) {
        try {
          saveOrUpdateMdxArticle({
            slug: article.slug,
            title: nextTitle,
            description: nextDesc,
            targetRoute: article.targetRoute,
            keywords: nextKeywords,
            content: nextContent,
          });
          revalidatePath('/blog');
          revalidatePath(`/blog/${article.slug}`);
          revalidatePath('/admin/artykuly-ai');
          savedToDisk = true;
        } catch {
          // Vercel serverless filesystem is read-only; return optimized draft cleanly for review/commit
          savedToDisk = false;
        }
      }

      return NextResponse.json({
        ok: true,
        providerUsed: 'gemini-2.5-flash',
        savedToDisk,
        assistantReply:
          typeof parsed.assistantReply === 'string' && parsed.assistantReply.trim()
            ? parsed.assistantReply.trim()
            : 'Zoptymalizowano artykuł pod kątem czytelności FOG-PL i struktury AEO.',
        before: beforeScore,
        after: afterScore,
        draft: {
          slug: article.slug,
          title: nextTitle,
          description: nextDesc,
          targetRoute: article.targetRoute,
          keywords: nextKeywords,
          content: nextContent,
        },
      });
    }

    if (action === 'add_keyword') {
      const rawPhrase = String(body.rawPhrase || '').trim();
      const empatheticReframe = String(body.empatheticReframe || '').trim();
      if (!rawPhrase || !empatheticReframe) {
        return NextResponse.json(
          { error: 'Podaj frazę pacjentki oraz empatyczne wyjaśnienie lekarskie.' },
          { status: 400 },
        );
      }
      const created = addCustomPatientKeyword({
        rawPhrase,
        normalizedPhrase: typeof body.normalizedPhrase === 'string' ? body.normalizedPhrase : rawPhrase,
        score: Number(body.score) || 85,
        toneType: (body.toneType as KeywordToneType) || 'samokrytyczna',
        cluster: (body.cluster as PatientKeywordEntry['cluster']) || 'twarz-skora-msc',
        empatheticReframe,
        targetRoute: typeof body.targetRoute === 'string' ? body.targetRoute : '/medycyna-estetyczna',
      });
      return NextResponse.json({
        ok: true,
        keyword: created,
        snapshot: getPublicationEffectivenessSnapshot(),
      });
    }

    if (action === 'chat_draft') {
      const doctorPrompt = String(body.message || '').trim();
      const preferredEngine = String(body.engine || 'auto');
      const workspaceNotes = String(body.workspaceNotes || '').trim();
      const selectedRawPhrases = Array.isArray(body.selectedPhrases)
        ? body.selectedPhrases.map((s) => String(s).toLowerCase())
        : [];
      const history = Array.isArray(body.history) ? (body.history as ChatTurn[]).slice(-6) : [];
      const currentDraft = (body.currentDraft || {}) as Partial<DraftResult['draft']>;

      const snapshot = getPublicationEffectivenessSnapshot();
      const selectedKeywords = snapshot.keywords.filter((k) =>
        selectedRawPhrases.includes(k.rawPhrase.toLowerCase()),
      );

      const systemPrompt = `Jesteś redaktorem medycznym i partnerem konwersacyjnym dr. Jana Bujoka w klinice BM Clinic (Warszawa).
Tworzysz oraz aktualizujesz artykuły edukacyjne w Strefie Pacjenta (/blog) w oparciu o realne, często samokrytyczne frazy wpisywane przez pacjentki w wyszukiwarkę.

KLUCZOWA ZASADA KLINICZNA DR. BUJOKA:
Pacjentki oceniające krytycznie swój wygląd bardzo często wpisują surowe, samokrytyczne hasła (np. „brzydka skóra”, „ulany brzuch”, „złe oczy”, „stare szyje”, „galaretka”, „brzydkie nogi”) zamiast nazw zabiegów medycznych.
Każdy artykuł MUSI już w pierwszym akapicie zatrzymać samokrytykę, zdjąć z kobiety poczucie winy i spokojnie wytłumaczyć fizjologię (anatomia, powięź, układ żylno-limfatyczny, bariera hydrolipidowa BHL, hormony, stres), a dopiero potem przedstawić bezpieczną diagnostykę i metody lekarskie w BM Clinic.

Zwróć WYŁĄCZNIE poprawny obiekt JSON o strukturze:
{
  "assistantReply": "Krótka odpowiedź w rozmowie z lekarzem po polsku (2-4 zdania: co zmieniłeś/dodałeś i jakie słowa kluczowe wplotłeś)",
  "slug": "slug-artykulu-bez-polskich-znakow",
  "title": "Empatyczny, trafiający w zapytanie tytuł artykułu",
  "description": "Opis meta SEO/AEO 140-165 znaków z empatycznym przeformułowaniem",
  "targetRoute": "/renasculpt lub /uslugi/zylaki-naczynka lub /diagnostyka-skory-warszawa lub /medycyna-estetyczna",
  "keywords": ["fraza 1", "fraza 2"],
  "content": "Pełna treść artykułu w czystym Markdown (nagłówki ##, wypunktowania, ok. 350-600 słów, po polsku, bez frontmatteru ---)"
}`;

      const kwContext = selectedKeywords
        .map(
          (k) =>
            `• Fraza: "${k.rawPhrase}" (${k.normalizedPhrase}, waga ${k.score}, ton: ${k.toneType}) → Empatyczne ujęcie lekarskie: ${k.empatheticReframe} [Ścieżka: ${k.targetRoute}]`,
        )
        .join('\n');

      const userPayload = [
        `Zalecenie lekarskie dr. Bujoka: ${doctorPrompt || 'Przygotuj empatyczny artykuł dla wybranych fraz pacjentek.'}`,
        kwContext ? `\nWybrane słowa kluczowe pacjentek:\n${kwContext}` : '',
        workspaceNotes ? `\nNotatki z Google Workspace / NotebookLM:\n${workspaceNotes}` : '',
        currentDraft?.content
          ? `\nAktualna wersja robocza artykułu do aktualizacji (tytuł: "${currentDraft.title || ''}", slug: "${currentDraft.slug || ''}"):\n${currentDraft.content.slice(0, 3500)}`
          : '',
        history.length
          ? `\nPoprzednie wiadomości rozmowy:\n${history.map((h) => `${h.role}: ${h.text}`).join('\n')}`
          : '',
      ]
        .filter(Boolean)
        .join('\n');

      let parsedLlm: Record<string, unknown> | null = null;
      let providerUsed = 'deterministic-clinical-composer';

      const geminiKey =
        process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY;

      // 1. Gemini API (jeśli wybrany lub auto i skonfigurowany klucz)
      if ((preferredEngine === 'gemini' || preferredEngine === 'auto') && geminiKey) {
        try {
          const gemRes = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: 'user', parts: [{ text: userPayload }] }],
                generationConfig: { responseMimeType: 'application/json', temperature: 0.55 },
              }),
            },
          );
          if (gemRes.ok) {
            const gemJson = (await gemRes.json()) as {
              candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
            };
            const text = gemJson.candidates?.[0]?.content?.parts?.[0]?.text || '';
            parsedLlm = extractJsonBlock(text);
            if (parsedLlm) providerUsed = 'Google Gemini 2.5 Flash';
          }
        } catch {
          // fallback do lokalnego modelu Ollama
        }
      }

      // 2. Lokalny model konwersacyjny Ollama (llama3.1:8b / bm-voice-builder)
      if (!parsedLlm && (preferredEngine === 'ollama' || preferredEngine === 'auto')) {
        try {
          const ollamaStatus = await checkOllamaStatus();
          if (ollamaStatus.available && ollamaStatus.models.length > 0) {
            const preferredModel =
              ollamaStatus.models.find((m) => m.startsWith('llama3.1')) ||
              ollamaStatus.models.find((m) => m.startsWith('bm-voice-builder')) ||
              ollamaStatus.models[0];
            const ctrl = new AbortController();
            const timer = setTimeout(() => ctrl.abort(), 28000);
            const olRes = await fetch('http://127.0.0.1:11434/api/chat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: ctrl.signal,
              body: JSON.stringify({
                model: preferredModel,
                stream: false,
                format: 'json',
                messages: [
                  { role: 'system', content: systemPrompt },
                  { role: 'user', content: userPayload },
                ],
              }),
            });
            clearTimeout(timer);
            if (olRes.ok) {
              const olJson = (await olRes.json()) as { message?: { content?: string } };
              parsedLlm = extractJsonBlock(olJson.message?.content || '');
              if (parsedLlm) providerUsed = `Ollama (${preferredModel})`;
            }
          }
        } catch {
          // fallback deterministyczny
        }
      }

      const fallbackDraft = buildDeterministicEmpatheticDraft({
        doctorPrompt,
        selectedKeywords,
        workspaceNotes,
        currentDraft,
      });

      const finalDraft: DraftResult['draft'] = {
        slug: sanitizeArticleSlug(String(parsedLlm?.slug || currentDraft.slug || fallbackDraft.slug)),
        title: String(parsedLlm?.title || fallbackDraft.title).trim(),
        description: String(parsedLlm?.description || fallbackDraft.description).trim(),
        targetRoute: String(parsedLlm?.targetRoute || fallbackDraft.targetRoute).trim(),
        keywords: Array.isArray(parsedLlm?.keywords)
          ? parsedLlm!.keywords.map(String)
          : fallbackDraft.keywords,
        content: String(parsedLlm?.content || fallbackDraft.content).trim(),
      };

      const assistantReply =
        typeof parsedLlm?.assistantReply === 'string' && parsedLlm.assistantReply.trim().length > 0
          ? parsedLlm.assistantReply.trim()
          : `Przygotowałem wersję roboczą artykułu „${finalDraft.title}” z wplecionymi frazami (${finalDraft.keywords.join(', ')}) i empatycznym otwarciem zdejmującym samokrytykę już na etapie wyszukiwania. Możesz doprecyzować kolejne zalecenia w rozmowie lub od razu kliknąć publikację na stronę /blog.`;

      return NextResponse.json({
        ok: true,
        assistantReply,
        providerUsed,
        draft: finalDraft,
      });
    }

    return NextResponse.json({ error: 'Nieznana akcja API.' }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || 'Błąd przetwarzania w module artykułów AI.' },
      { status: 500 },
    );
  }
}
