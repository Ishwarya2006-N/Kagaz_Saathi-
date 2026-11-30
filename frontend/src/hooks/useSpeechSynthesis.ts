import { useCallback, useEffect, useState } from 'react';
import {
  checkSynthesisVoiceAvailability,
  isSpeechSynthesisSupported,
  TARGET_SPEECH_RATE,
  voiceService,
} from '../services/voiceService';
import type { SupportedLanguageCode } from '../types/language';
import type { VoiceErrorCode } from '../types/voice';

export interface UseSpeechSynthesisResult {
  isSupported: boolean;
  isSpeaking: boolean;
  voiceAvailable: boolean;
  errorCode: VoiceErrorCode | null;
  speak: (text: string) => boolean;
  replay: (fallbackText?: string) => boolean;
  stopSpeaking: () => void;
  clearError: () => void;
}

export function useSpeechSynthesis(
  language: SupportedLanguageCode,
): UseSpeechSynthesisResult {
  const isSupported = isSpeechSynthesisSupported();
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [voiceAvailable, setVoiceAvailable] = useState<boolean>(() =>
    checkSynthesisVoiceAvailability(language).voiceAvailable,
  );
  const [errorCode, setErrorCode] = useState<VoiceErrorCode | null>(() =>
    isSupported ? null : 'voice-unavailable',
  );

  const refreshVoiceAvailability = useCallback(() => {
    const check = checkSynthesisVoiceAvailability(language);
    setVoiceAvailable(check.voiceAvailable);
    if (!check.supported || !check.voiceAvailable) {
      setErrorCode('voice-unavailable');
    } else {
      setErrorCode((prev) => (prev === 'voice-unavailable' ? null : prev));
    }
  }, [language]);

  useEffect(() => {
    refreshVoiceAvailability();

    if (
      !isSupported ||
      typeof window === 'undefined' ||
      !window.speechSynthesis
    ) {
      return;
    }

    const synth = window.speechSynthesis;
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', refreshVoiceAvailability);
      return () => {
        synth.removeEventListener('voiceschanged', refreshVoiceAvailability);
        voiceService.stopSpeaking();
      };
    }

    return () => {
      voiceService.stopSpeaking();
    };
  }, [isSupported, refreshVoiceAvailability]);

  const stopSpeaking = useCallback(() => {
    voiceService.stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string): boolean => {
      if (!isSpeechSynthesisSupported()) {
        setIsSpeaking(false);
        setVoiceAvailable(false);
        setErrorCode('voice-unavailable');
        return false;
      }

      const check = checkSynthesisVoiceAvailability(language);
      setVoiceAvailable(check.voiceAvailable);

      if (!check.voiceAvailable) {
        setErrorCode('voice-unavailable');
      } else {
        setErrorCode(null);
      }

      const started = voiceService.speak({
        text,
        language,
        rate: TARGET_SPEECH_RATE,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: () => {
          setIsSpeaking(false);
          setErrorCode('voice-unavailable');
        },
      });

      if (started) {
        setIsSpeaking(true);
      }
      return started;
    },
    [language],
  );

  const replay = useCallback(
    (fallbackText?: string): boolean => {
      const replayed = voiceService.replay({
        rate: TARGET_SPEECH_RATE,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: () => {
          setIsSpeaking(false);
          setErrorCode('voice-unavailable');
        },
      });

      if (replayed) {
        setIsSpeaking(true);
        return true;
      }

      if (fallbackText) {
        return speak(fallbackText);
      }
      return false;
    },
    [speak],
  );

  const clearError = useCallback(() => {
    setErrorCode(null);
  }, []);

  return {
    isSupported,
    isSpeaking,
    voiceAvailable,
    errorCode,
    speak,
    replay,
    stopSpeaking,
    clearError,
  };
}
