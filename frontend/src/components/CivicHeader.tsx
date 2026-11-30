import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { BackendConnectionState } from '../hooks/useBackendHealth';
import type { AppScreen } from '../types/flow';
import { SwarSathiLogo } from './SwarSathiLogo';

interface CivicHeaderProps {
  backendStatus: BackendConnectionState;
  currentScreen: AppScreen;
  onBack?: () => void;
}

const SCREEN_ORDER: Record<AppScreen, number> = {
  language: 1,
  welcome: 2,
  voice: 3,
  review: 4,
  completion: 5,
};

export function CivicHeader({
  backendStatus,
  currentScreen,
  onBack,
}: CivicHeaderProps) {
  const { t } = useLanguage();

  const statusConfig: Record<
    BackendConnectionState,
    { label: string; dotColor: string }
  > = {
    checking: { label: t.statusChecking, dotColor: 'bg-[#E9A23B]' },
    online: { label: t.statusOnline, dotColor: 'bg-[#43866D]' },
    offline: { label: t.statusOffline, dotColor: 'bg-[#525E6B]' },
  };

  const activeStatus = statusConfig[backendStatus];
  const stepNumber = SCREEN_ORDER[currentScreen];
  const stepText = t.stepOfLabel
    .replace('{current}', String(stepNumber))
    .replace('{total}', '5');

  return (
    <header className="no-print border-b-4 border-[#E9A23B] bg-[#172B4D] text-[#FFFFFF]">
      <div className="mx-auto max-w-[600px] px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <SwarSathiLogo
            variant="light"
            size="md"
            showTagline
            tagline={t.tagline}
            asHeading
          />

          <div
            role="status"
            aria-label={t.systemStatusLabel}
            className="inline-flex items-center gap-2 rounded-lg border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 px-3 py-1.5 text-[18px] font-medium text-[#FFFFFF]"
          >
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${activeStatus.dotColor}`}
              aria-hidden="true"
            />
            <span>{activeStatus.label}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#FFFFFF]/15 pt-2.5">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-[18px] font-medium text-[#FFFFFF] hover:bg-[#FFFFFF]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{t.backLabel}</span>
            </button>
          ) : (
            <span className="text-[18px] font-medium text-[#F8FAFC]">
              {t.appName}
            </span>
          )}

          <span className="text-[18px] font-medium text-[#F8FAFC]">
            {stepText}
          </span>
        </div>
      </div>
    </header>
  );
}
