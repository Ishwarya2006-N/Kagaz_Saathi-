import type { FormFieldDefinition } from '../types/form';
import type { PensionFormValues } from '../types/flow';
import { extractDigitSequence } from './conversationEngine';

export type ValidationErrorCode =
  | 'required'
  | 'meaningless-text'
  | 'invalid-date'
  | 'underage'
  | 'invalid-gender'
  | 'invalid-option'
  | 'invalid-aadhaar'
  | 'invalid-mobile'
  | 'invalid-bank-account';

export interface BankAccountValidationRule {
  minLength: number;
  maxLength: number;
}

export const DEFAULT_BANK_ACCOUNT_RULE: BankAccountValidationRule = {
  minLength: 9,
  maxLength: 18,
};

export const MINIMUM_PENSION_AGE_YEARS = 60;

export interface ValidationOptions {
  referenceDate?: Date;
  bankAccountRule?: BankAccountValidationRule;
}

export interface FieldValidationResult {
  valid: boolean;
  normalizedValue: string;
  errorCode: ValidationErrorCode | null;
}

export interface InvalidFieldSummary {
  field: FormFieldDefinition;
  errorCode: ValidationErrorCode;
}

export interface AllFieldsValidationResult {
  isValid: boolean;
  invalidFields: InvalidFieldSummary[];
}

const MEANINGLESS_TOKENS = new Set([
  'na',
  'n/a',
  'none',
  'null',
  'nil',
  'test',
  'testing',
  'asdf',
  'qwerty',
  'abc',
  'xyz',
  'idk',
  'unknown',
  'no',
  'yes',
  'nothing',
]);

export function isMeaningfulText(rawValue: string, minLength = 2): boolean {
  const trimmed = rawValue.trim();
  if (!trimmed || trimmed.length < minLength) {
    return false;
  }

  const lower = trimmed.toLowerCase();
  if (MEANINGLESS_TOKENS.has(lower)) {
    return false;
  }

  const letters = trimmed.match(/\p{L}/gu) ?? [];
  if (letters.length < 2) {
    return false;
  }

  // Reject single repeated character like "aaaa" or "க்க்க்"
  const compact = trimmed.replace(/\s+/g, '').toLowerCase();
  if (compact.length >= 2 && new Set(Array.from(compact)).size === 1) {
    return false;
  }

  return true;
}

export function parseStrictCalendarDate(rawDate: string): {
  valid: boolean;
  isoDate: string;
  year: number;
  month: number;
  day: number;
} {
  const trimmed = rawDate.trim();
  let year = 0;
  let month = 0;
  let day = 0;

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  const dmyMatch = /^(\d{2})[-/](\d{2})[-/](\d{4})$/.exec(trimmed);

  if (isoMatch) {
    year = Number(isoMatch[1]);
    month = Number(isoMatch[2]);
    day = Number(isoMatch[3]);
  } else if (dmyMatch) {
    day = Number(dmyMatch[1]);
    month = Number(dmyMatch[2]);
    year = Number(dmyMatch[3]);
  } else {
    return { valid: false, isoDate: '', year: 0, month: 0, day: 0 };
  }

  if (year < 1900 || month < 1 || month > 12 || day < 1 || day > 31) {
    return { valid: false, isoDate: '', year: 0, month: 0, day: 0 };
  }

  const candidate = new Date(Date.UTC(year, month - 1, day));
  if (
    candidate.getUTCFullYear() !== year ||
    candidate.getUTCMonth() !== month - 1 ||
    candidate.getUTCDate() !== day
  ) {
    return { valid: false, isoDate: '', year: 0, month: 0, day: 0 };
  }

  const isoDate = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return { valid: true, isoDate, year, month, day };
}

export function calculateAgeOnDate(
  birthYear: number,
  birthMonth: number,
  birthDay: number,
  referenceDate: Date = new Date(),
): number {
  const refYear = referenceDate.getFullYear();
  const refMonth = referenceDate.getMonth() + 1;
  const refDay = referenceDate.getDate();

  let age = refYear - birthYear;
  if (refMonth < birthMonth || (refMonth === birthMonth && refDay < birthDay)) {
    age -= 1;
  }
  return age;
}

export function normalizeSupportedGender(
  field: FormFieldDefinition,
  rawValue: string,
): string | null {
  return normalizeSelectOption(field, rawValue);
}

export function normalizeSelectOption(
  field: FormFieldDefinition,
  rawValue: string,
): string | null {
  const trimmed = rawValue.trim();
  if (!trimmed) return null;

  const lower = trimmed.toLowerCase();
  const options = field.options ?? [];

  for (const option of options) {
    if (lower === option.value.toLowerCase()) {
      return option.label['en-IN'];
    }
    for (const label of Object.values(option.label)) {
      if (lower === label.toLowerCase()) {
        return label;
      }
    }
  }

  for (const option of options) {
    if (option.synonyms?.some((syn) => lower === syn.toLowerCase())) {
      return option.label['en-IN'];
    }
    if (
      option.synonyms?.some(
        (syn) => syn.length >= 2 && lower.includes(syn.toLowerCase()),
      )
    ) {
      return option.label['en-IN'];
    }
  }

  return null;
}

export function validateFieldValue(
  field: FormFieldDefinition,
  rawValue: string,
  options: ValidationOptions = {},
): FieldValidationResult {
  const trimmed = rawValue.trim();
  if (!trimmed) {
    if (!field.required) {
      return {
        valid: true,
        normalizedValue: '',
        errorCode: null,
      };
    }
    return {
      valid: false,
      normalizedValue: '',
      errorCode: 'required',
    };
  }

  if (field.id === 'full_name' || field.id === 'father_or_husband_name' || field.id === 'village' || field.id === 'district' || field.type === 'text') {
    const minLen = field.validation?.minLength ?? 2;
    if (!isMeaningfulText(trimmed, minLen)) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: 'meaningless-text',
      };
    }
    return {
      valid: true,
      normalizedValue: trimmed,
      errorCode: null,
    };
  }

  if (field.id === 'date_of_birth' || field.type === 'date') {
    const parsed = parseStrictCalendarDate(trimmed);
    if (!parsed.valid) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: 'invalid-date',
      };
    }

    const refDate = options.referenceDate ?? new Date();
    const age = calculateAgeOnDate(
      parsed.year,
      parsed.month,
      parsed.day,
      refDate,
    );
    if (age < 0) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: 'invalid-date',
      };
    }
    const minAgeYears = field.validation?.minAgeYears ?? MINIMUM_PENSION_AGE_YEARS;
    if (age < minAgeYears) {
      return {
        valid: false,
        normalizedValue: parsed.isoDate,
        errorCode: 'underage',
      };
    }
    return {
      valid: true,
      normalizedValue: parsed.isoDate,
      errorCode: null,
    };
  }

  if (field.id === 'gender' || field.type === 'select') {
    const matched = normalizeSelectOption(field, trimmed);
    if (!matched) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: field.id === 'gender' ? 'invalid-gender' : 'invalid-option',
      };
    }
    return {
      valid: true,
      normalizedValue: matched,
      errorCode: null,
    };
  }

  if (field.id === 'aadhaar_number') {
    const { digits, uncertain } = extractDigitSequence(trimmed);
    if (uncertain || !/^\d{12}$/.test(digits)) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: 'invalid-aadhaar',
      };
    }
    return {
      valid: true,
      normalizedValue: digits,
      errorCode: null,
    };
  }

  if (field.id === 'mobile_number' || field.type === 'tel') {
    const { digits, uncertain } = extractDigitSequence(trimmed);
    if (uncertain || !/^[6-9]\d{9}$/.test(digits)) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: 'invalid-mobile',
      };
    }
    return {
      valid: true,
      normalizedValue: digits,
      errorCode: null,
    };
  }

  if (field.id === 'bank_account_number' || field.type === 'sensitive_digits') {
    const { digits, uncertain } = extractDigitSequence(trimmed);
    const minLength =
      options.bankAccountRule?.minLength ??
      field.validation?.minLength ??
      DEFAULT_BANK_ACCOUNT_RULE.minLength;
    const maxLength =
      options.bankAccountRule?.maxLength ??
      field.validation?.maxLength ??
      DEFAULT_BANK_ACCOUNT_RULE.maxLength;

    if (
      uncertain ||
      !/^\d+$/.test(digits) ||
      digits.length < minLength ||
      digits.length > maxLength
    ) {
      return {
        valid: false,
        normalizedValue: trimmed,
        errorCode: 'invalid-bank-account',
      };
    }
    return {
      valid: true,
      normalizedValue: digits,
      errorCode: null,
    };
  }

  return {
    valid: true,
    normalizedValue: trimmed,
    errorCode: null,
  };
}

export function validateAllPensionFields(
  fields: FormFieldDefinition[],
  values: PensionFormValues,
  options: ValidationOptions = {},
): AllFieldsValidationResult {
  const sorted = [...fields].sort((a, b) => a.order - b.order);
  const invalidFields: InvalidFieldSummary[] = [];

  for (const field of sorted) {
    const raw = values[field.id] ?? '';
    const res = validateFieldValue(field, raw, options);
    if (!res.valid && res.errorCode) {
      invalidFields.push({
        field,
        errorCode: res.errorCode,
      });
    }
  }

  return {
    isValid: invalidFields.length === 0,
    invalidFields,
  };
}

export function isMaskProtectedField(
  fieldId: string,
  field?: Pick<FormFieldDefinition, 'sensitive'>,
): boolean {
  return (
    Boolean(field?.sensitive) ||
    fieldId === 'aadhaar_number' ||
    fieldId === 'mobile_number' ||
    fieldId === 'bank_account_number'
  );
}

/**
 * Masks sensitive numbers by default in review UI, showing only the final 4 digits.
 */
export function maskSensitiveValue(fieldId: string, rawValue: string): string {
  const digits = rawValue.replace(/\s+/g, '');
  if (!digits) return '';

  const tail = digits.slice(-4);
  if (fieldId === 'aadhaar_number' && digits.length === 12) {
    return `XXXX XXXX ${tail}`;
  }
  if (digits.length <= 4) {
    return 'X'.repeat(digits.length);
  }
  const maskedPrefix = 'X'.repeat(digits.length - 4);
  return `${maskedPrefix}${tail}`;
}
