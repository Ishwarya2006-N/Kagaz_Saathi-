import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Globe,
  HeartHandshake,
  Lock,
  Mic,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import citizenHeroPhoto from '../assets/images/citizen-hero.jpg';
import { useLanguage } from '../context/LanguageContext';
import type { AppRoute } from '../hooks/useRouter';
import { PLATFORM_TRANSLATIONS } from '../locales/platformTranslations';
import { SUPPORTED_LANGUAGES } from '../types/language';

interface LandingPageProps {
  onNavigate: (route: AppRoute) => void;
}

const SERVICE_ICONS = {
  'old-age': UserCheck,
  widow: HeartHandshake,
  disability: ShieldCheck,
  other: Users,
} as const;

export function LandingPage({ onNavigate }: LandingPageProps) {
  const { language, setLanguage } = useLanguage();
  const pt = PLATFORM_TRANSLATIONS[language];

  return (
    <div>
      {/* Hero Section */}
      <section className="border-b border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-flex min-h-[36px] items-center rounded-full border border-[#087E8B]/30 bg-[#087E8B]/10 px-4 py-1.5 text-[18px] font-semibold text-[#087E8B]">
              {pt.hero.badge}
            </span>

            <h1 className="text-[32px] font-bold leading-tight tracking-tight text-[#172B4D] sm:text-[42px]">
              {pt.hero.heading}
            </h1>

            <p className="text-[19px] leading-relaxed text-[#303846]">
              {pt.hero.subheading}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onNavigate('/apply/pension')}
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#087E8B] px-6 py-3 text-[18px] font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#06646E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
              >
                <Mic className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{pt.hero.primaryCta}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/schemes')}
                className="inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-6 py-3 text-[18px] font-bold text-[#172B4D] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
              >
                <span>{pt.hero.secondaryCta}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] shadow-md">
              <img
                src={citizenHeroPhoto}
                alt={pt.hero.imageAlt}
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Service Discovery Cards */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-[28px] font-bold leading-snug text-[#172B4D] sm:text-[32px]">
            {pt.services.heading}
          </h2>
          <p className="text-[18px] leading-relaxed text-[#303846]">
            {pt.services.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {pt.services.items.map((item) => {
            const IconComponent = SERVICE_ICONS[item.id];
            const targetRoute: AppRoute = item.availableNow
              ? '/apply/pension'
              : item.id === 'other'
                ? '/schemes'
                : '/documents';

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between rounded-2xl border bg-[#FFFFFF] p-6 shadow-sm ${
                  item.availableNow
                    ? 'border-[#087E8B] ring-1 ring-[#087E8B]/20'
                    : 'border-[#CBD5E1]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                        item.availableNow
                          ? 'bg-[#087E8B]/10 text-[#087E8B]'
                          : 'bg-[#172B4D]/10 text-[#172B4D]'
                      }`}
                    >
                      <IconComponent className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </div>

                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[16px] font-semibold ${
                      item.availableNow
                        ? 'bg-[#43866D]/15 text-[#2B5D4A]'
                        : 'bg-[#F8FAFC] text-[#525E6B] ring-1 ring-[#CBD5E1]'
                    }`}
                  >
                    {item.statusLabel}
                  </span>

                  <h3 className="text-[21px] font-bold leading-snug text-[#172B4D]">
                    {item.title}
                  </h3>

                  <p className="text-[18px] leading-relaxed text-[#303846]">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(targetRoute)}
                  className={`mt-6 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[18px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] ${
                    item.availableNow
                      ? 'bg-[#087E8B] text-[#FFFFFF] hover:bg-[#06646E]'
                      : 'border border-[#172B4D]/30 bg-[#F8FAFC] text-[#172B4D] hover:bg-[#E2E8F0]'
                  }`}
                >
                  <span>{item.actionLabel}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* How SwarSathi Works */}
      <section className="border-y border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-[28px] font-bold leading-snug text-[#172B4D] sm:text-[32px]">
              {pt.howItWorks.heading}
            </h2>
            <p className="text-[18px] leading-relaxed text-[#303846]">
              {pt.howItWorks.subheading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {pt.howItWorks.steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-6"
              >
                <span className="inline-flex h-11 min-w-[44px] items-center justify-center rounded-xl bg-[#172B4D] px-3 text-[18px] font-bold text-[#E9A23B]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-[21px] font-bold leading-snug text-[#172B4D]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[18px] leading-relaxed text-[#303846]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Available Languages */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="max-w-3xl space-y-2">
          <h2 className="text-[28px] font-bold leading-snug text-[#172B4D] sm:text-[32px]">
            {pt.languagesSection.heading}
          </h2>
          <p className="text-[18px] leading-relaxed text-[#303846]">
            {pt.languagesSection.subheading}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUPPORTED_LANGUAGES.map((lang) => {
            const isSelected = lang.code === language;
            return (
              <button
                key={lang.code}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setLanguage(lang.code)}
                className={`flex min-h-[112px] cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B] ${
                  isSelected
                    ? 'border-[#087E8B] bg-[#087E8B]/10 ring-2 ring-[#087E8B]'
                    : 'border-[#CBD5E1] bg-[#FFFFFF] hover:border-[#087E8B]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <Globe
                    className={`h-5 w-5 shrink-0 ${
                      isSelected ? 'text-[#087E8B]' : 'text-[#172B4D]'
                    }`}
                    aria-hidden="true"
                  />
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#43866D] px-2.5 py-0.5 text-[15px] font-semibold text-[#FFFFFF]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {pt.languagesSection.activeBadge}
                    </span>
                  )}
                </div>

                <div className="mt-3">
                  <p className="text-[22px] font-bold text-[#172B4D]">
                    {lang.nativeName}
                  </p>
                  <p className="text-[18px] text-[#525E6B]">{lang.name}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Privacy & Data Protection */}
      <section className="border-y border-[#E2E8F0] bg-[#172B4D] text-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-[28px] font-bold leading-snug text-[#FFFFFF] sm:text-[32px]">
              {pt.privacySection.heading}
            </h2>
            <p className="text-[18px] leading-relaxed text-[#F8FAFC]/90">
              {pt.privacySection.subheading}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {pt.privacySection.points.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 p-6"
              >
                <Lock className="h-6 w-6 text-[#E9A23B]" aria-hidden="true" />
                <h3 className="mt-4 text-[21px] font-bold leading-snug text-[#FFFFFF]">
                  {point.title}
                </h3>
                <p className="mt-2 text-[18px] leading-relaxed text-[#F8FAFC]/90">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Document Preparation Highlight */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-[28px] font-bold leading-snug text-[#172B4D] sm:text-[32px]">
              {pt.documentsSection.heading}
            </h2>
            <p className="text-[18px] leading-relaxed text-[#303846]">
              {pt.documentsSection.subheading}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/documents')}
            className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#172B4D] bg-[#FFFFFF] px-5 py-2.5 text-[18px] font-bold text-[#172B4D] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
          >
            <span>{pt.documentsSection.ctaLabel}</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pt.documentsSection.items.map((doc) => (
            <div
              key={doc.id}
              className="rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-5 shadow-sm"
            >
              <FileCheck2 className="h-6 w-6 text-[#087E8B]" aria-hidden="true" />
              <h3 className="mt-3 text-[20px] font-bold text-[#172B4D]">
                {doc.title}
              </h3>
              <p className="mt-2 text-[18px] leading-relaxed text-[#303846]">
                {doc.purpose}
              </p>
              <p className="mt-3 text-[16px] font-semibold text-[#43866D]">
                {doc.privacyNote}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t border-[#E2E8F0] bg-[#FFFFFF]">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:py-16">
          <h2 className="text-[28px] font-bold leading-snug text-[#172B4D] sm:text-[32px]">
            {pt.faqSection.heading}
          </h2>

          <div className="mt-6 space-y-4">
            {pt.faqSection.items.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] p-5"
              >
                <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-4 text-[19px] font-bold text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-[#087E8B] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-[#E2E8F0] pt-3 text-[18px] leading-relaxed text-[#303846]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
