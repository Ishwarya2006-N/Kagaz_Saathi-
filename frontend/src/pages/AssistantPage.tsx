import { ArrowRight, Mic, Square, Volume2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { AppRoute } from '../hooks/useRouter';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { PLATFORM_TRANSLATIONS } from '../locales/platformTranslations';

interface AssistantPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function AssistantPage({ onNavigate }: AssistantPageProps) {
  const { language } = useLanguage();
  const pt = PLATFORM_TRANSLATIONS[language];
  const { isSpeaking, speak, stopSpeaking } = useSpeechSynthesis(language);

  function handleToggleSample() {
    if (isSpeaking) {
      stopSpeaking();
    } else {
      speak(pt.assistantPage.sampleSpeechText);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-[30px] font-bold leading-tight text-[#172B4D] sm:text-[36px]">
          {pt.assistantPage.heading}
        </h1>
        <p className="text-[19px] leading-relaxed text-[#303846]">
          {pt.assistantPage.subheading}
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm sm:p-8">
        <p className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-[19px] leading-relaxed text-[#172B4D]">
          &ldquo;{pt.assistantPage.sampleSpeechText}&rdquo;
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleToggleSample}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-5 py-3 text-[18px] font-bold text-[#172B4D] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
          >
            {isSpeaking ? (
              <Square className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5 shrink-0 text-[#087E8B]" aria-hidden="true" />
            )}
            <span>
              {isSpeaking
                ? pt.assistantPage.stopSampleCta
                : pt.assistantPage.listenSampleCta}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('/apply/pension')}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
          >
            <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{pt.assistantPage.launchPensionCta}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="text-[24px] font-bold text-[#172B4D]">
          {pt.assistantPage.supportedCommandsHeading}
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pt.assistantPage.commands.map((cmd) => (
            <div
              key={cmd.label}
              className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm"
            >
              <p className="text-[19px] font-bold text-[#172B4D]">{cmd.label}</p>
              <p className="mt-2 text-[18px] font-medium text-[#087E8B]">
                &ldquo;{cmd.phrase}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
