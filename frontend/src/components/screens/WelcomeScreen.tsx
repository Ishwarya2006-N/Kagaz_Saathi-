import { Check, Mic, ShieldCheck, UserCheck, Users } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { HELPER_MODE_TRANSLATIONS } from '../../locales/helperModeTranslations';
import type { InteractionMode } from '../../types/flow';
import type { FormTemplate } from '../../types/form';
import { SwarSathiLogo } from '../SwarSathiLogo';

interface WelcomeScreenProps {
  template: FormTemplate;
  interactionMode?: InteractionMode;
  onChangeMode?: (mode: InteractionMode) => void;
  onStartSpeaking: () => void;
  onGoToReview: () => void;
  onChangeLanguage: () => void;
}

export function WelcomeScreen({
  template,
  interactionMode = 'citizen',
  onChangeMode,
  onStartSpeaking,
  onGoToReview,
  onChangeLanguage,
}: WelcomeScreenProps) {
  const { language, t } = useLanguage();
  const ht = HELPER_MODE_TRANSLATIONS[language];

  return (
    <section
      aria-labelledby="welcome-heading"
      className="flex flex-col gap-6"
    >
      <div className="rounded-xl border border-[#303846]/15 bg-[#FFFFFF] p-6 shadow-xs">
        <div className="mb-4 border-b border-[#303846]/10 pb-4">
          <SwarSathiLogo variant="dark" size="sm" />
        </div>

        <h2
          id="welcome-heading"
          className="text-[30px] font-bold leading-[1.2] tracking-tight text-[#172B4D] sm:text-[34px]"
        >
          {t.welcomeHeading}
        </h2>

        <p className="mt-3 text-[18px] leading-[1.55] text-[#303846]">
          {t.welcomeExplanation}
        </p>
      </div>

      <div className="rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] p-5 shadow-xs">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[18px] font-medium text-[#525E6B]">
              {t.selectedServiceLabel}
            </p>
            <h3 className="mt-1 text-[24px] font-bold leading-snug text-[#172B4D]">
              {template.title[language]}
            </h3>
            <p className="mt-1 text-[18px] text-[#303846]">
              {template.fields.length === 9 && template.id === 'old-age-pension'
                ? t.pensionSummary
                : t.pensionSummary.replace('9', String(template.fields.length))}
            </p>
            {template.id !== 'old-age-pension' && (
              <p className="mt-2 text-[17px] leading-relaxed text-[#525E6B]">
                {template.description[language]}
              </p>
            )}
          </div>

          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#43866D] text-[#FFFFFF]"
          >
            <Check className="h-5 w-5" strokeWidth={3} />
          </span>
        </div>
      </div>

      {onChangeMode && (
        <div className="rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] p-4 shadow-xs">
          <p className="text-[18px] font-bold text-[#172B4D]">
            {ht.modeHeading}
          </p>
          <p className="mt-1 text-[16px] text-[#525E6B]">{ht.noLoginNotice}</p>

          <div
            role="radiogroup"
            aria-label={ht.modeHeading}
            className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"
          >
            <button
              type="button"
              role="radio"
              aria-checked={interactionMode === 'citizen'}
              onClick={() => onChangeMode('citizen')}
              className={`flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-xl border-2 px-4 py-3 text-left text-[18px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] ${
                interactionMode === 'citizen'
                  ? 'border-[#172B4D] bg-[#172B4D] text-[#FFFFFF]'
                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172B4D] hover:border-[#087E8B]'
              }`}
            >
              <UserCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{ht.citizenMode.label}</span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={interactionMode === 'helper'}
              onClick={() => onChangeMode('helper')}
              className={`flex min-h-[56px] cursor-pointer items-center gap-2.5 rounded-xl border-2 px-4 py-3 text-left text-[18px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] ${
                interactionMode === 'helper'
                  ? 'border-[#087E8B] bg-[#087E8B] text-[#FFFFFF]'
                  : 'border-[#CBD5E1] bg-[#F8FAFC] text-[#172B4D] hover:border-[#087E8B]'
              }`}
            >
              <Users className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{ht.helperMode.label}</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onStartSpeaking}
        className="flex min-h-[76px] w-full items-center justify-center gap-4 rounded-xl bg-[#172B4D] px-6 py-4 text-[22px] font-bold text-[#FFFFFF] transition-colors hover:bg-[#172B4D]/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] sm:text-[24px]"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E9A23B] text-[#172B4D]">
          <Mic className="h-6 w-6" aria-hidden="true" />
        </span>
        <span>{t.startSpeakingLabel}</span>
      </button>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onChangeLanguage}
          className="rounded-lg border border-[#303846]/25 bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-medium text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          {t.changeLanguageLabel}
        </button>

        <button
          type="button"
          onClick={onGoToReview}
          className="rounded-lg border border-[#303846]/25 bg-[#FFFFFF] px-4 py-2.5 text-[18px] font-medium text-[#172B4D] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          {t.reviewShortcutLabel}
        </button>
      </div>

      <aside
        aria-label="Privacy Notice"
        className="flex items-start gap-3 rounded-xl border border-[#43866D]/35 bg-[#FFFFFF] p-4"
      >
        <ShieldCheck
          className="mt-0.5 h-6 w-6 shrink-0 text-[#43866D]"
          aria-hidden="true"
        />
        <p className="text-[18px] leading-[1.5] text-[#303846]">
          {t.privacyNote}
        </p>
      </aside>
    </section>
  );
}
