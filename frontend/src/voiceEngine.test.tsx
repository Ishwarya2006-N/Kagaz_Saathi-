import { act, fireEvent, render, renderHook, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ConversationProvider } from './context/ConversationContext';
import { LanguageProvider } from './context/LanguageContext';
import { VoiceScreen } from './components/screens/VoiceScreen';
import { useSpeechRecognition } from './hooks/useSpeechRecognition';
import { useSpeechSynthesis } from './hooks/useSpeechSynthesis';
import {
  getLanguageVoiceConfig,
  SILENCE_TIMEOUT_MS,
  TARGET_SPEECH_RATE,
} from './services/voiceService';
import type { SupportedLanguageCode } from './types/language';

class FakeSpeechRecognition {
  static instances: FakeSpeechRecognition[] = [];

  lang = '';
  continuous = false;
  interimResults = false;
  maxAlternatives = 1;
  onstart: (() => void) | null = null;
  onspeechstart: (() => void) | null = null;
  onresult: ((event: unknown) => void) | null = null;
  onerror: ((event: { error: string }) => void) | null = null;
  onend: (() => void) | null = null;

  start = vi.fn(() => {
    this.onstart?.();
  });
  stop = vi.fn(() => {
    this.onend?.();
  });
  abort = vi.fn();

  constructor() {
    FakeSpeechRecognition.instances.push(this);
  }
}

class FakeSpeechSynthesisUtterance {
  text: string;
  lang = '';
  rate = 1;
  voice: SpeechSynthesisVoice | null = null;
  onstart: (() => void) | null = null;
  onend: (() => void) | null = null;
  onerror: (() => void) | null = null;

  constructor(text: string) {
    this.text = text;
  }
}

function createFakeSpeechSynthesis(voices: Array<{ lang: string; name: string }> = []) {
  const utterances: FakeSpeechSynthesisUtterance[] = [];
  const synth = {
    speak: vi.fn((utterance: FakeSpeechSynthesisUtterance) => {
      utterances.push(utterance);
      utterance.onstart?.();
    }),
    cancel: vi.fn(),
    getVoices: vi.fn(() => voices as unknown as SpeechSynthesisVoice[]),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    utterances,
  };
  return synth;
}

describe('SwarSathi Phase 3 Multilingual Voice Engine', () => {
  beforeEach(() => {
    FakeSpeechRecognition.instances = [];
    vi.useFakeTimers();
    vi.stubGlobal('SpeechRecognition', FakeSpeechRecognition);
    vi.stubGlobal('SpeechSynthesisUtterance', FakeSpeechSynthesisUtterance);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('maps all four supported Indian language locales accurately', () => {
    const expected: Record<SupportedLanguageCode, string> = {
      'ta-IN': 'ta-IN',
      'kn-IN': 'kn-IN',
      'hi-IN': 'hi-IN',
      'en-IN': 'en-IN',
    };

    (Object.keys(expected) as SupportedLanguageCode[]).forEach((code) => {
      const config = getLanguageVoiceConfig(code);
      expect(config.primaryLocale).toBe(expected[code]);
      expect(config.alternateLocale).toBeTruthy();
    });
  });

  it('tracks speech recognition states across interim and final transcripts in selected language', () => {
    const { result } = renderHook(() =>
      useSpeechRecognition({ language: 'ta-IN' }),
    );

    expect(result.current.status).toBe('ready');

    act(() => {
      result.current.startListening();
    });

    const instance = FakeSpeechRecognition.instances[0];
    expect(instance.lang).toBe('ta-IN');
    expect(instance.interimResults).toBe(true);
    expect(result.current.status).toBe('listening');

    act(() => {
      instance.onresult?.({
        results: {
          length: 1,
          0: {
            isFinal: false,
            length: 1,
            0: { transcript: 'லட்சுமி' },
          },
        },
      });
    });

    expect(result.current.interimTranscript).toBe('லட்சுமி');
    expect(result.current.transcript).toBe('லட்சுமி');

    act(() => {
      instance.onresult?.({
        results: {
          length: 1,
          0: {
            isFinal: true,
            length: 1,
            0: { transcript: 'லட்சுமி தேவி' },
          },
        },
      });
    });

    expect(result.current.finalTranscript).toBe('லட்சுமி தேவி');
    expect(result.current.status).toBe('thinking');

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current.status).toBe('ready');
  });

  it('handles microphone permission denial without pretending success', () => {
    const { result } = renderHook(() =>
      useSpeechRecognition({ language: 'hi-IN' }),
    );

    act(() => {
      result.current.startListening();
    });

    const instance = FakeSpeechRecognition.instances[0];
    act(() => {
      instance.onerror?.({ error: 'not-allowed' });
    });

    expect(result.current.status).toBe('error');
    expect(result.current.errorCode).toBe('mic-denied');
    expect(result.current.finalTranscript).toBe('');
  });

  it('detects 6 seconds of silence and transitions to no-speech error', () => {
    const { result } = renderHook(() =>
      useSpeechRecognition({ language: 'kn-IN' }),
    );

    act(() => {
      result.current.startListening();
    });
    expect(result.current.status).toBe('listening');

    act(() => {
      vi.advanceTimersByTime(SILENCE_TIMEOUT_MS);
    });

    expect(result.current.status).toBe('error');
    expect(result.current.errorCode).toBe('no-speech');
  });

  it('retries once with alternate recognition locale on language-not-supported error', () => {
    const { result } = renderHook(() =>
      useSpeechRecognition({ language: 'kn-IN' }),
    );

    act(() => {
      result.current.startListening();
    });

    expect(FakeSpeechRecognition.instances).toHaveLength(1);
    expect(FakeSpeechRecognition.instances[0].lang).toBe('kn-IN');

    act(() => {
      FakeSpeechRecognition.instances[0].onerror?.({
        error: 'language-not-supported',
      });
    });

    expect(FakeSpeechRecognition.instances).toHaveLength(2);
    expect(FakeSpeechRecognition.instances[1].lang).toBe('en-IN');
    expect(result.current.usedFallbackLocale).toBe(true);
    expect(result.current.activeLocale).toBe('en-IN');
  });

  it('handles unavailable recognition API honestly', () => {
    vi.stubGlobal('SpeechRecognition', undefined);
    vi.stubGlobal('webkitSpeechRecognition', undefined);

    const { result } = renderHook(() =>
      useSpeechRecognition({ language: 'en-IN' }),
    );

    expect(result.current.isSupported).toBe(false);

    act(() => {
      const started = result.current.startListening();
      expect(started).toBe(false);
    });

    expect(result.current.status).toBe('error');
    expect(result.current.errorCode).toBe('recognition-unavailable');
  });

  it('speaks at 0.85 rate, replays, stops speaking, and detects unavailable voices', () => {
    const synth = createFakeSpeechSynthesis([
      { lang: 'ta-IN', name: 'Tamil India' },
      { lang: 'en-IN', name: 'English India' },
    ]);
    vi.stubGlobal('speechSynthesis', synth);

    const { result, rerender } = renderHook(
      ({ lang }: { lang: SupportedLanguageCode }) => useSpeechSynthesis(lang),
      { initialProps: { lang: 'ta-IN' as SupportedLanguageCode } },
    );

    expect(result.current.voiceAvailable).toBe(true);

    act(() => {
      result.current.speak('உங்கள் முழுப் பெயரைச் சொல்லுங்கள்');
    });

    expect(result.current.isSpeaking).toBe(true);
    expect(synth.utterances[0].lang).toBe('ta-IN');
    expect(synth.utterances[0].rate).toBe(TARGET_SPEECH_RATE);

    act(() => {
      result.current.stopSpeaking();
    });

    expect(result.current.isSpeaking).toBe(false);
    expect(synth.cancel).toHaveBeenCalled();

    act(() => {
      result.current.replay();
    });

    expect(synth.utterances).toHaveLength(2);
    expect(result.current.isSpeaking).toBe(true);

    // Switch to Kannada where no kn-IN voice is installed in fake voices
    rerender({ lang: 'kn-IN' });
    expect(result.current.voiceAvailable).toBe(false);
    expect(result.current.errorCode).toBe('voice-unavailable');
  });

  it('interrupts active speech output when the user taps MicButton on VoiceScreen', () => {
    const synth = createFakeSpeechSynthesis([
      { lang: 'en-IN', name: 'English India' },
    ]);
    vi.stubGlobal('speechSynthesis', synth);

    render(
      <LanguageProvider initialLanguage="en-IN">
        <ConversationProvider initialStatus="asking">
          <VoiceScreen />
        </ConversationProvider>
      </LanguageProvider>,
    );

    // Question starts speaking automatically
    expect(screen.getByText('Speaking question...')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Stop Speaking/i }),
    ).toBeInTheDocument();

    // User interrupts speech by tapping MicButton
    fireEvent.click(
      screen.getByRole('button', { name: /Speaking: Tap to Interrupt & Speak/i }),
    );

    expect(synth.cancel).toHaveBeenCalled();
    expect(screen.getByText('Listening to your answer...')).toBeInTheDocument();
    expect(FakeSpeechRecognition.instances).toHaveLength(1);
  });
});
