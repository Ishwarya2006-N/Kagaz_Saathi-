import { useState, type ReactNode } from 'react';
import { Globe, Menu, ShieldCheck, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useBackendHealth, type BackendConnectionState } from '../hooks/useBackendHealth';
import type { AppRoute } from '../hooks/useRouter';
import { PLATFORM_TRANSLATIONS } from '../locales/platformTranslations';
import { SUPPORTED_LANGUAGES, type SupportedLanguageCode } from '../types/language';
import { SwarSathiLogo } from './SwarSathiLogo';

interface PlatformShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  children: ReactNode;
}

export function PlatformShell({
  currentRoute,
  onNavigate,
  children,
}: PlatformShellProps) {
  const { language, setLanguage, t } = useLanguage();
  const backendStatus = useBackendHealth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pt = PLATFORM_TRANSLATIONS[language];

  const navLinks: Array<{ route: AppRoute; label: string }> = [
    { route: '/', label: pt.nav.home },
    { route: '/schemes', label: pt.nav.schemes },
    { route: '/eligibility', label: pt.nav.eligibility },
    { route: '/apply', label: pt.nav.apply },
    { route: '/documents', label: pt.nav.documents },
    { route: '/assistant', label: pt.nav.assistant },
    { route: '/help', label: pt.nav.help },
  ];

  const statusMeta: Record<
    BackendConnectionState,
    { label: string; dotClass: string }
  > = {
    checking: { label: t.statusChecking, dotClass: 'bg-[#E9A23B]' },
    online: { label: t.statusOnline, dotClass: 'bg-[#43866D]' },
    offline: { label: t.statusOffline, dotClass: 'bg-[#F8FAFC]/60' },
  };

  function handleNavClick(route: AppRoute) {
    setMobileMenuOpen(false);
    onNavigate(route);
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#303846]">
      <header className="no-print border-b-4 border-[#E9A23B] bg-[#172B4D] text-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-3.5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <a
              href="/"
              onClick={(event) => {
                event.preventDefault();
                handleNavClick('/');
              }}
              className="inline-flex min-h-[48px] items-center rounded-lg pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              <SwarSathiLogo
                variant="light"
                size="md"
                showTagline
                tagline={t.tagline}
                asHeading={false}
              />
            </a>

            <div className="flex items-center gap-3">
              {/* Language Selector in Header */}
              <div className="hidden items-center gap-2 sm:flex">
                <Globe className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                <label htmlFor="header-language-select" className="sr-only">
                  {pt.nav.languageLabel}
                </label>
                <select
                  id="header-language-select"
                  aria-label={pt.nav.languageLabel}
                  value={language}
                  onChange={(event) =>
                    setLanguage(event.target.value as SupportedLanguageCode)
                  }
                  className="min-h-[48px] rounded-lg border border-[#FFFFFF]/30 bg-[#172B4D] px-3 py-2 text-[18px] font-semibold text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                >
                  {SUPPORTED_LANGUAGES.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.nativeName} ({opt.shortLabel})
                    </option>
                  ))}
                </select>
              </div>

              {/* Backend Health Indicator */}
              <div
                role="status"
                aria-label={t.systemStatusLabel}
                className="hidden items-center gap-2 rounded-lg border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-3 py-2 text-[18px] font-medium text-[#FFFFFF] md:inline-flex"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${statusMeta[backendStatus].dotClass}`}
                />
                <span>{statusMeta[backendStatus].label}</span>
              </div>

              {/* Mobile Navigation Drawer Toggle */}
              <button
                type="button"
                aria-expanded={mobileMenuOpen}
                aria-controls="platform-mobile-nav"
                aria-label={
                  mobileMenuOpen ? pt.nav.menuCloseLabel : pt.nav.menuOpenLabel
                }
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-lg border border-[#FFFFFF]/30 bg-[#FFFFFF]/10 px-3 text-[#FFFFFF] hover:bg-[#FFFFFF]/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B] lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Navigation Bar */}
          <nav
            aria-label="Primary Navigation"
            className="mt-3 hidden flex-wrap items-center gap-2 border-t border-[#FFFFFF]/15 pt-3 lg:flex"
          >
            {navLinks.map((item) => {
              const isActive =
                item.route === '/schemes'
                  ? currentRoute === '/schemes' || currentRoute.startsWith('/schemes/')
                  : item.route === '/apply'
                    ? currentRoute === '/apply' || currentRoute.startsWith('/apply/')
                    : currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    handleNavClick(item.route);
                  }}
                  className={`inline-flex min-h-[48px] items-center rounded-lg px-3.5 py-2 text-[18px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B] ${
                    isActive
                      ? 'bg-[#087E8B] text-[#FFFFFF]'
                      : 'text-[#F8FAFC] hover:bg-[#FFFFFF]/10'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Collapsible Navigation & Language Selector */}
          {mobileMenuOpen && (
            <nav
              id="platform-mobile-nav"
              aria-label="Mobile Navigation"
              className="mt-3 flex flex-col gap-2 border-t border-[#FFFFFF]/15 pt-3 lg:hidden"
            >
              <div className="flex flex-col gap-1.5 sm:hidden">
                <label
                  htmlFor="mobile-language-select"
                  className="text-[18px] font-medium text-[#F8FAFC]"
                >
                  {pt.nav.languageLabel}
                </label>
                <select
                  id="mobile-language-select"
                  value={language}
                  onChange={(event) =>
                    setLanguage(event.target.value as SupportedLanguageCode)
                  }
                  className="min-h-[48px] rounded-lg border border-[#FFFFFF]/30 bg-[#172B4D] px-3 py-2 text-[18px] font-semibold text-[#FFFFFF]"
                >
                  {SUPPORTED_LANGUAGES.map((opt) => (
                    <option key={opt.code} value={opt.code}>
                      {opt.nativeName} ({opt.shortLabel})
                    </option>
                  ))}
                </select>
              </div>

              {navLinks.map((item) => {
                const isActive =
                  item.route === '/schemes'
                    ? currentRoute === '/schemes' || currentRoute.startsWith('/schemes/')
                    : item.route === '/apply'
                      ? currentRoute === '/apply' || currentRoute.startsWith('/apply/')
                      : currentRoute === item.route;
                return (
                  <a
                    key={item.route}
                    href={item.route}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => {
                      event.preventDefault();
                      handleNavClick(item.route);
                    }}
                    className={`inline-flex min-h-[48px] items-center rounded-lg px-4 py-2.5 text-[18px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B] ${
                      isActive
                        ? 'bg-[#087E8B] text-[#FFFFFF]'
                        : 'text-[#F8FAFC] hover:bg-[#FFFFFF]/10'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div
                role="status"
                aria-label={t.systemStatusLabel}
                className="mt-1 inline-flex items-center gap-2 self-start rounded-lg border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-3 py-2 text-[18px] font-medium text-[#FFFFFF] md:hidden"
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${statusMeta[backendStatus].dotClass}`}
                />
                <span>{statusMeta[backendStatus].label}</span>
              </div>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="no-print border-t border-[#CBD5E1] bg-[#FFFFFF] py-8 text-[#303846]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <SwarSathiLogo variant="dark" size="sm" />
            <div className="inline-flex items-center gap-2 text-[18px] font-medium text-[#087E8B]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{pt.footer.copyrightLine}</span>
            </div>
          </div>

          <p className="rounded-lg border border-[#E9A23B]/60 bg-[#F8FAFC] px-4 py-3 text-[18px] font-medium leading-[1.5] text-[#172B4D]">
            {pt.footer.independentDisclaimer}
          </p>

          <p className="text-[18px] leading-[1.5] text-[#525E6B]">
            {pt.footer.privacySummary}
          </p>
        </div>
      </footer>
    </div>
  );
}
