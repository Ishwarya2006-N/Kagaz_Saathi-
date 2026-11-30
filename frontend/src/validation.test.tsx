import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { ReviewScreen } from './components/screens/ReviewScreen';
import { LanguageProvider } from './context/LanguageContext';
import { getPensionTemplate } from './engine/pensionTemplate';
import {
  conversationReducer,
  createInitialConversationState,
} from './engine/stateMachine';
import {
  maskSensitiveValue,
  validateAllPensionFields,
  validateFieldValue,
} from './engine/validation';
import { TRANSLATIONS } from './locales/translations';
import type { SupportedLanguageCode } from './types/language';

describe('SwarSathi Phase 6 Validation, Error Recovery & Citizen Safety', () => {
  const template = getPensionTemplate();
  const fields = [...template.fields].sort((a, b) => a.order - b.order);
  const byId = (id: string) => fields.find((f) => f.id === id)!;

  beforeEach(() => {
    window.history.replaceState({}, '', '/apply/pension');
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

  it('validates calendar dates strictly and enforces minimum age of 60', () => {
    const dobField = byId('date_of_birth');
    const refDate = new Date(2026, 10, 27); // 2026-11-27

    expect(
      validateFieldValue(dobField, '1966-11-27', { referenceDate: refDate }),
    ).toEqual({
      valid: true,
      normalizedValue: '1966-11-27',
      errorCode: null,
    });

    // 59 years old (birthday tomorrow) -> underage
    const underage = validateFieldValue(dobField, '1966-11-28', {
      referenceDate: refDate,
    });
    expect(underage.valid).toBe(false);
    expect(underage.errorCode).toBe('underage');

    // Invalid calendar dates (Feb 30, non-leap Feb 29, month 13, gibberish)
    for (const badDate of ['1955-02-30', '2025-02-29', '1950-13-01', 'invalid']) {
      const res = validateFieldValue(dobField, badDate, {
        referenceDate: refDate,
      });
      expect(res.valid).toBe(false);
      expect(res.errorCode).toBe('invalid-date');
    }
  });

  it('validates Aadhaar, mobile numbers, configurable bank lengths, and preserves leading zeros', () => {
    const aadhaar = byId('aadhaar_number');
    const mobile = byId('mobile_number');
    const bank = byId('bank_account_number');

    // Preserves leading zeros
    const validAadhaar = validateFieldValue(aadhaar, '001234567890');
    expect(validAadhaar.valid).toBe(true);
    expect(validAadhaar.normalizedValue).toBe('001234567890');

    // Invalid Aadhaar lengths/chars (not truncated)
    expect(validateFieldValue(aadhaar, '12345678901').errorCode).toBe(
      'invalid-aadhaar',
    );
    expect(validateFieldValue(aadhaar, '1234567890123').errorCode).toBe(
      'invalid-aadhaar',
    );
    expect(validateFieldValue(aadhaar, '12345678901a').errorCode).toBe(
      'invalid-aadhaar',
    );

    // Valid & invalid mobile numbers (10 digits starting 6-9)
    expect(validateFieldValue(mobile, '9876543210').valid).toBe(true);
    expect(validateFieldValue(mobile, '5876543210').errorCode).toBe(
      'invalid-mobile',
    );
    expect(validateFieldValue(mobile, '0987654321').errorCode).toBe(
      'invalid-mobile',
    );
    expect(validateFieldValue(mobile, '987654321').errorCode).toBe(
      'invalid-mobile',
    );

    // Configurable bank account length rule & leading zero preservation
    expect(
      validateFieldValue(bank, '000123456', {
        bankAccountRule: { minLength: 9, maxLength: 18 },
      }),
    ).toEqual({
      valid: true,
      normalizedValue: '000123456',
      errorCode: null,
    });

    expect(
      validateFieldValue(bank, '000123456', {
        bankAccountRule: { minLength: 11, maxLength: 16 },
      }),
    ).toEqual({
      valid: false,
      normalizedValue: '000123456',
      errorCode: 'invalid-bank-account',
    });
  });

  it('rejects empty/meaningless text fields and unsupported gender values', () => {
    const fullName = byId('full_name');
    const village = byId('village');
    const gender = byId('gender');

    expect(validateFieldValue(fullName, '').errorCode).toBe('required');
    expect(validateFieldValue(fullName, '   ').errorCode).toBe('required');

    for (const badName of ['a', '12345', 'aaaa', 'N/A', 'test', '---']) {
      const res = validateFieldValue(fullName, badName);
      expect(res.valid).toBe(false);
      expect(res.errorCode).toBe('meaningless-text');
    }

    expect(validateFieldValue(village, 'na').errorCode).toBe('meaningless-text');
    expect(validateFieldValue(village, 'Madurai').valid).toBe(true);

    expect(validateFieldValue(gender, 'blue').errorCode).toBe('invalid-gender');
    expect(validateFieldValue(gender, 'Female').valid).toBe(true);
    expect(validateFieldValue(gender, 'பெண்').valid).toBe(true);
    expect(validateFieldValue(gender, 'ಮಹಿಳೆ').valid).toBe(true);
    expect(validateFieldValue(gender, 'महिला').valid).toBe(true);
  });

  it('provides localized validation messages in Tamil, Kannada, Hindi, and English', () => {
    const langs: SupportedLanguageCode[] = ['ta-IN', 'kn-IN', 'hi-IN', 'en-IN'];
    const keys = [
      'required',
      'meaningless-text',
      'invalid-date',
      'underage',
      'invalid-gender',
      'invalid-aadhaar',
      'invalid-mobile',
      'invalid-bank-account',
    ] as const;

    for (const lang of langs) {
      for (const key of keys) {
        expect(TRANSLATIONS[lang].validationErrors[key].trim().length).toBeGreaterThan(
          5,
        );
      }
    }
  });

  it('masks sensitive numbers by default in ReviewScreen and supports Show/Hide toggle', () => {
    expect(maskSensitiveValue('aadhaar_number', '001234567890')).toBe(
      'XXXX XXXX 7890',
    );
    expect(maskSensitiveValue('mobile_number', '9876543210')).toBe(
      'XXXXXX3210',
    );
    expect(maskSensitiveValue('bank_account_number', '000987654321')).toBe(
      'XXXXXXXX4321',
    );

    const completeValues = {
      full_name: 'Lakshmi Devi',
      father_or_husband_name: 'Ramanujam',
      date_of_birth: '1952-05-14',
      gender: 'Female',
      village: 'Madurai',
      district: 'Madurai',
      aadhaar_number: '001234567890',
      mobile_number: '9876543210',
      bank_account_number: '000987654321',
    };

    render(
      <LanguageProvider initialLanguage="en-IN">
        <ReviewScreen
          template={template}
          values={completeValues}
          onEditField={vi.fn()}
          onConfirmApplication={vi.fn()}
        />
      </LanguageProvider>,
    );

    // Masked by default
    expect(screen.getByText('XXXX XXXX 7890')).toBeInTheDocument();
    expect(screen.getByText('XXXXXX3210')).toBeInTheDocument();
    expect(screen.getByText('XXXXXXXX4321')).toBeInTheDocument();
    expect(screen.queryByText('0012 3456 7890')).not.toBeInTheDocument();

    // User can explicitly reveal Aadhaar and hide it again
    fireEvent.click(
      screen.getByRole('button', { name: /Show Aadhaar Number/i }),
    );
    expect(screen.getByText('0012 3456 7890')).toBeInTheDocument();
  });

  it('blocks final review completion when any field is invalid or missing and identifies exact fields', () => {
    const partialValues = {
      full_name: 'Lakshmi Devi',
      father_or_husband_name: 'Ramanujam',
      date_of_birth: '1990-01-01', // underage
      gender: 'Female',
      village: 'Madurai',
      district: 'Madurai',
      aadhaar_number: '12345', // invalid
      mobile_number: '9876543210',
      // bank_account_number missing
    };

    const validation = validateAllPensionFields(fields, partialValues, {
      referenceDate: new Date(2026, 10, 27),
    });
    expect(validation.isValid).toBe(false);
    expect(validation.invalidFields.map((x) => x.field.id)).toEqual([
      'date_of_birth',
      'aadhaar_number',
      'bank_account_number',
    ]);

    // State machine rejects COMPLETE_APPLICATION when invalid
    let state = createInitialConversationState(fields, 'summary');
    state = { ...state, confirmedAnswers: partialValues };
    const afterComplete = conversationReducer(state, {
      type: 'COMPLETE_APPLICATION',
    });
    expect(afterComplete.status).toBe('summary');
    expect(afterComplete.lastInvalidTransition?.eventType).toBe(
      'COMPLETE_APPLICATION',
    );

    render(
      <LanguageProvider initialLanguage="en-IN">
        <ReviewScreen
          template={template}
          values={partialValues}
          validation={validation}
          onEditField={vi.fn()}
          onConfirmApplication={vi.fn()}
        />
      </LanguageProvider>,
    );

    expect(
      screen.getByText(/Some details need your attention before continuing/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Confirm Application/i }),
    ).toBeDisabled();
  });

  it('explains validation problems in selected language, preserves earlier answers, allows correcting an earlier field, and clears data on cancel', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    // Select Tamil language
    fireEvent.click(screen.getByRole('radio', { name: /தமிழ்/i }));
    fireEvent.click(screen.getByRole('button', { name: /தொடரவும்/i }));
    fireEvent.click(screen.getByRole('button', { name: /பேசத் தொடங்குங்கள்/i }));

    // Q1 valid
    fireEvent.change(
      screen.getByLabelText('அல்லது தட்டச்சு செய்யவும்'),
      { target: { value: 'லட்சுமி' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /^ஆம்$/i }));
    expect(screen.getByText('கேள்வி 2 / 9')).toBeInTheDocument();

    // Q2 valid
    fireEvent.change(
      screen.getByLabelText('அல்லது தட்டச்சு செய்யவும்'),
      { target: { value: 'ராமானுஜம்' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /^ஆம்$/i }));
    expect(screen.getByText('கேள்வி 3 / 9')).toBeInTheDocument();

    // Q3 underage DOB -> shows Tamil validation error and stays on Q3
    fireEvent.change(
      screen.getByLabelText('அல்லது தட்டச்சு செய்யவும்'),
      { target: { value: '1990-01-01' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /^ஆம்$/i }));
    expect(screen.getByText('கேள்வி 3 / 9')).toBeInTheDocument();
    expect(
      screen.getByText(TRANSLATIONS['ta-IN'].validationErrors.underage),
    ).toBeInTheDocument();

    // Go to review -> previously confirmed Q1 & Q2 are preserved; click Change on Q1
    fireEvent.click(screen.getByRole('button', { name: /சரிபார்ப்புக்குச் செல்/i }));
    expect(screen.getByText('லட்சுமி')).toBeInTheDocument();
    expect(screen.getByText('ராமானுஜம்')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /மாற்று முழுப் பெயர்/i }));
    fireEvent.change(
      screen.getByLabelText('அல்லது தட்டச்சு செய்யவும்'),
      { target: { value: 'சரஸ்வதி' } },
    );
    fireEvent.click(screen.getByRole('button', { name: /^ஆம்$/i }));
    expect(screen.getByText('சரஸ்வதி')).toBeInTheDocument();

    // Cancel & Clear wipes all confirmed answers and returns to language screen
    fireEvent.click(screen.getByRole('button', { name: /ரத்து செய் & அழி/i }));
    expect(screen.getByText('உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /தொடரவும்/i }));
    fireEvent.click(screen.getByRole('button', { name: /விவரங்களைப் பார்க்க/i }));
    expect(screen.queryByText('சரஸ்வதி')).not.toBeInTheDocument();
  });
});
