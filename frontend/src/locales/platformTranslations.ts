import type { SupportedLanguageCode } from '../types/language';

export interface ServiceCategoryItem {
  id: 'old-age' | 'widow' | 'disability' | 'other';
  title: string;
  description: string;
  statusLabel: string;
  availableNow: boolean;
  actionLabel: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface DocumentChecklistItem {
  id: string;
  title: string;
  purpose: string;
  privacyNote: string;
}

export interface PlatformTranslationStrings {
  nav: {
    home: string;
    schemes: string;
    eligibility: string;
    apply: string;
    documents: string;
    assistant: string;
    help: string;
    languageLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  services: {
    heading: string;
    subheading: string;
    items: ServiceCategoryItem[];
  };
  howItWorks: {
    heading: string;
    subheading: string;
    steps: StepItem[];
  };
  languagesSection: {
    heading: string;
    subheading: string;
    activeBadge: string;
  };
  privacySection: {
    heading: string;
    subheading: string;
    points: Array<{ title: string; description: string }>;
  };
  documentsSection: {
    heading: string;
    subheading: string;
    ctaLabel: string;
    items: DocumentChecklistItem[];
  };
  faqSection: {
    heading: string;
    items: FaqItem[];
  };
  footer: {
    independentDisclaimer: string;
    privacySummary: string;
    copyrightLine: string;
  };
  schemesPage: {
    heading: string;
    subheading: string;
    notice: string;
    startPensionCta: string;
  };
  eligibilityPage: {
    heading: string;
    subheading: string;
    ageQuestion: string;
    agePlaceholder: string;
    residencyQuestion: string;
    yesOption: string;
    noOption: string;
    checkButton: string;
    eligibleTitle: string;
    eligibleBody: string;
    notEligibleTitle: string;
    notEligibleBody: string;
    proceedCta: string;
  };
  assistantPage: {
    heading: string;
    subheading: string;
    listenSampleCta: string;
    stopSampleCta: string;
    sampleSpeechText: string;
    launchPensionCta: string;
    supportedCommandsHeading: string;
    commands: Array<{ label: string; phrase: string }>;
  };
  helpPage: {
    heading: string;
    subheading: string;
    supportNote: string;
  };
}

export const PLATFORM_TRANSLATIONS: Record<
  SupportedLanguageCode,
  PlatformTranslationStrings
> = {
  'en-IN': {
    nav: {
      home: 'Home',
      schemes: 'Explore Schemes',
      eligibility: 'Eligibility Assistant',
      apply: 'Prepare Form',
      documents: 'Document Guide',
      assistant: 'Voice Assistant',
      help: 'Help',
      languageLabel: 'Language',
      menuOpenLabel: 'Open navigation menu',
      menuCloseLabel: 'Close navigation menu',
    },
    hero: {
      badge: 'Independent Citizen Voice Platform',
      heading: 'Government Services, Made Easier for Everyone.',
      subheading:
        'SwarSathi helps elderly citizens and first-time digital users prepare government application drafts simply by speaking in Tamil, Kannada, Hindi, or English.',
      primaryCta: 'Start with Your Voice',
      secondaryCta: 'Explore Government Schemes',
      imageAlt:
        'An elderly Indian woman smiling calmly while speaking into her smartphone in a bright sunlit home with a family member beside her.',
    },
    services: {
      heading: 'Citizen Welfare Categories',
      subheading:
        'Discover common citizen pension and welfare categories. Voice-guided draft preparation is live today for Old Age Pension.',
      items: [
        {
          id: 'old-age',
          title: 'Old Age Pension',
          description:
            'Complete a 9-step voice-guided draft for senior citizens aged 60 and above, then print or download your draft.',
          statusLabel: 'Voice Guided · Available Now',
          availableNow: true,
          actionLabel: 'Start Application',
        },
        {
          id: 'widow',
          title: 'Widow Pension',
          description:
            'Discover eligibility overview and typical documents required for state widow support schemes.',
          statusLabel: 'Category Overview · Upcoming',
          availableNow: false,
          actionLabel: 'View Checklist',
        },
        {
          id: 'disability',
          title: 'Disability Pension',
          description:
            'Browse typical documentation and preparation steps for disability welfare assistance.',
          statusLabel: 'Category Overview · Upcoming',
          availableNow: false,
          actionLabel: 'View Checklist',
        },
        {
          id: 'other',
          title: 'Other Government Services',
          description:
            'Explore future citizen services planned for regional-language voice assistance across India.',
          statusLabel: 'Explore Directory',
          availableNow: false,
          actionLabel: 'Explore Schemes',
        },
      ],
    },
    howItWorks: {
      heading: 'How SwarSathi Works',
      subheading: 'Three calm steps designed so you never have to struggle with small forms.',
      steps: [
        {
          number: '01',
          title: 'Choose Your Language',
          description:
            'Pick Tamil, Kannada, Hindi, or English. Every prompt and button adjusts immediately.',
        },
        {
          number: '02',
          title: 'Speak & Confirm Naturally',
          description:
            'Answer one clear question at a time with your voice. SwarSathi reads back your answer and asks Yes or No.',
        },
        {
          number: '03',
          title: 'Review, Mask & Print Draft',
          description:
            'Verify all 9 details with Aadhaar, mobile, and bank numbers masked by default, then print or download your A4 draft.',
        },
      ],
    },
    languagesSection: {
      heading: 'Available Languages',
      subheading:
        'Switch languages anytime. SwarSathi speaks and listens in four Indian languages.',
      activeBadge: 'Selected',
    },
    privacySection: {
      heading: 'How Citizen Data Is Protected',
      subheading:
        'Built with citizen privacy first—your sensitive numbers stay under your control.',
      points: [
        {
          title: 'No Permanent Database',
          description:
            'Your answers stay only in temporary session memory and are cleared when you cancel or start another application.',
        },
        {
          title: 'Sensitive Digits Stay Local',
          description:
            'Aadhaar, mobile, and bank account numbers are validated locally in your browser and never sent to an external AI service.',
        },
        {
          title: 'Masked Previews & Safe Drafts',
          description:
            'Review screens and default PDF drafts mask sensitive numbers unless you explicitly choose otherwise.',
        },
      ],
    },
    documentsSection: {
      heading: 'Document Preparation',
      subheading:
        'Keep these four items beside you before starting your Old Age Pension draft.',
      ctaLabel: 'Open Full Document Guide',
      items: [
        {
          id: 'age',
          title: 'Date of Birth / Age Proof',
          purpose: 'Used to confirm senior citizen eligibility (60 years or older).',
          privacyNote: 'Checked locally; not uploaded.',
        },
        {
          id: 'aadhaar',
          title: '12-Digit Aadhaar Card',
          purpose: 'Used for applicant identity entry on your printed draft.',
          privacyNote: 'Processed locally and masked by default.',
        },
        {
          id: 'mobile',
          title: '10-Digit Mobile Number',
          purpose: 'Used for citizen contact details on the pension draft.',
          privacyNote: 'Processed locally; starts with 6, 7, 8, or 9.',
        },
        {
          id: 'bank',
          title: 'Bank Passbook Account Number',
          purpose: 'Used to record your bank account digits accurately with leading zeros kept intact.',
          privacyNote: 'Processed locally and never sent to AI.',
        },
      ],
    },
    faqSection: {
      heading: 'Frequently Asked Questions',
      items: [
        {
          question: 'Does SwarSathi submit my application directly to the government?',
          answer:
            'No. SwarSathi is an independent citizen-assistance platform that helps you prepare a clean, verified draft PDF to take to your local government office or official portal.',
        },
        {
          question: 'What if I cannot speak or my browser does not support voice?',
          answer:
            'You can always use the large on-screen typed input box at any question, or ask a family member to help review each line.',
        },
        {
          question: 'Are my Aadhaar or bank numbers saved online?',
          answer:
            'No. Aadhaar, mobile, and bank account numbers never leave your browser for AI extraction and are never stored in any database or browser storage.',
        },
        {
          question: 'Why does SwarSathi recommend Print PDF for Tamil, Kannada, and Hindi?',
          answer:
            'Your browser print engine uses native HarfBuzz shaping so Tamil, Kannada, and Devanagari ligatures print cleanly without sending data to a server.',
        },
      ],
    },
    footer: {
      independentDisclaimer:
        'SwarSathi is an independent citizen-assistance platform. It is not affiliated with, endorsed by, or an official portal of the Government of India or any state government.',
      privacySummary:
        'Live voice recognition uses your browser speech service. No personal form records are stored permanently.',
      copyrightLine: 'SwarSathi · Your Voice. Your Rights. Your Services.',
    },
    schemesPage: {
      heading: 'Explore Citizen Schemes',
      subheading:
        'Browse welfare categories and launch voice-assisted form preparation where available.',
      notice:
        'Only Old Age Pension currently offers the full 9-step voice workflow. Other categories are shown for citizen discovery and document awareness.',
      startPensionCta: 'Launch Old Age Pension Voice Form',
    },
    eligibilityPage: {
      heading: 'Old Age Pension Eligibility Assistant',
      subheading:
        'Quickly check basic senior-citizen draft readiness before speaking your details.',
      ageQuestion: 'What is the applicant’s age (in years)?',
      agePlaceholder: 'Enter age (e.g. 65)',
      residencyQuestion: 'Do you have your local village/district and bank passbook ready?',
      yesOption: 'Yes, ready',
      noOption: 'Not yet',
      checkButton: 'Check Readiness',
      eligibleTitle: 'Ready to Prepare Old Age Pension Draft',
      eligibleBody:
        'The applicant meets the minimum age of 60 years for preparing an Old Age Pension draft. Final official eligibility must always be verified by your local authority.',
      notEligibleTitle: 'Minimum Age Requirement Not Met',
      notEligibleBody:
        'Old Age Pension drafts require the applicant to be at least 60 years old. You can also explore Widow or Disability Pension information on the Schemes page.',
      proceedCta: 'Start Old Age Pension with Voice',
    },
    assistantPage: {
      heading: 'Multilingual Voice Assistant',
      subheading:
        'Listen to how SwarSathi guides you calmly in Tamil, Kannada, Hindi, or English, then begin your application.',
      listenSampleCta: 'Listen to Voice Sample',
      stopSampleCta: 'Stop Voice Sample',
      sampleSpeechText:
        'Namaste. Welcome to SwarSathi. I will ask you one simple question at a time in your language.',
      launchPensionCta: 'Start Old Age Pension Form',
      supportedCommandsHeading: 'Helpful Voice Commands You Can Say Anytime',
      commands: [
        { label: 'Confirm answer', phrase: 'Yes' },
        { label: 'Reject & retry', phrase: 'No' },
        { label: 'Hear question again', phrase: 'Repeat' },
        { label: 'Previous question', phrase: 'Go back' },
        { label: 'Edit applicant name', phrase: 'Change my name' },
      ],
    },
    helpPage: {
      heading: 'Help & Citizen Support Guide',
      subheading:
        'Clear answers for citizens, family members, and community volunteers assisting applicants.',
      supportNote:
        'Tip: For the clearest Tamil, Kannada, and Hindi document printout, choose Print PDF (Save as PDF) on the final screen.',
    },
  },
  'ta-IN': {
    nav: {
      home: 'முகப்பு',
      schemes: 'திட்டங்கள்',
      eligibility: 'தகுதி உதவி',
      apply: 'படிவத் தயாரிப்பு',
      documents: 'ஆவண வழிகாட்டி',
      assistant: 'குரல் உதவியாளர்',
      help: 'உதவி',
      languageLabel: 'மொழி',
      menuOpenLabel: 'வழிசெலுத்தல் பட்டியைத் திற',
      menuCloseLabel: 'வழிசெலுத்தல் பட்டியை மூடு',
    },
    hero: {
      badge: 'சுயாதீன குடிமக்கள் குரல் தளம்',
      heading: 'அரசு சேவைகள், அனைவருக்கும் எளிமையாக்கப்பட்டுள்ளன.',
      subheading:
        'மூத்த குடிமக்கள் மற்றும் முதல் முறையாக இணையத்தைப் பயன்படுத்துவோர் தமிழ், கன்னடம், இந்தி அல்லது ஆங்கிலத்தில் பேசியே விண்ணப்ப வரைவுகளைத் தயாரிக்க SwarSathi உதவுகிறது.',
      primaryCta: 'உங்கள் குரலில் தொடங்குங்கள்',
      secondaryCta: 'அரசு திட்டங்களைப் பாருங்கள்',
      imageAlt:
        'வீட்டில் குடும்ப உறுப்பினர் அருகில் அமர்ந்திருக்க, மூத்த இந்தியப் பெண்மணி சிரித்தபடி கைபேசியில் பேசும் புகைப்படம்.',
    },
    services: {
      heading: 'குடிமக்கள் நலத் திட்டப் பிரிவுகள்',
      subheading:
        'முக்கிய நலத்திட்டப் பிரிவுகளைப் பாருங்கள். முதியோர் ஓய்வூதியத்திற்கு முழு குரல் வழி வரைவு இப்போது தயாராக உள்ளது.',
      items: [
        {
          id: 'old-age',
          title: 'முதியோர் ஓய்வூதியம்',
          description:
            '60 வயது மற்றும் அதற்கு மேற்பட்ட மூத்த குடிமக்களுக்கான 9-படி குரல் வழி விண்ணப்ப வரைவைத் தயாரித்து அச்சிடலாம்.',
          statusLabel: 'குரல் வழிகாட்டுதல் · இப்போது கிடைக்கிறது',
          availableNow: true,
          actionLabel: 'விண்ணப்பம் தொடங்கு',
        },
        {
          id: 'widow',
          title: 'விதவை ஓய்வூதியம்',
          description:
            'மாநில விதவை உதவித் திட்டங்களுக்கான பொதுத் தகுதி மற்றும் தேவையான ஆவண விவரங்களைப் பாருங்கள்.',
          statusLabel: 'பிரிவு தகவல் · விரைவில்',
          availableNow: false,
          actionLabel: 'ஆவணங்களைப் பார்',
        },
        {
          id: 'disability',
          title: 'மாற்றுத்திறனாளி ஓய்வூதியம்',
          description:
            'மாற்றுத்திறனாளிகள் நல உதவிக்கான தேவையான ஆவணங்கள் மற்றும் தயாரிப்புப் படிகளைப் பாருங்கள்.',
          statusLabel: 'பிரிவு தகவல் · விரைவில்',
          availableNow: false,
          actionLabel: 'ஆவணங்களைப் பார்',
        },
        {
          id: 'other',
          title: 'பிற அரசு சேவைகள்',
          description:
            'இந்தியா முழுவதும் பிராந்திய மொழி குரல் உதவிக்காகத் திட்டமிடப்பட்டுள்ள பிற சேவைகளைப் பாருங்கள்.',
          statusLabel: 'பிரிவுகளைப் பாருங்கள்',
          availableNow: false,
          actionLabel: 'திட்டங்களைப் பார்',
        },
      ],
    },
    howItWorks: {
      heading: 'SwarSathi எவ்வாறு செயல்படுகிறது',
      subheading: 'சிறிய படிவங்களில் சிரமமின்றி விவரங்களை நிரப்ப மூன்று எளிய படிகள்.',
      steps: [
        {
          number: '01',
          title: 'உங்கள் மொழியைத் தேர்வுசெய்யுங்கள்',
          description:
            'தமிழ், கன்னடம், இந்தி அல்லது ஆங்கிலத்தைத் தேர்ந்தெடுக்கவும். அனைத்து வழிகாட்டலும் உடனே மாறும்.',
        },
        {
          number: '02',
          title: 'இயல்பாகப் பேசி உறுதிப்படுத்துங்கள்',
          description:
            'ஒரு நேரத்தில் ஒரு எளிய கேள்விக்குப் பதில் சொல்லுங்கள். SwarSathi பதிலை வாசித்து ஆம்/இல்லை எனக் கேட்கும்.',
        },
        {
          number: '03',
          title: 'சரிபார்த்து PDF அச்சிடுங்கள்',
          description:
            'ஆதார் மற்றும் வங்கி எண்கள் மறைக்கப்பட்ட நிலையில் 9 விவரங்களையும் சரிபார்த்து A4 வரைவை அச்சிடுங்கள்.',
        },
      ],
    },
    languagesSection: {
      heading: 'கிடைக்கும் மொழிகள்',
      subheading: 'எப்போது வேண்டுமானாலும் நான்கு இந்திய மொழிகளில் மாற்றிக் கொள்ளலாம்.',
      activeBadge: 'தேர்ந்தெடுக்கப்பட்டது',
    },
    privacySection: {
      heading: 'குடிமக்கள் தரவு எவ்வாறு பாதுகாக்கப்படுகிறது',
      subheading: 'உங்கள் தனிப்பட்ட தகவல்கள் உங்கள் கட்டுப்பாட்டில் பாதுகாப்பாக இருக்கும்.',
      points: [
        {
          title: 'நிரந்தர தரவுத்தளம் இல்லை',
          description:
            'உங்கள் பதில்கள் தற்காலிக நினைவகத்தில் மட்டுமே இருக்கும்; ரத்து செய்தால் உடனே அழிக்கப்படும்.',
        },
        {
          title: 'முக்கிய எண்கள் சாதனத்திலேயே இருக்கும்',
          description:
            'ஆதார், கைபேசி மற்றும் வங்கி எண்கள் உங்கள் உலாவியிலேயே சரிபார்க்கப்படும்; AI சேவைக்கு அனுப்பப்படாது.',
        },
        {
          title: 'மறைக்கப்பட்ட முன்னோட்டம்',
          description:
            'சரிபார்ப்புத் திரையிலும் PDF வரைவிலும் முக்கிய எண்கள் இயல்பாக மறைக்கப்படும்.',
        },
      ],
    },
    documentsSection: {
      heading: 'ஆவணத் தயாரிப்பு',
      subheading: 'முதியோர் ஓய்வூதிய வரைவைத் தொடங்கும் முன் இந்த நான்கு விவரங்களை அருகில் வைத்திருங்கள்.',
      ctaLabel: 'முழு ஆவண வழிகாட்டியைத் திற',
      items: [
        {
          id: 'age',
          title: 'பிறந்த தேதி / வயது சான்று',
          purpose: 'குறைந்தது 60 வயது தகுதியை உறுதிப்படுத்த.',
          privacyNote: 'உள்ளூரிலேயே சரிபார்க்கப்படும்.',
        },
        {
          id: 'aadhaar',
          title: '12 இலக்க ஆதார் அட்டை',
          purpose: 'விண்ணப்பதாரர் அடையாள விவரத்தைப் பதிவு செய்ய.',
          privacyNote: 'இயல்பாக மறைக்கப்படும்.',
        },
        {
          id: 'mobile',
          title: '10 இலக்க கைபேசி எண்',
          purpose: 'தொடர்பு விவரங்களைப் படிவத்தில் சேர்க்க.',
          privacyNote: 'AI சேவைக்கு அனுப்பப்படாது.',
        },
        {
          id: 'bank',
          title: 'வங்கி கணக்குப் புத்தகம்',
          purpose: 'ஆரம்ப பூஜ்ஜியங்களுடன் கணக்கு எண்ணைச் சரியாகப் பதிவு செய்ய.',
          privacyNote: 'உங்கள் உலாவியில் மட்டுமே செயலாக்கப்படும்.',
        },
      ],
    },
    faqSection: {
      heading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      items: [
        {
          question: 'SwarSathi நேரடியாக அரசிடம் விண்ணப்பத்தைச் சமர்ப்பிக்குமா?',
          answer:
            'இல்லை. SwarSathi ஒரு சுயாதீன குடிமக்கள் உதவித் தளமாகும். இது உங்கள் அருகிலுள்ள அரசு அலுவலகம் அல்லது அதிகாரப்பூர்வ இணையதளத்தில் சமர்ப்பிக்கத் தேவையான சுத்தமான வரைவு PDF-ஐத் தயாரிக்க உதவுகிறது.',
        },
        {
          question: 'குரல் வசதி இல்லாவிட்டால் என்ன செய்வது?',
          answer:
            'எந்தக் கேள்வியிலும் கீழே உள்ள பெரிய தட்டச்சுப் பெட்டியைப் பயன்படுத்தி எளிதாகப் பதிலளிக்கலாம்.',
        },
        {
          question: 'ஆதார் மற்றும் வங்கி எண்கள் சேமிக்கப்படுமா?',
          answer:
            'இல்லை. ஆதார், கைபேசி மற்றும் வங்கி கணக்கு எண்கள் எந்தத் தரவுத்தளத்திலும் உலாவி நினைவகத்திலும் சேமிக்கப்படாது.',
        },
        {
          question: 'தமிழ் எழுத்துகள் தெளிவாக அச்சிட எந்த வசதியைத் தேர்வு செய்ய வேண்டும்?',
          answer:
            'இறுதித் திரையில் "PDF அச்சிடு" (Save as PDF) என்பதைத் தேர்வு செய்தால் உலாவியின் HarfBuzz எழுத்து வடிவமைப்பு மூலம் மிகத் தெளிவான தமிழ் நகல் கிடைக்கும்.',
        },
      ],
    },
    footer: {
      independentDisclaimer:
        'SwarSathi ஒரு சுயாதீன குடிமக்கள் உதவித் தளமாகும். இது இந்திய அரசு அல்லது எந்த மாநில அரசின் அதிகாரப்பூர்வ இணையதளமோ அரசுத் துறையோ அல்ல.',
      privacySummary:
        'குரல் அங்கீகாரம் உலாவியின் பேச்சு சேவையைப் பயன்படுத்துகிறது. தனிப்பட்ட தகவல்கள் நிரந்தரமாகச் சேமிக்கப்படாது.',
      copyrightLine: 'SwarSathi · Your Voice. Your Rights. Your Services.',
    },
    schemesPage: {
      heading: 'அரசு நலத் திட்டங்களைப் பாருங்கள்',
      subheading: 'திட்டப் பிரிவுகளைப் பார்த்து குரல் வழி வரைவுத் தயாரிப்பைத் தொடங்குங்கள்.',
      notice:
        'தற்போது முதியோர் ஓய்வூதியத்திற்கு மட்டுமே முழு 9-படி குரல் வசதி உள்ளது. பிற பிரிவுகள் தகவல் மற்றும் ஆவண விழிப்புணர்வுக்காகக் காட்டப்படுகின்றன.',
      startPensionCta: 'முதியோர் ஓய்வூதிய குரல் படிவத்தைத் தொடங்கு',
    },
    eligibilityPage: {
      heading: 'முதியோர் ஓய்வூதியத் தகுதி உதவியாளர்',
      subheading: 'பேசத் தொடங்கும் முன் அடிப்படை வயது மற்றும் ஆவணத் தயார் நிலையைச் சரிபார்க்கவும்.',
      ageQuestion: 'விண்ணப்பதாரரின் வயது என்ன (ஆண்டுகளில்)?',
      agePlaceholder: 'வயதை உள்ளிடவும் (எ.கா. 65)',
      residencyQuestion: 'உங்கள் கிராமம்/மாவட்டம் மற்றும் வங்கிப் புத்தகம் தயாராக உள்ளதா?',
      yesOption: 'ஆம், தயார்',
      noOption: 'இன்னும் இல்லை',
      checkButton: 'தயார் நிலையைச் சரிபார்',
      eligibleTitle: 'முதியோர் ஓய்வூதிய வரைவு தயாரிக்கத் தயார்',
      eligibleBody:
        'விண்ணப்பதாரர் குறைந்தபட்சம் 60 வயது தகுதியைப் பூர்த்தி செய்கிறார். இறுதி அரசுத் தகுதியை உரிய அரசு அதிகாரியிடம் உறுதிப்படுத்தவும்.',
      notEligibleTitle: 'குறைந்தபட்ச வயது வரம்பு பூர்த்தியாகவில்லை',
      notEligibleBody:
        'முதியோர் ஓய்வூதிய வரைவிற்கு குறைந்தது 60 வயது தேவை. பிற திட்ட விவரங்களைத் திட்டங்கள் பக்கத்தில் பார்க்கலாம்.',
      proceedCta: 'குரல் மூலம் முதியோர் ஓய்வூதியத்தைத் தொடங்கு',
    },
    assistantPage: {
      heading: 'பன்மொழி குரல் உதவியாளர்',
      subheading:
        'தமிழ், கன்னடம், இந்தி அல்லது ஆங்கிலத்தில் SwarSathi எவ்வாறு வழிகாட்டுகிறது என்பதைக் கேட்டு விண்ணப்பத்தைத் தொடங்குங்கள்.',
      listenSampleCta: 'குரல் மாதிரியைக் கேளுங்கள்',
      stopSampleCta: 'நிறுத்து',
      sampleSpeechText:
        'வணக்கம். SwarSathi-க்கு வரவேற்கிறோம். உங்கள் மொழியில் ஒரு நேரத்தில் ஒரு எளிய கேள்வியைக் கேட்பேன்.',
      launchPensionCta: 'முதியோர் ஓய்வூதியப் படிவத்தைத் தொடங்கு',
      supportedCommandsHeading: 'நீங்கள் சொல்லக்கூடிய எளிய குரல் கட்டளைகள்',
      commands: [
        { label: 'பதிலை உறுதிப்படுத்த', phrase: 'ஆம்' },
        { label: 'மறுத்து மீண்டும் சொல்ல', phrase: 'இல்லை' },
        { label: 'கேள்வியை மீண்டும் கேட்க', phrase: 'மீண்டும் சொல்லுங்கள்' },
        { label: 'முந்தைய கேள்விக்குச் செல்ல', phrase: 'பின்னால் செல்லுங்கள்' },
        { label: 'பெயரை மாற்ற', phrase: 'பெயரை மாற்றுங்கள்' },
      ],
    },
    helpPage: {
      heading: 'உதவி மற்றும் குடிமக்கள் வழிகாட்டி',
      subheading: 'விண்ணப்பதாரர்கள் மற்றும் உதவும் குடும்ப உறுப்பினர்களுக்கான தெளிவான வழிகாட்டுதல்.',
      supportNote:
        'குறிப்பு: மிகத் தெளிவான தமிழ் அச்சு நகலுக்கு இறுதித் திரையில் "PDF அச்சிடு" (Save as PDF) என்பதைப் பயன்படுத்தவும்.',
    },
  },
  'kn-IN': {
    nav: {
      home: 'ಮುಖಪುಟ',
      schemes: 'ಯೋಜನೆಗಳು',
      eligibility: 'ಅರ್ಹತೆ ಸಹಾಯಕ',
      apply: 'ಅರ್ಜಿ ಸಿದ್ಧತೆ',
      documents: 'ದಾಖಲೆ ಮಾರ್ಗದರ್ಶಿ',
      assistant: 'ಧ್ವನಿ ಸಹಾಯಕ',
      help: 'ಸಹಾಯ',
      languageLabel: 'ಭಾಷೆ',
      menuOpenLabel: 'ಮೆನು ತೆರೆಯಿರಿ',
      menuCloseLabel: 'ಮೆನು ಮುಚ್ಚಿರಿ',
    },
    hero: {
      badge: 'ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಧ್ವನಿ ವೇದಿಕೆ',
      heading: 'ಸರ್ಕಾರಿ ಸೇವೆಗಳು, ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಸುಲಭವಾಗಿ.',
      subheading:
        'ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಮೊದಲ ಬಾರಿಗೆ ಡಿಜಿಟಲ್ ಸೇವೆ ಬಳಸುವವರು ಕನ್ನಡ, ತಮಿಳು, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡುವ ಮೂಲಕ ಅರ್ಜಿ ಕರಡುಗಳನ್ನು ಸಿದ್ಧಪಡಿಸಲು SwarSathi ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
      primaryCta: 'ನಿಮ್ಮ ಧ್ವನಿಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ',
      secondaryCta: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
      imageAlt:
        'ಮನೆಯ ಕುಟುಂಬದ ಸದಸ್ಯರ ಪಕ್ಕದಲ್ಲಿ ಕುಳಿತು ಹಿರಿಯ ಭಾರತೀಯ ಮಹಿಳೆಯೊಬ್ಬರು ನಗುಮುಖದಿಂದ ಸ್ಮಾರ್ಟ್‌ಫೋನ್‌ನಲ್ಲಿ ಮಾತನಾಡುತ್ತಿರುವ ಚಿತ್ರ.',
    },
    services: {
      heading: 'ನಾಗರಿಕ ಕಲ್ಯಾಣ ವಿಭಾಗಗಳು',
      subheading:
        'ಪ್ರಮುಖ ಪಿಂಚಣಿ ಮತ್ತು ಕಲ್ಯಾಣ ವಿಭಾಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ. ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿಗಾಗಿ ಧ್ವನಿ-ಮಾರ್ಗದರ್ಶಿತ ಕರಡು ಈಗ ಲಭ್ಯವಿದೆ.',
      items: [
        {
          id: 'old-age',
          title: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ',
          description:
            '60 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರಿಗಾಗಿ 9-ಹಂತದ ಧ್ವನಿ ಅರ್ಜಿ ಕರಡು ಸಿದ್ಧಪಡಿಸಿ ಪ್ರಿಂಟ್ ತೆಗೆಯಿರಿ.',
          statusLabel: 'ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ · ಈಗ ಲಭ್ಯ',
          availableNow: true,
          actionLabel: 'ಅರ್ಜಿ ಪ್ರಾರಂಭಿಸಿ',
        },
        {
          id: 'widow',
          title: 'ವಿಧವಾ ಪಿಂಚಣಿ',
          description:
            'ರಾಜ್ಯ ವಿಧವಾ ಸಹಾಯ ಯೋಜನೆಗಳಿಗೆ ಸಾಮಾನ್ಯ ಅರ್ಹತೆ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳ ಮಾಹಿತಿಯನ್ನು ನೋಡಿ.',
          statusLabel: 'ವಿಭಾಗದ ಮಾಹಿತಿ · ಶೀಘ್ರದಲ್ಲಿ',
          availableNow: false,
          actionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ ನೋಡಿ',
        },
        {
          id: 'disability',
          title: 'ಅಂಗವಿಕಲ ಪಿಂಚಣಿ',
          description:
            'ಅಂಗವಿಕಲ ಕಲ್ಯಾಣ ಸಹಾಯಕ್ಕಾಗಿ ಅಗತ್ಯ ದಾಖಲೆಗಳು ಮತ್ತು ಸಿದ್ಧತಾ ಹಂತಗಳನ್ನು ನೋಡಿ.',
          statusLabel: 'ವಿಭಾಗದ ಮಾಹಿತಿ · ಶೀಘ್ರದಲ್ಲಿ',
          availableNow: false,
          actionLabel: 'ದಾಖಲೆ ಪಟ್ಟಿ ನೋಡಿ',
        },
        {
          id: 'other',
          title: 'ಇತರ ಸರ್ಕಾರಿ ಸೇವೆಗಳು',
          description:
            'ಪ್ರಾದೇಶಿಕ ಭಾಷೆಯ ಧ್ವನಿ ಸಹಾಯಕ್ಕಾಗಿ ಯೋಜಿಸಲಾದ ಇತರ ನಾಗರಿಕ ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.',
          statusLabel: 'ವರ್ಗಗಳನ್ನು ನೋಡಿ',
          availableNow: false,
          actionLabel: 'ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
        },
      ],
    },
    howItWorks: {
      heading: 'SwarSathi ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      subheading: 'ಸಣ್ಣ ಫಾರ್ಮ್‌ಗಳ ತೊಂದರೆಯಿಲ್ಲದೆ ಅರ್ಜಿ ಸಿದ್ಧಪಡಿಸಲು ಮೂರು ಸರಳ ಹಂತಗಳು.',
      steps: [
        {
          number: '01',
          title: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
          description:
            'ಕನ್ನಡ, ತಮಿಳು, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್ ಆಯ್ಕೆಮಾಡಿ. ಎಲ್ಲ ಸೂಚನೆಗಳು ತಕ್ಷಣ ಬದಲಾಗುತ್ತವೆ.',
        },
        {
          number: '02',
          title: 'ಸಹಜವಾಗಿ ಮಾತನಾಡಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ',
          description:
            'ಒಂದು ಬಾರಿಗೆ ಒಂದು ಸರಳ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ. SwarSathi ಉತ್ತರವನ್ನು ಓದಿ ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಕೇಳುತ್ತದೆ.',
        },
        {
          number: '03',
          title: 'ಪರಿಶೀಲಿಸಿ ಮತ್ತು PDF ಪ್ರಿಂಟ್ ತೆಗೆಯಿರಿ',
          description:
            'ಆಧಾರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗಳನ್ನು ಮರೆಮಾಡಿರುವ 9 ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ A4 ಕರಡು ಪಡೆಯಿರಿ.',
        },
      ],
    },
    languagesSection: {
      heading: 'ಲಭ್ಯವಿರುವ ಭಾಷೆಗಳು',
      subheading: 'ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ನಾಲ್ಕು ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಬದಲಾಯಿಸಬಹುದು.',
      activeBadge: 'ಆಯ್ಕೆಯಾಗಿದೆ',
    },
    privacySection: {
      heading: 'ನಾಗರಿಕ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ರಕ್ಷಿಸಲಾಗುತ್ತದೆ',
      subheading: 'ನಿಮ್ಮ ಗೌಪ್ಯತೆಗೆ ಮೊದಲ ಆದ್ಯತೆ—ಸೂಕ್ಷ್ಮ ಸಂಖ್ಯೆಗಳು ನಿಮ್ಮ ನಿಯಂತ್ರಣದಲ್ಲಿರುತ್ತವೆ.',
      points: [
        {
          title: 'ಶಾಶ್ವತ ಡೇಟಾಬೇಸ್ ಇಲ್ಲ',
          description:
            'ನಿಮ್ಮ ಉತ್ತರಗಳು ತಾತ್ಕಾಲಿಕ ಮೆಮೊರಿಯಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತವೆ ಮತ್ತು ರದ್ದು ಮಾಡಿದಾಗ ಅಳಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          title: 'ಸೂಕ್ಷ್ಮ ಸಂಖ್ಯೆಗಳು ಸ್ಥಳೀಯವಾಗಿರುತ್ತವೆ',
          description:
            'ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ; AI ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
        },
        {
          title: 'ಮರೆಮಾಡಿದ ಮುನ್ನೋಟ',
          description:
            'ಪರಿಶೀಲನಾ ಪರದೆ ಮತ್ತು PDF ಕರಡಿನಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಸಂಖ್ಯೆಗಳನ್ನು ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಮರೆಮಾಡಲಾಗುತ್ತದೆ.',
        },
      ],
    },
    documentsSection: {
      heading: 'ದಾಖಲೆ ಸಿದ್ಧತೆ',
      subheading: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಕರಡು ಪ್ರಾರಂಭಿಸುವ ಮೊದಲು ಈ ನಾಲ್ಕು ವಿವರಗಳನ್ನು ಹತ್ತಿರ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      ctaLabel: 'ಪೂರ್ಣ ದಾಖಲೆ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ',
      items: [
        {
          id: 'age',
          title: 'ಜನ್ಮ ದಿನಾಂಕ / ವಯಸ್ಸಿನ ದಾಖಲೆ',
          purpose: 'ಕನಿಷ್ಠ 60 ವರ್ಷ ವಯಸ್ಸಿನ ಅರ್ಹತೆಯನ್ನು ಖಚಿತಪಡಿಸಲು.',
          privacyNote: 'ಸ್ಥಳೀಯವಾಗಿ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.',
        },
        {
          id: 'aadhaar',
          title: '12 ಅಂಕಿಯ ಆಧಾರ್ ಕಾರ್ಡ್',
          purpose: 'ಕರಡು ಅರ್ಜಿಯಲ್ಲಿ ಗುರುತಿನ ವಿವರ ದಾಖಲಿಸಲು.',
          privacyNote: 'ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ ಮರೆಮಾಡಲಾಗುತ್ತದೆ.',
        },
        {
          id: 'mobile',
          title: '10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ',
          purpose: 'ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ದಾಖಲಿಸಲು.',
          privacyNote: 'AI ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
        },
        {
          id: 'bank',
          title: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಖಾತೆ ಸಂಖ್ಯೆ',
          purpose: 'ಆರಂಭಿಕ ಶೂನ್ಯಗಳೊಂದಿಗೆ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ಸರಿಯಾಗಿ ನಮೂದಿಸಲು.',
          privacyNote: 'ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿಯೇ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ.',
        },
      ],
    },
    faqSection: {
      heading: 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು',
      items: [
        {
          question: 'SwarSathi ನೇರವಾಗಿ ಸರ್ಕಾರಕ್ಕೆ ಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸುತ್ತದೆಯೇ?',
          answer:
            'ಇಲ್ಲ. SwarSathi ಒಂದು ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಸಹಾಯ ವೇದಿಕೆಯಾಗಿದೆ. ನಿಮ್ಮ ಸ್ಥಳೀಯ ಸರ್ಕಾರಿ ಕಚೇರಿ ಅಥವಾ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗೆ ತೆಗೆದುಕೊಂಡು ಹೋಗಲು ಸ್ಪಷ್ಟವಾದ ಕರಡು PDF ಸಿದ್ಧಪಡಿಸಲು ಇದು ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
        },
        {
          question: 'ಧ್ವನಿ ಬಳಸಲು ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ಏನು ಮಾಡುವುದು?',
          answer:
            'ಪ್ರತಿ ಪ್ರಶ್ನೆಯ ಕೆಳಗೆ ಇರುವ ದೊಡ್ಡ ಟೈಪ್ ಬಾಕ್ಸ್ ಮೂಲಕ ನೀವು ಸುಲಭವಾಗಿ ಉತ್ತರಿಸಬಹುದು.',
        },
        {
          question: 'ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆಯೇ?',
          answer:
            'ಇಲ್ಲ. ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ಯಾವುದೇ ಡೇಟಾಬೇಸ್ ಅಥವಾ ಬ್ರೌಸರ್ ಸ್ಟೋರೇಜ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
        },
        {
          question: 'ಕನ್ನಡ ಅಕ್ಷರಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಮುದ್ರಣವಾಗಲು ಯಾವ ಆಯ್ಕೆ ಉತ್ತಮ?',
          answer:
            'ಕೊನೆಯ ಪರದೆಯಲ್ಲಿ "PDF ಪ್ರಿಂಟ್ ಮಾಡಿ" (Save as PDF) ಬಳಸಿದರೆ ಬ್ರೌಸರ್‌ನ ಸ್ಥಳೀಯ HarfBuzz ಶೇಪಿಂಗ್‌ನಿಂದ ಸ್ಪಷ್ಟ ಕನ್ನಡ ಮುದ್ರಣ ಲಭ್ಯವಾಗುತ್ತದೆ.',
        },
      ],
    },
    footer: {
      independentDisclaimer:
        'SwarSathi ಒಂದು ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಸಹಾಯ ವೇದಿಕೆಯಾಗಿದೆ. ಇದು ಭಾರತ ಸರ್ಕಾರ ಅಥವಾ ಯಾವುದೇ ರಾಜ್ಯ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಅಲ್ಲ.',
      privacySummary:
        'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯು ಬ್ರೌಸರ್ ಸ್ಪೀಚ್ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ. ವೈಯಕ್ತಿಕ ದಾಖಲೆಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
      copyrightLine: 'SwarSathi · Your Voice. Your Rights. Your Services.',
    },
    schemesPage: {
      heading: 'ನಾಗರಿಕ ಯೋಜನೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      subheading: 'ಕಲ್ಯಾಣ ವಿಭಾಗಗಳನ್ನು ನೋಡಿ ಮತ್ತು ಲಭ್ಯವಿರುವ ಧ್ವನಿ ಫಾರ್ಮ್ ಪ್ರಾರಂಭಿಸಿ.',
      notice:
        'ಪ್ರಸ್ತುತ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿಗೆ ಮಾತ್ರ ಪೂರ್ಣ 9-ಹಂತದ ಧ್ವನಿ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ. ಇತರ ವಿಭಾಗಗಳು ಮಾಹಿತಿ ಮತ್ತು ದಾಖಲೆ ಅರಿವಿಗಾಗಿವೆ.',
      startPensionCta: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಧ್ವನಿ ಫಾರ್ಮ್ ಪ್ರಾರಂಭಿಸಿ',
    },
    eligibilityPage: {
      heading: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಅರ್ಹತಾ ಸಹಾಯಕ',
      subheading: 'ಮಾತನಾಡುವ ಮೊದಲು ಮೂಲ ವಯಸ್ಸು ಮತ್ತು ದಾಖಲೆ ಸಿದ್ಧತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ageQuestion: 'ಅರ್ಜಿದಾರರ ವಯಸ್ಸು ಎಷ್ಟು (ವರ್ಷಗಳಲ್ಲಿ)?',
      agePlaceholder: 'ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ (ಉದಾ. 65)',
      residencyQuestion: 'ಗ್ರಾಮ/ಜಿಲ್ಲೆ ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಸಿದ್ಧವಾಗಿದೆಯೇ?',
      yesOption: 'ಹೌದು, ಸಿದ್ಧವಾಗಿದೆ',
      noOption: 'ಇನ್ನೂ ಇಲ್ಲ',
      checkButton: 'ಸಿದ್ಧತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
      eligibleTitle: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಕರಡು ತಯಾರಿಸಲು ಸಿದ್ಧ',
      eligibleBody:
        'ಅರ್ಜಿದಾರರು ಕನಿಷ್ಠ 60 ವರ್ಷ ವಯಸ್ಸಿನ ಅರ್ಹತೆಯನ್ನು ಹೊಂದಿದ್ದಾರೆ. ಅಂತಿಮ ಅಧಿಕೃತ ಅರ್ಹತೆಯನ್ನು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರದಿಂದ ಪರಿಶೀಲಿಸಬೇಕು.',
      notEligibleTitle: 'ಕನಿಷ್ಠ ವಯಸ್ಸಿನ ಮಿತಿ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ',
      notEligibleBody:
        'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಕರಡಿಗಾಗಿ ಅರ್ಜಿದಾರರಿಗೆ ಕನಿಷ್ಠ 60 ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು. ಇತರ ವಿಭಾಗಗಳನ್ನು ಯೋಜನೆಗಳ ಪುಟದಲ್ಲಿ ನೋಡಿ.',
      proceedCta: 'ಧ್ವನಿಯೊಂದಿಗೆ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಪ್ರಾರಂಭಿಸಿ',
    },
    assistantPage: {
      heading: 'ಬಹುಭಾಷಾ ಧ್ವನಿ ಸಹಾಯಕ',
      subheading:
        'ಕನ್ನಡ, ತಮಿಳು, ಹಿಂದಿ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ SwarSathi ಹೇಗೆ ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ ಎಂಬುದನ್ನು ಕೇಳಿ ಮತ್ತು ಅರ್ಜಿ ಪ್ರಾರಂಭಿಸಿ.',
      listenSampleCta: 'ಧ್ವನಿ ಮಾದರಿ ಕೇಳಿ',
      stopSampleCta: 'ನಿಲ್ಲಿಸಿ',
      sampleSpeechText:
        'ನಮಸ್ಕಾರ. SwarSathi ಗೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಒಂದೇ ಬಾರಿಗೆ ಒಂದು ಸರಳ ಪ್ರಶ್ನೆಯನ್ನು ನಾನು ಕೇಳುತ್ತೇನೆ.',
      launchPensionCta: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಅರ್ಜಿ ಪ್ರಾರಂಭಿಸಿ',
      supportedCommandsHeading: 'ನೀವು ಹೇಳಬಹುದಾದ ಉಪಯುಕ್ತ ಧ್ವನಿ ಆದೇಶಗಳು',
      commands: [
        { label: 'ಉತ್ತರವನ್ನು ದೃಢೀಕರಿಸಲು', phrase: 'ಹೌದು' },
        { label: 'ನಿರಾಕರಿಸಿ ಮತ್ತೆ ಹೇಳಲು', phrase: 'ಇಲ್ಲ' },
        { label: 'ಪ್ರಶ್ನೆಯನ್ನು ಮತ್ತೆ ಕೇಳಲು', phrase: 'ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ' },
        { label: 'ಹಿಂದಿನ ಪ್ರಶ್ನೆಗೆ ಹೋಗಲು', phrase: 'ಹಿಂದಕ್ಕೆ ಹೋಗಿ' },
        { label: 'ಹೆಸರನ್ನು ಬದಲಾಯಿಸಲು', phrase: 'ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ' },
      ],
    },
    helpPage: {
      heading: 'ಸಹಾಯ ಮತ್ತು ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶಿ',
      subheading: 'ಅರ್ಜಿದಾರರು ಮತ್ತು ಸಹಾಯ ಮಾಡುವ ಕುಟುಂಬದ ಸದಸ್ಯರಿಗೆ ಸರಳ ಮಾಹಿತಿ.',
      supportNote:
        'ಸಲಹೆ: ಸ್ಪಷ್ಟ ಕನ್ನಡ ಮುದ್ರಣಕ್ಕಾಗಿ ಕೊನೆಯ ಪರದೆಯಲ್ಲಿ "PDF ಪ್ರಿಂಟ್ ಮಾಡಿ" (Save as PDF) ಬಳಸಿ.',
    },
  },
  'hi-IN': {
    nav: {
      home: 'होम',
      schemes: 'योजनाएं देखें',
      eligibility: 'पात्रता सहायक',
      apply: 'फ़ॉर्म तैयारी',
      documents: 'दस्तावेज़ गाइड',
      assistant: 'वॉइस असिस्टेंट',
      help: 'सहायता',
      languageLabel: 'भाषा',
      menuOpenLabel: 'नेविगेशन मेनू खोलें',
      menuCloseLabel: 'नेविगेशन मेनू बंद करें',
    },
    hero: {
      badge: 'स्वतंत्र नागरिक आवाज़ मंच',
      heading: 'सरकारी सेवाएं, हर किसी के लिए आसान।',
      subheading:
        'SwarSathi बुज़ुर्ग नागरिकों और पहली बार डिजिटल सेवा उपयोग करने वालों को हिंदी, तमिल, कन्नड़ या अंग्रेज़ी में बोलकर आवेदन का ड्राफ्ट तैयार करने में मदद करता है।',
      primaryCta: 'अपनी आवाज़ से शुरू करें',
      secondaryCta: 'सरकारी योजनाएं देखें',
      imageAlt:
        'घर में परिवार के सदस्य के पास बैठकर मुस्कुराते हुए स्मार्टफोन पर बोलती हुई एक बुज़ुर्ग भारतीय महिला की तस्वीर।',
    },
    services: {
      heading: 'नागरिक कल्याण श्रेणियाँ',
      subheading:
        'प्रमुख पेंशन और कल्याण श्रेणियाँ देखें। वृद्धावस्था पेंशन के लिए आवाज़-आधारित ड्राफ्ट सुविधा अभी उपलब्ध है।',
      items: [
        {
          id: 'old-age',
          title: 'वृद्धावस्था पेंशन',
          description:
            '60 वर्ष और उससे अधिक आयु के वरिष्ठ नागरिकों के लिए 9-चरणों वाला आवाज़-आधारित ड्राफ्ट तैयार कर प्रिंट करें।',
          statusLabel: 'आवाज़ मार्गदर्शन · अभी उपलब्ध',
          availableNow: true,
          actionLabel: 'आवेदन शुरू करें',
        },
        {
          id: 'widow',
          title: 'विधवा पेंशन',
          description:
            'राज्य विधवा सहायता योजनाओं के लिए सामान्य पात्रता और आवश्यक दस्तावेज़ों की जानकारी देखें।',
          statusLabel: 'श्रेणी जानकारी · आगामी',
          availableNow: false,
          actionLabel: 'दस्तावेज़ देखें',
        },
        {
          id: 'disability',
          title: 'दिव्यांग पेंशन',
          description:
            'दिव्यांग कल्याण सहायता के लिए सामान्य दस्तावेज़ और तैयारी के चरण देखें।',
          statusLabel: 'श्रेणी जानकारी · आगामी',
          availableNow: false,
          actionLabel: 'दस्तावेज़ देखें',
        },
        {
          id: 'other',
          title: 'अन्य सरकारी सेवाएं',
          description:
            'भारतीय भाषाओं में आवाज़ सहायता के लिए योजनाबद्ध अन्य नागरिक सेवाओं की जानकारी देखें।',
          statusLabel: 'निर्देशिका देखें',
          availableNow: false,
          actionLabel: 'योजनाएं देखें',
        },
      ],
    },
    howItWorks: {
      heading: 'SwarSathi कैसे काम करता है',
      subheading: 'छोटे फॉर्म की परेशानी से बचने के लिए तीन सरल चरण।',
      steps: [
        {
          number: '01',
          title: 'अपनी भाषा चुनें',
          description:
            'हिंदी, तमिल, कन्नड़ या अंग्रेज़ी चुनें। हर सवाल और बटन तुरंत आपकी भाषा में बदल जाता है।',
        },
        {
          number: '02',
          title: 'बोलें और पुष्टि करें',
          description:
            'एक बार में एक सरल सवाल का जवाब बोलें। SwarSathi जवाब पढ़कर सुनाता है और हाँ या नहीं पूछता है।',
        },
        {
          number: '03',
          title: 'समीक्षा करें और ड्राफ्ट प्रिंट करें',
          description:
            'आधार, मोबाइल और बैंक नंबर को सुरक्षित रखते हुए सभी 9 विवरण जांचें और अपना A4 ड्राफ्ट डाउनलोड या प्रिंट करें।',
        },
      ],
    },
    languagesSection: {
      heading: 'उपलब्ध भाषाएं',
      subheading: 'आप कभी भी चार भारतीय भाषाओं में से कोई भी भाषा चुन सकते हैं।',
      activeBadge: 'चयनित',
    },
    privacySection: {
      heading: 'नागरिक डेटा की सुरक्षा कैसे होती है',
      subheading: 'आपकी गोपनीयता सबसे पहले है—संवेदनशील नंबर हमेशा आपके नियंत्रण में रहते हैं।',
      points: [
        {
          title: 'कोई स्थायी डेटाबेस नहीं',
          description:
            'आपके जवाब केवल अस्थायी सेशन मेमोरी में रहते हैं और रद्द करने या नया आवेदन शुरू करने पर मिटा दिए जाते हैं।',
        },
        {
          title: 'संवेदनशील अंक स्थानीय रहते हैं',
          description:
            'आधार, मोबाइल और बैंक खाता संख्या केवल आपके ब्राउज़र में जांची जाती है और बाहरी AI को नहीं भेजी जाती।',
        },
        {
          title: 'आंशिक रूप से छिपा पूर्वावलोकन',
          description:
            'समीक्षा स्क्रीन और डिफ़ॉल्ट PDF ड्राफ्ट में संवेदनशील नंबर छिपे रहते हैं जब तक आप स्वयं अनुमति न दें।',
        },
      ],
    },
    documentsSection: {
      heading: 'दस्तावेज़ की तैयारी',
      subheading: 'वृद्धावस्था पेंशन ड्राफ्ट शुरू करने से पहले ये चार विवरण अपने पास रखें।',
      ctaLabel: 'पूरा दस्तावेज़ गाइड खोलें',
      items: [
        {
          id: 'age',
          title: 'जन्म तिथि / आयु प्रमाण',
          purpose: 'न्यूनतम 60 वर्ष आयु की पुष्टि के लिए।',
          privacyNote: 'स्थानीय रूप से जांचा जाता है।',
        },
        {
          id: 'aadhaar',
          title: '12 अंकों का आधार कार्ड',
          purpose: 'ड्राफ्ट में आवेदक पहचान दर्ज करने के लिए।',
          privacyNote: 'डिफ़ॉल्ट रूप से छिपा रहता है।',
        },
        {
          id: 'mobile',
          title: '10 अंकों का मोबाइल नंबर',
          purpose: 'संपर्क विवरण दर्ज करने के लिए।',
          privacyNote: 'बाहरी AI को नहीं भेजा जाता।',
        },
        {
          id: 'bank',
          title: 'बैंक पासबुक खाता संख्या',
          purpose: 'शुरुआती शून्य के साथ खाता नंबर सही दर्ज करने के लिए।',
          privacyNote: 'केवल आपके ब्राउज़र में संसाधित होता है।',
        },
      ],
    },
    faqSection: {
      heading: 'अक्सर पूछे जाने वाले सवाल',
      items: [
        {
          question: 'क्या SwarSathi मेरा आवेदन सीधे सरकार के पास जमा करता है?',
          answer:
            'नहीं। SwarSathi एक स्वतंत्र नागरिक सहायता मंच है। यह आपको स्थानीय सरकारी कार्यालय या आधिकारिक पोर्टल पर ले जाने के लिए एक स्पष्ट ड्राफ्ट PDF तैयार करने में मदद करता है।',
        },
        {
          question: 'यदि मैं बोल न सकूँ या ब्राउज़र में माइक काम न करे तो क्या होगा?',
          answer:
            'आप हर सवाल के नीचे दिए गए बड़े टाइप बॉक्स में लिखकर भी आसानी से फॉर्म पूरा कर सकते हैं।',
        },
        {
          question: 'क्या मेरा आधार या बैंक नंबर ऑनलाइन सहेजा जाता है?',
          answer:
            'नहीं। आधार, मोबाइल और बैंक खाता संख्या कभी भी किसी डेटाबेस या ब्राउज़र स्टोरेज में सहेजी नहीं जाती।',
        },
        {
          question: 'हिंदी अक्षरों के साफ प्रिंट के लिए कौन-सा विकल्प बेहतर है?',
          answer:
            'अंतिम स्क्रीन पर "PDF प्रिंट करें" (Save as PDF) चुनने से ब्राउज़र का नेटिव HarfBuzz शेपर देवनागरी अक्षरों को बिल्कुल स्पष्ट प्रिंट करता है।',
        },
      ],
    },
    footer: {
      independentDisclaimer:
        'SwarSathi एक स्वतंत्र नागरिक सहायता मंच है। यह भारत सरकार या किसी राज्य सरकार से संबद्ध या आधिकारिक पोर्टल नहीं है।',
      privacySummary:
        'लाइव आवाज़ पहचान ब्राउज़र की स्पीच सेवा का उपयोग करती है। कोई भी व्यक्तिगत डेटा स्थायी रूप से सहेजा नहीं जाता।',
      copyrightLine: 'SwarSathi · Your Voice. Your Rights. Your Services.',
    },
    schemesPage: {
      heading: 'नागरिक योजनाएं देखें',
      subheading: 'कल्याण श्रेणियाँ देखें और उपलब्ध आवाज़-आधारित फॉर्म शुरू करें।',
      notice:
        'अभी केवल वृद्धावस्था पेंशन के लिए पूरा 9-चरण वाला आवाज़ फॉर्म उपलब्ध है। अन्य श्रेणियाँ केवल जानकारी और दस्तावेज़ जागरूकता के लिए हैं।',
      startPensionCta: 'वृद्धावस्था पेंशन वॉइस फॉर्म शुरू करें',
    },
    eligibilityPage: {
      heading: 'वृद्धावस्था पेंशन पात्रता सहायक',
      subheading: 'बोलकर फॉर्म भरने से पहले बुनियादी आयु और दस्तावेज़ तैयारी जांचें।',
      ageQuestion: 'आवेदक की आयु क्या है (वर्षों में)?',
      agePlaceholder: 'आयु लिखें (जैसे 65)',
      residencyQuestion: 'क्या आपके पास गाँव/जिला और बैंक पासबुक तैयार हैं?',
      yesOption: 'हाँ, तैयार हैं',
      noOption: 'अभी नहीं',
      checkButton: 'तैयारी जांचें',
      eligibleTitle: 'वृद्धावस्था पेंशन ड्राफ्ट के लिए तैयार',
      eligibleBody:
        'आवेदक ड्राफ्ट तैयारी के लिए न्यूनतम 60 वर्ष की आयु पूरी करते हैं। अंतिम आधिकारिक पात्रता संबंधित सरकारी अधिकारी से सत्यापित कराएं।',
      notEligibleTitle: 'न्यूनतम आयु सीमा पूरी नहीं हुई',
      notEligibleBody:
        'वृद्धावस्था पेंशन ड्राफ्ट के लिए आवेदक की आयु कम से कम 60 वर्ष होनी चाहिए। आप योजनाएं पृष्ठ पर अन्य श्रेणियां देख सकते हैं।',
      proceedCta: 'आवाज़ से वृद्धावस्था पेंशन शुरू करें',
    },
    assistantPage: {
      heading: 'बहुभाषी वॉइस असिस्टेंट',
      subheading:
        'सुनें कि SwarSathi हिंदी, तमिल, कन्नड़ या अंग्रेज़ी में कैसे मदद करता है, फिर अपना आवेदन शुरू करें।',
      listenSampleCta: 'आवाज़ का नमूना सुनें',
      stopSampleCta: 'आवाज़ रोकें',
      sampleSpeechText:
        'नमस्ते। SwarSathi में आपका स्वागत है। मैं आपकी भाषा में एक बार में एक सरल सवाल पूछूंगा।',
      launchPensionCta: 'वृद्धावस्था पेंशन फॉर्म शुरू करें',
      supportedCommandsHeading: 'उपयोगी वॉइस कमांड जो आप कभी भी बोल सकते हैं',
      commands: [
        { label: 'जवाब पक्का करने के लिए', phrase: 'हाँ' },
        { label: 'बदलकर फिर बोलने के लिए', phrase: 'नहीं' },
        { label: 'सवाल दोबारा सुनने के लिए', phrase: 'दोबारा बोलिए' },
        { label: 'पिछले सवाल पर जाने के लिए', phrase: 'पीछे जाइए' },
        { label: 'नाम बदलने के लिए', phrase: 'नाम बदलें' },
      ],
    },
    helpPage: {
      heading: 'सहायता और नागरिक गाइड',
      subheading: 'आवेदकों और उनकी मदद करने वाले परिवार के सदस्यों के लिए सरल मार्गदर्शन।',
      supportNote:
        'सुझाव: हिंदी अक्षरों के सबसे स्पष्ट प्रिंट के लिए अंतिम स्क्रीन पर "PDF प्रिंट करें" (Save as PDF) का उपयोग करें।',
    },
  },
};
