import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  HelpCircle,
  Info,
  RotateCcw,
  UserCheck,
  Users,
  VolumeX,
  X,
} from 'lucide-react';
import { useConversation } from '../../context/ConversationContext';
import { useLanguage } from '../../context/LanguageContext';
import { formatValueForDisplay } from '../../engine/conversationEngine';
import { HELPER_MODE_TRANSLATIONS } from '../../locales/helperModeTranslations';
import { getBrowserVoiceLimitations } from '../../services/voiceService';
import type { VoicePhase } from '../../types/flow';
import { MicButton } from '../MicButton';
import { Waveform } from '../Waveform';

export function VoiceScreen() {
  const { language, t } = useLanguage();
  const ht = HELPER_MODE_TRANSLATIONS[language];
  const {
    template,
    state,
    currentField,
    currentPrompt,
    confirmationPrompt,
    voicePhase,
    voiceError,
    interimTranscript,
    activeLocale,
    usedFallbackLocale,
    isSpeaking,
    interactionMode,
    setInteractionMode,
    toggleMicrophone,
    replayCurrentPrompt,
    stopSpeaking,
    confirmNo,
    confirmTypedOrPending,
    goToSummary,
    cancelApplication,
  } = useConversation();

  const [typedDraft, setTypedDraft] = useState<string>('');
  const [showSimpleExplanation, setShowSimpleExplanation] = useState(false);

  const activeFieldId = currentField?.id ?? '';
  const pendingValue = state.pendingAnswer?.value ?? '';
  const confirmedExistingValue = activeFieldId
    ? state.confirmedAnswers[activeFieldId] ?? ''
    : '';

  useEffect(() => {
    if (pendingValue) {
      setTypedDraft(pendingValue);
    } else if (interimTranscript) {
      setTypedDraft(interimTranscript);
    } else if (state.status === 'asking' || state.status === 'retry') {
      setTypedDraft(confirmedExistingValue);
    }
  }, [
    activeFieldId,
    confirmedExistingValue,
    interimTranscript,
    pendingValue,
    state.status,
  ]);

  if (!currentField) {
    return null;
  }

  const formTitle = template.title[language];
  const questionCounterText = t.questionCounter
    .replace('{current}', String(state.currentFieldIndex + 1))
    .replace('{total}', String(state.fields.length));

  const progressPercent = Math.round(
    ((state.currentFieldIndex + 1) / state.fields.length) * 100,
  );

  const phaseBanner: Record<
    VoicePhase,
    { label: string; badgeClass: string }
  > = {
    ready: {
      label: t.voiceIdleLabel,
      badgeClass: 'border-[#303846]/20 bg-[#F8FAFC] text-[#303846]',
    },
    speaking: {
      label: t.voiceSpeakingLabel,
      badgeClass: 'border-[#172B4D] bg-[#172B4D] text-[#FFFFFF]',
    },
    listening: {
      label: t.voiceListeningLabel,
      badgeClass: 'border-[#43866D] bg-[#43866D] text-[#FFFFFF]',
    },
    thinking: {
      label: t.voiceThinkingLabel,
      badgeClass: 'border-[#E9A23B] bg-[#E9A23B] text-[#172B4D]',
    },
    error: {
      label: t.voiceErrorLabel,
      badgeClass: 'border-[#E9A23B] bg-[#F8FAFC] text-[#172B4D]',
    },
  };

  const limitations = getBrowserVoiceLimitations();

  const displayAnswer = pendingValue
    ? formatValueForDisplay(currentField, pendingValue)
    : interimTranscript || '';

  const retryNotice =
    state.status === 'retry'
      ? state.retryReason === 'validation' && state.validationError
        ? state.validationError === 'underage' &&
          currentField.validation?.minAgeYears &&
          currentField.validation.minAgeYears !== 60
          ? t.validationErrors.underage.replace(
              '60',
              String(currentField.validation.minAgeYears),
            )
          : t.validationErrors[state.validationError]
        : state.retryReason === 'network-fallback'
          ? t.retryNetworkFallbackMessage
          : state.typedFallbackActive
            ? t.typedFallbackMessage
            : state.retryReason === 'rejected'
              ? t.retryRejectedMessage
              : state.retryReason === 'uncertain'
                ? t.retryUncertainMessage
                : null
      : null;

  function handleRejectClick() {
    setTypedDraft('');
    confirmNo();
  }

  function handleYesClick() {
    confirmTypedOrPending(typedDraft);
  }

  return (
    <section
      aria-labelledby="voice-question-heading"
      className="flex flex-col gap-6"
    >
      {/* Progress & Service Title */}
      <div className="border-b border-[#303846]/15 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[18px] font-semibold text-[#172B4D]">
            {formTitle}
          </p>
          <p className="text-[18px] font-semibold text-[#303846]">
            {questionCounterText}
          </p>
        </div>

        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#303846]/15"
          role="progressbar"
          aria-valuenow={state.currentFieldIndex + 1}
          aria-valuemin={1}
          aria-valuemax={state.fields.length}
        >
          <div
            className="h-full bg-[#172B4D] transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Mode Indicator & Seamless Citizen/Helper Toggle */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 ${
          interactionMode === 'helper'
            ? 'border-[#087E8B] bg-[#FFFFFF]'
            : 'border-[#CBD5E1] bg-[#FFFFFF]'
        }`}
      >
        <div className="flex items-center gap-2.5 text-[17px] font-bold text-[#172B4D]">
          {interactionMode === 'helper' ? (
            <Users className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
          ) : (
            <UserCheck className="h-5 w-5 shrink-0 text-[#172B4D]" aria-hidden="true" />
          )}
          <span>{ht.activeModeLabel[interactionMode]}</span>
        </div>

        <button
          type="button"
          onClick={() =>
            setInteractionMode(
              interactionMode === 'helper' ? 'citizen' : 'helper',
            )
          }
          className="min-h-[48px] cursor-pointer rounded-lg border-2 border-[#172B4D] bg-[#F8FAFC] px-3.5 py-2 text-[16px] font-bold text-[#172B4D] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
        >
          {interactionMode === 'helper'
            ? ht.switchToCitizenLabel
            : ht.switchToHelperLabel}
        </button>
      </div>

      {/* Main Question & Voice Controls */}
      <div className="rounded-xl border border-[#303846]/15 bg-[#FFFFFF] p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[18px] font-semibold text-[#525E6B]">
            {currentField.order}. {currentField.labels[language]}
          </span>
          <span
            role="status"
            className={`inline-flex items-center rounded-full border px-4 py-1 text-[18px] font-semibold ${phaseBanner[voicePhase].badgeClass}`}
          >
            {phaseBanner[voicePhase].label}
          </span>
        </div>

        <h2
          id="voice-question-heading"
          className="mt-4 text-[28px] font-semibold leading-[1.25] text-[#172B4D] sm:text-[32px]"
        >
          {currentPrompt}
        </h2>

        {(interactionMode === 'helper' || showSimpleExplanation) && (
          <div className="mt-4">
            <button
              type="button"
              aria-expanded={showSimpleExplanation}
              onClick={() => setShowSimpleExplanation((prev) => !prev)}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-lg border border-[#087E8B] bg-[#087E8B]/10 px-4 py-2 text-[17px] font-bold text-[#172B4D] hover:bg-[#087E8B]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
            >
              <HelpCircle className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <span>
                {showSimpleExplanation
                  ? ht.hideExplanationLabel
                  : ht.explainQuestionLabel}
              </span>
            </button>

            {showSimpleExplanation && (
              <div className="mt-2.5 rounded-xl border border-[#087E8B]/40 bg-[#F8FAFC] p-4">
                <p className="text-[16px] font-bold text-[#087E8B]">
                  {ht.explanationHeading}
                </p>
                <p className="mt-1 text-[17px] leading-relaxed text-[#172B4D]">
                  {ht.fieldExplanations[currentField.id] ??
                    ht.defaultFieldExplanation}
                </p>
              </div>
            )}
          </div>
        )}

        {state.status === 'confirming' && confirmationPrompt && (
          <div className="mt-4 rounded-lg border-l-4 border-l-[#43866D] bg-[#F8FAFC] px-4 py-3">
            <p className="text-[18px] font-semibold text-[#172B4D]">
              {t.confirmPromptHeading}
            </p>
            <p className="mt-1 text-[18px] text-[#303846]">
              {confirmationPrompt}
            </p>
          </div>
        )}

        <div className="mt-6">
          <Waveform phase={voicePhase} />
        </div>

        <div className="mt-4 flex flex-col items-center gap-3">
          <MicButton phase={voicePhase} onClick={toggleMicrophone} />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={replayCurrentPrompt}
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-[#172B4D]/30 bg-[#F8FAFC] px-5 py-2.5 text-[18px] font-semibold text-[#172B4D] hover:bg-[#F8FAFC]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
            >
              <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.replayLabel}</span>
            </button>

            {isSpeaking && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-[#172B4D] bg-[#FFFFFF] px-5 py-2.5 text-[18px] font-semibold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
              >
                <VolumeX className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{t.stopSpeakingLabel}</span>
              </button>
            )}
          </div>
        </div>

        {usedFallbackLocale && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-lg border border-[#172B4D]/25 bg-[#F8FAFC] p-4 text-[18px] text-[#303846]"
          >
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#172B4D]"
              aria-hidden="true"
            />
            <span>
              {t.fallbackLocaleNotice.replace('{locale}', activeLocale)}
            </span>
          </div>
        )}

        {(voiceError || retryNotice) && (
          <div
            role="alert"
            className="mt-4 flex items-start gap-3 rounded-lg border-2 border-[#E9A23B] bg-[#F8FAFC] p-4 text-[18px] font-medium text-[#303846]"
          >
            <AlertTriangle
              className="mt-0.5 h-6 w-6 shrink-0 text-[#E9A23B]"
              aria-hidden="true"
            />
            <span>
              {retryNotice ?? (voiceError ? t.voiceErrors[voiceError] : '')}
            </span>
          </div>
        )}

        {/* Recognized Answer */}
        <div className="mt-6 border-t border-[#303846]/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`answer-input-${currentField.id}`}
              className="block text-[18px] font-semibold text-[#172B4D]"
            >
              {t.recognizedAnswerLabel}
            </label>
            <span
              className={`inline-flex items-center rounded-full px-3 py-0.5 text-[15px] font-bold ${
                interactionMode === 'helper'
                  ? 'bg-[#E9A23B]/25 text-[#172B4D]'
                  : 'bg-[#F8FAFC] text-[#525E6B]'
              }`}
            >
              {ht.recordingAsLabel[interactionMode]}
            </span>
          </div>

          {currentField.type === 'select' &&
            currentField.options &&
            currentField.options.length > 0 && (
              <div
                role="group"
                aria-label={currentField.labels[language]}
                className="mt-3 flex flex-wrap gap-2.5"
              >
                {currentField.options.map((option) => {
                  const label = option.label[language];
                  const isChosen =
                    typedDraft.trim().toLowerCase() ===
                      option.value.toLowerCase() ||
                    typedDraft.trim().toLowerCase() ===
                      option.label['en-IN'].toLowerCase() ||
                    typedDraft.trim().toLowerCase() === label.toLowerCase();

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => setTypedDraft(label)}
                      className={`min-h-[48px] cursor-pointer rounded-xl border-2 px-4 py-2 text-[17px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] ${
                        isChosen
                          ? 'border-[#172B4D] bg-[#172B4D] text-[#FFFFFF]'
                          : 'border-[#087E8B] bg-[#087E8B]/10 text-[#172B4D] hover:bg-[#087E8B]/20'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}

          {displayAnswer && displayAnswer !== typedDraft && (
            <p className="mt-2 rounded-lg border border-[#43866D]/40 bg-[#F8FAFC] px-4 py-2.5 text-[20px] font-semibold text-[#172B4D]">
              {displayAnswer}
            </p>
          )}

          <input
            id={`answer-input-${currentField.id}`}
            type={currentField.type === 'date' ? 'date' : 'text'}
            value={typedDraft}
            onChange={(event) => setTypedDraft(event.target.value)}
            placeholder={t.noAnswerYetLabel}
            aria-label={t.typeAnswerFallbackLabel}
            className="mt-2 min-h-[56px] w-full rounded-lg border border-[#303846]/25 bg-[#F8FAFC] px-4 py-3 text-[20px] font-semibold text-[#303846] placeholder:font-normal placeholder:text-[#525E6B] focus:border-[#172B4D] focus:bg-[#FFFFFF] focus:outline-2 focus:outline-[#172B4D]"
          />
          <p className="mt-2 text-[18px] text-[#525E6B]">
            {t.typeAnswerFallbackLabel}
          </p>
        </div>

        {/* Large Yes and No Confirmation Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={handleRejectClick}
            className="flex min-h-[64px] items-center justify-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-4 py-3 text-[22px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
          >
            <X className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{t.noLabel}</span>
          </button>

          <button
            type="button"
            onClick={handleYesClick}
            className="flex min-h-[64px] items-center justify-center gap-2 rounded-xl bg-[#43866D] px-4 py-3 text-[22px] font-bold text-[#FFFFFF] hover:bg-[#43866D]/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
          >
            <Check className="h-6 w-6 shrink-0" aria-hidden="true" />
            <span>{t.yesLabel}</span>
          </button>
        </div>
      </div>

      <p className="rounded-lg border border-[#303846]/15 bg-[#FFFFFF] px-4 py-3 text-[18px] leading-[1.5] text-[#303846]">
        {t.voicePrivacyNotice}
        {!limitations.recognitionSupported
          ? ` (${t.voiceErrors['recognition-unavailable']})`
          : ''}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={cancelApplication}
          className="min-h-[48px] rounded-lg px-3 py-2 text-[18px] font-medium text-[#303846] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          {t.cancelApplicationLabel}
        </button>

        <button
          type="button"
          onClick={goToSummary}
          className="min-h-[48px] rounded-lg px-3 py-2 text-[18px] font-semibold text-[#172B4D] underline underline-offset-4 hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          {t.skipToReviewLabel}
        </button>
      </div>
    </section>
  );
}
