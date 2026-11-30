import type { SupportedLanguageCode } from '../types/language';
import type { ValidationErrorCode } from '../engine/validation';
import type { VoiceErrorCode } from '../types/voice';

export interface TranslationStrings {
  appName: string;
  tagline: string;
  selectLanguage: string;
  languageIntro: string;
  continueLabel: string;
  backLabel: string;
  stepOfLabel: string;
  systemStatusLabel: string;
  statusChecking: string;
  statusOnline: string;
  statusOffline: string;
  welcomeHeading: string;
  welcomeExplanation: string;
  selectedServiceLabel: string;
  pensionTitle: string;
  pensionSummary: string;
  startSpeakingLabel: string;
  reviewShortcutLabel: string;
  changeLanguageLabel: string;
  privacyNote: string;
  questionCounter: string;
  voiceIdleLabel: string;
  voiceSpeakingLabel: string;
  voiceListeningLabel: string;
  voiceThinkingLabel: string;
  voiceErrorLabel: string;
  micStateReady: string;
  micStateListening: string;
  micStateThinking: string;
  micStateSpeaking: string;
  micStateError: string;
  tapToSpeakLabel: string;
  stopListeningLabel: string;
  tapToInterruptAndSpeakLabel: string;
  micRetryLabel: string;
  replayLabel: string;
  stopSpeakingLabel: string;
  recognizedAnswerLabel: string;
  noAnswerYetLabel: string;
  typeAnswerFallbackLabel: string;
  yesLabel: string;
  noLabel: string;
  skipToReviewLabel: string;
  voicePrivacyNotice: string;
  fallbackLocaleNotice: string;
  confirmPromptHeading: string;
  retryUncertainMessage: string;
  retryRejectedMessage: string;
  retryNetworkFallbackMessage: string;
  typedFallbackMessage: string;
  reviewVoiceCommandHint: string;
  voiceErrors: Record<VoiceErrorCode, string>;
  validationErrors: Record<ValidationErrorCode, string>;
  reviewHeading: string;
  reviewSubheading: string;
  reviewBlockedHeading: string;
  reviewBlockedSubheading: string;
  showValueLabel: string;
  hideValueLabel: string;
  cancelApplicationLabel: string;
  notProvidedLabel: string;
  changeActionLabel: string;
  confirmApplicationLabel: string;
  completionHeading: string;
  completionSubheading: string;
  documentPreviewLabel: string;
  documentReferenceLabel: string;
  downloadPdfLabel: string;
  printLabel: string;
  pdfIncludeFullNumbersLabel: string;
  pdfFullNumbersWarning: string;
  pdfSuccessNotice: string;
  pdfFailureMessage: string;
  printShapingHint: string;
  startAnotherLabel: string;
  footerNote: string;
}

export const TRANSLATIONS: Record<SupportedLanguageCode, TranslationStrings> = {
  'en-IN': {
    appName: 'SwarSathi',
    tagline: 'Your Voice. Your Rights. Your Services.',
    selectLanguage: 'Choose your language.',
    languageIntro:
      'Select the language you are most comfortable speaking and listening in.',
    continueLabel: 'Continue',
    backLabel: 'Back',
    stepOfLabel: 'Step {current} of {total}',
    systemStatusLabel: 'Service Status',
    statusChecking: 'Checking...',
    statusOnline: 'Service Online',
    statusOffline: 'Offline Mode',
    welcomeHeading: 'Namaste. Let us fill your form together.',
    welcomeExplanation:
      'SwarSathi asks one clear question at a time in your voice. You only need to listen, speak, and confirm.',
    selectedServiceLabel: 'Selected Citizen Service',
    pensionTitle: 'Old Age Pension Application',
    pensionSummary: '9 simple details · Guided by voice',
    startSpeakingLabel: 'START SPEAKING',
    reviewShortcutLabel: 'Preview Form Fields',
    changeLanguageLabel: 'Change Language',
    privacyNote:
      'Your privacy is protected. SwarSathi never permanently stores your personal, Aadhaar, or bank details.',
    questionCounter: 'Question {current} of {total}',
    voiceIdleLabel: 'Ready when you are',
    voiceSpeakingLabel: 'Speaking question...',
    voiceListeningLabel: 'Listening to your answer...',
    voiceThinkingLabel: 'Checking your answer...',
    voiceErrorLabel: 'Voice needs attention',
    micStateReady: 'Ready',
    micStateListening: 'Listening',
    micStateThinking: 'Thinking',
    micStateSpeaking: 'Speaking',
    micStateError: 'Error',
    tapToSpeakLabel: 'Tap Microphone to Speak',
    stopListeningLabel: 'Tap to Finish Speaking',
    tapToInterruptAndSpeakLabel: 'Tap to Interrupt & Speak',
    micRetryLabel: 'Try Microphone Again',
    replayLabel: 'Replay Question',
    stopSpeakingLabel: 'Stop Speaking',
    recognizedAnswerLabel: 'Recognized Answer',
    noAnswerYetLabel: 'Your spoken answer will appear here.',
    typeAnswerFallbackLabel: 'Or enter answer manually',
    yesLabel: 'Yes',
    noLabel: 'No',
    skipToReviewLabel: 'Go to Review',
    voicePrivacyNotice:
      'Audio is never saved or stored by SwarSathi. Voice recognition depends on your browser’s built-in speech service and internet connection.',
    fallbackLocaleNotice:
      'SwarSathi switched voice recognition to {locale} because your browser did not support the primary voice locale.',
    confirmPromptHeading: 'Please confirm your answer',
    retryUncertainMessage:
      'Could not verify that answer clearly. Please speak again or enter it below.',
    retryRejectedMessage:
      'Answer cleared. Let us try this question again with clearer wording.',
    retryNetworkFallbackMessage:
      'Answer service is temporarily unreachable. Please type your answer below and press Yes.',
    typedFallbackMessage:
      'Voice recognition had trouble 3 times. You can safely type your answer below and press Yes.',
    reviewVoiceCommandHint:
      'You can also tap the microphone and say "Change my name".',
    voiceErrors: {
      'mic-denied':
        'Microphone access was denied. Please allow microphone permission in your browser settings or type your answer below.',
      'no-speech':
        'No speech was heard for 6 seconds. Please tap the microphone and speak clearly, or type your answer below.',
      network:
        'Browser speech recognition could not reach its speech service. Check your connection or type your answer below.',
      'recognition-unavailable':
        'Voice recognition is not supported in this browser. You can still type your answer below.',
      'voice-unavailable':
        'Voice playback for this language is not installed on this device. Please read the large question above.',
      'unexpected-end':
        'Voice listening stopped before an answer was captured. Please tap the microphone again.',
      'audio-capture':
        'No working microphone was detected on this device. Please check your microphone or type below.',
      unknown:
        'Could not capture voice input clearly. Please try again or type your answer below.',
    },
    validationErrors: {
      required: 'This detail is required. Please say or enter your answer.',
      'meaningless-text':
        'Please provide a clear and valid name or place using letters.',
      'invalid-date':
        'Please enter a valid calendar date in YYYY-MM-DD format.',
      underage:
        'Applicant must be at least 60 years old for the Old Age Pension.',
      'invalid-gender':
        'Please choose Female, Male, or Other.',
      'invalid-option':
        'Please choose one of the listed options.',
      'invalid-aadhaar':
        'Aadhaar number must be exactly 12 digits.',
      'invalid-mobile':
        'Mobile number must be 10 digits starting with 6, 7, 8, or 9.',
      'invalid-bank-account':
        'Bank account number must contain digits only within the allowed length.',
    },
    reviewHeading: 'Review Your Application',
    reviewSubheading:
      'Check each detail carefully. Choose Change on any line to update it.',
    reviewBlockedHeading: 'Some details need your attention before continuing',
    reviewBlockedSubheading:
      'Please fix the highlighted items below before confirming your application.',
    showValueLabel: 'Show',
    hideValueLabel: 'Hide',
    cancelApplicationLabel: 'Cancel & Clear',
    notProvidedLabel: 'Not provided yet',
    changeActionLabel: 'Change',
    confirmApplicationLabel: 'Confirm Application',
    completionHeading: 'Your Application Form Is Ready',
    completionSubheading:
      'Your details have been arranged into a clean pension application sheet. Download or print your copy below.',
    documentPreviewLabel: 'Official Application Preview',
    documentReferenceLabel: 'Citizen Draft Copy',
    downloadPdfLabel: 'Download PDF',
    printLabel: 'Print PDF',
    pdfIncludeFullNumbersLabel:
      'Include full Aadhaar, mobile, and bank account numbers in PDF',
    pdfFullNumbersWarning:
      'Warning: Anyone who opens or prints this PDF will see your complete Aadhaar, mobile, and bank account numbers. Keep the file strictly private.',
    pdfSuccessNotice:
      'Your draft PDF has been downloaded. Tap Start Another Application when finished to clear your details from memory.',
    pdfFailureMessage:
      'Could not generate the draft PDF. Your entered details have been kept safely—please try again or use Print PDF.',
    printShapingHint:
      'Tip: Use Print PDF ("Save as PDF") for crisp native Tamil, Kannada, and Hindi font shaping.',
    startAnotherLabel: 'Start Another Application',
    footerNote: 'SwarSathi Civic Voice Service · No personal data stored',
  },
  'ta-IN': {
    appName: 'SwarSathi',
    tagline: 'Your Voice. Your Rights. Your Services.',
    selectLanguage: 'உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
    languageIntro:
      'நீங்கள் சரளமாகப் பேசவும் கேட்கவும் விரும்பும் மொழியைத் தேர்வுசெய்யவும்.',
    continueLabel: 'தொடரவும்',
    backLabel: 'பின்செல்',
    stepOfLabel: 'படி {current} / {total}',
    systemStatusLabel: 'சேவை நிலை',
    statusChecking: 'சோதிக்கிறது...',
    statusOnline: 'சேவை இயங்குகிறது',
    statusOffline: 'ஆஃப்லைன் நிலை',
    welcomeHeading: 'வணக்கம். உங்கள் விண்ணப்பத்தை சேர்ந்து நிரப்புவோம்.',
    welcomeExplanation:
      'SwarSathi ஒரு நேரத்தில் ஒரு எளிய கேள்வியை கேட்கும். நீங்கள் கேட்டு, பேசி, உறுதிப்படுத்தினால் போதும்.',
    selectedServiceLabel: 'தேர்ந்தெடுக்கப்பட்ட அரசு சேவை',
    pensionTitle: 'முதியோர் ஓய்வூதிய விண்ணப்பம்',
    pensionSummary: '9 எளிய விவரங்கள் · குரல் வழிகாட்டுதல்',
    startSpeakingLabel: 'பேசத் தொடங்குங்கள்',
    reviewShortcutLabel: 'விவரங்களைப் பார்க்க',
    changeLanguageLabel: 'மொழியை மாற்ற',
    privacyNote:
      'உங்கள் தனியுரிமை பாதுகாக்கப்படுகிறது. ஆதார் மற்றும் வங்கி விவரங்கள் நிரந்தரமாக சேமிக்கப்படாது.',
    questionCounter: 'கேள்வி {current} / {total}',
    voiceIdleLabel: 'பேசத் தயாராக உள்ளது',
    voiceSpeakingLabel: 'கேள்வி வாசிக்கப்படுகிறது...',
    voiceListeningLabel: 'உங்கள் பதிலைக் கேட்கிறது...',
    voiceThinkingLabel: 'உங்கள் பதிலைச் சரிபார்க்கிறது...',
    voiceErrorLabel: 'குரல் சேவை எச்சரிக்கை',
    micStateReady: 'தயார்',
    micStateListening: 'கேட்கிறது',
    micStateThinking: 'சரிபார்க்கிறது',
    micStateSpeaking: 'பேசுகிறது',
    micStateError: 'பிழை',
    tapToSpeakLabel: 'பேச மைக்கைத் தட்டவும்',
    stopListeningLabel: 'பேசி முடித்ததும் தட்டவும்',
    tapToInterruptAndSpeakLabel: 'நிறுத்தி பேச தட்டவும்',
    micRetryLabel: 'மீண்டும் மைக்கை முயற்சிக்கவும்',
    replayLabel: 'மீண்டும் கேட்க',
    stopSpeakingLabel: 'பேசுவதை நிறுத்து',
    recognizedAnswerLabel: 'பதிவான பதில்',
    noAnswerYetLabel: 'நீங்கள் பேசிய பதில் இங்கே தோன்றும்.',
    typeAnswerFallbackLabel: 'அல்லது தட்டச்சு செய்யவும்',
    yesLabel: 'ஆம்',
    noLabel: 'இல்லை',
    skipToReviewLabel: 'சரிபார்ப்புக்குச் செல்',
    voicePrivacyNotice:
      'உங்கள் குரல் பதிவுகள் சேமிக்கப்படாது. குரல் அங்கீகாரம் உங்கள் உலாவியின் குரல் சேவை மற்றும் இணைய இணைப்பைப் பொறுத்தது.',
    fallbackLocaleNotice:
      'முதன்மை மொழிக்கு உலாவி ஆதரவு இல்லாததால் {locale} மொழிக்கு மாற்றப்பட்டது.',
    confirmPromptHeading: 'உங்கள் பதிலை உறுதிப்படுத்தவும்',
    retryUncertainMessage:
      'பதிலைத் தெளிவாக உறுதிப்படுத்த முடியவில்லை. மீண்டும் பேசவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
    retryRejectedMessage:
      'பதில் நீக்கப்பட்டது. இந்தக் கேள்வியை மீண்டும் ஒருமுறை கேட்கலாம்.',
    retryNetworkFallbackMessage:
      'பதில் பிரித்தெடுப்பு சேவை தற்போது கிடைக்கவில்லை. கீழே தட்டச்சு செய்து "ஆம்" அழுத்தவும்.',
    typedFallbackMessage:
      '3 முறை குரல் முயற்சி தோல்வியடைந்தது. கீழே தட்டச்சு செய்து "ஆம்" என்பதை அழுத்தவும்.',
    reviewVoiceCommandHint:
      'மைக்கைத் தட்டி "பெயரை மாற்றுங்கள்" என்றும் சொல்லலாம்.',
    voiceErrors: {
      'mic-denied':
        'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் அனுமதி அளிக்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      'no-speech':
        '6 வினாடிகளுக்கு பேச்சு கேட்கவில்லை. மைக்கைத் தட்டி தெளிவாகப் பேசவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      network:
        'உலாவியின் குரல் சேவையை அணுக முடியவில்லை. இணைய இணைப்பைச் சரிபார்க்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      'recognition-unavailable':
        'இந்த உலாவியில் குரல் அங்கீகாரம் இல்லை. கீழே தட்டச்சு செய்து தொடரலாம்.',
      'voice-unavailable':
        'இந்த சாதனத்தில் தமிழ் குரல் இல்லை. மேலே உள்ள பெரிய கேள்வியைப் படிக்கவும்.',
      'unexpected-end':
        'பதில் பதிவாகும் முன் குரல் கேட்டல் நின்றுவிட்டது. மீண்டும் மைக்கைத் தட்டவும்.',
      'audio-capture':
        'மைக்ரோஃபோன் கண்டறியப்படவில்லை. மைக்கைச் சரிபார்க்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
      unknown:
        'குரலைத் தெளிவாகப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும் அல்லது கீழே தட்டச்சு செய்யவும்.',
    },
    validationErrors: {
      required: 'இந்த விவரம் அவசியம். தயவுசெய்து பதிலைச் சொல்லவும் அல்லது தட்டச்சு செய்யவும்.',
      'meaningless-text':
        'எழுத்துக்களைப் பயன்படுத்தி சரியான பெயர் அல்லது ஊர் பெயரைக் கூறவும்.',
      'invalid-date':
        'சரியான பிறந்த தேதியை (YYYY-MM-DD) வழங்கவும்.',
      underage:
        'முதியோர் ஓய்வூதியத்திற்கு விண்ணப்பதாரருக்கு குறைந்தது 60 வயது இருக்க வேண்டும்.',
      'invalid-gender':
        'பெண், ஆண், அல்லது மற்றவை என்பதில் ஒன்றைத் தேர்ந்தெடுக்கவும்.',
      'invalid-option':
        'பட்டியலிடப்பட்ட விருப்பங்களில் ஒன்றைத் தேர்ந்தெடுக்கவும்.',
      'invalid-aadhaar':
        'ஆதார் எண் சரியாக 12 இலக்கங்களாக இருக்க வேண்டும்.',
      'invalid-mobile':
        'கைபேசி எண் 6, 7, 8, அல்லது 9 இல் தொடங்கும் 10 இலக்க எண்ணாக இருக்க வேண்டும்.',
      'invalid-bank-account':
        'வங்கி கணக்கு எண் அனுமதிக்கப்பட்ட நீளத்திற்குள் எண்களாக மட்டுமே இருக்க வேண்டும்.',
    },
    reviewHeading: 'உங்கள் விண்ணப்பத்தைச் சரிபார்க்கவும்',
    reviewSubheading:
      'ஒவ்வொரு விவரத்தையும் கவனமாகச் சரிபார்க்கவும். மாற்ற விரும்பினால் "மாற்று" என்பதைத் தட்டவும்.',
    reviewBlockedHeading: 'தொடர்வதற்கு முன் சில விவரங்களைச் சரிசெய்ய வேண்டும்',
    reviewBlockedSubheading:
      'உறுதிப்படுத்துவதற்கு முன் கீழே உள்ள விவரங்களைச் சரிசெய்யவும்.',
    showValueLabel: 'காட்டு',
    hideValueLabel: 'மறை',
    cancelApplicationLabel: 'ரத்து செய் & அழி',
    notProvidedLabel: 'இன்னும் வழங்கப்படவில்லை',
    changeActionLabel: 'மாற்று',
    confirmApplicationLabel: 'விண்ணப்பத்தை உறுதிப்படுத்து',
    completionHeading: 'உங்கள் விண்ணப்பப் படிவம் தயார்',
    completionSubheading:
      'உங்கள் விவரங்கள் சுத்தமான ஓய்வூதிய விண்ணப்பப் படிவமாகத் தயாரிக்கப்பட்டுள்ளன. கீழே பதிவிறக்கம் அல்லது அச்சிடலாம்.',
    documentPreviewLabel: 'விண்ணப்பப் படிவ முன்னோட்டம்',
    documentReferenceLabel: 'குடிமகன் வரைவு நகல்',
    downloadPdfLabel: 'PDF பதிவிறக்கு',
    printLabel: 'PDF அச்சிடு',
    pdfIncludeFullNumbersLabel:
      'PDF-இல் முழு ஆதார், கைபேசி மற்றும் வங்கி கணக்கு எண்களைச் சேர்க்கவும்',
    pdfFullNumbersWarning:
      'எச்சரிக்கை: இந்த PDF-ஐப் பார்ப்பவர்கள் உங்கள் முழு ஆதார், கைபேசி மற்றும் வங்கி கணக்கு எண்களைப் பார்க்க முடியும். கோப்பைப் பாதுகாப்பாக வைத்திருக்கவும்.',
    pdfSuccessNotice:
      'வரைவு PDF பதிவிறக்கப்பட்டது. முடிந்ததும் உங்கள் விவரங்களை நினைவகத்திலிருந்து அழிக்க "மற்றொரு விண்ணப்பத்தைத் தொடங்கு" என்பதைத் தட்டவும்.',
    pdfFailureMessage:
      'PDF உருவாக்க முடியவில்லை. உங்கள் விவரங்கள் பாதுகாப்பாக உள்ளன; மீண்டும் முயற்சிக்கவும்.',
    printShapingHint:
      'குறிப்பு: தெளிவான தமிழ் எழுத்து வடிவமைப்பிற்கு "PDF அச்சிடு" (Save as PDF) பயன்படுத்துங்கள்.',
    startAnotherLabel: 'மற்றொரு விண்ணப்பத்தைத் தொடங்கு',
    footerNote: 'SwarSathi குடிமக்கள் குரல் சேவை · தனிப்பட்ட தரவு சேமிக்கப்படாது',
  },
  'kn-IN': {
    appName: 'SwarSathi',
    tagline: 'Your Voice. Your Rights. Your Services.',
    selectLanguage: 'ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    languageIntro:
      'ನೀವು ಸುಲಭವಾಗಿ ಮಾತನಾಡುವ ಮತ್ತು ಕೇಳುವ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    continueLabel: 'ಮುಂದುವರಿಸಿ',
    backLabel: 'ಹಿಂದಕ್ಕೆ',
    stepOfLabel: 'ಹಂತ {current} / {total}',
    systemStatusLabel: 'ಸೇವೆಯ ಸ್ಥಿತಿ',
    statusChecking: 'ಪರಿಶೀಲಿಸುತ್ತಿದೆ...',
    statusOnline: 'ಸೇವೆ ಲಭ್ಯವಿದೆ',
    statusOffline: 'ಆಫ್‌ಲೈನ್ ಮೋಡ್',
    welcomeHeading: 'ನಮಸ್ಕಾರ. ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಒಟ್ಟಿಗೆ ಭರ್ತಿ ಮಾಡೋಣ.',
    welcomeExplanation:
      'SwarSathi ಒಂದೇ ಬಾರಿಗೆ ಒಂದು ಸರಳ ಪ್ರಶ್ನೆಯನ್ನು ಕೇಳುತ್ತದೆ. ನೀವು ಕೇಳಿ, ಮಾತನಾಡಿ, ದೃಢೀಕರಿಸಿದರೆ ಸಾಕು.',
    selectedServiceLabel: 'ಆಯ್ಕೆಯಾದ ಸರ್ಕಾರಿ ಸೇವೆ',
    pensionTitle: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಅರ್ಜಿ',
    pensionSummary: '9 ಸರಳ ವಿವರಗಳು · ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ',
    startSpeakingLabel: 'ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ',
    reviewShortcutLabel: 'ವಿವರಗಳನ್ನು ನೋಡಿ',
    changeLanguageLabel: 'ಭಾಷೆ ಬದಲಿಸಿ',
    privacyNote:
      'ನಿಮ್ಮ ಗೌಪ್ಯತೆ ಸುರಕ್ಷಿತವಾಗಿದೆ. ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಶಾಶ್ವತವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.',
    questionCounter: 'ಪ್ರಶ್ನೆ {current} / {total}',
    voiceIdleLabel: 'ಮಾತನಾಡಲು ಸಿದ್ಧವಾಗಿದೆ',
    voiceSpeakingLabel: 'ಪ್ರಶ್ನೆಯನ್ನು ಓದುತ್ತಿದೆ...',
    voiceListeningLabel: 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಕೇಳುತ್ತಿದೆ...',
    voiceThinkingLabel: 'ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿದೆ...',
    voiceErrorLabel: 'ಧ್ವನಿ ಸೇವೆಯ ಸೂಚನೆ',
    micStateReady: 'ಸಿದ್ಧ',
    micStateListening: 'ಕೇಳುತ್ತಿದೆ',
    micStateThinking: 'ಪರಿಶೀಲಿಸುತ್ತಿದೆ',
    micStateSpeaking: 'ಮಾತನಾಡುತ್ತಿದೆ',
    micStateError: 'ದೋಷ',
    tapToSpeakLabel: 'ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿರಿ',
    stopListeningLabel: 'ಮಾತನಾಡಿದ ನಂತರ ಒತ್ತಿರಿ',
    tapToInterruptAndSpeakLabel: 'ನಿಲ್ಲಿಸಿ ಮಾತನಾಡಲು ಒತ್ತಿರಿ',
    micRetryLabel: 'ಮತ್ತೆ ಮೈಕ್ ಪ್ರಯತ್ನಿಸಿ',
    replayLabel: 'ಮತ್ತೆ ಕೇಳಿ',
    stopSpeakingLabel: 'ಮಾತನಾಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    recognizedAnswerLabel: 'ಗುರುತಿಸಿದ ಉತ್ತರ',
    noAnswerYetLabel: 'ನೀವು ಹೇಳಿದ ಉತ್ತರ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
    typeAnswerFallbackLabel: 'ಅಥವಾ ಟೈಪ್ ಮಾಡಿ',
    yesLabel: 'ಹೌದು',
    noLabel: 'ಇಲ್ಲ',
    skipToReviewLabel: 'ಪರಿಶೀಲನೆಗೆ ಹೋಗಿ',
    voicePrivacyNotice:
      'ಆಡಿಯೋವನ್ನು ಎಂದಿಗೂ ಉಳಿಸಲಾಗುವುದಿಲ್ಲ. ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ ಧ್ವನಿ ಸೇವೆ ಮತ್ತು ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕವನ್ನು ಅವಲಂಬಿಸಿದೆ.',
    fallbackLocaleNotice:
      'ಪ್ರಾಥಮಿಕ ಭಾಷೆ ಲಭ್ಯವಿಲ್ಲದ ಕಾರಣ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯನ್ನು {locale} ಗೆ ಬದಲಾಯಿಸಲಾಗಿದೆ.',
    confirmPromptHeading: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಉತ್ತರವನ್ನು ದೃಢೀಕರಿಸಿ',
    retryUncertainMessage:
      'ಉತ್ತರವನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಪರಿಶೀಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಹೇಳಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    retryRejectedMessage:
      'ಉತ್ತರವನ್ನು ತೆರವುಗೊಳಿಸಲಾಗಿದೆ. ಈ ಪ್ರಶ್ನೆಯನ್ನು ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸೋಣ.',
    retryNetworkFallbackMessage:
      'ಉತ್ತರ ಸೇವೆ ತಾತ್ಕಾಲಿಕವಾಗಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ "ಹೌದು" ಒತ್ತಿರಿ.',
    typedFallbackMessage:
      'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ 3 ಬಾರಿ ವಿಫಲವಾಗಿದೆ. ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ "ಹೌದು" ಒತ್ತಿರಿ.',
    reviewVoiceCommandHint:
      'ನೀವು ಮೈಕ್ ಒತ್ತಿ "ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ" ಎಂದು ಕೂಡ ಹೇಳಬಹುದು.',
    voiceErrors: {
      'mic-denied':
        'ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      'no-speech':
        '6 ಸೆಕೆಂಡುಗಳವರೆಗೆ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್ ಒತ್ತಿ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      network:
        'ಬ್ರೌಸರ್ ಧ್ವನಿ ಸೇವೆಯನ್ನು ತಲುಪಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      'recognition-unavailable':
        'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ. ನೀವು ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಬಹುದು.',
      'voice-unavailable':
        'ಈ ಸಾಧನದಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ದೊಡ್ಡ ಪ್ರಶ್ನೆಯನ್ನು ಓದಿ.',
      'unexpected-end':
        'ಉತ್ತರ ಸಿಗುವ ಮೊದಲು ಧ್ವನಿ ಕೇಳುವುದು ನಿಂತಿತು. ದಯವಿಟ್ಟು ಮತ್ತೆ ಮೈಕ್ ಒತ್ತಿರಿ.',
      'audio-capture':
        'ಮೈಕ್ರೊಫೋನ್ ಪತ್ತೆಯಾಗಲಿಲ್ಲ. ಮೈಕ್ ಪರಿಶೀಲಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
      unknown:
        'ಧ್ವನಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಗ್ರಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    },
    validationErrors: {
      required: 'ಈ ವಿವರ ಅಗತ್ಯವಿದೆ. ದಯವಿಟ್ಟು ಉತ್ತರವನ್ನು ಹೇಳಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ.',
      'meaningless-text':
        'ದಯವಿಟ್ಟು ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿ ಸರಿಯಾದ ಹೆಸರು ಅಥವಾ ಸ್ಥಳವನ್ನು ನೀಡಿ.',
      'invalid-date':
        'ದಯವಿಟ್ಟು ಸರಿಯಾದ ಜನ್ಮ ದಿನಾಂಕವನ್ನು (YYYY-MM-DD) ನೀಡಿ.',
      underage:
        'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿಗೆ ಅರ್ಜಿದಾರರಿಗೆ ಕನಿಷ್ಠ 60 ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು.',
      'invalid-gender':
        'ಮಹಿಳೆ, ಪುರುಷ, ಅಥವಾ ಇತರೆ ಆಯ್ಕೆಗಳಲ್ಲಿ ಒಂದನ್ನು ನೀಡಿ.',
      'invalid-option':
        'ದಯವಿಟ್ಟು ಪಟ್ಟಿ ಮಾಡಿದ ಆಯ್ಕೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಆರಿಸಿ.',
      'invalid-aadhaar':
        'ಆಧಾರ್ ಸಂಖ್ಯೆ ಸರಿಯಾಗಿ 12 ಅಂಕಿಗಳನ್ನು ಹೊಂದಿರಬೇಕು.',
      'invalid-mobile':
        'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ 6, 7, 8, ಅಥವಾ 9 ರಿಂದ ಪ್ರಾರಂಭವಾಗುವ 10 ಅಂಕಿಗಳಾಗಿರಬೇಕು.',
      'invalid-bank-account':
        'ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ ಅನುಮತಿಸಲಾದ ಉದ್ದದೊಳಗೆ ಅಂಕಿಗಳನ್ನು ಮಾತ್ರ ಹೊಂದಿರಬೇಕು.',
    },
    reviewHeading: 'ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸಿ',
    reviewSubheading:
      'ಪ್ರತಿ ವಿವರವನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ಪರಿಶೀಲಿಸಿ. ಬದಲಾಯಿಸಲು "ಬದಲಿಸಿ" ಒತ್ತಿರಿ.',
    reviewBlockedHeading: 'ಮುಂದುವರಿಯುವ ಮೊದಲು ಕೆಲವು ವಿವರಗಳನ್ನು ಸರಿಪಡಿಸಬೇಕು',
    reviewBlockedSubheading:
      'ಅರ್ಜಿಯನ್ನು ದೃಢೀಕರಿಸುವ ಮೊದಲು ಕೆಳಗಿನ ಅಂಶಗಳನ್ನು ಸರಿಪಡಿಸಿ.',
    showValueLabel: 'ತೋರಿಸು',
    hideValueLabel: 'ಮರೆಮಾಡು',
    cancelApplicationLabel: 'ರದ್ದುಮಾಡಿ & ಅಳಿಸಿ',
    notProvidedLabel: 'ಇನ್ನೂ ನೀಡಿಲ್ಲ',
    changeActionLabel: 'ಬದಲಿಸಿ',
    confirmApplicationLabel: 'ಅರ್ಜಿಯನ್ನು ದೃಢೀಕರಿಸಿ',
    completionHeading: 'ನಿಮ್ಮ ಅರ್ಜಿ ನಮೂನೆ ಸಿದ್ಧವಾಗಿದೆ',
    completionSubheading:
      'ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಸ್ಪಷ್ಟವಾದ ಪಿಂಚಣಿ ಅರ್ಜಿ ಹಾಳೆಯಾಗಿ ಸಿದ್ಧಪಡಿಸಲಾಗಿದೆ. ಕೆಳಗೆ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಪ್ರಿಂಟ್ ತೆಗೆಯಿರಿ.',
    documentPreviewLabel: 'ಅರ್ಜಿ ಪತ್ರದ ಮುನ್ನೋಟ',
    documentReferenceLabel: 'ನಾಗರಿಕ ಕರಡು ಪ್ರತಿ',
    downloadPdfLabel: 'PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    printLabel: 'PDF ಪ್ರಿಂಟ್ ಮಾಡಿ',
    pdfIncludeFullNumbersLabel:
      'PDF ನಲ್ಲಿ ಪೂರ್ಣ ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ಸೇರಿಸಿ',
    pdfFullNumbersWarning:
      'ಎಚ್ಚರಿಕೆ: ಈ PDF ಅನ್ನು ತೆರೆಯುವ ಯಾರಾದರೂ ನಿಮ್ಮ ಪೂರ್ಣ ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ನೋಡಬಹುದು. ಫೈಲ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿಡಿ.',
    pdfSuccessNotice:
      'ನಿಮ್ಮ ಕರಡು PDF ಡೌನ್‌ಲೋಡ್ ಆಗಿದೆ. ಮುಗಿದ ನಂತರ ನಿಮ್ಮ ವಿವರಗಳನ್ನು ಅಳಿಸಲು "ಮತ್ತೊಂದು ಅರ್ಜಿಯನ್ನು ಪ್ರಾರಂಭಿಸಿ" ಒತ್ತಿರಿ.',
    pdfFailureMessage:
      'PDF ತಯಾರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ವಿವರಗಳು ಸುರಕ್ಷಿತವಾಗಿವೆ; ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    printShapingHint:
      'ಸಲಹೆ: ಸ್ಪಷ್ಟ ಕನ್ನಡ ಅಕ್ಷರ ಜೋಡಣೆಗಾಗಿ "PDF ಪ್ರಿಂಟ್ ಮಾಡಿ" (Save as PDF) ಬಳಸಿ.',
    startAnotherLabel: 'ಮತ್ತೊಂದು ಅರ್ಜಿಯನ್ನು ಪ್ರಾರಂಭಿಸಿ',
    footerNote: 'SwarSathi ನಾಗರಿಕ ಧ್ವನಿ ಸೇವೆ · ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ',
  },
  'hi-IN': {
    appName: 'SwarSathi',
    tagline: 'Your Voice. Your Rights. Your Services.',
    selectLanguage: 'अपनी भाषा चुनें',
    languageIntro:
      'वह भाषा चुनें जिसमें बोलना और समझना आपके लिए सबसे आसान हो।',
    continueLabel: 'आगे बढ़ें',
    backLabel: 'पीछे',
    stepOfLabel: 'चरण {current} / {total}',
    systemStatusLabel: 'सेवा स्थिति',
    statusChecking: 'जांच हो रही है...',
    statusOnline: 'सेवा ऑनलाइन है',
    statusOffline: 'ऑफ़लाइन मोड',
    welcomeHeading: 'नमस्ते। आइए मिलकर आपका आवेदन भरें।',
    welcomeExplanation:
      'SwarSathi एक बार में एक सरल सवाल पूछेगा। आपको बस सुनना है, बोलना है और पुष्टि करनी है।',
    selectedServiceLabel: 'चयनित नागरिक सेवा',
    pensionTitle: 'वृद्धावस्था पेंशन आवेदन',
    pensionSummary: '9 सरल जानकारी · आवाज़ द्वारा मार्गदर्शन',
    startSpeakingLabel: 'बोलना शुरू करें',
    reviewShortcutLabel: 'विवरण देखें',
    changeLanguageLabel: 'भाषा बदलें',
    privacyNote:
      'आपकी गोपनीयता सुरक्षित है। आधार या बैंक विवरण कभी भी स्थायी रूप से सहेजे नहीं जाते हैं।',
    questionCounter: 'सवाल {current} / {total}',
    voiceIdleLabel: 'सुनने के लिए तैयार',
    voiceSpeakingLabel: 'सवाल बोला जा रहा है...',
    voiceListeningLabel: 'आपका जवाब सुना जा रहा है...',
    voiceThinkingLabel: 'आपका जवाब जांचा जा रहा है...',
    voiceErrorLabel: 'आवाज़ सहायता सूचना',
    micStateReady: 'तैयार',
    micStateListening: 'सुन रहा है',
    micStateThinking: 'जांच रहा है',
    micStateSpeaking: 'बोल रहा है',
    micStateError: 'त्रुटि',
    tapToSpeakLabel: 'बोलने के लिए माइक दबाएं',
    stopListeningLabel: 'बोलने के बाद दबाएं',
    tapToInterruptAndSpeakLabel: 'रोककर बोलने के लिए दबाएं',
    micRetryLabel: 'माइक फिर से आज़माएं',
    replayLabel: 'सवाल फिर से सुनें',
    stopSpeakingLabel: 'बोलना बंद करें',
    recognizedAnswerLabel: 'समझा गया जवाब',
    noAnswerYetLabel: 'आपका बोला गया जवाब यहाँ दिखाई देगा।',
    typeAnswerFallbackLabel: 'या टाइप करके लिखें',
    yesLabel: 'हाँ',
    noLabel: 'नहीं',
    skipToReviewLabel: 'समीक्षा पर जाएं',
    voicePrivacyNotice:
      'कोई ऑडियो रिकॉर्डिंग सहेजी नहीं जाती है। आवाज़ पहचान आपके ब्राउज़र की स्पीच सेवा और इंटरनेट पर निर्भर करती है।',
    fallbackLocaleNotice:
      'प्राथमिक भाषा उपलब्ध न होने के कारण आवाज़ पहचान को {locale} पर बदला गया है।',
    confirmPromptHeading: 'कृपया अपने जवाब की पुष्टि करें',
    retryUncertainMessage:
      'जवाब स्पष्ट रूप से सत्यापित नहीं हो सका। कृपया फिर से बोलें या नीचे टाइप करें।',
    retryRejectedMessage:
      'जवाब हटा दिया गया है। आइए यह सवाल फिर से पूछते हैं।',
    retryNetworkFallbackMessage:
      'जवाब सेवा अभी उपलब्ध नहीं है। कृपया नीचे टाइप करके "हाँ" दबाएं।',
    typedFallbackMessage:
      '3 बार आवाज़ से प्रयास सफल नहीं हुआ। आप नीचे टाइप करके "हाँ" दबा सकते हैं।',
    reviewVoiceCommandHint:
      'आप माइक दबाकर "नाम बदलें" भी बोल सकते हैं।',
    voiceErrors: {
      'mic-denied':
        'माइक्रोफ़ोन की अनुमति नहीं मिली। कृपया ब्राउज़र सेटिंग में अनुमति दें या नीचे टाइप करें।',
      'no-speech':
        '6 सेकंड तक कोई आवाज़ सुनाई नहीं दी। कृपया माइक दबाकर स्पष्ट बोलें या नीचे टाइप करें।',
      network:
        'ब्राउज़र की स्पीच सेवा से संपर्क नहीं हो सका। इंटरनेट जांचें या नीचे टाइप करें।',
      'recognition-unavailable':
        'इस ब्राउज़र में आवाज़ पहचान उपलब्ध नहीं है। आप नीचे टाइप कर सकते हैं।',
      'voice-unavailable':
        'इस डिवाइस पर हिंदी आवाज़ उपलब्ध नहीं है। कृपया ऊपर लिखा बड़ा सवाल पढ़ें।',
      'unexpected-end':
        'जवाब मिलने से पहले सुनना बंद हो गया। कृपया माइक फिर से दबाएं।',
      'audio-capture':
        'माइक्रोफ़ोन नहीं मिला। कृपया माइक जांचें या नीचे टाइप करें।',
      unknown:
        'आवाज़ स्पष्ट रूप से नहीं समझी जा सकी। फिर से प्रयास करें या नीचे टाइप करें।',
    },
    validationErrors: {
      required: 'यह जानकारी ज़रूरी है। कृपया अपना जवाब बोलें या टाइप करें।',
      'meaningless-text':
        'कृपया अक्षरों में सही नाम या स्थान बताएं।',
      'invalid-date':
        'कृपया सही जन्म तिथि (YYYY-MM-DD) दर्ज करें।',
      underage:
        'वृद्धावस्था पेंशन के लिए आवेदक की उम्र कम से कम 60 वर्ष होनी चाहिए।',
      'invalid-gender':
        'कृपया महिला, पुरुष, या अन्य में से एक चुनें।',
      'invalid-option':
        'कृपया दिए गए विकल्पों में से एक चुनें।',
      'invalid-aadhaar':
        'आधार संख्या ठीक 12 अंकों की होनी चाहिए।',
      'invalid-mobile':
        'मोबाइल नंबर 6, 7, 8, या 9 से शुरू होने वाले 10 अंकों का होना चाहिए।',
      'invalid-bank-account':
        'बैंक खाता संख्या में केवल मान्य लंबाई के अंक होने चाहिए।',
    },
    reviewHeading: 'अपने आवेदन की समीक्षा करें',
    reviewSubheading:
      'हर जानकारी को ध्यान से जांचें। किसी भी जानकारी को बदलने के लिए "बदलें" दबाएं।',
    reviewBlockedHeading: 'आगे बढ़ने से पहले कुछ जानकारी सुधारना ज़रूरी है',
    reviewBlockedSubheading:
      'आवेदन की पुष्टि करने से पहले कृपया नीचे दी गई जानकारी सही करें।',
    showValueLabel: 'दिखाएं',
    hideValueLabel: 'छिपाएं',
    cancelApplicationLabel: 'रद्द करें और मिटाएं',
    notProvidedLabel: 'अभी दर्ज नहीं',
    changeActionLabel: 'बदलें',
    confirmApplicationLabel: 'आवेदन की पुष्टि करें',
    completionHeading: 'आपका आवेदन पत्र तैयार है',
    completionSubheading:
      'आपकी जानकारी को एक स्पष्ट पेंशन आवेदन पत्र के रूप में तैयार कर दिया गया है। नीचे से PDF डाउनलोड करें या प्रिंट करें।',
    documentPreviewLabel: 'आवेदन पत्र पूर्वावलोकन',
    documentReferenceLabel: 'नागरिक ड्राफ्ट प्रति',
    downloadPdfLabel: 'PDF डाउनलोड करें',
    printLabel: 'PDF प्रिंट करें',
    pdfIncludeFullNumbersLabel:
      'PDF में पूरा आधार, मोबाइल और बैंक खाता नंबर शामिल करें',
    pdfFullNumbersWarning:
      'चेतावनी: इस PDF को खोलने वाला कोई भी व्यक्ति आपका पूरा आधार, मोबाइल और बैंक खाता नंबर देख सकेगा। कृपया फ़ाइल को सुरक्षित रखें।',
    pdfSuccessNotice:
      'आपका ड्राफ्ट PDF डाउनलोड हो गया है। समाप्त करने के बाद अपनी जानकारी मेमोरी से मिटाने के लिए "नया आवेदन शुरू करें" दबाएं।',
    pdfFailureMessage:
      'PDF तैयार नहीं हो सका। आपकी जानकारी सुरक्षित है; कृपया फिर से प्रयास करें या प्रिंट करें।',
    printShapingHint:
      'सुझाव: स्पष्ट देवनागरी अक्षर रूप के लिए "PDF प्रिंट करें" (Save as PDF) का उपयोग करें।',
    startAnotherLabel: 'नया आवेदन शुरू करें',
    footerNote: 'SwarSathi नागरिक आवाज़ सेवा · कोई व्यक्तिगत डेटा सहेजा नहीं जाता',
  },
};
