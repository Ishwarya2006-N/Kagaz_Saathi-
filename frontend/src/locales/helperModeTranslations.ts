import type { AnswerActor, InteractionMode } from '../types/flow';
import type { SupportedLanguageCode } from '../types/language';

export interface HelperModeStrings {
  modeHeading: string;
  modeSubheading: string;
  noLoginNotice: string;
  citizenMode: {
    label: string;
    badge: string;
    description: string;
  };
  helperMode: {
    label: string;
    badge: string;
    description: string;
  };
  activeModeLabel: Record<InteractionMode, string>;
  switchToHelperLabel: string;
  switchToCitizenLabel: string;
  recordingAsLabel: Record<InteractionMode, string>;
  enteredByBadge: Record<AnswerActor, string>;
  explainQuestionLabel: string;
  hideExplanationLabel: string;
  explanationHeading: string;
  citizenSafety: {
    helperCannotConfirmTitle: string;
    helperCannotConfirmBody: string;
    handoverToCitizenCta: string;
    citizenReviewTitle: string;
    citizenReviewBody: string;
    checkboxLabel: string;
    readAllAloudLabel: string;
    stopReadingAloudLabel: string;
    summarySpeechPrefix: string;
    privacyNoProfileNote: string;
    helperBlockedWarning: string;
    reviewConfirmedNote: string;
  };
  fieldExplanations: Record<string, string>;
  defaultFieldExplanation: string;
}

export const HELPER_MODE_TRANSLATIONS: Record<
  SupportedLanguageCode,
  HelperModeStrings
> = {
  'en-IN': {
    modeHeading: 'Choose Who Is Filling This Form',
    modeSubheading:
      'Use Citizen Mode for independent voice use, or Family & Helper Mode when a family member or volunteer is assisting.',
    noLoginNotice: 'No account, login, or saved family profile required.',
    citizenMode: {
      label: 'Citizen Mode',
      badge: 'Independent Use',
      description:
        'Large buttons, clear spoken prompts, and direct self-service review.',
    },
    helperMode: {
      label: 'Family & Helper Mode',
      badge: 'Assisted Entry',
      description:
        'Read questions aloud, view simple explanations, type or speak answers together, and hand back to the citizen for final confirmation.',
    },
    activeModeLabel: {
      citizen: 'Citizen Mode · Independent',
      helper: 'Family & Helper Mode · Assisting Citizen',
    },
    switchToHelperLabel: 'Switch to Helper Mode',
    switchToCitizenLabel: 'Switch to Citizen Mode',
    recordingAsLabel: {
      citizen: 'Answer will be marked: Entered by Citizen',
      helper: 'Answer will be marked: Entered by Helper',
    },
    enteredByBadge: {
      citizen: 'Entered by Citizen',
      helper: 'Entered by Helper',
    },
    explainQuestionLabel: 'Explain Simply',
    hideExplanationLabel: 'Hide Explanation',
    explanationHeading: 'Simple Guide for Helper & Citizen',
    citizenSafety: {
      helperCannotConfirmTitle: 'Citizen Review Required Before Final PDF',
      helperCannotConfirmBody:
        'A helper cannot approve the final application on behalf of the citizen. Please hand the device or screen to the citizen to listen, verify every entry, and confirm below.',
      handoverToCitizenCta: 'Hand Over to Citizen for Final Review',
      citizenReviewTitle: 'Citizen Final Confirmation',
      citizenReviewBody:
        'Please listen to or read all entered answers above. Entries marked "Entered by Helper" were filled with assistance. Select Change on any line to edit before confirming.',
      checkboxLabel:
        'I am the applicant/citizen. I have reviewed these details and confirm they are correct to prepare my application draft.',
      readAllAloudLabel: 'Read Answers Aloud',
      stopReadingAloudLabel: 'Stop Reading',
      summarySpeechPrefix: 'Please listen carefully to your entered details.',
      privacyNoProfileNote:
        'Helper attribution exists only in temporary memory during this session and is never saved to any server or profile.',
      helperBlockedWarning:
        'Complete citizen review and check the confirmation box above before preparing the final PDF.',
      reviewConfirmedNote:
        'Citizen review and explicit final confirmation completed for this draft.',
    },
    fieldExplanations: {
      full_name:
        'Ask for the applicant’s full legal name exactly as printed on their Aadhaar card or bank passbook.',
      father_or_husband_name:
        'Enter the father’s, husband’s, late spouse’s, or guardian’s name as shown on official identity records.',
      date_of_birth:
        'Check the birth year on Aadhaar, Birth Certificate, or Voter ID. Enter YYYY-MM-DD format (for example 1962-05-14).',
      gender:
        'Choose Female, Male, or Other based on the applicant’s official ID record.',
      village:
        'Enter the village, town, or ward name where the applicant currently resides.',
      district:
        'Enter the district name matching the applicant’s residential address proof.',
      bpl_or_destitute_status:
        'Ask whether the citizen holds a BPL (Below Poverty Line) ration card or destitute income certificate.',
      disability_percentage_band:
        'Check the certified disability percentage printed on the Medical Board Disability Certificate or UDID card (40%+ or 80%+).',
      udid_card_status:
        'Optional: Indicate if the citizen already holds a UDID card or has applied for one.',
      education_level:
        'Select the student’s current academic course level (Class 11–12/ITI, Undergraduate/Diploma, or Postgraduate).',
      institution_name:
        'Enter the full official name of the school, ITI, polytechnic, or college where the student is enrolled.',
      aadhaar_number:
        'Ask the citizen directly to enter or verify their 12-digit Aadhaar number. It stays local on this device and is masked by default.',
      mobile_number:
        'Enter an active 10-digit mobile number starting with 6, 7, 8, or 9 where SMS alerts can reach the citizen.',
      bank_account_number:
        'Check the applicant’s own Aadhaar-linked bank passbook carefully, including any leading zeros.',
    },
    defaultFieldExplanation:
      'Read the question calmly to the citizen and verify each word or digit together using their supporting document.',
  },
  'ta-IN': {
    modeHeading: 'படிவத்தை யார் நிரப்புகிறார்கள் என்பதைத் தேர்ந்தெடுக்கவும்',
    modeSubheading:
      'தனியாகப் பயன்படுத்த குடிமகன் முறையையும், குடும்பத்தினர் அல்லது தன்னார்வலர் உதவ உதவி முறையையும் தேர்ந்தெடுக்கவும்.',
    noLoginNotice: 'கணக்கு, உள்நுழைவு அல்லது குடும்ப சுயவிவரம் சேமிப்பு தேவையில்லை.',
    citizenMode: {
      label: 'குடிமகன் முறை',
      badge: 'சுய பயன்பாடு',
      description:
        'பெரிய எழுத்துகள், எளிய குரல் வழிகாட்டல் மற்றும் நேரடி சரிபார்ப்பு.',
    },
    helperMode: {
      label: 'குடும்ப & உதவியாளர் முறை',
      badge: 'உதவியுடன் பதிவு',
      description:
        'கேள்விகளை உரக்கப் படித்து, எளிய விளக்கத்தைக் கண்டு, பதில்களைப் பதிவு செய்து இறுதியில் குடிமகனிடம் ஒப்படைக்கவும்.',
    },
    activeModeLabel: {
      citizen: 'குடிமகன் முறை · சுய பயன்பாடு',
      helper: 'குடும்ப & உதவியாளர் முறை · குடிமகனுக்கு உதவி',
    },
    switchToHelperLabel: 'உதவியாளர் முறைக்கு மாறுக',
    switchToCitizenLabel: 'குடிமகன் முறைக்கு மாறுக',
    recordingAsLabel: {
      citizen: 'பதில் பதிவு: குடிமகன் பதிவிட்டது',
      helper: 'பதில் பதிவு: உதவியாளர் பதிவிட்டது',
    },
    enteredByBadge: {
      citizen: 'குடிமகன் பதிவிட்டது',
      helper: 'உதவியாளர் பதிவிட்டது',
    },
    explainQuestionLabel: 'எளிய விளக்கம்',
    hideExplanationLabel: 'விளக்கத்தை மறை',
    explanationHeading: 'உதவியாளர் மற்றும் குடிமகனுக்கான எளிய வழிகாட்டி',
    citizenSafety: {
      helperCannotConfirmTitle: 'இறுதி PDF முன் குடிமகன் உறுதிப்படுத்தல் அவசியம்',
      helperCannotConfirmBody:
        'குடிமகனுக்குப் பதிலாக உதவியாளர் இறுதி விண்ணப்பத்தை அங்கீகரிக்க முடியாது. தயவுசெய்து சாதனத்தைக் குடிமகனிடம் கொடுத்து அனைத்து விவரங்களையும் சரிபார்க்கவும்.',
      handoverToCitizenCta: 'இறுதி சரிபார்ப்புக்காக குடிமகனிடம் ஒப்படைக்கவும்',
      citizenReviewTitle: 'குடிமகன் இறுதி உறுதிப்படுத்தல்',
      citizenReviewBody:
        'மேலே உள்ள அனைத்து பதில்களையும் கேட்கவும் அல்லது படிக்கவும். "உதவியாளர் பதிவிட்டது" எனக் குறிக்கப்பட்ட வரிகளைக் கவனமாகச் சரிபார்த்து தேவையானால் மாற்றவும்.',
      checkboxLabel:
        'நான் விண்ணப்பதாரர் / குடிமகன். இந்த விவரங்களைச் சரிபார்த்து வரைவுப் படிவம் தயாரிக்க சம்மதிக்கிறேன்.',
      readAllAloudLabel: 'பதில்களை உரக்கப் படி',
      stopReadingAloudLabel: 'வாசிப்பதை நிறுத்து',
      summarySpeechPrefix: 'நீங்கள் பதிவு செய்த விவரங்களைக் கவனமாகக் கேளுங்கள்.',
      privacyNoProfileNote:
        'உதவியாளர் தகவல் இந்த அமர்வில் மட்டுமே தற்காலிக நினைவகத்தில் இருக்கும்; எந்த சேவையகத்திலும் சேமிக்கப்படாது.',
      helperBlockedWarning:
        'இறுதி PDF தயாரிப்பதற்கு முன் குடிமகன் சரிபார்ப்பையும் உறுதிப்படுத்தல் பெட்டியையும் பூர்த்தி செய்யவும்.',
      reviewConfirmedNote:
        'இந்த வரைவுக்காக குடிமகன் நேரடி சரிபார்ப்பு மற்றும் உறுதிப்படுத்தல் நிறைவடைந்தது.',
    },
    fieldExplanations: {
      full_name:
        'ஆதார் அட்டை அல்லது வங்கிப் புத்தகத்தில் உள்ளபடி விண்ணப்பதாரரின் முழுப் பெயரைச் சரிபார்த்து உள்ளிடவும்.',
      father_or_husband_name:
        'அடையாள அட்டையில் உள்ளபடி தந்தை, கணவர் அல்லது பாதுகாவலரின் பெயரை உள்ளிடவும்.',
      date_of_birth:
        'ஆதார் அல்லது பிறப்புச் சான்றிதழில் உள்ள பிறந்த தேதியை YYYY-MM-DD வடிவத்தில் உள்ளிடவும்.',
      gender: 'ஆவணங்களின்படி பெண், ஆண் அல்லது மற்றவை என்பதைத் தேர்ந்தெடுக்கவும்.',
      village: 'விண்ணப்பதாரர் வசிக்கும் கிராமம் அல்லது நகரத்தின் பெயரை உள்ளிடவும்.',
      district: 'முகவரிச் சான்றில் உள்ள மாவட்டத்தின் பெயரை உள்ளிடவும்.',
      bpl_or_destitute_status:
        'BPL குடும்ப அட்டை அல்லது வருமானச் சான்று உள்ளதா என்பதைக் கேட்டுத் தேர்ந்தெடுக்கவும்.',
      disability_percentage_band:
        'மருத்துவ வாரியச் சான்றிதழ் அல்லது UDID அட்டையில் உள்ள சதவீதத்தைத் தேர்ந்தெடுக்கவும் (40%+ அல்லது 80%+).',
      udid_card_status:
        'விருப்பம்: UDID அட்டை உள்ளதா அல்லது விண்ணப்பிக்கப்பட்டுள்ளதா என்பதைக் குறிப்பிடவும்.',
      education_level: 'மாணவரின் தற்போதைய கல்வி நிலையைத் தேர்ந்தெடுக்கவும்.',
      institution_name: 'மாணவர் பயிலும் பள்ளி அல்லது கல்லூரியின் முழுப் பெயரை உள்ளிடவும்.',
      aadhaar_number:
        'குடிமகனின் 12 இலக்க ஆதார் எண்ணைச் சரிபார்த்து உள்ளிடவும். இது பாதுகாப்பாக மறைக்கப்படும்.',
      mobile_number:
        '6, 7, 8, அல்லது 9 இல் தொடங்கும் 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.',
      bank_account_number:
        'வங்கி கணக்குப் புத்தகத்தில் உள்ள எண்ணை ஆரம்ப பூஜ்ஜியங்கள் உட்படச் சரியாக உள்ளிடவும்.',
    },
    defaultFieldExplanation:
      'கேள்வியை மெதுவாகப் படித்து ஆவணங்களின் உதவியுடன் சரியான தகவலை உறுதிப்படுத்தவும்.',
  },
  'kn-IN': {
    modeHeading: 'ಈ ಅರ್ಜಿಯನ್ನು ಯಾರು ಭರ್ತಿ ಮಾಡುತ್ತಿದ್ದಾರೆ ಎಂದು ಆರಿಸಿ',
    modeSubheading:
      'ಸ್ವತಂತ್ರವಾಗಿ ಬಳಸಲು ನಾಗರಿಕ ವಿಧಾನವನ್ನು, ಅಥವಾ ಕುಟುಂಬದವರು/ಸ್ವಯಂಸೇವಕರು ಸಹಾಯ ಮಾಡಲು ಸಹಾಯಕ ವಿಧಾನವನ್ನು ಆರಿಸಿ.',
    noLoginNotice: 'ಯಾವುದೇ ಖಾತೆ, ಲಾಗಿನ್ ಅಥವಾ ಕುಟುಂಬ ಪ್ರೊಫೈಲ್ ಉಳಿಸುವುದಿಲ್ಲ.',
    citizenMode: {
      label: 'ನಾಗರಿಕ ವಿಧಾನ',
      badge: 'ಸ್ವತಂತ್ರ ಬಳಕೆ',
      description: 'ದೊಡ್ಡ ಅಕ್ಷರಗಳು, ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ನೇರ ಪರಿಶೀಲನೆ.',
    },
    helperMode: {
      label: 'ಕುಟುಂಬ ಮತ್ತು ಸಹಾಯಕ ವಿಧಾನ',
      badge: 'ಸಹಾಯದೊಂದಿಗೆ ದಾಖಲೆ',
      description:
        'ಪ್ರಶ್ನೆಗಳನ್ನು ಓದಿ, ಸರಳ ವಿವರಣೆ ನೋಡಿ, ಉತ್ತರಗಳನ್ನು ನಮೂದಿಸಿ ಮತ್ತು ಅಂತಿಮ ಒಪ್ಪಿಗೆಗಾಗಿ ನಾಗರಿಕರಿಗೆ ಹಸ್ತಾಂತರಿಸಿ.',
    },
    activeModeLabel: {
      citizen: 'ನಾಗರಿಕ ವಿಧಾನ · ಸ್ವತಂತ್ರ ಬಳಕೆ',
      helper: 'ಕುಟುಂಬ ಮತ್ತು ಸಹಾಯಕ ವಿಧಾನ · ನಾಗರಿಕರಿಗೆ ನೆರವು',
    },
    switchToHelperLabel: 'ಸಹಾಯಕ ವಿಧಾನಕ್ಕೆ ಬದಲಿಸಿ',
    switchToCitizenLabel: 'ನಾಗರಿಕ ವಿಧಾನಕ್ಕೆ ಬದಲಿಸಿ',
    recordingAsLabel: {
      citizen: 'ಉತ್ತರ ದಾಖಲೆ: ನಾಗರಿಕರು ನಮೂದಿಸಿದ್ದು',
      helper: 'ಉತ್ತರ ದಾಖಲೆ: ಸಹಾಯಕರು ನಮೂದಿಸಿದ್ದು',
    },
    enteredByBadge: {
      citizen: 'ನಾಗರಿಕರು ನಮೂದಿಸಿದ್ದು',
      helper: 'ಸಹಾಯಕರು ನಮೂದಿಸಿದ್ದು',
    },
    explainQuestionLabel: 'ಸರಳ ವಿವರಣೆ',
    hideExplanationLabel: 'ವಿವರಣೆ ಮರೆಮಾಡಿ',
    explanationHeading: 'ಸಹಾಯಕರು ಮತ್ತು ನಾಗರಿಕರಿಗೆ ಸರಳ ಮಾರ್ಗದರ್ಶಿ',
    citizenSafety: {
      helperCannotConfirmTitle: 'ಅಂತಿಮ PDF ಗೂ ಮುನ್ನ ನಾಗರಿಕರ ದೃಢೀಕರಣ ಕಡ್ಡಾಯ',
      helperCannotConfirmBody:
        'ನಾಗರಿಕರ ಪರವಾಗಿ ಸಹಾಯಕರು ಅಂತಿಮ ಅರ್ಜಿಯನ್ನು ಅನುಮೋದಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಸಾಧನವನ್ನು ನಾಗರಿಕರಿಗೆ ನೀಡಿ ಎಲ್ಲ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ ದೃಢೀಕರಿಸಲು ಹೇಳಿ.',
      handoverToCitizenCta: 'ಅಂತಿಮ ಪರಿಶೀಲನೆಗಾಗಿ ನಾಗರಿಕರಿಗೆ ಹಸ್ತಾಂತರಿಸಿ',
      citizenReviewTitle: 'ನಾಗರಿಕರ ಅಂತಿಮ ದೃಢೀಕರಣ',
      citizenReviewBody:
        'ಮೇಲಿನ ಎಲ್ಲ ಉತ್ತರಗಳನ್ನು ಕೇಳಿ ಅಥವಾ ಓದಿ. "ಸಹಾಯಕರು ನಮೂದಿಸಿದ್ದು" ಎಂದು ಗುರುತಿಸಿದ ವಿವರಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ.',
      checkboxLabel:
        'ನಾನು ಅರ್ಜಿದಾರ/ನಾಗರಿಕ. ಈ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ್ದೇನೆ ಮತ್ತು ಕರಡು ಅರ್ಜಿಯನ್ನು ತಯಾರಿಸಲು ಒಪ್ಪುತ್ತೇನೆ.',
      readAllAloudLabel: 'ಉತ್ತರಗಳನ್ನು ಗಟ್ಟಿಯಾಗಿ ಓದಿ',
      stopReadingAloudLabel: 'ಓದುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
      summarySpeechPrefix: 'ದಾಖಲಿಸಿದ ವಿವರಗಳನ್ನು ದಯವಿಟ್ಟು ಗಮನವಿಟ್ಟು ಕೇಳಿ.',
      privacyNoProfileNote:
        'ಸಹಾಯಕ ಮಾಹಿತಿಯು ಈ ಸೆಷನ್‌ನ ತಾತ್ಕಾಲಿಕ ಮೆಮೊರಿಯಲ್ಲಿ ಮಾತ್ರ ಇರುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಿಯೂ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
      helperBlockedWarning:
        'ಅಂತಿಮ PDF ತಯಾರಿಸುವ ಮೊದಲು ನಾಗರಿಕರ ಪರಿಶೀಲನೆ ಮತ್ತು ದೃಢೀಕರಣ ಪೆಟ್ಟಿಗೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.',
      reviewConfirmedNote:
        'ಈ ಕರಡಿಗಾಗಿ ನಾಗರಿಕರ ಪರಿಶೀಲನೆ ಮತ್ತು ಅಂತಿಮ ದೃಢೀಕರಣ ಪೂರ್ಣಗೊಂಡಿದೆ.',
    },
    fieldExplanations: {
      full_name:
        'ಆಧಾರ್ ಕಾರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವಂತೆ ಅರ್ಜಿದಾರರ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      father_or_husband_name:
        'ಅಧಿಕೃತ ದಾಖಲೆಗಳಲ್ಲಿರುವಂತೆ ತಂದೆ, ಪತಿ ಅಥವಾ ಪೋಷಕರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      date_of_birth:
        'ಆಧಾರ್ ಅಥವಾ ಜನನ ಪ್ರಮಾಣಪತ್ರದ ಪ್ರಕಾರ ಜನ್ಮ ದಿನಾಂಕವನ್ನು YYYY-MM-DD ರೂಪದಲ್ಲಿ ನಮೂದಿಸಿ.',
      gender: 'ದಾಖಲೆಗಳ ಪ್ರಕಾರ ಮಹಿಳೆ, ಪುರುಷ ಅಥವಾ ಇತರೆ ಆಯ್ಕೆಮಾಡಿ.',
      village: 'ಅರ್ಜಿದಾರರು ವಾಸಿಸುವ ಗ್ರಾಮ ಅಥವಾ ಪಟ್ಟಣದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      district: 'ವಿಳಾಸ ಪುರಾವೆಯ ಪ್ರಕಾರ ಜಿಲ್ಲೆಯ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      bpl_or_destitute_status:
        'ಬಿಪಿಎಲ್ ಪಡಿತರ ಚೀಟಿ ಅಥವಾ ಕಡಿಮೆ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಇದೆಯೇ ಎಂದು ಕೇಳಿ ಆಯ್ಕೆಮಾಡಿ.',
      disability_percentage_band:
        'ವೈದ್ಯಕೀಯ ಮಂಡಳಿ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ UDID ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಶೇಕಡಾವಾರು (40%+ ಅಥವಾ 80%+) ಆಯ್ಕೆಮಾಡಿ.',
      udid_card_status:
        'ಐಚ್ಛಿಕ: ಯುಡಿಐಡಿ ಕಾರ್ಡ್ ಸ್ಥಿತಿಯನ್ನು ತಿಳಿಸಿ ಅಥವಾ ಖಾಲಿ ಬಿಡಿ.',
      education_level: 'ವಿದ್ಯಾರ್ಥಿಯ ಪ್ರಸ್ತುತ ಕೋರ್ಸ್ ಹಂತವನ್ನು ಆರಿಸಿ.',
      institution_name: 'ವಿದ್ಯಾರ್ಥಿಯ ಶಾಲೆ ಅಥವಾ ಕಾಲೇಜಿನ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      aadhaar_number:
        '12 ಅಂಕಿಯ ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ನಮೂದಿಸಿ. ಇದು ಸ್ಥಳೀಯವಾಗಿ ಸುರಕ್ಷಿತವಾಗಿ ಮರೆಮಾಡಲ್ಪಡುತ್ತದೆ.',
      mobile_number: '6, 7, 8, ಅಥವಾ 9 ರಿಂದ ಪ್ರಾರಂಭವಾಗುವ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.',
      bank_account_number:
        'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಪ್ರಕಾರ ಖಾತೆ ಸಂಖ್ಯೆಯನ್ನು ಆರಂಭಿಕ ಸೊನ್ನೆಗಳ ಸಹಿತ ನಮೂದಿಸಿ.',
    },
    defaultFieldExplanation:
      'ಪ್ರಶ್ನೆಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಓದಿ ದಾಖಲೆಗಳೊಂದಿಗೆ ಉತ್ತರವನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
  },
  'hi-IN': {
    modeHeading: 'चुनें कि यह फ़ॉर्म कौन भर रहा है',
    modeSubheading:
      'स्वयं उपयोग के लिए नागरिक मोड चुनें, या जब परिवार का सदस्य अथवा स्वयंसेवक मदद कर रहा हो तो परिवार एवं सहायक मोड चुनें।',
    noLoginNotice: 'किसी खाते, लॉगिन या स्थायी पारिवारिक प्रोफ़ाइल की आवश्यकता नहीं है।',
    citizenMode: {
      label: 'नागरिक मोड',
      badge: 'स्वतंत्र उपयोग',
      description: 'बड़े अक्षर, स्पष्ट आवाज़ मार्गदर्शन और सीधी समीक्षा।',
    },
    helperMode: {
      label: 'परिवार एवं सहायक मोड',
      badge: 'सहायता के साथ प्रविष्टि',
      description:
        'सवाल बोलकर पढ़ें, सरल व्याख्या देखें, उत्तर दर्ज करें और अंतिम पुष्टि के लिए नागरिक को सौंपें।',
    },
    activeModeLabel: {
      citizen: 'नागरिक मोड · स्वतंत्र उपयोग',
      helper: 'परिवार एवं सहायक मोड · नागरिक की सहायता',
    },
    switchToHelperLabel: 'सहायक मोड में बदलें',
    switchToCitizenLabel: 'नागरिक मोड में बदलें',
    recordingAsLabel: {
      citizen: 'उत्तर अंकित होगा: नागरिक द्वारा दर्ज',
      helper: 'उत्तर अंकित होगा: सहायक द्वारा दर्ज',
    },
    enteredByBadge: {
      citizen: 'नागरिक द्वारा दर्ज',
      helper: 'सहायक द्वारा दर्ज',
    },
    explainQuestionLabel: 'सरल व्याख्या',
    hideExplanationLabel: 'व्याख्या छिपाएं',
    explanationHeading: 'सहायक और नागरिक के लिए सरल मार्गदर्शन',
    citizenSafety: {
      helperCannotConfirmTitle: 'अंतिम PDF से पहले नागरिक की पुष्टि आवश्यक है',
      helperCannotConfirmBody:
        'सहायक नागरिक की ओर से अंतिम आवेदन को स्वतः स्वीकृत नहीं कर सकता। कृपया डिवाइस नागरिक को दें ताकि वे सभी विवरण सुनकर और जांचकर स्वयं पुष्टि करें।',
      handoverToCitizenCta: 'अंतिम समीक्षा के लिए नागरिक को सौंपें',
      citizenReviewTitle: 'नागरिक की अंतिम पुष्टि',
      citizenReviewBody:
        'कृपया ऊपर दिए गए सभी उत्तर सुनें या पढ़ें। "सहायक द्वारा दर्ज" चिह्नित प्रविष्टियों को ध्यान से जांचें और आवश्यकता होने पर बदलें।',
      checkboxLabel:
        'मैं आवेदक / नागरिक हूँ। मैंने सभी विवरण जांच लिए हैं और आवेदन ड्राफ्ट तैयार करने की पुष्टि करता/करती हूँ।',
      readAllAloudLabel: 'उत्तर ज़ोर से सुनें',
      stopReadingAloudLabel: 'पढ़ना रोकें',
      summarySpeechPrefix: 'कृपया दर्ज किए गए अपने विवरण ध्यान से सुनें।',
      privacyNoProfileNote:
        'सहायक की जानकारी केवल इस सत्र की अस्थायी मेमोरी में रहती है और कहीं सहेजी नहीं जाती।',
      helperBlockedWarning:
        'अंतिम PDF बनाने से पहले नागरिक समीक्षा पूरी करें और ऊपर दिए पुष्टि बॉक्स पर निशान लगाएं।',
      reviewConfirmedNote:
        'इस ड्राफ्ट के लिए नागरिक समीक्षा और अंतिम पुष्टि पूरी हो चुकी है।',
    },
    fieldExplanations: {
      full_name:
        'आधार कार्ड या बैंक पासबुक में छपे अनुसार आवेदक का पूरा नाम पूछकर दर्ज करें।',
      father_or_husband_name:
        'आधिकारिक पहचान पत्र के अनुसार पिता, पति या अभिभावक का नाम दर्ज करें।',
      date_of_birth:
        'आधार या जन्म प्रमाण पत्र से जन्म तिथि जांचें और YYYY-MM-DD प्रारूप में दर्ज करें।',
      gender: 'आधिकारिक दस्तावेज़ के अनुसार महिला, पुरुष या अन्य चुनें।',
      village: 'आवेदक के वर्तमान गाँव, कस्बे या वार्ड का नाम दर्ज करें।',
      district: 'निवास प्रमाण के अनुसार जिले का नाम दर्ज करें।',
      bpl_or_destitute_status:
        'पूछें कि क्या नागरिक के पास बीपीएल राशन कार्ड या कम आय प्रमाण पत्र उपलब्ध है।',
      disability_percentage_band:
        'मेडिकल बोर्ड प्रमाण पत्र या UDID कार्ड पर लिखा दिव्यांगता प्रतिशत (40%+ या 80%+) चुनें।',
      udid_card_status:
        'वैकल्पिक: बताएं कि UDID कार्ड बना है या नहीं, या खाली छोड़ दें।',
      education_level: 'छात्र का वर्तमान कक्षा/डिग्री स्तर चुनें।',
      institution_name: 'स्कूल, कॉलेज या संस्थान का पूरा नाम दर्ज करें।',
      aadhaar_number:
        'नागरिक का 12 अंकों का आधार नंबर जांचकर दर्ज करें। यह स्थानीय रहता है और छिपाया जाता है।',
      mobile_number: '6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का मोबाइल नंबर दर्ज करें।',
      bank_account_number:
        'पासबुक देखकर शुरुआती शून्य सहित सही बैंक खाता संख्या दर्ज करें।',
    },
    defaultFieldExplanation:
      'प्रश्न को आराम से पढ़कर सुनाएं और दस्तावेज़ से मिलाकर सही उत्तर की पुष्टि करें।',
  },
};
