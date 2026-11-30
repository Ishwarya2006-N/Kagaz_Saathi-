import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { getPensionTemplate } from './engine/pensionTemplate';
import {
  conversationReducer,
  createInitialConversationState,
} from './engine/stateMachine';
import { HELPER_MODE_TRANSLATIONS } from './locales/helperModeTranslations';
import { SUPPORTED_LANGUAGES } from './types/language';

describe('Phase 13: Family & Helper Mode', () => {
  afterEach(() => {
    window.history.pushState({}, '', '/');
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('localizes Family & Helper Mode strings and simple field explanations across Tamil, Kannada, Hindi, and English', () => {
    for (const lang of SUPPORTED_LANGUAGES) {
      const ht = HELPER_MODE_TRANSLATIONS[lang.code];
      expect(ht.modeHeading.trim().length).toBeGreaterThan(3);
      expect(ht.citizenMode.label.trim().length).toBeGreaterThan(2);
      expect(ht.helperMode.label.trim().length).toBeGreaterThan(2);
      expect(ht.enteredByBadge.citizen.trim().length).toBeGreaterThan(2);
      expect(ht.enteredByBadge.helper.trim().length).toBeGreaterThan(2);
      expect(ht.citizenSafety.checkboxLabel.trim().length).toBeGreaterThan(10);
      expect(ht.citizenSafety.handoverToCitizenCta.trim().length).toBeGreaterThan(5);
      expect(ht.fieldExplanations.aadhaar_number.trim().length).toBeGreaterThan(10);
    }
  });

  it('blocks helper-only final approval at the state machine level and preserves answers across mode switches', () => {
    const template = getPensionTemplate();
    let state = createInitialConversationState(template.fields, 'asking', 'helper');

    const sampleAnswers: Record<string, string> = {
      full_name: 'Lakshmi Devi',
      father_or_husband_name: 'Ramanathan',
      date_of_birth: '1958-04-12',
      gender: 'Female',
      village: 'Thanjavur',
      district: 'Thanjavur',
      aadhaar_number: '123456789012',
      mobile_number: '9876543210',
      bank_account_number: '001234567890',
    };

    for (let i = 0; i < state.fields.length; i += 1) {
      const f = state.fields[i];
      // Switch to citizen mode specifically on field 6 (Aadhaar) so citizen enters Aadhaar directly
      if (f.id === 'aadhaar_number') {
        state = conversationReducer(state, {
          type: 'SET_INTERACTION_MODE',
          mode: 'citizen',
        });
        expect(state.confirmedAnswers.full_name).toBe('Lakshmi Devi');
      } else if (f.id === 'mobile_number') {
        state = conversationReducer(state, {
          type: 'SET_INTERACTION_MODE',
          mode: 'helper',
        });
      }

      state = conversationReducer(state, {
        type: 'SUBMIT_TYPED_ANSWER',
        fieldId: f.id,
        value: sampleAnswers[f.id],
        readbackValue: sampleAnswers[f.id],
      });
      state = conversationReducer(state, { type: 'CONFIRM_YES' });
    }

    expect(state.status).toBe('summary');
    expect(state.answerAttribution.full_name).toBe('helper');
    expect(state.answerAttribution.aadhaar_number).toBe('citizen');
    expect(state.answerAttribution.mobile_number).toBe('helper');

    // Attempt 1: Helper tries to approve directly -> blocked
    const blockedInHelperMode = conversationReducer(state, {
      type: 'COMPLETE_APPLICATION',
    });
    expect(blockedInHelperMode.status).toBe('summary');
    expect(blockedInHelperMode.lastInvalidTransition?.eventType).toBe(
      'COMPLETE_APPLICATION',
    );

    // Hand over to citizen without checking explicit checkbox -> still blocked
    state = conversationReducer(state, {
      type: 'SET_INTERACTION_MODE',
      mode: 'citizen',
    });
    const blockedWithoutCheckbox = conversationReducer(state, {
      type: 'COMPLETE_APPLICATION',
    });
    expect(blockedWithoutCheckbox.status).toBe('summary');

    // Explicit citizen final confirmation checked while in Citizen Mode -> allowed
    state = conversationReducer(state, {
      type: 'SET_CITIZEN_FINAL_CONFIRMATION',
      confirmed: true,
    });
    const completed = conversationReducer(state, {
      type: 'COMPLETE_APPLICATION',
    });
    expect(completed.status).toBe('completed');

    // Reset session wipes attribution, answers, confirmation, and returns to Citizen default
    const reset = conversationReducer(completed, { type: 'RESET_SESSION' });
    expect(reset.interactionMode).toBe('citizen');
    expect(reset.answerAttribution).toEqual({});
    expect(reset.citizenFinalConfirmed).toBe(false);
    expect(reset.confirmedAnswers).toEqual({});
  });

  it('completes Widow Pension in Helper Mode, supports Explain Simply, mode switching, citizen correction, mandatory final confirmation, and masked read-aloud', () => {
    const speakMock = vi.fn();
    Object.defineProperty(window, 'speechSynthesis', {
      configurable: true,
      value: {
        speak: speakMock,
        cancel: vi.fn(),
        getVoices: () => [],
      },
    });
    (globalThis as Record<string, unknown>).SpeechSynthesisUtterance = function MockUtterance(
      this: { text: string },
      text: string,
    ) {
      this.text = text;
    };

    window.history.pushState({}, '', '/apply');
    render(<App />);

    // Choose Family & Helper Mode on Applications Centre (no account or login)
    const helperRadio = screen.getByRole('radio', {
      name: /Family & Helper Mode/i,
    });
    fireEvent.click(helperRadio);
    expect(helperRadio).toHaveAttribute('aria-checked', 'true');

    // Start Widow Pension draft
    const startButtons = screen.getAllByRole('button', {
      name: /Start Voice Draft/i,
    });
    fireEvent.click(startButtons[1]);

    // Language -> Continue -> Welcome
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    expect(
      screen.getByRole('radio', { name: /Family & Helper Mode/i }),
    ).toHaveAttribute('aria-checked', 'true');

    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));

    // Helper Mode banner and Explain Simply toggle visible
    expect(
      screen.getByText(/Family & Helper Mode · Assisting Citizen/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Answer will be marked: Entered by Helper/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Explain Simply/i }));
    expect(
      screen.getByText(/Aadhaar card or bank passbook/i),
    ).toBeInTheDocument();

    const widowAnswers = [
      'Meenakshi Sundaram',
      'Late Sundaram Pillai',
      '1988-03-14',
      'Lalgudi',
      'Tiruchirappalli',
      'Yes, available',
      '234567890123',
      '9876543210',
      '000456789012',
    ];

    widowAnswers.forEach((ans, idx) => {
      // Switch briefly to Citizen Mode on Q7 (Aadhaar), then back to Helper Mode
      if (idx === 6) {
        fireEvent.click(
          screen.getByRole('button', { name: /Switch to Citizen Mode/i }),
        );
        expect(
          screen.getByText(/Answer will be marked: Entered by Citizen/i),
        ).toBeInTheDocument();
      } else if (idx === 7) {
        fireEvent.click(
          screen.getByRole('button', { name: /Switch to Helper Mode/i }),
        );
      }

      const input = screen.getByLabelText(/Or enter answer manually/i);
      fireEvent.change(input, { target: { value: ans } });
      fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    });

    // Now on Review Screen in Helper Mode: final approval MUST be blocked
    expect(
      screen.getByRole('heading', { name: /Review Your Application/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Citizen Review Required Before Final PDF/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Entered by Helper').length).toBe(8);
    expect(screen.getAllByText('Entered by Citizen').length).toBe(1);

    const confirmBtn = screen.getByRole('button', {
      name: /Confirm Application/i,
    });
    expect(confirmBtn).toBeDisabled();

    // Hand over to citizen for final review
    fireEvent.click(
      screen.getByRole('button', {
        name: /Hand Over to Citizen for Final Review/i,
      }),
    );

    // Still disabled until explicit citizen checkbox is checked
    expect(confirmBtn).toBeDisabled();

    // Citizen reads answers aloud and ensures raw sensitive IDs are masked in speech
    fireEvent.click(
      screen.getByRole('button', { name: /Read Answers Aloud/i }),
    );
    expect(speakMock).toHaveBeenCalled();
    const lastSpokenText = String(speakMock.mock.calls.at(-1)?.[0]?.text ?? '');
    expect(lastSpokenText).toContain('XXXX XXXX 0123');
    expect(lastSpokenText).not.toContain('234567890123');
    expect(lastSpokenText).not.toContain('000456789012');

    // Citizen corrects line 1 ("Change Applicant Full Name")
    fireEvent.click(
      screen.getByRole('button', { name: /Change Applicant Full Name/i }),
    );
    const editInput = screen.getByLabelText(/Or enter answer manually/i);
    fireEvent.change(editInput, { target: { value: 'Meenakshi S.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));

    // Now Applicant Full Name shows Citizen attribution (7 helper, 2 citizen)
    expect(screen.getAllByText('Entered by Citizen').length).toBe(2);
    expect(screen.getAllByText('Entered by Helper').length).toBe(7);

    // Check explicit Citizen Final Confirmation checkbox -> Confirm Application enabled
    const citizenCheckbox = screen.getByRole('checkbox');
    fireEvent.click(citizenCheckbox);
    const updatedConfirmBtn = screen.getByRole('button', {
      name: /Confirm Application/i,
    });
    expect(updatedConfirmBtn).not.toBeDisabled();

    fireEvent.click(updatedConfirmBtn);
    expect(
      screen.getByText(/Your Application Form Is Ready/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Citizen review and explicit final confirmation completed/i),
    ).toBeInTheDocument();

    // Cancel & Clear wipes session
    fireEvent.click(screen.getByRole('button', { name: /Cancel & Clear/i }));
    expect(screen.getByText(/Choose your language/i)).toBeInTheDocument();
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });

  it('supports pure Citizen Mode end-to-end on Old Age Pension without helper attribution clutter', () => {
    window.history.pushState({}, '', '/apply/pension');
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    expect(
      screen.getByRole('radio', { name: /Citizen Mode/i }),
    ).toHaveAttribute('aria-checked', 'true');
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));

    expect(
      screen.getByText(/Citizen Mode · Independent/i),
    ).toBeInTheDocument();

    const answers = [
      'Lakshmi Narayanan',
      'Narayanan',
      '1955-06-15',
      'Female',
      'Vellore',
      'Vellore',
      '123456789012',
      '9876543210',
      '000123456789',
    ];

    for (const ans of answers) {
      fireEvent.change(screen.getByLabelText(/Or enter answer manually/i), {
        target: { value: ans },
      });
      fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    }

    expect(screen.queryByText('Entered by Helper')).not.toBeInTheDocument();
    const confirmBtn = screen.getByRole('button', {
      name: /Confirm Application/i,
    });
    expect(confirmBtn).not.toBeDisabled();
    fireEvent.click(confirmBtn);
    expect(
      screen.getByText(/Your Application Form Is Ready/i),
    ).toBeInTheDocument();
  });
});
