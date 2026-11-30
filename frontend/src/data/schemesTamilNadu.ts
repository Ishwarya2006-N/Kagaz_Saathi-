import type { SchemeRecord } from '../types/scheme';

export const TAMIL_NADU_SCHEMES: SchemeRecord[] = [
  {
    id: 'tn-ignoaps',
    slug: 'tamil-nadu-old-age-pension-ignoaps',
    category: 'old_age_pension',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['senior_citizens', 'families_and_low_income'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      minAge: 60,
      requiresBplOrLowIncome: true,
      localVerificationChecks: ['bpl_ration_status'],
    },
    sourceMetadata: {
      sourceUrl: 'https://chennai.nic.in/oap-eligibility/',
      applicationUrl: 'https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx',
      sourceAuthority:
        'Revenue Administration & Social Welfare Dept., Govt. of Tamil Nadu (Chennai NIC / TNeGA)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'partially_verified',
      lifecycleStatus: 'active',
      benefitsVerified: false,
    },
    translations: {
      'en-IN': {
        name: 'Indira Gandhi National Old Age Pension Scheme – Tamil Nadu',
        shortTitle: 'Tamil Nadu Old Age Pension',
        department: 'Social Welfare & Revenue Department, Government of Tamil Nadu',
        coverageLabel: 'Tamil Nadu (All Districts)',
        beneficiaryLabel: 'Destitute Senior Citizens Aged 60+ (Tamil Nadu)',
        summary:
          'Social security pension for destitute senior citizens aged 60 and above residing permanently in Tamil Nadu.',
        simpleEligibilityExplanation:
          'Senior citizens aged 60 years or older in Tamil Nadu without regular personal income or family support can apply at their Taluk Office or e-Sevai centre.',
        eligibilityRules: [
          'Applicant must be 60 years of age or older and a resident of Tamil Nadu.',
          'Must belong to an economically poor / BPL household meeting state destitution criteria.',
        ],
        benefits: null,
        requiredDocuments: [
          'Aadhaar card or Voter ID',
          'Smart Family Ration Card',
          'Proof of age',
          'Income / BPL or Destitute verification at Taluk/VAO',
          'Bank passbook details and passport-size photograph',
        ],
        applicationProcess: [
          'Prepare your draft details with SwarSathi voice assistance.',
          'Submit application via Tamil Nadu e-Sevai (CSC) or local Taluk Office / Village Administrative Officer (VAO).',
        ],
        keywords: ['tamil nadu', 'old age pension', 'oap', 'e-sevai', 'senior citizen'],
      },
      'ta-IN': {
        name: 'இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியத் திட்டம் – தமிழ்நாடு',
        shortTitle: 'தமிழ்நாடு முதியோர் ஓய்வூதியம்',
        department: 'சமூக நலம் மற்றும் வருவாய்த் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: '60+ வயது ஆதரவற்ற மூத்த குடிமக்கள் (தமிழ்நாடு)',
        summary:
          'தமிழ்நாட்டில் வசிக்கும் 60 வயது மற்றும் அதற்கு மேற்பட்ட ஆதரவற்ற மூத்த குடிமக்களுக்கான சமூகப் பாதுகாப்பு ஓய்வூதியத் திட்டம்.',
        simpleEligibilityExplanation:
          'தமிழ்நாட்டில் வசிக்கும் 60 வயதுக்கு மேற்பட்ட நிலையான வருமானம் இல்லாத மூத்த குடிமக்கள் இ-சேவை மையம் அல்லது வட்டாட்சியர் அலுவலகத்தில் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          'விண்ணப்பதாரர் 60 வயது அல்லது அதற்கு மேற்பட்ட தமிழ்நாடு குடிமகனாக இருக்க வேண்டும்.',
          'மாநில வறுமை மற்றும் ஆதரவற்றோர் விதிமுறைகளுக்கு உட்பட்டவராக இருக்க வேண்டும்.',
        ],
        benefits: null,
        requiredDocuments: [
          'ஆதார் அட்டை அல்லது வாக்காளர் அடையாள அட்டை',
          'ஸ்மார்ட் குடும்ப அட்டை',
          'வயது சான்று',
          'வருமான / ஆதரவற்றோர் சான்று (VAO/வட்டாட்சியர் சரிபார்ப்பு)',
          'வங்கிக் கணக்குப் புத்தகம் மற்றும் புகைப்படம்',
        ],
        applicationProcess: [
          'SwarSathi குரல் உதவியுடன் விண்ணப்ப விவரங்களைத் தயாரிக்கவும்.',
          'தமிழ்நாடு இ-சேவை மையம் அல்லது வட்டாட்சியர் அலுவலகம் / VAO மூலம் சமர்ப்பிக்கவும்.',
        ],
        keywords: ['தமிழ்நாடு', 'முதியோர் ஓய்வூதியம்', 'e-sevai', 'old age pension'],
      },
      'kn-IN': {
        name: 'ಇಂದಿರಾ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ಯೋಜನೆ – ತಮಿಳುನಾಡು',
        shortTitle: 'ತಮಿಳುನಾಡು ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ',
        department: 'ಸಮಾಜ ಕಲ್ಯಾಣ ಮತ್ತು ಕಂದಾಯ ಇಲಾಖೆ, ತಮಿಳುನಾಡು ಸರ್ಕಾರ',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: '60+ ವರ್ಷದ ಹಿರಿಯ ನಾಗರಿಕರು (ತಮಿಳುನಾಡು)',
        summary:
          'ತಮಿಳುನಾಡಿನಲ್ಲಿ ವಾಸಿಸುವ 60 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟ ಅಸಹಾಯಕ ಹಿರಿಯ ನಾಗರಿಕರಿಗೆ ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ.',
        simpleEligibilityExplanation:
          'ತಮಿಳುನಾಡಿನ 60 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ನಿರ್ಗತಿಕ ಹಿರಿಯ ನಾಗರಿಕರು e-Sevai ಅಥವಾ ತಾಲ್ಲೂಕು ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          'ತಮಿಳುನಾಡು ನಿವಾಸಿಯಾಗಿದ್ದು 60 ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟಿರಬೇಕು.',
          'ರಾಜ್ಯದ BPL / ನಿರ್ಗತಿಕ ಮಾನದಂಡಗಳಿಗೆ ಒಳಪಟ್ಟಿರಬೇಕು.',
        ],
        benefits: null,
        requiredDocuments: [
          'ಆಧಾರ್ ಕಾರ್ಡ್ / ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ',
          'ಸ್ಮಾರ್ಟ್ ಪಡಿತರ ಚೀಟಿ',
          'ವಯಸ್ಸಿನ ಪುರಾವೆ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ವಿವರ',
        ],
        applicationProcess: [
          'ತಮಿಳುನಾಡು e-Sevai (CSC) ಅಥವಾ ತಾಲ್ಲೂಕು ಕಚೇರಿ ಮೂಲಕ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['tamil nadu', 'old age pension', 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ'],
      },
      'hi-IN': {
        name: 'इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन योजना – तमिलनाडु',
        shortTitle: 'तमिलनाडु वृद्धावस्था पेंशन',
        department: 'समाज कल्याण एवं राजस्व विभाग, तमिलनाडु सरकार',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: '60+ वर्ष निराश्रित वरिष्ठ नागरिक (तमिलनाडु)',
        summary:
          'तमिलनाडु में स्थायी रूप से निवास करने वाले 60 वर्ष और अधिक आयु के निराश्रित वरिष्ठ नागरिकों के लिए पेंशन सहायता।',
        simpleEligibilityExplanation:
          'तमिलनाडु के 60 वर्ष या अधिक आयु के वे वरिष्ठ नागरिक जिनके पास नियमित आय नहीं है, e-Sevai या तहसील कार्यालय से आवेदन कर सकते हैं।',
        eligibilityRules: [
          'आवेदक 60 वर्ष या अधिक आयु का तमिलनाडु निवासी होना चाहिए।',
          'राज्य के निर्धन / BPL मानदंडों के अंतर्गत आता हो।',
        ],
        benefits: null,
        requiredDocuments: [
          'आधार कार्ड या मतदाता पहचान पत्र',
          'स्मार्ट राशन कार्ड',
          'आयु प्रमाण व बैंक पासबुक',
        ],
        applicationProcess: [
          'तमिलनाडु e-Sevai (CSC) या स्थानीय तहसील कार्यालय / VAO के माध्यम से आवेदन करें।',
        ],
        keywords: ['tamil nadu', 'old age pension', 'तमिलनाडु वृद्धावस्था पेंशन'],
      },
    },
  },
  {
    id: 'tn-dwps',
    slug: 'tamil-nadu-destitute-widow-pension-scheme',
    category: 'widow_pension',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['widows', 'women_and_mothers'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      minAge: 18,
      maxAge: 59,
      requiredGender: 'female',
      requiresBplOrLowIncome: true,
      requiredTraits: ['widow'],
      localVerificationChecks: ['bpl_ration_status'],
    },
    sourceMetadata: {
      sourceUrl: 'https://chennai.nic.in/oap-eligibility/',
      applicationUrl: 'https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx',
      sourceAuthority:
        'Revenue Administration & Social Welfare Dept., Govt. of Tamil Nadu (Chennai NIC / TNeGA)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'partially_verified',
      lifecycleStatus: 'active',
      benefitsVerified: false,
    },
    translations: {
      'en-IN': {
        name: 'Destitute Widow Pension Scheme (Tamil Nadu)',
        shortTitle: 'TN Destitute Widow Pension',
        department: 'Social Welfare & Women Empowerment Department, Government of Tamil Nadu',
        coverageLabel: 'Tamil Nadu (All Districts)',
        beneficiaryLabel: 'Destitute Widows (18+ Years)',
        summary:
          'State social security pension supporting destitute widows in Tamil Nadu with monthly financial assistance, festival clothing, and nutrition support.',
        simpleEligibilityExplanation:
          'Destitute widows aged 18 years and above in Tamil Nadu meeting state destitution/asset criteria can apply through e-Sevai or Taluk Offices.',
        eligibilityRules: [
          'Applicant must be a widow aged 18 years or above and a resident of Tamil Nadu.',
          'Must qualify as destitute under state Social Welfare / Revenue income and asset limits.',
        ],
        benefits: null,
        requiredDocuments: [
          'Husband’s Death Certificate',
          'Aadhaar card and Smart Ration Card',
          'Age proof and Destitute/Income verification',
          'Bank passbook and passport photograph',
        ],
        applicationProcess: [
          'Apply online at a Tamil Nadu e-Sevai (CSC) centre or offline at the Taluk Office / VAO.',
        ],
        keywords: ['destitute widow pension', 'dwps', 'tamil nadu widow', 'e-sevai'],
      },
      'ta-IN': {
        name: 'ஆதரவற்ற விதவை ஓய்வூதியத் திட்டம் (தமிழ்நாடு)',
        shortTitle: 'தமிழ்நாடு ஆதரவற்ற விதவை ஓய்வூதியம்',
        department: 'சமூக நலன் மற்றும் மகளிர் உரிமைத் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: 'ஆதரவற்ற விதவைகள் (18+ வயது)',
        summary:
          'தமிழ்நாட்டில் வசிக்கும் ஆதரவற்ற விதவைப் பெண்களுக்கு மாதாந்திர ஓய்வூதியம், பண்டிகை கால உடை மற்றும் அரிசி உதவி வழங்கும் மாநிலத் திட்டம்.',
        simpleEligibilityExplanation:
          '18 வயதுக்கு மேற்பட்ட ஆதரவற்ற கைம்பெண்கள் இ-சேவை மையம் அல்லது வட்டாட்சியர் அலுவலகத்தில் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          '18 வயது அல்லது அதற்கு மேற்பட்ட தமிழ்நாடு கைம்பெண்ணாக இருக்க வேண்டும்.',
          'மாநில அரசின் ஆதரவற்றோர் மற்றும் சொத்து வரம்பு விதிகளுக்கு உட்பட்டிருக்க வேண்டும்.',
        ],
        benefits: null,
        requiredDocuments: [
          'கணவரின் இறப்புச் சான்றிதழ்',
          'ஆதார் மற்றும் ஸ்மார்ட் குடும்ப அட்டை',
          'வயது மற்றும் வருமானச் சான்று',
          'வங்கிக் கணக்குப் புத்தகம்',
        ],
        applicationProcess: [
          'தமிழ்நாடு இ-சேவை மையம் அல்லது வட்டாட்சியர் அலுவலகத்தில் விண்ணப்பிக்கவும்.',
        ],
        keywords: ['ஆதரவற்ற விதவை', 'dwps', 'widow pension'],
      },
      'kn-IN': {
        name: 'ನಿರ್ಗತಿಕ ವಿಧವಾ ಪಿಂಚಣಿ ಯೋಜನೆ (ತಮಿಳುನಾಡು)',
        shortTitle: 'ತಮಿಳುನಾಡು ವಿಧವಾ ಪಿಂಚಣಿ',
        department: 'ಸಮಾಜ ಕಲ್ಯಾಣ ಮತ್ತು ಮಹಿಳಾ ಸಬಲೀಕರಣ ಇಲಾಖೆ, ತಮಿಳುನಾಡು ಸರ್ಕಾರ',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: 'ನಿರ್ಗತಿಕ ವಿಧವೆಯರು (18+ ವರ್ಷ)',
        summary:
          'ತಮಿಳುನಾಡಿನ ನಿರ್ಗತಿಕ ವಿಧವೆಯರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ಮತ್ತು ಕಲ್ಯಾಣ ಬೆಂಬಲ ನೀಡುವ ರಾಜ್ಯ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          '18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ತಮಿಳುನಾಡಿನ ನಿರ್ಗತಿಕ ವಿಧವೆಯರು e-Sevai ಅಥವಾ ತಾಲ್ಲೂಕು ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          '18 ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟ ತಮಿಳುನಾಡು ನಿವಾಸಿ ವಿಧವೆಯಾಗಿರಬೇಕು.',
          'ರಾಜ್ಯದ ನಿರ್ಗತಿಕ ಮಾನದಂಡಗಳಿಗೆ ಒಳಪಟ್ಟಿರಬೇಕು.',
        ],
        benefits: null,
        requiredDocuments: [
          'ಪತಿಯ ಮರಣ ಪ್ರಮಾಣಪತ್ರ',
          'ಆಧಾರ್ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಪಡಿತರ ಚೀಟಿ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
        ],
        applicationProcess: [
          'e-Sevai (CSC) ಅಥವಾ ತಾಲ್ಲೂಕು ಕಚೇರಿಯಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['dwps', 'ವಿಧವಾ ಪಿಂಚಣಿ', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'निराश्रित विधवा पेंशन योजना (तमिलनाडु)',
        shortTitle: 'तमिलनाडु निराश्रित विधवा पेंशन',
        department: 'समाज कल्याण एवं महिला अधिकारिता विभाग, तमिलनाडु सरकार',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: 'निराश्रित विधवा महिलाएं (18+ वर्ष)',
        summary:
          'तमिलनाडु में निराश्रित विधवाओं को मासिक सामाजिक सुरक्षा पेंशन और कल्याण सहायता प्रदान करने वाली राज्य योजना।',
        simpleEligibilityExplanation:
          'तमिलनाडु की 18 वर्ष या अधिक आयु की पात्र निराश्रित विधवा महिलाएं e-Sevai या तहसील कार्यालय से आवेदन कर सकती हैं।',
        eligibilityRules: [
          '18 वर्ष या अधिक आयु की तमिलनाडु निवासी विधवा महिला।',
          'राज्य आय एवं संपत्ति सीमा मानदंडों के अनुरूप।',
        ],
        benefits: null,
        requiredDocuments: [
          'पति का मृत्यु प्रमाण पत्र',
          'आधार व स्मार्ट राशन कार्ड',
          'बैंक पासबुक विवरण',
        ],
        applicationProcess: [
          'तमिलनाडु e-Sevai (CSC) या तहसील कार्यालय के माध्यम से आवेदन करें।',
        ],
        keywords: ['dwps', 'widow pension', 'तमिलनाडु विधवा पेंशन'],
      },
    },
  },
  {
    id: 'tn-daps',
    slug: 'tamil-nadu-differently-abled-pension-scheme',
    category: 'disability_pension',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['persons_with_disabilities'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      minAge: 18,
      disallowedEmployment: ['government_employee'],
      maxAnnualIncomeInr: 300000,
      requiredTraits: ['disability_40_plus'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/daps',
      applicationUrl: 'https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx',
      sourceAuthority:
        'Dept. for Welfare of Differently Abled Persons / Revenue Dept., TN (myScheme / TNeGA)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Differently Abled Pension Scheme (Tamil Nadu)',
        shortTitle: 'TN Differently Abled Pension',
        department: 'Government of Tamil Nadu (Social Welfare / Differently Abled Welfare)',
        coverageLabel: 'Tamil Nadu (All Districts)',
        beneficiaryLabel: 'Persons with 40%+ Disability (18+ Years)',
        summary:
          'State pension providing monthly financial assistance, festival clothing, and free rice support to adults in Tamil Nadu with 40% or higher disability.',
        simpleEligibilityExplanation:
          'Residents of Tamil Nadu aged 18 or older with a 40% or above disability certificate (and not government employees) can apply.',
        eligibilityRules: [
          'Applicant must be aged 18 years or above and reside in Tamil Nadu.',
          'Must hold a certified disability of 40% and above.',
          'Private/self-employed applicants within prescribed annual income limits; government employees are ineligible.',
        ],
        benefits: [
          'Monthly financial pension of ₹1,000 per month per myScheme Tamil Nadu scheme record.',
          'Free clothing (saree/dhoti) during Pongal and Deepavali, and free monthly rice via Anganwadi Centres.',
        ],
        requiredDocuments: [
          'Unique Disability ID (UDID) / Government Disability Certificate (40%+)',
          'Aadhaar card and Smart Ration Card',
          'Income / self-declaration certificate and Bank passbook',
          'Passport-size photograph',
        ],
        applicationProcess: [
          'Apply online at Tamil Nadu e-Sevai / CSC centers or through local Taluk / Differently Abled Welfare office.',
        ],
        keywords: ['daps', 'differently abled', 'disability pension', 'udid', 'tamil nadu'],
      },
      'ta-IN': {
        name: 'மாற்றுத்திறனாளிகள் ஓய்வூதியத் திட்டம் (தமிழ்நாடு)',
        shortTitle: 'தமிழ்நாடு மாற்றுத்திறனாளி ஓய்வூதியம்',
        department: 'தமிழ்நாடு அரசு (சமூக நலம் / மாற்றுத்திறனாளிகள் நலத் துறை)',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: '40%+ மாற்றுத்திறனாளிகள் (18+ வயது)',
        summary:
          '40% மற்றும் அதற்கு மேல் குறைபாடுடைய 18 வயதுக்கு மேற்பட்ட தமிழ்நாடு மாற்றுத்திறனாளிகளுக்கு மாதாந்திர ஓய்வூதியம் மற்றும் நல உதவி.',
        simpleEligibilityExplanation:
          'தமிழ்நாட்டில் வசிக்கும் 18 வயதுக்கு மேற்பட்ட 40% மற்றும் அதற்கு மேல் மாற்றுத்திறனாளி சான்று உள்ளவர்கள் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          '18 வயது அல்லது அதற்கு மேற்பட்ட தமிழ்நாடு குடிமகனாக இருக்க வேண்டும்.',
          '40% அல்லது அதற்கு மேற்பட்ட மாற்றுத்திறனாளி சான்று பெற்றிருக்க வேண்டும்.',
          'அரசு ஊழியர்கள் தகுதியற்றவர்கள்; வருமான வரம்பு விதிகள் பொருந்தும்.',
        ],
        benefits: [
          'myScheme தமிழ்நாடு பதிவின்படி மாதம் ₹1,000 ஓய்வூதியம்.',
          'பொங்கல் மற்றும் தீபாவளி உடை மற்றும் அங்கன்வாடி மூலம் அரிசி.',
        ],
        requiredDocuments: [
          'UDID அட்டை / 40%+ மாற்றுத்திறனாளி சான்றிதழ்',
          'ஆதார் மற்றும் ஸ்மார்ட் குடும்ப அட்டை',
          'வருமானச் சான்று மற்றும் வங்கிப் புத்தகம்',
        ],
        applicationProcess: [
          'தமிழ்நாடு இ-சேவை மையம் (CSC) அல்லது மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலகம் மூலம் விண்ணப்பிக்கவும்.',
        ],
        keywords: ['மாற்றுத்திறனாளி', 'daps', 'udid', 'தமிழ்நாடு'],
      },
      'kn-IN': {
        name: 'ವಿಶೇಷಚೇತನರ ಪಿಂಚಣಿ ಯೋಜನೆ (ತಮಿಳುನಾಡು)',
        shortTitle: 'ತಮಿಳುನಾಡು ವಿಶೇಷಚೇತನ ಪಿಂಚಣಿ',
        department: 'ತಮಿಳುನಾಡು ಸರ್ಕಾರ (ವಿಶೇಷಚೇತನರ ಕಲ್ಯಾಣ ಇಲಾಖೆ)',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: '40%+ ಅಂಗವಿಕಲತೆ ಉಳ್ಳವರು (18+ ವರ್ಷ)',
        summary:
          'ತಮಿಳುನಾಡಿನಲ್ಲಿ 40% ಅಥವಾ ಹೆಚ್ಚಿನ ಅಂಗವಿಕಲತೆ ಹೊಂದಿರುವ 18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ಮಾಸಿಕ ಪಿಂಚಣಿ ನೆರವು.',
        simpleEligibilityExplanation:
          '40%+ ಅಂಗವಿಕಲ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರುವ ತಮಿಳುನಾಡಿನ 18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          '18 ವರ್ಷ ಮತ್ತು ಮೇಲ್ಪಟ್ಟ ತಮಿಳುನಾಡು ನಿವಾಸಿಯಾಗಿರಬೇಕು.',
          '40% ಅಥವಾ ಹೆಚ್ಚಿನ ಅಂಗವಿಕಲತೆ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರಬೇಕು.',
        ],
        benefits: [
          'myScheme ದಾಖಲೆ ಪ್ರಕಾರ ತಿಂಗಳಿಗೆ ₹1,000 ಪಿಂಚಣಿ, ಹಬ್ಬದ ಬಟ್ಟೆ ಮತ್ತು ಅಕ್ಕಿ ಬೆಂಬಲ.',
        ],
        requiredDocuments: [
          'UDID ಕಾರ್ಡ್ / ಅಂಗವಿಕಲ ಪ್ರಮಾಣಪತ್ರ (40%+)',
          'ಆಧಾರ್ ಮತ್ತು ಸ್ಮಾರ್ಟ್ ಪಡಿತರ ಚೀಟಿ',
          'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್',
        ],
        applicationProcess: [
          'e-Sevai (CSC) ಅಥವಾ ಜಿಲ್ಲಾ ಕಚೇರಿ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
        ],
        keywords: ['daps', 'udid', 'disability', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'दिव्यांगजन पेंशन योजना (तमिलनाडु)',
        shortTitle: 'तमिलनाडु दिव्यांग पेंशन',
        department: 'तमिलनाडु सरकार (दिव्यांगजन कल्याण / समाज कल्याण विभाग)',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: '40%+ दिव्यांगजन (18+ वर्ष)',
        summary:
          'तमिलनाडु के 40% या उससे अधिक दिव्यांगता वाले वयस्क नागरिकों के लिए मासिक पेंशन और कल्याण सहायता।',
        simpleEligibilityExplanation:
          'तमिलनाडु निवासी जिनकी आयु 18+ है और जिनके पास 40% या अधिक दिव्यांगता प्रमाण पत्र है, आवेदन कर सकते हैं।',
        eligibilityRules: [
          '18 वर्ष या अधिक आयु का तमिलनाडु निवासी।',
          '40% या अधिक दिव्यांगता प्रमाण पत्र अनिवार्य।',
        ],
        benefits: [
          'myScheme तमिलनाडु विवरण के अनुसार ₹1,000 प्रति माह पेंशन व पर्व सहायता।',
        ],
        requiredDocuments: [
          'UDID कार्ड / 40%+ दिव्यांगता प्रमाण पत्र',
          'आधार व स्मार्ट राशन कार्ड',
          'बैंक पासबुक विवरण',
        ],
        applicationProcess: [
          'तमिलनाडु e-Sevai (CSC) या जिला कार्यालय के माध्यम से आवेदन करें।',
        ],
        keywords: ['daps', 'udid', 'तमिलनाडु दिव्यांग पेंशन'],
      },
    },
  },
  {
    id: 'tn-pudhumai-penn',
    slug: 'pudhumai-penn-higher-education-scheme',
    category: 'student_scholarships',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['students', 'women_and_mothers'],
    supportsVoiceDraft: true,
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      requiredGender: 'female',
      requiresStudent: true,
      requiredTraits: ['tn_govt_school_student'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/pudhumai-penn-scheme',
      applicationUrl:
        'https://tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/pudhumai-penn',
      sourceAuthority:
        'Social Welfare & Women Empowerment Dept., Govt. of Tamil Nadu (myScheme / TNSW)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme (Pudhumai Penn)',
        shortTitle: 'Pudhumai Penn Higher Education Scheme',
        department: 'Social Welfare and Women Empowerment Department, Government of Tamil Nadu',
        coverageLabel: 'Tamil Nadu (All Districts)',
        beneficiaryLabel: 'Girl Students Entering Higher Education',
        summary:
          'Monthly direct financial incentive encouraging girl students from government and eligible Tamil-medium aided schools in Tamil Nadu to complete college, diploma, or ITI education.',
        simpleEligibilityExplanation:
          'Female students who studied continuously from Class 6 to Class 12 in Tamil Nadu Government schools (including expanded govt-aided Tamil medium) and joined recognized UG/diploma/ITI courses.',
        eligibilityRules: [
          'Applicant must be a girl student.',
          'Must have studied continuously from Class 6 to Class 12 in Tamil Nadu Government schools (expanded per TN orders to government-aided Tamil medium schools).',
          'Must be enrolled in a recognized UG degree, diploma, ITI, or professional course.',
        ],
        benefits: [
          'Monthly financial assistance of ₹1,000 paid directly via DBT until completion of the recognized undergraduate/diploma course.',
        ],
        requiredDocuments: [
          'EMIS / School study verification (Classes 6–12)',
          'College / Institution bonafide enrollment details',
          'Aadhaar-seeded student bank account details',
        ],
        applicationProcess: [
          'Verification and registration are submitted through your higher education institution nodal officer on penkalvi.tn.gov.in / UMIS.',
        ],
        keywords: ['pudhumai penn', 'girl students', 'scholarship', 'penkalvi', 'tamil nadu'],
      },
      'ta-IN': {
        name: 'மூவலூர் இராமாமிர்தம் அம்மையார் உயர்கல்வி உறுதித் திட்டம் (புதுமைப் பெண்)',
        shortTitle: 'புதுமைப் பெண் உயர்கல்வித் திட்டம்',
        department: 'சமூக நலன் மற்றும் மகளிர் உரிமைத் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: 'உயர்கல்வி பயிலும் மாணவிகள்',
        summary:
          'அரசுப் பள்ளிகளில் பயின்று கல்லூரி, டிப்ளமோ அல்லது ITI உயர்கல்வியில் சேரும் மாணவிகளுக்கு மாதந்தோறும் ₹1,000 வழங்கும் திட்டம்.',
        simpleEligibilityExplanation:
          '6 முதல் 12-ம் வகுப்பு வரை தமிழ்நாடு அரசுப் பள்ளிகளில் (மற்றும் தமிழ் வழி அரசு உதவி பெறும் பள்ளிகளில்) படித்து உயர்கல்வியில் சேர்ந்த மாணவிகள் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          'விண்ணப்பதாரர் மாணவியாக இருக்க வேண்டும்.',
          '6 முதல் 12-ம் வகுப்பு வரை அரசுப் பள்ளியில் (விரிவாக்கப்பட்ட விதிகளின்படி) பயின்றிருக்க வேண்டும்.',
          'அங்கீகரிக்கப்பட்ட இளங்கலை, டிப்ளமோ அல்லது ITI படிப்பில் சேர்ந்திருக்க வேண்டும்.',
        ],
        benefits: [
          'உயர்கல்வி முடியும் வரை மாணவியின் வங்கிக் கணக்கில் மாதம் ₹1,000 நேரடியாக வரவு வைக்கப்படும்.',
        ],
        requiredDocuments: [
          'EMIS பள்ளிப் படிப்பு சரிபார்ப்பு (6–12)',
          'கல்லூரி சேர்க்கை / போனபைட் விவரம்',
          'ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு',
        ],
        applicationProcess: [
          'பயிலும் கல்லூரியின் ஒருங்கிணைப்பாளர் மூலம் penkalvi.tn.gov.in / UMIS தளத்தில் பதிவு செய்யப்படும்.',
        ],
        keywords: ['புதுமைப் பெண்', 'pudhumai penn', 'penkalvi', 'கல்வி உதவி'],
      },
      'kn-IN': {
        name: 'ಮೂವಲೂರ್ ರಾಮಾಮೃತಂ ಅಮ್ಮೈಯಾರ್ ಉನ್ನತ ಶಿಕ್ಷಣ ಭರವಸೆ ಯೋಜನೆ (ಪುದುಮೈ ಪೆಣ್)',
        shortTitle: 'ಪುದುಮೈ ಪೆಣ್ ಉನ್ನತ ಶಿಕ್ಷಣ ಯೋಜನೆ',
        department: 'ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ತಮಿಳುನಾಡು ಸರ್ಕಾರ',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: 'ಉನ್ನತ ಶಿಕ್ಷಣದ ವಿದ್ಯಾರ್ಥಿನಿಯರು',
        summary:
          'ತಮಿಳುನಾಡಿನ ಸರ್ಕಾರಿ ಶಾಲೆಗಳಲ್ಲಿ ಓದಿ ಕಾಲೇಜು ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಸೇರುವ ವಿದ್ಯಾರ್ಥಿನಿಯರಿಗೆ ತಿಂಗಳಿಗೆ ₹1,000 ನೆರವು.',
        simpleEligibilityExplanation:
          '6 ರಿಂದ 12ನೇ ತರಗತಿವರೆಗೆ ತಮಿಳುನಾಡು ಸರ್ಕಾರಿ ಶಾಲೆಯಲ್ಲಿ ಓದಿ ಪದವಿ/ಡಿಪ್ಲೊಮಾ/ITI ಸೇರಿದ ವಿದ್ಯಾರ್ಥಿನಿಯರು ಅರ್ಹರು.',
        eligibilityRules: [
          'ವಿದ್ಯಾರ್ಥಿನಿ 6–12 ತರಗತಿಯನ್ನು ತಮಿಳುನಾಡು ಸರ್ಕಾರಿ ಶಾಲೆಯಲ್ಲಿ ಓದಿರಬೇಕು.',
          'ಮಾನ್ಯತೆ ಪಡೆದ ಉನ್ನತ ಶಿಕ್ಷಣ ಕೋರ್ಸ್‌ನಲ್ಲಿ ದಾಖಲಾಗಿರಬೇಕು.',
        ],
        benefits: ['ಪದವಿ/ಡಿಪ್ಲೊಮಾ ಮುಗಿಯುವವರೆಗೆ ತಿಂಗಳಿಗೆ ₹1,000 ನೇರ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆ.'],
        requiredDocuments: ['EMIS ಶಾಲಾ ದಾಖಲೆ', 'ಕಾಲೇಜು ದಾಖಲಾತಿ ವಿವರ', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರ'],
        applicationProcess: ['ಕಾಲೇಜು ನೋಡಲ್ ಅಧಿಕಾರಿ ಮೂಲಕ penkalvi.tn.gov.in ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಲಾಗುತ್ತದೆ.'],
        keywords: ['pudhumai penn', 'student scholarship', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'मूवलूर रामामिरथम अम्मैयार उच्च शिक्षा आश्वासन योजना (पुदुमै पेन्न)',
        shortTitle: 'पुदुमै पेन्न उच्च शिक्षा योजना',
        department: 'समाज कल्याण एवं महिला अधिकारिता विभाग, तमिलनाडु सरकार',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: 'उच्च शिक्षा में नामांकित छात्राएं',
        summary:
          'तमिलनाडु के सरकारी स्कूलों से पढ़कर कॉलेज, डिप्लोमा या ITI में दाखिला लेने वाली छात्राओं को प्रति माह ₹1,000 की छात्रवृत्ति।',
        simpleEligibilityExplanation:
          'कक्षा 6 से 12 तक तमिलनाडु सरकारी स्कूल में पढ़कर उच्च शिक्षा में नामांकित छात्राएं इस योजना के लिए पात्र हैं।',
        eligibilityRules: [
          'छात्रा ने कक्षा 6 से 12 तक तमिलनाडु सरकारी स्कूल में अध्ययन किया हो।',
          'मान्यता प्राप्त स्नातक, डिप्लोमा या ITI पाठ्यक्रम में नामांकित हो।',
        ],
        benefits: ['पाठ्यक्रम पूर्ण होने तक ₹1,000 प्रति माह सीधे बैंक खाते में।'],
        requiredDocuments: ['EMIS स्कूल सत्यापन', 'कॉलेज नामांकन विवरण', 'आधार-लिंक्ड बैंक खाता'],
        applicationProcess: ['अपने कॉलेज नोडल अधिकारी के माध्यम से penkalvi.tn.gov.in पोर्टल पर पंजीकरण कराएं।'],
        keywords: ['pudhumai penn', 'छात्रवृत्ति', 'तमिलनाडु'],
      },
    },
  },
  {
    id: 'tn-mrmbs',
    slug: 'tamil-nadu-dr-muthulakshmi-reddy-maternity-scheme',
    category: 'women_and_child_welfare',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['women_and_mothers'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: false,
      allowedStates: ['TN'],
      minAge: 19,
      requiredGender: 'female',
      requiredTraits: ['pregnant_or_lactating'],
      localVerificationChecks: ['picme_rch'],
    },
    sourceMetadata: {
      sourceUrl: 'https://nhm.tn.gov.in/picmee/',
      applicationUrl: 'https://nhm.tn.gov.in/maternal-health/',
      sourceAuthority: 'Health & Family Welfare Department / NHM Tamil Nadu (PICME)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'partially_verified',
      lifecycleStatus: 'active',
      benefitsVerified: false,
    },
    translations: {
      'en-IN': {
        name: 'Dr. Muthulakshmi Reddy Maternity Benefit Scheme (MRMBS)',
        shortTitle: 'Dr. Muthulakshmi Reddy Maternity Scheme',
        department: 'Health and Family Welfare Department, Government of Tamil Nadu',
        coverageLabel: 'Tamil Nadu (All Districts)',
        beneficiaryLabel: 'Pregnant Women (First & Second Child)',
        summary:
          'Tamil Nadu maternity nutrition and cash support scheme linked with PICME antenatal registration through government health centers.',
        simpleEligibilityExplanation:
          'Pregnant women in Tamil Nadu aged 19 or older expecting their first or second child can register early with the Village/Urban Health Nurse (PICME).',
        eligibilityRules: [
          'Beneficiary must be 19 years of age or older.',
          'Applicable for first or second pregnancy with timely PICME registration and antenatal checkups.',
        ],
        benefits: null,
        requiredDocuments: [
          'PICME registration number',
          'Mother and Child Protection card',
          'Aadhaar-linked bank passbook and address proof',
        ],
        applicationProcess: [
          'Register with your local Village Health Nurse / Urban Health Nurse / Government Primary Health Centre under PICME.',
        ],
        keywords: ['muthulakshmi reddy', 'mrmbs', 'maternity', 'picme', 'tamil nadu'],
      },
      'ta-IN': {
        name: 'டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவித் திட்டம் (MRMBS)',
        shortTitle: 'முத்துலட்சுமி ரெட்டி மகப்பேறு திட்டம்',
        department: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: 'கர்ப்பிணிப் பெண்கள் (முதல் மற்றும் இரண்டாவது குழந்தை)',
        summary:
          'அரசு சுகாதார நிலையங்கள் மற்றும் PICME பதிவு மூலம் கர்ப்பிணிப் பெண்களுக்கு மகப்பேறு நிதி மற்றும் ஊட்டச்சத்து உதவி வழங்கும் தமிழ்நாடு திட்டம்.',
        simpleEligibilityExplanation:
          '19 வயதுக்கு மேற்பட்ட கர்ப்பிணிப் பெண்கள் கிராம சுகாதார செவிலியர் (VHN) மூலம் PICME பதிவு செய்து பயன்பெறலாம்.',
        eligibilityRules: [
          '19 வயது அல்லது அதற்கு மேற்பட்டவராக இருக்க வேண்டும்.',
          'முதல் மற்றும் இரண்டாவது மகப்பேறுக்கும் PICME பதிவுடன் பொருந்தும்.',
        ],
        benefits: null,
        requiredDocuments: [
          'PICME பதிவு எண்',
          'தாய் சேய் நல அட்டை',
          'வங்கிக் கணக்குப் புத்தகம் மற்றும் அடையாளச் சான்று',
        ],
        applicationProcess: [
          'அருகிலுள்ள அரசு ஆரம்ப சுகாதார நிலையம் அல்லது கிராம சுகாதார செவிலியரிடம் PICME பதிவு செய்யவும்.',
        ],
        keywords: ['முத்துலட்சுமி ரெட்டி', 'mrmbs', 'picme', 'மகப்பேறு'],
      },
      'kn-IN': {
        name: 'ಡಾ. ಮುತ್ತುಲಕ್ಷ್ಮಿ ರೆಡ್ಡಿ ಮಾತೃತ್ವ ನೆರವು ಯೋಜನೆ (MRMBS)',
        shortTitle: 'ಮುತ್ತುಲಕ್ಷ್ಮಿ ರೆಡ್ಡಿ ಮಾತೃತ್ವ ಯೋಜನೆ',
        department: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ತಮಿಳುನಾಡು ಸರ್ಕಾರ',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: 'ಗರ್ಭಿಣಿ ಮಹಿಳೆಯರು (ಮೊದಲ ಮತ್ತು ಎರಡನೇ ಮಗು)',
        summary:
          'ತಮಿಳುನಾಡಿನಲ್ಲಿ PICME ನೋಂದಣಿ ಮೂಲಕ ಗರ್ಭಿಣಿಯರಿಗೆ ಪೌಷ್ಟಿಕತೆ ಮತ್ತು ಆರ್ಥಿಕ ನೆರವು ನೀಡುವ ರಾಜ್ಯ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          '19 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ತಮಿಳುನಾಡಿನ ಗರ್ಭಿಣಿ ಮಹಿಳೆಯರು ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ PICME ನೋಂದಣಿ ಮಾಡಿಸಬೇಕು.',
        eligibilityRules: ['19 ವರ್ಷ ಅಥವಾ ಮೇಲ್ಪಟ್ಟಿರಬೇಕು ಹಾಗೂ ಮೊದಲ/ಎರಡನೇ ಗರ್ಭಧಾರಣೆಗೆ PICME ನೋಂದಣಿ ಅಗತ್ಯ.'],
        benefits: null,
        requiredDocuments: ['PICME ನೋಂದಣಿ ಸಂಖ್ಯೆ', 'ತಾಯಿ-ಮಗು ರಕ್ಷಣಾ ಕಾರ್ಡ್', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
        applicationProcess: ['ಸ್ಥಳೀಯ ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಕೇಂದ್ರ ಅಥವಾ ಆರೋಗ್ಯ ದಾದಿಯರ ಬಳಿ PICME ನೋಂದಾಯಿಸಿ.'],
        keywords: ['mrmbs', 'picme', 'maternity', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'डॉ. मुत्तुलक्ष्मी रेड्डी मातृत्व सहायता योजना (MRMBS)',
        shortTitle: 'मुत्तुलक्ष्मी रेड्डी मातृत्व योजना',
        department: 'स्वास्थ्य एवं परिवार कल्याण विभाग, तमिलनाडु सरकार',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: 'गर्भवती महिलाएं (पहली व दूसरी संतान)',
        summary:
          'तमिलनाडु में सरकारी स्वास्थ्य केंद्रों व PICME पंजीकरण से जुड़ी मातृत्व पोषण एवं सहायता योजना।',
        simpleEligibilityExplanation:
          '19 वर्ष या अधिक आयु की तमिलनाडु निवासी गर्भवती महिलाएं स्वास्थ्य केंद्र में PICME पंजीकरण कराकर लाभ ले सकती हैं।',
        eligibilityRules: ['आयु 19 वर्ष या अधिक तथा पहली/दूसरी गर्भावस्था के लिए PICME पंजीकरण आवश्यक।'],
        benefits: null,
        requiredDocuments: ['PICME पंजीकरण संख्या', 'मातृ एवं शिशु कार्ड', 'बैंक पासबुक'],
        applicationProcess: ['नजदीकी सरकारी प्राथमिक स्वास्थ्य केंद्र / स्वास्थ्य नर्स के पास PICME पंजीकरण कराएं।'],
        keywords: ['mrmbs', 'picme', 'तमिलनाडु मातृत्व योजना'],
      },
    },
  },
  {
    id: 'tn-cmchis',
    slug: 'tamil-nadu-cm-comprehensive-health-insurance-scheme',
    category: 'healthcare_assistance',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['families_and_low_income'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      maxAnnualIncomeInr: 120000,
      localVerificationChecks: ['tn_ration_card'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.cmchistn.com/eligibility_en.php',
      applicationUrl: 'https://www.cmchistn.com/',
      sourceAuthority: 'Health & Family Welfare Dept., Tamil Nadu (CMCHIS Official Portal)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Chief Minister’s Comprehensive Health Insurance Scheme (CMCHIS)',
        shortTitle: 'Tamil Nadu CMCHIS Health Insurance',
        department: 'Health & Family Welfare Department, Government of Tamil Nadu',
        coverageLabel: 'Tamil Nadu (All Districts · Empanelled Hospitals)',
        beneficiaryLabel: 'Eligible Resident Families of Tamil Nadu',
        summary:
          'Flagship Tamil Nadu health insurance program integrated with PM-JAY providing cashless hospitalisation and surgical treatment across empanelled hospitals.',
        simpleEligibilityExplanation:
          'Resident families listed on a Tamil Nadu Family Ration Card meeting state income guidelines receive cashless medical coverage up to ₹5,00,000 per family per year.',
        eligibilityRules: [
          'Family must permanently reside in Tamil Nadu and be listed on a Tamil Nadu Family Ration Card.',
          'Annual family income must fall within prescribed state limits (VAO income certificate verification).',
        ],
        benefits: [
          'Cashless hospitalization coverage up to ₹5,00,000 per family per year across empanelled government and private hospitals.',
          'Covers specified surgical, medical, diagnostic, and follow-up treatment packages.',
        ],
        requiredDocuments: [
          'Tamil Nadu Smart Family Ration Card',
          'Income certificate issued by Village Administrative Officer (VAO) / competent authority',
          'Aadhaar cards of eligible family members',
        ],
        applicationProcess: [
          'Obtain VAO income verification and enroll at designated District Collectorate CMCHIS kiosks or check hospitals on cmchistn.com.',
        ],
        keywords: ['cmchis', 'health insurance', 'tamil nadu hospital', 'cashless treatment'],
      },
      'ta-IN': {
        name: 'முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம் (CMCHIS)',
        shortTitle: 'தமிழ்நாடு CMCHIS மருத்துவக் காப்பீடு',
        department: 'மக்கள் நல்வாழ்வு மற்றும் குடும்ப நலத் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: 'தமிழ்நாட்டின் தகுதியான குடும்பங்கள்',
        summary:
          'தமிழ்நாட்டில் தகுதியான குடும்பங்களுக்கு அங்கீகரிக்கப்பட்ட அரசு மற்றும் தனியார் மருத்துவமனைகளில் ஆண்டுக்கு ₹5,00,000 வரை கட்டணமில்லா சிகிச்சை.',
        simpleEligibilityExplanation:
          'தமிழ்நாடு குடும்ப அட்டை மற்றும் வருமானச் சான்று கொண்ட தகுதியான குடும்பங்கள் ஆண்டுக்கு ₹5 லட்சம் வரை கட்டணமில்லா மருத்துவக் காப்பீடு பெறலாம்.',
        eligibilityRules: [
          'தமிழ்நாடு குடும்ப அட்டையில் குடும்ப உறுப்பினர்களின் பெயர் இருக்க வேண்டும்.',
          'அரசின் வருமான வரம்பிற்குள் உள்ள குடும்பங்களாக இருக்க வேண்டும்.',
        ],
        benefits: [
          'ஒரு குடும்பத்திற்கு ஆண்டுக்கு ₹5,00,000 வரை கட்டணமில்லா அறுவை சிகிச்சை மற்றும் மருத்துவ சிகிச்சை.',
        ],
        requiredDocuments: [
          'தமிழ்நாடு குடும்ப அட்டை',
          'VAO / வருவாய் அலுவலர் வழங்கிய வருமானச் சான்றிதழ்',
          'குடும்ப உறுப்பினர்களின் ஆதார் அட்டை',
        ],
        applicationProcess: [
          'மாவட்ட ஆட்சியர் அலுவலக காப்பீட்டு மையத்தில் பதிவு செய்யவும்; விவரங்களுக்கு cmchistn.com பார்க்கவும்.',
        ],
        keywords: ['cmchis', 'மருத்துவக் காப்பீடு', 'தமிழ்நாடு'],
      },
      'kn-IN': {
        name: 'ಮುಖ್ಯಮಂತ್ರಿಗಳ ಸಮಗ್ರ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ (CMCHIS – ತಮಿಳುನಾಡು)',
        shortTitle: 'ತಮಿಳುನಾಡು CMCHIS ಆರೋಗ್ಯ ವಿಮೆ',
        department: 'ಆರೋಗ್ಯ ಮತ್ತು ಕುಟುಂಬ ಕಲ್ಯಾಣ ಇಲಾಖೆ, ತಮಿಳುನಾಡು ಸರ್ಕಾರ',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: 'ತಮಿಳುನಾಡಿನ ಅರ್ಹ ಕುಟುಂಬಗಳು',
        summary:
          'ತಮಿಳುನಾಡಿನ ಅರ್ಹ ಕುಟುಂಬಗಳಿಗೆ ಪ್ರತಿ ವರ್ಷ ₹5,00,000 ವರೆಗೆ ನಗದು ರಹಿತ ಆಸ್ಪತ್ರೆ ಚಿಕಿತ್ಸೆ ನೀಡುವ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'ತಮಿಳುನಾಡು ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ನಿಗದಿತ ಆದಾಯ ಮಿತಿಯೊಳಗಿರುವ ಕುಟುಂಬಗಳು ನೋಂದಾಯಿತ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ ಪಡೆಯಬಹುದು.',
        eligibilityRules: [
          'ತಮಿಳುನಾಡು ಕುಟುಂಬ ಪಡಿತರ ಚೀಟಿಯಲ್ಲಿ ಹೆಸರಿರಬೇಕು.',
          'ರಾಜ್ಯ ಆದಾಯ ಮಿತಿ ಪ್ರಮಾಣಪತ್ರ ಹೊಂದಿರಬೇಕು.',
        ],
        benefits: ['ಪ್ರತಿ ಕುಟುಂಬಕ್ಕೆ ವರ್ಷಕ್ಕೆ ₹5,00,000 ವರೆಗೆ ನಗದು ರಹಿತ ಚಿಕಿತ್ಸೆ.'],
        requiredDocuments: ['ತಮಿಳುನಾಡು ಪಡಿತರ ಚೀಟಿ', 'VAO ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'ಆಧಾರ್ ಕಾರ್ಡ್'],
        applicationProcess: ['ಜಿಲ್ಲಾಧಿಕಾರಿ ಕಚೇರಿ CMCHIS ಕೇಂದ್ರಗಳಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ (cmchistn.com).'],
        keywords: ['cmchis', 'health insurance', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना (CMCHIS – तमिलनाडु)',
        shortTitle: 'तमिलनाडु CMCHIS स्वास्थ्य बीमा',
        department: 'स्वास्थ्य एवं परिवार कल्याण विभाग, तमिलनाडु सरकार',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: 'तमिलनाडु के पात्र निवासी परिवार',
        summary:
          'तमिलनाडु के पात्र परिवारों को सूचीबद्ध अस्पतालों में प्रति वर्ष ₹5,00,000 तक कैशलेस इलाज प्रदान करने वाली स्वास्थ्य बीमा योजना।',
        simpleEligibilityExplanation:
          'तमिलनाडु राशन कार्ड धारक और राज्य आय सीमा के भीतर आने वाले परिवार जिला कलेक्ट्रेट केंद्र से नामांकन करा सकते हैं।',
        eligibilityRules: [
          'परिवार तमिलनाडु राशन कार्ड में पंजीकृत होना चाहिए।',
          'निर्धारित राज्य आय सीमा प्रमाण आवश्यक है।',
        ],
        benefits: ['प्रति परिवार ₹5,00,000 प्रति वर्ष तक कैशलेस अस्पताल उपचार।'],
        requiredDocuments: ['तमिलनाडु राशन कार्ड', 'VAO आय प्रमाण पत्र', 'आधार कार्ड'],
        applicationProcess: ['जिला कलेक्ट्रेट स्थित CMCHIS केंद्र में पंजीकरण कराएं (cmchistn.com)।'],
        keywords: ['cmchis', 'तमिलनाडु स्वास्थ्य बीमा', 'health insurance'],
      },
    },
  },
  {
    id: 'tn-kalaignar-kanavu-illam',
    slug: 'kalaignar-kanavu-illam-rural-housing',
    category: 'housing_assistance',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'rural_districts_only',
    beneficiaryGroups: ['rural_households', 'families_and_low_income'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      ruralOnly: true,
      localVerificationChecks: ['secc_awaas_list', 'patta_ownership'],
    },
    sourceMetadata: {
      sourceUrl:
        'https://tnrd.tn.gov.in/rdweb_newsite/project/reports/Public/public_page_table_content_details_view.php?tabular_content_id=MjY5&page_id=Ng%3D%3D',
      applicationUrl:
        'https://tnrd.tn.gov.in/project/go_files/3_831_2024_70ADDLGUIDELINE_en.pdf',
      sourceAuthority: 'Rural Development & Panchayat Raj Department, Tamil Nadu (TNRD)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'verified',
      lifecycleStatus: 'active',
      benefitsVerified: true,
    },
    translations: {
      'en-IN': {
        name: 'Kalaignarin Kanavu Illam (Rural Concrete Housing Scheme)',
        shortTitle: 'Kalaignarin Kanavu Illam',
        department: 'Rural Development and Panchayat Raj Department, Government of Tamil Nadu',
        coverageLabel: 'Rural Areas Across Tamil Nadu',
        beneficiaryLabel: 'Eligible Rural Hut-Dwelling / Houseless Families',
        summary:
          'Tamil Nadu rural housing scheme replacing thatched huts and mud dwellings with safe reinforced concrete (RCC) pucca houses.',
        simpleEligibilityExplanation:
          'Rural Tamil Nadu families in verified Housing-for-All lists living in huts without permanent concrete homes receive support through local Gram Panchayats.',
        eligibilityRules: [
          'Must be an eligible rural household in Tamil Nadu listed in verified Housing-for-All / Gram Sabha survey records living in a thatched/kutcha structure.',
          'Applicant must possess a valid house-site Patta (or free house-site Patta arranged via District Administration for eligible landless families).',
        ],
        benefits: [
          'Total unit allocation of ₹3.50 lakh for constructing a permanent house of at least 360 sq. ft. (minimum 300 sq. ft. RCC roof).',
          'Integrated MGNREGS labour days (90 person-days for house + 10 for IHHL) and Swachh Bharat Mission toilet grant.',
        ],
        requiredDocuments: [
          'Housing-for-All / Gram Sabha household verification',
          'House-site Patta / land ownership record',
          'Family Smart Ration Card, Aadhaar, and Bank account details',
        ],
        applicationProcess: [
          'Beneficiaries are verified locally by Village Panchayats, Gram Sabhas, and Panchayat Union / DRDA offices; guidelines are published on tnrd.tn.gov.in.',
        ],
        keywords: ['kalaignar kanavu illam', 'housing', 'tnrd', 'rural house', 'tamil nadu'],
      },
      'ta-IN': {
        name: 'கலைஞரின் கனவு இல்லம் (கிராமப்புற கான்கிரீட் வீடு திட்டம்)',
        shortTitle: 'கலைஞரின் கனவு இல்லம்',
        department: 'ஊரக வளர்ச்சி மற்றும் ஊராட்சித் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு கிராமப்புறப் பகுதிகள்',
        beneficiaryLabel: 'குடிசை வீடுகளில் வாழும் கிராமப்புற குடும்பங்கள்',
        summary:
          'குடிசையில்லா தமிழ்நாடு இலக்கின் கீழ் கிராமப்புறக் குடும்பங்களுக்குப் பாதுகாப்பான கான்கிரீட் (RCC) வீடுகள் கட்ட ₹3.50 லட்சம் மதிப்பிலான திட்டம்.',
        simpleEligibilityExplanation:
          'அனைவருக்கும் வீடு கணக்கெடுப்பில் உள்ள பட்டா வைத்திருக்கும் (அல்லது மாவட்ட நிர்வாகம் மூலம் இலவச பட்டா பெறும்) கிராமப்புற குடும்பங்களுக்குப் பயன்படும்.',
        eligibilityRules: [
          'அனைவருக்கும் வீடு கணக்கெடுப்பு மற்றும் கிராம சபை பட்டியலில் சரிபார்க்கப்பட்ட கிராமப்புறக் குடும்பம்.',
          'வீட்டுமனைப் பட்டா இருக்க வேண்டும் (நிலமற்றவர்களுக்கு மாவட்ட ஆட்சியர் மூலம் பட்டா).',
        ],
        benefits: [
          'குறைந்தபட்சம் 360 சதுர அடி (300 சதுர அடி RCC கூரை) வீடு கட்ட ₹3.50 லட்சம் அலகுத் தொகை.',
          'MGNREGS வேலை நாட்கள் மற்றும் கழிப்பறை மானிய ஒருங்கிணைப்பு.',
        ],
        requiredDocuments: [
          'கிராம சபை / அனைவருக்கும் வீடு சரிபார்ப்பு',
          'வீட்டுமனைப் பட்டா',
          'குடும்ப அட்டை மற்றும் வங்கிக் கணக்கு விவரம்',
        ],
        applicationProcess: [
          'கிராம ஊராட்சி, கிராம சபை மற்றும் வட்டார வளர்ச்சி அலுவலகம் மூலம் தேர்வு செய்யப்படுகிறது (tnrd.tn.gov.in).',
        ],
        keywords: ['கலைஞரின் கனவு இல்லம்', 'வீடு', 'tnrd', 'housing'],
      },
      'kn-IN': {
        name: 'ಕಲೈಞರಿನ್ ಕನವು ಇಲ್ಲಂ (ತಮಿಳುನಾಡು ಗ್ರಾಮೀಣ ವಸತಿ ಯೋಜನೆ)',
        shortTitle: 'ಕಲೈಞರಿನ್ ಕನವು ಇಲ್ಲಂ',
        department: 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಮತ್ತು ಪಂಚಾಯತ್ ರಾಜ್ ಇಲಾಖೆ, ತಮಿಳುನಾಡು',
        coverageLabel: 'ಗ್ರಾಮೀಣ ತಮಿಳುನಾಡು',
        beneficiaryLabel: 'ಗುಡಿಸಲು ನಿವಾಸಿ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳು',
        summary:
          'ತಮಿಳುನಾಡಿನ ಗ್ರಾಮೀಣ ಗುಡಿಸಲುಗಳನ್ನು ₹3.50 ಲಕ್ಷ ಘಟಕ ವೆಚ್ಚದಲ್ಲಿ ಶಾಶ್ವತ ಕಾಂಕ್ರೀಟ್ ಮನೆಗಳನ್ನಾಗಿ ಬದಲಾಯಿಸುವ ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'ಗ್ರಾಮ ಸಭೆ ಮತ್ತು ವಸತಿ ಸಮೀಕ್ಷೆಯಲ್ಲಿ ಅನುಮೋದಿತ ಪಟ್ಟಾ ಹೊಂದಿರುವ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗೆ ಈ ನೆರವು ಸಿಗುತ್ತದೆ.',
        eligibilityRules: [
          'ಗ್ರಾಮೀಣ ವಸತಿ ಸಮೀಕ್ಷೆ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಕುಟುಂಬ ಮತ್ತು ಮಾನ್ಯ ಮನೆ ಪಟ್ಟಾ ದಾಖಲೆ.',
        ],
        benefits: ['ಕನಿಷ್ಠ 360 ಚ.ಅಡಿ ಪಕ್ಕಾ ಮನೆ ನಿರ್ಮಾಣಕ್ಕೆ ₹3.50 ಲಕ್ಷ ಘಟಕ ವೆಚ್ಚ ಮತ್ತು MGNREGS ದಿನಗಳ ನೆರವು.'],
        requiredDocuments: ['ಗ್ರಾಮ ಸಭೆ ಅನುಮೋದನೆ', 'ಮನೆ ನಿವೇಶನ ಪಟ್ಟಾ', 'ಪಡಿತರ ಚೀಟಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರ'],
        applicationProcess: ['ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ಮತ್ತು ಪಂಚಾಯತ್ ಯೂನಿಯನ್ ಮೂಲಕ ಆಯ್ಕೆ ಮಾಡಲಾಗುತ್ತದೆ (tnrd.tn.gov.in).'],
        keywords: ['kanavu illam', 'housing', 'tnrd', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'कलैगनारिन कनवु इल्लम (तमिलनाडु ग्रामीण आवास योजना)',
        shortTitle: 'कलैगनारिन कनवु इल्लम',
        department: 'ग्रामीण विकास एवं पंचायत राज विभाग, तमिलनाडु सरकार',
        coverageLabel: 'ग्रामीण तमिलनाडु',
        beneficiaryLabel: 'झोपड़ी/कच्चे घरों में रहने वाले ग्रामीण परिवार',
        summary:
          'तमिलनाडु के ग्रामीण क्षेत्रों में झोपड़ियों की जगह पक्के कंक्रीट (RCC) घर बनाने के लिए ₹3.50 लाख इकाई लागत वाली राज्य आवास योजना।',
        simpleEligibilityExplanation:
          'ग्राम सभा और आवास सर्वेक्षण में सत्यापित तथा वैध भूमि पट्टा धारक ग्रामीण परिवारों को इस योजना का लाभ मिलता है।',
        eligibilityRules: [
          'हाउसिंग-फॉर-ऑल सूची में शामिल और ग्राम सभा द्वारा सत्यापित ग्रामीण परिवार।',
          'वैध भूमि पट्टा (भूमिहीनों के लिए जिला प्रशासन द्वारा निःशुल्क पट्टा सहायता)।',
        ],
        benefits: ['न्यूनतम 360 वर्ग फुट पक्के मकान के लिए ₹3.50 लाख इकाई लागत तथा मनरेगा श्रम अभिसरण।'],
        requiredDocuments: ['ग्राम सभा सत्यापन', 'गृह-स्थल पट्टा', 'राशन कार्ड व बैंक खाता विवरण'],
        applicationProcess: ['ग्राम पंचायत, ग्राम सभा व पंचायत यूनियन कार्यालय के माध्यम से चयन होता है (tnrd.tn.gov.in)।'],
        keywords: ['kanavu illam', 'तमिलनाडु आवास योजना', 'tnrd'],
      },
    },
  },
  {
    id: 'tn-ueas',
    slug: 'tamil-nadu-unemployment-assistance-scheme',
    category: 'employment_and_livelihood',
    jurisdiction: 'state',
    stateCode: 'TN',
    districtScope: 'all_state_districts',
    beneficiaryGroups: ['students', 'persons_with_disabilities', 'families_and_low_income'],
    eligibilityMetadata: {
      hasSufficientVerifiedRules: true,
      allowedStates: ['TN'],
      minAge: 18,
      requiresUnemployed: true,
      maxAnnualIncomeInr: 72000,
      localVerificationChecks: ['employment_exchange_tenure'],
    },
    sourceMetadata: {
      sourceUrl: 'https://www.myscheme.gov.in/schemes/ueastn',
      applicationUrl: 'https://tnvelaivaaippu.gov.in/',
      sourceAuthority:
        'Department of Employment & Training, Govt. of Tamil Nadu (myScheme / Velaivaaippu)',
      lastVerifiedDate: '2026-11-30',
      verificationStatus: 'partially_verified',
      lifecycleStatus: 'active',
      benefitsVerified: false,
    },
    translations: {
      'en-IN': {
        name: 'Unemployment Assistance Scheme (Tamil Nadu)',
        shortTitle: 'TN Unemployment Allowance',
        department: 'Department of Employment and Training, Government of Tamil Nadu',
        coverageLabel: 'Tamil Nadu (All Districts)',
        beneficiaryLabel: 'Registered Unemployed Youth & Differently Abled Applicants',
        summary:
          'Temporary monthly stipend scheme by the Government of Tamil Nadu for unemployed citizens registered on District Employment Exchange live registers.',
        simpleEligibilityExplanation:
          'Unemployed Tamil Nadu residents waiting 5+ years on the Employment Exchange live register (1+ year for differently abled applicants) may apply.',
        eligibilityRules: [
          'General applicants must be registered continuously on the District Employment Exchange live register for 5 years or more.',
          'Annual family income must not exceed ₹72,000 for general candidates (no parental income/age cap reported for eligible differently abled candidates waiting 1+ year).',
        ],
        benefits: null,
        requiredDocuments: [
          'Employment Exchange Registration / Renewal Identity Card',
          'Educational qualification certificates & Proof of age',
          'Family income proof (as applicable) & Residence proof',
          'Bank passbook details',
        ],
        applicationProcess: [
          'Obtain the application form from your District Employment and Career Guidance Centre or follow official instructions via myScheme (ueastn).',
        ],
        keywords: ['unemployment allowance', 'ueastn', 'employment exchange', 'tamil nadu jobs'],
      },
      'ta-IN': {
        name: 'வேலையில்லா இளைஞர் உதவித்தொகைத் திட்டம் (தமிழ்நாடு)',
        shortTitle: 'தமிழ்நாடு வேலைவாய்ப்பற்றோர் உதவித்தொகை',
        department: 'வேலைவாய்ப்பு மற்றும் பயிற்சித் துறை, தமிழ்நாடு அரசு',
        coverageLabel: 'தமிழ்நாடு (அனைத்து மாவட்டங்களும்)',
        beneficiaryLabel: 'பதிவு செய்த வேலையில்லா இளைஞர்கள் & மாற்றுத்திறனாளிகள்',
        summary:
          'மாவட்ட வேலைவாய்ப்பு அலுவலகத்தில் பதிவு செய்து காத்திருக்கும் வேலையில்லா இளைஞர்களுக்கான தமிழ்நாடு அரசின் மாதாந்திர நிதியுதவித் திட்டம்.',
        simpleEligibilityExplanation:
          'வேலைவாய்ப்பு அலுவலகத்தில் 5 ஆண்டுகளுக்கு மேல் (மாற்றுத்திறனாளிகளுக்கு 1 ஆண்டுக்கு மேல்) பதிவில் உள்ளவர்கள் விண்ணப்பிக்கலாம்.',
        eligibilityRules: [
          'பொதுப் பிரிவினர் மாவட்ட வேலைவாய்ப்பு அலுவலகப் பதிவில் குறைந்தது 5 ஆண்டுகள் காத்திருக்க வேண்டும் (ஆண்டு குடும்ப வருமானம் ₹72,000-க்குள்).',
          'மாற்றுத்திறனாளிகள் குறைந்தது 1 ஆண்டு பதிவில் இருக்க வேண்டும்.',
        ],
        benefits: null,
        requiredDocuments: [
          'வேலைவாய்ப்பு அலுவலகப் பதிவு அட்டை',
          'கல்வித் தகுதி மற்றும் வயது சான்றிதழ்கள்',
          'வருமானச் சான்று மற்றும் வங்கிக் கணக்குப் புத்தகம்',
        ],
        applicationProcess: [
          'உங்கள் மாவட்ட வேலைவாய்ப்பு அலுவலகம் அல்லது myScheme (ueastn) வழிகாட்டுதல் மூலம் விண்ணப்பிக்கவும்.',
        ],
        keywords: ['வேலையில்லா உதவித்தொகை', 'ueastn', 'employment', 'தமிழ்நாடு'],
      },
      'kn-IN': {
        name: 'ನಿರುದ್ಯೋಗ ಸಹಾಯಧನ ಯೋಜನೆ (ತಮಿಳುನಾಡು)',
        shortTitle: 'ತಮಿಳುನಾಡು ನಿರುದ್ಯೋಗ ಭತ್ಯೆ',
        department: 'ಉದ್ಯೋಗ ಮತ್ತು ತರಬೇತಿ ಇಲಾಖೆ, ತಮಿಳುನಾಡು ಸರ್ಕಾರ',
        coverageLabel: 'ತಮಿಳುನಾಡು (ಎಲ್ಲಾ ಜಿಲ್ಲೆಗಳು)',
        beneficiaryLabel: 'ನೋಂದಾಯಿತ ನಿರುದ್ಯೋಗಿ ಯುವಕರು ಮತ್ತು ವಿಶೇಷಚೇತನರು',
        summary:
          'ಜಿಲ್ಲಾ ಉದ್ಯೋಗ ವಿನಿಮಯ ಕೇಂದ್ರದಲ್ಲಿ ದೀರ್ಘಕಾಲ ಕಾಯುತ್ತಿರುವ ನಿರುದ್ಯೋಗಿ ಅಭ್ಯರ್ಥಿಗಳಿಗೆ ತಮಿಳುನಾಡು ಸರ್ಕಾರದ ಮಾಸಿಕ ನೆರವು ಯೋಜನೆ.',
        simpleEligibilityExplanation:
          'ಉದ್ಯೋಗ ವಿನಿಮಯ ಕೇಂದ್ರದಲ್ಲಿ 5+ ವರ್ಷ (ವಿಶೇಷಚೇತನರಿಗೆ 1+ ವರ್ಷ) ನೋಂದಣಿ ಹೊಂದಿರುವವರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು.',
        eligibilityRules: [
          'ಸಾಮಾನ್ಯ ಅಭ್ಯರ್ಥಿಗಳು 5+ ವರ್ಷ ಉದ್ಯೋಗ ವಿನಿಮಯ ನೋಂದಣಿ ಮತ್ತು ₹72,000 ಒಳಗಿನ ಕುಟುಂಬ ಆದಾಯ ಹೊಂದಿರಬೇಕು.',
        ],
        benefits: null,
        requiredDocuments: ['ಉದ್ಯೋಗ ವಿನಿಮಯ ಕಾರ್ಡ್', 'ವಿದ್ಯಾರ್ಹತೆ ದಾಖಲೆಗಳು', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
        applicationProcess: ['ಜಿಲ್ಲಾ ಉದ್ಯೋಗ ಕೇಂದ್ರದಲ್ಲಿ ಅಥವಾ myScheme (ueastn) ಮಾರ್ಗಸೂಚಿ ಪ್ರಕಾರ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.'],
        keywords: ['ueastn', 'unemployment allowance', 'tamil nadu'],
      },
      'hi-IN': {
        name: 'बेरोजगारी सहायता योजना (तमिलनाडु)',
        shortTitle: 'तमिलनाडु बेरोजगारी भत्ता',
        department: 'रोजगार एवं प्रशिक्षण विभाग, तमिलनाडु सरकार',
        coverageLabel: 'तमिलनाडु (सभी जिले)',
        beneficiaryLabel: 'पंजीकृत बेरोजगार युवा एवं दिव्यांग आवेदक',
        summary:
          'जिला रोजगार कार्यालय में पंजीकृत प्रतीक्षारत बेरोजगार नागरिकों के लिए तमिलनाडु सरकार की अस्थायी मासिक सहायता योजना।',
        simpleEligibilityExplanation:
          'रोजगार कार्यालय में 5+ वर्ष से पंजीकृत (दिव्यांग आवेदकों के लिए 1+ वर्ष) तमिलनाडु निवासी आवेदन कर सकते हैं।',
        eligibilityRules: [
          'सामान्य आवेदकों का रोजगार कार्यालय पंजीकरण 5 वर्ष पुराना हो तथा वार्षिक पारिवारिक आय ₹72,000 से अधिक न हो।',
        ],
        benefits: null,
        requiredDocuments: ['रोजगार कार्यालय पंजीकरण कार्ड', 'शैक्षणिक प्रमाण पत्र', 'बैंक पासबुक'],
        applicationProcess: ['जिला रोजगार कार्यालय या myScheme (ueastn) दिशानिर्देश के अनुसार आवेदन करें।'],
        keywords: ['ueastn', 'बेरोजगारी भत्ता', 'तमिलनाडु'],
      },
    },
  },
];
