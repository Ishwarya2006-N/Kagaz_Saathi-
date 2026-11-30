import type { SupportedLanguageCode } from './language';

export type SchemeCategoryId =
  | 'old_age_pension'
  | 'widow_pension'
  | 'disability_pension'
  | 'student_scholarships'
  | 'women_and_child_welfare'
  | 'healthcare_assistance'
  | 'housing_assistance'
  | 'employment_and_livelihood';

export type SchemeJurisdiction = 'central' | 'state';

export type SchemeVerificationStatus =
  | 'verified'
  | 'partially_verified'
  | 'unverified';

export type SchemeLifecycleStatus = 'active' | 'expired';

export type BeneficiaryGroupId =
  | 'senior_citizens'
  | 'widows'
  | 'persons_with_disabilities'
  | 'students'
  | 'women_and_mothers'
  | 'families_and_low_income'
  | 'rural_households';

/** Source provenance & verification metadata kept separate from translated UI copy */
export interface SourceVerificationMetadata {
  sourceUrl: string;
  applicationUrl: string;
  sourceAuthority: string;
  lastVerifiedDate: string;
  verificationStatus: SchemeVerificationStatus;
  lifecycleStatus: SchemeLifecycleStatus;
  expiryDate?: string;
  benefitsVerified: boolean;
}

export interface SchemeLocalizedContent {
  name: string;
  shortTitle: string;
  department: string;
  coverageLabel: string;
  beneficiaryLabel: string;
  summary: string;
  simpleEligibilityExplanation: string;
  eligibilityRules: string[];
  /** Null when official amount/benefit details are not yet fully verified */
  benefits: string[] | null;
  requiredDocuments: string[];
  applicationProcess: string[];
  keywords: string[];
}

export type EligibilityTraitCode =
  | 'widow'
  | 'disability_40_plus'
  | 'disability_80_plus'
  | 'pregnant_or_lactating'
  | 'sc_student'
  | 'tn_govt_school_student';

export type LocalVerificationCheckCode =
  | 'bpl_ration_status'
  | 'secc_awaas_list'
  | 'patta_ownership'
  | 'picme_rch'
  | 'employment_exchange_tenure'
  | 'tn_ration_card';

export interface StructuredEligibilityMetadata {
  hasSufficientVerifiedRules: boolean;
  allowedStates: string[]; // e.g. ['ALL'] or ['TN']
  ruralOnly?: boolean;
  minAge?: number;
  maxAge?: number;
  /** True when AB PM-JAY universal senior cover applies at 70+ regardless of income */
  universalAtAge70Plus?: boolean;
  requiredGender?: 'female';
  requiresStudent?: boolean;
  disallowedEmployment?: Array<'government_employee'>;
  requiresUnemployed?: boolean;
  requiresBplOrLowIncome?: boolean;
  maxAnnualIncomeInr?: number;
  requiredTraits?: EligibilityTraitCode[];
  localVerificationChecks?: LocalVerificationCheckCode[];
}

export interface SchemeRecord {
  id: string;
  slug: string;
  category: SchemeCategoryId;
  jurisdiction: SchemeJurisdiction;
  /** 'CENTRAL' for Central Government, or state code e.g. 'TN' for Tamil Nadu */
  stateCode: string;
  districtScope: 'all_india' | 'all_state_districts' | 'rural_districts_only';
  applicableDistricts?: string[];
  beneficiaryGroups: BeneficiaryGroupId[];
  supportsVoiceDraft?: boolean;
  eligibilityMetadata?: StructuredEligibilityMetadata;
  sourceMetadata: SourceVerificationMetadata;
  translations: Record<SupportedLanguageCode, SchemeLocalizedContent>;
}

export interface SchemeFilterCriteria {
  query: string;
  stateCode: string;
  district: string;
  category: SchemeCategoryId | 'all';
  beneficiaryGroup: BeneficiaryGroupId | 'all';
  jurisdiction: SchemeJurisdiction | 'all';
}
