import { ALL_SCHEMES_CATALOG } from '../data/schemesRepository';
import type {
  ConditionEvaluationNote,
  EligibilityAgeBand,
  EligibilityAnswers,
  EligibilityEvaluationSummary,
  EligibilityIncomeBand,
  EligibilityServiceFocus,
  SchemeMatchEvaluation,
} from '../types/eligibility';
import type { SchemeCategoryId, SchemeRecord } from '../types/scheme';

function getAgeBandBounds(
  band: EligibilityAgeBand | undefined,
): { min: number; max: number } | null {
  switch (band) {
    case 'under_18':
      return { min: 0, max: 17 };
    case '18_to_39':
      return { min: 18, max: 39 };
    case '40_to_59':
      return { min: 40, max: 59 };
    case '60_to_69':
      return { min: 60, max: 69 };
    case '70_to_79':
      return { min: 70, max: 79 };
    case '80_plus':
      return { min: 80, max: 120 };
    default:
      return null;
  }
}

function getIncomeBandBounds(
  band: EligibilityIncomeBand | undefined,
): { min: number; max: number; isBpl: boolean } | null {
  switch (band) {
    case 'bpl_card_holder':
      return { min: 0, max: 72000, isBpl: true };
    case 'up_to_72000':
      return { min: 0, max: 72000, isBpl: false };
    case '72001_to_120000':
      return { min: 72001, max: 120000, isBpl: false };
    case '120001_to_250000':
      return { min: 120001, max: 250000, isBpl: false };
    case '250001_to_300000':
      return { min: 250001, max: 300000, isBpl: false };
    case '300001_to_800000':
      return { min: 300001, max: 800000, isBpl: false };
    case 'above_800000':
      return { min: 800001, max: Number.MAX_SAFE_INTEGER, isBpl: false };
    default:
      return null;
  }
}

export function doesCategoryMatchServiceFocus(
  category: SchemeCategoryId,
  focus: EligibilityServiceFocus | undefined,
): boolean {
  if (!focus || focus === 'all' || focus === 'dont_know') {
    return true;
  }
  if (focus === 'pension') {
    return (
      category === 'old_age_pension' ||
      category === 'widow_pension' ||
      category === 'disability_pension'
    );
  }
  return category === focus;
}

export function evaluateSingleScheme(
  scheme: SchemeRecord,
  answers: EligibilityAnswers,
): SchemeMatchEvaluation {
  const localVerificationReminders =
    scheme.eligibilityMetadata?.localVerificationChecks ?? [];

  // Guard: never evaluate or recommend an expired scheme as valid
  if (scheme.sourceMetadata.lifecycleStatus === 'expired') {
    return {
      scheme,
      status: 'criteria_not_matched',
      matchedConditions: [],
      missingConditions: [],
      unmatchedConditions: [{ key: 'official_verification_needed' }],
      localVerificationReminders,
    };
  }

  const meta = scheme.eligibilityMetadata;
  if (!meta || !meta.hasSufficientVerifiedRules) {
    return {
      scheme,
      status: 'info_not_verified',
      matchedConditions: [],
      missingConditions: [{ key: 'official_verification_needed' }],
      unmatchedConditions: [],
      localVerificationReminders,
    };
  }

  const matched: ConditionEvaluationNote[] = [];
  const missing: ConditionEvaluationNote[] = [];
  const unmatched: ConditionEvaluationNote[] = [];

  // 1. Geographic coverage check (State)
  const allowsAllIndia = meta.allowedStates.includes('ALL');
  if (allowsAllIndia) {
    if (answers.state === 'TN' || answers.state === 'OTHER_INDIA') {
      matched.push({ key: 'coverage_all_india' });
    } else {
      missing.push({ key: 'coverage_all_india' });
    }
  } else if (meta.allowedStates.includes('TN')) {
    if (answers.state === 'TN') {
      matched.push({ key: 'coverage_tamil_nadu' });
    } else if (answers.state === 'OTHER_INDIA') {
      unmatched.push({ key: 'coverage_tamil_nadu' });
    } else {
      missing.push({ key: 'coverage_tamil_nadu' });
    }
  }

  // 2. District / Rural coverage check
  if (meta.ruralOnly) {
    if (answers.state === 'TN') {
      if (
        !answers.district ||
        answers.district === 'dont_know' ||
        answers.district === 'prefer_not_to_answer'
      ) {
        missing.push({ key: 'coverage_rural_area' });
      } else if (answers.district.toLowerCase() === 'chennai') {
        unmatched.push({ key: 'coverage_rural_area' });
      } else {
        matched.push({ key: 'coverage_rural_area' });
      }
    } else if (allowsAllIndia && answers.state === 'OTHER_INDIA') {
      missing.push({ key: 'coverage_rural_area' });
    }
  }

  // 3. Age check + AB PM-JAY universal senior cover (70+)
  const ageBounds = getAgeBandBounds(answers.ageBand);
  let matchedByUniversal70Plus = false;

  if (meta.universalAtAge70Plus && ageBounds && ageBounds.min >= 70) {
    matchedByUniversal70Plus = true;
    matched.push({ key: 'age_70_plus_senior' });
  } else {
    if (typeof meta.minAge === 'number') {
      if (!ageBounds) {
        missing.push({ key: 'age_minimum', detailParams: { age: meta.minAge } });
      } else if (ageBounds.max < meta.minAge) {
        unmatched.push({ key: 'age_minimum', detailParams: { age: meta.minAge } });
      } else if (ageBounds.min >= meta.minAge) {
        matched.push({ key: 'age_minimum', detailParams: { age: meta.minAge } });
      } else {
        missing.push({ key: 'age_minimum', detailParams: { age: meta.minAge } });
      }
    }

    if (typeof meta.maxAge === 'number') {
      if (!ageBounds) {
        missing.push({ key: 'age_maximum', detailParams: { age: meta.maxAge } });
      } else if (ageBounds.min > meta.maxAge) {
        unmatched.push({ key: 'age_maximum', detailParams: { age: meta.maxAge } });
      } else if (ageBounds.max <= meta.maxAge) {
        matched.push({ key: 'age_maximum', detailParams: { age: meta.maxAge } });
      } else {
        missing.push({ key: 'age_maximum', detailParams: { age: meta.maxAge } });
      }
    }
  }

  // 4. Gender check
  if (meta.requiredGender === 'female') {
    if (answers.gender === 'female') {
      matched.push({ key: 'gender_female' });
    } else if (answers.gender === 'male') {
      unmatched.push({ key: 'gender_female' });
    } else {
      missing.push({ key: 'gender_female' });
    }
  }

  // 5. Student status check
  if (meta.requiresStudent) {
    if (answers.isStudent === 'yes') {
      matched.push({ key: 'student_status' });
    } else if (answers.isStudent === 'no') {
      unmatched.push({ key: 'student_status' });
    } else {
      missing.push({ key: 'student_status' });
    }
  }

  // 6. Employment checks
  if (meta.disallowedEmployment?.includes('government_employee')) {
    if (answers.employmentStatus === 'government_employee') {
      unmatched.push({ key: 'employment_not_govt' });
    } else if (
      answers.employmentStatus === 'unemployed' ||
      answers.employmentStatus === 'self_or_private'
    ) {
      matched.push({ key: 'employment_not_govt' });
    } else {
      missing.push({ key: 'employment_not_govt' });
    }
  }

  if (meta.requiresUnemployed) {
    if (answers.employmentStatus === 'unemployed') {
      matched.push({ key: 'employment_unemployed' });
    } else if (
      answers.employmentStatus === 'self_or_private' ||
      answers.employmentStatus === 'government_employee'
    ) {
      unmatched.push({ key: 'employment_unemployed' });
    } else {
      missing.push({ key: 'employment_unemployed' });
    }
  }

  // 7. Income / BPL checks (skipped if universal 70+ PM-JAY applies)
  if (!matchedByUniversal70Plus) {
    const incomeBounds = getIncomeBandBounds(answers.incomeBand);

    if (typeof meta.maxAnnualIncomeInr === 'number') {
      if (!incomeBounds) {
        missing.push({
          key: 'income_within_limit',
          detailParams: { limit: meta.maxAnnualIncomeInr },
        });
      } else if (incomeBounds.max <= meta.maxAnnualIncomeInr) {
        matched.push({
          key: 'income_within_limit',
          detailParams: { limit: meta.maxAnnualIncomeInr },
        });
      } else if (incomeBounds.min > meta.maxAnnualIncomeInr) {
        unmatched.push({
          key: 'income_within_limit',
          detailParams: { limit: meta.maxAnnualIncomeInr },
        });
      } else {
        missing.push({
          key: 'income_within_limit',
          detailParams: { limit: meta.maxAnnualIncomeInr },
        });
      }
    } else if (meta.requiresBplOrLowIncome) {
      if (incomeBounds && (incomeBounds.isBpl || incomeBounds.max <= 72000)) {
        matched.push({ key: 'bpl_or_low_income' });
      } else if (incomeBounds && incomeBounds.min >= 300001) {
        unmatched.push({ key: 'bpl_or_low_income' });
      } else {
        missing.push({ key: 'bpl_or_low_income' });
      }
    }
  }

  // 8. Beneficiary trait check
  if (meta.requiredTraits && meta.requiredTraits.length > 0) {
    const trait = answers.beneficiaryTrait;
    const traitConditionKeyMap = {
      widow: 'trait_widow',
      disability_40_plus: 'trait_disability_40',
      disability_80_plus: 'trait_disability_80',
      pregnant_or_lactating: 'trait_pregnant_lactating',
      sc_student: 'trait_sc_student',
      tn_govt_school_student: 'trait_tn_govt_school_student',
    } as const;

    const requiredTrait = meta.requiredTraits[0];
    const condKey = traitConditionKeyMap[requiredTrait];

    if (!trait || trait === 'dont_know' || trait === 'prefer_not_to_answer') {
      missing.push({ key: condKey });
    } else {
      const traitMatched =
        trait === requiredTrait ||
        (requiredTrait === 'disability_40_plus' && trait === 'disability_80_plus');

      if (traitMatched) {
        matched.push({ key: condKey });
      } else {
        unmatched.push({ key: condKey });
      }
    }
  }

  if (unmatched.length > 0) {
    return {
      scheme,
      status: 'criteria_not_matched',
      matchedConditions: matched,
      missingConditions: missing,
      unmatchedConditions: unmatched,
      localVerificationReminders,
    };
  }

  if (missing.length > 0) {
    return {
      scheme,
      status: 'more_info_required',
      matchedConditions: matched,
      missingConditions: missing,
      unmatchedConditions: [],
      localVerificationReminders,
    };
  }

  return {
    scheme,
    status: 'potential_match',
    matchedConditions: matched,
    missingConditions: [],
    unmatchedConditions: [],
    localVerificationReminders,
  };
}

export function evaluateEligibility(
  answers: EligibilityAnswers,
  records: SchemeRecord[] = ALL_SCHEMES_CATALOG,
): EligibilityEvaluationSummary {
  const potentialMatches: SchemeMatchEvaluation[] = [];
  const moreInfoRequired: SchemeMatchEvaluation[] = [];
  const infoNotVerified: SchemeMatchEvaluation[] = [];
  const criteriaNotMatched: SchemeMatchEvaluation[] = [];
  let excludedExpiredCount = 0;

  for (const scheme of records) {
    if (scheme.sourceMetadata.lifecycleStatus === 'expired') {
      excludedExpiredCount += 1;
      continue;
    }

    if (!doesCategoryMatchServiceFocus(scheme.category, answers.serviceNeed)) {
      continue;
    }

    const result = evaluateSingleScheme(scheme, answers);
    switch (result.status) {
      case 'potential_match':
        potentialMatches.push(result);
        break;
      case 'more_info_required':
        moreInfoRequired.push(result);
        break;
      case 'info_not_verified':
        infoNotVerified.push(result);
        break;
      case 'criteria_not_matched':
        criteriaNotMatched.push(result);
        break;
    }
  }

  return {
    potentialMatches,
    moreInfoRequired,
    infoNotVerified,
    criteriaNotMatched,
    excludedExpiredCount,
  };
}
