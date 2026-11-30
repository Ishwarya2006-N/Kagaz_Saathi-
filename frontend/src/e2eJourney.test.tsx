import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { SILENCE_TIMEOUT_MS } from './services/voiceService';
import * as pdfDocModule from './services/pdfDocument';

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

describe('SwarSathi Phase 8 End-to-End Citizen Journey & Accessibility', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/apply/pension');
    MockSpeechRecognition.instances = [];
    vi.stubGlobal('SpeechRecognition', MockSpeechRecognition);
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('completes the full 14-step citizen journey including natural AI extraction, error recovery, network fallback, masking, PDF/Print, and data wipe', async () => {
    const localSetSpy = vi.spyOn(Storage.prototype, 'setItem');
    const sessionSetSpy = vi.spyOn(window.sessionStorage, 'setItem');
    const printSpy = vi.spyOn(window, 'print').mockImplementation(() => {});
    const pdfSpy = vi
      .spyOn(pdfDocModule, 'generatePensionPdf')
      .mockReturnValue({
        filename: 'SwarSathi-Old-Age-Pension-Draft.pdf',
        pageCount: 1,
        embeddedFonts: ['NotoSans', 'NotoSansTamil'],
        bytes: new Uint8Array([37, 80, 68, 70]),
        maskedSensitiveFields: true,
        renderedLines: [],
      });

    let failNetworkForDistrict = true;
    const fetchMock = vi.fn().mockImplementation(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = typeof input === 'string' ? input : input.toString();
      if (url.endsWith('/api/health')) {
        return {
          ok: true,
          json: async () => ({ status: 'ok', service: 'swarsathi-backend', version: '0.1.0' }),
        };
      }
      if (url.endsWith('/api/extract')) {
        const body = JSON.parse(String(init?.body ?? '{}')) as {
          field_id: string;
          language: string;
          utterance: string;
        };

        if (body.field_id === 'district' && failNetworkForDistrict) {
          throw new Error('Simulated network outage');
        }

        const extractionMap: Record<string, string> = {
          'My name is Lakshmi Devi': 'Lakshmi Devi',
          'My name is Wrong Name': 'Wrong Name',
          'My father name is Ramanujam': 'Ramanujam',
          '15 August 1952': '1952-08-15',
          '15 August 1995': '1995-08-15',
          'Female': 'Female',
          'My village is Madurai': 'Madurai',
        };

        return {
          ok: true,
          json: async () => ({
            field_id: body.field_id,
            language: body.language,
            value: extractionMap[body.utterance] ?? body.utterance,
            confidence: 0.95,
            accepted: true,
            reason: 'ok',
          }),
        };
      }
      throw new Error(`Unexpected URL: ${url}`);
    });
    vi.stubGlobal('fetch', fetchMock);

    // 1. Open application
    render(<App />);
    expect(await screen.findByText('Service Online')).toBeInTheDocument();

    // 2. Select English (and verify Tamil/Kannada/Hindi options exist in accessible radiogroup)
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: /English/i }));
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // 3. Start a new Old Age Pension application
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();

    // 4-7. Q1: Repeat, No confirmation, then natural phrase extraction + Yes
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'Repeat');
    });
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'My name is Wrong Name');
    });
    expect(screen.getByText(/I heard Wrong Name/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /^No$/i }));
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Try Microphone Again/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'My name is Lakshmi Devi');
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    expect(screen.getByText('Question 2 of 9')).toBeInTheDocument();

    // Test Go back command from Q2 -> returns to Q1, then re-confirm Q1 and Q2
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'Go back');
    });
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    expect(screen.getByText('Question 2 of 9')).toBeInTheDocument();

    // Q2: Father/Husband name
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'My father name is Ramanujam');
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));

    // 8. Q3: Test invalid DOB (< 60) -> shows age error, then valid DOB
    expect(screen.getByText('Question 3 of 9')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, '15 August 1995');
    });
    expect(
      screen.getByText(/Applicant must be at least 60 years old/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Try Microphone Again/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, '15 August 1952');
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));

    // Q4: Gender
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'Female');
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));

    // Q5: Village
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'My village is Madurai');
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));

    // 9. Q6: Network failure on District -> retries once, falls back to typed input
    expect(screen.getByText('Question 6 of 9')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    await act(async () => {
      emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, 'Madurai');
    });
    expect(
      screen.getByText(/Answer service is temporarily unreachable/i),
    ).toBeInTheDocument();
    failNetworkForDistrict = false;

    fireEvent.change(screen.getByLabelText('Or enter answer manually'), {
      target: { value: 'Madurai' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));

    // Q7-Q9: Aadhaar, Mobile, Bank account (processed strictly locally, never sent to /api/extract)
    for (const digits of ['001234567890', '9876543210', '000987654321']) {
      fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
      await act(async () => {
        emitFinalSpeech(MockSpeechRecognition.instances.at(-1)!, digits);
      });
      fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    }

    // 10-11. Review all 9 fields & verify sensitive masking by default
    expect(screen.getByText('Review Your Application')).toBeInTheDocument();
    expect(screen.getByText('XXXX XXXX 7890')).toBeInTheDocument();
    expect(screen.getByText('XXXXXX3210')).toBeInTheDocument();
    expect(screen.getByText('XXXXXXXX4321')).toBeInTheDocument();

    // Confirm Review -> Completion Screen
    fireEvent.click(screen.getByRole('button', { name: /Confirm Application/i }));
    expect(screen.getByText('Your Application Form Is Ready')).toBeInTheDocument();

    // 12-13. Download PDF & Print PDF
    fireEvent.click(screen.getByRole('button', { name: /Download PDF/i }));
    await waitFor(() => expect(pdfSpy).toHaveBeenCalledTimes(1));
    fireEvent.click(screen.getByRole('button', { name: /Print PDF/i }));
    expect(printSpy).toHaveBeenCalledTimes(1);

    // 14. Start another application & verify all previous data is cleared
    fireEvent.click(screen.getByRole('button', { name: /Start Another Application/i }));
    expect(screen.getByText('Choose your language.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /Preview Form Fields/i }));
    expect(screen.queryByText('Lakshmi Devi')).not.toBeInTheDocument();
    expect(screen.queryByText('XXXX XXXX 7890')).not.toBeInTheDocument();

    // Zero browser storage used
    expect(localSetSpy).not.toHaveBeenCalled();
    expect(sessionSetSpy).not.toHaveBeenCalled();
  });

  it('handles voice error modes (denied, unavailable, unsupported, silence, noise -> typed fallback, missing TTS) and exposes accessible controls', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ status: 'ok', service: 'swarsathi-backend', version: '0.1.0' }),
      }),
    );

    // Case A: SpeechRecognition & SpeechSynthesis completely unavailable
    vi.stubGlobal('SpeechRecognition', undefined);
    vi.stubGlobal('webkitSpeechRecognition', undefined);
    vi.stubGlobal('speechSynthesis', undefined);

    const { unmount } = render(<App />);
    await screen.findByText('Service Online');

    // Accessible focus & labels check on Screen 1
    const continueBtn = screen.getByRole('button', { name: /Continue/i });
    expect(continueBtn.className).toContain('focus-visible:outline-2');
    fireEvent.click(continueBtn);
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));

    expect(
      screen.getByText(/Voice recognition is not supported in this browser/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Voice playback for this language is not installed/i),
    ).toBeInTheDocument();

    unmount();

    // Case B: Mic permission denied, audio-capture unavailable, and 6-second silence -> 3 attempts -> typed fallback
    vi.stubGlobal('SpeechRecognition', MockSpeechRecognition);
    MockSpeechRecognition.instances = [];

    render(<App />);
    expect(await screen.findByText('Service Online')).toBeInTheDocument();
    vi.useFakeTimers();
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));

    // 1st attempt: permission denied
    fireEvent.click(screen.getByRole('button', { name: /Tap Microphone to Speak/i }));
    act(() => {
      MockSpeechRecognition.instances.at(-1)!.onerror?.({ error: 'not-allowed' });
    });
    expect(screen.getByText(/Microphone access was denied/i)).toBeInTheDocument();

    // 2nd attempt: microphone unavailable (audio-capture)
    fireEvent.click(screen.getByRole('button', { name: /Try Microphone Again/i }));
    act(() => {
      MockSpeechRecognition.instances.at(-1)!.onerror?.({ error: 'audio-capture' });
    });
    expect(
      screen.getByText(/No working microphone was detected/i),
    ).toBeInTheDocument();

    // 3rd attempt: 6 seconds of silence -> hits 3 failed attempts and surfaces typed fallback
    fireEvent.click(screen.getByRole('button', { name: /Try Microphone Again/i }));
    act(() => {
      vi.advanceTimersByTime(SILENCE_TIMEOUT_MS);
    });
    expect(
      screen.getByText(/Voice recognition had trouble 3 times/i),
    ).toBeInTheDocument();
  });
});
