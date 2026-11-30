import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import { parseVoiceCommand } from '../engine/commandHandler';
import {
  buildConfirmationPrompt,
  buildQuestionPrompt,
  defaultAnswerProcessor,
  type AnswerProcessor,
} from '../engine/conversationEngine';
import { getPensionTemplate } from '../engine/pensionTemplate';
import {
  conversationReducer,
  createInitialConversationState,
  type ConversationState,
} from '../engine/stateMachine';
import {
  validateAllPensionFields,
  type AllFieldsValidationResult,
  type BankAccountValidationRule,
} from '../engine/validation';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { defaultAiAnswerProcessor } from '../services/aiService';
import type { FormFieldDefinition, FormTemplate } from '../types/form';
import type {
  AnswerActor,
  InteractionMode,
  VoicePhase,
} from '../types/flow';
import type { VoiceErrorCode } from '../types/voice';
import { useLanguage } from './LanguageContext';

interface ConversationContextValue {
  template: FormTemplate;
  state: ConversationState;
  currentField: FormFieldDefinition | undefined;
  currentPrompt: string;
  confirmationPrompt: string;
  voicePhase: VoicePhase;
  voiceError: VoiceErrorCode | null;
  interimTranscript: string;
  activeLocale: string;
  usedFallbackLocale: boolean;
  isSpeaking: boolean;
  recognitionSupported: boolean;
  reviewValidation: AllFieldsValidationResult;
  interactionMode: InteractionMode;
  answerAttribution: Record<string, AnswerActor>;
  citizenFinalConfirmed: boolean;
  hasHelperAssistedFields: boolean;
  setInteractionMode: (mode: InteractionMode) => void;
  setCitizenFinalConfirmed: (confirmed: boolean) => void;
  speakText: (text: string) => void;
  startWelcome: () => void;
  startQuestions: () => void;
  toggleMicrophone: () => void;
  replayCurrentPrompt: () => void;
  stopSpeaking: () => void;
  confirmYes: () => void;
  confirmNo: () => void;
  submitTypedAnswer: (rawText: string) => boolean;
  confirmTypedOrPending: (rawText: string) => boolean;
  jumpToField: (fieldIndex: number, returnToSummary?: boolean) => void;
  goToSummary: () => void;
  completeApplication: () => boolean;
  cancelApplication: () => void;
  resetSession: () => void;
  processTranscript: (transcript: string) => Promise<void>;
}

const ConversationContext = createContext<ConversationContextValue | undefined>(
  undefined,
);

const defaultPensionTemplate = getPensionTemplate();

interface ConversationProviderProps {
  children: ReactNode;
  template?: FormTemplate;
  answerProcessor?: AnswerProcessor;
  autoListenAfterSpeech?: boolean;
  initialStatus?: ConversationState['status'];
  initialMode?: InteractionMode;
  bankAccountRule?: BankAccountValidationRule;
}

export function ConversationProvider({
  children,
  template,
  answerProcessor = defaultAiAnswerProcessor,
  autoListenAfterSpeech = false,
  initialStatus = 'idle',
  initialMode = 'citizen',
  bankAccountRule,
}: ConversationProviderProps) {
  const activeTemplate = template ?? defaultPensionTemplate;
  const orderedFields = useMemo(
    () => [...activeTemplate.fields].sort((a, b) => a.order - b.order),
    [activeTemplate],
  );
  const { language, t } = useLanguage();
  const [state, dispatch] = useReducer(
    conversationReducer,
    orderedFields,
    (fields) => createInitialConversationState(fields, initialStatus, initialMode),
  );

  const synthesis = useSpeechSynthesis(language);
  const recognition = useSpeechRecognition({
    language,
    onBeforeStart: () => {
      synthesis.stopSpeaking();
    },
  });

  const lastProcessedFinalRef = useRef<string>('');
  const lastSpokenKeyRef = useRef<string>('');
  const prevSpeakingRef = useRef<boolean>(false);
  const extractionSeqRef = useRef<number>(0);

  const currentField = state.fields[state.currentFieldIndex];

  const currentPrompt = useMemo(() => {
    if (!currentField) return '';
    return buildQuestionPrompt(currentField, language, state.rephraseVariant);
  }, [currentField, language, state.rephraseVariant]);

  const confirmationPrompt = useMemo(() => {
    if (!currentField || !state.pendingAnswer) return '';
    return buildConfirmationPrompt(
      currentField,
      language,
      state.pendingAnswer.value,
    );
  }, [currentField, language, state.pendingAnswer]);

  const stopAllAudio = useCallback(() => {
    extractionSeqRef.current += 1;
    synthesis.stopSpeaking();
    recognition.stopListening();
  }, [recognition, synthesis]);

  const processTranscript = useCallback(
    async (rawTranscript: string) => {
      const trimmed = rawTranscript.trim();
      if (!trimmed) return;

      const command = parseVoiceCommand(trimmed, language);
      if (command) {
        switch (command.type) {
          case 'REPEAT':
            lastSpokenKeyRef.current = '';
            dispatch({ type: 'REPEAT_QUESTION' });
            return;
          case 'GO_BACK':
            dispatch({ type: 'GO_BACK' });
            return;
          case 'CHANGE_FIELD': {
            const targetIdx = state.fields.findIndex(
              (f) => f.id === (command.targetFieldId ?? 'full_name'),
            );
            if (targetIdx >= 0) {
              dispatch({
                type: 'JUMP_TO_FIELD',
                fieldIndex: targetIdx,
                returnToSummary: state.status === 'summary',
              });
            }
            return;
          }
          case 'CONFIRM_YES':
            if (
              state.pendingAnswer &&
              (state.status === 'confirming' || state.status === 'listening')
            ) {
              dispatch({ type: 'CONFIRM_YES' });
            }
            return;
          case 'CONFIRM_NO':
            if (
              state.pendingAnswer &&
              (state.status === 'confirming' || state.status === 'listening')
            ) {
              dispatch({ type: 'CONFIRM_NO' });
            }
            return;
        }
      }

      if (!currentField) return;
      if (
        state.status !== 'asking' &&
        state.status !== 'listening' &&
        state.status !== 'retry' &&
        state.status !== 'confirming'
      ) {
        return;
      }

      if (
        state.status === 'asking' ||
        state.status === 'listening' ||
        state.status === 'retry'
      ) {
        dispatch({ type: 'BEGIN_EXTRACTING' });
      }

      const requestSeq = ++extractionSeqRef.current;
      const extraction = await answerProcessor.extractAnswer({
        field: currentField,
        rawTranscript: trimmed,
        language,
        bankAccountRule,
      });

      if (requestSeq !== extractionSeqRef.current) {
        return;
      }

      if (!extraction.ok) {
        dispatch({
          type: 'EXTRACTION_FAILED',
          reason:
            extraction.reason === 'network-fallback'
              ? 'network-fallback'
              : extraction.reason === 'validation' || extraction.validationError
                ? 'validation'
                : 'uncertain',
          validationError: extraction.validationError ?? null,
        });
        return;
      }

      dispatch({
        type: 'EXTRACTION_SUCCEEDED',
        fieldId: currentField.id,
        value: extraction.normalizedValue,
        readbackValue: extraction.spokenReadback,
      });
    },
    [
      answerProcessor,
      bankAccountRule,
      currentField,
      language,
      state.fields,
      state.pendingAnswer,
      state.status,
    ],
  );

  // Consume finalized speech recognition results once.
  useEffect(() => {
    const transcript = recognition.finalTranscript.trim();
    if (!transcript) {
      lastProcessedFinalRef.current = '';
      return;
    }
    if (transcript === lastProcessedFinalRef.current) {
      return;
    }
    lastProcessedFinalRef.current = transcript;
    processTranscript(transcript);
    recognition.resetTranscript();
  }, [processTranscript, recognition]);

  // Translate recognition silence / error into state-machine retry transitions.
  useEffect(() => {
    if (
      recognition.status === 'error' &&
      recognition.errorCode &&
      (state.status === 'listening' || state.status === 'asking')
    ) {
      const reason =
        recognition.errorCode === 'no-speech' ? 'silence' : 'error';
      dispatch({ type: 'EXTRACTION_FAILED', reason });
    }
  }, [recognition.errorCode, recognition.status, state.status]);

  // Speak question on asking/retry (including localized validation reason) and readback on confirming.
  useEffect(() => {
    if (state.status === 'asking' || state.status === 'retry') {
      const key = `${state.status}:${state.currentFieldIndex}:${state.rephraseVariant}:${state.validationError ?? ''}:${language}`;
      if (currentPrompt && lastSpokenKeyRef.current !== key) {
        lastSpokenKeyRef.current = key;
        const spokenMessage =
          state.status === 'retry' && state.validationError
            ? `${t.validationErrors[state.validationError]} ${currentPrompt}`
            : currentPrompt;
        synthesis.speak(spokenMessage);
      }
      return;
    }

    if (state.status === 'confirming' && confirmationPrompt) {
      const key = `confirming:${state.currentFieldIndex}:${state.pendingAnswer?.value ?? ''}:${language}`;
      if (lastSpokenKeyRef.current !== key) {
        lastSpokenKeyRef.current = key;
        synthesis.speak(confirmationPrompt);
      }
      return;
    }

    if (
      state.status === 'idle' ||
      state.status === 'welcome' ||
      state.status === 'summary' ||
      state.status === 'completed'
    ) {
      lastSpokenKeyRef.current = '';
      stopAllAudio();
    }
  }, [
    confirmationPrompt,
    currentPrompt,
    language,
    state.currentFieldIndex,
    state.pendingAnswer?.value,
    state.rephraseVariant,
    state.status,
    stopAllAudio,
    synthesis,
  ]);

  // Optionally start listening automatically right after TTS finishes speaking a question.
  useEffect(() => {
    const wasSpeaking = prevSpeakingRef.current;
    prevSpeakingRef.current = synthesis.isSpeaking;

    if (
      autoListenAfterSpeech &&
      wasSpeaking &&
      !synthesis.isSpeaking &&
      (state.status === 'asking' || state.status === 'retry') &&
      recognition.isSupported &&
      recognition.status === 'ready'
    ) {
      const started = recognition.startListening();
      if (started) {
        dispatch({ type: 'START_LISTENING' });
      }
    }
  }, [
    autoListenAfterSpeech,
    recognition,
    state.status,
    synthesis.isSpeaking,
  ]);

  const startWelcome = useCallback(() => {
    stopAllAudio();
    dispatch({ type: 'START_WELCOME' });
  }, [stopAllAudio]);

  const startQuestions = useCallback(() => {
    stopAllAudio();
    lastSpokenKeyRef.current = '';
    recognition.clearError();
    recognition.resetTranscript();
    dispatch({ type: 'START_QUESTIONS' });
  }, [recognition, stopAllAudio]);

  const toggleMicrophone = useCallback(() => {
    if (recognition.status === 'listening') {
      recognition.stopListening();
      if (state.status === 'listening') {
        dispatch({ type: 'REPEAT_QUESTION' });
      }
      return;
    }

    if (synthesis.isSpeaking) {
      synthesis.stopSpeaking();
    }

    recognition.clearError();
    const started = recognition.startListening();
    if (started) {
      dispatch({ type: 'START_LISTENING' });
    }
  }, [recognition, state.status, synthesis]);

  const replayCurrentPrompt = useCallback(() => {
    recognition.stopListening();
    if (state.status === 'confirming' && confirmationPrompt) {
      synthesis.speak(confirmationPrompt);
      return;
    }
    if (currentPrompt) {
      synthesis.speak(currentPrompt);
    }
  }, [confirmationPrompt, currentPrompt, recognition, state.status, synthesis]);

  const stopSpeaking = useCallback(() => {
    synthesis.stopSpeaking();
  }, [synthesis]);

  const confirmYes = useCallback(() => {
    stopAllAudio();
    dispatch({ type: 'CONFIRM_YES' });
  }, [stopAllAudio]);

  const confirmNo = useCallback(() => {
    stopAllAudio();
    recognition.resetTranscript();
    recognition.clearError();
    lastSpokenKeyRef.current = '';
    dispatch({ type: 'CONFIRM_NO' });
  }, [recognition, stopAllAudio]);

  const submitTypedAnswer = useCallback(
    (rawText: string): boolean => {
      if (!currentField) return false;
      const extraction = defaultAnswerProcessor.extractAnswer({
        field: currentField,
        rawTranscript: rawText,
        language,
        bankAccountRule,
      });
      if (extraction instanceof Promise || !extraction.ok) {
        dispatch({
          type: 'EXTRACTION_FAILED',
          reason: 'validation',
          validationError:
            extraction instanceof Promise
              ? null
              : (extraction.validationError ?? 'required'),
        });
        return false;
      }
      dispatch({
        type: 'SUBMIT_TYPED_ANSWER',
        fieldId: currentField.id,
        value: extraction.normalizedValue,
        readbackValue: extraction.spokenReadback,
      });
      return true;
    },
    [bankAccountRule, currentField, language],
  );

  const confirmTypedOrPending = useCallback(
    (rawText: string): boolean => {
      stopAllAudio();

      if (
        state.status === 'confirming' &&
        state.pendingAnswer &&
        (!rawText.trim() || rawText.trim() === state.pendingAnswer.value)
      ) {
        dispatch({ type: 'CONFIRM_YES' });
        return true;
      }

      if (!currentField) return false;
      const extraction = defaultAnswerProcessor.extractAnswer({
        field: currentField,
        rawTranscript: rawText,
        language,
        bankAccountRule,
      });

      if (extraction instanceof Promise || !extraction.ok) {
        dispatch({
          type: 'EXTRACTION_FAILED',
          reason: 'validation',
          validationError:
            extraction instanceof Promise
              ? null
              : (extraction.validationError ?? 'required'),
        });
        return false;
      }

      dispatch({
        type: 'SUBMIT_TYPED_ANSWER',
        fieldId: currentField.id,
        value: extraction.normalizedValue,
        readbackValue: extraction.spokenReadback,
      });
      dispatch({ type: 'CONFIRM_YES' });
      return true;
    },
    [
      bankAccountRule,
      currentField,
      language,
      state.pendingAnswer,
      state.status,
      stopAllAudio,
    ],
  );

  const jumpToField = useCallback(
    (fieldIndex: number, returnToSummary?: boolean) => {
      stopAllAudio();
      recognition.clearError();
      recognition.resetTranscript();
      lastSpokenKeyRef.current = '';
      dispatch({
        type: 'JUMP_TO_FIELD',
        fieldIndex,
        returnToSummary,
      });
    },
    [recognition, stopAllAudio],
  );

  const goToSummary = useCallback(() => {
    stopAllAudio();
    dispatch({ type: 'JUMP_TO_SUMMARY' });
  }, [stopAllAudio]);

  const reviewValidation = useMemo(
    () =>
      validateAllPensionFields(state.fields, state.confirmedAnswers, {
        bankAccountRule,
      }),
    [bankAccountRule, state.confirmedAnswers, state.fields],
  );

  const hasHelperAssistedFields = useMemo(
    () =>
      state.interactionMode === 'helper' ||
      Object.values(state.answerAttribution).includes('helper'),
    [state.answerAttribution, state.interactionMode],
  );

  const setInteractionMode = useCallback((mode: InteractionMode) => {
    dispatch({ type: 'SET_INTERACTION_MODE', mode });
  }, []);

  const setCitizenFinalConfirmed = useCallback((confirmed: boolean) => {
    dispatch({ type: 'SET_CITIZEN_FINAL_CONFIRMATION', confirmed });
  }, []);

  const speakText = useCallback(
    (text: string) => {
      recognition.stopListening();
      synthesis.speak(text);
    },
    [recognition, synthesis],
  );

  const completeApplication = useCallback((): boolean => {
    if (!reviewValidation.isValid) {
      return false;
    }
    if (
      hasHelperAssistedFields &&
      (state.interactionMode !== 'citizen' || !state.citizenFinalConfirmed)
    ) {
      return false;
    }
    stopAllAudio();
    dispatch({ type: 'COMPLETE_APPLICATION', bankAccountRule });
    return true;
  }, [
    bankAccountRule,
    hasHelperAssistedFields,
    reviewValidation.isValid,
    state.citizenFinalConfirmed,
    state.interactionMode,
    stopAllAudio,
  ]);

  const resetSession = useCallback(() => {
    stopAllAudio();
    recognition.clearError();
    recognition.resetTranscript();
    lastSpokenKeyRef.current = '';
    dispatch({ type: 'RESET_SESSION' });
  }, [recognition, stopAllAudio]);

  const cancelApplication = useCallback(() => {
    resetSession();
  }, [resetSession]);

  const voiceError = recognition.errorCode ?? synthesis.errorCode;

  const voicePhase: VoicePhase =
    recognition.status === 'listening' || state.status === 'listening'
      ? 'listening'
      : state.status === 'extracting'
        ? 'thinking'
        : synthesis.isSpeaking
          ? 'speaking'
          : recognition.status === 'error' || state.status === 'retry'
            ? 'error'
            : 'ready';

  const value: ConversationContextValue = {
    template: activeTemplate,
    state,
    currentField,
    currentPrompt,
    confirmationPrompt,
    voicePhase,
    voiceError,
    interimTranscript: recognition.interimTranscript,
    activeLocale: recognition.activeLocale,
    usedFallbackLocale: recognition.usedFallbackLocale,
    isSpeaking: synthesis.isSpeaking,
    recognitionSupported: recognition.isSupported,
    reviewValidation,
    interactionMode: state.interactionMode,
    answerAttribution: state.answerAttribution,
    citizenFinalConfirmed: state.citizenFinalConfirmed,
    hasHelperAssistedFields,
    setInteractionMode,
    setCitizenFinalConfirmed,
    speakText,
    startWelcome,
    startQuestions,
    toggleMicrophone,
    replayCurrentPrompt,
    stopSpeaking,
    confirmYes,
    confirmNo,
    submitTypedAnswer,
    confirmTypedOrPending,
    jumpToField,
    goToSummary,
    completeApplication,
    cancelApplication,
    resetSession,
    processTranscript,
  };

  return (
    <ConversationContext.Provider value={value}>
      {children}
    </ConversationContext.Provider>
  );
}

export function useConversation(): ConversationContextValue {
  const ctx = useContext(ConversationContext);
  if (!ctx) {
    throw new Error('useConversation must be used within a ConversationProvider');
  }
  return ctx;
}
