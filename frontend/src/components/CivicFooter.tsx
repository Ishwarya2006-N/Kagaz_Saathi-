import { useLanguage } from '../context/LanguageContext';
import { SwarSathiLogo } from './SwarSathiLogo';

export function CivicFooter() {
  const { t } = useLanguage();

  return (
    <footer className="no-print border-t border-[#303846]/15 bg-[#FFFFFF] py-6 text-[#303846]">
      <div className="mx-auto flex max-w-[600px] flex-col gap-3 px-4 sm:px-6">
        <SwarSathiLogo variant="dark" size="sm" />
        <p className="text-[18px] leading-[1.5] text-[#303846]">{t.footerNote}</p>
      </div>
    </footer>
  );
}
