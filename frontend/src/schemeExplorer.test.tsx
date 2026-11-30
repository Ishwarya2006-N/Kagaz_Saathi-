import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';
import {
  ALL_SCHEMES_CATALOG,
  DEFAULT_SCHEME_FILTERS,
  getActiveSchemes,
  getAvailableStates,
  querySchemes,
} from './data/schemesRepository';
import { SCHEME_EXPLORER_TRANSLATIONS } from './locales/schemeExplorerTranslations';
import type { SchemeCategoryId } from './types/scheme';

describe('SwarSathi 2.0 Phase 10 Government Scheme Explorer', () => {
  beforeEach(() => {
    window.history.replaceState({}, '', '/schemes');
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

  it('validates all scheme records with official source URLs, authorities, verification dates, and covers all 8 categories across Central and Tamil Nadu', () => {
    const activeSchemes = getActiveSchemes();
    expect(activeSchemes.length).toBe(16);

    // Every published scheme has specific official https URL (never generic root tn.gov.in/india.gov.in/tnesevai.tn.gov.in), authority, and ISO lastVerifiedDate
    const genericRoots = [
      'https://www.india.gov.in/',
      'https://www.tn.gov.in/',
      'https://tnrd.tn.gov.in/',
      'https://tnesevai.tn.gov.in/',
      'https://scholarships.gov.in/',
    ];
    for (const scheme of ALL_SCHEMES_CATALOG) {
      expect(scheme.sourceMetadata.sourceUrl).toMatch(/^https:\/\//);
      expect(scheme.sourceMetadata.applicationUrl).toMatch(/^https:\/\//);
      expect(genericRoots).not.toContain(scheme.sourceMetadata.sourceUrl);
      expect(genericRoots).not.toContain(scheme.sourceMetadata.applicationUrl);
      expect(scheme.sourceMetadata.sourceAuthority.length).toBeGreaterThan(3);
      expect(scheme.sourceMetadata.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }

    // Covers Central Government + Tamil Nadu extensible geography
    const stateCodes = getAvailableStates().map((s) => s.code);
    expect(stateCodes).toContain('CENTRAL');
    expect(stateCodes).toContain('TN');

    // Covers all 8 categories
    const requiredCategories: SchemeCategoryId[] = [
      'old_age_pension',
      'widow_pension',
      'disability_pension',
      'student_scholarships',
      'women_and_child_welfare',
      'healthcare_assistance',
      'housing_assistance',
      'employment_and_livelihood',
    ];
    const activeCategories = new Set(activeSchemes.map((s) => s.category));
    for (const cat of requiredCategories) {
      expect(activeCategories.has(cat)).toBe(true);
    }

    // Expired scheme is excluded from active list and query results
    const expiredMatches = querySchemes(
      { ...DEFAULT_SCHEME_FILTERS, query: 'PMGKY' },
      'en-IN',
    );
    expect(expiredMatches).toHaveLength(0);
    expect(activeSchemes.some((s) => s.sourceMetadata.lifecycleStatus === 'expired')).toBe(
      false,
    );
  });

  it('supports search, state/district/category/beneficiary/jurisdiction filters, clear filters, and empty search results state', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    // Search by keyword
    const searchInput = screen.getByLabelText(
      SCHEME_EXPLORER_TRANSLATIONS['en-IN'].searchLabel,
    );
    fireEvent.change(searchInput, { target: { value: 'CMCHIS' } });
    expect(
      screen.getByText(/Chief Minister’s Comprehensive Health Insurance Scheme/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/Showing 1 active schemes/i)).toBeInTheDocument();
    expect(
      screen.getByText(/Health & Family Welfare Dept\., Tamil Nadu \(CMCHIS Official Portal\)/i),
    ).toBeInTheDocument();

    // Empty search results state & Clear Filters recovery
    fireEvent.change(searchInput, { target: { value: 'nonexistent-scheme-xyz' } });
    expect(
      screen.getByText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].emptyStateHeading),
    ).toBeInTheDocument();

    const clearButtons = screen.getAllByRole('button', {
      name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].clearFiltersLabel,
    });
    fireEvent.click(clearButtons[0]);
    expect(
      screen.queryByText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].emptyStateHeading),
    ).not.toBeInTheDocument();

    // State + District filter excludes purely rural schemes when Chennai is chosen
    fireEvent.change(
      screen.getByLabelText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].stateFilterLabel),
      { target: { value: 'TN' } },
    );
    fireEvent.change(
      screen.getByLabelText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].districtFilterLabel),
      { target: { value: 'Chennai' } },
    );
    expect(
      screen.queryByText(/Kalaignarin Kanavu Illam/i),
    ).not.toBeInTheDocument();

    // Switching District to Madurai includes Tamil Nadu rural housing
    fireEvent.change(
      screen.getByLabelText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].districtFilterLabel),
      { target: { value: 'Madurai' } },
    );
    expect(screen.getByText(/Kalaignarin Kanavu Illam/i)).toBeInTheDocument();

    // Category pill + Beneficiary + Jurisdiction filters
    fireEvent.click(
      screen.getByRole('button', {
        name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].categories.student_scholarships,
      }),
    );
    expect(screen.getByText(/Pudhumai Penn/i)).toBeInTheDocument();

    fireEvent.change(
      screen.getByLabelText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].jurisdictionFilterLabel),
      { target: { value: 'central' } },
    );
    expect(
      screen.getByText(/Post-Matric Scholarship for Scheduled Castes/i),
    ).toBeInTheDocument();
  });

  it('opens Scheme Detail page with source verification metadata, voice readout, unverified warning when partial, and expired guard', async () => {
    const speakMock = vi.fn();
    const cancelMock = vi.fn();
    vi.stubGlobal('speechSynthesis', {
      speak: speakMock,
      cancel: cancelMock,
      getVoices: () => [{ lang: 'en-IN', name: 'English India' }],
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    vi.stubGlobal(
      'SpeechSynthesisUtterance',
      class MockUtterance {
        text: string;
        lang = 'en-IN';
        rate = 1;
        onstart: (() => void) | null = null;
        onend: (() => void) | null = null;
        onerror: (() => void) | null = null;
        constructor(text: string) {
          this.text = text;
        }
      },
    );

    render(<App />);
    await screen.findByText('Service Online');

    // Open a partially verified scheme (Tamil Nadu Old Age Pension) to test explicit unverified warning
    fireEvent.change(
      screen.getByLabelText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].searchLabel),
      { target: { value: 'Tamil Nadu Old Age' } },
    );
    fireEvent.click(
      screen.getByRole('button', {
        name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].viewDetailsCta,
      }),
    );

    expect(window.location.pathname).toBe(
      '/schemes/tamil-nadu-old-age-pension-ignoaps',
    );
    expect(screen.getAllByText(/Information not yet verified/i).length).toBeGreaterThanOrEqual(
      1,
    );
    expect(screen.getByText('2026-11-30', { exact: false })).toBeInTheDocument();

    const officialSiteLink = screen.getByRole('link', {
      name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].sectionTitles.officialWebsite,
    });
    expect(officialSiteLink).toHaveAttribute(
      'href',
      'https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx',
    );
    expect(officialSiteLink).toHaveAttribute('target', '_blank');

    // Voice playback buttons trigger SpeechSynthesis
    fireEvent.click(
      screen.getByRole('button', {
        name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].voiceButtons.readDescription,
      }),
    );
    fireEvent.click(
      screen.getByRole('button', {
        name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].voiceButtons.readEligibility,
      }),
    );
    fireEvent.click(
      screen.getByRole('button', {
        name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].voiceButtons.readDocuments,
      }),
    );
    expect(speakMock).toHaveBeenCalledTimes(3);

    // Direct navigation to expired record displays Expired warning and hides active apply button
    act(() => {
      window.history.replaceState(
        {},
        '',
        '/schemes/pradhan-mantri-garib-kalyan-yojana-2016-closed',
      );
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    expect(
      await screen.findByText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].expiredBannerTitle),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('link', {
        name: SCHEME_EXPLORER_TRANSLATIONS['en-IN'].sectionTitles.officialWebsite,
      }),
    ).not.toBeInTheDocument();
  });

  it('localizes the Scheme Explorer cleanly across Tamil, Kannada, and Hindi without Aadhaar/OTP prompts', async () => {
    render(<App />);
    await screen.findByText('Service Online');

    // Privacy assurance visible and zero Aadhaar/OTP inputs in explorer
    expect(
      screen.getByText(SCHEME_EXPLORER_TRANSLATIONS['en-IN'].privacyNotice),
    ).toBeInTheDocument();
    expect(screen.queryByLabelText(/OTP|Password|Bank Account/i)).not.toBeInTheDocument();

    const languageSelect = screen.getByLabelText('Language');

    // Tamil
    fireEvent.change(languageSelect, { target: { value: 'ta-IN' } });
    expect(
      screen.getByRole('heading', {
        name: SCHEME_EXPLORER_TRANSLATIONS['ta-IN'].pageHeading,
      }),
    ).toBeInTheDocument();

    // Kannada
    fireEvent.change(languageSelect, { target: { value: 'kn-IN' } });
    expect(
      screen.getByRole('heading', {
        name: SCHEME_EXPLORER_TRANSLATIONS['kn-IN'].pageHeading,
      }),
    ).toBeInTheDocument();

    // Hindi
    fireEvent.change(languageSelect, { target: { value: 'hi-IN' } });
    expect(
      screen.getByRole('heading', {
        name: SCHEME_EXPLORER_TRANSLATIONS['hi-IN'].pageHeading,
      }),
    ).toBeInTheDocument();
  });
});
