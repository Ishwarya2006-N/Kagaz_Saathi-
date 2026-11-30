import type { SupportedLanguageCode } from '../types/language';
import type {
  BeneficiaryGroupId,
  SchemeCategoryId,
  SchemeJurisdiction,
  SchemeVerificationStatus,
} from '../types/scheme';

export interface SchemeExplorerStrings {
  pageHeading: string;
  pageSubheading: string;
  privacyNotice: string;
  searchLabel: string;
  searchPlaceholder: string;
  voiceSearchCta: string;
  voiceListeningCta: string;
  voiceFallbackNote: string;
  filtersHeading: string;
  stateFilterLabel: string;
  districtFilterLabel: string;
  categoryFilterLabel: string;
  beneficiaryFilterLabel: string;
  jurisdictionFilterLabel: string;
  allStatesOption: string;
  allDistrictsOption: string;
  allCategoriesOption: string;
  allBeneficiariesOption: string;
  allJurisdictionsOption: string;
  districtNotApplicableNote: string;
  clearFiltersLabel: string;
  resultsCountTemplate: string;
  emptyStateHeading: string;
  emptyStateBody: string;
  viewDetailsCta: string;
  backToExplorerCta: string;
  launchVoiceDraftCta: string;
  notFoundHeading: string;
  notFoundBody: string;
  sectionTitles: {
    department: string;
    coverage: string;
    beneficiaryGroup: string;
    simpleEligibility: string;
    eligibilityRules: string;
    benefits: string;
    requiredDocuments: string;
    applicationProcess: string;
    officialLinks: string;
    officialWebsite: string;
    officialSource: string;
    sourceAuthority: string;
    lastVerifiedDate: string;
    verificationStatus: string;
  };
  voiceButtons: {
    readDescription: string;
    readEligibility: string;
    readDocuments: string;
    stopReading: string;
    typedAlternativeHint: string;
  };
  verificationLabels: Record<SchemeVerificationStatus, string>;
  unverifiedWarningTitle: string;
  unverifiedWarningBody: string;
  expiredBannerTitle: string;
  expiredBannerBody: string;
  jurisdictions: Record<SchemeJurisdiction, string>;
  categories: Record<SchemeCategoryId, string>;
  beneficiaryGroups: Record<BeneficiaryGroupId, string>;
}

export const SCHEME_EXPLORER_TRANSLATIONS: Record<
  SupportedLanguageCode,
  SchemeExplorerStrings
> = {
  'en-IN': {
    pageHeading: 'Government Scheme Explorer',
    pageSubheading:
      'Search verified Central Government and Tamil Nadu citizen welfare schemes by category, beneficiary group, state, or district.',
    privacyNotice:
      'Privacy First: Searching schemes never asks for Aadhaar, bank account numbers, OTPs, passwords, or user accounts.',
    searchLabel: 'Search by scheme name or keyword',
    searchPlaceholder: 'e.g. Old Age Pension, Widow, CMCHIS, Pudhumai Penn...',
    voiceSearchCta: 'Speak Search Query',
    voiceListeningCta: 'Listening… Tap to Stop',
    voiceFallbackNote: 'Typed search is always ready if microphone search is unavailable.',
    filtersHeading: 'Filter Schemes',
    stateFilterLabel: 'State / Coverage',
    districtFilterLabel: 'District (Tamil Nadu)',
    categoryFilterLabel: 'Scheme Category',
    beneficiaryFilterLabel: 'Beneficiary Group',
    jurisdictionFilterLabel: 'Scheme Level',
    allStatesOption: 'All Regions (Central & TN)',
    allDistrictsOption: 'All Districts',
    allCategoriesOption: 'All Categories',
    allBeneficiariesOption: 'All Groups',
    allJurisdictionsOption: 'Central & State',
    districtNotApplicableNote: 'District selection applies when Tamil Nadu or All Regions is selected.',
    clearFiltersLabel: 'Clear Filters',
    resultsCountTemplate: 'Showing {count} active schemes',
    emptyStateHeading: 'No matching active schemes found',
    emptyStateBody:
      'Try clearing one or more filters or searching with simpler words like pension, scholarship, health, or housing.',
    viewDetailsCta: 'View Official Details',
    backToExplorerCta: 'Back to Scheme Explorer',
    launchVoiceDraftCta: 'Start Voice Draft Application',
    notFoundHeading: 'Scheme record not found',
    notFoundBody: 'Please return to the Scheme Explorer to browse available verified schemes.',
    sectionTitles: {
      department: 'Responsible Government Department',
      coverage: 'Applicable Coverage',
      beneficiaryGroup: 'Beneficiary Group',
      simpleEligibility: 'Eligibility in Simple Words',
      eligibilityRules: 'Official Eligibility Requirements',
      benefits: 'Verified Benefits & Financial Support',
      requiredDocuments: 'Required Documents',
      applicationProcess: 'How to Apply',
      officialLinks: 'Official Government Portals & Verification Record',
      officialWebsite: 'Official Application Website',
      officialSource: 'Official Source URL',
      sourceAuthority: 'Source Authority',
      lastVerifiedDate: 'Last Verified Date',
      verificationStatus: 'Verification Status',
    },
    voiceButtons: {
      readDescription: 'Read Description Aloud',
      readEligibility: 'Explain Eligibility Aloud',
      readDocuments: 'Read Documents Aloud',
      stopReading: 'Stop Reading',
      typedAlternativeHint: 'All scheme details are also shown below in clear readable text.',
    },
    verificationLabels: {
      verified: 'Verified from Official Source',
      partially_verified: 'Information not yet verified (Partial)',
      unverified: 'Information not yet verified',
    },
    unverifiedWarningTitle: 'Information not yet verified',
    unverifiedWarningBody:
      'Some scheme figures (such as updated state pension amounts or local deadlines) are not yet verified from primary department orders. Confirm latest rules on the official portal below before applying.',
    expiredBannerTitle: 'Expired / Closed Scheme',
    expiredBannerBody:
      'This scheme is closed and is never listed as currently available. Do not submit new applications for this scheme.',
    jurisdictions: {
      central: 'Central Government',
      state: 'State Government',
    },
    categories: {
      old_age_pension: 'Old Age Pension',
      widow_pension: 'Widow Pension',
      disability_pension: 'Disability Pension',
      student_scholarships: 'Student Scholarships',
      women_and_child_welfare: 'Women and Child Welfare',
      healthcare_assistance: 'Healthcare Assistance',
      housing_assistance: 'Housing Assistance',
      employment_and_livelihood: 'Employment and Livelihood',
    },
    beneficiaryGroups: {
      senior_citizens: 'Senior Citizens (60+)',
      widows: 'Widows',
      persons_with_disabilities: 'Persons with Disabilities',
      students: 'Students',
      women_and_mothers: 'Women & Mothers',
      families_and_low_income: 'Low-Income / Eligible Families',
      rural_households: 'Rural Households',
    },
  },
  'ta-IN': {
    pageHeading: 'அரசு திட்டங்கள் தேடுதல்',
    pageSubheading:
      'சரிபார்க்கப்பட்ட மத்திய மற்றும் தமிழ்நாடு அரசு நலத்திட்டங்களை பிரிவு, பயனாளர், மாநிலம் அல்லது மாவட்டம் வாரியாகத் தேடுங்கள்.',
    privacyNotice:
      'தனியுரிமைப் பாதுகாப்பு: திட்டங்களைத் தேட ஆதார், வங்கிக் கணக்கு எண், OTP, கடவுச்சொல் அல்லது பயனர் கணக்கு தேவையில்லை.',
    searchLabel: 'திட்டத்தின் பெயர் அல்லது முக்கிய சொல்லால் தேடுக',
    searchPlaceholder: 'எ.கா. முதியோர் ஓய்வூதியம், விதவை, CMCHIS, புதுமைப் பெண்...',
    voiceSearchCta: 'பேசித் தேடுங்கள்',
    voiceListeningCta: 'கேட்கிறது… நிறுத்த அழுத்தவும்',
    voiceFallbackNote: 'மைக்ரோஃபோன் இல்லாதபோது தட்டச்சு செய்து எப்போதும் தேடலாம்.',
    filtersHeading: 'வடிகட்டிகள்',
    stateFilterLabel: 'மாநிலம் / பகுதி',
    districtFilterLabel: 'மாவட்டம் (தமிழ்நாடு)',
    categoryFilterLabel: 'திட்டப் பிரிவு',
    beneficiaryFilterLabel: 'பயனாளர் பிரிவு',
    jurisdictionFilterLabel: 'அரசு நிலை',
    allStatesOption: 'அனைத்துப் பகுதிகளும் (மத்திய அரசு & தமிழ்நாடு)',
    allDistrictsOption: 'அனைத்து மாவட்டங்களும்',
    allCategoriesOption: 'அனைத்து 8 பிரிவுகளும்',
    allBeneficiariesOption: 'அனைத்துப் பயனாளர்களும்',
    allJurisdictionsOption: 'மத்திய & மாநில அரசு',
    districtNotApplicableNote: 'தமிழ்நாடு அல்லது அனைத்துப் பகுதிகளும் தேர்வு செய்யும்போது மாவட்டம் பொருந்தும்.',
    clearFiltersLabel: 'வடிகட்டிகளை நீக்கு',
    resultsCountTemplate: 'தற்போது செயல்பாட்டில் உள்ள {count} திட்டங்கள்',
    emptyStateHeading: 'பொருந்தும் செயல் திட்டங்கள் எதுவும் இல்லை',
    emptyStateBody:
      'சில வடிகட்டிகளை நீக்கிப் பார்க்கவும் அல்லது ஓய்வூதியம், கல்வி, மருத்துவம் போன்ற எளிய சொற்களைத் தேடவும்.',
    viewDetailsCta: 'அதிகாரப்பூர்வ விவரங்களைப் பார்',
    backToExplorerCta: 'திட்டங்கள் பட்டியலுக்குத் திரும்பு',
    launchVoiceDraftCta: 'குரல் வழியாக விண்ணப்ப நகலைத் தொடங்கு',
    notFoundHeading: 'திட்டத் தகவல் கிடைக்கவில்லை',
    notFoundBody: 'சரிபார்க்கப்பட்ட திட்டங்களைக் காண திட்டப் பட்டியலுக்குத் திரும்பவும்.',
    sectionTitles: {
      department: 'பொறுப்பு அரசுத் துறை',
      coverage: 'பொருந்தும் பகுதி',
      beneficiaryGroup: 'பயனாளர் பிரிவு',
      simpleEligibility: 'எளிய மொழியில் தகுதி விளக்கம்',
      eligibilityRules: 'அதிகாரப்பூர்வ தகுதி விதிகள்',
      benefits: 'சரிபார்க்கப்பட்ட உதவிகள் & தொகை',
      requiredDocuments: 'தேவையான ஆவணங்கள்',
      applicationProcess: 'விண்ணப்பிக்கும் முறை',
      officialLinks: 'அதிகாரப்பூர்வ இணையதளங்கள் & சரிபார்ப்பு தகவல்',
      officialWebsite: 'அதிகாரப்பூர்வ விண்ணப்ப இணையதளம்',
      officialSource: 'அதிகாரப்பூர்வ ஆதார இணைப்பு',
      sourceAuthority: 'ஆதார அமைப்பு',
      lastVerifiedDate: 'கடைசியாகச் சரிபார்க்கப்பட்ட தேதி',
      verificationStatus: 'சரிபார்ப்பு நிலை',
    },
    voiceButtons: {
      readDescription: 'விளக்கத்தை வாசித்துக் காட்டு',
      readEligibility: 'தகுதியை எளிமையாகச் சொல்',
      readDocuments: 'ஆவணப் பட்டியலை வாசி',
      stopReading: 'வாசிப்பை நிறுத்து',
      typedAlternativeHint: 'அனைத்துத் தகவல்களும் கீழே தெளிவான எழுத்து வடிவிலும் உள்ளன.',
    },
    verificationLabels: {
      verified: 'அதிகாரப்பூர்வ ஆதாரத்தில் சரிபார்க்கப்பட்டது',
      partially_verified: 'தகவல் இன்னும் முழுமையாகச் சரிபார்க்கப்படவில்லை',
      unverified: 'தகவல் இன்னும் சரிபார்க்கப்படவில்லை',
    },
    unverifiedWarningTitle: 'தகவல் இன்னும் சரிபார்க்கப்படவில்லை',
    unverifiedWarningBody:
      'சில மாநிலத் தொகைகள் அல்லது சமீபத்திய விதிகள் முழுமையாகச் சரிபார்க்கப்படவில்லை. விண்ணப்பிப்பதற்கு முன் கீழே உள்ள அதிகாரப்பூர்வ இணையதளத்தில் உறுதிப்படுத்தவும்.',
    expiredBannerTitle: 'காலாவதியான / நிறுத்தப்பட்ட திட்டம்',
    expiredBannerBody:
      'இந்தத் திட்டம் மூடப்பட்டுள்ளது; தற்போது விண்ணப்பிக்கக் கிடைக்கவில்லை.',
    jurisdictions: {
      central: 'மத்திய அரசு',
      state: 'மாநில அரசு',
    },
    categories: {
      old_age_pension: 'முதியோர் ஓய்வூதியம்',
      widow_pension: 'விதவை ஓய்வூதியம்',
      disability_pension: 'மாற்றுத்திறனாளி ஓய்வூதியம்',
      student_scholarships: 'மாணவர் கல்வி உதவித்தொகை',
      women_and_child_welfare: 'பெண்கள் & குழந்தைகள் நலம்',
      healthcare_assistance: 'மருத்துவ உதவி',
      housing_assistance: 'வீட்டு வசதி உதவி',
      employment_and_livelihood: 'வேலைவாய்ப்பு & வாழ்வாதாரம்',
    },
    beneficiaryGroups: {
      senior_citizens: 'மூத்த குடிமக்கள் (60+)',
      widows: 'விதவைப் பெண்கள்',
      persons_with_disabilities: 'மாற்றுத்திறனாளிகள்',
      students: 'மாணவர்கள்',
      women_and_mothers: 'பெண்கள் & தாய்மார்கள்',
      families_and_low_income: 'குறைந்த வருமானக் குடும்பங்கள்',
      rural_households: 'கிராமப்புற குடும்பங்கள்',
    },
  },
  'kn-IN': {
    pageHeading: 'ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಅನ್ವೇಷಕ',
    pageSubheading:
      'ಪರಿಶೀಲಿಸಿದ ಕೇಂದ್ರ ಮತ್ತು ತಮಿಳುನಾಡು ಸರ್ಕಾರದ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳನ್ನು ವರ್ಗ, ಫಲಾನುಭವಿ ಗುಂಪು, ರಾಜ್ಯ ಅಥವಾ ಜಿಲ್ಲೆ ಪ್ರಕಾರ ಹುಡುಕಿ.',
    privacyNotice:
      'ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ: ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಲು ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ, OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ.',
    searchLabel: 'ಯೋಜನೆಯ ಹೆಸರು ಅಥವಾ ಕೀವರ್ಡ್ ಮೂಲಕ ಹುಡುಕಿ',
    searchPlaceholder: 'ಉದಾ. ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ, ವಿಧವಾ, CMCHIS, ಪುದುಮೈ ಪೆಣ್...',
    voiceSearchCta: 'ಮಾತನಾಡಿ ಹುಡುಕಿ',
    voiceListeningCta: 'ಆಲಿಸುತ್ತಿದೆ… ನಿಲ್ಲಿಸಲು ಒತ್ತಿ',
    voiceFallbackNote: 'ಮೈಕ್ರೋಫೋನ್ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ ಟೈಪ್ ಮಾಡಿ ಹುಡುಕಬಹುದು.',
    filtersHeading: 'ಯೋಜನೆಗಳನ್ನು ಫಿಲ್ಟರ್ ಮಾಡಿ',
    stateFilterLabel: 'ರಾಜ್ಯ / ವ್ಯಾಪ್ತಿ',
    districtFilterLabel: 'ಜಿಲ್ಲೆ (ತಮಿಳುನಾಡು)',
    categoryFilterLabel: 'ಯೋಜನೆ ವರ್ಗ',
    beneficiaryFilterLabel: 'ಫಲಾನುಭವಿ ಗುಂಪು',
    jurisdictionFilterLabel: 'ಸರ್ಕಾರದ ಮಟ್ಟ',
    allStatesOption: 'ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು (ಕೇಂದ್ರ & ತಮಿಳುನಾಡು)',
    allDistrictsOption: 'ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು',
    allCategoriesOption: 'ಎಲ್ಲಾ 8 ವರ್ಗಗಳು',
    allBeneficiariesOption: 'ಎಲ್ಲಾ ಫಲಾನುಭವಿಗಳು',
    allJurisdictionsOption: 'ಕೇಂದ್ರ ಮತ್ತು ರಾಜ್ಯ',
    districtNotApplicableNote: 'ತಮಿಳುನಾಡು ಅಥವಾ ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು ಆಯ್ಕೆಯಾದಾಗ ಜಿಲ್ಲೆ ಫಿಲ್ಟರ್ ಅನ್ವಯವಾಗುತ್ತದೆ.',
    clearFiltersLabel: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
    resultsCountTemplate: '{count} ಸಕ್ರಿಯ ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಲಾಗುತ್ತಿದೆ',
    emptyStateHeading: 'ಹೊಂದಿಕೆಯಾಗುವ ಸಕ್ರಿಯ ಯೋಜನೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
    emptyStateBody:
      'ಕೆಲವು ಫಿಲ್ಟರ್‌ಗಳನ್ನು ತೆರವುಗೊಳಿಸಿ ಅಥವಾ ಪಿಂಚಣಿ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಆರೋಗ್ಯ, ವಸತಿ ಮುಂತಾದ ಸರಳ ಪದಗಳಿಂದ ಹುಡುಕಿ.',
    viewDetailsCta: 'ಅಧಿಕೃತ ವಿವರಗಳನ್ನು ನೋಡಿ',
    backToExplorerCta: 'ಯೋಜನೆಗಳ ಪಟ್ಟಿಗೆ ಹಿಂತಿರುಗಿ',
    launchVoiceDraftCta: 'ಧ್ವನಿ ಸಹಾಯದಿಂದ ಅರ್ಜಿ ಪ್ರಾರಂಭಿಸಿ',
    notFoundHeading: 'ಯೋಜನೆಯ ವಿವರ ಕಂಡುಬಂದಿಲ್ಲ',
    notFoundBody: 'ಲಭ್ಯವಿರುವ ಯೋಜನೆಗಳನ್ನು ನೋಡಲು ಯೋಜನೆ ಅನ್ವೇಷಕಕ್ಕೆ ಹಿಂತಿರುಗಿ.',
    sectionTitles: {
      department: 'ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಇಲಾಖೆ',
      coverage: 'ಅನ್ವಯವಾಗುವ ಪ್ರದೇಶ',
      beneficiaryGroup: 'ಫಲಾನುಭವಿ ಗುಂಪು',
      simpleEligibility: 'ಸರಳ ಭಾಷೆಯಲ್ಲಿ ಅರ್ಹತೆ ವಿವರಣೆ',
      eligibilityRules: 'ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿಯಮಗಳು',
      benefits: 'ಪರಿಶೀಲಿಸಿದ ಪ್ರಯೋಜನಗಳು ಮತ್ತು ನೆರವು',
      requiredDocuments: 'ಅಗತ್ಯವಿರುವ ದಾಖಲೆಗಳು',
      applicationProcess: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ವಿಧಾನ',
      officialLinks: 'ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಮತ್ತು ಪರಿಶೀಲನೆ ವಿವರ',
      officialWebsite: 'ಅಧಿಕೃತ ಅರ್ಜಿ ವೆಬ್‌ಸೈಟ್',
      officialSource: 'ಅಧಿಕೃತ ಮೂಲ URL',
      sourceAuthority: 'ಮೂಲ ಪ್ರಾಧಿಕಾರ',
      lastVerifiedDate: 'ಕೊನೆಯದಾಗಿ ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ',
      verificationStatus: 'ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ',
    },
    voiceButtons: {
      readDescription: 'ವಿವರಣೆಯನ್ನು ಓದಿ ಹೇಳಿ',
      readEligibility: 'ಅರ್ಹತೆಯನ್ನು ಸರಳವಾಗಿ ವಿವರಿಸಿ',
      readDocuments: 'ದಾಖಲೆಗಳ ಪಟ್ಟಿಯನ್ನು ಓದಿ',
      stopReading: 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      typedAlternativeHint: 'ಎಲ್ಲಾ ಮಾಹಿತಿಯು ಕೆಳಗೆ ಸ್ಪಷ್ಟ ಪಠ್ಯದಲ್ಲಿಯೂ ಲಭ್ಯವಿದೆ.',
    },
    verificationLabels: {
      verified: 'ಅಧಿಕೃತ ಮೂಲದಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ',
      partially_verified: 'ಮಾಹಿತಿ ಇನ್ನೂ ಸಂಪೂರ್ಣವಾಗಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ',
      unverified: 'ಮಾಹಿತಿ ಇನ್ನೂ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ',
    },
    unverifiedWarningTitle: 'ಮಾಹಿತಿ ಇನ್ನೂ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ',
    unverifiedWarningBody:
      'ಕೆಲವು ರಾಜ್ಯದ ಮೊತ್ತಗಳು ಅಥವಾ ಸ್ಥಳೀಯ ದಿನಾಂಕಗಳು ಇನ್ನೂ ಸಂಪೂರ್ಣವಾಗಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ. ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಕೆಳಗಿನ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.',
    expiredBannerTitle: 'ಅವಧಿ ಮುಗಿದ / ಮುಚ್ಚಿದ ಯೋಜನೆ',
    expiredBannerBody:
      'ಈ ಯೋಜನೆಯು ಮುಚ್ಚಲ್ಪಟ್ಟಿದೆ ಮತ್ತು ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ.',
    jurisdictions: {
      central: 'ಕೇಂದ್ರ ಸರ್ಕಾರ',
      state: 'ರಾಜ್ಯ ಸರ್ಕಾರ',
    },
    categories: {
      old_age_pension: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ',
      widow_pension: 'ವಿಧವಾ ಪಿಂಚಣಿ',
      disability_pension: 'ಅಂಗವಿಕಲ ಪಿಂಚಣಿ',
      student_scholarships: 'ವಿದ್ಯಾರ್ಥಿ ವಿದ್ಯಾರ್ಥಿವೇತನ',
      women_and_child_welfare: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಕಲ್ಯಾಣ',
      healthcare_assistance: 'ಆರೋಗ್ಯ ಸಹಾಯ',
      housing_assistance: 'ವಸತಿ ಸಹಾಯ',
      employment_and_livelihood: 'ಉದ್ಯೋಗ ಮತ್ತು ಜೀವನೋಪಾಯ',
    },
    beneficiaryGroups: {
      senior_citizens: 'ಹಿರಿಯ ನಾಗರಿಕರು (60+)',
      widows: 'ವಿಧವೆಯರು',
      persons_with_disabilities: 'ವಿಶೇಷಚೇತನರು',
      students: 'ವಿದ್ಯಾರ್ಥಿಗಳು',
      women_and_mothers: 'ಮಹಿಳೆಯರು ಮತ್ತು ತಾಯಂದಿರು',
      families_and_low_income: 'ಕಡಿಮೆ ಆದಾಯ ಕುಟುಂಬಗಳು',
      rural_households: 'ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು',
    },
  },
  'hi-IN': {
    pageHeading: 'सरकारी योजना एक्सप्लोरर',
    pageSubheading:
      'सत्यापित केंद्र सरकार और तमिलनाडु की जनकल्याण योजनाओं को श्रेणी, लाभार्थी समूह, राज्य या जिले के अनुसार खोजें।',
    privacyNotice:
      'गोपनीयता सुरक्षा: योजनाओं को खोजने के लिए आधार, बैंक खाता नंबर, OTP, पासवर्ड या उपयोगकर्ता खाते की आवश्यकता नहीं है।',
    searchLabel: 'योजना के नाम या कीवर्ड से खोजें',
    searchPlaceholder: 'जैसे वृद्धावस्था पेंशन, विधवा, CMCHIS, पुदुमै पेन्न...',
    voiceSearchCta: 'बोलकर खोजें',
    voiceListeningCta: 'सुन रहे हैं… रोकने के लिए दबाएं',
    voiceFallbackNote: 'माइक उपलब्ध न होने पर आप हमेशा टाइप करके खोज सकते हैं।',
    filtersHeading: 'योजनाएं फ़िल्टर करें',
    stateFilterLabel: 'राज्य / क्षेत्र',
    districtFilterLabel: 'जिला (तमिलनाडु)',
    categoryFilterLabel: 'योजना श्रेणी',
    beneficiaryFilterLabel: 'लाभार्थी वर्ग',
    jurisdictionFilterLabel: 'सरकारी स्तर',
    allStatesOption: 'सभी क्षेत्र (केंद्र व तमिलनाडु)',
    allDistrictsOption: 'सभी जिले',
    allCategoriesOption: 'सभी 8 श्रेणियां',
    allBeneficiariesOption: 'सभी लाभार्थी वर्ग',
    allJurisdictionsOption: 'केंद्र व राज्य',
    districtNotApplicableNote: 'तमिलनाडु या सभी क्षेत्र चुनने पर जिला फ़िल्टर लागू होता है।',
    clearFiltersLabel: 'फ़िल्टर हटाएं',
    resultsCountTemplate: '{count} सक्रिय योजनाएं दिखाई जा रही हैं',
    emptyStateHeading: 'कोई मेल खाती सक्रिय योजना नहीं मिली',
    emptyStateBody:
      'कृपया कुछ फ़िल्टर हटाएं या पेंशन, छात्रवृत्ति, स्वास्थ्य, आवास जैसे सरल शब्दों से खोजें।',
    viewDetailsCta: 'आधिकारिक विवरण देखें',
    backToExplorerCta: 'योजना एक्सप्लोरर पर लौटें',
    launchVoiceDraftCta: 'आवाज़ से आवेदन प्रारूप शुरू करें',
    notFoundHeading: 'योजना रिकॉर्ड नहीं मिला',
    notFoundBody: 'उपलब्ध सत्यापित योजनाओं को देखने के लिए योजना एक्सप्लोरर पर लौटें।',
    sectionTitles: {
      department: 'जिम्मेदार सरकारी विभाग',
      coverage: 'लागू राज्य या राष्ट्रीय क्षेत्र',
      beneficiaryGroup: 'लाभार्थी समूह',
      simpleEligibility: 'सरल शब्दों में पात्रता',
      eligibilityRules: 'आधिकारिक पात्रता शर्तें',
      benefits: 'सत्यापित लाभ एवं सहायता',
      requiredDocuments: 'आवश्यक दस्तावेज़',
      applicationProcess: 'आवेदन प्रक्रिया',
      officialLinks: 'आधिकारिक पोर्टल और सत्यापन रिकॉर्ड',
      officialWebsite: 'आधिकारिक आवेदन वेबसाइट',
      officialSource: 'आधिकारिक स्रोत URL',
      sourceAuthority: 'स्रोत प्राधिकरण',
      lastVerifiedDate: 'अंतिम सत्यापन तिथि',
      verificationStatus: 'सत्यापन स्थिति',
    },
    voiceButtons: {
      readDescription: 'विवरण सुनें',
      readEligibility: 'पात्रता सरल भाषा में सुनें',
      readDocuments: 'दस्तावेज़ सूची सुनें',
      stopReading: 'पढ़ना रोकें',
      typedAlternativeHint: 'सभी जानकारी नीचे स्पष्ट लिखित रूप में भी उपलब्ध है।',
    },
    verificationLabels: {
      verified: 'आधिकारिक स्रोत से सत्यापित',
      partially_verified: 'जानकारी अभी पूरी तरह सत्यापित नहीं है',
      unverified: 'जानकारी अभी सत्यापित नहीं है',
    },
    unverifiedWarningTitle: 'जानकारी अभी सत्यापित नहीं है',
    unverifiedWarningBody:
      'कुछ राज्य राशि या स्थानीय नियम अभी प्राथमिक आदेशों से पूरी तरह सत्यापित नहीं हैं। आवेदन से पहले नीचे दिए आधिकारिक पोर्टल पर पुष्टि करें।',
    expiredBannerTitle: 'समाप्त / बंद योजना',
    expiredBannerBody:
      'यह योजना बंद हो चुकी है और वर्तमान में आवेदन के लिए उपलब्ध नहीं है।',
    jurisdictions: {
      central: 'केंद्र सरकार',
      state: 'राज्य सरकार',
    },
    categories: {
      old_age_pension: 'वृद्धावस्था पेंशन',
      widow_pension: 'विधवा पेंशन',
      disability_pension: 'दिव्यांग पेंशन',
      student_scholarships: 'छात्र छात्रवृत्ति',
      women_and_child_welfare: 'महिला एवं बाल कल्याण',
      healthcare_assistance: 'स्वास्थ्य सहायता',
      housing_assistance: 'आवास सहायता',
      employment_and_livelihood: 'रोजगार एवं आजीविका',
    },
    beneficiaryGroups: {
      senior_citizens: 'वरिष्ठ नागरिक (60+)',
      widows: 'विधवा महिलाएं',
      persons_with_disabilities: 'दिव्यांगजन',
      students: 'विद्यार्थी',
      women_and_mothers: 'महिलाएं एवं माताएं',
      families_and_low_income: 'कम आय / पात्र परिवार',
      rural_households: 'ग्रामीण परिवार',
    },
  },
};
