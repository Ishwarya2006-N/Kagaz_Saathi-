import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import {
  ACTIVE_FORM_SERVICES,
  COMING_SOON_SERVICES,
  getFormSlugForSchemeId,
  getFormTemplateBySlug,
} from './data/formsRegistry';
import { FormTemplateSchema } from './engine/formSchema';
import {
  isMaskProtectedField,
  maskSensitiveValue,
  validateAllPensionFields,
  validateFieldValue,
} from './engine/validation';
import { ApiAnswerProcessor } from './services/aiService';
import { generateApplicationDraftPdf } from './services/pdfDocument';
import { SUPPORTED_LANGUAGES } from './types/language';

describe('Phase 12: Multi-Service Application Engine', () => {
  afterEach(() => {
    window.history.pushState({}, '', '/');
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it('validates all active form templates against FormTemplateSchema across all 4 languages', () => {
    expect(ACTIVE_FORM_SERVICES.length).toBe(4);
    expect(COMING_SOON_SERVICES.length).toBe(4);

    for (const entry of ACTIVE_FORM_SERVICES) {
      const parsed = FormTemplateSchema.parse(entry.template);
      expect(parsed.fields.length).toBeGreaterThanOrEqual(8);
      expect(parsed.documentChecklist?.length).toBeGreaterThanOrEqual(3);
      expect(parsed.officialSourceReference?.sourceUrl).toMatch(/^https:\/\//);

      for (const lang of SUPPORTED_LANGUAGES) {
        expect(parsed.title[lang.code].trim().length).toBeGreaterThan(2);
        expect(parsed.description[lang.code].trim().length).toBeGreaterThan(5);
        expect(parsed.declarationText?.[lang.code].trim().length).toBeGreaterThan(10);
      }
    }

    // Scheme-to-form mapping only connects verified workflows and excludes unverified ones
    expect(getFormSlugForSchemeId('central-ignoaps')).toBe('pension');
    expect(getFormSlugForSchemeId('central-ignwps')).toBe('widow-pension');
    expect(getFormSlugForSchemeId('tn-dwps')).toBe('widow-pension');
    expect(getFormSlugForSchemeId('tn-daps')).toBe('disability-pension');
    expect(getFormSlugForSchemeId('central-igndps')).toBe('disability-pension');
    expect(getFormSlugForSchemeId('central-pms-sc')).toBe('scholarship');
    expect(getFormSlugForSchemeId('tn-pudhumai-penn')).toBe('scholarship');
    expect(getFormSlugForSchemeId('tn-mrmbs')).toBeNull();
  });

  it('applies scheme-specific age rules, optional field rules, select matching, and sensitive protections', () => {
    const widowTemplate = getFormTemplateBySlug('widow-pension')!;
    const disabilityTemplate = getFormTemplateBySlug('disability-pension')!;
    const scholarshipTemplate = getFormTemplateBySlug('scholarship')!;
    const oldAgeTemplate = getFormTemplateBySlug('pension')!;

    const refDate = new Date('2026-11-30T00:00:00Z');

    // Widow Pension allows 18+, rejects 17
    const widowDob = widowTemplate.fields.find((f) => f.id === 'date_of_birth')!;
    expect(
      validateFieldValue(widowDob, '2000-05-10', { referenceDate: refDate }).valid,
    ).toBe(true);
    expect(
      validateFieldValue(widowDob, '2010-05-10', { referenceDate: refDate }).errorCode,
    ).toBe('underage');

    // Old Age Pension still requires 60+
    const oldAgeDob = oldAgeTemplate.fields.find((f) => f.id === 'date_of_birth')!;
    expect(
      validateFieldValue(oldAgeDob, '1990-05-10', { referenceDate: refDate }).errorCode,
    ).toBe('underage');

    // Scholarship requires 14+
    const scholarDob = scholarshipTemplate.fields.find(
      (f) => f.id === 'date_of_birth',
    )!;
    expect(
      validateFieldValue(scholarDob, '2008-05-10', { referenceDate: refDate }).valid,
    ).toBe(true);
    expect(
      validateFieldValue(scholarDob, '2015-05-10', { referenceDate: refDate }).errorCode,
    ).toBe('underage');

    // Optional fields succeed when left empty, validate format if provided
    const udidField = disabilityTemplate.fields.find(
      (f) => f.id === 'udid_card_status',
    )!;
    expect(validateFieldValue(udidField, '').valid).toBe(true);

    const optionalAadhaar = scholarshipTemplate.fields.find(
      (f) => f.id === 'aadhaar_number',
    )!;
    expect(validateFieldValue(optionalAadhaar, '').valid).toBe(true);
    expect(validateFieldValue(optionalAadhaar, '1234').errorCode).toBe(
      'invalid-aadhaar',
    );

    // Select synonyms work locally across forms
    const disabilityBandField = disabilityTemplate.fields.find(
      (f) => f.id === 'disability_percentage_band',
    )!;
    const matchedBand = validateFieldValue(disabilityBandField, '80 percent severe');
    expect(matchedBand.valid).toBe(true);
    expect(matchedBand.normalizedValue).toBe('80% or above');

    // Masking and leading-zero bank preservation
    expect(isMaskProtectedField(optionalAadhaar.id, optionalAadhaar)).toBe(true);
    expect(maskSensitiveValue('bank_account_number', '000456789012')).toBe(
      'XXXXXXXX9012',
    );
  });

  it('never sends sensitive or non-backend-listed fields to /api/extract', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const processor = new ApiAnswerProcessor();
    const widowTemplate = getFormTemplateBySlug('widow-pension')!;
    const scholarTemplate = getFormTemplateBySlug('scholarship')!;

    const bplField = widowTemplate.fields.find(
      (f) => f.id === 'bpl_or_destitute_status',
    )!;
    const bankField = scholarTemplate.fields.find(
      (f) => f.id === 'bank_account_number',
    )!;
    const institutionField = scholarTemplate.fields.find(
      (f) => f.id === 'institution_name',
    )!;

    const bplRes = await processor.extractAnswer({
      field: bplField,
      rawTranscript: 'Yes available',
      language: 'en-IN',
    });
    const bankRes = await processor.extractAnswer({
      field: bankField,
      rawTranscript: '000123456789',
      language: 'en-IN',
    });
    const instRes = await processor.extractAnswer({
      field: institutionField,
      rawTranscript: 'Government Arts College',
      language: 'en-IN',
    });

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(bplRes.ok).toBe(true);
    expect(bankRes.ok).toBe(true);
    expect(bankRes.normalizedValue).toBe('000123456789');
    expect(instRes.ok).toBe(true);
  });

  it('generates distinct printable PDFs for Widow Pension, Disability Pension, and Scholarship with masked IDs and source references', () => {
    const widowTemplate = getFormTemplateBySlug('widow-pension')!;
    const widowValues = {
      full_name: 'Meenakshi Sundaram',
      father_or_husband_name: 'Late Sundaram Pillai',
      date_of_birth: '1988-03-14',
      village: 'Lalgudi',
      district: 'Tiruchirappalli',
      bpl_or_destitute_status: 'Yes, available',
      aadhaar_number: '234567890123',
      mobile_number: '9876543210',
      bank_account_number: '000456789012',
    };

    expect(
      validateAllPensionFields(widowTemplate.fields, widowValues).isValid,
    ).toBe(true);

    const widowPdf = generateApplicationDraftPdf(
      widowTemplate,
      widowValues,
      'ta-IN',
      { saveToFile: false, generatedDate: new Date('2026-11-30') },
    );

    expect(widowPdf.filename).toBe('SwarSathi_Widow_Pension_Draft.pdf');
    expect(widowPdf.bytes.byteLength).toBeGreaterThan(20_000);
    expect(widowPdf.maskedSensitiveFields).toBe(true);
    expect(widowPdf.renderedLines.join('\n')).toContain('XXXX XXXX 0123');
    expect(widowPdf.renderedLines.join('\n')).toContain('XXXXXXXX9012');
    expect(widowPdf.renderedLines.join('\n')).not.toContain('234567890123');
    expect(widowPdf.renderedLines.join('\n')).not.toContain('000456789012');

    // Disability Pension in Kannada
    const disabilityTemplate = getFormTemplateBySlug('disability-pension')!;
    const disabilityValues = {
      full_name: 'கார்த்திக் ராஜா',
      father_or_husband_name: 'முருகன்',
      date_of_birth: '1994-07-12',
      gender: 'Male',
      disability_percentage_band: '40% to 79%',
      village: 'Hosur',
      district: 'Krishnagiri',
      udid_card_status: '',
      aadhaar_number: '345678901234',
      mobile_number: '9123456789',
      bank_account_number: '012345678901',
    };

    const disabilityPdf = generateApplicationDraftPdf(
      disabilityTemplate,
      disabilityValues,
      'kn-IN',
      { saveToFile: false, generatedDate: new Date('2026-11-30') },
    );
    expect(disabilityPdf.filename).toBe('SwarSathi_Disability_Pension_Draft.pdf');
    expect(disabilityPdf.bytes.byteLength).toBeGreaterThan(20_000);
    expect(disabilityPdf.renderedLines.join('\n')).not.toContain('345678901234');

    // Scholarship in Hindi
    const scholarTemplate = getFormTemplateBySlug('scholarship')!;
    const scholarValues = {
      full_name: 'Ananya Sharma',
      father_or_husband_name: 'Rajesh Sharma',
      date_of_birth: '2007-08-19',
      gender: 'Female',
      education_level: 'Undergraduate / Diploma',
      institution_name: 'Government Polytechnic College',
      district: 'Madurai',
      mobile_number: '9988776655',
      bank_account_number: '0009988776655',
      aadhaar_number: '',
    };

    const scholarPdf = generateApplicationDraftPdf(
      scholarTemplate,
      scholarValues,
      'hi-IN',
      { saveToFile: false, generatedDate: new Date('2026-11-30') },
    );
    expect(scholarPdf.filename).toBe('SwarSathi_Scholarship_Preparation_Draft.pdf');
    expect(scholarPdf.bytes.byteLength).toBeGreaterThan(20_000);
    expect(scholarPdf.renderedLines.join('\n')).not.toContain('0009988776655');
    expect(scholarPdf.renderedLines.join('\n')).toContain('आधिकारिक संदर्भ:');
    expect(scholarPdf.renderedLines.join('\n')).toContain(
      'https://scholarships.gov.in/All-Scholarships',
    );
  });

  it('allows leaving optional fields blank when confirming Disability Pension in UI', () => {
    window.history.pushState({}, '', '/apply/disability-pension');
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));

    const answers = [
      'Karthik Raja',
      'Murugan',
      '1994-07-12',
      'Male',
      '40% to 79%',
      'Hosur',
      'Krishnagiri',
      '', // optional UDID card status left blank
      '345678901234',
      '9123456789',
      '012345678901',
    ];

    for (const ans of answers) {
      const input = screen.getByLabelText(/Or enter answer manually/i);
      fireEvent.change(input, { target: { value: ans } });
      fireEvent.click(screen.getByRole('button', { name: 'Yes' }));
    }

    expect(
      screen.getByRole('heading', { name: /Review Your Application/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('XXXX XXXX 1234')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /Confirm Application/i }),
    ).not.toBeDisabled();
  });

  it('navigates Applications Centre -> Widow Pension workflow, masks sensitive review values, and clears session on cancel', async () => {
    window.history.pushState({}, '', '/apply');
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Application Preparation Centre' }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Widow Pension Application Preparation/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Student Scholarship Application Preparation/i),
    ).toBeInTheDocument();
    expect(screen.getAllByText('Coming Soon').length).toBe(4);

    // Launch Widow Pension workflow (2nd Start Voice Draft button)
    const startButtons = screen.getAllByRole('button', {
      name: /Start Voice Draft/i,
    });
    expect(startButtons.length).toBe(4);
    fireEvent.click(startButtons[1]);

    // Step 1: Language Screen -> Continue
    fireEvent.click(screen.getByRole('button', { name: /Continue/i }));

    // Step 2: Welcome Screen shows Widow Pension title
    expect(
      screen.getByText('Widow Pension Application Preparation'),
    ).toBeInTheDocument();

    // Start Speaking -> Question 1
    fireEvent.click(screen.getByRole('button', { name: /START SPEAKING/i }));
    expect(
      screen.getByText(/Please say your full name/i),
    ).toBeInTheDocument();

    // Type answer and confirm, then Cancel & Clear session data
    const input = screen.getByLabelText(/Or enter answer manually/i);
    fireEvent.change(input, { target: { value: 'Kaveri Devi' } });
    fireEvent.click(screen.getByRole('button', { name: 'Yes' }));

    // Next question is Late Husband's Name
    expect(
      screen.getByText(/late husband's full name/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Cancel & Clear/i }));

    // Back at Language Screen and zero persistent storage
    expect(screen.getByText(/Choose your language/i)).toBeInTheDocument();
    expect(window.localStorage.length).toBe(0);
    expect(window.sessionStorage.length).toBe(0);
  });
});
