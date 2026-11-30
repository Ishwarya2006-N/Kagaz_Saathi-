import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatValueForDisplay } from '../../engine/conversationEngine';
import {
  isMaskProtectedField,
  maskSensitiveValue,
} from '../../engine/validation';
import { HELPER_MODE_TRANSLATIONS } from '../../locales/helperModeTranslations';
import { PDF_LOCALIZATION } from '../../services/pdfLocalization';
import type { PensionFormValues } from '../../types/flow';
import type { FormTemplate } from '../../types/form';
import { SwarSathiLogo } from '../SwarSathiLogo';

interface CompletionScreenProps {
  template: FormTemplate;
  values: PensionFormValues;
  hadHelperAssistance?: boolean;
  onStartAnother: () => void;
  onCancelApplication?: () => void;
}

export function CompletionScreen({
  template,
  values,
  hadHelperAssistance = false,
  onStartAnother,
  onCancelApplication,
}: CompletionScreenProps) {
  const { language, t } = useLanguage();
  const ht = HELPER_MODE_TRANSLATIONS[language];
  const [includeFullSensitiveNumbers, setIncludeFullSensitiveNumbers] =
    useState(false);
  const [pdfCompleted, setPdfCompleted] = useState(false);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const sortedFields = [...template.fields].sort((a, b) => a.order - b.order);
  const pdfLoc = PDF_LOCALIZATION[language];

  async function handleDownloadPdf() {
    setPdfError(null);
    try {
      const { generatePensionPdf } = await import('../../services/pdfDocument');
      generatePensionPdf(template, values, language, {
        includeFullSensitiveNumbers,
      });
      setPdfCompleted(true);
    } catch {
      setPdfCompleted(false);
      setPdfError(t.pdfFailureMessage);
    }
  }

  function handlePrint() {
    if (typeof window !== 'undefined' && typeof window.print === 'function') {
      window.print();
    }
  }

  return (
    <section
      aria-labelledby="completion-heading"
      className="flex flex-col gap-6"
    >
      <div className="no-print flex items-start gap-4 rounded-xl border border-[#43866D]/40 bg-[#FFFFFF] p-5 shadow-xs">
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#43866D] text-[#FFFFFF]"
        >
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <div>
          <h2
            id="completion-heading"
            className="text-[30px] font-bold leading-[1.2] tracking-tight text-[#172B4D] sm:text-[34px]"
          >
            {t.completionHeading}
          </h2>
          <p className="mt-2 text-[18px] leading-[1.55] text-[#303846]">
            {t.completionSubheading}
          </p>
          {hadHelperAssistance && (
            <p className="mt-2 text-[17px] font-semibold text-[#087E8B]">
              {ht.citizenSafety.reviewConfirmedNote}
            </p>
          )}
        </div>
      </div>

      {/* Printable & Preview Document Sheet */}
      <article
        aria-label={t.documentPreviewLabel}
        className="print-document overflow-hidden rounded-xl border border-[#303846]/25 bg-[#FFFFFF] shadow-xs"
      >
        <div className="border-b-4 border-[#E9A23B] bg-[#172B4D] px-5 py-4 text-[#FFFFFF]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SwarSathiLogo variant="light" size="sm" />
            <span className="text-[18px] font-medium text-[#F8FAFC]">
              {pdfLoc.draftBadge}
            </span>
          </div>
          <h3 className="mt-3 text-[22px] font-bold text-[#FFFFFF]">
            {template.title[language]}
          </h3>
          <div className="print-only mt-2 text-[14px] text-[#F8FAFC]">
            <span>
              {pdfLoc.languageMetaLabel}: {pdfLoc.languageDisplayName}
            </span>
            {' · '}
            <span>
              {pdfLoc.generatedDateMetaLabel}: {new Date().toISOString().slice(0, 10)}
            </span>
          </div>
        </div>

        <dl className="divide-y divide-[#303846]/15 px-5">
          {sortedFields.map((field) => {
            const enteredValue = values[field.id]?.trim() ?? '';
            const displayValue = enteredValue
              ? isMaskProtectedField(field.id, field) && !includeFullSensitiveNumbers
                ? maskSensitiveValue(field.id, enteredValue)
                : formatValueForDisplay(field, enteredValue)
              : '';
            return (
              <div
                key={field.id}
                className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
              >
                <dt className="text-[18px] font-semibold text-[#525E6B] sm:w-1/2">
                  {field.order}. {field.labels[language]}
                </dt>
                <dd className="break-words text-[18px] font-semibold text-[#303846] sm:w-1/2 sm:text-right">
                  {displayValue ||
                    (field.required ? t.notProvidedLabel : pdfLoc.optionalBlankLabel)}
                </dd>
              </div>
            );
          })}
        </dl>

        {template.documentChecklist && template.documentChecklist.length > 0 && (
          <div className="print-document-section border-t border-[#303846]/15 bg-[#F8FAFC] px-5 py-4">
            <p className="text-[18px] font-bold text-[#172B4D]">
              {pdfLoc.documentChecklistHeading}
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-[17px] text-[#303846]">
              {template.documentChecklist.map((docItem) => (
                <li key={docItem['en-IN']}>{docItem[language]}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="print-only print-document-section border-t border-[#303846]/15 bg-[#FFFFFF] px-5 py-4">
          <div className="rounded-lg border border-[#172B4D]/30 bg-[#F8FAFC] p-3.5">
            <p className="text-[16px] font-bold text-[#172B4D]">
              {pdfLoc.declarationHeading}
            </p>
            <p className="mt-1 text-[15px] leading-snug text-[#303846]">
              {template.declarationText?.[language] ?? pdfLoc.declarationBody}
            </p>
          </div>

          <div className="print-only-grid mt-3 grid-cols-2 gap-4">
            <div className="flex h-16 items-end border border-[#303846] p-2">
              <span className="text-[14px] font-semibold text-[#172B4D]">
                {pdfLoc.signatureLabel}
              </span>
            </div>
            <div className="flex h-16 items-end border border-[#303846] p-2">
              <span className="text-[14px] font-semibold text-[#172B4D]">
                {pdfLoc.thumbImpressionLabel}
              </span>
            </div>
          </div>

          <p className="mt-2.5 text-[15px] text-[#303846]">
            {pdfLoc.dateFieldLabel}: ______________________
          </p>
        </div>

        <div className="print-document-section border-t border-[#303846]/15 bg-[#F8FAFC] px-5 py-4">
          {template.officialSourceReference && (
            <p className="mb-3 text-[16px] text-[#303846]">
              <strong className="text-[#172B4D]">
                {pdfLoc.sourceReferenceLabel}:
              </strong>{' '}
              {template.officialSourceReference.authorityName} —{' '}
              <a
                href={template.officialSourceReference.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#087E8B] underline underline-offset-4"
              >
                {template.officialSourceReference.sourceTitle}
              </a>
            </p>
          )}

          <p className="text-[18px] font-semibold text-[#172B4D]">
            {pdfLoc.disclaimerHeading}
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[18px] text-[#303846]">
            {pdfLoc.disclaimerPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="print-only border-t border-[#172B4D]/30 bg-[#FFFFFF] px-5 py-3 text-[13px] text-[#525E6B]">
          {pdfLoc.privacyFooter}
        </div>
      </article>

      {/* Explicit user-controlled option for full sensitive numbers */}
      <div className="no-print rounded-xl border border-[#303846]/20 bg-[#FFFFFF] p-4">
        <label className="flex cursor-pointer items-start gap-3 text-[18px] font-semibold text-[#172B4D]">
          <input
            type="checkbox"
            checked={includeFullSensitiveNumbers}
            onChange={(event) =>
              setIncludeFullSensitiveNumbers(event.target.checked)
            }
            className="mt-1 h-5 w-5 shrink-0 accent-[#172B4D]"
          />
          <span>{t.pdfIncludeFullNumbersLabel}</span>
        </label>

        {includeFullSensitiveNumbers && (
          <div
            role="alert"
            className="mt-3 flex items-start gap-3 rounded-lg border-2 border-[#E9A23B] bg-[#F8FAFC] p-3.5 text-[18px] font-medium text-[#303846]"
          >
            <AlertTriangle
              className="mt-0.5 h-6 w-6 shrink-0 text-[#E9A23B]"
              aria-hidden="true"
            />
            <span>{t.pdfFullNumbersWarning}</span>
          </div>
        )}
      </div>

      {pdfError && (
        <div
          role="alert"
          className="no-print flex items-start gap-3 rounded-xl border-2 border-[#E9A23B] bg-[#FFFFFF] p-4 text-[18px] font-medium text-[#303846]"
        >
          <AlertTriangle
            className="mt-0.5 h-6 w-6 shrink-0 text-[#E9A23B]"
            aria-hidden="true"
          />
          <span>{pdfError}</span>
        </div>
      )}

      {pdfCompleted && (
        <p
          role="status"
          className="no-print rounded-xl border border-[#43866D]/40 bg-[#FFFFFF] px-4 py-3 text-[18px] font-medium text-[#172B4D]"
        >
          {t.pdfSuccessNotice}
        </p>
      )}

      {/* Primary Document Actions */}
      <div className="no-print grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleDownloadPdf}
          className="flex min-h-[64px] items-center justify-center gap-3 rounded-xl bg-[#172B4D] px-5 py-4 text-[20px] font-bold text-[#FFFFFF] hover:bg-[#172B4D]/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          <Download className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.downloadPdfLabel}</span>
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="flex min-h-[64px] items-center justify-center gap-3 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-5 py-4 text-[20px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          <Printer className="h-6 w-6 shrink-0" aria-hidden="true" />
          <span>{t.printLabel}</span>
        </button>
      </div>

      <p className="no-print text-[18px] leading-[1.5] text-[#303846]">
        {t.printShapingHint}
      </p>

      <button
        type="button"
        onClick={onStartAnother}
        className="no-print flex min-h-[60px] w-full items-center justify-center gap-3 rounded-xl border border-[#303846]/25 bg-[#FFFFFF] px-5 py-3.5 text-[20px] font-semibold text-[#303846] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
      >
        <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{t.startAnotherLabel}</span>
      </button>

      {onCancelApplication && (
        <button
          type="button"
          onClick={onCancelApplication}
          className="no-print flex min-h-[52px] w-full items-center justify-center rounded-xl border border-[#303846]/25 bg-[#F8FAFC] px-5 py-3 text-[18px] font-semibold text-[#303846] hover:bg-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          {t.cancelApplicationLabel}
        </button>
      )}
    </section>
  );
}
