'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  VolumeX,
  X,
  Trash2,
  Square,
  Sparkles,
} from 'lucide-react';
import BrandAiVortexIcon from '@/components/brand/BrandAiVortexIcon';
import {
  ClientVoiceOutput,
  startHybridDictation,
  type HybridDictationSession,
} from '@/lib/clientSpeech';
import {
  dispatchGeminiAction,
  getCombinedGeminiContext,
  getGeminiContextEntries,
  openGeminiAssistant,
  subscribeGeminiContext,
  subscribeGeminiOpen,
  type GeminiOpenPayload,
  type GeminiPanelAction,
} from '@/lib/geminiPanelBus';

function formatActionLabel(a: GeminiPanelAction): string {
  switch (a.type) {
    case 'gsc:setMetric':
      return `Wykres: ${a.metric}`;
    case 'gsc:refresh':
      return 'Odświeżono dane GSC';
    case 'gsc:excludeQuery':
      return `Wykluczono frazę: "${a.query}"`;
    case 'gsc:includeQuery':
      return `Przywrócono frazę: "${a.query}"`;
    case 'gsc:clearExclusions':
      return 'Wyczyszczono wykluczenia fraz';
    case 'tree:setProfile':
      return `Drzewo 3D: profil ${a.profile}`;
    case 'tree:setPalette':
      return `Drzewo 3D: paleta ${a.palette}`;
    case 'nav:goto':
      return `Przejście: ${a.path}`;
  }
}

function extractPanelActions(raw: string): { cleanText: string; actions: GeminiPanelAction[] } {
  const actions: GeminiPanelAction[] = [];
  const cleanText = raw
    .replace(/\[\[ACTION:(\{[\s\S]*?\})\]\]/g, (_, jsonStr: string) => {
      try {
        const parsed = JSON.parse(jsonStr) as GeminiPanelAction;
        if (parsed && typeof parsed.type === 'string') actions.push(parsed);
      } catch {
        // Ignore malformed action tag
      }
      return '';
    })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
  return { cleanText, actions };
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: string[];
}

export function GeminiTriggerButton({
  label = 'Gemini',
  prompt,
  autoSend = true,
  className = '',
}: {
  label?: string;
  prompt?: string;
  autoSend?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => openGeminiAssistant({ prompt, autoSend, label })}
      title="Otwórz rozmowę z Gemini (tekst i głos)"
      className={`inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-100 transition hover:border-cyan-300/70 hover:bg-cyan-500/25 ${className}`}
    >
      <BrandAiVortexIcon size={16} className="h-4 w-4" alt="Gemini AI" />
      <span>{label}</span>
    </button>
  );
}

export default function GeminiPanelAssistant() {
  const { data: session } = useSession();
  const role = session?.user?.role;
  const isStaff = role === 'ADMIN' || role === 'DOCTOR';
  const pathname = usePathname() || '/admin';
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [voiceReplyEnabled, setVoiceReplyEnabled] = useState(true);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [statusError, setStatusError] = useState<string | null>(null);
  const [contextLabels, setContextLabels] = useState<string[]>([]);

  const voiceOutRef = useRef<ClientVoiceOutput | null>(null);
  const dictationRef = useRef<HybridDictationSession | null>(null);
  const dictationRunIdRef = useRef(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const messagesRef = useRef<ChatItem[]>([]);
  messagesRef.current = messages;

  const ensureVoiceOut = useCallback(() => {
    if (!voiceOutRef.current) {
      voiceOutRef.current = new ClientVoiceOutput();
    }
    return voiceOutRef.current;
  }, []);

  useEffect(() => {
    const syncLabels = () => {
      setContextLabels(getGeminiContextEntries().map((e) => e.label));
    };
    syncLabels();
    return subscribeGeminiContext(syncLabels);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open, interimText]);

  useEffect(() => {
    return () => {
      dictationRef.current?.stop();
      voiceOutRef.current?.stop();
    };
  }, []);

  const speakText = useCallback(
    async (text: string) => {
      const clean = text.trim();
      if (!clean) return;
      const vo = ensureVoiceOut();
      setSpeaking(true);
      try {
        await vo.speak(clean);
      } finally {
        setSpeaking(false);
      }
    },
    [ensureVoiceOut]
  );

  const stopSpeech = useCallback(() => {
    voiceOutRef.current?.stop();
    setSpeaking(false);
  }, []);

  const sendMessage = useCallback(
    async (rawText: string, speakOverride?: boolean) => {
      const text = rawText.trim();
      if (!text || streaming) return;

      ensureVoiceOut().unlockOnGesture();
      setStatusError(null);
      setInput('');

      const userMsg: ChatItem = { id: `u-${Date.now()}`, role: 'user', content: text };
      const assistantId = `a-${Date.now() + 1}`;
      const historyForApi = [...messagesRef.current, userMsg]
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content }));

      setMessages((prev) => [...prev, userMsg, { id: assistantId, role: 'assistant', content: '' }]);
      setStreaming(true);

      let finalReply = '';
      try {
        const res = await fetch('/api/agent-llm/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: historyForApi,
            context: getCombinedGeminiContext(pathname),
          }),
        });

        if (!res.ok || !res.body) {
          const errData = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(errData.error || `Błąd Gemini HTTP ${res.status}`);
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            try {
              const ev = JSON.parse(trimmed) as { type?: string; content?: string; error?: string };
              if (ev.type === 'token' && ev.content) {
                finalReply += ev.content;
                const visible = finalReply.replace(/\[\[ACTION:[\s\S]*$/g, '').trim();
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantId ? { ...m, content: visible } : m))
                );
              } else if (ev.type === 'error' && ev.error) {
                throw new Error(ev.error);
              }
            } catch (parseErr) {
              if (parseErr instanceof Error && parseErr.message && !parseErr.message.includes('JSON')) {
                throw parseErr;
              }
            }
          }
        }

        const { cleanText, actions } = extractPanelActions(finalReply);
        const displayReply = cleanText || (actions.length > 0 ? 'Wykonano polecenie w panelu.' : 'Brak odpowiedzi z modelu Gemini.');
        const actionLabels: string[] = [];
        for (const act of actions) {
          actionLabels.push(formatActionLabel(act));
          if (act.type === 'nav:goto' && act.path.startsWith('/')) {
            router.push(act.path);
          } else {
            dispatchGeminiAction(act);
          }
        }
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: displayReply, actions: actionLabels } : m
          )
        );

        const shouldSpeak = speakOverride ?? voiceReplyEnabled;
        if (shouldSpeak && displayReply.trim()) {
          void speakText(displayReply);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Nie udało się połączyć z Gemini.';
        setStatusError(msg);
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, content: `⚠️ ${msg}` } : m
          )
        );
      } finally {
        setStreaming(false);
      }
    },
    [ensureVoiceOut, pathname, speakText, streaming, voiceReplyEnabled]
  );

  useEffect(() => {
    return subscribeGeminiOpen((payload: GeminiOpenPayload) => {
      ensureVoiceOut().unlockOnGesture();
      setOpen(true);
      if (payload.prompt) {
        if (payload.autoSend) {
          void sendMessage(payload.prompt);
        } else {
          setInput(payload.prompt);
        }
      }
    });
  }, [ensureVoiceOut, sendMessage]);

  const toggleVoiceTalk = async () => {
    ensureVoiceOut().unlockOnGesture();
    if (listening || dictationRef.current) {
      const active = dictationRef.current;
      dictationRef.current = null;
      setListening(false);
      setInterimText('Przetwarzam głos...');
      active?.stop();
      return;
    }

    stopSpeech();
    setStatusError(null);
    setInterimText('Słucham... mów normalnie po polsku');
    setListening(true);

    const runId = ++dictationRunIdRef.current;

    const session = await startHybridDictation({
      onInterim: (txt) => {
        if (dictationRunIdRef.current !== runId) return;
        setInterimText(txt);
      },
      onFinalText: (txt) => {
        if (dictationRunIdRef.current !== runId) return;
        setInterimText('');
        setListening(false);
        dictationRef.current = null;
        if (txt.trim()) {
          void sendMessage(txt.trim(), true);
        }
      },
      onError: (errMsg) => {
        if (dictationRunIdRef.current !== runId) return;
        setStatusError(errMsg);
        setInterimText('');
        setListening(false);
        dictationRef.current = null;
      },
      onEnd: () => {
        if (dictationRunIdRef.current !== runId) return;
        setListening(false);
        setInterimText('');
        dictationRef.current = null;
      },
    });

    if (dictationRunIdRef.current !== runId) {
      session?.stop();
      return;
    }

    if (!session) {
      setListening(false);
      setInterimText('');
    } else {
      dictationRef.current = session;
    }
  };

  const quickPrompts = useMemo(() => {
    if (pathname.includes('/admin/seo-analityka')) {
      return [
        'Przeanalizuj Drzewo Rdzenia 3D i wskaż 2 priorytety.',
        'Które zapytania z Macierzy Szans SEO dadzą najszybszy wzrost?',
        'Podsumuj krótko kliknięcia, CTR i urządzenia z GSC.',
      ];
    }
    if (pathname.startsWith('/lekarz')) {
      return [
        'Podsumuj kluczowe kroki dzisiejszej konsultacji w BM Clinic.',
        'Przypomnij zalecenia pozabiegowe dla pacjenta po zabiegu laserowym.',
      ];
    }
    return [
      'Co teraz jest najważniejsze w tym panelu BM Clinic?',
      'Pomóż mi szybko zaplanować najbliższe zadania SEO i kliniczne.',
    ];
  }, [pathname]);

  if (!isStaff) return null;

  return (
    <>
      {/* Floating Gemini Launch Button visible across all panels & pages for logged-in staff */}
      <button
        type="button"
        onClick={() => {
          ensureVoiceOut().unlockOnGesture();
          setOpen((v) => !v);
        }}
        aria-label="Otwórz asystenta Gemini (rozmowa tekstowa i głosowa)"
        className="fixed bottom-5 right-5 z-[9990] flex items-center gap-2.5 rounded-full border border-[#d4af37]/70 bg-[#0d1626]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_36px_rgba(6,182,212,0.4)] backdrop-blur-md transition hover:scale-[1.03] hover:border-amber-300"
      >
        <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/30 to-amber-400/25">
          <BrandAiVortexIcon size={22} className="h-5 w-5" alt="Gemini" />
          <span
            className={`absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-[#0d1626] ${
              listening
                ? 'animate-ping bg-rose-400'
                : speaking
                  ? 'animate-pulse bg-amber-400'
                  : 'bg-emerald-400'
            }`}
          />
        </span>
        <span className="hidden sm:inline">Gemini · Głos</span>
      </button>

      {/* Slide-over Conversational Gemini Drawer (Text + Voice) */}
      {open && (
        <aside className="fixed bottom-20 right-4 z-[9990] flex h-[min(76vh,620px)] w-[min(94vw,430px)] flex-col overflow-hidden rounded-3xl border border-cyan-400/35 bg-[#0b1220]/98 text-slate-100 shadow-[0_28px_80px_rgba(0,0,0,0.72)] backdrop-blur-xl">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandAiVortexIcon size={24} className="h-6 w-6" alt="Gemini" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">Gemini · Rozmowa AI</p>
                <p className="truncate text-[11px] text-cyan-300">
                  {contextLabels.length > 0
                    ? `Kontekst: ${contextLabels.join(' + ')}`
                    : `Panel: ${pathname}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  if (voiceReplyEnabled) stopSpeech();
                  setVoiceReplyEnabled((v) => !v);
                }}
                title={voiceReplyEnabled ? 'Odpowiedzi głosowe WŁĄCZONE' : 'Odpowiedzi głosowe WYŁĄCZONE'}
                className={`rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition ${
                  voiceReplyEnabled
                    ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                    : 'border-white/15 bg-white/5 text-slate-400'
                }`}
              >
                {voiceReplyEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              </button>
              {speaking && (
                <button
                  type="button"
                  onClick={stopSpeech}
                  title="Zatrzymaj mowę"
                  className="rounded-lg border border-amber-400/40 bg-amber-500/20 p-1.5 text-amber-200 hover:bg-amber-500/30"
                >
                  <Square className="h-3.5 w-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  setMessages([]);
                  setStatusError(null);
                }}
                title="Wyczyść rozmowę"
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-400 hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                title="Zamknij"
                className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs">
            {messages.length === 0 && (
              <div className="space-y-3 py-2">
                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 p-3 text-slate-200">
                  <p className="font-semibold text-cyan-200 flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5" />
                    Rozmawiaj normalnie — pisemnie lub głosowo
                  </p>
                  <p className="mt-1 text-[11px] text-slate-300">
                    Kliknij mikrofon, aby zadać pytanie głosowo. Gemini widzi aktywne wykresy tego ekranu i odpowie tekstem oraz lektorem.
                  </p>
                </div>
                <div className="space-y-1.5">
                  {quickPrompts.map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => void sendMessage(qp)}
                      className="block w-full rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left text-slate-200 transition hover:border-cyan-400/40 hover:bg-cyan-500/10"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-cyan-500/20 text-cyan-50 border border-cyan-400/30'
                      : 'bg-white/[0.06] text-slate-100 border border-white/10'
                  }`}
                >
                  {m.content || (streaming ? 'Gemini analizuje...' : '')}
                </div>
                {m.actions && m.actions.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-1">
                    {m.actions.map((lbl, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-200"
                      >
                        ✓ {lbl}
                      </span>
                    ))}
                  </div>
                )}
                {m.role === 'assistant' && m.content && !streaming && (
                  <button
                    type="button"
                    onClick={() => void speakText(m.content)}
                    className="mt-1 inline-flex items-center gap-1 text-[10px] text-slate-400 hover:text-cyan-300"
                  >
                    <Volume2 className="h-3 w-3" />
                    Odsłuchaj
                  </button>
                )}
              </div>
            ))}

            {interimText && (
              <div className="rounded-xl border border-rose-400/35 bg-rose-500/10 px-3 py-2 text-[11px] text-rose-200">
                🎙️ {interimText}
              </div>
            )}

            {statusError && (
              <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-[11px] text-amber-200">
                {statusError}
              </div>
            )}
          </div>

          {/* Input + Voice Controls */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-white/10 bg-white/[0.03] p-3"
          >
            <button
              type="button"
              onClick={() => void toggleVoiceTalk()}
              disabled={streaming}
              title={listening ? 'Zatrzymaj i wyślij głos' : 'Mów do Gemini'}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition ${
                listening
                  ? 'border-rose-400 bg-rose-500 text-white animate-pulse'
                  : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
              }`}
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={listening ? 'Nagrywam głos...' : 'Napisz lub kliknij mikrofon...'}
              disabled={streaming}
              className="h-10 flex-1 rounded-xl border border-white/12 bg-black/35 px-3 text-xs text-white placeholder:text-slate-400 focus:border-cyan-400/60 focus:outline-none"
            />

            <button
              type="submit"
              disabled={streaming || !input.trim()}
              title="Wyślij"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500 text-slate-950 transition hover:bg-cyan-400 disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
