import type { SupportedLanguageCode } from '../types/language';

export interface PdfLocalization {
  draftBadge: string;
  languageMetaLabel: string;
  generatedDateMetaLabel: string;
  languageDisplayName: string;
  declarationHeading: string;
  declarationBody: string;
  signatureLabel: string;
  thumbImpressionLabel: string;
  dateFieldLabel: string;
  disclaimerHeading: string;
  disclaimerPoints: [string, string, string, string];
  privacyFooter: string;
  pageLabel: string;
  sensitiveMaskNote: string;
  sensitiveFullNote: string;
  documentChecklistHeading: string;
  sourceReferenceLabel: string;
  optionalBlankLabel: string;
}

export const PDF_LOCALIZATION: Record<SupportedLanguageCode, PdfLocalization> = {
  'en-IN': {
    draftBadge: 'Citizen Draft Copy',
    languageMetaLabel: 'Selected Language',
    generatedDateMetaLabel: 'Generated Date',
    languageDisplayName: 'English (en-IN)',
    declarationHeading: 'Applicant Declaration',
    declarationBody:
      'I confirm that the details listed above were spoken and reviewed by me for preparing this Old Age Pension application draft.',
    signatureLabel: 'Applicant Signature',
    thumbImpressionLabel: 'Left Thumb Impression',
    dateFieldLabel: 'Date',
    disclaimerHeading: 'Important Draft Disclaimer',
    disclaimerPoints: [
      'This is a draft prepared using SwarSathi.',
      'It is not an official government-issued form.',
      'It has not been submitted to any government department.',
      'Eligibility and information must be verified with the appropriate government authority.',
    ],
    privacyFooter:
      'SwarSathi Privacy Notice: Generated locally in your browser. No personal records are retained.',
    pageLabel: 'Page {page} of {total}',
    sensitiveMaskNote:
      'For your safety, Aadhaar, mobile, and bank account numbers are masked in this draft.',
    sensitiveFullNote:
      'Full Aadhaar, mobile, and bank account numbers were included at your explicit request.',
    documentChecklistHeading: 'Documents Required for Submission',
    sourceReferenceLabel: 'Official Reference',
    optionalBlankLabel: 'Not provided (Optional)',
  },
  'ta-IN': {
    draftBadge: 'குடிமகன் வரைவு நகல்',
    languageMetaLabel: 'தேர்ந்தெடுத்த மொழி',
    generatedDateMetaLabel: 'உருவாக்கப்பட்ட தேதி',
    languageDisplayName: 'தமிழ் (ta-IN)',
    declarationHeading: 'விண்ணப்பதாரர் உறுதிமொழி',
    declarationBody:
      'மேலே குறிப்பிடப்பட்டுள்ள விவரங்கள் என்னால் கூறப்பட்டு சரிபார்க்கப்பட்டவை என்பதை உறுதிப்படுத்துகிறேன்.',
    signatureLabel: 'விண்ணப்பதாரர் கையொப்பம்',
    thumbImpressionLabel: 'இடது கை பெருவிரல் ரேகை',
    dateFieldLabel: 'தேதி',
    disclaimerHeading: 'முக்கிய வரைவு அறிவிப்பு',
    disclaimerPoints: [
      'இது SwarSathi மூலம் தயாரிக்கப்பட்ட வரைவுப் படிவம் ஆகும்.',
      'இது அரசாங்கத்தால் வெளியிடப்பட்ட அதிகாரப்பூர்வ படிவம் அல்ல.',
      'இது எந்த அரசுத் துறைக்கும் சமர்ப்பிக்கப்படவில்லை.',
      'தகுதி மற்றும் தகவல்கள் உரிய அரசு அதிகாரியால் சரிபார்க்கப்பட வேண்டும்.',
    ],
    privacyFooter:
      'SwarSathi தனியுரிமை அறிவிப்பு: இது உங்கள் உலாவியில் மட்டுமே உருவாக்கப்பட்டது. தனிப்பட்ட தரவு சேமிக்கப்படாது.',
    pageLabel: 'பக்கம் {page} / {total}',
    sensitiveMaskNote:
      'உங்கள் பாதுகாப்பிற்காக ஆதார், கைபேசி மற்றும் வங்கி கணக்கு எண்கள் மறைக்கப்பட்டுள்ளன.',
    sensitiveFullNote:
      'உங்கள் வெளிப்படையான அனுமதியுடன் முழு ஆதார், கைபேசி மற்றும் வங்கி எண்கள் சேர்க்கப்பட்டுள்ளன.',
    documentChecklistHeading: 'சமர்ப்பிக்கத் தேவையான ஆவணங்கள்',
    sourceReferenceLabel: 'அதிகாரப்பூர்வ ஆதாரம்',
    optionalBlankLabel: 'வழங்கப்படவில்லை (விருப்பம்)',
  },
  'kn-IN': {
    draftBadge: 'ನಾಗರಿಕ ಕರಡು ಪ್ರತಿ',
    languageMetaLabel: 'ಆಯ್ಕೆ ಮಾಡಿದ ಭಾಷೆ',
    generatedDateMetaLabel: 'ತಯಾರಿಸಿದ ದಿನಾಂಕ',
    languageDisplayName: 'ಕನ್ನಡ (kn-IN)',
    declarationHeading: 'ಅರ್ಜಿದಾರರ ಘೋಷಣೆ',
    declarationBody:
      'ಮೇಲೆ ನೀಡಿರುವ ವಿವರಗಳನ್ನು ನನ್ನಿಂದ ಹೇಳಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ ಎಂದು ನಾನು ದೃಢೀಕರಿಸುತ್ತೇನೆ.',
    signatureLabel: 'ಅರ್ಜಿದಾರರ ಸಹಿ',
    thumbImpressionLabel: 'ಎಡಗೈ ಹೆಬ್ಬೆರಳಿನ ಗುರುತು',
    dateFieldLabel: 'ದಿನಾಂಕ',
    disclaimerHeading: 'ಪ್ರಮುಖ ಕರಡು ಸೂಚನೆ',
    disclaimerPoints: [
      'ಇದು SwarSathi ಬಳಸಿ ತಯಾರಿಸಲಾದ ಕರಡು ಅರ್ಜಿಯಾಗಿದೆ.',
      'ಇದು ಸರ್ಕಾರದಿಂದ ನೀಡಲಾದ ಅಧಿಕೃತ ಅರ್ಜಿ ನಮೂನೆ ಅಲ್ಲ.',
      'ಇದನ್ನು ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಗೆ ಸಲ್ಲಿಸಲಾಗಿಲ್ಲ.',
      'ಅರ್ಹತೆ ಮತ್ತು ಮಾಹಿತಿಯನ್ನು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಪ್ರಾಧಿಕಾರದಿಂದ ಪರಿಶೀಲಿಸಬೇಕು.',
    ],
    privacyFooter:
      'SwarSathi ಗೌಪ್ಯತೆ ಸೂಚನೆ: ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ತಯಾರಿಸಲಾಗಿದೆ. ವೈಯಕ್ತಿಕ ದಾಖಲೆಗಳನ್ನು ಉಳಿಸಲಾಗುವುದಿಲ್ಲ.',
    pageLabel: 'ಪುಟ {page} / {total}',
    sensitiveMaskNote:
      'ನಿಮ್ಮ ಸುರಕ್ಷತೆಗಾಗಿ ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆಗಳನ್ನು ಮರೆಮಾಡಲಾಗಿದೆ.',
    sensitiveFullNote:
      'ನಿಮ್ಮ ಸ್ಪಷ್ಟ ಒಪ್ಪಿಗೆಯೊಂದಿಗೆ ಪೂರ್ಣ ಆಧಾರ್, ಮೊಬೈಲ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಂಖ್ಯೆಗಳನ್ನು ಸೇರಿಸಲಾಗಿದೆ.',
    documentChecklistHeading: 'ಸಲ್ಲಿಸಲು ಬೇಕಾದ ದಾಖಲೆಗಳು',
    sourceReferenceLabel: 'ಅಧಿಕೃತ ಉಲ್ಲೇಖ',
    optionalBlankLabel: 'ಒದಗಿಸಲಾಗಿಲ್ಲ (ಐಚ್ಛಿಕ)',
  },
  'hi-IN': {
    draftBadge: 'नागरिक ड्राफ्ट प्रति',
    languageMetaLabel: 'चयनित भाषा',
    generatedDateMetaLabel: 'तैयार करने की तिथि',
    languageDisplayName: 'हिंदी (hi-IN)',
    declarationHeading: 'आवेदक की घोषणा',
    declarationBody:
      'मैं पुष्टि करता/करती हूँ कि ऊपर दिए गए विवरण मेरे द्वारा बोलकर दर्ज किए गए और जांचे गए हैं।',
    signatureLabel: 'आवेदक के हस्ताक्षर',
    thumbImpressionLabel: 'बाएं अंगूठे का निशान',
    dateFieldLabel: 'तिथि',
    disclaimerHeading: 'महत्वपूर्ण ड्राफ्ट सूचना',
    disclaimerPoints: [
      'यह SwarSathi की सहायता से तैयार किया गया एक ड्राफ्ट है।',
      'यह कोई आधिकारिक सरकारी फ़ॉर्म नहीं है।',
      'इसे किसी भी सरकारी विभाग में जमा नहीं किया गया है।',
      'पात्रता और जानकारी की पुष्टि संबंधित सरकारी अधिकारी से अवश्य कराएं।',
    ],
    privacyFooter:
      'SwarSathi गोपनीयता सूचना: यह आपके ब्राउज़र में स्थानीय रूप से तैयार किया गया है। कोई व्यक्तिगत डेटा सहेजा नहीं जाता।',
    pageLabel: 'पृष्ठ {page} / {total}',
    sensitiveMaskNote:
      'आपकी सुरक्षा के लिए आधार, मोबाइल और बैंक खाता संख्या को आंशिक रूप से छिपाया गया है।',
    sensitiveFullNote:
      'आपकी स्पष्ट सहमति से पूर्ण आधार, मोबाइल और बैंक खाता संख्या शामिल की गई है।',
    documentChecklistHeading: 'जमा करने हेतु आवश्यक दस्तावेज़',
    sourceReferenceLabel: 'आधिकारिक संदर्भ',
    optionalBlankLabel: 'दिया नहीं गया (वैकल्पिक)',
  },
};
