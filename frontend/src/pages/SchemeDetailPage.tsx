import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ExternalLink,
  FileText,
  Landmark,
  MapPin,
  Mic,
  Square,
  Users,
  Volume2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getFormSlugForSchemeId } from '../data/formsRegistry';
import { getSchemeByIdOrSlug } from '../data/schemesRepository';
import type { AppRoute } from '../hooks/useRouter';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { SCHEME_EXPLORER_TRANSLATIONS } from '../locales/schemeExplorerTranslations';

interface SchemeDetailPageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
}

export function SchemeDetailPage({ slug, onNavigate }: SchemeDetailPageProps) {
  const { language } = useLanguage();
  const et = SCHEME_EXPLORER_TRANSLATIONS[language];
  const scheme = getSchemeByIdOrSlug(slug);
  const { isSpeaking, speak, stopSpeaking } = useSpeechSynthesis(language);

  if (!scheme) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-8 shadow-sm">
          <h1 className="text-[28px] font-bold text-[#172B4D]">
            {et.notFoundHeading}
          </h1>
          <p className="mt-3 text-[18px] text-[#303846]">{et.notFoundBody}</p>
          <button
            type="button"
            onClick={() => onNavigate('/schemes')}
            className="mt-6 inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-5 py-3 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
          >
            <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{et.backToExplorerCta}</span>
          </button>
        </div>
      </div>
    );
  }

  const content = scheme.translations[language];
  const { sourceMetadata } = scheme;
  const isExpired = sourceMetadata.lifecycleStatus === 'expired';
  const isVerified = sourceMetadata.verificationStatus === 'verified';

  function handleReadDescription() {
    speak(`${content.name}. ${content.summary}`);
  }

  function handleReadEligibility() {
    speak(
      `${content.simpleEligibilityExplanation} ${content.eligibilityRules.join(' ')}`,
    );
  }

  function handleReadDocuments() {
    speak(
      `${et.sectionTitles.requiredDocuments}: ${content.requiredDocuments.join(', ')}`,
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <button
        type="button"
        onClick={() => {
          stopSpeaking();
          onNavigate('/schemes');
        }}
        className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-4 py-2 text-[18px] font-bold text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
      >
        <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
        <span>{et.backToExplorerCta}</span>
      </button>

      {/* Expired Scheme Guard Banner */}
      {isExpired && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-[#B91C1C] bg-[#FEE2E2] p-5 text-[#7F1D1D]"
        >
          <AlertTriangle className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
          <div>
            <h2 className="text-[21px] font-bold">{et.expiredBannerTitle}</h2>
            <p className="mt-1 text-[18px] leading-relaxed">
              {et.expiredBannerBody}
              {sourceMetadata.expiryDate ? ` (${sourceMetadata.expiryDate})` : ''}
            </p>
          </div>
        </div>
      )}

      {/* Unverified / Partial Verification Warning */}
      {(!isVerified || content.benefits === null) && !isExpired && (
        <div
          role="status"
          className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-[#E9A23B] bg-[#E9A23B]/15 p-5 text-[#172B4D]"
        >
          <AlertTriangle className="mt-1 h-6 w-6 shrink-0 text-[#172B4D]" aria-hidden="true" />
          <div>
            <h2 className="text-[21px] font-bold">{et.unverifiedWarningTitle}</h2>
            <p className="mt-1 text-[18px] leading-relaxed">
              {et.unverifiedWarningBody}
            </p>
          </div>
        </div>
      )}

      {/* Main Header Card */}
      <section className="mt-6 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-[#172B4D]/10 px-3.5 py-1 text-[17px] font-bold text-[#172B4D]">
            {et.jurisdictions[scheme.jurisdiction]}
          </span>
          <span className="inline-flex items-center rounded-full bg-[#087E8B]/10 px-3.5 py-1 text-[17px] font-semibold text-[#087E8B]">
            {et.categories[scheme.category]}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[17px] font-semibold ${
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
            <span>{et.verificationLabels[sourceMetadata.verificationStatus]}</span>
          </span>
        </div>

        <h1 className="mt-4 text-[28px] font-bold leading-tight text-[#172B4D] sm:text-[34px]">
          {content.name}
        </h1>

        <p className="mt-3 text-[19px] leading-relaxed text-[#303846]">
          {content.summary}
        </p>

        {/* Voice Assistance Buttons */}
        <div className="mt-6 space-y-3 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-4 sm:p-5">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleReadDescription}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#172B4D] bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <span>{et.voiceButtons.readDescription}</span>
            </button>

            <button
              type="button"
              onClick={handleReadEligibility}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#172B4D] bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <span>{et.voiceButtons.readEligibility}</span>
            </button>

            <button
              type="button"
              onClick={handleReadDocuments}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl border border-[#172B4D] bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
            >
              <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
              <span>{et.voiceButtons.readDocuments}</span>
            </button>

            {isSpeaking && (
              <button
                type="button"
                onClick={stopSpeaking}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-xl bg-[#172B4D] px-4 py-2.5 text-[18px] font-bold text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              >
                <Square className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                <span>{et.voiceButtons.stopReading}</span>
              </button>
            )}
          </div>
          <p className="text-[16px] text-[#525E6B]">
            {et.voiceButtons.typedAlternativeHint}
          </p>
        </div>

        {/* Key Metadata Grid */}
        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E2E8F0] pt-6 md:grid-cols-3">
          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <dt className="flex items-center gap-2 text-[16px] font-bold text-[#525E6B]">
              <Building2 className="h-5 w-5 text-[#087E8B]" aria-hidden="true" />
              <span>{et.sectionTitles.department}</span>
            </dt>
            <dd className="mt-1.5 text-[18px] font-semibold text-[#172B4D]">
              {content.department}
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <dt className="flex items-center gap-2 text-[16px] font-bold text-[#525E6B]">
              <MapPin className="h-5 w-5 text-[#087E8B]" aria-hidden="true" />
              <span>{et.sectionTitles.coverage}</span>
            </dt>
            <dd className="mt-1.5 text-[18px] font-semibold text-[#172B4D]">
              {content.coverageLabel}
            </dd>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] p-4">
            <dt className="flex items-center gap-2 text-[16px] font-bold text-[#525E6B]">
              <Users className="h-5 w-5 text-[#087E8B]" aria-hidden="true" />
              <span>{et.sectionTitles.beneficiaryGroup}</span>
            </dt>
            <dd className="mt-1.5 text-[18px] font-semibold text-[#172B4D]">
              {content.beneficiaryLabel}
            </dd>
          </div>
        </dl>
      </section>

      {/* Eligibility & Benefits */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-[22px] font-bold text-[#172B4D]">
            {et.sectionTitles.simpleEligibility}
          </h2>
          <p className="mt-3 rounded-xl border border-[#087E8B]/25 bg-[#087E8B]/10 p-4 text-[18px] leading-relaxed text-[#172B4D]">
            {content.simpleEligibilityExplanation}
          </p>

          <h3 className="mt-5 text-[20px] font-bold text-[#172B4D]">
            {et.sectionTitles.eligibilityRules}
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-6 text-[18px] leading-relaxed text-[#303846]">
            {content.eligibilityRules.map((rule) => (
              <li key={rule}>{rule}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-[22px] font-bold text-[#172B4D]">
            {et.sectionTitles.benefits}
          </h2>
          {content.benefits && sourceMetadata.benefitsVerified ? (
            <ul className="mt-4 list-disc space-y-2.5 pl-6 text-[18px] leading-relaxed text-[#303846]">
              {content.benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#E9A23B] bg-[#E9A23B]/15 p-4 text-[18px] text-[#172B4D]">
              <AlertTriangle className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>{et.unverifiedWarningTitle}:</strong> {et.unverifiedWarningBody}
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Required Documents & Application Steps */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-[22px] font-bold text-[#172B4D]">
            <FileText className="h-6 w-6 text-[#087E8B]" aria-hidden="true" />
            <span>{et.sectionTitles.requiredDocuments}</span>
          </h2>
          <ul className="mt-4 list-disc space-y-2.5 pl-6 text-[18px] leading-relaxed text-[#303846]">
            {content.requiredDocuments.map((doc) => (
              <li key={doc}>{doc}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm">
          <h2 className="text-[22px] font-bold text-[#172B4D]">
            {et.sectionTitles.applicationProcess}
          </h2>
          <ol className="mt-4 list-decimal space-y-2.5 pl-6 text-[18px] leading-relaxed text-[#303846]">
            {content.applicationProcess.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>

          {(() => {
            const draftSlug = getFormSlugForSchemeId(scheme.id);
            if (!draftSlug || isExpired) return null;
            return (
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  onNavigate(`/apply/${draftSlug}`);
                }}
                className="mt-6 inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#087E8B] px-5 py-3 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
              >
                <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{et.launchVoiceDraftCta}</span>
              </button>
            );
          })()}
        </section>
      </div>

      {/* Official Portals & Source Verification Provenance */}
      <section className="mt-6 rounded-2xl border border-[#172B4D]/25 bg-[#172B4D] p-6 text-[#FFFFFF] shadow-sm sm:p-8">
        <h2 className="flex items-center gap-2 text-[22px] font-bold">
          <Landmark className="h-6 w-6 text-[#E9A23B]" aria-hidden="true" />
          <span>{et.sectionTitles.officialLinks}</span>
        </h2>

        <dl className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 p-4">
            <dt className="text-[16px] font-semibold text-[#E9A23B]">
              {et.sectionTitles.sourceAuthority}
            </dt>
            <dd className="mt-1 text-[18px] font-medium text-[#FFFFFF]">
              {sourceMetadata.sourceAuthority}
            </dd>
          </div>

          <div className="rounded-xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 p-4">
            <dt className="flex items-center gap-2 text-[16px] font-semibold text-[#E9A23B]">
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>{et.sectionTitles.lastVerifiedDate}</span>
            </dt>
            <dd className="mt-1 text-[18px] font-medium text-[#FFFFFF]">
              {sourceMetadata.lastVerifiedDate} —{' '}
              {et.verificationLabels[sourceMetadata.verificationStatus]}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap gap-4">
          {!isExpired && (
            <a
              href={sourceMetadata.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#087E8B] px-5 py-3 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              <span>{et.sectionTitles.officialWebsite}</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}

          <a
            href={sourceMetadata.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-[#FFFFFF]/40 bg-[#FFFFFF]/10 px-5 py-3 text-[18px] font-bold text-[#FFFFFF] hover:bg-[#FFFFFF]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
          >
            <span>{et.sectionTitles.officialSource}</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
