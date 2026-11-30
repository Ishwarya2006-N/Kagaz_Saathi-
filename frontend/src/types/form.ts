import type { SupportedLanguageCode } from './language';

export type FormFieldType = 'text' | 'date' | 'select' | 'tel' | 'sensitive_digits';

export interface LocalizedText {
  'ta-IN': string;
  'kn-IN': string;
  'hi-IN': string;
  'en-IN': string;
}

export interface FormFieldOption {
  value: string;
  label: LocalizedText;
  synonyms?: string[];
}

export interface FormFieldDefinition {
  id: string;
  order: number;
  type: FormFieldType;
  required: boolean;
  sensitive: boolean;
  labels: LocalizedText;
  prompts: LocalizedText;
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
    minAgeYears?: number;
  };
  options?: FormFieldOption[];
}

export interface FormOfficialSourceReference {
  authorityName: string;
  sourceTitle: string;
  sourceUrl: string;
  verificationStatus: 'verified' | 'partially_verified';
}

export interface FormTemplate {
  id: string;
  version: string;
  routeSlug?: string;
  schemeIds?: string[];
  category?: string;
  title: LocalizedText;
  description: LocalizedText;
  supportedLanguages: SupportedLanguageCode[];
  fields: FormFieldDefinition[];
  documentChecklist?: LocalizedText[];
  declarationText?: LocalizedText;
  officialSourceReference?: FormOfficialSourceReference;
  pdfFilename?: string;
}
