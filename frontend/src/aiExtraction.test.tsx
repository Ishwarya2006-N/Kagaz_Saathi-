import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { getPensionTemplate } from './engine/pensionTemplate';
import { ApiAnswerProcessor } from './services/aiService';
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

describe('SwarSathi Phase 5 AI Answer Extraction', () => {
  const template = getPensionTemplate();
  const fields = [...template.fields].sort((a, b) => a.order - b.order);
  const nameField = fields.find((f) => f.id === 'full_name')!;
  const dobField = fields.find((f) => f.id === 'date_of_birth')!;
  const villageField = fields.find((f) => f.id === 'village')!;
  const aadhaarField = fields.find((f) => f.id === 'aadhaar_number')!;
  const mobileField = fields.find((f) => f.id === 'mobile_number')!;
  const bankField = fields.find((f) => f.id === 'bank_account_number')!;

  beforeEach(() => {
    window.history.replaceState({}, '', '/apply/pension');
    MockSpeechRecognition.instances = [];
    vi.stubGlobal('SpeechRecognition', MockSpeechRecognition);
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  });

  it('extracts natural phrases across Tamil, Kannada, Hindi, English, spoken dates, and mixed Hinglish', async () => {
    const fetchMock = vi.fn().mockImplementation(async (_url: string, init?: RequestInit) => {
      const body = JSON.parse(String(init?.body ?? '{}')) as {
        field_id: string;
        language: SupportedLanguageCode;
        utterance: string;
      };
      const valueMap: Record<string, string> = {
        'என் பெயர் லட்சுமி': 'லட்சுமி',
        'ನನ್ನ ಹೆಸರು ಲಕ್ಷ್ಮಿ': 'ಲಕ್ಷ್ಮಿ',
        'मेरा नाम लक्ष्मी है': 'लक्ष्मी',
        'My name is Lakshmi.': 'Lakshmi',
        '15 August 1955': '1955-08-15',
        'Mera gaon Rampur hai': 'Rampur',
      };
      return {
        ok: true,
        json: async () => ({
          field_id: body.field_id,
          language: body.language,
          value: valueMap[body.utterance] ?? '',
          confidence: 0.95,
          accepted: true,
          reason: 'ok',
        }),
      };
    });
    vi.stubGlobal('fetch', fetchMock);

    const processor = new ApiAnswerProcessor();

    const taRes = await processor.extractAnswer({
      field: nameField,
      rawTranscript: 'என் பெயர் லட்சுமி',
      language: 'ta-IN',
    });
    expect(taRes.ok).toBe(true);
    expect(taRes.normalizedValue).toBe('லட்சுமி');

    const knRes = await processor.extractAnswer({
      field: nameField,
      rawTranscript: 'ನನ್ನ ಹೆಸರು ಲಕ್ಷ್ಮಿ',
      language: 'kn-IN',
    });
    expect(knRes.ok).toBe(true);
    expect(knRes.normalizedValue).toBe('ಲಕ್ಷ್ಮಿ');

    const hiRes = await processor.extractAnswer({
      field: nameField,
      rawTranscript: 'मेरा नाम लक्ष्मी है',
      language: 'hi-IN',
    });
    expect(hiRes.ok).toBe(true);
    expect(hiRes.normalizedValue).toBe('लक्ष्मी');

    const enRes = await processor.extractAnswer({
      field: nameField,
      rawTranscript: 'My name is Lakshmi.',
      language: 'en-IN',
    });
    expect(enRes.ok).toBe(true);
    expect(enRes.normalizedValue).toBe('Lakshmi');

    const dobRes = await processor.extractAnswer({
      field: dobField,
      rawTranscript: '15 August 1955',
      language: 'en-IN',
    });
    expect(dobRes.ok).toBe(true);
    expect(dobRes.normalizedValue).toBe('1955-08-15');

    const mixedRes = await processor.extractAnswer({
      field: villageField,
      rawTranscript: 'Mera gaon Rampur hai',
      language: 'hi-IN',
    });
    expect(mixedRes.ok).toBe(true);
    expect(mixedRes.normalizedValue).toBe('Rampur');
  });

  it('never sends Aadhaar, mobile, or bank account numbers to the backend and preserves leading zeros', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    const processor = new ApiAnswerProcessor();

    const aadhaarRes = await processor.extractAnswer({
      field: aadhaarField,
      rawTranscript: '0012 3456 7890',
      language: 'en-IN',
    });
    expect(aadhaarRes.ok).toBe(true);
    expect(aadhaarRes.normalizedValue).toBe('001234567890');
    expect(aadhaarRes.spokenReadback).toBe('0012 3456 7890');

    const mobileRes = await processor.extractAnswer({
      field: mobileField,
      rawTranscript: '9876543210',
      language: 'hi-IN',
    });
    expect(mobileRes.ok).toBe(true);
    expect(mobileRes.normalizedValue).toBe('9876543210');

    const bankRes = await processor.extractAnswer({
      field: bankField,
      rawTranscript: '000987654321',
      language: 'ta-IN',
    });
    expect(bankRes.ok).toBe(true);
    expect(bankRes.normalizedValue).toBe('000987654321');

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('rejects low-confidence and malformed responses without silently accepting them', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          field_id: 'full_name',
          language: 'en-IN',
          value: 'Unclear',
          confidence: 0.45,
          accepted: false,
          reason: 'low_confidence',
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ unexpected: 'malformed' }),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ unexpected: 'malformed' }),
      });

    vi.stubGlobal('fetch', fetchMock);
    const processor = new ApiAnswerProcessor();

    const lowConf = await processor.extractAnswer({
      field: nameField,
      rawTranscript: 'uh maybe',
      language: 'en-IN',
    });
    expect(lowConf.ok).toBe(false);
    expect(lowConf.reason).toBe('low-confidence');

    const malformed = await processor.extractAnswer({
      field: nameField,
      rawTranscript: 'My name is Ram',
      language: 'en-IN',
    });
    expect(malformed.ok).toBe(false);
    expect(malformed.reason).toBe('network-fallback');
  });

  it('retries once on network failure and falls back to typed input in VoiceScreen if retry fails', async () => {
    let extractCalls = 0;
    const fetchMock = vi.fn().mockImplementation(async (input: RequestInfo | URL) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/extract')) {
        extractCalls += 1;
        throw new Error('Network unreachable');
      }
      return {
        ok: true,
        json: async () => ({
          status: 'ok',
          service: 'swarsathi-backend',
          version: '0.1.0',
        }),
      };
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);
    await screen.findByText('Service Online');

    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );

    await act(async () => {
      const instance = MockSpeechRecognition.instances[0];
      instance.onresult?.({
        results: {
          length: 1,
          0: {
            isFinal: true,
            length: 1,
            0: { transcript: 'My name is Lakshmi' },
          },
        },
      });
    });

    // Retried once -> total 2 /api/extract attempts, then switched to typed fallback notice
    expect(extractCalls).toBe(2);
    expect(
      screen.getByText(/Answer service is temporarily unreachable/i),
    ).toBeInTheDocument();

    // User can still type manually offline and confirm Yes cleanly
    fireEvent.change(
      screen.getByLabelText('Or enter answer manually'),
      { target: { value: 'Lakshmi' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    expect(screen.getByText('Question 2 of 9')).toBeInTheDocument();
  });
});
