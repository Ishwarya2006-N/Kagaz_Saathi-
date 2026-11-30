import { useCallback, useEffect, useRef, useState } from 'react';
import {
  getLanguageVoiceConfig,
  isSpeechRecognitionSupported,
  mapRecognitionError,
  shouldRetryWithAlternateLocale,
  SILENCE_TIMEOUT_MS,
  voiceService,
} from '../services/voiceService';
import type { SupportedLanguageCode } from '../types/language';
import type { VoiceErrorCode } from '../types/voice';

export type RecognitionStatus =
  | 'ready'
  | 'listening'
  | 'thinking'
  | 'error';

export interface UseSpeechRecognitionOptions {
  language: SupportedLanguageCode;
  autoRestart?: boolean;
  maxRestarts?: number;
  silenceTimeoutMs?: number;
  onBeforeStart?: () => void;
}

export interface UseSpeechRecognitionResult {
  isSupported: boolean;
  status: RecognitionStatus;
  transcript: string;
  interimTranscript: string;
  finalTranscript: string;
  activeLocale: string;
  usedFallbackLocale: boolean;
  errorCode: VoiceErrorCode | null;
  startListening: () => boolean;
  stopListening: () => void;
  resetTranscript: () => void;
  clearError: () => void;
}

export function useSpeechRecognition({
  language,
  autoRestart = true,
  maxRestarts = 1,
  silenceTimeoutMs = SILENCE_TIMEOUT_MS,
  onBeforeStart,
}: UseSpeechRecognitionOptions): UseSpeechRecognitionResult {
  const isSupported = isSpeechRecognitionSupported();
  const [status, setStatus] = useState<RecognitionStatus>('ready');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [finalTranscript, setFinalTranscript] = useState<string>('');
  const [activeLocale, setActiveLocale] = useState<string>(language);
  const [usedFallbackLocale, setUsedFallbackLocale] = useState<boolean>(false);
  const [errorCode, setErrorCode] = useState<VoiceErrorCode | null>(null);

  const silenceTimerRef = useRef<ReturnType<typeof globalThis.setTimeout> | null>(null);
  const thinkingTimerRef = useRef<ReturnType<typeof globalThis.setTimeout> | null>(null);
  const manualStopRef = useRef<boolean>(false);
  const hasFinalResultRef = useRef<boolean>(false);
  const hasAnyTranscriptRef = useRef<boolean>(false);
  const latestInterimRef = useRef<string>('');
  const hadErrorRef = useRef<boolean>(false);
  const restartCountRef = useRef<number>(0);
  const alternateRetriedRef = useRef<boolean>(false);
  const activeSessionRef = useRef<boolean>(false);
  const startInternalRef = useRef<
    ((localeOverride?: string, isRetry?: boolean) => boolean) | null
  >(null);

  const clearTimers = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      globalThis.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    if (thinkingTimerRef.current !== null) {
      globalThis.clearTimeout(thinkingTimerRef.current);
      thinkingTimerRef.current = null;
    }
  }, []);

  const scheduleSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      globalThis.clearTimeout(silenceTimerRef.current);
    }
    silenceTimerRef.current = globalThis.setTimeout(() => {
      if (!activeSessionRef.current) return;
      manualStopRef.current = true;
      activeSessionRef.current = false;
      voiceService.stopListening(true);
      setErrorCode('no-speech');
      setStatus('error');
    }, silenceTimeoutMs);
  }, [silenceTimeoutMs]);

  const stopListening = useCallback(() => {
    manualStopRef.current = true;
    activeSessionRef.current = false;
    clearTimers();
    voiceService.stopListening(false);
    setStatus((prev) => (prev === 'listening' ? 'ready' : prev));
  }, [clearTimers]);

  const startInternal = useCallback(
    (localeOverride?: string, isRetry = false): boolean => {
      onBeforeStart?.();

      if (!isSpeechRecognitionSupported()) {
        setErrorCode('recognition-unavailable');
        setStatus('error');
        return false;
      }

      if (activeSessionRef.current && !isRetry) {
        return false;
      }

      clearTimers();
      manualStopRef.current = false;
      hasFinalResultRef.current = false;
      hasAnyTranscriptRef.current = false;
      hadErrorRef.current = false;

      if (!isRetry) {
        restartCountRef.current = 0;
        alternateRetriedRef.current = false;
        latestInterimRef.current = '';
        setInterimTranscript('');
        setFinalTranscript('');
        setUsedFallbackLocale(false);
      }

      const config = getLanguageVoiceConfig(language);
      const targetLocale = localeOverride ?? config.primaryLocale;
      setActiveLocale(targetLocale);
      setErrorCode(null);

      try {
        const instance = voiceService.startListening({
          language,
          localeOverride: targetLocale,
          onStart: () => {
            activeSessionRef.current = true;
            setStatus('listening');
            scheduleSilenceTimer();
          },
          onSpeechStart: () => {
            if (activeSessionRef.current) {
              scheduleSilenceTimer();
            }
          },
          onResult: (interim, finalText) => {
            if (interim || finalText) {
              hasAnyTranscriptRef.current = true;
              scheduleSilenceTimer();
            }

            latestInterimRef.current = interim;
            setInterimTranscript(interim);

            if (finalText) {
              hasFinalResultRef.current = true;
              latestInterimRef.current = '';
              activeSessionRef.current = false;
              clearTimers();
              setFinalTranscript(finalText);
              setInterimTranscript('');
              setStatus('thinking');
              thinkingTimerRef.current = globalThis.setTimeout(() => {
                setStatus('ready');
              }, 250);
            }
          },
          onError: (rawError) => {
            hadErrorRef.current = true;
            activeSessionRef.current = false;
            clearTimers();

            if (
              shouldRetryWithAlternateLocale(rawError) &&
              !alternateRetriedRef.current &&
              config.alternateLocale !== targetLocale
            ) {
              alternateRetriedRef.current = true;
              setUsedFallbackLocale(true);
              startInternalRef.current?.(config.alternateLocale, true);
              return;
            }

            if (
              rawError === 'no-speech' &&
              autoRestart &&
              restartCountRef.current < maxRestarts &&
              !manualStopRef.current
            ) {
              restartCountRef.current += 1;
              startInternalRef.current?.(targetLocale, true);
              return;
            }

            setErrorCode(mapRecognitionError(rawError));
            setStatus('error');
          },
          onEnd: () => {
            const wasActive = activeSessionRef.current;
            activeSessionRef.current = false;
            clearTimers();

            if (
              manualStopRef.current ||
              hasFinalResultRef.current ||
              hadErrorRef.current
            ) {
              return;
            }

            if (
              wasActive &&
              autoRestart &&
              restartCountRef.current < maxRestarts
            ) {
              restartCountRef.current += 1;
              startInternalRef.current?.(targetLocale, true);
              return;
            }

            if (!hasAnyTranscriptRef.current) {
              setErrorCode('unexpected-end');
              setStatus('error');
            } else {
              if (latestInterimRef.current) {
                setFinalTranscript(latestInterimRef.current);
                setInterimTranscript('');
                latestInterimRef.current = '';
              }
              setStatus('ready');
            }
          },
        });

        if (!instance) {
          setErrorCode('recognition-unavailable');
          setStatus('error');
          return false;
        }

        activeSessionRef.current = true;
        setStatus('listening');
        scheduleSilenceTimer();
        return true;
      } catch {
        activeSessionRef.current = false;
        clearTimers();
        setErrorCode('mic-denied');
        setStatus('error');
        return false;
      }
    },
    [
      autoRestart,
      clearTimers,
      language,
      maxRestarts,
      onBeforeStart,
      scheduleSilenceTimer,
    ],
  );

  startInternalRef.current = startInternal;

  const startListening = useCallback((): boolean => {
    return startInternal(undefined, false);
  }, [startInternal]);

  const resetTranscript = useCallback(() => {
    setInterimTranscript('');
    setFinalTranscript('');
  }, []);

  const clearError = useCallback(() => {
    setErrorCode(null);
    setStatus((prev) => (prev === 'error' ? 'ready' : prev));
  }, []);

  useEffect(() => {
    setActiveLocale(language);
    return () => {
      manualStopRef.current = true;
      activeSessionRef.current = false;
      clearTimers();
      voiceService.stopListening(true);
    };
  }, [clearTimers, language]);

  return {
    isSupported,
    status,
    transcript: finalTranscript || interimTranscript,
    interimTranscript,
    finalTranscript,
    activeLocale,
    usedFallbackLocale,
    errorCode,
    startListening,
    stopListening,
    resetTranscript,
    clearError,
  };
}
