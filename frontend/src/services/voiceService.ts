import type { SupportedLanguageCode } from '../types/language';
import type {
  BrowserVoiceLimitations,
  LanguageVoiceConfig,
  SpeechRecognitionConstructor,
  SpeechRecognitionInstanceLike,
  VoiceAvailabilityResult,
  VoiceErrorCode,
} from '../types/voice';

export const TARGET_SPEECH_RATE = 0.85;
export const SILENCE_TIMEOUT_MS = 6000;

export const LANGUAGE_VOICE_CONFIG: Record<
  SupportedLanguageCode,
  LanguageVoiceConfig
> = {
  'ta-IN': {
    code: 'ta-IN',
    primaryLocale: 'ta-IN',
    alternateLocale: 'en-IN',
    speechLangPrefixes: ['ta-in', 'ta'],
    label: 'Tamil',
  },
  'kn-IN': {
    code: 'kn-IN',
    primaryLocale: 'kn-IN',
    alternateLocale: 'en-IN',
    speechLangPrefixes: ['kn-in', 'kn'],
    label: 'Kannada',
  },
  'hi-IN': {
    code: 'hi-IN',
    primaryLocale: 'hi-IN',
    alternateLocale: 'en-IN',
    speechLangPrefixes: ['hi-in', 'hi'],
    label: 'Hindi',
  },
  'en-IN': {
    code: 'en-IN',
    primaryLocale: 'en-IN',
    alternateLocale: 'en-US',
    speechLangPrefixes: ['en-in', 'en'],
    label: 'English (India)',
  },
};

export function getLanguageVoiceConfig(
  language: SupportedLanguageCode,
): LanguageVoiceConfig {
  return LANGUAGE_VOICE_CONFIG[language];
}

export function getSpeechRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return win.SpeechRecognition ?? win.webkitSpeechRecognition ?? null;
}

export function isSpeechRecognitionSupported(): boolean {
  return getSpeechRecognitionConstructor() !== null;
}

export function isSpeechSynthesisSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

export function getBrowserVoiceLimitations(): BrowserVoiceLimitations {
  return {
    recognitionSupported: isSpeechRecognitionSupported(),
    synthesisSupported: isSpeechSynthesisSupported(),
    usesBrowserSpeechService: isSpeechRecognitionSupported(),
  };
}

export function mapRecognitionError(rawError: string): VoiceErrorCode {
  switch (rawError) {
    case 'not-allowed':
    case 'permission-denied':
      return 'mic-denied';
    case 'no-speech':
      return 'no-speech';
    case 'network':
      return 'network';
    case 'audio-capture':
      return 'audio-capture';
    case 'service-not-allowed':
    case 'language-not-supported':
      return 'recognition-unavailable';
    case 'aborted':
      return 'unexpected-end';
    default:
      return 'unknown';
  }
}

export function shouldRetryWithAlternateLocale(rawError: string): boolean {
  return (
    rawError === 'language-not-supported' || rawError === 'service-not-allowed'
  );
}

export function checkSynthesisVoiceAvailability(
  language: SupportedLanguageCode,
  voicesOverride?: SpeechSynthesisVoice[],
): VoiceAvailabilityResult {
  if (!isSpeechSynthesisSupported()) {
    return {
      supported: false,
      voiceAvailable: false,
      matchedVoice: null,
    };
  }

  const voices =
    voicesOverride ??
    (typeof window.speechSynthesis.getVoices === 'function'
      ? window.speechSynthesis.getVoices()
      : []);

  const config = getLanguageVoiceConfig(language);
  const normalizedTarget = config.primaryLocale.toLowerCase();

  const exactVoice =
    voices.find((v) => v.lang.toLowerCase() === normalizedTarget) ?? null;

  if (exactVoice) {
    return {
      supported: true,
      voiceAvailable: true,
      matchedVoice: exactVoice,
    };
  }

  const prefixVoice =
    voices.find((v) => {
      const normalized = v.lang.toLowerCase();
      return config.speechLangPrefixes.some(
        (prefix) => normalized === prefix || normalized.startsWith(`${prefix}-`),
      );
    }) ?? null;

  if (prefixVoice) {
    return {
      supported: true,
      voiceAvailable: true,
      matchedVoice: prefixVoice,
    };
  }

  // When voices haven't populated yet (empty list), do not prematurely mark unavailable.
  const voiceAvailable = voices.length === 0;

  return {
    supported: true,
    voiceAvailable,
    matchedVoice: null,
  };
}

export interface StartListeningOptions {
  language: SupportedLanguageCode;
  localeOverride?: string;
  onStart?: () => void;
  onSpeechStart?: () => void;
  onResult?: (interim: string, finalText: string) => void;
  onError?: (rawError: string) => void;
  onEnd?: () => void;
}

export interface SpeakOptions {
  text: string;
  language: SupportedLanguageCode;
  rate?: number;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

class VoiceService {
  private activeRecognition: SpeechRecognitionInstanceLike | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private lastSpokenText = '';
  private lastSpokenLanguage: SupportedLanguageCode = 'en-IN';

  getLanguageConfig(language: SupportedLanguageCode): LanguageVoiceConfig {
    return getLanguageVoiceConfig(language);
  }

  startListening(
    options: StartListeningOptions,
  ): SpeechRecognitionInstanceLike | null {
    const RecognitionCtor = getSpeechRecognitionConstructor();
    if (!RecognitionCtor) {
      return null;
    }

    // Prevent overlapping recognition and cancel active speech output first.
    this.stopSpeaking();
    this.stopListening(true);

    const recognition = new RecognitionCtor();
    const config = getLanguageVoiceConfig(options.language);
    recognition.lang = options.localeOverride ?? config.primaryLocale;
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      options.onStart?.();
    };

    recognition.onspeechstart = () => {
      options.onSpeechStart?.();
    };

    recognition.onresult = (event) => {
      let interim = '';
      let finalText = '';

      for (let i = 0; i < event.results.length; i += 1) {
        const result = event.results[i];
        const piece = result?.[0]?.transcript ?? '';
        if (result?.isFinal) {
          finalText += piece;
        } else {
          interim += piece;
        }
      }

      options.onResult?.(interim.trim(), finalText.trim());
    };

    recognition.onerror = (event) => {
      options.onError?.(event.error);
    };

    recognition.onend = () => {
      if (this.activeRecognition === recognition) {
        this.activeRecognition = null;
      }
      options.onEnd?.();
    };

    this.activeRecognition = recognition;
    recognition.start();
    return recognition;
  }

  stopListening(abortSession = false): void {
    const current = this.activeRecognition;
    if (!current) return;

    this.activeRecognition = null;
    try {
      if (abortSession && typeof current.abort === 'function') {
        current.abort();
      } else {
        current.stop();
      }
    } catch {
      // Ignore browser errors when stopping an already-ended session.
    }
  }

  speak(options: SpeakOptions): boolean {
    if (!isSpeechSynthesisSupported() || !options.text.trim()) {
      return false;
    }

    this.stopSpeaking();

    this.lastSpokenText = options.text;
    this.lastSpokenLanguage = options.language;

    const utterance = new SpeechSynthesisUtterance(options.text);
    const config = getLanguageVoiceConfig(options.language);
    const availability = checkSynthesisVoiceAvailability(options.language);

    utterance.lang = config.primaryLocale;
    utterance.rate = options.rate ?? TARGET_SPEECH_RATE;
    if (availability.matchedVoice) {
      utterance.voice = availability.matchedVoice;
    }

    utterance.onstart = () => {
      if (this.activeUtterance === utterance) {
        options.onStart?.();
      }
    };

    utterance.onend = () => {
      if (this.activeUtterance === utterance) {
        this.activeUtterance = null;
        options.onEnd?.();
      }
    };

    utterance.onerror = () => {
      if (this.activeUtterance === utterance) {
        this.activeUtterance = null;
        options.onError?.();
      }
    };

    this.activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return true;
  }

  stopSpeaking(): void {
    if (this.activeUtterance) {
      this.activeUtterance.onstart = null;
      this.activeUtterance.onend = null;
      this.activeUtterance.onerror = null;
      this.activeUtterance = null;
    }
    if (isSpeechSynthesisSupported()) {
      window.speechSynthesis.cancel();
    }
  }

  replay(callbacks?: Omit<SpeakOptions, 'text' | 'language'>): boolean {
    if (!this.lastSpokenText) {
      return false;
    }
    return this.speak({
      text: this.lastSpokenText,
      language: this.lastSpokenLanguage,
      ...callbacks,
    });
  }
}

export const voiceService = new VoiceService();
