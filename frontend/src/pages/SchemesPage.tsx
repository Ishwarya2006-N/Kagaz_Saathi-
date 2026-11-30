import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ExternalLink,
  Filter,
  Landmark,
  MapPin,
  Mic,
  RotateCcw,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  DEFAULT_SCHEME_FILTERS,
  getAvailableStates,
  getDistrictsForStateFilter,
  querySchemes,
} from '../data/schemesRepository';
import type { AppRoute } from '../hooks/useRouter';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { SCHEME_EXPLORER_TRANSLATIONS } from '../locales/schemeExplorerTranslations';
import type {
  BeneficiaryGroupId,
  SchemeCategoryId,
  SchemeFilterCriteria,
  SchemeJurisdiction,
} from '../types/scheme';

interface SchemesPageProps {
  onNavigate: (route: AppRoute) => void;
}

const ALL_CATEGORIES: SchemeCategoryId[] = [
  'old_age_pension',
  'widow_pension',
  'disability_pension',
  'student_scholarships',
  'women_and_child_welfare',
  'healthcare_assistance',
  'housing_assistance',
  'employment_and_livelihood',
];

const ALL_BENEFICIARIES: BeneficiaryGroupId[] = [
  'senior_citizens',
  'widows',
  'persons_with_disabilities',
  'students',
  'women_and_mothers',
  'families_and_low_income',
  'rural_households',
];

export function SchemesPage({ onNavigate }: SchemesPageProps) {
  const { language } = useLanguage();
  const et = SCHEME_EXPLORER_TRANSLATIONS[language];

  const [filters, setFilters] = useState<SchemeFilterCriteria>(DEFAULT_SCHEME_FILTERS);

  const {
    isSupported: micSupported,
    status: micStatus,
    finalTranscript,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechRecognition({ language });

  const isListening = micStatus === 'listening';

  useEffect(() => {
    if (finalTranscript.trim()) {
      setFilters((prev) => ({ ...prev, query: finalTranscript.trim() }));
      resetTranscript();
    }
  }, [finalTranscript, resetTranscript]);

  const states = useMemo(() => getAvailableStates(), []);
  const districts = useMemo(
    () => getDistrictsForStateFilter(filters.stateCode),
    [filters.stateCode],
  );

  const results = useMemo(
    () => querySchemes(filters, language),
    [filters, language],
  );

  const hasActiveFilters =
    filters.query !== '' ||
    filters.stateCode !== 'all' ||
    filters.district !== 'all' ||
    filters.category !== 'all' ||
    filters.beneficiaryGroup !== 'all' ||
    filters.jurisdiction !== 'all';

  function handleStateChange(nextState: string) {
    setFilters((prev) => ({
      ...prev,
      stateCode: nextState,
      district: nextState === 'CENTRAL' ? 'all' : prev.district,
      jurisdiction:
        nextState === 'CENTRAL'
          ? 'central'
          : nextState === 'TN'
            ? 'state'
            : prev.jurisdiction,
    }));
  }

  function handleJurisdictionChange(nextJurisdiction: SchemeJurisdiction | 'all') {
    setFilters((prev) => ({
      ...prev,
      jurisdiction: nextJurisdiction,
      stateCode:
        nextJurisdiction === 'central'
          ? 'CENTRAL'
          : nextJurisdiction === 'state' && prev.stateCode === 'CENTRAL'
            ? 'TN'
            : prev.stateCode,
      district: nextJurisdiction === 'central' ? 'all' : prev.district,
    }));
  }

  function handleClearFilters() {
    setFilters(DEFAULT_SCHEME_FILTERS);
  }

  function handleToggleVoiceSearch() {
    if (isListening) {
      stopListening();
    } else {
      resetTranscript();
      startListening();
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="max-w-3xl space-y-2">
          <h1 className="text-[28px] font-bold leading-tight text-[#172B4D] sm:text-[34px]">
            {et.pageHeading}
          </h1>
          <p className="text-[18px] leading-relaxed text-[#303846]">
            {et.pageSubheading}
          </p>
        </div>

        {/* Zero-PII Privacy Assurance Pill */}
        <div className="flex max-w-md items-start gap-2.5 rounded-xl border border-[#43866D]/40 bg-[#43866D]/10 px-4 py-3 text-[16px] text-[#172B4D]">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#43866D]" aria-hidden="true" />
          <p className="font-medium leading-snug">{et.privacyNotice}</p>
        </div>
      </div>

      {/* Search & Filter Panel */}
      <section
        aria-label={et.filtersHeading}
        className="mt-5 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
          <div className="flex-1 space-y-1.5">
            <label
              htmlFor="scheme-search-input"
              className="block text-[18px] font-bold text-[#172B4D]"
            >
              {et.searchLabel}
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-4 h-5 w-5 text-[#525E6B]"
                aria-hidden="true"
              />
              <input
                id="scheme-search-input"
                type="search"
                value={filters.query}
                onChange={(event) =>
                  setFilters((prev) => ({ ...prev, query: event.target.value }))
                }
                placeholder={et.searchPlaceholder}
                className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pr-4 pl-12 text-[18px] text-[#172B4D] placeholder:text-[#525E6B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              />
            </div>
          </div>

          {micSupported && (
            <button
              type="button"
              onClick={handleToggleVoiceSearch}
              aria-pressed={isListening}
              className={`inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-5 py-2.5 text-[18px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                isListening
                  ? 'border-[#E9A23B] bg-[#E9A23B] text-[#172B4D]'
                  : 'border-[#172B4D] bg-[#FFFFFF] text-[#172B4D] hover:bg-[#F8FAFC]'
              }`}
            >
              <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{isListening ? et.voiceListeningCta : et.voiceSearchCta}</span>
            </button>
          )}
        </div>

        {/* Category Quick Pills */}
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={et.categoryFilterLabel}>
          <button
            type="button"
            aria-pressed={filters.category === 'all'}
            onClick={() => setFilters((prev) => ({ ...prev, category: 'all' }))}
            className={`min-h-[48px] cursor-pointer rounded-xl border px-3.5 py-2 text-[17px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
              filters.category === 'all'
                ? 'border-[#087E8B] bg-[#087E8B] text-[#FFFFFF]'
                : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172B4D] hover:border-[#087E8B]'
            }`}
          >
            {et.allCategoriesOption}
          </button>

          {ALL_CATEGORIES.map((categoryId) => {
            const active = filters.category === categoryId;
            return (
              <button
                key={categoryId}
                type="button"
                aria-pressed={active}
                onClick={() => setFilters((prev) => ({ ...prev, category: categoryId }))}
                className={`min-h-[48px] cursor-pointer rounded-xl border px-3.5 py-2 text-[17px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                  active
                    ? 'border-[#087E8B] bg-[#087E8B] text-[#FFFFFF]'
                    : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172B4D] hover:border-[#087E8B]'
                }`}
              >
                {et.categories[categoryId]}
              </button>
            );
          })}
        </div>

        {/* Structured Dropdown Filters — wide 3-column grid avoids truncated select text */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {/* Central / State */}
          <div className="space-y-1">
            <label
              htmlFor="filter-jurisdiction"
              className="block text-[17px] font-semibold text-[#172B4D]"
            >
              {et.jurisdictionFilterLabel}
            </label>
            <select
              id="filter-jurisdiction"
              value={filters.jurisdiction}
              onChange={(event) =>
                handleJurisdictionChange(event.target.value as SchemeJurisdiction | 'all')
              }
              className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[18px] text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <option value="all">{et.allJurisdictionsOption}</option>
              <option value="central">{et.jurisdictions.central}</option>
              <option value="state">{et.jurisdictions.state}</option>
            </select>
          </div>

          {/* State */}
          <div className="space-y-1">
            <label
              htmlFor="filter-state"
              className="block text-[17px] font-semibold text-[#172B4D]"
            >
              {et.stateFilterLabel}
            </label>
            <select
              id="filter-state"
              value={filters.stateCode}
              onChange={(event) => handleStateChange(event.target.value)}
              className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[18px] text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <option value="all">{et.allStatesOption}</option>
              {states.map((st) => (
                <option key={st.code} value={st.code}>
                  {st.names[language]}
                </option>
              ))}
            </select>
          </div>

          {/* District */}
          <div className="space-y-1">
            <label
              htmlFor="filter-district"
              className="block text-[17px] font-semibold text-[#172B4D]"
            >
              {et.districtFilterLabel}
            </label>
            <select
              id="filter-district"
              disabled={districts.length === 0}
              value={filters.district}
              onChange={(event) =>
                setFilters((prev) => ({ ...prev, district: event.target.value }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[18px] text-[#172B4D] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <option value="all">{et.allDistrictsOption}</option>
              {districts.map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          {/* Category Select */}
          <div className="space-y-1">
            <label
              htmlFor="filter-category"
              className="block text-[17px] font-semibold text-[#172B4D]"
            >
              {et.categoryFilterLabel}
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(event) =>
                setFilters((prev) => ({
                  ...prev,
                  category: event.target.value as SchemeCategoryId | 'all',
                }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[18px] text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <option value="all">{et.allCategoriesOption}</option>
              {ALL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {et.categories[cat]}
                </option>
              ))}
            </select>
          </div>

          {/* Beneficiary Group */}
          <div className="space-y-1">
            <label
              htmlFor="filter-beneficiary"
              className="block text-[17px] font-semibold text-[#172B4D]"
            >
              {et.beneficiaryFilterLabel}
            </label>
            <select
              id="filter-beneficiary"
              value={filters.beneficiaryGroup}
              onChange={(event) =>
                setFilters((prev) => ({
                  ...prev,
                  beneficiaryGroup: event.target.value as BeneficiaryGroupId | 'all',
                }))
              }
              className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-2 text-[18px] text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <option value="all">{et.allBeneficiariesOption}</option>
              {ALL_BENEFICIARIES.map((group) => (
                <option key={group} value={group}>
                  {et.beneficiaryGroups[group]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3">
          <div className="space-y-0.5">
            <p className="inline-flex items-center gap-2 text-[18px] font-bold text-[#172B4D]">
              <Filter className="h-5 w-5 text-[#087E8B]" aria-hidden="true" />
              <span>
                {et.resultsCountTemplate.replace('{count}', String(results.length))}
              </span>
            </p>
            <p className="text-[16px] text-[#525E6B]">{et.voiceFallbackNote}</p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleClearFilters}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#172B4D] bg-[#FFFFFF] px-4 py-2 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{et.clearFiltersLabel}</span>
            </button>
          )}
        </div>
      </section>

      {/* Results Grid or Empty State */}
      {results.length === 0 ? (
        <section
          role="status"
          className="mt-6 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-8 text-center shadow-sm"
        >
          <h2 className="text-[24px] font-bold text-[#172B4D]">
            {et.emptyStateHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[18px] leading-relaxed text-[#303846]">
            {et.emptyStateBody}
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
          >
            <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{et.clearFiltersLabel}</span>
          </button>
        </section>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {results.map((scheme) => {
            const content = scheme.translations[language];
            const isVerified =
              scheme.sourceMetadata.verificationStatus === 'verified';

            return (
              <article
                key={scheme.id}
                data-testid="scheme-card"
                className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[#172B4D]/10 px-3 py-1 text-[16px] font-bold text-[#172B4D]">
                      {et.jurisdictions[scheme.jurisdiction]}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-[#087E8B]/10 px-3 py-1 text-[16px] font-semibold text-[#087E8B]">
                      {et.categories[scheme.category]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[16px] font-semibold ${
                        isVerified
                          ? 'bg-[#43866D]/15 text-[#2B5D4A]'
                          : 'bg-[#E9A23B]/20 text-[#172B4D]'
                      }`}
                    >
                      {isVerified ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {et.verificationLabels[scheme.sourceMetadata.verificationStatus]}
                      </span>
                    </span>
                  </div>

                  <h2 className="text-[22px] font-bold leading-snug text-[#172B4D]">
                    {content.name}
                  </h2>

                  <p className="text-[18px] leading-relaxed text-[#303846]">
                    {content.summary}
                  </p>

                  <dl className="space-y-2 border-t border-[#E2E8F0] pt-3 text-[17px]">
                    <div className="flex items-start gap-2 text-[#303846]">
                      <Landmark
                        className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">{et.sectionTitles.sourceAuthority}</dt>
                        <dd className="font-semibold text-[#172B4D]">
                          {scheme.sourceMetadata.sourceAuthority}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-[#303846]">
                      <Building2
                        className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">{et.sectionTitles.department}</dt>
                        <dd>{content.department}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-[#303846]">
                      <MapPin
                        className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">{et.sectionTitles.coverage}</dt>
                        <dd>{content.coverageLabel}</dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-2 text-[#303846]">
                      <Users
                        className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]"
                        aria-hidden="true"
                      />
                      <div>
                        <dt className="sr-only">{et.sectionTitles.beneficiaryGroup}</dt>
                        <dd>{content.beneficiaryLabel}</dd>
                      </div>
                    </div>
                  </dl>

                  {!isVerified && (
                    <div className="flex items-start gap-2 rounded-xl border border-[#E9A23B] bg-[#E9A23B]/15 p-3 text-[16px] font-medium text-[#172B4D]">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{et.unverifiedWarningTitle}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[16px] text-[#525E6B]">
                    <span>
                      {et.sectionTitles.lastVerifiedDate}:{' '}
                      <strong className="text-[#172B4D]">
                        {scheme.sourceMetadata.lastVerifiedDate}
                      </strong>
                    </span>
                    <a
                      href={scheme.sourceMetadata.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#087E8B] underline underline-offset-4 hover:text-[#172B4D]"
                    >
                      <span>{et.sectionTitles.officialSource}</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/schemes/${scheme.slug}`)}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-5 py-3 text-[18px] font-bold text-[#FFFFFF] transition-colors hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
                  >
                    <span>{et.viewDetailsCta}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>

                  {scheme.supportsVoiceDraft && (
                    <button
                      type="button"
                      onClick={() => onNavigate('/apply/pension')}
                      className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-4 py-3 text-[18px] font-bold text-[#172B4D] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
                    >
                      <Mic className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
                      <span>{et.launchVoiceDraftCta}</span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
