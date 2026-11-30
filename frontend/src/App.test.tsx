import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { getPensionTemplate } from './engine/pensionTemplate';

describe('SwarSathi Civic Modern App', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/apply/pension');
    class MockSpeechRecognition {
      lang = 'en-IN';
      continuous = false;
      interimResults = true;
      maxAlternatives = 1;
      onstart: (() => void) | null = null;
      onspeechstart: (() => void) | null = null;
      onresult: ((event: unknown) => void) | null = null;
      onerror: ((event: unknown) => void) | null = null;
      onend: (() => void) | null = null;
      start = vi.fn(() => {
        this.onstart?.();
      });
      stop = vi.fn();
      abort = vi.fn();
    }

    vi.stubGlobal('SpeechRecognition', MockSpeechRecognition);
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          status: 'ok',
          service: 'swarsathi-backend',
          version: '0.1.0',
        }),
      }),
    );
  });

  afterEach(() => {
    window.history.replaceState({}, '', '/');
    vi.unstubAllGlobals();
  });

  it('renders SwarSathi branding, tagline, and backend online status', async () => {
    render(<App />);
    expect(await screen.findByText('Service Online')).toBeInTheDocument();
    expect(screen.getAllByText('SwarSathi').length).toBeGreaterThanOrEqual(1);
    expect(
      screen.getByText('Your Voice. Your Rights. Your Services.'),
    ).toBeInTheDocument();
  });

  it('supports switching between all four Indian languages on Screen 1', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    fireEvent.click(screen.getByRole('radio', { name: /Tamil/i }));
    expect(screen.getByText('உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: /Kannada/i }));
    expect(screen.getByText('ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: /Hindi/i }));
    expect(screen.getByText('अपनी भाषा चुनें')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('radio', { name: /English/i }));
    expect(screen.getByText('Choose your language.')).toBeInTheDocument();
  });

  it('validates pension.json and displays all 9 required fields on Review', async () => {
    const template = getPensionTemplate();
    expect(template.fields).toHaveLength(9);

    render(<App />);
    await screen.findByText('Service Online');

    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /Preview Form Fields/i }));

    const expectedFields = [
      'Full Name',
      'Father / Husband Name',
      'Date of Birth',
      'Gender',
      'Village',
      'District',
      'Aadhaar Number',
      'Mobile Number',
      'Bank Account Number',
    ];

    for (const label of expectedFields) {
      expect(screen.getAllByText(new RegExp(label)).length).toBeGreaterThanOrEqual(1);
    }
  });

  it('completes voice capture, review editing, and completion screen flow', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    // Screen 1 -> Screen 2 (Welcome)
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    expect(
      screen.getByRole('button', { name: /START SPEAKING/i }),
    ).toBeInTheDocument();

    // Screen 2 -> Screen 3 (Voice Conversation)
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));
    expect(screen.getByText('Question 1 of 9')).toBeInTheDocument();
    expect(
      screen.getByText('Please say your full name.'),
    ).toBeInTheDocument();

    // Toggle mic listening state and enter an answer
    fireEvent.click(
      screen.getByRole('button', { name: /Tap Microphone to Speak/i }),
    );
    expect(screen.getByText('Listening to your answer...')).toBeInTheDocument();

    fireEvent.change(
      screen.getByLabelText('Or enter answer manually'),
      { target: { value: 'Lakshmi Devi' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    expect(screen.getByText('Question 2 of 9')).toBeInTheDocument();

    // Fill remaining 8 valid fields so Review validation passes
    const remainingAnswers = [
      'Ramanujam',
      '1952-05-14',
      'Female',
      'Madurai',
      'Madurai',
      '001234567890',
      '9876543210',
      '000987654321',
    ];
    for (const answer of remainingAnswers) {
      fireEvent.change(
        screen.getByLabelText('Or enter answer manually'),
        { target: { value: answer } },
      );
      fireEvent.click(screen.getByRole('button', { name: /^Yes$/i }));
    }

    // Review screen displays confirmed answer and allows completion
    expect(screen.getByText('Review Your Application')).toBeInTheDocument();
    expect(screen.getByText('Lakshmi Devi')).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole('button', { name: /Confirm Application/i }),
    );

    // Screen 5 (Completion)
    expect(
      screen.getByText('Your Application Form Is Ready'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Download PDF/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Print/i })).toBeInTheDocument();

    // Start another application resets to Screen 1
    fireEvent.click(
      screen.getByRole('button', { name: /Start Another Application/i }),
    );
    expect(screen.getByText('Choose your language.')).toBeInTheDocument();
  });
});
