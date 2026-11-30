import { ArrowRight, Check } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { SUPPORTED_LANGUAGES } from '../../types/language';

interface LanguageScreenProps {
  onContinue: () => void;
}

export function LanguageScreen({ onContinue }: LanguageScreenProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <section
      aria-labelledby="language-heading"
      className="flex flex-col gap-6"
    >
      <div>
        <h2
          id="language-heading"
          className="text-[30px] font-bold leading-[1.2] tracking-tight text-[#172B4D] sm:text-[34px]"
        >
          {t.selectLanguage}
        </h2>
        <p className="mt-2 text-[18px] leading-[1.55] text-[#303846]">
          {t.languageIntro}
        </p>
      </div>

      <div
        role="radiogroup"
        aria-label={t.selectLanguage}
        className="overflow-hidden rounded-xl border border-[#303846]/20 bg-[#FFFFFF] shadow-xs divide-y divide-[#303846]/15"
      >
        {SUPPORTED_LANGUAGES.map((option) => {
          const isSelected = language === option.code;

          return (
            <button
              key={option.code}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${option.nativeName} (${option.name})`}
              onClick={() => setLanguage(option.code)}
              className={`flex min-h-[72px] w-full items-center justify-between gap-4 border-l-4 px-5 py-3.5 text-left text-[18px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#172B4D] ${
                isSelected
                  ? 'border-l-[#172B4D] bg-[#F8FAFC]'
                  : 'border-l-transparent bg-[#FFFFFF] hover:bg-[#F8FAFC]/60'
              }`}
            >
              <div className="min-w-0">
                <span className="block text-[24px] font-bold leading-snug text-[#172B4D]">
                  {option.nativeName}
                </span>
                <span className="block text-[18px] font-normal text-[#525E6B]">
                  {option.name} · {option.code}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 ${
                  isSelected
                    ? 'border-[#43866D] bg-[#43866D] text-[#FFFFFF]'
                    : 'border-[#525E6B]/45 bg-[#FFFFFF] text-transparent'
                }`}
              >
                <Check className="h-5 w-5" strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="flex min-h-[64px] w-full items-center justify-center gap-3 rounded-xl bg-[#172B4D] px-6 py-4 text-[22px] font-semibold text-[#FFFFFF] transition-colors hover:bg-[#172B4D]/92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
      >
        <span>{t.continueLabel}</span>
        <ArrowRight className="h-6 w-6 shrink-0" aria-hidden="true" />
      </button>
    </section>
  );
}
