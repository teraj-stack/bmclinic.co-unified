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

  private speakWebSpeech(text: string): boolean {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const cleaned = this.cleanTextForSpeech(text);
      if (!cleaned) return false;
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'pl-PL';
      utter.rate = 1.0;
      utter.pitch = 1.0;
      const bestVoice = this.pickBestPolishVoice();
      if (bestVoice) utter.voice = bestVoice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  async speak(text: string, voice = 'Ewa (Premium)'): Promise<SpeakResult> {
    const clean = text.trim();
    if (!clean) return { ok: false, engine: 'empty' };

    this.stop();

    try {
      const res = await fetch('/api/agent-llm/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean, voice }),
      });

      if (res.ok) {
        const blob = await res.blob();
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
              setTimeout(done, 45000);
            });
            return { ok: true, engine: 'macos-tts', audioUrl: url };
          } catch (playErr) {
            const fallbackOk = this.speakWebSpeech(clean);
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

    const fallbackOk = this.speakWebSpeech(clean);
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

  if (navigator.mediaDevices?.getUserMedia) {
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (typeof MediaRecorder !== 'undefined') {
        recorder = new MediaRecorder(mediaStream);
        recorder.ondataavailable = (ev) => {
          if (ev.data.size > 0) audioChunks.push(ev.data);
        };
        recorder.start(250);
      }
    } catch {
      // Continue with SpeechRecognition alone if microphone permission handled there
    }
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
          if (recorder && recorder.state === 'recording') {
            handlers.onInterim('Nagrywam audio (Web Speech offline — kliknij Stop po zakończeniu)...');
          } else {
            handlers.onError(`Mikrofon Web Speech: ${ev.error}`);
          }
        }
      };

      recognition.onend = () => {
        recognitionEnded = true;
        clearSilenceTimer();
        // If Web Speech failed while MediaRecorder is still actively recording, keep recording until user clicks Stop
        if (recognitionFailed && !stoppedManually && recorder && recorder.state === 'recording') {
          return;
        }
        finalizeSession();
      };

      recognition.start();
    } catch (err) {
      recognition = null;
      if (!recorder) {
        mediaStream?.getTracks().forEach((t) => t.stop());
        handlers.onError(err instanceof Error ? err.message : 'Błąd uruchamiania mikrofonu.');
        return null;
      }
    }
  } else if (!recorder) {
    mediaStream?.getTracks().forEach((t) => t.stop());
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
