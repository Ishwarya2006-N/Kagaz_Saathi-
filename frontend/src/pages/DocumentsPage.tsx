import { ArrowRight, FileCheck2, Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { AppRoute } from '../hooks/useRouter';
import { PLATFORM_TRANSLATIONS } from '../locales/platformTranslations';

interface DocumentsPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function DocumentsPage({ onNavigate }: DocumentsPageProps) {
  const { language } = useLanguage();
  const pt = PLATFORM_TRANSLATIONS[language];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="max-w-3xl space-y-3">
        <h1 className="text-[30px] font-bold leading-tight text-[#172B4D] sm:text-[36px]">
          {pt.documentsSection.heading}
        </h1>
        <p className="text-[19px] leading-relaxed text-[#303846]">
          {pt.documentsSection.subheading}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
        {pt.documentsSection.items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-sm"
          >
            <div className="space-y-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#087E8B]/10 text-[#087E8B]">
                <FileCheck2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-[22px] font-bold text-[#172B4D]">
                {item.title}
              </h2>
              <p className="text-[18px] leading-relaxed text-[#303846]">
                {item.purpose}
              </p>
            </div>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-[#43866D]/30 bg-[#43866D]/10 p-3 text-[16px] font-medium text-[#2B5D4A]">
              <Shield className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{item.privacyNote}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={() => onNavigate('/apply/pension')}
          className="inline-flex min-h-[54px] cursor-pointer items-center gap-2 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
        >
          <span>{pt.hero.primaryCta}</span>
          <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
