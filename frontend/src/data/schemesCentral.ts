import type { SchemeRecord } from '../types/scheme';

export const CENTRAL_SCHEMES: SchemeRecord[] = [
  {
    id: 'central-ignoaps',
    slug: 'indira-gandhi-national-old-age-pension-scheme',
    category: 'old_age_pension',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['senior_citizens', 'families_and_low_income'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      minAge: 60,
      requiresBplOrLowIncome: true,
      localVerificationChecks: ['bpl_ration_status'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/ignoaps',
      applicationUrl: 'https://web.umang.gov.in/landing/scheme/detail/ignoaps.html',
      sourceAuthority: 'Ministry of Rural Development (myScheme / NSAP)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Indira Gandhi National Old Age Pension Scheme (IGNOAPS)',
        shortTitle: 'National Old Age Pension (IGNOAPS)',
        department: 'Ministry of Rural Development, Government of India',
        coverageLabel: 'All India (Central NSAP Scheme)',
        beneficiaryLabel: 'Senior Citizens (60+ Years, BPL)',
        summary:
          'Monthly financial pension for destitute senior citizens aged 60 years and above belonging to Below Poverty Line (BPL) households across India.',
        simpleEligibilityExplanation:
          'You may qualify if you are 60 years or older, live in a Below Poverty Line (BPL) household, and do not have regular personal income.',
        eligibilityRules: [
          'Applicant must be an Indian citizen aged 60 years or older.',
          'Must belong to a household listed Below Poverty Line (BPL) under central/state guidelines.',
          'Must have little or no regular means of subsistence from personal income or family support.',
        ],
        benefits: [
          'Central share of ₹200 per month for beneficiaries aged 60 to 79 years.',
          'Central share of ₹500 per month for beneficiaries aged 80 years and above.',
          'State or UT governments may add state top-up contributions depending on local rules.',
        ],
        requiredDocuments: [
          'Proof of age (Birth certificate, school record, Voter ID, or Aadhaar)',
          'Below Poverty Line (BPL) card or approved income proof',
          'Identity and residence proof',
          'Bank or Post Office passbook details for Direct Benefit Transfer',
          'Passport-size photographs',
        ],
        applicationProcess: [
          'Prepare your draft details using SwarSathi voice assistance or gather required documents.',
          'Apply online via your State e-District/CSC portal or UMANG, or offline through the Gram Panchayat / Block Development Office / Urban Local Body.',
          'Local social welfare or revenue officers verify eligibility before pension sanction.',
        ],
        keywords: ['old age pension', 'ignoaps', 'nsap', 'senior citizen', 'elderly', 'bpl'],
      },
      'ta-IN': {
        name: 'இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியத் திட்டம் (IGNOAPS)',
        shortTitle: 'தேசிய முதியோர் ஓய்வூதியம்',
        department: 'ஊரக வளர்ச்சி அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும் (மத்திய NSAP திட்டம்)',
        beneficiaryLabel: 'மூத்த குடிமக்கள் (60+ வயது, BPL)',
        summary:
          'வறுமைக் கோட்டுக்குக் கீழ் உள்ள குடும்பங்களைச் சேர்ந்த 60 வயது மற்றும் அதற்கு மேற்பட்ட ஆதரவற்ற மூத்த குடிமக்களுக்கு மாதாந்திர நிதியுதவி.',
        simpleEligibilityExplanation:
          'உங்களுக்கு 60 வயது அல்லது அதற்கு மேல் இருந்து, BPL குடும்ப அட்டை மற்றும் நிலையான வருமானம் இல்லையெனில் இத்திட்டத்திற்கு விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          'விண்ணப்பதாரர் 60 வயது அல்லது அதற்கு மேற்பட்ட இந்தியக் குடிமகனாக இருக்க வேண்டும்.',
          'வறுமைக் கோட்டுக்குக் கீழ் (BPL) உள்ள குடும்பத்தைச் சேர்ந்தவராக இருக்க வேண்டும்.',
          'சுய வருமானமோ குடும்ப ஆதரவோ இல்லாத நிலையாக இருக்க வேண்டும்.',
        ],
        benefits: [
          '60 முதல் 79 வயது வரை மத்திய அரசு பங்கு மாதம் ₹200.',
          '80 வயது மற்றும் அதற்கு மேல் மத்திய அரசு பங்கு மாதம் ₹500.',
          'மாநில அரசுகள் கூடுதல் தொகை சேர்த்து வழங்கலாம்.',
        ],
        requiredDocuments: [
          'வயது சான்று (வாக்காளர் அடையாள அட்டை, பிறப்புச் சான்று அல்லது ஆதார்)',
          'BPL அட்டை அல்லது வருமானச் சான்று',
          'குடியிருப்பு மற்றும் அடையாளச் சான்று',
          'வங்கி அல்லது அஞ்சலகக் கணக்குப் புத்தகம்',
          'பாஸ்போர்ட் அளவு புகைப்படம்',
        ],
        applicationProcess: [
          'SwarSathi குரல் உதவியுடன் விவரங்களைத் தயாரித்து நகல் எடுக்கவும்.',
          'பொது சேவை மையம் (CSC), மாநில போர்டல் அல்லது கிராம பஞ்சாயத்து / வட்டார அலுவலகம் மூலம் விண்ணப்பிக்கவும்.',
          'அதிகாரிகள் சரிபார்த்த பிறகு ஓய்வூதியம் வழங்கப்படும்.',
        ],
        keywords: ['முதியோர் ஓய்வூதியம்', 'ignoaps', 'nsap', 'old age', 'senior citizen'],
      },
      'kn-IN': {
        name: 'ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNOAPS)',
        shortTitle: 'ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ',
        department: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ (ಕೇಂದ್ರ NSAP ಯೋಜನೆ)',
        beneficiaryLabel: 'ಹಿರಿಯ ನಾಗರಿಕರು (60+ ವರ್ಷ, BPL)',
        summary:
          'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ (BPL) ಕುಟುಂಬಗಳ 60 ವರ್ಷ ಮತ್ತು ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೆರವು.',
        simpleEligibilityExplanation:
          'ನಿಮಗೆ 60 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ವಯಸ್ಸಾಗಿದ್ದು, BPL ಕುಟುಂಬದವರಾಗಿದ್ದರೆ ಮತ್ತು ನಿಯಮಿತ ಆದಾಯವಿಲ್ಲದಿದ್ದರೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          'ಅರ್ಜಿದಾರರು 60 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ಭಾರತೀಯ ನಾಗರಿಕರಾಗಿರಬೇಕು.',
          'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿನ (BPL) ಕುಟುಂಬಕ್ಕೆ ಸೇರಿರಬೇಕು.',
          'ಸ್ವಂತ ಆದಾಯ ಅಥವಾ ಕುಟುಂಬದ ಆರ್ಥಿಕ ಬೆಂಬಲವಿಲ್ಲದ ಸ್ಥಿತಿಯಲ್ಲಿರಬೇಕು.',
        ],
        benefits: [
          '60 ರಿಂದ 79 ವರ್ಷದವರಿಗೆ ಕೇಂದ್ರದ ಪಾಲು ತಿಂಗಳಿಗೆ ₹200.',
          '80 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟವರಿಗೆ ಕೇಂದ್ರದ ಪಾಲು ತಿಂಗಳಿಗೆ ₹500.',
          'ರಾಜ್ಯ ಸರ್ಕಾರಗಳು ತಮ್ಮ ಪಾಲಿನ ಹೆಚ್ಚುವರಿ ಮೊತ್ತವನ್ನು ಸೇರಿಸಬಹುದು.',
        ],
        requiredDocuments: [
          'ವಯಸ್ಸಿನ ದಾಖಲೆ (ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ, ಜನನ ಪ್ರಮಾಣಪತ್ರ ಅಥವಾ ಆಧಾರ್)',
          'BPL ಕಾರ್ಡ್ ಅಥವಾ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
          'ಗುರುತು ಮತ್ತು ವಿಳಾಸ ಪುರಾವೆ',
          'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಪಾಸ್‌ಬುಕ್ ವಿವರಗಳು',
          'ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಭಾವಚಿತ್ರ',
        ],
        applicationProcess: [
          'SwarSathi ಧ್ವನಿ ಸಹಾಯದಿಂದ ಅರ್ಜಿ ಕರಡನ್ನು ಸಿದ್ಧಪಡಿಸಿ.',
          'CSC / ರಾಜ್ಯ ಪೋರ್ಟಲ್ ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ / ತಾಲ್ಲೂಕು ಕಚೇರಿ ಮೂಲಕ ಸಲ್ಲಿಸಿ.',
          'ಸ್ಥಳೀಯ ಅಧಿಕಾರಿಗಳ ಪರಿಶೀಲನೆಯ ನಂತರ ಪಿಂಚಣಿ ಮಂಜೂರಾಗುತ್ತದೆ.',
        ],
        keywords: ['ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ', 'ignoaps', 'nsap', 'old age', 'senior citizen'],
      },
      'hi-IN': {
        name: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना (IGNOAPS)',
        shortTitle: 'राष्ट्रीय वृद्धावस्था पेंशन',
        department: 'ग्रामीण विकास मंत्रालय, भारत सरकार',
        coverageLabel: 'संपूर्ण भारत (केंद्रीय NSAP योजना)',
        beneficiaryLabel: 'वरिष्ठ नागरिक (60+ वर्ष, BPL)',
        summary:
          'गरीबी रेखा से नीचे (BPL) जीवन यापन करने वाले 60 वर्ष और उससे अधिक आयु के निराश्रित वरिष्ठ नागरिकों के लिए मासिक पेंशन सहायता।',
        simpleEligibilityExplanation:
          'यदि आपकी उम्र 60 वर्ष या उससे अधिक है, आप BPL परिवार से हैं और नियमित आय नहीं है, तो आप आवेदन कर सकते हैं।',
        eligibilityRules: [
          'आवेदक की आयु 60 वर्ष या उससे अधिक होनी चाहिए।',
          'परिवार गरीबी रेखा से नीचे (BPL) श्रेणी में सूचीबद्ध होना चाहिए।',
          'नियमित व्यक्तिगत आय या पर्याप्त पारिवारिक सहायता न हो।',
        ],
        benefits: [
          '60 से 79 वर्ष आयु वर्ग के लिए केंद्र सरकार का हिस्सा ₹200 प्रति माह।',
          '80 वर्ष और अधिक आयु के लिए केंद्र सरकार का हिस्सा ₹500 प्रति माह।',
          'संबंधित राज्य सरकारें अतिरिक्त राज्य अंश जोड़ सकती हैं।',
        ],
        requiredDocuments: [
          'आयु प्रमाण (मतदाता पहचान पत्र, जन्म प्रमाण पत्र या आधार)',
          'BPL कार्ड या अधिकृत आय प्रमाण पत्र',
          'पहचान और निवास प्रमाण',
          'डीबीटी के लिए बैंक या डाकघर पासबुक विवरण',
          'पासपोर्ट आकार की फोटो',
        ],
        applicationProcess: [
          'SwarSathi की आवाज़ सहायता से आवेदन प्रारूप तैयार करें।',
          'CSC / राज्य ई-डिस्ट्रिक्ट पोर्टल या ग्राम पंचायत / ब्लॉक कार्यालय के माध्यम से जमा करें।',
          'स्थानीय अधिकारी सत्यापन के बाद पेंशन स्वीकृत करते हैं।',
        ],
        keywords: ['वृद्धावस्था पेंशन', 'ignoaps', 'nsap', 'old age pension', 'senior citizen'],
      },
    },
  },
  {
    id: 'central-ignwps',
    slug: 'indira-gandhi-national-widow-pension-scheme',
    category: 'widow_pension',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['widows', 'women_and_mothers', 'families_and_low_income'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      minAge: 40,
      requiredGender: 'female',
      requiresBplOrLowIncome: true,
      requiredTraits: ['widow'],
      localVerificationChecks: ['bpl_ration_status'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/ignwps',
      applicationUrl: 'https://web.umang.gov.in/landing/scheme/detail/ignwps.html',
      sourceAuthority: 'Ministry of Rural Development (myScheme / NSAP)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Indira Gandhi National Widow Pension Scheme (IGNWPS)',
        shortTitle: 'National Widow Pension (IGNWPS)',
        department: 'Ministry of Rural Development, Government of India',
        coverageLabel: 'All India (Central NSAP Scheme)',
        beneficiaryLabel: 'Widows Aged 40+ Years (BPL)',
        summary:
          'Social security pension providing monthly financial assistance to widows from Below Poverty Line (BPL) households.',
        simpleEligibilityExplanation:
          'This central scheme supports widows aged 40 years or older from Below Poverty Line (BPL) families. Pension stops upon remarriage.',
        eligibilityRules: [
          'Applicant must be a widow aged 40 years or older (official myScheme central window covers 40–79 years, with 80+ scale beyond).',
          'Must belong to a household living Below Poverty Line (BPL).',
          'Pension discontinues if the beneficiary remarries or rises above BPL norms.',
        ],
        benefits: [
          'Central assistance of ₹300 per month for beneficiaries aged 40 to 79 years.',
          '₹500 per month for beneficiaries aged 80 years and above (states may add top-up).',
        ],
        requiredDocuments: [
          'Husband’s Death Certificate',
          'BPL card or approved household poverty proof',
          'Age proof and Identity proof',
          'Bank or Post Office passbook',
          'Passport-size photograph',
        ],
        applicationProcess: [
          'Apply via the UMANG/NSAP portal, local CSC, or offline through the Gram Panchayat / Urban Local Body / Social Welfare Office.',
          'Submit husband’s death certificate and BPL proof for verification.',
        ],
        keywords: ['widow pension', 'ignwps', 'nsap', 'bpl widow', 'destitute widow'],
      },
      'ta-IN': {
        name: 'இந்திரா காந்தி தேசிய விதவை ஓய்வூதியத் திட்டம் (IGNWPS)',
        shortTitle: 'தேசிய விதவை ஓய்வூதியம்',
        department: 'ஊரக வளர்ச்சி அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும் (மத்திய NSAP திட்டம்)',
        beneficiaryLabel: 'விதவைப் பெண்கள் (40+ வயது, BPL)',
        summary:
          'வறுமைக் கோட்டுக்குக் கீழ் உள்ள குடும்பங்களைச் சேர்ந்த விதவைப் பெண்களுக்கு மாதாந்திர நிதியுதவி வழங்கும் மத்திய சமூகப் பாதுகாப்புத் திட்டம்.',
        simpleEligibilityExplanation:
          'BPL குடும்பத்தைச் சேர்ந்த 40 வயதுக்கு மேற்பட்ட கைம்பெண்களுக்கு மாத ஓய்வூதியம் வழங்கப்படுகிறது. மறுமணம் செய்தால் ஓய்வூதியம் நிறுத்தப்படும்.',
        eligibilityRules: [
          'விண்ணப்பதாரர் 40 வயது அல்லது அதற்கு மேற்பட்ட கைம்பெண்ணாக இருக்க வேண்டும்.',
          'வறுமைக் கோட்டுக்குக் கீழ் (BPL) உள்ள குடும்பத்தைச் சேர்ந்தவராக இருக்க வேண்டும்.',
          'மறுமணம் செய்தால் ஓய்வூதியம் நிறுத்தப்படும்.',
        ],
        benefits: [
          '40 முதல் 79 வயது வரை மத்திய அரசு உதவி மாதம் ₹300.',
          '80 வயது மற்றும் அதற்கு மேல் மாதம் ₹500 (மாநிலத் தொகை கூடுதலாக இருக்கலாம்).',
        ],
        requiredDocuments: [
          'கணவரின் இறப்புச் சான்றிதழ்',
          'BPL அட்டை அல்லது சான்று',
          'வயது மற்றும் அடையாளச் சான்று',
          'வங்கி அல்லது அஞ்சலகக் கணக்குப் புத்தகம்',
        ],
        applicationProcess: [
          'UMANG / CSC மையம் அல்லது உள்ளூர் கிராம பஞ்சாயத்து / சமூக நல அலுவலகத்தில் விண்ணப்பிக்கவும்.',
          'ஆவணங்கள் சரிபார்க்கப்பட்ட பின் வங்கிக் கணக்கில் தொகை வரவு வைக்கப்படும்.',
        ],
        keywords: ['விதவை ஓய்வூதியம்', 'ignwps', 'nsap', 'widow pension'],
      },
      'kn-IN': {
        name: 'ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವಿಧವಾ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNWPS)',
        shortTitle: 'ರಾಷ್ಟ್ರೀಯ ವಿಧವಾ ಪಿಂಚಣಿ',
        department: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ (ಕೇಂದ್ರ NSAP ಯೋಜನೆ)',
        beneficiaryLabel: 'ವಿಧವೆಯರು (40+ ವರ್ಷ, BPL)',
        summary:
          'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ ಕುಟುಂಬಗಳ ವಿಧವೆಯರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೀಡುವ ಕೇಂದ್ರ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'BPL ಕುಟುಂಬದ 40 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ವಿಧವೆಯರಿಗೆ ಈ ಯೋಜನೆಯಡಿ ಮಾಸಿಕ ನೆರವು ದೊರೆಯುತ್ತದೆ.',
        eligibilityRules: [
          'ಅರ್ಜಿದಾರರು 40 ವರ್ಷ ಅಥವಾ ಅದಕ್ಕಿಂತ ಮೇಲ್ಪಟ್ಟ ವಿಧವೆಯಾಗಿರಬೇಕು.',
          'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿನ (BPL) ಕುಟುಂಬಕ್ಕೆ ಸೇರಿರಬೇಕು.',
          'ಮರುಮದುವೆಯಾದಲ್ಲಿ ಪಿಂಚಣಿ ನಿಲ್ಲಿಸಲಾಗುತ್ತದೆ.',
        ],
        benefits: [
          '40 ರಿಂದ 79 ವರ್ಷದವರಿಗೆ ಕೇಂದ್ರ ನೆರವು ತಿಂಗಳಿಗೆ ₹300.',
          '80 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ತಿಂಗಳಿಗೆ ₹500.',
        ],
        requiredDocuments: [
          'ಪತಿಯ ಮರಣ ಪ್ರಮಾಣಪತ್ರ',
          'BPL ಕಾರ್ಡ್ / ಪುರಾವೆ',
          'ವಯಸ್ಸು ಮತ್ತು ಗುರುತಿನ ದಾಖಲೆ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರಗಳು',
        ],
        applicationProcess: [
          'UMANG / CSC ಅಥವಾ ಸ್ಥಳೀಯ ಪಂಚಾಯಿತಿ / ಸಮಾಜ ಕಲ್ಯಾಣ ಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['ವಿಧವಾ ಪಿಂಚಣಿ', 'ignwps', 'widow pension'],
      },
      'hi-IN': {
        name: 'इंदिरा गांधी राष्ट्रीय विधवा पेंशन योजना (IGNWPS)',
        shortTitle: 'राष्ट्रीय विधवा पेंशन',
        department: 'ग्रामीण विकास मंत्रालय, भारत सरकार',
        coverageLabel: 'संपूर्ण भारत (केंद्रीय NSAP योजना)',
        beneficiaryLabel: 'विधवा महिलाएं (40+ वर्ष, BPL)',
        summary:
          'गरीबी रेखा से नीचे (BPL) परिवारों की विधवा महिलाओं को मासिक सामाजिक सुरक्षा पेंशन प्रदान करने वाली केंद्रीय योजना।',
        simpleEligibilityExplanation:
          'यदि आप 40 वर्ष या उससे अधिक आयु की विधवा महिला हैं और आपका परिवार BPL श्रेणी में है, तो आप आवेदन कर सकती हैं।',
        eligibilityRules: [
          'आवेदिका 40 वर्ष या उससे अधिक आयु की विधवा महिला होनी चाहिए।',
          'परिवार गरीबी रेखा से नीचे (BPL) श्रेणी में होना चाहिए।',
          'पुनर्विवाह होने पर पेंशन बंद हो जाती है।',
        ],
        benefits: [
          '40 से 79 वर्ष की लाभार्थियों को केंद्र सरकार से ₹300 प्रति माह।',
          '80 वर्ष और अधिक आयु के लिए ₹500 प्रति माह।',
        ],
        requiredDocuments: [
          'पति का मृत्यु प्रमाण पत्र',
          'BPL कार्ड या प्रमाण',
          'आयु व पहचान प्रमाण',
          'बैंक या डाकघर पासबुक',
        ],
        applicationProcess: [
          'UMANG पोर्टल, स्थानीय CSC या ग्राम पंचायत / समाज कल्याण कार्यालय के माध्यम से आवेदन करें।',
        ],
        keywords: ['विधवा पेंशन', 'ignwps', 'nsap', 'widow pension'],
      },
    },
  },
  {
    id: 'central-igndps',
    slug: 'indira-gandhi-national-disability-pension-scheme',
    category: 'disability_pension',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['persons_with_disabilities', 'families_and_low_income'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      minAge: 18,
      requiresBplOrLowIncome: true,
      requiredTraits: ['disability_80_plus'],
      localVerificationChecks: ['bpl_ration_status'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/igndps',
      applicationUrl: 'https://web.umang.gov.in/landing/scheme/detail/igndps.html',
      sourceAuthority: 'Ministry of Rural Development (myScheme / NSAP)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Indira Gandhi National Disability Pension Scheme (IGNDPS)',
        shortTitle: 'National Disability Pension (IGNDPS)',
        department: 'Ministry of Rural Development, Government of India',
        coverageLabel: 'All India (Central NSAP Scheme)',
        beneficiaryLabel: 'Persons with 80%+ Severe Disability (18+ Years, BPL)',
        summary:
          'Financial pension support for adults with severe or multiple disabilities belonging to Below Poverty Line households.',
        simpleEligibilityExplanation:
          'For citizens aged 18 or older with a certified disability of 80% or more (and eligible dwarfism category) in a Below Poverty Line family.',
        eligibilityRules: [
          'Applicant must be an Indian citizen aged 18 years and above.',
          'Must have severe or multiple disability of 80% or more (dwarfs are also eligible per NSAP guidelines).',
          'Must belong to a household living Below Poverty Line (BPL).',
        ],
        benefits: [
          'Central pension of ₹300 per month for beneficiaries aged 18 to 79 years.',
          '₹500 per month for beneficiaries aged 80 years and above.',
        ],
        requiredDocuments: [
          'Valid Disability Certificate (80% or above)',
          'BPL card / household poverty proof',
          'Age, Identity, and Address proof',
          'Bank or Post Office passbook details',
        ],
        applicationProcess: [
          'Submit application via UMANG/NSAP portal, CSC center, or local Gram Panchayat / Municipal Social Welfare office.',
        ],
        keywords: ['disability pension', 'igndps', 'nsap', 'divyangjan', 'udid'],
      },
      'ta-IN': {
        name: 'இந்திரா காந்தி தேசிய மாற்றுத்திறனாளி ஓய்வூதியத் திட்டம் (IGNDPS)',
        shortTitle: 'தேசிய மாற்றுத்திறனாளி ஓய்வூதியம்',
        department: 'ஊரக வளர்ச்சி அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும் (மத்திய NSAP திட்டம்)',
        beneficiaryLabel: '80%+ தீவிர மாற்றுத்திறனாளிகள் (18+ வயது, BPL)',
        summary:
          'வறுமைக் கோட்டுக்குக் கீழ் உள்ள குடும்பங்களைச் சேர்ந்த 80% அல்லது அதற்கு மேல் தீவிர குறைபாடுடைய மாற்றுத்திறனாளிகளுக்கு மாதாந்திர ஓய்வூதியம்.',
        simpleEligibilityExplanation:
          '18 வயதுக்கு மேல், 80% அல்லது அதற்கு மேற்பட்ட மாற்றுத்திறனாளி சான்று மற்றும் BPL குடும்ப அட்டை உள்ளவர்கள் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          '18 வயது மற்றும் அதற்கு மேற்பட்ட இந்தியக் குடிமகனாக இருக்க வேண்டும்.',
          '80% அல்லது அதற்கு மேற்பட்ட தீவிர / பன்முக குறைபாடு சான்று இருக்க வேண்டும்.',
          'BPL குடும்பத்தைச் சேர்ந்தவராக இருக்க வேண்டும்.',
        ],
        benefits: [
          '18 முதல் 79 வயது வரை மத்திய அரசு உதவி மாதம் ₹300.',
          '80 வயது மற்றும் அதற்கு மேல் மாதம் ₹500.',
        ],
        requiredDocuments: [
          'அரசு மருத்துவக் குழு வழங்கிய 80%+ மாற்றுத்திறனாளி சான்றிதழ்',
          'BPL குடும்ப அட்டை',
          'வயது மற்றும் அடையாளச் சான்று',
          'வங்கி கணக்குப் புத்தகம்',
        ],
        applicationProcess: [
          'UMANG தளம், CSC அல்லது உள்ளூர் கிராம பஞ்சாயத்து / சமூக நல அலுவலகத்தில் விண்ணப்பிக்கவும்.',
        ],
        keywords: ['மாற்றுத்திறனாளி ஓய்வூதியம்', 'igndps', 'disability pension'],
      },
      'kn-IN': {
        name: 'ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಅಂಗವಿಕಲ ಪಿಂಚಣಿ ಯೋಜನೆ (IGNDPS)',
        shortTitle: 'ರಾಷ್ಟ್ರೀಯ ಅಂಗವಿಕಲ ಪಿಂಚಣಿ',
        department: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ (ಕೇಂದ್ರ NSAP ಯೋಜನೆ)',
        beneficiaryLabel: '80%+ ತೀವ್ರ ಅಂಗವಿಕಲರು (18+ ವರ್ಷ, BPL)',
        summary:
          'ಬಡತನ ರೇಖೆಗಿಂತ ಕೆಳಗಿರುವ ಕುಟುಂಬಗಳ 80% ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ತೀವ್ರ ಅಂಗವಿಕಲತೆ ಹೊಂದಿರುವವರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ.',
        simpleEligibilityExplanation:
          '18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ, ಶೇಕಡ 80 ಅಥವಾ ಹೆಚ್ಚಿನ ಅಂಗವಿಕಲ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರುವ BPL ಕುಟುಂಬದ ನಾಗರಿಕರು ಅರ್ಹರು.',
        eligibilityRules: [
          'ವಯಸ್ಸು 18 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟಿರಬೇಕು.',
          '80% ಅಥವಾ ಅದಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ತೀವ್ರ ಅಂಗವಿಕಲತೆ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರಬೇಕು.',
          'BPL ಕುಟುಂಬದವರಾಗಿರಬೇಕು.',
        ],
        benefits: [
          '18 ರಿಂದ 79 ವರ್ಷದವರಿಗೆ ತಿಂಗಳಿಗೆ ₹300.',
          '80 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ತಿಂಗಳಿಗೆ ₹500.',
        ],
        requiredDocuments: [
          'ಅಂಗವಿಕಲತೆ ಪ್ರಮಾಣಪತ್ರ (80%+)',
          'BPL ಕಾರ್ಡ್ / ಪುರಾವೆ',
          'ಗುರುತು ಮತ್ತು ವಿಳಾಸ ದಾಖಲೆ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರಗಳು',
        ],
        applicationProcess: [
          'UMANG ಪೋರ್ಟಲ್, CSC ಅಥವಾ ಸ್ಥಳೀಯ ಪಂಚಾಯಿತಿ ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['ಅಂಗವಿಕಲ ಪಿಂಚಣಿ', 'igndps', 'disability pension'],
      },
      'hi-IN': {
        name: 'इंदिरा गांधी राष्ट्रीय दिव्यांग पेंशन योजना (IGNDPS)',
        shortTitle: 'राष्ट्रीय दिव्यांग पेंशन',
        department: 'ग्रामीण विकास मंत्रालय, भारत सरकार',
        coverageLabel: 'संपूर्ण भारत (केंद्रीय NSAP योजना)',
        beneficiaryLabel: '80%+ गंभीर दिव्यांगजन (18+ वर्ष, BPL)',
        summary:
          'गरीबी रेखा से नीचे (BPL) परिवारों के गंभीर या बहु-दिव्यांगता वाले वयस्क नागरिकों के लिए मासिक पेंशन सहायता।',
        simpleEligibilityExplanation:
          '18 वर्ष या उससे अधिक आयु के BPL परिवार के ऐसे नागरिक जिनके पास 80% या अधिक दिव्यांगता प्रमाणपत्र है, वे आवेदन कर सकते हैं।',
        eligibilityRules: [
          'आवेदक की आयु 18 वर्ष या उससे अधिक होनी चाहिए।',
          '80% या अधिक गंभीर या बहु-दिव्यांगता का वैध प्रमाण पत्र होना चाहिए।',
          'परिवार गरीबी रेखा से नीचे (BPL) होना चाहिए।',
        ],
        benefits: [
          '18 से 79 वर्ष आयु वर्ग के लिए ₹300 प्रति माह।',
          '80 वर्ष और अधिक आयु के लिए ₹500 प्रति माह।',
        ],
        requiredDocuments: [
          '80% या अधिक दिव्यांगता प्रमाण पत्र',
          'BPL कार्ड या प्रमाण',
          'आयु व पहचान प्रमाण',
          'बैंक या डाकघर पासबुक विवरण',
        ],
        applicationProcess: [
          'UMANG पोर्टल, स्थानीय CSC या ग्राम पंचायत / नगर निकाय कार्यालय में आवेदन करें।',
        ],
        keywords: ['दिव्यांग पेंशन', 'igndps', 'disability pension'],
      },
    },
  },
  {
    id: 'central-pms-sc',
    slug: 'post-matric-scholarship-sc',
    category: 'student_scholarships',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['students', 'families_and_low_income'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      requiresStudent: true,
      maxAnnualIncomeInr: 250000,
      requiredTraits: ['sc_student'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/pms-sc',
      applicationUrl: 'https://scholarships.gov.in/All-Scholarships',
      sourceAuthority: 'Ministry of Social Justice & Empowerment (myScheme / NSP)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Post-Matric Scholarship for Scheduled Castes (SC)',
        shortTitle: 'Post-Matric Scholarship (SC)',
        department: 'Ministry of Social Justice and Empowerment, Government of India',
        coverageLabel: 'All India (Central / State Execution)',
        beneficiaryLabel: 'SC Students in Class 11 & Higher Education',
        summary:
          'Scholarship supporting Scheduled Caste students in post-matriculation and college courses with compulsory fee reimbursement and maintenance allowance.',
        simpleEligibilityExplanation:
          'SC students who passed Class 10 and are studying in Class 11, diploma, college, or university with total family income up to ₹2,50,000 per year.',
        eligibilityRules: [
          'Applicant must belong to a recognized Scheduled Caste (SC) category.',
          'Must be enrolled in a recognized post-matriculation or post-secondary course after passing Matriculation/Class 10.',
          'Annual income of parents/guardians from all sources must not exceed ₹2,50,000.',
        ],
        benefits: [
          'Reimbursement of compulsory non-refundable tuition and academic fees.',
          'Monthly academic maintenance allowance based on course group and hosteller or day-scholar status.',
          'Direct Benefit Transfer into Aadhaar-seeded student bank account.',
        ],
        requiredDocuments: [
          'SC Caste Certificate issued by a competent authority',
          'Valid Annual Family Income Certificate',
          'Previous qualifying examination marksheet (Class 10/12)',
          'Current admission fee receipt and bonafide student certificate',
          'Aadhaar-seeded bank passbook and photograph',
        ],
        applicationProcess: [
          'Complete One-Time Registration (OTR) on the National Scholarship Portal (NSP) or applicable State Scholarship portal.',
          'Upload caste, income, marksheet, and institution details before the academic deadline.',
        ],
        keywords: ['scholarship', 'post matric', 'sc students', 'nsp', 'college education'],
      },
      'ta-IN': {
        name: 'பட்டியல் இன மாணவர்களுக்கான மெட்ரிக் பின் கல்வி உதவித்தொகை (SC)',
        shortTitle: 'SC மெட்ரிக் பின் கல்வி உதவித்தொகை',
        department: 'சமூக நீதி மற்றும் அதிகாரமளித்தல் அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும்',
        beneficiaryLabel: '11-ம் வகுப்பு மற்றும் உயர்கல்வி SC மாணவர்கள்',
        summary:
          'பட்டியல் இன (SC) மாணவர்கள் 10-ம் வகுப்புக்குப் பிறகு உயர் கல்வி தொடர கல்விக் கட்டணம் மற்றும் பராமரிப்புத் தொகை வழங்கும் திட்டம்.',
        simpleEligibilityExplanation:
          '10-ம் வகுப்பு தேர்ச்சி பெற்று 11-ம் வகுப்பு முதல் கல்லூரி வரை படிக்கும் SC மாணவர்களின் குடும்ப ஆண்டு வருமானம் ₹2,50,000-க்குள் இருந்தால் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          'விண்ணப்பதாரர் அங்கீகரிக்கப்பட்ட SC பிரிவைச் சேர்ந்தவராக இருக்க வேண்டும்.',
          '10-ம் வகுப்புக்குப் பிந்தைய அங்கீகரிக்கப்பட்ட படிப்பில் சேர்ந்திருக்க வேண்டும்.',
          'குடும்பத்தின் மொத்த ஆண்டு வருமானம் ₹2,50,000-க்கு மிகாமல் இருக்க வேண்டும்.',
        ],
        benefits: [
          'கட்டாய கல்வி மற்றும் தேர்வுக் கட்டணத் தொகை திரும்ப வழங்கப்படும்.',
          'படிப்புப் பிரிவு மற்றும் விடுதி/பகல் நேர மாணவர் நிலையின் அடிப்படையில் மாதாந்திர உதவித்தொகை.',
        ],
        requiredDocuments: [
          'சாதிச் சான்றிதழ்',
          'ஆண்டு குடும்ப வருமானச் சான்றிதழ்',
          'முந்தைய வகுப்பு மதிப்பெண் பட்டியல்',
          'கல்லூரி/பள்ளி சேர்க்கை மற்றும் கட்டண ரசீது',
          'ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்குப் புத்தகம்',
        ],
        applicationProcess: [
          'தேசிய உதவித்தொகை தளம் (NSP - scholarships.gov.in) அல்லது மாநிலத் தளத்தில் பதிவு செய்து விண்ணப்பிக்கவும்.',
        ],
        keywords: ['கல்வி உதவித்தொகை', 'scholarship', 'post matric', 'sc', 'nsp'],
      },
      'kn-IN': {
        name: 'ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ವಿದ್ಯಾರ್ಥಿಗಳ ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
        shortTitle: 'SC ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ',
        department: 'ಸಾಮಾಜಿಕ ನ್ಯಾಯ ಮತ್ತು ಸಬಲೀಕರಣ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ',
        beneficiaryLabel: '11ನೇ ತರಗತಿ ಮತ್ತು ಉನ್ನತ ಶಿಕ್ಷಣ SC ವಿದ್ಯಾರ್ಥಿಗಳು',
        summary:
          'ಮೆಟ್ರಿಕ್ ನಂತರದ ಹಾಗೂ ಕಾಲೇಜು ಶಿಕ್ಷಣ ಪಡೆಯುವ SC ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಶುಲ್ಕ ಮರುಪಾವತಿ ಮತ್ತು ನಿರ್ವಹಣಾ ಭತ್ಯೆ ಒದಗಿಸುವ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          '10ನೇ ತರಗತಿ ಪಾಸಾಗಿ ಉನ್ನತ ವ್ಯಾಸಂಗ ಮಾಡುತ್ತಿರುವ SC ವಿದ್ಯಾರ್ಥಿಗಳ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹2,50,000 ಮೀರದಿದ್ದರೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          'ಅರ್ಜಿದಾರರು ಪರಿಶಿಷ್ಟ ಜಾತಿ (SC) ವರ್ಗಕ್ಕೆ ಸೇರಿರಬೇಕು.',
          '10ನೇ ತರಗತಿ ನಂತರದ ಮಾನ್ಯತೆ ಪಡೆದ ಕೋರ್ಸ್‌ನಲ್ಲಿ ದಾಖಲಾಗಿರಬೇಕು.',
          'ಪೋಷಕರ ವಾರ್ಷಿಕ ಆದಾಯ ₹2,50,000 ಮೀರಬಾರದು.',
        ],
        benefits: [
          'ಕಡ್ಡಾಯ ಶಾಲಾ/ಕಾಲೇಜು ಶುಲ್ಕ ಮರುಪಾವತಿ.',
          'ಕೋರ್ಸ್ ಮತ್ತು ವಸತಿ ನಿಲಯ ಸ್ಥಿತಿಗೆ ಅನುಗುಣವಾಗಿ ಮಾಸಿಕ ನಿರ್ವಹಣಾ ಭತ್ಯೆ.',
        ],
        requiredDocuments: [
          'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ',
          'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ',
          'ಹಿಂದಿನ ಪರೀಕ್ಷೆಯ ಅಂಕಪಟ್ಟಿ',
          'ಕಾಲೇಜು ಪ್ರವೇಶ ಮತ್ತು ಶುಲ್ಕ ರಸೀದಿ',
          'ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
        ],
        applicationProcess: [
          'ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್ (scholarships.gov.in) ಅಥವಾ ರಾಜ್ಯ ಪೋರ್ಟಲ್ ಮೂಲಕ ಆನ್‌ಲೈನ್ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['ವಿದ್ಯಾರ್ಥಿವೇತನ', 'scholarship', 'post matric', 'sc', 'nsp'],
      },
      'hi-IN': {
        name: 'अनुसूचित जाति (SC) छात्रों के लिए पोस्ट-मैट्रिक छात्रवृत्ति',
        shortTitle: 'SC पोस्ट-मैट्रिक छात्रवृत्ति',
        department: 'सामाजिक न्याय और अधिकारिता मंत्रालय, भारत सरकार',
        coverageLabel: 'संपूर्ण भारत',
        beneficiaryLabel: 'कक्षा 11 व उच्च शिक्षा के SC छात्र',
        summary:
          'कक्षा 10 के बाद की पढ़ाई पूरी करने के लिए अनुसूचित जाति के विद्यार्थियों को अनिवार्य शुल्क प्रतिपूर्ति और मासिक भत्ता देने वाली योजना।',
        simpleEligibilityExplanation:
          'यदि आप SC वर्ग के छात्र हैं, कक्षा 11 या आगे के पाठ्यक्रम में पढ़ रहे हैं और परिवार की वार्षिक आय ₹2,50,000 तक है, तो आवेदन कर सकते हैं।',
        eligibilityRules: [
          'छात्र मान्यता प्राप्त अनुसूचित जाति (SC) श्रेणी का होना चाहिए।',
          'मैट्रिक/कक्षा 10 उत्तीर्ण कर आगे के मान्यता प्राप्त पाठ्यक्रम में नामांकित हो।',
          'माता-पिता की वार्षिक पारिवारिक आय ₹2,50,000 से अधिक न हो।',
        ],
        benefits: [
          'अनिवार्य गैर-वापसी योग्य शिक्षण व संस्थान शुल्क की प्रतिपूर्ति।',
          'पाठ्यक्रम समूह तथा हॉस्टलर/डे-स्कॉलर स्थिति के अनुसार मासिक निर्वाह भत्ता।',
        ],
        requiredDocuments: [
          'सक्षम अधिकारी द्वारा जारी जाति प्रमाण पत्र',
          'वार्षिक आय प्रमाण पत्र',
          'पिछली उत्तीर्ण परीक्षा की अंकसूची',
          'संस्थान प्रवेश व शुल्क रसीद / बोनाफाइड प्रमाण पत्र',
          'आधार-लिंक्ड बैंक पासबुक व फोटो',
        ],
        applicationProcess: [
          'राष्ट्रीय छात्रवृत्ति पोर्टल (scholarships.gov.in) पर One-Time Registration (OTR) कर ऑनलाइन आवेदन करें।',
        ],
        keywords: ['छात्रवृत्ति', 'scholarship', 'post matric', 'sc', 'nsp'],
      },
    },
  },
  {
    id: 'central-pmmvy',
    slug: 'pradhan-mantri-matru-vandana-yojana',
    category: 'women_and_child_welfare',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['women_and_mothers', 'families_and_low_income'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      requiredGender: 'female',
      disallowedEmployment: ['government_employee'],
      maxAnnualIncomeInr: 800000,
      requiredTraits: ['pregnant_or_lactating'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/pmmvy',
      applicationUrl: 'https://pmmvy.wcd.gov.in/',
      sourceAuthority: 'Ministry of Women & Child Development (myScheme / PMMVY)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)',
        shortTitle: 'Pradhan Mantri Matru Vandana Yojana',
        department: 'Ministry of Women and Child Development, Government of India',
        coverageLabel: 'All India (Central Sponsored Scheme)',
        beneficiaryLabel: 'Pregnant & Lactating Mothers',
        summary:
          'Maternity benefit scheme providing direct cash incentives to eligible pregnant women and lactating mothers for rest and nutrition.',
        simpleEligibilityExplanation:
          'Supports eligible pregnant women and new mothers (for the first child, and second child if a girl) from specified low-income/priority groups.',
        eligibilityRules: [
          'Pregnant women and lactating mothers belonging to SC/ST, BPL/NFSA ration card holders, 40%+ Divyangjan, PM-JAY, MGNREGA, e-Shram, PM-KISAN, or family income below ₹8 lakh/year.',
          'Not in regular Central/State Government or PSU employment receiving similar paid maternity benefits.',
        ],
        benefits: [
          'Cash incentive of ₹5,000 via Direct Benefit Transfer for the first living child.',
          'Cash incentive of ₹6,000 if the second child is a girl.',
        ],
        requiredDocuments: [
          'Identity proof of the mother',
          'Mother and Child Protection (MCP) card / pregnancy registration details',
          'Eligible category, ration card, or income proof',
          'Aadhaar-linked Bank or Post Office account details',
        ],
        applicationProcess: [
          'Register at the nearest Anganwadi Centre / Health Facility or apply online through official PMMVY Citizen Portal access.',
        ],
        keywords: ['pmmvy', 'maternity benefit', 'pregnant women', 'women and child welfare'],
      },
      'ta-IN': {
        name: 'பிரதான் மந்திரி மாத்ரு வந்தனா யோஜனா (PMMVY)',
        shortTitle: 'மகப்பேறு நிதியுதவித் திட்டம் (PMMVY)',
        department: 'பெண்கள் மற்றும் குழந்தைகள் மேம்பாட்டு அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும்',
        beneficiaryLabel: 'கர்ப்பிணி மற்றும் பாலூட்டும் தாய்மார்கள்',
        summary:
          'தகுதியான கர்ப்பிணிப் பெண்கள் மற்றும் பாலூட்டும் தாய்மார்களுக்கு ஊட்டச்சத்து மற்றும் ஓய்விற்காக நேரடி வங்கி பண உதவி வழங்கும் திட்டம்.',
        simpleEligibilityExplanation:
          'முதல் குழந்தைக்கும், இரண்டாவது குழந்தை பெண் குழந்தையாக இருந்தாலும் தகுதியான தாய்மார்களுக்கு நிதியுதவி வழங்கப்படும்.',
        eligibilityRules: [
          'SC/ST, BPL/NFSA குடும்ப அட்டை, PM-JAY, e-Shram, MGNREGA, 40%+ மாற்றுத்திறனாளி அல்லது ₹8 லட்சத்திற்குக் கீழ் குடும்ப வருமானம் உள்ள தாய்மார்கள்.',
          'ஊதியத்துடன் கூடிய மகப்பேறு விடுப்பு பெறும் நிரந்தர அரசு ஊழியர்கள் தகுதியற்றவர்கள்.',
        ],
        benefits: [
          'முதல் குழந்தைக்கு ₹5,000 நேரடி வங்கி உதவி.',
          'இரண்டாவது குழந்தை பெண் குழந்தையாக இருந்தால் ₹6,000.',
        ],
        requiredDocuments: [
          'தாயின் அடையாள அட்டை',
          'MCP தாய் சேய் நல அட்டை',
          'பிரிவு / ரேஷன் அட்டை அல்லது வருமானச் சான்று',
          'வங்கிக் கணக்கு விவரம்',
        ],
        applicationProcess: [
          'அருகிலுள்ள அங்கன்வாடி மையம் அல்லது அரசு சுகாதார நிலையத்தில் பதிவு செய்யவும்.',
        ],
        keywords: ['pmmvy', 'மகப்பேறு', 'கர்ப்பிணி', 'women welfare'],
      },
      'kn-IN': {
        name: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಮಾತೃ ವಂದನಾ ಯೋಜನೆ (PMMVY)',
        shortTitle: 'ಮಾತೃ ವಂದನಾ ಯೋಜನೆ (PMMVY)',
        department: 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ',
        beneficiaryLabel: 'ಗರ್ಭಿಣಿ ಮತ್ತು ಹಾಲುಣಿಸುವ ತಾಯಂದಿರು',
        summary:
          'ಅರ್ಹ ಗರ್ಭಿಣಿ ಮಹಿಳೆಯರು ಮತ್ತು ಬಾಣಂತಿಯರಿಗೆ ಪೌಷ್ಟಿಕತೆ ಮತ್ತು ವಿಶ್ರಾಂತಿಗಾಗಿ ನೇರ ನಗದು ಪ್ರೋತ್ಸಾಹಧನ ನೀಡುವ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'ಮೊದಲ ಮಗುವಿಗೆ ₹5,000 ಮತ್ತು ಎರಡನೇ ಮಗು ಹೆಣ್ಣಾಗಿದ್ದರೆ ₹6,000 ನೆರವು ಅರ್ಹ ತಾಯಂದಿರಿಗೆ ಸಿಗುತ್ತದೆ.',
        eligibilityRules: [
          'SC/ST, BPL/NFSA ಪಡಿತರ ಚೀಟಿ, PM-JAY, MGNREGA, e-Shram ಅಥವಾ ₹8 ಲಕ್ಷದೊಳಗಿನ ಕುಟುಂಬ ಆದಾಯದ ಅರ್ಹ ಮಹಿಳೆಯರು.',
          'ಸರ್ಕಾರಿ/PSU ವೇತನ ಸಹಿತ ಮಾತೃತ್ವ ಸೌಲಭ್ಯ ಪಡೆಯುವವರಿಗೆ ಅನ್ವಯಿಸುವುದಿಲ್ಲ.',
        ],
        benefits: [
          'ಮೊದಲ ಮಗುವಿಗೆ ₹5,000 ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ.',
          'ಎರಡನೇ ಮಗು ಹೆಣ್ಣು ಮಗುವಾಗಿದ್ದರೆ ₹6,000.',
        ],
        requiredDocuments: [
          'ತಾಯಿಯ ಗುರುತಿನ ಚೀಟಿ',
          'MCP ಕಾರ್ಡ್ / ಗರ್ಭಧಾರಣೆ ನೋಂದಣಿ',
          'ಅರ್ಹತಾ ಪಡಿತರ / ಆದಾಯ ದಾಖಲೆ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರ',
        ],
        applicationProcess: [
          'ಸಮೀಪದ ಅಂಗನವಾಡಿ ಕೇಂದ್ರ ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ ನೋಂದಾಯಿಸಿ.',
        ],
        keywords: ['pmmvy', 'ಗರ್ಭಿಣಿ', 'ಮಹಿಳಾ ಕಲ್ಯಾಣ'],
      },
      'hi-IN': {
        name: 'प्रधानमंत्री मातृ वंदना योजना (PMMVY)',
        shortTitle: 'मातृ वंदना योजना (PMMVY)',
        department: 'महिला एवं बाल विकास मंत्रालय, भारत सरकार',
        coverageLabel: 'संपूर्ण भारत',
        beneficiaryLabel: 'गर्भवती व स्तनपान कराने वाली माताएं',
        summary:
          'पात्र गर्भवती महिलाओं और स्तनपान कराने वाली माताओं को पोषण और विश्राम के लिए प्रत्यक्ष नकद सहायता प्रदान करने वाली योजना।',
        simpleEligibilityExplanation:
          'पहले जीवित बच्चे के लिए ₹5,000 और दूसरे बच्चे के बालिका होने पर ₹6,000 की सहायता पात्र महिलाओं को मिलती है।',
        eligibilityRules: [
          'SC/ST, BPL/NFSA राशन कार्ड, PM-JAY, ई-श्रम, मनरेगा, 40%+ दिव्यांग या ₹8 लाख से कम वार्षिक पारिवारिक आय वाली महिलाएं पात्र हैं।',
          'नियमित सरकारी/PSU कर्मचारी जिन्हें समान मातृत्व अवकाश मिलता है, वे पात्र नहीं हैं।',
        ],
        benefits: [
          'पहले बच्चे के लिए ₹5,000 की सहायता।',
          'दूसरा बच्चा बालिका होने पर ₹6,000 की सहायता।',
        ],
        requiredDocuments: [
          'माता का पहचान पत्र',
          'MCP कार्ड / गर्भावस्था पंजीकरण',
          'पात्रता श्रेणी या आय/राशन कार्ड प्रमाण',
          'बैंक या डाकघर खाता विवरण',
        ],
        applicationProcess: [
          'नजदीकी आंगनवाड़ी केंद्र / स्वास्थ्य केंद्र या आधिकारिक पोर्टल से आवेदन करें।',
        ],
        keywords: ['pmmvy', 'मातृ वंदना', 'गर्भवती महिला', 'women welfare'],
      },
    },
  },
  {
    id: 'central-ab-pmjay',
    slug: 'ayushman-bharat-pm-jay',
    category: 'healthcare_assistance',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['families_and_low_income', 'senior_citizens'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      universalAtAge70Plus: true,
      requiresBplOrLowIncome: true,
      localVerificationChecks: ['secc_awaas_list'],
    },
    sourceMetadata: {
      sourceUrl:
        'https://www.india.gov.in/services/details/ayushman-bharat-pradhan-mantri-jan-arogya-yojana-ab-pmjay-services',
      applicationUrl: 'https://beneficiary.nha.gov.in/',
      sourceAuthority: 'National Health Authority / National Portal of India',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Ayushman Bharat – Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)',
        shortTitle: 'Ayushman Bharat PM-JAY',
        department: 'Ministry of Health and Family Welfare / National Health Authority',
        coverageLabel: 'All India (Empanelled Public & Private Hospitals)',
        beneficiaryLabel: 'Eligible Households & Senior Citizens (70+)',
        summary:
          'Cashless secondary and tertiary hospital care coverage up to ₹5 lakh per family per year across India.',
        simpleEligibilityExplanation:
          'Covers eligible low-income/SECC families, and all senior citizens aged 70 years and above irrespective of income.',
        eligibilityRules: [
          'Rural and urban households identified under SECC 2011 / defined occupational criteria.',
          'All Indian citizens aged 70 years and above are eligible for ₹5 lakh senior citizen cover irrespective of socio-economic status.',
        ],
        benefits: [
          'Cashless hospitalisation coverage up to ₹5 lakh per family per year.',
          'Covers secondary and tertiary surgical/medical procedures across empanelled hospitals.',
          'Dedicated ₹5 lakh cover for senior citizens aged 70 years and above.',
        ],
        requiredDocuments: [
          'Identity proof for e-KYC',
          'Family Ration Card / SECC household verification record',
          'Age proof for the 70+ senior citizen cover',
        ],
        applicationProcess: [
          'Check eligibility and generate Ayushman Card on beneficiary.nha.gov.in or at a hospital Ayushman Mitra helpdesk.',
        ],
        keywords: ['pm-jay', 'ayushman bharat', 'health insurance', 'hospital', 'senior citizen'],
      },
      'ta-IN': {
        name: 'ஆயுஷ்மான் பாரத் – பிரதான் மந்திரி ஜன் ஆரோக்ய யோஜனா (AB PM-JAY)',
        shortTitle: 'ஆயுஷ்மான் பாரத் மருத்துவக் காப்பீடு',
        department: 'மத்திய சுகாதாரம் மற்றும் குடும்ப நல அமைச்சகம் / NHA',
        coverageLabel: 'இந்தியா முழுவதும்',
        beneficiaryLabel: 'தகுதியான குடும்பங்கள் & 70+ மூத்த குடிமக்கள்',
        summary:
          'மருத்துவமனையில் தங்கி சிகிச்சை பெறுவதற்காக ஒரு குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா மருத்துவக் காப்பீடு.',
        simpleEligibilityExplanation:
          'தகுதியான குடும்பங்கள் மற்றும் வருமான வரம்பின்றி 70 வயதுக்கு மேற்பட்ட அனைத்து மூத்த குடிமக்களும் பயன் பெறலாம்.',
        eligibilityRules: [
          'SECC 2011 மற்றும் குறிப்பிட்ட தொழில் பிரிவுகளில் உள்ள கிராம/நகர்ப்புற குடும்பங்கள்.',
          '70 வயது மற்றும் அதற்கு மேற்பட்ட அனைத்து இந்திய மூத்த குடிமக்களும் வருமான வரம்பின்றி தகுதியுடையவர்கள்.',
        ],
        benefits: [
          'அங்கீகரிக்கப்பட்ட அரசு மற்றும் தனியார் மருத்துவமனைகளில் ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா சிகிச்சை.',
        ],
        requiredDocuments: [
          'அடையாள அட்டை (e-KYC)',
          'குடும்ப அட்டை / குடும்ப உறுப்பினர் விவரம்',
          '70+ பிரிவுக்கு வயது சான்று',
        ],
        applicationProcess: [
          'beneficiary.nha.gov.in தளத்தில் அல்லது மருத்துவமனை ஆயுஷ்மான் மித்ரா மையத்தில் தகுதியைச் சரிபார்த்து அட்டை பெறலாம்.',
        ],
        keywords: ['ஆயுஷ்மான் பாரத்', 'pm-jay', 'health insurance', 'மருத்துவக் காப்பீடு'],
      },
      'kn-IN': {
        name: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ – ಪ್ರಧಾನ ಮಂತ್ರಿ ಜನ ಆರೋಗ್ಯ ಯೋಜನೆ (AB PM-JAY)',
        shortTitle: 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಆರೋಗ್ಯ ವಿಮೆ',
        department: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ / NHA',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ',
        beneficiaryLabel: 'ಅರ್ಹ ಕುಟುಂಬಗಳು ಮತ್ತು 70+ ಹಿರಿಯ ನಾಗರಿಕರು',
        summary:
          'ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವಾರ್ಷಿಕ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ರಾಷ್ಟ್ರೀಯ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'ಅರ್ಹ ಕುಟುಂಬಗಳು ಹಾಗೂ ಆದಾಯದ ಮಿತಿಯಿಲ್ಲದೆ 70 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಎಲ್ಲಾ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ₹5 ಲಕ್ಷ ಆರೋಗ್ಯ ಕವರ್ ಸಿಗುತ್ತದೆ.',
        eligibilityRules: [
          'SECC 2011 / ನಿಗದಿತ ವೃತ್ತಿಪರ ವರ್ಗಗಳ ಗ್ರಾಮೀಣ ಮತ್ತು ನಗರ ಕುಟುಂಬಗಳು.',
          '70 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟ ಎಲ್ಲಾ ಭಾರತೀಯ ಹಿರಿಯ ನಾಗರಿಕರು ಅರ್ಹರು.',
        ],
        benefits: [
          'ನೋಂದಾಯಿತ ಸರ್ಕಾರಿ ಮತ್ತು ಖಾಸಗಿ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ವರ್ಷಕ್ಕೆ ₹5 ಲಕ್ಷದವರೆಗೆ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ.',
        ],
        requiredDocuments: [
          'e-KYC ಗಾಗಿ ಗುರುತಿನ ಚೀಟಿ',
          'ಪಡಿತರ ಚೀಟಿ / ಕುಟುಂಬ ವಿವರ',
          '70+ ಹಿರಿಯ ನಾಗರಿಕ ವಿಭಾಗಕ್ಕೆ ವಯಸ್ಸಿನ ದಾಖಲೆ',
        ],
        applicationProcess: [
          'beneficiary.nha.gov.in ಅಥವಾ ಆಸ್ಪತ್ರೆಯ ಆಯುಷ್ಮಾನ್ ಮಿತ್ರ ಕೇಂದ್ರದಲ್ಲಿ ಕಾರ್ಡ್ ಪಡೆಯಿರಿ.',
        ],
        keywords: ['ಆಯುಷ್ಮಾನ್ ಭಾರತ್', 'pm-jay', 'health insurance', 'ಆರೋಗ್ಯ ವಿಮೆ'],
      },
      'hi-IN': {
        name: 'आयुष्मान भारत – प्रधानमंत्री जन आरोग्य योजना (AB PM-JAY)',
        shortTitle: 'आयुष्मान भारत पीएम-जेएवाई',
        department: 'स्वास्थ्य एवं परिवार कल्याण मंत्रालय / राष्ट्रीय स्वास्थ्य प्राधिकरण',
        coverageLabel: 'संपूर्ण भारत',
        beneficiaryLabel: 'पात्र परिवार व 70+ वरिष्ठ नागरिक',
        summary:
          'सूचीबद्ध सरकारी व निजी अस्पतालों में भर्ती उपचार के लिए प्रति परिवार ₹5 लाख प्रति वर्ष तक का कैशलेस स्वास्थ्य सुरक्षा कवच।',
        simpleEligibilityExplanation:
          'पात्र ग्रामीण/शहरी परिवारों तथा 70 वर्ष या अधिक आयु के सभी वरिष्ठ नागरिकों (बिना आय सीमा के) को ₹5 लाख का उपचार कवच मिलता है।',
        eligibilityRules: [
          'SECC 2011 या निर्धारित शहरी कार्य श्रेणी में आने वाले पात्र परिवार।',
          '70 वर्ष या उससे अधिक आयु के सभी भारतीय वरिष्ठ नागरिक आय की परवाह किए बिना पात्र हैं।',
        ],
        benefits: [
          'अस्पताल में भर्ती, जांच व ऑपरेशन के लिए ₹5 लाख प्रति वर्ष तक कैशलेस इलाज।',
        ],
        requiredDocuments: [
          'पहचान प्रमाण (ई-केवाईसी के लिए)',
          'परिवार राशन कार्ड / पात्रता रिकॉर्ड',
          '70+ आयु प्रमाण',
        ],
        applicationProcess: [
          'beneficiary.nha.gov.in पोर्टल या अस्पताल के आयुष्मान मित्र डेस्क से आयुष्मान कार्ड बनवाएं।',
        ],
        keywords: ['आयुष्मान भारत', 'pm-jay', 'स्वास्थ्य बीमा', 'hospital care'],
      },
    },
  },
  {
    id: 'central-pmay-g',
    slug: 'pradhan-mantri-awaas-yojana-gramin',
    category: 'housing_assistance',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'rural_districts_only',
    beneficiaryGroups: ['rural_households', 'families_and_low_income'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      ruralOnly: true,
      localVerificationChecks: ['secc_awaas_list'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/pmay-g',
      applicationUrl: 'https://web.umang.gov.in/landing/scheme/detail/pmayg.html',
      sourceAuthority: 'Ministry of Rural Development (myScheme / UMANG)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Pradhan Mantri Awaas Yojana – Gramin (PMAY-G)',
        shortTitle: 'PMAY-Gramin Rural Housing',
        department: 'Ministry of Rural Development, Government of India',
        coverageLabel: 'Rural Areas Across India',
        beneficiaryLabel: 'Rural Houseless & Kutcha-House Households',
        summary:
          'Financial grant enabling eligible rural families living in kutcha/dilapidated structures or without homes to construct a permanent pucca house.',
        simpleEligibilityExplanation:
          'Rural families identified in verified SECC / Awaas+ housing deprivation lists and approved by the Gram Sabha receive support for building a pucca home.',
        eligibilityRules: [
          'Rural houseless households and families living in zero, one, or two-room kutcha walls and kutcha roof dwellings.',
          'Must be selected from SECC / Awaas+ survey lists verified by the Gram Sabha.',
        ],
        benefits: [
          'Financial assistance of ₹1.20 lakh in plain areas and ₹1.30 lakh in hill/difficult states/UTs.',
          'Minimum house size of 25 sq. metres with dedicated hygienic kitchen space.',
          'Convergence with MGNREGA wage days and SBM-G sanitation assistance.',
        ],
        requiredDocuments: [
          'SECC / Awaas+ survey household verification',
          'Identity and residence proof',
          'Bank account details linked for DBT instalments',
        ],
        applicationProcess: [
          'Beneficiary selection happens through Gram Sabha verification of SECC / Awaas+ lists at the Gram Panchayat and Block office.',
        ],
        keywords: ['pmay-g', 'rural housing', 'pucca house', 'awaas'],
      },
      'ta-IN': {
        name: 'பிரதான் மந்திரி ஆவாஸ் யோஜனா – கிராமின் (PMAY-G)',
        shortTitle: 'பிரதமர் கிராமப்புற வீட்டு வசதி (PMAY-G)',
        department: 'ஊரக வளர்ச்சி அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும் (கிராமப்புறங்கள்)',
        beneficiaryLabel: 'வீடற்ற / குடிசை வீட்டு கிராமப்புறக் குடும்பங்கள்',
        summary:
          'கிராமப்புறங்களில் வீடற்ற அல்லது குடிசை வீடுகளில் வசிக்கும் குடும்பங்கள் நிரந்தர கான்கிரீட் வீடு கட்ட நிதியுதவி.',
        simpleEligibilityExplanation:
          'கிராம சபை மற்றும் SECC / Awaas+ கணக்கெடுப்பில் சரிபார்க்கப்பட்ட கிராமப்புற குடும்பங்களுக்கு வீடு கட்ட நிதியுதவி கிடைக்கும்.',
        eligibilityRules: [
          'கிராமப்புற வீடற்ற அல்லது குடிசை வீட்டில் வசிக்கும் குடும்பங்கள்.',
          'SECC / Awaas+ பட்டியலில் கிராம சபை ஒப்புதல் பெற்றிருக்க வேண்டும்.',
        ],
        benefits: [
          'சமவெளிப் பகுதிகளில் ₹1.20 லட்சம் (மலைப்பகுதிகளில் ₹1.30 லட்சம்) உதவி.',
          'குறைந்தபட்சம் 25 சதுர மீட்டர் அளவில் சமையலறையுடன் கூடிய வீடு.',
        ],
        requiredDocuments: [
          'கிராம சபை / Awaas+ சரிபார்ப்பு விவரம்',
          'அடையாள மற்றும் குடியிருப்பு சான்று',
          'வங்கிக் கணக்குப் புத்தகம்',
        ],
        applicationProcess: [
          'கிராம பஞ்சாயத்து மற்றும் வட்டார வளர்ச்சி அலுவலகம் வழியாக கிராம சபை ஒப்புதலுடன் செயல்படுத்தப்படுகிறது.',
        ],
        keywords: ['pmay-g', 'வீட்டு வசதி', 'housing', 'gramin'],
      },
      'kn-IN': {
        name: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಆವಾಸ್ ಯೋಜನೆ – ಗ್ರಾಮೀಣ (PMAY-G)',
        shortTitle: 'ಗ್ರಾಮೀಣ ವಸತಿ ಯೋಜನೆ (PMAY-G)',
        department: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಗ್ರಾಮೀಣ ಭಾರತ',
        beneficiaryLabel: 'ಮನೆ ಇಲ್ಲದ / ಕಚ್ಚಾ ಮನೆ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು',
        summary:
          'ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ಮನೆ ಇಲ್ಲದ ಅಥವಾ ಕಚ್ಚಾ ಮನೆಗಳಲ್ಲಿ ವಾಸಿಸುವ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಆರ್ಥಿಕ ನೆರವು.',
        simpleEligibilityExplanation:
          'SECC / Awaas+ ಪಟ್ಟಿಯಲ್ಲಿ ಗ್ರಾಮ ಸಭೆಯಿಂದ ಅನುಮೋದಿತ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗೆ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ಧನಸಹಾಯ ಸಿಗುತ್ತದೆ.',
        eligibilityRules: [
          'ಗ್ರಾಮೀಣ ಪ್ರದೇಶದ ವಸತಿ ರಹಿತ ಅಥವಾ ಕಚ್ಚಾ ಮನೆಯ ಕುಟುಂಬಗಳು.',
          'SECC / Awaas+ ಸಮೀಕ್ಷೆ ಮತ್ತು ಗ್ರಾಮ ಸಭೆಯ ಅನುಮೋದನೆ ಅಗತ್ಯ.',
        ],
        benefits: [
          'ಸಾಮಾನ್ಯ ಪ್ರದೇಶಗಳಲ್ಲಿ ₹1.20 ಲಕ್ಷ ಹಾಗೂ ಗುಡ್ಡಗಾಡು ಪ್ರದೇಶಗಳಲ್ಲಿ ₹1.30 ಲಕ್ಷ ನೆರವು.',
        ],
        requiredDocuments: [
          'SECC / Awaas+ ಪರಿಶೀಲನೆ',
          'ಗುರುತು ಮತ್ತು ನಿವಾಸ ದಾಖಲೆ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರ',
        ],
        applicationProcess: [
          'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಗ್ರಾಮ ಸಭೆ ಪರಿಶೀಲನೆ ಮೂಲಕ ಮಂಜೂರಾತಿ ನೀಡಲಾಗುತ್ತದೆ.',
        ],
        keywords: ['pmay-g', 'ಗ್ರಾಮೀಣ ವಸತಿ', 'housing'],
      },
      'hi-IN': {
        name: 'प्रधानमंत्री आवास योजना – ग्रामीण (PMAY-G)',
        shortTitle: 'पीएम आवास योजना – ग्रामीण',
        department: 'ग्रामीण विकास मंत्रालय, भारत सरकार',
        coverageLabel: 'ग्रामीण भारत',
        beneficiaryLabel: 'ग्रामीण आवासहीन व कच्चे मकान वाले परिवार',
        summary:
          'ग्रामीण क्षेत्रों में आवासहीन या कच्चे मकानों में रहने वाले पात्र परिवारों को पक्का घर बनाने के लिए आर्थिक सहायता।',
        simpleEligibilityExplanation:
          'SECC / Awaas+ सूची और ग्राम सभा द्वारा अनुमोदित ग्रामीण परिवारों को पक्का मकान बनाने के लिए किश्तों में राशि मिलती है।',
        eligibilityRules: [
          'ग्रामीण आवासहीन या कच्चे घर में रहने वाले परिवार।',
          'SECC / Awaas+ सूची व ग्राम सभा सत्यापन में चयनित।',
        ],
        benefits: [
          'मैदानी क्षेत्रों में ₹1.20 लाख तथा पहाड़ी/दुर्गम क्षेत्रों में ₹1.30 लाख की सहायता।',
          'मनरेगा व स्वच्छ भारत मिशन के साथ अभिसरण लाभ।',
        ],
        requiredDocuments: [
          'SECC / Awaas+ सत्यापन विवरण',
          'पहचान व निवास प्रमाण',
          'डीबीटी हेतु बैंक खाता विवरण',
        ],
        applicationProcess: [
          'ग्राम पंचायत व ब्लॉक स्तर पर ग्राम सभा सत्यापन के माध्यम से आवंटन होता है।',
        ],
        keywords: ['pmay-g', 'आवास योजना', 'ग्रामीण आवास', 'housing'],
      },
    },
  },
  {
    id: 'central-mgnrega',
    slug: 'mgnrega-rural-employment-guarantee',
    category: 'employment_and_livelihood',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'rural_districts_only',
    beneficiaryGroups: ['rural_households', 'families_and_low_income'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['ALL'],
      ruralOnly: true,
      minAge: 18,
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/mgnrega',
      applicationUrl: 'https://nrega.dord.gov.in/Nregahome/MGNREGA_new/Nrega_home.aspx',
      sourceAuthority: 'Ministry of Rural Development (myScheme / NREGA)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'partially_verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)',
        shortTitle: 'MGNREGA Rural Wage Employment',
        department: 'Ministry of Rural Development, Government of India',
        coverageLabel: 'Rural Gram Panchayats Across India',
        beneficiaryLabel: 'Adult Members of Rural Households',
        summary:
          'Statutory rural employment guarantee providing Job Cards and demand-based unskilled wage work through local Gram Panchayats.',
        simpleEligibilityExplanation:
          'Any adult member of a rural household willing to perform unskilled manual work can register at the Gram Panchayat for a Job Card and request work.',
        eligibilityRules: [
          'Applicant must reside in a rural area and be an adult (18 years or above).',
          'Must volunteer to perform unskilled manual work under local Gram Panchayat works.',
        ],
        benefits: [
          'Demand-based unskilled wage employment with wages credited via DBT.',
          'Exact per-day notified wage rate varies by state government notification.',
        ],
        requiredDocuments: [
          'Household registration application at Gram Panchayat',
          'Proof of age and local rural residence',
          'Bank or Post Office account details and photographs for Job Card',
        ],
        applicationProcess: [
          'Apply at the local Gram Panchayat for a MGNREGA Job Card, then submit work requests locally or check status on nrega.nic.in.',
        ],
        keywords: ['mgnrega', 'nrega', 'job card', 'rural employment', 'wage work'],
      },
      'ta-IN': {
        name: 'மகாத்மா காந்தி தேசிய ஊரக வேலை உறுதித் திட்டம் (MGNREGA)',
        shortTitle: '100 நாள் ஊரக வேலை திட்டம் (MGNREGA)',
        department: 'ஊரக வளர்ச்சி அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும் உள்ள கிராம ஊராட்சிகள்',
        beneficiaryLabel: 'கிராமப்புற குடும்ப வயது வந்தோர்',
        summary:
          'கிராமப்புற குடும்பங்களில் உள்ள வயது வந்தோருக்கு கிராம ஊராட்சி மூலம் வேலை அட்டை மற்றும் கூலி வேலை வழங்கும் சட்டப்பூர்வத் திட்டம்.',
        simpleEligibilityExplanation:
          'கிராமப் பகுதியில் வசிக்கும் 18 வயதுக்கு மேற்பட்டவர்கள் கிராம ஊராட்சியில் வேலை அட்டை பதிவு செய்து வேலை கோரலாம்.',
        eligibilityRules: [
          'கிராமப்புற குடியிருப்பாளராகவும் 18 வயது அல்லது அதற்கு மேற்பட்டவராகவும் இருக்க வேண்டும்.',
          'கிராம ஊராட்சி பணிகளில் திறன்சாரா வேலை செய்யத் தயாராக இருக்க வேண்டும்.',
        ],
        benefits: [
          'வேலை கோரும் கிராமப்புற குடும்பங்களுக்கு வங்கிக் கணக்கு மூலம் ஊதியம் வழங்கப்படும்.',
          'தினசரி கூலி விகிதம் ஒவ்வொரு மாநில அரசின் அறிவிப்பைப் பொறுத்தது.',
        ],
        requiredDocuments: [
          'கிராம ஊராட்சியில் குடும்பப் பதிவு விண்ணப்பம்',
          'வயது மற்றும் கிராமக் குடியிருப்பு சான்று',
          'வேலை அட்டைக்கான புகைப்படம் மற்றும் வங்கிக் கணக்கு விவரம்',
        ],
        applicationProcess: [
          'உள்ளூர் கிராம ஊராட்சி அலுவலகத்தில் வேலை அட்டைக்கு (Job Card) விண்ணப்பிக்கவும்.',
        ],
        keywords: ['mgnrega', '100 நாள் வேலை', 'job card', 'employment'],
      },
      'kn-IN': {
        name: 'ಮಹಾತ್ಮ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ ಖಾತರಿ ಯೋಜನೆ (MGNREGA)',
        shortTitle: 'MGNREGA ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ ಯೋಜನೆ',
        department: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಗ್ರಾಮ ಪಂಚಾಯಿತಿಗಳು (ಭಾರತ)',
        beneficiaryLabel: 'ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳ ವಯಸ್ಕ ಸದಸ್ಯರು',
        summary:
          'ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗೆ ಸ್ಥಳೀಯ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮೂಲಕ ಜಾಬ್ ಕಾರ್ಡ್ ಮತ್ತು ಕೂಲಿ ಉದ್ಯೋಗ ಒದಗಿಸುವ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'ಗ್ರಾಮೀಣ ಪ್ರದೇಶದಲ್ಲಿ ವಾಸಿಸುವ 18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರು ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯಲ್ಲಿ ಜಾಬ್ ಕಾರ್ಡ್ ಪಡೆದು ಕೆಲಸಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          'ಗ್ರಾಮೀಣ ನಿವಾಸಿಯಾಗಿರಬೇಕು ಮತ್ತು ವಯಸ್ಸು 18+ ಆಗಿರಬೇಕು.',
          'ಅಕುಶಲ ದೈಹಿಕ ಕೆಲಸ ಮಾಡಲು ಸಿದ್ಧರಿರಬೇಕು.',
        ],
        benefits: [
          'ಬೇಡಿಕೆ ಆಧಾರಿತ ಗ್ರಾಮೀಣ ಕೂಲಿ ಉದ್ಯೋಗ ಮತ್ತು DBT ಮೂಲಕ ವೇತನ.',
          'ದಿನಗೂಲಿ ದರ ರಾಜ್ಯದ ಅಧಿಸೂಚನೆಯ ಪ್ರಕಾರ ಬದಲಾಗುತ್ತದೆ.',
        ],
        requiredDocuments: [
          'ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ನೋಂದಣಿ ಅರ್ಜಿ',
          'ವಯಸ್ಸು ಮತ್ತು ನಿವಾಸ ಪುರಾವೆ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಮತ್ತು ಭಾವಚಿತ್ರ',
        ],
        applicationProcess: [
          'ಸ್ಥಳೀಯ ಗ್ರಾಮ ಪಂಚಾಯಿತಿಯಲ್ಲಿ ಜಾಬ್ ಕಾರ್ಡ್‌ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['mgnrega', 'ಜಾಬ್ ಕಾರ್ಡ್', 'ಗ್ರಾಮೀಣ ಉದ್ಯೋಗ'],
      },
      'hi-IN': {
        name: 'महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार गारंटी अधिनियम (MGNREGA)',
        shortTitle: 'मनरेगा ग्रामीण रोजगार योजना',
        department: 'ग्रामीण विकास मंत्रालय, भारत सरकार',
        coverageLabel: 'भारत की ग्रामीण पंचायतें',
        beneficiaryLabel: 'ग्रामीण परिवारों के वयस्क सदस्य',
        summary:
          'ग्रामीण परिवारों के वयस्क सदस्यों को ग्राम पंचायत के माध्यम से जॉब कार्ड व मांग-आधारित अकुशल मजदूरी रोजगार प्रदान करने वाला कानून।',
        simpleEligibilityExplanation:
          'ग्रामीण क्षेत्र के 18 वर्ष या अधिक आयु के नागरिक ग्राम पंचायत में जॉब कार्ड बनवाकर रोजगार की मांग कर सकते हैं।',
        eligibilityRules: [
          'आवेदक ग्रामीण निवासी हो और आयु 18 वर्ष या अधिक हो।',
          'अकुशल शारीरिक कार्य करने का इच्छुक हो।',
        ],
        benefits: [
          'मांग पर आधारित ग्रामीण मजदूरी रोजगार और डीबीटी भुगतान।',
          'दैनिक मजदूरी दर राज्य सरकार की अधिसूचना के अनुसार लागू होती है।',
        ],
        requiredDocuments: [
          'ग्राम पंचायत में पंजीकरण आवेदन',
          'आयु व स्थानीय निवास प्रमाण',
          'जॉब कार्ड हेतु फोटो व बैंक खाता विवरण',
        ],
        applicationProcess: [
          'अपनी ग्राम पंचायत में जॉब कार्ड के लिए आवेदन करें और nrega.nic.in पर विवरण देखें।',
        ],
        keywords: ['मनरेगा', 'mgnrega', 'job card', 'ग्रामीण रोजगार'],
      },
    },
  },
  {
    id: 'central-pmgky-2016',
    slug: 'pradhan-mantri-garib-kalyan-yojana-2016-closed',
    category: 'employment_and_livelihood',
    jurisdiction: 'central',
    stateCode: 'CENTRAL',
    districtScope: 'all_india',
    beneficiaryGroups: ['families_and_low_income'],
    sourceMetadata: {
      sourceUrl: 'https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=158211&reg=48&lang=2',
      applicationUrl:
        'https://www.pib.gov.in/newsite/PrintRelease.aspx?relid=158211&reg=48&lang=2',
      sourceAuthority: 'Press Information Bureau / Ministry of Finance (Closed Archive)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'expired',
      expiryDate: '2017-03-31',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Pradhan Mantri Garib Kalyan Yojana (PMGKY), 2016 [Closed Window]',
        shortTitle: 'PMGKY 2016 (Expired)',
        department: 'Ministry of Finance, Government of India',
        coverageLabel: 'All India (Closed 31 March 2017)',
        beneficiaryLabel: 'Closed Historical Declaration Scheme',
        summary:
          'Historical time-bound declaration scheme under the Taxation Laws (Second Amendment) Act, 2016 that closed on 31 March 2017.',
        simpleEligibilityExplanation:
          'This scheme expired on 31 March 2017 and is not open for applications.',
        eligibilityRules: [
          'Operational only between 16 December 2016 and 31 March 2017.',
          'No longer accepting applications.',
        ],
        benefits: null,
        requiredDocuments: ['Scheme closed as of 31 March 2017.'],
        applicationProcess: ['Closed — applications are no longer accepted.'],
        keywords: ['pmgky', 'closed', 'expired'],
      },
      'ta-IN': {
        name: 'பிரதான் மந்திரி கரீப் கல்யாண் யோஜனா (PMGKY), 2016 [நிறுத்தப்பட்டது]',
        shortTitle: 'PMGKY 2016 (காலாவதியானது)',
        department: 'நிதி அமைச்சகம், இந்திய அரசு',
        coverageLabel: 'இந்தியா முழுவதும் (31 மார்ச் 2017 உடன் முடிந்தது)',
        beneficiaryLabel: 'நிறுத்தப்பட்ட பழைய திட்டம்',
        summary: '2017 மார்ச் 31 அன்று காலாவதியான குறிப்பிட்ட காலத் திட்டம்.',
        simpleEligibilityExplanation: 'இந்தத் திட்டம் 31 மார்ச் 2017 அன்று முடிவடைந்துவிட்டது.',
        eligibilityRules: ['16 டிசம்பர் 2016 முதல் 31 மார்ச் 2017 வரை மட்டுமே செயல்பாட்டில் இருந்தது.'],
        benefits: null,
        requiredDocuments: ['திட்டம் முடிவடைந்தது.'],
        applicationProcess: ['தற்போது விண்ணப்பங்கள் ஏற்கப்படுவதில்லை.'],
        keywords: ['pmgky', 'expired'],
      },
      'kn-IN': {
        name: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಗರೀಬ್ ಕಲ್ಯಾಣ ಯೋಜನೆ (PMGKY), 2016 [ಮುಕ್ತಾಯ]',
        shortTitle: 'PMGKY 2016 (ಅವಧಿ ಮುಗಿದಿದೆ)',
        department: 'ಹಣಕಾಸು ಸಚಿವಾಲಯ, ಭಾರತ ಸರ್ಕಾರ',
        coverageLabel: 'ಅಖಿಲ ಭಾರತ (31 ಮಾರ್ಚ್ 2017 ರಂದು ಮುಕ್ತಾಯ)',
        beneficiaryLabel: 'ಮುಕ್ತಾಯಗೊಂಡ ಹಳೆಯ ಯೋಜನೆ',
        summary: '31 ಮಾರ್ಚ್ 2017 ರಂದು ಮುಕ್ತಾಯಗೊಂಡ ಸಮಯ-ಬದ್ಧ ಯೋಜನೆ.',
        simpleEligibilityExplanation: 'ಈ ಯೋಜನೆಯ ಅವಧಿ 31 ಮಾರ್ಚ್ 2017 ರಂದು ಮುಗಿದಿದೆ.',
        eligibilityRules: ['16 ಡಿಸೆಂಬರ್ 2016 ರಿಂದ 31 ಮಾರ್ಚ್ 2017 ರವರೆಗೆ ಮಾತ್ರ ಚಾಲ್ತಿಯಲ್ಲಿತ್ತು.'],
        benefits: null,
        requiredDocuments: ['ಯೋಜನೆ ಮುಕ್ತಾಯಗೊಂಡಿದೆ.'],
        applicationProcess: ['ಪ್ರಸ್ತುತ ಅರ್ಜಿಗಳು ಲಭ್ಯವಿಲ್ಲ.'],
        keywords: ['pmgky', 'expired'],
      },
      'hi-IN': {
        name: 'प्रधानमंत्री गरीब कल्याण योजना (PMGKY), 2016 [बंद]',
        shortTitle: 'पीएमजीकेवाई 2016 (समाप्त)',
        department: 'वित्त मंत्रालय, भारत सरकार',
        coverageLabel: 'संपूर्ण भारत (31 मार्च 2017 को बंद)',
        beneficiaryLabel: 'बंद हो चुकी ऐतिहासिक योजना',
        summary: '31 मार्च 2017 को समाप्त हो चुकी समयबद्ध योजना।',
        simpleEligibilityExplanation: 'यह योजना 31 मार्च 2017 को समाप्त हो चुकी है और अब सक्रिय नहीं है।',
        eligibilityRules: ['केवल 16 दिसंबर 2016 से 31 मार्च 2017 तक संचालित।'],
        benefits: null,
        requiredDocuments: ['योजना समाप्त हो चुकी है।'],
        applicationProcess: ['आवेदन स्वीकार नहीं किए जाते।'],
        keywords: ['pmgky', 'expired'],
      },
    },
  },
];
