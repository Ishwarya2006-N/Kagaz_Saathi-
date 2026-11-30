import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  Info,
  Lock,
  MapPin,
  Mic,
  RotateCcw,
  ShieldCheck,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getFormSlugForSchemeId } from '../data/formsRegistry';
import { getDistrictsForStateFilter } from '../data/schemesRepository';
import { evaluateEligibility } from '../engine/eligibilityMatcher';
import {
  clearAnswerForQuestion,
  getVisibleQuestions,
  parseEligibilityVoiceAnswer,
} from '../engine/eligibilityQuestions';
import type { AppRoute } from '../hooks/useRouter';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import {
  ELIGIBILITY_ASSISTANT_TRANSLATIONS,
  formatEligibilityNote,
} from '../locales/eligibilityAssistantTranslations';
import { SCHEME_EXPLORER_TRANSLATIONS } from '../locales/schemeExplorerTranslations';
import type {
  EligibilityAnswers,
  EligibilityQuestionId,
  SchemeMatchEvaluation,
} from '../types/eligibility';
import { SUPPORTED_LANGUAGES } from '../types/language';

interface EligibilityPageProps {
  onNavigate: (route: AppRoute) => void;
}

type AssistantPhase = 'welcome' | 'questions' | 'results';

export function EligibilityPage({ onNavigate }: EligibilityPageProps) {
  const { language, setLanguage } = useLanguage();
  const et = ELIGIBILITY_ASSISTANT_TRANSLATIONS[language];
  const st = SCHEME_EXPLORER_TRANSLATIONS[language];

  const [phase, setPhase] = useState<AssistantPhase>('welcome');
  const [answers, setAnswers] = useState<EligibilityAnswers>({});
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [districtTypedFilter, setDistrictTypedFilter] = useState<string>('');
  const [voiceUnmatched, setVoiceUnmatched] = useState<boolean>(false);

  const visibleQuestions = useMemo(
    () => getVisibleQuestions(answers),
    [answers],
  );

  const clampedStepIndex = Math.min(
    stepIndex,
    Math.max(0, visibleQuestions.length - 1),
  );
  const currentQuestionId: EligibilityQuestionId =
    visibleQuestions[clampedStepIndex] ?? 'service_need';

  const { isSpeaking, speak, stopSpeaking } = useSpeechSynthesis(language);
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
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [stopSpeaking, stopListening]);

  useEffect(() => {
    if (!finalTranscript.trim() || phase !== 'questions') return;
    const parsed = parseEligibilityVoiceAnswer(
      currentQuestionId,
      finalTranscript,
      language,
    );
    resetTranscript();
    if (parsed) {
      setVoiceUnmatched(false);
      applyAnswerPatch(currentQuestionId, parsed);
    } else {
      setVoiceUnmatched(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalTranscript]);

  const tnDistricts = useMemo(() => {
    const all = getDistrictsForStateFilter('TN');
    const q = districtTypedFilter.trim().toLowerCase();
    return q ? all.filter((d) => d.toLowerCase().includes(q)) : all;
  }, [districtTypedFilter]);

  const evaluation = useMemo(
    () => (phase === 'results' ? evaluateEligibility(answers) : null),
    [phase, answers],
  );

  function getSelectedValueForQuestion(qId: EligibilityQuestionId): string | undefined {
    switch (qId) {
      case 'service_need':
        return answers.serviceNeed;
      case 'state':
        return answers.state;
      case 'district':
        return answers.district;
      case 'age_band':
        return answers.ageBand;
      case 'gender':
        return answers.gender;
      case 'student':
        return answers.isStudent;
      case 'employment_status':
        return answers.employmentStatus;
      case 'income_band':
        return answers.incomeBand;
      case 'beneficiary_trait':
        return answers.beneficiaryTrait;
    }
  }

  function applyAnswerPatch(
    qId: EligibilityQuestionId,
    patch: Partial<EligibilityAnswers>,
  ) {
    setVoiceUnmatched(false);
    setAnswers((prev) => {
      const next = { ...prev, ...patch };
      if (qId === 'state' && next.state !== 'TN') {
        delete next.district;
      }
      return next;
    });
  }

  function handleOptionSelect(qId: EligibilityQuestionId, value: string) {
    stopSpeaking();
    stopListening();
    switch (qId) {
      case 'service_need':
        applyAnswerPatch(qId, { serviceNeed: value as EligibilityAnswers['serviceNeed'] });
        break;
      case 'state':
        applyAnswerPatch(qId, { state: value as EligibilityAnswers['state'] });
        break;
      case 'district':
        applyAnswerPatch(qId, { district: value });
        break;
      case 'age_band':
        applyAnswerPatch(qId, { ageBand: value as EligibilityAnswers['ageBand'] });
        break;
      case 'gender':
        applyAnswerPatch(qId, { gender: value as EligibilityAnswers['gender'] });
        break;
      case 'student':
        applyAnswerPatch(qId, { isStudent: value as EligibilityAnswers['isStudent'] });
        break;
      case 'employment_status':
        applyAnswerPatch(qId, {
          employmentStatus: value as EligibilityAnswers['employmentStatus'],
        });
        break;
      case 'income_band':
        applyAnswerPatch(qId, { incomeBand: value as EligibilityAnswers['incomeBand'] });
        break;
      case 'beneficiary_trait':
        applyAnswerPatch(qId, {
          beneficiaryTrait: value as EligibilityAnswers['beneficiaryTrait'],
        });
        break;
    }
  }

  function handleStartAssistant() {
    stopSpeaking();
    setPhase('questions');
    setStepIndex(0);
  }

  function handleNextStep() {
    stopSpeaking();
    stopListening();
    setVoiceUnmatched(false);
    if (clampedStepIndex + 1 < visibleQuestions.length) {
      setStepIndex(clampedStepIndex + 1);
    } else {
      setPhase('results');
    }
  }

  function handleBackStep() {
    stopSpeaking();
    stopListening();
    setVoiceUnmatched(false);
    if (clampedStepIndex > 0) {
      setStepIndex(clampedStepIndex - 1);
    } else {
      setPhase('welcome');
    }
  }

  function handleRestartSession() {
    stopSpeaking();
    stopListening();
    resetTranscript();
    setAnswers({});
    setDistrictTypedFilter('');
    setVoiceUnmatched(false);
    setStepIndex(0);
    setPhase('welcome');
  }

  function handleListenQuestion() {
    const qCopy = et.questions[currentQuestionId];
    speak(`${qCopy.prompt} ${qCopy.helper}`);
  }

  function handleToggleVoiceAnswer() {
    if (isListening) {
      stopListening();
    } else {
      stopSpeaking();
      resetTranscript();
      setVoiceUnmatched(false);
      startListening();
    }
  }

  function handleReadSummary() {
    if (!evaluation) return;
    const summaryText = `${et.results.mandatoryDisclaimer} ${et.results.potentialMatchesCountLabel}: ${evaluation.potentialMatches.length}. ${et.results.moreInfoCountLabel}: ${evaluation.moreInfoRequired.length}. ${et.results.needsVerificationCountLabel}: ${evaluation.infoNotVerified.length}.`;
    speak(summaryText);
  }

  // =========================================================================
  // 1. WELCOME SCREEN
  // =========================================================================
  if (phase === 'welcome') {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
          <span className="inline-flex items-center rounded-full border border-[#087E8B]/30 bg-[#087E8B]/10 px-4 py-1.5 text-[17px] font-semibold text-[#087E8B]">
            {et.welcome.badge}
          </span>

          <h1 className="mt-4 text-[30px] font-bold leading-tight text-[#172B4D] sm:text-[36px]">
            {et.welcome.heading}
          </h1>

          <p className="mt-3 text-[19px] leading-relaxed text-[#303846]">
            {et.welcome.subheading}
          </p>

          {/* Language Selector */}
          <div className="mt-6 space-y-2.5">
            <p className="text-[18px] font-bold text-[#172B4D]">
              {et.welcome.languageLabel}
            </p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {SUPPORTED_LANGUAGES.map((opt) => {
                const selected = opt.code === language;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setLanguage(opt.code)}
                    className={`min-h-[52px] cursor-pointer rounded-xl border px-4 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                      selected
                        ? 'border-[#087E8B] bg-[#087E8B]/10 ring-2 ring-[#087E8B]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#087E8B]'
                    }`}
                  >
                    <span className="block text-[19px] font-bold text-[#172B4D]">
                      {opt.nativeName}
                    </span>
                    <span className="block text-[16px] text-[#525E6B]">{opt.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Privacy Protections */}
          <div className="mt-6 rounded-2xl border border-[#43866D]/35 bg-[#43866D]/10 p-5">
            <ul className="space-y-2.5 text-[18px] text-[#172B4D]">
              {et.welcome.privacyPoints.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <Lock className="mt-1 h-5 w-5 shrink-0 text-[#43866D]" aria-hidden="true" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Preliminary Disclaimer */}
          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-xl border-2 border-[#E9A23B] bg-[#E9A23B]/15 p-4 text-[18px] text-[#172B4D]"
          >
            <Info className="mt-0.5 h-6 w-6 shrink-0 text-[#172B4D]" aria-hidden="true" />
            <p className="font-semibold leading-relaxed">{et.welcome.disclaimer}</p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleStartAssistant}
              className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
            >
              <span>{et.welcome.startCta}</span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/schemes')}
              className="inline-flex min-h-[54px] cursor-pointer items-center justify-center rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-5 py-3 text-[18px] font-bold text-[#172B4D] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              {et.welcome.browseExplorerCta}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. GUIDED QUESTION FLOW
  // =========================================================================
  if (phase === 'questions') {
    const qCopy = et.questions[currentQuestionId];
    const selectedValue = getSelectedValueForQuestion(currentQuestionId);
    const totalSteps = visibleQuestions.length;
    const progressPercent = Math.round(((clampedStepIndex + 1) / totalSteps) * 100);
    const isLastStep = clampedStepIndex + 1 >= totalSteps;

    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Top Progress Header */}
        <div className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[18px] font-bold text-[#172B4D]">
              {et.controls.questionProgress
                .replace('{current}', String(clampedStepIndex + 1))
                .replace('{total}', String(totalSteps))}
            </span>

            <button
              type="button"
              onClick={handleRestartSession}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2 text-[17px] font-bold text-[#172B4D] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{et.controls.restart}</span>
            </button>
          </div>

          <div
            role="progressbar"
            aria-valuenow={clampedStepIndex + 1}
            aria-valuemin={1}
            aria-valuemax={totalSteps}
            className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
          >
            <div
              className="h-full rounded-full bg-[#087E8B] transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Step pills allowing instant jump-back to earlier questions */}
          <div className="mt-3 flex flex-wrap gap-2">
            {visibleQuestions.map((qId, idx) => {
              const isCurrent = idx === clampedStepIndex;
              const isAnswered = Boolean(getSelectedValueForQuestion(qId));
              return (
                <button
                  key={qId}
                  type="button"
                  onClick={() => {
                    stopSpeaking();
                    setStepIndex(idx);
                  }}
                  className={`min-h-[40px] cursor-pointer rounded-lg border px-3 py-1 text-[16px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                    isCurrent
                      ? 'border-[#172B4D] bg-[#172B4D] text-[#FFFFFF]'
                      : isAnswered
                        ? 'border-[#43866D]/50 bg-[#43866D]/10 text-[#172B4D]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#525E6B]'
                  }`}
                >
                  {idx + 1}. {et.questionShortLabels[qId]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Question Card */}
        <section className="mt-6 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
          <h1 className="text-[26px] font-bold leading-snug text-[#172B4D] sm:text-[30px]">
            {qCopy.prompt}
          </h1>
          <p className="mt-2 text-[18px] leading-relaxed text-[#525E6B]">
            {qCopy.helper}
          </p>

          {/* Voice Readout & Optional Voice Input Controls */}
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleListenQuestion}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#172B4D] bg-[#FFFFFF] px-4 py-2 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <span>{et.controls.listenQuestion}</span>
            </button>

            {isSpeaking && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#172B4D] px-4 py-2 text-[18px] font-bold text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              >
                <Square className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                <span>{et.controls.stopReading}</span>
              </button>
            )}

            {micSupported && (
              <button
                type="button"
                aria-pressed={isListening}
                onClick={handleToggleVoiceAnswer}
                className={`inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 px-4 py-2 text-[18px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                  isListening
                    ? 'border-[#E9A23B] bg-[#E9A23B] text-[#172B4D]'
                    : 'border-[#087E8B] bg-[#087E8B]/10 text-[#172B4D] hover:bg-[#087E8B]/20'
                }`}
              >
                <Mic className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
                <span>
                  {isListening ? et.controls.listeningVoice : et.controls.voiceAnswer}
                </span>
              </button>
            )}
          </div>

          <p className="mt-2 text-[16px] text-[#525E6B]">
            {et.controls.voicePrivacyNote}
          </p>

          {voiceUnmatched && (
            <p
              role="status"
              className="mt-3 rounded-xl border border-[#E9A23B] bg-[#E9A23B]/15 p-3 text-[17px] font-medium text-[#172B4D]"
            >
              {et.controls.voiceUnmatchedHint}
            </p>
          )}

          {/* Option Buttons */}
          <div
            role="radiogroup"
            aria-label={qCopy.prompt}
            className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            {qCopy.options.map((opt) => {
              const isSelected = selectedValue === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleOptionSelect(currentQuestionId, opt.value)}
                  className={`flex min-h-[56px] cursor-pointer items-center justify-between gap-3 rounded-xl border-2 px-5 py-3 text-left text-[18px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                    isSelected
                      ? 'border-[#087E8B] bg-[#087E8B] text-[#FFFFFF]'
                      : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172B4D] hover:border-[#087E8B]'
                  }`}
                >
                  <span>{opt.label}</span>
                  {isSelected && <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          {/* Typed & Dropdown District Selector when asking Tamil Nadu District */}
          {currentQuestionId === 'district' && (
            <div className="mt-6 space-y-3 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-4">
              <label
                htmlFor="eligibility-district-select"
                className="block text-[18px] font-bold text-[#172B4D]"
              >
                {et.controls.districtSelectLabel}
              </label>

              <input
                type="text"
                aria-label={et.controls.districtTypedFilterPlaceholder}
                placeholder={et.controls.districtTypedFilterPlaceholder}
                value={districtTypedFilter}
                onChange={(event) => {
                  const val = event.target.value;
                  setDistrictTypedFilter(val);
                  const exactMatch = getDistrictsForStateFilter('TN').find(
                    (d) => d.toLowerCase() === val.trim().toLowerCase(),
                  );
                  if (exactMatch) {
                    applyAnswerPatch('district', { district: exactMatch });
                  }
                }}
                className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2.5 text-[18px] text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              />

              <select
                id="eligibility-district-select"
                value={
                  selectedValue &&
                  getDistrictsForStateFilter('TN').includes(selectedValue)
                    ? selectedValue
                    : ''
                }
                onChange={(event) => {
                  if (event.target.value) {
                    applyAnswerPatch('district', { district: event.target.value });
                  }
                }}
                className="min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2.5 text-[18px] text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              >
                <option value="">{et.controls.districtSelectPlaceholder}</option>
                {tnDistricts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Back / Clear Current / Next Controls */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-5">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleBackStep}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-5 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              >
                <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{et.controls.back}</span>
              </button>

              {selectedValue && (
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) =>
                      clearAnswerForQuestion(prev, currentQuestionId),
                    )
                  }
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-2.5 text-[17px] font-semibold text-[#303846] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
                >
                  {et.questions[currentQuestionId].options.at(-1)?.label ?? 'Skip'}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] shadow-sm hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
            >
              <span>
                {isLastStep ? et.controls.viewResults : et.controls.next}
              </span>
              <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // =========================================================================
  // 3. RESULTS PAGE
  // =========================================================================
  const summary = evaluation!;

  function renderResultCard(item: SchemeMatchEvaluation) {
    const content = item.scheme.translations[language];
    const meta = item.scheme.sourceMetadata;
    const isPartiallyVerified = meta.verificationStatus !== 'verified';

    const statusBadgeClass =
      item.status === 'potential_match'
        ? 'bg-[#43866D]/15 text-[#2B5D4A]'
        : item.status === 'more_info_required'
          ? 'bg-[#E9A23B]/20 text-[#172B4D]'
          : item.status === 'info_not_verified'
            ? 'bg-[#E9A23B]/25 text-[#172B4D]'
            : 'bg-[#F8FAFC] text-[#525E6B] ring-1 ring-[#CBD5E1]';

    return (
      <article
        key={item.scheme.id}
        data-testid={`eligibility-result-${item.scheme.id}`}
        className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[16px] font-bold ${statusBadgeClass}`}
            >
              {item.status === 'potential_match' ? (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : item.status === 'criteria_not_matched' ? (
                <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <HelpCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{et.results.statusLabels[item.status]}</span>
            </span>

            <span className="inline-flex items-center rounded-full bg-[#087E8B]/10 px-3 py-1 text-[16px] font-semibold text-[#087E8B]">
              {st.categories[item.scheme.category]}
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[16px] font-semibold ${
                isPartiallyVerified
                  ? 'bg-[#E9A23B]/20 text-[#172B4D]'
                  : 'bg-[#43866D]/10 text-[#2B5D4A]'
              }`}
            >
              {st.verificationLabels[meta.verificationStatus]}
            </span>
          </div>

          <h3 className="text-[22px] font-bold leading-snug text-[#172B4D]">
            {content.name}
          </h3>

          <dl className="space-y-1.5 text-[17px] text-[#303846]">
            <div className="flex items-start gap-2">
              <Building2 className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <div>
                <dt className="sr-only">{et.results.authorityLabel}</dt>
                <dd className="font-semibold text-[#172B4D]">{meta.sourceAuthority}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <div>
                <dt className="sr-only">{et.results.coverageLabel}</dt>
                <dd>{content.coverageLabel}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CalendarCheck2
                className="mt-1 h-5 w-5 shrink-0 text-[#087E8B]"
                aria-hidden="true"
              />
              <div>
                <dt className="sr-only">{et.results.lastVerifiedLabel}</dt>
                <dd>
                  {et.results.lastVerifiedLabel}: <strong>{meta.lastVerifiedDate}</strong>
                </dd>
              </div>
            </div>
          </dl>

          {isPartiallyVerified && (
            <div className="flex items-start gap-2 rounded-xl border border-[#E9A23B] bg-[#E9A23B]/15 p-3 text-[16px] font-medium text-[#172B4D]">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{et.results.partiallyVerifiedWarning}</span>
            </div>
          )}

          {item.status === 'info_not_verified' && (
            <div className="rounded-xl border border-[#E9A23B] bg-[#E9A23B]/15 p-3.5 text-[17px] font-semibold text-[#172B4D]">
              {et.results.unverifiedRuleNotice}
            </div>
          )}

          {item.matchedConditions.length > 0 && (
            <div>
              <h4 className="text-[17px] font-bold text-[#2B5D4A]">
                {et.results.reasonsMatchedHeading}
              </h4>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[17px] text-[#303846]">
                {item.matchedConditions.map((note, idx) => (
                  <li key={`${note.key}-${idx}`}>
                    {formatEligibilityNote(note.key, et, note.detailParams)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.missingConditions.length > 0 && (
            <div>
              <h4 className="text-[17px] font-bold text-[#172B4D]">
                {et.results.missingInfoHeading}
              </h4>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[17px] text-[#525E6B]">
                {item.missingConditions.map((note, idx) => (
                  <li key={`${note.key}-${idx}`}>
                    {formatEligibilityNote(note.key, et, note.detailParams)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.unmatchedConditions.length > 0 && (
            <div>
              <h4 className="text-[17px] font-bold text-[#303846]">
                {et.results.notMatchedReasonsHeading}
              </h4>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[17px] text-[#525E6B]">
                {item.unmatchedConditions.map((note, idx) => (
                  <li key={`${note.key}-${idx}`}>
                    {formatEligibilityNote(note.key, et, note.detailParams)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.localVerificationReminders.length > 0 && (
            <div className="rounded-xl bg-[#F8FAFC] p-3 text-[16px] text-[#303846]">
              <p className="font-bold text-[#172B4D]">{et.results.localChecksHeading}</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {item.localVerificationReminders.map((checkKey) => (
                  <li key={checkKey}>{et.localCheckMessages[checkKey]}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-2.5 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:flex-wrap">
          {(() => {
            const draftSlug =
              (item.status === 'potential_match' ||
                item.status === 'more_info_required') &&
              meta.lifecycleStatus === 'active'
                ? getFormSlugForSchemeId(item.scheme.id)
                : null;
            if (!draftSlug) return null;
            return (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  onNavigate(`/apply/${draftSlug}`);
                }}
                className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#172B4D] px-4 py-2.5 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#233E6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              >
                <Mic className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                <span>{SCHEME_EXPLORER_TRANSLATIONS[language].launchVoiceDraftCta}</span>
              </button>
            );
          })()}

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onNavigate(`/schemes/${item.scheme.slug}`);
            }}
            className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-4 py-2.5 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
          >
            <span>{et.results.viewDetailsCta}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>

          <a
            href={meta.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
          >
            <span>{et.results.officialSourceCta}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-[30px] font-bold leading-tight text-[#172B4D] sm:text-[36px]">
            {et.results.heading}
          </h1>
          {summary.excludedExpiredCount > 0 && (
            <p className="mt-1 text-[17px] text-[#525E6B]">
              {et.results.excludedExpiredNote.replace(
                '{count}',
                String(summary.excludedExpiredCount),
              )}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setPhase('questions');
            }}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{et.controls.editAnswers}</span>
          </button>

          <button
            type="button"
            onClick={handleRestartSession}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#172B4D] px-4 py-2.5 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#233E6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
          >
            <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{et.controls.restart}</span>
          </button>
        </div>
      </div>

      {/* Mandatory Non-Decision Disclaimer Banner */}
      <div
        role="note"
        className="mt-5 flex items-start gap-3 rounded-2xl border-2 border-[#E9A23B] bg-[#E9A23B]/15 p-5 text-[18px] text-[#172B4D]"
      >
        <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#172B4D]" aria-hidden="true" />
        <p className="font-bold leading-relaxed">{et.results.mandatoryDisclaimer}</p>
      </div>

      {/* Match Count Cards & Read Aloud Control */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#43866D]/40 bg-[#FFFFFF] p-5 shadow-sm">
          <p className="text-[17px] font-semibold text-[#525E6B]">
            {et.results.potentialMatchesCountLabel}
          </p>
          <p className="mt-1 text-[32px] font-bold text-[#43866D]">
            {summary.potentialMatches.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm">
          <p className="text-[17px] font-semibold text-[#525E6B]">
            {et.results.moreInfoCountLabel}
          </p>
          <p className="mt-1 text-[32px] font-bold text-[#172B4D]">
            {summary.moreInfoRequired.length}
          </p>
        </div>

        <div className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm">
          <p className="text-[17px] font-semibold text-[#525E6B]">
            {et.results.needsVerificationCountLabel}
          </p>
          <p className="mt-1 text-[32px] font-bold text-[#303846]">
            {summary.infoNotVerified.length}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleReadSummary}
          className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#172B4D] bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
        >
          <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
          <span>{et.results.readSummaryCta}</span>
        </button>

        {isSpeaking && (
          <button
            type="button"
            onClick={stopSpeaking}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#172B4D] px-4 py-2.5 text-[18px] font-bold text-[#FFFFFF]"
          >
            <Square className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
            <span>{et.controls.stopReading}</span>
          </button>
        )}
      </div>

      {/* Section 1: Potential Matches */}
      <section className="mt-8">
        <h2 className="text-[24px] font-bold text-[#172B4D]">
          {et.results.potentialMatchesCountLabel} ({summary.potentialMatches.length})
        </h2>

        {summary.potentialMatches.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm">
            <h3 className="text-[20px] font-bold text-[#172B4D]">
              {et.results.emptyPotentialHeading}
            </h3>
            <p className="mt-2 text-[18px] text-[#303846]">
              {et.results.emptyPotentialBody}
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {summary.potentialMatches.map(renderResultCard)}
          </div>
        )}
      </section>

      {/* Section 2: More Information Required */}
      {summary.moreInfoRequired.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[24px] font-bold text-[#172B4D]">
            {et.results.moreInfoCountLabel} ({summary.moreInfoRequired.length})
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {summary.moreInfoRequired.map(renderResultCard)}
          </div>
        </section>
      )}

      {/* Section 3: Needs Official Verification */}
      {summary.infoNotVerified.length > 0 && (
        <section className="mt-10">
          <h2 className="text-[24px] font-bold text-[#172B4D]">
            {et.results.unverifiedRuleNotice} ({summary.infoNotVerified.length})
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {summary.infoNotVerified.map(renderResultCard)}
          </div>
        </section>
      )}

      {/* Section 4: Expandable Criteria Not Matched */}
      {summary.criteriaNotMatched.length > 0 && (
        <details className="group mt-10 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm">
          <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 text-[20px] font-bold text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]">
            <span>
              {et.results.notMatchedToggleLabel.replace(
                '{count}',
                String(summary.criteriaNotMatched.length),
              )}
            </span>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-[#087E8B] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            {summary.criteriaNotMatched.map(renderResultCard)}
          </div>
        </details>
      )}
    </div>
  );
}
