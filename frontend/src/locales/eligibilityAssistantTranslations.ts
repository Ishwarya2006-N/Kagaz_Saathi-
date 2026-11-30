import type { SupportedLanguageCode } from '../types/language';
import type {
  ConditionCriterionKey,
  EligibilityAgeBand,
  EligibilityBeneficiaryTrait,
  EligibilityEmploymentStatus,
  EligibilityGender,
  EligibilityIncomeBand,
  EligibilityMatchStatus,
  EligibilityQuestionId,
  EligibilityServiceFocus,
  EligibilityStateAnswer,
  EligibilityYesNoUnknown,
} from '../types/eligibility';
import type { LocalVerificationCheckCode } from '../types/scheme';

export interface QuestionOptionCopy<T extends string = string> {
  value: T;
  label: string;
}

export interface QuestionCopy<T extends string = string> {
  prompt: string;
  helper: string;
  options: QuestionOptionCopy<T>[];
}

export interface EligibilityAssistantStrings {
  welcome: {
    badge: string;
    heading: string;
    subheading: string;
    languageLabel: string;
    privacyPoints: string[];
    disclaimer: string;
    startCta: string;
    browseExplorerCta: string;
  };
  controls: {
    questionProgress: string;
    listenQuestion: string;
    stopReading: string;
    repeatQuestion: string;
    voiceAnswer: string;
    listeningVoice: string;
    voiceUnmatchedHint: string;
    voicePrivacyNote: string;
    back: string;
    next: string;
    viewResults: string;
    restart: string;
    editAnswers: string;
    districtSelectLabel: string;
    districtSelectPlaceholder: string;
    districtTypedFilterPlaceholder: string;
  };
  questions: {
    service_need: QuestionCopy<EligibilityServiceFocus>;
    state: QuestionCopy<EligibilityStateAnswer>;
    district: QuestionCopy<string>;
    age_band: QuestionCopy<EligibilityAgeBand>;
    gender: QuestionCopy<EligibilityGender>;
    student: QuestionCopy<EligibilityYesNoUnknown>;
    employment_status: QuestionCopy<EligibilityEmploymentStatus>;
    income_band: QuestionCopy<EligibilityIncomeBand>;
    beneficiary_trait: QuestionCopy<EligibilityBeneficiaryTrait>;
  };
  questionShortLabels: Record<EligibilityQuestionId, string>;
  results: {
    heading: string;
    mandatoryDisclaimer: string;
    readSummaryCta: string;
    potentialMatchesCountLabel: string;
    moreInfoCountLabel: string;
    needsVerificationCountLabel: string;
    notMatchedToggleLabel: string;
    excludedExpiredNote: string;
    statusLabels: Record<EligibilityMatchStatus, string>;
    reasonsMatchedHeading: string;
    missingInfoHeading: string;
    notMatchedReasonsHeading: string;
    localChecksHeading: string;
    unverifiedRuleNotice: string;
    partiallyVerifiedWarning: string;
    authorityLabel: string;
    coverageLabel: string;
    verificationStatusLabel: string;
    lastVerifiedLabel: string;
    viewDetailsCta: string;
    officialSourceCta: string;
    emptyPotentialHeading: string;
    emptyPotentialBody: string;
  };
  conditionMessages: Record<ConditionCriterionKey, string>;
  localCheckMessages: Record<LocalVerificationCheckCode, string>;
}

export const ELIGIBILITY_ASSISTANT_TRANSLATIONS: Record<
  SupportedLanguageCode,
  EligibilityAssistantStrings
> = {
  'en-IN': {
    welcome: {
      badge: 'Preliminary Eligibility Guide · Privacy First',
      heading: 'Smart Eligibility Assistant',
      subheading:
        'Answer a few simple questions using your voice or screen buttons to discover published Central Government and Tamil Nadu schemes that may fit your situation.',
      languageLabel: 'Select Assistant Language',
      privacyPoints: [
        'No login, Aadhaar, bank account number, OTP, phone number, or exact date of birth required.',
        'All scheme matching runs deterministically inside the app—answers are never sent to an AI LLM or stored permanently.',
        'Voice input is completely optional; large tap options and typed district search are always ready.',
      ],
      disclaimer:
        'Important: This assistant is a preliminary information guide only. It never guarantees eligibility or approval.',
      startCta: 'Start Eligibility Assistant',
      browseExplorerCta: 'Browse Scheme Directory Instead',
    },
    controls: {
      questionProgress: 'Question {current} of {total}',
      listenQuestion: 'Listen to Question',
      stopReading: 'Stop Reading',
      repeatQuestion: 'Repeat',
      voiceAnswer: 'Speak Your Answer',
      listeningVoice: 'Listening… Tap to Stop',
      voiceUnmatchedHint:
        'Could not match spoken words to an option—please select a button below or speak again.',
      voicePrivacyNote:
        'Optional browser speech recognition relies on your browser’s speech service; answers remain temporary in this session.',
      back: 'Back',
      next: 'Next Question',
      viewResults: 'View Matching Schemes',
      restart: 'Restart / Clear Answers',
      editAnswers: 'Edit Answers',
      districtSelectLabel: 'Or pick your exact Tamil Nadu district:',
      districtSelectPlaceholder: 'Select Tamil Nadu District',
      districtTypedFilterPlaceholder: 'Type your district name (e.g. Madurai, Chennai)',
    },
    questions: {
      service_need: {
        prompt: 'What type of government support are you looking for today?',
        helper: 'Choose one area so we only ask questions relevant to those schemes.',
        options: [
          { value: 'all', label: 'All Available Welfare Categories' },
          { value: 'pension', label: 'Pensions (Old Age, Widow, or Disability)' },
          { value: 'student_scholarships', label: 'Student Scholarships & Higher Education' },
          { value: 'women_and_child_welfare', label: 'Women & Maternal Welfare' },
          { value: 'healthcare_assistance', label: 'Healthcare & Hospital Insurance' },
          { value: 'housing_assistance', label: 'Housing & Concrete Home Support' },
          { value: 'employment_and_livelihood', label: 'Employment & Livelihood Support' },
          { value: 'dont_know', label: "I don't know / Help me explore all" },
        ],
      },
      state: {
        prompt: 'Which state or union territory do you live in?',
        helper: 'Helps match Tamil Nadu state schemes alongside Central All-India schemes.',
        options: [
          { value: 'TN', label: 'Tamil Nadu' },
          { value: 'OTHER_INDIA', label: 'Another State or UT in India' },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      district: {
        prompt: 'Which Tamil Nadu area or district do you live in?',
        helper:
          'Some rural housing and rural job schemes apply only outside purely metropolitan Chennai.',
        options: [
          { value: 'Madurai', label: 'Rural or Other Tamil Nadu District' },
          { value: 'Chennai', label: 'Chennai (Metropolitan District)' },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      age_band: {
        prompt: 'Which age group fits you (or the person applying)?',
        helper: 'We only ask for a general age group, never your exact date of birth.',
        options: [
          { value: 'under_18', label: 'Under 18 years' },
          { value: '18_to_39', label: '18 to 39 years' },
          { value: '40_to_59', label: '40 to 59 years' },
          { value: '60_to_69', label: '60 to 69 years' },
          { value: '70_to_79', label: '70 to 79 years' },
          { value: '80_plus', label: '80 years or above' },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      gender: {
        prompt: 'What is the applicant’s gender?',
        helper: 'Asked only because one or more selected schemes have specific women/girl criteria.',
        options: [
          { value: 'female', label: 'Female' },
          { value: 'male', label: 'Male' },
          { value: 'other', label: 'Other' },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      student: {
        prompt: 'Is the applicant currently enrolled in Class 11, college, diploma, or higher studies?',
        helper: 'Used only for education scholarships and higher education incentives.',
        options: [
          { value: 'yes', label: 'Yes, currently a student' },
          { value: 'no', label: 'No' },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      employment_status: {
        prompt: 'What best describes the applicant’s current work status?',
        helper:
          'Some schemes exclude permanent government/PSU employees or apply to registered unemployed youth.',
        options: [
          { value: 'unemployed', label: 'Not employed / Seeking work or retired' },
          { value: 'self_or_private', label: 'Self-employed, farming, daily wage, or private job' },
          { value: 'government_employee', label: 'Regular Government or PSU employee' },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      income_band: {
        prompt: 'What is the approximate annual household income range?',
        helper: 'Approximate ranges match official scheme income caps without asking exact figures.',
        options: [
          { value: 'bpl_card_holder', label: 'Below Poverty Line (BPL) household' },
          { value: 'up_to_72000', label: 'Up to ₹72,000 per year' },
          { value: '72001_to_120000', label: '₹72,001 to ₹1,20,000 per year' },
          { value: '120001_to_250000', label: '₹1,20,001 to ₹2,50,000 per year' },
          { value: '250001_to_300000', label: '₹2,50,001 to ₹3,00,000 per year' },
          { value: '300001_to_800000', label: '₹3,00,001 to ₹8,00,000 per year' },
          { value: 'above_800000', label: 'Above ₹8,00,000 per year' },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
      beneficiary_trait: {
        prompt: 'Does any specific condition mentioned in scheme rules apply to the applicant?',
        helper:
          'Optional: skip or select "Prefer not to answer" anytime—missing details simply appear as needing check.',
        options: [
          { value: 'none', label: 'None of these / General citizen' },
          { value: 'widow', label: 'Widow' },
          { value: 'disability_40_plus', label: 'Person with Disability (40% to 79%)' },
          { value: 'disability_80_plus', label: 'Person with Severe Disability (80%+)' },
          { value: 'pregnant_or_lactating', label: 'Pregnant woman or lactating mother' },
          { value: 'sc_student', label: 'Scheduled Caste (SC) category student' },
          {
            value: 'tn_govt_school_student',
            label: 'Girl student who studied Classes 6–12 in TN Govt / aided Tamil-medium school',
          },
          { value: 'dont_know', label: "I don't know" },
          { value: 'prefer_not_to_answer', label: 'Prefer not to answer' },
        ],
      },
    },
    questionShortLabels: {
      service_need: 'Service Category',
      state: 'State',
      district: 'District',
      age_band: 'Age Group',
      gender: 'Gender',
      student: 'Student',
      employment_status: 'Work Status',
      income_band: 'Income Range',
      beneficiary_trait: 'Specific Situation',
    },
    results: {
      heading: 'Initial Eligibility Results',
      mandatoryDisclaimer:
        'These results are an initial information guide, not an official eligibility decision. Final eligibility is determined by the responsible government department.',
      readSummaryCta: 'Read Results Summary Aloud',
      potentialMatchesCountLabel: 'Potential Matches',
      moreInfoCountLabel: 'More Info Required',
      needsVerificationCountLabel: 'Information Not Verified',
      notMatchedToggleLabel: 'Show schemes with criteria not matched ({count})',
      excludedExpiredNote:
        '{count} expired/closed scheme(s) were automatically excluded from active recommendations.',
      statusLabels: {
        potential_match: 'Potential Match',
        more_info_required: 'More Information Required',
        criteria_not_matched: 'Criteria Not Matched',
        info_not_verified: 'Information Not Verified',
      },
      reasonsMatchedHeading: 'Reasons matched',
      missingInfoHeading: 'Missing or uncertain criteria',
      notMatchedReasonsHeading: 'Criteria not matched',
      localChecksHeading: 'Additional office/document checks needed on portal',
      unverifiedRuleNotice: 'Eligibility information needs official verification',
      partiallyVerifiedWarning:
        'Information not yet verified: Some benefit amounts or state orders need confirmation on the official portal.',
      authorityLabel: 'Government Authority',
      coverageLabel: 'Geographic Coverage',
      verificationStatusLabel: 'Verification Status',
      lastVerifiedLabel: 'Last Verified',
      viewDetailsCta: 'View Scheme Details',
      officialSourceCta: 'Official Source',
      emptyPotentialHeading: 'No full potential matches from your current answers',
      emptyPotentialBody:
        'Review the "More Information Required" section below to see schemes where missing or skipped details need confirmation, or adjust your answers.',
    },
    conditionMessages: {
      coverage_all_india: 'Covered nationwide (Central Government All-India scheme)',
      coverage_tamil_nadu: 'Requires residence in Tamil Nadu',
      coverage_rural_area: 'Applies to rural areas / rural districts (not urban metro limits)',
      age_minimum: 'Applicant age must be {age} years or above',
      age_maximum: 'Applicant age must be {age} years or below',
      age_70_plus_senior: 'Covers all senior citizens aged 70+ irrespective of family income',
      gender_female: 'Applies specifically to female applicants',
      student_status: 'Requires enrollment in recognized post-matric / college studies',
      employment_not_govt: 'Applicant must not be a regular Government or PSU employee',
      employment_unemployed: 'Applicant must be currently unemployed / seeking work',
      income_within_limit: 'Annual household income within ₹{limit} threshold',
      bpl_or_low_income: 'Intended for Below Poverty Line (BPL) / destitute low-income households',
      trait_widow: 'Applies to widowed women',
      trait_disability_40: 'Requires certified disability of 40% or above (UDID)',
      trait_disability_80: 'Requires certified severe disability of 80% or above',
      trait_pregnant_lactating: 'Applies to pregnant women and lactating mothers',
      trait_sc_student: 'Applies to Scheduled Caste (SC) category students',
      trait_tn_govt_school_student:
        'Applies to girl students educated Classes 6–12 in TN Government / eligible schools',
      official_verification_needed: 'Eligibility information needs official verification',
    },
    localCheckMessages: {
      bpl_ration_status: 'BPL / destitution status verified locally by Revenue/Taluk or BDO',
      secc_awaas_list: 'Inclusion in SECC-2011 / Awaas+ / Housing-for-All survey verified locally',
      patta_ownership: 'House-site Patta / regularisation status verified by Village Panchayat / District',
      picme_rch: 'Pregnancy registration (PICME RCH ID) confirmed at Primary Health Centre',
      employment_exchange_tenure:
        'Minimum Employment Exchange live-register waiting period (5 yrs general / 1 yr differently abled)',
      tn_ration_card: 'Names listed on a valid Tamil Nadu Family Ration Card + VAO income check',
    },
  },
  'ta-IN': {
    welcome: {
      badge: 'ஆரம்பத் தகுதி வழிகாட்டி · தனியுரிமை பாதுகாப்பு',
      heading: 'ஸ்மார்ட் தகுதி உதவியாளர்',
      subheading:
        'குரல் அல்லது திரை பொத்தான்கள் மூலம் சில எளிய கேள்விகளுக்கு பதிலளித்து, உங்களுக்குப் பொருந்தக்கூடிய மத்திய மற்றும் தமிழ்நாடு அரசு திட்டங்களை அறியுங்கள்.',
      languageLabel: 'உதவியாளர் மொழியைத் தேர்ந்தெடுக்கவும்',
      privacyPoints: [
        'உள்நுழைவு, ஆதார், வங்கிக் கணக்கு எண், OTP, தொலைபேசி எண் அல்லது பிறந்த தேதி தேவையில்லை.',
        'அனைத்து தகுதி சரிபார்ப்பும் சாதனத்திற்குள்ளேயே விதிகளின் அடிப்படையில் நடக்கும்; வெளி AI-க்கு அனுப்பப்படாது.',
        'குரல் உள்ளீடு கட்டாயமில்லை; பெரிய பொத்தான்கள் மற்றும் தட்டச்சு வசதி எப்போதும் உள்ளன.',
      ],
      disclaimer:
        'முக்கிய அறிவிப்பு: இது ஒரு ஆரம்ப தகவல் வழிகாட்டி மட்டுமே. தகுதி அல்லது ஒப்புதலுக்கு உத்தரவாதம் அளிக்காது.',
      startCta: 'தகுதி உதவியாளரைத் தொடங்குங்கள்',
      browseExplorerCta: 'திட்டங்கள் பட்டியலைப் பார்க்கவும்',
    },
    controls: {
      questionProgress: 'கேள்வி {current} / {total}',
      listenQuestion: 'கேள்வியைக் கேளுங்கள்',
      stopReading: 'வாசிப்பை நிறுத்து',
      repeatQuestion: 'மீண்டும் கேள்',
      voiceAnswer: 'பேசவும்',
      listeningVoice: 'கேட்கிறது… நிறுத்த அழுத்தவும்',
      voiceUnmatchedHint:
        'பேசிய சொல் விருப்பத்துடன் பொருந்தவில்லை—கீழே உள்ள பொத்தானைத் தேர்ந்தெடுக்கவும்.',
      voicePrivacyNote:
        'விரும்பினால் குரல் தேடல் உலாவி பேச்சு சேவையைப் பயன்படுத்தும்; பதில்கள் சேமிக்கப்படாது.',
      back: 'பின்செல்',
      next: 'அடுத்த கேள்வி',
      viewResults: 'பொருந்தும் திட்டங்களைப் பார்',
      restart: 'மீண்டும் தொடங்கு / அழி',
      editAnswers: 'பதில்களைத் திருத்து',
      districtSelectLabel: 'அல்லது தமிழ்நாடு மாவட்டத்தைத் தேர்ந்தெடுக்கவும்:',
      districtSelectPlaceholder: 'மாவட்டத்தைத் தேர்ந்தெடுக்கவும்',
      districtTypedFilterPlaceholder: 'மாவட்டத்தின் பெயரைத் தட்டச்சு செய்க',
    },
    questions: {
      service_need: {
        prompt: 'நீங்கள் எந்த வகையான அரசு உதவியைத் தேடுகிறீர்கள்?',
        helper: 'தேவையான பிரிவைத் தேர்வு செய்தால் அதற்கான கேள்விகள் மட்டுமே கேட்கப்படும்.',
        options: [
          { value: 'all', label: 'அனைத்து நலத்திட்டப் பிரிவுகளும்' },
          { value: 'pension', label: 'ஓய்வூதியம் (முதியோர், விதவை, மாற்றுத்திறனாளி)' },
          { value: 'student_scholarships', label: 'மாணவர் கல்வி உதவித்தொகை' },
          { value: 'women_and_child_welfare', label: 'பெண்கள் & மகப்பேறு நலம்' },
          { value: 'healthcare_assistance', label: 'மருத்துவக் காப்பீடு & சிகிச்சை உதவி' },
          { value: 'housing_assistance', label: 'வீட்டு வசதி உதவி' },
          { value: 'employment_and_livelihood', label: 'வேலைவாய்ப்பு & வாழ்வாதாரம்' },
          { value: 'dont_know', label: 'தெரியவில்லை / அனைத்தையும் பார்க்க' },
        ],
      },
      state: {
        prompt: 'நீங்கள் எந்த மாநிலத்தில் வசிக்கிறீர்கள்?',
        helper: 'தமிழ்நாடு திட்டங்களையும் இந்தியா முழுவதுமான மத்திய திட்டங்களையும் பிரித்துக்காட்ட உதவும்.',
        options: [
          { value: 'TN', label: 'தமிழ்நாடு' },
          { value: 'OTHER_INDIA', label: 'இந்தியாவின் பிற மாநிலம் / யூனியன் பிரதேசம்' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      district: {
        prompt: 'தமிழ்நாட்டில் எந்தப் பகுதி அல்லது மாவட்டத்தில் வசிக்கிறீர்கள்?',
        helper: 'சில கிராமப்புற வீடு மற்றும் வேலை திட்டங்கள் சென்னை பெருநகரத்திற்குப் பொருந்தாது.',
        options: [
          { value: 'Madurai', label: 'கிராமப்புற அல்லது பிற தமிழ்நாடு மாவட்டம்' },
          { value: 'Chennai', label: 'சென்னை (பெருநகர மாவட்டம்)' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      age_band: {
        prompt: 'விண்ணப்பதாரரின் வயதுப் பிரிவு எது?',
        helper: 'துல்லியமான பிறந்த தேதி தேவையில்லை; வயது வரம்பு மட்டும் போதும்.',
        options: [
          { value: 'under_18', label: '18 வயதுக்குக் கீழ்' },
          { value: '18_to_39', label: '18 முதல் 39 வயது' },
          { value: '40_to_59', label: '40 முதல் 59 வயது' },
          { value: '60_to_69', label: '60 முதல் 69 வயது' },
          { value: '70_to_79', label: '70 முதல் 79 வயது' },
          { value: '80_plus', label: '80 வயது மற்றும் அதற்கு மேல்' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      gender: {
        prompt: 'விண்ணப்பதாரரின் பாலினம் என்ன?',
        helper: 'பெண்கள் மற்றும் மாணவிகளுக்கான திட்டங்கள் இருப்பதால் மட்டும் கேட்கப்படுகிறது.',
        options: [
          { value: 'female', label: 'பெண்' },
          { value: 'male', label: 'ஆண்' },
          { value: 'other', label: 'மற்றவை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      student: {
        prompt: 'விண்ணப்பதாரர் தற்போது 11-ம் வகுப்பு, கல்லூரி அல்லது உயர்கல்வி பயில்கிறாரா?',
        helper: 'மாணவர் உதவித்தொகை திட்டங்களைச் சரிபார்க்க மட்டுமே பயன்படும்.',
        options: [
          { value: 'yes', label: 'ஆம், தற்போது மாணவர்' },
          { value: 'no', label: 'இல்லை' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      employment_status: {
        prompt: 'விண்ணப்பதாரரின் தற்போதைய பணி நிலை என்ன?',
        helper: 'சில திட்டங்களுக்கு நிரந்தர அரசு ஊழியர்கள் தகுதியற்றவர்கள்.',
        options: [
          { value: 'unemployed', label: 'வேலையில்லாதவர் / வேலை தேடுபவர் / ஓய்வு பெற்றவர்' },
          { value: 'self_or_private', label: 'சுயதொழில், விவசாயம், கூலி அல்லது தனியார் பணி' },
          { value: 'government_employee', label: 'நிரந்தர அரசு அல்லது பொதுத்துறை ஊழியர்' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      income_band: {
        prompt: 'குடும்பத்தின் தோராயமான ஆண்டு வருமான வரம்பு எது?',
        helper: 'திட்ட விதிகளில் உள்ள வருமான வரம்புகளைச் சரிபார்க்க உதவும்.',
        options: [
          { value: 'bpl_card_holder', label: 'வறுமைக் கோட்டுக்குக் கீழ் (BPL) குடும்பம்' },
          { value: 'up_to_72000', label: 'ஆண்டுக்கு ₹72,000 வரை' },
          { value: '72001_to_120000', label: '₹72,001 முதல் ₹1,20,000 வரை' },
          { value: '120001_to_250000', label: '₹1,20,001 முதல் ₹2,50,000 வரை' },
          { value: '250001_to_300000', label: '₹2,50,001 முதல் ₹3,00,000 வரை' },
          { value: '300001_to_800000', label: '₹3,00,001 முதல் ₹8,00,000 வரை' },
          { value: 'above_800000', label: 'ஆண்டுக்கு ₹8,00,000-க்கு மேல்' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
      beneficiary_trait: {
        prompt: 'திட்ட விதிகளில் குறிப்பிட்டுள்ள சிறப்பு நிலைகளில் ஏதேனும் பொருந்துமா?',
        helper: 'விரும்பினால் தவிர்க்கலாம்; விடுபட்ட தகவல்கள் சரிபார்க்கப்பட வேண்டியவையாகக் காட்டப்படும்.',
        options: [
          { value: 'none', label: 'இவற்றில் எதுவுமில்லை / பொது குடிமகன்' },
          { value: 'widow', label: 'கைம்பெண் / விதவை' },
          { value: 'disability_40_plus', label: 'மாற்றுத்திறனாளி (40% முதல் 79%)' },
          { value: 'disability_80_plus', label: 'தீவிர மாற்றுத்திறனாளி (80%+)' },
          { value: 'pregnant_or_lactating', label: 'கர்ப்பிணி அல்லது பாலூட்டும் தாய்' },
          { value: 'sc_student', label: 'பட்டியல் இன (SC) பிரிவு மாணவர்' },
          { value: 'tn_govt_school_student', label: 'அரசுப் பள்ளியில் 6–12 பயின்ற மாணவி' },
          { value: 'dont_know', label: 'தெரியவில்லை' },
          { value: 'prefer_not_to_answer', label: 'பதிலளிக்க விரும்பவில்லை' },
        ],
      },
    },
    questionShortLabels: {
      service_need: 'சேவைப் பிரிவு',
      state: 'மாநிலம்',
      district: 'மாவட்டம்',
      age_band: 'வயதுப் பிரிவு',
      gender: 'பாலினம்',
      student: 'மாணவர் நிலை',
      employment_status: 'பணி நிலை',
      income_band: 'வருமான வரம்பு',
      beneficiary_trait: 'சிறப்புப் பிரிவு',
    },
    results: {
      heading: 'ஆரம்பத் தகுதி முடிவுகள்',
      mandatoryDisclaimer:
        'இந்த முடிவுகள் ஒரு ஆரம்ப தகவல் வழிகாட்டி மட்டுமே, அதிகாரப்பூர்வ தகுதி முடிவு அல்ல. இறுதித் தகுதியை சம்பந்தப்பட்ட அரசுத் துறையே தீர்மானிக்கும்.',
      readSummaryCta: 'முடிவுகளின் சுருக்கத்தை வாசி',
      potentialMatchesCountLabel: 'பொருந்தக்கூடிய திட்டங்கள்',
      moreInfoCountLabel: 'மேலும் தகவல் தேவை',
      needsVerificationCountLabel: 'சரிபார்ப்பு தேவை',
      notMatchedToggleLabel: 'பொருந்தாத திட்டங்களைக் காட்டு ({count})',
      excludedExpiredNote:
        'காலாவதியான {count} திட்டம்(கள்) செயல்பாட்டுப் பட்டியலிலிருந்து தானாக நீக்கப்பட்டன.',
      statusLabels: {
        potential_match: 'பொருந்தக்கூடிய வாய்ப்பு',
        more_info_required: 'மேலும் தகவல் தேவை',
        criteria_not_matched: 'விதி பொருந்தவில்லை',
        info_not_verified: 'தகவல் சரிபார்க்கப்படவில்லை',
      },
      reasonsMatchedHeading: 'பொருந்திய காரணங்கள்',
      missingInfoHeading: 'தெரியாத / விடுபட்ட விதிகள்',
      notMatchedReasonsHeading: 'பொருந்தாத விதிகள்',
      localChecksHeading: 'அதிகாரப்பூர்வ மையத்தில் சரிபார்க்க வேண்டியவை',
      unverifiedRuleNotice: 'தகுதித் தகவலுக்கு அதிகாரப்பூர்வ சரிபார்ப்பு தேவை',
      partiallyVerifiedWarning:
        'தகவல் இன்னும் சரிபார்க்கப்படவில்லை: சில தொகைகள் மற்றும் விதிகளை அதிகாரப்பூர்வ தளத்தில் உறுதிப்படுத்தவும்.',
      authorityLabel: 'அரசு அமைப்பு',
      coverageLabel: 'பொருந்தும் பகுதி',
      verificationStatusLabel: 'சரிபார்ப்பு நிலை',
      lastVerifiedLabel: 'கடைசி சரிபார்ப்பு',
      viewDetailsCta: 'திட்ட விவரங்களைப் பார்',
      officialSourceCta: 'அதிகாரப்பூர்வ ஆதாரம்',
      emptyPotentialHeading: 'தற்போதைய பதில்களுக்கு முழுமையாகப் பொருந்தும் திட்டங்கள் இல்லை',
      emptyPotentialBody:
        'தவிர்க்கப்பட்ட அல்லது தெரியாத விவரங்களுக்கான "மேலும் தகவல் தேவை" பகுதியைப் பார்க்கவும் அல்லது பதில்களைத் திருத்தவும்.',
    },
    conditionMessages: {
      coverage_all_india: 'இந்தியா முழுவதும் பொருந்தும் மத்திய அரசு திட்டம்',
      coverage_tamil_nadu: 'தமிழ்நாடு குடியிருப்பு தேவை',
      coverage_rural_area: 'கிராமப்புறப் பகுதிகளுக்கு மட்டுமே பொருந்தும்',
      age_minimum: 'வயது {age} அல்லது அதற்கு மேல் இருக்க வேண்டும்',
      age_maximum: 'வயது {age} அல்லது அதற்குக் கீழ் இருக்க வேண்டும்',
      age_70_plus_senior: '70+ மூத்த குடிமக்களுக்கு வருமான வரம்பின்றி பொருந்தும்',
      gender_female: 'பெண்களுக்கு மட்டுமே பொருந்தும்',
      student_status: 'அங்கீகரிக்கப்பட்ட உயர்கல்வி மாணவராக இருக்க வேண்டும்',
      employment_not_govt: 'நிரந்தர அரசு ஊழியராக இருக்கக் கூடாது',
      employment_unemployed: 'தற்போது வேலையில்லாதவராக இருக்க வேண்டும்',
      income_within_limit: 'குடும்ப ஆண்டு வருமானம் ₹{limit}-க்குள் இருக்க வேண்டும்',
      bpl_or_low_income: 'BPL / மிகக் குறைந்த வருமானக் குடும்பங்களுக்கானது',
      trait_widow: 'கைம்பெண்களுக்குப் பொருந்தும்',
      trait_disability_40: '40% அல்லது அதற்கு மேல் மாற்றுத்திறனாளி சான்று தேவை',
      trait_disability_80: '80% அல்லது அதற்கு மேல் தீவிர மாற்றுத்திறனாளி சான்று தேவை',
      trait_pregnant_lactating: 'கர்ப்பிணி மற்றும் பாலூட்டும் தாய்மார்களுக்கானது',
      trait_sc_student: 'SC பிரிவு மாணவர்களுக்குப் பொருந்தும்',
      trait_tn_govt_school_student: 'தமிழ்நாடு அரசுப் பள்ளியில் 6–12 பயின்ற மாணவிகளுக்கானது',
      official_verification_needed: 'தகுதித் தகவலுக்கு அதிகாரப்பூர்வ சரிபார்ப்பு தேவை',
    },
    localCheckMessages: {
      bpl_ration_status: 'BPL / ஆதரவற்றோர் நிலையை வட்டாட்சியர் / VAO சரிபார்ப்பார்',
      secc_awaas_list: 'SECC-2011 / Awaas+ / கிராம சபை பட்டியல் சரிபார்ப்பு தேவை',
      patta_ownership: 'வீட்டுமனைப் பட்டா கிராம ஊராட்சி மூலம் சரிபார்க்கப்படும்',
      picme_rch: 'அரசு சுகாதார நிலையத்தில் PICME RCH எண் பதிவு தேவை',
      employment_exchange_tenure: 'வேலைவாய்ப்பு அலுவலகப் பதிவு காத்திருப்பு காலம் சரிபார்க்கப்படும்',
      tn_ration_card: 'தமிழ்நாடு குடும்ப அட்டை மற்றும் VAO வருமானச் சான்று தேவை',
    },
  },
  'kn-IN': {
    welcome: {
      badge: 'ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ಮಾರ್ಗದರ್ಶಿ · ಗೌಪ್ಯತೆ ರಕ್ಷಣೆ',
      heading: 'ಸ್ಮಾರ್ಟ್ ಅರ್ಹತಾ ಸಹಾಯಕ',
      subheading:
        'ಧ್ವನಿ ಅಥವಾ ಪರದೆಯ ಆಯ್ಕೆಗಳ ಮೂಲಕ ಕೆಲವು ಸರಳ ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸಿ, ನಿಮಗೆ ಹೊಂದಿಕೆಯಾಗಬಹುದಾದ ಕೇಂದ್ರ ಮತ್ತು ತಮಿಳುನಾಡು ಯೋಜನೆಗಳನ್ನು ತಿಳಿಯಿರಿ.',
      languageLabel: 'ಸಹಾಯಕ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      privacyPoints: [
        'ಲಾಗಿನ್, ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಖಾತೆ, OTP, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ನಿಖರ ಜನ್ಮ ದಿನಾಂಕ ಅಗತ್ಯವಿಲ್ಲ.',
        'ಎಲ್ಲಾ ಹೊಂದಾಣಿಕೆಗಳು ನಿಯಮ-ಆಧಾರಿತವಾಗಿ ಸ್ಥಳೀಯವಾಗಿ ನಡೆಯುತ್ತವೆ; ಯಾವುದೇ ಬಾಹ್ಯ AI ಗೆ ಕಳುಹಿಸಲಾಗುವುದಿಲ್ಲ.',
        'ಧ್ವನಿ ಉತ್ತರ ಐಚ್ಛಿಕವಾಗಿದೆ; ದೊಡ್ಡ ಬಟನ್‌ಗಳು ಮತ್ತು ಟೈಪ್ ಆಯ್ಕೆ ಯಾವಾಗಲೂ ಲಭ್ಯವಿದೆ.',
      ],
      disclaimer:
        'ಪ್ರಮುಖ ಸೂಚನೆ: ಇದು ಪ್ರಾಥಮಿಕ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ. ಅರ್ಹತೆ ಅಥವಾ ಮಂಜೂರಾತಿಗೆ ಖಾತರಿ ನೀಡುವುದಿಲ್ಲ.',
      startCta: 'ಅರ್ಹತಾ ಸಹಾಯಕವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
      browseExplorerCta: 'ಯೋಜನೆಗಳ ಪಟ್ಟಿಯನ್ನು ನೋಡಿ',
    },
    controls: {
      questionProgress: 'ಪ್ರಶ್ನೆ {current} / {total}',
      listenQuestion: 'ಪ್ರಶ್ನೆಯನ್ನು ಆಲಿಸಿ',
      stopReading: 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      repeatQuestion: 'ಮತ್ತೆ ಕೇಳಿ',
      voiceAnswer: 'ಮಾತನಾಡಿ ಉತ್ತರಿಸಿ',
      listeningVoice: 'ಆಲಿಸುತ್ತಿದೆ… ನಿಲ್ಲಿಸಲು ಒತ್ತಿ',
      voiceUnmatchedHint:
        'ಮಾತನಾಡಿದ ಪದ ಆಯ್ಕೆಗೆ ಹೊಂದಿಕೆಯಾಗಲಿಲ್ಲ—ದಯವಿಟ್ಟು ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.',
      voicePrivacyNote:
        'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೇವೆಯನ್ನು ಬಳಸುತ್ತದೆ; ಉತ್ತರಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
      back: 'ಹಿಂದೆ',
      next: 'ಮುಂದಿನ ಪ್ರಶ್ನೆ',
      viewResults: 'ಹೊಂದಿಕೆಯಾಗುವ ಯೋಜನೆಗಳನ್ನು ನೋಡಿ',
      restart: 'ಮರುಪ್ರಾರಂಭಿಸಿ / ತೆರವುಗೊಳಿಸಿ',
      editAnswers: 'ಉತ್ತರಗಳನ್ನು ತಿದ್ದುಪಡಿ ಮಾಡಿ',
      districtSelectLabel: 'ಅಥವಾ ತಮಿಳುನಾಡು ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:',
      districtSelectPlaceholder: 'ಜಿಲ್ಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      districtTypedFilterPlaceholder: 'ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು ಟೈಪ್ ಮಾಡಿ',
    },
    questions: {
      service_need: {
        prompt: 'ನೀವು ಯಾವ ರೀತಿಯ ಸರ್ಕಾರಿ ನೆರವನ್ನು ಹುಡುಕುತ್ತಿದ್ದೀರಿ?',
        helper: 'ಆಯಾ ಯೋಜನೆಗಳಿಗೆ ಸಂಬಂಧಿಸಿದ ಪ್ರಶ್ನೆಗಳನ್ನು ಮಾತ್ರ ಕೇಳಲಾಗುತ್ತದೆ.',
        options: [
          { value: 'all', label: 'ಎಲ್ಲಾ ಲಭ್ಯವಿರುವ ಕಲ್ಯಾಣ ಯೋಜನೆಗಳು' },
          { value: 'pension', label: 'ಪಿಂಚಣಿ (ವೃದ್ಧಾಪ್ಯ, ವಿಧವಾ, ಅಂಗವಿಕಲ)' },
          { value: 'student_scholarships', label: 'ವಿದ್ಯಾರ್ಥಿ ವಿದ್ಯಾರ್ಥಿವೇತನ' },
          { value: 'women_and_child_welfare', label: 'ಮಹಿಳಾ ಮತ್ತು ಮಾತೃ ಕಲ್ಯಾಣ' },
          { value: 'healthcare_assistance', label: 'ಆರೋಗ್ಯ ವಿಮೆ ಮತ್ತು ಚಿಕಿತ್ಸೆ' },
          { value: 'housing_assistance', label: 'ವಸತಿ ಸಹಾಯ' },
          { value: 'employment_and_livelihood', label: 'ಉದ್ಯೋಗ ಮತ್ತು ಜೀವನೋಪಾಯ' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ / ಎಲ್ಲವನ್ನೂ ತೋರಿಸಿ' },
        ],
      },
      state: {
        prompt: 'ನೀವು ಯಾವ ರಾಜ್ಯದಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದೀರಿ?',
        helper: 'ತಮಿಳುನಾಡು ಮತ್ತು ಅಖಿಲ ಭಾರತ ಕೇಂದ್ರ ಯೋಜನೆಗಳನ್ನು ಹೊಂದಿಸಲು ಸಹಾಯವಾಗುತ್ತದೆ.',
        options: [
          { value: 'TN', label: 'ತಮಿಳುನಾಡು' },
          { value: 'OTHER_INDIA', label: 'ಭಾರತದ ಇತರ ರಾಜ್ಯ / ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶ' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      district: {
        prompt: 'ತಮಿಳುನಾಡಿನ ಯಾವ ಜಿಲ್ಲೆ ಅಥವಾ ಪ್ರದೇಶದಲ್ಲಿ ವಾಸಿಸುತ್ತಿದ್ದೀರಿ?',
        helper: 'ಕೆಲವು ಗ್ರಾಮೀಣ ವಸತಿ ಮತ್ತು ಉದ್ಯೋಗ ಯೋಜನೆಗಳು ಚೆನ್ನೈ ಮಹಾನಗರಕ್ಕೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
        options: [
          { value: 'Madurai', label: 'ಗ್ರಾಮೀಣ ಅಥವಾ ಇತರ ತಮಿಳುನಾಡು ಜಿಲ್ಲೆ' },
          { value: 'Chennai', label: 'ಚೆನ್ನೈ (ಮಹಾನಗರ ಜಿಲ್ಲೆ)' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      age_band: {
        prompt: 'ಅರ್ಜಿದಾರರ ವಯಸ್ಸಿನ ಗುಂಪು ಯಾವುದು?',
        helper: 'ನಿಖರ ಜನ್ಮ ದಿನಾಂಕ ಬೇಕಿಲ್ಲ; ವಯಸ್ಸಿನ ಶ್ರೇಣಿ ಸಾಕು.',
        options: [
          { value: 'under_18', label: '18 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ' },
          { value: '18_to_39', label: '18 ರಿಂದ 39 ವರ್ಷ' },
          { value: '40_to_59', label: '40 ರಿಂದ 59 ವರ್ಷ' },
          { value: '60_to_69', label: '60 ರಿಂದ 69 ವರ್ಷ' },
          { value: '70_to_79', label: '70 ರಿಂದ 79 ವರ್ಷ' },
          { value: '80_plus', label: '80 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟ' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      gender: {
        prompt: 'ಅರ್ಜಿದಾರರ ಲಿಂಗ ಯಾವುದು?',
        helper: 'ಮಹಿಳೆಯರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ಮೀಸಲಾದ ಯೋಜನೆಗಳಿಗಾಗಿ ಕೇಳಲಾಗಿದೆ.',
        options: [
          { value: 'female', label: 'ಮಹಿಳೆ / ಸ್ತ್ರೀ' },
          { value: 'male', label: 'ಪುರುಷ' },
          { value: 'other', label: 'ಇತರೆ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      student: {
        prompt: 'ಅರ್ಜಿದಾರರು ಪ್ರಸ್ತುತ 11ನೇ ತರಗತಿ, ಕಾಲೇಜು ಅಥವಾ ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿದ್ದಾರೆಯೇ?',
        helper: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.',
        options: [
          { value: 'yes', label: 'ಹೌದು, ಪ್ರಸ್ತುತ ವಿದ್ಯಾರ್ಥಿ' },
          { value: 'no', label: 'ಇಲ್ಲ' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      employment_status: {
        prompt: 'ಪ್ರಸ್ತುತ ಉದ್ಯೋಗದ ಸ್ಥಿತಿ ಯಾವುದು?',
        helper: 'ಕೆಲವು ಯೋಜನೆಗಳು ಕಾಯಂ ಸರ್ಕಾರಿ ಉದ್ಯೋಗಿಗಳಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
        options: [
          { value: 'unemployed', label: 'ನಿರುದ್ಯೋಗಿ / ಕೆಲಸ ಹುಡುಕುತ್ತಿರುವವರು / ನಿವೃತ್ತರು' },
          { value: 'self_or_private', label: 'ಸ್ವಯಂ ಉದ್ಯೋಗ, ಕೃಷಿ, ಕೂಲಿ ಅಥವಾ ಖಾಸಗಿ ಕೆಲಸ' },
          { value: 'government_employee', label: 'ಕಾಯಂ ಸರ್ಕಾರಿ / PSU ಉದ್ಯೋಗಿ' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      income_band: {
        prompt: 'ಕುಟುಂಬದ ಅಂದಾಜು ವಾರ್ಷಿಕ ಆದಾಯದ ಶ್ರೇಣಿ ಯಾವುದು?',
        helper: 'ಯೋಜನೆಗಳ ಅಧಿಕೃತ ಆದಾಯ ಮಿತಿಗಳನ್ನು ಹೋಲಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.',
        options: [
          { value: 'bpl_card_holder', label: 'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿನ (BPL) ಕುಟುಂಬ' },
          { value: 'up_to_72000', label: 'ವರ್ಷಕ್ಕೆ ₹72,000 ವರೆಗೆ' },
          { value: '72001_to_120000', label: '₹72,001 ರಿಂದ ₹1,20,000' },
          { value: '120001_to_250000', label: '₹1,20,001 ರಿಂದ ₹2,50,000' },
          { value: '250001_to_300000', label: '₹2,50,001 ರಿಂದ ₹3,00,000' },
          { value: '300001_to_800000', label: '₹3,00,001 ರಿಂದ ₹8,00,000' },
          { value: 'above_800000', label: 'ವರ್ಷಕ್ಕೆ ₹8,00,000 ಕ್ಕಿಂತ ಹೆಚ್ಚು' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
      beneficiary_trait: {
        prompt: 'ಯೋಜನಾ ನಿಯಮಗಳಲ್ಲಿ ತಿಳಿಸಲಾದ ವಿಶೇಷ ಪರಿಸ್ಥಿತಿಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಅನ್ವಯಿಸುತ್ತದೆಯೇ?',
        helper: 'ಬಯಸಿದರೆ ಬಿಟ್ಟುಬಿಡಬಹುದು; ತಿಳಿಯದ ವಿವರಗಳು ಪರಿಶೀಲನೆಗೆ ಬಾಕಿ ಎಂದು ತೋರಿಸಲ್ಪಡುತ್ತವೆ.',
        options: [
          { value: 'none', label: 'ಇವುಗಳಲ್ಲಿ ಯಾವುದೂ ಇಲ್ಲ / ಸಾಮಾನ್ಯ ನಾಗರಿಕ' },
          { value: 'widow', label: 'ವಿಧವೆ' },
          { value: 'disability_40_plus', label: 'ವಿಶೇಷಚೇತನರು (40% ರಿಂದ 79%)' },
          { value: 'disability_80_plus', label: 'ತೀವ್ರ ವಿಶೇಷಚೇತನರು (80%+)' },
          { value: 'pregnant_or_lactating', label: 'ಗರ್ಭಿಣಿ ಅಥವಾ ಹಾಲುಣಿಸುವ ತಾಯಿ' },
          { value: 'sc_student', label: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ವಿದ್ಯಾರ್ಥಿ' },
          { value: 'tn_govt_school_student', label: 'ತಮಿಳುನಾಡು ಸರ್ಕಾರಿ ಶಾಲೆಯಲ್ಲಿ 6–12 ಓದಿದ ವಿದ್ಯಾರ್ಥಿನಿ' },
          { value: 'dont_know', label: 'ಗೊತ್ತಿಲ್ಲ' },
          { value: 'prefer_not_to_answer', label: 'ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ' },
        ],
      },
    },
    questionShortLabels: {
      service_need: 'ಸೇವಾ ವರ್ಗ',
      state: 'ರಾಜ್ಯ',
      district: 'ಜಿಲ್ಲೆ',
      age_band: 'ವಯಸ್ಸು',
      gender: 'ಲಿಂಗ',
      student: 'ವಿದ್ಯಾರ್ಥಿ',
      employment_status: 'ಉದ್ಯೋಗ ಸ್ಥಿತಿ',
      income_band: 'ಆದಾಯ ಶ್ರೇಣಿ',
      beneficiary_trait: 'ವಿಶೇಷ ವರ್ಗ',
    },
    results: {
      heading: 'ಪ್ರಾಥಮಿಕ ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು',
      mandatoryDisclaimer:
        'ಈ ಫಲಿತಾಂಶಗಳು ಪ್ರಾಥಮಿಕ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶಿ ಮಾತ್ರ, ಅಧಿಕೃತ ಅರ್ಹತಾ ನಿರ್ಣಯವಲ್ಲ. ಅಂತಿಮ ಅರ್ಹತೆಯನ್ನು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಇಲಾಖೆಯು ನಿರ್ಧರಿಸುತ್ತದೆ.',
      readSummaryCta: 'ಫಲಿತಾಂಶಗಳ ಸಾರಾಂಶವನ್ನು ಆಲಿಸಿ',
      potentialMatchesCountLabel: 'ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆಗಳು',
      moreInfoCountLabel: 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ',
      needsVerificationCountLabel: 'ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
      notMatchedToggleLabel: 'ಹೊಂದಿಕೆಯಾಗದ ಯೋಜನೆಗಳನ್ನು ತೋರಿಸಿ ({count})',
      excludedExpiredNote:
        'ಅವಧಿ ಮುಗಿದ {count} ಯೋಜನೆಯನ್ನು ಸಕ್ರಿಯ ಶಿಫಾರಸುಗಳಿಂದ ಹೊರಗಿಡಲಾಗಿದೆ.',
      statusLabels: {
        potential_match: 'ಸಂಭಾವ್ಯ ಹೊಂದಾಣಿಕೆ',
        more_info_required: 'ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ',
        criteria_not_matched: 'ಮಾನದಂಡ ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ',
        info_not_verified: 'ಮಾಹಿತಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ',
      },
      reasonsMatchedHeading: 'ಹೊಂದಿಕೆಯಾದ ಕಾರಣಗಳು',
      missingInfoHeading: 'ತಿಳಿಯದ ಅಥವಾ ಬಾಕಿ ಇರುವ ಮಾಹಿತಿ',
      notMatchedReasonsHeading: 'ಹೊಂದಿಕೆಯಾಗದ ಷರತ್ತುಗಳು',
      localChecksHeading: 'ಅಧಿಕೃತ ಕಚೇರಿ/ಪೋರ್ಟಲ್ ಪರಿಶೀಲನೆಗಳು',
      unverifiedRuleNotice: 'ಅರ್ಹತಾ ಮಾಹಿತಿಗೆ ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
      partiallyVerifiedWarning:
        'ಮಾಹಿತಿ ಇನ್ನೂ ಸಂಪೂರ್ಣವಾಗಿ ಪರಿಶೀಲಿಸಲ್ಪಟ್ಟಿಲ್ಲ: ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.',
      authorityLabel: 'ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರ',
      coverageLabel: 'ಭೌಗೋಳಿಕ ವ್ಯಾಪ್ತಿ',
      verificationStatusLabel: 'ಪರಿಶೀಲನೆ ಸ್ಥಿತಿ',
      lastVerifiedLabel: 'ಕೊನೆಯ ಪರಿಶೀಲನೆ',
      viewDetailsCta: 'ಯೋಜನೆಯ ವಿವರಗಳನ್ನು ನೋಡಿ',
      officialSourceCta: 'ಅಧಿಕೃತ ಮೂಲ',
      emptyPotentialHeading: 'ಪ್ರಸ್ತುತ ಉತ್ತರಗಳಿಗೆ ಪೂರ್ಣ ಹೊಂದಾಣಿಕೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ',
      emptyPotentialBody:
        'ಬಿಟ್ಟಿರುವ ವಿವರಗಳಿಗಾಗಿ ಕೆಳಗಿನ "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಅಗತ್ಯವಿದೆ" ವಿಭಾಗವನ್ನು ನೋಡಿ ಅಥವಾ ಉತ್ತರಗಳನ್ನು ಬದಲಾಯಿಸಿ.',
    },
    conditionMessages: {
      coverage_all_india: 'ಅಖಿಲ ಭಾರತ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ',
      coverage_tamil_nadu: 'ತಮಿಳುನಾಡು ನಿವಾಸ ಅಗತ್ಯವಿದೆ',
      coverage_rural_area: 'ಗ್ರಾಮೀಣ ಪ್ರದೇಶಗಳಿಗೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ',
      age_minimum: 'ವಯಸ್ಸು {age} ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟಿರಬೇಕು',
      age_maximum: 'ವಯಸ್ಸು {age} ವರ್ಷ ಅಥವಾ ಕಡಿಮೆ ಇರಬೇಕು',
      age_70_plus_senior: 'ಆದಾಯ ಮಿತಿಯಿಲ್ಲದೆ 70+ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ',
      gender_female: 'ಮಹಿಳಾ ಅರ್ಜಿದಾರರಿಗೆ ಮಾತ್ರ',
      student_status: 'ಮಾನ್ಯತೆ ಪಡೆದ ಉನ್ನತ ಶಿಕ್ಷಣದಲ್ಲಿ ದಾಖಲಾತಿ ಅಗತ್ಯ',
      employment_not_govt: 'ಕಾಯಂ ಸರ್ಕಾರಿ ನೌಕರರಾಗಿರಬಾರದು',
      employment_unemployed: 'ಪ್ರಸ್ತುತ ನಿರುದ್ಯೋಗಿಯಾಗಿರಬೇಕು',
      income_within_limit: 'ವಾರ್ಷಿಕ ಕುಟುಂಬ ಆದಾಯ ₹{limit} ಒಳಗಿರಬೇಕು',
      bpl_or_low_income: 'BPL / ಕಡಿಮೆ ಆದಾಯ ಕುಟುಂಬಗಳಿಗೆ ಮೀಸಲಾಗಿದೆ',
      trait_widow: 'ವಿಧವೆಯರಿಗೆ ಅನ್ವಯಿಸುತ್ತದೆ',
      trait_disability_40: '40%+ ಅಂಗವಿಕಲ ಪ್ರಮಾಣಪತ್ರ (UDID) ಅಗತ್ಯ',
      trait_disability_80: '80%+ ತೀವ್ರ ಅಂಗವಿಕಲ ಪ್ರಮಾಣಪತ್ರ ಅಗತ್ಯ',
      trait_pregnant_lactating: 'ಗರ್ಭಿಣಿ ಮತ್ತು ಹಾಲುಣಿಸುವ ತಾಯಂದಿರಿಗೆ',
      trait_sc_student: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ',
      trait_tn_govt_school_student: 'ತಮಿಳುನಾಡು ಸರ್ಕಾರಿ ಶಾಲೆಯಲ್ಲಿ 6–12 ಓದಿದ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ',
      official_verification_needed: 'ಅರ್ಹತಾ ಮಾಹಿತಿಗೆ ಅಧಿಕೃತ ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ',
    },
    localCheckMessages: {
      bpl_ration_status: 'BPL / ನಿರ್ಗತಿಕ ಸ್ಥಿತಿಯನ್ನು ತಾಲ್ಲೂಕು / VAO ಪರಿಶೀಲಿಸುತ್ತಾರೆ',
      secc_awaas_list: 'SECC-2011 / Awaas+ ಪಟ್ಟಿಯಲ್ಲಿ ಸೇರ್ಪಡೆ ಪರಿಶೀಲನೆ ಅಗತ್ಯ',
      patta_ownership: 'ಮನೆ ನಿವೇಶನ ಪಟ್ಟಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಪರಿಶೀಲಿಸುತ್ತದೆ',
      picme_rch: 'ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ PICME RCH ನೋಂದಣಿ ಅಗತ್ಯ',
      employment_exchange_tenure: 'ಉದ್ಯೋಗ ವಿನಿಮಯ ಕಚೇರಿ ನೋಂದಣಿ ಅವಧಿ ಪರಿಶೀಲನೆ',
      tn_ration_card: 'ತಮಿಳುನಾಡು ಪಡಿತರ ಚೀಟಿ ಮತ್ತು VAO ಆದಾಯ ದೃಢೀಕರಣ ಅಗತ್ಯ',
    },
  },
  'hi-IN': {
    welcome: {
      badge: 'प्रारंभिक पात्रता मार्गदर्शक · गोपनीयता सुरक्षित',
      heading: 'स्मार्ट पात्रता सहायक',
      subheading:
        'अपनी आवाज़ या स्क्रीन विकल्पों से कुछ सरल प्रश्नों के उत्तर दें और जानें कि कौन-सी प्रकाशित केंद्र और तमिलनाडु योजनाएं आपसे मेल खा सकती हैं।',
      languageLabel: 'सहायक भाषा चुनें',
      privacyPoints: [
        'कोई लॉगिन, आधार, बैंक खाता, OTP, फ़ोन नंबर या सटीक जन्मतिथि नहीं मांगी जाती।',
        'सभी नियम-आधारित मिलान ऐप के भीतर स्थानीय रूप से होते हैं—उत्तर किसी बाहरी LLM को नहीं भेजे जाते।',
        'आवाज़ से उत्तर देना वैकल्पिक है; बड़े बटन और टाइप करने का विकल्प हमेशा तैयार है।',
      ],
      disclaimer:
        'महत्वपूर्ण: यह सहायक केवल प्रारंभिक जानकारी के लिए है। यह पात्रता या स्वीकृति की गारंटी नहीं देता।',
      startCta: 'पात्रता सहायक शुरू करें',
      browseExplorerCta: 'योजना निर्देशिका देखें',
    },
    controls: {
      questionProgress: 'प्रश्न {current} / {total}',
      listenQuestion: 'प्रश्न सुनें',
      stopReading: 'पढ़ना रोकें',
      repeatQuestion: 'दोहराएं',
      voiceAnswer: 'बोलकर उत्तर दें',
      listeningVoice: 'सुन रहे हैं… रोकने के लिए दबाएं',
      voiceUnmatchedHint:
        'बोला गया उत्तर किसी विकल्प से मेल नहीं खाया—कृपया नीचे विकल्प चुनें।',
      voicePrivacyNote:
        'वैकल्पिक वॉयस इनपुट आपके ब्राउज़र की स्पीच सेवा का उपयोग करता है; उत्तर स्थायी रूप से सहेजे नहीं जाते।',
      back: 'पीछे',
      next: 'अगला प्रश्न',
      viewResults: 'मिलान करने वाली योजनाएं देखें',
      restart: 'पुनः शुरू करें / साफ़ करें',
      editAnswers: 'उत्तर बदलें',
      districtSelectLabel: 'या अपना तमिलनाडु जिला चुनें:',
      districtSelectPlaceholder: 'तमिलनाडु जिला चुनें',
      districtTypedFilterPlaceholder: 'जिले का नाम टाइप करें (जैसे Madurai, Chennai)',
    },
    questions: {
      service_need: {
        prompt: 'आप आज किस प्रकार की सरकारी सहायता खोज रहे हैं?',
        helper: 'चयनित श्रेणी के अनुसार केवल प्रासंगिक प्रश्न ही पूछे जाएंगे।',
        options: [
          { value: 'all', label: 'सभी उपलब्ध कल्याण श्रेणियां' },
          { value: 'pension', label: 'पेंशन (वृद्धावस्था, विधवा या दिव्यांग)' },
          { value: 'student_scholarships', label: 'छात्र छात्रवृत्ति एवं उच्च शिक्षा' },
          { value: 'women_and_child_welfare', label: 'महिला एवं मातृ कल्याण' },
          { value: 'healthcare_assistance', label: 'स्वास्थ्य बीमा एवं अस्पताल सहायता' },
          { value: 'housing_assistance', label: 'आवास सहायता' },
          { value: 'employment_and_livelihood', label: 'रोजगार एवं आजीविका सहायता' },
          { value: 'dont_know', label: 'पता नहीं / सभी विकल्प दिखाएं' },
        ],
      },
      state: {
        prompt: 'आप किस राज्य या केंद्र शासित प्रदेश में रहते हैं?',
        helper: 'तमिलनाडु राज्य और अखिल भारतीय केंद्रीय योजनाओं के मिलान के लिए।',
        options: [
          { value: 'TN', label: 'तमिलनाडु' },
          { value: 'OTHER_INDIA', label: 'भारत का अन्य राज्य / केंद्र शासित प्रदेश' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      district: {
        prompt: 'आप तमिलनाडु के किस क्षेत्र या जिले में रहते हैं?',
        helper: 'कुछ ग्रामीण आवास और रोजगार योजनाएं केवल गैर-महानगर क्षेत्रों में लागू होती हैं।',
        options: [
          { value: 'Madurai', label: 'ग्रामीण या अन्य तमिलनाडु जिला' },
          { value: 'Chennai', label: 'चेन्नई (महानगर जिला)' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      age_band: {
        prompt: 'आवेदक किस आयु वर्ग में आते हैं?',
        helper: 'सटीक जन्मतिथि नहीं, केवल अनुमानित आयु वर्ग चुना जाता है।',
        options: [
          { value: 'under_18', label: '18 वर्ष से कम' },
          { value: '18_to_39', label: '18 से 39 वर्ष' },
          { value: '40_to_59', label: '40 से 59 वर्ष' },
          { value: '60_to_69', label: '60 से 69 वर्ष' },
          { value: '70_to_79', label: '70 से 79 वर्ष' },
          { value: '80_plus', label: '80 वर्ष या अधिक' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      gender: {
        prompt: 'आवेदक का लिंग क्या है?',
        helper: 'महिलाओं और छात्राओं से जुड़ी योजनाओं के लिए आवश्यक है।',
        options: [
          { value: 'female', label: 'महिला' },
          { value: 'male', label: 'पुरुष' },
          { value: 'other', label: 'अन्य' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      student: {
        prompt: 'क्या आवेदक वर्तमान में कक्षा 11, कॉलेज या उच्च शिक्षा में पढ़ रहे हैं?',
        helper: 'केवल छात्रवृत्ति योजनाओं की जांच के लिए उपयोग किया जाता है।',
        options: [
          { value: 'yes', label: 'हाँ, वर्तमान में छात्र हैं' },
          { value: 'no', label: 'नहीं' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      employment_status: {
        prompt: 'आवेदक की वर्तमान कार्य स्थिति क्या है?',
        helper: 'कुछ योजनाओं में स्थायी सरकारी कर्मचारी पात्र नहीं होते।',
        options: [
          { value: 'unemployed', label: 'बेरोजगार / कार्य खोज रहे हैं / सेवानिवृत्त' },
          { value: 'self_or_private', label: 'स्वरोजगार, खेती, दिहाड़ी या निजी कार्य' },
          { value: 'government_employee', label: 'नियमित सरकारी / PSU कर्मचारी' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      income_band: {
        prompt: 'परिवार की अनुमानित वार्षिक आय सीमा क्या है?',
        helper: 'अनुमानित आय सीमा से आधिकारिक आय पात्रता की जांच होती है।',
        options: [
          { value: 'bpl_card_holder', label: 'गरीबी रेखा से नीचे (BPL) परिवार' },
          { value: 'up_to_72000', label: '₹72,000 प्रति वर्ष तक' },
          { value: '72001_to_120000', label: '₹72,001 से ₹1,20,000 प्रति वर्ष' },
          { value: '120001_to_250000', label: '₹1,20,001 से ₹2,50,000 प्रति वर्ष' },
          { value: '250001_to_300000', label: '₹2,50,001 से ₹3,00,000 प्रति वर्ष' },
          { value: '300001_to_800000', label: '₹3,00,001 से ₹8,00,000 प्रति वर्ष' },
          { value: 'above_800000', label: '₹8,00,000 प्रति वर्ष से अधिक' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
      beneficiary_trait: {
        prompt: 'क्या योजनाओं में उल्लिखित कोई विशेष स्थिति आवेदक पर लागू होती है?',
        helper: 'वैकल्पिक: आप कभी भी "उत्तर नहीं देना चाहते" चुन सकते हैं।',
        options: [
          { value: 'none', label: 'इनमें से कोई नहीं / सामान्य नागरिक' },
          { value: 'widow', label: 'विधवा' },
          { value: 'disability_40_plus', label: 'दिव्यांगजन (40% से 79%)' },
          { value: 'disability_80_plus', label: 'गंभीर दिव्यांगजन (80%+)' },
          { value: 'pregnant_or_lactating', label: 'गर्भवती या स्तनपान कराने वाली माता' },
          { value: 'sc_student', label: 'अनुसूचित जाति (SC) वर्ग के छात्र' },
          { value: 'tn_govt_school_student', label: 'तमिलनाडु सरकारी स्कूल में 6–12 पढ़ी छात्रा' },
          { value: 'dont_know', label: 'पता नहीं' },
          { value: 'prefer_not_to_answer', label: 'उत्तर नहीं देना चाहते' },
        ],
      },
    },
    questionShortLabels: {
      service_need: 'सेवा श्रेणी',
      state: 'राज्य',
      district: 'जिला',
      age_band: 'आयु वर्ग',
      gender: 'लिंग',
      student: 'छात्र स्थिति',
      employment_status: 'कार्य स्थिति',
      income_band: 'आय सीमा',
      beneficiary_trait: 'विशेष स्थिति',
    },
    results: {
      heading: 'प्रारंभिक पात्रता परिणाम',
      mandatoryDisclaimer:
        'ये परिणाम केवल प्रारंभिक जानकारी के लिए हैं, कोई आधिकारिक पात्रता निर्णय नहीं। अंतिम पात्रता संबंधित सरकारी विभाग द्वारा तय की जाती है।',
      readSummaryCta: 'परिणाम सारांश सुनें',
      potentialMatchesCountLabel: 'संभावित मिलान',
      moreInfoCountLabel: 'अधिक जानकारी आवश्यक',
      needsVerificationCountLabel: 'सत्यापन आवश्यक',
      notMatchedToggleLabel: 'मेल न खाने वाली योजनाएं दिखाएं ({count})',
      excludedExpiredNote:
        'समाप्त हो चुकी {count} योजना को सक्रिय सुझावों से स्वतः बाहर रखा गया है।',
      statusLabels: {
        potential_match: 'संभावित मिलान',
        more_info_required: 'अधिक जानकारी आवश्यक',
        criteria_not_matched: 'मानदंड मेल नहीं खाते',
        info_not_verified: 'जानकारी सत्यापित नहीं है',
      },
      reasonsMatchedHeading: 'मिलान के कारण',
      missingInfoHeading: 'लापता या अनिश्चित शर्तें',
      notMatchedReasonsHeading: 'जो शर्तें पूरी नहीं हुईं',
      localChecksHeading: 'पोर्टल या कार्यालय में अतिरिक्त जांच आवश्यक',
      unverifiedRuleNotice: 'पात्रता जानकारी के आधिकारिक सत्यापन की आवश्यकता है',
      partiallyVerifiedWarning:
        'जानकारी अभी पूरी तरह सत्यापित नहीं है: कृपया नीचे आधिकारिक पोर्टल पर पुष्टि करें।',
      authorityLabel: 'सरकारी प्राधिकरण',
      coverageLabel: 'भौगोलिक क्षेत्र',
      verificationStatusLabel: 'सत्यापन स्थिति',
      lastVerifiedLabel: 'अंतिम सत्यापन',
      viewDetailsCta: 'योजना विवरण देखें',
      officialSourceCta: 'आधिकारिक स्रोत',
      emptyPotentialHeading: 'वर्तमान उत्तरों से कोई पूर्ण संभावित मिलान नहीं मिला',
      emptyPotentialBody:
        'नीचे "अधिक जानकारी आवश्यक" अनुभाग देखें जहाँ छोड़ी गई जानकारी की पुष्टि की जानी है, या अपने उत्तर बदलें।',
    },
    conditionMessages: {
      coverage_all_india: 'संपूर्ण भारत (केंद्रीय योजना)',
      coverage_tamil_nadu: 'तमिलनाडु निवासी होना आवश्यक',
      coverage_rural_area: 'केवल ग्रामीण क्षेत्रों पर लागू',
      age_minimum: 'आयु {age} वर्ष या उससे अधिक होनी चाहिए',
      age_maximum: 'आयु {age} वर्ष या उससे कम होनी चाहिए',
      age_70_plus_senior: '70+ वरिष्ठ नागरिकों पर बिना आय सीमा लागू',
      gender_female: 'केवल महिला आवेदकों के लिए लागू',
      student_status: 'मान्यता प्राप्त उच्च शिक्षा में नामांकन आवश्यक',
      employment_not_govt: 'नियमित सरकारी / PSU कर्मचारी न हों',
      employment_unemployed: 'वर्तमान में बेरोजगार होना आवश्यक',
      income_within_limit: 'वार्षिक पारिवारिक आय ₹{limit} सीमा के भीतर',
      bpl_or_low_income: 'BPL / निम्न-आय परिवारों के लिए निर्धारित',
      trait_widow: 'विधवा महिलाओं पर लागू',
      trait_disability_40: '40% या अधिक दिव्यांगता प्रमाणपत्र (UDID) आवश्यक',
      trait_disability_80: '80% या अधिक गंभीर दिव्यांगता प्रमाणपत्र आवश्यक',
      trait_pregnant_lactating: 'गर्भवती व स्तनपान कराने वाली माताओं के लिए',
      trait_sc_student: 'अनुसूचित जाति (SC) छात्रों पर लागू',
      trait_tn_govt_school_student: 'तमिलनाडु सरकारी स्कूल में कक्षा 6–12 उत्तीर्ण छात्राओं के लिए',
      official_verification_needed: 'पात्रता जानकारी के आधिकारिक सत्यापन की आवश्यकता है',
    },
    localCheckMessages: {
      bpl_ration_status: 'BPL / निराश्रित स्थिति की स्थानीय तहसील / VAO जांच आवश्यक',
      secc_awaas_list: 'SECC-2011 / Awaas+ / ग्राम सभा सूची में नाम की पुष्टि आवश्यक',
      patta_ownership: 'भूमि पट्टा विवरण ग्राम पंचायत द्वारा सत्यापित किया जाएगा',
      picme_rch: 'स्वास्थ्य केंद्र पर PICME RCH पंजीकरण संख्या आवश्यक',
      employment_exchange_tenure: 'रोजगार कार्यालय प्रतीक्षा अवधि की पुष्टि आवश्यक',
      tn_ration_card: 'वैध तमिलनाडु राशन कार्ड व VAO आय प्रमाणपत्र आवश्यक',
    },
  },
};

export function formatEligibilityNote(
  key: keyof EligibilityAssistantStrings['conditionMessages'],
  strings: EligibilityAssistantStrings,
  detailParams?: Record<string, string | number>,
): string {
  let msg = strings.conditionMessages[key];
  if (detailParams) {
    for (const [k, v] of Object.entries(detailParams)) {
      msg = msg.replace(`{${k}}`, String(v));
    }
  }
  return msg;
}
