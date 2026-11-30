import { getDistrictsForStateFilter } from '../data/schemesRepository';
import { ALL_SCHEMES_CATALOG } from '../data/schemesRepository';
import type { SupportedLanguageCode } from '../types/language';
import type {
  EligibilityAnswers,
  EligibilityQuestionId,
} from '../types/eligibility';
import type { SchemeRecord } from '../types/scheme';
import {
  doesCategoryMatchServiceFocus,
  evaluateSingleScheme,
} from './eligibilityMatcher';

function getCandidateActiveSchemes(
  answers: EligibilityAnswers,
  records: SchemeRecord[],
): SchemeRecord[] {
  return records.filter((scheme) => {
    if (scheme.sourceMetadata.lifecycleStatus === 'expired') return false;
    if (!doesCategoryMatchServiceFocus(scheme.category, answers.serviceNeed)) {
      return false;
    }
    const meta = scheme.eligibilityMetadata;
    if (!meta || !meta.hasSufficientVerifiedRules) return false;

    // Exclude already-eliminated schemes based on current answers so irrelevant follow-ups are skipped
    const partial = evaluateSingleScheme(scheme, answers);
    return partial.status !== 'criteria_not_matched';
  });
}

/**
 * Dynamically calculates only relevant questions for the citizen's selected path.
 * Never asks District outside Tamil Nadu, or Gender/Student/Traits when no candidate scheme uses them.
 */
export function getVisibleQuestions(
  answers: EligibilityAnswers,
  records: SchemeRecord[] = ALL_SCHEMES_CATALOG,
): EligibilityQuestionId[] {
  const visible: EligibilityQuestionId[] = ['service_need', 'state'];

  const candidates = getCandidateActiveSchemes(answers, records);

  if (answers.state === 'TN' && candidates.some((s) => s.eligibilityMetadata?.ruralOnly)) {
    visible.push('district');
  }

  if (
    candidates.some(
      (s) =>
        typeof s.eligibilityMetadata?.minAge === 'number' ||
        typeof s.eligibilityMetadata?.maxAge === 'number' ||
        s.eligibilityMetadata?.universalAtAge70Plus,
    )
  ) {
    visible.push('age_band');
  }

  if (candidates.some((s) => s.eligibilityMetadata?.requiredGender)) {
    visible.push('gender');
  }

  if (candidates.some((s) => s.eligibilityMetadata?.requiresStudent)) {
    visible.push('student');
  }

  if (
    candidates.some(
      (s) =>
        (s.eligibilityMetadata?.disallowedEmployment?.length ?? 0) > 0 ||
        s.eligibilityMetadata?.requiresUnemployed,
    )
  ) {
    visible.push('employment_status');
  }

  if (
    candidates.some(
      (s) =>
        typeof s.eligibilityMetadata?.maxAnnualIncomeInr === 'number' ||
        s.eligibilityMetadata?.requiresBplOrLowIncome,
    )
  ) {
    visible.push('income_band');
  }

  if (
    candidates.some(
      (s) => (s.eligibilityMetadata?.requiredTraits?.length ?? 0) > 0,
    )
  ) {
    visible.push('beneficiary_trait');
  }

  return visible;
}

export function clearAnswerForQuestion(
  answers: EligibilityAnswers,
  questionId: EligibilityQuestionId,
): EligibilityAnswers {
  const next = { ...answers };
  switch (questionId) {
    case 'service_need':
      delete next.serviceNeed;
      break;
    case 'state':
      delete next.state;
      delete next.district;
      break;
    case 'district':
      delete next.district;
      break;
    case 'age_band':
      delete next.ageBand;
      break;
    case 'gender':
      delete next.gender;
      break;
    case 'student':
      delete next.isStudent;
      break;
    case 'employment_status':
      delete next.employmentStatus;
      break;
    case 'income_band':
      delete next.incomeBand;
      break;
    case 'beneficiary_trait':
      delete next.beneficiaryTrait;
      break;
  }
  return next;
}

/**
 * Local deterministic voice-option parser supporting Tamil, Kannada, Hindi, and English
 * without sending eligibility answers to an external LLM.
 */
export function parseEligibilityVoiceAnswer(
  questionId: EligibilityQuestionId,
  rawTranscript: string,
  _language: SupportedLanguageCode,
): Partial<EligibilityAnswers> | null {
  const text = rawTranscript.trim().toLowerCase();
  if (!text) return null;

  const isDontKnow =
    /don't know|do not know|not sure|தெரியவில்லை|தெரியாது|ಗೊತ್ತಿಲ್ಲ|पता नहीं|मालूम नहीं/.test(
      text,
    );
  const isPreferNot =
    /prefer not|skip|தவிர்க்க|சொல்ல விரும்பவில்லை|ಹೇಳಲು ಇಷ್ಟವಿಲ್ಲ|नहीं बताना/.test(
      text,
    );

  if (questionId === 'service_need') {
    if (/pension|ஓய்வூதிய|ಪಿಂಚಣಿ|पेंशन/.test(text)) return { serviceNeed: 'pension' };
    if (/scholar|student|கல்வி|மாணவ|ವಿದ್ಯಾರ್ಥಿ|छात्र/.test(text))
      return { serviceNeed: 'student_scholarships' };
    if (/woman|women|mother|child|மகளிர்|குழந்தை|ಮಹಿಳಾ|महिला/.test(text))
      return { serviceNeed: 'women_and_child_welfare' };
    if (/health|hospital|medical|மருத்துவ|ஆரோக்கிய|ಆರೋಗ್ಯ|स्वास्थ्य/.test(text))
      return { serviceNeed: 'healthcare_assistance' };
    if (/hous|home|வீடு|ವಸತಿ|आवास|मकान/.test(text))
      return { serviceNeed: 'housing_assistance' };
    if (/employ|job|work|வேலை|உದ್ಯೋಗ|ಉದ್ಯೋಗ|रोजगार/.test(text))
      return { serviceNeed: 'employment_and_livelihood' };
    if (/all|everything|அனைத்து|ಎಲ್ಲಾ|सभी/.test(text)) return { serviceNeed: 'all' };
    if (isDontKnow) return { serviceNeed: 'dont_know' };
    return null;
  }

  if (questionId === 'state') {
    if (/tamil|தமிழ்|ತಮಿಳು|तमिल/.test(text)) return { state: 'TN' };
    if (/other|india|karnataka|kerala|andhra|delhi|மற்ற|இதர|ಬೇರೆ|ಇತರ|अन्य/.test(text))
      return { state: 'OTHER_INDIA' };
    if (isDontKnow) return { state: 'dont_know' };
    if (isPreferNot) return { state: 'prefer_not_to_answer' };
    return null;
  }

  if (questionId === 'district') {
    if (isDontKnow) return { district: 'dont_know' };
    if (isPreferNot) return { district: 'prefer_not_to_answer' };
    if (/rural|village|கிராம|ಗ್ರಾಮೀಣ|ग्रामीण/.test(text)) {
      return { district: 'Madurai' };
    }
    const tnDistricts = getDistrictsForStateFilter('TN');
    const matched = tnDistricts.find((d) => text.includes(d.toLowerCase()));
    if (matched) return { district: matched };
    return null;
  }

  if (questionId === 'age_band') {
    if (isDontKnow) return { ageBand: 'dont_know' };
    if (isPreferNot) return { ageBand: 'prefer_not_to_answer' };
    const numMatch = text.match(/\b(\d{1,3})\b/);
    if (numMatch) {
      const age = Number.parseInt(numMatch[1], 10);
      if (age < 18) return { ageBand: 'under_18' };
      if (age <= 39) return { ageBand: '18_to_39' };
      if (age <= 59) return { ageBand: '40_to_59' };
      if (age <= 69) return { ageBand: '60_to_69' };
      if (age <= 79) return { ageBand: '70_to_79' };
      return { ageBand: '80_plus' };
    }
    if (/80|eighty|எண்பது|ಎಂಬತ್ತು|अस्सी/.test(text)) return { ageBand: '80_plus' };
    if (/70|seventy|எழுபது|ಎಪ್ಪತ್ತು|सत्तर/.test(text)) return { ageBand: '70_to_79' };
    if (/60|sixty|senior|அறுபது|அறவது|ಅರವತ್ತು|साठ|वरिष्ठ/.test(text))
      return { ageBand: '60_to_69' };
    return null;
  }

  if (questionId === 'gender') {
    if (isPreferNot) return { gender: 'prefer_not_to_answer' };
    if (/female|woman|girl|பெண்|ಮಹಿಳೆ|ಸ್ತ್ರೀ|महिला/.test(text)) return { gender: 'female' };
    if (/male|man|boy|ஆண்|ಪುರುಷ|पुरुष/.test(text)) return { gender: 'male' };
    if (/other|மற்ற|ಇತರೆ|अन्य/.test(text)) return { gender: 'other' };
    return null;
  }

  if (questionId === 'student') {
    if (isDontKnow) return { isStudent: 'dont_know' };
    if (isPreferNot) return { isStudent: 'prefer_not_to_answer' };
    if (/yes|student|college|school|ஆம்|மாணவ|ಹೌದು|ವಿದ್ಯಾರ್ಥಿ|हाँ|हां|छात्र/.test(text))
      return { isStudent: 'yes' };
    if (/no|not|இல்லை|ಇಲ್ಲ|नहीं/.test(text)) return { isStudent: 'no' };
    return null;
  }

  if (questionId === 'employment_status') {
    if (isDontKnow) return { employmentStatus: 'dont_know' };
    if (isPreferNot) return { employmentStatus: 'prefer_not_to_answer' };
    if (/govt|government|psu|அரசு|ಸರ್ಕಾರಿ|सरकारी/.test(text))
      return { employmentStatus: 'government_employee' };
    if (/unemploy|no job|seeking|வேலை இல்ல|வேலையில்ல|ನಿರುದ್ಯೋಗ|बेरोजगार/.test(text))
      return { employmentStatus: 'unemployed' };
    if (/private|self|farm|daily|தனியார்|சுய|ಖಾಸಗಿ|ಸ್ವಯಂ|निजी/.test(text))
      return { employmentStatus: 'self_or_private' };
    return null;
  }

  if (questionId === 'income_band') {
    if (isDontKnow) return { incomeBand: 'dont_know' };
    if (isPreferNot) return { incomeBand: 'prefer_not_to_answer' };
    if (/bpl|below poverty|வறுமை|ಬಡತನ|बीपीएल|गरीबी/.test(text))
      return { incomeBand: 'bpl_card_holder' };
    if (/72|seventy two/.test(text)) return { incomeBand: 'up_to_72000' };
    if (/1\.2|1,20|lakh 20/.test(text)) return { incomeBand: '72001_to_120000' };
    if (/2\.5|2,50/.test(text)) return { incomeBand: '120001_to_250000' };
    return null;
  }

  if (questionId === 'beneficiary_trait') {
    if (isDontKnow) return { beneficiaryTrait: 'dont_know' };
    if (isPreferNot) return { beneficiaryTrait: 'prefer_not_to_answer' };
    if (/widow|விதவை|கைம்பெண்|ವಿಧವೆ|विधवा/.test(text)) return { beneficiaryTrait: 'widow' };
    if (/80|severe|தீவிர|ತೀವ್ರ|गंभीर/.test(text))
      return { beneficiaryTrait: 'disability_80_plus' };
    if (/disab|40|udid|மாற்றுத்திறனாளி|ಅಂಗವಿಕಲ|दिव्यांग/.test(text))
      return { beneficiaryTrait: 'disability_40_plus' };
    if (/pregnant|lactating|mother|கர்ப்பிணி|தாய்|ಗರ್ಭಿಣಿ|गर्भवती/.test(text))
      return { beneficiaryTrait: 'pregnant_or_lactating' };
    if (/sc student|scheduled caste|பட்டியல் இன|ಪರಿಶಿಷ್ಟ|अनुसूचित/.test(text))
      return { beneficiaryTrait: 'sc_student' };
    if (/govt school|government school|அரசு பள்ளி|सरकारी स्कूल/.test(text))
      return { beneficiaryTrait: 'tn_govt_school_student' };
    if (/none|general|எதுவுமில்லை|ಯಾವುದೂ ಇಲ್ಲ|कोई नहीं/.test(text))
      return { beneficiaryTrait: 'none' };
    return null;
  }

  return null;
}
