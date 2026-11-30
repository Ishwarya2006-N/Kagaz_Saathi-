import { ArrowRight, HelpCircle, Lock, PhoneCall } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { AppRoute } from '../hooks/useRouter';
import { PLATFORM_TRANSLATIONS } from '../locales/platformTranslations';

interface HelpPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HelpPage({ onNavigate }: HelpPageProps) {
  const { language } = useLanguage();
  const pt = PLATFORM_TRANSLATIONS[language];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="space-y-3">
        <h1 className="text-[30px] font-bold leading-tight text-[#172B4D] sm:text-[36px]">
          {pt.helpPage.heading}
        </h1>
        <p className="text-[19px] leading-relaxed text-[#303846]">
          {pt.helpPage.subheading}
        </p>
      </div>

      <div className="mt-8 rounded-2xl border border-[#087E8B]/30 bg-[#087E8B]/10 p-6">
        <div className="flex items-start gap-3">
          <PhoneCall className="mt-1 h-6 w-6 shrink-0 text-[#087E8B]" aria-hidden="true" />
          <p className="text-[18px] leading-relaxed text-[#172B4D]">
            {pt.helpPage.supportNote}
          </p>
        </div>
      </div>

      <section className="mt-8 space-y-4">
        <h2 className="flex items-center gap-2 text-[24px] font-bold text-[#172B4D]">
          <HelpCircle className="h-6 w-6 text-[#087E8B]" aria-hidden="true" />
          <span>{pt.faqSection.heading}</span>
        </h2>

        {pt.faqSection.items.map((faq) => (
          <article
            key={faq.question}
            className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm"
          >
            <h3 className="text-[20px] font-bold text-[#172B4D]">
              {faq.question}
            </h3>
            <p className="mt-2 text-[18px] leading-relaxed text-[#303846]">
              {faq.answer}
            </p>
          </article>
        ))}
      </section>

      <section className="mt-8 rounded-2xl border border-[#CBD5E1] bg-[#172B4D] p-6 text-[#FFFFFF]">
        <div className="flex items-start gap-3">
          <Lock className="mt-1 h-6 w-6 shrink-0 text-[#E9A23B]" aria-hidden="true" />
          <div className="space-y-2">
            <h2 className="text-[22px] font-bold">{pt.privacySection.heading}</h2>
            <p className="text-[18px] leading-relaxed text-[#F8FAFC]/90">
              {pt.privacySection.subheading}
            </p>
          </div>
        </div>
      </section>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => onNavigate('/apply/pension')}
          className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          <span>{pt.hero.primaryCta}</span>
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
