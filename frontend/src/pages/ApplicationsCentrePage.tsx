import { useState } from 'react';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  Mic,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ACTIVE_FORM_SERVICES,
  COMING_SOON_SERVICES,
} from '../data/formsRegistry';
import { getSchemeByIdOrSlug } from '../data/schemesRepository';
import type { AppRoute } from '../hooks/useRouter';
import { HELPER_MODE_TRANSLATIONS } from '../locales/helperModeTranslations';
import type { InteractionMode } from '../types/flow';
import type { LocalizedText } from '../types/form';

interface ApplicationsCentrePageProps {
  onNavigate: (
    route: AppRoute,
    options?: { mode?: InteractionMode },
  ) => void;
  defaultMode?: InteractionMode;
}

const CENTRE_COPY: Record<
  keyof LocalizedText,
  {
    badge: string;
    heading: string;
    subheading: string;
    disclaimerTitle: string;
    disclaimerBody: string;
    activeHeading: string;
    activeSubheading: string;
    comingSoonHeading: string;
    comingSoonSubheading: string;
    questionsCountTemplate: string;
    checklistCountTemplate: string;
    availableBadge: string;
    comingSoonBadge: string;
    startDraftCta: string;
    viewSchemeCta: string;
    exploreCategoryCta: string;
    privacySummary: string;
    verifiedSourceLabel: string;
    partialSourceLabel: string;
  }
> = {
  'en-IN': {
    badge: 'Multi-Service Application Draft Engine',
    heading: 'Application Preparation Centre',
    subheading:
      'Choose a supported citizen service below to prepare an A4 application draft using your voice or keyboard in your preferred language.',
    disclaimerTitle: 'Important Citizen Notice',
    disclaimerBody:
      'SwarSathi helps you prepare printable application drafts and check required documents. It never submits applications directly to government portals and does not claim official approval.',
    activeHeading: 'Available Voice-Guided Application Workflows',
    activeSubheading:
      'These workflows use verified eligibility & form fields from official Central and Tamil Nadu government scheme guidelines.',
    comingSoonHeading: 'Additional Services Coming Soon',
    comingSoonSubheading:
      'These services remain in verification so we never invent unverified portal fields or hospital/survey identifiers.',
    questionsCountTemplate: '{count} questions · Multilingual voice & typing',
    checklistCountTemplate: '{count} checklist documents included in PDF',
    availableBadge: 'Available Now',
    comingSoonBadge: 'Coming Soon',
    startDraftCta: 'Start Voice Draft',
    viewSchemeCta: 'View Scheme Details',
    exploreCategoryCta: 'Explore Related Schemes',
    privacySummary:
      'Privacy by Design: Sensitive numbers (Aadhaar, mobile, bank) are masked by default, never sent to AI models, and cleared when you exit.',
    verifiedSourceLabel: 'Official Reference Verified',
    partialSourceLabel: 'Official Reference (Authority Verified)',
  },
  'ta-IN': {
    badge: 'பல்வேறு சேவை விண்ணப்பத் தயாரிப்பு மையம்',
    heading: 'விண்ணப்பத் தயாரிப்பு மையம்',
    subheading:
      'உங்கள் விருப்ப மொழியில் குரல் அல்லது தட்டச்சு மூலம் A4 விண்ணப்ப வரைவைத் தயாரிக்க கீழே உள்ள சேவையைத் தேர்ந்தெடுக்கவும்.',
    disclaimerTitle: 'முக்கிய குடிமகன் அறிவிப்பு',
    disclaimerBody:
      'SwarSathi அச்சிடக்கூடிய விண்ணப்ப வரைவுகளைத் தயாரிக்கவும் தேவையான ஆவணங்களைச் சரிபார்க்கவும் உதவுகிறது. இது எந்த அரசு இணையதளத்திற்கும் நேரடியாக விண்ணப்பங்களைச் சமர்ப்பிக்காது.',
    activeHeading: 'தற்போது கிடைக்கும் குரல் வழி விண்ணப்ப சேவைகள்',
    activeSubheading:
      'மத்திய மற்றும் தமிழ்நாடு அரசுத் திட்ட வழிகாட்டுதல்களின் அடிப்படையில் சரிபார்க்கப்பட்ட படிவங்கள்.',
    comingSoonHeading: 'விரைவில் வரவிருக்கும் சேவைகள்',
    comingSoonSubheading:
      'அதிகாரப்பூர்வ படிவ விவரங்கள் முழுமையாகச் சரிபார்க்கப்படும் வரை இந்தச் சேவைகள் காத்திருப்பில் உள்ளன.',
    questionsCountTemplate: '{count} கேள்விகள் · குரல் மற்றும் தட்டச்சு',
    checklistCountTemplate: 'PDF-இல் {count} ஆவணப் பட்டியல் சேர்க்கப்பட்டுள்ளது',
    availableBadge: 'இப்போது தயார்',
    comingSoonBadge: 'விரைவில்',
    startDraftCta: 'குரல் வரைவைத் தொடங்கு',
    viewSchemeCta: 'திட்ட விவரங்களைக் காண்க',
    exploreCategoryCta: 'தொடர்புடைய திட்டங்களைப் பார்க்க',
    privacySummary:
      'தனியுரிமை பாதுகாப்பு: ஆதார், கைபேசி மற்றும் வங்கி எண்கள் இயல்பாக மறைக்கப்படும்; வெளியேறியதும் அழிக்கப்படும்.',
    verifiedSourceLabel: 'அதிகாரப்பூர்வ ஆதாரம் சரிபார்க்கப்பட்டது',
    partialSourceLabel: 'அதிகாரப்பூர்வ துறைக் குறிப்பு',
  },
  'kn-IN': {
    badge: 'ಬಹು-ಸೇವಾ ಅರ್ಜಿ ಕರಡು ಕೇಂದ್ರ',
    heading: 'ಅರ್ಜಿ ಸಿದ್ಧತೆ ಕೇಂದ್ರ',
    subheading:
      'ನಿಮ್ಮ ಆದ್ಯತೆಯ ಭಾಷೆಯಲ್ಲಿ ಧ್ವನಿ ಅಥವಾ ಟೈಪಿಂಗ್ ಮೂಲಕ A4 ಅರ್ಜಿ ಕರಡನ್ನು ತಯಾರಿಸಲು ಕೆಳಗಿನ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    disclaimerTitle: 'ಪ್ರಮುಖ ನಾಗರಿಕ ಸೂಚನೆ',
    disclaimerBody:
      'SwarSathi ಮುದ್ರಿಸಬಹುದಾದ ಅರ್ಜಿ ಕರಡುಗಳನ್ನು ತಯಾರಿಸಲು ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಇದು ಯಾವುದೇ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗೆ ನೇರವಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದಿಲ್ಲ.',
    activeHeading: 'ಲಭ್ಯವಿರುವ ಧ್ವನಿ-ಮಾರ್ಗದರ್ಶಿತ ಅರ್ಜಿ ಸೇವೆಗಳು',
    activeSubheading:
      'ಕೇಂದ್ರ ಮತ್ತು ತಮಿಳುನಾಡು ಸರ್ಕಾರದ ಅಧಿಕೃತ ಮಾರ್ಗಸೂಚಿಗಳ ಆಧಾರದ ಮೇಲೆ ಪರಿಶೀಲಿಸಿದ ನಮೂನೆಗಳು.',
    comingSoonHeading: 'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿರುವ ಸೇವೆಗಳು',
    comingSoonSubheading:
      'ಅಧಿಕೃತ ನಮೂನೆ ವಿವರಗಳು ಸಂಪೂರ್ಣವಾಗಿ ಪರಿಶೀಲಿಸುವವರೆಗೆ ಈ ಸೇವೆಗಳು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
    questionsCountTemplate: '{count} ಪ್ರಶ್ನೆಗಳು · ಧ್ವನಿ ಮತ್ತು ಟೈಪಿಂಗ್',
    checklistCountTemplate: 'PDF ನಲ್ಲಿ {count} ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಸೇರಿದೆ',
    availableBadge: 'ಈಗ ಲಭ್ಯವಿದೆ',
    comingSoonBadge: 'ಶೀಘ್ರದಲ್ಲೇ',
    startDraftCta: 'ಧ್ವನಿ ಕರಡು ಪ್ರಾರಂಭಿಸಿ',
    viewSchemeCta: 'ಯೋಜನೆ ವಿವರ ನೋಡಿ',
    exploreCategoryCta: 'ಸಂಬಂಧಿತ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
    privacySummary:
      'ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ: ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗಳನ್ನು ಮರೆಮಾಡಲಾಗುತ್ತದೆ ಮತ್ತು ನಿರ್ಗಮಿಸಿದಾಗ ಅಳಿಸಲಾಗುತ್ತದೆ.',
    verifiedSourceLabel: 'ಅಧಿಕೃತ ಉಲ್ಲೇಖ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
    partialSourceLabel: 'ಅಧಿಕೃತ ಇಲಾಖೆ ಉಲ್ಲೇಖ',
  },
  'hi-IN': {
    badge: 'बहु-सेवा आवेदन ड्राफ्ट केंद्र',
    heading: 'आवेदन तैयारी केंद्र',
    subheading:
      'अपनी पसंदीदा भाषा में आवाज़ या टाइपिंग द्वारा A4 आवेदन ड्राफ्ट तैयार करने के लिए नीचे दी गई सेवा चुनें।',
    disclaimerTitle: 'महत्वपूर्ण नागरिक सूचना',
    disclaimerBody:
      'SwarSathi केवल प्रिंट करने योग्य आवेदन ड्राफ्ट तैयार करने और आवश्यक दस्तावेज़ जांचने में मदद करता है। यह किसी भी सरकारी पोर्टल पर सीधे आवेदन जमा नहीं करता।',
    activeHeading: 'उपलब्ध आवाज़-सहायता प्राप्त आवेदन सेवाएं',
    activeSubheading:
      'केंद्र और राज्य सरकार की आधिकारिक योजना मार्गदर्शिकाओं से सत्यापित फ़ॉर्म।',
    comingSoonHeading: 'जल्द आने वाली सेवाएं',
    comingSoonSubheading:
      'आधिकारिक पोर्टल फ़ील्ड पूरी तरह सत्यापित होने तक इन सेवाओं को सुरक्षित रूप से प्रतीक्षा में रखा गया है।',
    questionsCountTemplate: '{count} प्रश्न · आवाज़ और टाइपिंग सुविधा',
    checklistCountTemplate: 'PDF में {count} आवश्यक दस्तावेज़ सूची शामिल',
    availableBadge: 'अभी उपलब्ध',
    comingSoonBadge: 'जल्द आ रहा है',
    startDraftCta: 'आवाज़ ड्राफ्ट शुरू करें',
    viewSchemeCta: 'योजना विवरण देखें',
    exploreCategoryCta: 'संबंधित योजनाएं देखें',
    privacySummary:
      'गोपनीयता सुरक्षा: आधार, मोबाइल और बैंक संख्याएं डिफ़ॉल्ट रूप से छिपी रहती हैं और बाहर निकलने पर मिटा दी जाती हैं।',
    verifiedSourceLabel: 'आधिकारिक संदर्भ सत्यापित',
    partialSourceLabel: 'आधिकारिक विभाग संदर्भ',
  },
};

export function ApplicationsCentrePage({
  onNavigate,
  defaultMode = 'citizen',
}: ApplicationsCentrePageProps) {
  const { language } = useLanguage();
  const copy = CENTRE_COPY[language];
  const ht = HELPER_MODE_TRANSLATIONS[language];
  const [selectedMode, setSelectedMode] = useState<InteractionMode>(defaultMode);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      {/* Page Header */}
      <div className="rounded-2xl border-t-4 border-[#E9A23B] bg-[#172B4D] p-6 text-[#FFFFFF] shadow-sm sm:p-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#087E8B] px-3.5 py-1 text-[16px] font-semibold text-[#FFFFFF]">
          <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{copy.badge}</span>
        </span>

        <h1 className="mt-4 text-[30px] font-bold leading-tight sm:text-[38px]">
          {copy.heading}
        </h1>
        <p className="mt-3 max-w-3xl text-[18px] leading-relaxed text-[#F8FAFC]/90">
          {copy.subheading}
        </p>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#43866D]/50 bg-[#FFFFFF]/10 p-4 text-[17px] text-[#F8FAFC]">
          <ShieldCheck
            className="mt-0.5 h-6 w-6 shrink-0 text-[#E9A23B]"
            aria-hidden="true"
          />
          <span>{copy.privacySummary}</span>
        </div>
      </div>

      {/* Citizen Non-Submission Disclaimer */}
      <div
        role="note"
        className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-[#E9A23B] bg-[#E9A23B]/15 p-5 text-[18px] text-[#172B4D]"
      >
        <ShieldAlert
          className="mt-0.5 h-6 w-6 shrink-0 text-[#172B4D]"
          aria-hidden="true"
        />
        <div>
          <p className="font-bold">{copy.disclaimerTitle}</p>
          <p className="mt-1 leading-relaxed text-[#303846]">
            {copy.disclaimerBody}
          </p>
        </div>
      </div>

      {/* Mode Selection: Citizen Mode vs Family & Helper Mode */}
      <section aria-labelledby="mode-select-heading" className="mt-8">
        <div className="max-w-3xl space-y-1.5">
          <h2
            id="mode-select-heading"
            className="text-[24px] font-bold text-[#172B4D] sm:text-[28px]"
          >
            {ht.modeHeading}
          </h2>
          <p className="text-[18px] text-[#303846]">{ht.modeSubheading}</p>
          <p className="text-[16px] font-semibold text-[#087E8B]">
            {ht.noLoginNotice}
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label={ht.modeHeading}
          className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          <button
            type="button"
            role="radio"
            aria-checked={selectedMode === 'citizen'}
            onClick={() => setSelectedMode('citizen')}
            className={`flex min-h-[120px] cursor-pointer flex-col items-start justify-between rounded-2xl border-2 p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] ${
              selectedMode === 'citizen'
                ? 'border-[#172B4D] bg-[#FFFFFF] ring-2 ring-[#087E8B]/30 shadow-sm'
                : 'border-[#CBD5E1] bg-[#FFFFFF] hover:border-[#087E8B]'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[21px] font-bold text-[#172B4D]">
                <UserCheck className="h-6 w-6 shrink-0 text-[#087E8B]" aria-hidden="true" />
                <span>{ht.citizenMode.label}</span>
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[15px] font-bold ${
                  selectedMode === 'citizen'
                    ? 'bg-[#172B4D] text-[#FFFFFF]'
                    : 'bg-[#F8FAFC] text-[#525E6B]'
                }`}
              >
                {ht.citizenMode.badge}
              </span>
            </div>
            <p className="mt-2.5 text-[18px] leading-relaxed text-[#303846]">
              {ht.citizenMode.description}
            </p>
          </button>

          <button
            type="button"
            role="radio"
            aria-checked={selectedMode === 'helper'}
            onClick={() => setSelectedMode('helper')}
            className={`flex min-h-[120px] cursor-pointer flex-col items-start justify-between rounded-2xl border-2 p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] ${
              selectedMode === 'helper'
                ? 'border-[#087E8B] bg-[#FFFFFF] ring-2 ring-[#E9A23B]/50 shadow-sm'
                : 'border-[#CBD5E1] bg-[#FFFFFF] hover:border-[#087E8B]'
            }`}
          >
            <div className="flex w-full items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-[21px] font-bold text-[#172B4D]">
                <Users className="h-6 w-6 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                <span>{ht.helperMode.label}</span>
              </span>
              <span
                className={`rounded-full px-3 py-1 text-[15px] font-bold ${
                  selectedMode === 'helper'
                    ? 'bg-[#087E8B] text-[#FFFFFF]'
                    : 'bg-[#F8FAFC] text-[#525E6B]'
                }`}
              >
                {ht.helperMode.badge}
              </span>
            </div>
            <p className="mt-2.5 text-[18px] leading-relaxed text-[#303846]">
              {ht.helperMode.description}
            </p>
          </button>
        </div>
      </section>

      {/* Active Workflows Section */}
      <section aria-labelledby="active-forms-heading" className="mt-10">
        <div className="max-w-3xl space-y-1.5">
          <h2
            id="active-forms-heading"
            className="text-[26px] font-bold text-[#172B4D] sm:text-[30px]"
          >
            {copy.activeHeading}
          </h2>
          <p className="text-[18px] text-[#525E6B]">{copy.activeSubheading}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ACTIVE_FORM_SERVICES.map((service) => {
            const { template } = service;
            const primaryScheme = service.schemeIds[0]
              ? getSchemeByIdOrSlug(service.schemeIds[0])
              : undefined;
            const srcRef = template.officialSourceReference;

            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-[#087E8B] bg-[#FFFFFF] p-6 shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#43866D]/15 px-3 py-1 text-[16px] font-bold text-[#2B5D4A]">
                      <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{copy.availableBadge}</span>
                    </span>

                    {srcRef && (
                      <a
                        href={srcRef.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[48px] items-center gap-1.5 rounded-lg px-2 py-1 text-[16px] font-semibold text-[#087E8B] underline underline-offset-4 hover:text-[#172B4D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
                      >
                        <span>
                          {srcRef.verificationStatus === 'verified'
                            ? copy.verifiedSourceLabel
                            : copy.partialSourceLabel}
                        </span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    )}
                  </div>

                  <h3 className="mt-4 text-[23px] font-bold leading-snug text-[#172B4D]">
                    {template.title[language]}
                  </h3>

                  <p className="mt-2 text-[18px] leading-relaxed text-[#303846]">
                    {template.description[language]}
                  </p>

                  <ul className="mt-4 space-y-1.5 rounded-xl bg-[#F8FAFC] p-3.5 text-[16px] font-semibold text-[#172B4D]">
                    <li>
                      •{' '}
                      {copy.questionsCountTemplate.replace(
                        '{count}',
                        String(template.fields.length),
                      )}
                    </li>
                    {template.documentChecklist && (
                      <li>
                        •{' '}
                        {copy.checklistCountTemplate.replace(
                          '{count}',
                          String(template.documentChecklist.length),
                        )}
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate(`/apply/${service.slug}`, { mode: selectedMode })
                    }
                    className="inline-flex min-h-[52px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#172B4D] px-5 py-3 text-[18px] font-bold text-[#FFFFFF] transition-colors hover:bg-[#233E6D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087E8B]"
                  >
                    <Mic className="h-5 w-5 shrink-0 text-[#E9A23B]" aria-hidden="true" />
                    <span>{copy.startDraftCta}</span>
                  </button>

                  {primaryScheme && (
                    <button
                      type="button"
                      onClick={() => onNavigate(`/schemes/${primaryScheme.slug}`)}
                      className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#087E8B] bg-[#FFFFFF] px-4 py-3 text-[18px] font-bold text-[#087E8B] hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
                    >
                      <span>{copy.viewSchemeCta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Coming Soon Services Section */}
      <section aria-labelledby="coming-soon-forms-heading" className="mt-12">
        <div className="max-w-3xl space-y-1.5">
          <h2
            id="coming-soon-forms-heading"
            className="text-[26px] font-bold text-[#172B4D] sm:text-[28px]"
          >
            {copy.comingSoonHeading}
          </h2>
          <p className="text-[18px] text-[#525E6B]">{copy.comingSoonSubheading}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {COMING_SOON_SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-[#CBD5E1] bg-[#FFFFFF] p-6 shadow-xs"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8FAFC] px-3 py-1 text-[16px] font-semibold text-[#525E6B] ring-1 ring-[#CBD5E1]">
                  <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{copy.comingSoonBadge}</span>
                </span>

                <h3 className="mt-3 text-[21px] font-bold text-[#172B4D]">
                  {service.title[language]}
                </h3>

                <p className="mt-1.5 text-[18px] text-[#303846]">
                  {service.description[language]}
                </p>

                <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3 text-[16px] leading-relaxed text-[#525E6B]">
                  {service.comingSoonReason[language]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/schemes')}
                className="mt-5 inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#172B4D]/30 bg-[#F8FAFC] px-4 py-2.5 text-[18px] font-bold text-[#172B4D] hover:bg-[#E2E8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D]"
              >
                <span>{copy.exploreCategoryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
