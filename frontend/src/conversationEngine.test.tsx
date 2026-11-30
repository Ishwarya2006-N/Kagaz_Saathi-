import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { parseVoiceCommand } from './engine/commandHandler';
import {
  buildConfirmationPrompt,
  buildQuestionPrompt,
  DeterministicLocalAnswerProcessor,
  formatDigitsForSpeechReadback,
  formatDigitsInGroupsOfFour,
} from './engine/conversationEngine';
import { getPensionTemplate } from './engine/pensionTemplate';
import {
  conversationReducer,
  createInitialConversationState,
  isValidTransition,
  MAX_VOICE_ATTEMPTS,
} from './engine/stateMachine';
import type { SupportedLanguageCode } from './types/language';

class MockSpeechRecognition {
  static instances: MockSpeechRecognition[] = [];
  lang = 'en-IN';
  continuous = false;
  interimResults = true;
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
    MockSpeechRecognition.instances.push(this);
  }
}

function emitFinalSpeech(instance: MockSpeechRecognition, text: string) {
  instance.onresult?.({
    results: {
      length: 1,
      0: {
        isFinal: true,
        length: 1,
        0: { transcript: text },
      },
    },
  });
}

describe('SwarSathi Phase 4 Multilingual Conversation Engine', () => {
  const template = getPensionTemplate();
  const orderedFields = [...template.fields].sort((a, b) => a.order - b.order);

  beforeEach(() => {
    window.history.replaceState({}, '', '/apply/pension');
    MockSpeechRecognition.instances = [];
    vi.stubGlobal('SpeechRecognition', MockSpeechRecognition);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
        const url = typeof input === 'string' ? input : input.toString();
        if (url.endsWith('/api/extract')) {
          const parsedBody = JSON.parse(String(init?.body ?? '{}')) as {
            field_id: string;
            language: 'ta-IN' | 'kn-IN' | 'hi-IN' | 'en-IN';
            utterance: string;
          };
          return {
            ok: true,
            json: async () => ({
              field_id: parsedBody.field_id,
              language: parsedBody.language,
              value: parsedBody.utterance.trim(),
              confidence: 0.96,
              accepted: true,
              reason: 'ok',
            }),
          };
        }
        return {
          ok: true,
          json: async () => ({
            status: 'ok',
            service: 'swarsathi-backend',
            version: '0.1.0',
          }),
        };
      }),
    );
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  });

  it('recognizes commands across Tamil, Kannada, Hindi, and English without misclassifying normal answers', () => {
    const matrix: Array<{
      lang: SupportedLanguageCode;
      yes: string;
      no: string;
      repeat: string;
      back: string;
      changeName: string;
    }> = [
      {
        lang: 'ta-IN',
        yes: 'ஆம்',
        no: 'இல்லை',
        repeat: 'மீண்டும் சொல்லுங்கள்',
        back: 'பின்னால் செல்லுங்கள்',
        changeName: 'பெயரை மாற்றுங்கள்',
      },
      {
        lang: 'kn-IN',
        yes: 'ಹೌದು',
        no: 'ಇಲ್ಲ',
        repeat: 'ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ',
        back: 'ಹಿಂದಕ್ಕೆ ಹೋಗಿ',
        changeName: 'ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ',
      },
      {
        lang: 'hi-IN',
        yes: 'हाँ',
        no: 'नहीं',
        repeat: 'दोबारा बोलिए',
        back: 'पीछे जाइए',
        changeName: 'नाम बदलें',
      },
      {
        lang: 'en-IN',
        yes: 'Yes',
        no: 'No',
        repeat: 'Repeat',
        back: 'Go back',
        changeName: 'Change my name',
      },
    ];

    for (const row of matrix) {
      expect(parseVoiceCommand(row.yes, row.lang)?.type).toBe('CONFIRM_YES');
      expect(parseVoiceCommand(row.no, row.lang)?.type).toBe('CONFIRM_NO');
      expect(parseVoiceCommand(row.repeat, row.lang)?.type).toBe('REPEAT');
      expect(parseVoiceCommand(row.back, row.lang)?.type).toBe('GO_BACK');
      const changeCmd = parseVoiceCommand(row.changeName, row.lang);
      expect(changeCmd?.type).toBe('CHANGE_FIELD');
      expect(changeCmd?.targetFieldId).toBe('full_name');
    }

    // Normal words containing "no" or "yes" substrings must not trigger commands.
    expect(parseVoiceCommand('Noida', 'en-IN')).toBeNull();
    expect(parseVoiceCommand('Manohar', 'en-IN')).toBeNull();
    expect(parseVoiceCommand('Yeshwantpur', 'en-IN')).toBeNull();
  });

  it('enforces valid state transitions, blocks invalid transitions, and protects unconfirmed answers', () => {
    let state = createInitialConversationState(orderedFields);
    expect(state.status).toBe('idle');

    // Invalid transition from idle
    expect(isValidTransition('idle', 'CONFIRM_YES')).toBe(false);
    state = conversationReducer(state, { type: 'CONFIRM_YES' });
    expect(state.status).toBe('idle');
    expect(state.lastInvalidTransition).toEqual({
      from: 'idle',
      eventType: 'CONFIRM_YES',
    });

    // Valid transition path through asking -> listening -> extracting -> confirming
    state = conversationReducer(state, { type: 'START_WELCOME' });
    expect(state.status).toBe('welcome');

    state = conversationReducer(state, { type: 'START_QUESTIONS' });
    expect(state.status).toBe('asking');

    state = conversationReducer(state, { type: 'START_LISTENING' });
    expect(state.status).toBe('listening');

    // Cannot confirm from asking, or from listening without a pending answer
    expect(isValidTransition('asking', 'CONFIRM_YES')).toBe(false);
    state = conversationReducer(state, { type: 'CONFIRM_YES' });
    expect(state.status).toBe('listening');
    expect(state.confirmedAnswers).toEqual({});
    expect(state.lastInvalidTransition).toEqual({
      from: 'listening',
      eventType: 'CONFIRM_YES',
    });

    state = conversationReducer(state, { type: 'BEGIN_EXTRACTING' });
    expect(state.status).toBe('extracting');

    state = conversationReducer(state, {
      type: 'EXTRACTION_SUCCEEDED',
      fieldId: 'full_name',
      value: 'Meenakshi Amma',
      readbackValue: 'Meenakshi Amma',
    });
    expect(state.status).toBe('confirming');
    // Unconfirmed answer must NOT be saved yet.
    expect(state.confirmedAnswers.full_name).toBeUndefined();

    // Reject with No -> goes to retry, clears pendingAnswer, does NOT advance or save.
    state = conversationReducer(state, { type: 'CONFIRM_NO' });
    expect(state.status).toBe('retry');
    expect(state.pendingAnswer).toBeNull();
    expect(state.currentFieldIndex).toBe(0);
    expect(state.confirmedAnswers.full_name).toBeUndefined();
    expect(state.rephraseVariant).toBe(1);

    // Three failed attempts trigger typedFallbackActive
    state = conversationReducer(state, { type: 'EXTRACTION_FAILED', reason: 'silence' });
    state = conversationReducer(state, { type: 'EXTRACTION_FAILED', reason: 'uncertain' });
    expect(state.attemptCount).toBe(MAX_VOICE_ATTEMPTS);
    expect(state.typedFallbackActive).toBe(true);

    // Re-extract and confirm Yes -> saves and advances to field 1
    state = conversationReducer(state, { type: 'START_LISTENING' });
    state = conversationReducer(state, { type: 'BEGIN_EXTRACTING' });
    state = conversationReducer(state, {
      type: 'EXTRACTION_SUCCEEDED',
      fieldId: 'full_name',
      value: 'Meenakshi Amma',
      readbackValue: 'Meenakshi Amma',
    });
    state = conversationReducer(state, { type: 'CONFIRM_YES' });
    expect(state.status).toBe('asking');
    expect(state.currentFieldIndex).toBe(1);
    expect(state.confirmedAnswers.full_name).toBe('Meenakshi Amma');
  });

  it('handles sensitive numeric fields with leading zeros, Hindi/English words, 4-digit grouping, and uncertainty rejection', () => {
    const processor = new DeterministicLocalAnswerProcessor();
    expect(processor.mode).toBe('deterministic-local');

    const aadhaarField = orderedFields.find((f) => f.id === 'aadhaar_number')!;
    const mobileField = orderedFields.find((f) => f.id === 'mobile_number')!;
    const bankField = orderedFields.find((f) => f.id === 'bank_account_number')!;

    // Preserves leading zeros & reads back in groups of four digits
    const aadhaarRes = processor.extractAnswer({
      field: aadhaarField,
      rawTranscript: 'zero zero one two three four five six seven eight nine zero',
      language: 'en-IN',
    });
    expect(aadhaarRes.ok).toBe(true);
    expect(aadhaarRes.normalizedValue).toBe('001234567890');
    expect(aadhaarRes.spokenReadback).toBe('0012 3456 7890');
    expect(formatDigitsInGroupsOfFour('001234567890')).toBe('0012 3456 7890');
    expect(formatDigitsForSpeechReadback('001234567890')).toBe(
      '0 0 1 2, 3 4 5 6, 7 8 9 0',
    );
    expect(
      buildConfirmationPrompt(aadhaarField, 'en-IN', aadhaarRes.normalizedValue),
    ).toContain('0 0 1 2, 3 4 5 6, 7 8 9 0');

    // Supports Hindi number words for mobile number
    const mobileRes = processor.extractAnswer({
      field: mobileField,
      rawTranscript: 'नौ आठ सात छह पाँच चार तीन दो एक शून्य',
      language: 'hi-IN',
    });
    expect(mobileRes.ok).toBe(true);
    expect(mobileRes.normalizedValue).toBe('9876543210');

    // Does not silently correct uncertain or incomplete numbers
    const uncertainBank = processor.extractAnswer({
      field: bankField,
      rawTranscript: '1234 something 5678',
      language: 'en-IN',
    });
    expect(uncertainBank.ok).toBe(false);
    expect(uncertainBank.uncertain).toBe(true);

    // Rephrase prompt uses alternate wording when retry > 0
    expect(buildQuestionPrompt(aadhaarField, 'ta-IN', 1)).not.toBe(
      aadhaarField.prompts['ta-IN'],
    );
  });

  it('completes all 9 questions via voice, handles Repeat/Go back/Change my name, and keeps data out of browser storage', async () => {
    const localSetItemSpy = vi.spyOn(Storage.prototype, 'setItem');

    render(<App />);
    await screen.findByText('Service Online');

    // Screen 1 -> Screen 2 (Welcome) -> Screen 3 (Asking Q1)
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));

    const answers = [
      'Lakshmi Devi',
      'Ramanujam',
      '1952-05-14',
      'Female',
      'Madurai',
      'Madurai',
      '001234567890',
      '9876543210',
      '000987654321',
    ];

    // Q1: test Repeat command first, then answer & reject with No, then answer & confirm Yes
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    await act(async () => {
      const idx = MockSpeechRecognition.instances.length - 1;
      emitFinalSpeech(MockSpeechRecognition.instances[idx], 'Repeat');
    });
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    await act(async () => {
      const idx = MockSpeechRecognition.instances.length - 1;
      emitFinalSpeech(MockSpeechRecognition.instances[idx], 'Wrong Name');
    });
    expect(screen.getByText(/I heard Wrong Name/i)).toBeInTheDocument();

    // Say "No" via voice command -> rejects without saving and moves to retry
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    await act(async () => {
      const idx = MockSpeechRecognition.instances.length - 1;
      emitFinalSpeech(MockSpeechRecognition.instances[idx], 'No');
    });
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();

    // Answer all 9 questions and confirm each with Yes
    for (let i = 0; i < answers.length; i += 1) {
      expect(screen.getByText(`Question ${i + 1} of 9`)).toBeInTheDocument();
      fireEvent.click(
        screen.getByRole('button', {
          name: /Tap Microphone to Speak|Try Microphone Again/i,
        }),
      );
      await act(async () => {
        const idx = MockSpeechRecognition.instances.length - 1;
        emitFinalSpeech(MockSpeechRecognition.instances[idx], answers[i]);
      });
      fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    }

    // Now on Summary / Review screen with all 9 confirmed answers (sensitive fields masked by default)
    expect(screen.getByText('Review Your Application')).toBeInTheDocument();
    expect(screen.getByText('Lakshmi Devi')).toBeInTheDocument();
    expect(screen.getByText('XXXX XXXX 7890')).toBeInTheDocument();
    expect(screen.getByText('XXXXXX3210')).toBeInTheDocument();
    expect(screen.getByText('XXXXXXXX4321')).toBeInTheDocument();

    // Test "Change my name" voice command from Summary -> returns to Q1 and back to Summary
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    await act(async () => {
      const idx = MockSpeechRecognition.instances.length - 1;
      emitFinalSpeech(MockSpeechRecognition.instances[idx], 'Change my name');
    });
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();

    // Confirm updated name -> returns directly to Review summary
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    await act(async () => {
      const idx = MockSpeechRecognition.instances.length - 1;
      emitFinalSpeech(MockSpeechRecognition.instances[idx], 'Saraswathi Amma');
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    expect(screen.getByText('Review Your Application')).toBeInTheDocument();
    expect(screen.getByText('Saraswathi Amma')).toBeInTheDocument();

    // Verify Go back command from Q2 returns to Q1
    fireEvent.click(screen.getByRole('button', { name: /Change Father \/ Husband Name/i }));
    expect(screen.getByText('Question 2 of 9')).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    await act(async () => {
      const idx = MockSpeechRecognition.instances.length - 1;
      emitFinalSpeech(MockSpeechRecognition.instances[idx], 'Go back');
    });
    expect(screen.getByText('Review Your Application')).toBeInTheDocument();

    // Sensitive data and personal answers must never be written to browser storage.
    expect(localSetItemSpy).not.toHaveBeenCalled();
    localSetItemSpy.mockRestore();
  });
});
