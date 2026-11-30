import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import { ALL_SCHEMES_CATALOG } from './data/schemesRepository';
import {
  evaluateEligibility,
  evaluateSingleScheme,
} from './engine/eligibilityMatcher';
import {
  getVisibleQuestions,
  parseEligibilityVoiceAnswer,
} from './engine/eligibilityQuestions';
import { ELIGIBILITY_ASSISTANT_TRANSLATIONS } from './locales/eligibilityAssistantTranslations';
import type { EligibilityAnswers } from './types/eligibility';
import type { SchemeRecord } from './types/scheme';

describe('SwarSathi 2.0 Phase 11 Smart Eligibility Assistant', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/eligibility');
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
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
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('evaluates age bands accurately including universal 70+ AB PM-JAY cover and age-capped widow pension', () => {
    // 70+ high-income citizen: AB PM-JAY matches universally; Old Age Pension does not match BPL requirement
    const senior70: EligibilityAnswers = {
      serviceNeed: 'all',
      state: 'TN',
      district: 'Madurai',
      ageBand: '70_to_79',
      gender: 'male',
      isStudent: 'no',
      employmentStatus: 'unemployed',
      incomeBand: 'above_800000',
      beneficiaryTrait: 'none',
    };
    const res70 = evaluateEligibility(senior70);
    expect(
      res70.potentialMatches.some((m) => m.scheme.id === 'central-ab-pmjay'),
    ).toBe(true);
    expect(
      res70.criteriaNotMatched.some((m) => m.scheme.id === 'central-ignoaps'),
    ).toBe(true);
    expect(
      res70.criteriaNotMatched.some((m) => m.scheme.id === 'tn-dwps'),
    ).toBe(true);

    // 40-59 BPL citizen: fails 60+ IGNOAPS, matches TN DWPS + Central IGNWPS when female widow
    const widow45: EligibilityAnswers = {
      serviceNeed: 'pension',
      state: 'TN',
      district: 'Madurai',
      ageBand: '40_to_59',
      gender: 'female',
      employmentStatus: 'unemployed',
      incomeBand: 'bpl_card_holder',
      beneficiaryTrait: 'widow',
    };
    const resWidow = evaluateEligibility(widow45);
    expect(
      resWidow.potentialMatches.some((m) => m.scheme.id === 'central-ignwps'),
    ).toBe(true);
    expect(
      resWidow.potentialMatches.some((m) => m.scheme.id === 'tn-dwps'),
    ).toBe(true);
    expect(
      resWidow.criteriaNotMatched.some((m) => m.scheme.id === 'central-ignoaps'),
    ).toBe(true);
  });

  it('respects state and district boundaries (outside TN vs Chennai vs Madurai rural districts)', () => {
    // Non-TN resident cannot match Tamil Nadu state schemes
    const nonTn = evaluateEligibility({
      serviceNeed: 'healthcare_assistance',
      state: 'OTHER_INDIA',
      ageBand: '70_to_79',
      incomeBand: 'up_to_72000',
    });
    expect(
      nonTn.criteriaNotMatched.some((m) => m.scheme.id === 'tn-cmchis'),
    ).toBe(true);
    expect(
      nonTn.potentialMatches.some((m) => m.scheme.id === 'central-ab-pmjay'),
    ).toBe(true);

    // Chennai metropolitan district excludes rural-only schemes like Kalaignarin Kanavu Illam & MGNREGA
    const chennaiHousing = evaluateEligibility({
      serviceNeed: 'housing_assistance',
      state: 'TN',
      district: 'Chennai',
    });
    expect(
      chennaiHousing.criteriaNotMatched.some(
        (m) => m.scheme.id === 'tn-kalaignar-kanavu-illam',
      ),
    ).toBe(true);
    expect(
      chennaiHousing.criteriaNotMatched.some((m) => m.scheme.id === 'central-pmay-g'),
    ).toBe(true);

    // Rural district Madurai keeps housing schemes eligible
    const maduraiHousing = evaluateEligibility({
      serviceNeed: 'housing_assistance',
      state: 'TN',
      district: 'Madurai',
    });
    expect(
      maduraiHousing.potentialMatches.some(
        (m) => m.scheme.id === 'tn-kalaignar-kanavu-illam',
      ),
    ).toBe(true);
    expect(
      maduraiHousing.potentialMatches.some((m) => m.scheme.id === 'central-pmay-g'),
    ).toBe(true);
  });

  it('enforces gender, income bands, employment rules, and adaptive question pruning', () => {
    // Adaptive questions skip District if OTHER_INDIA, and skip Gender/Student/Trait for Housing only
    const qsOutsideTn = getVisibleQuestions({
      serviceNeed: 'housing_assistance',
      state: 'OTHER_INDIA',
    });
    expect(qsOutsideTn).not.toContain('district');
    expect(qsOutsideTn).not.toContain('gender');
    expect(qsOutsideTn).not.toContain('student');
    expect(qsOutsideTn).not.toContain('beneficiary_trait');

    // Gender & income checks for CMCHIS (1.2L cap) vs PMS-SC (2.5L cap) vs TN DAPS (3L cap, non-govt)
    const midIncomeStudent = evaluateEligibility({
      serviceNeed: 'all',
      state: 'TN',
      district: 'Madurai',
      ageBand: '18_to_39',
      gender: 'male',
      isStudent: 'yes',
      employmentStatus: 'unemployed',
      incomeBand: '120001_to_250000',
      beneficiaryTrait: 'sc_student',
    });
    expect(
      midIncomeStudent.potentialMatches.some((m) => m.scheme.id === 'central-pms-sc'),
    ).toBe(true);
    expect(
      midIncomeStudent.criteriaNotMatched.some((m) => m.scheme.id === 'tn-cmchis'),
    ).toBe(true);
    expect(
      midIncomeStudent.criteriaNotMatched.some((m) => m.scheme.id === 'tn-pudhumai-penn'),
    ).toBe(true);
  });

  it('treats unknown and prefer-not-to-answer responses as More Information Required, excludes expired schemes, and handles missing metadata safely', () => {
    const unknownAnswers: EligibilityAnswers = {
      serviceNeed: 'old_age_pension',
      state: 'TN',
      ageBand: 'dont_know',
      incomeBand: 'prefer_not_to_answer',
    };
    const resUnknown = evaluateEligibility(unknownAnswers);
    expect(resUnknown.potentialMatches).toHaveLength(0);
    expect(
      resUnknown.moreInfoRequired.some((m) => m.scheme.id === 'tn-ignoaps'),
    ).toBe(true);
    const tnOapEval = resUnknown.moreInfoRequired.find(
      (m) => m.scheme.id === 'tn-ignoaps',
    )!;
    expect(tnOapEval.missingConditions.some((c) => c.key === 'age_minimum')).toBe(true);
    expect(tnOapEval.missingConditions.some((c) => c.key === 'bpl_or_low_income')).toBe(
      true,
    );

    // Expired scheme is excluded from active evaluation
    const allRes = evaluateEligibility({ serviceNeed: 'all', state: 'TN' });
    expect(allRes.excludedExpiredCount).toBe(1);
    const allReturnedIds = [
      ...allRes.potentialMatches,
      ...allRes.moreInfoRequired,
      ...allRes.infoNotVerified,
      ...allRes.criteriaNotMatched,
    ].map((x) => x.scheme.id);
    expect(allReturnedIds).not.toContain('central-pmgky-2016');

    // Insufficient verified rules (tn-mrmbs) & missing eligibilityMetadata fall cleanly into info_not_verified
    expect(
      allRes.infoNotVerified.some((m) => m.scheme.id === 'tn-mrmbs'),
    ).toBe(true);

    const syntheticMissingMeta: SchemeRecord = {
      ...ALL_SCHEMES_CATALOG[0],
      id: 'synthetic-unverified',
      eligibilityMetadata: undefined,
    };
    const synthEval = evaluateSingleScheme(syntheticMissingMeta, {});
    expect(synthEval.status).toBe('info_not_verified');
    expect(synthEval.missingConditions[0].key).toBe('official_verification_needed');
  });

  it('supports local multilingual voice answer parsing across Tamil, Kannada, Hindi, and English', () => {
    expect(parseEligibilityVoiceAnswer('state', 'தமிழ்நாடு', 'ta-IN')).toEqual({
      state: 'TN',
    });
    expect(parseEligibilityVoiceAnswer('age_band', '65', 'en-IN')).toEqual({
      ageBand: '60_to_69',
    });
    expect(
      parseEligibilityVoiceAnswer('beneficiary_trait', 'विधवा', 'hi-IN'),
    ).toEqual({ beneficiaryTrait: 'widow' });
    expect(parseEligibilityVoiceAnswer('student', 'ಗೊತ್ತಿಲ್ಲ', 'kn-IN')).toEqual({
      isStudent: 'dont_know',
    });
    expect(parseEligibilityVoiceAnswer('gender', 'Prefer not to answer', 'en-IN')).toEqual({
      gender: 'prefer_not_to_answer',
    });
  });

  it('completes the guided UI journey, supports back/correction, clearing session, localization, readout, scheme link, and zero PII/storage/LLM calls', async () => {
    const localSetSpy = vi.spyOn(Storage.prototype, 'setItem');
    const sessionSetSpy = vi.spyOn(window.sessionStorage, 'setItem');
    const speakMock = vi.fn();
    vi.stubGlobal('speechSynthesis', {
      speak: speakMock,
      cancel: vi.fn(),
      getVoices: () => [{ lang: 'en-IN', name: 'English India' }],
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal(
      'SpeechSynthesisUtterance',
      class {
        text: string;
        lang = 'en-IN';
        rate = 1;
        constructor(t: string) {
          this.text = t;
        }
      },
    );

    render(<App />);
    await screen.findByText('Service Online');

    // Privacy: No Aadhaar, bank account, OTP, password inputs
    expect(
      screen.queryByLabelText(/Aadhaar|Bank Account|OTP|Password/i),
    ).not.toBeInTheDocument();

    // Welcome -> Start
    fireEvent.click(
      screen.getByRole('button', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.startCta,
      }),
    );

    // Step 1: Service Need -> Pensions
    fireEvent.click(
      screen.getByRole('radio', { name: /Pensions \(Old Age, Widow, or Disability\)/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));

    // Step 2: Initially select Other State, then go Back & correct to Tamil Nadu
    fireEvent.click(
      screen.getByRole('radio', { name: /Another State or UT in India/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Back$/i }));
    fireEvent.click(screen.getByRole('radio', { name: /^Tamil Nadu$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));

    // Step 3: Age 60-69
    fireEvent.click(screen.getByRole('radio', { name: '60 to 69 years' }));
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));

    // Step 4: Gender -> Female
    fireEvent.click(screen.getByRole('radio', { name: /^Female$/i }));
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));

    // Step 5: Employment -> Unemployed
    fireEvent.click(
      screen.getByRole('radio', { name: /Not employed \/ Seeking work or retired/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));

    // Step 6: Income -> BPL
    fireEvent.click(
      screen.getByRole('radio', { name: /Below Poverty Line \(BPL\) household/i }),
    );
    fireEvent.click(screen.getByRole('button', { name: /Next Question/i }));

    // Step 7: Beneficiary Trait -> None -> View Results
    fireEvent.click(
      screen.getByRole('radio', { name: /None of these \/ General citizen/i }),
    );
    fireEvent.click(
      screen.getByRole('button', { name: /View Matching Schemes/i }),
    );

    // Results Page checks mandatory disclaimer, partial warning on tn-ignoaps, and readout
    expect(
      screen.getByText(
        ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].results.mandatoryDisclaimer,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getAllByText(/Indira Gandhi National Old Age Pension Scheme/i).length,
    ).toBeGreaterThanOrEqual(2);
    expect(
      screen.getAllByText(
        ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].results.partiallyVerifiedWarning,
      ).length,
    ).toBeGreaterThanOrEqual(1);

    fireEvent.click(
      screen.getByRole('button', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].results.readSummaryCta,
      }),
    );
    expect(speakMock).toHaveBeenCalled();

    // Switch language to Tamil & Hindi on results page
    const languageSelect = screen.getByLabelText('Language');
    fireEvent.change(languageSelect, { target: { value: 'ta-IN' } });
    expect(
      screen.getByRole('heading', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['ta-IN'].results.heading,
      }),
    ).toBeInTheDocument();

    fireEvent.change(languageSelect, { target: { value: 'hi-IN' } });
    expect(
      screen.getByRole('heading', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['hi-IN'].results.heading,
      }),
    ).toBeInTheDocument();

    fireEvent.change(languageSelect, { target: { value: 'kn-IN' } });
    expect(
      screen.getByRole('heading', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['kn-IN'].results.heading,
      }),
    ).toBeInTheDocument();

    fireEvent.change(languageSelect, { target: { value: 'en-IN' } });

    // Navigate to Scheme Detail page directly from results card
    const viewDetailsButtons = screen.getAllByRole('button', {
      name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].results.viewDetailsCta,
    });
    fireEvent.click(viewDetailsButtons[0]);
    expect(window.location.pathname).toMatch(/^\/schemes\//);

    // Returning to /eligibility starts cleanly with temporary answers cleared
    fireEvent.click(screen.getByRole('link', { name: 'Eligibility Assistant' }));
    expect(
      screen.getByRole('heading', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.heading,
      }),
    ).toBeInTheDocument();

    // Start, select an answer, then Restart / Clear Answers wipes session cleanly back to Welcome
    fireEvent.click(
      screen.getByRole('button', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.startCta,
      }),
    );
    fireEvent.click(
      screen.getByRole('radio', { name: /Student Scholarships & Higher Education/i }),
    );
    fireEvent.click(
      screen.getByRole('button', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].controls.restart,
      }),
    );
    expect(
      screen.getByRole('heading', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.heading,
      }),
    ).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole('button', {
        name: ELIGIBILITY_ASSISTANT_TRANSLATIONS['en-IN'].welcome.startCta,
      }),
    );
    expect(
      screen.getByRole('radio', { name: /Student Scholarships & Higher Education/i }),
    ).toHaveAttribute('aria-checked', 'false');

    // Zero localStorage/sessionStorage or external LLM extract calls used
    expect(localSetSpy).not.toHaveBeenCalled();
    expect(sessionSetSpy).not.toHaveBeenCalled();
  });
});
