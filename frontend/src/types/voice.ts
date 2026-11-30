import type { SupportedLanguageCode } from './language';

export type VoiceErrorCode =
  | 'mic-denied'
  | 'no-speech'
  | 'network'
  | 'recognition-unavailable'
  | 'voice-unavailable'
  | 'unexpected-end'
  | 'audio-capture'
  | 'unknown';

export interface LanguageVoiceConfig {
  code: SupportedLanguageCode;
  primaryLocale: SupportedLanguageCode;
  alternateLocale: string;
  speechLangPrefixes: string[];
  label: string;
}

export interface SpeechRecognitionAlternativeLike {
  transcript: string;
  confidence?: number;
}

export interface SpeechRecognitionResultLike {
  isFinal?: boolean;
  length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionResultEventLike {
  resultIndex?: number;
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

export interface SpeechRecognitionErrorEventLike {
  error: string;
  message?: string;
}

export interface SpeechRecognitionInstanceLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onspeechstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort?: () => void;
}

export type SpeechRecognitionConstructor = new () => SpeechRecognitionInstanceLike;

export interface VoiceAvailabilityResult {
  supported: boolean;
  voiceAvailable: boolean;
  matchedVoice: SpeechSynthesisVoice | null;
}

export interface BrowserVoiceLimitations {
  recognitionSupported: boolean;
  synthesisSupported: boolean;
  usesBrowserSpeechService: boolean;
}
