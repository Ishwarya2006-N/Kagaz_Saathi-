import rawDisabilityPensionForm from '../../../forms/disability_pension.json';
import rawPensionForm from '../../../forms/pension.json';
import rawScholarshipForm from '../../../forms/scholarship.json';
import rawWidowPensionForm from '../../../forms/widow_pension.json';
import { FormTemplateSchema } from '../engine/formSchema';
import type { FormTemplate, LocalizedText } from '../types/form';
import type { SchemeCategoryId } from '../types/scheme';

export type ApplicationServiceStatus = 'available' | 'coming_soon';

export interface ComingSoonServiceEntry {
  id: string;
  category: SchemeCategoryId;
  status: 'coming_soon';
  schemeIds: string[];
  title: LocalizedText;
  description: LocalizedText;
  comingSoonReason: LocalizedText;
}

export interface ActiveFormServiceEntry {
  id: string;
  slug: string;
  category: SchemeCategoryId;
  status: 'available';
  schemeIds: string[];
  template: FormTemplate;
}

export type ApplicationCatalogEntry =
  | ActiveFormServiceEntry
  | ComingSoonServiceEntry;

const parsedOldAgePension = FormTemplateSchema.parse(rawPensionForm);
const parsedWidowPension = FormTemplateSchema.parse(rawWidowPensionForm);
const parsedDisabilityPension = FormTemplateSchema.parse(
  rawDisabilityPensionForm,
);
const parsedScholarship = FormTemplateSchema.parse(rawScholarshipForm);

export const ACTIVE_FORM_SERVICES: ActiveFormServiceEntry[] = [
  {
    id: parsedOldAgePension.id,
    slug: parsedOldAgePension.routeSlug ?? 'pension',
    category: 'old_age_pension',
    status: 'available',
    schemeIds: parsedOldAgePension.schemeIds ?? ['central-ignoaps', 'tn-ignoaps'],
    template: parsedOldAgePension,
  },
  {
    id: parsedWidowPension.id,
    slug: parsedWidowPension.routeSlug ?? 'widow-pension',
    category: 'widow_pension',
    status: 'available',
    schemeIds: parsedWidowPension.schemeIds ?? ['central-ignwps', 'tn-dwps'],
    template: parsedWidowPension,
  },
  {
    id: parsedDisabilityPension.id,
    slug: parsedDisabilityPension.routeSlug ?? 'disability-pension',
    category: 'disability_pension',
    status: 'available',
    schemeIds: parsedDisabilityPension.schemeIds ?? ['tn-daps', 'central-igndps'],
    template: parsedDisabilityPension,
  },
  {
    id: parsedScholarship.id,
    slug: parsedScholarship.routeSlug ?? 'scholarship',
    category: 'student_scholarships',
    status: 'available',
    schemeIds: parsedScholarship.schemeIds ?? ['central-pms-sc', 'tn-pudhumai-penn'],
    template: parsedScholarship,
  },
];

export const COMING_SOON_SERVICES: ComingSoonServiceEntry[] = [
  {
    id: 'maternity-benefit',
    category: 'women_and_child_welfare',
    status: 'coming_soon',
    schemeIds: ['tn-mrmbs', 'central-pmmvy'],
    title: {
      'en-IN': 'Maternity Benefit Application Preparation',
      'ta-IN': 'மகப்பேறு உதவித்தொகை விண்ணப்பத் தயாரிப்பு',
      'kn-IN': 'ಮಾತೃತ್ವ ಸೌಲಭ್ಯ ಅರ್ಜಿ ಸಿದ್ಧತೆ',
      'hi-IN': 'मातृत्व लाभ आवेदन तैयारी',
    },
    description: {
      'en-IN': 'PMMVY & Tamil Nadu Dr. Muthulakshmi Reddy Maternity Assistance.',
      'ta-IN': 'PMMVY மற்றும் டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு உதவித் திட்டம்.',
      'kn-IN': 'ಪಿಎಂಎಂವಿವೈ ಮತ್ತು ತಮಿಳುನಾಡು ಡಾ. ಮುತ್ತುಲಕ್ಷ್ಮಿ ರೆಡ್ಡಿ ಮಾತೃತ್ವ ಯೋಜನೆ.',
      'hi-IN': 'पीएमएमवीवाई (PMMVY) और राज्य मातृत्व सहायता योजना।',
    },
    comingSoonReason: {
      'en-IN':
        'Coming Soon — Official hospital PICME RCH-ID registration workflows are still being verified so we never invent medical portal fields.',
      'ta-IN':
        'விரைவில் — மருத்துவமனை PICME RCH-ID பதிவுப் படிவத்தின் முழு விவரங்கள் சரிபார்க்கப்படும் வரை இந்தச் சேவை காத்திருப்பில் உள்ளது.',
      'kn-IN':
        'ಶೀಘ್ರದಲ್ಲೇ — ಅಧಿಕೃತ ಆಸ್ಪತ್ರೆ PICME ನೋಂದಣಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.',
      'hi-IN':
        'जल्द आ रहा है — आधिकारिक अस्पताल PICME पंजीकरण फ़ॉर्म विवरण सत्यापित होने के बाद ही उपलब्ध होगा।',
    },
  },
  {
    id: 'healthcare-assistance',
    category: 'healthcare_assistance',
    status: 'coming_soon',
    schemeIds: ['tn-cmchis', 'central-ab-pmjay'],
    title: {
      'en-IN': 'Healthcare Card & Hospitalization Prep',
      'ta-IN': 'மருத்துவக் காப்பீட்டுத் திட்டத் தயாரிப்பு',
      'kn-IN': 'ಆರೋಗ್ಯ ವಿಮೆ ಅರ್ಜಿ ಸಿದ್ಧತೆ',
      'hi-IN': 'स्वास्थ्य बीमा कार्ड तैयारी',
    },
    description: {
      'en-IN': 'Ayushman Bharat PM-JAY & Chief Minister Comprehensive Health Insurance.',
      'ta-IN': 'ஆயுஷ்மான் பாரத் PM-JAY மற்றும் முதலமைச்சரின் மருத்துவக் காப்பீட்டுத் திட்டம்.',
      'kn-IN': 'ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಪಿಎಂ-ಜೇ ಮತ್ತು ಮುಖ್ಯಮಂತ್ರಿ ಆರೋಗ್ಯ ವಿಮಾ ಯೋಜನೆ.',
      'hi-IN': 'आयुष्मान भारत PM-JAY और राज्य स्वास्थ्य बीमा योजना।',
    },
    comingSoonReason: {
      'en-IN':
        'Coming Soon — Eligibility relies on SECC / Ration family database lookup at empaneled hospitals and CSCs.',
      'ta-IN':
        'விரைவில் — மருத்துவமனை மற்றும் e-Sevai மையங்களில் குடும்ப அட்டை / SECC தரவு சரிபார்ப்பு தேவைப்படுகிறது.',
      'kn-IN':
        'ಶೀಘ್ರದಲ್ಲೇ — ಆಸ್ಪತ್ರೆ ಮತ್ತು ಪಡಿತರ ಡೇಟಾಬೇಸ್ ಪರಿಶೀಲನೆಯ ನಂತರ ಲಭ್ಯವಾಗಲಿದೆ.',
      'hi-IN':
        'जल्द आ रहा है — इसके लिए अस्पताल व राशन डेटाबेस सत्यापन आवश्यक होता है।',
    },
  },
  {
    id: 'housing-assistance',
    category: 'housing_assistance',
    status: 'coming_soon',
    schemeIds: ['tn-kalaignar-kanavu-illam', 'central-pmay-g'],
    title: {
      'en-IN': 'Rural Housing Assistance Preparation',
      'ta-IN': 'கிராமப்புற வீட்டு வசதித் திட்டத் தயாரிப்பு',
      'kn-IN': 'ಗ್ರಾಮೀಣ ವಸತಿ ಯೋಜನೆ ಸಿದ್ಧತೆ',
      'hi-IN': 'ग्रामीण आवास सहायता तैयारी',
    },
    description: {
      'en-IN': 'PMAY-G & Kalaignarin Kanavu Illam rural housing programmes.',
      'ta-IN': 'PMAY-G மற்றும் கலைஞரின் கனவு இல்லம் கிராமப்புற வீட்டு வசதித் திட்டம்.',
      'kn-IN': 'ಪಿಎಂಎವೈ-ಜಿ ಮತ್ತು ಗ್ರಾಮೀಣ ವಸತಿ ಕಾರ್ಯಕ್ರಮಗಳು.',
      'hi-IN': 'प्रधानमंत्री आवास योजना (ग्रामीण) और राज्य आवास कार्यक्रम।',
    },
    comingSoonReason: {
      'en-IN':
        'Coming Soon — Gram Sabha / Awaas+ survey verification fields differ by panchayat selection.',
      'ta-IN':
        'விரைவில் — கிராம சபை / Awaas+ பட்டியல் சரிபார்ப்பு விதிகள் ஊராட்சி வாரியாக மாறுபடுகின்றன.',
      'kn-IN':
        'ಶೀಘ್ರದಲ್ಲೇ — ಗ್ರಾಮ ಸಭೆ ಮತ್ತು ಪಂಚಾಯತ್ ಸಮೀಕ್ಷೆ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.',
      'hi-IN':
        'जल्द आ रहा है — ग्राम सभा व आवास सर्वेक्षण नियम पंचायत के अनुसार सत्यापित किए जा रहे हैं।',
    },
  },
  {
    id: 'employment-livelihood',
    category: 'employment_and_livelihood',
    status: 'coming_soon',
    schemeIds: ['central-mgnrega', 'tn-ueas'],
    title: {
      'en-IN': 'Employment & Job Card Preparation',
      'ta-IN': 'வேலைவாய்ப்பு மற்றும் அட்டைப் பதிவுத் தயாரிப்பு',
      'kn-IN': 'ಉದ್ಯೋಗ ಮತ್ತು ಜಾಬ್ ಕಾರ್ಡ್ ಸಿದ್ಧತೆ',
      'hi-IN': 'रोजगार और जॉब कार्ड तैयारी',
    },
    description: {
      'en-IN': 'MGNREGA Job Card & State Unemployment Assistance registrations.',
      'ta-IN': 'MGNREGA வேலை அட்டை மற்றும் மாநில வேலைவாய்ப்பற்றோர் உதவித் திட்டம்.',
      'kn-IN': 'ಎಂಜಿಎನ್‌ಆರ್‌ಇಜಿಎ ಜಾಬ್ ಕಾರ್ಡ್ ಮತ್ತು ನಿರುದ್ಯೋಗ ಸಹಾಯ ಯೋಜನೆ.',
      'hi-IN': 'मनरेगा जॉब कार्ड और राज्य बेरोजगारी सहायता पंजीकरण।',
    },
    comingSoonReason: {
      'en-IN':
        'Coming Soon — Household job-card and Employment Exchange renewal records are verified locally.',
      'ta-IN':
        'விரைவில் — குடும்ப வேலை அட்டை மற்றும் வேலைவாய்ப்பு அலுவலகப் பதிவு விவரங்கள் சரிபார்க்கப்படுகின்றன.',
      'kn-IN':
        'ಶೀಘ್ರದಲ್ಲೇ — ಕುಟುಂಬ ಜಾಬ್ ಕಾರ್ಡ್ ಮತ್ತು ಉದ್ಯೋಗ ವಿನಿಮಯ ದಾಖಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.',
      'hi-IN':
        'जल्द आ रहा है — जॉब कार्ड व रोजगार कार्यालय रिकॉर्ड का स्थानीय सत्यापन जारी है।',
    },
  },
];

const SLUG_MAP = new Map<string, ActiveFormServiceEntry>(
  ACTIVE_FORM_SERVICES.map((entry) => [entry.slug, entry]),
);

const SCHEME_TO_SLUG = new Map<string, string>();
for (const entry of ACTIVE_FORM_SERVICES) {
  for (const schemeId of entry.schemeIds) {
    SCHEME_TO_SLUG.set(schemeId, entry.slug);
  }
}

export function getActiveFormTemplates(): FormTemplate[] {
  return ACTIVE_FORM_SERVICES.map((entry) => entry.template);
}

export function getFormServiceBySlug(
  slug: string,
): ActiveFormServiceEntry | undefined {
  return SLUG_MAP.get(slug);
}

export function getFormTemplateBySlug(slug: string): FormTemplate | undefined {
  return SLUG_MAP.get(slug)?.template;
}

export function getFormSlugForSchemeId(schemeId: string): string | null {
  return SCHEME_TO_SLUG.get(schemeId) ?? null;
}

export function getApplicationCatalog(): ApplicationCatalogEntry[] {
  return [...ACTIVE_FORM_SERVICES, ...COMING_SOON_SERVICES];
}
