import { z } from 'zod';
import { CENTRAL_SCHEMES } from './schemesCentral';
import { TAMIL_NADU_SCHEMES } from './schemesTamilNadu';
import { INDIA_GEOGRAPHY_REGISTRY } from './geographyRegistry';
import type { SupportedLanguageCode } from '../types/language';
import type {
  SchemeFilterCriteria,
  SchemeRecord,
} from '../types/scheme';

const LocalizedContentSchema = z.object({
  name: z.string().min(1),
  shortTitle: z.string().min(1),
  department: z.string().min(1),
  coverageLabel: z.string().min(1),
  beneficiaryLabel: z.string().min(1),
  summary: z.string().min(1),
  simpleEligibilityExplanation: z.string().min(1),
  eligibilityRules: z.array(z.string().min(1)).min(1),
  benefits: z.array(z.string().min(1)).nullable(),
  requiredDocuments: z.array(z.string().min(1)).min(1),
  applicationProcess: z.array(z.string().min(1)).min(1),
  keywords: z.array(z.string().min(1)).min(1),
});

const StructuredEligibilitySchema = z.object({
  hasSufficientVerifiedRules: z.boolean(),
  allowedStates: z.array(z.string().min(2)).min(1),
  ruralOnly: z.boolean().optional(),
  minAge: z.number().int().min(0).optional(),
  maxAge: z.number().int().max(120).optional(),
  universalAtAge70Plus: z.boolean().optional(),
  requiredGender: z.literal('female').optional(),
  requiresStudent: z.boolean().optional(),
  disallowedEmployment: z.array(z.literal('government_employee')).optional(),
  requiresUnemployed: z.boolean().optional(),
  requiresBplOrLowIncome: z.boolean().optional(),
  maxAnnualIncomeInr: z.number().int().positive().optional(),
  requiredTraits: z
    .array(
      z.enum([
        'widow',
        'disability_40_plus',
        'disability_80_plus',
        'pregnant_or_lactating',
        'sc_student',
        'tn_govt_school_student',
      ]),
    )
    .optional(),
  localVerificationChecks: z
    .array(
      z.enum([
        'bpl_ration_status',
        'secc_awaas_list',
        'patta_ownership',
        'picme_rch',
        'employment_exchange_tenure',
        'tn_ration_card',
      ]),
    )
    .optional(),
});

export const SchemeRecordSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  category: z.enum([
    'old_age_pension',
    'widow_pension',
    'disability_pension',
    'student_scholarships',
    'women_and_child_welfare',
    'healthcare_assistance',
    'housing_assistance',
    'employment_and_livelihood',
  ]),
  jurisdiction: z.enum(['central', 'state']),
  stateCode: z.string().min(2),
  districtScope: z.enum(['all_india', 'all_state_districts', 'rural_districts_only']),
  applicableDistricts: z.array(z.string()).optional(),
  beneficiaryGroups: z
    .array(
      z.enum([
        'senior_citizens',
        'widows',
        'persons_with_disabilities',
        'students',
        'women_and_mothers',
        'families_and_low_income',
        'rural_households',
      ]),
    )
    .min(1),
  supportsVoiceDraft: z.boolean().optional(),
  eligibilityMetadata: StructuredEligibilitySchema.optional(),
  sourceMetadata: z.object({
    sourceUrl: z.string().url(),
    applicationUrl: z.string().url(),
    sourceAuthority: z.string().min(1),
    lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    verificationStatus: z.enum(['verified', 'partially_verified', 'unverified']),
    lifecycleStatus: z.enum(['active', 'expired']),
    expiryDate: z.string().optional(),
    benefitsVerified: z.boolean(),
  }),
  translations: z.object({
    'en-IN': LocalizedContentSchema,
    'ta-IN': LocalizedContentSchema,
    'kn-IN': LocalizedContentSchema,
    'hi-IN': LocalizedContentSchema,
  }),
});

export const ALL_SCHEMES_CATALOG: SchemeRecord[] = [
  ...CENTRAL_SCHEMES,
  ...TAMIL_NADU_SCHEMES,
].map((scheme) => SchemeRecordSchema.parse(scheme));

export const DEFAULT_SCHEME_FILTERS: SchemeFilterCriteria = {
  query: '',
  stateCode: 'all',
  district: 'all',
  category: 'all',
  beneficiaryGroup: 'all',
  jurisdiction: 'all',
};

/** Strictly filters out expired/closed schemes so they are never offered as currently active */
export function getActiveSchemes(records: SchemeRecord[] = ALL_SCHEMES_CATALOG): SchemeRecord[] {
  return records.filter((scheme) => scheme.sourceMetadata.lifecycleStatus === 'active');
}

export function getSchemeByIdOrSlug(
  idOrSlug: string,
  records: SchemeRecord[] = ALL_SCHEMES_CATALOG,
): SchemeRecord | undefined {
  return records.find(
    (scheme) => scheme.id === idOrSlug || scheme.slug === idOrSlug,
  );
}

export function getAvailableStates() {
  return INDIA_GEOGRAPHY_REGISTRY;
}

export function getDistrictsForStateFilter(stateCode: string): string[] {
  if (stateCode === 'all') {
    const tn = INDIA_GEOGRAPHY_REGISTRY.find((s) => s.code === 'TN');
    return tn ? tn.districts : [];
  }
  const entry = INDIA_GEOGRAPHY_REGISTRY.find((s) => s.code === stateCode);
  return entry ? entry.districts : [];
}

function matchesSearchQuery(
  scheme: SchemeRecord,
  query: string,
  language: SupportedLanguageCode,
): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;

  const localized = scheme.translations[language];
  const english = scheme.translations['en-IN'];
  const haystack = [
    localized.name,
    localized.shortTitle,
    localized.department,
    localized.summary,
    ...localized.keywords,
    english.name,
    english.shortTitle,
    english.department,
    english.summary,
    ...english.keywords,
  ]
    .join(' ')
    .toLowerCase();

  return normalized
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

function matchesDistrict(scheme: SchemeRecord, district: string): boolean {
  if (district === 'all' || !district) return true;
  if (scheme.districtScope === 'all_india') return true;
  if (scheme.districtScope === 'all_state_districts') return true;
  if (scheme.districtScope === 'rural_districts_only') {
    // Rural-focused schemes like PMAY-G, MGNREGA, Kanavu Illam do not apply in purely metropolitan Chennai district unless rural pockets exist
    if (district.toLowerCase() === 'chennai') return false;
    return true;
  }
  if (scheme.applicableDistricts && scheme.applicableDistricts.length > 0) {
    return scheme.applicableDistricts.includes(district);
  }
  return true;
}

export function querySchemes(
  filters: SchemeFilterCriteria,
  language: SupportedLanguageCode,
  records: SchemeRecord[] = ALL_SCHEMES_CATALOG,
): SchemeRecord[] {
  return getActiveSchemes(records).filter((scheme) => {
    if (filters.jurisdiction !== 'all' && scheme.jurisdiction !== filters.jurisdiction) {
      return false;
    }
    if (filters.stateCode !== 'all' && scheme.stateCode !== filters.stateCode) {
      return false;
    }
    if (filters.category !== 'all' && scheme.category !== filters.category) {
      return false;
    }
    if (
      filters.beneficiaryGroup !== 'all' &&
      !scheme.beneficiaryGroups.includes(filters.beneficiaryGroup)
    ) {
      return false;
    }
    if (!matchesDistrict(scheme, filters.district)) {
      return false;
    }
    if (!matchesSearchQuery(scheme, filters.query, language)) {
      return false;
    }
    return true;
  });
}
