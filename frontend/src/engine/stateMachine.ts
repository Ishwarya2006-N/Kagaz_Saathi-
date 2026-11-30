import type { FormFieldDefinition } from '../types/form';
import type {
  AnswerActor,
  InteractionMode,
  PensionFormValues,
} from '../types/flow';
import {
  validateAllPensionFields,
  type BankAccountValidationRule,
  type ValidationErrorCode,
} from './validation';

export type ConversationStatus =
  | 'idle'
  | 'welcome'
  | 'asking'
  | 'listening'
  | 'extracting'
  | 'confirming'
  | 'retry'
  | 'summary'
  | 'completed';

export type RetryReason =
  | 'rejected'
  | 'silence'
  | 'uncertain'
  | 'validation'
  | 'error'
  | 'network-fallback'
  | null;

export const MAX_VOICE_ATTEMPTS = 3;

export interface PendingAnswer {
  fieldId: string;
  value: string;
  readbackValue: string;
  enteredBy?: AnswerActor;
}

export interface InvalidTransitionRecord {
  from: ConversationStatus;
  eventType: ConversationEvent['type'];
}

export interface ConversationState {
  status: ConversationStatus;
  fields: FormFieldDefinition[];
  currentFieldIndex: number;
  confirmedAnswers: PensionFormValues;
  answerAttribution: Record<string, AnswerActor>;
  interactionMode: InteractionMode;
  citizenFinalConfirmed: boolean;
  pendingAnswer: PendingAnswer | null;
  attemptCount: number;
  rephraseVariant: number;
  typedFallbackActive: boolean;
  retryReason: RetryReason;
  validationError: ValidationErrorCode | null;
  returnToSummaryAfterEdit: boolean;
  lastInvalidTransition: InvalidTransitionRecord | null;
}

export type ConversationEvent =
  | { type: 'SET_INTERACTION_MODE'; mode: InteractionMode }
  | { type: 'SET_CITIZEN_FINAL_CONFIRMATION'; confirmed: boolean }
  | { type: 'START_WELCOME' }
  | { type: 'START_QUESTIONS' }
  | { type: 'START_LISTENING' }
  | { type: 'BEGIN_EXTRACTING' }
  | {
      type: 'EXTRACTION_SUCCEEDED';
      fieldId: string;
      value: string;
      readbackValue: string;
    }
  | {
      type: 'EXTRACTION_FAILED';
      reason: Exclude<RetryReason, null>;
      validationError?: ValidationErrorCode | null;
    }
  | { type: 'SUBMIT_TYPED_ANSWER'; fieldId: string; value: string; readbackValue: string }
  | { type: 'CONFIRM_YES' }
  | { type: 'CONFIRM_NO' }
  | { type: 'REPEAT_QUESTION' }
  | { type: 'GO_BACK' }
  | { type: 'JUMP_TO_FIELD'; fieldIndex: number; returnToSummary?: boolean }
  | { type: 'JUMP_TO_SUMMARY' }
  | { type: 'COMPLETE_APPLICATION'; bankAccountRule?: BankAccountValidationRule }
  | { type: 'RESET_SESSION' };

const ALLOWED_TRANSITIONS: Record<
  ConversationStatus,
  ReadonlyArray<ConversationEvent['type']>
> = {
  idle: [
    'SET_INTERACTION_MODE',
    'START_WELCOME',
    'START_QUESTIONS',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  welcome: [
    'SET_INTERACTION_MODE',
    'START_QUESTIONS',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  asking: [
    'SET_INTERACTION_MODE',
    'START_LISTENING',
    'BEGIN_EXTRACTING',
    'SUBMIT_TYPED_ANSWER',
    'EXTRACTION_FAILED',
    'REPEAT_QUESTION',
    'GO_BACK',
    'JUMP_TO_FIELD',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  listening: [
    'SET_INTERACTION_MODE',
    'BEGIN_EXTRACTING',
    'EXTRACTION_SUCCEEDED',
    'EXTRACTION_FAILED',
    'SUBMIT_TYPED_ANSWER',
    'CONFIRM_YES',
    'CONFIRM_NO',
    'REPEAT_QUESTION',
    'GO_BACK',
    'JUMP_TO_FIELD',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  extracting: [
    'SET_INTERACTION_MODE',
    'EXTRACTION_SUCCEEDED',
    'EXTRACTION_FAILED',
    'REPEAT_QUESTION',
    'GO_BACK',
    'JUMP_TO_FIELD',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  confirming: [
    'SET_INTERACTION_MODE',
    'CONFIRM_YES',
    'CONFIRM_NO',
    'START_LISTENING',
    'SUBMIT_TYPED_ANSWER',
    'REPEAT_QUESTION',
    'GO_BACK',
    'JUMP_TO_FIELD',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  retry: [
    'SET_INTERACTION_MODE',
    'START_LISTENING',
    'BEGIN_EXTRACTING',
    'SUBMIT_TYPED_ANSWER',
    'EXTRACTION_FAILED',
    'REPEAT_QUESTION',
    'GO_BACK',
    'JUMP_TO_FIELD',
    'JUMP_TO_SUMMARY',
    'RESET_SESSION',
  ],
  summary: [
    'SET_INTERACTION_MODE',
    'SET_CITIZEN_FINAL_CONFIRMATION',
    'JUMP_TO_FIELD',
    'GO_BACK',
    'COMPLETE_APPLICATION',
    'RESET_SESSION',
  ],
  completed: ['RESET_SESSION'],
};

export function isValidTransition(
  from: ConversationStatus,
  eventType: ConversationEvent['type'],
): boolean {
  return ALLOWED_TRANSITIONS[from].includes(eventType);
}

export function createInitialConversationState(
  fields: FormFieldDefinition[],
  initialStatus: ConversationStatus = 'idle',
  initialMode: InteractionMode = 'citizen',
): ConversationState {
  const sorted = [...fields].sort((a, b) => a.order - b.order);
  return {
    status: initialStatus,
    fields: sorted,
    currentFieldIndex: 0,
    confirmedAnswers: {},
    answerAttribution: {},
    interactionMode: initialMode,
    citizenFinalConfirmed: false,
    pendingAnswer: null,
    attemptCount: 0,
    rephraseVariant: 0,
    typedFallbackActive: false,
    retryReason: null,
    validationError: null,
    returnToSummaryAfterEdit: false,
    lastInvalidTransition: null,
  };
}

export function conversationReducer(
  state: ConversationState,
  event: ConversationEvent,
): ConversationState {
  if (!isValidTransition(state.status, event.type)) {
    return {
      ...state,
      lastInvalidTransition: {
        from: state.status,
        eventType: event.type,
      },
    };
  }

  const baseState: ConversationState = {
    ...state,
    lastInvalidTransition: null,
  };

  switch (event.type) {
    case 'START_WELCOME':
      return {
        ...baseState,
        status: 'welcome',
      };

    case 'START_QUESTIONS':
      return {
        ...baseState,
        status: 'asking',
        currentFieldIndex: 0,
        pendingAnswer: null,
        attemptCount: 0,
        rephraseVariant: 0,
        typedFallbackActive: false,
        retryReason: null,
        validationError: null,
        returnToSummaryAfterEdit: false,
      };

    case 'START_LISTENING':
      return {
        ...baseState,
        status: 'listening',
      };

    case 'BEGIN_EXTRACTING':
      return {
        ...baseState,
        status: 'extracting',
      };

    case 'EXTRACTION_SUCCEEDED': {
      const currentField = baseState.fields[baseState.currentFieldIndex];
      if (!currentField || currentField.id !== event.fieldId) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }
      return {
        ...baseState,
        status: 'confirming',
        retryReason: null,
        validationError: null,
        pendingAnswer: {
          fieldId: event.fieldId,
          value: event.value,
          readbackValue: event.readbackValue,
          enteredBy: baseState.interactionMode,
        },
      };
    }

    case 'EXTRACTION_FAILED': {
      const nextAttempts = baseState.attemptCount + 1;
      const forceTypedFallback = event.reason === 'network-fallback';
      return {
        ...baseState,
        status: 'retry',
        pendingAnswer: null,
        attemptCount: nextAttempts,
        rephraseVariant: baseState.rephraseVariant + 1,
        typedFallbackActive:
          forceTypedFallback || nextAttempts >= MAX_VOICE_ATTEMPTS,
        retryReason: event.reason,
        validationError: event.validationError ?? null,
      };
    }

    case 'SUBMIT_TYPED_ANSWER': {
      const currentField = baseState.fields[baseState.currentFieldIndex];
      if (
        !currentField ||
        currentField.id !== event.fieldId ||
        (!event.value.trim() && currentField.required)
      ) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }
      return {
        ...baseState,
        status: 'confirming',
        retryReason: null,
        validationError: null,
        pendingAnswer: {
          fieldId: event.fieldId,
          value: event.value,
          readbackValue: event.readbackValue,
          enteredBy: baseState.interactionMode,
        },
      };
    }

    case 'SET_INTERACTION_MODE':
      return {
        ...baseState,
        interactionMode: event.mode,
        // Reset explicit citizen confirmation when returning to helper mode so citizen re-confirms after any helper edits.
        citizenFinalConfirmed:
          event.mode === 'helper' ? false : baseState.citizenFinalConfirmed,
      };

    case 'SET_CITIZEN_FINAL_CONFIRMATION':
      return {
        ...baseState,
        citizenFinalConfirmed:
          baseState.interactionMode === 'citizen' ? event.confirmed : false,
      };

    case 'CONFIRM_YES': {
      const activeField = baseState.fields[baseState.currentFieldIndex];
      if (
        !baseState.pendingAnswer ||
        (!baseState.pendingAnswer.value.trim() && (activeField?.required ?? true))
      ) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }

      const nextConfirmed: PensionFormValues = {
        ...baseState.confirmedAnswers,
        [baseState.pendingAnswer.fieldId]: baseState.pendingAnswer.value,
      };
      const nextAttribution: Record<string, AnswerActor> = {
        ...baseState.answerAttribution,
        [baseState.pendingAnswer.fieldId]:
          baseState.pendingAnswer.enteredBy ?? baseState.interactionMode,
      };

      const isLastField =
        baseState.currentFieldIndex >= baseState.fields.length - 1;

      if (baseState.returnToSummaryAfterEdit || isLastField) {
        return {
          ...baseState,
          status: 'summary',
          confirmedAnswers: nextConfirmed,
          answerAttribution: nextAttribution,
          citizenFinalConfirmed: false,
          pendingAnswer: null,
          attemptCount: 0,
          rephraseVariant: 0,
          typedFallbackActive: false,
          retryReason: null,
          validationError: null,
          returnToSummaryAfterEdit: false,
        };
      }

      return {
        ...baseState,
        status: 'asking',
        currentFieldIndex: baseState.currentFieldIndex + 1,
        confirmedAnswers: nextConfirmed,
        answerAttribution: nextAttribution,
        citizenFinalConfirmed: false,
        pendingAnswer: null,
        attemptCount: 0,
        rephraseVariant: 0,
        typedFallbackActive: false,
        retryReason: null,
        validationError: null,
      };
    }

    case 'CONFIRM_NO': {
      if (!baseState.pendingAnswer) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }
      const nextAttempts = baseState.attemptCount + 1;
      return {
        ...baseState,
        status: 'retry',
        pendingAnswer: null,
        attemptCount: nextAttempts,
        rephraseVariant: baseState.rephraseVariant + 1,
        typedFallbackActive: nextAttempts >= MAX_VOICE_ATTEMPTS,
        retryReason: 'rejected',
        validationError: null,
      };
    }

    case 'REPEAT_QUESTION':
      return {
        ...baseState,
        status: 'asking',
        pendingAnswer: null,
        retryReason: null,
        validationError: null,
      };

    case 'GO_BACK': {
      if (baseState.status === 'summary') {
        return {
          ...baseState,
          status: 'asking',
          currentFieldIndex: Math.max(0, baseState.fields.length - 1),
          pendingAnswer: null,
          attemptCount: 0,
          rephraseVariant: 0,
          typedFallbackActive: false,
          retryReason: null,
          validationError: null,
          returnToSummaryAfterEdit: false,
        };
      }

      if (baseState.returnToSummaryAfterEdit) {
        return {
          ...baseState,
          status: 'summary',
          pendingAnswer: null,
          attemptCount: 0,
          rephraseVariant: 0,
          typedFallbackActive: false,
          retryReason: null,
          validationError: null,
          returnToSummaryAfterEdit: false,
        };
      }

      if (baseState.currentFieldIndex <= 0) {
        return {
          ...baseState,
          status: 'welcome',
          pendingAnswer: null,
          attemptCount: 0,
          rephraseVariant: 0,
          typedFallbackActive: false,
          retryReason: null,
          validationError: null,
        };
      }

      return {
        ...baseState,
        status: 'asking',
        currentFieldIndex: baseState.currentFieldIndex - 1,
        pendingAnswer: null,
        attemptCount: 0,
        rephraseVariant: 0,
        typedFallbackActive: false,
        retryReason: null,
        validationError: null,
      };
    }

    case 'JUMP_TO_FIELD': {
      if (
        event.fieldIndex < 0 ||
        event.fieldIndex >= baseState.fields.length
      ) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }
      return {
        ...baseState,
        status: 'asking',
        currentFieldIndex: event.fieldIndex,
        pendingAnswer: null,
        attemptCount: 0,
        rephraseVariant: 0,
        typedFallbackActive: false,
        retryReason: null,
        validationError: null,
        returnToSummaryAfterEdit:
          event.returnToSummary ?? baseState.status === 'summary',
      };
    }

    case 'JUMP_TO_SUMMARY':
      return {
        ...baseState,
        status: 'summary',
        pendingAnswer: null,
        retryReason: null,
        validationError: null,
        returnToSummaryAfterEdit: false,
      };

    case 'COMPLETE_APPLICATION': {
      const hasHelperInvolvement =
        baseState.interactionMode === 'helper' ||
        Object.values(baseState.answerAttribution).includes('helper');
      if (
        hasHelperInvolvement &&
        (baseState.interactionMode !== 'citizen' ||
          !baseState.citizenFinalConfirmed)
      ) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }

      const validation = validateAllPensionFields(
        baseState.fields,
        baseState.confirmedAnswers,
        { bankAccountRule: event.bankAccountRule },
      );
      if (!validation.isValid) {
        return {
          ...baseState,
          lastInvalidTransition: {
            from: state.status,
            eventType: event.type,
          },
        };
      }
      return {
        ...baseState,
        status: 'completed',
      };
    }

    case 'RESET_SESSION':
      return createInitialConversationState(baseState.fields, 'idle');

    default:
      return baseState;
  }
}
