import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  EyeOff,
  Pencil,
  ShieldCheck,
  Square,
  UserCheck,
  Users,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatValueForDisplay } from '../../engine/conversationEngine';
import {
  isMaskProtectedField,
  maskSensitiveValue,
  validateAllPensionFields,
  type AllFieldsValidationResult,
} from '../../engine/validation';
import { HELPER_MODE_TRANSLATIONS } from '../../locales/helperModeTranslations';
import type { FormTemplate } from '../../types/form';
import type {
  AnswerActor,
  InteractionMode,
  PensionFormValues,
  VoicePhase,
} from '../../types/flow';
import { MicButton } from '../MicButton';

interface ReviewScreenProps {
  template: FormTemplate;
  values: PensionFormValues;
  validation?: AllFieldsValidationResult;
  interactionMode?: InteractionMode;
  answerAttribution?: Record<string, AnswerActor>;
  citizenFinalConfirmed?: boolean;
  hasHelperAssistedFields?: boolean;
  onChangeMode?: (mode: InteractionMode) => void;
  onToggleCitizenFinalConfirmed?: (confirmed: boolean) => void;
  onReadSummaryAloud?: (speechText: string) => void;
  onStopReadingAloud?: () => void;
  isSpeakingSummary?: boolean;
  onEditField: (fieldIndex: number) => void;
  onConfirmApplication: () => void;
  onCancelApplication?: () => void;
  voicePhase?: VoicePhase;
  onToggleVoiceCommand?: () => void;
}

export function ReviewScreen({
  template,
  values,
  validation,
  interactionMode = 'citizen',
  answerAttribution = {},
  citizenFinalConfirmed = false,
  hasHelperAssistedFields = false,
  onChangeMode,
  onToggleCitizenFinalConfirmed,
  onReadSummaryAloud,
  onStopReadingAloud,
  isSpeakingSummary = false,
  onEditField,
  onConfirmApplication,
  onCancelApplication,
  voicePhase = 'ready',
  onToggleVoiceCommand,
}: ReviewScreenProps) {
  const { language, t } = useLanguage();
  const ht = HELPER_MODE_TRANSLATIONS[language];
  const [revealedFields, setRevealedFields] = useState<Record<string, boolean>>({});
  const sortedFields = [...template.fields].sort((a, b) => a.order - b.order);

  const requiresCitizenHandoff =
    hasHelperAssistedFields && interactionMode !== 'citizen';
  const requiresExplicitCitizenCheck = hasHelperAssistedFields;
  const canConfirmFinalApplication =
    activeValidationOrFallback(validation, sortedFields, values).isValid &&
    (!hasHelperAssistedFields ||
      (interactionMode === 'citizen' && citizenFinalConfirmed));

  function handleReadAllAnswers() {
    if (!onReadSummaryAloud) return;
    const spokenLines = sortedFields.map((field) => {
      const rawValue = values[field.id]?.trim() ?? '';
      if (!rawValue) {
        return `${field.labels[language]}: ${t.notProvidedLabel}.`;
      }
      const safeValue = isMaskProtectedField(field.id, field)
        ? maskSensitiveValue(field.id, rawValue)
        : formatValueForDisplay(field, rawValue);
      return `${field.labels[language]}: ${safeValue}.`;
    });
    onReadSummaryAloud(
      `${ht.citizenSafety.summarySpeechPrefix} ${spokenLines.join(' ')}`,
    );
  }

function activeValidationOrFallback(
  validation: AllFieldsValidationResult | undefined,
  sortedFields: FormTemplate['fields'],
  values: PensionFormValues,
): AllFieldsValidationResult {
  return validation ?? validateAllPensionFields(sortedFields, values);
}

  const activeValidation = activeValidationOrFallback(
    validation,
    sortedFields,
    values,
  );

  const invalidByFieldId = new Map(
    activeValidation.invalidFields.map((item) => [item.field.id, item.errorCode]),
  );

  function toggleReveal(fieldId: string) {
    setRevealedFields((prev) => ({
      ...prev,
      [fieldId]: !prev[fieldId],
    }));
  }

  return (
    <section
      aria-labelledby="review-heading"
      className="flex flex-col gap-6"
    >
      <div>
        <h2
          id="review-heading"
          className="text-[30px] font-bold leading-[1.2] tracking-tight text-[#172B4D] sm:text-[34px]"
        >
          {t.reviewHeading}
        </h2>
        <p className="mt-2 text-[18px] leading-[1.55] text-[#303846]">
          {t.reviewSubheading}
        </p>

        {onReadSummaryAloud && (
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleReadAllAnswers}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#087E8B] bg-[#087E8B]/10 px-4 py-2 text-[17px] font-bold text-[#172B4D] hover:bg-[#087E8B]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
            >
              <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <span>{ht.citizenSafety.readAllAloudLabel}</span>
            </button>

            {isSpeakingSummary && onStopReadingAloud && (
              <button
                type="button"
                onClick={onStopReadingAloud}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-4 py-2 text-[17px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
              >
                <Square className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                <span>{ht.citizenSafety.stopReadingAloudLabel}</span>
              </button>
            )}
          </div>
        )}
      </div>

      {requiresCitizenHandoff && (
        <div
          role="alert"
          className="rounded-xl border-2 border-[#E9A23B] bg-[#FFFFFF] p-5 shadow-xs"
        >
          <div className="flex items-start gap-3">
            <Users
              className="mt-0.5 h-6 w-6 shrink-0 text-[#087E8B]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-[20px] font-bold text-[#172B4D]">
                {ht.citizenSafety.helperCannotConfirmTitle}
              </h3>
              <p className="mt-1 text-[18px] leading-relaxed text-[#303846]">
                {ht.citizenSafety.helperCannotConfirmBody}
              </p>
              {onChangeMode && (
                <button
                  type="button"
                  onClick={() => onChangeMode('citizen')}
                  className="mt-4 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-5 py-2.5 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
                >
                  <UserCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{ht.citizenSafety.handoverToCitizenCta}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {!activeValidation.isValid && (
        <div
          role="alert"
          className="rounded-xl border-2 border-[#E9A23B] bg-[#FFFFFF] p-5 shadow-xs"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-6 w-6 shrink-0 text-[#E9A23B]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-[20px] font-bold text-[#172B4D]">
                {t.reviewBlockedHeading}
              </h3>
              <p className="mt-1 text-[18px] text-[#303846]">
                {t.reviewBlockedSubheading}
              </p>

              <ul className="mt-3 space-y-2">
                {activeValidation.invalidFields.map(({ field, errorCode }) => (
                  <li
                    key={field.id}
                    className="text-[18px] text-[#303846]"
                  >
                    <span className="font-semibold text-[#172B4D]">
                      {field.order}. {field.labels[language]}:
                    </span>{' '}
                    <span>{t.validationErrors[errorCode]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-[#303846]/20 border-t-4 border-t-[#172B4D] bg-[#FFFFFF] shadow-xs divide-y divide-[#303846]/15">
        {sortedFields.map((field, index) => {
          const rawValue = values[field.id]?.trim() ?? '';
          const isMaskedField = isMaskProtectedField(field.id, field);
          const isRevealed = Boolean(revealedFields[field.id]);
          const fieldError = invalidByFieldId.get(field.id);

          const displayValue = rawValue
            ? isMaskedField && !isRevealed
              ? maskSensitiveValue(field.id, rawValue)
              : formatValueForDisplay(field, rawValue)
            : '';

          return (
            <div
              key={field.id}
              className={`flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between ${
                fieldError ? 'bg-[#F8FAFC]/70' : ''
              }`}
            >
              <div className="min-w-0 flex-1">
                <p className="text-[18px] font-semibold text-[#525E6B]">
                  {field.order}. {field.labels[language]}
                </p>
                {hasHelperAssistedFields && rawValue && (
                  <span
                    className={`mt-1 inline-flex items-center rounded-full px-3 py-0.5 text-[15px] font-bold ${
                      answerAttribution[field.id] === 'helper'
                        ? 'bg-[#E9A23B]/25 text-[#172B4D]'
                        : 'bg-[#43866D]/15 text-[#2B5D4A]'
                    }`}
                  >
                    {
                      ht.enteredByBadge[
                        answerAttribution[field.id] === 'helper'
                          ? 'helper'
                          : 'citizen'
                      ]
                    }
                  </span>
                )}
                <p
                  className={`mt-1 break-words text-[20px] font-semibold ${
                    displayValue ? 'text-[#303846]' : 'text-[#525E6B]'
                  }`}
                >
                  {displayValue || t.notProvidedLabel}
                </p>
                {fieldError && (
                  <p className="mt-1 text-[18px] font-medium text-[#172B4D]">
                    {fieldError === 'underage' &&
                    field.validation?.minAgeYears &&
                    field.validation.minAgeYears !== 60
                      ? t.validationErrors.underage.replace(
                          '60',
                          String(field.validation.minAgeYears),
                        )
                      : t.validationErrors[fieldError]}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                {isMaskedField && rawValue && (
                  <button
                    type="button"
                    onClick={() => toggleReveal(field.id)}
                    aria-label={`${isRevealed ? t.hideValueLabel : t.showValueLabel} ${field.labels[language]}`}
                    className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#303846]/25 bg-[#F8FAFC] px-3.5 py-2 text-[18px] font-semibold text-[#303846] hover:bg-[#F8FAFC]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
                  >
                    {isRevealed ? (
                      <EyeOff className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{isRevealed ? t.hideValueLabel : t.showValueLabel}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onEditField(index)}
                  aria-label={`${t.changeActionLabel} ${field.labels[language]}`}
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#172B4D] bg-[#FFFFFF] px-4 py-2 text-[18px] font-semibold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
                >
                  <Pencil className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.changeActionLabel}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {onToggleVoiceCommand && (
        <div className="flex flex-col gap-3 rounded-xl border border-[#303846]/15 bg-[#FFFFFF] p-4">
          <p className="text-[18px] text-[#303846]">
            {t.reviewVoiceCommandHint}
          </p>
          <MicButton phase={voicePhase} onClick={onToggleVoiceCommand} />
        </div>
      )}

      {requiresExplicitCitizenCheck && interactionMode === 'citizen' && (
        <div className="rounded-xl border-2 border-[#087E8B] bg-[#FFFFFF] p-5 shadow-xs">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-6 w-6 shrink-0 text-[#43866D]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <h3 className="text-[20px] font-bold text-[#172B4D]">
                {ht.citizenSafety.citizenReviewTitle}
              </h3>
              <p className="mt-1 text-[18px] leading-relaxed text-[#303846]">
                {ht.citizenSafety.citizenReviewBody}
              </p>

              <label className="mt-4 flex min-h-[48px] cursor-pointer items-start gap-3 rounded-lg bg-[#F8FAFC] p-3.5 text-[18px] font-semibold text-[#172B4D]">
                <input
                  type="checkbox"
                  checked={citizenFinalConfirmed}
                  onChange={(event) =>
                    onToggleCitizenFinalConfirmed?.(event.target.checked)
                  }
                  className="mt-1 h-5 w-5 shrink-0 accent-[#43866D]"
                />
                <span>{ht.citizenSafety.checkboxLabel}</span>
              </label>

              <p className="mt-2.5 text-[16px] text-[#525E6B]">
                {ht.citizenSafety.privacyNoProfileNote}
              </p>
            </div>
          </div>
        </div>
      )}

      {!canConfirmFinalApplication &&
        activeValidation.isValid &&
        hasHelperAssistedFields && (
          <p
            role="status"
            className="rounded-xl border border-[#E9A23B] bg-[#E9A23B]/15 px-4 py-3 text-[17px] font-semibold text-[#172B4D]"
          >
            {ht.citizenSafety.helperBlockedWarning}
          </p>
        )}

      <button
        type="button"
        onClick={onConfirmApplication}
        disabled={!canConfirmFinalApplication}
        className="flex min-h-[68px] w-full items-center justify-center gap-3 rounded-xl bg-[#43866D] px-6 py-4 text-[22px] font-bold text-[#FFFFFF] transition-colors hover:bg-[#43866D]/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] disabled:cursor-not-allowed disabled:bg-[#525E6B] sm:text-[24px]"
      >
        <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
        <span>{t.confirmApplicationLabel}</span>
      </button>

      {onCancelApplication && (
        <button
          type="button"
          onClick={onCancelApplication}
          className="flex min-h-[52px] w-full items-center justify-center rounded-xl border border-[#303846]/25 bg-[#FFFFFF] px-5 py-3 text-[18px] font-semibold text-[#303846] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          {t.cancelApplicationLabel}
        </button>
      )}
    </section>
  );
}
