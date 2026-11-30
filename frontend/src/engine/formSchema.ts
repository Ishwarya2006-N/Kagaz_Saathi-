import { z } from 'zod';

export const LocalizedTextSchema = z.object({
  'ta-IN': z.string().min(1),
  'kn-IN': z.string().min(1),
  'hi-IN': z.string().min(1),
  'en-IN': z.string().min(1),
});

export const FormFieldSchema = z.object({
  id: z.string().min(1),
  order: z.number().int().positive(),
  type: z.enum(['text', 'date', 'select', 'tel', 'sensitive_digits']),
  required: z.boolean(),
  sensitive: z.boolean(),
  labels: LocalizedTextSchema,
  prompts: LocalizedTextSchema,
  validation: z
    .object({
      minLength: z.number().int().positive().optional(),
      maxLength: z.number().int().positive().optional(),
      pattern: z.string().optional(),
      minAgeYears: z.number().int().min(0).max(120).optional(),
    })
    .optional(),
  options: z
    .array(
      z.object({
        value: z.string().min(1),
        label: LocalizedTextSchema,
        synonyms: z.array(z.string().min(1)).optional(),
      }),
    )
    .optional(),
});

export const FormOfficialSourceReferenceSchema = z.object({
  authorityName: z.string().min(1),
  sourceTitle: z.string().min(1),
  sourceUrl: z.string().url(),
  verificationStatus: z.enum(['verified', 'partially_verified']),
});

export const FormTemplateSchema = z.object({
  id: z.string().min(1),
  version: z.string().min(1),
  routeSlug: z.string().min(1).optional(),
  schemeIds: z.array(z.string().min(1)).optional(),
  category: z.string().min(1).optional(),
  title: LocalizedTextSchema,
  description: LocalizedTextSchema,
  supportedLanguages: z.array(z.enum(['ta-IN', 'kn-IN', 'hi-IN', 'en-IN'])).min(1),
  fields: z.array(FormFieldSchema).min(1),
  documentChecklist: z.array(LocalizedTextSchema).optional(),
  declarationText: LocalizedTextSchema.optional(),
  officialSourceReference: FormOfficialSourceReferenceSchema.optional(),
  pdfFilename: z.string().min(1).optional(),
});
