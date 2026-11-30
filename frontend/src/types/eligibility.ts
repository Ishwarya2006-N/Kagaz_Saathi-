import type { SchemeCategoryId, SchemeRecord } from './scheme';

export type EligibilityStateAnswer =
  | 'TN'
  | 'OTHER_INDIA'
  | 'dont_know'
  | 'prefer_not_to_answer';

export type EligibilityAgeBand =
  | 'under_18'
  | '18_to_39'
  | '40_to_59'
  | '60_to_69'
  | '70_to_79'
  | '80_plus'
  | 'dont_know'
  | 'prefer_not_to_answer';

export type EligibilityGender =
  | 'female'
  | 'male'
  | 'other'
  | 'prefer_not_to_answer';

export type EligibilityYesNoUnknown =
  | 'yes'
  | 'no'
  | 'dont_know'
  | 'prefer_not_to_answer';

export type EligibilityEmploymentStatus =
  | 'unemployed'
  | 'self_or_private'
  | 'government_employee'
  | 'dont_know'
  | 'prefer_not_to_answer';

export type EligibilityIncomeBand =
  | 'bpl_card_holder'
  | 'up_to_72000'
  | '72001_to_120000'
  | '120001_to_250000'
  | '250001_to_300000'
  | '300001_to_800000'
  | 'above_800000'
  | 'dont_know'
  | 'prefer_not_to_answer';

export type EligibilityServiceFocus =
  | 'all'
  | 'pension'
  | SchemeCategoryId
  | 'dont_know';

export type EligibilityBeneficiaryTrait =
  | 'widow'
  | 'disability_40_plus'
  | 'disability_80_plus'
  | 'pregnant_or_lactating'
  | 'sc_student'
  | 'tn_govt_school_student'
  | 'none'
  | 'dont_know'
  | 'prefer_not_to_answer';

export type EligibilityQuestionId =
  | 'service_need'
  | 'state'
  | 'district'
  | 'age_band'
  | 'gender'
  | 'student'
  | 'employment_status'
  | 'income_band'
  | 'beneficiary_trait';

export interface EligibilityAnswers {
  serviceNeed?: EligibilityServiceFocus;
  state?: EligibilityStateAnswer;
  district?: string; // e.g., 'Madurai', 'Chennai', 'ALL_TN_RURAL', 'dont_know', 'prefer_not_to_answer'
  ageBand?: EligibilityAgeBand;
  gender?: EligibilityGender;
  isStudent?: EligibilityYesNoUnknown;
  employmentStatus?: EligibilityEmploymentStatus;
  incomeBand?: EligibilityIncomeBand;
  beneficiaryTrait?: EligibilityBeneficiaryTrait;
}

export type EligibilityMatchStatus =
  | 'potential_match'
  | 'more_info_required'
  | 'criteria_not_matched'
  | 'info_not_verified';

export type ConditionCriterionKey =
  | 'coverage_all_india'
  | 'coverage_tamil_nadu'
  | 'coverage_rural_area'
  | 'age_minimum'
  | 'age_maximum'
  | 'age_70_plus_senior'
  | 'gender_female'
  | 'student_status'
  | 'employment_not_govt'
  | 'employment_unemployed'
  | 'income_within_limit'
  | 'bpl_or_low_income'
  | 'trait_widow'
  | 'trait_disability_40'
  | 'trait_disability_80'
  | 'trait_pregnant_lactating'
  | 'trait_sc_student'
  | 'trait_tn_govt_school_student'
  | 'official_verification_needed';

export interface ConditionEvaluationNote {
  key: ConditionCriterionKey;
  detailParams?: Record<string, string | number>;
}

export interface SchemeMatchEvaluation {
  scheme: SchemeRecord;
  status: EligibilityMatchStatus;
  matchedConditions: ConditionEvaluationNote[];
  missingConditions: ConditionEvaluationNote[];
  unmatchedConditions: ConditionEvaluationNote[];
  localVerificationReminders: Array<
    | 'bpl_ration_status'
    | 'secc_awaas_list'
    | 'patta_ownership'
    | 'picme_rch'
    | 'employment_exchange_tenure'
    | 'tn_ration_card'
  >;
}

export interface EligibilityEvaluationSummary {
  potentialMatches: SchemeMatchEvaluation[];
  moreInfoRequired: SchemeMatchEvaluation[];
  infoNotVerified: SchemeMatchEvaluation[];
  criteriaNotMatched: SchemeMatchEvaluation[];
  excludedExpiredCount: number;
}
