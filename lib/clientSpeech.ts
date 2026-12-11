'use client';

// Minimal 1-sample silent WAV data URI for unlocking HTMLAudioElement on user click gesture
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

interface SpeechRecognitionAltLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAltLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((ev: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export interface SpeakResult {
  ok: boolean;
  engine: 'macos-tts' | 'webspeech' | 'blocked' | 'empty';
  audioUrl?: string;
  error?: string;
}

export class ClientVoiceOutput {
  private audioEl: HTMLAudioElement | null = null;
  private activeObjectUrl: string | null = null;
  private activeUtterances: SpeechSynthesisUtterance[] = [];
  private speechResumeTimer: ReturnType<typeof setInterval> | null = null;
  private speakGen = 0;
  private unlocked = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioEl) {
      this.audioEl = new Audio();
      this.audioEl.preload = 'auto';
    }
    return this.audioEl;
  }

  /**
   * Call synchronously inside a click/tap handler before async fetch() calls
   * so Safari/Chrome keep audio playback permission unlocked.
   */
  unlockOnGesture(): void {
    const audio = this.ensureAudio();
    if (!audio || this.unlocked) return;
    try {
      audio.src = SILENT_WAV_DATA_URI;
      const p = audio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          audio.pause();
          audio.currentTime = 0;
          this.unlocked = true;
        }).catch(() => {
          // Ignore silent unlock rejection
        });
      }
    } catch {
      // Ignore
    }
  }

  stop(): void {
    this.speakGen += 1;
    if (this.speechResumeTimer) {
      clearInterval(this.speechResumeTimer);
      this.speechResumeTimer = null;
    }
    this.activeUtterances = [];
    if (this.audioEl) {
      try {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
      } catch {
        // Ignore
      }
    }
    if (this.activeObjectUrl) {
      URL.revokeObjectURL(this.activeObjectUrl);
      this.activeObjectUrl = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  private pickBestPolishVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const plVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('pl'));
    if (plVoices.length === 0) return null;

    const scoreVoice = (v: SpeechSynthesisVoice): number => {
      const n = v.name.toLowerCase();
      if (n.includes('ewa') && n.includes('premium')) return 100;
      if (n.includes('premium')) return 95;
      if (n.includes('ewa') && n.includes('enhanced')) return 90;
      if (n.includes('zosia') && n.includes('enhanced')) return 88;
      if (n.includes('krzysztof') && n.includes('enhanced')) return 85;
      if (n.includes('enhanced') || n.includes('natural')) return 80;
      if (n.includes('google polski')) return 75;
      if (n.includes('ewa')) return 60;
      if (n.includes('zosia')) return 55;
      return 40;
    };

    return [...plVoices].sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] ?? null;
  }

  private cleanTextForSpeech(raw: string): string {
    return raw
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/https?:\/\/\S+/g, '')
      .replace(/[*_#>|•]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 1200);
  }

  private splitIntoShortChunks(text: string, maxLen = 150): string[] {
    const sentences = text
      .split(/(?<=[.!?…])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const chunks: string[] = [];
    let current = '';
    for (const s of sentences) {
      if (s.length > maxLen) {
        if (current) {
          chunks.push(current);
          current = '';
        }
        const words = s.split(/\s+/);
        let sub = '';
        for (const w of words) {
          if ((sub + ' ' + w).trim().length > maxLen) {
            if (sub) chunks.push(sub.trim());
            sub = w;
          } else {
            sub = (sub + ' ' + w).trim();
          }
        }
        if (sub) chunks.push(sub.trim());
      } else if ((current + ' ' + s).trim().length > maxLen) {
        if (current) chunks.push(current.trim());
        current = s;
      } else {
        current = (current + ' ' + s).trim();
      }
    }
    if (current) chunks.push(current.trim());
    return chunks.length > 0 ? chunks : [text.slice(0, maxLen)];
  }

  private speakWebSpeech(text: string): Promise<boolean> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return Promise.resolve(false);
    }
    const cleaned = this.cleanTextForSpeech(text);
    if (!cleaned) return Promise.resolve(false);

    const gen = this.speakGen;
    const chunks = this.splitIntoShortChunks(cleaned, 150);

    return new Promise<boolean>((resolve) => {
      try {
        window.speechSynthesis.cancel();
        // Chrome macOS workaround: periodic resume() prevents silent 15s cutoff
        this.speechResumeTimer = setInterval(() => {
          if (this.speakGen !== gen) {
            if (this.speechResumeTimer) clearInterval(this.speechResumeTimer);
            return;
          }
          try {
            if (window.speechSynthesis.paused) window.speechSynthesis.resume();
          } catch {
            // Ignore
          }
        }, 4000);

        const bestVoice = this.pickBestPolishVoice();
        let idx = 0;

        const finish = (ok: boolean) => {
          if (this.speechResumeTimer) {
            clearInterval(this.speechResumeTimer);
            this.speechResumeTimer = null;
          }
          if (this.speakGen === gen) {
            this.activeUtterances = [];
          }
          resolve(ok);
        };

        const speakNext = () => {
          if (this.speakGen !== gen) {
            finish(false);
            return;
          }
          if (idx >= chunks.length) {
            finish(true);
            return;
          }
          const utter = new SpeechSynthesisUtterance(chunks[idx]);
          idx += 1;
          utter.lang = 'pl-PL';
          utter.rate = 1.0;
          utter.pitch = 1.0;
          if (bestVoice) utter.voice = bestVoice;

          let settled = false;
          const safety = setTimeout(() => {
            if (!settled) {
              settled = true;
              speakNext();
            }
          }, 16000);

          utter.onend = () => {
            if (settled) return;
            settled = true;
            clearTimeout(safety);
            speakNext();
          };
          utter.onerror = () => {
            if (settled) return;
            settled = true;
            clearTimeout(safety);
            speakNext();
          };

          // Keep strong reference so Chrome/Safari GC never aborts utterance mid-sentence
          this.activeUtterances.push(utter);
          window.speechSynthesis.speak(utter);
        };

        speakNext();
      } catch {
        resolve(false);
      }
    });
  }

  async speak(text: string, voice = 'Aoede'): Promise<SpeakResult> {
    const clean = text.trim();
    if (!clean) return { ok: false, engine: 'empty' };

    this.stop();
    const gen = this.speakGen;

    try {
      const res = await fetch('/api/agent-llm/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, voice }),
      });

      if (this.speakGen !== gen) return { ok: false, engine: 'empty' };

      if (res.ok) {
        const blob = await res.blob();
        if (this.speakGen !== gen) return { ok: false, engine: 'empty' };
        const url = URL.createObjectURL(blob);
        this.activeObjectUrl = url;
        const audio = this.ensureAudio();
        if (audio) {
          audio.src = url;
          try {
            await audio.play();
            await new Promise<void>((resolve) => {
              const done = () => {
                audio.removeEventListener('ended', done);
                audio.removeEventListener('error', done);
                audio.removeEventListener('pause', done);
                resolve();
              };
              audio.addEventListener('ended', done, { once: true });
              audio.addEventListener('error', done, { once: true });
              audio.addEventListener('pause', done, { once: true });
              setTimeout(done, 60000);
            });
            return { ok: true, engine: 'macos-tts', audioUrl: url };
          } catch (playErr) {
            const fallbackOk = await this.speakWebSpeech(clean);
            if (fallbackOk) {
              return { ok: true, engine: 'webspeech', audioUrl: url };
            }
            return {
              ok: false,
              engine: 'blocked',
              audioUrl: url,
              error:
                playErr instanceof Error
                  ? playErr.message
                  : 'Przeglądarka zablokowała autoodtwarzanie — użyj przycisku Odtwórz.',
            };
          }
        }
      }
    } catch {
      // Fall back to browser speechSynthesis
    }

    if (this.speakGen !== gen) return { ok: false, engine: 'empty' };
    const fallbackOk = await this.speakWebSpeech(clean);
    return {
      ok: fallbackOk,
      engine: fallbackOk ? 'webspeech' : 'blocked',
    };
  }
}

export interface HybridDictationSession {
  stop: () => void;
}

export async function startHybridDictation(handlers: {
  onInterim: (text: string) => void;
  onFinalText: (text: string, source: 'webspeech' | 'server-transcribe') => void;
  onError: (msg: string) => void;
  onEnd: () => void;
}): Promise<HybridDictationSession | null> {
  if (typeof window === 'undefined') return null;

  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  const RecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

  let recognition: SpeechRecognitionLike | null = null;
  let recorder: MediaRecorder | null = null;
  let mediaStream: MediaStream | null = null;
  const audioChunks: Blob[] = [];

  let finalizedText = '';
  let latestInterim = '';
  let stoppedManually = false;
  let recognitionFailed = false;
  let startingMediaFallback = false;
  let recognitionEnded = false;
  let deliveredResult = false;
  let cleanedUp = false;
  let silenceTimer: ReturnType<typeof setTimeout> | null = null;

  const clearSilenceTimer = () => {
    if (silenceTimer) {
      clearTimeout(silenceTimer);
      silenceTimer = null;
    }
  };

  const releaseMicrophone = () => {
    if (mediaStream) {
      try {
        mediaStream.getTracks().forEach((t) => t.stop());
      } catch {
        // Ignore
      }
      mediaStream = null;
    }
  };

  const finalizeSession = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    clearSilenceTimer();
    if (recorder && recorder.state !== 'inactive') {
      let stopped = false;
      const doneStop = () => {
        if (stopped) return;
        stopped = true;
        releaseMicrophone();
        void deliverIfNeeded().finally(handlers.onEnd);
      };
      recorder.onstop = doneStop;
      try {
        recorder.stop();
      } catch {
        doneStop();
      }
      // Safety timeout in case MediaRecorder.onstop never fires
      setTimeout(doneStop, 1200);
    } else {
      releaseMicrophone();
      void deliverIfNeeded().finally(handlers.onEnd);
    }
  };

  const deliverIfNeeded = async () => {
    if (deliveredResult) return;
    const combined = `${finalizedText} ${latestInterim}`.trim();
    if (combined) {
      deliveredResult = true;
      handlers.onFinalText(combined, 'webspeech');
      return;
    }

    if (audioChunks.length > 0) {
      try {
        const blob = new Blob(audioChunks, { type: recorder?.mimeType || 'audio/webm' });
        if (blob.size > 256) {
          const base64 = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => {
              const str = String(reader.result || '');
              resolve(str.includes(',') ? str.split(',')[1] : str);
            };
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
          const resp = await fetch('/api/ai/transcribe-voice', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64: base64,
              mimeType: blob.type || 'audio/webm',
            }),
          });
          const data = (await resp.json().catch(() => ({}))) as { transcript?: string; error?: string };
          if (resp.ok && data.transcript?.trim()) {
            deliveredResult = true;
            handlers.onFinalText(data.transcript.trim(), 'server-transcribe');
            return;
          }
          if (resp.status === 401 || resp.status === 403) {
            deliveredResult = true;
            handlers.onError('Wymagane zalogowanie jako Admin (/logowanie), aby korzystać z dyktowania i czatu Agent LLM.');
            return;
          }
          if (data.error) {
            deliveredResult = true;
            handlers.onError(data.error);
            return;
          }
        }
      } catch {
        // Handled below
      }
    }

    handlers.onError(
      'Nie rozpoznano mowy z mikrofonu (sprawdź zgodę przeglądarki na mikrofon lub wpisz polecenie w polu poniżej).'
    );
  };

  const startMediaFallback = async (): Promise<boolean> => {
    if (recorder || !navigator.mediaDevices?.getUserMedia) return Boolean(recorder);
    if (cleanedUp || stoppedManually) return false;
    startingMediaFallback = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
      // If session was stopped or cleaned up while getUserMedia was pending, release tracks immediately
      if (cleanedUp || stoppedManually) {
        try {
          stream.getTracks().forEach((t) => t.stop());
        } catch {
          // Ignore
        }
        return false;
      }
      mediaStream = stream;
      if (typeof MediaRecorder !== 'undefined') {
        const preferredMime =
          ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'].find(
            (m) => typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(m)
          ) || '';
        recorder = preferredMime ? new MediaRecorder(mediaStream, { mimeType: preferredMime }) : new MediaRecorder(mediaStream);
        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) audioChunks.push(ev.data);
        };
        recorder.start(250);
        return true;
      }
      releaseMicrophone();
    } catch {
      releaseMicrophone();
    } finally {
      startingMediaFallback = false;
    }
    return false;
  };

  // Avoid opening MediaRecorder + SpeechRecognition simultaneously (causes macOS/Safari mic lock on 2nd click).
  // Use SpeechRecognition alone when available; open MediaRecorder only as fallback if SpeechRecognition is absent or fails.
  if (!RecognitionCtor) {
    await startMediaFallback();
  }

  if (RecognitionCtor) {
    try {
      recognition = new RecognitionCtor();
      recognition.lang = 'pl-PL';
      recognition.continuous = true;
      recognition.interimResults = true;

      recognition.onresult = (ev: SpeechRecognitionEventLike) => {
        let interim = '';
        let newlyFinal = '';
        for (let i = ev.resultIndex; i < ev.results.length; i += 1) {
          const piece = ev.results[i]?.[0]?.transcript || '';
          if (ev.results[i]?.isFinal) {
            newlyFinal += `${piece.trim()} `;
          } else {
            interim += piece;
          }
        }
        if (newlyFinal.trim()) {
          finalizedText = `${finalizedText} ${newlyFinal.trim()}`.trim();
        }
        latestInterim = interim.trim();
        const combinedNow = `${finalizedText} ${latestInterim}`.trim();
        handlers.onInterim(combinedNow);
        if (combinedNow.length > 0 && !stoppedManually) {
          clearSilenceTimer();
          silenceTimer = setTimeout(() => {
            if (!stoppedManually && !deliveredResult) {
              stoppedManually = true;
              try {
                recognition?.stop();
              } catch {
                // Ignore
              }
            }
          }, 2200);
        }
      };

      recognition.onerror = (ev) => {
        if (!stoppedManually && ev.error && ev.error !== 'no-speech' && ev.error !== 'aborted') {
          recognitionFailed = true;
          startingMediaFallback = true;
          void startMediaFallback().then((started) => {
            if (cleanedUp || stoppedManually) return;
            if (started) {
              handlers.onInterim('Nagrywam audio (kliknij Stop po zakończeniu)...');
            } else {
              deliveredResult = true;
              handlers.onError(`Mikrofon: ${ev.error}`);
              finalizeSession();
            }
          });
        }
      };

      recognition.onend = () => {
        recognitionEnded = true;
        clearSilenceTimer();
        // If Web Speech failed while MediaRecorder fallback is starting or actively recording, keep recording until user clicks Stop
        if (recognitionFailed && !stoppedManually && (startingMediaFallback || (recorder && recorder.state === 'recording'))) {
          return;
        }
        finalizeSession();
      };

      recognition.start();
    } catch (err) {
      recognition = null;
      if (!recorder) {
        releaseMicrophone();
        handlers.onError(err instanceof Error ? err.message : 'Błąd uruchamiania mikrofonu.');
        return null;
      }
    }
  } else if (!recorder) {
    releaseMicrophone();
    handlers.onError('Przeglądarka blokuje mikrofon lub nie wspiera Web Speech / MediaRecorder.');
    return null;
  }

  return {
    stop: () => {
      clearSilenceTimer();
      stoppedManually = true;
      if (recognition && !recognitionEnded) {
        try {
          recognition.stop();
        } catch {
          recognitionEnded = true;
        }
        // Guarantee cleanup even if SpeechRecognition.onend never fires on Chrome/Safari
        setTimeout(() => {
          finalizeSession();
        }, 450);
      } else {
        finalizeSession();
      }
    },
  };
}
